import React from 'react';

const VideoTitle = ({title, overview}) => {
  return (
    <div className='pt-[20%] px-24 absolute text-white bg-gradient-to-r from-black w-screen aspect-video'>
       <h1 className='text-6xl font-bold'>{title}</h1>
       <p className='py-6 text-lg w-1/2'>{overview}</p>
       <div className="my-4">
            <button className='bg-white rounded-full text-black p-4 px-10 text-lg font-bold hover: bg-opacity-80'> ▶ Play</button>
            <button className='bg-gray-500 rounded-full mx-3 text-white p-4 px-10 text-lg bg-opacity-50 font-bold hover: bg-opacity-80'>More Info</button>
       </div>
    </div>
  )
}

export default VideoTitle
