export interface Tool {
	/** 页面文件名，也是路由：src/pages/<slug>.astro → /<slug> */
	slug: string;
	name: string;
	/** 同时用于首页卡片、页面 description 和结构化数据 */
	description: string;
	icon: "weather" | "currency" | "qrcode" | "image" | "express";
}

export const tools: Tool[] = [
	{
		slug: "weather",
		name: "天气查询",
		description:
			"输入城市名，查看实时天气与未来几天的预报，数据来自 Open-Meteo，不需要 API Key。",
		icon: "weather",
	},
	{
		slug: "currency",
		name: "汇率转换",
		description:
			"按欧洲央行最新汇率在两种货币之间换算金额，不需要 API Key，断网时用上次缓存的汇率。",
		icon: "currency",
	},
	{
		slug: "qrcode",
		name: "二维码生成",
		description:
			"把一段文字或网址变成可以扫码的二维码图片，全程在浏览器里生成，不上传内容。",
		icon: "qrcode",
	},
	{
		slug: "image",
		name: "图片处理",
		description:
			"在浏览器里压缩图片、调整尺寸、转换格式，文件不会上传到任何服务器。",
		icon: "image",
	},
	{
		slug: "express",
		name: "快递查询",
		description:
			"输入快递单号查看物流轨迹；服务端没配置物流接口时，降级为复制单号并打开快递公司官网。",
		icon: "express",
	},
];

/** 页面按 slug 取自己的工具信息，登记错了直接让构建失败。 */
export function getTool(slug: string): Tool {
	const tool = tools.find((item) => item.slug === slug);
	if (!tool) throw new Error(`src/data/tools.ts 里没有登记工具：${slug}`);
	return tool;
}
