// ==========================================
// AgriBids - Multilingual Support System
// ==========================================

// Language configurations
const languages = {
    en: {
        name: 'English',
        direction: 'ltr',
        fontFamily: 'Inter, Arial, sans-serif'
    },
    pn: {
        name: 'ਪੰਜਾਬੀ',
        direction: 'ltr',
        fontFamily: 'Noto Sans Gurmukhi, Arial, sans-serif'
    },
    sd: {
        name: 'سنڌي',
        direction: 'rtl',
        fontFamily: 'Noto Sans Arabic, Arial, sans-serif'
    }
};

// Current language state
let currentLanguage = localStorage.getItem('agribids_language') || 'en';

// Initialize language system
function initializeLanguage() {
    // Set the initial language
    changeLanguage(currentLanguage);
    
    // Update dropdown button text
    updateLanguageDropdown();
}

// Change language function
function changeLanguage(langCode) {
    if (!languages[langCode]) {
        console.error(`Language ${langCode} not supported`);
        return;
    }
    
    currentLanguage = langCode;
    const langConfig = languages[langCode];
    
    // Save to localStorage
    localStorage.setItem('agribids_language', langCode);
    
    // Update HTML attributes
    document.documentElement.lang = langCode;
    document.documentElement.dir = langConfig.direction;
    
    // Update body font family
    document.body.style.fontFamily = langConfig.fontFamily;
    
    // Update all translatable elements
    updateTranslatableElements();
    
    // Update dropdown button
    updateLanguageDropdown();
    
    // Trigger custom event for other components
    document.dispatchEvent(new CustomEvent('languageChanged', {
        detail: { language: langCode, config: langConfig }
    }));
}

// Update all elements with translation data attributes
function updateTranslatableElements() {
    const elements = document.querySelectorAll('[data-' + currentLanguage + ']');
    
    elements.forEach(element => {
        const translatedText = element.getAttribute('data-' + currentLanguage);
        if (translatedText) {
            // Handle different element types
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                if (element.type === 'submit' || element.type === 'button') {
                    element.value = translatedText;
                } else {
                    element.placeholder = translatedText;
                }
            } else if (element.tagName === 'IMG') {
                element.alt = translatedText;
            } else if (element.tagName === 'TITLE') {
                element.textContent = translatedText;
                document.title = translatedText;
            } else {
                element.textContent = translatedText;
            }
        }
    });
    
    // Handle special cases for RTL languages
    if (languages[currentLanguage].direction === 'rtl') {
        applyRTLStyles();
    } else {
        removeRTLStyles();
    }
}

// Apply RTL-specific styles
function applyRTLStyles() {
    document.body.classList.add('rtl-mode');
    
    // Update Bootstrap classes for RTL
    const elements = document.querySelectorAll('.me-2, .me-3, .ms-2, .ms-3, .ms-auto');
    elements.forEach(el => {
        el.classList.forEach(className => {
            if (className.startsWith('me-')) {
                el.classList.remove(className);
                el.classList.add(className.replace('me-', 'ms-'));
            } else if (className.startsWith('ms-')) {
                el.classList.remove(className);
                el.classList.add(className.replace('ms-', 'me-'));
            }
        });
    });
    
    // Update text alignment for certain elements
    const textElements = document.querySelectorAll('.text-end, .text-start');
    textElements.forEach(el => {
        if (el.classList.contains('text-end')) {
            el.classList.remove('text-end');
            el.classList.add('text-start');
        } else if (el.classList.contains('text-start')) {
            el.classList.remove('text-start');
            el.classList.add('text-end');
        }
    });
}

// Remove RTL-specific styles
function removeRTLStyles() {
    document.body.classList.remove('rtl-mode');
    
    // Restore original Bootstrap classes
    const elements = document.querySelectorAll('[class*="me-"], [class*="ms-"]');
    elements.forEach(el => {
        // This would require storing original classes - simplified approach
        // In a real implementation, you'd want to store original state
    });
}

// Update language dropdown button
function updateLanguageDropdown() {
    const dropdown = document.getElementById('languageDropdown');
    if (dropdown) {
        const langConfig = languages[currentLanguage];
        dropdown.innerHTML = `<i class="bi bi-translate"></i> ${langConfig.name}`;
    }
}

// Get current language
function getCurrentLanguage() {
    return currentLanguage;
}

