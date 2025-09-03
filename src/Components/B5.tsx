export const B5 = () => {
  return (
    <div className="w-80 h-40 bg-sky-100 p-3 rounded-lg shadow-inner border border-sky-200">
      <div className="relative w-full h-full bg-sky-200 p-4 rounded-lg shadow-inner border border-sky-300">
        <p className="text-slate-600 font-medium">Relative parent</p>

        <button className="absolute bottom-4 left-4 bg-sky-500 hover:bg-sky-700 text-white font-semibold px-4 py-2 rounded-lg shadow transition">
          Absolute child
        </button>
      </div>
    </div>
  )
}
