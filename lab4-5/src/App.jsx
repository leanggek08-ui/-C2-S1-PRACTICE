import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
/* Show a list of tasks and delete one task when the button is clicked.*/

const TaskItem = ({name,OnRemove})=>(
  <li>{name}<button onClick={OnRemove}>Delete</button></li>
);

function App() {
  const [task,setTask] = useState(["React","JSX","Props"]);

  const removeTask = (index)=>{
    //logic to filter the array
    const newList = task.filter((_, i) => i !== index);
    setTask(newList);
  };
  return (
    <>
      <ul>
        {task.map((t,i)=> <TaskItem key={i} name={t} OnRemove={()=>removeTask(i)}/>)}

      </ul>
    </>
  )
}

export default App
