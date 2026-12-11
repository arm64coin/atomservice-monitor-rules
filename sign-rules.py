#!/usr/bin/env python3
"""Sign rules locally. The private key is never published or bundled in clients."""
import argparse,base64,json,pathlib,subprocess,tempfile
p=argparse.ArgumentParser();p.add_argument('--input',default='rules.json');p.add_argument('--key',default='.rules-signing/private.pem');p.add_argument('--output',default='stable.json');a=p.parse_args()
r=json.loads(pathlib.Path(a.input).read_text());payload=json.dumps(r,ensure_ascii=False,separators=(',',':')).encode()
assert len(payload)<=32768
with tempfile.TemporaryDirectory() as d:
 f=pathlib.Path(d)/'payload';f.write_bytes(payload)
 sig=subprocess.check_output(['openssl','dgst','-sha256','-sign',a.key,str(f)])
pathlib.Path(a.output).write_text(json.dumps({'payload':base64.b64encode(payload).decode(),'signature':base64.b64encode(sig).decode()},separators=(',',':'))+'\n')
print('Signed revision',r['revision'])
