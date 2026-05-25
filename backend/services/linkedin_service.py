import os
import urllib.parse
import httpx
from typing import Dict, Any, Optional

# Load OAuth client config from environment variables
CLIENT_ID = os.getenv("LINKEDIN_CLIENT_ID", "mock_client_id")
CLIENT_SECRET = os.getenv("LINKEDIN_CLIENT_SECRET", "mock_client_secret")
REDIRECT_URI = os.getenv("LINKEDIN_REDIRECT_URI", "http://127.0.0.1:8080/api/auth/linkedin/callback")

AUTH_BASE_URL = "https://www.linkedin.com/oauth/v2/authorization"
TOKEN_URL = "https://www.linkedin.com/oauth/v2/accessToken"
USERINFO_URL = "https://api.linkedin.com/v2/userinfo"

def get_linkedin_login_url(state: str) -> str:
    """
    Constructs the LinkedIn OAuth 2.0 redirection URL.
    """
    params = {
        "response_type": "code",
        "client_id": CLIENT_ID,
        "redirect_uri": REDIRECT_URI,
        "state": state,
        "scope": "openid profile email"  # Standard LinkedIn OIDC scopes
    }
    encoded_params = urllib.parse.urlencode(params)
    return f"{AUTH_BASE_URL}?{encoded_params}"

async def exchange_auth_code_for_token(code: str) -> Optional[str]:
    """
    Exchanges the authorization code for an OAuth 2.0 access token.
    """
    data = {
        "grant_type": "authorization_code",
        "code": code,
        "redirect_uri": REDIRECT_URI,
        "client_id": CLIENT_ID,
        "client_secret": CLIENT_SECRET
    }
    
    # Return mock token if dummy credentials are used to ease local validation
    if CLIENT_ID == "mock_client_id" or CLIENT_SECRET == "mock_client_secret":
        print("Mock LinkedIn credentials detected. Returning mock token.")
        return "mock_access_token_123456"

    async with httpx.AsyncClient() as client:
        try:
            response = await client.post(TOKEN_URL, data=data)
            if response.status_code == 200:
                token_data = response.json()
                return token_data.get("access_token")
            else:
                print(f"Token exchange failed: {response.status_code} - {response.text}")
                return None
        except Exception as e:
            print(f"Connection error during token exchange: {e}")
            return None

async def fetch_user_profile_data(access_token: str) -> Optional[Dict[str, Any]]:
    """
    Fetches base user details using the standard OIDC userinfo endpoint.
    """
    if access_token == "mock_access_token_123456":
        # Mock OIDC payload for testing
        return {
            "sub": "mock_li_user_999",
            "name": "Laxmi Prasad Mishra",
            "given_name": "Laxmi",
            "family_name": "Mishra",
            "email": "laxmiprasad.gudu@gmail.com",
            "picture": "https://avatars.githubusercontent.com/u/180849512?v=4"
        }

    headers = {"Authorization": f"Bearer {access_token}"}
    async with httpx.AsyncClient() as client:
        try:
            response = await client.get(USERINFO_URL, headers=headers)
            if response.status_code == 200:
                return response.json()
            else:
                print(f"Failed to fetch profile: {response.status_code} - {response.text}")
                return None
        except Exception as e:
            print(f"Connection error during profile fetch: {e}")
            return None
