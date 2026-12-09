import urllib.request
import json
import re

req = urllib.request.Request(
    'https://bentogrids.com/shots/cluha3tb50004zf8i3ynenv6c',
    headers={'User-Agent': 'Mozilla/5.0'}
)
try:
    with urllib.request.urlopen(req, timeout=10) as r:
        html = r.read().decode('utf-8', errors='ignore')
        m = re.search(r'__NEXT_DATA__.*?>(.*?)</script>', html)
        if m:
            data = json.loads(m.group(1))
            shot = data.get('props', {}).get('pageProps', {}).get('shot', {})
            print("Shot:", json.dumps(shot, indent=2))
            if not shot:
                print("pageProps:", list(data.get('props', {}).get('pageProps', {}).keys()))
                print(json.dumps(data.get('props', {}).get('pageProps', {}), indent=2)[:1000])
        else:
            print("No NEXT_DATA found, HTML length:", len(html))
except Exception as e:
    print("Error:", e)
