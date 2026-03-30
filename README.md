# CAPS24 Admin Dashboard

A comprehensive Restaurant/Cafe Management System Admin Panel built with React.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Errors Fixed](#errors-fixed)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Environment Variables](#environment-variables)
- [Troubleshooting](#troubleshooting)

---

## 🎯 Project Overview

CAPS24 Admin is a full-featured dashboard for managing a restaurant/cafe's daily operations. It provides interfaces for:

- **Dashboard Analytics** - Overview of business metrics
- **User Management** - Manage staff and administrators
- **Role & Permissions** - Access control system
- **Workflow Management** - Business process automation
- **Service Management** - Categories and services
- **Setup & Configuration** - System settings

---

## 💻 Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | React 18 |
| **Build Tool** | Vite 5.4 |
| **State Management** | Redux Toolkit + React-Redux |
| **Routing** | React Router v6 |
| **Styling** | Bootstrap 5.2 + SCSS/SASS |
| **HTTP Client** | Axios |
| **Charts** | ApexCharts, Recharts, ChartJS |
| **UI Components** | Reactstrap, React Select, Data Tables |
| **Forms** | React Hook Form + Yup validation |
| **Charts Library** | ApexCharts, Recharts |
| **Data Grid** | DevExtreme React |
| **Internationalization** | i18next |
| **Authentication** | JWT with secure-ls storage |
| **Icons** | Feather Icons, Bootstrap Icons |
| **Notifications** | React Toastify, React Hot Toast |

---

## ✨ Features

- 🔐 JWT Authentication with role-based access control
- 📊 Real-time dashboard with analytics
- 👥 User & Role Management
- 🔒 Permission System
- 📱 Responsive Design
- 🌙 Dark/Light Theme Support
- 🌐 Multi-language Support (i18n)
- 📈 Data Visualization with Charts
- 📋 Data Tables with Export (Excel, PDF)
- 📱 RTL Support

---

## 🐛 Errors Fixed

This project had the following bugs that have been resolved:

### 1. PrivateRoute.jsx - "Cannot read properties of null"

**Error:**
```
Uncaught TypeError: Cannot read properties of null (reading 'permissionsId')
at PrivateRoute.jsx:17:72
```

**Cause:** `state.auth.userData` was null when trying to access `.permissionsId`

**Solution:** Added optional chaining operator (`?.`) to handle null values
```javascript
// Before
const permissionSlice = useSelector((state) => state.auth.userData.permissionsId);

// After
const permissionSlice = useSelector((state) => state.auth.userData?.permissionsId);
```

Also fixed the `canView()` function to handle null `permissionSlice`:
```javascript
// Before
return permissionSlice.includes(String(id));

// After
return permissionSlice?.includes(String(id));
```

---

### 2. axios.js - "instance is not defined"

**Error:**
```
Uncaught ReferenceError: instance is not defined
at axios.js:90:13
```

**Cause:** The cleanup function used `instance` variable but it was never defined (code used `axios` everywhere else)

**Solution:** Changed `instance` to `axios` in the cleanup function
```javascript
// Before
return () => {
    instance.interceptors.request.eject(instance.__req);
    instance.interceptors.response.eject(instance.__res);
};

// After
return () => {
    axios.interceptors.request.eject(axios.__req);
    axios.interceptors.response.eject(axios.__res);
};
```

---

### 3. PublicRoute.jsx - Missing Import

**Cause:** Missing `authConfig` import that was being used

**Solution:** Added the import
```javascript
import authConfig from '@src/auth/config.js';
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher recommended)
- Yarn or npm
- Backend API server (configure API_URL in .env)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd caps24-Admin-main
```

2. **Install dependencies**
```bash
yarn install
# or
npm install
```

3. **Create environment file**
```bash
# Create .env file in root directory
touch .env
```

4. **Configure environment variables**
```env
# .env
VITE_REACT_APP_API_URL=https://your-backend-api.com
VITE_REACT_APP_GOOGLE_MAP_KEY=your-google-maps-api-key
```

5. **Start the development server**
```bash
yarn start
```

The app will open at `http://localhost:3001`

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `yarn start` | Start development server |
| `yarn build` | Build for production |
| `yarn serve` | Preview production build |
| `yarn test` | Run tests |
| `yarn lint` | Check code linting |
| `yarn format` | Format code with Prettier |
| `yarn lint:fix` | Fix linting errors |

---

## 📁 Project Structure

```
src/
├── @core/                    # Core components and utilities
│   ├── components/           # Reusable components
│   │   ├── routes/           # Route guards (PrivateRoute, PublicRoute)
│   │   ├── loader/           # Loading components
│   │   └── ...
│   ├── layouts/              # Layout components (Vertical, Horizontal, Blank)
│   ├── auth/                 # Authentication utilities
│   └── scss/                 # Core SCSS styles
├── @fake-db/                 # Mock database for development
├── @iconify/                 # Icon imports
├── assets/                   # Static assets
├── auth/                     # Auth configuration
├── configs/                  # App configurations
├── layouts/                  # Page layouts
├── navigation/               # Navigation menu items
├── redux/                    # Redux store and slices
│   ├── authentication.js     # Auth state management
│   ├── store.js              # Redux store configuration
│   └── rootReducer.js        # Combined reducers
├── router/                   # Route definitions
│   ├── Router.jsx            # Main router
│   └── routes/               # Route modules
│       ├── Dashboards.jsx
│       ├── Setup.jsx
│       ├── UserProfile.jsx
│       ├── Workflow.jsx
│       └── ServiceManagement.jsx
├── service/                  # API services
│   ├── axios.js              # Axios interceptor
│   ├── constant.js           # API constants
│   └── secureLs.js          # Secure local storage
├── utility/                  # Utility functions
│   ├── context/              # React contexts
│   ├── hooks/                # Custom hooks
│   └── Utils.jsx             # Helper functions
└── views/                    # Page components
    ├── Authentication/        # Login, Register, etc.
    ├── Dashboard/            # Dashboard pages
    ├── ServiceManagement/     # Service management
    ├── Setup/                # User, Role, Permission management
    ├── UserProfile/          # User profile
    └── Workflow/             # Workflow management
```

---

## 🔧 Environment Variables

Create a `.env` file in the project root with the following variables:

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_REACT_APP_API_URL` | Backend API base URL | Yes |
| `VITE_REACT_APP_GOOGLE_MAP_KEY` | Google Maps API key | Optional |

Example `.env`:
```env
VITE_REACT_APP_API_URL=https://api.caps24.com
VITE_REACT_APP_GOOGLE_MAP_KEY=AIzaSyxxxxxxxxxxxxxxxxxxxxxxx
```

---

## 🔐 Authentication Flow

1. User enters credentials on `/login`
2. API validates and returns JWT token + user data
3. Token stored in `localStorage` (key: `accessToken`)
4. User data stored in `secure-ls` (key: `userData`)
5. Axios interceptor adds token to all API requests
6. Private routes check for valid token and permissions
7. Permissions fetched by role ID and stored in Redux state

---

## 🛠 Troubleshooting

### Pages Not Loading

1. **Check API URL** - Ensure `VITE_REACT_APP_API_URL` points to a running backend
2. **Login required** - Most routes are protected; login first
3. **Check console** - Look for specific error messages
4. **Network tab** - Verify API calls are succeeding

### Authentication Issues

1. Clear browser localStorage
2. Check token expiration
3. Verify API is returning correct response format

### Build Errors

```bash
# Clear node_modules and reinstall
rm -rf node_modules
yarn install

# Clear Vite cache
rm -rf node_modules/.vite
yarn start
```

---

## 📄 License

This project is proprietary software. All rights reserved.

---

## 👥 Support

For support, please contact the development team or create an issue in the repository.
