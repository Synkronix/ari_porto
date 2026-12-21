# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

## Headless CMS (Decap CMS)

Portfolio content is stored as JSON in `src/content/` and loaded by `src/content/index.ts`, with `src/data/portfolio.ts` kept as the static fallback. The Decap CMS admin is served at `/admin` from `public/admin/`.

### Local editing

1. Run `npx decap-server` in one terminal (the local backend is enabled with `local_backend: true` in `public/admin/config.yml`).
2. Run `npm run dev` in another terminal.
3. Open `http://localhost:5173/admin/`.

Edits are written directly to `src/content/*.json`; uploaded images are saved to `public/artwork/` and referenced as `/artwork/<file>`.

### Deploy authentication

- **Netlify (default):** the config uses the `git-gateway` backend. Deploy the site to Netlify, enable **Identity** and **Git Gateway** in the site dashboard, then invite your admin email under Identity → Users. `/admin` will be available on your deployed domain.
- **GitHub backend:** replace the `backend` block in `public/admin/config.yml` with:

  ```yaml
  backend:
    name: github
    repo: your-username/your-repo
    branch: main
  ```

  Then register a GitHub OAuth app / authentication provider for Netlify as described in the Decap GitHub backend docs, or use Decap Turbo for hosted GitHub auth.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
