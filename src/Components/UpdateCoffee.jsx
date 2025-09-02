import React from "react";
import { useLoaderData } from "react-router";
import Swal from "sweetalert2";

const UpdateCoffee = () => {

    const coffees = useLoaderData();

    const {_id,name,price,taste,supplier,photo,details,chef}= coffees;
          console.log(_id);
  const handleUpdateCoffee = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const updatedCoffee = Object.fromEntries(formData.entries());
   
    fetch(`http://localhost:3000/coffees/${_id}`, {
      method: "PUT",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(updatedCoffee),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.modifiedCount) {
          console.log("Updated successfully", data);
          Swal.fire({
            title: "Coffee Updated Successfully..!",
            icon: "success",
            draggable: true,
          });
          form.reset();
        }
      });
  };

  return (
    <div>
      <div className="p-6 bg-[url('/src/assets/11.png')] bg-cover">
        <a
          href="/"
          className="flex items-center text-lg font-semibold text-gray-700
           hover:text-gray-900 mb-6"
        >
          <span className="mr-2 text-xl">←</span> Back to home
        </a>

        <div className="max-w-4xl mx-auto bg-[#F4F3F0] p-10 rounded-box shadow-md">
          <h2 className="text-center text-3xl font-bold text-[#374151] mb-4">
            Update Coffee
          </h2>

          <form
            onSubmit={handleUpdateCoffee}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <div>
              <label className="label">
                <span className="label-text font-semibold">Name</span>
              </label>
              <input
              defaultValue={name}
                type="text"
                name="name"
                placeholder="Enter coffee name"
                className="input input-bordered w-full"
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text font-semibold">Chef</span>
              </label>
              <input
              defaultValue={chef}
                type="text"
                name="chef"
                placeholder="Enter coffee chef"
                className="input input-bordered w-full"
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text font-semibold">Supplier</span>
              </label>
              <input
              defaultValue={supplier}
                type="text"
                name="supplier"
                placeholder="Enter coffee supplier"
                className="input input-bordered w-full"
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text font-semibold">Taste</span>
              </label>
              <input
              defaultValue={taste}
                type="text"
                name="taste"
                placeholder="Enter coffee taste"
                className="input input-bordered w-full"
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text font-semibold">Price</span>
              </label>
              <input
              defaultValue={price}
                type="text"
                name="price"
                placeholder="Enter coffee category"
                className="input input-bordered w-full"
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text font-semibold">Details</span>
              </label>
              <input
              defaultValue={details}
                type="text"
                name="details"
                placeholder="Enter coffee details"
                className="input input-bordered w-full"
              />
            </div>

            <div className="md:col-span-2">
              <label className="label">
                <span className="label-text font-semibold">Photo</span>
              </label>
              <input
              defaultValue={photo}
                type="text"
                name="photo"
                placeholder="Enter photo URL"
                className="input input-bordered w-full"
              />
            </div>

            <div className="md:col-span-2 text-center">
              <button
                type="submit"
                className="btn bg-[#D2B48C] text-black hover:bg-[#c4a775] w-full"
              >
                Update Coffee
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateCoffee;

