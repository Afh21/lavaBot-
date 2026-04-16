/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	darkMode: 'class',
	theme: {
		extend: {
			colors: {
				primary: "#1152d4",
				"background-light": "#f6f6f8",
				"background-dark": "#101622",
			},
			fontFamily: {
				sans: ["Inter", "sans-serif"],
				display: ["Inter", "sans-serif"],
			},
		},
	},
	plugins: [],
}
