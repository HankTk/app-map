# React Map Project

This project is a React-based map application built with TypeScript, using React Leaflet and Google Maps API.

## Author

- Hidenori Takaku

## Features

- Interactive map interface with both Leaflet and Google Maps support
- TypeScript support for type safety and better development experience
- Internationalization support (react-intl) for multi-language support
- Responsive design for various screen sizes
- Modern UI with clean and intuitive user experience

## Prerequisites

- Node.js (v16 or higher recommended)
- npm (v8 or higher recommended)
- Google Maps API key (for Google Maps features)

## Installation

1. Clone the repository
```bash
git clone [repository-url]
cd react-map-project
```

2. Install dependencies
```bash
npm install
```

3. Create a `.env` file in the root directory and add your Google Maps API key:
```
REACT_APP_GOOGLE_MAPS_API_KEY=your_api_key_here
```

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

## Technologies Used

- React 19
- TypeScript 4.9
- React Leaflet 5.0
- Google Maps API
- React Intl 7.1
- Leaflet 1.9
- React Scripts 5.0

## Project Structure

```
src/
  ├── components/     # React components
  │   ├── common/     # Shared components
  │   ├── map/        # Map-related components
  │   └── ui/         # UI components
  ├── pages/         # Page components
  ├── hooks/         # Custom React hooks
  ├── utils/         # Utility functions
  ├── types/         # TypeScript type definitions
  ├── styles/        # CSS and styling files
  ├── constants/     # Application constants
  └── services/      # API and external service integrations
```

## Development Guidelines

- Follow TypeScript best practices
- Use functional components with hooks
- Implement proper error handling
- Write unit tests for critical components
- Follow the established project structure

## Learn More

To learn React, check out the [React documentation](https://reactjs.org/).

For TypeScript, visit the [TypeScript documentation](https://www.typescriptlang.org/).

For React Leaflet, see the [React Leaflet documentation](https://react-leaflet.js.org/).

For Google Maps API, visit the [Google Maps Platform](https://developers.google.com/maps).

## Screenshots

[![screenshot1](./documents/2025-04-15_14-32-02.png)](./documents/2025-04-15_14-32-02.png)
[![screenshot2](./documents/2025-04-15_14-32-17.png)](./documents/2025-04-15_14-32-17.png)

## License

This project is licensed under the MIT License - see the LICENSE file for details.
