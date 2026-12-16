import React, { useState } from 'react'
import Header from './Header'

const Login = () => {

    const [isSignIn, setIsSignIn] = useState(true);

    const toggleSignInForm = () => {
            setIsSignIn(!isSignIn);
    }

  return (
    <div>
         <div className='absolute'>
        <Header />
        <img src="https://assets.nflxext.com/ffe/siteui/vlv3/4e6e7a23-384e-4182-a2ea-1c4319106e75/web/IN-en-20261213-TRIFECTA-perspective_4c6c5960-c18b-4d98-b2f5-5c8c78056729_large.jpg" />
        </div>

        <form className="bg-black absolute w-3/12 my-36 mx-auto right-0 left-0 text-white bg-opacity-80">
            <h2 className='font-bold text-3xl py-4 pl-8 mt-4'>{isSignIn ? 'Sign In' : 'Sign Up'}</h2>
            <div className='mr-4 pl-8 pr-4'>
            {!isSignIn && <input type="text" placeholder="Full Name" className="py-2 p-2 my-4 w-full bg-gray-700"/>}
            <input type="text" placeholder="Email Address" className="py-2 p-2 my-4 w-full bg-gray-700"/>
            <input type="text" placeholder="Password" className="py-2 p-2 my-4 w-full bg-gray-700"/>
            <button className='p-2 my-8 mb-8 bg-red-700 rounded-lg w-full'>{isSignIn ? 'Sign In' : 'Sign Up'}</button>
            </div>
            
            <p className='py-4 pl-8 cursor-pointer' onClick={toggleSignInForm}>{isSignIn ? 'New to Netflix? Sign Up Now' : 'Already registered? Sign In Now'}</p>

        </form>
    </div>
   
  )
}

export default Login
