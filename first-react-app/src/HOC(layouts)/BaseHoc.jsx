import React from 'react';   // Importing the React library. This is necessary to use JSX syntax and to create React components. By importing React, we can utilize its features to build our user interface and manage the component lifecycle.

const BaseHoc = (Component) => {   // This is a higher-order component (HOC) named BaseHoc. A higher-order component is a function that takes a component as an argument and returns a new component. In this case, BaseHoc takes a Component as an argument and returns a new functional component that renders the passed-in Component with some additional JSX.
    
};

export default BaseHoc;   // Exporting the BaseHoc function as the default export of this module. This allows us to import BaseHoc in other parts of our application and use it to wrap other components, providing them with additional functionality or styling as needed.
