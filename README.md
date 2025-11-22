# QR Generator & Scanner 🎯

A modern, user-friendly web application for generating and scanning QR codes. Create QR codes instantly from any text or URL, and scan existing QR codes using your camera or by uploading images.

![QR Code Generator](https://img.shields.io/badge/QR-Generator-10b981?style=for-the-badge&logo=qrcode&logoColor=white)
![QR Code Scanner](https://img.shields.io/badge/QR-Scanner-10b981?style=for-the-badge&logo=scanner&logoColor=white)

## ✨ Features

### 🎨 Modern Design
- **Dark/Light Mode**: Toggle between themes for comfortable viewing
- **Beautiful UI**: Clean, modern interface with emerald, gray, brown, and cream color scheme
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Rounded Buttons**: Smooth, modern button design with hover effects

### 📱 QR Code Generation
- Generate QR codes from any text, URL, or data
- Instant generation with real-time preview
- Support for various QR code types:
  - Website URLs
  - Contact information
  - Wi-Fi passwords
  - Plain text
  - And more!

### 🔍 QR Code Scanning
- **Camera Scanning**: Scan QR codes directly using your device's camera
- **Image Upload**: Upload and scan QR codes from your local storage
- **Multiple Formats**: Supports various QR code formats and types
- **Instant Results**: Get decrypted content immediately

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- For camera scanning: A device with camera access permissions

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/QR-GeneratorAndScanner.git
   ```

2. **Navigate to the project directory**
   ```bash
   cd QR-GeneratorAndScanner
   ```

3. **Open the application**
   - Simply open `index.html` in your web browser
   - Or use a local server:
     ```bash
     # Using Python
     python -m http.server 8000

     # Using Node.js (http-server)
     npx http-server
     ```

4. **Access the application**
   - Open your browser and go to `http://localhost:8000`
   - The app will automatically redirect to the QR Generator page

## 📖 How to Use

### Generating QR Codes

1. **Navigate to the Generator**
   - The app opens on the QR Generator page by default
   - Or click "Generate QR" from the Scanner page

2. **Enter Your Data**
   - Type any text, URL, or data in the input field
   - Examples:
     - Website: `https://example.com`
     - Text: `Hello, World!`
     - Wi-Fi: `WIFI:T:WPA;S:NetworkName;P:Password;;`

3. **Generate the QR Code**
   - Press `Enter` or click outside the input field
   - Your QR code will appear instantly on the right side

4. **Use Your QR Code**
   - Download or screenshot the QR code
   - Share it with others or use it for your needs

### Scanning QR Codes

1. **Navigate to the Scanner**
   - Click "Scan QR" button from the Generator page

2. **Choose Scanning Method**
   - **Camera Scan**: Click "Scan QR" to use your device camera
   - **Upload Image**: Click "Upload QR" to select an image file

3. **Get Results**
   - The decrypted content will appear below
   - If it's a URL, you can click to open it directly

### Dark/Light Mode

- Click the theme toggle button (moon/sun icon) in the top-right corner
- Your preference is saved automatically
- The theme persists across page reloads

## 🛠️ Technologies Used

### Frontend
- **HTML5**: Structure and semantics
- **CSS3**: Styling with modern features (CSS Variables, Flexbox, Grid)
- **JavaScript**: Core functionality and interactivity
- **jQuery**: DOM manipulation and event handling
- **Bootstrap 4**: Responsive grid system and components

### Libraries & APIs
- **QRCode.js**: QR code generation library
- **llqrcode.js**: QR code scanning and decoding
- **Font Awesome**: Icon library
- **Google Fonts**: Typography (Poppins, Aladin)

### Development Tools
- Modern code editor (VS Code, Sublime Text, etc.)
- Git for version control
- Local web server for development

## 🎨 Color Scheme

The application uses a carefully selected color palette:

- **Emerald** (`#10b981`): Primary actions and highlights
- **Gray** (`#6b7280`): Text and secondary elements
- **Brown** (`#92400e`): Accents and dark mode elements
- **Cream** (`#fef3c7`): Backgrounds and light mode elements

## 📱 Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🔒 Privacy & Security

- All processing happens locally in your browser
- No data is sent to external servers
- Camera access is only used for scanning (with your permission)
- No tracking or analytics

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Your Name**
- Portfolio: [Your Portfolio URL]
- Email: your.email@example.com

## 🙏 Acknowledgments

- [QRCode.js](https://github.com/davidshimjs/qrcodejs) for QR code generation
- [llqrcode.js](https://github.com/LazarSoft/jsqrcode) for QR code scanning
- Font Awesome for icons
- Google Fonts for typography

## 📊 Project Status

✅ **Active Development** - The project is actively maintained and updated.

---

<div align="center">

### ⭐ If you find this project helpful, please consider giving it a star!

Made with ❤️ for the developer community

</div>
