import React, { useEffect, useState } from 'react'
import { useAppContext } from '../context/AppContext'
import ProductCard from '../components/ProductCard'

const AllProducts = () => {

    const { products, searchQuery } = useAppContext()
    
    const [filterProducts, setFilterProducts] = useState([])

    useEffect(() => {
        if (searchQuery.length > 0) {
            
            setFilterProducts(products.filter((product)=>product.name.toLowerCase().includes(searchQuery.toLowerCase())))
        } else {
            setFilterProducts(products)
        }

    },[products , searchQuery])
  return (
      <div className='mt-16 flex flex-col items-start w-full'>
          <div className='flex items-end flex-col '>
              <p className='text-2xl uppercase font-bold text-gray-900'>All Products</p>
              <div className='w-16 h-1 rounded-full bg-primary'></div>
          </div>
          <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-6 lg:grid-cols-5 mt-6'>
              {
                  filterProducts.filter((product) => product.inStock).map((product, index) => (
                      <ProductCard key={index} product={product}/>
                  ))
              }
          </div>
    </div>
  )
}

export default AllProducts