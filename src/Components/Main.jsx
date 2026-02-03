import React from 'react'
import "./Main.css"

const Main = ({setShow}) => {
   return (
      <main className='home'>
        <h1>WELCOME TO AYA’S DIGITAL DIMENSION</h1>
        <button onClick={() => setShow(true)} >Start</button>
      </main>
   )
}
export default Main