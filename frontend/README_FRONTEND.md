# Pregnancy Health Assistant - Frontend

A comprehensive React-based frontend application for maternal health support, featuring AI-powered assistants for pregnancy guidance, health risk prediction, postpartum depression screening, voice-based analysis, and ultrasound image classification.

## Features

### 1. **Chat Assistant** 💬

- Interactive chat interface for pregnancy-related questions
- Real-time responses from AI assistant
- Designed specifically for pregnant women's health concerns
- Message history with timestamps

### 2. **Health Risk Prediction** ⚕️

- Input vital signs: Age, Systolic BP, Diastolic BP, Blood Sugar, Body Temperature, Heart Rate
- Predicts risk level: Low Risk, Mid Risk, or High Risk
- Shows confidence level of prediction
- Real-time validation and error handling

### 3. **Postpartum Depression Screening** 👶

- 9-question screening questionnaire
- Covers: sadness, irritability, sleep issues, concentration, appetite, anxiety, guilt, and bonding
- Provides depression risk assessment with confidence score
- Includes medical disclaimer and recommendations

### 4. **Voice-Based Depression Detection** 🎙️

- Record audio directly from microphone
- Real-time recording with timer
- Audio playback for verification
- Analyzes voice patterns for depression indicators
- Supports WAV audio format

### 5. **Ultrasound Image Classifier** 🖼️

- Drag-and-drop image upload interface
- Supports JPG, PNG, and GIF formats
- Analyzes ultrasound images
- Detects anomalies and provides detailed classification
- Shows confidence level and detailed findings

## Technology Stack

- **React** - UI framework
- **Bootstrap 5** - CSS framework for responsive design
- **Axios** - HTTP client for API communication
- **CSS3** - Custom styling for each component

## Project Structure

```
src/
├── components/              # React components for each feature
│   ├── ChatAssistant.js
│   ├── ChatAssistant.css
│   ├── RiskPrediction.js
│   ├── RiskPrediction.css
│   ├── PostpartumQA.js
│   ├── PostpartumQA.css
│   ├── VoiceDetector.js
│   ├── VoiceDetector.css
│   ├── UltrasoundClassifier.js
│   └── UltrasoundClassifier.css
├── services/                # API configuration and services
│   ├── axiosConfig.js      # Centralized axios configuration
│   └── API_DOCUMENTATION.js # API endpoint documentation
├── App.js                   # Main application component
├── App.css                  # Application styling
├── index.js                 # Entry point
├── index.css                # Global styles
└── package.json
```

## Installation and Setup

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure API endpoint**
   - Open `src/services/axiosConfig.js`
   - Update the `baseURL` to match your backend server:

   ```javascript
   const api = axios.create({
     baseURL: "http://your-backend-url:port/api",
     // ...
   });
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

   The app will open at `http://localhost:3000`

4. **Build for production**
   ```bash
   npm run build
   ```

## API Integration

The application uses centralized axios configuration in `src/services/axiosConfig.js`. This provides:

- **Single point of API configuration** - All API calls use the same base configuration
- **Request interceptors** - Automatically handles authorization tokens
- **Response interceptors** - Centralized error handling
- **Timeout management** - Prevents hanging requests

### Expected API Endpoints

All endpoints are documented in `src/services/API_DOCUMENTATION.js`. The required endpoints are:

1. `POST /chat/assistant` - Chat responses
2. `POST /predict/risk` - Health risk prediction
3. `POST /predict/postpartum` - Postpartum depression screening
4. `POST /predict/voice-depression` - Voice analysis (multipart)
5. `POST /predict/ultrasound` - Image classification (multipart)

See `API_DOCUMENTATION.js` for detailed request/response formats.

## Features and UI Design

### Responsive Design

- Works seamlessly on desktop, tablet, and mobile devices
- Mobile-first approach with Bootstrap grid system
- Adaptive navigation tabs

### Modern UI/UX

- Gradient headers with consistent color scheme
- Smooth animations and transitions
- Loading states with spinners
- Clear error messages and validation feedback
- Informative tooltips and hints

