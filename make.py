"""Makes the K and A entrances from index.html. Run after every change to index.html."""
import json, os
page = open('index.html').read()
def sub(s, a, b):
    assert s.count(a) == 1, a
    return s.replace(a, b)
for u in 'KA':
    d = u.lower()
    os.makedirs(d, exist_ok=True)
    s = sub(page, '<head><meta charset="utf-8">', '<head><meta charset="utf-8"><base href="../">')
    s = sub(s, '<title>English Trainer</title>', f'<title>English Trainer {u}</title>')
    s = sub(s, 'content="English"', f'content="English {u}"')
    s = sub(s, 'href="manifest.json"', f'href="{d}/manifest.json"')
    s = sub(s, '<body data-u="">', f'<body data-u="{u}">')
    open(d + '/index.html', 'w').write(s)
    m = json.load(open('manifest.json'))
    m.update(name=f'English Trainer {u}', short_name=f'English {u}', start_url='./', scope='../')
    m['icons'][0]['src'] = '../icon.png'
    json.dump(m, open(d + '/manifest.json', 'w'))
