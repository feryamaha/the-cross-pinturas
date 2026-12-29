/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        container: {
            center: true,
            padding: "2rem",
            screens: {
                '2xl': '1400px',
            },
        },
        extend: {

            fontFamily: {
                Inter: ['var(--font-inter)'],
                Poppins: ['var(--font-poppins)'],
            },
            colors: {
                'primary': '#D7263D',
                'primary-dark': '#A81B30',
                'base': '#F7F8FA',
                'surface': '#ECEEF3',
                'line': '#DADEE7',
                'ink': '#141926',
                'ink2': '#565D6D',
                'paper': '#F7F8FA',
            },
            borderRadius: {
                'card': '14px',
                'pill': '50px',
            },
            maxWidth: {
                grid: '75rem',
                'content-desc-hero': '45rem',
                'read-hero': '44rem',
                'left-cont-footer': '20.25rem',

            },

            keyframes: {},
            animation: {},

        },

        screens: {
            '@tablet': '640px',
            // => @media (min-width: 640px) { ... }

            '@laptop': '768px',
            // => @media (min-width: 768px) { ... }

            '@desktop': '1280px',
            // => @media (min-width: 1024px) { ... }

        },
    },
    plugins: [require('tailwindcss-animate')],
};
