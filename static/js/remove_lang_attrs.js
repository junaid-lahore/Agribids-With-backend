const fs = require('fs');
const path = require('path');

function removeLangAttributes(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Remove data-pn attributes (Punjabi)
        content = content.replace(/\s+data-pn="[^"]*"/g, '');
        
        // Remove data-sd attributes (Sindhi)
        content = content.replace(/\s+data-sd="[^"]*"/g, '');
        
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Processed: ${filePath}`);
        
    } catch (error) {
        console.error(`Error processing ${filePath}:`, error.message);
    }
}

function main() {
    const htmlFiles = [
        'index.html',
        'pages/login.html',
        'pages/register.html',
        'pages/cart.html',
        'pages/farmer-dashboard.html',
        'pages/features.html',
        'agribid-checkout.html',
        'agribid-product.html',
        'agribid-shop.html'
    ];
    
    htmlFiles.forEach(filePath => {
        if (fs.existsSync(filePath)) {
            removeLangAttributes(filePath);
        } else {
            console.log(`File not found: ${filePath}`);
        }
    });
}

main();
