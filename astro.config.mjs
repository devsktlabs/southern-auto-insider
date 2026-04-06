import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({ site: 'https://southernautoinsider.com', integrations: [sitemap()], build: { assets: 'inline' } });
