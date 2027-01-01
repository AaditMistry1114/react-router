import { NavLink, Outlet } from "react-router"

function DashboardLayout() {
  return (
    <div>
        <h1>Dashboard</h1>
        <nav className="navbar">
          {/* end makes "Overview" active only on exactly /dashboard, not on its child pages. */}
            <NavLink to='/dashboard' end>Overview</NavLink>
            <NavLink to='/dashboard/profile'>Profile</NavLink>
            <NavLink to='/dashboard/settings'>Settings</NavLink>
        </nav>
        <Outlet />
    </div>
  )
}

export default DashboardLayout