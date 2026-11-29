# Domain Docs

How engineering skills should consume this repository's domain documentation.

## Before exploring, read these

- `GLOSSARY.md` at the repository root, or `GLOSSARY-MAP.md` if it exists.
- Relevant ADRs in `docs/adr/`.

If these files do not exist, proceed silently. The `/domain-modeling` skill creates them lazily when terms or decisions are resolved.

## File structure

This is a single-context repository:

```
/
├── GLOSSARY.md
├── docs/adr/
└── src/
```

## Use the glossary's vocabulary

Use terms defined in `GLOSSARY.md` consistently. If an output conflicts with a relevant ADR, surface the conflict explicitly rather than silently overriding it.
