// ========================================
// Global State & Configuration
// ========================================
const APP_STATE = {
    currentLanguage: 'en',
    userProgress: {
        telemedicine: 0,
        prescription: 0,
        'health-records': 0,
        wearables: 0,
        appointments: 0,
        misinformation: 0
    },
    assessmentAnswers: [],
    assessmentScore: 0
};

// Health Literacy Assessment Questions
const ASSESSMENT_QUESTIONS = [
    {
        question: "Have you ever used a telemedicine app or online doctor consultation?",
        questionHi: "क्या आपने कभी टेलीमेडिसिन ऐप या ऑनलाइन डॉक्टर परामर्श का उपयोग किया है?",
        options: ["Yes, many times", "Yes, once or twice", "No, but I'd like to learn", "No, and I don't know how"],
        optionsHi: ["हां, कई बार", "हां, एक या दो बार", "नहीं, लेकिन मैं सीखना चाहूंगा", "नहीं, और मुझे नहीं पता कैसे"],
        points: [3, 2, 1, 0]
    },
    {
        question: "How comfortable are you with reading and understanding e-prescriptions?",
        questionHi: "ई-प्रिस्क्रिप्शन को पढ़ने और समझने में आप कितने सहज हैं?",
        options: ["Very comfortable", "Somewhat comfortable", "Not very comfortable", "Not comfortable at all"],
        optionsHi: ["बहुत सहज", "कुछ हद तक सहज", "बहुत सहज नहीं", "बिल्कुल भी सहज नहीं"],
        points: [3, 2, 1, 0]
    },
    {
        question: "Do you know how to access your digital health records (like ABHA/Ayushman Bharat)?",
        questionHi: "क्या आप जानते हैं कि अपने डिजिटल स्वास्थ्य रिकॉर्ड (जैसे ABHA/आयुष्मान भारत) तक कैसे पहुंचें?",
        options: ["Yes, I use them regularly", "Yes, but I rarely use them", "I've heard about them", "No, I don't know about them"],
        optionsHi: ["हां, मैं नियमित रूप से उनका उपयोग करता हूं", "हां, लेकिन मैं शायद ही कभी उनका उपयोग करता हूं", "मैंने उनके बारे में सुना है", "नहीं, मुझे उनके बारे में नहीं पता"],
        points: [3, 2, 1, 0]
    },
    {
        question: "Can you identify health misinformation on social media or WhatsApp?",
        questionHi: "क्या आप सोशल मीडिया या व्हाट्सएप पर स्वास्थ्य गलत सूचना की पहचान कर सकते हैं?",
        options: ["Yes, easily", "Sometimes", "Rarely", "No, it's difficult"],
        optionsHi: ["हां, आसानी से", "कभी-कभी", "शायद ही कभी", "नहीं, यह मुश्किल है"],
        points: [3, 2, 1, 0]
    },
    {
        question: "How often do you book doctor appointments online?",
        questionHi: "आप कितनी बार ऑनलाइन डॉक्टर की अपॉइंटमेंट बुक करते हैं?",
        options: ["Regularly", "Occasionally", "Rarely", "Never"],
        optionsHi: ["नियमित रूप से", "कभी-कभी", "शायद ही कभी", "कभी नहीं"],
        points: [3, 2, 1, 0]
    }
];

// Symptom Awareness Data
const SYMPTOM_AWARENESS = {
    emergency: {
        title: "Emergency Warning Signs",
        titleHi: "आपातकालीन चेतावनी संकेत",
        symptoms: [
            "Chest pain or pressure",
            "Difficulty breathing",
            "Severe bleeding",
            "Loss of consciousness",
            "Severe headache with vision changes"
        ],
        symptomsHi: [
            "छाती में दर्द या दबाव",
            "सांस लेने में कठिनाई",
            "गंभीर रक्तस्राव",
            "बेहोशी",
            "दृष्टि परिवर्तन के साथ गंभीर सिरदर्द"
        ],
        action: "Call emergency services immediately (108/102) or go to the nearest hospital.",
        actionHi: "तुरंत आपातकालीन सेवाओं (108/102) को कॉल करें या निकटतम अस्पताल जाएं।"
    },
    consultDoctor: {
        title: "Consult a Doctor Soon",
        titleHi: "जल्द डॉक्टर से परामर्श करें",
        symptoms: [
            "Persistent fever (3+ days)",
            "Unexplained weight loss",
            "Persistent cough",
            "Changes in bowel habits",
            "Unusual fatigue"
        ],
        symptomsHi: [
            "लगातार बुखार (3+ दिन)",
            "अस्पष्ट वजन घटाना",
            "लगातार खांसी",
            "आंत्र की आदतों में परिवर्तन",
            "असामान्य थकान"
        ],
        action: "Schedule an appointment with a healthcare provider within a few days.",
        actionHi: "कुछ दिनों के भीतर स्वास्थ्य सेवा प्रदाता के साथ अपॉइंटमेंट शेड्यूल करें।"
    },
    selfCare: {
        title: "Self-Care & Monitor",
        titleHi: "स्व-देखभाल और निगरानी",
        symptoms: [
            "Mild cold or flu symptoms",
            "Minor headache",
            "Mild digestive upset",
            "Muscle soreness from exercise"
        ],
        symptomsHi: [
            "हल्के सर्दी या फ्लू के लक्षण",
            "मामूली सिरदर्द",
            "हल्की पाचन समस्या",
            "व्यायाम से मांसपेशियों में दर्द"
        ],
        action: "Rest, hydrate, and monitor symptoms. Consult a doctor if symptoms worsen or persist.",
        actionHi: "आराम करें, हाइड्रेट करें और लक्षणों की निगरानी करें। यदि लक्षण बिगड़ते हैं या बने रहते हैं तो डॉक्टर से परामर्श करें।"
    }
};

// Module Content
const MODULE_CONTENT = {
    telemedicine: {
        title: "Using Telemedicine Services",
        titleHi: "टेलीमेडिसिन सेवाओं का उपयोग",
        steps: [
            "Download a trusted telemedicine app (Practo, 1mg, Apollo 24/7)",
            "Create an account with your basic details",
            "Search for a doctor by specialty or symptom",
            "Choose a convenient appointment time",
            "Join the video consultation at the scheduled time",
            "Share medical reports if needed during the call",
            "Receive your e-prescription after consultation"
        ],
        stepsHi: [
            "एक विश्वसनीय टेलीमेडिसिन ऐप डाउनलोड करें (Practo, 1mg, Apollo 24/7)",
            "अपने बुनियादी विवरणों के साथ एक खाता बनाएं",
            "विशेषता या लक्षण द्वारा डॉक्टर खोजें",
            "एक सुविधाजनक अपॉइंटमेंट समय चुनें",
            "निर्धारित समय पर वीडियो परामर्श में शामिल हों",
            "कॉल के दौरान आवश्यकतानुसार चिकित्सा रिपोर्ट साझा करें",
            "परामर्श के बाद अपना ई-प्रिस्क्रिप्शन प्राप्त करें"
        ]
    },
    prescription: {
        title: "Understanding E-Prescriptions",
        titleHi: "ई-प्रिस्क्रिप्शन को समझना",
        steps: [
            "Verify the doctor's name and credentials on the prescription",
            "Check the date and validity period",
            "Identify your name and basic details",
            "Look for medicine names, dosage, and frequency",
            "Note any special instructions (before/after food, etc.)",
            "Check for doctor's digital signature or QR code",
            "Save or print the prescription for pharmacy use"
        ],
        stepsHi: [
            "प्रिस्क्रिप्शन पर डॉक्टर के नाम और प्रमाण पत्र सत्यापित करें",
            "तारीख और वैधता अवधि की जांच करें",
            "अपना नाम और बुनियादी विवरण पहचानें",
            "दवा के नाम, खुराक और आवृत्ति देखें",
            "किसी भी विशेष निर्देश को नोट करें (भोजन से पहले/बाद, आदि)",
            "डॉक्टर के डिजिटल हस्ताक्षर या QR कोड की जांच करें",
            "फार्मेसी उपयोग के लिए प्रिस्क्रिप्शन सहेजें या प्रिंट करें"
        ]
    },
    'health-records': {
        title: "Managing Digital Health Records",
        titleHi: "डिजिटल स्वास्थ्य रिकॉर्ड का प्रबंधन",
        steps: [
            "Create your ABHA (Ayushman Bharat Health Account) ID",
            "Link your ABHA with healthcare providers you visit",
            "Access your health records through ABHA mobile app",
            "View test reports, prescriptions, and medical history",
            "Share records securely with doctors when needed",
            "Keep your profile information updated",
            "Enable consent-based access for family members if needed"
        ],
        stepsHi: [
            "अपना ABHA (आयुष्मान भारत स्वास्थ्य खाता) ID बनाएं",
            "अपने ABHA को उन स्वास्थ्य सेवा प्रदाताओं से लिंक करें जिन पर आप जाते हैं",
            "ABHA मोबाइल ऐप के माध्यम से अपने स्वास्थ्य रिकॉर्ड तक पहुंचें",
            "परीक्षण रिपोर्ट, प्रिस्क्रिप्शन और चिकित्सा इतिहास देखें",
            "जरूरत पड़ने पर डॉक्टरों के साथ रिकॉर्ड सुरक्षित रूप से साझा करें",
            "अपनी प्रोफ़ाइल जानकारी को अद्यतन रखें",
            "यदि आवश्यक हो तो परिवार के सदस्यों के लिए सहमति-आधारित पहुंच सक्षम करें"
        ]
    }
};

