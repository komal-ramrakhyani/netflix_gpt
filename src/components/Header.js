import React, { useEffect } from 'react'
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from '../utils/firebase';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addUser, removeUser } from '../utils/userSlice';


const Header = () => {
  const navigate = useNavigate();
  const user = useSelector(store => store.user);
  console.log(user);
  const dispatch = useDispatch();

  const handleSignOut = () => {

    const auth = getAuth();
    signOut(auth).then(() => {
    }).catch((error) => {
    });

  }

   useEffect(()=>{

            const auth = getAuth();

            onAuthStateChanged(auth, (user) => {
            if (user) {
                const {uid, email, displayName} = user;
                dispatch(addUser({uid: uid, email: email, displayName : displayName}));
                navigate("/browse");
            } else {
                dispatch(removeUser());
                navigate("/");
            }
            });

    }, [])

  return (
    <div className="absolute w-full mt-5 flex justify-between">
      <div className='w-44 ml-4'>
        <img src="https://help.nflxext.com/helpcenter/OneTrust/oneTrust_production_2026-11-30/consent/87b6a5c0-0104-4e96-a291-092c11350111/019ae4b5-d8fb-7693-90ba-7a61d24a8837/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png" 
      alt="logo" />
      </div>
      
      {
        user && 
        <div className='flex mr-8'>
        <img src="" className='p-2'/>
        <button onClick={handleSignOut} className='py-1 px-4 w-30 h-10 font-bold bg-black text-white rounded-xl'>Sign Out</button>
      </div>
      }
      
    </div>
  )
}

export default Header
