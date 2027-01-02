((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,L,E,M,N,O,P,Q,C={
dXc(){var x,w=$.Jn(),v=J.o9(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aQ(B.l.hL(w.oz(256),16),2,"0")
return B.e.he(v)},
aZr(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aZr=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.R()
q=r.b
q===$&&A.b()
q=q.gbo().e.a
u=(q==null?null:q.r).a
t=B.f.v(e,".")?B.e.ga6(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dXc()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.S("chat-attachments")
x=3
return A.d(q.yR(s,d,new A.oJ("3600",!1,f)),$async$aZr)
case 3:r=r.b.ay
r===$&&A.b()
v=r.S("chat-attachments").ut(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aZr,w)},
ds3(d){var x,w=B.e.ga6(d.split(".")).toLowerCase()
A:{if("jpg"===w||"jpeg"===w){x="image/jpeg"
break A}if("png"===w){x="image/png"
break A}if("gif"===w){x="image/gif"
break A}if("webp"===w){x="image/webp"
break A}if("heic"===w){x="image/heic"
break A}if("pdf"===w){x="application/pdf"
break A}if("doc"===w){x="application/msword"
break A}if("docx"===w){x="application/vnd.openxmlformats-officedocument.wordprocessingml.document"
break A}if("xls"===w){x="application/vnd.ms-excel"
break A}if("xlsx"===w){x="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
break A}x="application/octet-stream"
break A}return x},
tk(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$tk=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bN(null,new C.d_s(),!1,d,!0,!1,null,l),$async$tk)
case 3:k=f
if(k==null||d.e==null){v=null
x=1
break}case 4:switch(k){case"photo":x=6
break
case"file":x=7
break
case"sticker":x=8
break
case"gif":x=9
break
default:x=5
break}break
case 6:x=10
return A.d(new A.mc().aEV(85,2048,B.fj),$async$tk)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.jL(),$async$tk)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fv(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aZr(t,s,C.ds3(s)),$async$tk)
case 12:v=new j.JY(f,r,s)
x=1
break
case 7:x=13
return A.d($.dwS().yw(D.bBV,null,null),$async$tk)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.jL(),$async$tk)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.R(y.q).f.a2(D.c2e)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.bO(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbAb(p))
if(B.f.fv(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aZr(t,l,C.ds3(l)),$async$tk)
case 15:v=new j.JY(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bN(null,new C.d_t(),!1,d,!0,!1,null,l),$async$tk)
case 16:n=f
v=n==null?null:new C.JY("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bN(null,new C.d_u(),!1,d,!0,!0,null,l),$async$tk)
case 17:m=f
v=m==null?null:new C.JY(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$tk,w)},
JY:function JY(d,e,f){this.a=d
this.b=e
this.c=f},
d_s:function d_s(){},
d_t:function d_t(){},
d_u:function d_u(){},
Py:function Py(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bQ4:function bQ4(d,e){this.a=d
this.b=e},
a0y:function a0y(d){this.a=d},
cK5:function cK5(d,e){this.a=d
this.b=e},
Qc:function Qc(d){this.a=d},
agB:function agB(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c5R:function c5R(d){this.a=d},
c5S:function c5S(d,e){this.a=d
this.b=e},
c5T:function c5T(d){this.a=d},
c5U:function c5U(d){this.a=d},
c5W:function c5W(d){this.a=d},
c5V:function c5V(d,e,f){this.a=d
this.b=e
this.c=f},
T0:function T0(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b4p:function b4p(d,e){this.a=d
this.b=e},
b4m:function b4m(d){this.a=d},
b4o:function b4o(d){this.a=d},
b4n:function b4n(d){this.a=d},
b4q:function b4q(d){this.a=d},
dP3(d){return new C.x_(d,A.H(y.N,y.F),new A.aa(A.js(0,0),0,!1))},
dek(d){var x,w=J.a7(d)
if(w.ga_(d))return null
x=w.dC(d,new C.d6n(),y.N).bB(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
x_:function x_(d,e,f){var _=this
_.x=d
_.y=null
_.z=e
_.Q=null
_.as=f
_.b=null},
bKS:function bKS(){},
bKT:function bKT(d){this.a=d},
bKQ:function bKQ(){},
bKR:function bKR(){},
bKU:function bKU(d,e){this.a=d
this.b=e},
bKV:function bKV(d){this.a=d},
bKP:function bKP(d){this.a=d},
bKY:function bKY(){},
bKZ:function bKZ(){},
bKW:function bKW(){},
bKX:function bKX(){},
d6n:function d6n(){},
a1D(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a1D=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.R(y.q).f.a2(D.c2E)
x=1
break}x=3
return A.d(A.bN(null,new C.d5G(A.cT(h,0,A.di(12,"count",y.r),A.a8(h).c).bB(0)),!1,d,!0,!0,null,y.C),$async$a1D)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(L.xz(d,e,f,u.c,u.d,g,t),$async$a1D)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a1D,w)},
Ci:function Ci(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d5G:function d5G(d){this.a=d},
d5F:function d5F(d,e){this.a=d
this.b=e},
d8r(d,e,f,g,h,i,j,k,l){return new C.arG(g,d,k,h,i,e,j,l,f,null)},
arG:function arG(d,e,f,g,h,i,j,k,l,m){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.a=m},
b4C:function b4C(){},
b4z:function b4z(d){this.a=d},
b4B:function b4B(d){this.a=d},
b4A:function b4A(d){this.a=d},
cT7(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.ag)
v=new A.b3(16,16)
u=d[x]
w.push(new A.bt(1,B.ai,A.w(t,A.x(A.a([A.f(u.a,1,B.O,t,t,B.bW,t,t),B.az,A.f(u.b,t,t,t,t,B.bC,B.a5,t)],s),B.t,B.h,B.i),B.n,t,t,new A.P(B.ah,t,t,new A.cp(v,v,v,v),t,t,B.y),t,t,t,D.aw9,t,t,t),t))
B.e.n(r,w)}return A.E(r,B.t,B.h,B.i,0,t)},
aod(d,e,f){var x,w=null
if(f){x=A.h6(w,w,w,w,w,w,w,w,w,B.z,w,w,w,w,B.ak,B.bb,w,w,B.d8,w)
x=new A.ap(A.hj(A.f(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.c9(B.P,w,w,B.u,w,w,B.ak,w,w,B.d8)
x=new A.ap(A.bE(A.f(d,w,w,w,w,w,w,w),e,x),w)}return A.aA(x,52,w)},
ddb(d,e,f,g){var x=null,w=y.p,v=A.a([new A.cY(1,B.b0,A.f(d,x,x,x,x,B.bW,B.a5,x),x)],w)
if(g)B.e.n(v,A.a([B.cu,D.R5],w))
v=A.a([new A.cm(d,76,e,!1,!0,x),B.ax,A.E(v,B.t,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.az,A.f(f,x,x,x,x,B.J,B.a5,x)],w))
return A.br(B.al,A.a([new A.M(B.je,A.c7(A.x(v,B.t,B.h,B.i),x,x),x),D.bSj],w),B.x,B.au,x)},
cSP(d,e){var x,w,v=null,u=A.aN(d,B.dG,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a1)
w.push(e[x])
B.e.n(s,w)}return A.bL(!0,new A.ea(new A.aV(0,1/0,0,u.a.b*0.9),A.e7(A.x(s,B.B,B.h,B.i),B.x,v,B.as,v,B.ay),v),v,B.a4,!1)},
aeY:function aeY(d){this.a=d},
dhh(d){var x,w,v,u
for(x=new A.cj(d),w=y.V,x=new A.ac(x,x.gA(0),w.i("ac<X.E>")),w=w.i("X.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bGg[B.l.aA(v,5)]},
d8q(d,e,f,g,h,i,j){return new C.arF(d,i,f,e,g,j,h,null)},
AC:function AC(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
arF:function arF(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b4s:function b4s(d,e){this.a=d
this.b=e},
b4t:function b4t(d,e){this.a=d
this.b=e},
b4v:function b4v(){},
b4u:function b4u(d){this.a=d},
b4r:function b4r(d,e){this.a=d
this.b=e},
T1:function T1(d,e){this.c=d
this.a=e},
LV:function LV(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aht:function aht(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
cga:function cga(d,e){this.a=d
this.b=e},
btV:function btV(d,e){this.a=d
this.b=e},
b2g:function b2g(){},
b2h:function b2h(){},
ape:function ape(){},
K1:function K1(){},
b57:function b57(d,e){this.a=d
this.b=e},
aeX:function aeX(){},
dl6(d,e,f,g,h,i,j,k){return new C.a7O(A.e0g(C.e17(),i,j),d,g,h,e,A.aoE(e),f,i.i("@<0>").b9(j).b9(k).i("a7O<1,2,3>"))},
bp7(d,e,f,g,h,i,j,k,l,m){return new A.yZ(d,h,f,j,k,g,e,i,l.i("@<0>").b9(m).i("yZ<1,2>"))},
a7O:function a7O(d,e,f,g,h,i,j,k){var _=this
_.as=d
_.at=e
_.b=f
_.c=g
_.d=h
_.e=i
_.f=j
_.$ti=k}},D,R,S,F,T
J=c[1]
A=c[0]
B=c[2]
G=c[397]
H=c[196]
I=c[265]
K=c[274]
L=c[164]
E=c[238]
M=c[181]
N=c[180]
O=c[261]
P=c[165]
Q=c[452]
C=a.updateHolder(c[122],C)
D=c[230]
R=c[403]
S=c[417]
F=c[228]
T=c[425]
C.JY.prototype={
gav(d){return this.c}}
C.Py.prototype={
t(d){var x=null,w=A.Y(18),v=A.Y(18)
return A.fD(!1,w,!0,new A.M(B.fz,A.x(A.a([A.w(x,A.b1(this.c,$.aJ,x,x,26),B.n,x,x,new A.P(B.ah,x,x,v,x,x,B.y),x,58,x,x,x,x,58),B.ax,A.f(this.d,x,x,x,x,B.hf,x,x)],y.p),B.t,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bQ4(this,d),x,x,x,x,x,x,x)}}
C.a0y.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bzs[x]
v=new A.b3(14,14)
s.push(A.fD(!1,new A.cp(v,v,v,v),!0,new A.M(B.mt,A.a5V(w,B.j2,u,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cK5(d,w),u,u,u,u,u,u,u))}return new A.M(D.auA,A.x(A.a([D.cci,B.V,A.Lp(1,s,4,8,8,u,B.em,!0)],t),B.F,B.h,B.I),u)}}
C.Qc.prototype={
O(){return new C.agB(new A.aK(B.at,$.ab()),D.iG)}}
C.agB.prototype={
ad(){this.aq()
this.Je("")},
m(){var x=this.d
x.a0$=$.ab()
x.X$=0
this.a8()},
Je(d){return this.bn4(d)},
bn4(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$Je=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c5R(s))
v=3
m=B.f.B(d)
l=m.length===0
r=l?"trending":"search"
k=A.o(r)
q=A.H(y.N,y.z)
J.b4(q,"api_key","hesiTgROn0yX7ND3qxoBYcYGpMAouZKa")
J.b4(q,"limit","24")
J.b4(q,"rating","pg")
l=!l
if(l)J.b4(q,"q",m)
if(l)J.b4(q,"lang","pt")
p=A.amF("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.b__(p,null),$async$Je)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bm.iR(0,A.jq(A.jn(q.e)).bL(0,q.w),null)),"data"))
s.p(new C.c5S(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c5T(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c5U(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Je,w)},
t(d){var x=this,w=null,v=A.aN(d,w,y.w).w,u=A.cz(w,B.a9,!1,w,!0,B.x,w,A.cD(),x.d,w,w,w,w,w,2,D.aHo,B.a2,!0,w,!0,w,!1,w,B.aF,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaY_(),w,!1,w,w,!1,w,!0,w,B.as,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.aA,w,B.b8,w,B.tR,w,w),t=x.r
if(t!=null)t=A.c7(A.f(t,w,w,w,w,B.np,B.a5,w),w,w)
else t=x.f?D.c0L:N.beB(D.c19,new C.c5W(x),x.e.length,w,w,!1)
return A.aA(new A.M(D.auy,A.x(A.a([u,B.ad,A.U(t,1),B.ax,D.af2],y.p),B.F,B.h,B.i),w),v.a.b*0.62,w)}}
C.T0.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aN(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.aZ(s.c,"asset:"))return A.a5V(B.f.bA(s.c,6),B.j2,120,r,120)
if(p==="image"||p==="gif")return A.d_(r,A.fv(A.Y(16),new A.ea(new A.aV(0,q,0,320),A.hB(s.c,new C.b4n(q),B.bh,r,new C.b4o(q),r,r),r)),B.a2,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b4p(s,d),r,r,r,r,r,r,!1,B.aU)
p=A.Y(16)
x=s.f
w=x?$.aJ:B.ah
v=A.Y(16)
u=A.b1(Q.Qv,x?B.u:$.aJ,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.f(t,2,B.O,r,r,A.aL(r,r,x?B.u:B.z,r,r,r,r,r,r,r,r,13,r,r,B.D,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fD(!1,p,!0,A.w(r,A.E(A.a([u,B.a8,new A.cY(1,B.b0,t,r),B.bc,A.b1(B.wf,x?B.u:B.a0,r,r,18)],y.p),B.t,B.h,B.I,0,r),B.n,r,new A.aV(0,q,0,1/0),new A.P(w,r,r,v,r,r,B.y),r,r,r,D.au5,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b4q(s),r,r,r,r,r,r,r)},
gav(d){return this.e}}
C.x_.prototype={
cZ(){var x=this,w=y.T,v=A.f3(x).F(A.cF($.b9(),new C.bKS(),y.D,w),w)
A.f3(x).Pn(new C.bKT(x))
if(v==null)return B.a9
w=$.R().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.Nv(0,"typing:"+x.x,B.zm).bF9(new C.bKU(x,v),"typing")
w.Rg(0)
x.y=w
x.Q=A.qx(B.hr,new C.bKV(x))
return B.a9},
amV(){var x,w=this,v=w.z
v.em(v,new C.bKP(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c1(v,v.r,v.e,A.v(v).i("c1<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aU(w.ga3(0))||!B.e.dL(x,J.dCl(w.ga3(0))))w.sa3(0,x)},
af9(d){var x,w=this,v=w.y,u=A.f3(w).a1(0,$.b9(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.cc(w.as).a<2e6)return
w.as=x
v.agO(0,"typing",A.S(["id",t,"name",d],y.N,y.z),B.Im).cN(new C.bKY(),new C.bKZ(),y.H)},
cR(d){var x=this.y,w=A.f3(this).a1(0,$.b9(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.js(0,0),0,!1)
x.agO(0,"typing",A.S(["id",v,"stop",!0],y.N,y.z),B.Im).cN(new C.bKW(),new C.bKX(),y.H)}}
C.Ci.prototype={}
C.arG.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cm(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.cY(1,B.b0,A.f(s.c,1,B.O,r,r,B.Z,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.cu,D.R5],x))
w=A.a([A.E(w,B.t,B.h,B.i,0,r)],x)
v=s.y
if(v!=null){u=A.Y(999)
w.push(new A.M(B.vK,A.w(r,A.f(v,1,r,r,r,B.jG,r,r),B.n,r,r,new A.P(B.dZ,r,r,u,r,r,B.y),r,r,r,B.vT,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.f(v,1,B.O,r,r,A.aL(r,r,B.a0,r,r,r,r,r,r,r,r,13,r,r,B.b6,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.E(A.a([q,B.a7,A.U(A.x(w,B.F,B.h,B.I),1)],x),B.t,B.h,B.i,0,r)
q=A.aN(d,B.aO,y.w).w
w=new C.b4C().$3(B.lf,"Voltar",new C.b4z(d))
v=s.r
w=A.a([w,B.a7,A.U(v==null?t:A.ax(t,v,r),1)],x)
B.e.n(w,A.a([B.a7,A.LS(A.w(B.E,S.R_,B.n,r,r,r,r,44,r,r,r,r,44),r,new C.b4A(s),new C.b4B(s),r,D.bSg,"Mais op\xe7\xf5es",y.N)],x))
return A.w(r,A.x(A.a([A.E(w,B.t,B.h,B.i,0,r)],x),B.B,B.h,B.I),B.n,r,r,B.Mc,r,r,r,new A.a_(20,q.r.b+20,20,14),r,r,r)},
gav(d){return this.c}}
C.aeY.prototype={
t(d){return B.aa}}
C.AC.prototype={
t(d){var x=null,w=A.aN(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.z:B.u,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.M(E.OU,A.f(v,x,x,x,x,A.aL(x,x,C.dhh(v),x,x,x,x,x,x,x,x,12,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.f(this.c,x,x,x,x,A.aL(x,x,s?B.u:B.z,x,x,x,x,x,x,x,x,15,x,x,B.bn,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.ea(new A.aV(0,w.a.a*0.78,0,1/0),A.w(x,A.x(o,B.F,B.h,B.I),B.n,x,x,new A.P(r,x,x,new A.cp(F.ze,F.ze,new A.b3(q,q),new A.b3(p,p)),x,x,B.y),x,x,x,new A.a_(14,t,14,10),x,x,x),x)}}
C.arF.prototype={
akz(d){if(!P.I3(this.c.a.a)){d.R(y.q).f.a2(D.c28)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.ax(A.w(B.E,I.wo,B.n,t,t,B.fx,t,44,t,t,t,t,44),u.e,t),B.a8],s))
x=A.Y(24)
w=A.aY(B.z,B.K,1.5)
r.push(A.U(A.w(B.b9,A.cz(t,B.a9,!1,t,!0,B.x,t,A.cD(),u.c,t,t,t,t,t,2,A.jx(t,B.aJ,t,B.a4,t,t,t,t,!0,B.aJ,t,t,t,t,t,t,!1,t,t,t,t,B.aJ,t,t,t,t,t,t,t,t,B.lM,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a2,!0,t,!0,t,!1,t,B.aF,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b4s(u,d),t,!1,t,t,!1,t,!0,t,B.as,t,t,t,t,t,t,t,t,t,t,t,B.dS,!0,B.aA,t,B.b8,t,B.abz,t,t),B.n,t,t,new A.P(B.u,t,w,x,t,t,B.y),t,48,t,B.ci,t,t,t),1))
r.push(B.a8)
r.push(A.bv(t,!0,t,A.ax(A.w(B.E,D.aFS,B.n,t,t,B.fx,t,44,t,t,t,t,44),new C.b4t(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.ac,t))
v=A.E(r,B.t,B.h,B.i,0,t)
r=A.a([new A.eN(0,B.cG,B.z.cp(0.12),B.ki,24)],y.E)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aA(A.FQ(B.x,new C.b4u(u),w,t,B.hl,B.bx,new C.b4v()),34,t),B.ad],s))
x.push(v)
return A.w(t,A.bL(!0,new A.M(B.fX,A.x(x,B.B,B.h,B.I),t),t,D.atx,!1),B.n,t,t,new A.P(B.u,t,t,B.nK,r,t,B.y),t,t,t,t,t,t,t)}}
C.T1.prototype={
t(d){var x=null,w=this.c
return A.a2l(B.eO,w==null?D.c02:new A.M(D.auC,A.c7(A.f(w,x,x,x,x,B.kz,x,x),x,x),x),B.c5,B.aL)}}
C.LV.prototype={
O(){return new C.aht()}}
C.aht.prototype={
ad(){var x,w=this
w.aq()
x=w.a
w.e=x.d
x.c.ak(0,w.ga3e())},
bi(d){var x,w,v=this
v.bC(d)
x=d.c
if(x!==v.a.c){w=v.ga3e()
x.Z(0,w)
v.a.c.ak(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.Z(0,this.ga3e())
this.a8()},
aY2(){var x,w=this,v=w.a.c.f
if(v.length===0)return
v=B.e.gd1(v).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.cga(w,x))},
bba(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aN(x,null,y.w).w
w=this.a
if(x.ax)w.c.h0(0)
else w.c.ig(0,B.e1,T.DC)},
t(d){var x,w,v,u=this,t=null,s=B.l.aa(u.a.d-u.e,0,99),r=y.p,q=A.a([A.iD(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.w(B.E,D.aFM,B.n,t,t,D.ahY,t,44,t,t,t,t,44)],r)
if(x){x=A.Y(10)
v=A.aY(B.z,B.K,2)
r.push(A.bW(t,A.w(B.E,A.f(""+s,t,t,t,t,B.hf,t,t),B.n,t,B.m6,new A.P(B.u,t,v,x,t,t,B.y),t,20,t,O.E3,t,t,t),t,t,t,-6,-6,t))}q.push(A.bW(16,A.bv(t,!0,t,A.ax(A.br(B.al,r,B.n,B.au,t),u.gbb9(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.ac,t),t,t,t,20,t,t))}return A.br(B.al,q,B.x,B.au,t)}}
C.btV.prototype={
J(){return"PopupMenuPosition."+this.b}}
C.b2g.prototype={
$1(d){return A.mf(d,null,!0,null,null,y.S,y.z)},
gYS(d){return D.aiY},
aBx(d,e,f,g,h){return this.gYS(this).$3$1(e,f,g,h)}}
C.b2h.prototype={
$3$1(d,e,f,g){return C.dl6(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.ape.prototype={}
C.K1.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b57(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.aeX.prototype={}
C.a7O.prototype={}
var z=a.updateTypes(["~()","a0y(L)","Qc(L)","G<~>(c)","t<c>()","x_(c)","yZ<0^,1^>(0^(){$allTransitiveDependencies!z<hl>?,argument!O?,dependencies!z<hl>?,from!l7?,isAutoDispose!B,name!c?,retry!bz?(u,O)?})<fo<1^>,O?>"])
C.d_s.prototype={
$1(d){var x=null,w=y.p
return new A.M(D.av7,A.x(A.a([A.E(A.a([new C.Py(B.i7,"Foto","photo",x),new C.Py(D.aE8,"Ficheiro","file",x),new C.Py(K.k8,"Sticker","sticker",x),new C.Py(D.aE1,"GIF","gif",x)],w),B.t,B.a2v,B.i,0,x)],w),B.t,B.h,B.I),x)},
$S:53}
C.d_t.prototype={
$1(d){return D.cuQ},
$S:z+1}
C.d_u.prototype={
$1(d){return D.cs4},
$S:z+2}
C.bQ4.prototype={
$0(){return A.ak(this.b,!1).al(this.a.e)},
$S:0}
C.cK5.prototype={
$0(){return A.ak(this.a,!1).al(this.b)},
$S:0}
C.c5R.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c5S.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bh(this.b,y.P),v=A.v(w),w=new A.ac(w,w.gA(w),v.i("ac<X.E>")),u=y.f,v=v.i("X.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.ba(s,new A.T(A.a1(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.a1(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c5T.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c5U.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c5W.prototype={
$2(d,e){var x=null,w=this.a
return A.fD(!1,x,!0,A.fv(A.Y(10),A.hB(w.e[e].a,x,B.bh,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c5V(w,d,e),x,x,x,x,x,x,x)},
$S:1385}
C.c5V.prototype={
$0(){return A.ak(this.b,!1).al(this.a.e[this.c].b)},
$S:0}
C.b4p.prototype={
$0(){var x=y.H
return A.ak(this.b,!1).eF(A.nu(new C.b4m(this.a),null,x),x)},
$S:0}
C.b4m.prototype={
$1(d){var x=null
return A.jG(A.d89(B.ap,x,B.u,x),B.ap,A.c7(H.d9u(B.a4,A.la(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1386}
C.b4o.prototype={
$3(d,e,f){return f==null?e:A.zp(0,180,0,this.a)},
$C:"$3",
$R:3,
$S:1387}
C.b4n.prototype={
$3(d,e,f){var x=null
return A.w(x,D.aG3,B.n,B.ah,x,x,x,120,x,x,x,x,this.a)},
$S:52}
C.b4q.prototype={
$0(){return A.qP(A.dq(this.a.c,0,null),B.kd,null)},
$S:0}
C.bKS.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bKT.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.au(0)
x=w.y
w.y=null
if(x!=null){w=$.R().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yD(x).cN(new C.bKQ(),new C.bKR(),y.H)}},
$S:0}
C.bKQ.prototype={
$1(d){},
$S:117}
C.bKR.prototype={
$1(d){},
$S:14}
C.bKU.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.e5(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.y(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.y(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.p(t.h(0,"stop"),!0))w.L(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.T(v,new A.aa(Date.now(),0,!1).dj(5e6)))}u.amV()},
$S:242}
C.bKV.prototype={
$1(d){return this.a.amV()},
$S:56}
C.bKP.prototype={
$2(d,e){return e.b.eW(this.a)},
$S:1388}
C.bKY.prototype={
$1(d){},
$S:289}
C.bKZ.prototype={
$1(d){},
$S:14}
C.bKW.prototype={
$1(d){},
$S:289}
C.bKX.prototype={
$1(d){},
$S:14}
C.d6n.prototype={
$1(d){return B.e.gI(d.split(" "))},
$S:24}
C.d5G.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.K)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.f(t.length===0?"Anexo":t,2,B.O,r,r,B.K1,r,r)
s=u.d
s=s==null?r:A.f(s,r,r,r,r,r,r,r)
p.push(A.k_(!1,B.a4,r,r,!0,r,r,r,!0,r,D.aFL,r,r,r,r,new C.d5F(d,u),!1,r,r,r,r,r,s,r,t,r,E.QW,r))}return A.bL(!0,new A.M(D.auB,A.x(A.a([D.cfg,B.ao,D.cgl,B.N,new A.cY(1,B.b0,A.d9(p,r,r,r,!1,!0),r)],q),B.F,B.h,B.I),r),r,B.a4,!0)},
$S:31}
C.d5F.prototype={
$0(){return A.ak(this.a,!1).al(this.b)},
$S:0}
C.b4C.prototype={
$3(d,e,f){var x=null
return A.lN(A.ax(A.w(B.E,d,B.n,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1389}
C.b4z.prototype={
$0(){return A.hX(this.a,!1)},
$S:0}
C.b4B.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.K)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b4A.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.K)(x),++u){t=x[u].a
r.push(A.btU(A.f(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bS8)
return r},
$S:86}
C.b4s.prototype={
$1(d){return this.a.akz(this.b)},
$S:3}
C.b4t.prototype={
$0(){return this.a.akz(this.b)},
$S:0}
C.b4v.prototype={
$2(d,e){return B.a8},
$S:87}
C.b4u.prototype={
$2(d,e){var x=null,w=this.a,v=A.Y(17),u=A.aY(B.z,B.K,1.5)
return A.ax(A.w(B.E,A.f(w.w[e],x,x,x,x,B.d9,x,x),B.n,x,x,new A.P(B.u,x,u,v,x,x,B.y),x,34,x,B.ca,x,x,x),new C.b4r(w,e),x)},
$S:163}
C.b4r.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.cga.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b57.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("K1.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.agB.prototype,"gaY_","Je",3)
w(C,"e27","dP3",5)
v(C.x_.prototype,"gii","cZ",4)
var t
v(t=C.aht.prototype,"ga3e","aY2",0)
v(t,"gbb9","bba",0)
u(C,"e17",1,function(){return{$allTransitiveDependencies:B.cU,argument:B.cU,dependencies:B.cU,from:B.cU,isAutoDispose:B.cU,name:B.cU,retry:B.cU}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bp7",function(d,e,f,g,h,i,j,k){return C.bp7(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bp7(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bp7(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.O,[C.JY,C.Ci,C.b2g,C.b2h,C.ape])
w(A.by,[C.d_s,C.d_t,C.d_u,C.b4m,C.b4o,C.b4n,C.bKS,C.bKQ,C.bKR,C.bKU,C.bKV,C.bKY,C.bKZ,C.bKW,C.bKX,C.d6n,C.d5G,C.b4C,C.b4B,C.b4A,C.b4s])
w(A.F,[C.Py,C.a0y,C.T0,C.arG,C.aeY,C.AC,C.arF,C.T1])
w(A.bP,[C.bQ4,C.cK5,C.c5R,C.c5S,C.c5T,C.c5U,C.c5V,C.b4p,C.b4q,C.bKT,C.d5F,C.b4z,C.b4t,C.b4r,C.cga,C.b57])
w(A.I,[C.Qc,C.LV])
w(A.Z,[C.agB,C.aht])
w(A.cr,[C.c5W,C.bKP,C.b4v,C.b4u])
v(C.x_,A.fo)
v(C.btV,A.fi)
v(C.aeX,A.l7)
v(C.K1,C.aeX)
v(C.a7O,C.K1)
x(C.aeX,C.ape)})()
A.bA(b.typeUniverse,JSON.parse('{"a0y":{"F":[],"e":[],"h":[]},"Qc":{"I":[],"e":[],"h":[]},"Py":{"F":[],"e":[],"h":[]},"agB":{"Z":["Qc"]},"T0":{"F":[],"e":[],"h":[]},"x_":{"fo":["t<c>"]},"arG":{"F":[],"e":[],"h":[]},"aeY":{"F":[],"e":[],"h":[]},"LV":{"I":[],"e":[],"h":[]},"AC":{"F":[],"e":[],"h":[]},"arF":{"F":[],"e":[],"h":[]},"T1":{"F":[],"e":[],"h":[]},"aht":{"Z":["LV"]},"K1":{"l7":[],"hl":[],"Ir":[],"mh":[]},"a7O":{"K1":["1","2","2","3","2","yZ<1,2>"],"l7":[],"hl":[],"Ir":[],"mh":[],"K1.0":"1"}}'))
A.a0Q(b.typeUniverse,JSON.parse('{"ape":5,"aeX":6}'))
var y=(function rtii(){var x=A.A
return{D:x("cH"),V:x("cj"),E:x("r<eN>"),X:x("r<qe<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a3<c,@>"),f:x("a3<@,@>"),w:x("dF"),S:x("fo<@>"),F:x("+(c,aa)"),C:x("Ci"),N:x("c"),q:x("dm"),z:x("@"),r:x("u"),B:x("JY?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cfP=new A.C("Powered by GIPHY",null,G.Ad,null,null,null,null,null,null,null)
D.af2=new A.d6(B.ew,null,null,D.cfP,null)
D.ahY=new A.P(B.z,null,null,null,B.ib,null,B.aq)
D.Ml=new C.b2g()
D.aiY=new C.b2h()
D.atx=new A.a_(0,0,0,24)
D.au5=new A.a_(12,10,14,10)
D.auy=new A.a_(16,16,16,12)
D.auA=new A.a_(16,16,16,24)
D.auB=new A.a_(16,16,16,8)
D.auC=new A.a_(16,2,16,8)
D.av7=new A.a_(20,18,20,24)
D.aw9=new A.a_(8,12,8,12)
D.aE1=new A.b5(57404,"HeroiconsSolid",null,!1)
D.aE8=new A.b5(57436,"HeroiconsSolid",null,!1)
D.aFL=new A.aZ(B.ff,null,B.a0,null,null,null)
D.aDS=new A.b5(57347,"HeroiconsSolid",null,!1)
D.aFM=new A.aZ(D.aDS,20,B.u,null,null,null)
D.aFS=new A.aZ(B.mI,20,B.u,null,null,null)
D.aG3=new A.aZ(B.i7,null,B.a0,null,null,null)
D.R5=new A.aZ(B.i5,18,B.P,null,"Verificado",null)
D.aEI=new A.aZ(B.wk,null,null,null,null,null)
D.aHo=new A.dJ(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aEI,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bzs=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bBV=x([],A.A("r<doQ>"))
D.bBZ=x([],A.A("r<+(c,~())>"))
D.iG=x([],y.L)
D.aow=new A.a6(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.H)
D.apd=new A.a6(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.H)
D.aq7=new A.a6(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.H)
D.aoT=new A.a6(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.H)
D.bGg=x([D.aow,B.e0,D.apd,D.aq7,D.aoT],A.A("r<a6>"))
D.bS8=new A.k1("report",!0,R.acF,null,A.A("k1<c>"))
D.bSg=new C.btV(1,"under")
D.cr4=new C.aeY(null)
D.bSj=new A.ep(null,0,0,null,null,null,D.cr4,null)
D.c02=new A.bJ(1/0,null,null,null)
D.c0L=new M.Cw(12,3,null)
D.c19=new A.Cz(3,6,6,1,null)
D.cfx=new A.C("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.c28=new A.bK(D.cfx,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.x,null)
D.chl=new A.C("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.c2e=new A.bK(D.chl,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.x,null)
D.cec=new A.C("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.c2E=new A.bK(D.cec,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.x,null)
D.cci=new A.C("Stickers",null,B.Z,null,null,null,null,null,null,null)
D.cfg=new A.C("Que mensagem queres denunciar?",null,B.he,null,null,null,null,null,null,null)
D.cgl=new A.C("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.J,null,null,null,null,null,null,null)
D.cs4=new C.Qc(null)
D.cuQ=new C.a0y(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"egG","E_",()=>D.Ml.aBx(0,C.e27(),A.A("x_"),A.A("t<c>"),y.N))})()};
(a=>{a["pvR/NPmnkG8etU8D9+BgFQsj3aQ="]=a.current})($__dart_deferred_initializers__);