// ========================================
// Language Toggle Functionality
// ========================================
function initLanguageToggle() {
    const langButtons = document.querySelectorAll('.lang-btn');
    
    langButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            setLanguage(lang);
            
            langButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

function setLanguage(lang) {
    APP_STATE.currentLanguage = lang;
    
    // Update all elements with language attributes
    document.querySelectorAll('[data-en]').forEach(element => {
        const attr = lang === 'en' ? 'data-en' : 'data-hi';
        element.textContent = element.getAttribute(attr);
    });
    
    // Update placeholders
    document.querySelectorAll('[data-en-placeholder]').forEach(element => {
        const attr = lang === 'en' ? 'data-en-placeholder' : 'data-hi-placeholder';
        element.placeholder = element.getAttribute(attr);
    });
}

// ========================================
// Navigation Functionality
// ========================================
function initNavigation() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    const navbar = document.getElementById('navbar');
    
    // Mobile menu toggle
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Smooth scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offset = 80;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = section.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// ========================================
// Assessment Tool
// ========================================
function openAssessment() {
    const modal = document.getElementById('assessmentModal');
    const content = document.getElementById('assessmentContent');
    
    APP_STATE.assessmentAnswers = [];
    APP_STATE.assessmentScore = 0;
    
    let html = '<div class="assessment-intro">';
    html += `<p>${APP_STATE.currentLanguage === 'en' ? 
        'Answer these questions to assess your current digital health literacy level and get personalized learning recommendations.' : 
        'अपने वर्तमान डिजिटल स्वास्थ्य साक्षरता स्तर का आकलन करने और व्यक्तिगत सीखने की सिफारिशें प्राप्त करने के लिए इन सवालों के जवाब दें।'}</p>`;
    html += '</div>';
    
    html += '<div class="assessment-questions">';
    ASSESSMENT_QUESTIONS.forEach((q, index) => {
        html += `<div class="assessment-question" id="question-${index}">`;
        html += `<h3>${index + 1}. ${APP_STATE.currentLanguage === 'en' ? q.question : q.questionHi}</h3>`;
        html += '<div class="assessment-options">';
        q.options.forEach((option, optIndex) => {
            const optionText = APP_STATE.currentLanguage === 'en' ? option : q.optionsHi[optIndex];
            html += `<button class="assessment-option" onclick="selectAnswer(${index}, ${optIndex})">${optionText}</button>`;
        });
        html += '</div>';
        html += '</div>';
    });
    html += '</div>';
    
    html += `<button class="btn btn-primary mt-2" onclick="submitAssessment()" id="submitAssessment" disabled>${APP_STATE.currentLanguage === 'en' ? 'Submit Assessment' : 'मूल्यांकन जमा करें'}</button>`;
    
    content.innerHTML = html;
    modal.style.display = 'block';
}

function selectAnswer(questionIndex, optionIndex) {
    const question = ASSESSMENT_QUESTIONS[questionIndex];
    APP_STATE.assessmentAnswers[questionIndex] = {
        questionIndex,
        optionIndex,
        points: question.points[optionIndex]
    };
    
    // Highlight selected option
    const questionDiv = document.getElementById(`question-${questionIndex}`);
    const options = questionDiv.querySelectorAll('.assessment-option');
    options.forEach((opt, idx) => {
        if (idx === optionIndex) {
            opt.style.background = 'var(--primary-blue)';
            opt.style.color = 'white';
        } else {
            opt.style.background = 'var(--gray-100)';
            opt.style.color = 'var(--gray-800)';
        }
    });
    
    // Enable submit button if all questions answered
    if (APP_STATE.assessmentAnswers.length === ASSESSMENT_QUESTIONS.length) {
        document.getElementById('submitAssessment').disabled = false;
    }
}

function submitAssessment() {
    APP_STATE.assessmentScore = APP_STATE.assessmentAnswers.reduce((sum, ans) => sum + ans.points, 0);
    const maxScore = ASSESSMENT_QUESTIONS.length * 3;
    const percentage = Math.round((APP_STATE.assessmentScore / maxScore) * 100);
    
    let level, levelHi, recommendation, recommendationHi, color;
    
    if (percentage >= 75) {
        level = 'Advanced';
        levelHi = 'उन्नत';
        recommendation = 'You have strong digital health literacy! Focus on advanced topics like health data privacy and AI-powered health tools.';
        recommendationHi = 'आपके पास मजबूत डिजिटल स्वास्थ्य साक्षरता है! स्वास्थ्य डेटा गोपनीयता और एआई-संचालित स्वास्थ्य उपकरणों जैसे उन्नत विषयों पर ध्यान दें।';
        color = 'var(--green)';
    } else if (percentage >= 50) {
        level = 'Intermediate';
        levelHi = 'मध्यवर्ती';
        recommendation = 'Good foundation! Continue with modules on health records management and wearable devices to advance your skills.';
        recommendationHi = 'अच्छी नींव! अपने कौशल को आगे बढ़ाने के लिए स्वास्थ्य रिकॉर्ड प्रबंधन और पहनने योग्य उपकरणों पर मॉड्यूल के साथ जारी रखें।';
        color = 'var(--yellow)';
    } else {
        level = 'Beginner';
        levelHi = 'शुरुआती';
        recommendation = 'Great start! Begin with basic modules on telemedicine and e-prescriptions to build your digital health skills.';
        recommendationHi = 'बढ़िया शुरुआत! अपने डिजिटल स्वास्थ्य कौशल बनाने के लिए टेलीमेडिसिन और ई-प्रिस्क्रिप्शन पर बुनियादी मॉड्यूल से शुरू करें।';
        color = 'var(--primary-blue)';
    }
    
    const content = document.getElementById('assessmentContent');
    const levelText = APP_STATE.currentLanguage === 'en' ? level : levelHi;
    const recText = APP_STATE.currentLanguage === 'en' ? recommendation : recommendationHi;
    
    content.innerHTML = `
        <div class="assessment-result">
            <div class="result-score" style="color: ${color}">
                <h3>${percentage}%</h3>
                <p>${APP_STATE.currentLanguage === 'en' ? 'Your Score' : 'आपका स्कोर'}</p>
            </div>
            <div class="result-level">
                <h3>${APP_STATE.currentLanguage === 'en' ? 'Level' : 'स्तर'}: ${levelText}</h3>
                <p>${recText}</p>
            </div>
            <button class="btn btn-primary mt-2" onclick="closeAssessment(); scrollToSection('learning');">
                ${APP_STATE.currentLanguage === 'en' ? 'Start Learning' : 'सीखना शुरू करें'}
            </button>
        </div>
    `;
}

function closeAssessment() {
    document.getElementById('assessmentModal').style.display = 'none';
}

// ========================================
// Symptom Awareness Checker
// ========================================
function openSymptomChecker() {
    const modal = document.getElementById('symptomModal');
    const content = document.getElementById('symptomContent');
    const lang = APP_STATE.currentLanguage;
    
    let html = '<div class="symptom-categories">';
    
    Object.keys(SYMPTOM_AWARENESS).forEach(category => {
        const data = SYMPTOM_AWARENESS[category];
        html += '<div class="symptom-category">';
        html += `<h3>${lang === 'en' ? data.title : data.titleHi}</h3>`;
        html += '<ul>';
        const symptoms = lang === 'en' ? data.symptoms : data.symptomsHi;
        symptoms.forEach(symptom => {
            html += `<li>${symptom}</li>`;
        });
        html += '</ul>';
        html += `<div class="symptom-action"><strong>${lang === 'en' ? 'What to do' : 'क्या करें'}:</strong> ${lang === 'en' ? data.action : data.actionHi}</div>`;
        html += '</div>';
    });
    
    html += '</div>';
    html += `<div class="symptom-disclaimer mt-2">⚠️ ${lang === 'en' ? 
        'Remember: This is educational information only. Always consult qualified healthcare professionals for medical advice and treatment.' : 
        'याद रखें: यह केवल शैक्षिक जानकारी है। चिकित्सा सलाह और उपचार के लिए हमेशा योग्य स्वास्थ्य पेशेवरों से परामर्श करें।'}</div>`;
    
    content.innerHTML = html;
    modal.style.display = 'block';
}

function closeSymptomChecker() {
    document.getElementById('symptomModal').style.display = 'none';
}

// ========================================
// Progress Tracker
// ========================================
function openProgressTracker() {
    const modal = document.getElementById('progressModal');
    const content = document.getElementById('progressContent');
    const lang = APP_STATE.currentLanguage;
    
    const totalProgress = Object.values(APP_STATE.userProgress).reduce((sum, val) => sum + val, 0);
    const averageProgress = Math.round(totalProgress / Object.keys(APP_STATE.userProgress).length);
    
    let html = '<div class="progress-overview">';
    html += `<div class="overall-progress">`;
    html += `<h3>${lang === 'en' ? 'Overall Progress' : 'समग्र प्रगति'}</h3>`;
    html += `<div class="progress-circle">${averageProgress}%</div>`;
    html += `</div>`;
    html += '</div>';
    
    html += '<div class="module-progress-list">';
    Object.keys(MODULE_CONTENT).forEach(moduleKey => {
        const module = MODULE_CONTENT[moduleKey];
        const progress = APP_STATE.userProgress[moduleKey] || 0;
        const title = lang === 'en' ? module.title : module.titleHi;
        
        html += `<div class="module-progress-item">`;
        html += `<div class="module-progress-info">`;
        html += `<h4>${title}</h4>`;
        html += `<span>${progress}% ${lang === 'en' ? 'Complete' : 'पूर्ण'}</span>`;
        html += `</div>`;
        html += `<div class="progress-bar">`;
        html += `<div class="progress-fill" style="width: ${progress}%"></div>`;
        html += `</div>`;
        html += `</div>`;
    });
    html += '</div>';
    
    html += `<button class="btn btn-primary mt-2" onclick="closeProgressTracker(); scrollToSection('learning');">
        ${lang === 'en' ? 'Continue Learning' : 'सीखना जारी रखें'}
    </button>`;
    
    content.innerHTML = html;
    modal.style.display = 'block';
}

function closeProgressTracker() {
    document.getElementById('progressModal').style.display = 'none';
}

// ========================================
// Module Management
// ========================================
function startModule(moduleKey) {
    const module = MODULE_CONTENT[moduleKey];
    if (!module) return;
    
    const lang = APP_STATE.currentLanguage;
    const title = lang === 'en' ? module.title : module.titleHi;
    const steps = lang === 'en' ? module.steps : module.stepsHi;
    
    let html = `<div class="module-detail">`;
    html += `<h2>${title}</h2>`;
    html += `<div class="module-steps">`;
    
    steps.forEach((step, index) => {
        html += `<div class="module-step">`;
        html += `<div class="step-number">${index + 1}</div>`;
        html += `<div class="step-content">${step}</div>`;
        html += `</div>`;
    });
    
    html += `</div>`;
    html += `<button class="btn btn-primary" onclick="completeModule('${moduleKey}')">
        ${lang === 'en' ? 'Mark as Complete' : 'पूर्ण के रूप में चिह्नित करें'}
    </button>`;
    html += `</div>`;
    
    // Create a temporary modal
    const tempModal = document.createElement('div');
    tempModal.className = 'modal';
    tempModal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="this.parentElement.parentElement.remove()">&times;</span>
            ${html}
        </div>
    `;
    document.body.appendChild(tempModal);
    tempModal.style.display = 'block';
}

function completeModule(moduleKey) {
    APP_STATE.userProgress[moduleKey] = 100;
    
    // Update UI
    const moduleCard = document.querySelector(`[data-module="${moduleKey}"]`);
    if (moduleCard) {
        const progressFill = moduleCard.querySelector('.progress-fill');
        const progressText = moduleCard.querySelector('.progress-text');
        const lang = APP_STATE.currentLanguage;
        
        progressFill.style.width = '100%';
        progressText.textContent = lang === 'en' ? 'Completed! ✓' : 'पूर्ण! ✓';
        progressText.style.color = 'var(--green)';
        progressText.style.fontWeight = '600';
    }
    
    // Close modal
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => modal.remove());
    
    // Show success message
    showNotification(
        APP_STATE.currentLanguage === 'en' ? 
        'Congratulations! You completed this module.' : 
        'बधाई हो! आपने यह मॉड्यूल पूरा किया।'
    );
}

// ========================================
// Module Search
// ========================================
function searchModules() {
    const searchTerm = document.getElementById('moduleSearch').value.toLowerCase();
    const moduleCards = document.querySelectorAll('.module-card');
    
    moduleCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const description = card.querySelector('p').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || description.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Add enter key support for search
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('moduleSearch');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchModules();
            }
        });
    }
});

// ========================================
// Contact Form
// ========================================
function initContactForm() {
    const form = document.getElementById('contactForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const organization = document.getElementById('organization').value;
        const interest = document.getElementById('interest').value;
        const message = document.getElementById('message').value;
        
        // Basic validation
        if (!name || !email || !message) {
            showNotification(
                APP_STATE.currentLanguage === 'en' ? 
                'Please fill in all required fields.' : 
                'कृपया सभी आवश्यक फ़ील्ड भरें।',
                'error'
            );
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification(
                APP_STATE.currentLanguage === 'en' ? 
                'Please enter a valid email address.' : 
                'कृपया एक वैध ईमेल पता दर्ज करें।',
                'error'
            );
            return;
        }
        
        // Simulate form submission
        showNotification(
            APP_STATE.currentLanguage === 'en' ? 
            'Thank you for your message! We will get back to you soon.' : 
            'आपके संदेश के लिए धन्यवाद! हम जल्द ही आपसे संपर्क करेंगे।',
            'success'
        );
        
        form.reset();
    });
}

// ========================================
// Notification System
// ========================================
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'var(--green)' : 'var(--red)'};
        color: white;
        padding: 1rem 2rem;
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-xl);
        z-index: 9999;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    .assessment-option {
        display: block;
        width: 100%;
        padding: 1rem;
        margin: 0.5rem 0;
        background: var(--gray-100);
        border: 2px solid transparent;
        border-radius: var(--radius-md);
        cursor: pointer;
        transition: var(--transition);
        text-align: left;
        font-size: 1rem;
    }
    
    .assessment-option:hover {
        background: var(--gray-200);
        border-color: var(--primary-blue);
    }
    
    .assessment-result {
        text-align: center;
        padding: 2rem;
    }
    
    .result-score h3 {
        font-size: 4rem;
        margin-bottom: 0.5rem;
    }
    
    .result-level {
        margin: 2rem 0;
        padding: 2rem;
        background: var(--gray-50);
        border-radius: var(--radius-lg);
    }
    
    .symptom-category {
        margin-bottom: 2rem;
        padding: 1.5rem;
        background: var(--gray-50);
        border-radius: var(--radius-lg);
        border-left: 4px solid var(--primary-blue);
    }
    
    .symptom-category h3 {
        color: var(--primary-blue);
        margin-bottom: 1rem;
    }
    
    .symptom-category ul {
        margin: 1rem 0;
        padding-left: 1.5rem;
    }
    
    .symptom-category li {
        margin: 0.5rem 0;
        line-height: 1.6;
    }
    
    .symptom-action {
        margin-top: 1rem;
        padding: 1rem;
        background: white;
        border-radius: var(--radius-md);
    }
    
    .symptom-disclaimer {
        padding: 1rem;
        background: var(--yellow);
        border-radius: var(--radius-md);
        font-weight: 500;
    }
    
    .progress-overview {
        text-align: center;
        margin-bottom: 2rem;
    }
    
    .progress-circle {
        width: 150px;
        height: 150px;
        margin: 1rem auto;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--primary-blue), var(--teal));
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 3rem;
        font-weight: 800;
        color: white;
        box-shadow: var(--shadow-xl);
    }
    
    .module-progress-item {
        margin-bottom: 1.5rem;
        padding: 1rem;
        background: var(--gray-50);
        border-radius: var(--radius-md);
    }
    
    .module-progress-info {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 0.5rem;
    }
    
    .module-detail {
        padding: 1rem;
    }
    
    .module-steps {
        margin: 2rem 0;
    }
    
    .module-step {
        display: flex;
        gap: 1rem;
        margin-bottom: 1.5rem;
        padding: 1rem;
        background: var(--gray-50);
        border-radius: var(--radius-lg);
    }
    
    .step-number {
        flex-shrink: 0;
        width: 40px;
        height: 40px;
        background: var(--primary-blue);
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        font-size: 1.25rem;
    }
    
    .step-content {
        flex: 1;
        line-height: 1.7;
    }
`;
document.head.appendChild(style);

// ========================================
// Initialization
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    initLanguageToggle();
    initNavigation();
    initContactForm();
    
    // Close modals when clicking outside
    window.onclick = (event) => {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = 'none';
        }
    };
    
    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe sections for scroll animations
    document.querySelectorAll('.section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});

// ========================================
// Console Welcome Message
// ========================================
console.log('%c🏥 Digital Health Literacy Toolkit', 'color: #0EA5E9; font-size: 24px; font-weight: bold;');
console.log('%cEmpowering communities through digital health education', 'color: #6B7280; font-size: 14px;');
console.log('%cHealth Hackathon 2026 Project', 'color: #14B8A6; font-size: 12px;');
// AI Knowledge Base for Health Literacy Platform
// Contains medical knowledge, responses, and intelligent matching logic

const AI_KNOWLEDGE = {
    // Medical Terms Dictionary
    medicalTerms: {
        'hypertension': {
            simple: 'High Blood Pressure',
            simpleHi: 'उच्च रक्तचाप (हाई ब्लड प्रेशर)',
            explanation: 'A condition where the force of blood against artery walls is too high. Normal BP is around 120/80.',
            explanationHi: 'एक स्थिति जहां धमनी की दीवारों के खिलाफ रक्त का बल बहुत अधिक होता है। सामान्य BP लगभग 120/80 होता है।',
            symptoms: ['Headaches', 'Dizziness', 'Chest pain'],
            symptomsHi: ['सिरदर्द', 'चक्कर आना', 'सीने में दर्द']
        },
        'diabetes': {
            simple: 'High Blood Sugar',
            simpleHi: 'उच्च रक्त शर्करा (डायबिटीज़)',
            explanation: 'A disease where your blood sugar (glucose) levels are too high. Body cannot properly use or produce insulin.',
            explanationHi: 'एक बीमारी जहां आपका रक्त शर्करा (ग्लूकोज) स्तर बहुत अधिक होता है। शरीर इंसुलिन का ठीक से उपयोग या उत्पादन नहीं कर सकता।',
            symptoms: ['Frequent urination', 'Increased thirst', 'Fatigue'],
            symptomsHi: ['बार-बार पेशाब आना', 'प्यास बढ़ना', 'थकान']
        },
        'anemia': {
            simple: 'Low Red Blood Cells',
            simpleHi: 'कम लाल रक्त कोशिकाएं (एनीमिया)',
            explanation: 'A condition where you lack enough healthy red blood cells to carry oxygen to body tissues.',
            explanationHi: 'एक स्थिति जहां आपके शरीर में ऑक्सीजन ले जाने के लिए पर्याप्त स्वस्थ लाल रक्त कोशिकाओं की कमी होती है।',
            symptoms: ['Weakness', 'Pale skin', 'Shortness of breath'],
            symptomsHi: ['कमजोरी', 'पीली त्वचा', 'सांस की तकलीफ']
        },
        'gastritis': {
            simple: 'Stomach Lining Inflammation',
            simpleHi: 'पेट की परत में सूजन (गैस्ट्र्राइटिस)',
            explanation: 'Inflammation of the stomach lining that can cause pain and discomfort in the upper abdomen.',
            explanationHi: 'पेट की परत में सूजन जो ऊपरी पेट में दर्द और असुविधा का कारण बन सकती है।',
            symptoms: ['Upper stomach pain', 'Nausea', 'Bloating'],
            symptomsHi: ['ऊपरी पेट में दर्द', 'मतली', 'सूजन']
        },
        'arthritis': {
            simple: 'Joint Inflammation',
            simpleHi: 'जोड़ों में सूजन (गठिया)',
            explanation: 'Inflammation of one or more joints causing pain and stiffness that worsens with age.',
            explanationHi: 'एक या अधिक जोड़ों में सूजन जो दर्द और कठोरता का कारण बनती है जो उम्र के साथ बिगड़ती है।',
            symptoms: ['Joint pain', 'Stiffness', 'Swelling'],
            symptomsHi: ['जोड़ों में दर्द', 'कठोरता', 'सूजन']
        },
        'asthma': {
            simple: 'Breathing Problem',
            simpleHi: 'सांस लेने की समस्या (अस्थमा)',
            explanation: 'A condition where airways narrow and swell, making breathing difficult.',
            explanationHi: 'एक स्थिति जहां वायुमार्ग संकीर्ण और सूज जाते हैं, जिससे सांस लेना मुश्किल हो जाता है।',
            symptoms: ['Wheezing', 'Shortness of breath', 'Chest tightness'],
            symptomsHi: ['सांस में घरघराहट', 'सांस की कमी', 'छाती में जकड़न']
        },
        'migraine': {
            simple: 'Severe Headache',
            simpleHi: 'गंभीर सिरदर्द (माइग्रेन)',
            explanation: 'A type of headache that can cause severe throbbing pain, usually on one side of the head.',
            explanationHi: 'एक प्रकार का सिरदर्द जो गंभीर धड़कता दर्द का कारण बन सकता है, आमतौर पर सिर के एक तरफ।',
            symptoms: ['Throbbing pain', 'Nausea', 'Light sensitivity'],
            symptomsHi: ['धड़कता दर्द', 'मतली', 'प्रकाश संवेदनशीलता']
        },
        'thyroid': {
            simple: 'Thyroid Gland Problem',
            simpleHi: 'थायरॉयड ग्रंथि की समस्या',
            explanation: 'Problems with the thyroid gland that regulates metabolism. Can be overactive (hyperthyroid) or underactive (hypothyroid).',
            explanationHi: 'थायरॉयड ग्रंथि की समस्याएं जो चयापचय को नियंत्रित करती हैं। अतिसक्रिय (हाइपरथायरॉइड) या कम सक्रिय (हाइपोथायरॉइड) हो सकती है।',
            symptoms: ['Weight changes', 'Fatigue', 'Mood changes'],
            symptomsHi: ['वजन में परिवर्तन', 'थकान', 'मूड में बदलाव']
        }
    },

    // Medicine Information
    medicines: {
        'paracetamol': {
            name: 'Paracetamol (Acetaminophen)',
            nameHi: 'पैरासिटामोल',
            usedFor: 'Pain relief and fever reduction',
            usedForHi: 'दर्द से राहत और बुखार कम करना',
            commonUses: ['Headache', 'Fever', 'Body pain', 'Toothache'],
            commonUsesHi: ['सिरदर्द', 'बुखार', 'शरीर दर्द', 'दांत दर्द'],
            dosage: 'Usually 500mg-1000mg every 4-6 hours. Maximum 4000mg per day.',
            dosageHi: 'आमतौर पर हर 4-6 घंटे में 500mg-1000mg। दिन में अधिकतम 4000mg।',
            precautions: ['Do not exceed recommended dose', 'Avoid with liver problems', 'Do not take with alcohol'],
            precautionsHi: ['अनुशंसित खुराक से अधिक न लें', 'लीवर की समस्या में न लें', 'शराब के साथ न लें']
        },
        'ibuprofen': {
            name: 'Ibuprofen',
            nameHi: 'इबुप्रोफेन',
            usedFor: 'Pain, inflammation and fever relief',
            usedForHi: 'दर्द, सूजन और बुखार से राहत',
            commonUses: ['Pain', 'Inflammation', 'Fever', 'Arthritis'],
            commonUsesHi: ['दर्द', 'सूजन', 'बुखार', 'गठिया'],
            dosage: '200-400mg every 4-6 hours with food. Maximum 1200mg per day.',
            dosageHi: 'भोजन के साथ हर 4-6 घंटे में 200-400mg। दिन में अधिकतम 1200mg।',
            precautions: ['Take with food', 'Avoid with stomach ulcers', 'Can affect kidneys'],
            precautionsHi: ['भोजन के साथ लें', 'पेट के अल्सर में न लें', 'गुर्दे को प्रभावित कर सकता है']
        },
        'metformin': {
            name: 'Metformin',
            nameHi: 'मेटफॉर्मिन',
            usedFor: 'Type 2 diabetes management',
            usedForHi: 'टाइप 2 डायबिटीज़ प्रबंधन',
            commonUses: ['Blood sugar control', 'Diabetes treatment'],
            commonUsesHi: ['रक्त शर्करा नियंत्रण', 'डायबिटीज़ उपचार'],
            dosage: 'As prescribed by doctor, usually with meals.',
            dosageHi: 'डॉक्टर द्वारा निर्धारित के अनुसार, आमतौर पर भोजन के साथ।',
            precautions: ['Take with food', 'Monitor blood sugar', 'Stay hydrated'],
            precautionsHi: ['भोजन के साथ लें', 'रक्त शर्करा की निगरानी करें', 'हाइड्रेटेड रहें']
        },
        'amoxicillin': {
            name: 'Amoxicillin',
            nameHi: 'एमोक्सिसिलिन',
            usedFor: 'Bacterial infections',
            usedForHi: 'बैक्टीरियल संक्रमण',
            commonUses: ['Respiratory infections', 'Ear infections', 'Throat infections'],
            commonUsesHi: ['श्वसन संक्रमण', 'कान के संक्रमण', 'गले के संक्रमण'],
            dosage: 'Complete the full course as prescribed, usually 3 times daily.',
            dosageHi: 'निर्धारित पूरा कोर्स पूरा करें, आमतौर पर दिन में 3 बार।',
            precautions: ['Complete full course', 'Inform doctor of allergies', 'Take at regular intervals'],
            precautionsHi: ['पूरा कोर्स पूरा करें', 'एलर्जी की जानकारी दें', 'नियमित अंतराल पर लें']
        },
        'omeprazole': {
            name: 'Omeprazole',
            nameHi: 'ओमेप्राजोल',
            usedFor: 'Reduces stomach acid',
            usedForHi: 'पेट की एसिडिटी कम करता है',
            commonUses: ['Heartburn', 'Acid reflux', 'Stomach ulcers'],
            commonUsesHi: ['सीने में जलन', 'एसिड रिफ्लक्स', 'पेट के अल्सर'],
            dosage: 'Usually once daily before meals.',
            dosageHi: 'आमतौर पर भोजन से पहले दिन में एक बार।',
            precautions: ['Take before meals', 'Long-term use needs monitoring', 'May affect nutrient absorption'],
            precautionsHi: ['भोजन से पहले लें', 'लंबे समय तक उपयोग की निगरानी आवश्यक', 'पोषक तत्व अवशोषण को प्रभावित कर सकता है']
        }
    },

    // Doctor Recommendations by Symptoms
    doctorRecommendations: {
        'skin': {
            specialist: 'Dermatologist',
            specialistHi: 'त्वचा विशेषज्ञ (डर्मेटोलॉजिस्ट)',
            keywords: ['skin', 'rash', 'acne', 'itching', 'allergy', 'hair loss', 'eczema', 'psoriasis'],
            description: 'Treats skin, hair, and nail conditions',
            descriptionHi: 'त्वचा, बाल और नाखून की स्थितियों का इलाज करता है'
        },
        'heart': {
            specialist: 'Cardiologist',
            specialistHi: 'हृदय रोग विशेषज्ञ (कार्डियोलॉजिस्ट)',
            keywords: ['chest pain', 'heart', 'palpitations', 'bp', 'blood pressure', 'cardiac'],
            description: 'Treats heart and cardiovascular conditions',
            descriptionHi: 'हृदय और हृदय संबंधी स्थितियों का इलाज करता है'
        },
        'stomach': {
            specialist: 'Gastroenterologist',
            specialistHi: 'पेट रोग विशेषज्ञ (गैस्ट्रोएंटेरोलॉजिस्ट)',
            keywords: ['stomach', 'abdominal', 'digestion', 'acidity', 'ulcer', 'liver', 'constipation', 'diarrhea'],
            description: 'Treats digestive system problems',
            descriptionHi: 'पाचन तंत्र की समस्याओं का इलाज करता है'
        },
        'bone': {
            specialist: 'Orthopedic Doctor',
            specialistHi: 'हड्डी रोग विशेषज्ञ (ऑर्थोपेडिक)',
            keywords: ['bone', 'joint', 'fracture', 'arthritis', 'back pain', 'knee pain', 'sprain'],
            description: 'Treats bones, joints, and muscles',
            descriptionHi: 'हड्डियों, जोड़ों और मांसपेशियों का इलाज करता है'
        },
        'ear': {
            specialist: 'ENT Specialist',
            specialistHi: 'कान, नाक, गला विशेषज्ञ (ईएनटी)',
            keywords: ['ear', 'nose', 'throat', 'ent', 'hearing', 'sinus', 'tonsil'],
            description: 'Treats ear, nose, and throat problems',
            descriptionHi: 'कान, नाक और गले की समस्याओं का इलाज करता है'
        },
        'eye': {
            specialist: 'Ophthalmologist (Eye Doctor)',
            specialistHi: 'नेत्र रोग विशेषज्ञ',
            keywords: ['eye', 'vision', 'sight', 'glasses', 'cataract', 'ophthalmology'],
            description: 'Treats eye and vision problems',
            descriptionHi: 'आंख और दृष्टि की समस्याओं का इलाज करता है'
        },
        'mental': {
            specialist: 'Psychiatrist / Psychologist',
            specialistHi: 'मनोचिकित्सक / मनोवैज्ञानिक',
            keywords: ['depression', 'anxiety', 'stress', 'mental', 'mood', 'sleep', 'panic'],
            description: 'Treats mental health and emotional problems',
            descriptionHi: 'मानसिक स्वास्थ्य और भावनात्मक समस्याओं का इलाज करता है'
        },
        'child': {
            specialist: 'Pediatrician',
            specialistHi: 'बाल रोग विशेषज्ञ (पीडियाट्रिशियन)',
            keywords: ['child', 'baby', 'infant', 'pediatric', 'kid', 'vaccination'],
            description: 'Treats children and infants',
            descriptionHi: 'बच्चों और शिशुओं का इलाज करता है'
        },
        'women': {
            specialist: 'Gynecologist',
            specialistHi: 'स्त्री रोग विशेषज्ञ (गायनेकोलॉजिस्ट)',
            keywords: ['pregnancy', 'periods', 'menstruation', 'gynec', 'women', 'uterus', 'ovarian'],
            description: 'Treats women\'s reproductive health',
            descriptionHi: 'महिलाओं के प्रजनन स्वास्थ्य का इलाज करता है'
        },
        'kidney': {
            specialist: 'Nephrologist',
            specialistHi: 'गुर्दा रोग विशेषज्ञ (नेफ्रोलॉजिस्ट)',
            keywords: ['kidney', 'urinary', 'urine', 'dialysis', 'nephrology'],
            description: 'Treats kidney and urinary problems',
            descriptionHi: 'गुर्दे और मूत्र की समस्याओं का इलाज करता है'
        },
        'general': {
            specialist: 'General Physician',
            specialistHi: 'सामान्य चिकित्सक',
            keywords: ['fever', 'cold', 'cough', 'general', 'checkup', 'common'],
            description: 'First point of contact for general health issues',
            descriptionHi: 'सामान्य स्वास्थ्य मुद्दों के लिए पहला संपर्क बिंदु'
        }
    },

    // Preventive Health Tips
    preventiveTips: [
        {
            tip: 'Drink 8-10 glasses of water daily to stay hydrated and support kidney function.',
            tipHi: 'हाइड्रेटेड रहने और गुर्दे के कार्य का समर्थन करने के लिए दैनिक 8-10 गिलास पानी पिएं।',
            category: 'hydration'
        },
        {
            tip: 'Walk for at least 30 minutes daily to improve heart health and maintain healthy weight.',
            tipHi: 'हृदय स्वास्थ्य में सुधार और स्वस्थ वजन बनाए रखने के लिए दैनिक कम से कम 30 मिनट चलें।',
            category: 'exercise'
        },
        {
            tip: 'Eat seasonal fruits and vegetables for essential vitamins and minerals.',
            tipHi: 'आवश्यक विटामिन और खनिजों के लिए मौसमी फल और सब्जियां खाएं।',
            category: 'nutrition'
        },
        {
            tip: 'Get 7-8 hours of sleep each night for better immunity and mental health.',
            tipHi: 'बेहतर इम्युनिटी और मानसिक स्वास्थ्य के लिए हर रात 7-8 घंटे की नींद लें।',
            category: 'sleep'
        },
        {
            tip: 'Wash hands frequently with soap for 20 seconds to prevent infections.',
            tipHi: 'संक्रमण को रोकने के लिए 20 सेकंड के लिए साबुन से बार-बार हाथ धोएं।',
            category: 'hygiene'
        },
        {
            tip: 'Reduce screen time before bed to improve sleep quality.',
            tipHi: 'नींद की गुणवत्ता में सुधार के लिए सोने से पहले स्क्रीन का समय कम करें।',
            category: 'sleep'
        },
        {
            tip: 'Practice deep breathing or meditation for 10 minutes daily to reduce stress.',
            tipHi: 'तनाव कम करने के लिए दैनिक 10 मिनट गहरी सांस लेने या ध्यान का अभ्यास करें।',
            category: 'mental'
        },
        {
            tip: 'Get regular health checkups including BP, sugar, and cholesterol tests.',
            tipHi: 'BP, शुगर और कोलेस्ट्रॉल परीक्षणों सहित नियमित स्वास्थ्य जांच करवाएं।',
            category: 'checkup'
        },
        {
            tip: 'Limit processed foods and reduce salt and sugar intake.',
            tipHi: 'प्रोसेस्ड खाद्य पदार्थों को सीमित करें और नमक और चीनी का सेवन कम करें।',
            category: 'nutrition'
        },
        {
            tip: 'Maintain good posture while sitting to prevent back and neck pain.',
            tipHi: 'पीठ और गर्दन के दर्द को रोकने के लिए बैठते समय अच्छी मुद्रा बनाए रखें।',
            category: 'posture'
        }
    ],

    // Chat Responses
    chatResponses: {
        greetings: [
            'Hello! How can I help you understand health information today?',
            'Hi there! What health topic would you like to learn about?',
            'Namaste! I\'m here to help with health literacy. What\'s your question?'
        ],
        greetingsHi: [
            'नमस्ते! मैं आज आपको स्वास्थ्य जानकारी समझने में कैसे मदद कर सकता हूं?',
            'नमस्कार! आप किस स्वास्थ्य विषय के बारे में जानना चाहेंगे?',
            'नमस्ते! मैं स्वास्थ्य साक्षरता में मदद के लिए यहां हूं। आपका प्रश्न क्या है?'
        ],
        fallback: 'I\'m here to help with health education. Could you rephrase your question or ask about symptoms, medicines, or medical terms?',
        fallbackHi: 'मैं स्वास्थ्य शिक्षा में मदद के लिए यहां हूं। क्या आप अपने प्रश्न को फिर से बता सकते हैं या लक्षणों, दवाओं या चिकित्सा शब्दों के बारे में पूछ सकते हैं?'
    }
};

// Export for use in main script
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AI_KNOWLEDGE;
}

// ========================================
// AI-POWERED FEATURES - ENHANCED
// ========================================


// ========================================
// AI CHAT ASSISTANT
// ========================================
let chatHistory = [];

function openAIChat() {
    const modal = document.getElementById('aiChatModal');
    modal.style.display = 'block';
    
    // Initialize if first time
    if (chatHistory.length === 0) {
        const lang = APP_STATE.currentLanguage;
        const greeting = lang === 'en' ? AI_KNOWLEDGE.chatResponses.greetings[0] : AI_KNOWLEDGE.chatResponses.greetingsHi[0];
        addBotMessage(greeting);
    }
}

function closeAIChat() {
    document.getElementById('aiChatModal').style.display = 'none';
}

function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message
    addUserMessage(message);
    input.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    // Process and respond
    setTimeout(() => {
        const response = processUserQuery(message);
        hideTypingIndicator();
        addBotMessage(response);
    }, 1000 + Math.random() * 1000); // Random delay 1-2 seconds
}

