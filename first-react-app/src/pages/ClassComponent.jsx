// Created a folder named components inside src and added a file named ClassComponent.jsx

import React from 'react';   // Importing the React library to use its features for building our component.
import BaseHoc from '../HOC(layouts)/BaseHoc';

// note: in below line, the class name always starts with capital letter, and the same name as the file name(ClassComponent.jsx) to avoid confusion.

class ClassComponent extends React.Component {   // Creating a class component named ClassComponent that extends React.Component, which allows us to use React's component features.
  
  // JS Constructor is a special method for creating and initializing an object created with a class. It is called when an instance of the class is created. In React, the constructor is often used to initialize state and bind event handlers.
  constructor(props) {
    // super should be the first statement in the constructor method, and it is used to call the constructor of the parent class (React.Component). This is necessary to properly initialize the component and allow it to access the props passed down from the parent component.
    super(props)           // Calling the super(props) method to pass the props to the parent class (React.Component). This is necessary to properly initialize the component and allow it to access the props passed down from the parent component.
    //super is used to call the constructor of the parent class, which is React.Component in this case. By passing props to super, we ensure that the component has access to the props(name,age,author etc.) and can use them in its methods and render function.

    this.state = {         // Initializing the state of the component with an object that has a property named name with the value "Devtown". This allows us to manage the state of our component and update it when needed.
      name: "DevTown",     // this.state is used to define the initial state of the component. We can later update this state using this.setState() method, which will trigger a re-render of the component with the updated state.    
      age: "5"
    }
  }

  render() {   // The render method is required in a class component and is responsible for returning the JSX that defines the UI of the component.
    return (
      <>       {/* using fragment to avoid unnecessary DOM nodes */}
      <p>This is Class Components</p>    {/* This is a simple paragraph element that will be rendered when the ClassComponent is used. It displays the text "This is Class Components". The render method must return a single React element, which can be a simple HTML element like this paragraph or a more complex structure of nested elements.  */}
      </> 
    );
  }
}

export default BaseHoc(ClassComponent);   // Exporting the ClassComponent so that it can be imported and used in other parts of the application, such as in App.js.
// we are exporting the ClassComponent as a parameter to the default export, which allows us to import it in other files and use it as a component in our JSX. By exporting ClassComponent, we can reuse this component throughout our application wherever we need to display the content defined in the render method of ClassComponent.




