({MAKEFUN_INPUT_DIR:I="/input",MAKEFUN_OUTPUT_DIR:O="/output"}=process.env),F=require("fs"),d=F.readdirSync(I)[0]
F.writeFileSync(O+"/"+d.slice(0,-2)+"out",F.readFileSync(I+"/"+d,"utf8").replace(/.*\n?/,"").replace(/(.)\1*/g,m=>m.length+m[0]))
