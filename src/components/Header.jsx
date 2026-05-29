import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function Header() {
    const count = useSelector((state) => state.wishlist.length)

    return (
        <header className="bg-black text-white text-2xl flex justify-between px-5 py-7 sticky top-0">
            <h1>Quotes App</h1>
            <Link to='/wishlist'>Wislist (<span className="text-red-600">{count}</span>)</Link>
        </header>
    )
}

export default Header