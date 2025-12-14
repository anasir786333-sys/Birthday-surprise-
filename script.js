
function go(p){window.location.href=p}
const cd=document.getElementById('countdown');
if(cd){
const t=new Date('Dec 24, 2025 00:00:00').getTime();
setInterval(()=>{
const n=new Date().getTime(),d=t-n;
if(d>0){cd.innerHTML=Math.floor(d/86400000)+' days to go ❤️';}
else{cd.innerHTML="IT'S YOUR DAY 🎉❤️";}
},1000);
}
