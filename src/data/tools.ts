export interface Tool {
	/** 页面文件名，也是路由：src/pages/<slug>.astro → /<slug> */
	slug: string;
	name: string;
	description: string;
	icon: "weather" | "currency" | "qrcode" | "image" | "express";
}

export const tools: Tool[] = [
	{
		slug: "weather",
		name: "天气查询",
		description: "输入城市名，查看实时天气与未来几天的预报。",
		icon: "weather",
	},
	{
		slug: "currency",
		name: "汇率转换",
		description: "按最新汇率在两种货币之间换算金额。",
		icon: "currency",
	},
	{
		slug: "qrcode",
		name: "二维码生成",
		description: "把一段文字或网址变成可以扫码的二维码图片。",
		icon: "qrcode",
	},
	{
		slug: "image",
		name: "图片处理",
		description: "在浏览器里压缩图片、调整尺寸、转换格式，文件不会上传。",
		icon: "image",
	},
	{
		slug: "express",
		name: "快递查询",
		description: "输入快递单号查看物流轨迹；服务端没配置物流接口时降级到官网查询。",
		icon: "express",
	},
];
