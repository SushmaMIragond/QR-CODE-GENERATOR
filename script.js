document.addEventListener('DOMContentLoaded', function() {
    const contentType = document.getElementById('content-type');
    const contentInput = document.getElementById('content-input');
    const qrSize = document.getElementById('qr-size');
    const generateBtn = document.getElementById('generate-btn');
    const downloadBtn = document.getElementById('download-btn');
    const qrcodeDiv = document.getElementById('qrcode');
    
    let currentQRCode = null;
    
    // Update placeholder based on content type
    contentType.addEventListener('change', function() {
        switch(this.value) {
            case 'url':
                contentInput.placeholder = 'https://example.com';
                break;
            case 'text':
                contentInput.placeholder = 'Enter your text here';
                break;
            case 'email':
                contentInput.placeholder = 'email@example.com';
                break;
            case 'phone':
                contentInput.placeholder = '+1234567890';
                break;
            case 'wifi':
                contentInput.placeholder = 'WIFI:S:NetworkName;T:WPA;P:Password;;';
                break;
        }
    });
    
    // Generate QR code
    generateBtn.addEventListener('click', function() {
        const content = contentInput.value.trim();
        const type = contentType.value;
        const size = parseInt(qrSize.value);
        
        if (!content) {
            alert('Please enter content to generate QR code');
            return;
        }
        
        let qrContent = content;
        
        // Format content based on type
        switch(type) {
            case 'url':
                if (!qrContent.startsWith('http://') && !qrContent.startsWith('https://')) {
                    qrContent = 'https://' + qrContent;
                }
                break;
            case 'email':
                qrContent = 'mailto:' + qrContent;
                break;
            case 'phone':
                qrContent = 'tel:' + qrContent;
                break;
            // wifi format is already correct if user follows placeholder pattern
        }
        
        // Clear previous QR code
        if (currentQRCode) {
            qrcodeDiv.innerHTML = '';
        }
        
        // Generate new QR code
        QRCode.toDataURL(qrContent, {
            width: size,
            height: size,
            margin: 1,
            color: {
                dark: '#000000',
                light: '#ffffff'
            }
        }, function(err, url) {
            if (err) {
                console.error(err);
                alert('Error generating QR code');
                return;
            }
            
            const img = document.createElement('img');
            img.src = url;
            img.alt = 'QR Code';
            img.id = 'qr-image';
            qrcodeDiv.appendChild(img);
            
            currentQRCode = url;
        });
    });
    
    // Download QR code
    downloadBtn.addEventListener('click', function() {
        if (!currentQRCode) {
            alert('Please generate a QR code first');
            return;
        }
        
        const link = document.createElement('a');
        link.download = 'qrcode.png';
        link.href = currentQRCode;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });
    
    // Generate a default QR code on page load
   // contentInput.value = 'https://github.com';
    //generateBtn.click();
});