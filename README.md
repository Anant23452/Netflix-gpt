# Netflix GPT — Interface and Validation Prototype

A React learning project exploring a Netflix-inspired sign-in/sign-up interface and basic client-side form validation.

## What is currently implemented

- React Router routes for the login preview and a placeholder browsing page.
- Sign-in/sign-up mode switching.
- Email/password validation and signup-only name validation.
- Clear demo feedback without logging entered credentials.
- Regression tests for the validation rules and mode switching.

**Current stage:** frontend prototype. Firebase/Auth0 authentication, tokens/sessions, a movie catalog API, GPT recommendations, video streaming, and a backend are not implemented. The repository name describes the intended direction.

## Run locally

Use Node.js 24 and npm.

~~~sh
git clone https://github.com/Anant23452/Netflix-gpt.git
cd Netflix-gpt
npm ci
npm start
~~~

Open http://localhost:3000. No API credentials or environment file are required for this prototype. Use sample details in the validation form.

~~~sh
CI=true npm test -- --watchAll=false --runInBand
npm run build
~~~

On shells that do not support inline environment assignments, set `CI=true` using that shell's environment-variable syntax before running the test command.

## Code map

| Path | Purpose |
| --- | --- |
| [src/components/Body.js](src/components/Body.js) | Routes |
| [src/components/Login.js](src/components/Login.js) | Accessible demo form and mode switching |
| [src/utils/Validate.js](src/utils/Validate.js) | Input validation |
| [src/components/Browser.js](src/components/Browser.js) | Unfinished browse screen |
| [src/components/Login.test.js](src/components/Login.test.js) | Form regression tests |
| [src/utils/Validate.test.js](src/utils/Validate.test.js) | Validation edge cases |

The project uses Create React App/react-scripts. Dependency modernization is separate work; do not interpret a successful demo build as production authentication.

## Next work

Define the movie-browsing experience, implement secure accounts if needed, then put any private AI/API credentials behind a server. Add real request/error handling and provider usage limits before describing recommendations as complete.

## Credits and license

Netflix branding and third-party images belong to their respective owners; this is an unofficial learning interface. The previous README identifies the project as MIT-licensed. That statement is retained; a standalone LICENSE file has not yet been included.
