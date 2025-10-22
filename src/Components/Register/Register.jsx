import React, { use } from 'react'
import { Link } from 'react-router'
import { AuthContext } from '../../Context/AuthContext';

const Register = () => {
    const {createUser} = use(AuthContext);

    const handleRegister = (e) => {
        e.preventDefault()
        const email = e.target.email.value;
        const password = e.target.password.value;

        createUser(email, password)
            .then(result => {
                console.log(result.user)
            })
            .catch(error => {
                console.log(error)
            })
    }
    // const handleRegister = (e) => {
    //     e.preventDefault()
    //     const email = e.target.email.value;
    //     const password = e.target.password.value;
    //     console.log(email,password)

    //     createUserWithEmailAndPassword(auth, email, password)
    //     .then(result => {
    //         console.log(result)
    //     })
    //     .catch(error => {
    //         console.log(error)
    //     })
    // }
    return (
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl mx-auto mt-10">
            <h1 className="text-5xl font-bold">Register now!</h1>
            <div className="card-body">
                <form onSubmit={handleRegister}>
                    <fieldset className="fieldset">
                        {/* Name Field */}
                        <label className="label">Name</label>
                        <input type="text" name='name' className="input" placeholder="Your Name" />

                        {/* Email Field */}
                        <label className="label">Email</label>
                        <input type="email" name='email' className="input" placeholder="Email" />

                        {/* Password Field */}
                        <label className="label">Password</label>
                        <input type="password" name='password' className="input" placeholder="Password" />
                        <div><a className="link link-hover">Forgot password?</a></div>

                        <button className="btn btn-neutral mt-4">Register</button>
                    </fieldset>
                </form>
                <p>Already have an account? Please <Link to="/login" className='text-blue-600 underline'>Login</Link></p>
            </div>
        </div>
    )
}

export default Register