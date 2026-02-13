import { useState } from 'react'
import './App.css'

function App() {
  const [dollars] = useState(15)

  // conversion functions (REQUIRED by the exercise)
  const dollarToDong = (usd) => {
    return usd * 24560
  }

  const dollarToEuro = (usd) => {
    return usd * 0.92
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-purple-900">
      <div className="bg-purple-800 p-6 rounded-xl w-96 text-white shadow-lg">
        <h2 className="text-center text-lg font-semibold mb-4">
          DEVICE CONVERSIONS
        </h2>

        {/* Dollars */}
        <label className="text-sm">Current value in dollars</label>
        <input
          type="text"
          value={dollars}
          disabled
          className="w-full mt-1 mb-4 p-2 rounded bg-purple-700 text-white"
        />

        {/* Dong */}
        <label className="text-sm">Value in Dong</label>
        <input
          type="text"
          value={dollarToDong(dollars)}
          disabled
          className="w-full mt-1 mb-4 p-2 rounded bg-purple-700 text-white"
        />

        {/* Euro */}
        <label className="text-sm">Value in Euro</label>
        <input
          type="text"
          value={dollarToEuro(dollars)}
          disabled
          className="w-full mt-1 p-2 rounded bg-purple-700 text-white"
        />
      </div>
    </div>
  )
}

export default App
