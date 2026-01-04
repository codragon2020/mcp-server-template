import { z } from 'zod/v4';
import { defineTool } from '@your-scope/mcp-server-kit';

import { getRandomQuote } from '../services/exampleService.js';

export const getRandomQuoteTool = defineTool({
	name: 'get_random_quote',
	description: 'Fetches a random quote from a public API (no key).',
	inputSchema: z.object({}),
	handler: async (_input) => {
		return getRandomQuote();
	},
});
