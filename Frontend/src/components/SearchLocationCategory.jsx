import { useEffect, useRef } from "react";

const SearchLocationCategory = ({ onSearch }) => {
  const formRef = useRef(null);

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const handleEnter = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        // read inputs
        const location = form.querySelector('[name="location"]').value;
        const category = form.querySelector('[name="category"]').value;
        const name = form.querySelector('[name="name"]').value;
        if (onSearch) onSearch({ location, category, name });
      }
    };

    form.addEventListener("keydown", handleEnter);
    return () => {
      // ✅ second argument must be the SAME function reference we added
      form.removeEventListener("keydown", handleEnter);
    };
  }, [onSearch]);

  return (
    <form ref={formRef} className="max-w-7xl mx-auto px-4 mt-6 grid grid-cols-1 sm:grid-cols-4 gap-3">
      <select name="location" className="bg-[#071B36] border border-[#ffffff14] rounded-md px-3 py-3 text-white">
        <option value="">Select Location</option>
        {/* fill from your cities slice in the parent if needed */}
      </select>

      <select name="category" className="bg-[#071B36] border border-[#ffffff14] rounded-md px-3 py-3 text-white">
        <option value="">Select Category</option>
      </select>

      <input
        name="name"
        placeholder="Search Name"
        className="bg-[#071B36] border border-[#ffffff14] rounded-md px-3 py-3 text-white placeholder-[#7386a8]"
      />

      <button
        type="button"
        onClick={() => {
          const form = formRef.current;
          const location = form.querySelector('[name="location"]').value;
          const category = form.querySelector('[name="category"]').value;
          const name = form.querySelector('[name="name"]').value;
          if (onSearch) onSearch({ location, category, name });
        }}
        className="bg-[#29B6F6] hover:bg-[#FF7782] text-white rounded-md px-5"
      >
        Search
      </button>
    </form>
  );
};

export default SearchLocationCategory;
