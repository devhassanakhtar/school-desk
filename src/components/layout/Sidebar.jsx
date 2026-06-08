"use client"

import React from 'react'
import { sidebarLink } from '@/data/sidebarLink'

const Sidebar = () => {
  return (
    <div className='h-full w-[270px] shrink-0 bg-white px-7 py-8 flex flex-col'>

      <div className='mb-2 flex flex-col items-center'>
        <img src="/avatar.jfif" alt="" className='w-20 h-20 rounded-2xl'/>
        <h2 className='mt-4 text-xl font-semibold text-slate-900'>Admin</h2>
        <p className='mt-1 max-w-[200px] truncate text-xs text-slate-400'>admin@gmail.com</p>
      </div>

      <div className='mt-8 grid grid-cols-2 gap-3'>
        <div className='bg-blue-900 text-white p-4 rounded-2xl'>
          <p className='text-[10px] text-blue-200'>SCHOOL</p>
          <h3 className='mt-2 line-clamp-2 text-sm font-medium'>Auk Academy</h3>
        </div>
        <div className='bg-slate-100 text-slate-700 p-4 rounded-2xl'>
          <p className='text-[10px] text-slate-400'>SESSION</p>
          <h3 className='mt-2 line-clamp-2 text-sm font-medium'>2026</h3>
        </div>
      </div>

      <div className='bg-slate-400 p-4'>
        
      </div>

    </div>
  )
}

export default Sidebar
