# Mover CRM - Next.js Application

A modern, responsive CRM (Customer Relationship Management) system built with Next.js, TypeScript, and Tailwind CSS, specifically designed for moving companies.

## Features

### 🎨 Design
- **Modern UI**: Clean, professional interface with dark sidebar and light content area
- **Responsive Design**: Mobile-first approach with responsive layout
- **Professional Theme**: Blue accent colors with clean typography
- **Custom CSS Classes**: Tailored styling for specific components

### 🏗️ Architecture
- **Next.js 15.4.5**: Latest version with App Router and Turbopack
- **TypeScript 5**: Full type safety throughout the application
- **Tailwind CSS v4**: Latest utility-first CSS framework
- **Lucide React**: Beautiful, customizable icons
- **React Context**: State management for navigation
- **clsx**: Utility for conditional CSS classes

### 📱 Components

#### Layout Components
- **Header**: Top navigation with search bar, notifications, and user profile
- **Sidebar**: Navigation menu with 9 CRM sections (Dashboard, Clients, Orders, Calendar, Teams, Transport, Reports, Settings, Logout)
- **MainLayout**: Responsive layout wrapper with sidebar and content area
- **ContentRenderer**: Dynamic content rendering based on navigation state

#### UI Components
- **Button**: Reusable button component with multiple variants
- **Input**: Form input component with validation support and icon support
- **StatusBadge**: Status indicator component for orders
- **ClientOnly**: Client-side wrapper component

#### CRM Components
- **ClientCard**: Client profile display with contact information and VIP status
- **TabNavigation**: Tabbed interface for different content sections
- **OrdersTable**: Data table showing client orders with status indicators
- **OrderList**: Orders management page

### 🎯 Key Features

#### Navigation System
- **Sidebar Navigation**: 9 main sections with active state management
- **Context-based State**: React Context for managing navigation state
- **Type-safe Navigation**: Full TypeScript support for navigation
- **Visual Feedback**: Active navigation items with blue highlighting

#### Client Management
- **Client Profile Card**: Detailed client information with avatar
- **VIP Client Status**: Special designation with star icon
- **Contact Information**: Phone and email with direct action buttons
- **Email Integration**: Direct email sending functionality

#### Orders Management
- **Orders Table**: Comprehensive order listing with status tracking
- **Status Indicators**: Visual status badges (Pending, In Progress, Completed, Cancelled)
- **Order Details**: Order numbers, dates, amounts, and status tracking
- **Responsive Table**: Mobile-friendly data presentation
- **Currency Formatting**: Proper currency display with Israeli Shekel (₪) formatting

### 🚀 Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### 📁 Project Structure

```
src/
├── app/                     # Next.js App Router
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Main page component
├── components/
│   ├── ui/                 # Reusable UI components
│   │   ├── Button.tsx      # Button component with variants
│   │   ├── Input.tsx       # Input component with validation
│   │   ├── StatusBadge.tsx # Status indicator component
│   │   └── ClientOnly.tsx  # Client-side wrapper
│   ├── layout/             # Layout components
│   │   ├── Header.tsx      # Top header with search
│   │   ├── Sidebar.tsx     # Navigation sidebar
│   │   ├── MainLayout.tsx  # Main layout wrapper
│   │   └── ContentRenderer.tsx # Dynamic content rendering
│   └── crm/                # CRM-specific components
│       ├── clients/
│       │   └── ClientCard.tsx # Client profile component
│       ├── orders/
│       │   └── OrdersTable.tsx # Orders data table
│       ├── shared/
│       │   └── TabNavigation.tsx # Tab navigation component
│       ├── Clients.tsx     # Main clients page
│       └── OrderList.tsx   # Orders management page
├── lib/                    # Utility libraries
│   ├── utils.ts            # Common utility functions
│   └── constants.ts        # Application constants
├── types/                  # TypeScript type definitions
│   ├── client.ts           # Client-related types
│   ├── order.ts            # Order-related types
│   └── navigation.ts       # Navigation types
└── contexts/               # React Context providers
    └── NavigationContext.tsx # Navigation state context
```

### 🎨 Custom Styling

The application uses a professional theme with the following characteristics:

