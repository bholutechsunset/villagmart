import {useRazorpay, type RazorpayOrderOptions} from"react-razorpay"
import axios from "axios"
const env  = import.meta.env
const Webhook = () => {
    const {Razorpay} = useRazorpay()
    const Pay = async()=>{
       try{
         const {data} =   await axios.post("https://26f7l6dw-8080.inc1.devtunnels.ms/payment/order",{amount:500})
        const options:RazorpayOrderOptions = {
            key:env.VITE_KEY_ID,
            amount:data.amount,
            currency:"INR",
            name:"bksarswal",
            order_id:data.id 
        }
        const rzp = new Razorpay(options)
        rzp.open()
    
        
       }
       catch(err:any)
       {
        console.log(err.message)
       }
    
    }
  return (
    <div>
        <button onClick={Pay} className='bg-blue-500 p-2 px-3 '>Pay</button>
    </div>
  )
}

export default Webhook