def get_url_path(decoded_request):
    if not decoded_request:
        return None
    
    first_line = decoded_request.split('\n')[0]
    path = first_line.split(' ')[1]
    
    return path

filetypes = {
        ".html": "text/html",
        ".css": "text/css",
        ".jpg": "image/jpeg",
        ".png": "image/png",
        ".mp3": "audio/mpeg",
        ".mp4": "video/mp4"
    }

if __name__ == "__main__":
    print("lib.py")