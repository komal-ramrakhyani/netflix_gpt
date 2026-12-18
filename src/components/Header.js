import React, { useEffect } from 'react'
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from '../utils/firebase';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addUser, removeUser } from '../utils/userSlice';
import { LOGO_URL } from '../utils/constants';


const Header = () => {
  const navigate = useNavigate();
  const user = useSelector(store => store.user);
  const dispatch = useDispatch();

  const handleSignOut = () => {

    const auth = getAuth();
    signOut(auth).then(() => {
    }).catch((error) => {
    });

  }

   useEffect(()=>{

            const auth = getAuth();

            const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                const {uid, email, displayName} = user;
                dispatch(addUser({uid: uid, email: email, displayName : displayName}));
                navigate("/browse");
            } else {
                dispatch(removeUser());
                navigate("/");
            }
            });
            return () => unsubscribe();

    }, [])

  return (
    <div className="absolute w-full mt-5 flex justify-between z-50">
      <div className='w-44 ml-4'>
        <img src={LOGO_URL} 
      alt="logo" />
      </div>
      
      {
        user && 
        <div className='flex mr-8'>
        <button onClick={handleSignOut} className='py-1 px-4 w-30 h-10 font-bold bg-black text-white rounded-xl'>Sign Out</button>
      </div>
      }
      
    </div>
  )
}

export default Header
