# Quick Setup Guide

## 🚀 Get Started in 5 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Create Environment File
Create `.env.local` in the root directory:
```env
MONGODB_URI=mongodb://localhost:27017/genius-apps-solutions
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

### 3. Start MongoDB
Make sure MongoDB is running on your system.

### 4. Setup Admin User
```bash
npm run setup-admin
```

### 5. Start Development Server
```bash
npm run dev
```

### 6. Access Your Website
- **Website**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin/login
  - Username: `admin`
  - Password: `admin123`

## 🔧 What's Included

✅ **Complete Website** - Home, About, Services, Portfolio, Contact  
✅ **Admin Dashboard** - Manage projects, inquiries, services  
✅ **Database Models** - MongoDB with Mongoose  
✅ **Authentication** - JWT-based admin login  
✅ **Responsive Design** - Mobile-first with Tailwind CSS  
✅ **Modern Animations** - Framer Motion  
✅ **Dark Mode** - Toggle between themes  
✅ **SEO Ready** - Meta tags and Open Graph  

## 🎯 Next Steps

1. **Customize Content** - Update company information in the pages
2. **Add Real Images** - Replace placeholder images with actual project photos
3. **Configure Database** - Set up MongoDB Atlas for production
4. **Deploy** - Deploy to Vercel, Netlify, or your preferred platform

## 🆘 Need Help?

- Check the main [README.md](./README.md) for detailed documentation
- Ensure MongoDB is running and accessible
- Verify all environment variables are set correctly
- Check the browser console for any JavaScript errors

---

**Happy coding! 🎉**
