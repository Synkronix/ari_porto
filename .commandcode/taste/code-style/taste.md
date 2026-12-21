# Code Style

- Wants component code modular and clean: presentational pieces split into small reusable primitives, and all copy/content centralized in `src/data/` rather than inlined in components. Confidence: 0.75
- Dislikes unnecessary inline comments in code; prefers self-documenting code that stays free of inline commentary. Confidence: 0.75
- Expects the build to be verified after refactors/redesigns (`npm run build`, plus lint) and any TypeScript or styling errors fixed before reporting done. Confidence: 0.7
- Wants data-driven content (e.g. CMS/JSON content files) to be read through a typed loader with a complete static fallback, so the app can never render blank or error when content is missing. Confidence: 0.6
