# API Configuration Setup

## Problem Solution

This document explains how to fix the photo gallery loading issue in the parent app.

## Root Cause

The application was using two different environment variables for API endpoints:
- `EXPO_PUBLIC_API_BASE` - used in some components
- `EXPO_PUBLIC_IPCONFIG` - used in other components

This caused some API calls to fail because they were pointing to different URLs.

## Solution Implemented

**Simplified Configuration**: Updated the app to use the same simple approach as `mobile-app` - using only `EXPO_PUBLIC_IPCONFIG`.

## Configuration

The app now uses the same simple configuration as `mobile-app`. Just set one environment variable:

### Option 1: Copy the example file
```bash
cp .env.example .env
```

### Option 2: Create `.env` file manually with:
```
EXPO_PUBLIC_IPCONFIG=localhost:5000
```

**Note**: Replace `localhost:5000` with your actual backend server address (IP:PORT).

### ✅ Current Configuration
Your `.env` file is already set up with: `EXPO_PUBLIC_IPCONFIG=YOUR_LOCAL_IP:5000`

## How to Find Your Backend IP

1. **For local development**: 
   - Windows: Run `ipconfig` in Command Prompt, look for "IPv4 Address"
   - Mac/Linux: Run `ifconfig` or `ip addr show`, look for your network interface IP

2. **Backend should be running on port 5000** (or whatever port is configured in your backend)

## Testing

After setting up the environment variable:

1. Restart the Expo development server
2. Log into the parent app
3. Navigate to the Gallery tab
4. Photos should now load properly

## Files Modified

- `constants/ApiConfig.ts` - New centralized API configuration
- `app/(tabs)/gallery.tsx` - Updated to use centralized config
- `app/login.tsx` - Updated to use centralized config
- `app/(tabs)/profile.tsx` - Updated to use centralized config
- `app/(tabs)/calendar.tsx` - Updated to use centralized config
- `app/checkout.tsx` - Updated to use centralized config
- `components/PhotoSelectionModal.tsx` - Updated to use centralized config
