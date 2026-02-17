import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';

import prettierPlugin from 'eslint-plugin-prettier';

const eslintConfig = defineConfig([
	// ✅ Next.js 기본 권장 설정 유지
	...nextVitals,

	// ✅ Ignore 설정 유지
	globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),

	// ✅ 추가 커스텀 규칙 (예전 .eslintrc.js 내용 포함)
	{
		plugins: {
			prettier: prettierPlugin,
		},

		rules: {
			// 선언되지 않은 변수 방지
			'no-undef': 'error',

			// Prettier 규칙 적용
			'prettier/prettier': [
				'error',
				{
					singleQuote: true,
					semi: true,
					useTabs: true,
					tabWidth: 2,
					trailingComma: 'all',
					printWidth: 80,
					bracketSpacing: true,
					arrowParens: 'avoid',
				},
			],
		},
	},
]);

export default eslintConfig;
