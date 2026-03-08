import './App.css';
import ClassComponent from './pages/ClassComponent';  // Importing the ClassComponent from the components folder. This allows us to use the ClassComponent in our App component.

import FunctionComponent from './pages/FunctionComponent';  // Importing the FunctionComponent from the components folder. This allows us to use the FunctionComponent in our App component.
import {useState} from 'react';   // Importing the useState hook from the React library. The useState hook allows us to add state to our functional components, enabling us to manage and update state variables within our components.

//importing routes and route
import {Routes, Route} from 'react-router-dom';   // Importing the Routes and Route components from the react-router-dom library. These components are used to define the routing structure of our application, allowing us to specify which components should be rendered based on the current URL path. By importing Routes and Route, we can set up client-side routing in our React app and create a multi-page experience for users.

//import HOC layout
import BaseHoc from './HOC(layouts)/BaseHoc';   // Importing the BaseHoc higher-order component from the HOC(layouts) folder. This allows us to use the BaseHoc to wrap our components and provide them with additional functionality or styling as needed. By importing BaseHoc, we can enhance our components with common features or layouts without modifying their original implementation.


/*************************************************************** */
function App() {       /* functional component */
  
  const author = "HA"   // This is a simple variable named author that holds the string value "HA". We can use this variable to pass it as a prop to the FunctionComponent or to display it in our JSX.
  
  const [name, setName] = useState("DT");   // Using the useState hook to create a state variable named name and a function named setName to update it. The initial value of name is set to "Devtown". This allows us to manage the state of our component and update it when needed.
  return (
   /* element here is a container for our routes, it is a component */
    <Routes>

      <Route path='/' element={<BaseHoc> <ClassComponent/> </BaseHoc> } />   {/* This is a Route component that defines a route for the '/' path. When the user navigates to '/', the ClassComponent will be rendered. This allows us to have multiple routes in our application, each rendering a different component based on the URL path. */}
      <Route path='/functional-component' element={<BaseHoc> <FunctionComponent
      //after running npm start, add /functional-component to the URL to see the FunctionComponent rendered in the browser.

      name = {name} age = {20} author = {author} setName = {setName}
      
      /> </BaseHoc>}/>   {/* This is another Route component that defines a route for the '/functional-component' path. When the user navigates to '/functional-component', the FunctionComponent will be rendered. This allows us to have multiple routes in our application, each rendering a different component based on the URL path. */}  
    
    </Routes>
  );
}

export default App;

/* Note: wrapping components with BaseHoc provides a consistent layout or functionality across different pages
>> By using BaseHoc, we can ensure that all wrapped components share the same structure or behavior, making our application more maintainable and consistent.
>> We dont have to repeat the same layout or functionality in each component
>> here, by layout i mean the overall design and styling that is applied consistently across different pages
>> for eg. in this case, the BaseHoc provides a consistent header and footer across all wrapped components */