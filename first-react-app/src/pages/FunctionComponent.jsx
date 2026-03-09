import React, {useState} from 'react';   // React is a library for building user interfaces. It allows us to create reusable UI components and manage the state of our application efficiently. By importing React, we can use its features to build our app.

// note: 1) the function name always starts with capital letter, and the same name as the file name(FunctionComponent.jsx) to avoid confusion.
//2) functional components start with function keyword, not class
//3) functional components do not have render method, they directly return the JSX.

/*we can write even like this:

const FunctionComponent = () => { ................. then the same code*/
/* function FunctionComponent(props)
after that in the h4 tag we can write like this:
<h4>My Company is: {props.name}, it is of {props.age} years old and the author is {props.author}</h4>
 */

// importing HOC layout
import BaseHoc from '../HOC(layouts)/BaseHoc';   // Importing the BaseHoc higher-order component from the HOC(layouts) folder. This allows us to use the BaseHoc to wrap our components and provide them with additional functionality or styling as needed. By importing BaseHoc, we can enhance our components with common features or layouts without modifying their original implementation.


/************************************* */
function FunctionComponent({name, age, author, setName}) {   // Creating a functional component named FunctionComponent. Functional components are simpler and easier to read compared to class components, and they can use hooks to manage state and side effects.
  
  const [count, setCount] = useState(0);   // Using the useState hook to create a state variable named count and a function named setCount to update it. The initial value of count is set to 0. This allows us to manage the state of our component and update it when needed.
  
  const [changeName, setChangeName] = useState("");  // Using the useState hook to create another state variable named changeName and a function named setChangeName to update it. The initial value of changeName is set to an empty string. This allows us to manage another piece of state in our component, which can be used for various purposes such as handling user input or toggling UI elements.   

  const reduceCount = () => {   // Creating a function named reduceCount that will be called when the decrement button is clicked. This function will update the count state variable by decrementing it by 1.
    setCount(count - 1);   // Updating the count state variable by decrementing it by 1 using the setCount function.
  }
// const {name, age, author} = props;   // Destructuring the props object to extract the name, age, and author properties. This allows us to use these values directly in our JSX without having to reference props.name, props.age, and props.author each time.
  return (
    <div className="App">
          <p>This is Function Components</p>     {/* this is a simple paragraph element */}
          <button onClick = {() => setCount(count + 1)}>Click me to increment by 1</button>      {/* This is a button element that, when clicked, will call the setCount function to update the count state variable to 1. The onClick event handler is used to specify what should happen when the button is clicked. */}
          <button onClick = {reduceCount}> Click here to decrement</button>   {/* This is another button element that, when clicked, will call the reduceCount function to decrement the count state variable by 1. The onClick event handler is used to specify what should happen when the button is clicked. */}
          <h2>{count}</h2>
          <h4>My Company is: {name}, it is of {age} years old and the author is {author}</h4>
          
          {/* TO INPUT A NAME AND UPDATE IT */}
          {/* <input onChange={(e) => console.log(e.target.value)} /> */}

          <input onChange={(e) => setChangeName(e.target.value)} />   {/* This is an input element that, when the value changes (onChange event), will call the setChangeName function to update the changeName state variable with the current value of the input field (e.target.value). This allows us to capture user input and store it in the component's state for further use. */}
          {/* <button onClick={() => props.setName(changeName)}>Update Name</button> */}

          <button onClick={() => setName(changeName)}>Update Name</button>   {/* This is a button element that, when clicked, will call the setName function passed down as a prop from the parent component (App) to update the name state variable in the parent component with the value of changeName. The onClick event handler is used to specify what should happen when the button is clicked. */}
    </div>
  );
}

export default BaseHoc(FunctionComponent);   // Exporting the FunctionComponent so that it can be imported and used in other parts of the application, such as in App.js.

// NOTE: IF WE WANT TO USE JS WITHIN HTML, WE NEED TO USE CURLY BRACES
// IF WE WANT TO USE HTML WITHIN JS, WE NEED TO USE BACKTICKS (``) AND TEMPLATE LITERALS.


//note: 
/* 
props are used to pass data from a parent component to a child component. In this case, we are passing the name, age, and author props from the App component to the FunctionComponent. The FunctionComponent can then access these props and use them to display information or perform actions based on the values passed down from the parent component.
props: {
name: "Devtown",
age: 20,
author: "HA"
}

*/






