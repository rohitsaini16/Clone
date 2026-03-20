const express = require('express')
const Stripe = require('stripe')
const cors = require('cors')
const bodyParser = require('body-parser')

const app = express()
app.use(cors())
app.use(bodyParser.json())

const stripe = Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_XXXXXXXXXXXXXXXX')

app.post('/create-checkout-session', async (req, res) => {
  try{
    const { items } = req.body
    const line_items = items.map(i=> ({price_data: {currency: 'usd', product_data: {name: i.title}, unit_amount: Math.round(i.price*100)}, quantity: i.qty }))
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items,
      mode: 'payment',
      success_url: req.body.successUrl || 'http://localhost:5173/',
      cancel_url: req.body.cancelUrl || 'http://localhost:5173/cart'
    })
    res.json({url: session.url})
  }catch(e){
    console.error(e)
    res.status(500).json({error: e.message})
  }
})

app.listen(4242, ()=> console.log('Stripe server listening on 4242'))
