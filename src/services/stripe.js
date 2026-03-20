import { loadStripe } from '@stripe/stripe-js'
import axios from 'axios'

const stripePromise = loadStripe('pk_test_XXXXXXXX')

export async function checkout(items){
  // POST to our server to create a checkout session
  const res = await axios.post('http://localhost:4242/create-checkout-session', {items})
  const stripe = await stripePromise
  if(res.data.url){
    window.location = res.data.url
  }
}
