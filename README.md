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















