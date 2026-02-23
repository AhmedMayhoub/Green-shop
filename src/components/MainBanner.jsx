import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const MainBanner = () => {
  return (
      <div className='relative'>
         <img src={assets.main_banner_bg} alt="banner" className='hidden w-full md:block'/> 
         <img src={assets.main_banner_bg_sm} alt="banner" className=' w-full md:hidden'/> 
         
          <div className=' absolute inset-0 flex items-center flex-col md:items-start justify-end md:justify-center   md:pl-16 lg:pl-24 xl:pl-32 pb-10 md:pb-0'>
              <h1 className='text-3xl md:text-4xl lg:text-5xl font-bold text-center md:text-left 
              max-w-72 md:max-w-80 lg:max-w-[600px]  leading-tight lg:leading-16 text-gray-600'>Freshness You Can Trust, Saving You will Love!</h1>
              <div className='flex items-center gap-2 mt-8 font-medium'>
                  <Link to='/products' className=' group flex items-center gap-2 px-7 py-3 md:px-9 text-white bg-primary hover:bg-primary-dull transition rounded cursor-pointer  '>
                      Shop Now 
                      <img src={assets.white_arrow_icon} alt=""  className='md:hidden group-focus:translate-x-1'/>
                  </Link>
                  <Link to='/products' className=' hidden md:flex group items-center gap-2 px-7 py-3 md:px-9  transition-all cursor-pointer  '>
                      Explore Deals
                      <img src={assets.black_arrow_icon} alt=""  className=' group-hover:translate-x-1 '/>
                  </Link>
              </div>
          </div>
     </div>
  )
}

export default MainBanner