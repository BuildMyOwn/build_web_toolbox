import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// 部署后换成自己的域名；canonical 和 sitemap 都靠它拼绝对地址
const site = process.env.SITE_URL ?? "https://web-toolbox.pages.dev";

export default defineConfig({
	site,
	integrations: [sitemap()],
	vite: {
		plugins: [tailwindcss()],
	},
});
