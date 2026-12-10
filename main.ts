// tiny run-length encoder
F=require("fs"),E=process.env,I=E.MAKEFUN_INPUT_DIR||"/input",O=E.MAKEFUN_OUTPUT_DIR||"/output",d=F.readdirSync(I)[0]
F.writeFileSync(O+"/"+d.slice(0,-2)+"out",F.readFileSync(I+"/"+d,"utf8").replace(/.*\n?/,"").replace(/(.)\1*/g,m=>m.length+m[0]))
