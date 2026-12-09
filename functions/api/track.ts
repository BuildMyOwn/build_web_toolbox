interface Env {
	TRACK_API_URL?: string;
	TRACK_API_KEY?: string;
}

interface Context {
	request: Request;
	env: Env;
}

function json(body: unknown, status = 200) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { "content-type": "application/json; charset=utf-8" },
	});
}

/** 单号只允许字母和数字，避免把任意内容拼进上游查询参数。 */
const NUMBER_PATTERN = /^[A-Za-z0-9]{6,20}$/;

export async function onRequestGet({ request, env }: Context) {
	const url = new URL(request.url);
	const carrier = url.searchParams.get("carrier") ?? "";
	const number = url.searchParams.get("number") ?? "";

	if (!carrier || !NUMBER_PATTERN.test(number)) {
		return json({ error: "参数不合法：需要 carrier 和 6–20 位字母数字单号。" }, 400);
	}

	// 密钥只存在于服务端环境变量里，浏览器永远拿不到
	if (!env.TRACK_API_URL || !env.TRACK_API_KEY) {
		return json(
			{
				error: "服务端还没有配置物流接口（TRACK_API_URL / TRACK_API_KEY）。",
				code: "NOT_CONFIGURED",
			},
			501,
		);
	}

	const upstream = new URL(env.TRACK_API_URL);
	upstream.searchParams.set("carrier", carrier);
	upstream.searchParams.set("number", number);

	const response = await fetch(upstream, {
		headers: { authorization: `Bearer ${env.TRACK_API_KEY}` },
	});

	if (!response.ok) {
		return json({ error: `上游物流接口返回 ${response.status}。` }, 502);
	}

	return new Response(await response.text(), {
		headers: { "content-type": "application/json; charset=utf-8" },
	});
}
