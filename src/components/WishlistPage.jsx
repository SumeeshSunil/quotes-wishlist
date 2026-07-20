import { useSelector } from "react-redux";
import QuoteCard from "./QuoteCard";

import RemoveFromWishlist from "./RemoveFromWishButton";

function WislistPage() {

    const wishlist = useSelector((state) => state.wishlist)

    return (
        <div className="">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 p-6">

                {
                    wishlist.map(wish => {
                        return (
                            <QuoteCard
                                key={wish.id}
                                quote={wish}
                                button={<RemoveFromWishlist quote={wish} />}

                            />
                        )
                    })
                }

            </div>
        </div>

    )
}

export default WislistPage