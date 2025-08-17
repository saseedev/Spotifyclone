import React, { useContext } from 'react'
import { PlayerContext } from '../Context/PlayerContext'

const Songitems = ({name,image,desc,id}) => {
  const {plawithid}=useContext(PlayerContext)
  return (
    <div onClick={()=>plawithid(id)} className='min-w-[180px] p-2 px-3 rounded cursor-pointer hover:bg-[#ffffff2b]'>
      <img src={image} alt="" srcset=""  className='rounde'/>
      <p className='font-bold mt-2 mb-1'>{name}</p>
      <p className='text-slate-200'>{desc}</p>

      
    </div>
  )
}

export default Songitems
