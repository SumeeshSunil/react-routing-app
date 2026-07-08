import { Link, useParams } from "react-router-dom";
import users from "../data/users";

function UserDetails() {

    const { id } = useParams();

    const user = users.find(
        (user) => user.id === Number(id)
    );

    if (!user) {
        return (
            <div className="text-center mt-20">

                <h1 className="text-4xl font-bold text-red-600">
                    User Not Found
                </h1>

            </div>
        );
    }

    return (

        <div className="max-w-xl mx-auto mt-10 shadow-xl rounded-lg p-8">

            <h1 className="text-3xl font-bold mb-6">
                User Details
            </h1>

            <div className="space-y-4">

                <p>
                    <span className="font-semibold">Name :</span> {user.name}
                </p>

                <p>
                    <span className="font-semibold">Email :</span> {user.email}
                </p>

                <p>
                    <span className="font-semibold">Age :</span> {user.age}
                </p>

                <p>
                    <span className="font-semibold">City :</span> {user.city}
                </p>

            </div>

            <Link
                to="/users"
                className="inline-block mt-8 bg-slate-800 text-white px-5 py-2 rounded hover:bg-slate-700 transition"
            >
                ← Back to Users
            </Link>

        </div>

    );
}

export default UserDetails;