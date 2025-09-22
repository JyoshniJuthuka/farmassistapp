// ===================
// Language & i18n
// ===================
const translations = {
  en: {
    title: "FarmAssist – Farmer Query & Advisory System",
    nav_home: "Home",
    nav_query: "Voice/Text/Image",
    nav_irrigation: "Irrigation Tips",
    nav_animal: "Animal Care",
    nav_market: "Market",
    nav_community: "Schemes & Community",
    home_title: "FarmAssist",
    home_tagline: "Smart Farming Tools at Your Fingertips",
    chatbot_title: "🎙 Voice, Text & Image Query",
    voice_title: "🎤 Voice Query",
    btn_start_voice: "Start Voice",
    voice_status: "Voice status: idle",
    text_title: "⌨ Text Query",
    text_placeholder: "Type your question here...",
    btn_send: "Send Query",
    image_title: "📷 Image Query",
    assistant_output: "Ask a query to get a response here.",
    irrigation_title: "🌦 Live Location & Irrigation Tips",
    weather_location: "🌍 Your Location",
    weather_info: "☀ Weather Info",
    btn_refresh_weather: "Refresh Weather",
    irrigation_tips: "💧 Irrigation Tips",
    tip_loading: "Loading tips...",
    animal_title: "🐄 Animal Care & Queries",
    animal_label: "💬 Ask a Question:",
    animal_placeholder: "Type your question about animals here...",
    animal_type_label: "🐾 Select Animal Type:",
    animal_livestock: "Livestock (Cows, Goats, etc.)",
    animal_poultry: "Poultry (Chickens, Ducks, etc.)",
    animal_other: "Other Animals",
    btn_ask: "Ask",
    animal_response: "💬 Your answer will appear here...",
    vet_title: "🐾 Nearby Veterinary Help",
    btn_find_vet: "Find Nearest Vets",
    vet_loading: "📍 Nearest veterinary hospitals/doctors will appear here...",
    market_title: "💰 Profits & Business",
    community_title: "📘 Govt. Schemes & Community",
    community_search: "Search schemes...",
    badge_income: "Income",
    pmkisan_name: "PM-Kisan Yojana",
    pmkisan_tooltip: "₹6,000/year in 3 installments for eligible farmers",
    btn_apply: "Apply Now"
  },
  hi: {
    title: "FarmAssist – किसान पूछताछ और सलाह प्रणाली",
    nav_home: "होम",
    nav_query: "वॉइस/टेक्स्ट/इमेज",
    nav_irrigation: "सिंचाई सुझाव",
    nav_animal: "पशु देखभाल",
    nav_market: "बाजार",
    nav_community: "योजनाएँ और समुदाय",
    home_title: "FarmAssist",
    home_tagline: "स्मार्ट कृषि उपकरण आपकी उंगलियों पर",
    chatbot_title: "🎙 वॉइस, टेक्स्ट और इमेज क्वेरी",
    voice_title: "🎤 वॉइस क्वेरी",
    btn_start_voice: "वॉइस शुरू करें",
    voice_status: "वॉइस स्थिति: निष्क्रिय",
    text_title: "⌨ टेक्स्ट क्वेरी",
    text_placeholder: "यहाँ अपना प्रश्न टाइप करें...",
    btn_send: "प्रश्न भेजें",
    image_title: "📷 इमेज क्वेरी",
    assistant_output: "प्रश्न पूछें, उत्तर यहाँ मिलेगा।",
    irrigation_title: "🌦 लाइव लोकेशन और सिंचाई सुझाव",
    weather_location: "🌍 आपकी लोकेशन",
    weather_info: "☀ मौसम जानकारी",
    btn_refresh_weather: "मौसम ताज़ा करें",
    irrigation_tips: "💧 सिंचाई सुझाव",
    tip_loading: "लोड हो रहा है...",
    animal_title: "🐄 पशु देखभाल और प्रश्न",
    animal_label: "💬 प्रश्न पूछें:",
    animal_placeholder: "पशुओं के बारे में प्रश्न यहाँ टाइप करें...",
    animal_type_label: "🐾 पशु प्रकार चुनें:",
    animal_livestock: "पशुधन (गाय, बकरी आदि)",
    animal_poultry: "मुर्गियाँ (चिकन, बतख आदि)",
    animal_other: "अन्य जानवर",
    btn_ask: "पूछें",
    animal_response: "💬 आपका उत्तर यहाँ दिखाई देगा...",
    vet_title: "🐾 नजदीकी पशु चिकित्सालय",
    btn_find_vet: "नजदीकी पशु चिकित्सक खोजें",
    vet_loading: "📍 नजदीकी पशु चिकित्सालय/डॉक्टर यहाँ दिखेंगे...",
    market_title: "💰 लाभ और व्यापार",
    community_title: "📘 सरकारी योजनाएँ और समुदाय",
    community_search: "योजनाएँ खोजें...",
    badge_income: "आय",
    pmkisan_name: "पीएम-किसान योजना",
    pmkisan_tooltip: "पात्र किसानों के लिए सालाना ₹6,000, 3 किस्तों में",
    btn_apply: "अभी आवेदन करें"
  }
  // Repeat for te, ta, kn, ml if needed
};

// Simple assistant response handling
function getSmartResponse(query) {
  const q = query.toLowerCase();

  if (q.includes("irrigation")) return "💧 You should use drip irrigation for water efficiency.";
  if (q.includes("goat")) return "🐐 Goats need mineral supplements and regular deworming.";
  if (q.includes("weather")) return "☀ Today's weather is sunny with mild humidity.";
  if (q.includes("soil")) return "🌱 Test your soil and add compost for better fertility.";
  if (q.includes("pest")) return "🪲 Use neem oil spray or organic pesticides.";
  return "🤖 Thank you for your question. Our advisory team will respond shortly.";
}

// ===================
// Apply translations
// ===================
function applyTranslations(lang) {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang] && translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (translations[lang] && translations[lang][key]) {
      el.setAttribute("placeholder", translations[lang][key]);
    }
  });

  localStorage.setItem("appLang", lang);
}

// ===================
// Detect language
// ===================
function detectAppLanguage() {
  const supported = Object.keys(translations);
  const stored = localStorage.getItem("appLang");
  if (stored && supported.includes(stored)) return stored;
  const userLang = (navigator.language || navigator.userLanguage).split("-")[0];
  return supported.includes(userLang) ? userLang : "en";
}