function askQuickQuestion(question) {
    document.getElementById('chatInput').value = question;
    sendChatMessage();
    
    // Hide quick questions after use
    const quickQuestions = document.querySelector('.quick-questions');
    if (quickQuestions) {
        quickQuestions.style.display = 'none';
    }
}

function addUserMessage(text) {
    const messagesDiv = document.getElementById('chatMessages');
    const messageEl = document.createElement('div');
    messageEl.className = 'chat-message user-message';
    messageEl.innerHTML = `<div class="message-content"><p>${text}</p></div>`;
    messagesDiv.appendChild(messageEl);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
    
    chatHistory.push({ role: 'user', content: text });
}

function addBotMessage(text) {
    const messagesDiv = document.getElementById('chatMessages');
    const messageEl = document.createElement('div');
    messageEl.className = 'chat-message bot-message';
    messageEl.innerHTML = `<div class="message-content"><p>${text}</p></div>`;
    messagesDiv.appendChild(messageEl);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
    
    chatHistory.push({ role: 'bot', content: text });
}

function showTypingIndicator() {
    const messagesDiv = document.getElementById('chatMessages');
    const indicator = document.createElement('div');
    indicator.className = 'chat-message bot-message typing-indicator';
    indicator.id = 'typingIndicator';
    indicator.innerHTML = `
        <div class="message-content">
            <div class="typing-dots">
                <span></span><span></span><span></span>
            </div>
        </div>
    `;
    messagesDiv.appendChild(indicator);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function hideTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) indicator.remove();
}

