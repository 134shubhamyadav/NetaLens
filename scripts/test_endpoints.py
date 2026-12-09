import urllib.request
import json

def test():
    print("Testing Arvind Sawant Activities...")
    res = urllib.request.urlopen('http://127.0.0.1:8000/api/v1/politicians/arvind-sawant/activities')
    arvind = json.loads(res.read().decode())
    print(f'Arvind Sawant activities: {len(arvind)}')
    for a in arvind:
        print(f"  - [{a['activity_type']}] {a['title']} ({a['source_publisher']})")

    print("\nTesting Recent Feed (limit=4)...")
    res2 = urllib.request.urlopen('http://127.0.0.1:8000/api/v1/activities/recent?limit=4')
    recent = json.loads(res2.read().decode())
    print(f'Recent activities count: {len(recent)}')
    for r in recent:
        print(f"  - {r['politician_name']}: {r['title'][:65]}...")

    print("\nTesting Entity Resolution ('Shri Narendra Modi')...")
    res3 = urllib.request.urlopen('http://127.0.0.1:8000/api/v1/activities/resolve-entity?name=Shri%20Narendra%20Modi')
    modi_res = json.loads(res3.read().decode())
    print(f"  Matched: {modi_res['matched']}, Slug: {modi_res['politician_slug']}, Confidence: {modi_res['confidence']}, Reason: {modi_res['match_reason']}")

    print("\nTesting Entity Resolution Ambiguity Safeguard ('Patil')...")
    res4 = urllib.request.urlopen('http://127.0.0.1:8000/api/v1/activities/resolve-entity?name=Patil')
    patil_res = json.loads(res4.read().decode())
    print(f"  Matched: {patil_res['matched']}, Requires Review: {patil_res['requires_review']}, Reason: {patil_res['match_reason']}")

if __name__ == "__main__":
    test()
