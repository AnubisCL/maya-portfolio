/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 三丽鸥风格主要颜色
        primary: {
          50: '#fff0f7',
          100: '#ffd9ec',
          200: '#ffb3da',
          300: '#ff85c1',
          400: '#ff5aac',
          500: '#ff3399',
          600: '#e61986',
          700: '#cc0073',
          800: '#b30060',
          900: '#99004c',
        },
        // 粉色系
        pink: {
          50: '#fff5f7',
          100: '#ffe8f0',
          200: '#ffccd9',
          300: '#ffb3c6',
          400: '#ff99b3',
          500: '#ff80a0',
          600: '#ff668c',
          700: '#ff4d79',
          800: '#ff3366',
          900: '#ff1a52',
        },
        // 蓝色系
        blue: {
          50: '#f0f7ff',
          100: '#e0f0ff',
          200: '#bfdbff',
          300: '#99ccff',
          400: '#73b3ff',
          500: '#4d99ff',
          600: '#2680ff',
          700: '#0066ff',
          800: '#004cbf',
          900: '#003380',
        },
        // 黄色系
        yellow: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
        // 紫色系
        purple: {
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
        },
        // 明亮背景色
        light: {
          50: '#ffffff',
          100: '#f9fafb',
          200: '#f3f4f6',
          300: '#e5e7eb',
          400: '#d1d5db',
          500: '#9ca3af',
          600: '#6b7280',
          700: '#4b5563',
          800: '#1f2937',
          900: '#111827',
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-down': 'slideDown 0.6s ease-out',
        'scale-in': 'scaleIn 0.5s ease-out',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
