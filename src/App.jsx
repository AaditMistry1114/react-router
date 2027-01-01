import About from "./pages/About"
import Home from "./pages/Home"
import Contact from "./pages/Contact"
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
      </Routes>

    </>
  )
}

export default App