// ===================
// Backend API Call Functions
// ===================
async function callBackendAPI(endpoint) {
  try {
    const response = await fetch(`http://localhost:3000/${endpoint}`);
    const data = await response.json();
    console.log("Response from backend:", data);
    return data;
  } catch (error) {
    console.error("Error calling backend:", error);
    return { status: 'error', message: 'Backend connection failed' };
  }
}

// Weather API integration
async function getWeatherData(lat, lon) {
  try {
    const response = await fetch(`http://localhost:3000/api/weather/${lat}/${lon}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Weather API error:', error);
    return null;
  }
}

// Animal care API integration
async function getAnimalCareAdvice(query, animalType) {
  try {
    const response = await fetch('http://localhost:3000/api/animal-care', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ query, animalType })
    });
    const data = await response.json();
    return data.advice || 'Unable to get advice at the moment.';
  } catch (error) {
    console.error('Animal care API error:', error);
    return 'Unable to connect to advisory service.';
  }
}

// Smart query API integration
// Smart query API integration - ENHANCED
async function getSmartQueryResponse(query) {
    console.log('🔍 Processing query through backend API:', query);
    
    try {
        const response = await fetch('http://localhost:3000/api/smart-query', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ 
                query: query,
                language: 'en',
                timestamp: new Date().toISOString()
            })
        });
        
        if (!response.ok) {
            throw new Error(`API responded with status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('✅ Backend API response received:', data);
        
        if (data.status === 'success' && data.response) {
            return `🤖 **FarmAssist AI**: ${data.response}`;
        } else {
            throw new Error('Invalid response format from API');
        }
        
    } catch (error) {
        console.error('❌ Backend API failed, using enhanced fallback:', error);
        
        // Enhanced local fallback with more detailed responses
        return getEnhancedLocalResponse(query);
    }
}

// Enhanced local response system with detailed agricultural advice
function getEnhancedLocalResponse(query) {
    const q = query.toLowerCase();
    console.log('🔄 Using enhanced local response for:', q);
    
    // Crop and farming queries
    if (q.includes('wheat') || q.includes('rice') || q.includes('corn')) {
        return '🌾 **Crop Management**: For cereal crops like wheat/rice/corn: Use balanced NPK fertilizer (120:60:40 for wheat), ensure proper drainage, monitor for pests like stem borer. Best planting time depends on your region - consult local agricultural extension officer.';
    }
    
    if (q.includes('tomato') || q.includes('potato') || q.includes('vegetable')) {
        return '🍅 **Vegetable Farming**: For vegetables: Use drip irrigation, apply organic compost regularly, monitor for blight diseases. Tomatoes need staking and regular pruning. Rotate crops yearly to prevent soil-borne diseases.';
    }
    
    // Animal care queries
    if (q.includes('cow') || q.includes('cattle') || q.includes('buffalo')) {
        return '🐄 **Cattle Care**: Daily requirements - 25-30 liters clean water, 2-3% body weight in dry matter feed, mineral supplements. Watch for signs: loss of appetite, reduced milk, fever (normal temp 101.5°F). Vaccinate annually against FMD, HS, BQ.';
    }
    
    if (q.includes('goat') || q.includes('sheep')) {
        return '🐐 **Small Ruminants**: Goats/sheep need 3-4 liters water daily, browse + concentrate feed (300-500g/day), regular deworming every 3-4 months. Common issues: parasites, pneumonia, pregnancy toxemia. Provide adequate shelter from rain/cold.';
    }
    
    if (q.includes('chicken') || q.includes('poultry') || q.includes('hen')) {
        return '🐔 **Poultry Management**: Layer birds need 16-18% protein feed, 100-150g/day, constant fresh water. Broilers: 20-22% protein starter, finish at 35-42 days. Maintain temperature 18-24°C, vaccinate against Newcastle, fowl pox.';
    }
    
    // Irrigation and water management
    if (q.includes('irrigation') || q.includes('water') || q.includes('drip')) {
        return '💧 **Irrigation Management**: Best practices - Water early morning (6-8 AM) or evening (6-8 PM), check soil moisture at 6-inch depth. Drip irrigation saves 40-60% water, reduces weed growth. Clay soils: less frequent, deep watering. Sandy soils: frequent, shallow watering.';
    }
    
    // Fertilizer and soil queries
    if (q.includes('fertilizer') || q.includes('npk') || q.includes('urea')) {
        return '🧪 **Fertilizer Application**: NPK requirements vary by crop. General guideline: N for leaf growth, P for roots/flowers, K for disease resistance. Apply 50% nitrogen at planting, 25% at tillering, 25% at flowering. Soil test every 2-3 years for accurate recommendations.';
    }
    
    if (q.includes('soil') || q.includes('ph') || q.includes('compost')) {
        return '🌱 **Soil Health**: Ideal pH range 6.0-7.5 for most crops. Add lime for acidic soil, sulfur for alkaline soil. Organic matter: 2-3% minimum. Test annually. Add 5-10 tons compost/hectare. Practice crop rotation: legumes → cereals → root crops.';
    }
    
    // Pest and disease management
    if (q.includes('pest') || q.includes('insect') || q.includes('disease') || q.includes('fungus')) {
        return '🐛 **Pest & Disease Control**: Integrated approach: Use resistant varieties, beneficial insects, neem oil (5ml/liter), sticky traps. Chemical control only when threshold reached. Common diseases: blight, rust, wilt. Spray fungicides preventively during humid weather.';
    }
    
    // Weather and climate
    if (q.includes('weather') || q.includes('rain') || q.includes('drought') || q.includes('climate')) {
        return '🌦️ **Weather Management**: Monitor local weather forecasts daily. Drought: Use mulching, drought-resistant varieties, rainwater harvesting. Excess rain: Ensure drainage, avoid waterlogging. Plan activities based on 7-day weather forecast.';
    }
    
    // Market and economics
    if (q.includes('price') || q.includes('market') || q.includes('sell') || q.includes('profit')) {
        return '💰 **Market Intelligence**: Check daily mandi rates via apps/websites. Store produce properly to avoid post-harvest losses (20-40% in India). Consider direct marketing, farmer producer organizations (FPOs). Value addition increases profit margins by 30-50%.';
    }
    
    // General farming advice
    if (q.includes('farming') || q.includes('agriculture') || q.includes('crop')) {
        return '🚜 **General Farming**: Key principles - Good quality seeds, proper land preparation, timely operations, integrated nutrient management, pest monitoring, post-harvest handling. Keep farm records, join farmer groups, access government schemes like PM-Kisan.';
    }
    
    // Default response with actionable advice
    return `🤖 **FarmAssist Advisory**: Thank you for your query "${query}". For specific agricultural advice, please contact your local agricultural extension officer or visit the nearest Krishi Vigyan Kendra (KVK). You can also call the Kisan Call Centre at 1800-180-1551 for immediate assistance.`;
}

// Veterinary services API integration
async function getVeterinaryServices(lat, lon) {
  try {
    const response = await fetch(`http://localhost:3000/api/vets/${lat}/${lon}`);
    const data = await response.json();
    return data.vets || [];
  } catch (error) {
    console.error('Veterinary API error:', error);
    return [];
  }
}

// FarmAssist JavaScript Functionality

// Global variables
let recognition;
let isRecording = false;

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 DOM Content Loaded - Starting FarmAssist initialization...');
    
    const lang = detectAppLanguage();
    applyTranslations(lang);

    const langSelect = document.getElementById("languageSelect");
    if (langSelect) {
        langSelect.value = lang;
        langSelect.addEventListener("change", e => applyTranslations(e.target.value));
    }

    // IMMEDIATELY load weather data - no delays, no complex logic
    forceLoadWeatherNow();
    
    // Small delay to ensure DOM is fully ready
    setTimeout(() => {
        console.log('🔧 Starting app initialization...');
        initializeApp();
        console.log('✅ FarmAssist fully initialized!');
    }, 100);
});

