import React, { useState, useRef} from 'react'
import Header from './Header'
import { checkValidData } from '../utils/validate';
import { createUserWithEmailAndPassword , signInWithEmailAndPassword, updateProfile } from "firebase/auth";
import  { auth } from "../utils/firebase";
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux';
import { addUser } from '../utils/userSlice';

const Login = () => {

    const [isSignIn, setIsSignIn] = useState(true);
    const [ errorMessage, setErrorMessage ] = useState(null);
    const dispatch = useDispatch();
    const name = useRef(null);
    const email = useRef(null);
    const password = useRef(null);

    const toggleSignInForm = () => {
            setIsSignIn(!isSignIn);
    };

    const handleClickEvent = () => {
        //Validate the data
        // validate.checkValidData()

        console.log(email.current.value);
        console.log(password.current.value);

        const message = checkValidData(email.current.value, password.current.value);
        console.log(message);
        setErrorMessage(message);

        if(message) return;

        if(!isSignIn) {
            //Sign Up
            
                createUserWithEmailAndPassword(auth, email.current.value, password.current.value)
                    .then((userCredential) => {
                        const user = userCredential.user;
                        console.log(user);
                        updateProfile(auth.currentUser, {
                            displayName: name.current.value, photoURL: ""
                            }).then(() => {
                                 const {uid, email, displayName} = auth.currentUser;
                                dispatch(addUser({uid: uid, email: email, displayName : displayName}));
                            }).catch((error) => {
                                const errorCode = error.code;
                                const errorMessage = error.message;
                                setErrorMessage(errorCode + " - " + errorMessage);
                            });
                    })
                    .catch((error) => {
                        const errorCode = error.code;
                        const errorMessage = error.message;
                        setErrorMessage(errorCode + " - " + errorMessage);
                    });


        }

        else {
            //Sign In
            signInWithEmailAndPassword(auth, email.current.value, password.current.value)
            .then((userCredential) => {
                const user = userCredential.user;
                console.log(user);

            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                setErrorMessage(errorCode + " - " + errorMessage);
            });

        }
    };

  return (
    <div>
         <div className='absolute'>
        <Header />
        <img src="https://assets.nflxext.com/ffe/siteui/vlv3/4e6e7a23-384e-4182-a2ea-1c4319106e75/web/IN-en-20261213-TRIFECTA-perspective_4c6c5960-c18b-4d98-b2f5-5c8c78056729_large.jpg" />
        </div>

        <form onSubmit={(e)=>e.preventDefault()} className="bg-black absolute w-3/12 my-36 mx-auto right-0 left-0 text-white bg-opacity-80">
            <h2 className='font-bold text-3xl py-4 pl-8 mt-4'>{isSignIn ? 'Sign In' : 'Sign Up'}</h2>
            <div className='mr-4 pl-8 pr-4'>
            {!isSignIn && <input type="text" ref={name} placeholder="Full Name" className="py-2 p-2 my-4 w-full bg-gray-700"/>}
            <input type="text" ref={email} placeholder="Email Address" className="py-2 p-2 my-4 w-full bg-gray-700"/>
            <input type="text" ref={password} placeholder="Password" className="py-2 p-2 my-4 w-full bg-gray-700"/>

            <p className='font-bold p-2 text-red-500'>
                {errorMessage}
            </p>

            <button className='p-2 my-8 mb-8 bg-red-700 rounded-lg w-full' 
            onClick={handleClickEvent}>{isSignIn ? 'Sign In' : 'Sign Up'}</button>
            </div>
            
            <p className='py-4 pl-8 cursor-pointer' onClick={toggleSignInForm}>{isSignIn ? 'New to Netflix? Sign Up Now' : 'Already registered? Sign In Now'}</p>

        </form>
    </div>
   
  )
}

export default Login
