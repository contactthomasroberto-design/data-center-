// Assemble le jeu en un seul fichier HTML : node tools/build-single.js
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),rd=f=>fs.readFileSync(path.join(R,f),'utf8');
let h=rd('index.html').replace('<link rel="stylesheet" href="style.css">',()=>'<style>\n'+rd('style.css')+'</style>');
h=h.replace(/<script src="(js\/[^"]+)"><\/script>/g,(_,f)=>'<script>\n'+rd(f).replace(/<\/script/gi,'<\\/script')+'</script>');
fs.mkdirSync(path.join(R,'dist'),{recursive:true});fs.writeFileSync(path.join(R,'dist/mille-collines-tycoon.html'),h);
