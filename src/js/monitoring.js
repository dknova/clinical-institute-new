/* monitoring.js: stethoscope, ECG trace on grid paper, and the live readout cards (heart rate, beat count, SpO2, R-R, blood pressure) */
var Pulse=(function(){var CY=-14.6,CZ=-2,N=640,K=0.0038,OX=-0.7,A=new Float32Array(N*3+6),buf=gl.createBuffer(),X0=0.7,X1=4.3,YC=0.65,XC=0.3;
var TUBE=[0.13,0.15,0.15],TIP=[0.09,0.09,0.1],BODY=[0.11,0.12,0.13],SILVER=[0.74,0.76,0.78];
function PX(p){return [(p[0]-960)*K+OX,(850-p[1])*K];}
function path(px){var pts=px.map(PX),n=pts.length-1;return function(u){var f=Math.min(u,0.9999)*n,i=Math.floor(f),w=f-i,p0=pts[Math.max(i-1,0)],p1=pts[i],p2=pts[i+1],p3=pts[Math.min(i+2,n)],w2=w*w,w3=w2*w,r=[0,0];for(var c=0;c<2;c++)r[c]=0.5*(2*p1[c]+(-p0[c]+p2[c])*w+(2*p0[c]-5*p1[c]+4*p2[c]-p3[c])*w2+(-p0[c]+3*p1[c]-3*p2[c]+p3[c])*w3);return r;};}
function sweep(fn,n,rf,seg){var v=[],ix=[],i,j;for(i=0;i<=n;i++){var u=i/n,c=fn(u),a1=fn(Math.min(1,u+0.004)),b1=fn(Math.max(0,u-0.004)),tx=a1[0]-b1[0],ty=a1[1]-b1[1],l=Math.sqrt(tx*tx+ty*ty)||1,nx=-ty/l,ny=tx/l,r=rf(u);for(j=0;j<=seg;j++){var ph=j*2*Math.PI/seg,co=Math.cos(ph),si=Math.sin(ph);v.push(c[0]+r*co*nx,c[1]+r*co*ny,r*si,co*nx,co*ny,si);}}
for(i=0;i<n;i++)for(j=0;j<seg;j++){var p=i*(seg+1)+j,q=p+seg+1;ix.push(p,q,p+1,q,q+1,p+1);}return makeMesh(v,ix);}
function lathe(pr,seg){var v=[],ix=[],i,j,k;for(i=0;i<pr.length-1;i++){var dr=pr[i+1][0]-pr[i][0],dy=pr[i+1][1]-pr[i][1],l=Math.sqrt(dr*dr+dy*dy)||1,nr=dy/l,ny=-dr/l,base=v.length/6;for(k=0;k<2;k++)for(j=0;j<=seg;j++){var ph=j*2*Math.PI/seg,c=Math.cos(ph),s=Math.sin(ph),pt=pr[i+k];v.push(pt[0]*c,pt[1],pt[0]*s,nr*c,ny,nr*s);}
for(j=0;j<seg;j++){var p=base+j,q=base+seg+1+j;ix.push(p,q,p+1,q,q+1,p+1);}}return makeMesh(v,ix);}
var STEM=[[655,890],[648,1000],[645,1120],[655,1260],[690,1420],[770,1560],[900,1650],[1060,1695],[1240,1680],[1400,1610],[1520,1480],[1590,1320],[1600,1160],[1560,1010],[1480,890],[1380,790],[1310,745],[1245,712]];
var LARM=[[655,890],[600,860],[535,810],[485,725],[450,625],[405,500],[372,380],[352,260],[350,150],[372,75],[430,35],[490,25],[530,30]];
var RARM=[[660,890],[720,850],[790,780],[835,690],[870,600],[915,480],[945,350],[958,230],[952,125],[925,65],[870,28],[800,18],[735,28]];
function armR(u){return 0.065+0.04*(1-smoothstep(0.26,0.38,u));}
var mStem=sweep(path(STEM),150,function(u){return 0.095+0.03*smoothstep(0.9,0.97,u)+0.03*(1-smoothstep(0,0.08,u));},16);
var mL=sweep(path(LARM),70,armR,16),mR=sweep(path(RARM),70,armR,16);
var mBody=lathe([[0,-0.17],[0.14,-0.17],[0.19,-0.1],[0.2,-0.03],[0.33,-0.02],[0.355,0.03],[0.355,0.075],[0.3,0.085],[0.285,0.05],[0,0.05]],40);
var mDia=lathe([[0,0.045],[0.28,0.045],[0.28,0.062],[0,0.062]],40);
var mTip=lathe([[0,-0.14],[0.07,-0.14],[0.085,-0.1],[0.1,-0.05],[0.085,0],[0.07,0.03],[0.085,0.07],[0.1,0.12],[0.07,0.17],[0,0.185]],20);
var ROT=mul(rotateZ(0.7),rotateX(0.85)),U=[ROT[0],ROT[1],ROT[2]],AX=[ROT[4],ROT[5],ROT[6]],V=[ROT[8],ROT[9],ROT[10]];
var E=PX(STEM[STEM.length-1]),CC=[E[0]+AX[0]*0.2,E[1]+AX[1]*0.2,AX[2]*0.2];
var LE=PX(LARM[LARM.length-1]),RE=PX(RARM[RARM.length-1]),LA=-Math.PI/2-0.124,RA=Math.PI/2+0.153,LT=[LE[0]-Math.sin(LA)*0.131,LE[1]+Math.cos(LA)*0.131],RT=[RE[0]-Math.sin(RA)*0.131,RE[1]+Math.cos(RA)*0.131],YB=PX([660,885]);
function vis(p){return SECV.monitoring;}
function sc(p,m){return vis(p)*(m?0.55:clamp(window.innerWidth/1100,0.85,1.25));}
function g(f,c,w){var d=(f-c)/w;return Math.exp(-d*d);}
function ecg(x){var b=Math.floor(x),f=x-b,a=1+0.05*Math.sin(b*2.3);return a*(0.13*g(f,0.18,0.035)-0.10*g(f,0.355,0.008)+g(f,0.375,0.0095)-0.26*g(f,0.40,0.0105)+0.02*g(f,0.47,0.05)+0.2*g(f,0.6,0.05)+0.12*g(f,0.66,0.05));}
function val(u,t){return ecg(u*3.2-t*1.2);}
function spheres(t,p,cx,m){var s=sc(p,m);if(s<0.02)return;
var W=mul(translate(cx,CY,CZ),scale(s,s,s));
bindMesh(mStem);drawMesh(mStem,W,TUBE);bindMesh(mL);drawMesh(mL,W,TUBE);bindMesh(mR);drawMesh(mR,W,TUBE);
bindMesh(mTip);drawMesh(mTip,mul(W,translate(LT[0],LT[1],0),rotateZ(LA),scale(1.08,1.08,1.08)),TIP);drawMesh(mTip,mul(W,translate(RT[0],RT[1],0),rotateZ(RA),scale(1.08,1.08,1.08)),TIP);
var C=mul(W,translate(CC[0],CC[1],CC[2]),ROT);bindMesh(mBody);drawMesh(mBody,C,BODY);bindMesh(mDia);drawMesh(mDia,C,SILVER);
bindMesh(sphere);
drawMesh(sphere,mul(W,translate(YB[0],YB[1],0),scale(0.17,0.14,0.12)),TUBE);
}
function lines(t,p,cx,m){var s=sc(p,m);if(s<0.02)return;var i,k,n;
gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,12,0);
function put(c,al,cnt,mode){gl.uniform4f(F.uColor,c[0],c[1],c[2],al);gl.bufferData(gl.ARRAY_BUFFER,A.subarray(0,cnt*3),gl.DYNAMIC_DRAW);gl.drawArrays(mode,0,cnt);}
function pt(x,y,z){A[n++]=cx+x*s;A[n++]=CY+y*s;A[n++]=CZ+z*s;}
function face(a,b,h){pt(CC[0]+0.2*(a*U[0]-b*V[0])+h*AX[0],CC[1]+0.2*(a*U[1]-b*V[1])+h*AX[1],CC[2]+0.2*(a*U[2]-b*V[2])+h*AX[2]);}
n=0;for(i=0;i<40;i++){var an=i*Math.PI*2/40;face(1.15*Math.cos(an),1.15*Math.sin(an),0.07);}put([0.15,0.16,0.18],0.7,40,gl.LINE_LOOP);
var L=[[-0.2,0.8],[0.1,0.82],[-0.02,0.55],[-0.1,0.1],[-0.12,-0.35],[-0.02,-0.65],[0.2,-0.6],[0.4,-0.4]];n=0;for(i=0;i<L.length;i++)face(L[i][0],L[i][1],0.075);put([0.1,0.11,0.13],0.9,L.length,gl.LINE_STRIP);
var gx0=X0,gx1=X1,gy0=YC-0.7,gy1=YC+1.5,gx,gy;
n=0;for(gx=gx0;gx<=gx1+1e-6;gx+=0.1){pt(gx,gy0,-0.3);pt(gx,gy1,-0.3);}for(gy=gy0;gy<=gy1+1e-6;gy+=0.1){pt(gx0,gy,-0.3);pt(gx1,gy,-0.3);}put([0.93,0.5,0.55],0.13,n/3,gl.LINES);
n=0;for(gx=gx0;gx<=gx1+1e-6;gx+=0.5){pt(gx,gy0,-0.3);pt(gx,gy1,-0.3);}for(gy=gy0;gy<=gy1+1e-6;gy+=0.5){pt(gx0,gy,-0.3);pt(gx1,gy,-0.3);}put([0.9,0.35,0.42],0.3,n/3,gl.LINES);
var offs=[-0.012,0.012,0],als=[0.28,0.28,1];
for(k=0;k<3;k++){n=0;for(i=0;i<N;i++){var u=i/(N-1);pt(X0+(X1-X0)*u,YC+val(u,t)*1.1+offs[k],0);}put([0.8,0.08,0.18],als[k],N,gl.LINE_STRIP);}
var ph=(t*1.2)%1;n=0;for(i=0;i<48;i++){var a2=i*Math.PI*2/48,r=0.5+0.8*ph;pt(XC+r*Math.cos(a2),YC+r*Math.sin(a2),0.5);}put([0.93,0.24,0.46],0.6*(1-ph),48,gl.LINE_LOOP);}
var hudEl=document.createElement('div'),HC=[['hr','Heart rate','bpm',1.2,2.75],['bt','Beats counted','',2.5,2.75],['o2','SpO₂','%',3.8,2.75],['rr','R-R interval','s',3.25,-0.75],['bp','Blood pressure','mmHg',3.25,-1.65]],hudV={};
hudEl.className='hud';hudEl.setAttribute('aria-hidden','true');
HC.forEach(function(c){var d=document.createElement('div');d.className='hud-card '+c[0];d.innerHTML='<small>'+c[1]+'</small><b><span>--</span>'+(c[2]?'<i>'+c[2]+'</i>':'')+'</b>';hudEl.appendChild(d);hudV[c[0]]={el:d,span:d.querySelector('span'),last:''};});
document.body.appendChild(hudEl);
function tos(x,y,z,pr,vw){var vx=vw[0]*x+vw[4]*y+vw[8]*z+vw[12],vy=vw[1]*x+vw[5]*y+vw[9]*z+vw[13],vz=vw[2]*x+vw[6]*y+vw[10]*z+vw[14],cx=pr[0]*vx+pr[4]*vy+pr[8]*vz+pr[12],cy=pr[1]*vx+pr[5]*vy+pr[9]*vz+pr[13],cw=pr[3]*vx+pr[7]*vy+pr[11]*vz+pr[15];return [(cx/cw*0.5+0.5)*window.innerWidth,(1-(cy/cw*0.5+0.5))*window.innerHeight];}
function hud(t,p,cx,m,pr,vw){var v=m?0:vis(p);hudEl.style.opacity=v.toFixed(3);if(v<0.02)return;var s=sc(p,m),a=tos(cx,CY,CZ,pr,vw),b=tos(cx+s,CY,CZ,pr,vw),kk=clamp(Math.abs(b[0]-a[0])/105,0.6,1.1);
var hr=72+Math.round(Math.sin(t*0.3)),vals={hr:String(hr),bt:('0000'+Math.floor(t*1.2)).slice(-4),o2:String(Math.round(98+0.6*Math.sin(t*0.17))),rr:(60/hr).toFixed(2),bp:'118/76'};
HC.forEach(function(c){var o=hudV[c[0]],q=tos(cx+c[3]*s,CY+c[4]*s,CZ,pr,vw);if(o.last!==vals[c[0]]){o.span.textContent=vals[c[0]];o.last=vals[c[0]];}o.el.style.left=q[0].toFixed(1)+'px';o.el.style.top=q[1].toFixed(1)+'px';o.el.style.transform='translate(-50%,-50%) scale('+kk.toFixed(3)+')';});}
return{spheres:spheres,lines:lines,hud:hud};})();
