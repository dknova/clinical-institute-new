/* checklist.js: realistic clipboard checklist for "Your first visit" (Consult, Sample, Plan): hardboard with procedural grain, paper stack, chrome clip, printed check boxes and animated ink ticks */
var Checklist=(function(){var CKY=-19,CZ=-2,GREEN=[0.09,0.56,0.27],RY=[0.85,-0.1,-1.05],ROWS=[['Consult','we start with your history'],['Sample','one simple test'],['Plan','results explained clearly']];
var padProg=makeProgram(
['precision highp float;','attribute vec3 aPos;','attribute vec3 aNormal;','attribute vec3 aColor;','uniform mat4 uProj, uView, uModel;','varying vec3 vN;','varying vec3 vW;','varying vec3 vL;','void main(){','  vec4 w = uModel * vec4(aPos, 1.0);','  vW = w.xyz; vN = (uModel * vec4(aNormal, 0.0)).xyz; vL = aColor;','  gl_Position = uProj * uView * w;','}'].join('\n'),
[FP,'varying vec3 vN;','varying vec3 vW;','varying vec3 vL;','uniform vec3 uCam, uKeyPos, uRimPos;',
'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
'float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h(i),h(i+vec2(1.0,0.0)),f.x),mix(h(i+vec2(0.0,1.0)),h(i+vec2(1.0,1.0)),f.x),f.y);}',
'float sdBox(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.0))+min(max(q.x,q.y),0.0)-r;}',
'float rule(vec2 p,float y){return smoothstep(0.008,0.003,abs(p.y-y))*step(abs(p.x),1.05);}',
'void main(){',
'  vec3 n=normalize(vN); vec3 v=normalize(uCam-vW);',
'  if(dot(n,v)<0.0) n=-n;',
'  vec3 lk=normalize(uKeyPos-vW), lr=normalize(uRimPos-vW);',
'  float dk=max(dot(n,lk),0.0), dr=max(dot(n,lr),0.0);',
'  float ndh=max(dot(n,normalize(lk+v)),0.0);',
'  float m=vL.z; vec2 p=vL.xy; vec3 col;',
'  if(m<0.5){',
'    float fib=vn(vec2(p.x*3.0,p.y*150.0))*0.6+vn(vec2(p.x*11.0,p.y*330.0))*0.4;',
'    vec3 base=mix(vec3(0.58,0.35,0.16),vec3(0.73,0.49,0.25),vn(p*2.0+3.0));',
'    base*=0.86+0.28*fib;',
'    base=mix(base,vec3(0.28,0.16,0.07),step(0.94,h(floor(p*240.0)))*0.5);',
'    float sp=sdBox(p-vec2(0.05,-0.09),vec2(1.275,1.775),0.02);',
'    float sc=sdBox(p-vec2(0.04,1.92),vec2(0.7,0.33),0.1);',
'    base*=mix(0.42,1.0,smoothstep(-0.02,0.2,sp))*mix(0.55,1.0,smoothstep(-0.02,0.18,sc));',
'    col=base*(0.36+0.8*dk)+base*vec3(0.35,0.5,0.9)*dr*0.2+vec3(1.0,0.93,0.8)*pow(ndh,40.0)*0.22;',
'  } else if(m<1.5){',
'    vec3 base=vec3(0.975,0.968,0.94)*(0.975+0.04*vn(p*160.0));',
'    base*=0.985+0.03*vn(p*1.3);',
'    float sc=sdBox(p-vec2(0.03,1.86),vec2(0.68,0.33),0.1);',
'    base*=mix(0.6,1.0,smoothstep(-0.02,0.22,sc));',
'    float l=clamp(rule(p,1.12)+rule(p,0.43)+rule(p,-0.52)+rule(p,-1.47),0.0,1.0);',
'    base=mix(base,vec3(0.80,0.84,0.88),l);',
'    vec3 ink=vec3(0.46,0.51,0.59);',
'    float r0=smoothstep(0.026,0.018,abs(sdBox(p-vec2(-0.8,0.85),vec2(0.23),0.045)));',
'    float r1=smoothstep(0.026,0.018,abs(sdBox(p-vec2(-0.8,-0.1),vec2(0.23),0.045)));',
'    float r2=smoothstep(0.026,0.018,abs(sdBox(p-vec2(-0.8,-1.05),vec2(0.23),0.045)));',
'    base=mix(base,ink,clamp(r0+r1+r2,0.0,1.0));',
'    col=min(base*(0.42+0.7*dk)+base*vec3(0.3,0.5,0.9)*dr*0.12+vec3(1.0)*pow(ndh,60.0)*0.05,vec3(1.0));',
'  } else if(m<2.5){',
'    vec3 R=reflect(-v,n);',
'    vec3 env=mix(vec3(0.20,0.22,0.26),vec3(0.92,0.95,1.0),smoothstep(-0.35,0.55,R.y));',
'    env+=vec3(1.0,0.97,0.92)*smoothstep(0.15,0.0,abs(R.y-0.25))*0.35;',
'    col=env*vec3(0.88,0.9,0.94)*(0.7+0.3*dk)*(0.96+0.08*vn(vec2(p.x*60.0,p.y*3.0)))+vec3(1.0)*pow(ndh,90.0)*0.9;',
'  } else if(m<3.5){',
'    col=vec3(0.42,0.26,0.12)*(0.4+0.75*dk);',
'  } else if(m<4.5){',
'    col=vec3(0.86,0.85,0.8)*(0.55+0.5*dk);',
'  } else if(m<5.5){',
'    float fb=vn(vec2(p.x*4.0,p.y*130.0))*0.55+vn(vec2(p.x*13.0,p.y*300.0))*0.45;',
'    vec3 bb=mix(vec3(0.64,0.45,0.25),vec3(0.72,0.53,0.31),vn(p*1.7+8.0))*(0.84+0.3*fb);',
'    bb=mix(bb,vec3(0.34,0.21,0.1),step(0.93,h(floor(p*200.0)))*0.45);',
'    col=bb*(0.4+0.78*dk)+vec3(1.0,0.93,0.8)*pow(ndh,24.0)*0.06;',
'  } else {',
'    vec3 lb=vec3(0.975,0.968,0.94)*(0.975+0.04*vn(p*160.0));',
'    col=min(lb*(0.42+0.7*dk)+lb*vec3(0.3,0.5,0.9)*dr*0.12+vec3(1.0)*pow(ndh,60.0)*0.05,vec3(1.0));',
'  }',
'  float d=length(uCam-vW); float fog=exp(-d*d*0.0012);',
'  gl_FragColor=vec4(mix(vec3(0.933,0.953,0.965),col,fog),1.0);',
'}'].join('\n'));
var P=locations(padProg,['uProj','uView','uModel','uCam','uKeyPos','uRimPos']);
function mk(V,I){var vbo=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(V),gl.STATIC_DRAW);var ibo=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ibo);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),gl.STATIC_DRAW);return{vbo:vbo,ibo:ibo,count:I.length};}
function outline(hw,hh,r,seg){var cs=[[hw-r,hh-r],[-(hw-r),hh-r],[-(hw-r),-(hh-r)],[hw-r,-(hh-r)]],o=[],c,i;for(c=0;c<4;c++)for(i=0;i<=seg;i++){var a=(c+i/seg)*Math.PI/2;o.push([cs[c][0],cs[c][1],Math.cos(a),Math.sin(a)]);}return o;}
function slab(w,h,d,r,b,seg,fm,sm,bm){bm=bm===undefined?sm:bm;var hw=w/2,hh=h/2,out=outline(hw,hh,r,seg),inn=outline(hw,hh,r-b,seg),N=out.length,V=[],I=[],z=d/2,i;
function pv(x,y,zz,nx,ny,nz,m){V.push(x,y,zz,nx,ny,nz,x,y,m);return V.length/9-1;}
function pt(o,rad,k){return [o[0]+rad*o[2],o[1]+rad*o[3]];}
var ci=pv(0,0,z,0,0,1,fm);
var fr=[];for(i=0;i<N;i++){var q=pt(out[i],r-b);fr.push(pv(q[0],q[1],z,0,0,1,fm));}
for(i=0;i<N;i++)I.push(ci,fr[i],fr[(i+1)%N]);
for(i=0;i<N;i++){var j=(i+1)%N,a=pt(out[i],r-b),a2=pt(out[j],r-b),c0=pt(out[i],r),c1=pt(out[j],r),nb=[out[i][2]*0.7,out[i][3]*0.7,0.7],nb2=[out[j][2]*0.7,out[j][3]*0.7,0.7];
var v0=pv(a[0],a[1],z,nb[0],nb[1],nb[2],sm),v1=pv(a2[0],a2[1],z,nb2[0],nb2[1],nb2[2],sm),v2=pv(c0[0],c0[1],z-b,nb[0],nb[1],nb[2],sm),v3=pv(c1[0],c1[1],z-b,nb2[0],nb2[1],nb2[2],sm);I.push(v0,v2,v1,v1,v2,v3);
var s0=pv(c0[0],c0[1],z-b,out[i][2],out[i][3],0,sm),s1=pv(c1[0],c1[1],z-b,out[j][2],out[j][3],0,sm),s2=pv(c0[0],c0[1],-z,out[i][2],out[i][3],0,sm),s3=pv(c1[0],c1[1],-z,out[j][2],out[j][3],0,sm);I.push(s0,s2,s1,s1,s2,s3);}
var bc=pv(0,0,-z,0,0,-1,bm),bf=[];for(i=0;i<N;i++){var q2=pt(out[i],r);bf.push(pv(q2[0],q2[1],-z,0,0,-1,bm));}
for(i=0;i<N;i++)I.push(bc,bf[i],bf[(i+1)%N]);
return mk(V,I);}
function tube(seg){var V=[],I=[],i;for(i=0;i<=seg;i++){var a=i*2*Math.PI/seg,c=Math.cos(a),s=Math.sin(a);V.push(-0.5,c,s,0,c,s,-0.5,c,2,0.5,c,s,0,c,s,0.5,c,2);}
for(i=0;i<seg;i++){var k=i*2;I.push(k,k+1,k+2,k+1,k+3,k+2);}
var base=V.length/9,e;for(e=0;e<2;e++){var x=e?0.5:-0.5,nx=e?1:-1,cb=V.length/9;V.push(x,0,0,nx,0,0,x,0,2);for(i=0;i<=seg;i++){var a2=i*2*Math.PI/seg;V.push(x,Math.cos(a2),Math.sin(a2),nx,0,0,x,Math.cos(a2),2);}for(i=0;i<seg;i++)I.push(cb,cb+1+i,cb+2+i);}
return mk(V,I);}
function ball(lat,lon){var V=[],I=[],i,j;for(i=0;i<=lat;i++){var th=i*Math.PI/lat;for(j=0;j<=lon;j++){var ph=j*2*Math.PI/lon,x=Math.sin(th)*Math.cos(ph),y=Math.cos(th),z=Math.sin(th)*Math.sin(ph);V.push(x,y,z,x,y,z,x,y,2);}}
for(i=0;i<lat;i++)for(j=0;j<lon;j++){var a=i*(lon+1)+j,b=a+lon+1;I.push(a,b,a+1,b,b+1,a+1);}return mk(V,I);}
var mBoard=slab(3.1,4.3,0.12,0.13,0.025,7,0,3,5),mLabel=slab(2.3,3.0,0.02,0.05,0.006,5,6,6,6),mBackPlate=slab(1.1,0.42,0.03,0.08,0.01,5,2,2,2),mSheet=slab(2.55,3.55,0.026,0.02,0.005,3,1,4),mPlate=slab(1.4,0.64,0.05,0.1,0.015,7,2,2),mLever=slab(1.0,0.34,0.05,0.07,0.012,6,2,2),mTube=tube(24),mBall=ball(14,20);
function bindP(m){gl.bindBuffer(gl.ARRAY_BUFFER,m.vbo);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.ibo);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,36,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,36,12);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,3,gl.FLOAT,false,36,24);}
function drawP(m,model){bindP(m);gl.uniformMatrix4fv(P.uModel,false,model);gl.drawElements(gl.TRIANGLES,m.count,gl.UNSIGNED_SHORT,0);}
var el=document.createElement('div'),labs=[];
el.className='ck';el.setAttribute('aria-hidden','true');
['<div class="ck-title">First visit checklist</div>'].concat(ROWS.map(function(r){return '<div><b>'+r[0]+'</b><span>'+r[1]+'</span></div>';})).forEach(function(h){var d=document.createElement('div');d.className='ck-label';d.innerHTML=h;el.appendChild(d);labs.push(d);});
var bl=[['<div class="ck-b-sub">Coming shortly</div><div class="ck-b-title">Your results are<br>on their way</div>',[0,0.88]],['<div class="ck-b-note">Analysing your sample…</div>',[0,-1.12]]].map(function(r){var d=document.createElement('div');d.className='ck-label bk';d.innerHTML=r[0];d.dataset.ax=r[1][0];d.dataset.ay=r[1][1];el.appendChild(d);return d;});
document.body.appendChild(el);
function rotY(a){var m=identity(),c=Math.cos(a),s=Math.sin(a);m[0]=c;m[8]=s;m[2]=-s;m[10]=c;return m;}
function tos(x,y,z,pr,vw){var vx=vw[0]*x+vw[4]*y+vw[8]*z+vw[12],vy=vw[1]*x+vw[5]*y+vw[9]*z+vw[13],vz=vw[2]*x+vw[6]*y+vw[10]*z+vw[14],cx=pr[0]*vx+pr[4]*vy+pr[8]*vz+pr[12],cy=pr[1]*vx+pr[5]*vy+pr[9]*vz+pr[13],cw=pr[3]*vx+pr[7]*vy+pr[11]*vz+pr[15];return [(cx/cw*0.5+0.5)*window.innerWidth,(1-(cy/cw*0.5+0.5))*window.innerHeight];}
function vis(p){return SECV.visit;}
function stroke(B,x0,y0,x1,y1,r){var dx=x1-x0,dy=y1-y0,len=Math.sqrt(dx*dx+dy*dy);drawMesh(cylinder,mul(B,translate((x0+x1)/2,(y0+y1)/2,0),rotateZ(Math.atan2(-dx,dy)),scale(r,len,r)),GREEN);}
function draw(t,p,cx,m,pr,vw){var v=m?0:vis(p);el.style.opacity=v.toFixed(3);if(v<0.02)return;
var sp=SECP.visit,q=clamp((sp-0.07)/0.38,0,1)*3,f=smoothstep(0.56,0.8,sp),s=clamp(window.innerWidth/1100,0.85,1.2)*(0.88+0.12*v),cy=-p*28+0.04+0.05*Math.sin(t*1.1),cz=CZ+0.9*Math.sin(Math.PI*f);
var M=mul(translate(cx,cy,cz),rotY(0.22+0.05*Math.sin(t*0.5)+Math.PI*f),rotateZ(-0.05+0.025*Math.sin(t*0.7)),scale(s,s,s));
gl.useProgram(padProg);gl.uniformMatrix4fv(P.uProj,false,pr);gl.uniformMatrix4fv(P.uView,false,vw);gl.uniform3f(P.uCam,-vw[12],-vw[13],-vw[14]);gl.uniform3f(P.uKeyPos,6,-vw[13]+4,8);gl.uniform3f(P.uRimPos,-8,-vw[13]-2,-6);
drawP(mBoard,M);
drawP(mSheet,mul(M,translate(0.02,-0.012,0.078),rotateZ(0.012)));
drawP(mSheet,mul(M,translate(0,0,0.1)));
drawP(mPlate,mul(M,translate(0,2.0,0.135)));
drawP(mLever,mul(M,translate(0,2.2,0.2),rotateX(-0.3)));
drawP(mTube,mul(M,translate(0,2.36,0.23),scale(1.2,0.1,0.1)));
drawP(mBall,mul(M,translate(-0.52,1.82,0.165),scale(0.06,0.06,0.035)));
drawP(mBall,mul(M,translate(0.52,1.82,0.165),scale(0.06,0.06,0.035)));
drawP(mBall,mul(M,translate(0,2.0,0.165),scale(0.09,0.09,0.05)));
drawP(mLabel,mul(M,translate(0,0.05,-0.074)));
drawP(mBackPlate,mul(M,translate(0,1.98,-0.09)));
drawP(mBall,mul(M,translate(-0.52,1.98,-0.108),scale(0.05,0.05,0.025)));
drawP(mBall,mul(M,translate(0.52,1.98,-0.108),scale(0.05,0.05,0.025)));
gl.disableVertexAttribArray(2);gl.useProgram(litProg);
var i;
for(i=0;i<3;i++){var e=smoothstep(i,i+0.85,q),k=e*(1+0.25*Math.sin(e*Math.PI));
if(k>0.01){var B=mul(M,translate(-0.8,RY[i],0.118),scale(k,k,1));bindMesh(cylinder);stroke(B,-0.15,0.0,-0.05,-0.115,0.03);stroke(B,-0.05,-0.115,0.17,0.15,0.036);bindMesh(sphere);drawMesh(sphere,mul(B,translate(-0.15,0.0,0),scale(0.03,0.03,0.03)),GREEN);drawMesh(sphere,mul(B,translate(-0.05,-0.115,0),scale(0.034,0.034,0.034)),GREEN);drawMesh(sphere,mul(B,translate(0.17,0.15,0),scale(0.036,0.036,0.036)),GREEN);}}
if(f>0.3){bindMesh(sphere);var head=reduceMotion?0:(t*9)%12,j;for(j=0;j<12;j++){var th=j*Math.PI/6,a=Math.max(0,1-((((head-j)%12)+12)%12)/8),r=0.03+0.028*a,col=[0.80-0.68*a,0.84-0.62*a,0.88-0.52*a];drawMesh(sphere,mul(M,translate(0.38*Math.cos(th),-0.38+0.38*Math.sin(th),-0.1),scale(r,r,r)),col);}}
var a0=tos(cx,cy,cz,pr,vw),a1=tos(cx+s,cy,cz,pr,vw),kk=clamp(Math.abs(a1[0]-a0[0])/88,0.6,1.15);
function place(d,ax,ay,az,tr){var w=[M[0]*ax+M[4]*ay+M[8]*az+M[12],M[1]*ax+M[5]*ay+M[9]*az+M[13],M[2]*ax+M[6]*ay+M[10]*az+M[14]],q2=tos(w[0],w[1],w[2],pr,vw);d.style.left=q2[0].toFixed(1)+'px';d.style.top=q2[1].toFixed(1)+'px';d.style.transform=tr+' scale('+kk.toFixed(3)+')';}
var anc=[[-1.1,1.4],[-0.5,RY[0]],[-0.5,RY[1]],[-0.5,RY[2]]],fo=(1-smoothstep(0.18,0.4,f)).toFixed(3),bo=smoothstep(0.62,0.82,f).toFixed(3);
labs.forEach(function(d,j){d.style.opacity=fo;place(d,anc[j][0],anc[j][1],0.12,'translate(0,-50%)');});
bl.forEach(function(d){d.style.opacity=bo;place(d,+d.dataset.ax,+d.dataset.ay,-0.12,'translate(-50%,-50%)');});}
return{draw:draw};})();
