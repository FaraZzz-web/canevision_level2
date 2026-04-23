# CaneVision AI - Level 2 React SPA

This is a Single Page Application (SPA) built with Vite and React, demonstrating React Router, Context API, and a third-party REST API integration (Open-Meteo).

## Features
- **Routing**: Seamless client-side navigation using React Router.
- **Global State**: Managed selected cities and weather data using React Context API.
- **REST API Integration**: Real-time weather and agronomy data via the free Open-Meteo API.
- **Debounced Search**: Efficient API calling to Geocoding APIs when searching for locations.
- **Responsive Design**: Modern UI featuring deep greens, earthy tones, and tech accents.

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open the provided `localhost` link in your browser.

## Deployment Instructions (Vercel / Netlify)

This application is configured out of the box for platforms like Vercel or Netlify.

### Deploying to Vercel
1. Create a free account at [Vercel](https://vercel.com/).
2. Install Vercel CLI (`npm i -g vercel`) and run `vercel`, or connect your GitHub repository directly from the Vercel dashboard.
3. Vercel will automatically detect that this is a Vite project and configure the build settings appropriately.
   - Build Command: `npm run build`
   - Output Directory: `dist`

### Deploying to Netlify
1. Create a free account at [Netlify](https://netlify.com/).
2. You can drag and drop the `dist` folder generated after running `npm run build` directly to Netlify's interface.
3. Alternatively, connect your GitHub repository and set:
   - Build command: `npm run build`
   - Publish directory: `dist`

**Important Note for React Router Deployments**: 
For platforms like Netlify, if you encounter 404 errors when refreshing routes, you may need to add a `public/_redirects` file with the following rule:
```
/* /index.html 200
```
