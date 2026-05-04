from fastapi import FastAPI, HTTPException, UploadFile, File, Header
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from services.risk_predictor import predict_risk_level
from services.postaptrum import predict_postpartum_risk
from services.ultrasound_predictor import predict_image
import tempfile
import os
from pathlib import Path
from services.chat_assistant import search_query
from database import db
from schema import User, LoginRequest
from fastapi.encoders import jsonable_encoder
from services.mental_health import predict_emotion
from services.auth_service import AuthService


class ChatRequest(BaseModel):
    query: str = Field(..., alias="query")

    class Config:
        allow_population_by_field_name = True


class PostpartumPredictRequest(BaseModel):
    age: str
    feeling_sad_or_tearful: str
    irritable_towards_baby_partner: str
    trouble_sleeping_at_night: str
    problems_concentrating: str
    overeating_or_loss_of_appetite: str
    feeling_anxious: str
    feeling_of_guilt: str
    problems_bonding_with_baby: str
    suicide_attempt: str

class RiskPredictRequest(BaseModel):
    age: float
    systolic_bp: float
    diastolic_bp: float
    bs: float
    body_temp: float
    heart_rate: float

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

user_collection = db["users"]
auth_service = AuthService(user_collection)

@app.post("/api/users")
async def create_users(user: User):
    user_dict = jsonable_encoder(user)
    result = await user_collection.insert_one(user_dict)
    return {"message": "User created successfully", "user_id": str(result.inserted_id)}
    # result = await user_collection.insert_one(user)
    # return {"message": "User created successfully", "user_id": str(result.inserted_id)}


@app.get("/api/users")
async def get_users():
    users = []
    async for user in user_collection.find():
        user["id"] = str(user["_id"])
        del user["_id"]
        users.append(user)
    return {"users": users}


@app.post("/api/auth/login")
async def login(login_data: LoginRequest):
    token = await auth_service.login(
        login_data.username,
        login_data.password
    )

    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid username or password"
        )

    return {
        "message": "Login successful",
        "access_token": token,
        "token_type": "bearer"
    }

@app.get("/api/auth/verify")
async def verify_token(authorization: str = Header(...)):
    # Expect: Bearer <token>
    token = authorization.split(" ")[1]

    payload = auth_service.verify(token)

    if not payload:
        return {"valid": False}

    return {
        "valid": True,
        "user": payload["sub"]
    }


@app.post("/api/chat-assistant")
def chat_assistant(request: ChatRequest):
    # try:
    return search_query(request.query)
    # except ValueError as exc:
    #     raise HTTPException(status_code=400, detail=str(exc))


@app.post("/api/ultrasound-predict")
async def predict(file: UploadFile = File(...)):

    result = predict_image(file.file)

    return result


@app.post("/api/postpartum-predict")
async def postpartum_predict(request: PostpartumPredictRequest):
    result = predict_postpartum_risk(
        age=request.age,
        feeling_sad_or_tearful=request.feeling_sad_or_tearful,
        irritable_towards_baby_partner=request.irritable_towards_baby_partner,
        trouble_sleeping_at_night=request.trouble_sleeping_at_night,
        problems_concentrating=request.problems_concentrating,
        overeating_or_loss_of_appetite=request.overeating_or_loss_of_appetite,
        feeling_anxious=request.feeling_anxious,
        feeling_of_guilt=request.feeling_of_guilt,
        problems_bonding_with_baby=request.problems_bonding_with_baby,
        suicide_attempt=request.suicide_attempt
    )

    return {"prediction": result}

@app.post("/api/risk-predict")
async def risk_predict(request: RiskPredictRequest):
    result = predict_risk_level(
        age=request.age,
        systolic_bp=request.systolic_bp,
        diastolic_bp=request.diastolic_bp,
        bs=request.bs,
        body_temp=request.body_temp,
        heart_rate=request.heart_rate
    )
    return {"prediction": result}

@app.post("/api/mental-health")
async def predict(audio_file: UploadFile = File(...)):
    if not audio_file.filename:
        raise HTTPException(status_code=400, detail="Invalid file")

    suffix = os.path.splitext(audio_file.filename)[1] or ".wav"

    with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as tmp:
        tmp.write(await audio_file.read())
        path = tmp.name

    try:
        return predict_emotion(path)

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

    finally:
        if os.path.exists(path):
            os.remove(path)

