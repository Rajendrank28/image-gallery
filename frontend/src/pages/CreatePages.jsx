import React from "react";

const CreatePages = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white w-[380px] p-8 rounded-2xl shadow-xl">
        <h1 className="text-xl font-bold mb-5 text-center">Create Post</h1>

        <form className="flex flex-col gap-4">
          <input type="file" name="image" accept="image/*" />

          <input
            type="text"
            name="caption"
            placeholder="Enter caption..."
            className="border px-3 py-2 rounded"
          />

          <button className="bg-indigo-600 text-white py-2 rounded">
            Submit
          </button>
        </form>
      </div>
    </section>
  );
};

export default CreatePages;
