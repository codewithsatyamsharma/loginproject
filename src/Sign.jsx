import React, { useState } from 'react'

const Auth = () => {
 
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className='flex items-center flex-col w-full h-full mt-7 mb-7  gap-5'>
        
      
        <div className='flex items-center flex-col'>
            <h1 className='text-3xl font-medium'>
                {isLogin ? 'Welcome Back' : 'Create Account'}
            </h1>
            <p className='font-light text-gray-500'>
                {isLogin ? 'Sign in to your Account' : 'Join us today'}
            </p>
        </div>

        
        <div className='flex items-start flex-col w-[80%]'>
            <p className='text-gray-500'>Email</p>
            <input className='border-1 w-full p-2 border-gray-300' type="text" placeholder='Example@gmail.com' />
        </div>

        {!isLogin && (
            <div className='flex items-start flex-col w-[80%]'>
                <p className='text-gray-500'>Full Name</p>
                <input className='border-1 w-full p-2 border-gray-300' type="text" placeholder='John Doe' />
            </div>
        )}

        <div className='flex items-start flex-col w-[80%]'>
            <p className='text-gray-500'>Password</p>
            <input className='border-1 w-full p-2 border-gray-300' type="password" placeholder='****' />
        </div>

        <button className='bg-black text-white w-[80%] p-2 cursor-pointer hover:bg-gray-800'>
            {isLogin ? 'Sign In' : 'Register'}
        </button>

      
        <p className='text-gray-600 text-sm'>
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <span 
                onClick={() => setIsLogin(!isLogin)} 
                className='text-black font-semibold cursor-pointer hover:underline ml-1'
            >
                {isLogin ? 'Register' : 'Login'}
            </span>
        </p>
        
    </div>
  )
}

export default Auth