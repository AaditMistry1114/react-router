# React Router: Complete Beginner Guide

Topics in order:

1. Installation
2. Basic routing
3. 404 page
4. `NavLink` (active link)
5. Dynamic routes with `useParams`
6. Nested routing with `Outlet`
7. `useNavigate()`

> **Package note:** Install `react-router`. The old `react-router-dom`
> package was removed in React Router v8. Use `react-router` in all imports.

------------------------------------------------------------------------

# 1. Installation

## Requirements

-   **React Router v8:** Node.js 22.22 or later, React 19.2.7 or later.
-   **Older React:** install `react-router@7` instead.

``` bash
node -v
```

## Create the project

``` bash
npm create vite@latest react-router -- --template react
cd react-router
npm install
npm install react-router
npm run dev
```

## Turn on routing

**File: `src/main.jsx`**

``` jsx
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
```

`BrowserRouter` watches the URL, so everything inside it can use routing.
Put it here **once** and do not add it again in `App.jsx`.

------------------------------------------------------------------------

# 2. Basic Routing

Routing shows a different component for a different URL, without
reloading the page.

| URL      | Component |
|----------|-----------|
| `/`      | `Home`    |
| `/about` | `About`   |

## Folder structure

``` text
src/
├── components/
│   └── Navbar.jsx        ← reusable pieces
├── pages/
│   ├── Home.jsx          ← full screens
│   ├── About.jsx
│   ├── Contact.jsx
│   └── NotFound.jsx
├── App.jsx
├── index.css
└── main.jsx
```

## Create the pages

**File: `src/pages/Home.jsx`**

``` jsx
function Home() {
  return <h1>Home Page</h1>;
}

export default Home;
```

**File: `src/pages/About.jsx`**

``` jsx
function About() {
  return <h1>About Page</h1>;
}

export default About;
```

**File: `src/pages/Contact.jsx`**

``` jsx
function Contact() {
  return <h1>Contact Page</h1>;
}

export default Contact;
```

## Create the navbar with `Link`

**File: `src/components/Navbar.jsx`**

``` jsx
import { Link } from "react-router";

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link> | <Link to="/about">About</Link> | <Link to="/contact">Contact</Link>
    </nav>
  );
}

export default Navbar;
```

`Link` changes the URL **without reloading**. A normal `<a href>` would
reload the whole app.

## Connect URLs to pages

**File: `src/App.jsx`**

``` jsx
import { Routes, Route } from "react-router";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}

export default App;
```

-   `Routes` picks the route that matches the URL.
-   `Route` means "for this `path`, show this `element`".
-   `Navbar` sits outside `Routes`, so it appears on every page.

------------------------------------------------------------------------

# 3. 404 Page (Page Not Found)

Without a catch-all route, an unknown URL like `/xyz` shows only the
navbar and a blank area.

**Create `src/pages/NotFound.jsx`**

``` jsx
import { Link } from "react-router";

function NotFound() {
  return (
    <>
      <h1>404 - Page Not Found</h1>
      <p>This page does not exist.</p>
      <Link to="/">Go back Home</Link>
    </>
  );
}

export default NotFound;
```

**Change `src/App.jsx`.** Add the import:

``` jsx
import NotFound from "./pages/NotFound.jsx";
```

Add this as the **last** route inside `Routes`:

``` jsx
<Route path="*" element={<NotFound />} />
```

| Code                     | Meaning                                         |
|--------------------------|-------------------------------------------------|
| `path="*"`               | Matches any URL no other route matches          |
| `element={<NotFound />}` | The component shown for those URLs              |

React Router picks the most specific match first, so the `*` route works
anywhere. Keeping it last is easier to read.

------------------------------------------------------------------------

# 4. `NavLink` (Highlight the Active Page)

`NavLink` works like `Link`, but it knows when its page is open and adds
the class `active` to that link automatically.

**Change `src/components/Navbar.jsx`**

``` jsx
import { NavLink } from "react-router";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/contact">Contact</NavLink>
    </nav>
  );
}

export default Navbar;
```

**Change `src/index.css`.** Add at the bottom:

``` css
.navbar {
  display: flex;
  justify-content: center;
  gap: 20px;
}

.navbar a {
  text-decoration: none;
  color: gray;
}

.navbar a.active {
  color: royalblue;
  font-weight: bold;
}
```

| Property                   | What it does                    |
|----------------------------|---------------------------------|
| `display: flex`            | Puts links in a row             |
| `justify-content: center`  | Centres the row                 |
| `gap: 20px`                | Space between links             |
| `text-decoration: none`    | Removes the underline           |
| `color` / `font-weight`    | Text colour and thickness       |

| Use        | When                                                 |
|------------|------------------------------------------------------|
| `NavLink`  | Menus, navbars, sidebars (showing the current page)  |
| `Link`     | Ordinary links, like "Go back Home"                  |

------------------------------------------------------------------------

# 5. Dynamic Routes with `useParams`

Instead of writing one route per product, write one route with a
variable part:

``` text
/products/:id   →   /products/1, /products/2, /products/3
```

`:id` is a placeholder. `useParams` reads its value.

## Create the data

