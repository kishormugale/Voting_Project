# import logging
# from datetime import datetime

# # Configure logging
# logging.basicConfig(level=logging.INFO)
# logger = logging.getLogger(__name__)

# # ... (keep existing imports and setup code)

# async def authenticate(voter_id: str, password: str):
#     try:
#         logger.info(f"Authentication attempt for voter_id: {voter_id}")
#         cursor.execute("SELECT password, role FROM voters WHERE voter_id = %s", (voter_id,))
#         user = cursor.fetchone()
        
#         if user:
#             stored_password = user[0]
#             logger.debug(f"Stored password hash: {stored_password}")
            
#             # Compare with the input password (plaintext comparison - consider bcrypt)
#             if password == stored_password:
#                 logger.info(f"Authentication successful for {voter_id}")
#                 return user[1]
#             else:
#                 logger.warning(f"Invalid credentials for {voter_id}")
#                 raise HTTPException(
#                     status_code=status.HTTP_401_UNAUTHORIZED,
#                     detail="Invalid credentials"
#                 )
#         else:
#             logger.warning(f"Voter ID not found: {voter_id}")
#             raise HTTPException(
#                 status_code=status.HTTP_401_UNAUTHORIZED,
#                 detail="Invalid voter ID"
#             )
#     except mysql.connector.Error as err:
#         logger.error(f"Database error during authentication: {err}")
#         raise HTTPException(
#             status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#             detail="Database error"
#         )

# @app.post("/login")
# async def login(voter_id: str, password: str):
#     logger.info(f"Login request for {voter_id}")
#     try:
#         role = await authenticate(voter_id, password)
#         token = jwt.encode(
#             {'voter_id': voter_id, 'role': role, 'exp': datetime.utcnow() + timedelta(hours=1)},
#             os.getenv('SECRET_KEY'),
#             algorithm='HS256'
#         )
#         logger.info(f"Token generated for {voter_id}")
#         return {'token': token, 'role': role}
#     except Exception as e:
#         logger.error(f"Login error: {str(e)}")
#         raise

# async def get_current_user(token: str = Depends(oauth2_scheme)):
#     try:
#         logger.debug(f"Token verification attempt: {token[:15]}...")
#         payload = jwt.decode(token, os.getenv('SECRET_KEY'), algorithms=['HS256'])
#         voter_id = payload.get("voter_id")
        
#         if not voter_id:
#             logger.warning("Token missing voter_id")
#             raise HTTPException(status_code=401, detail="Invalid token")
            
#         logger.info(f"Authenticated user: {voter_id}")
#         return voter_id
#     except jwt.ExpiredSignatureError:
#         logger.warning("Expired token")
#         raise HTTPException(status_code=401, detail="Token expired")
#     except jwt.InvalidTokenError as e:
#         logger.warning(f"Invalid token: {str(e)}")
#         raise HTTPException(status_code=401, detail="Invalid token")
#     except Exception as e:
#         logger.error(f"Unexpected auth error: {str(e)}")
#         raise HTTPException(status_code=500, detail="Authentication error")

# # Protected Route with enhanced logging
# @app.get("/votes/")
# async def get_votes(current_user: str = Depends(get_current_user)):
#     try:
#         logger.info(f"Votes request from {current_user}")
#         cursor.execute("SELECT * FROM votes")
#         votes = cursor.fetchall()
#         logger.debug(f"Returning {len(votes)} vote records")
#         return {"votes": votes}
#     except Exception as e:
#         logger.error(f"Votes retrieval error: {str(e)}")
#         raise HTTPException(status_code=500, detail="Internal server error")


import os
import dotenv
import mysql.connector
import bcrypt
from fastapi import FastAPI, HTTPException, status, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer
from mysql.connector import errorcode
import jwt

# Load environment variables from .env file
dotenv.load_dotenv()

# FastAPI App Setup
app = FastAPI()

# CORS Configuration for frontend communication
origins = [
    "http://localhost:8081",  # Adjust this to your frontend URL
    "http://127.0.0.1:8081",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MySQL Database Connection
try:
    cnx = mysql.connector.connect(
        user=os.getenv('MYSQL_USER'),
        password=os.getenv('MYSQL_PASSWORD'),
        host=os.getenv('MYSQL_HOST'),
        database=os.getenv('MYSQL_DB'),
    )
    cursor = cnx.cursor()
except mysql.connector.Error as err:
    if err.errno == errorcode.ER_ACCESS_DENIED_ERROR:
        print("Something is wrong with your username or password")
    elif err.errno == errorcode.ER_BAD_DB_ERROR:
        print("Database does not exist")
    else:
        print(err)

# Authentication Middleware
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="login")

# Authenticate user and return role
async def authenticate(voter_id: str, password: str):
    try:
        cursor.execute("SELECT password, role FROM voters WHERE voter_id = %s", (voter_id,))
        user = cursor.fetchone()
        
        if user:
            stored_password = user[0]  # Fetch the stored password hash from the database
            # Use bcrypt to compare the plain password with the hashed password
            if bcrypt.checkpw(password.encode('utf-8'), stored_password.encode('utf-8')):
                return user[1]  # Return the role if the password matches
            else:
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="Invalid credentials"
                )
        else:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid voter ID"
            )
    except mysql.connector.Error as err:
        print(err)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Database error"
        )

# Login Route
@app.post("/login")
async def login(voter_id: str, password: str):
    role = await authenticate(voter_id, password)

    # Generate JWT token for the authenticated user
    token = jwt.encode({'voter_id': voter_id, 'role': role}, os.getenv('SECRET_KEY'), algorithm='HS256')

    return {'token': token, 'role': role}

# Protected Route (Fetch Votes)
@app.get("/votes/")
async def get_votes(token: str = Depends(oauth2_scheme)):
    try:
        decoded_token = jwt.decode(token, os.getenv('SECRET_KEY'), algorithms=['HS256'])
        voter_id = decoded_token.get("voter_id")
        cursor.execute("SELECT * FROM votes")
        votes = cursor.fetchall()
        return {"votes": votes}
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token has expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")

# Vote for a Candidate
@app.post("/vote/")
async def vote(candidate_name: str, token: str = Depends(oauth2_scheme)):
    try:
        decoded_token = jwt.decode(token, os.getenv('SECRET_KEY'), algorithms=['HS256'])
        voter_id = decoded_token.get("voter_id")
        cursor.execute("SELECT * FROM votes WHERE candidate_name = %s", (candidate_name,))
        candidate = cursor.fetchone()

        if candidate:
            cursor.execute("UPDATE votes SET vote_count = vote_count + 1 WHERE candidate_name = %s", (candidate_name,))
            cnx.commit()
            return {"message": f"Vote added for {candidate_name}"}
        else:
            raise HTTPException(status_code=404, detail="Candidate not found")
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token has expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")