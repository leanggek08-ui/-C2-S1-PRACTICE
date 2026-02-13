import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
function Header(){
  return(
    <header className='text-7xl text-yellow-400 text-center' >WELCOME TO THIS COURSE</header>
  );
}
function App() {
  
  return (
    <>
    <div className='bg-black flex flex-col gap-32'>
      <Header/>

      <p className='text-4xl text-pink-500'>
          A topic is the main idea or issue discussed in a paragraph
          , essay, or speech. A good essay topic should be narrow enough to 
          cover within your writing limits. To choose a speech topic, think
          about the audience and what they expect to hear
      </p>
    </div>
      
    </>
  )
}

export default App
