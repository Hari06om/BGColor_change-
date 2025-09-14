import { useState } from 'react'

function App() {
  const [color, setColor] = useState("olive")

  return (
    
    <div className="w-full h-screen duration-200  "
    style={{backgroundColor: color }} 
    >
      <div className='fixed flex justify-center flex-wrap bottom-12 px-2 inset-x-0'>
        <div className='flex flex-wrap gap-3 justify-center bg-white
         rounded-xl
         px-3
         py-4
        '>
          <button  
          onClick={()=>setColor("red")}
          className='
          outline-none
          border-none
          px-4
          py-1
          rounded-full
          bg-rose-400
          text-white
          font-semibold
          shadow-lg
          '
          >Red</button>
          <button
          onClick={()=>setColor("green")}
           className='
          outline-none
          border-none
          px-4
          py-1
          rounded-full
          bg-green-400
          text-white
          font-semibold
          shadow-lg
          '
          >Green</button>
          <button 
          onClick={()=>setColor(" yellow")}
          className='
          
          outline-none
          border-none
          px-4
          py-1
          rounded-full
          bg-yellow-400
          text-white
          font-semibold
          shadow-lg
          '
          >Yellow</button>
          <button 
          onClick={()=>setColor("blue")}
          className='
          outline-none
          border-none
          px-4
          py-1
          rounded-full
          bg-blue-400
          text-white
          font-semibold
          shadow-lg
          '
          >blue</button>
          <button 
          onClick={()=>setColor("purple")}
          className='
          outline-none
          border-none
          px-4
          py-1
          rounded-full
          bg-purple-400
          text-white
          font-semibold
          shadow-lg
          '
          >purple</button>
          <button
          onClick={()=>setColor("navy")}
           className='
          outline-none
          border-none
          px-4
          py-1
          rounded-full
          bg-blue-900
          text-white
          font-semibold
          shadow-lg
          '
          >navy</button>

        </div>
      </div>
    </div>
  )
}

export default App
