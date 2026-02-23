import { useParams } from "react-router-dom"
import { useAppContext } from "../context/AppContext"
import { categories } from "../assets/assets";
import ProductCard from "../components/ProductCard";

const ProductCategories = () => {

    const { products } = useAppContext()
    const { category } = useParams();

    const findCategory = categories.find(item => item.path.toLowerCase() === category)
    
    const filterCategoryProduct = products.filter(product => product.category.toLowerCase() === category )

  return (
      <div className="my-16 flex flex-col items-start">
              {
              findCategory &&
              (<div className="flex flex-col items-end">
                   <p className="text-2xl font-bold uppercase">{findCategory.text.toUpperCase()}</p>
                    <div style={{backgroundColor :findCategory.bgColor}} className=" w-16 h-1 rounded-full"></div>
                </div>)
          }
          
          {
              filterCategoryProduct.length > 0 ?
              
                  (<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-6 lg:grid-cols-5 mt-6">
                      {
                          filterCategoryProduct.map(product => (
                              <ProductCard key={product._id} product={product}/>
                          ))
                    }
                  </div>
                  ) :
                  (<div className="flex items-center justify-center h-screen">
                     <h1  className="text-2xl font-bold text-primary">Product Not Founded</h1> 
                  </div>)
          }
              
          </div>
  )
}

export default ProductCategories