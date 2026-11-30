#!/usr/bin/env python3
import argparse, json, re, zipfile, pathlib, urllib.parse
root=pathlib.Path(__file__).resolve().parent
p=argparse.ArgumentParser()
p.add_argument('--origin',required=True,help='Production HTTPS origin')
p.add_argument('--repo',required=True,help='Public GitHub owner/repo')
p.add_argument('--version',required=True,type=int)
a=p.parse_args()
u=urllib.parse.urlsplit(a.origin)
if not re.fullmatch(r'https://[A-Za-z0-9.-]+(?::[0-9]+)?/?', a.origin) or not u.hostname or u.path not in ('','/') or a.version<1 or not re.fullmatch(r'[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+',a.repo): p.error('Invalid HTTPS origin, repository or version')
origin=a.origin.rstrip('/')
metadata={'name':'Quixi Reader','author':'Quixi','version':a.version,'source':origin,'regexp':r'(https?://)?'+re.escape(u.netloc)+r'/truyen/[^/?#]+(?:[/?#].*)?','description':'Đọc truyện Quixi qua API chính thức','locale':'vi','type':'novel'}
manifest={'metadata':metadata,'script':{k:k+'.js' for k in ['home','genre','search','detail','toc','chap']},'config':{'thread_num':1,'delay':1000}}
folder=root/'quixi'
(folder/'plugin.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
with zipfile.ZipFile(folder/'plugin.zip','w',compression=zipfile.ZIP_DEFLATED) as z:
    z.write(folder/'plugin.json','plugin.json')
    for f in sorted((folder/'src').glob('*.js')):
        content=f.read_text(encoding='utf-8').replace('__QUIXI_ORIGIN__',origin)
        z.writestr('src/'+f.name,content)
    if (folder/'icon.png').exists(): z.write(folder/'icon.png','icon.png')
base='https://raw.githubusercontent.com/'+a.repo+'/main/'
entry={k:v for k,v in metadata.items() if k!='regexp'}
entry['path']=base+'quixi/plugin.zip'
if (folder/'icon.png').exists(): entry['icon']=base+'quixi/icon.png'
(root/'plugin.json').write_text(json.dumps({'metadata':{'author':'Quixi','description':'Quixi vBook Extensions'},'data':[entry]},ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print('Install registry after publishing:',base+'plugin.json')
