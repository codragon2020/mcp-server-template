import { createLogger, createStdioMcpServer } from '@your-scope/mcp-server-kit';

import { readEnv } from './config/env.js';
import { tools } from './tools/index.js';

const env = readEnv();
const logger = createLogger((env.LOG_LEVEL as any) ?? 'info');

await createStdioMcpServer({
	name: 'mcp-server-template',
	version: '0.1.0',
	tools,
	logger,
});
