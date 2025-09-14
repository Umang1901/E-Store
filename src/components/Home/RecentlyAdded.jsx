'use client'
import React, {useState, useEffect} from 'react'
import Container from './Container';
import ProductBox from '../ProductBox';

export default function RecentlyAdded() {
  const [products, setProducts] = useState([]);

  const getProducts = async () => {
    const response = await fetch('https://dummyjson.com/products/search?q=phone')
    const data = await response.json();
    // console.log(data.products);
    setProducts(data.products);
  }

  useEffect(
    () => {
      getProducts();
    },[]
  )

  return (
    <div className=' bg-gray-100 p-3'>
      <Container>
        <h1 className='text-center text-3xl font-bold'>
          Recently Added Products
        </h1>

        <div className="my-4 grid grid-cols-5 gap-5">
          {products.map(
            (prod) => {
              return <ProductBox key={prod.id} product={prod} />
            }
          )}
          
        </div>
      </Container>
    </div>
  )
}
