# Genius Apps Solutions - Website

A modern, responsive website for Genius Apps Solutions built with Next.js, React, Tailwind CSS, and MongoDB.

## 🚀 Features

### Frontend (Client Pages)
- **Home Page**: Hero section with company branding, service highlights, and modern CTA buttons
- **About Us**: Company introduction, mission/vision, and achievement timeline
- **Services**: Comprehensive service showcase with detailed features and pricing
- **Portfolio**: Project showcase with filtering and search capabilities
- **Contact Us**: Contact form with validation and company information

### Admin Panel (Dashboard)
- **Secure Authentication**: JWT-based login/logout system
- **Dashboard Overview**: Statistics, recent inquiries, and quick actions
- **Project Management**: Add, edit, delete projects with image upload
- **Inquiry Management**: View and manage contact form submissions
- **Service Management**: Add or edit services offered

### Technical Features
- **SEO Optimized**: Meta tags, Open Graph, and Twitter Cards
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Dark Mode**: Toggle between light and dark themes
- **Animations**: Smooth animations using Framer Motion
- **Modern UI**: Clean, luxury design with blue + white + gray theme

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, Tailwind CSS
- **Backend**: Next.js API Routes, MongoDB with Mongoose
- **Authentication**: JWT with HTTP-only cookies
- **Styling**: Tailwind CSS with custom components
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Database**: MongoDB

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js 18+ installed
- MongoDB instance running (local or cloud)
- npm or yarn package manager

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd genius-apps-solutions
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Configuration

Create a `.env.local` file in the root directory:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/genius-apps-solutions

# JWT Secret (change this in production)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Next.js Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret-key-change-this-in-production
```

### 4. Database Setup

Make sure MongoDB is running and accessible. The application will automatically create the necessary collections on first run.

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🗄️ Database Schema

### Collections

#### Projects
```javascript
{
  title: String (required),
  description: String (required),
  category: String (enum: ['Web Development', 'Mobile App Development', 'Software Solutions', 'IT Consulting']),
  imageUrl: String (required),
  technologies: [String],
  client: String,
  projectUrl: String,
  githubUrl: String,
  featured: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

#### Services
```javascript
{
  title: String (required),
  description: String (required),
  icon: String (required),
  features: [String],
  price: String,
  active: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

#### Inquiries
```javascript
{
  name: String (required),
  email: String (required),
  message: String (required),
  phone: String,
  company: String,
  status: String (enum: ['new', 'read', 'replied', 'closed']),
  source: String,
  createdAt: Date,
  updatedAt: Date
}
```

#### AdminUsers
```javascript
{
  username: String (required, unique),
  email: String (required, unique),
  passwordHash: String (required),
  role: String (enum: ['admin', 'super-admin']),
  active: Boolean,
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

## 🔐 Authentication

The admin panel uses JWT-based authentication with HTTP-only cookies for security.

### Default Admin Credentials
- Username: `admin`
- Password: `admin123`

**⚠️ Important**: Change these credentials in production!

## 📱 Pages & Routes

### Public Pages
- `/` - Home page
- `/about` - About Us page
- `/services` - Services page
- `/portfolio` - Portfolio/Projects page
- `/contact` - Contact page

### Admin Pages
- `/admin/login` - Admin login
- `/admin/dashboard` - Admin dashboard
- `/admin/projects` - Project management
- `/admin/inquiries` - Inquiry management
- `/admin/services` - Service management

### API Routes
- `/api/projects` - CRUD operations for projects
- `/api/services` - CRUD operations for services
- `/api/inquiries` - CRUD operations for inquiries
- `/api/auth/login` - Admin authentication
- `/api/auth/logout` - Admin logout

## 🎨 Customization

### Colors & Theme
The website uses a blue + white + gray color scheme. You can customize colors in:

- `tailwind.config.js` - Tailwind configuration
- `src/app/globals.css` - Global CSS variables

### Content
Update company information, services, and content in the respective page components:

- `src/app/page.js` - Home page content
- `src/app/about/page.js` - About page content
- `src/app/services/page.js` - Services content
- `src/app/contact/page.js` - Contact information

### Images
Replace placeholder images with actual project and company images. Update image paths in the components accordingly.

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy

### Other Platforms
The application can be deployed to any platform that supports Next.js:

- Netlify
- AWS Amplify
- DigitalOcean App Platform
- Self-hosted servers

## 🔧 Development

### Project Structure
```
src/
├── app/                    # Next.js App Router pages
│   ├── admin/             # Admin panel pages
│   ├── api/               # API routes
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── portfolio/         # Portfolio page
│   ├── contact/           # Contact page
│   ├── globals.css        # Global styles
│   ├── layout.js          # Root layout
│   └── page.js            # Home page
├── components/             # Reusable components
│   ├── Navbar.js          # Navigation component
│   └── Footer.js          # Footer component
├── lib/                    # Utility functions
│   ├── mongodb.js         # Database connection
│   └── auth.js            # Authentication utilities
└── models/                 # MongoDB models
    ├── Project.js         # Project model
    ├── Service.js         # Service model
    ├── Inquiry.js         # Inquiry model
    └── AdminUser.js       # Admin user model
```

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🐛 Troubleshooting

### Common Issues

#### MongoDB Connection Error
- Ensure MongoDB is running
- Check connection string in `.env.local`
- Verify network access and firewall settings

#### Authentication Issues
- Clear browser cookies
- Check JWT_SECRET in environment variables
- Verify admin user exists in database

#### Build Errors
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support or questions:
- Email: info@genius-apps.com
- Website: https://genius-apps-solutions.com

## 🎯 Roadmap

- [ ] Image upload functionality
- [ ] Advanced analytics dashboard
- [ ] Multi-language support
- [ ] Blog system
- [ ] E-commerce integration
- [ ] Real-time chat support
- [ ] Advanced SEO tools
- [ ] Performance monitoring

---

**Built with ❤️ by Genius Apps Solutions**
#   g a s n e x t  
 