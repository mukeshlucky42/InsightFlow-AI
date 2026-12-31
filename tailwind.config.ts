import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}','./components/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ink:'#182230', muted:'#667085', brand:'#6658E8', canvas:'#F6F7FB' }, boxShadow: { soft:'0 8px 30px rgba(24,34,48,.06)' } } }, plugins: [] };
export default config;
