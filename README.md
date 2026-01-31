

## Setup Instructions

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

### 2. Configure Backend Environment


```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanager
```


### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

### 4. Start MongoDB

Make sure MongoDB is running on your system. If you're using MongoDB locally:

```bash
# On Windows (if MongoDB is installed as a service, it should start automatically)
# Or start it manually:
mongod
```

### 5. Run the Application

#### Start Backend Server

```bash
cd backend
npm start
# Or for development with auto-reload:
npm run dev
```

The backend server will run on `http://localhost:5000`

#### Start Frontend Development Server

Open a new terminal:

```bash
cd frontend
npm start
```

The frontend will run on `http://localhost:3000` and automatically open in your browser.
