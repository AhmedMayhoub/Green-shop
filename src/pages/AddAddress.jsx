import React, { useState } from 'react'
import { assets } from '../assets/assets'

const InputFiled = ({type , handleChange , placeholder , name , address}) => (
    <input className='w-full px-4 py-2.5 outline-0 focus:border-primary transition border placeholder:font-medium rounded-md'
        type={type}
        placeholder={placeholder}
        onChange={handleChange}
        name={name}
        value={address[name]}
        required
    
    />
)
    


const AddAddress = () => {

    const [address, setAddress] = useState({
        firstName: '',
        lastName: '',
        email:'',
        street: '',
        city: '',
        country: '',
        zipCode: '',
        state: "",
        phone:''
        

    })

    const handleChange = (e) => {
        const {name, value} = e.target;

        setAddress((prevAddress) => ({  ...prevAddress, 
            [name]:value
        }))
     
    }
    const handleSubmit = (e) => {
        e.preventDefault()
    }
  return (
      <div className='mt-16 mb-16'>
          <p className='text-2xl md:text-3xl text-gray-500'>Add Shipping<span className='text-primary font-bold'> Address</span></p>

          {/* form table and image of address page */}
          <div className='flex flex-col-reverse md:flex-row justify-between mt-10'>
              {/* from inputs */}
              <div className='max-w-md flex-1'>
                     <form onSubmit={handleSubmit} className='space-y-3 text-sm text-gray-400'>
                  
                  <div className='grid grid-cols-2 gap-3'>
                      <InputFiled type='text' placeholder='First Name' handleChange={handleChange} address={address} name='firstName' />
                      <InputFiled type='text' placeholder='Last Name' handleChange={handleChange} address={address} name='lastName' />
                      </div>

                      <InputFiled type='email' placeholder='E-mail' handleChange={handleChange} address={address} name='e-mail' />

                      <InputFiled type='text' placeholder='Street' handleChange={handleChange} address={address} name='street' />

                      <div className='grid grid-cols-2 gap-3'>
                          <InputFiled type='text' placeholder='Country' handleChange={handleChange} address={address} name='country' />
                          <InputFiled type='text' placeholder='State' handleChange={handleChange} address={address} name='state' />
                      </div>
                      <div className='grid grid-cols-2 gap-3'>
                          <InputFiled type='text' placeholder='City' handleChange={handleChange} address={address} name='city' />
                          <InputFiled type='number' placeholder='Zip Code' handleChange={handleChange} address={address} name='zipCode' />
                      </div>
                      <InputFiled type='text' placeholder='Mobile' handleChange={handleChange} address={address} name='phone' />
                      <button className='bg-primary text-white font-medium text-sm w-full px-4 py-2.5 rounded-md uppercase'>save Address</button>
              </form>
              </div>
           

              {/* MAIN IMAGE */}
              <img src={assets.add_address_iamge} alt=""  className='md:mr-16 mb-16 md:mt-0'/>
          </div>
    </div>
  )
}

export default AddAddress