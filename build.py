from pathlib import Path
import json
root=Path(__file__).parent
posts=[]
for p in sorted((root/'posts').glob('*.md')):
 _,head,body=p.read_text(encoding='utf-8').split('---',2)
 post=json.loads(head);post['markdown']=body.strip();posts.append(post)
order=['zipfit-vote-modal','zipfit-group-test','zipfit-map-notice','rsa','elgamal','signature','hash','pki','mac','diffie-hellman','ecc']
posts.sort(key=lambda p:order.index(p['slug']) if p['slug'] in order else len(order))
posts.sort(key=lambda p:p['date'].replace('.', '-'), reverse=True)
(root/'posts.js').write_text('const POSTS = '+json.dumps(posts,ensure_ascii=False)+';',encoding='utf-8')
print(f'Built {len(posts)} posts')
