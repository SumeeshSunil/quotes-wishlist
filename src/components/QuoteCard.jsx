import { useDispatch } from "react-redux"
import { addToWishlist } from "../store/wishlistSlice"

function QuoteCard ({quote}) {

    const dispatch = useDispatch()

    return (
        <div className=" flex flex-col rounded-lg border border-dotted items-center justify-center p-5 gap-1">
            <h1 className="">"{quote.quote}"</h1>
            <h2 className="font-bold">({quote.author})</h2>

            <button onClick={() =>{
                dispatch(addToWishlist(quote))
            }} className="border rounded-2xl px-2 py-1 bg-gray-800 text-white cursor-pointer">Add To Wish</button>
        </div>
    )
}

export default QuoteCard