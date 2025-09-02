import axios from "axios"
import { useState } from "react"
import { Await } from "react-router-dom"

const Card = () => {

  const [products, setProducts] = useState([]);

  const getAllProducts = async () => {
    try {
      const response = await axios.get("https://fakestoreapi.com/products/");
      console.log("Response :", response);
      const products = await response.data;
      console.log(products);
      setProducts(products);
    }
    catch (error) {
      console.log(error.message);

    }
  }

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-2xl px-4 py-2 sm:px-6 sm:py-3 lg:max-w-7xl lg:px-8">
        <h2 className="text-2xl text-center font-bold tracking-tight text-gray-900">
          All Product List! <button onClick={getAllProducts} className="p-2 bg-blue-500 rounded">Load Product</button>
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">

          {/* props  */}

            {products.map((product,i) => <SubCard key={i} prod = {product} />)}
          

        </div>
      </div>
    </div>
  )
}

export default Card



const SubCard = ({prod}) => {

  const [quantity, setQuantity] = useState(0);

  const increment = () => {
    setQuantity(quantity + 1);
  }
  return (
    <div className="group relative p-2">
      <img
        src={prod.image}
        alt="Front of men's Basic Tee in black."
        className="aspect-square w-full rounded-md hover:scale-110 object-contain lg:aspect-auto lg:h-80"
      />
      <div className="mt-4 flex justify-between">
        <div>
          <h3 className="text-sm text-gray-700">
            <a href="#">
              {/* <span aria-hidden="true" className="absolute inset-0" /> */}
              {prod.title}
            </a>
          </h3>
          <p className="mt-1 text-sm text-gray-500">{prod.category}</p>
        </div>
        <p className="text-sm font-medium text-gray-900">${prod.price}</p>
      </div>
      <div className="flex justify-around">
        <h2 className="text-xl text-red-800 line-through">${(prod.price*1.20).toFixed(2)}</h2>
        <h2 className="text-xl text-green-800">${prod.price} 20% off</h2>
      </div>
      <div className="flex">
        {quantity > 0 ? "Quantity :" + quantity : null}
        {quantity > 0 && "Quantity :" + quantity}
      </div>
      <div className="flex justify-between mt-3">
        {
          prod.price > 80 ?
          <button className="rounded bg-amber-400 hover:bg-amber-600 p-3">Pay With EMI</button>
          :
          <button className="rounded bg-amber-400 hover:bg-amber-600 p-3" onClick={() => setQuantity(quantity + 1)}>Add To Cart</button>
        }
        <button className="rounded bg-amber-400 hover:bg-amber-600 p-3" onClick={increment}>Buy Now</button>
      </div>
    </div>
  )
}