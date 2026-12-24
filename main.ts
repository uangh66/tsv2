f=require('fs')
k=r=>(r.split('\t')[1]||'').replace(/\d+/g,m=>m.padStart(999,0))
try{var i=f.readdirSync('/input')[0]}catch{}
d=i?f.readFileSync('/input/'+i)+'':f.readFileSync(0)+''
r=d.split('\n')
r.at(-1)||r.pop()
o=r.map(x=>[k(x),x]).sort(([a],[b])=>a<b?-1:a>b).map(x=>x[1]).join('\n')
d&&console.log(o)
try{f.writeFileSync('/output/'+i.replace(/in$/,'out'),d?o+'\n':'')}catch{}
