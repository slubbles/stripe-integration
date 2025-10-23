# 🚀 Quick Start Guide

## Get Your Stripe Keys (5 minutes)

1. **Create a Stripe Account** (if you don't have one)
   - Go to: https://dashboard.stripe.com/register
   - Sign up with your email

2. **Get Your Test API Keys**
   - Go to: https://dashboard.stripe.com/test/apikeys
   - Make sure you're in **TEST MODE** (toggle in top-right corner)
   - You'll see two keys:
     - **Publishable key** (starts with `pk_test_...`) - SAFE to expose
     - **Secret key** (starts with `sk_test_...`) - NEVER expose!

3. **Add Keys to `.env` file**
   ```bash
   cd backend
   # Edit the .env file and replace the placeholder values
   ```

## Run the Project

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```
You should see: `🚀 Server running on http://localhost:3001`

### Terminal 2 - Frontend
```bash
cd frontend
npm start
```
Browser will auto-open to: `http://localhost:3000`

## Test a Payment

1. Click on any product (e.g., "Premium Coffee")
2. In the payment form, use this test card:
   - **Card Number:** `4242 4242 4242 4242`
   - **Expiry:** `12/34` (any future date)
   - **CVC:** `123` (any 3 digits)
   - **ZIP:** `12345` (any 5 digits)
3. Click "Pay $12.00"
4. You should see "Payment successful!" 🎉

## View in Stripe Dashboard

After a successful test payment:
- Go to: https://dashboard.stripe.com/test/payments
- You'll see your test payment!

## Common Issues

### Backend Error: "Stripe key not set"
- Make sure you've added your real Stripe keys to `backend/.env`
- Restart the backend server after editing `.env`

### Frontend Error: "Failed to initialize payment"
- Make sure backend is running on http://localhost:3001
- Check browser console for error details

### Payment Form Not Showing
- Make sure you've replaced the placeholder Stripe keys
- Check that publishable key starts with `pk_test_`

## Next Steps

✅ **You've completed the basic integration!**

Now you can:
1. Read through the code comments to understand each step
2. Try the other test cards (see README.md)
3. Explore the Stripe Dashboard
4. Add new features (see README.md for ideas)

## Need Help?

- Check `README.md` for detailed documentation
- View Stripe docs: https://stripe.com/docs
- All code has comments explaining what it does!
