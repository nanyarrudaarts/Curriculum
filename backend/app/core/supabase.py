from supabase import create_client, Client
from app.core.config import settings

# Initialize Supabase client
# This client will be used to interact with Supabase database and auth services
supabase_client: Client = create_client(
    settings.SUPABASE_URL,
    settings.SUPABASE_ANON_KEY
)
