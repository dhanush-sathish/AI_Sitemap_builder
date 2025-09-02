import React from 'react'
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen p-6 bg-gradient-to-br from-[#2E026D] to-[#15162C]'>
        <h1 className='text-6xl font-extrabold mb-4 text-white'>AI Sitemap Builder🏗️</h1>
        <p className='text-white/70 text-xl min-w-xl mb-8'>
            🗺️Turn your app ideas into beautiful Sitemap instantly using AI🧠
        </p>
        <Link
        to={'/generate'}
         className='px-6 py-3 text-white bg-white/10 hover:bg-white/20 rounded-full'>
            Generate your sitemap🚀
        </Link>
    </div>
  )
}

export default HomePage