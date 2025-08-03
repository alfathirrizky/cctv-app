import React from 'react';
import Sidebar from '../components/sidebar';

function HomePages() {
  return (
    <div className="flex">
      <div className="flex-1 p-6">
        <h1 className="text-3xl font-bold">Selamat Datang</h1>
        <div className='flex gap-5 mt-5'>
          <div className="report py-7 px-10 flex flex-col bg-white rounded-2xl shadow-md">
            <h2 className="text-2xl font-semibold mt-4 text-blue">Overall Report</h2>
            <p className="text-7xl font-bold text-blue">30</p>
          </div>
          <div className="report py-7 px-10 flex flex-col bg-white rounded-2xl shadow-md">
            <h2 className="text-2xl font-semibold mt-4 text-blue">Unprocessed</h2>
            <p className="text-7xl font-bold text-blue">30</p>
          </div>
          <div className="report py-7 px-10 flex flex-col bg-white rounded-2xl shadow-md">
            <h2 className="text-2xl font-semibold mt-4 text-blue">Report Completed</h2>
            <p className="text-7xl font-bold text-blue">30</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePages;
