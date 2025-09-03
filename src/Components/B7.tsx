export const B7 = () => {
  return (
    <div className="grid grid-cols-3 gap-4 w-[500px]">
      {Array.from({ length: 9 }, (_, i) => (
        <div
          key={i}
          className="bg-fuchsia-500 text-white font-semibold rounded-md flex items-center justify-center h-12"
        >
          0{i + 1}
        </div>
      ))}
    </div>
  )
}