// SIMPLE: Just load the weather immediately
function forceLoadWeatherNow() {
    console.log('🚀 FORCE LOADING WEATHER NOW');
    
    const locationEl = document.getElementById('location');
    const weatherEl = document.getElementById('weather');
    const tipsEl = document.getElementById('irrigationTips');
    
    if (!locationEl || !weatherEl || !tipsEl) {
        console.log('❌ Elements not found, retrying in 500ms');
        setTimeout(forceLoadWeatherNow, 500);
        return;
    }
    
    // Set loading states
    locationEl.textContent = '🔄 Loading location...';
    weatherEl.innerHTML = '🔄 Connecting to backend...';
    tipsEl.innerHTML = '<li>🔄 Loading tips...</li>';
    
    // Test backend and load weather
    fetch('http://localhost:3000/test')
        .then(response => response.json())
        .then(data => {
            console.log('✅ Backend connected:', data.message);
            return loadWeatherDirectly();
        })
        .catch(error => {
            console.log('❌ Backend failed:', error);
            showSimpleOfflineMode();
        });
}

// SIMPLE: Load weather with default location
function loadWeatherDirectly() {
    const locationEl = document.getElementById('location');
    const weatherEl = document.getElementById('weather');
    const tipsEl = document.getElementById('irrigationTips');
    
    // Use Delhi as default location
    const lat = 28.6139;
    const lon = 77.2090;
    
    locationEl.textContent = `📍 Location: Delhi, India (${lat}, ${lon})`;
    
    // Get weather from backend
    fetch(`http://localhost:3000/api/weather/${lat}/${lon}`)
        .then(response => response.json())
        .then(data => {
            if (data.status === 'success') {
                const weather = data.data;
                
                weatherEl.innerHTML = `
                    🌡️ Temperature: ${weather.temperature}°C<br>
                    💧 Humidity: ${weather.humidity}%<br>
                    ☀️ Condition: ${weather.condition}<br>
                    💨 Wind: ${weather.windSpeed} km/h<br>
                    ✅ <strong>BACKEND CONNECTED</strong>
                `;
                
                // Get tips
                return fetch(`http://localhost:3000/api/irrigation-tips?temperature=${weather.temperature}&humidity=${weather.humidity}&condition=${weather.condition}`);
            } else {
                throw new Error('Weather API failed');
            }
        })
        .then(response => response.json())
        .then(tipsData => {
            if (tipsData.status === 'success') {
                tipsEl.innerHTML = tipsData.tips.map(tip => `<li>${tip}</li>`).join('');
            } else {
                throw new Error('Tips API failed');
            }
        })
        .catch(error => {
            console.log('❌ Weather API failed:', error);
            showSimpleOfflineMode();
        });
}

// SIMPLE: Show offline mode
function showSimpleOfflineMode() {
    const locationEl = document.getElementById('location');
    const weatherEl = document.getElementById('weather');
    const tipsEl = document.getElementById('irrigationTips');
    
    if (locationEl) locationEl.textContent = '📍 Offline Mode - No Location';
    if (weatherEl) weatherEl.innerHTML = '❌ Backend Not Available<br>💡 Run: <code>node server.js</code>';
    if (tipsEl) {
        tipsEl.innerHTML = `
            <li>❌ Backend connection failed</li>
            <li>💡 Start backend: node server.js</li>
            <li>🔄 Then refresh this page</li>
        `;
    }
}

// Initialize the application - SIMPLIFIED
function initializeApp() {
    console.log('🚀 Initializing FarmAssist App...');
    
    setupNavigation();
    setupVoiceRecognition();
    setupEventListeners();
    addTopMarginToBody();
    handleImageErrors();
    addAnimalCareIcons();
    
    // Test that all query elements exist
    testQueryElements();
    
    console.log('✅ App initialized - weather already loading');
}

// Test that all query elements are available
function testQueryElements() {
    const elements = {
        'startVoice': document.getElementById('startVoice'),
        'voiceStatus': document.getElementById('voiceStatus'),
        'textQuery': document.getElementById('textQuery'),
        'sendQuery': document.getElementById('sendQuery'),
        'imageInput': document.getElementById('imageInput'),
        'imagePreview': document.getElementById('imagePreview'),
        'assistantText': document.getElementById('assistantText')
    };
    
    console.log('🔍 Query Elements Check:');
    Object.entries(elements).forEach(([name, element]) => {
        if (element) {
            console.log(`✅ ${name}: Found`);
        } else {
            console.error(`❌ ${name}: Missing!`);
        }
    });
    
    // Add click test for buttons
    const startVoiceBtn = elements.startVoice;
    if (startVoiceBtn) {
        console.log('✅ Voice button ready for clicks');
    }
    
    const sendQueryBtn = elements.sendQuery;
    if (sendQueryBtn) {
        console.log('✅ Send query button ready for clicks');
    }
}