// AI Query Processing Logic
function processUserQuery(query) {
    const lang = APP_STATE.currentLanguage;
    const lowerQuery = query.toLowerCase();
    
    // Check for greetings
    if (lowerQuery.match(/\b(hi|hello|hey|namaste|नमस्ते)\b/)) {
        const greetings = lang === 'en' ? AI_KNOWLEDGE.chatResponses.greetings : AI_KNOWLEDGE.chatResponses.greetingsHi;
        return greetings[Math.floor(Math.random() * greetings.length)];
    }
    
    // Check for medical terms
    for (const [key, value] of Object.entries(AI_KNOWLEDGE.medicalTerms)) {
        if (lowerQuery.includes(key) || lowerQuery.includes(value.simple.toLowerCase())) {
            return formatMedicalTermResponse(value, lang);
        }
    }
    
    // Check for medicine queries
    for (const [key, value] of Object.entries(AI_KNOWLEDGE.medicines)) {
        if (lowerQuery.includes(key)) {
            return formatMedicineResponse(value, lang);
        }
    }
    
    // Check for doctor recommendation queries
    if (lowerQuery.match(/\b(which doctor|what doctor|specialist|डॉक्टर|विशेषज्ञ)\b/)) {
        return handleDoctorQuery(lowerQuery, lang);
    }
    
    // Check for symptom queries (fever, pain, etc.)
    if (lowerQuery.match(/\b(fever|pain|headache|cough|cold|बुखार|दर्द|सिरदर्द)\b/)) {
        return handleSymptomQuery(lowerQuery, lang);
    }
    
    // Check for BP/blood pressure queries
    if (lowerQuery.match(/\b(bp|blood pressure|रक्तचाप)\b/)) {
        if (lang === 'en') {
            return "Blood Pressure (BP) measures the force of blood against artery walls. Normal BP is around 120/80 mmHg. The first number (120) is systolic pressure when heart beats, and second number (80) is diastolic pressure when heart rests. High BP (above 140/90) is called hypertension and needs medical attention.";
        } else {
            return "रक्तचाप (BP) धमनी की दीवारों के खिलाफ रक्त के बल को मापता है। सामान्य BP लगभग 120/80 mmHg होता है। पहली संख्या (120) सिस्टोलिक दबाव है जब दिल धड़कता है, और दूसरी संख्या (80) डायस्टोलिक दबाव है जब दिल आराम करता है। उच्च BP (140/90 से ऊपर) को हाइपरटेंशन कहा जाता है और चिकित्सा ध्यान की आवश्यकता होती है।";
        }
    }
    
    // Check for "what is" queries
    if (lowerQuery.match(/\b(what is|क्या है)\b/)) {
        // Try to extract the term after "what is"
        const matches = lowerQuery.match(/what is (.+?)[\?]?$/i) || lowerQuery.match(/क्या है (.+?)[\?]?$/i);
        if (matches && matches[1]) {
            const term = matches[1].trim();
            for (const [key, value] of Object.entries(AI_KNOWLEDGE.medicalTerms)) {
                if (term.includes(key) || term.includes(value.simple.toLowerCase())) {
                    return formatMedicalTermResponse(value, lang);
                }
            }
        }
    }
    
    // Check for duration-based symptom queries
    if (lowerQuery.match(/\b(\d+\s*days?|weeks?|महीने|दिन)\b/) && lowerQuery.match(/\b(fever|pain|cough|बुखार|दर्द)\b/)) {
        return handleDurationSymptom(lowerQuery, lang);
    }
    
    // Fallback response
    return lang === 'en' ? AI_KNOWLEDGE.chatResponses.fallback : AI_KNOWLEDGE.chatResponses.fallbackHi;
}

