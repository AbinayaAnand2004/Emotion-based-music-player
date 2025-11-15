/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Custom values used in ProfileCard
      perspective: {
        500: '500px', // used for card wrapper
      },
      scale: {
        80: '0.8', // initial scale for glow effect
      },
      blur: {
        30: '30px',
        36: '36px',
      },
      colors: {
        'profile-bg': '#242424', // optional background color
      },
      spacing: {
        '80svh': '80svh', // card height
        '70svh': '70svh',
        '60svh': '60svh',
      },
      borderRadius: {
        '30px': '30px', // card border radius
      },
      maxHeight: {
        '540px': '540px',
        '450px': '450px',
        '380px': '380px',
        '320px': '320px',
      },
    },
  },
  plugins: [],
};
