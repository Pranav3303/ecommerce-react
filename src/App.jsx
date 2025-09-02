import { Outlet, useLocation } from "react-router-dom"
import Navbar from "./components/navbar"
import LandingPage from "./components/LandingPage"

const App = () => {

  const location=useLocation();

  return (
    <div>
      <Navbar/>
      {/* // <h1 className="bg-blue-500">Hello in Vite + Tailwind</h1> */}
      {location.pathname==="/" ? <LandingPage/> : <Outlet/>}
    </div>
  )
}

export default App