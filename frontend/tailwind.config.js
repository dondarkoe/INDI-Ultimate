/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Base
        background: '#0a0a0a',
        foreground: '#ffffff',
        card: 'rgba(255, 255, 255, 0.05)',
        
        // Brand
        primary: { DEFAULT: '#8B5CF6', foreground: '#ffffff' },
        secondary: { DEFAULT: '#EC4899', foreground: '#ffffff' },
        
        // Status
        success: '#10B981',
        warning: '#F59E0B',
        error: '#EF4444',
        info: '#3B82F6',
        
        // 12 Archetype Colors
        innocent: '#FFD93D',
        explorer: '#FF6B35',
        sage: '#6BCB77',
        hero: '#C1121F',
        outlaw: '#4D4C7D',
        magician: '#9D4EDD',
        lover: '#FF006E',
        caregiver: '#FFA69E',
        creator: '#F72585',
        jester: '#FFBE0B',
        everyman: '#8AC926',
        ruler: '#4361EE',
      },
      fontFamily: {
        // Primary: Serif fonts (elegant, readable)
        'serif': ['Georgia', 'Palatino', 'Times New Roman', 'serif'],
        
        // Secondary: Monospace fonts (technical, modern)
        'mono': ['Courier New', 'Courier', 'Monaco', 'monospace'],
        
        // Default sans (fallback)
        'sans': ['System', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      spacing: {
        'xxs': '4px', 'xs': '8px', 's': '12px', 'm': '16px',
        'l': '24px', 'xl': '32px', 'xxl': '48px',
      },
      borderRadius: {
        'small': '8px', 'medium': '12px', 'large': '16px',
        'xl': '24px', 'full': '9999px',
      },
      fontSize: {
        'caption': '12px', 'body-small': '14px', 'body': '16px',
        'body-large': '18px', 'h4': '20px', 'h3': '24px',
        'h2': '32px', 'h1': '40px',
      },
    },
  },
  plugins: [],
}
