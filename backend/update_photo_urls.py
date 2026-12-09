import re

def replace_photos(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Pattern: slug: '([a-z0-9\-]+)',[\s\S]*?photoUrl: '.*?'
    def sub_func(match):
        slug = match.group(1)
        rest = match.group(2)
        return f"slug: '{slug}',{rest}photoUrl: '/images/politicians/{slug}.jpg'"

    pattern = re.compile(r"slug:\s*'([a-z0-9\-]+)',([\s\S]*?)photoUrl:\s*'.*?'")
    new_content, count = pattern.subn(sub_func, content)
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_content)
    print(f"Updated {count} photo URLs in {filepath}")

replace_photos(r"frontend\src\data\tieredPoliticians.ts")
replace_photos(r"frontend\src\data\mumbaiPoliticians.ts")
