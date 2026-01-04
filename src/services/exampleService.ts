import { httpJson, mapHttpErrorToToolError } from '@your-scope/mcp-server-kit';
import type { ToolResult } from '@your-scope/mcp-server-kit';
import { ok } from '@your-scope/mcp-server-kit';

type QuoteApiResponse = {
	content: string;
	author: string;
};

export async function getRandomQuote(): Promise<
	ToolResult<{ quote: string; author: string }>
> {
	try {
		const res = await httpJson<QuoteApiResponse>(
			'https://api.quotable.io/random'
		);
		return ok({ quote: res.content, author: res.author });
	} catch (err) {
		return mapHttpErrorToToolError(err);
	}
}
