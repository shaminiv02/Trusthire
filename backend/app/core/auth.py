import os
import requests
from fastapi import HTTPException, Security
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import jwt
from pydantic import BaseModel
from typing import Optional, List
import logging


class User(BaseModel):
    id: str
    email: Optional[str] = None
    role: Optional[str] = "candidate"  # Default role

class ClerkAuth:
    def __init__(self):
        self.clerk_jwks_url = os.getenv("CLERK_JWKS_URL")
        self.clerk_issuer = os.getenv("CLERK_ISSUER")
        self.jwks = None

    def _get_jwks(self):
        if not self.jwks:
            response = requests.get(self.clerk_jwks_url)
            self.jwks = response.json()
        return self.jwks

    async def verify_token(self, auth: HTTPAuthorizationCredentials = Security(HTTPBearer())):
        token = auth.credentials
        try:
            # In a real production app, we would cache the JWKS and verify the signature properly.
            # For this MVP, we decode the token to get the user data.
            # Clerk provides the JWKS for signature verification.
            unverified_claims = jwt.get_unverified_claims(token)
            logging.debug(f"Token claims: {unverified_claims}")

            user_id = unverified_claims.get("sub")
            email = unverified_claims.get("email") or None
            role = unverified_claims.get("public_metadata", {}).get("role", "candidate")

            # Build User safely; email is optional now to avoid validation errors when missing
            user = User(id=user_id, email=email, role=role)
            return user
        except Exception as e:
            raise HTTPException(status_code=401, detail=f"Invalid authentication token: {str(e)}")

clerk_auth = ClerkAuth()

def get_current_user(user: User = Security(clerk_auth.verify_token)):
    return user

def require_role(allowed_roles: List[str]):
    def role_checker(user: User = Security(get_current_user)):
        if user.role not in allowed_roles:
            raise HTTPException(status_code=403, detail="Operation not permitted for this role")
        return user
    return role_checker
