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