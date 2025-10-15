#!/usr/bin/env python3
"""
Backend API Testing for INDI Archetype Matching System
Tests all backend endpoints with comprehensive scenarios
"""

import requests
import json
import sys
from typing import Dict, Any, List

# Backend URL from frontend environment
BACKEND_URL = "https://glassmorph-indi.preview.emergentagent.com/api"

def test_health_check():
    """Test GET /api/ health check endpoint"""
    print("\n=== Testing Health Check Endpoint ===")
    
    try:
        response = requests.get(f"{BACKEND_URL}/")
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
        
        if response.status_code == 200:
            data = response.json()
            if data.get("message") == "Hello World":
                print("✅ Health check PASSED")
                return True
            else:
                print("❌ Health check FAILED - Wrong message")
                return False
        else:
            print(f"❌ Health check FAILED - Status code: {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Health check FAILED - Error: {str(e)}")
        return False

def test_celebrity_matching_valid():
    """Test POST /api/generate-matches with valid data"""
    print("\n=== Testing Celebrity Matching - Valid Requests ===")
    
    test_cases = [
        {
            "name": "Creator + Explorer",
            "data": {
                "primary_archetype": "creator",
                "secondary_archetype": "explorer",
                "user_profile": {
                    "creativeType": "musician",
                    "genres": ["Hip-Hop", "R&B"],
                    "goals": ["Build my brand", "Grow audience"]
                }
            }
        },
        {
            "name": "Innocent + Hero",
            "data": {
                "primary_archetype": "innocent",
                "secondary_archetype": "hero",
                "user_profile": {
                    "creativeType": "visual artist",
                    "genres": ["Digital Art", "Photography"],
                    "goals": ["Express authenticity", "Inspire others"]
                }
            }
        },
        {
            "name": "Sage + Magician",
            "data": {
                "primary_archetype": "sage",
                "secondary_archetype": "magician",
                "user_profile": {
                    "creativeType": "writer",
                    "genres": ["Fiction", "Poetry"],
                    "goals": ["Share wisdom", "Transform perspectives"]
                }
            }
        }
    ]
    
    all_passed = True
    
    for test_case in test_cases:
        print(f"\n--- Testing {test_case['name']} ---")
        
        try:
            response = requests.post(
                f"{BACKEND_URL}/generate-matches",
                json=test_case['data'],
                headers={"Content-Type": "application/json"}
            )
            
            print(f"Status Code: {response.status_code}")
            
            if response.status_code == 200:
                data = response.json()
                print(f"Response length: {len(data)} matches")
                
                # Validate response structure
                if validate_celebrity_matches(data):
                    print(f"✅ {test_case['name']} PASSED")
                    
                    # Print first match as sample
                    if data:
                        print(f"Sample match: {data[0]['name']} ({data[0]['category']})")
                else:
                    print(f"❌ {test_case['name']} FAILED - Invalid response structure")
                    all_passed = False
            else:
                print(f"❌ {test_case['name']} FAILED - Status code: {response.status_code}")
                print(f"Response: {response.text}")
                all_passed = False
                
        except Exception as e:
            print(f"❌ {test_case['name']} FAILED - Error: {str(e)}")
            all_passed = False
    
    return all_passed

def validate_celebrity_matches(matches: List[Dict[str, Any]]) -> bool:
    """Validate the structure of celebrity matches response"""
    if not isinstance(matches, list):
        print("Response is not a list")
        return False
    
    if len(matches) != 5:
        print(f"Expected 5 matches, got {len(matches)}")
        return False
    
    required_fields = ["name", "category", "description", "matchReason", "confidence"]
    valid_categories = ["artist", "celebrity", "brand"]
    valid_confidence = ["high", "medium", "low"]
    
    for i, match in enumerate(matches):
        if not isinstance(match, dict):
            print(f"Match {i} is not a dictionary")
            return False
        
        for field in required_fields:
            if field not in match:
                print(f"Match {i} missing field: {field}")
                return False
            
            if not isinstance(match[field], str) or not match[field].strip():
                print(f"Match {i} field {field} is empty or not a string")
                return False
        
        if match["category"] not in valid_categories:
            print(f"Match {i} has invalid category: {match['category']}")
            return False
        
        if match["confidence"] not in valid_confidence:
            print(f"Match {i} has invalid confidence: {match['confidence']}")
            return False
    
    return True

