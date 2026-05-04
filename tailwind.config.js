import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['"DM Sans"', ...defaultTheme.fontFamily.sans],
                display: ['Fraunces', 'Georgia', 'serif'],
            },
            colors: {
                harbor: {
                    paper: '#edf3ff',
                    cream: '#f8fbff',
                    ink: '#12203a',
                    muted: '#5b6b86',
                    clay: '#ff6b4a',
                    pine: '#1b3a8a',
                    sand: '#c9d7ff',
                    sage: '#4cc9b0',
                    night: '#0a1228',
                },
            },
        },
    },

    plugins: [forms],
};
