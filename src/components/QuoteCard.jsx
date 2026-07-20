function QuoteCard({ quote, button }) {
    return (
        <div className="relative flex flex-col rounded-lg border border-dotted items-center justify-center p-7 gap-1">
            <h1 className="">"{quote.quote}"</h1>
            <h2 className="font-bold">({quote.author})</h2>
            {button}
        </div>
    )
}

export default QuoteCard