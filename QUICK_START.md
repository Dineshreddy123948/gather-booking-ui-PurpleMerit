# Quick Start Guide

## 🚀 Get Started in 30 Seconds

### 1. Install & Run Locally
```bash
npm install
npm run dev
```
Then open: **http://localhost:5173**

### 2. Demo Login
- **Email**: demo@studio.com (or any valid email)
- **Password**: password123 (or any password 4+ characters)
- **Or click**: "Continue with Google" button

### 3. Explore the App
- 📊 **Overview**: Dashboard with stats cards and booking preview
- 📋 **Bookings**: Full booking table with search and filters
- ⏰ **Availability**: Configure weekly hours, blocked dates, booking rules
- ➕ **New Booking**: Click the button to add a session

## 📦 Build for Production

```bash
npm run build
npm run preview
```

The optimized app will be in the `dist/` folder.

## 🌐 Deploy

### Vercel (Recommended)
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project" → Select your repo → Deploy

### Render
1. Go to [render.com](https://render.com)
2. Click "New+" → "Static Site"
3. Connect your GitHub repo
4. Set:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
5. Deploy

### Other Hosts
Upload the contents of the `dist/` folder to any static host (Netlify, GitHub Pages, AWS S3, etc.)

## 🎨 Features

✅ Sign-in with email/password validation  
✅ Google sign-in button  
✅ Dashboard with stats cards  
✅ Bookings table with 6 demo entries  
✅ Search and filter bookings  
✅ Add new booking modal  
✅ Availability settings with weekly hours  
✅ Unavailable dates management  
✅ Booking rules configuration  
✅ Responsive design (mobile, tablet, desktop)  
✅ Toast notifications  
✅ Full TypeScript type safety  

## 📁 Project Structure

```
src/
  App.tsx          → Main component
  styles.css       → All styling
  main.tsx         → Entry point
dist/              → Production build (after npm run build)
```

## 🛠️ Technology

- React 18.3
- TypeScript 5.6
- Vite 6.4
- lucide-react (icons)
- CSS (custom styling)

## 💡 Tips

- Use the **search box** to find bookings by name, email, or service
- **Filter by status** to see only Confirmed, Pending, or Cancelled bookings
- Click **Availability** in the sidebar to manage weekly hours and rules
- Click the **Save button** to see the "Changes saved" feedback
- All data is local (no backend); refresh resets everything

## 📝 Notes

- No backend required
- No authentication required
- Demo state only (data not persisted)
- Production-ready build included
- Fully responsive on all devices

---

Ready to submit? Make sure your GitHub repo and deployed link are ready! 🚀
