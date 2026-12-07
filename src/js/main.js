/* main.js: dust, blood cells, capsule, scroll logic and render loop */
var dustData=[];for(var q=0;q<300;q++)dustData.push((Math.random()-0.5)*24,-Math.random()*36+4,(Math.random()-0.5)*24);
var dustBuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,dustBuf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(dustData),gl.STATIC_DRAW);
var cells=[];for(var n=0;n<26;n++)cells.push({x:(Math.random()-0.5)*14,y:(Math.random()-0.5)*18,z:-12+Math.random()*8,tilt:Math.random()*6,spin:Math.random()*6,speed:0.4+Math.random()*0.8});
var CAP_TOP=mul(translate(0,1.5,0),scale(0.7,0.7,0.7)),CAP_BOT=mul(translate(0,-1.5,0),scale(0.7,0.7,0.7));
var CYL_TOP=mul(translate(0,0.75,0),scale(0.7,1.5,0.7)),CYL_BOT=mul(translate(0,-0.75,0),scale(0.7,1.5,0.7));
var IDENTITY=identity();
var W,H,dpr;
function resize(){dpr=Math.min(window.devicePixelRatio||1,2);W=window.innerWidth;H=window.innerHeight;canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);gl.viewport(0,0,canvas.width,canvas.height);}
window.addEventListener('resize',resize);resize();
var copies=document.querySelectorAll('.copy'),bar=document.querySelector('.bar'),header=document.querySelector('header'),mainEl=document.querySelector('main');
function scrollProgress(){var max=mainEl.offsetHeight-window.innerHeight;return max>0?clamp(window.scrollY/max,0,1):0;}
var mcount=0;
function updateText(){copies.forEach(function(el){el.style.setProperty('--o',copyO(el).toFixed(3));});bar.style.setProperty('--p',scrollProgress().toFixed(3));header.classList.toggle('solid',window.scrollY>40);}
window.addEventListener('scroll',updateText,{passive:true});window.addEventListener('resize',updateText);updateText();
gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0.933,0.953,0.965,1);
var CELL=[0.8,0.24,0.32],CORAL=[0.55,0.07,0.12],SALINE=[0.12,0.22,0.36],smoothP=0;
function bindMesh(m){gl.bindBuffer(gl.ARRAY_BUFFER,m.vbo);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.ibo);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);}
function drawMesh(m,model,color){gl.uniformMatrix4fv(L.uModel,false,model);gl.uniform3fv(L.uColor,color);gl.drawElements(gl.TRIANGLES,m.count,gl.UNSIGNED_SHORT,0);}
function frame(time){requestAnimationFrame(frame);var t=reduceMotion?0:time/1000;
if(++mcount%45===0)measureSecs();updateSecV();
smoothP+=(designP()-smoothP)*(reduceMotion?1:0.06);
var p=smoothP,mobile=W<700||W/H<=1;
var cam={x:Math.sin(p*5)*1.6,y:-p*28,z:(mobile?12:9)-1.2*smoothstep(0.62,1,p)};
var fov=mobile?65:50,proj=perspective(fov,W/H,0.1,100);if(mobile)proj[9]=-0.42;
var view=translate(-cam.x,-cam.y,-cam.z);
gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
var aspect=W/H,halfWidth=Math.tan(fov*Math.PI/360)*9*aspect,sideX=mobile?0:halfWidth*0.55,fit=clamp(aspect/1.7,0.55,1),rs=mobile?Math.min(fit,0.6):fit,capsuleX=-sideX;
dnaCX=sideX;dnaAmp=halfWidth*(mobile?0.3:0.22);buildDNA(0,p,rs);
gl.useProgram(dnaProg);gl.uniformMatrix4fv(D.uProj,false,proj);gl.uniformMatrix4fv(D.uView,false,view);gl.uniform3f(D.uCam,cam.x,cam.y,cam.z);gl.uniform3f(D.uKeyPos,6,cam.y+4,8);gl.uniform3f(D.uRimPos,-8,cam.y-2,-6);
gl.bindBuffer(gl.ARRAY_BUFFER,dnaBuf);gl.bufferData(gl.ARRAY_BUFFER,dnaVerts,gl.DYNAMIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,dnaIbo);
gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,36,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,36,12);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,3,gl.FLOAT,false,36,24);
gl.drawElements(gl.TRIANGLES,dnaCount,gl.UNSIGNED_SHORT,0);gl.disableVertexAttribArray(2);
gl.useProgram(litProg);gl.uniformMatrix4fv(L.uProj,false,proj);gl.uniformMatrix4fv(L.uView,false,view);gl.uniform3f(L.uCam,cam.x,cam.y,cam.z);gl.uniform3f(L.uKeyPos,6,cam.y+4,8);gl.uniform3f(L.uRimPos,-8,cam.y-2,-6);
var tilt=0.4+Math.sin(t*0.6)*0.1;
var dp=p-0.333,pill=mul(translate(capsuleX*0.75+Math.sin(p*9)*0.5,PILL_Y+dp*(12*Math.tan(fov*Math.PI/360)*(cam.z+1)-28),-1),rotateZ(0.9+dp*5),rotateX(tilt+dp*6),scale(1.15*fit,1.15*fit,1.15*fit));
bindMesh(sphere);gl.uniformMatrix4fv(L.uParent,false,pill);drawMesh(sphere,CAP_TOP,CORAL);drawMesh(sphere,CAP_BOT,SALINE);
gl.uniformMatrix4fv(L.uParent,false,IDENTITY);
cells.forEach(function(c){if(!reduceMotion){c.tilt+=0.01*c.speed;c.spin+=0.004*c.speed;c.y+=0.01*c.speed;if(c.y>9)c.y=-9;}
drawMesh(sphere,mul(translate(c.x*0.6-sideX*0.6,c.y*0.6-9.5+dp*(12*Math.tan(fov*Math.PI/360)*(cam.z-c.z)-28),c.z),rotateZ(c.spin),rotateX(c.tilt),scale(0.3,0.11,0.3)),CELL);});
Pulse.spheres(t,p,sideX,mobile);Checklist.draw(t,p,-sideX,mobile,proj,view);Privacy.draw(t,p,sideX,mobile,proj,view);
bindMesh(cylinder);gl.uniformMatrix4fv(L.uParent,false,pill);drawMesh(cylinder,CYL_TOP,CORAL);drawMesh(cylinder,CYL_BOT,SALINE);
gl.useProgram(flatProg);gl.disableVertexAttribArray(1);gl.uniformMatrix4fv(F.uProj,false,proj);gl.uniformMatrix4fv(F.uView,false,view);gl.uniformMatrix4fv(F.uModel,false,IDENTITY);gl.uniform4f(F.uColor,0.05,0.10,0.16,0.45);gl.uniform1f(F.uSize,2*dpr);
gl.bindBuffer(gl.ARRAY_BUFFER,dustBuf);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,12,0);gl.drawArrays(gl.POINTS,0,dustData.length/3);
Pulse.lines(t,p,sideX,mobile);Pulse.hud(t,p,sideX,mobile,proj,view);}
requestAnimationFrame(frame);
