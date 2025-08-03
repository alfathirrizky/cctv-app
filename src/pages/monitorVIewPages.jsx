import React from 'react';
import Monitor from '../components/monitor';

function MonitorViewPages() {
    return(
        <div className='p-5'>
            <h1 className="text-3xl font-bold p-6">Halaman Monitor View</h1>
            <Monitor heightClass="h-[500px]" />
        </div>
    );
}

export default MonitorViewPages;