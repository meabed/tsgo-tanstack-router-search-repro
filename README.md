# tsgo TanStack Router search-schema regression repro

Minimal reproduction for a `@typescript/native-preview` (tsgo) regression introduced in
`7.0.0-dev.20260624.1`. See ISSUE.md for the full write-up.

    npm install
    npx tsr generate
    npx tsgo --noEmit     # TS2322 on tsgo >= 20260624.1
    npx tsc  --noEmit     # clean (stable TypeScript)