### Accessibility

- Semantic HTML structure
- ARIA labels where applicable
- Keyboard navigation support
- High contrast for readability

## Component Details

### ChatAssistant

- Message list with auto-scroll to latest
- Real-time typing indicator
- Support for long conversations
- Clean message bubbles with timestamps

### RiskPrediction

- Form validation before submission
- Real-time error handling
- Color-coded risk display (green/yellow/red)
- Confidence level visualization

### PostpartumQA

- Scrollable question list
- Yes/No radio buttons for symptoms
- Clear result display
- Medical disclaimers

### VoiceDetector

- Permission-based microphone access
- Recording timer display
- Pulsing recording indicator
- Audio playback for verification

### UltrasoundClassifier

- Drag-and-drop zone with visual feedback
- Image preview before upload
- Anomaly detection display
- Progress bar for confidence

## Configuration

### Environment Variables (Optional)

Create a `.env` file in the root directory:

```
REACT_APP_API_URL=http://localhost:3001/api
```

Then update `axiosConfig.js`:

```javascript
baseURL: process.env.REACT_APP_API_URL || "http://localhost:3001/api";
```

## Error Handling

The application includes:

- Form validation with user-friendly messages
- API error catching and display
- Network timeout handling
- File upload validation (size and format)
- Microphone permission handling

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

**Note:** Web Audio API (for voice recording) requires HTTPS in production.

## Security Considerations

- JWT tokens stored in localStorage (consider using httpOnly cookies for production)
- HTTPS recommended for production
- CORS configured through backend
- Input validation on frontend (backend validation required)

## Performance Optimization

- Component-based architecture for better organization
- CSS modules prevent style conflicts
- Efficient re-rendering with React hooks
- Image lazy loading for ultrasound images
- Audio streaming for voice records

## Troubleshooting

### API Connection Issues

- Verify backend is running
- Check baseURL in `axiosConfig.js`
- Check CORS settings on backend

### Microphone Access Issues

- Browser requires HTTPS (except localhost)
- User must grant microphone permissions
- Browser console will show permission errors

### Image Upload Issues

- Maximum file size is 10MB
- Supported formats: JPG, PNG, GIF
- Check file permissions

### Styling Issues

- Clear browser cache
- Run `npm install` again for Bootstrap
- Check browser DevTools console for errors

## Development

### Available Scripts

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject (⚠️ not reversible)
npm run eject
```

## Future Enhancements

- Dark mode support
- Multilingual support
- Offline functionality with service workers
- WebSocket for real-time chat
- Progressive Web App (PWA) capabilities
- Advanced data visualization
- User authentication
- History/records management

## File Structure Details

```
components/
├── ChatAssistant.js       - Chat component with message handling
├── ChatAssistant.css      - Gradient styling, animations
├── RiskPrediction.js      - Form-based risk calculator
├── RiskPrediction.css     - Form styling, alerts
├── PostpartumQA.js        - Questionnaire component
├── PostpartumQA.css       - Question styling
├── VoiceDetector.js       - Audio recording component
├── VoiceDetector.css      - Recording UI styling
├── UltrasoundClassifier.js - Image upload component
└── UltrasoundClassifier.css - Drag-drop styling

services/
├── axiosConfig.js         - Axios instance with interceptors
└── API_DOCUMENTATION.js   - API endpoint specs

styles/
├── App.css                - Main layout styling
├── index.css              - Global styles
└── component/             - Component-specific styles
```

## Disclaimer

⚠️ **IMPORTANT**: This application is designed for informational purposes only. It should not be used as a substitute for professional medical advice, diagnosis, or treatment. Always consult with qualified healthcare professionals for medical decisions and concerns.

## License

This project is part of the Pregnancy Health Assistant system. All rights reserved.

## Support

For issues or questions:

1. Check the API_DOCUMENTATION.js file
2. Review component comments
3. Check browser console for errors
4. Contact development team

---

**Version:** 1.0.0  
**Last Updated:** 2024  
**Status:** Production Ready
