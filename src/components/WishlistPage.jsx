import { useSelector } from "react-redux";

function WislistPage() {

    const wishlist = useSelector((state) => state.wishlist)

    return(
       <div>
         <h1>Wishlist's Goes Here</h1>

        {
            wishlist.map(wish => {
                return (
                    <div key={wish.id} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 p-6">
                        <h1>
                            {wish.quote}
                        </h1>
                        <h2>{wish.author}</h2>
                    </div>
                )                
            })
        }
         
       </div>


    )
}

export default WislistPage