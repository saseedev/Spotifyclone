import React from 'react'
import { assets, songsData } from '../assets/assets'
import { useContext } from 'react'
import { PlayerContext } from '../Context/PlayerContext'

const Player = () => {

    const {track,seekBar,seekBg,playStatus,play,pause,time,previous,next,seeksong}=useContext(PlayerContext)

  return (
    <div className='h-[10%] bg-black flex justify-between items-center text-white px-4'>
        <div className='hidden lg:flex items-center gap-4'>
            <img className='w-12' src={track.image} alt="" />
            <div>
                <p>{track.name}</p>
                <p>{track.desc.slice(0,12)}</p>
            </div>

        </div>
        <div className='flex flex-col items-center gap-1 m-auto'>
            <div className='flex gap-4'>
                <img className='w-4 cursor-pointer' src={assets.shuffle_icon} alt="" srcset="" />
                <img className='w-4 cursor-pointer' onClick={previous} src={assets.prev_icon} alt="" srcset="" />
                {playStatus? 
                <img onClick={pause} className='w-4 cursor-pointer' src={assets.pause_icon} alt="" srcset="" />
                 :
                 <img onClick={play} className='w-4 cursor-pointer' src={assets.play_icon} alt="" srcset="" />
                 
                 }
               
                
                <img className='w-4 cursor-pointer' onClick={next} src={assets.next_icon} alt="" srcset="" />
                <img className='w-4 cursor-pointer' src={assets.loop_icon} alt="" srcset="" />

            </div>
            <div className='flex items-center gap-5'>
                <p>{time.currenttime.minute}:{time.currenttime.second}</p>
                <div ref={seekBg} onClick={seeksong} className='w-[60vw] max-w-[500px] bg-gray-300 rounded-full cursor-pointer'>
                    <hr  ref={seekBar} className='h-1 border-none w-0 bg-green-800 rounded-full'/>
                </div>
                <p>{time.totaltime.minute}:{time.totaltime.second}</p>

            </div>

        </div>
        <div className='hidden lg:flex items-center gap-2 opacity-75'>
            <img src={assets.plays_icon} className='w-4' alt="" srcset="" />
            <img src={assets.mic_icon} className='w-4' alt="" srcset="" />
            <img src={assets.queue_icon} className='w-4' alt="" srcset="" />
            <img src={assets.speaker_icon} className='w-4' alt="" srcset="" />
            <img src={assets.volume_icon} className='w-4' alt="" srcset="" />
            <div className='w-20 bg-slate-50 h-1 rounded'>

            </div>
            <img src={assets.mini_player_icon} className='w-4' alt="" srcset="" />
            <img src={assets.zoom_icon} className='w-4' alt="" srcset="" />

        </div>

      
    </div>
  )
}

export default Player