// Handle image loading errors
function handleImageErrors() {
    // Wait for DOM to be fully loaded
    setTimeout(() => {
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            img.addEventListener('error', function() {
                this.style.display = 'none';
                
                // Create emoji fallback based on alt text
                const fallback = document.createElement('div');
                fallback.style.cssText = `
                    width: ${this.width || 180}px;
                    height: ${this.height || 130}px;
                    background: linear-gradient(135deg, #11a754, #0e8e45);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 14px;
                    font-size: 3rem;
                    color: white;
                    margin: ${this.style.margin || 'auto'};
                `;
                
                // Set emoji based on alt text
                if (this.alt.includes('PM-Kisan') || this.alt.includes('Income')) {
                    fallback.innerHTML = '💰';
                } else if (this.alt.includes('Insurance') || this.alt.includes('Crop')) {
                    fallback.innerHTML = '🛡️';
                } else if (this.alt.includes('Soil') || this.alt.includes('Health')) {
                    fallback.innerHTML = '🌱';
                } else if (this.alt.includes('Animal') || this.alt.includes('Vet')) {
                    fallback.innerHTML = '🐄';
                } else {
                    fallback.innerHTML = '🌾'; // Default farm emoji
                }
                
                // Replace the broken image
                this.parentNode.insertBefore(fallback, this);
            });
            
            // Trigger error handler if image is already broken
            if (!img.complete || img.naturalHeight === 0) {
                img.dispatchEvent(new Event('error'));
            }
        });
    }, 1000);
}

// Add animal care section icons
function addAnimalCareIcons() {
    // Add floating animal icons to animal section
    const animalSection = document.getElementById('animal');
    if (animalSection) {
        const iconContainer = document.createElement('div');
        iconContainer.style.cssText = `
            position: absolute;
            top: 20px;
            right: 20px;
            font-size: 2rem;
            opacity: 0.3;
            pointer-events: none;
            z-index: 2;
        `;
        iconContainer.innerHTML = '🐄 🐷 🐔 🐐 🐶';
        animalSection.appendChild(iconContainer);
    }
}

// Add top margin to body to account for fixed navbar
function addTopMarginToBody() {
    document.body.style.marginTop = '60px';
}

// Navigation functionality
function setupNavigation() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav.navbar a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Scroll to section helper function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Voice Recognition Setup
function setupVoiceRecognition() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-IN';
        
        recognition.onstart = function() {
            isRecording = true;
            updateVoiceStatus('Listening...');
        };
        
        recognition.onresult = async function(event) {
            const transcript = event.results[0][0].transcript;
            document.getElementById('textQuery').value = transcript;
            updateVoiceStatus('Voice captured: ' + transcript);
            
            // Show loading state
            document.getElementById('assistantText').textContent = "🔄 Processing your voice query...";
            
            // Use backend API for response
            const response = await getSmartQueryResponse(transcript);
            document.getElementById('assistantText').textContent = response;
        };
        
        recognition.onerror = function(event) {
            updateVoiceStatus('Error: ' + event.error);
            isRecording = false;
        };
        
        recognition.onend = function() {
            isRecording = false;
            updateVoiceStatus('Voice recording stopped');
        };
    } else {
        updateVoiceStatus('Voice recognition not supported');
    }
}

// Update voice status
function updateVoiceStatus(message) {
    const statusElement = document.getElementById('voiceStatus');
    if (statusElement) {
        statusElement.textContent = 'Voice status: ' + message;
    }
}

// Toggle voice recording function (MISSING FUNCTION)
function toggleVoiceRecording() {
    if (!recognition) {
        updateVoiceStatus('Voice recognition not available');
        return;
    }
    
    if (isRecording) {
        recognition.stop();
        updateVoiceStatus('Stopping voice recording...');
        const startBtn = document.getElementById('startVoice');
        if (startBtn) {
            startBtn.textContent = '🎤 Start Voice';
            startBtn.style.background = '#11a754';
        }
    } else {
        try {
            const voiceLang = document.getElementById('voiceLang');
            if (voiceLang) {
                recognition.lang = voiceLang.value || 'en-IN';
            }
            recognition.start();
            updateVoiceStatus('Starting voice recognition...');
            const startBtn = document.getElementById('startVoice');
            if (startBtn) {
                startBtn.textContent = '⏹ Stop Recording';
                startBtn.style.background = '#e74c3c';
            }
        } catch (error) {
            updateVoiceStatus('Failed to start: ' + error.message);
        }
    }
}

// Setup Event Listeners
function setupEventListeners() {
    console.log('🔧 Setting up event listeners...');
    
    // Voice recording button
    const startVoiceBtn = document.getElementById('startVoice');
    if (startVoiceBtn) {
        console.log('✅ Voice button found, adding listener');
        startVoiceBtn.addEventListener('click', function() {
            console.log('🎤 Voice button clicked!');
            toggleVoiceRecording();
        });
        // Test button immediately
        startVoiceBtn.style.cursor = 'pointer';
        startVoiceBtn.style.border = '2px solid #11a754';
    } else {
        console.error('❌ Voice button NOT found!');
    }
    
    // Send query button
    const sendQueryBtn = document.getElementById('sendQuery');
    if (sendQueryBtn) {
        console.log('✅ Send query button found, adding listener');
        sendQueryBtn.addEventListener('click', function() {
            console.log('📤 Send query button clicked!');
            handleTextQuery();
        });
        // Test button immediately
        sendQueryBtn.style.cursor = 'pointer';
        sendQueryBtn.style.border = '2px solid #11a754';
    } else {
        console.error('❌ Send query button NOT found!');
    }
    
    // Text query input - Enter key support
    const textQueryInput = document.getElementById('textQuery');
    if (textQueryInput) {
        console.log('✅ Text input found, adding listener');
        textQueryInput.addEventListener('keypress', function(e) {
            console.log('⌨️ Key pressed:', e.key);
            if (e.key === 'Enter') {
                console.log('↩️ Enter key pressed, sending query');
                handleTextQuery();
            }
        });
        // Test input immediately
        textQueryInput.style.border = '2px solid #11a754';
        textQueryInput.placeholder = '✅ Ready - Type your farming question here...';
    } else {
        console.error('❌ Text input NOT found!');
    }
    
    // Image input
    const imageInput = document.getElementById('imageInput');
    if (imageInput) {
        console.log('✅ Image input found, adding listener');
        imageInput.addEventListener('change', function() {
            console.log('🖼️ Image input changed!');
            handleImageUpload(event);
        });
        // Test input immediately
        imageInput.style.border = '2px solid #11a754';
    } else {
        console.error('❌ Image input NOT found!');
    }
    
    // Weather refresh button
    const refreshWeatherBtn = document.getElementById('refreshWeather');
    if (refreshWeatherBtn) {
        console.log('✅ Weather refresh button found');
        refreshWeatherBtn.addEventListener('click', loadWeatherData);
    } else {
        console.error('❌ Weather refresh button NOT found!');
    }
    
    console.log('🔧 Event listeners setup complete!');
    
    // Add a test button to verify JavaScript is working
    addTestButton();
}

