import React from 'react';   // React is a library for building user interfaces. It allows us to create reusable UI components and manage the state of our application efficiently. By importing React, we can use its features to build our app.
import ReactDOM from 'react-dom/client';  // ReactDOM is a package that provides DOM-specific methods that can be used at the top level of your app to enable an efficient way of managing DOM elements of the web page. By importing ReactDOM, we can render our React components into the DOM.
import './index.css';    // This line imports the CSS file for styling our application. The styles defined in index.css will be applied globally to our app.
import App from './App';    // This line imports the App component from the App.js file. The App component is the root component of our application, and it will be rendered into the DOM.

const root = ReactDOM.createRoot(document.getElementById('root'));   // This line creates a root DOM node where our React application will be rendered. It uses the createRoot method from ReactDOM to create a root and attaches it to the DOM element with the id 'root'. This is typically a div element in the index.html file of our React app.
root.render(
  <React.StrictMode>        {/* React.StrictMode is a tool for highlighting potential problems in an application. It helps identify unsafe practices and warns about them. */}
    <App />              {/* fetching the App component */}
  </React.StrictMode>
);
