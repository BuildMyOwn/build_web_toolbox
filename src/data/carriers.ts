export interface Carrier {
	/** 传给 /api/track 的公司代码 */
	code: string;
	name: string;
	/** 官网首页：接口没配置时，用户在这里粘贴单号查询 */
	home: string;
}

export const carriers: Carrier[] = [
	{ code: "sf", name: "顺丰速运", home: "https://www.sf-express.com/" },
	{ code: "zto", name: "中通快递", home: "https://www.zto.com/" },
	{ code: "yto", name: "圆通速递", home: "https://www.yto.net.cn/" },
	{ code: "yd", name: "韵达快递", home: "https://www.yundaex.com/" },
	{ code: "sto", name: "申通快递", home: "https://www.sto.cn/" },
	{ code: "jd", name: "京东物流", home: "https://www.jdl.com/" },
];
