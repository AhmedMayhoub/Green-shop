import React from 'react'
import { assets, features } from '../assets/assets'

const BottomBanner = () => {
  return (
      <div className='mt-24 relative'>
          <img className='w-full hidden md:block' src={assets.bottom_banner_image} />
          <img className='w-full  md:hidden' src={assets.bottom_banner_image_sm} />
          <div className=' absolute inset-0 flex flex-col items-center md:items-end md:justify-center pt-16 md:pt-0 md:pr-24'>
              
              <div className=''>
                  <h1 className='text-2xl font-semibold md:text-3xl text-primary mb-6'>Why WE Are The Best!</h1>
                  <div className='space-y-3'>
                      {
                          features.map((feat, index) => (
                              <div key={index} className='flex items-center gap-4'>
                                  <img src={feat.icon} alt={feat.title} className='md:w-11 w-9' />
                                  <div>
                                      <h2 className='text-lg md:text-xl font-semibold text-primary'>{feat.title}</h2>
                                      <p className='text-xs font-medium md:text-sm text-gray-500/70'>{feat.description}</p>
                                  </div>
                              </div>
                          ))
                      }
                  </div>
                  
                  
              </div>
          </div>
          
    </div>
  )
}

export default BottomBanner