**Create `src/data/products.js`**

``` js
const products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Phone", price: 20000 },
  { id: 3, name: "Headphones", price: 2000 },
];

export default products;
```

## Create the list page

**Create `src/pages/Products.jsx`**

``` jsx
import { Link } from "react-router";
import products from "../data/products.js";

function Products() {
  return (
    <>
      <h1>Products</h1>
      {products.map((product) => (
        <p key={product.id}>
          <Link to={`/products/${product.id}`}>{product.name}</Link>
        </p>
      ))}
    </>
  );
}

export default Products;
```

## Create the details page

**Create `src/pages/ProductDetails.jsx`**

``` jsx
import { useParams } from "react-router";
import products from "../data/products.js";

function ProductDetails() {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return <h1>Product not found</h1>;
  }

  return (
    <>
      <h1>{product.name}</h1>
      <p>Price: ₹{product.price}</p>
    </>
  );
}

export default ProductDetails;
```

URL values are always **strings**, so `Number(id)` is needed:
`"1" === 1` is `false`.

## Add the routes and navbar link

**Change `src/App.jsx`.** Add the imports:

``` jsx
import Products from "./pages/Products.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
```

Add inside `Routes`:

``` jsx
<Route path="/products" element={<Products />} />
<Route path="/products/:id" element={<ProductDetails />} />
```

**Change `src/components/Navbar.jsx`.** Add inside `<nav>`:

``` jsx
<NavLink to="/products">Products</NavLink>
```

## Flow

1.  You click "Phone".
2.  The URL becomes `/products/2`.
3.  `useParams()` returns `{ id: "2" }`.
4.  `find` gets the matching product and it is shown.

------------------------------------------------------------------------

# 6. Nested Routing with `Outlet`

Nested routing means defining child routes inside a parent route. The
parent keeps its layout (heading and menu) and only the inner content
changes.

| URL                   | What you see                          |
|-----------------------|---------------------------------------|
| `/dashboard`          | Dashboard menu + default content      |
| `/dashboard/profile`  | Dashboard menu + Profile              |
| `/dashboard/settings` | Dashboard menu + Settings             |
| `/dashboard/orders`   | Dashboard menu + Orders               |

Dashboard is the **parent route**. Profile, Settings, and Orders are its
**child routes**.

## Why use it?

Without nesting, every page repeats the same menu. With nesting, you
write the menu **once**, and every child page gets it.

## Step 1: Create the files

``` text
src/
├── pages/
│   ├── Dashboard.jsx
│   ├── Profile.jsx
│   ├── Settings.jsx
│   └── Orders.jsx
├── App.jsx
└── main.jsx
```

## Step 2: Create the parent component

**File: `src/pages/Dashboard.jsx`**

``` jsx
import { Link, Outlet } from "react-router";

function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>

      <nav>
        <Link to="/dashboard/profile">Profile</Link>{" | "}
        <Link to="/dashboard/settings">Settings</Link>{" | "}
        <Link to="/dashboard/orders">Orders</Link>
      </nav>

      <hr />

      <Outlet />
    </div>
  );
}

export default Dashboard;
```

### What is `Outlet`?

`Outlet` is the placeholder where React Router renders the matching
child route.

-   `/dashboard/profile` → Profile renders inside `<Outlet />`.
-   `/dashboard/settings` → Settings renders inside `<Outlet />`.
-   `/dashboard/orders` → Orders renders inside `<Outlet />`.

**Important:** If the parent has no `<Outlet />`, its child route will
not appear.

## Step 3: Create the child components

**File: `src/pages/Profile.jsx`**

``` jsx
function Profile() {
  return <h2>This is my Profile</h2>;
}

export default Profile;
```

**File: `src/pages/Settings.jsx`**

``` jsx
function Settings() {
  return <h2>This is my Settings</h2>;
}

export default Settings;
```

**File: `src/pages/Orders.jsx`**

``` jsx
function Orders() {
  return <h2>This is my Orders</h2>;
}

export default Orders;
```

## Step 4: Configure the nested routes

**File: `src/App.jsx`**

``` jsx
import { Routes, Route } from "react-router";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import NotFound from "./pages/NotFound.jsx";
import Products from "./pages/Products.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Profile from "./pages/Profile.jsx";
import Settings from "./pages/Settings.jsx";
import Orders from "./pages/Orders.jsx";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />

        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
          <Route path="orders" element={<Orders />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
```

Child paths have **no leading `/`**. React Router combines them with the
parent:

``` text
/dashboard + profile  = /dashboard/profile
/dashboard + settings = /dashboard/settings
```

## Step 5: Index route (default child)

At `/dashboard`, no child matches, so the Outlet is empty. An **index
route** fills that gap:

``` jsx
<Route path="/dashboard" element={<Dashboard />}>
  <Route index element={<Profile />} />
  <Route path="profile" element={<Profile />} />
  <Route path="settings" element={<Settings />} />
  <Route path="orders" element={<Orders />} />
</Route>
```

An index route has no `path`. It matches the parent URL exactly.

## Nested routing recap

