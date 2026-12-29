f=require("fs");
n=f.readdirSync("/input")[0];
s=f.readFileSync("/input/"+n,"utf8");
f.writeFileSync(
"/output/"+n.slice(0,-2)+"out",
s.replace(/([^\n])([^\n])/gu,"$2$1"))
