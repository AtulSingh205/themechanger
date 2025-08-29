import React, { useState } from 'react'

const App = () => {
  const [change,setchange]=useState(true)
  console.log(change)
  return (
    <div>
      {change}
      <div className={`h-screen w-full  flex items-center justify-center ${change ? "bg-amber-800" : "bg-emerald-900"} `} >
        <button  className={`h-12 w-36 bg-amber-50 rounded-3xl   `} onClick={()=>setchange((prev)=>!prev)}>
          <div className={`h-12 w-12 bg-black rounded-full flex items-center justify-center transition-all duration-300 ease-in ${change ? "translate-x-0" : "translate-x-24"}`}>
            <h1 className='text-amber-50'>{change ? "Brown" : "Green"}</h1>
            </div>
          </button>
      </div>
    </div>
  )
}

export default App
