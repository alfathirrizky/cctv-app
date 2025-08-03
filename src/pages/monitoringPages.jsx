import React from 'react';
import Monitor from '../components/monitor';

function MonitoringPages() {
  return (
    <div className='h-screen flex flex-col p-5'>
      <h1 className='font-bold text-4xl mb-3'>Selamat Datang </h1>
      <div className='flex-1 overflow-y-auto p-5 grid grid-cols-2 gap-5 scrollbar-none scroll-smooth'>
        <Monitor fontSize='text-xl'/>
        <Monitor fontSize='text-xl'/>
        <Monitor fontSize='text-xl'/>
        <Monitor fontSize='text-xl'/>
        <Monitor fontSize='text-xl'/>
        <Monitor fontSize='text-xl'/>
      </div>
    </div>
  );
}

export default MonitoringPages;
