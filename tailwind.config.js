/** @type {import('tailwindcss').Config} */
export default {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			colors: {
				ink: "#1D1D1F",
				soft: "#62626A",
				line: "#E3E8F0",
				mist: "#F4F7FC",
				ice: "#E3EFFF",
				sky: "#8CC4FF",
				blue: "#0A62F0",
				deep: "#0846B4",
				peach: "#FFD8BF",
				coral: "#F9683A",
				leaf: "#168A5B",
			},
			fontFamily: {
				// San Francisco on Apple devices; Inter, its closest web match, elsewhere
				sans: ["-apple-system", "BlinkMacSystemFont", '"SF Pro Display"', '"SF Pro Text"', '"Inter"', "system-ui", "sans-serif"],
			},
			boxShadow: {
				card: "0 1px 2px rgb(24 48 96 / 0.04), 0 8px 24px -12px rgb(24 48 96 / 0.12)",
				lift: "0 2px 4px rgb(24 48 96 / 0.05), 0 28px 56px -24px rgb(24 48 96 / 0.32)",
			},
		},
	},
	plugins: [],
};
