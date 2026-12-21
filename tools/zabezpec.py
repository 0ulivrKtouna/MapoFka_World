#!/usr/bin/env python3
"""Vloží do HTML prísnu Content-Security-Policy (meta) s hashmi všetkých inline skriptov.
Použitie: python3 tools/zabezpec.py hra-nahlad.html  (spustiť po každej úprave skriptov)"""
import re,sys,hashlib,base64
p=sys.argv[1];h=open(p,encoding='utf-8').read()
h=re.sub(r'<meta http-equiv="Content-Security-Policy"[^>]*>','',h)
hs=[]
for m in re.finditer(r'<script(?![^>]*\ssrc=)[^>]*>(.*?)</script>',h,re.S):
    d=base64.b64encode(hashlib.sha256(m.group(1).encode('utf-8')).digest()).decode()
    if "'sha256-%s'"%d not in hs:hs.append("'sha256-%s'"%d)
csp=("default-src 'none'; script-src 'self' https://gc.zgo.at "+' '.join(hs)+"; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
 "font-src https://fonts.gstatic.com; img-src 'self' data: blob: https://mapofka-world.goatcounter.com; media-src 'none'; connect-src 'self' https://mapofka-world.goatcounter.com; "
 "manifest-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'; upgrade-insecure-requests")
meta='<meta http-equiv="Content-Security-Policy" content="%s">'%csp
h=h.replace('<meta charset="utf-8">','<meta charset="utf-8">'+meta,1)
open(p,'w',encoding='utf-8').write(h)
print(len(hs),'inline skriptov, CSP vložená')
