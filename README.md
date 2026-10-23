# To-Do

## Overview

To-Do is a React-based web application designed to function as a task management tool. It is built using Vite for development and bundling, styled with Tailwind CSS, and packaged for Android deployment using Capacitor. The application consists of a main interface split into a header section and a task management section.

## Key Features

*   **React UI**: Built with React 19, utilizing functional components and hooks.
*   **Responsive Layout**: Uses Tailwind CSS utility classes (e.g., `flex-col lg:flex-row`) to adapt the layout between mobile and desktop views.
*   **Custom Typography**: Integrates custom fonts (`VG5000-Regular.otf` and `W95FA.otf`) via CSS `@font-face` definitions.
*   **Android Native Packaging**: Configured with Capacitor to wrap the web application into an Android native app.
*   **Code Quality**: Includes ESLint configuration with React-specific plugins for hooks and refresh.

## Architecture

The application follows a standard React component architecture:

1.  **Entry Point**: `src/main.jsx` initializes the React root and renders the `<App />` component within `<StrictMode>`.
2.  **Root Component**: `src/App.jsx` serves as the top-level layout container. It imports and renders two child components:
    *   `Header`: Imported from `./components/Header`.
    *   `Task`: Imported from `./components/Task`.
3.  **Styling**: Global styles and font definitions are managed in `src/index.css`, which imports Tailwind CSS.
4.  **Native Wrapper**: The `android/` directory contains the Capacitor-generated Android project structure, including the `AndroidManifest.xml` and native assets.

*Note: The source files for `src/components/Header.jsx` and `src/components/Task.jsx` were not provided in the inventory, so their specific internal logic and state management cannot be documented.*

## Tech Stack

*   **Language**: JavaScript (JSX)
*   **Framework**: React 19
*   **Build Tool**: Vite
*   **Styling**: Tailwind CSS (via `@tailwindcss/vite` plugin)
*   **Mobile Framework**: Capacitor
*   **Linting**: ESLint with `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh`

## Project Structure

```text
To-Do/
├── android/
│   └── app/
│       └── src/
│           ├── androidTest/
│           │   └── java/com/getcapacitor/myapp/
│           │       └── ExampleInstrumentedTest.java
│           └── main/
│               ├── assets/
│               │   ├── capacitor.config.json
│               │   ├── capacitor.plugins.json
│               │   └── public/
│               │       ├── index.html
│               │       └── assets/
│               │           └── index-BF0KjuFX.js
│               ├── res/
│               │   └── xml/
│               │       └── config.xml
│               └── AndroidManifest.xml
├── src/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── capacitor.config.json
├── eslint.config.js
├── index.html
├── README.md
└── vite.config.js
```

## Prerequisites

*   **Node.js**: Required for running Vite and npm scripts.
*   **Android SDK**: Required for building the native Android application via Capacitor.
*   **Capacitor CLI**: Required for syncing web assets to the native platform.

## Installation

Since no `package.json` was provided in the source files, specific dependency versions and installation commands cannot be definitively listed. However, based on the configuration files, the project relies on the following packages:

*   `react`
*   `react-dom`
*   `vite`
*   `@vitejs/plugin-react`
*   `@tailwindcss/vite`
*   `tailwindcss`
*   `@capacitor/core` (implied by Capacitor config)
*   `@capacitor/android` (implied by Android directory)

To set up the project, you would typically initialize a new Vite React project and install these dependencies, then copy the provided source files into the appropriate locations.

## Configuration

### Capacitor Configuration
The file `capacitor.config.json` defines the native app settings:
*   `appId`: `com.todo.app`
*   `appName`: `To-Do`
*   `webDir`: `dist` (The directory where Vite builds the web assets)

### Vite Configuration
The file `vite.config.js` configures the build process:
*   Plugins: `react()` and `tailwindcss()`

### ESLint Configuration
The file `eslint.config.js` configures linting rules:
*   Ignores the `dist` directory.
*   Applies recommended rules for JavaScript, React Hooks, and React Refresh.

## Usage

### Development
To run the application in development mode with Hot Module Replacement (HMR), use the standard Vite command:

```bash
npm run dev
```

### Building for Production
To build the web assets for production:

```bash
npm run build
```

The output will be placed in the `dist` directory, which is configured as the `webDir` in `capacitor.config.json`.

### Android Build
To build the Android application:
1.  Ensure the web assets are built (`npm run build`).
2.  Sync the web assets to the Android platform using Capacitor:
    ```bash
    npx cap sync android
    ```
3.  Open the `android` directory in Android Studio to build and run the native app.

## Error Handling and Limitations

*   **Missing Components**: The source files for `Header` and `Task` components are not included in the provided inventory. The application will not function correctly without these files.
*   **Missing Fonts**: The CSS references `/fonts/VG5000-Regular.otf` and `/fonts/W95FA.otf`. These font files are not included in the provided inventory and must be added to the `public` directory for the custom fonts to load.
*   **Missing Favicon**: The `index.html` files reference `/favicon.svg`, which is not included in the provided inventory.

## Security Considerations

*   **Android Permissions**: The `AndroidManifest.xml` requests the `INTERNET` permission, which is necessary for the web view to load resources if they are not fully bundled.
*   **Cordova Access**: The `config.xml` file in the Android assets allows access to all origins (`<access origin="*" />`), which is typical for Capacitor apps but should be reviewed if the app interacts with sensitive external services.

## Contributing

Contributions are welcome. Please ensure that any changes adhere to the existing ESLint rules and maintain the responsive design principles established with Tailwind CSS.

## License

No license information was found in the provided source files.