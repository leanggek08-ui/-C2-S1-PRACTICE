import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
function TaskList({tasks}){
  return(
    <ul>
      {tasks.map((task,index)=>(
        <li key={index}>{task}</li>
      ))}
    </ul>
  );
}
function EmptyMessage(){
  return <p>No tasks available.Please add a task.</p>
}
function App() {
  const task = [];
  return (
    <>
     <div>
      {task.length === 0 ? <EmptyMessage/>:<TaskList tasks={task}/>}
     </div>
    </>
  )
}

export default App
