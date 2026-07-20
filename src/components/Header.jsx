import { useSelector } from "react-redux";
import { Link, NavLink } from "react-router-dom";

function Header() {
    const count = useSelector((state) => state.wishlist.length)

    return (
        <header className="bg-black text-white text-2xl flex justify-between px-5 py-7 sticky top-0 z-50">
            <h1>Quotes App</h1>

            <div className="flex gap-5">
                <NavLink
                    to='/'
                    className={({ isActive }) =>
                        isActive ? "text-yellow-400" : "text-white"
                    }
                >Home</NavLink>
                <NavLink
                    to='/wishlist'
                    className={({ isActive }) =>
                        isActive ? "text-yellow-400" : "text-white"
                    }
                >Wislist (<span className="text-red-600">{count}</span>)</NavLink>
            </div>
        </header>

    )
}

export default Header