// Get translation for current language
function t(key, fallback = '') {
    const element = document.querySelector(`[data-key="${key}"]`);
    if (element) {
        return element.getAttribute('data-' + currentLanguage) || fallback;
    }
    return fallback;
}

// Add translation support to dynamically created elements
function addTranslation(element, translations) {
    Object.keys(translations).forEach(langCode => {
        element.setAttribute('data-' + langCode, translations[langCode]);
    });
    
    // Apply current language immediately
    const currentTranslation = translations[currentLanguage];
    if (currentTranslation) {
        if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
            if (element.type === 'submit' || element.type === 'button') {
                element.value = currentTranslation;
            } else {
                element.placeholder = currentTranslation;
            }
        } else {
            element.textContent = currentTranslation;
        }
    }
}

// Format numbers according to locale
function formatNumber(number, options = {}) {
    const localeMap = {
        en: 'en-US',
        pn: 'pa-IN',
        sd: 'sd-PK'
    };

    const locale = localeMap[currentLanguage] || 'en-US';
    return new Intl.NumberFormat(locale, options).format(number);
}

// Format currency
function formatCurrency(amount, currency = 'PKR') {
    return formatNumber(amount, {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
}

// Format dates
function formatDate(date, options = {}) {
    const localeMap = {
        en: 'en-US',
        pn: 'pa-IN',
        sd: 'sd-PK'
    };

    const locale = localeMap[currentLanguage] || 'en-US';
    const defaultOptions = {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };

    return new Intl.DateTimeFormat(locale, { ...defaultOptions, ...options }).format(date);
}

// Voice synthesis for accessibility (if supported)
function speakText(text, lang = currentLanguage) {
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        
        // Map languages to speech synthesis language codes
        const speechLangMap = {
            en: 'en-US',
            pn: 'pa-IN',
            sd: 'sd-PK'
        };
        
        utterance.lang = speechLangMap[lang] || 'en-US';
        utterance.rate = 0.8; // Slightly slower for better comprehension
        utterance.pitch = 1;
        utterance.volume = 0.8;
        
        speechSynthesis.speak(utterance);
    }
}

// Handle language detection from browser
function detectBrowserLanguage() {
    const browserLang = navigator.language || navigator.userLanguage;
    
    // Map browser language codes to our language codes
    const langMap = {
        'en': 'en',
        'en-US': 'en',
        'en-GB': 'en',
        'pa': 'pn',
        'pa-IN': 'pn',
        'sd': 'sd',
        'sd-PK': 'sd'
    };
    
    const detectedLang = langMap[browserLang] || langMap[browserLang.split('-')[0]];
    
    if (detectedLang && !localStorage.getItem('agribids_language')) {
        return detectedLang;
    }
    
    return currentLanguage;
}

// Initialize on DOM content loaded
document.addEventListener('DOMContentLoaded', function() {
    // Detect browser language if no saved preference
    if (!localStorage.getItem('agribids_language')) {
        currentLanguage = detectBrowserLanguage();
    }
    
    initializeLanguage();
    
    // Handle language change events
    document.addEventListener('languageChanged', function(event) {
        console.log('Language changed to:', event.detail.language);
        
        // Update any dynamic content that needs language-specific formatting
        updateDynamicContent();
    });
});

// Update dynamic content (prices, dates, etc.)
function updateDynamicContent() {
    // Update market rates with proper number formatting
    const marketRates = document.querySelectorAll('.market-ticker span');
    marketRates.forEach(rate => {
        const text = rate.textContent;
        const match = text.match(/Rs\s*([\d,]+)/);
        if (match) {
            const amount = parseInt(match[1].replace(/,/g, ''));
            const formatted = formatCurrency(amount);
            rate.textContent = text.replace(/Rs\s*[\d,]+/, formatted);
        }
    });
    
    // Update any timestamps
    const timestamps = document.querySelectorAll('[data-timestamp]');
    timestamps.forEach(el => {
        const timestamp = parseInt(el.getAttribute('data-timestamp'));
        if (timestamp) {
            const date = new Date(timestamp);
            el.textContent = formatDate(date);
        }
    });
}

// Export functions for global use
window.AgriBidsLang = {
    changeLanguage,
    getCurrentLanguage,
    t,
    addTranslation,
    formatNumber,
    formatCurrency,
    formatDate,
    speakText
};
