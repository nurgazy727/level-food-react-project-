
import { useState } from 'react';
import './App.css';
import Header from './components/header/header';
import DetailPage from './pages/detailpage/detail';
import HomePage from './pages/homepage/homepage';
import { Route, Routes } from 'react-router-dom'
import CartPage from './pages/cartpage/cartpage';
import Footer from './components/footer/footer';
import ScrollToTop from './scrolltotop';

function App() {

  const [cart, setCart] = useState([])

  function AddToCart(item, count) {
    const inCart = cart.find((i) => i.id === item.id)
    if (inCart) {
      setCart(cart.map(i => i.id === item.id ? { ...i, count: i.count + count } : i))

    } else {
      setCart([...cart, { ...item, count: count }])
      
    }

  }

 function RemoveInCard(id) {
  setCart(cart.filter(item => item.id !== id))
 }
  

  return (
    <div className="App">
      <ScrollToTop />
      <Header massive={cart.length} />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/detail/:id' element={<DetailPage AddToCart={AddToCart} />} />
        <Route path='/cart' element={<CartPage remove={RemoveInCard} cart={cart} />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App;
