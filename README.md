# tmpl-javascript-npm-next

KubeRocketCI template for a web app built with Next.js 16 (App Router), React 19 and TypeScript, packaged as a standalone Node.js server.

## Stack

| Component       | Version                                         |
| --------------- | ----------------------------------------------- |
| Node.js         | 24 LTS to build, `node:26.2.0-alpine3.23` image |
| Next.js         | 16 (`output: 'standalone'`)                     |
| React           | 19                                              |
| TypeScript      | 6                                               |
| Styling         | Tailwind CSS 4                                  |
| Package manager | npm                                             |
| Tests           | Vitest, Testing Library, V8 coverage            |
| Lint            | ESLint 9 with `eslint-config-next`, Prettier    |

ESLint stays on 9 because `eslint-plugin-react` inside `eslint-config-next` does not run on ESLint 10 yet.

## Scripts

```bash
npm ci                  # install dependencies
npm run dev             # dev server on http://localhost:3000
npm run build           # production build to .next/
npm run type-check      # tsc
npm run lint            # ESLint
npm run format:check    # Prettier
npm test                # run the tests
npm run test:coverage   # tests with coverage
```

## Docker

The Dockerfile copies `.next/standalone`, `.next/static` and `public/`, so build first. The server listens on port 8080.

```bash
npm ci && npm run build
docker build -t tmpl-javascript-npm-next .
docker run --rm -p 8080:8080 tmpl-javascript-npm-next
```

## License

Apache License 2.0, see [LICENSE](LICENSE).