function formatMedicalTermResponse(termData, lang) {
    if (lang === 'en') {
        let response = `**${termData.simple}** (${termData.simpleHi})\n\n`;
        response += `${termData.explanation}\n\n`;
        if (termData.symptoms && termData.symptoms.length > 0) {
            response += `Common symptoms:\n`;
            termData.symptoms.forEach(symptom => {
                response += `• ${symptom}\n`;
            });
        }
        response += `\n⚕️ Always consult a healthcare professional for proper diagnosis and treatment.`;
        return response;
    } else {
        let response = `**${termData.simpleHi}**\n\n`;
        response += `${termData.explanationHi}\n\n`;
        if (termData.symptomsHi && termData.symptomsHi.length > 0) {
            response += `सामान्य लक्षण:\n`;
            termData.symptomsHi.forEach(symptom => {
                response += `• ${symptom}\n`;
            });
        }
        response += `\n⚕️ उचित निदान और उपचार के लिए हमेशा एक स्वास्थ्य पेशेवर से परामर्श करें।`;
        return response;
    }
}

function formatMedicineResponse(medData, lang) {
    if (lang === 'en') {
        let response = `**${medData.name}**\n\n`;
        response += `**Used for:** ${medData.usedFor}\n\n`;
        response += `**Common uses:**\n`;
        medData.commonUses.forEach(use => {
            response += `• ${use}\n`;
        });
        response += `\n**Typical dosage:** ${medData.dosage}\n\n`;
        response += `**Important precautions:**\n`;
        medData.precautions.forEach(precaution => {
            response += `• ${precaution}\n`;
        });
        response += `\n⚠️ Always follow your doctor's prescription. This is general information only.`;
        return response;
    } else {
        let response = `**${medData.nameHi}**\n\n`;
        response += `**उपयोग:** ${medData.usedForHi}\n\n`;
        response += `**सामान्य उपयोग:**\n`;
        medData.commonUsesHi.forEach(use => {
            response += `• ${use}\n`;
        });
        response += `\n**सामान्य खुराक:** ${medData.dosageHi}\n\n`;
        response += `**महत्वपूर्ण सावधानियां:**\n`;
        medData.precautionsHi.forEach(precaution => {
            response += `• ${precaution}\n`;
        });
        response += `\n⚠️ हमेशा अपने डॉक्टर के नुस्खे का पालन करें। यह केवल सामान्य जानकारी है।`;
        return response;
    }
}

function handleDoctorQuery(query, lang) {
    for (const [key, data] of Object.entries(AI_KNOWLEDGE.doctorRecommendations)) {
        for (const keyword of data.keywords) {
            if (query.includes(keyword)) {
                if (lang === 'en') {
                    return `For ${keyword}-related concerns, you should consult a **${data.specialist}**.\n\n${data.description}.\n\nThey can properly diagnose and treat your condition.`;
                } else {
                    return `${keyword} संबंधी चिंताओं के लिए, आपको **${data.specialistHi}** से परामर्श करना चाहिए।\n\n${data.descriptionHi}।\n\nवे आपकी स्थिति का ठीक से निदान और उपचार कर सकते हैं।`;
                }
            }
        }
    }
    
    if (lang === 'en') {
        return "For general health concerns, start with a **General Physician**. They can examine you and refer you to a specialist if needed.";
    } else {
        return "सामान्य स्वास्थ्य चिंताओं के लिए, **सामान्य चिकित्सक** से शुरू करें। वे आपकी जांच कर सकते हैं और यदि आवश्यक हो तो किसी विशेषज्ञ के पास भेज सकते हैं।";
    }
}

function handleSymptomQuery(query, lang) {
    if (lang === 'en') {
        let response = "Based on your symptom, here's some guidance:\n\n";
        
        if (query.includes('fever')) {
            response += "**For Fever:**\n";
            response += "• Rest and stay hydrated\n";
            response += "• Take paracetamol if fever is high\n";
            response += "• If fever persists for more than 3 days, consult a doctor\n";
            response += "• If fever is very high (above 103°F) or accompanied by severe symptoms, seek immediate medical attention\n";
        } else if (query.includes('headache')) {
            response += "**For Headache:**\n";
            response += "• Rest in a quiet, dark room\n";
            response += "• Stay hydrated\n";
            response += "• Can take paracetamol for relief\n";
            response += "• If severe or persistent, consult a doctor\n";
        } else {
            response += "• Monitor your symptoms\n";
            response += "• Rest and stay hydrated\n";
            response += "• If symptoms persist or worsen, consult a healthcare professional\n";
        }
        
        response += "\n⚠️ This is educational guidance only, not a medical diagnosis.";
        return response;
    } else {
        let response = "आपके लक्षण के आधार पर, यहां कुछ मार्गदर्शन है:\n\n";
        
        if (query.includes('बुखार') || query.includes('fever')) {
            response += "**बुखार के लिए:**\n";
            response += "• आराम करें और हाइड्रेटेड रहें\n";
            response += "• अगर बुखार अधिक है तो पैरासिटामोल लें\n";
            response += "• अगर बुखार 3 दिन से अधिक रहता है, तो डॉक्टर से परामर्श करें\n";
            response += "• अगर बुखार बहुत अधिक है (103°F से ऊपर) या गंभीर लक्षणों के साथ है, तुरंत चिकित्सा सहायता लें\n";
        } else if (query.includes('सिरदर्द') || query.includes('headache')) {
            response += "**सिरदर्द के लिए:**\n";
            response += "• शांत, अंधेरे कमरे में आराम करें\n";
            response += "• हाइड्रेटेड रहें\n";
            response += "• राहत के लिए पैरासिटामोल ले सकते हैं\n";
            response += "• अगर गंभीर या लगातार हो, तो डॉक्टर से परामर्श करें\n";
        } else {
            response += "• अपने लक्षणों की निगरानी करें\n";
            response += "• आराम करें और हाइड्रेटेड रहें\n";
            response += "• अगर लक्षण बने रहते हैं या बिगड़ते हैं, तो स्वास्थ्य पेशेवर से परामर्श करें\n";
        }
        
        response += "\n⚠️ यह केवल शैक्षिक मार्गदर्शन है, चिकित्सा निदान नहीं।";
        return response;
    }
}

function handleDurationSymptom(query, lang) {
    const hasDuration = query.match(/(\d+)\s*(day|days|week|weeks|दिन|सप्ताह)/i);
    const days = hasDuration ? parseInt(hasDuration[1]) : 0;
    
    if (lang === 'en') {
        if (days >= 3) {
            return `If you've had symptoms for ${days} days, it's advisable to consult a doctor for proper evaluation. Persistent symptoms may need medical attention.\n\n**When to seek immediate help:**\n• High fever (above 103°F)\n• Difficulty breathing\n• Severe pain\n• Confusion or dizziness\n\n⚠️ Don't delay if symptoms are severe.`;
        } else {
            return `For symptoms lasting ${days} days:\n• Monitor your condition\n• Rest and stay hydrated\n• Take over-the-counter medication if needed\n• If symptoms worsen or persist beyond 3 days, consult a doctor\n\n⚠️ This is guidance only, not medical advice.`;
        }
    } else {
        if (days >= 3) {
            return `अगर आपको ${days} दिनों से लक्षण हैं, तो उचित मूल्यांकन के लिए डॉक्टर से परामर्श करना उचित है। लगातार लक्षणों को चिकित्सा ध्यान की आवश्यकता हो सकती है।\n\n**तुरंत सहायता कब लें:**\n• तेज बुखार (103°F से ऊपर)\n• सांस लेने में कठिनाई\n• गंभीर दर्द\n• भ्रम या चक्कर आना\n\n⚠️ अगर लक्षण गंभीर हैं तो देरी न करें।`;
        } else {
            return `${days} दिनों तक चलने वाले लक्षणों के लिए:\n• अपनी स्थिति की निगरानी करें\n• आराम करें और हाइड्रेटेड रहें\n• यदि आवश्यक हो तो ओवर-द-काउंटर दवा लें\n• अगर लक्षण बिगड़ते हैं या 3 दिनों से अधिक बने रहते हैं, तो डॉक्टर से परामर्श करें\n\n⚠️ यह केवल मार्गदर्शन है, चिकित्सा सलाह नहीं।`;
        }
    }
}

