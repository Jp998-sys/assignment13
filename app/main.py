from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from app.database import Base, engine
from app.routes.users import router as users_router

# If you already have calculations router from module 12, keep this import.
# Remove it only if it causes an error right now.
try:
    from app.routes.calculations import router as calculations_router
    HAS_CALCULATIONS = True
except Exception:
    HAS_CALCULATIONS = False

app = FastAPI()

Base.metadata.create_all(bind=engine)

app.include_router(users_router, tags=["Users"])

if HAS_CALCULATIONS:
    app.include_router(calculations_router, prefix="/calculations", tags=["Calculations"])

app.mount("/static", StaticFiles(directory="static"), name="static")
templates = Jinja2Templates(directory="templates")


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    error_messages = "; ".join(
        [f"{err['loc'][-1]}: {err['msg']}" for err in exc.errors()]
    )
    return JSONResponse(status_code=400, content={"detail": error_messages})


@app.get("/")
def home(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={"request": request}
    )


@app.get("/register-page")
def register_page(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="register.html",
        context={"request": request}
    )


@app.get("/login-page")
def login_page(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="login.html",
        context={"request": request}
    )


@app.get("/health")
def health():
    return {"status": "ok"}

@app.get("/dashboard")
def dashboard_page(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="dashboard.html",
        context={"request": request}
    )