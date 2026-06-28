import logging
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import jwt, JWTError
from pydantic import BaseModel, EmailStr, Field

from app.core.config import settings
from app.core.supabase import supabase_client

logger = logging.getLogger("AuthAPI")
router = APIRouter()
security = HTTPBearer()

# ==========================================
# Pydantic Schemas for Requests & Responses
# ==========================================

class UserRegister(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=6, description="Senha do usuário (mínimo 6 caracteres)")
    nome: str = Field(..., min_length=2, description="Nome completo do usuário")

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    user: dict

# ==========================================
# Security Dependency (JWT Middleware)
# ==========================================

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)) -> dict:
    """
    Decodifica e valida o token JWT do Supabase enviado no cabeçalho de autorização.
    Retorna os dados do usuário autenticado (ID e email).
    """
    token = credentials.credentials
    try:
        # Decodifica o token usando a chave secreta do Supabase (SUPABASE_JWT_SECRET)
        payload = jwt.decode(
            token,
            settings.SUPABASE_JWT_SECRET,
            algorithms=["HS256"],
            audience="authenticated"
        )
        
        user_id: str = payload.get("sub")
        email: str = payload.get("email")
        
        if not user_id:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Token inválido: ID do usuário ausente.",
            )
            
        return {
            "id": user_id,
            "email": email,
            "role": payload.get("role"),
        }
    except JWTError:
        # Segurança: Não registra o token ou detalhes do erro para evitar vazamento de dados
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token de autenticação inválido ou expirado.",
        )

# ==========================================
# API Routes
# ==========================================

@router.post("/register", status_code=status.HTTP_201_CREATED)
async def register_user(user_data: UserRegister):
    """
    Cadastra um novo usuário no Supabase Auth.
    Após o cadastro, o trigger do banco de dados cria automaticamente o perfil em public.users.
    """
    try:
        # Realiza o cadastro no Supabase Auth
        # O nome é passado nos metadados do usuário (user_metadata)
        response = supabase_client.auth.sign_up({
            "email": user_data.email,
            "password": user_data.password,
            "options": {
                "data": {
                    "nome": user_data.nome
                }
            }
        })
        
        if not response.user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Não foi possível criar o usuário."
            )
            
        logger.info("Novo usuário registrado com sucesso no Supabase Auth.")
        return {
            "message": "Usuário registrado com sucesso. Verifique seu e-mail se a confirmação estiver ativada.",
            "user_id": response.user.id
        }
    except Exception as e:
        logger.error(f"Erro durante o registro do usuário.")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )

@router.post("/login", response_model=TokenResponse)
async def login_user(credentials: UserLogin):
    """
    Autentica o usuário com e-mail e senha no Supabase Auth.
    Retorna as chaves de acesso JWT (access_token e refresh_token).
    """
    try:
        # Autentica o usuário
        response = supabase_client.auth.sign_in_with_password({
            "email": credentials.email,
            "password": credentials.password
        })
        
        if not response.session:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Credenciais inválidas."
            )
            
        logger.info("Usuário autenticado com sucesso.")
        return {
            "access_token": response.session.access_token,
            "refresh_token": response.session.refresh_token,
            "token_type": "bearer",
            "user": {
                "id": response.user.id,
                "email": response.user.email,
                "nome": response.user.user_metadata.get("nome", "")
            }
        }
    except Exception as e:
        logger.error("Erro durante o login do usuário.")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="E-mail ou senha incorretos."
        )

@router.get("/me")
async def get_me(current_user: dict = Depends(get_current_user)):
    """
    Retorna os dados do usuário autenticado a partir do token JWT validado.
    Rota protegida que exige cabeçalho de autorização.
    """
    # current_user já foi validado pelo middleware de dependência get_current_user
    return {
        "user_id": current_user["id"],
        "email": current_user["email"],
        "role": current_user["role"]
    }
