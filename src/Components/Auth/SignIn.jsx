import React, { use } from "react";
import { Link } from "react-router";
import { AuthContext } from "../../Provider/AuthContext";

const SignIn = () => {

    const {signIn} = use(AuthContext);
   
  const handleSignIn = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    // TODO: Handle sign in
    signIn(email,password)
    .then(result=>{
      console.log(result);
      const signInInfo = {
        email,
        lastSignInTime : result.user?.metadata?.lastSignInTime 
      }

      fetch('http://localhost:3000/users',{
        method: "PATCH",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(signInInfo),
      })
      .then(res=>
        res.json())
        .then(data=>{
          console.log(data);
        })


    })
    .catch(error=>{
      console.log(error);
    })
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <div className="w-full max-w-md p-8 shadow-lg rounded-xl bg-white">
        <h2 className="text-2xl font-bold mb-6 text-center">Sign In</h2>
        <form onSubmit={handleSignIn} className="space-y-4">
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="input input-bordered w-full"
            required
          />
          <div>

         <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="input input-bordered w-full"
            required
          />
            <Link className="text-xs hover:underline hover:text-blue-600">
            Forget password?</Link>
             </div>
          <button className="btn btn-primary w-full">Sign In</button>
        </form>
        <p className="text-sm text-center mt-4">
          Don't have an account?{" "}
          <Link to="/signup" className="link link-primary">Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default SignIn;
