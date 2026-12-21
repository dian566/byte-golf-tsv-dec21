import*as f from'fs'
let{MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env,n=f.readdirSync(i)[0],s=''+f.readFileSync(i+'/'+n),k=t=>t.split(/\t/)[1].replace(/\d+/g,m=>(''+BigInt(m)).padStart(99,0))
f.writeFileSync(o+'/'+n.slice(0,-2)+'out',s.slice(0,-1).split(/\n/).sort((a,b)=>k(a)<k(b)?-1:k(a)>k(b)).join('\n')+'\n')
