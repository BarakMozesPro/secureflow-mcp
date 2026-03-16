// @ts-check

import baseConfig from '@secureflow/mcp-eslint-config';

export default [
    ...baseConfig,
    {
        settings: {
            'import/internal-regex': '^@secureflow/mcp-(server|core)'
        }
    }
];
