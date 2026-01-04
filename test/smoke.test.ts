import { describe, expect, it } from 'vitest';

import { helloTool } from '../src/tools/helloTool.js';

describe('smoke', () => {
	it('helloTool returns greeting', async () => {
		const result = await helloTool.handler(
			{ name: 'Ada', excitement: 2 },
			{ logger: console as any, requestId: 'r1' }
		);
		expect(result.error).toBe(false);
		if (!result.error) {
			expect(result.data.greeting).toContain('Ada');
		}
	});
});
