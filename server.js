const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.')); // Serve static files from current directory

// API Routes
app.get('/test', (req, res) => {
    res.json({ 
        status: 'success', 
        message: 'FarmAssist Backend is working!',
        timestamp: new Date().toISOString()
    });
});

// Weather API endpoint
app.get('/api/weather/:lat/:lon', (req, res) => {
    const { lat, lon } = req.params;
    
    // Simulate weather data (replace with real weather API)
    const weatherData = {
        location: { lat: parseFloat(lat), lon: parseFloat(lon) },
        temperature: Math.floor(Math.random() * 20) + 20,
        humidity: Math.floor(Math.random() * 40) + 40,
        condition: ['Sunny', 'Partly Cloudy', 'Cloudy', 'Rainy'][Math.floor(Math.random() * 4)],
        windSpeed: Math.floor(Math.random() * 15) + 5,
        timestamp: new Date().toISOString()
    };
    
    res.json({ status: 'success', data: weatherData });
});

// Irrigation tips API
app.get('/api/irrigation-tips', (req, res) => {
    const { temperature, humidity, condition } = req.query;
    
    const tips = [];
    
    if (parseFloat(temperature) > 30) {
        tips.push('🌡️ High temperature detected - increase irrigation frequency');
        tips.push('💧 Consider early morning or evening watering');
    }
    
    if (parseFloat(humidity) < 50) {
        tips.push('💨 Low humidity - plants may need extra water');
    }
    
    if (condition === 'Sunny') {
        tips.push('☀️ Sunny conditions - monitor soil moisture closely');
    } else if (condition === 'Cloudy') {
        tips.push('☁️ Cloudy weather - reduce irrigation as needed');
    }
    
    tips.push('📊 Check soil moisture before watering');
    tips.push('🕐 Best irrigation times: 6-8 AM and 6-8 PM');
    
    res.json({ status: 'success', tips });
});

// Animal care API
app.post('/api/animal-care', (req, res) => {
    const { query, animalType } = req.body;
    
    let advice = '';
    const q = query.toLowerCase();
    
    if (q.includes('sick') || q.includes('disease')) {
        advice = `🏥 For ${animalType} showing illness: Monitor temperature, provide clean water, isolate if needed, contact veterinarian immediately.`;
    } else if (q.includes('feed') || q.includes('nutrition')) {
        if (animalType === 'livestock') {
            advice = '🌾 Livestock nutrition: Balanced diet with hay, grains, fresh water. Add mineral supplements, feed 2-3% of body weight daily.';
        } else if (animalType === 'poultry') {
            advice = '🌾 Poultry feeding: Quality feed with 16-20% protein, grit for digestion, 100-150g per bird daily.';
        } else {
            advice = '🌾 Ensure balanced nutrition with species-appropriate feed and clean water.';
        }
    } else if (q.includes('vaccine') || q.includes('health check')) {
        advice = '💉 Follow vaccination schedule, maintain records, annual health checks, implement biosecurity measures.';
    } else {
        advice = `🐾 For ${animalType}: Ensure clean water, proper nutrition, health monitoring, appropriate shelter, preventive care.`;
    }
    
    res.json({ 
        status: 'success', 
        advice,
        animalType,
        query,
        timestamp: new Date().toISOString()
    });
});

// Veterinary services API
app.get('/api/vets/:lat/:lon', (req, res) => {
    const { lat, lon } = req.params;
    
    // Simulate veterinary services data
    const vets = [
        {
            id: 1,
            name: 'Dr. Sharma Veterinary Clinic',
            distance: '2.3 km',
            phone: '9876543210',
            speciality: 'Large Animals',
            rating: 4.5,
            address: 'Main Road, Agricultural Area'
        },
        {
            id: 2,
            name: 'Animal Care Center',
            distance: '4.1 km',
            phone: '9876543211',
            speciality: 'Small & Large Animals',
            rating: 4.2,
            address: 'Hospital Road, City Center'
        },
        {
            id: 3,
            name: 'Rural Vet Services',
            distance: '6.8 km',
            phone: '9876543212',
            speciality: 'Farm Animals',
            rating: 4.7,
            address: 'Village Road, Rural Area'
        }
    ];
    
    res.json({ status: 'success', vets });
});

// Market prices API
app.get('/api/market-prices', (req, res) => {
    const marketPrices = [
        { crop: 'Wheat', price: 2100, unit: 'per quintal', trend: 'up', change: '+5%' },
        { crop: 'Rice', price: 1950, unit: 'per quintal', trend: 'stable', change: '0%' },
        { crop: 'Corn', price: 1800, unit: 'per quintal', trend: 'down', change: '-3%' },
        { crop: 'Soybeans', price: 4200, unit: 'per quintal', trend: 'up', change: '+8%' },
        { crop: 'Cotton', price: 5500, unit: 'per quintal', trend: 'up', change: '+12%' }
    ];
    
    res.json({ status: 'success', prices: marketPrices });
});

