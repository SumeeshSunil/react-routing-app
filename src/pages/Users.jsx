import { Link } from "react-router-dom";
import users from "../data/users";

function Users() {

    return (

        <div className="max-w-5xl mx-auto py-10">

            <h1 className="text-4xl font-bold text-center mb-10">
                Users
            </h1>

            <div className="grid md:grid-cols-2 gap-6">

                {users.map((user) => (

                    <div
                        key={user.id}
                        className="shadow-lg rounded-lg p-6 border hover:shadow-xl transition"
                    >

                        <h2 className="text-2xl font-semibold mb-2">
                            {user.name}
                        </h2>

                        <p className="text-gray-600 mb-4">
                            {user.email}
                        </p>

                        <Link
                            to={`/users/${user.id}`}
                            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                        >
                            View Details
                        </Link>

                    </div>

                ))}

            </div>

        </div>

    );
}

export default Users;