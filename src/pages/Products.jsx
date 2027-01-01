import products from '../data/products.js'
import { Link } from 'react-router'

function Products() {
  return (
    <div>
        <h1>Products</h1>

        {products.map(prod => (
            <p key={prod.id} >
                <Link to={`/products/${prod.id}`} >{prod.name}</Link>
            </p>
        ) )}
    </div>
  )
}

export default Products
