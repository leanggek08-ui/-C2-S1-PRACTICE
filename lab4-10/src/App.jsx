import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [search,setSearch] = useState("");
  const items =["Apple","Banana","Cherry"];
  const filteredItem = items.filter(item=>item.includes(search));
  return (
    <>
      <div>
        <input onChange={(e)=>setSearch(e.target.value)}/>
        {filteredItem.map((item,index)=>(
          <li key={index}>{item}</li>
        ))}
      </div>
    </>
  )
}

export default App
