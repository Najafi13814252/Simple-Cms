import Home from "./components/Home"
import Products from "./components/products/Products"
import Comments from "./components/comments/Comments"
import Users from "./components/users/Users"

let routes = [
    { path: '/', element: <Home /> },
    { path: '/products', element: <Products /> },
    { path: '/comments', element: <Comments /> },
    { path: '/users', element: <Users /> }
]

export default routes