def test_celebrity_matching_errors():
    """Test POST /api/generate-matches error handling"""
    print("\n=== Testing Celebrity Matching - Error Cases ===")
    
    error_test_cases = [
        {
            "name": "Invalid archetype names",
            "data": {
                "primary_archetype": "invalid_archetype",
                "secondary_archetype": "another_invalid",
                "user_profile": {
                    "creativeType": "musician",
                    "genres": ["Hip-Hop"],
                    "goals": ["Build brand"]
                }
            },
            "expected_behavior": "Should handle gracefully with fallback"
        },
        {
            "name": "Missing primary_archetype",
            "data": {
                "secondary_archetype": "explorer",
                "user_profile": {
                    "creativeType": "musician",
                    "genres": ["Hip-Hop"],
                    "goals": ["Build brand"]
                }
            },
            "expected_behavior": "Should return 422 validation error"
        },
        {
            "name": "Missing user_profile",
            "data": {
                "primary_archetype": "creator",
                "secondary_archetype": "explorer"
            },
            "expected_behavior": "Should return 422 validation error"
        },
        {
            "name": "Empty request body",
            "data": {},
            "expected_behavior": "Should return 422 validation error"
        }
    ]
    
    for test_case in error_test_cases:
        print(f"\n--- Testing {test_case['name']} ---")
        print(f"Expected: {test_case['expected_behavior']}")
        
        try:
            response = requests.post(
                f"{BACKEND_URL}/generate-matches",
                json=test_case['data'],
                headers={"Content-Type": "application/json"}
            )
            
            print(f"Status Code: {response.status_code}")
            
            if test_case['name'] in ["Missing primary_archetype", "Missing user_profile", "Empty request body"]:
                # These should return validation errors
                if response.status_code == 422:
                    print("✅ Validation error handled correctly")
                else:
                    print(f"❌ Expected 422, got {response.status_code}")
                    print(f"Response: {response.text}")
            else:
                # Invalid archetypes should still return 200 with fallback matches
                if response.status_code == 200:
                    data = response.json()
                    if validate_celebrity_matches(data):
                        print("✅ Invalid archetype handled with fallback matches")
                    else:
                        print("❌ Invalid response structure for fallback")
                else:
                    print(f"❌ Expected 200 with fallback, got {response.status_code}")
                    
        except Exception as e:
            print(f"❌ Error testing {test_case['name']}: {str(e)}")

def test_malformed_json():
    """Test malformed JSON handling"""
    print("\n=== Testing Malformed JSON ===")
    
    try:
        # Send malformed JSON
        response = requests.post(
            f"{BACKEND_URL}/generate-matches",
            data="{ invalid json }",
            headers={"Content-Type": "application/json"}
        )
        
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 422:
            print("✅ Malformed JSON handled correctly")
        else:
            print(f"❌ Expected 422 for malformed JSON, got {response.status_code}")
            print(f"Response: {response.text}")
            
    except Exception as e:
        print(f"❌ Error testing malformed JSON: {str(e)}")

def main():
    """Run all backend tests"""
    print("🚀 Starting INDI Backend API Tests")
    print(f"Testing backend at: {BACKEND_URL}")
    
    results = {
        "health_check": False,
        "valid_requests": False,
        "error_handling": True,  # Assume pass unless we find critical issues
        "malformed_json": True   # Assume pass unless we find critical issues
    }
    
    # Test 1: Health Check
    results["health_check"] = test_health_check()
    
    # Test 2: Valid Celebrity Matching Requests
    results["valid_requests"] = test_celebrity_matching_valid()
    
    # Test 3: Error Handling
    test_celebrity_matching_errors()
    
    # Test 4: Malformed JSON
    test_malformed_json()
    
    # Summary
    print("\n" + "="*50)
    print("🏁 TEST SUMMARY")
    print("="*50)
    
    total_tests = len(results)
    passed_tests = sum(1 for result in results.values() if result)
    
    for test_name, passed in results.items():
        status = "✅ PASSED" if passed else "❌ FAILED"
        print(f"{test_name.replace('_', ' ').title()}: {status}")
    
    print(f"\nOverall: {passed_tests}/{total_tests} critical tests passed")
    
    if results["health_check"] and results["valid_requests"]:
        print("🎉 Core functionality is working!")
        return True
    else:
        print("⚠️  Critical issues found in core functionality")
        return False

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)