// Enter key support for chat
document.addEventListener('DOMContentLoaded', () => {
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendChatMessage();
            }
        });
    }
});

// ========================================
// SYMPTOM GUIDANCE FLOW
// ========================================
let symptomGuidanceState = {
    step: 0,
    ageGroup: '',
    symptom: '',
    duration: ''
};

function openSymptomGuidance() {
    const modal = document.getElementById('symptomGuidanceModal');
    const content = document.getElementById('symptomGuidanceContent');
    
    symptomGuidanceState = { step: 0, ageGroup: '', symptom: '', duration: '' };
    
    const lang = APP_STATE.currentLanguage;
    content.innerHTML = generateSymptomStep(0, lang);
    modal.style.display = 'block';
}

function closeSymptomGuidance() {
    document.getElementById('symptomGuidanceModal').style.display = 'none';
}

function generateSymptomStep(step, lang) {
    let html = '';
    
    switch(step) {
        case 0:
            html = `
                <div class="symptom-step">
                    <h3>${lang === 'en' ? 'Step 1: Age Group' : 'चरण 1: आयु समूह'}</h3>
                    <p>${lang === 'en' ? 'Select your age group:' : 'अपना आयु समूह चुनें:'}</p>
                    <div class="symptom-options">
                        <button class="symptom-option-btn" onclick="selectAgeGroup('child')">${lang === 'en' ? 'Child (0-12 years)' : 'बच्चा (0-12 वर्ष)'}</button>
                        <button class="symptom-option-btn" onclick="selectAgeGroup('teen')">${lang === 'en' ? 'Teen (13-19 years)' : 'किशोर (13-19 वर्ष)'}</button>
                        <button class="symptom-option-btn" onclick="selectAgeGroup('adult')">${lang === 'en' ? 'Adult (20-60 years)' : 'वयस्क (20-60 वर्ष)'}</button>
                        <button class="symptom-option-btn" onclick="selectAgeGroup('senior')">${lang === 'en' ? 'Senior (60+ years)' : 'वरिष्ठ (60+ वर्ष)'}</button>
                    </div>
                </div>
            `;
            break;
        case 1:
            html = `
                <div class="symptom-step">
                    <h3>${lang === 'en' ? 'Step 2: Main Symptom' : 'चरण 2: मुख्य लक्षण'}</h3>
                    <p>${lang === 'en' ? 'What is your main concern?' : 'आपकी मुख्य चिंता क्या है?'}</p>
                    <div class="symptom-options">
                        <button class="symptom-option-btn" onclick="selectSymptom('fever')">${lang === 'en' ? 'Fever' : 'बुखार'}</button>
                        <button class="symptom-option-btn" onclick="selectSymptom('pain')">${lang === 'en' ? 'Pain' : 'दर्द'}</button>
                        <button class="symptom-option-btn" onclick="selectSymptom('cough')">${lang === 'en' ? 'Cough/Cold' : 'खांसी/सर्दी'}</button>
                        <button class="symptom-option-btn" onclick="selectSymptom('stomach')">${lang === 'en' ? 'Stomach Issues' : 'पेट की समस्या'}</button>
                        <button class="symptom-option-btn" onclick="selectSymptom('breathing')">${lang === 'en' ? 'Breathing Difficulty' : 'सांस लेने में कठिनाई'}</button>
                        <button class="symptom-option-btn" onclick="selectSymptom('other')">${lang === 'en' ? 'Other' : 'अन्य'}</button>
                    </div>
                </div>
            `;
            break;
        case 2:
            html = `
                <div class="symptom-step">
                    <h3>${lang === 'en' ? 'Step 3: Duration' : 'चरण 3: अवधि'}</h3>
                    <p>${lang === 'en' ? 'How long have you had this symptom?' : 'आपको यह लक्षण कब से है?'}</p>
                    <div class="symptom-options">
                        <button class="symptom-option-btn" onclick="selectDuration('1day')">${lang === 'en' ? 'Less than 1 day' : '1 दिन से कम'}</button>
                        <button class="symptom-option-btn" onclick="selectDuration('1-3days')">${lang === 'en' ? '1-3 days' : '1-3 दिन'}</button>
                        <button class="symptom-option-btn" onclick="selectDuration('3-7days')">${lang === 'en' ? '3-7 days' : '3-7 दिन'}</button>
                        <button class="symptom-option-btn" onclick="selectDuration('1week+')">${lang === 'en' ? 'More than 1 week' : '1 सप्ताह से अधिक'}</button>
                    </div>
                </div>
            `;
            break;
        case 3:
            html = generateSymptomResult(lang);
            break;
    }
    
    return html;
}

function selectAgeGroup(age) {
    symptomGuidanceState.ageGroup = age;
    symptomGuidanceState.step = 1;
    const lang = APP_STATE.currentLanguage;
    document.getElementById('symptomGuidanceContent').innerHTML = generateSymptomStep(1, lang);
}

function selectSymptom(symptom) {
    symptomGuidanceState.symptom = symptom;
    symptomGuidanceState.step = 2;
    const lang = APP_STATE.currentLanguage;
    document.getElementById('symptomGuidanceContent').innerHTML = generateSymptomStep(2, lang);
}

function selectDuration(duration) {
    symptomGuidanceState.duration = duration;
    symptomGuidanceState.step = 3;
    const lang = APP_STATE.currentLanguage;
    document.getElementById('symptomGuidanceContent').innerHTML = generateSymptomStep(3, lang);
}

function generateSymptomResult(lang) {
    const { ageGroup, symptom, duration } = symptomGuidanceState;
    
    // Determine urgency level
    let urgency = 'low';
    let urgencyColor = 'var(--green)';
    
    if (duration === '1week+' || symptom === 'breathing') {
        urgency = 'high';
        urgencyColor = 'var(--red)';
    } else if (duration === '3-7days' || symptom === 'fever') {
        urgency = 'medium';
        urgencyColor = 'var(--yellow)';
    }
    
    let html = '<div class="symptom-result">';
    
    // Urgency Level
    html += `<div class="urgency-badge" style="background: ${urgencyColor}; color: white; padding: 1rem; border-radius: var(--radius-lg); text-align: center; margin-bottom: 2rem;">`;
    if (lang === 'en') {
        html += `<h3>Urgency Level: ${urgency === 'high' ? 'High' : urgency === 'medium' ? 'Medium' : 'Low'}</h3>`;
    } else {
        html += `<h3>तात्कालिकता स्तर: ${urgency === 'high' ? 'उच्च' : urgency === 'medium' ? 'मध्यम' : 'कम'}</h3>`;
    }
    html += '</div>';
    
    // Recommendations based on urgency
    if (urgency === 'high') {
        if (lang === 'en') {
            html += `
                <div class="result-section">
                    <h4>⚠️ Seek Medical Attention Soon</h4>
                    <p>Based on your symptoms, it's recommended to consult a doctor promptly.</p>
                </div>
                <div class="result-section">
                    <h4>👨‍⚕️ Recommended Specialist:</h4>
                    <p>${getRecommendedDoctor(symptom, 'en')}</p>
                </div>
                <div class="result-section">
                    <h4>🏥 What to Do:</h4>
                    <ul>
                        <li>Book an appointment with a doctor today or tomorrow</li>
                        <li>Note down all your symptoms to tell the doctor</li>
                        <li>If symptoms suddenly worsen, visit emergency room</li>
                    </ul>
                </div>
            `;
        } else {
            html += `
                <div class="result-section">
                    <h4>⚠️ जल्द चिकित्सा सहायता लें</h4>
                    <p>आपके लक्षणों के आधार पर, तुरंत डॉक्टर से परामर्श करने की सिफारिश की जाती है।</p>
                </div>
                <div class="result-section">
                    <h4>👨‍⚕️ अनुशंसित विशेषज्ञ:</h4>
                    <p>${getRecommendedDoctor(symptom, 'hi')}</p>
                </div>
                <div class="result-section">
                    <h4>🏥 क्या करें:</h4>
                    <ul>
                        <li>आज या कल डॉक्टर से अपॉइंटमेंट बुक करें</li>
                        <li>डॉक्टर को बताने के लिए अपने सभी लक्षणों को नोट करें</li>
                        <li>अगर लक्षण अचानक बिगड़ते हैं, तो आपातकालीन कक्ष जाएं</li>
                    </ul>
                </div>
            `;
        }
    } else if (urgency === 'medium') {
        if (lang === 'en') {
            html += `
                <div class="result-section">
                    <h4>📋 Monitor and Consult</h4>
                    <p>Your symptoms should be monitored. Consider consulting a doctor if they persist.</p>
                </div>
                <div class="result-section">
                    <h4>👨‍⚕️ Recommended Specialist:</h4>
                    <p>${getRecommendedDoctor(symptom, 'en')}</p>
                </div>
                <div class="result-section">
                    <h4>🏠 Home Care Tips:</h4>
                    <ul>
                        ${getHomeCareTips(symptom, 'en')}
                    </ul>
                </div>
                <div class="result-section">
                    <h4>⚠️ Warning Signs - Seek Immediate Help If:</h4>
                    <ul>
                        ${getWarningSigns(symptom, 'en')}
                    </ul>
                </div>
            `;
        } else {
            html += `
                <div class="result-section">
                    <h4>📋 निगरानी और परामर्श</h4>
                    <p>आपके लक्षणों की निगरानी की जानी चाहिए। यदि वे बने रहते हैं तो डॉक्टर से परामर्श करने पर विचार करें।</p>
                </div>
                <div class="result-section">
                    <h4>👨‍⚕️ अनुशंसित विशेषज्ञ:</h4>
                    <p>${getRecommendedDoctor(symptom, 'hi')}</p>
                </div>
                <div class="result-section">
                    <h4>🏠 घरेलू देखभाल युक्तियाँ:</h4>
                    <ul>
                        ${getHomeCareTips(symptom, 'hi')}
                    </ul>
                </div>
                <div class="result-section">
                    <h4>⚠️ चेतावनी संकेत - तुरंत सहायता लें यदि:</h4>
                    <ul>
                        ${getWarningSigns(symptom, 'hi')}
                    </ul>
                </div>
            `;
        }
    } else {
        if (lang === 'en') {
            html += `
                <div class="result-section">
                    <h4>✅ Self-Care Recommended</h4>
                    <p>Your symptoms appear mild. Self-care and monitoring should be sufficient for now.</p>
                </div>
                <div class="result-section">
                    <h4>🏠 Home Care Tips:</h4>
                    <ul>
                        ${getHomeCareTips(symptom, 'en')}
                    </ul>
                </div>
                <div class="result-section">
                    <h4>👨‍⚕️ When to See a Doctor:</h4>
                    <ul>
                        <li>If symptoms persist for more than 3 days</li>
                        <li>If symptoms get worse</li>
                        <li>If you develop new symptoms</li>
                    </ul>
                </div>
            `;
        } else {
            html += `
                <div class="result-section">
                    <h4>✅ स्व-देखभाल की सिफारिश की जाती है</h4>
                    <p>आपके लक्षण हल्के प्रतीत होते हैं। अभी के लिए स्व-देखभाल और निगरानी पर्याप्त होनी चाहिए।</p>
                </div>
                <div class="result-section">
                    <h4>🏠 घरेलू देखभाल युक्तियाँ:</h4>
                    <ul>
                        ${getHomeCareTips(symptom, 'hi')}
                    </ul>
                </div>
                <div class="result-section">
                    <h4>👨‍⚕️ डॉक्टर से कब मिलें:</h4>
                    <ul>
                        <li>यदि लक्षण 3 दिनों से अधिक बने रहते हैं</li>
                        <li>यदि लक्षण बिगड़ते हैं</li>
                        <li>यदि आप नए लक्षण विकसित करते हैं</li>
                    </ul>
                </div>
            `;
        }
    }
    
    html += `<button class="btn btn-primary mt-2" onclick="closeSymptomGuidance()">${lang === 'en' ? 'Close' : 'बंद करें'}</button>`;
    html += '</div>';
    
    return html;
}

