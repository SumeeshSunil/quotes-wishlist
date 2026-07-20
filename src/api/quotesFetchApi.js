import axios from "axios";

const url = "https://dummyjson.com/quotes";

export const fetchQuotes = async () => {
    const response = await axios.get(url)
    return response.data.quotes
}