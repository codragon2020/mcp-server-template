export type EnvConfig = {
	LOG_LEVEL?: string;
	HTTP_TIMEOUT_MS?: number;
};

export function readEnv(): EnvConfig {
	const HTTP_TIMEOUT_MS = process.env.HTTP_TIMEOUT_MS
		? Number(process.env.HTTP_TIMEOUT_MS)
		: undefined;

	const base: EnvConfig = process.env.LOG_LEVEL
		? { LOG_LEVEL: process.env.LOG_LEVEL }
		: {};

	if (HTTP_TIMEOUT_MS !== undefined && Number.isFinite(HTTP_TIMEOUT_MS)) {
		return { ...base, HTTP_TIMEOUT_MS };
	}

	return base;
}
