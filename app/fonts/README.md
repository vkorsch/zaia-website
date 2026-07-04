Place future local font files here, for example:

- `ClashDisplay-Variable.woff2`
- `Satoshi-Regular.woff2`

When the files are available, wire them in `app/layout.tsx` with
`next/font/local` and map their variables to `--font-display-stack` and
`--font-body-stack` in `app/globals.css`.
