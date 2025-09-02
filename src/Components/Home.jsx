
import { useLoaderData, Link } from "react-router";
import { FaEye, FaPen, FaTrash } from "react-icons/fa";
import Swal from "sweetalert2";
import React, { useState } from "react";

const Home = () => {
  const coffees = useLoaderData();
  console.log(coffees);
  const [Coffees, setCoffees] = useState(coffees);

  const handleDelete = (_id) => {
    console.log(_id);
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      console.log(result.isConfirmed);
      if (result.isConfirmed) {
        fetch(`http://localhost:3000/coffees/${_id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if(data.deletedCount){
                 
                Swal.fire({
          title: "Deleted!",
          text: "Your coffee has been deleted.",
          icon: "success",
        });
   const remaining = Coffees.filter(coffee => coffee._id !== _id);
            setCoffees(remaining);
            }
          }); 
      }
    });
     
  };

  return (
    <div
      className="min-h-screen bg-cover bg-no-repeat bg-center"
      style={{ backgroundImage: "url('https://i.ibb.co.com/CsDjPLp9/1.png')" }}
    >
      <div className="text-center pt-10">
        <p className="text-sm font-medium text-gray-600 mb-2">
          --- Sip & Savor ---
        </p>
        <h2 className="text-4xl font-bold text-[#331A15] mb-4">
          Our Popular Products
        </h2>
        <Link to="/addcoffee">
          <button className="btn bg-[#D2B48C] text-black border-none hover:bg-[#c4a775]">
            Add Coffee
          </button>
        </Link>
      </div>

      {/* Coffee Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto my-12">
        {Coffees.map((coffee) => (
          <div
            key={coffee._id}
            className="flex bg-[#F5F4F1] rounded-xl shadow-md p-5 items-center 
            justify-between"
          >
            <img
              src={coffee.photo}
              alt={coffee.name}
              className="w-28 h-28 object-contain"
            />

            <div className="flex-1 px-6">
              <p>
                <span className="font-semibold">Name:</span> {coffee.name}
              </p>
              <p>
                <span className="font-semibold">Chef:</span> {coffee.chef}
              </p>
              <p>
                <span className="font-semibold">Price:</span>{" "}
                {coffee.price || "890 Taka"}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3">
                 <Link to={`/coffee/${coffee._id}`}>
              <button className="btn btn-xs text-xs text-white bg-[#D2B48C]">
                <FaEye></FaEye>
              </button>
              </Link>
              <Link to={`/updatecoffee/${coffee._id}`}>
                <button className="btn btn-xs text-xs bg-[#3C393B] text-white
                 hover:bg-black">
                  <FaPen />
                </button>
              </Link>
              <button
                onClick={() => handleDelete(coffee._id)}
                className=" btn btn-xs text-xs bg-[#EA4744] text-white hover:bg-red-600"
              >
                <FaTrash />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="text-center pb-10">
        <p className="text-sm text-gray-500 mb-2">Follow Us Now</p>
        <h3 className="text-2xl font-bold text-[#331A15]">
          Follow on Instagram
        </h3>
      </div>
    </div>
  );
};

export default Home;