// Add a test button to verify JavaScript is working
function addTestButton() {
    const querySection = document.getElementById('query');
    if (querySection) {
        const testBtn = document.createElement('button');
        testBtn.innerHTML = '🧪 TEST - Click Me!';
        testBtn.style.cssText = `
            position: fixed;
            top: 10px;
            right: 10px;
            background: #ff6b6b;
            color: white;
            border: none;
            padding: 10px 15px;
            border-radius: 5px;
            cursor: pointer;
            font-weight: bold;
            z-index: 9999;
        `;
        testBtn.onclick = function() {
            alert('✅ JavaScript is working! Event listeners should be working too.');
            console.log('✅ Test button clicked - JavaScript is working!');
        };
        document.body.appendChild(testBtn);
        console.log('🧪 Test button added to verify JavaScript functionality');
    }
}

// Handle text query submission
async function handleTextQuery() {
    console.log('📤 handleTextQuery called!');
    
    const textQueryInput = document.getElementById('textQuery');
    const assistantText = document.getElementById('assistantText');
    
    console.log('Elements check:', {
        textQueryInput: !!textQueryInput,
        assistantText: !!assistantText
    });
    
    if (!textQueryInput || !assistantText) {
        console.error('❌ Text query elements not found');
        alert('❌ Error: Query elements not found!');
        return;
    }
    
    const query = textQueryInput.value.trim();
    console.log('📝 Query text:', query);
    
    if (!query) {
        const message = "❗ Please enter a question about farming, crops, animals, or agriculture.";
        assistantText.textContent = message;
        assistantText.style.color = '#e74c3c';
        console.log('⚠️ Empty query warning shown');
        return;
    }
    
    // Reset color and show loading
    assistantText.style.color = '#333';
    assistantText.textContent = "🔄 Processing your query... Please wait.";
    console.log('🔄 Processing query:', query);
    
    try {
        // Try backend API first
        const response = await getSmartQueryResponse(query);
        assistantText.textContent = response;
        assistantText.style.color = '#11a754';
        console.log('✅ Query processed successfully:', response);
        
    } catch (error) {
        console.error('❌ Query processing error:', error);
        assistantText.textContent = "❌ Error processing your query. Please try again.";
        assistantText.style.color = '#e74c3c';
    }
}

// Handle image upload and processing
function handleImageUpload(event) {
    const file = event.target.files[0];
    const imagePreview = document.getElementById('imagePreview');
    const assistantText = document.getElementById('assistantText');
    
    if (!file) {
        return;
    }
    
    // Validate file type
    if (!file.type.startsWith('image/')) {
        assistantText.textContent = "❌ Please select a valid image file (JPG, PNG, GIF, etc.)";
        assistantText.style.color = '#e74c3c';
        return;
    }
    
    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
        assistantText.textContent = "❌ Image too large. Please select an image smaller than 5MB.";
        assistantText.style.color = '#e74c3c';
        return;
    }
    
    const reader = new FileReader();
    
    reader.onload = function(e) {
        // Display image preview
        imagePreview.innerHTML = `
            <div style="margin: 10px 0;">
                <img src="${e.target.result}" alt="Uploaded Image" style="max-width: 200px; max-height: 200px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                <p style="margin: 5px 0; font-size: 12px; color: #666;">📸 Image uploaded: ${file.name}</p>
            </div>
        `;
        
        // Simulate image analysis
        assistantText.textContent = "🖼️ Image received! Analyzing crop/plant condition...";
        assistantText.style.color = '#f39c12';
        
        // Simulate processing delay
        setTimeout(() => {
            const imageAnalysisResults = [
                "🌾 Image Analysis Complete! Based on visual inspection: Check for proper watering, ensure adequate sunlight, and monitor for pest damage. Consider soil testing for nutrient deficiency.",
                "🍃 Plant condition analysis: The image shows vegetation that may benefit from balanced fertilization. Recommend NPK fertilizer application and regular monitoring.",
                "🌱 Crop analysis: Ensure proper irrigation schedule, check soil pH levels, and consider organic compost application for better growth.",
                "📸 Image processed: This appears to be agricultural content. For detailed analysis, consult with local agricultural extension officer."
            ];
            
            const randomResult = imageAnalysisResults[Math.floor(Math.random() * imageAnalysisResults.length)];
            assistantText.textContent = randomResult;
            assistantText.style.color = '#11a754';
        }, 2000);
    };
    
    reader.onerror = function() {
        assistantText.textContent = "❌ Error reading image file. Please try again.";
        assistantText.style.color = '#e74c3c';
    };
    
    reader.readAsDataURL(file);
}

// ===========================================
// CLEAN, SIMPLE CHATBOT SYSTEM
// ===========================================

