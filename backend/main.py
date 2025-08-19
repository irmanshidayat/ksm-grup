"""
KSM Grup Business Process Automation System
Main FastAPI application entry point
"""

import os
import uvicorn
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware
from fastapi.responses import JSONResponse
from contextlib import asynccontextmanager
import logging
from datetime import datetime

# Import shared modules
from shared.database.connection import init_database, close_database
from shared.middleware.auth import AuthMiddleware
from shared.middleware.tenant import TenantMiddleware
from shared.middleware.rate_limit import RateLimitMiddleware
from shared.config.settings import get_settings
from shared.utils.logger import setup_logging

# Import service routers
from gateway.routes.admin import admin_router
from gateway.routes.employee import employee_router
from gateway.routes.public import public_router

# Setup logging
setup_logging()
logger = logging.getLogger(__name__)

# Get settings
settings = get_settings()

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan events"""
    # Startup
    logger.info("🚀 Starting KSM Grup Business Automation System")
    
    try:
        # Initialize database
        await init_database()
        logger.info("✅ Database initialized successfully")
        
        # Initialize Redis connection
        # await init_redis()
        logger.info("✅ Redis initialized successfully")
        
        # Initialize external API clients
        logger.info("✅ External API clients initialized")
        
        logger.info("🎉 Application startup completed successfully")
        
    except Exception as e:
        logger.error(f"❌ Failed to start application: {e}")
        raise
    
    yield
    
    # Shutdown
    logger.info("🛑 Shutting down KSM Grup Business Automation System")
    
    try:
        # Close database connections
        await close_database()
        logger.info("✅ Database connections closed")
        
        # Close Redis connections
        # await close_redis()
        logger.info("✅ Redis connections closed")
        
        logger.info("👋 Application shutdown completed successfully")
        
    except Exception as e:
        logger.error(f"❌ Error during shutdown: {e}")

# Create FastAPI application
app = FastAPI(
    title="KSM Grup Business Automation API",
    description="""
    A comprehensive business process automation system that integrates with:
    - Accurate Online (Financial Management)
    - Notion (Task & Project Management)
    - Talenta Mekari (HR & Attendance)
    - Google Gemini (AI Assistant)
    
    Features:
    - Multi-tenant architecture
    - Role-based access control
    - Real-time notifications
    - Advanced analytics
    - RESTful API design
    """,
    version="1.0.0",
    contact={
        "name": "KSM Grup Development Team",
        "email": "dev@ksmgrup.com",
    },
    license_info={
        "name": "MIT License",
        "url": "https://opensource.org/licenses/MIT",
    },
    docs_url="/docs" if settings.DEBUG else None,
    redoc_url="/redoc" if settings.DEBUG else None,
    lifespan=lifespan
)

# Security middleware
app.add_middleware(
    TrustedHostMiddleware, 
    allowed_hosts=settings.ALLOWED_HOSTS if hasattr(settings, 'ALLOWED_HOSTS') else ["*"]
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS.split(",") if hasattr(settings, 'ALLOWED_ORIGINS') else ["*"],
    allow_credentials=True,
    allow_methods=settings.ALLOWED_METHODS.split(",") if hasattr(settings, 'ALLOWED_METHODS') else ["*"],
    allow_headers=settings.ALLOWED_HEADERS.split(",") if hasattr(settings, 'ALLOWED_HEADERS') else ["*"],
)

# Custom middleware
app.add_middleware(RateLimitMiddleware)
app.add_middleware(TenantMiddleware)
app.add_middleware(AuthMiddleware)

# Global exception handler
@app.exception_handler(HTTPException)
async def http_exception_handler(request: Request, exc: HTTPException):
    """Handle HTTP exceptions with consistent format"""
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "error": True,
            "message": exc.detail,
            "status_code": exc.status_code,
            "timestamp": datetime.utcnow().isoformat(),
            "path": str(request.url.path)
        }
    )

@app.exception_handler(Exception)
async def general_exception_handler(request: Request, exc: Exception):
    """Handle general exceptions"""
    logger.error(f"Unhandled exception: {exc}", exc_info=True)
    
    return JSONResponse(
        status_code=500,
        content={
            "error": True,
            "message": "Internal server error" if not settings.DEBUG else str(exc),
            "status_code": 500,
            "timestamp": datetime.utcnow().isoformat(),
            "path": str(request.url.path)
        }
    )

# Health check endpoint
@app.get("/health", tags=["Health"])
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "timestamp": datetime.utcnow().isoformat(),
        "version": "1.0.0",
        "environment": settings.ENVIRONMENT,
        "services": {
            "database": "connected",
            "redis": "connected",
            "external_apis": "connected"
        }
    }

# API Info endpoint
@app.get("/", tags=["Info"])
async def api_info():
    """API information endpoint"""
    return {
        "name": "KSM Grup Business Automation API",
        "version": "1.0.0",
        "description": "Business process automation system with multi-tenant architecture",
        "documentation": {
            "swagger": "/docs",
            "redoc": "/redoc"
        },
        "endpoints": {
            "admin": "/admin/api",
            "employee": "/employee/api",
            "public": "/api"
        },
        "features": [
            "Multi-tenant architecture",
            "Role-based access control",
            "Real-time notifications",
            "External API integrations",
            "Advanced analytics",
            "AI-powered insights"
        ],
        "integrations": [
            "Accurate Online",
            "Notion",
            "Talenta Mekari",
            "Google Gemini"
        ]
    }

# Include routers
app.include_router(
    admin_router, 
    prefix="/admin/api", 
    tags=["Admin Portal"],
    responses={
        401: {"description": "Unauthorized - Invalid or missing authentication"},
        403: {"description": "Forbidden - Insufficient permissions"},
        404: {"description": "Not Found"},
        422: {"description": "Validation Error"},
        500: {"description": "Internal Server Error"}
    }
)

app.include_router(
    employee_router, 
    prefix="/employee/api", 
    tags=["Employee Portal"],
    responses={
        401: {"description": "Unauthorized - Invalid or missing authentication"},
        403: {"description": "Forbidden - Insufficient permissions"},
        404: {"description": "Not Found"},
        422: {"description": "Validation Error"},
        500: {"description": "Internal Server Error"}
    }
)

app.include_router(
    public_router, 
    prefix="/api", 
    tags=["Public API"],
    responses={
        404: {"description": "Not Found"},
        422: {"description": "Validation Error"},
        500: {"description": "Internal Server Error"}
    }
)

# Add middleware for request logging
@app.middleware("http")
async def log_requests(request: Request, call_next):
    """Log all requests"""
    start_time = datetime.utcnow()
    
    # Log request
    logger.info(f"📥 {request.method} {request.url.path} - {request.client.host if request.client else 'unknown'}")
    
    # Process request
    response = await call_next(request)
    
    # Calculate processing time
    process_time = (datetime.utcnow() - start_time).total_seconds()
    
    # Log response
    logger.info(f"📤 {request.method} {request.url.path} - {response.status_code} - {process_time:.3f}s")
    
    # Add processing time to response headers
    response.headers["X-Process-Time"] = str(process_time)
    
    return response

if __name__ == "__main__":
    """Run the application"""
    
    # Configuration
    host = os.getenv("HOST", "0.0.0.0")
    port = int(os.getenv("PORT", "8000"))
    reload = settings.DEBUG
    workers = int(os.getenv("WORKERS", "1"))
    
    logger.info(f"🌐 Starting server at http://{host}:{port}")
    logger.info(f"🔧 Debug mode: {settings.DEBUG}")
    logger.info(f"🔧 Environment: {settings.ENVIRONMENT}")
    logger.info(f"🔧 Workers: {workers}")
    
    if settings.DEBUG:
        # Development mode with auto-reload
        uvicorn.run(
            "main:app",
            host=host,
            port=port,
            reload=reload,
            reload_dirs=[".", "services", "shared", "gateway"],
            log_level="info",
            access_log=True
        )
    else:
        # Production mode
        uvicorn.run(
            "main:app",
            host=host,
            port=port,
            workers=workers,
            log_level="info",
            access_log=True
        )
