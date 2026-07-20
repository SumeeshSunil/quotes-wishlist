import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { setQuotes } from "../store/quotesSlice";
import QuoteCard from "./QuoteCard";
import AddToWishButton from "./AddToWishButton";

function QuotesPage() {

    const dispatch = useDispatch()
    const quotes = useSelector((state) => state.quotes.quotes)

    useEffect(() => {
        fetch('https://dummyjson.com/quotes')
            .then(res => res.json())
            .then(data => dispatch(setQuotes(data.quotes)))
    }, [])

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 p-6">
            {
                quotes.map(q => (
                    <QuoteCard
                        key={q.id} quote={q}
                        button={<AddToWishButton
                            quote={q} />} >
                    </QuoteCard>

                ))
            }
        </div>
    )
}

export default QuotesPage