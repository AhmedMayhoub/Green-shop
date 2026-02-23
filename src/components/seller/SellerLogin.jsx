import { useEffect, useState } from "react"
import { useAppContext } from "../../context/AppContext"

const SellerLogin = () => {
     const [email,setEmail] = useState("")
     const [password,setPassword] = useState("")

    const { isSeller, setIsSeller , navigate } = useAppContext()


    useEffect(() => {
        if (isSeller) { 
            navigate('/seller')
        }
    }, [isSeller])
    
    const onSubmitHandler = async (e) => {
        e.preventDefault()
        setIsSeller(true)
    }
  return !isSeller && (
      <form onSubmit={onSubmitHandler} className="min-h-screen flex items-center justify-center text-sm text-gray-600">
          <div className="flex flex-col gap-5 shadow-xl m-auto items-start p-8 py-12 min-w-80 sm:min-w-88 rounded-lg  ">
              <p className="text-2xl font-medium m-auto">
                  <span className="text-primary">Seller</span>
                  Login
              </p>

              <div className="w-full">
                  <p>E-mail</p>
                  <input onChange={(e) => { setEmail(e.target.value) }} value={email}  type="email" className="w-full outline-primary px-5 py-2.5 rounded-md border border-gray-500 mt-2" required placeholder="Enter Your Email"/>
              </div>
              <div className="w-full">
                  <p>Password</p>
                  <input onChange={(e) => { setPassword(e.target.value) }} value={password}
                        type="Password" className="w-full outline-primary px-5 py-2.5 rounded-md border border-gray-500 mt-2 "
                        required placeholder="Enter Your Password" />
              </div>
              <button className="text-sm font-medium bg-primary py-2.5 px-5 rounded-md w-full text-white mt-3">Login</button>
          </div>
    </form>
  )
}

export default SellerLogin