import './App.css';
import ClassComponent from './components/ClassComponent';  // Importing the ClassComponent from the components folder. This allows us to use the ClassComponent in our App component.

import FunctionComponent from './components/FunctionComponent';  // Importing the FunctionComponent from the components folder. This allows us to use the FunctionComponent in our App component.
import {useState} from 'react';   // Importing the useState hook from the React library. The useState hook allows us to add state to our functional components, enabling us to manage and update state variables within our components.

function App() {       /* functional component */
  
  const author = "HA"   // This is a simple variable named author that holds the string value "HA". We can use this variable to pass it as a prop to the FunctionComponent or to display it in our JSX.
  
  const [name, setName] = useState("DT");   // Using the useState hook to create a state variable named name and a function named setName to update it. The initial value of name is set to "Devtown". This allows us to manage the state of our component and update it when needed.
  return (
    <div className="App">

        <p> Class Components </p> 

        <ClassComponent />   {/* fetching the ClassComponent */}
        <br />

        <p>Function Components</p>

{/*     <FunctionComponent name = "Devtown" age = {20} author = {author}/> */}   {/* fetching the FunctionComponent */}
    
    {/* ANOTHER METHOD FOR ABOVE */}
        <FunctionComponent name = {name} age = {20} author = {author} setName={setName}/>    {/* fetching the FunctionComponent and passing props to it. The name prop is set to the value of the name state variable, age is set to 20, and author is set to the value of the author variable. This allows us to pass data from the App component to the FunctionComponent, which can then use these props to display information or perform actions based on the values passed down from the parent component. */}
    </div>
  );
}

export default App;
