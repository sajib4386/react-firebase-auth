import React, { Children, useEffect, useState } from 'react'
import { AuthContext } from './AuthContext'
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth'
import { auth } from '../firebase.init'

const AuthProvider = ({ children }) => {

    // এখানে একাট state তৈরি করা হচ্ছে যেখানে firbase এর তথ্য থাকবে 
    const [user, setuser] = useState(null);
    // যদি user reload করে তাহলে সে যেখানে আছে সেখানেই থাকবে 
    const [loading, setLoading] = useState(true);

    const googleProvider = new GoogleAuthProvider();

    const createUser = (email, password) => {
        setLoading(true)
        return createUserWithEmailAndPassword(auth, email, password);

    }

    const signinUser = (email, password) => {
        setLoading(true)
        return signInWithEmailAndPassword(auth, email, password);
    }


    const signInWithGoogle = () => {
        setLoading(true);
        return signInWithPopup(auth, googleProvider);
    }


    const signoutUser = () => {
        setLoading(true)
        return signOut(auth)
    }


    // এখানে useEffect দ্বারা যদি user login করা থাকে তাহলে তার তথ্য দেখাবে আর যদি না থাকে তাহলে তাকে লগিন করতে বলা হবে 
    useEffect(() => {

        // এখানে firebase পর্যবেক্ষণ করে user login/logout অবস্থায় আছে কিনা দেখবে অর্থাৎ এখানে একটা listener চালু হয় 
        const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
            setuser(currentUser);
            setLoading(false);
        })

        // যখন user বের হয়ে যায় তখন সব তথ্য মুছে দেওয়া হয় মানে listener বন্ধ করা হয়
        return () => {
            unSubscribe();
        }
    }, [])

    const authInfo = {
        user,
        loading,
        createUser,
        signinUser,
        signInWithGoogle,
        signoutUser,
    }

    return (
        <AuthContext value={authInfo}>
            {children}
        </AuthContext>
    )
}

export default AuthProvider