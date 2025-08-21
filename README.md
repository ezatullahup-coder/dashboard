# Job Portal Admin Dashboard

A modern, responsive admin dashboard for a Laravel-based job portal built with React.js, Tailwind CSS, and shadcn/ui components.

## Features

- 🎨 **Modern UI/UX**: Clean, professional design with dark/light theme support
- 📱 **Fully Responsive**: Works perfectly on desktop, tablet, and mobile devices
- 🌍 **Multi-language Support**: English and Arabic with RTL layout support
- 🔐 **Authentication**: Secure login/logout with JWT token management
- 📊 **Data Visualization**: Charts and statistics using Recharts
- 🔄 **Real-time Updates**: React Query for efficient data fetching and caching
- 🎯 **CRUD Operations**: Complete Create, Read, Update, Delete functionality
- 🎨 **Theme Persistence**: User preferences saved in localStorage
- 🔒 **Protected Routes**: Role-based access control ready for Laravel Spatie

## Tech Stack

- **Frontend**: React.js 19 with Vite
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui (Radix UI primitives)
- **State Management**: Zustand
- **Data Fetching**: React Query (@tanstack/react-query)
- **HTTP Client**: Axios with interceptors
- **Routing**: React Router DOM
- **Internationalization**: i18next
- **Charts**: Recharts
- **Notifications**: Sonner
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod (ready for implementation)

## Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Laravel backend API

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   VITE_API_URL=http://localhost:8000/api
   VITE_APP_NAME="Job Portal Admin"
   VITE_APP_VERSION=1.0.0
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```

5. **Open in Browser**
   Navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── ui/                 # Reusable UI components (shadcn/ui)
│   └── layout/            # Layout components (Sidebar, Header, Layout)
├── pages/                 # Page components
├── stores/                # Zustand stores (auth, theme, language)
├── lib/                   # Utilities and configurations
├── i18n/                  # Internationalization files
└── assets/                # Static assets
```

## Available Pages

### Core Pages
- **Dashboard**: Overview with statistics and charts
- **Users**: Complete CRUD for user management
- **Login**: Authentication page

### Entity Pages (Ready for Implementation)
The dashboard includes navigation for all job portal entities:
- Companies
- Jobs
- Applications
- Categories
- Skills
- Tests
- Mentors
- RFPs
- Advertisements
- And many more...

## API Integration

The dashboard is configured to work with Laravel APIs:

### Authentication Endpoints
- `POST /api/auth/login` - User login
- `GET /api/auth/user` - Get current user
- `POST /api/auth/logout` - User logout

### CRUD Endpoints
- `GET /api/{entity}` - List all items
- `POST /api/{entity}` - Create new item
- `GET /api/{entity}/{id}` - Get single item
- `PUT /api/{entity}/{id}` - Update item
- `DELETE /api/{entity}/{id}` - Delete item

### Response Format
The dashboard expects Laravel API responses in this format:
```json
{
  "data": [...],
  "message": "Success message",
  "status": "success"
}
```

## Customization

### Adding New Entities

1. **Create the page component** in `src/pages/`
2. **Add the route** in `src/App.jsx`
3. **Add navigation item** in `src/components/layout/Sidebar.jsx`
4. **Add translations** in `src/i18n/locales/`

### Theme Customization

The dashboard uses CSS custom properties for theming. Modify the variables in `src/index.css`:

```css
:root {
  --primary: 221.2 83.2% 53.3%;
  --background: 0 0% 100%;
  /* ... other variables */
}
```

### Adding New Languages

1. **Create translation file** in `src/i18n/locales/`
2. **Add to i18n config** in `src/i18n/index.js`
3. **Add language option** in Header component

## Features in Detail

### Authentication
- JWT token management
- Automatic token refresh
- Protected routes
- Persistent login state

### Theme System
- Dark/light mode toggle
- Persistent theme preference
- Smooth transitions
- CSS custom properties

### Internationalization
- English and Arabic support
- RTL layout support
- Dynamic language switching
- Persistent language preference

### Data Management
- React Query for caching
- Optimistic updates
- Error handling
- Loading states

### Responsive Design
- Mobile-first approach
- Collapsible sidebar
- Touch-friendly interface
- Adaptive layouts

## Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Code Style

The project uses:
- ESLint for code linting
- Prettier for code formatting
- Conventional commit messages

## Deployment

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Environment Variables

Set these environment variables in production:
- `VITE_API_URL`: Your Laravel API URL
- `VITE_APP_NAME`: Application name
- `VITE_APP_VERSION`: Application version

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the code examples

---

**Built with ❤️ using React.js, Tailwind CSS, and shadcn/ui**
