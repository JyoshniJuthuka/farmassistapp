# FarmAssist - Farmer Query & Advisory System

A comprehensive web application providing farmers with smart agricultural tools, advice, and community features.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- Python 3.x
- Modern web browser

### Setup & Running

1. **Install Backend Dependencies**
   ```bash
   npm install
   ```

2. **Start the Backend API Server**
   ```bash
   node server.js
   ```
   Backend will run on: `http://localhost:3000`

3. **Start the Frontend Web Server**
   ```bash
   python -m http.server 8000
   ```
   Frontend will run on: `http://localhost:8000`

4. **Access the Application**
   Open your browser and visit: `http://localhost:8000`

## 🔧 API Endpoints

The backend provides the following REST API endpoints:

### General
- `GET /test` - Test backend connection
- `POST /api/smart-query` - Process smart agricultural queries

### Weather & Irrigation
- `GET /api/weather/:lat/:lon` - Get weather data for location
- `GET /api/irrigation-tips` - Get irrigation recommendations

### Animal Care
- `POST /api/animal-care` - Get animal care advice
- `GET /api/vets/:lat/:lon` - Find nearby veterinary services

### Market & Schemes
- `GET /api/market-prices` - Get current market prices
- `GET /api/schemes` - Get government schemes information

## 🧪 Testing the APIs

You can test the APIs using curl or any HTTP client:

```bash
# Test connection
curl http://localhost:3000/test

# Get weather data
curl http://localhost:3000/api/weather/28.6139/77.2090

# Smart query processing
curl -X POST http://localhost:3000/api/smart-query \
  -H "Content-Type: application/json" \
  -d '{"query": "How to improve soil health?"}'

# Animal care advice
curl -X POST http://localhost:3000/api/animal-care \
  -H "Content-Type: application/json" \
  -d '{"query": "My cow is not eating", "animalType": "livestock"}'
```

## 🌟 Features

- **Multi-language Support**: English and Hindi with expandable framework
- **Voice & Text Queries**: Smart agricultural advice system
- **Weather Integration**: Live weather data and irrigation tips
- **Animal Care**: Expert veterinary advice and vet finder
- **Market Information**: Crop prices and profit calculations
- **Government Schemes**: Information about farming schemes
- **PWA Support**: Mobile app-like experience

## 🏗️ Architecture

- **Frontend**: Vanilla HTML, CSS, JavaScript
- **Backend**: Node.js with Express.js
- **Database**: In-memory (can be extended to use MongoDB, MySQL, etc.)
- **APIs**: RESTful architecture with JSON responses

## 🔄 Development

### Backend Development
```bash
# Install development dependencies
npm install --dev

# Run with auto-reload
npm run dev
```

### Frontend Development
The frontend is served as static files. Any changes to HTML, CSS, or JS files will be reflected immediately after refreshing the browser.

## 🚀 Production Deployment

1. **Environment Variables**: Set production environment variables
2. **Database**: Configure production database (MongoDB/MySQL)
3. **Security**: Implement authentication and API rate limiting
4. **Monitoring**: Add logging and monitoring solutions

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.