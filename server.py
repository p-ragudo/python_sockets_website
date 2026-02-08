import socket
from lib import get_url_path, filetypes
from routes import routes
import threading
import os

server_socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
server_socket.bind(('0.0.0.0', 8080))
server_socket.listen(1)

print("Server running at http://0.0.0.0:8080")

def handle_client(client_socket, client_address):
    print(f"Connection from {client_address}")

    data = client_socket.recv(1024)
    if not data: return
    request = data.decode()

    path = get_url_path(request) or "/"
    print(f"PATH: {path}")
    print(request)

    filename = routes.get(path)

    #when filepath is not a route, but a file (.css, .mp4, .png, etc.)
    if not filename:
        filename = path.lstrip("/")

    filepath = os.path.join("pages", filename)

    if filepath:
        filetype = os.path.splitext(filepath)[1].lower()
        content_type = filetypes.get(filetype, "application/octet-stream")

        try:
            with open(filepath, "rb") as f:
                content = f.read()
                status = "200 OK"
        except FileNotFoundError as e:
            content = b"<html><h1>Failed to find page file</h1></html>"
            status = "500 Internal Server Error"
            content_type = "text/html"
    else:
        content = b"<html><h1>404 Not Found</h1></html>"
        status = "404 Not Found"
        content_type = "text/html"

    header = (
        f"HTTP/1.1 {status}\r\n"
        f"Content-Type: {content_type}\r\n"
        f"Content-Length: {len(content)}\r\n"
        "Connection: close\r\n"
        "\r\n"
    ).encode()

    response = header + content

    client_socket.sendall(response)
    client_socket.close()


while True:
    client_socket, client_address = server_socket.accept()
    threading.Thread(target=handle_client, args=(client_socket, client_address), daemon=True).start()