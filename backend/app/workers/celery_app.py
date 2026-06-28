from celery import Celery
from app.core.config import settings

# Initialize Celery
celery_app = Celery(
    "autoapply_tasks",
    broker=settings.REDIS_URL,
    backend=settings.REDIS_URL
)

# Optional configuration
celery_app.conf.update(
    task_serializer="json",
    result_serializer="json",
    accept_content=["json"],
    timezone="America/Sao_Paulo",
    enable_utc=True,
)

# Auto-discover tasks from defined modules
celery_app.autodiscover_tasks(["app.services"])

@celery_app.task(name="ping_task")
def ping_task():
    """Simple diagnostic task to verify worker connectivity."""
    return "pong"
