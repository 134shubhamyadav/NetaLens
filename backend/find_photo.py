import httpx
import re

client = httpx.Client(headers={'User-Agent': 'Mozilla/5.0'}, timeout=10.0)
try:
    r = client.get('https://sansad.in/members/biographyM/5701?from=members')
    imgs = re.findall(r'https?://[^\s\"\'\<\>]+?\.(?:jpg|png|jpeg|webp)', r.text, re.IGNORECASE)
    print("Found imgs:", imgs)
    api_imgs = re.findall(r'members[^\s\"\'\<\>]+', r.text, re.IGNORECASE)
    print("Found relative:", api_imgs[:5])
except Exception as e:
    print("Error:", e)
