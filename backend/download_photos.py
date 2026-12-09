import os
import httpx

output_dir = r"c:\Users\SHUBHAM\Downloads\Projects\NetaLens\frontend\public\images\politicians"
os.makedirs(output_dir, exist_ok=True)

client = httpx.Client(headers={'User-Agent': 'NetaLensCivicBot/1.0 (https://netalens.org; contact@netalens.org)'}, timeout=15.0)

leader_pages = {
    'narendra-modi': 'Narendra Modi',
    'amit-shah': 'Amit Shah',
    'nitin-gadkari': 'Nitin Gadkari',
    'piyush-goyal': 'Piyush Goyal',
    'rahul-gandhi': 'Rahul Gandhi',
    'eknath-shinde': 'Eknath Shinde',
    'devendra-fadnavis': 'Devendra Fadnavis',
    'ajit-pawar': 'Ajit Pawar',
    'supriya-sule': 'Supriya Sule',
    'arvind-sawant': 'Arvind Sawant',
    'varsha-gaikwad': 'Varsha Gaikwad',
    'aaditya-thackeray': 'Aaditya Thackeray',
    'zeeshan-siddique': 'Zeeshan Siddique',
    'ujjwal-nikam': 'Ujjwal Nikam',
    'yamini-jadhav': 'Yamini Jadhav'
}

for slug, title in leader_pages.items():
    dest = os.path.join(output_dir, f"{slug}.jpg")
    try:
        url = f'https://en.wikipedia.org/w/api.php?action=query&titles={title}&prop=pageimages&format=json&pithumbsize=600'
        r = client.get(url)
        data = r.json()
        pages = data.get('query', {}).get('pages', {})
        for pid, pdata in pages.items():
            thumb = pdata.get('thumbnail', {}).get('source')
            if thumb:
                img_res = client.get(thumb)
                if img_res.status_code == 200:
                    with open(dest, 'wb') as f:
                        f.write(img_res.content)
                    print(f"Downloaded {slug}: {len(img_res.content)} bytes")
                else:
                    print(f"Failed to fetch thumb for {slug}: status {img_res.status_code}")
    except Exception as e:
        print(f"Error {slug}: {e}")
