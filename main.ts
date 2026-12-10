E=process.env,F=require("fs"),I=E.MAKEFUN_INPUT_DIR||"/input",d=F.readdirSync(I)[0]
F.writeFileSync((E.MAKEFUN_OUTPUT_DIR||"/output")+"/"+d.slice(0,-2)+"out",F.readFileSync(I+"/"+d,"utf8").split("\n").slice(1).map(l=>l.replace(/(.)\1*/g,(m,c)=>m.length+c)).join("\n"))
