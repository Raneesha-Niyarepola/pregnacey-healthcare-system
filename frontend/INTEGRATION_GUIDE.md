# Backend Integration Guide

This guide helps you connect the frontend to your backend API endpoints.

## Quick Start

### 1. Update API Configuration

Edit `src/services/axiosConfig.js` and change the `baseURL`:

```javascript
const api = axios.create({
  baseURL: "http://your-backend-server:port/api",
  // Keep rest as is
});
```

For example:

- Local development: `http://localhost:3001/api`
- Remote server: `https://api.yourdomain.com/api`

### 2. Test Connection

After starting the frontend (`npm start`), try each feature. If an endpoint fails, you'll see an error message.

---

## API Endpoint Integration Checklist

- [ ] **Chat Assistant** - `POST /chat/assistant`
  - Send: `{ question: "..." }`
  - Expect: `{ answer: "..." }`

- [ ] **Risk Prediction** - `POST /predict/risk`
  - Send: Age, blood pressure, blood sugar, temperature, heart rate
  - Expect: Risk level (Low/Mid/High) with confidence

- [ ] **Postpartum Q&A** - `POST /predict/postpartum`
  - Send: Age + 8 yes/no responses as 0/1
  - Expect: Has depression status with confidence

- [ ] **Voice Detection** - `POST /predict/voice-depression`
  - Send: Audio file (multipart/form-data)
  - Expect: Depression detection with confidence

- [ ] **Ultrasound** - `POST /predict/ultrasound`
  - Send: Image file (multipart/form-data)
  - Expect: Classification with anomalies list

---

## Sample Backend Response Examples

### Chat Assistant

```json
{
  "answer": "During pregnancy, it's recommended to consume adequate calcium, iron, and folic acid..."
}
```

### Risk Prediction

```json
{
  "risk_level": "Low Risk",
  "confidence": 0.95
}
```

### Postpartum Depression

```json
{
  "has_depression": false,
  "confidence": 0.87,
  "risk_score": 35
}
```

### Voice Detection

```json
{
  "has_depression": false,
  "confidence": 0.92,
  "analysis": "Voice analysis indicates stable emotional patterns"
}
```

### Ultrasound Classification

```json
{
  "classification": "Normal",
  "confidence": 0.97,
  "details": "The ultrasound shows normal fetal development for gestational age",
  "anomalies": []
}
```

---

## Handling CORS Issues

If you encounter CORS errors in the browser console:

**Backend (Node/Express/Django):**

```javascript
// Express example
const cors = require("cors");
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);
```

For production:

```javascript
app.use(
  cors({
    origin: "https://yourdomain.com",
    credentials: true,
  }),
);
```

---

## Error Handling

The frontend automatically handles common errors:

- **Network timeout** - Shows "Failed to..." message
- **Invalid input** - Shows validation errors
- **Server errors** - Displays error alert with message
- **File upload issues** - Checks size (max 10MB) and format

---

## Testing with Mock Data

To test without a backend, modify `axiosConfig.js`:

```javascript
// Add mock interceptor for testing
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Return mock data for testing
    if (error.config.url.includes("/chat/assistant")) {
      return Promise.resolve({
        data: { answer: "This is a mock response for testing" },
      });
    }
    return Promise.reject(error);
  },
);
```

---

## Production Deployment

### Build the App

```bash
npm run build
```

This creates a `build/` folder with optimized production files.

### Environment Variables (.env)

```env
REACT_APP_API_URL=https://api.yourdomain.com/api
REACT_APP_API_TIMEOUT=10000
```

### Update axiosConfig.js

```javascript
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:3001/api",
  timeout: parseInt(process.env.REACT_APP_API_TIMEOUT) || 10000,
  // ...
});
```

### Deploy Options

- **Vercel** - Auto-deploys from GitHub
- **Netlify** - Drag-and-drop or GitHub integration
- **AWS Amplify** - Full stack deployment
- **Traditional Hosting** - Upload `build/` folder via FTP
- **Docker** - Containerize with Dockerfile

---

## Debugging Tips

### Check Network Requests

1. Open browser DevTools (F12)
2. Go to Network tab
3. Perform an action (e.g., send message)
4. Click on the request to see details
5. Check Response tab for actual data

### Check Browser Console

1. Open DevTools → Console tab
2. Look for red error messages
3. Expand errors to see full stack trace
4. Check if `axios` config is loaded

### Common Issues

**Issue:** "Cannot find module 'axios'"
**Solution:** Run `npm install axios`

**Issue:** "CORS error in console"
**Solution:** Enable CORS in backend, check `baseURL`

**Issue:** "404 Not Found"
**Solution:** Check endpoint path matches backend exactly

**Issue:** "Network Error"
**Solution:** Verify backend is running, check baseURL

**Issue:** "Audio not recording"
**Solution:** Ensure HTTPS in production, check microphone permissions

---

## Authentication (Optional)

If your backend requires authentication:

**1. Setup Token Storage**

```javascript
// After login, store token
localStorage.setItem("token", responseData.token);
```

**2. Axios Automatically Includes It**
The interceptor in `axiosConfig.js` already handles this:

```javascript
const token = localStorage.getItem("token");
if (token) {
  config.headers.Authorization = `Bearer ${token}`;
}
```

**3. Handle Token Expiry**

```javascript
if (error.response?.status === 401) {
  localStorage.removeItem("token");
  // Redirect to login
}
```

---

## Performance Optimization

### Frontend

- Images are optimized automatically by React
- Code splitting happens with route changes
- CSS is minified in production build

### Recommendations

- Enable gzip compression on backend
- Use CDN for static assets
- Implement response caching
- Monitor API response times

---

## Support Matrix

| Feature         | Status | Notes                               |
| --------------- | ------ | ----------------------------------- |
| Chat Assistant  | ✅     | Requires text generation model      |
| Risk Prediction | ✅     | ML model on backend                 |
| Postpartum Q&A  | ✅     | Binary classification model         |
| Voice Detection | ✅     | Requires audio processing library   |
| Ultrasound      | ✅     | Requires image classification model |

---

## Questions?

Refer to:

- `src/services/API_DOCUMENTATION.js` - Detailed endpoint specs
- `README_FRONTEND.md` - General frontend docs
- Component source files - Implementation details

Happy developing! 🎉
