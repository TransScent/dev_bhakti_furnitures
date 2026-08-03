import Navbar from './Components/Navbar/Navbar';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Shop from './Pages/Shop';
import Cart from './Pages/Cart';
import Product from './Pages/Product';
import Footer from './Components/Footer/Footer';
import ShopCategory from './Pages/ShopCategory';
import wines_banner from './Components/Assets/wines_banner.png';
import spirit_banner from './Components/Assets/Spirit_banner.png';
import beers_banner from './Components/Assets/beers_banner.png';
import LoginSignup from './Pages/LoginSignup';
import test from './Components/Assets/test.png'

export const backend_url = 'http://localhost:4000';
export const currency = '₹';

function App() {
  return (
    <div>
      <Router>
        <Navbar />
        <Routes>
          <Route path='/' element={<Shop gender='all' />} />
          <Route
            path='/Beds'
            element={<ShopCategory banner={test} category='Beds' />}
          />
          <Route
            path='/Sofa'
            element={<ShopCategory banner={test} category='Sofa' />}
          />
          <Route
            path='/BedSideTable'
            element={<ShopCategory banner={test} category='BedSideTable' />}
          />
          <Route
            path='/Mattress'
            element={<ShopCategory banner={test} category='Mattress' />}
          />
            <Route
            path='/Plastics'
            element={<ShopCategory banner={test} category='Plastics' />}
          />
          <Route path='/product' element={<Product />}>
            <Route path=':productId' element={<Product />} />
          </Route>
          <Route path='/cart' element={<Cart />} />
          <Route path='/login' element={<LoginSignup />} />
        </Routes>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
