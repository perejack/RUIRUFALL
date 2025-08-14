import requests

url = "https://pbs.twimg.com/media/EZz7iucXQAAoSHq.jpg"
response = requests.get(url, stream=True)

if response.status_code == 200:
    with open("src/assets/quality_guarantee.jpg", 'wb') as f:
        f.write(response.content)
    print("Image downloaded successfully!")
else:
    print("Failed to download image.")
