import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

/* Learn how to send data from one componentt to another in React */

// for show data
const TaskITem = (props) =>{ // props just object
  return(
    <div style={{border:'1px solide black',margic:'5px'}}>
      <p>Task:{props.info.name}</p>
      <p>Priority:{props.info.priority}</p>
    </div>
  );
};

// has data
function App() {
  const taskData = {id:101,name:"Buy Milk",priority:"High"};
  return (
    <>
      <TaskITem info={taskData}/>
    </>
  )
}

export default App