function getRecommendedDoctor(symptom, lang) {
    const doctorMap = {
        'fever': lang === 'en' ? 'General Physician' : 'सामान्य चिकित्सक',
        'pain': lang === 'en' ? 'General Physician' : 'सामान्य चिकित्सक',
        'cough': lang === 'en' ? 'General Physician or ENT Specialist' : 'सामान्य चिकित्सक या ENT विशेषज्ञ',
        'stomach': lang === 'en' ? 'Gastroenterologist' : 'पेट रोग विशेषज्ञ',
        'breathing': lang === 'en' ? 'Pulmonologist (Lung Specialist)' : 'फेफड़े के विशेषज्ञ',
        'other': lang === 'en' ? 'General Physician' : 'सामान्य चिकित्सक'
    };
    return doctorMap[symptom] || (lang === 'en' ? 'General Physician' : 'सामान्य चिकित्सक');
}

function getHomeCareTips(symptom, lang) {
    const tipsMap = {
        'fever': lang === 'en' ? 
            '<li>Rest and drink plenty of fluids</li><li>Take paracetamol if needed</li><li>Use cool compress on forehead</li>' :
            '<li>आराम करें और खूब तरल पदार्थ पिएं</li><li>यदि आवश्यक हो तो पैरासिटामोल लें</li><li>माथे पर ठंडा सेंक करें</li>',
        'pain': lang === 'en' ?
            '<li>Rest the affected area</li><li>Apply ice pack (first 48 hours)</li><li>Take pain reliever if needed</li>' :
            '<li>प्रभावित क्षेत्र को आराम दें</li><li>आइस पैक लगाएं (पहले 48 घंटे)</li><li>यदि आवश्यक हो तो दर्द निवारक लें</li>',
        'cough': lang === 'en' ?
            '<li>Stay hydrated</li><li>Use honey or warm water</li><li>Avoid cold air and smoke</li>' :
            '<li>हाइड्रेटेड रहें</li><li>शहद या गर्म पानी का उपयोग करें</li><li>ठंडी हवा और धुएं से बचें</li>',
        'stomach': lang === 'en' ?
            '<li>Eat light, bland foods</li><li>Stay hydrated with water/ORS</li><li>Avoid spicy and oily foods</li>' :
            '<li>हल्का, सादा भोजन खाएं</li><li>पानी/ORS से हाइड्रेटेड रहें</li><li>मसालेदार और तैलीय भोजन से बचें</li>',
        'breathing': lang === 'en' ?
            '<li>Sit upright</li><li>Practice slow, deep breathing</li><li>Avoid triggers like smoke</li>' :
            '<li>सीधे बैठें</li><li>धीमी, गहरी सांस लेने का अभ्यास करें</li><li>धुएं जैसे ट्रिगर से बचें</li>',
        'other': lang === 'en' ?
            '<li>Rest adequately</li><li>Stay hydrated</li><li>Monitor your symptoms</li>' :
            '<li>पर्याप्त आराम करें</li><li>हाइड्रेटेड रहें</li><li>अपने लक्षणों की निगरानी करें</li>'
    };
    return tipsMap[symptom] || tipsMap['other'];
}

function getWarningSigns(symptom, lang) {
    if (lang === 'en') {
        return `
            <li>Very high fever (above 103°F / 39.5°C)</li>
            <li>Severe pain that doesn't improve</li>
            <li>Difficulty breathing or chest pain</li>
            <li>Confusion or extreme weakness</li>
        `;
    } else {
        return `
            <li>बहुत तेज बुखार (103°F / 39.5°C से ऊपर)</li>
            <li>गंभीर दर्द जो ठीक नहीं होता</li>
            <li>सांस लेने में कठिनाई या सीने में दर्द</li>
            <li>भ्रम या अत्यधिक कमजोरी</li>
        `;
    }
}

// ========================================
// PRESCRIPTION EXPLAINER
// ========================================
function openPrescriptionExplainer() {
    const modal = document.getElementById('prescriptionExplainerModal');
    document.getElementById('medicineExplanation').innerHTML = '';
    modal.style.display = 'block';
}

function closePrescriptionExplainer() {
    document.getElementById('prescriptionExplainerModal').style.display = 'none';
}

function explainMedicine() {
    const input = document.getElementById('medicineSearch');
    const medicineName = input.value.trim().toLowerCase();
    const resultDiv = document.getElementById('medicineExplanation');
    const lang = APP_STATE.currentLanguage;
    
    if (!medicineName) {
        resultDiv.innerHTML = `<p style="color: var(--red);">${lang === 'en' ? 'Please enter a medicine name.' : 'कृपया दवा का नाम दर्ज करें।'}</p>`;
        return;
    }
    
    // Show loading
    resultDiv.innerHTML = `<div class="loading-spinner"><div class="spinner"></div><p>${lang === 'en' ? 'Searching...' : 'खोज रहे हैं...'}</p></div>`;
    
    setTimeout(() => {
        let found = false;
        for (const [key, value] of Object.entries(AI_KNOWLEDGE.medicines)) {
            if (medicineName.includes(key) || key.includes(medicineName)) {
                resultDiv.innerHTML = formatMedicineDetail(value, lang);
                found = true;
                break;
            }
        }
        
        if (!found) {
            resultDiv.innerHTML = generateGenericMedicineInfo(medicineName, lang);
        }
    }, 1000);
}

function formatMedicineDetail(medData, lang) {
    if (lang === 'en') {
        return `
            <div class="medicine-detail">
                <h3>${medData.name}</h3>
                <div class="detail-section">
                    <h4>💊 What is it used for?</h4>
                    <p>${medData.usedFor}</p>
                </div>
                <div class="detail-section">
                    <h4>📋 Common Uses:</h4>
                    <ul>
                        ${medData.commonUses.map(use => `<li>${use}</li>`).join('')}
                    </ul>
                </div>
                <div class="detail-section">
                    <h4>⏰ Typical Dosage:</h4>
                    <p>${medData.dosage}</p>
                </div>
                <div class="detail-section">
                    <h4>⚠️ Important Precautions:</h4>
                    <ul>
                        ${medData.precautions.map(precaution => `<li>${precaution}</li>`).join('')}
                    </ul>
                </div>
                <div class="medicine-disclaimer">
                    <strong>⚕️ Important:</strong> This is general information only. Always follow your doctor's prescription exactly as given. Do not self-medicate. If you have questions about your medication, consult your healthcare provider.
                </div>
            </div>
        `;
    } else {
        return `
            <div class="medicine-detail">
                <h3>${medData.nameHi}</h3>
                <div class="detail-section">
                    <h4>💊 इसका उपयोग किस लिए किया जाता है?</h4>
                    <p>${medData.usedForHi}</p>
                </div>
                <div class="detail-section">
                    <h4>📋 सामान्य उपयोग:</h4>
                    <ul>
                        ${medData.commonUsesHi.map(use => `<li>${use}</li>`).join('')}
                    </ul>
                </div>
                <div class="detail-section">
                    <h4>⏰ सामान्य खुराक:</h4>
                    <p>${medData.dosageHi}</p>
                </div>
                <div class="detail-section">
                    <h4>⚠️ महत्वपूर्ण सावधानियां:</h4>
                    <ul>
                        ${medData.precautionsHi.map(precaution => `<li>${precaution}</li>`).join('')}
                    </ul>
                </div>
                <div class="medicine-disclaimer">
                    <strong>⚕️ महत्वपूर्ण:</strong> यह केवल सामान्य जानकारी है। हमेशा अपने डॉक्टर के नुस्खे का पालन ठीक उसी तरह करें जैसा दिया गया है। स्व-चिकित्सा न करें। यदि आपके पास अपनी दवा के बारे में प्रश्न हैं, तो अपने स्वास्थ्य सेवा प्रदाता से परामर्श करें।
                </div>
            </div>
        `;
    }
}

function generateGenericMedicineInfo(medicineName, lang) {
    if (lang === 'en') {
        return `
            <div class="medicine-detail">
                <h3>${medicineName.charAt(0).toUpperCase() + medicineName.slice(1)}</h3>
                <div class="detail-section">
                    <p>I don't have specific information about "${medicineName}" in my database yet.</p>
                    <h4>📋 General Advice:</h4>
                    <ul>
                        <li>Always follow your doctor's prescription exactly</li>
                        <li>Take the complete course even if you feel better</li>
                        <li>Don't share your medicine with others</li>
                        <li>Store medicines as per instructions</li>
                        <li>Check expiry date before taking</li>
                    </ul>
                </div>
                <div class="detail-section">
                    <h4>❓ Questions to Ask Your Doctor:</h4>
                    <ul>
                        <li>What is this medicine for?</li>
                        <li>How and when should I take it?</li>
                        <li>What are possible side effects?</li>
                        <li>What should I avoid while taking it?</li>
                    </ul>
                </div>
                <div class="medicine-disclaimer">
                    <strong>⚕️ Important:</strong> For detailed information about this specific medicine, please consult your healthcare provider or pharmacist.
                </div>
            </div>
        `;
    } else {
        return `
            <div class="medicine-detail">
                <h3>${medicineName.charAt(0).toUpperCase() + medicineName.slice(1)}</h3>
                <div class="detail-section">
                    <p>मेरे डेटाबेस में अभी तक "${medicineName}" के बारे में विशिष्ट जानकारी नहीं है।</p>
                    <h4>📋 सामान्य सलाह:</h4>
                    <ul>
                        <li>हमेशा अपने डॉक्टर के नुस्खे का पालन ठीक उसी तरह करें</li>
                        <li>बेहतर महसूस करने पर भी पूरा कोर्स लें</li>
                        <li>अपनी दवा दूसरों के साथ साझा न करें</li>
                        <li>निर्देशों के अनुसार दवाओं को स्टोर करें</li>
                        <li>लेने से पहले समाप्ति तिथि जांचें</li>
                    </ul>
                </div>
                <div class="detail-section">
                    <h4>❓ अपने डॉक्टर से पूछने के लिए प्रश्न:</h4>
                    <ul>
                        <li>यह दवा किस लिए है?</li>
                        <li>मुझे इसे कैसे और कब लेना चाहिए?</li>
                        <li>संभावित दुष्प्रभाव क्या हैं?</li>
                        <li>इसे लेते समय मुझे क्या बचना चाहिए?</li>
                    </ul>
                </div>
                <div class="medicine-disclaimer">
                    <strong>⚕️ महत्वपूर्ण:</strong> इस विशिष्ट दवा के बारे में विस्तृत जानकारी के लिए, कृपया अपने स्वास्थ्य सेवा प्रदाता या फार्मासिस्ट से परामर्श करें।
                </div>
            </div>
        `;
    }
}

