/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                background: "#050505", // Deep black from Video 1
                brandPurple: "#8B5CF6", // Based on RX Creative purple
                brandPink: "#D946EF",
            },
            backgroundImage: {
                'glass-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 100%)',
            }
        },
    },
    plugins: [],
};