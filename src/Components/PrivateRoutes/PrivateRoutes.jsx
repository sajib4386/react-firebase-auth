import React, { use } from 'react'
import { AuthContext } from '../../Context/AuthContext'
import { Navigate, useLocation } from 'react-router';

// এটার কাজ হল যখন user url এ dashboard দেখতে চাইবে তখন সে দেখতে পারবে না login ছাড়া

const PrivateRoutes = ({children}) => {

    const {user,loading} = use(AuthContext)

    // যদি dashboard এ ক্লিক করে তখন login page এ নিয়ে যাবে কিন্তু login করার পর dashboard এ নিয়ে যাবে 
    const location = useLocation();

    if (loading){
        return <span className="loading loading-dots loading-xl"></span>
    }

    if (user) {
        return children;
    }

    // যখন user dashboard এ ক্লিক করবে তখন তাকে সরাসরি login page এ নিয়ে যাবে যদি login করা না থাকে
    return <Navigate state={location?.pathname} to = "/login"></Navigate>;
  
}

export default PrivateRoutes