- **Sidebar**: Dark blue background (`#2C3A4D`) with white text
- **Active Navigation**: Light blue highlight (`#4f93cf`) for active items
- **Content Area**: Clean white background with proper spacing
- **Status Colors**: 
  - Yellow for "Pending" orders
  - Red for "In Progress" orders
  - Green for "Completed" orders
  - Gray for "Cancelled" orders
- **Component Library**: Reusable UI components with consistent styling
- **Custom CSS Classes**: Tailored styling for specific components

### 📱 Responsive Design

- **Desktop-first**: Optimized for desktop with sidebar layout
- **Flexible Layout**: Adapts to different screen sizes
- **Touch-friendly**: Large touch targets for interactive elements
- **Professional Layout**: Clean, business-oriented design

### 🔧 Development

- **TypeScript**: Full type safety with strict configuration
- **ESLint**: Code quality and consistency with Next.js rules
- **Turbopack**: Fast development server with Next.js 15
- **Component-based**: Modular, reusable components
- **Context API**: React Context for state management

### 🚀 Deployment

The application is ready for deployment on Vercel, Netlify, or any other Next.js-compatible hosting platform.

```bash
npm run build
npm start
```

## Technologies Used

- **Next.js 15.4.5** - React framework with App Router
- **TypeScript 5** - Type safety and development experience
- **Tailwind CSS 4** - Utility-first CSS framework
- **Lucide React 0.536.0** - Icon library
- **React 19.1.0** - Latest React version
- **React Context** - State management
- **clsx 2.1.1** - Conditional CSS class utility

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Current Status

The application currently includes:
- ✅ Complete navigation system with sidebar (9 sections)
- ✅ Client management interface with detailed client cards
- ✅ Orders management with status tracking
- ✅ Responsive design with custom styling
- ✅ TypeScript implementation with full type safety
- ✅ Reusable UI components (Button, Input, StatusBadge)
- ✅ Clean, optimized codebase
- ✅ Type-safe navigation with React Context
- ✅ Currency formatting for Israeli Shekel (₪)
- ✅ Professional dark sidebar with light content area
- 🚧 Dashboard functionality (coming soon)
- 🚧 Calendar integration (coming soon)
- 🚧 Teams management (coming soon)
- 🚧 Transport management (coming soon)
- 🚧 Reports and analytics (coming soon)
- 🚧 Settings configuration (coming soon)
- 🚧 Logout functionality (coming soon)

## Key Features Implemented

### Navigation System
- **9 Navigation Sections**: Dashboard, Clients, Orders, Calendar, Teams, Transport, Reports, Settings, Logout
- **Active State Management**: Visual feedback for active navigation items
- **Context-based State**: React Context for managing navigation state
- **Type-safe Navigation**: Full TypeScript support for navigation

### Client Management
- **Client Profile Card**: Detailed client information with avatar
- **VIP Client Status**: Special designation with star icon
- **Contact Information**: Phone and email with direct action buttons
- **Email Integration**: Direct email sending functionality
- **Back to List Button**: Navigation control for client views

### Orders Management
- **Orders Table**: Comprehensive order listing with status tracking
- **Status Indicators**: Visual status badges with color coding
- **Order Details**: Order numbers, dates, amounts, and status tracking
- **Responsive Table**: Mobile-friendly data presentation
- **Currency Formatting**: Proper currency display with Israeli Shekel formatting

### UI/UX Features
- **Custom CSS Classes**: Tailored styling for specific components
- **Professional Theme**: Blue accent colors with clean typography
- **Responsive Design**: Mobile-first approach
- **Component Library**: Reusable UI components with consistent styling
- **Search Functionality**: Header search bar (UI ready)
- **Notification System**: Bell icon in header (UI ready)
- **User Profile**: User icon in header (UI ready)

## Development Features

- **TypeScript**: Full type safety with strict configuration
- **ESLint**: Code quality and consistency
- **Turbopack**: Fast development server
- **Component-based**: Modular, reusable components
- **Context API**: React Context for state management
- **Utility Functions**: Currency formatting, date formatting, CSS class utilities

---

Built with ❤️ using Next.js and modern web technologies for the moving industry.
