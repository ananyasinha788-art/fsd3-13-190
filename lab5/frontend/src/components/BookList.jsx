import { books } from "../data.js";
import Book from "./Book";

const BookList = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
        Book Collection
      </h1>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.map((item) => (
          <li
            key={item.id}
            className="bg-white p-5 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300"
          >
            <Book {...item} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BookList;
