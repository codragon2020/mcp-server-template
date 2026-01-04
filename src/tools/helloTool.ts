import { z } from 'zod/v4';
import { defineTool, ok } from '@your-scope/mcp-server-kit';

export const helloTool = defineTool({
	name: 'hello_tool',
	description: 'Returns a friendly greeting.',
	inputSchema: z.object({
		name: z.string().min(1),
		excitement: z.number().int().min(1).max(5).optional(),
	}),
	handler: async ({ name, excitement }) => {
		const bangs = '!'.repeat(excitement ?? 1);
		return ok({ greeting: `Hello, ${name}${bangs}` });
	},
});