// Farming knowledge database
const farmingKnowledge = {
  // Animal health and care
  'sick cow': 'For sick cattle: Check temperature (normal 101.5°F), isolate animal, provide clean water, check for fever/loss of appetite, and contact veterinarian immediately.',
  'sick chicken': 'For sick poultry: Isolate bird, keep warm, provide electrolyte solution, monitor breathing, check for discharge from eyes/nose, contact poultry specialist.',
  'sick goat': 'For sick goats: Monitor temperature, check for diarrhea/bloating, ensure adequate water, isolate if contagious, contact livestock veterinarian.',
  'cow not eating': 'Loss of appetite in cattle may indicate illness, dental problems, or poor feed quality. Check temperature, examine mouth, ensure fresh water, consult vet if persists.',
  
  // Crop and fertilizer
  'fertilizer': 'Best fertilizers by crop: Wheat (NPK 120:60:40), Rice (NPK 100:50:50), Corn (NPK 150:75:40). Apply in splits - 50% at sowing, 25% at tillering, 25% at flowering.',
  'organic fertilizer': 'Organic options: Compost (improves soil structure), vermicompost (rich in nutrients), green manure (nitrogen fixation), farmyard manure (balanced nutrition).',
  'nitrogen fertilizer': 'Nitrogen sources: Urea (46% N) - most common, Ammonium sulfate (21% N) - acidic soils, DAP (18% N) - also provides phosphorus.',
  
  // Irrigation and water management
  'irrigation': 'Optimal irrigation: Water early morning (6-8 AM) or evening (6-8 PM). Check soil moisture at 6-inch depth. Drip irrigation saves 40-60% water compared to flood irrigation.',
  'drip irrigation': 'Drip irrigation benefits: 90% water efficiency, reduced weed growth, precise nutrient delivery, suitable for all crops. Initial cost higher but saves long-term.',
  'water management': 'Water conservation: Mulching reduces evaporation, rainwater harvesting, soil moisture sensors, crop rotation with drought-resistant varieties.',
  
  // Pest and disease control
  'pest control': 'Integrated Pest Management (IPM): Use beneficial insects, neem oil spray, sticky traps, crop rotation. Chemical pesticides only when necessary.',
  'natural pest control': 'Organic pest control: Neem oil (aphids, whiteflies), diatomaceous earth (crawling insects), companion planting (marigolds), beneficial insects (ladybugs).',
  'fungus': 'Fungal diseases: Improve air circulation, avoid overhead watering, apply copper fungicide, remove infected plant parts, ensure proper spacing.',
  
  // Soil health
  'soil': 'Soil health basics: Test pH (ideal 6.0-7.5), add organic matter annually, practice crop rotation, avoid over-tillage, maintain soil cover.',
  'soil ph': 'pH management: Acidic soil (add lime), alkaline soil (add sulfur/organic matter). Most crops prefer slightly acidic to neutral pH.',
  'compost': 'Composting: Mix green materials (kitchen scraps) with brown materials (dry leaves) in 3:1 ratio. Turn weekly, ready in 3-6 months.',
  
  // General farming
  'crop rotation': 'Crop rotation benefits: Breaks pest cycles, improves soil fertility, reduces disease pressure. Example: Legumes → Cereals → Root crops → Fallow.',
  'planting': 'Planting tips: Choose right season, prepare seedbed properly, maintain proper spacing, ensure adequate moisture, use quality seeds.',
  'harvest': 'Harvesting: Monitor maturity indicators, harvest at right time, use proper tools, handle carefully to reduce losses, store in dry conditions.'
};

// Ask farming question function
function askFarmQuestion() {
  const input = document.getElementById('farmQuestion');
  const question = input.value.trim();
  
  if (!question) {
    addChatMessage('Please ask a question about farming, animals, or crops.', 'bot');
    return;
  }
  
  // Add user message
  addChatMessage(question, 'user');
  
  // Clear input
  input.value = '';
  
  // Show typing indicator
  setTimeout(() => {
    const response = getFarmingResponse(question.toLowerCase());
    addChatMessage(response, 'bot');
  }, 800);
}

// Quick ask function
function quickAsk(question) {
  document.getElementById('farmQuestion').value = question;
  askFarmQuestion();
}

// Add message to chat
function addChatMessage(message, type) {
  const chatMessages = document.getElementById('chatMessages');
  
  const messageDiv = document.createElement('div');
  messageDiv.className = type + '-message';
  
  const contentDiv = document.createElement('div');
  contentDiv.className = 'message-content';
  contentDiv.textContent = message;
  
  messageDiv.appendChild(contentDiv);
  chatMessages.appendChild(messageDiv);
  
  // Scroll to bottom
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Get farming response
function getFarmingResponse(question) {
  // Check for exact or partial matches in knowledge base
  for (const [key, answer] of Object.entries(farmingKnowledge)) {
    if (question.includes(key)) {
      return answer;
    }
  }
  
  // Check for general categories
  if (question.includes('animal') || question.includes('livestock') || question.includes('cattle')) {
    return 'For animal care: Provide clean water, balanced nutrition, proper shelter, regular health checks. Monitor for signs of illness like loss of appetite, fever, or unusual behavior.';
  }
  
  if (question.includes('crop') || question.includes('plant') || question.includes('grow')) {
    return 'For crop management: Use quality seeds, prepare soil properly, maintain proper spacing, provide adequate water and nutrients. Monitor for pests and diseases regularly.';
  }
  
  if (question.includes('weather') || question.includes('rain') || question.includes('drought')) {
    return 'Weather management: Plan planting according to season, use weather forecasts for irrigation, protect crops from extreme weather, consider drought-resistant varieties.';
  }
  
  if (question.includes('market') || question.includes('price') || question.includes('sell')) {
    return 'Marketing tips: Research market prices, maintain quality standards, develop direct marketing channels, consider value-addition, plan harvest timing for better prices.';
  }
  
  // Default response
  return 'I can help with farming questions about: \n• Animal health and care \n• Crop management \n• Fertilizers and soil \n• Irrigation and water \n• Pest control \n• General farming practices \n\nPlease ask a specific question!';
}

// Enter key support for chat
document.addEventListener('DOMContentLoaded', function() {
  const input = document.getElementById('farmQuestion');
  if (input) {
    input.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        askFarmQuestion();
      }
    });
  }
});



// Load weather data
function loadWeatherData() {
    console.log('🌦️ Loading weather data...');
    
    const locationElement = document.getElementById('location');
    const weatherElement = document.getElementById('weather');
    const tipsElement = document.getElementById('irrigationTips');
    
    console.log('Elements check:', {
        location: !!locationElement,
        weather: !!weatherElement,
        tips: !!tipsElement
    });
    
    // Check if all required elements exist
    if (!locationElement || !weatherElement || !tipsElement) {
        console.error('❌ Required weather elements not found!');
        
        // Try to find them by trying different selectors
        setTimeout(() => {
            console.log('🔄 Retrying weather elements search...');
            loadWeatherData();
        }, 2000);
        return;
    }
    
    // Set initial status
    locationElement.textContent = '📍 Testing backend connection...';
    weatherElement.innerHTML = '🔄 Initializing weather system...';
    tipsElement.innerHTML = '<li>⏳ Preparing irrigation analysis...</li>';
    
    // Test backend connectivity first
    console.log('🔍 Testing backend connection...');
    testBackendConnection().then(isConnected => {
        if (!isConnected) {
            console.log('⚠️ Backend not available, showing offline mode');
            showOfflineMode();
            return;
        }
        
        console.log('✅ Backend connected, proceeding with location detection');
        // Try to get location with improved error handling
        getLocationAndWeather();
    }).catch(error => {
        console.error('❌ Backend test failed:', error);
        showOfflineMode();
    });
}

