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
                'gray-border-card': '#232833',
                'gray-area-favorite': '#14171F',
                'gray-hover-btn-slide': '#1B1F2A',
            },
            maxWidth: {
                grid: '77.5rem',
                'card-item': '20rem',
                'card-step': '37rem',
                'logo-size-mb': '10rem',
                'nav-header': '48.3rem',
                'left-cont-footer': '20.25rem',
                'content-desc-hero': '41.3rem',

            },

            width: {
                'area-cards-mobile': '43.75rem',
            },

            height: {

                'area-image-card': '12rem',
                'area-cards-mobile': '15.3rem',
                'area-cards-desk': '26.7rem',
                'area-banner': '29.5rem',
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
