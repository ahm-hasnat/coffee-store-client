import React from "react";
import Swal from "sweetalert2";

const AddCoffee = () => {
  const handleAddCoffee = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const newCoffee = Object.fromEntries(formData.entries());
    console.log(newCoffee);

    fetch("http://localhost:3000/coffees", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newCoffee),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          console.log("Added successfully", data);
          Swal.fire({
            title: "Coffee Added Successfully..!",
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
            Add New Coffee
          </h2>

          <p className="text-center  border-0 p-4 text-sm text-[#1b1a1a6f] mb-8">
            It is a long established fact that a reader will be distracted by
            the readable content of a page when looking at its layout. The point
            of using Lorem Ipsum is that it has a more-or-less normal
            distribution of letters, as opposed to using Content here.
          </p>

          <form
            onSubmit={handleAddCoffee}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <div>
              <label className="label">
                <span className="label-text font-semibold">Name</span>
              </label>
              <input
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
                type="number"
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
                Add Coffee
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddCoffee;

{
  /* <a href="https://imgbb.com/"><img src="https://i.ibb.co.com/HfPHQZVB/3.png" alt="3" border="0"></a> */
}
