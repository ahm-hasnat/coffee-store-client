import React, { useState } from "react";
import { useLoaderData } from "react-router";
import { Link } from "react-router";
import Swal from "sweetalert2";

const Users = () => {
  const initialUsers = useLoaderData();
  const [users, setUsers] = useState(initialUsers);

  const handleDelete = (_id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:3000/users/${_id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then(data=>{
           console.log(data);
            if(data.deletedCount){
     
                const remainingUser = users.filter(user=> user._id !== _id);
                setUsers(remainingUser);

                
           Swal.fire({
          title: "Deleted!",
          text: " profile has been deleted.",
          icon: "success",
        });
            }

          })
       
      }
    });
  };

  return (
    <div className="min-h-screen bg-base-200 p-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-6">All Users</h2>

        <div className="overflow-x-auto shadow rounded-lg">
          <table className="table w-full bg-white">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th>#</th>
                <th>Photo</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user, index) => (
                <tr key={user._id} className="hover:bg-gray-50">
                  <td>{index + 1}</td>
                  <td>
                    <img
                      src={user.photo}
                      alt={user.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  </td>
                  <td className="font-semibold">{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.phone || "N/A"}</td>
                  <td>{user.address}</td>
                  <td>
                    <div className="flex gap-2">
                      <Link to={`/users/${user._id}`}>
                        <button className="btn btn-xs btn-info">Details</button>
                      </Link>

                      <Link to={`/users/edit/${user._id}`}>
                        <button className="btn btn-xs btn-warning">Edit</button>
                      </Link>

                      <button
                        onClick={() => handleDelete(user._id)}
                        className="btn btn-xs btn-error"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 text-center">
          <Link to="/" className="btn btn-outline btn-primary">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Users;
