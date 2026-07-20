import { useDispatch } from "react-redux";
import { removeFromWishlist } from "../store/wishlistSlice";

function RemoveFromWishButton({ quote }) {
    const dispatch = useDispatch()

    return (
        <button
            onClick={() => dispatch(removeFromWishlist(quote.id))}
            className="border rounded-2xl px-2 py-1 bg-red-600 text-white cursor-pointer"

        >
            remove
        </button>
    )
}

export default RemoveFromWishButton