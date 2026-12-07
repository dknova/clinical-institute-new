/* privacy.js: privacy & consent scene: indigo padlock whose shackle closes on scroll, orbiting DNA-coloured data ring, "consent given" tick badge and three floating pills */
var Privacy=(function(){var CZ=-2,STEEL=[0.80,0.83,0.89],BODY=[0.17,0.21,0.62],AMBER=[0.96,0.70,0.22],DARK=[0.05,0.07,0.12],OK=[0.10,0.62,0.30],WHITE=[1,1,1],SR=0.62,SY=0.35,TR=0.11,NB=64;
function slab6(w,h,d,r,b,seg){var hw=w/2,hh=h/2,V=[],I=[],cs=[[hw-r,hh-r],[-(hw-r),hh-r],[-(hw-r),-(hh-r)],[hw-r,-(hh-r)]],o=[],c,i,z=d/2;
for(c=0;c<4;c++)for(i=0;i<=seg;i++){var a=(c+i/seg)*Math.PI/2;o.push([cs[c][0],cs[c][1],Math.cos(a),Math.sin(a)]);}
var N=o.length;function pv(x,y,zz,nx,ny,nz){V.push(x,y,zz,nx,ny,nz);return V.length/6-1;}
function pt(q,rad){return [q[0]+rad*q[2],q[1]+rad*q[3]];}
var ci=pv(0,0,z,0,0,1),fr=[];for(i=0;i<N;i++){var p0=pt(o[i],r-b);fr.push(pv(p0[0],p0[1],z,0,0,1));}
for(i=0;i<N;i++)I.push(ci,fr[i],fr[(i+1)%N]);
for(i=0;i<N;i++){var j=(i+1)%N,a0=pt(o[i],r-b),a1=pt(o[j],r-b),c0=pt(o[i],r),c1=pt(o[j],r),n0=[o[i][2]*0.7,o[i][3]*0.7,0.7],n1=[o[j][2]*0.7,o[j][3]*0.7,0.7];
var v0=pv(a0[0],a0[1],z,n0[0],n0[1],n0[2]),v1=pv(a1[0],a1[1],z,n1[0],n1[1],n1[2]),v2=pv(c0[0],c0[1],z-b,n0[0],n0[1],n0[2]),v3=pv(c1[0],c1[1],z-b,n1[0],n1[1],n1[2]);I.push(v0,v2,v1,v1,v2,v3);
var s0=pv(c0[0],c0[1],z-b,o[i][2],o[i][3],0),s1=pv(c1[0],c1[1],z-b,o[j][2],o[j][3],0),s2=pv(c0[0],c0[1],-z,o[i][2],o[i][3],0),s3=pv(c1[0],c1[1],-z,o[j][2],o[j][3],0);I.push(s0,s2,s1,s1,s2,s3);}
var bc=pv(0,0,-z,0,0,-1),bf=[];for(i=0;i<N;i++){var p1=pt(o[i],r);bf.push(pv(p1[0],p1[1],-z,0,0,-1));}
for(i=0;i<N;i++)I.push(bc,bf[(i+1)%N],bf[i]);
return makeMesh(V,I);}
function arc(R,r,M,m){var V=[],I=[],i,j;for(i=0;i<=M;i++){var a=i*Math.PI/M;for(j=0;j<=m;j++){var f=j*2*Math.PI/m,nx=Math.cos(a)*Math.cos(f),ny=Math.sin(a)*Math.cos(f),nz=Math.sin(f);V.push(R*Math.cos(a)+r*nx,R*Math.sin(a)+r*ny,r*nz,nx,ny,nz);}}
for(i=0;i<M;i++)for(j=0;j<m;j++){var a2=i*(m+1)+j,b2=a2+m+1;I.push(a2,b2,a2+1,b2,b2+1,a2+1);}return makeMesh(V,I);}
var mBody=slab6(1.9,1.6,0.7,0.2,0.05,8),mSlot=slab6(0.1,0.34,0.02,0.04,0.008,3),mArc=arc(SR,TR,28,14);
var el=document.createElement('div');el.className='pv';el.setAttribute('aria-hidden','true');
var PILLS=[['Consent first','#f5a623',-1.6,1.05,'translate(-100%,-50%)'],['Secure storage','#19a8a3',0.05,-1.95,'translate(-50%,-50%)'],['You decide','#e8604c',-1.55,-1.3,'translate(-100%,-50%)']].map(function(r){var d=document.createElement('div');d.className='pv-pill';d.innerHTML='<i></i>'+r[0];d.firstChild.style.background=r[1];el.appendChild(d);return {d:d,x:r[2],y:r[3],t:r[4]};});
document.body.appendChild(el);
function rotY(a){var m=identity(),c=Math.cos(a),s=Math.sin(a);m[0]=c;m[8]=s;m[2]=-s;m[10]=c;return m;}
function tos(x,y,z,pr,vw){var vx=vw[0]*x+vw[4]*y+vw[8]*z+vw[12],vy=vw[1]*x+vw[5]*y+vw[9]*z+vw[13],vz=vw[2]*x+vw[6]*y+vw[10]*z+vw[14],cx=pr[0]*vx+pr[4]*vy+pr[8]*vz+pr[12],cy=pr[1]*vx+pr[5]*vy+pr[9]*vz+pr[13],cw=pr[3]*vx+pr[7]*vy+pr[11]*vz+pr[15];return [(cx/cw*0.5+0.5)*window.innerWidth,(1-(cy/cw*0.5+0.5))*window.innerHeight];}
function vis(p){return SECV.privacy;}
var col=[0,0,0];
function stroke(B,x0,y0,x1,y1,r,c){var dx=x1-x0,dy=y1-y0,len=Math.sqrt(dx*dx+dy*dy);drawMesh(cylinder,mul(B,translate((x0+x1)/2,(y0+y1)/2,0),rotateZ(Math.atan2(-dx,dy)),scale(r,len,r)),c);}
function draw(t,p,cx,m,pr,vw){var v=m?0:vis(p);el.style.opacity=v.toFixed(3);if(v<0.02)return;
var dp=p-ANCH.privacy,cl=smoothstep(-0.015,0.022,dp),bd=smoothstep(0.018,0.04,dp),pop=bd*(1+0.3*Math.sin(bd*Math.PI)),s=clamp(window.innerWidth/1100,0.85,1.2)*1.12*(0.88+0.12*v),cy=-p*28+0.04+0.07*Math.sin(t*1.1),thunk=Math.sin(cl*Math.PI)*(1-cl)*0.5;
cx*=0.72;var M=mul(translate(cx,cy,CZ),rotY(-0.3+0.18*Math.sin(t*0.5)),rotateZ(0.03*Math.sin(t*0.7)),scale(s,s,s),translate(0,0.26,0));
gl.useProgram(litProg);gl.disableVertexAttribArray(2);
bindMesh(mBody);drawMesh(mBody,mul(M,translate(0,-0.8,0)),BODY);
bindMesh(sphere);drawMesh(sphere,mul(M,translate(0,-0.78,0.35),scale(0.34,0.34,0.05)),AMBER);drawMesh(sphere,mul(M,translate(0,-0.68,0.385),scale(0.1,0.1,0.025)),DARK);
bindMesh(mSlot);drawMesh(mSlot,mul(M,translate(0,-0.9,0.385)),DARK);
var open=1-cl,lift=smoothstep(0,0.5,open)*0.4-thunk*0.04,ang=-0.9*smoothstep(0.35,1,open);
var SH=mul(M,translate(0,lift,0),translate(-SR,0,0),rotY(ang),translate(SR,0,0));
bindMesh(mArc);drawMesh(mArc,mul(SH,translate(0,SY,0)),STEEL);
bindMesh(cylinder);drawMesh(cylinder,mul(SH,translate(SR,SY-0.35,0),scale(TR,0.7,TR)),STEEL);drawMesh(cylinder,mul(SH,translate(-SR,SY-0.55,0),scale(TR,1.1,TR)),STEEL);
bindMesh(sphere);var i,u,ph,rot=t*0.35;
for(i=0;i<NB;i++){u=i/NB;ph=u*Math.PI*2+rot;gradient(u<0.5?u*2:2-u*2,col);var r=0.05+0.03*(0.5+0.5*Math.sin(ph*3));
drawMesh(sphere,mul(M,rotateX(1.15),rotateZ(0.5),translate(2.05*Math.cos(ph),2.05*Math.sin(ph)*0.82,0),scale(r,r,r)),[col[0],col[1],col[2]]);}
for(i=0;i<NB/2;i++){ph=i/(NB/2)*Math.PI*2-rot*1.4;gradient(0.5+0.5*Math.sin(ph),col);drawMesh(sphere,mul(M,rotateX(-0.6),rotateZ(-0.7),translate(1.55*Math.cos(ph),1.55*Math.sin(ph)*0.9,0),scale(0.04,0.04,0.04)),[col[0],col[1],col[2]]);}
if(pop>0.01){var B=mul(M,translate(1.0,-1.45,0.5),scale(pop,pop,pop));bindMesh(sphere);drawMesh(sphere,mul(B,scale(0.34,0.34,0.08)),OK);
bindMesh(cylinder);stroke(mul(B,translate(0,0,0.085)),-0.14,0.0,-0.04,-0.11,0.035,WHITE);stroke(mul(B,translate(0,0,0.085)),-0.04,-0.11,0.16,0.14,0.04,WHITE);}
var a0=tos(cx,cy,CZ,pr,vw),a1=tos(cx+s,cy,CZ,pr,vw),kk=clamp(Math.abs(a1[0]-a0[0])/88,0.6,1.15);
PILLS.forEach(function(o,j){var k=smoothstep(0.01+0.008*j,0.032+0.008*j,dp),ax=o.x,ay=o.y+0.26,w=[M[0]*ax+M[4]*ay+M[8]*0.2+M[12],M[1]*ax+M[5]*ay+M[9]*0.2+M[13],M[2]*ax+M[6]*ay+M[10]*0.2+M[14]],q=tos(w[0],w[1],w[2],pr,vw);
o.d.style.opacity=k.toFixed(3);o.d.style.left=q[0].toFixed(1)+'px';o.d.style.top=q[1].toFixed(1)+'px';o.d.style.transform=o.t+' scale('+(kk*(0.9+0.1*k)).toFixed(3)+')';});}
return{draw:draw};})();
