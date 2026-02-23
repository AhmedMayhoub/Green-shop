import React, { useEffect, useState } from 'react'
import { useAppContext } from '../context/AppContext'
import { assets, dummyOrders } from '../assets/assets'

const MyOrders = () => {


    const { currency } = useAppContext()
    const [myOrders, setMyOrders] = useState([])

    const fetchOrders = async () => {
        setMyOrders(dummyOrders)
    }

    useEffect(() => {
        fetchOrders()
    }, [])

    return (
        <div className='mt-16 pb-16'>
            <div className='flex flex-col w-max  items-end '>
                <p className='text-2xl font-semibold text-gray-600 uppercase'>my orders</p>
                <div className='w-20 h-1 bg-primary rounded-full items-end' />
            </div>

            <div className='mt-16'>
                {
                    myOrders.map((order, index) => (
                        <div key={index} className='border border-gray-400  mb-10 -lg:mb-16 rounded-lg max-w-4xl p-4 py-5 '>
                            <p className='flex justify-between md:items-center max-md:flex-col font-medium text-gray-400'>
                                <span>OrderId : {order._id}</span>
                                <span>Payment : {order.paymentType}</span>
                                <span>Total : {order.amount}</span>
                            </p>
                            {order.items.map((item, index) => (
                                <div className={`relative bg-white text-gray-500/70 ${order.items.length !== index + 1 && 'border-b'}
                                flex flex-col md:flex-row md:items-center justify-between p-4 py-5 md:gap-16 w-full max-w-4xl
                                
                                `} key={index}>
                                    <div className='flex items-center mb-4 md:mb-0'>
                                        <div className='bg-primary/10 p-4 rounded-lg'>
                                            <img src={item.product.image[0]} className='w-16 h-16' alt="product-image" />
                                        </div>
                                        <div className='ml-8 md:ml-14'>
                                            <h2 className='text-sm md:text-xl  font-semibold text-gary-800'>{item.product.name}</h2>
                                            <p className='text-xs md:text-sm font-medium text-primary'>Category : {item.product.category}</p>
                                        </div>
                                    </div>
                                    <div className='text-primary text-sm font-medium  md:ml-8 ml-0'>
                                        <p>Quantity : {item.quantity}</p>
                                        <p>Status : {order.status}</p>
                                        <p>Date : {new Date(order.createdAt).toDateString()}</p>
                                    </div>
                                    <p className='text-primary text-sm font-medium'>Amount : {currency}{item.product.offerPrice * item.quantity}</p>
                                </div>
                            ))}
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default MyOrders