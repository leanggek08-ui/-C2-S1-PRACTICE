import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
/* object in this exercise
1.state:How react stores changing data
2.updateing arrays without losind old data
3.rendering a list using map()
 */
function App() {
  const [list,setList] = useState(["Task 1"])
  const [add,setAdd] = useState("")
  const handdleAdd = ()=>{
    // Task:Add "New task" to the list without losing old data
    setList([...list,add]) // ...list : copy everyrthing inside list
    setAdd("")
  };
  return (
    <>
      <input type="text" value = {add} onChange={(e)=>setAdd(e.target.value)} />
      <button onClick={handdleAdd}>Add item</button>
      
      <ul>
        {list.map((task,index)=>(
          <li key={index}>{task}</li>
        ))}
      </ul>
    </>
  )
}

export default App
