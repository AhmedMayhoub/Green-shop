import { categories } from '../assets/assets'
import { useAppContext } from '../context/AppContext'

const Categories = () => {
  const {navigate} = useAppContext()
  return (
    <div className='mt-16'>
      <p className='text-3xl md:text-4xl font-medium'>Categories</p>
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-6 mt-6 '>
        {
          categories.map((cat, index) => (
            <div key={index}
              onClick={() => { navigate(`/products/${cat.path.toLowerCase()}`); scrollTo(0,0) }}
              
              style={{backgroundColor:cat.bgColor}}
              className=' group flex items-center justify-center gap-2 flex-col rounded-lg  px-5 py-2 cursor-pointer'>
              <img src={cat.image} alt=""  className='group-hover:scale-105 transition max-w-28 '/>
              <p className='text-sm font-medium'>{cat.text}</p>
        </div>
          ))
        }
       
      </div>
    </div>
  )
}

export default Categories