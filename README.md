# Chocolate Website

This is a React single-page application for a chocolate-themed website. It was bootstrapped with Create React App and includes components, local media assets, and a simple development/build workflow.

---

## Contents

- `src/` — React source files and components
- `src/assets/` — local images and videos used by components
- `public/` — static files and `index.html`

---

## Prerequisites

- Node.js (LTS recommended, e.g., 18.x or newer)
- npm (comes with Node) or Yarn

Verify your versions:

```bash
node --version
npm --version
```

---

## Setup (install dependencies)

Clone the repo, install dependencies, and start development:

```bash
git clone git@github.com:<YOUR_USER>/<YOUR_REPO>.git
cd <YOUR_REPO>
npm install
```

---

## Development

Run the dev server with hot reload:

```bash
npm start
```

Open http://localhost:3000 in your browser. If port 3000 is busy, you can run on another port for this session:

```bash
PORT=3001 npm start
```

If you see a prompt asking whether to run on another port, choose `Y` or run with the `PORT=` env var as shown above.

If the dev server fails because the port is in use, list and kill the process (macOS/Linux):

```bash
lsof -i :3000 -sTCP:LISTEN
# then kill by PID
lsof -ti :3000 | xargs -r kill -9

# or use npx helper
npx kill-port 3000
```

---

## Build (production)

Create an optimized production build:

```bash
npm run build
```

The `build/` folder will contain the static files you can deploy.

To preview the production build locally:

```bash
npm install -g serve
serve -s build
```

---

## Testing

Run tests (if present):

```bash
npm test
```

---

## Deployment to GitHub Pages (optional)

You can deploy to GitHub Pages using the `gh-pages` package. Example steps:

1. Install `gh-pages`:

```bash
npm install --save-dev gh-pages
```

2. Add a `homepage` field to `package.json`:

```json
"homepage": "https://<YOUR_USER>.github.io/<YOUR_REPO>"
```

3. Add scripts to `package.json`:

```json
"scripts": {
	"predeploy": "npm run build",
	"deploy": "gh-pages -d build",
	...
}
```

4. Run deploy:

```bash
npm run deploy
```

---

## Git: create repository & push

If you haven't created a GitHub repo yet, create one at https://github.com/new then run:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin git@github.com:<YOUR_USER>/<YOUR_REPO>.git
git push -u origin main
```

Replace `<YOUR_USER>` and `<YOUR_REPO>` with your GitHub username and repository name.

---

## Notes & Troubleshooting

- Assets: media files live under `src/assets/`. Imports are case-sensitive — ensure filenames match exactly.
- ESLint warnings: during build you may see warnings such as missing hook dependencies (e.g., `useEffect` missing dependency). These warnings do not block production builds but should be addressed for code quality.
- If `npm run build` fails to minify, follow the CRA troubleshooting guide: https://create-react-app.dev/docs/troubleshooting
- If you change port or environment variables across platforms, use `cross-env` for cross-platform env variable setting (Windows compatibility):

```bash
npm install --save-dev cross-env
cross-env PORT=3001 npm start
```

---

## Where to look in the code

- Main entry: `src/index.js` and `src/App.js`
- Components: `src/components/` (Hero, Navbar, BigBanner, VideoReelDivider, etc.)
- Styles: `src/styles/` and `src/index.css`

---

## Contact / Next steps

If you'd like, I can:

- Fix remaining ESLint warnings (e.g., `useEffect` dependency in `Navbar.jsx`).
- Add a `deploy` script or set up GitHub Actions for CI/CD.

Just tell me which tasks you'd like me to do next.

---

Good luck — and enjoy building your chocolate site! 🍫

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
