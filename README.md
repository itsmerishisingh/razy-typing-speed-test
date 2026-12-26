# RAZY Typing Speed Test

Test your typing speed and accuracy in the browser. Type a short passage exactly as shown and watch live WPM, accuracy, time and level update as you go. Your best score is saved only in your own browser.

Built by **Rishi Singh (RAZY)**, a full-stack developer and product/brand designer based in Ranchi, India.

## Features

- Four rotating passages with per-character correct/incorrect highlighting
- Timer starts on the first keystroke; live WPM (standard 5 characters = 1 word)
- Live accuracy, elapsed time and level (Starting → Expert)
- Best WPM remembered in `localStorage`; restart or next-passage controls
- Responsive on phone and desktop; no sign-up, no uploads

## Run locally

No build step and no dependencies. Serve the folder with any static server:

```bash
npm start
# or: python3 -m http.server 8000
```

Then open the printed local address in your browser.

## Tests

The typing maths lives in `src/typing.js` as pure functions, covered by Node's built-in test runner:

```bash
npm test
```

## Tech

Plain HTML, CSS and JavaScript (ES modules). The design follows the RAZY portfolio language: warm paper background, deep ink text, vermilion accent and serif display headings.

## Licence

MIT — see [LICENSE](LICENSE).
