import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
/* when the user type in the inputs , the text below update immdediately
So want connect we need value(what input show) and onChange(what happen when user types) */
function App() {
  const [title,setTitle] = useState(""); // title store title Title text
  const [desc,setDesc] = useState(""); // desc store Description text
  return (
    <>
     <form>
      <input placeholder='Title' value={title} onChange={(e)=>setTitle(e.target.value)}/>
      <input placeholder='Description' value={desc} onChange={(e)=>setDesc(e.target.value)}/>
      <p>Preview:{title}-{desc}</p>
     </form>
    </>
  )
}

export default App
