import About from "./pages/About"
import Home from "./pages/Home"
import Contact from "./pages/Contact"
import Products from "./pages/Products.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import DashboardLayout from "./pages/dashboard/DashboardLayout.jsx";
import Profile from "./pages/dashboard/Profile.jsx";
import Settings from "./pages/dashboard/Settings.jsx";
import NotFound from "./pages/NotFound"
import Navbar from "./components/Navbar"
import { Routes, Route } from 'react-router'
import Overview from "./pages/dashboard/Overview.jsx";


function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/products' element={<Products />} />
        <Route path='/products/:id' element={<ProductDetails />} />

        {/* index is the default child, shown at /dashboard.
          Child paths have no leading /, since they are added to the parent's path. */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Overview />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path='*' element={<NotFound />} />
      </Routes>

    </>
  )
}

export default App