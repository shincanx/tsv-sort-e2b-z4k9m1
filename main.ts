f=require('fs')
d='/input/'
p=d+f.readdirSync(d)[0]
a=(f.readFileSync(p)+'').split('\n')
a.pop()
a=a.map(s=>[s.split('	')[1].replace(/\d+/g,m=>m.padStart(99,0)),s]).sort(([x],[y])=>x<y?-1:x>y).map(x=>x[1])
f.writeFileSync(p.replace(/in/g,'out'),a.join('\n')+'\n')