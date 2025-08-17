import React, { useContext } from 'react'
import Sidebar from './Componets/Sidebar'
import Player from './Componets/Player'
import Display from './Componets/Display'
import { PlayerContext } from './Context/PlayerContext'

function App() {
 
  const {audioRef,track}=useContext(PlayerContext)

  return (
   <div className='h-screen bg-black'>
    <div className='h-[90%] flex'>
      <Sidebar/>
      <Display/>
    </div>
    <Player/>
    <audio ref={audioRef} preload='auto' src={track.file}></audio>



   </div>
  )
}

export default App