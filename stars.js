(function(){
  var c=document.getElementById('stars'),x=c.getContext('2d'),stars=[],W,H,dpr=window.devicePixelRatio||1;
  var cols=['#ffffff','#ffffff','#ffe6a8','#d9ccff','#ffd1ec'];
  function size(){W=window.innerWidth;H=window.innerHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);
    stars=[];var n=Math.round(W*H/2600);
    for(var i=0;i<n;i++)stars.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.3+.2,
      c:cols[Math.floor(Math.random()*cols.length)],p:Math.random()*6.28,s:.4+Math.random()*1.2});
  }
  // a few soft constellations
  var cons=[[[.12,.18],[.18,.12],[.25,.16],[.3,.1]],[[.72,.62],[.78,.7],[.86,.66],[.9,.74],[.82,.8]],[[.55,.12],[.6,.2],[.66,.15]]];
  var still=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function draw(t){
    x.clearRect(0,0,W,H);
    x.strokeStyle='rgba(200,190,255,.18)';x.lineWidth=1;
    cons.forEach(function(k){x.beginPath();k.forEach(function(p,i){var a=p[0]*W,b=p[1]*H;i?x.lineTo(a,b):x.moveTo(a,b)});x.stroke();
      k.forEach(function(p){x.fillStyle='rgba(255,236,190,.9)';x.beginPath();x.arc(p[0]*W,p[1]*H,1.8,0,6.28);x.fill()})});
    stars.forEach(function(s){var a=still?.8:.45+.55*Math.abs(Math.sin(s.p+t/1000*s.s));
      x.globalAlpha=a;x.fillStyle=s.c;x.beginPath();x.arc(s.x,s.y,s.r,0,6.28);x.fill()});
    x.globalAlpha=1;
    if(!still)requestAnimationFrame(draw);
  }
  window.addEventListener('resize',function(){size();if(still)draw(0)});
  size();draw(0);
})();
