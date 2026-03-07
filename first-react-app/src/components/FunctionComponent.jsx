import React from 'react';   // React is a library for building user interfaces. It allows us to create reusable UI components and manage the state of our application efficiently. By importing React, we can use its features to build our app.

// note: 1) the function name always starts with capital letter, and the same name as the file name(FunctionComponent.jsx) to avoid confusion.
//2) functional components start with function keyword, not class
//3) functional components do not have render method, they directly return the JSX.

/*we can write even like this:

const FunctionComponent = () => { ................. then the same code*/

function FunctionComponent() {   // Creating a functional component named FunctionComponent. Functional components are simpler and easier to read compared to class components, and they can use hooks to manage state and side effects.
  return (
    <div className="App">
          <p>This is Function Components</p>     {/* this is a simple paragraph element */}
    </div>
  );
}

export default FunctionComponent;   // Exporting the FunctionComponent so that it can be imported and used in other parts of the application, such as in App.js.

