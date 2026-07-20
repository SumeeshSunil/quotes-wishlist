import { Routes, Route, BrowserRouter } from "react-router-dom";

import QuotesPage from "./components/QuotesPage";
import WislistPage from "./components/WishlistPage";
import Header from "./components/Header";

function App() {

  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<QuotesPage />}/>
        <Route path="/wishlist" element={<WislistPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App  