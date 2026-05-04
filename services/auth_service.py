from .jwt_service import create_access_token, verify_token

class AuthService:

    def __init__(self, user_collection):
        self.user_collection = user_collection

    async def login(self, username: str, password: str):
        user = await self.user_collection.find_one({"username": username})

        if not user:
            return None

        if user["password"] != password:
            return None

        token = create_access_token({
            "sub": user["username"]
        })

        return token

    def verify(self, token: str):
        return verify_token(token)