-   **Parent route:** contains child routes.
-   **Child route:** defined inside the parent.
-   **Outlet:** where the matching child appears.
-   **Index route:** default child at the parent URL.

------------------------------------------------------------------------

# 7. `useNavigate()`

`useNavigate()` changes pages from JavaScript. Use it when navigation
should happen **after some logic**, such as after a login.

| `Link`                       | `useNavigate()`                                |
|------------------------------|------------------------------------------------|
| User clicks a link           | Your code calls a function                     |
| Common in navigation menus   | Common after login, logout, or form submission |

## Basic syntax

``` jsx
import { useNavigate } from "react-router";

function MyComponent() {
  const navigate = useNavigate();

  function goToAbout() {
    navigate("/about");
  }

  return <button onClick={goToAbout}>Go to About</button>;
}

export default MyComponent;
```

-   `useNavigate()` is the **hook**. It returns a function.
-   `navigate()` is the **function** that changes the route.

Call the hook at the top level of a component, not inside an event
handler.

## Practical login example

``` text
src/
├── pages/
│   ├── Login.jsx
│   └── Dashboard.jsx      ← the nested Dashboard from section 6
└── App.jsx
```

**File: `src/pages/Login.jsx`**

``` jsx
import { useNavigate } from "react-router";

function Login() {
  const navigate = useNavigate();

  function handleLogin() {
    // For this beginner example, assume login succeeded.
    navigate("/dashboard");
  }

  return (
    <div>
      <h1>Login Page</h1>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;
```

**Change `src/App.jsx`.** Add the import:

``` jsx
import Login from "./pages/Login.jsx";
```

Change the home route to show Login:

``` jsx
<Route path="/" element={<Login />} />
```

### What happens on click?

1.  The user opens `/` and sees Login.
2.  The user clicks Login.
3.  `handleLogin()` runs.
4.  `navigate("/dashboard")` runs.
5.  React Router shows the Dashboard route.

In a real app, check the credentials first and navigate only after
success.

## Navigate after form submission

``` jsx
import { useNavigate } from "react-router";

function Contact() {
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();

    // Perform form validation and submit the data here.
    // Navigate only after successful submission.

    navigate("/thank-you");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Enter your name" />
      <button type="submit">Submit</button>
    </form>
  );
}

export default Contact;
```

`event.preventDefault()` stops the browser's normal form submission and
page reload, so your React handler takes over.

## Other useful ways to navigate

| Code                                               | Meaning                                  |
|----------------------------------------------------|------------------------------------------|
| `navigate("/about")`                               | Go to About                              |
| `navigate(-1)`                                     | Go back (like the Back button)           |
| `navigate(1)`                                      | Go forward, if one exists                |
| `navigate("/dashboard", { replace: true })`        | Replace the current history entry        |
| `navigate("/dashboard", { state: { ... } })`       | Navigate and pass data                   |

**Replace:** normally navigating adds a history entry. With
`replace: true`, the current entry is replaced. After login, the login
page is not left as the previous entry.

**Pass data:** the destination reads it with `useLocation()`:

``` jsx
navigate("/dashboard", {
  state: { username: "Aadit", role: "React Developer" },
});
```

``` jsx
import { useLocation } from "react-router";

function Dashboard() {
  const location = useLocation();

  const username = location.state?.username;
  const role = location.state?.role;

  return (
    <div>
      <h1>Welcome {username}</h1>
      <p>Role: {role}</p>
    </div>
  );
}

export default Dashboard;
```

`?.` avoids an error when `state` is missing. Navigation state is
temporary. Do not store passwords or tokens in it.

------------------------------------------------------------------------

# Quick Comparison

| Concept         | What it does                          | Example use           |
|-----------------|---------------------------------------|-----------------------|
| `Link`          | Clickable navigation                  | Navbar                |
| `NavLink`       | Navigation plus active styling        | Navbar highlight      |
| `Outlet`        | Shows the matching child route        | Dashboard layout      |
| `useNavigate()` | Navigates from JavaScript             | Login success         |
| `useLocation()` | Reads current location and state      | Receive passed data   |

------------------------------------------------------------------------

# Practice Tasks

-   [ ] Install `react-router` and build Home, About, Contact with a navbar.
-   [ ] Add a 404 page and visit `/abc`.
-   [ ] Highlight the active link with `NavLink`.
-   [ ] Add `/products` and `/products/:id` and try `/products/99`.
-   [ ] Build the nested Dashboard with Profile, Settings, Orders.
-   [ ] Add an index route so `/dashboard` shows default content.
-   [ ] Add Login; navigate to `/dashboard` on click.
-   [ ] Add a Back button using `navigate(-1)`.
-   [ ] Pass a username from Login and display it with `useLocation()`.

------------------------------------------------------------------------

# Key Points

1.  Install `react-router` and wrap the app in `BrowserRouter` once.
2.  `Routes` and `Route` connect URLs to components.
3.  `Link` and `NavLink` move between pages without reloading.
4.  `path="*"` handles unknown URLs.
5.  `useParams` reads values from URLs like `/products/:id`.
6.  Nested routes use `Outlet` to show child pages inside a shared layout.
7.  `useNavigate()` navigates from JavaScript after some logic.