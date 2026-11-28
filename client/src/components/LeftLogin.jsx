import React from 'react'

const LeftLogin = () => {
  return (
    <div className="hidden lg:flex lg:w-2/5 bg-[url('/bg-img.png')] bg-cover bg-center bg-no-repeat flex-col justify-between p-12 shrink-0 select-none">
        <div className="flex items-center gap-3 mb-12">
            <img src="/logo.svg" alt="Logo" className="size-9.5"/>
            <span className="text-4xl font-medium text-white">Builder AI</span>
        </div>

        <div>
            <h2 className="text-3xl text-white font-medium leading-snug mb-3 tracking-tight">Builder AI</h2>
            <p className="text-zinc-300">Describe what you need, preview instantly, and customize your creation with our AI-powered tools with clean JSX, verified layouts abd instant code exports features.</p>
            <p className="text-zinc-300 text-sm mt-12">Copyright © {new Date().getFullYear()} Builder AI. All rights reserved.</p>
        </div>
        
    </div>
  )
}

export default LeftLogin
