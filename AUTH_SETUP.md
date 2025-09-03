# Authentication Setup Guide

This project uses MongoDB for user data storage and BetterAuth for authentication.

## Prerequisites

1. **MongoDB**: Install and run MongoDB locally or use MongoDB Atlas
2. **Node.js**: Version 16 or higher
3. **npm**: For package management

## Installation

1. Install dependencies:
```bash
npm install @auth/mongodb-adapter mongodb better-auth
```

2. Create a `.env.local` file in the root directory:
```env
# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/minerva-app

# BetterAuth Configuration
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=http://localhost:5173

# Environment
NODE_ENV=development
```

## MongoDB Setup

### Local MongoDB
1. Install MongoDB Community Edition
2. Start MongoDB service
3. Create database: `minerva-app`

### MongoDB Atlas (Cloud)
1. Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env.local`

## Database Collections

The following collections will be automatically created:
- `users`: User account information
- `accounts`: OAuth account connections
- `sessions`: User sessions
- `verification_tokens`: Email verification tokens

## Usage

### Authentication Context
```tsx
import { useAuth } from '@/contexts/AuthContext';

function MyComponent() {
  const { user, signIn, signOut } = useAuth();
  
  if (user) {
    return <button onClick={signOut}>Sign Out</button>;
  }
  
  return <button onClick={() => signIn('email', 'password')}>Sign In</button>;
}
```

### Protected Routes
```tsx
import { useAuth } from '@/contexts/AuthContext';
import { Navigate } from 'react-router-dom';

function ProtectedComponent() {
  const { user, loading } = useAuth();
  
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/auth/signin" />;
  
  return <div>Protected content</div>;
}
```

## Features

- ✅ User registration and login
- ✅ JWT-based sessions
- ✅ MongoDB integration
- ✅ TypeScript support
- ✅ Responsive UI components
- ✅ Toast notifications
- ✅ Form validation

## Security Notes

1. **Environment Variables**: Never commit `.env.local` to version control
2. **Password Hashing**: Implement bcrypt for password hashing in production
3. **JWT Secret**: Use a strong, random secret key
4. **HTTPS**: Use HTTPS in production
5. **Rate Limiting**: Implement rate limiting for auth endpoints

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Check if MongoDB is running
   - Verify connection string in `.env.local`
   - Check network connectivity

2. **Authentication Not Working**
   - Verify BetterAuth configuration
   - Check browser console for errors
   - Ensure all dependencies are installed

3. **TypeScript Errors**
   - Run `npm run build` to check for type errors
   - Ensure all imports are correct

## Next Steps

1. Implement password hashing with bcrypt
2. Add email verification
3. Implement password reset functionality
4. Add OAuth providers (Google, GitHub, etc.)
5. Add user profile management
6. Implement role-based access control
