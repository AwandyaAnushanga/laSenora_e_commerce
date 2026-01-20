/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#0A3F2F', // Emerald Luxury
                accent: '#D4AF37',  // Soft Gold
                background: '#F9F9F5', // Ivory Cream
                text: '#1A1A1A',    // Charcoal
                secondary: '#E0C0C0', // Rose Dust
            },
            fontFamily: {
                serif: ['"Playfair Display"', 'serif'],
                sans: ['"Lato"', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
