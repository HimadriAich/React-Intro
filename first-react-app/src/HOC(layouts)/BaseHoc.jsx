import React from 'react';   // Importing the React library. This is necessary to use JSX syntax and to create React components. By importing React, we can utilize its features to build our user interface and manage the component lifecycle.

const BaseHoc = (Component) => ({...props}) => {   // This is a higher-order component (HOC) named BaseHoc. A higher-order component is a function that takes a component as an argument and returns a new component with additional functionality or styling. In this case, BaseHoc takes a Component as an argument and returns a new component that wraps the original Component with some additional layout or styling.    

    return (
        <div>
            <h1>This is our navbar</h1>
            <Component {...props} />   {/* Here we are rendering the original Component that was passed as an argument to BaseHoc. We are also spreading the props using {...props} to ensure that any props passed to the wrapped component are also passed down to the original Component. This allows us to maintain the functionality of the original Component while adding additional layout or styling provided by BaseHoc. */}
            <h1>This is our footer</h1>
        </div>
    )
};

export default BaseHoc;   // Exporting the BaseHoc higher-order component so that it can be imported and used in other parts of the application, such as in App.js. By exporting BaseHoc, we can wrap our components with it to provide a consistent layout or functionality across different pages in our app.
