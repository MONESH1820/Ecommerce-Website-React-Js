import './App.css';
import Navbar from './component/Navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Products from './component/Products';
import Product from './component/Product';
import Home from './component/Home';
import { CartProvider } from './component/CartProvider';
import About from './component/About';
import Login from './component/Login';
import Cart from './component/Cart';
import Blog from './component/Blog';
import Register from './component/Register';
import FooterDown from './component/FooterDown';







function App() {
  return (
     <CartProvider>
    <BrowserRouter>
      <Navbar />
     

      <Routes>
        
        <Route path="/" element={<Home/>} />
        <Route path="/products" element={<Products/>} />
         <Route path="/product/:id" element={<Product/>} />
         {/* <Route path="/contact" element={<Contact/>} /> */}
         <Route path="/about" element={<About/>} />
           <Route path="/login" element={<Login/>} /> 
           <Route path="/cart" element={<Cart/>}/>
           <Route path='/blog' element={<Blog/>}/>
           <Route path='/register' element={<Register/>}/>
      </Routes>
   <FooterDown/>
    </BrowserRouter>
  
    </CartProvider>
  );
}

export default App;