// ========================================
// MEDICAL TERM TRANSLATOR
// ========================================
function openMedicalTermTranslator() {
    const modal = document.getElementById('medicalTermModal');
    document.getElementById('termTranslation').innerHTML = '';
    modal.style.display = 'block';
}

function closeMedicalTermTranslator() {
    document.getElementById('medicalTermModal').style.display = 'none';
}

function translateTerm() {
    const input = document.getElementById('termSearch');
    const term = input.value.trim().toLowerCase();
    translateSpecificTerm(term);
}

function translateSpecificTerm(term) {
    const resultDiv = document.getElementById('termTranslation');
    const lang = APP_STATE.currentLanguage;
    
    if (!term) {
        resultDiv.innerHTML = `<p style="color: var(--red);">${lang === 'en' ? 'Please enter a medical term.' : 'कृपया एक चिकित्सा शब्द दर्ज करें।'}</p>`;
        return;
    }
    
    // Show loading
    resultDiv.innerHTML = `<div class="loading-spinner"><div class="spinner"></div><p>${lang === 'en' ? 'Translating...' : 'अनुवाद कर रहे हैं...'}</p></div>`;
    
    setTimeout(() => {
        let found = false;
        for (const [key, value] of Object.entries(AI_KNOWLEDGE.medicalTerms)) {
            if (term.includes(key) || key.includes(term)) {
                resultDiv.innerHTML = formatTermTranslation(value, lang);
                found = true;
                break;
            }
        }
        
        if (!found) {
            resultDiv.innerHTML = generateGenericTermInfo(term, lang);
        }
    }, 800);
}

function formatTermTranslation(termData, lang) {
    return `
        <div class="term-translation-result">
            <div class="term-simple">
                <h3>${termData.simple}</h3>
                <p class="hindi-term">${termData.simpleHi}</p>
            </div>
            <div class="term-explanation">
                <h4>${lang === 'en' ? 'What does it mean?' : 'इसका क्या मतलब है?'}</h4>
                <p>${lang === 'en' ? termData.explanation : termData.explanationHi}</p>
            </div>
            ${termData.symptoms && termData.symptoms.length > 0 ? `
                <div class="term-symptoms">
                    <h4>${lang === 'en' ? 'Common Signs:' : 'सामान्य संकेत:'}</h4>
                    <ul>
                        ${(lang === 'en' ? termData.symptoms : termData.symptomsHi).map(symptom => `<li>${symptom}</li>`).join('')}
                    </ul>
                </div>
            ` : ''}
            <div class="term-disclaimer">
                💡 ${lang === 'en' ? 'This is simplified educational information. For medical advice, always consult a healthcare professional.' : 'यह सरलीकृत शैक्षिक जानकारी है। चिकित्सा सलाह के लिए, हमेशा स्वास्थ्य पेशेवर से परामर्श करें।'}
            </div>
        </div>
    `;
}

function generateGenericTermInfo(term, lang) {
    if (lang === 'en') {
        return `
            <div class="term-translation-result">
                <h3>${term.charAt(0).toUpperCase() + term.slice(1)}</h3>
                <p>I don't have a translation for "${term}" in my current database.</p>
                <div class="term-explanation">
                    <h4>💡 What you can do:</h4>
                    <ul>
                        <li>Ask your doctor to explain this term in simple language</li>
                        <li>Try searching for related common terms</li>
                        <li>Check your medical report for context</li>
                    </ul>
                </div>
                <p class="term-tip"><strong>Tip:</strong> Many medical terms come from Latin or Greek. Don't hesitate to ask your healthcare provider to explain them!</p>
            </div>
        `;
    } else {
        return `
            <div class="term-translation-result">
                <h3>${term.charAt(0).toUpperCase() + term.slice(1)}</h3>
                <p>मेरे वर्तमान डेटाबेस में "${term}" का अनुवाद नहीं है।</p>
                <div class="term-explanation">
                    <h4>💡 आप क्या कर सकते हैं:</h4>
                    <ul>
                        <li>अपने डॉक्टर से इस शब्द को सरल भाषा में समझाने के लिए कहें</li>
                        <li>संबंधित सामान्य शब्दों को खोजने का प्रयास करें</li>
                        <li>संदर्भ के लिए अपनी चिकित्सा रिपोर्ट जांचें</li>
                    </ul>
                </div>
                <p class="term-tip"><strong>टिप:</strong> कई चिकित्सा शब्द लैटिन या ग्रीक से आते हैं। अपने स्वास्थ्य सेवा प्रदाता से उन्हें समझाने के लिए कहने में संकोच न करें!</p>
            </div>
        `;
    }
}

// ========================================
// DAILY HEALTH TIPS GENERATOR
// ========================================
function openHealthTips() {
    const modal = document.getElementById('healthTipsModal');
    const content = document.getElementById('healthTipsContent');
    const lang = APP_STATE.currentLanguage;
    
    // Get today's tip (based on date)
    const dayIndex = new Date().getDate() % AI_KNOWLEDGE.preventiveTips.length;
    const tip = AI_KNOWLEDGE.preventiveTips[dayIndex];
    
    content.innerHTML = `
        <div class="health-tip-card">
            <div class="tip-header">
                <h3>🌟 ${lang === 'en' ? 'Today\'s Health Tip' : 'आज की स्वास्थ्य युक्ति'}</h3>
                <span class="tip-date">${new Date().toLocaleDateString(lang === 'en' ? 'en-IN' : 'hi-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div class="tip-content">
                <p class="tip-text">${lang === 'en' ? tip.tip : tip.tipHi}</p>
                <div class="tip-category">${getCategoryLabel(tip.category, lang)}</div>
            </div>
            <button class="btn btn-primary" onclick="getRandomTip()">${lang === 'en' ? 'Get Another Tip' : 'एक और युक्ति प्राप्त करें'}</button>
        </div>
    `;
    
    modal.style.display = 'block';
}

function closeHealthTips() {
    document.getElementById('healthTipsModal').style.display = 'none';
}

function getRandomTip() {
    const content = document.getElementById('healthTipsContent');
    const lang = APP_STATE.currentLanguage;
    
    const randomIndex = Math.floor(Math.random() * AI_KNOWLEDGE.preventiveTips.length);
    const tip = AI_KNOWLEDGE.preventiveTips[randomIndex];
    
    content.innerHTML = `
        <div class="health-tip-card">
            <div class="tip-header">
                <h3>💡 ${lang === 'en' ? 'Health Tip' : 'स्वास्थ्य युक्ति'}</h3>
            </div>
            <div class="tip-content">
                <p class="tip-text">${lang === 'en' ? tip.tip : tip.tipHi}</p>
                <div class="tip-category">${getCategoryLabel(tip.category, lang)}</div>
            </div>
            <button class="btn btn-primary" onclick="getRandomTip()">${lang === 'en' ? 'Get Another Tip' : 'एक और युक्ति प्राप्त करें'}</button>
        </div>
    `;
}

function getCategoryLabel(category, lang) {
    const categoryMap = {
        'hydration': { en: '💧 Hydration', hi: '💧 जलयोजन' },
        'exercise': { en: '🏃 Exercise', hi: '🏃 व्यायाम' },
        'nutrition': { en: '🥗 Nutrition', hi: '🥗 पोषण' },
        'sleep': { en: '😴 Sleep', hi: '😴 नींद' },
        'hygiene': { en: '🧼 Hygiene', hi: '🧼 स्वच्छता' },
        'mental': { en: '🧠 Mental Health', hi: '🧠 मानसिक स्वास्थ्य' },
        'checkup': { en: '🏥 Regular Checkup', hi: '🏥 नियमित जांच' },
        'posture': { en: '🧍 Posture', hi: '🧍 मुद्रा' }
    };
    
    return categoryMap[category] ? (lang === 'en' ? categoryMap[category].en : categoryMap[category].hi) : category;
}

// ========================================
// DOCTOR RECOMMENDATION TOOL
// ========================================
function openDoctorRecommendation() {
    const modal = document.getElementById('doctorRecommendationModal');
    document.getElementById('doctorRecommendationResult').innerHTML = '';
    modal.style.display = 'block';
}

function closeDoctorRecommendation() {
    document.getElementById('doctorRecommendationModal').style.display = 'none';
}

function recommendDoctor() {
    const input = document.getElementById('concernInput');
    const concern = input.value.trim().toLowerCase();
    const resultDiv = document.getElementById('doctorRecommendationResult');
    const lang = APP_STATE.currentLanguage;
    
    if (!concern) {
        resultDiv.innerHTML = `<p style="color: var(--red);">${lang === 'en' ? 'Please describe your health concern.' : 'कृपया अपनी स्वास्थ्य चिंता का वर्णन करें।'}</p>`;
        return;
    }
    
    // Show loading
    resultDiv.innerHTML = `<div class="loading-spinner"><div class="spinner"></div><p>${lang === 'en' ? 'Finding specialist...' : 'विशेषज्ञ ढूंढ रहे हैं...'}</p></div>`;
    
    setTimeout(() => {
        let recommendations = [];
        
        // Search through all doctor categories
        for (const [key, data] of Object.entries(AI_KNOWLEDGE.doctorRecommendations)) {
            for (const keyword of data.keywords) {
                if (concern.includes(keyword)) {
                    recommendations.push(data);
                    break;
                }
            }
        }
        
        // Remove duplicates
        recommendations = [...new Map(recommendations.map(item => [item.specialist, item])).values()];
        
        if (recommendations.length === 0) {
            recommendations.push(AI_KNOWLEDGE.doctorRecommendations.general);
        }
        
        resultDiv.innerHTML = formatDoctorRecommendation(recommendations, lang);
    }, 1000);
}

function formatDoctorRecommendation(recommendations, lang) {
    let html = '<div class="doctor-recommendation-result">';
    
    html += `<h3>${lang === 'en' ? '👨‍⚕️ Recommended Specialists:' : '👨‍⚕️ अनुशंसित विशेषज्ञ:'}</h3>`;
    
    recommendations.forEach((rec, index) => {
        html += `
            <div class="doctor-rec-card">
                <h4>${index + 1}. ${lang === 'en' ? rec.specialist : rec.specialistHi}</h4>
                <p>${lang === 'en' ? rec.description : rec.descriptionHi}</p>
            </div>
        `;
    });
    
    html += `
        <div class="doctor-rec-tips">
            <h4>${lang === 'en' ? '📋 When you visit the doctor:' : '📋 जब आप डॉक्टर से मिलें:'}</h4>
            <ul>
                <li>${lang === 'en' ? 'Write down all your symptoms before the visit' : 'मिलने से पहले अपने सभी लक्षणों को लिख लें'}</li>
                <li>${lang === 'en' ? 'Bring any previous medical reports or prescriptions' : 'कोई भी पिछली चिकित्सा रिपोर्ट या नुस्खे लाएं'}</li>
                <li>${lang === 'en' ? 'Don\'t hesitate to ask questions about your condition' : 'अपनी स्थिति के बारे में प्रश्न पूछने में संकोच न करें'}</li>
                <li>${lang === 'en' ? 'Follow the doctor\'s advice and complete any prescribed treatment' : 'डॉक्टर की सलाह का पालन करें और किसी भी निर्धारित उपचार को पूरा करें'}</li>
            </ul>
        </div>
    `;
    
    html += '</div>';
    return html;
}

console.log('%c🤖 AI Features Loaded Successfully!', 'color: #10B981; font-size: 16px; font-weight: bold;');