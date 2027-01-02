// Conventional Commits, enforced by the commit-msg hook (lefthook.yml) and by the CI "commitlint" job.
// Scopes are optional; when present they must identify a workspace package (by full name, unscoped
// name, or with an alternate scope prefix such as @lush/ui) or be one of the fixed scopes.
import { readdirSync, readFileSync, existsSync } from 'node:fs';

const workspacePackages = ['apps', 'configs', 'packages', 'plugins'].flatMap((dir) => {
	if (!existsSync(dir)) return [];
	return readdirSync(dir, { withFileTypes: true })
		.filter((entry) => entry.isDirectory() && existsSync(`${dir}/${entry.name}/package.json`))
		.map((entry) => JSON.parse(readFileSync(`${dir}/${entry.name}/package.json`, 'utf8')).name);
});

const workspaceUnscoped = [
	...new Set(workspacePackages.map((name) => name.replace(/^@[^/]+\//, '')))
];
const fixedScopes = ['deps', 'release', 'ci', 'repo'];
const allowedScopes = [...new Set([...workspacePackages, ...workspaceUnscoped, ...fixedScopes])];

export default {
	extends: ['@commitlint/config-conventional'],
	plugins: [
		{
			rules: {
				'scope-workspace': ({ scope }) => {
					if (!scope) return [true];
					if (allowedScopes.includes(scope)) return [true];
					const unscoped = scope.replace(/^@[^/]+\//, '');
					if (workspaceUnscoped.includes(unscoped)) return [true];
					return [
						false,
						`scope must be a workspace package (${workspaceUnscoped.join(', ')}) or one of [${fixedScopes.join(', ')}]`
					];
				}
			}
		}
	],
	rules: {
		'scope-enum': [0],
		'scope-workspace': [2, 'always'],
		// Existing history uses sentence case ("chore: Fixing lock file").
		'subject-case': [0],
		'body-max-line-length': [0],
		'footer-max-line-length': [0]
	}
};
