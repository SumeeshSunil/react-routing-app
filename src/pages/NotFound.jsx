import { Link } from "react-router-dom";

function NotFound() {

    return (

        <div className="h-[80vh] flex flex-col justify-center items-center">

            <h1 className="text-6xl font-bold text-red-600">
                404
            </h1>

            <p className="text-gray-600 mt-4">
                Page Not Found
            </p>

            <Link
                to="/"
                className="mt-6 bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 transition"
            >
                Go Home
            </Link>

        </div>

    );
}

export default NotFound;