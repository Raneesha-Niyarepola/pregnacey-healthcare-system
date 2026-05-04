from pydantic import BaseModel

class User(BaseModel):
    id: int
    username: str
    email: str
    password: str

    class Config:
        orm_mode = True

class LoginRequest(BaseModel):
    username: str
    password: str