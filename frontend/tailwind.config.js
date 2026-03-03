/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'os-dark': '#0f172a',
                'os-accent': '#38bdf8',
            }
        },
    },
    plugins: [],
}
