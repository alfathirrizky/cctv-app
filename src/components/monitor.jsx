import React from 'react';
import { useNavigate } from 'react-router-dom';

function Monitor({heightClass = 'h-96', fontSize = 'text-2xl'}) {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate('/monitor-view');
    }

    return (
        <div className='flex flex-col justify-center items-center space-y-4 bg-white p-5 rounded-2xl shadow-md'>
            <h1 className={`font-bold ${fontSize}`}>CCTV - BARAT</h1>
            <div className={`w-full ${heightClass}`}>
                <iframe className='w-full h-full rounded-2xl' width="560" height="315" src="https://www.youtube.com/embed/Xzv2Zrz0yyY?si=JF-59j3yVzu73xAb" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            </div>
            <button className='bg-blue text-white font-semibold px-5 py-2 rounded-3xl hover:cursor-pointer' onClick={handleClick}>See Detail</button>
        </div>
    );
}

export default Monitor;