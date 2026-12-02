from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse

app = FastAPI()

BASE_DIR = Path(__file__).resolve().parent

PAGES = {
    "D": "D.html",
    "L": "L.html",
    "C": "C.html",
    "P": "P.html",
    "B": "B.html",
    "LOVE":"LOVE.html",
    "DLOW":DLOW.html",
    "MEGA":MEGA.html",
    "480":480.html
}


@app.get("/")
async def home():
    return FileResponse(BASE_DIR / "index.html")


@app.get("/{page}")
async def show_page(page: str):
    filename = PAGES.get(page.upper())

    if filename is None:
        raise HTTPException(
            status_code=404,
            detail="Страница не найдена"
        )

    file_path = BASE_DIR / filename

    if not file_path.exists():
        raise HTTPException(
            status_code=404,
            detail="Файл страницы пока не создан"
        )

    return FileResponse(file_path)