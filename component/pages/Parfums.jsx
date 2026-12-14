import React from 'react'
import Header from '../Header'
import './parfum.css'

function Parfums() {
  return (
    <>
    <Header />
    <div className='parf'>
        <img src='\public\cc.jpg'></img>
        <p>Nos parfum</p>
        <button>Decouvrir</button> 
        </div>
    </>
  )
}

export default Parfums