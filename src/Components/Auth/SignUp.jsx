import React, { use } from "react";
import { Link } from "react-router";
import { AuthContext } from "../../Provider/AuthContext";
import Swal from "sweetalert2";

const SignUp = () => {
  const {createUser} = use(AuthContext);
  const handleSignUp = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    
    const {email,password, ...userProfile} = Object.fromEntries(formData.entries());
   
    createUser(email,password)
       .then(result =>{
          console.log(result.user);
           const Profile = {email,...userProfile,
            creationTime:
            result.user?.metadata?.creationTime,
            lastSignInTime:
            result.user?.metadata?.lastSignInTime};
            

            console.log(Profile);

          fetch('http://localhost:3000/users',{

            method:'POST',
            headers:{
               'content-type' : 'application/json'
            },
            body: JSON.stringify(Profile)
          })
          .then(res=>res.json())
          .then(data=>{
              if(data.insertedId){
               console.log("Sign up successfully", data);
                        Swal.fire({
                          title: "Account created Successfully..!",
                          icon: "success",
                          draggable: true,
                        });
                        form.reset();

              }
           
          })
       })
        .catch((error)=>{
          console.log(error);
          errorCode = error.code;
          errorMessage = error.message;
        })
    
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <div className="w-full max-w-md p-8 shadow-lg rounded-xl bg-white">
        <h2 className="text-2xl font-bold mb-6 text-center">Sign Up</h2>
        <form onSubmit={handleSignUp} className="space-y-4">
          <label>Name</label>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            className="input input-bordered w-full"
            required
          />
          <label>Address</label>
          <input
        
            type="text"
            name="address"
            placeholder="Full Address"
            className="input input-bordered w-full"
            required
          />
          <label>Phone</label>
          <input
        
            type="number"
            name="phone"
            placeholder="phone number"
            className="input input-bordered w-full"
            required
          />
           <label>Photo</label>
          <input
        
            type="url"
            name="photo"
            placeholder="photo URL"
            className="input input-bordered w-full"
            required
          />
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
        
          </div>
          
          <button className="btn btn-secondary w-full">Sign Up</button>
        </form>
        <p className="text-sm text-center mt-4">
          Already have an account?{" "}
          <Link to="/signin" className="link link-secondary">Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
