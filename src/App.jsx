// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import LeftSide from './Component/LeftSide.jsx'
import MiddleSide from './Component/MiddleSide.jsx'
import RightSide from './Component/RightSide.jsx'

function App() {

  return (
   <div className="App">
    <div className="leftSideHome"> 
    <LeftSide/>
    </div>

    <div className="middleSideHome">
    <MiddleSide/>
    
    </div>

    <div className="rightSideHome">
     <RightSide/>
    </div>

   </div>
  )
}

export default App
