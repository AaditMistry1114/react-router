import { Link } from "react-router"

function NotFound() {
  return (
    <div>
        <h1>404 - Page Not Found</h1>
        <p>This page doesn't exist.</p>
        <Link to='/' >Go back to Home</Link>
    </div>
  )
}

export default NotFound