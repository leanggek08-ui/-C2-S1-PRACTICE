import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
 /* Understand parent ->child->child structure in React */

// child of TaskContainer
const TaskItem = () => <li>Individual Task</li>;

// child of App
const TaskContainer = () =>{
  return(
    <fieldset>
      <legend>My list</legend>
        <ul>
          <TaskItem/>
          <TaskItem/>
          <TaskItem/>

        </ul>
    </fieldset>
  );
};

// App is parent
function App() {
  return (
    <>
      <TaskContainer/>;
    </>
  )
}

export default App
