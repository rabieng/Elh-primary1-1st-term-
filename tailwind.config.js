/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        elh: {
          sky: '#3ABEF9',       // الأزرق السماوي للأمان
          yellow: '#FFD23F',    // الأصفر الشمسي للطاقة
          orange: '#FF7D29',    // البرتقالي البراق للأزرار
          mint: '#3559E0',      // الأخضر للنجاح
          purple: '#A555EC',    // البنفسجي للمكافآت
          bg: '#E0F4FF',        // خلفية خفيفة ومريحة للعين
        },
      },
      borderRadius: {
        'child': '2.5rem',     // حواف منحنية كرتونية دائمة
      },
      animation: {
        'bounce-gentle': 'bounceGentle 2s infinite',
        'pop': 'pop 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      },
      keyframes: {
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(-4%)' },
          '50%': { transform: 'translateY(0)' },
        },
        pop: {
          '0%': { transform: 'scale(0.8)' },
          '100%': { transform: 'scale(1)' },
        }
      }
    },
  },
  plugins: [],
}
