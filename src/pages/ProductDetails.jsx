import products from '../data/products.js'
import { useParams, Link } from "react-router"

function ProductDetails() {

    const { id } = useParams();
    const product = products.find((item) => item.id === Number(id));

    if(!product){
        return <h2>Product not found</h2>
    }

  return (
    <div>
        <h2>{product.name}</h2>
        <p>Price: ₹{product.price}</p>
        <Link to='/products' >Back</Link>
    </div>
  )
}

export default ProductDetails