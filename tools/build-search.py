# Builds search/ from the text inside every hosted PDF. Run it after adding or replacing a book:
#   python3 tools/build-search.py        (needs pdftotext, from poppler-utils)
# A book must already be in FILES in assets/site.js, and its PDF must have a text layer.
import glob,re,unicodedata,gzip,collections,os,json,shutil,subprocess,hashlib
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','');OUT=R+'search/'
site=open(R+'assets/site.js').read()
F=json.loads(re.search(r'var FILES = (\{.*?\});\n',site)[1])
order=[(k,[f[1] for f in v]) for k,v in F.items()]
order+=[('read-0',['books/obaidullah-arabic-grammar-1873-excerpt.pdf']),('read-2',['books/russell-suhrawardy-muslim-jurisprudence-1911.pdf']),('read-3',['books/suhrawardy-calcutta-and-environs-1923.pdf']),('read-4',['books/suhrawardy-first-aid-for-india-1927.pdf'])]
assert len(order)==39,len(order)
def norm(t):
    t=unicodedata.normalize('NFKD',t.replace('ﬁ','fi').replace('ﬂ','fl'));return ''.join(c for c in t if not unicodedata.combining(c))
def words(p): return set(re.findall(r"[a-z]{3,}|(?<!\d)1[5-9]\d\d(?!\d)",re.sub(r"['’]","",norm(p).lower())))
shutil.rmtree(OUT,ignore_errors=True);os.makedirs(OUT+'w');os.makedirs(OUT+'t')
gz=lambda b:gzip.compress(b,9,mtime=0)
meta=[];ix=collections.defaultdict(list);g=0;CH=32
for bi,(k,fs) in enumerate(order):
    m=[]
    for f in fs:
        P=subprocess.run(['pdftotext','-enc','UTF-8',R+f,'-'],capture_output=True).stdout.decode('utf-8','replace').split('\f')[:-1]
        P=[re.sub(r'\s+',' ',re.sub(r'(\w)[-¬]\s*\n\s*([a-z])',r'\1\2',p)).strip() for p in P]
        P=[re.sub(r'(?:(?<=\s)[^\w\s]{1,3}\s){2,}|[.•·_—-]{4,}|(?:\. ){3,}',' ',p) for p in P]
        P=[re.sub(r'\s+',' ',''.join(c for c in p if c>=' ' and c!='\ufffd')) for p in P]
        m.append([f,g,len(P)])
        for i,p in enumerate(P):
            for w in words(p): ix[w].append(g+i)
        b=os.path.basename(f)[:-4]
        for a in range(0,len(P),CH):
            open(OUT+f't/{(g+a)}.gz','wb').write(gz(json.dumps(P[a:a+CH],ensure_ascii=False,separators=(',',':')).encode()))
        g+=len(P)
    meta.append([k,m])
stop=[w for w,v in ix.items() if len(v)>g*.4]
# a word seen on one page only, with no vowels or a letter three times running, is a misreading
def junk(w): return len(ix[w])==1 and (not re.search('[aeiouy\\d]',w) or re.search(r'(.)\1\1',w) or len(w)>18)
SH=collections.defaultdict(list)
def b36(n):
    s=''
    while True:
        n,r=divmod(n,36);s='0123456789abcdefghijklmnopqrstuvwxyz'[r]+s
        if not n:return s
for w in sorted(ix):
    if w in stop or junk(w): continue
    v=ix[w];d=[];p=0
    for x in v: d.append(b36(x-p));p=x
    SH[w[:2]].append(w+' '+','.join(d))
for s,l in SH.items(): open(OUT+f'w/{s}.gz','wb').write(gz('\n'.join(l).encode()))
ver=hashlib.sha1(b''.join(open(f,'rb').read() for f in sorted(glob.glob(OUT+'*/*')))).hexdigest()[:8]
json.dump({'v':ver,'pages':g,'chunk':CH,'stop':sorted(stop),'shards':sorted(SH),'books':meta},open(OUT+'meta.json','w'),separators=(',',':'))
sz=lambda d:sum(os.path.getsize(f) for f in glob.glob(OUT+d+'/*'))/1e6
print(g,len(ix),len(stop),stop,len(SH),'w',sz('w'),'t',sz('t'),len(os.listdir(OUT+'t')),'max shard',max(os.path.getsize(f) for f in glob.glob(OUT+'w/*')))
