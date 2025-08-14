import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: 'class',
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        DINABold: ["var(--font-din-alternate-bold)"],
        DINAMedium: ["var(--font-din-alternate-medium)"],
        DINARegular: ["var(--font-din-alternate-regular)"],
        poppins: ['Poppins', 'sans-serif'],
        nohemiRegular: ["var(--font-nohemi-regular)"],
        nohemiMedium: ["var(--font-nohemi-medium)"],
        nohemiSemiBold: ["var(--font-nohemi-semibold)"],

      },
      colors: {
        

        primary: {
          1:'var(--color-primary-1)',
          2:'var(--color-primary-2)',
          3:'var(--color-primary-3)',
          4:'var(--color-primary-4)',
        },
        secondary: {
          1:'var(--color-secondary-1)',
          2:'var(--color-secondary-2)',
          3:'var(--color-secondary-3)',
          4:'var(--color-secondary-4)',
          5:'var(--color-secondary-5)',
          6:'var(--color-secondary-6)',
          7:'var(--color-secondary-7)',
        },
        background:"var(--background)",
        textprimary:"var(--text-primary)"
      
      },
      fontSize: {
        heading: 'var(--font-size-heading)',
      },
      lineHeight: {
        heading: 'var(--line-height-heading)', 
      }
    },

    screens: {
      '2xl': {'max': '1535px'},
      // => @media (max-width: 1535px) { ... }
      'xl': {'max': '1260px'},
      // => @media (max-width: 1279px) { ... }
      'lg': {'max': '1023px'},
      // => @media (max-width: 1023px) { ... }
      'md': {'max': '767px'},
      // => @media (max-width: 767px) { ... }
      'sm': {'max': '639px'},
      // => @media (max-width: 639px) { ... }
    }
  },
  plugins: [],
};
export default config;