// Government schemes API
app.get('/api/schemes', (req, res) => {
    const schemes = [
        {
            id: 1,
            name: 'PM-Kisan Yojana',
            category: 'Income Support',
            benefit: '₹6,000/year in 3 installments',
            eligibility: 'Small and marginal farmers',
            applicationUrl: 'https://pmkisan.gov.in/',
            status: 'active'
        },
        {
            id: 2,
            name: 'Crop Insurance Scheme',
            category: 'Insurance',
            benefit: 'Up to 90% premium subsidy',
            eligibility: 'All farmers',
            applicationUrl: '#',
            status: 'active'
        },
        {
            id: 3,
            name: 'Soil Health Card',
            category: 'Soil Management',
            benefit: 'Free soil testing and recommendations',
            eligibility: 'All farmers',
            applicationUrl: '#',
            status: 'active'
        }
    ];
    
    res.json({ status: 'success', schemes });
});

// Smart query processing API - ENHANCED
app.post('/api/smart-query', (req, res) => {
    const { query, language = 'en' } = req.body;
    const q = query.toLowerCase();
    
    let response = '';
    let category = 'general';
    let confidence = 'high';
    
    // Detailed agricultural responses
    if (q.includes('irrigation') || q.includes('water')) {
        category = 'irrigation';
        response = '💧 **Irrigation Best Practices**: Water early morning (6-8 AM) or evening (6-8 PM) to minimize evaporation. Check soil moisture at 6-inch depth before watering. For drip irrigation: 2-4 liters/hour per plant. Clay soils: deep, less frequent watering. Sandy soils: shallow, frequent watering.';
    } else if (q.includes('pest') || q.includes('disease')) {
        category = 'pest_control';
        response = '🐛 **Integrated Pest Management**: Use resistant crop varieties, encourage beneficial insects (ladybugs, parasitic wasps), apply neem oil spray (5ml/liter water), install yellow sticky traps. Chemical pesticides only when pest threshold exceeded. Common pests: aphids, thrips, bollworm.';
    } else if (q.includes('soil') || q.includes('fertilizer')) {
        category = 'soil_management';
        response = '🌱 **Soil Health Management**: Ideal pH 6.0-7.5 for most crops. Test soil annually. Add organic matter: 5-10 tons compost/hectare. NPK application: 50% at planting, 25% at tillering, 25% at grain filling. Practice crop rotation to break disease cycles.';
    } else if (q.includes('weather') || q.includes('climate')) {
        category = 'weather';
        response = '🌦️ **Weather-Smart Farming**: Monitor 7-day weather forecasts daily. Drought management: mulching, drought-resistant varieties, rainwater harvesting. Excess rainfall: ensure proper drainage, avoid waterlogging. Plan field operations based on weather windows.';
    } else if (q.includes('market') || q.includes('price')) {
        category = 'market';
        response = '💰 **Market Intelligence**: Check daily rates on eNAM portal or local mandi apps. Post-harvest losses: 15-40% - invest in proper storage. Direct marketing through FPOs can increase profits by 25-35%. Value addition can double profit margins.';
    } else if (q.includes('cow') || q.includes('cattle') || q.includes('buffalo')) {
        category = 'livestock';
        response = '🐄 **Cattle Management**: Daily water: 30-50 liters/animal. Feed: 2-3% of body weight in dry matter. Milking cows need additional 0.5kg concentrate per liter milk. Vaccination schedule: FMD, HS, BQ annually. Normal temperature: 101.5°F.';
    } else if (q.includes('poultry') || q.includes('chicken') || q.includes('hen')) {
        category = 'poultry';
        response = '🐔 **Poultry Management**: Layers: 16-18% protein feed, 100-150g/bird/day. Broilers: 20-22% protein starter. Water: 200-300ml/bird/day. Temperature: 18-24°C optimal. Vaccination: Newcastle, IBD, fowl pox.';
    } else if (q.includes('goat') || q.includes('sheep')) {
        category = 'small_ruminants';
        response = '🐐 **Goat/Sheep Care**: Water: 3-4 liters/day/animal. Feed: browse + 300-500g concentrate daily. Deworming: every 3-4 months. Common problems: internal parasites, pneumonia, pregnancy toxemia.';
    } else {
        response = '🤖 **Agricultural Advisory**: Thank you for your farming query. For specific technical guidance, please consult your local agricultural extension officer or visit the nearest Krishi Vigyan Kendra (KVK). Emergency helpline: Kisan Call Centre 1800-180-1551.';
        confidence = 'medium';
    }
    
    res.json({
        status: 'success',
        response,
        category,
        confidence,
        query,
        language,
        processingTime: new Date().toISOString(),
        source: 'FarmAssist AI Backend'
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ 
        status: 'error', 
        message: 'Something went wrong!',
        error: process.env.NODE_ENV === 'development' ? err.message : {}
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ 
        status: 'error', 
        message: 'API endpoint not found' 
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 FarmAssist Backend Server running on http://localhost:${PORT}`);
    console.log('📚 Available API endpoints:');
    console.log('   GET  /test - Test connection');
    console.log('   GET  /api/weather/:lat/:lon - Weather data');
    console.log('   GET  /api/irrigation-tips - Irrigation advice');
    console.log('   POST /api/animal-care - Animal care advice');
    console.log('   GET  /api/vets/:lat/:lon - Veterinary services');
    console.log('   GET  /api/market-prices - Market prices');
    console.log('   GET  /api/schemes - Government schemes');
    console.log('   POST /api/smart-query - Smart query processing');
});

module.exports = app;