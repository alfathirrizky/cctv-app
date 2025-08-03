import React from 'react';
import T3 from '../assets/T3.jpg';
import Logo from '../assets/injourney-logo.png';
import { useNavigate } from 'react-router-dom';

function Login() {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate('/');
    }
    return(
        <div className='flex gap-10'>
            <div>
                <img src={T3} alt="" srcset="" className=' rounded-r-2xl w-3xl h-screen object-cover' />
            </div>
            <div className=' flex flex-col items-center w-1/2'>
            <div className='flex w-4xl justify-end mb-10'>
                <img src={Logo} alt="" srcset="" className=' w-44'/>
            </div>
                <div className='flex flex-col justify-center items-center bg-white rounded-2xl shadow-md py-20 px-10 gap-2'>
                    <h1 className=' text-blue font-bold text-4xl mb-10'>Login</h1>
                    <div className='flex flex-col gap-5 w-full'>
                    <div className='flex flex-col gap-1'>
                        <h1 className=' font-medium text-lg text-left text-blue'>Username</h1>
                        <input type="text" name="Masukan Nama Anda" id="" className=' w-lg h-12 p-5 bg-gray-100 rounded-xl text-lg' placeholder='Masukan Nama Anda'/>
                    </div>
                    <div className='flex flex-col gap-1'>
                        <h1 className=' font-medium text-lg text-left text-blue'>Password</h1>
                        <input type="password" name="Masukan Password Anda" id="" className=' w-lg h-12 p-5 bg-gray-100 rounded-xl text-lg' placeholder='Masukan Password Anda'/>
                    </div>
                    </div>
                    <button className='bg-blue text-white rounded-3xl py-2 px-4 mt-8 w-2xs font-bold text-xl' onClick={handleClick}>Login</button>
                </div>
            </div>
        </div>
    );
}

export default Login;