# LinkVault

Authentication UI for LinkVault: Login, Register, OTP verification, Forget Password and Reset Password, connected to the LinkVault API.

## Getting Started

```bash
npm install
cp .env.example .env
npm run dev
```

Set the API base URL in `.env`:

```
VITE_API_BASE_URL=<api base url>
```

## Libraries Used

| Library | Purpose in this project |
|---------|-------------------------|
| react / react-dom | Builds and renders the auth pages as reusable components |
| react-router-dom | Nested auth routes inside `AuthLayout`, the protected `/home` route, and passing the user's email between pages (Register to OTP, Forget Password to Reset Password) |
| formik | Manages values, change handling, touched fields and the submitting state of the five auth forms |
| react-icons | Icons used in the badges, inputs, buttons and the Google / GitHub buttons |
| tailwindcss / @tailwindcss/vite | Styling of every page using the design tokens defined in `src/index.css` |
| vite / @vitejs/plugin-react | Development server and build tool, JSX support |
| @vitejs/devtools (and its rolldown / vite packages) | Development-only Vite devtools enabled in `vite.config.js` |
| eslint and its plugins (`@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`) | Linting the code with `npm run lint` |
| globals | Browser globals for the ESLint config |
| @types/react / @types/react-dom | Type definitions for editor autocomplete |

## Design Tokens

Colors, font sizes, border radius and spacing are defined once in the `@theme` block of `src/index.css`. Components use token classes such as `bg-card`, `text-muted`, `p-md` and `rounded-md`.

## Folder Structure

```
src/
├── assets/
├── components/common/   Reusable UI (Input, Button, OtpInput, Alert...)
├── hooks/
├── layouts/             AuthLayout
├── pages/               Home
│   └── auth/            Login, Register, OTPVerification, ForgetPassword, ResetPassword
├── routes/              ProtectedRoute
├── services/            authService.js (all API calls)
└── utils/               validation.js
```
