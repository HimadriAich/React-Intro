// Created a folder named components inside src and added a file named ClassComponent.jsx

import React from 'react';   // Importing the React library to use its features for building our component.

// note: in below line, the class name always starts with capital letter, and the same name as the file name(ClassComponent.jsx) to avoid confusion.

class ClassComponent extends React.Component {   // Creating a class component named ClassComponent that extends React.Component, which allows us to use React's component features.
  render() {   // The render method is required in a class component and is responsible for returning the JSX that defines the UI of the component.
    return (
      <div className="App">
        <header className="App-header">
            <p>This is Class Components</p>     {/* this is a simple paragraph element */}
        </header>
      </div>
    );
  }
}

export default ClassComponent;   // Exporting the ClassComponent so that it can be imported and used in other parts of the application, such as in App.js.





