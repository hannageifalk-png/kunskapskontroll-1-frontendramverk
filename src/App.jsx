import { Routes, Route } from "react-router-dom";
import Home from './pages/Home'
import ProductsPage from './pages/ProductsPage'
import CreateProductPage from './pages/CreateProductPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import Nav from "./components/Nav";
import EditProductPage from "./pages/EditProductPage";

function App() {
  return (
    <div>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/create" element={<CreateProductPage />} />
        <Route path="/products/:id" element={<ProductDetailsPage />} />
        <Route path="/products/:id/edit" element={<EditProductPage />} />
      </Routes>
    </div>
  )
}

export default App;