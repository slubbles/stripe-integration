# 🚀 How to Run the Stripe Integration Project

## ✅ YES - You Need BOTH Servers Running!

### Why Two Servers?
- **Backend (Port 3001)**: Handles Stripe API calls securely with your secret key
- **Frontend (Port 3000)**: Shows the UI and collects payment information

---

## 📋 Step-by-Step: Starting the Project

### Terminal 1 - Start Backend
```bash
cd backend
npm run dev
```

**You should see:**
```
🚀 Server running on http://localhost:3001
📝 Make sure to set your .env file with Stripe keys!
```

### Terminal 2 - Start Frontend
```bash
cd frontend
npm start
```

**You should see:**
```
Compiled successfully!
Local: http://localhost:3000
```

---

## ✅ How to Check if Both Are Running

Run this command:
```bash
lsof -i:3000 -i:3001 | grep LISTEN
```

You should see TWO lines:
- One for port **3001** (backend)
- One for port **3000** (frontend)

---

## 🧪 Testing the Payment Flow

1. **Open browser**: http://localhost:3000
2. **Click** "Buy Now" on any product
3. **Enter test card**: `4242 4242 4242 4242`
4. **Expiry**: `12/34`
5. **CVC**: `123`
6. **ZIP**: `12345`
7. **Click** "Pay"

---

## ❌ Common Issues

### "Failed to initialize payment"
**Problem**: Backend is not running  
**Solution**: 
```bash
cd backend
npm run dev
```

### "Cannot reach frontend"
**Problem**: Frontend is not running  
**Solution**: 
```bash
cd frontend
npm start
```

### "CORS error"
**Problem**: Backend CORS not configured  
**Solution**: Already configured! Just make sure both servers are running.

---

## 🔍 Where to Look for Errors

### Backend Terminal
Watch for:
- ✅ `Payment Intent created: pi_xxx`
- ❌ `Error creating payment intent`

### Frontend Terminal
Watch for:
- ✅ `Compiled successfully!`
- ❌ `Failed to compile`

### Browser Console (F12)
Watch for:
- ✅ `Payment Intent created, ready for payment!`
- ❌ `Failed to initialize payment`

---

## 💡 Pro Tip: Keep Both Terminals Open

While developing, always have:
- **Terminal 1**: Backend running (`npm run dev`)
- **Terminal 2**: Frontend running (`npm start`)
- **Browser**: http://localhost:3000
- **Stripe Dashboard**: https://dashboard.stripe.com/test/payments

---

## 🎯 Quick Commands Reference

| Command | What It Does |
|---------|-------------|
| `cd backend && npm run dev` | Start backend with auto-reload |
| `cd frontend && npm start` | Start frontend with auto-reload |
| `lsof -i:3001` | Check if backend is running |
| `lsof -i:3000` | Check if frontend is running |
| `curl http://localhost:3001/` | Test backend health |

---

**Remember**: You need BOTH running to test payments! 🚀
