# Voice Translator Website

A modern, responsive web application that allows users to speak in one language and hear the translation in another language using advanced browser APIs.

<img width="1453" height="757" alt="image" src="https://github.com/user-attachments/assets/01c933c6-65eb-4de1-aed6-42f1037dc6bc" />
<img width="1242" height="308" alt="image" src="https://github.com/user-attachments/assets/24112364-af7f-4587-9447-b7af9662819d" />



## 🌟 Features

### Core Functionality
- **Real-time Speech Recognition**: Convert spoken words to text using the Web Speech API
- **Multi-language Support**: Support for 12 major languages including English, Spanish, French, German, Italian, Portuguese, Russian, Chinese, Japanese, Korean, Arabic, and Hindi
- **Audio Recording**: Record and playback your original speech
- **Text Translation**: Translate recognized speech to target language
- **Text-to-Speech**: Hear the translation spoken in the target language
- **Language Swapping**: Quickly swap source and target languages

### User Interface
- **Modern Design**: Clean, professional interface with gradient backgrounds
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **Visual Feedback**: Recording indicators, loading states, and smooth animations
- **Intuitive Controls**: Easy-to-use buttons with clear icons and labels
- **Error Handling**: User-friendly error messages and guidance

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager
- Modern web browser with Web Speech API support (Chrome, Edge, Safari)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd voice-translator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application

### Building for Production

```bash
# Build the project
npm run build

# Preview the production build
npm run preview
```

## 🎯 How to Use

### Step-by-Step Guide

1. **Select Languages**
   - Choose your source language (the language you'll speak in)
   - Choose your target language (the language you want to hear the translation in)
   - Use the swap button to quickly exchange source and target languages

2. **Record Your Speech**
   - Click the microphone button to start recording
   - Speak clearly in your selected source language
   - Click the microphone button again to stop recording
   - You'll see your speech converted to text in real-time

3. **Play Your Recording**
   - Click the play button to hear your original recording
   - Click the stop button to pause playback

4. **Translate and Convert**
   - Click the speaker button to translate your speech
   - The app will translate the text and speak it in your target language
   - View both original and translated text side by side

## 🛠️ Technical Stack

### Frontend Technologies
- **React 18**: Modern React with hooks and functional components
- **TypeScript**: Type-safe development with full IntelliSense support
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Vite**: Fast build tool and development server
- **Lucide React**: Beautiful, customizable icons

### Browser APIs
- **Web Speech API**: Speech recognition and synthesis
- **MediaRecorder API**: Audio recording functionality
- **getUserMedia API**: Microphone access

### Development Tools
- **ESLint**: Code linting and quality assurance
- **TypeScript ESLint**: TypeScript-specific linting rules
- **PostCSS**: CSS processing and optimization
- **Autoprefixer**: Automatic vendor prefixing

## 🌍 Supported Languages

| Language | Code | Speech Recognition | Text-to-Speech |
|----------|------|-------------------|----------------|
| English | en | ✅ en-US | ✅ |
| Spanish | es | ✅ es-ES | ✅ |
| French | fr | ✅ fr-FR | ✅ |
| German | de | ✅ de-DE | ✅ |
| Italian | it | ✅ it-IT | ✅ |
| Portuguese | pt | ✅ pt-PT | ✅ |
| Russian | ru | ✅ ru-RU | ✅ |
| Chinese | zh | ✅ zh-CN | ✅ |
| Japanese | ja | ✅ ja-JP | ✅ |
| Korean | ko | ✅ ko-KR | ✅ |
| Arabic | ar | ✅ ar-SA | ✅ |
| Hindi | hi | ✅ hi-IN | ✅ |

## 🔧 Configuration

### Environment Variables
No environment variables are required for basic functionality. The app uses browser APIs directly.

### Browser Permissions
The application requires the following browser permissions:
- **Microphone Access**: Required for speech recording and recognition
- **Audio Playback**: Required for playing recorded audio and translations

## 📱 Browser Compatibility

### Fully Supported
- **Chrome 25+**: Full Web Speech API support
- **Edge 79+**: Full Web Speech API support
- **Safari 14.1+**: Full Web Speech API support

### Limited Support
- **Firefox**: Limited Web Speech API support (speech synthesis only)
- **Mobile browsers**: Varies by platform and version

### Required Features
- Web Speech API (SpeechRecognition)
- Web Speech API (SpeechSynthesis)
- MediaRecorder API
- getUserMedia API

## 🎨 Design System

### Color Palette
- **Primary Blue**: #3B82F6 (Buttons, accents)
- **Purple**: #8B5CF6 (Convert button, gradients)
- **Green**: #10B981 (Play button, success states)
- **Red**: #EF4444 (Record button, error states)
- **Gray Scale**: #F9FAFB to #111827 (Text, backgrounds)

### Typography
- **Font Family**: System fonts (Inter, SF Pro, Segoe UI)
- **Headings**: Bold weights with proper hierarchy
- **Body Text**: Regular weight with 150% line height
- **Code**: Monospace font for technical elements

### Spacing System
- **Base Unit**: 4px (0.25rem)
- **Scale**: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px
- **Consistent margins and padding throughout**

## 🚨 Troubleshooting

### Common Issues

**"Speech recognition is not supported"**
- Use a supported browser (Chrome, Edge, Safari)
- Ensure you're using HTTPS (required for microphone access)
- Check browser permissions for microphone access

**"Error accessing microphone"**
- Grant microphone permissions when prompted
- Check system microphone settings
- Ensure no other applications are using the microphone

**"Translation failed"**
- Check your internet connection
- Try recording again with clearer speech
- Ensure the source language matches your speech

**No audio playback**
- Check system volume settings
- Ensure browser audio is not muted
- Try refreshing the page

### Performance Tips
- Use a quiet environment for better speech recognition
- Speak clearly and at a moderate pace
- Ensure stable internet connection for translations
- Close unnecessary browser tabs to free up resources

## 🔮 Future Enhancements

### Planned Features
- **Real Translation API**: Integration with Google Translate or similar service
- **Offline Mode**: Cached translations for common phrases
- **Voice Training**: Personalized speech recognition improvement
- **Conversation Mode**: Back-and-forth translation for conversations
- **Export Options**: Save translations as text or audio files
- **Custom Languages**: Support for additional language pairs
- **Accent Selection**: Choose specific regional accents for speech synthesis

### Technical Improvements
- **Progressive Web App**: Offline functionality and app-like experience
- **WebRTC Integration**: Real-time translation for video calls
- **AI Enhancement**: Improved translation accuracy with machine learning
- **Cloud Storage**: Save translation history across devices

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

### Development Guidelines
1. Follow the existing code style and TypeScript conventions
2. Add appropriate type definitions for new features
3. Test your changes across different browsers
4. Update documentation for new features
5. Ensure responsive design principles are maintained

## 📞 Support

If you encounter any issues or have questions:
1. Check the troubleshooting section above
2. Search existing issues in the repository
3. Create a new issue with detailed information about your problem
4. Include browser version, operating system, and steps to reproduce

## 🙏 Acknowledgments

- **Web Speech API**: For enabling speech recognition and synthesis
- **Tailwind CSS**: For the beautiful and responsive design system
- **Lucide React**: For the clean and consistent iconography
- **Vite**: For the fast and efficient development experience
- **React Team**: For the powerful and flexible frontend framework

---

**Made with ❤️ using modern web technologies**
