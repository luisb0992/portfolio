const defaultTheme = require('tailwindcss/defaultTheme');

/** Colores semánticos → variables CSS (canales RGB) para tema claro/oscuro y utilidades con alpha. */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
	content: ['./src/**/*.{vue,js,ts,jsx,tsx}'],
	theme: {
		extend: {
			colors: {
				bg: token('bg'),
				raised: token('raised'),
				surface: token('surface'),
				'surface-hi': token('surface-hi'),
				ink: token('ink'),
				strong: token('ink-strong'),
				muted: token('ink-muted'),
				line: token('line'),
				brand: token('brand'),
				'brand-deep': token('brand-deep'),
				accent: token('accent'),
				'accent-ink': token('accent-ink'),
				'accent-on': token('accent-on'),
			},
			fontFamily: {
				sans: ['"Bricolage Grotesque Variable"', ...defaultTheme.fontFamily.sans],
			},
			borderRadius: {
				card: '1rem',
				media: '0.75rem',
			},
			transitionTimingFunction: {
				out: 'cubic-bezier(0.16, 1, 0.3, 1)',
			},
		},
	},
	plugins: [],
};
