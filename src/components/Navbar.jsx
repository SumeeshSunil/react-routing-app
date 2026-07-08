import { NavLink } from "react-router-dom";

function Navbar() {

    const navLinkStyle = ({ isActive }) =>
        isActive
            ? "text-yellow-400 font-semibold"
            : "text-white hover:text-yellow-300 transition";

    return (
        <nav className="bg-slate-800 shadow-lg">
            <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">

                <h1 className="text-2xl font-bold text-white">
                    React Router
                </h1>

                <div className="flex gap-6">

                    <NavLink to="/" className={navLinkStyle}>
                        Home
                    </NavLink>

                    <NavLink to="/about" className={navLinkStyle}>
                        About
                    </NavLink>

                    <NavLink to="/users" className={navLinkStyle}>
                        Users
                    </NavLink>

                </div>

            </div>
        </nav>
    );
}

export default Navbar;