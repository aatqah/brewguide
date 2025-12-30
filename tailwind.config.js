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
                sans: ['Figtree', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                'coffee': {
                    'burgundy': '#6f1d1b',
                    'brown': '#432818',
                    'caramel': '#99582a',
                    'gold': '#bb9457',
                    'cream': '#ffe6a7',
                },
            },
        },
    },

    plugins: [forms],
};
