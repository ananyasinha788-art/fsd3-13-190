function Book(props) {
  return (
    <div className="max-w-xs rounded-xl overflow-hidden bg-white shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-300">
      <img
        src={props.image}
        alt={props.name}
        className="w-full h-56 object-cover"
      />
      <div className="p-4 flex flex-col gap-2">
        <h1 className="text-lg font-bold text-gray-800 truncate">
          {props.name}
        </h1>
        <div className="flex items-center justify-between mt-1">
          <h2 className="text-base font-semibold text-emerald-600">
            {props.price}
          </h2>
          <h2 className="text-sm font-medium text-amber-600 bg-amber-100 px-2.5 py-0.5 rounded-full">
            ★ {props.rating}
          </h2>
        </div>
      </div>
    </div>
  );
}

export default Book;
