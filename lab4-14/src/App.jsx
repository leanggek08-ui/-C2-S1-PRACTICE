import { useState, useEffect } from 'react'
import './App.css'

function Header() {
  return (
    <header className='text-3xl text-yellow-300'>
      The amazing atomic clock
    </header>
  );
}

function Data() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <h2 className='text-cyan-500'>
      The date now is: {time.toLocaleString()}
    </h2>
  );
}

function App() {
  return (
    <div className='flex flex-col gap-20'>
      <Header />
      <Data />
      <p className='text-pink-400'>
        Did you know?
      </p>
    </div>
  );
}

export default App;
