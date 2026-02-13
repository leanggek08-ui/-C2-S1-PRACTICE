import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
function Header(){
  return(
      <header className='text-7xl text-yellow-400 text-center  bg-gray-400 h-44 p-10 rounded-sm' >WELCOME</header>

  );
}

function Main(){
  return(
    <main className='text-2xl text-pink-500 bg-gray-400 min-h-44 rounded-sm'>
      A topic is the main idea or issue discussed in a paragraph, essay, 
      or speech. A good essay topic should be narrow enough to cover 
      within your writing limits. To choose a speech topic, think about
       the audience and what they expect to hear
    </main>
  );
}

function Footer(){
  return(
    <footer className='text-2xl text-cyan-400 bg-gray-400 h-44 p-12 rounded-sm'>
      You can the React doc at https//react.dev/
    </footer>
  );
}
function App() {

  return (
    <>
    <div className='flex flex-col gap-20'>
      <Header/>
      <Main/>
      <Footer/>
    </div>
    
    </>
  )
}

export default App
