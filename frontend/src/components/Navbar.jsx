import { FiBell, FiSearch } from "react-icons/fi";

function Navbar({ title, subtitle }) {
  return (
    <div className="flex justify-between items-center mb-8 bg-white p-5 rounded-2xl shadow-sm">
      
      <div>
        <h1 className="text-4xl font-bold text-slate-900">
          {title}
        </h1>

        <p className="text-slate-500 mt-1 text-lg">
          {subtitle}
        </p>
      </div>

      <div className="flex items-center gap-4">

        <div className="flex items-center bg-slate-100 px-4 py-3 rounded-2xl w-96">
          <FiSearch className="text-slate-400 mr-3" />
          
          <input
            type="text"
            placeholder="Quick search..."
            className="bg-transparent outline-none w-full"
          />
        </div>

        <button className="bg-slate-100 p-4 rounded-2xl relative">
          <FiBell size={22} />

          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

      </div>

    </div>
  );
}

export default Navbar;