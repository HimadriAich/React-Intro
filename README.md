React JS
.js - javascript
.ts - typescript

SPA - Single Page Application => Whole website contains a single HTML page
Controllers (Grp codes)
Data Binding => Uni-Directional flow of data
Virtual DOM

                        home.jsx
    
BannerSection.jsx          Navbar.jsx          Section.jsx     Footer.jsx

                           homePage.jsx     about.jsx


Virtual DOM

   I updated <p> in <body> ------->Virtual DOM ------> DOM-----> HTML manipulations reflected on web page


## SPA: 

  index.html            Default website html schema
    <html>
      <body>
        <div id="root">
        </div>
      </body>
    </html>


## Components:
  >> Class Components (Older version)
  >> Function Components (Newest Version)

React Redux (State Management)
React Hooks (Lifecycle methods)


npx => node package execution
npx create-react-app project-name   (command to create a react app/project)


*********TO RUN YOUR REACT APPLICATION*****************************
cd (projectName)
npm start


****************************
FLOW OF CODE:
index.js(in src folder) -> App.js -> ClassComponent & FunctionComponent (in components folder)


## Components and Workflow
## State & props


### State => Data reqd. for a component

### Hooks package -> useState(), setState() => used to access a State
import {useState} from 'react';

Syntax to use:-
const [variable, function] = useState();

const [count, setCount] = useState();

const [num, setNum] = useState(0);    // 0 is the default value
num += 1;

if there is a button and we on clicking it, setNum function is called
so the value increases by 1 => so from 0 to 1


### Props
To pass info from one component to another component

## Direction: Parent node(App.js) -> Child node (Class or FunctionComponent.jsx)

Syntax:
<FunctionComponent name = "Devtown" age = {20}>    // cannot write a number here directly, either within {} or within double quotes
But strings can be passed normally


*****************************************

## Routing & Layouts in ReactJS
Router(Contains all the routes) >> Routes > Route

/contact, /aboutUs, /signIn, /signUp

To get the Router:
npm i react-router-dom

Workflow wrt your routes:
>> index.js >> App.js(known as the Browser Router) >> having different routes

## Workflow: index.js >> App.js >> pages

## Layouts
lets assume a single page appliction (having different section/components)

layouts refers to the different parts of a component

EG.
//webpage
>> /contact, /aboutUs, /signIn, /signUp

Layouts:- (HOC || High Order Component)
/parentSignInAndUp  (a common layout having both /signIn, /signUp)
>> Nav & Footer

<!--HOC can add additional features/info to the existing components-->

**************************************

## React Life Cycle Methods

render(){

}

cdm means:
1) componentDidMount(){}  : returns true or false- makes sure your component is reloaded



1 web page >> 4 components >> 2 components


2) componentDidUpdate(){ -makes sure your component is updated 
input tab => enter
}

3) componentWillUnmount(){} -if you want to release some memory before closing your component
When we dont want a component anymore, 
>> from private to public
>> so our personal info is not stored


*************************************
## useEffect- 





## Book My Show Appln
HTML5, CSS3, Tailwind, React, MovieDB

react-slicks => carousel
react-icons
react-context-api (State-management || redux)




