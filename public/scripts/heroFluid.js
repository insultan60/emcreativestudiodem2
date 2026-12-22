/* Hero fluid reveal — real-time WebGL fluid simulation (stable fluids: advect, divergence, Jacobi pressure,
   gradient subtract). The cursor splats velocity + dye; dye is thresholded into a hard organic mask that
   reveals the background photo. Based on the approach of Pavel Dobryakov's WebGL-Fluid-Simulation (MIT). */
(function(){
function boot(){
  var hero=document.querySelector('.hero--v3'), host=hero&&hero.querySelector('.hv3__reveal');
  if(host&&host.querySelector('canvas')) return;
  if(!host||!matchMedia('(hover:hover)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var IMG='/images/hero-shot.webp', hl=hero.querySelector('.hv3__hl');
  var cv=document.createElement('canvas'); host.innerHTML=''; host.appendChild(cv);
  var gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false});
  if(!gl) return;
  var hf=gl.getExtension('OES_texture_half_float'); gl.getExtension('OES_texture_half_float_linear');
  if(!hf) return; var HF=hf.HALF_FLOAT_OES;
  var SIM=128, DYE=512, DISS_V=.97, DISS_D=.955, PRESS_IT=20, SPLAT_R=.0032, FORCE=3200;

  function sh(t,src){ var s=gl.createShader(t); gl.shaderSource(s,src); gl.compileShader(s); return s; }
  var VS='precision highp float;attribute vec2 a;varying vec2 uv,vL,vR,vT,vB;uniform vec2 tx;void main(){uv=a*.5+.5;vL=uv-vec2(tx.x,0.);vR=uv+vec2(tx.x,0.);vT=uv+vec2(0.,tx.y);vB=uv-vec2(0.,tx.y);gl_Position=vec4(a,0.,1.);}';
  function prog(fs){ var p=gl.createProgram(); gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));
    gl.attachShader(p,sh(gl.FRAGMENT_SHADER,'precision highp float;precision highp sampler2D;varying vec2 uv,vL,vR,vT,vB;'+fs));
    gl.bindAttribLocation(p,0,'a'); gl.linkProgram(p); var u={}, n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);
    for(var i=0;i<n;i++){ var nm=gl.getActiveUniform(p,i).name; u[nm]=gl.getUniformLocation(p,nm); } return {p:p,u:u}; }
  var P={
    splat:prog('uniform sampler2D T;uniform float ar,r;uniform vec3 c;uniform vec2 pt;void main(){vec2 p=uv-pt;p.x*=ar;vec3 s=exp(-dot(p,p)/r)*c;gl_FragColor=vec4(texture2D(T,uv).xyz+s,1.);}'),
    adv:prog('uniform sampler2D V,S;uniform vec2 tx;uniform float dt,d;void main(){vec2 c=uv-dt*texture2D(V,uv).xy*tx;gl_FragColor=d*texture2D(S,c);}'),
    div:prog('uniform sampler2D V;void main(){float L=texture2D(V,vL).x,R=texture2D(V,vR).x,T=texture2D(V,vT).y,B=texture2D(V,vB).y;gl_FragColor=vec4(.5*(R-L+T-B),0.,0.,1.);}'),
    pres:prog('uniform sampler2D Pr,D;void main(){float L=texture2D(Pr,vL).x,R=texture2D(Pr,vR).x,T=texture2D(Pr,vT).x,B=texture2D(Pr,vB).x;gl_FragColor=vec4((L+R+B+T-texture2D(D,uv).x)*.25,0.,0.,1.);}'),
    grad:prog('uniform sampler2D Pr,V;void main(){float L=texture2D(Pr,vL).x,R=texture2D(Pr,vR).x,T=texture2D(Pr,vT).x,B=texture2D(Pr,vB).x;gl_FragColor=vec4(texture2D(V,uv).xy-vec2(R-L,T-B),0.,1.);}'),
    clr:prog('uniform sampler2D T;uniform float v;void main(){gl_FragColor=v*texture2D(T,uv);}'),
    show:prog('uniform sampler2D D,I;uniform vec2 sc,of;uniform vec4 hr;void main(){float m=texture2D(D,uv).x;float a=smoothstep(.14,.30,m);vec2 q=max(vec2(0.),max(hr.xy-uv,uv-hr.zw));a*=smoothstep(0.,.07,length(q*vec2(1.,.6)));vec2 iu=(uv-.5)*sc+.5+of;vec3 col=texture2D(I,vec2(iu.x,1.-iu.y)).rgb;gl_FragColor=vec4(col*a,a);}')
  };
  var buf=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,buf);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),gl.STATIC_DRAW);
  var ib=gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array([0,1,2,0,2,3]),gl.STATIC_DRAW);
  gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0); gl.enableVertexAttribArray(0);

  function fbo(w,h){ var t=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,t);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,HF,null);
    var f=gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER,f); gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);
    gl.viewport(0,0,w,h); gl.clear(gl.COLOR_BUFFER_BIT); return {t:t,f:f,w:w,h:h}; }
  function dbl(w,h){ var a=fbo(w,h), b=fbo(w,h); return {r:a,w:b,w_:w,h_:h,swap:function(){var x=this.r;this.r=this.w;this.w=x;}}; }
  var vel,dye,div,prs, ar=1;
  function res(n){ var a=cv.width/cv.height; return a>1?[Math.round(n*a),n]:[n,Math.round(n/a)]; }
  function size(){ var b=hero.getBoundingClientRect(), d=Math.min(1.5,devicePixelRatio||1);
    cv.width=Math.round(b.width*d); cv.height=Math.round(b.height*d); ar=cv.width/cv.height;
    var s=res(SIM), q=res(DYE); vel=dbl(s[0],s[1]); dye=dbl(q[0],q[1]); div=fbo(s[0],s[1]); prs=dbl(s[0],s[1]); }
  size(); addEventListener('resize',size);

  var img=gl.createTexture(), iw=1, ih=1, ready=0, im=new Image();
  im.onload=function(){ gl.bindTexture(gl.TEXTURE_2D,img); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    iw=im.naturalWidth; ih=im.naturalHeight; ready=1; }; im.src=IMG;

  function bind(u,t,unit){ gl.activeTexture(gl.TEXTURE0+unit); gl.bindTexture(gl.TEXTURE_2D,t); gl.uniform1i(u,unit); }
  function draw(target){ if(target){ gl.viewport(0,0,target.w,target.h); gl.bindFramebuffer(gl.FRAMEBUFFER,target.f); }
    else { gl.viewport(0,0,cv.width,cv.height); gl.bindFramebuffer(gl.FRAMEBUFFER,null); }
    gl.drawElements(gl.TRIANGLES,6,gl.UNSIGNED_SHORT,0); }
  function use(p,w,h){ gl.useProgram(p.p); if(p.u.tx) gl.uniform2f(p.u.tx,1/w,1/h); }

  function splat(x,y,dx,dy){
    use(P.splat,vel.w_,vel.h_); bind(P.splat.u.T,vel.r.t,0); gl.uniform1f(P.splat.u.ar,ar); gl.uniform2f(P.splat.u.pt,x,y);
    gl.uniform3f(P.splat.u.c,dx,dy,0); gl.uniform1f(P.splat.u.r,SPLAT_R); draw(vel.w); vel.swap();
    use(P.splat,dye.w_,dye.h_); bind(P.splat.u.T,dye.r.t,0); gl.uniform3f(P.splat.u.c,.5,0,0); gl.uniform1f(P.splat.u.r,SPLAT_R*1.15); draw(dye.w); dye.swap();
  }
  function step(dt){
    use(P.div,vel.w_,vel.h_); bind(P.div.u.V,vel.r.t,0); draw(div);
    use(P.clr,vel.w_,vel.h_); bind(P.clr.u.T,prs.r.t,0); gl.uniform1f(P.clr.u.v,.8); draw(prs.w); prs.swap();
    use(P.pres,vel.w_,vel.h_); bind(P.pres.u.D,div.t,1);
    for(var i=0;i<PRESS_IT;i++){ bind(P.pres.u.Pr,prs.r.t,0); draw(prs.w); prs.swap(); }
    use(P.grad,vel.w_,vel.h_); bind(P.grad.u.Pr,prs.r.t,0); bind(P.grad.u.V,vel.r.t,1); draw(vel.w); vel.swap();
    use(P.adv,vel.w_,vel.h_); bind(P.adv.u.V,vel.r.t,0); bind(P.adv.u.S,vel.r.t,0); gl.uniform1f(P.adv.u.dt,dt); gl.uniform1f(P.adv.u.d,DISS_V); draw(vel.w); vel.swap();
    use(P.adv,vel.w_,vel.h_); bind(P.adv.u.V,vel.r.t,0); bind(P.adv.u.S,dye.r.t,1); gl.uniform1f(P.adv.u.d,DISS_D); draw(dye.w); dye.swap();
  }
  function show(){
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(P.show.p); bind(P.show.u.D,dye.r.t,0); bind(P.show.u.I,img,1);
    var ca=ar, ia=iw/ih, sx=1, sy=1; if(ca>ia) sy=ia/ca; else sx=ca/ia;
    gl.uniform2f(P.show.u.sc,sx,sy); gl.uniform2f(P.show.u.of,0,0);
    var hb=hero.getBoundingClientRect(), tb=null; if(hl){ try{ var rg=document.createRange(); rg.selectNodeContents(hl); tb=rg.getBoundingClientRect(); }catch(_){ tb=hl.getBoundingClientRect(); } if(tb&&!tb.width) tb=null; }
    if(false&&tb) gl.uniform4f(P.show.u.hr,(tb.left-hb.left)/hb.width,1-(tb.bottom-hb.top)/hb.height,(tb.right-hb.left)/hb.width,1-(tb.top-hb.top)/hb.height); else gl.uniform4f(P.show.u.hr,-1,-1,-1,-1);
    gl.clearColor(0,0,0,0); gl.bindFramebuffer(gl.FRAMEBUFFER,null); gl.viewport(0,0,cv.width,cv.height); gl.clear(gl.COLOR_BUFFER_BIT);
    draw(null); gl.disable(gl.BLEND);
  }
  var mx=0,my=0,lx=-1,ly=-1,on=0,run=0,last=0,quiet=0;
  function frame(now){
    var dt=Math.min(.033,(now-(last||now))/1000)||.016; last=now;
    if(on&&lx>=0){ var dx=mx-lx, dy=my-ly; if(dx*dx+dy*dy>1e-8) { splat(mx,my,dx*FORCE,dy*FORCE); quiet=0; } }
    lx=mx; ly=my; step(dt); if(ready) show();
    quiet++; if(quiet<200) run=requestAnimationFrame(frame); else { run=0; last=0; }
  }
  hero.addEventListener('pointermove',function(e){ var b=hero.getBoundingClientRect();
    mx=(e.clientX-b.left)/b.width; my=1-(e.clientY-b.top)/b.height; if(lx<0){lx=mx;ly=my;}
    on=!e.target.closest('a,button,input,.hv3__case'); host.style.opacity=1;
    if(!run) run=requestAnimationFrame(frame); });
  hero.addEventListener('pointerleave',function(){ on=0; lx=-1; });
}
/* React can rebuild the hero's HTML after this runs (hydration), which drops the canvas.
   Boot now, then re-check for a while and re-attach if the canvas has gone. */
boot(); var n=0, iv=setInterval(function(){ boot(); if(++n>30) clearInterval(iv); }, 500);
addEventListener('load', boot);
})();
