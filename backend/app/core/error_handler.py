from fastapi import Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

from app.core.exceptions import AppException


async def app_exception_handler(request: Request, exc: AppException) -> JSONResponse:
    body: dict = {"code": exc.code, "message": exc.message}
    if exc.extra_detail is not None:
        body["detail"] = exc.extra_detail
    return JSONResponse(status_code=exc.status_code, content={"error": body})


async def validation_exception_handler(
    request: Request, exc: RequestValidationError
) -> JSONResponse:
    return JSONResponse(
        status_code=422,
        content={
            "error": {
                "code": "VALIDATION_ERROR",
                "message": "요청 값이 올바르지 않습니다.",
                "detail": exc.errors(),
            }
        },
    )
