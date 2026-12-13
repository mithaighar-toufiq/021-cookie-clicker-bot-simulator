(function(){
"use strict";
var KEY="tousi021-cookie";
var ITEMS=[
 {id:"cursor",name:"Auto Cursor",desc:"+1 cookie/sec",base:15,cps:1},
 {id:"grandma",name:"Grandma",desc:"+5 cookies/sec",base:100,cps:5},
 {id:"oven",name:"Brick Oven",desc:"+25 cookies/sec",base:600,cps:25},
 {id:"factory",name:"Cookie Factory",desc:"+120 cookies/sec",base:3500,cps:120},
 {id:"click",name:"Stronger Click",desc:"+1 per click (manual & bot)",base:50,cps:0}];
var ACH=[[100,"First Hundred"],[1000,"Thousand Club"],[10000,"Bakery Boss"],[100000,"Cookie Empire"]];
var s={cookies:0,total:0,clicks:0,botClicks:0,perClick:1,owned:{},bot:false,botRate:5,paused:false,seconds:0};
ITEMS.forEach(function(i){s.owned[i.id]=0});
try{var raw=localStorage.getItem(KEY);if(raw){var p=JSON.parse(raw);if(p&&typeof p.cookies==="number"){s=Object.assign(s,p);s.bot=false;s.paused=false;}}}catch(e){}
var $=function(id){return document.getElementById(id)};
function fmt(n){return Math.floor(n).toLocaleString("en-IN")}
function cost(it){return Math.ceil(it.base*Math.pow(1.15,s.owned[it.id]))}
function cps(){return ITEMS.reduce(function(a,it){return a+it.cps*s.owned[it.id]},0)}
function save(){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
function msg(t){$("msg").textContent=t||""}
function bake(n,byBot){if(s.paused)return false;s.cookies+=n;s.total+=n;if(byBot)s.botClicks++;else s.clicks++;render();return true}
function render(){
 $("count").textContent=fmt(s.cookies);$("cps").textContent=fmt(cps());$("perClick").textContent=s.perClick;
 $("stTotal").textContent=fmt(s.total);$("stClicks").textContent=fmt(s.clicks);$("stBot").textContent=fmt(s.botClicks);
 $("stTime").textContent=Math.floor(s.seconds/60)+"m "+(s.seconds%60)+"s";
 $("botRateVal").textContent=s.botRate;$("botState").textContent="Bot: "+(s.bot?"running (simulation)":"off");
 $("botBtn").textContent=s.bot?"Stop bot simulation":"Start bot simulation";
 $("pauseBtn").textContent=s.paused?"Resume":"Pause";
 var manualRate=s.seconds>0?(s.clicks/Math.max(1,s.seconds)):0;
 $("eff").textContent=s.botClicks?("bot "+s.botRate+"/s vs your avg "+manualRate.toFixed(2)+"/s"):"start the bot to compare";
 var shop=$("shop");shop.innerHTML="";
 ITEMS.forEach(function(it){var c=cost(it);var d=document.createElement("div");d.className="item";
  var left=document.createElement("div");left.innerHTML="<b></b><small></small>";left.querySelector("b").textContent=it.name+" x "+s.owned[it.id];left.querySelector("small").textContent=it.desc;
  var b=document.createElement("button");b.textContent="Buy · "+fmt(c);b.disabled=s.cookies<c||s.paused;b.setAttribute("data-buy",it.id);
  b.onclick=function(){buy(it.id)};d.appendChild(left);d.appendChild(b);shop.appendChild(d);});
 var got=ACH.filter(function(a){return s.total>=a[0]});
 $("ach").innerHTML=got.length?got.map(function(a){return "<li>"+a[1]+" — "+fmt(a[0])+" cookies</li>"}).join(""):"<li>None yet — bake your first 100 cookies.</li>";
 save();
}
function buy(id){var it=ITEMS.filter(function(x){return x.id===id})[0];if(!it)return false;var c=cost(it);
 if(s.paused){msg("Game is paused — resume to buy.");return false}
 if(s.cookies<c){msg("Not enough cookies for "+it.name+" (need "+fmt(c)+").");return false}
 s.cookies-=c;s.owned[id]++;if(id==="click")s.perClick++;msg("Bought "+it.name+".");render();return true}
$("cookieBtn").onclick=function(ev){if(s.paused){msg("Paused — press Resume to bake.");return}msg("");bake(s.perClick,false);
 if(ev&&ev.clientX){var f=document.createElement("span");f.className="float";f.textContent="+"+s.perClick;f.style.left=ev.clientX+"px";f.style.top=ev.clientY+"px";document.body.appendChild(f);setTimeout(function(){f.remove()},1000)}};
$("botBtn").onclick=function(){s.bot=!s.bot;msg(s.bot?"Bot simulation started — it clicks only inside this page.":"Bot simulation stopped.");render()};
$("botRate").oninput=function(){var v=parseInt(this.value,10);if(isNaN(v)||v<1||v>50){msg("Bot speed must be between 1 and 50 clicks/sec.");this.value=s.botRate;return}s.botRate=v;msg("");render()};
$("pauseBtn").onclick=function(){s.paused=!s.paused;msg(s.paused?"Paused.":"Resumed.");render()};
$("resetBtn").onclick=function(){s={cookies:0,total:0,clicks:0,botClicks:0,perClick:1,owned:{},bot:false,botRate:5,paused:false,seconds:0};ITEMS.forEach(function(i){s.owned[i.id]=0});$("botRate").value=5;try{localStorage.removeItem(KEY)}catch(e){}msg("Game reset.");render()};
setInterval(function(){if(s.paused)return;s.seconds++;
 var gain=cps()/10;if(gain>0){s.cookies+=gain;s.total+=gain}
 if(s.bot){var n=s.botRate/10;s.cookies+=n*s.perClick;s.total+=n*s.perClick;s.botClicks+=n}
 render();},100);
$("botRate").value=s.botRate;render();
window.APP={state:function(){return s},buy:buy,bake:bake,cost:function(id){return cost(ITEMS.filter(function(x){return x.id===id})[0])}};
})();
