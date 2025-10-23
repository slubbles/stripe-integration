import express from 'express';
import cors from 'cors';
import Stripe from 'stripe';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3001;

// Initialize Stripe with your secret key
// This is the key that should NEVER be exposed to the frontend!
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Middleware
app.use(cors()); // Allow frontend to make requests from different port
app.use(express.json()); // Parse JSON request bodies

// Health check endpoint - useful to verify server is running
app.get('/', (req, res) => {
  res.json({ message: '✅ Stripe Payment Server is running!' });
});

// 📚 LESSON: Create Payment Intent Endpoint
// This is the CORE of Stripe payments. A Payment Intent represents
// the intention to collect payment from a customer.
app.post('/create-payment-intent', async (req, res) => {
  try {
    const { amount, currency = 'usd' } = req.body;

    // Validate amount
    if (!amount || amount < 50) {
      return res.status(400).json({ 
        error: 'Amount must be at least 50 cents (minimum for Stripe)' 
      });
    }

    // Create a Payment Intent with the order amount and currency
    // The amount is in cents (so $10.00 = 1000)
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount, // Amount in cents
      currency: currency, // Currency code (usd, eur, etc.)
      // You can add metadata to track additional info
      metadata: {
        integration_check: 'accept_a_payment',
      },
      // Enable automatic payment methods (cards, wallets, etc.)
      automatic_payment_methods: {
        enabled: true,
      },
    });

    // Send the client secret to the frontend
    // The frontend will use this to confirm the payment
    res.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    });

    console.log('💰 Payment Intent created:', paymentIntent.id);
  } catch (error) {
    console.error('❌ Error creating payment intent:', error);
    res.status(500).json({ error: error.message });
  }
});

// 📚 LESSON: Webhook Endpoint
// Webhooks are how Stripe tells your server about events
// (like successful payments, failed payments, refunds, etc.)
// This is the MOST RELIABLE way to know if a payment succeeded
app.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    // Verify the webhook signature to ensure it came from Stripe
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error('⚠️  Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle different event types
  switch (event.type) {
    case 'payment_intent.succeeded':
      const paymentIntent = event.data.object;
      console.log('✅ Payment succeeded:', paymentIntent.id);
      // Here you would:
      // - Update your database
      // - Send confirmation email
      // - Fulfill the order
      break;

    case 'payment_intent.payment_failed':
      console.log('❌ Payment failed:', event.data.object.id);
      // Handle failed payment
      break;

    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  // Return a response to acknowledge receipt of the event
  res.json({ received: true });
});

// Get publishable key endpoint
// This is safe to send to the frontend
app.get('/config', (req, res) => {
  res.json({
    publishableKey: process.env.STRIPE_PUBLISHABLE_KEY,
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log('📝 Make sure to set your .env file with Stripe keys!');
});
