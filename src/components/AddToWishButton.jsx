import { useDispatch, useSelector } from "react-redux"
import { addToWishlist } from "../store/wishlistSlice"

function AddToWishButton({ quote }) {
    const dispatch = useDispatch()
    const wishlist = useSelector((state) => state.wishlist)

    const alreadyAdded = wishlist.some(wish => wish.id === quote.id)

    if (alreadyAdded) {
        return <span className="absolute top-2 right-2 text-2xl">❤️</span>
    }

    return (
        <button
            onClick={() => dispatch(addToWishlist(quote))}
            className="border rounded-2xl px-2 py-1 bg-gray-800 text-white mt-2 cursor-pointer"
        >
            Add To Wish
        </button>
    )
}

export default AddToWishButton