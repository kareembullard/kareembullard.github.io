# kareembullard.github.io

Live: [https://kareembullard.github.io/](https://kareembullard.github.io/)

The main page for all my small apps: 16 of them, in four lanes. Swipe sideways for the next app, two fingers up or down for the next lane, pinch for the map. On a computer the arrow keys do the same.

Plain HTML, CSS and JavaScript. No build step, no accounts, no trackers.

## What is where

- `content.js` - all the words: app names, lanes, certifications, skills and the "Work with me" link
- `look.js` and `look.css` - the shared look of every app: its color, its picture, its fonts and the swiping
- `index.html` - the page itself: the map, the lanes, the Design Center and the set up page
- `kit.js`, `kit.css` and `fonts/` - copies from [app-showcase](https://github.com/kareembullard/app-showcase), the App Hub this page is made from

## How an app gets the look

Each app lives in its own repo and also works alone. It has two extra lines at the end of its `<head>`:

```html
<link rel="stylesheet" href="https://kareembullard.github.io/look.css">
<script src="https://kareembullard.github.io/look.js" data-app="repo-name"></script>
```

Take those two lines out and the app goes back to its own plain look.

## Add an app

1. Give it a color and a drawing in `APPS` in `look.js`
2. Add its line to `apps` and its id to a lane in `content.js`
3. Add the two lines above to the app

## Try it on a computer

Run `python3 -m http.server` in this folder and open `http://localhost:8000`. The apps themselves load from their live addresses.