// Test backend connection
async function testBackendConnection() {
    try {
        console.log('🔍 Testing backend connection...');
        const response = await fetch('http://localhost:3000/test', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        if (response.ok) {
            const data = await response.json();
            console.log('✅ Backend connected:', data.message);
            return true;
        } else {
            console.log('❌ Backend responded with error:', response.status);
            return false;
        }
    } catch (error) {
        console.log('❌ Backend connection failed:', error.message);
        return false;
    }
}

// Show offline mode
function showOfflineMode() {
    const locationElement = document.getElementById('location');
    const weatherElement = document.getElementById('weather');
    const tipsElement = document.getElementById('irrigationTips');
    
    locationElement.textContent = '📍 Offline Mode - Location unavailable';
    
    // Generate random weather data for demo
    const weatherData = {
        temperature: Math.floor(Math.random() * 20) + 20,
        humidity: Math.floor(Math.random() * 40) + 40,
        condition: ['Sunny', 'Partly Cloudy', 'Cloudy'][Math.floor(Math.random() * 3)]
    };
    
    weatherElement.innerHTML = `
        🌡️ Temperature: ${weatherData.temperature}°C<br>
        💧 Humidity: ${weatherData.humidity}%<br>
        ☀️ Condition: ${weatherData.condition}<br>
        ⚠️ <strong>Offline Mode</strong> - Backend unavailable<br>
        💡 Start backend server: <code>node server.js</code>
    `;
    
    const tips = generateIrrigationTips(weatherData);
    tipsElement.innerHTML = tips.map(tip => `<li>${tip}</li>`).join('');
}

// Get location and weather with improved error handling
function getLocationAndWeather() {
    const locationElement = document.getElementById('location');
    const weatherElement = document.getElementById('weather');
    const tipsElement = document.getElementById('irrigationTips');
    
    if (!navigator.geolocation) {
        console.log('❌ Geolocation not supported');
        useDefaultLocation();
        return;
    }
    
    console.log('📍 Requesting geolocation...');
    locationElement.textContent = '📍 Requesting location permission...';
    
    const options = {
        enableHighAccuracy: false,
        timeout: 15000, // 15 seconds
        maximumAge: 300000 // 5 minutes
    };
    
    navigator.geolocation.getCurrentPosition(
        async function(position) {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            
            console.log(`📍 Location obtained: ${lat}, ${lon}`);
            locationElement.textContent = `📍 Location: ${lat.toFixed(2)}, ${lon.toFixed(2)}`;
            
            await fetchWeatherFromBackend(lat, lon);
        },
        function(error) {
            console.error('❌ Geolocation error:', error);
            let errorMessage = '';
            
            switch(error.code) {
                case error.PERMISSION_DENIED:
                    errorMessage = '📍 Location access denied by user';
                    break;
                case error.POSITION_UNAVAILABLE:
                    errorMessage = '📍 Location information unavailable';
                    break;
                case error.TIMEOUT:
                    errorMessage = '📍 Location request timed out';
                    break;
                default:
                    errorMessage = '📍 Unknown location error';
                    break;
            }
            
            locationElement.textContent = errorMessage;
            
            // Use default location for demo
            useDefaultLocation();
        },
        options
    );
}

// Use default location when geolocation fails
async function useDefaultLocation() {
    console.log('📍 Using default location (Delhi, India)');
    const defaultLat = 28.6139;
    const defaultLon = 77.2090;
    
    const locationElement = document.getElementById('location');
    locationElement.textContent = `📍 Using default location: Delhi, India`;
    
    await fetchWeatherFromBackend(defaultLat, defaultLon);
}

// Fetch weather from backend
async function fetchWeatherFromBackend(lat, lon) {
    const weatherElement = document.getElementById('weather');
    const tipsElement = document.getElementById('irrigationTips');
    
    try {
        console.log('🔄 Calling backend weather API...');
        weatherElement.innerHTML = '🔄 Fetching weather data...';
        
        const weatherResponse = await getWeatherData(lat, lon);
        console.log('🌦️ Weather response:', weatherResponse);
        
        if (weatherResponse && weatherResponse.status === 'success') {
            const weatherData = weatherResponse.data;
            
            weatherElement.innerHTML = `
                🌡️ Temperature: ${weatherData.temperature}°C<br>
                💧 Humidity: ${weatherData.humidity}%<br>
                ☀️ Condition: ${weatherData.condition}<br>
                💨 Wind Speed: ${weatherData.windSpeed} km/h<br>
                🔄 Updated: ${new Date(weatherData.timestamp).toLocaleTimeString()}<br>
                ✅ <strong>Backend Connected</strong>
            `;
            
            // Get irrigation tips from backend
            await fetchIrrigationTips(weatherData);
            
        } else {
            throw new Error('Weather API returned invalid response');
        }
    } catch (error) {
        console.error('❌ Weather API error:', error);
        
        // Fallback to simulated data
        const weatherData = {
            temperature: Math.floor(Math.random() * 20) + 20,
            humidity: Math.floor(Math.random() * 40) + 40,
            condition: ['Sunny', 'Partly Cloudy', 'Cloudy'][Math.floor(Math.random() * 3)]
        };
        
        weatherElement.innerHTML = `
            🌡️ Temperature: ${weatherData.temperature}°C<br>
            💧 Humidity: ${weatherData.humidity}%<br>
            ☀️ Condition: ${weatherData.condition}<br>
            ⚠️ <strong>Fallback Mode</strong> - Using simulated data<br>
            🔄 Error: ${error.message}
        `;
        
        const tips = generateIrrigationTips(weatherData);
        tipsElement.innerHTML = tips.map(tip => `<li>${tip}</li>`).join('');
    }
}

// Fetch irrigation tips from backend
async function fetchIrrigationTips(weatherData) {
    const tipsElement = document.getElementById('irrigationTips');
    
    try {
        console.log('🌱 Getting irrigation tips...');
        tipsElement.innerHTML = '<li>🔄 Fetching irrigation advice...</li>';
        
        const tipsResponse = await fetch(`http://localhost:3000/api/irrigation-tips?temperature=${weatherData.temperature}&humidity=${weatherData.humidity}&condition=${weatherData.condition}`);
        const tipsData = await tipsResponse.json();
        
        if (tipsData.status === 'success') {
            console.log('✅ Irrigation tips received from backend');
            tipsElement.innerHTML = tipsData.tips.map(tip => `<li>${tip}</li>`).join('');
        } else {
            throw new Error('Tips API failed');
        }
    } catch (tipsError) {
        console.log('⚠️ Using fallback irrigation tips:', tipsError.message);
        const tips = generateIrrigationTips(weatherData);
        tipsElement.innerHTML = tips.map(tip => `<li>${tip}</li>`).join('');
    }
}

// Generate irrigation tips based on weather
function generateIrrigationTips(weatherData) {
    const tips = [];
    
    if (weatherData.temperature > 30) {
        tips.push('🌡️ High temperature detected - increase irrigation frequency');
        tips.push('💧 Consider early morning or evening watering to reduce evaporation');
    } else if (weatherData.temperature < 15) {
        tips.push('🌡️ Cool weather - reduce watering frequency');
    }
    
    if (weatherData.humidity < 50) {
        tips.push('💨 Low humidity - plants may need extra water');
    } else if (weatherData.humidity > 80) {
        tips.push('💧 High humidity - monitor for fungal diseases');
    }
    
    if (weatherData.condition === 'Sunny') {
        tips.push('☀️ Sunny conditions - monitor soil moisture closely');
    } else if (weatherData.condition === 'Cloudy') {
        tips.push('☁️ Cloudy weather - reduce irrigation as needed');
    } else if (weatherData.condition === 'Rainy') {
        tips.push('🌧️ Rainy conditions - avoid overwatering');
    }
    
    tips.push('📊 Check soil moisture before watering');
    tips.push('🕐 Best irrigation times: 6-8 AM and 6-8 PM');
    tips.push('🌱 Consider drip irrigation for water efficiency');
    
    return tips;
}

// E-commerce functions
function calculateProfitLoss() {
    const costPrice = parseFloat(document.getElementById('costPrice').value) || 0;
    const sellingPrice = parseFloat(document.getElementById('sellingPrice').value) || 0;
    const quantity = parseFloat(document.getElementById('quantity').value) || 0;
    
    const totalCost = costPrice * quantity;
    const totalRevenue = sellingPrice * quantity;
    const profitLoss = totalRevenue - totalCost;
    const profitMargin = totalCost > 0 ? ((profitLoss / totalCost) * 100).toFixed(2) : 0;
    
    const resultDiv = document.getElementById('profitLossResult');
    const isProfit = profitLoss >= 0;
    
    resultDiv.innerHTML = `
        <h4>${isProfit ? '💰 Profit' : '📉 Loss'}: ₹${Math.abs(profitLoss).toFixed(2)}</h4>
        <p>Total Cost: ₹${totalCost.toFixed(2)}</p>
        <p>Total Revenue: ₹${totalRevenue.toFixed(2)}</p>
        <p>Profit Margin: ${profitMargin}%</p>
    `;
    
    resultDiv.style.color = isProfit ? '#00b894' : '#e74c3c';
}

// Product management
function addProduct() {
    const name = document.getElementById('productName').value;
    const price = document.getElementById('productPrice').value;
    const qty = document.getElementById('productQty').value;
    
    if (name && price && qty) {
        const productList = document.getElementById('productList');
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div>
                <strong>${name}</strong><br>
                Price: ₹${price} | Qty: ${qty}
            </div>
            <button onclick="removeProduct(this)">Remove</button>
        `;
        
        productList.appendChild(productCard);
        
        // Clear form
        document.getElementById('productName').value = '';
        document.getElementById('productPrice').value = '';
        document.getElementById('productQty').value = '';
    }
}

function removeProduct(button) {
    button.parentElement.remove();
}

// Negotiation functions
function startNegotiation() {
    const chatDiv = document.getElementById('negotiationChat');
    chatDiv.style.display = 'block';
}

function sendMessage() {
    const chatBox = document.getElementById('chatBox');
    const chatHistory = document.getElementById('chatHistory');
    const message = chatBox.value.trim();
    
    if (message) {
        chatHistory.innerHTML += `<p><strong>You:</strong> ${message}</p>`;
        chatBox.value = '';
        
        // Simulate response
        setTimeout(() => {
            const responses = [
                "Thank you for your message. Let me check the current market rates.",
                "That's a fair point. What quantity are you looking for?",
                "I can offer a better price for bulk orders.",
                "Let me discuss with my team and get back to you."
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];
            chatHistory.innerHTML += `<p><strong>Seller:</strong> ${randomResponse}</p>`;
            chatHistory.scrollTop = chatHistory.scrollHeight;
        }, 1000);
    }
}

// Debug function to test weather connection
function testWeatherConnection() {
    console.log('🔍 MANUAL DEBUG TEST');
    alert('🔍 Starting manual test...');
    forceLoadWeatherNow();
}

// Test animal care API function
function testAnimalCareAPI() {
    console.log('🔍 Testing Animal Care API...');
    
    const testQuery = 'my cow is sick';
    const testType = 'livestock';
    
    fetch('http://localhost:3000/api/animal-care', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ query: testQuery, animalType: testType })
    })
    .then(response => {
        console.log('📊 Response status:', response.status);
        return response.json();
    })
    .then(data => {
        console.log('✅ Animal Care API Response:', data);
        alert('✅ API Test Success: ' + data.advice);
    })
    .catch(error => {
        console.error('❌ Animal Care API Error:', error);
        alert('❌ API Test Failed: ' + error.message);
    });
}

// Scheme redirect functions with user feedback and fallback URLs
function redirectToScheme(url, schemeName) {
    console.log(`🔗 Redirecting to ${schemeName}: ${url}`);
    
    // Show loading feedback
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #11a754;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        z-index: 1000;
        font-weight: bold;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    `;
    notification.innerHTML = `🔗 Opening ${schemeName}...`;
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
    
    // Open the URL
    window.open(url, '_blank');
}

// PM-Kisan specific function with multiple fallback URLs
function openPMKisan() {
    const pmKisanUrls = [
        'https://pmkisan.gov.in/homenew.aspx',
        'https://pmkisan.gov.in/',
        'https://pmkisan.nic.in/',
        'https://ekyc.pmkisan.gov.in/'
    ];
    
    // Show user-friendly message
    const message = `🌾 Opening PM-Kisan Portal...

💰 Benefits: ₹6,000/year in 3 installments
📝 For small & marginal farmers

🔗 Opening: pmkisan.gov.in`;
    
    alert(message);
    
    // Open the main URL you specified
    window.open(pmKisanUrls[0], '_blank');
    
    console.log('🔗 PM-Kisan URL opened:', pmKisanUrls[0]);
}