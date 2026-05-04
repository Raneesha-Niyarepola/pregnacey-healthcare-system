/**
 * API ENDPOINTS DOCUMENTATION
 *
 * This file documents the expected API endpoints and response formats
 * that the frontend expects from the backend.
 *
 * Base URL: http://localhost:3001/api
 * Change the baseURL in src/services/axiosConfig.js if needed
 */

// ============================================================================
// 1. CHAT ASSISTANT ENDPOINT
// ============================================================================
/**
 * POST /chat/assistant
 *
 * Request Body:
 * {
 *   "question": "string" - The user's pregnancy-related question
 * }
 *
 * Response:
 * {
 *   "answer": "string" - The generated answer from the assistant
 * }
 *
 * Example:
 * POST http://localhost:3001/api/chat/assistant
 * {
 *   "question": "What should I eat during pregnancy?"
 * }
 *
 * Response:
 * {
 *   "answer": "During pregnancy, it's important to eat nutritious foods..."
 * }
 */

// ============================================================================
// 2. RISK PREDICTION ENDPOINT
// ============================================================================
/**
 * POST /predict/risk
 *
 * Request Body:
 * {
 *   "age": number,
 *   "systolic_bp": number,    // Systolic Blood Pressure
 *   "diastolic_bp": number,   // Diastolic Blood Pressure
 *   "blood_sugar": number,
 *   "body_temperature": number,
 *   "heart_rate": number
 * }
 *
 * Response:
 * {
 *   "risk_level": "Low Risk" | "Mid Risk" | "High Risk",
 *   "confidence": number (0-1) - Confidence percentage
 * }
 *
 * Example:
 * POST http://localhost:3001/api/predict/risk
 * {
 *   "age": 28,
 *   "systolic_bp": 120,
 *   "diastolic_bp": 80,
 *   "blood_sugar": 95,
 *   "body_temperature": 37.2,
 *   "heart_rate": 72
 * }
 *
 * Response:
 * {
 *   "risk_level": "Low Risk",
 *   "confidence": 0.95
 * }
 */

// ============================================================================
// 3. POSTPARTUM DEPRESSION PREDICTION ENDPOINT
// ============================================================================
/**
 * POST /predict/postpartum
 *
 * Request Body:
 * {
 *   "age": number,
 *   "sad_tearful": 0 | 1,
 *   "irritable": 0 | 1,
 *   "sleep_trouble": 0 | 1,
 *   "concentration": 0 | 1,
 *   "appetite": 0 | 1,
 *   "anxious": 0 | 1,
 *   "guilt": 0 | 1,
 *   "bonding": 0 | 1
 * }
 *
 * Response:
 * {
 *   "has_depression": boolean,
 *   "confidence": number (0-1),
 *   "risk_score": number (0-100)
 * }
 *
 * Example:
 * POST http://localhost:3001/api/predict/postpartum
 * {
 *   "age": 32,
 *   "sad_tearful": 1,
 *   "irritable": 0,
 *   "sleep_trouble": 1,
 *   "concentration": 0,
 *   "appetite": 0,
 *   "anxious": 1,
 *   "guilt": 0,
 *   "bonding": 0
 * }
 *
 * Response:
 * {
 *   "has_depression": true,
 *   "confidence": 0.85,
 *   "risk_score": 65
 * }
 */

// ============================================================================
// 4. VOICE DEPRESSION DETECTION ENDPOINT
// ============================================================================
/**
 * POST /predict/voice-depression
 *
 * Content-Type: multipart/form-data
 *
 * Form Data:
 * - audio: File (WAV/MP3 audio file)
 *
 * Response:
 * {
 *   "has_depression": boolean,
 *   "confidence": number (0-1),
 *   "analysis": "string" - Detailed analysis text
 * }
 *
 * Example:
 * FormData:
 * - audio: [audio file]
 *
 * Response:
 * {
 *   "has_depression": false,
 *   "confidence": 0.92,
 *   "analysis": "Voice analysis indicates stable emotional state..."
 * }
 */

// ============================================================================
// 5. ULTRASOUND IMAGE CLASSIFICATION ENDPOINT
// ============================================================================
/**
 * POST /predict/ultrasound
 *
 * Content-Type: multipart/form-data
 *
 * Form Data:
 * - image: File (JPG/PNG image file)
 *
 * Response:
 * {
 *   "classification": "string" - Type of ultrasound finding,
 *   "confidence": number (0-1),
 *   "details": "string" - Detailed description,
 *   "anomalies": [] - Array of detected anomalies (can be empty)
 * }
 *
 * Example:
 * FormData:
 * - image: [image file]
 *
 * Response:
 * {
 *   "classification": "Normal",
 *   "confidence": 0.97,
 *   "details": "The ultrasound image shows normal fetal development...",
 *   "anomalies": []
 * }
 *
 * Response with anomalies:
 * {
 *   "classification": "Abnormal",
 *   "confidence": 0.89,
 *   "details": "Potential structural anomaly detected",
 *   "anomalies": ["Possible heart defect", "Abnormal fluid level"]
 * }
 */

// ============================================================================
// ERROR HANDLING
// ============================================================================
/**
 * All endpoints should return appropriate HTTP status codes:
 * - 200: Success
 * - 400: Bad Request (invalid input)
 * - 401: Unauthorized
 * - 500: Server Error
 *
 * Error Response Format:
 * {
 *   "error": "string" - Error message
 * }
 */

export default {};
