import type { Tool } from "../data/tools";

const SITE_NAME = "Web Toolbox";

/** 首页用：告诉搜索引擎这是一个网站，以及它有哪些工具页面。 */
export function webSite(url: string, description: string, tools: Tool[]) {
	return {
		"@context": "https://schema.org",
		"@type": "WebSite",
		name: SITE_NAME,
		description,
		url,
		inLanguage: "zh-CN",
		hasPart: tools.map((tool) => ({
			"@type": "WebApplication",
			name: tool.name,
			url: new URL(`/${tool.slug}`, url).href,
		})),
	};
}

/** 工具页用：让搜索结果有机会展示成应用卡片。 */
export function webApplication(tool: Tool, url: string) {
	return {
		"@context": "https://schema.org",
		"@type": "WebApplication",
		name: `${tool.name} — ${SITE_NAME}`,
		description: tool.description,
		url,
		applicationCategory: "UtilitiesApplication",
		operatingSystem: "Any",
		inLanguage: "zh-CN",
		offers: { "@type": "Offer", price: "0", priceCurrency: "CNY" },
	};
}
