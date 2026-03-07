import './App.css';
import ClassComponent from './components/ClassComponent';  // Importing the ClassComponent from the components folder. This allows us to use the ClassComponent in our App component.

import FunctionComponent from './components/FunctionComponent';  // Importing the FunctionComponent from the components folder. This allows us to use the FunctionComponent in our App component.
function App() {       /* functional component */
  return (
    <div className="App">

        <p> Class Components </p> 

        <ClassComponent />   {/* fetching the ClassComponent */}
        <br />

        <p>Function Components</p>

        <FunctionComponent />   {/* fetching the FunctionComponent */}
    </div>
  );
}

export default App;
