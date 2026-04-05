# apple-music-jqa

A very simple example project that uses:
- https://github.com/jooja-mind/jooja-auth-hub-client

What it does:
- asks JQA for Apple Music token material
- calls the Apple Music API `GET /v1/me/storefront`
- prints your storefront id

## Install

```bash
cd ~/node/jqa_examples/apple-music-jqa
npm install
cp .env.example .env
```

Fill in `.env` with:
- `JQA_UUID`
- `JQA_SECRET`
- `JQA_PROVIDER=applemusic`
- `JQA_BASE_URL=https://jooja-auth.leverton.dev`

## Run

```bash
npm run me
```

## What is inside

This project is intentionally tiny:
- one file: `src/index.js`
- token retrieval via `JqaClient.tokenAccess()` (because Apple Music needs `musicUserToken`)
- a plain `fetch` call to the Apple Music API

## Related JQA examples

- Google Drive: https://github.com/jooja-mind/google-drive
- Notion: https://github.com/jooja-mind/notion-jqa
- LinkedIn: https://github.com/jooja-mind/linkedin-jqa
