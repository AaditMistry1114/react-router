import About from "./pages/About"
import Home from "./pages/Home"
import Contact from "./pages/Contact"
import Products from "./pages/Products.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import NotFound from "./pages/NotFound"
import Navbar from "./components/Navbar"
import {Routes, Route} from 'react-router'


function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route  path='/' element={ <Home /> } />
        <Route  path='/about' element={ <About /> } />
        <Route  path='/contact' element={ <Contact /> } />
        <Route path='/products' element={ <Products /> }/>
        <Route path='/products/:id' element={ <ProductDetails /> }/>
        <Route path='*' element={ <NotFound /> } />
      </Routes>

    </>
  )
}

export default App