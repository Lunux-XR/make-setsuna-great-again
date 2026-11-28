@echo off
rem = r"""
@setlocal
set "runtimePath="
set "runtimeFile=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\selected-framework"
if exist "%runtimeFile%" set /p "runtimePath="<"%runtimeFile%"
if defined runtimePath if exist "%runtimePath%\dependencies\python\python.exe" (
    "%runtimePath%\dependencies\python\python.exe" -x "%~f0"
    goto done
)
py -3 --version >nul 2>&1 && (
    py -3 -x "%~f0"
    goto done
)
python --version >nul 2>&1 && (
    python -x "%~f0"
    goto done
)
echo Install Python 3 to start the local preview.
pause
exit /b 1
:done
if errorlevel 1 pause
exit /b
rem """

import io
import json
import os
import sys
import webbrowser
from http.client import HTTPConnection, HTTPException
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import NamedTemporaryFile
from urllib.parse import urlsplit

HOST = "127.0.0.1"
PORT = 8402
URL = f"http://{HOST}:{PORT}/"


class PreviewHandler(SimpleHTTPRequestHandler):
    server_version = "SuicaPreview/3"

    def send_head(self):
        if urlsplit(self.path).path == "/src/final-sounds.json":
            folder = Path(self.directory, "使用中", "音效", "最终合成")
            names = sorted(
                file.name for file in folder.glob("*")
                if file.is_file() and not file.name.startswith(".")
                and file.suffix.lower() in {".m4a", ".mp3", ".wav", ".ogg"}
            )
            data = json.dumps(names, ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            return io.BytesIO(data)

        # A replacement copied from another folder may have an older modification date.
        del self.headers["If-Modified-Since"]
        return super().send_head()

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


def already_serving_this_folder():
    # A unique file distinguishes this checkout from another copy of the game.
    with NamedTemporaryFile(dir=".", prefix="preview-", suffix=".txt", delete=False) as marker:
        path = Path(marker.name)
        signature = path.name.encode("ascii")
        marker.write(signature)
    connection = HTTPConnection(HOST, PORT, timeout=2)
    try:
        connection.request("GET", "/" + path.name)
        with connection.getresponse() as response:
            if response.status != 200 or response.read(len(signature) + 1) != signature:
                return False
            if not response.getheader("Server", "").startswith(PreviewHandler.server_version + " "):
                sys.exit("此文件夹的旧试玩服务仍在运行。请先关闭旧服务，再双击本地试玩.cmd。")
            return True
    except (OSError, HTTPException):
        return False
    finally:
        connection.close()
        path.unlink()


def main():
    os.chdir(Path(__file__).resolve().parent)
    ThreadingHTTPServer.allow_reuse_address = False
    open_browser = "--no-browser" not in sys.argv[1:]
    try:
        server = ThreadingHTTPServer((HOST, PORT), PreviewHandler)
    except OSError as error:
        if already_serving_this_folder():
            if open_browser:
                webbrowser.open(URL)
            return
        sys.exit(f"无法打开本地试玩端口 {PORT}，请检查端口占用情况。\n{error}")

    with server:
        print(f"本地试玩 {URL}\n保持此窗口打开，关闭窗口或按 Ctrl+C 可停止预览。", flush=True)
        if open_browser:
            webbrowser.open(URL)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
