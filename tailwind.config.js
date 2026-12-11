import { colors } from './src/config/colors.ts';


/** @type {import('tailwindcss').Config} */

export default {

  content: [

    "./index.html",

    "./src/**/*.{js,ts,jsx,tsx}",

  ],

  theme: {

    extend: {

       colors: {

        customRed: '#E44456',

        // Nesta Toys Color Palette - imported from colors.ts

        ...colors,

      },

    },

  },

  plugins: [],

};
