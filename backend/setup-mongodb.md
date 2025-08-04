# MongoDB Setup Guide

## Option 1: Local MongoDB Installation

### Step 1: Download MongoDB
1. Go to: https://www.mongodb.com/try/download/community
2. Download MongoDB Community Server for Windows
3. Run the installer and follow the setup wizard

### Step 2: Start MongoDB
After installation, MongoDB should start automatically as a Windows service.
To verify, open Command Prompt as Administrator and run:
```
net start MongoDB
```

### Step 3: Test Connection
The application is now configured to connect to `mongodb://localhost:27017/ecommerce-shop`

## Option 2: MongoDB Atlas (Cloud)

### Step 1: Create Atlas Account
1. Go to: https://www.mongodb.com/atlas
2. Sign up for a free account
3. Create a new cluster (free tier)

### Step 2: Get Connection String
1. Click "Connect" on your cluster
2. Choose "Connect your application"
3. Copy the connection string
4. Replace `<password>` with your database user password

### Step 3: Update Configuration
Update `config/keys_dev.js` with your Atlas connection string:
```javascript
module.exports = {
  mongoURI: "mongodb+srv://your_username:your_password@your_cluster.mongodb.net/ecommerce-shop?retryWrites=true&w=majority",
  secretOrKey: "secret_key",
};
```

## Running the Application

Once MongoDB is set up, run:
```bash
npm install
npm start
```

The application will automatically seed the database with initial data. 