((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,Q,C={
dPX(){var x,w=$.Iy(),v=J.nU(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aP(B.k.hK(w.on(256),16),2,"0")
return B.e.h9(v)},
aXa(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aXa=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.Q()
q=r.b
q===$&&A.b()
q=q.gbo().e.a
u=(q==null?null:q.r).a
t=B.f.v(e,".")?B.e.ga6(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dPX()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.S("chat-attachments")
x=3
return A.d(q.yx(s,d,new A.pw("3600",!1,f)),$async$aXa)
case 3:r=r.b.ay
r===$&&A.b()
v=r.S("chat-attachments").yO(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aXa,w)},
dld(d){var x,w=B.e.ga6(d.split(".")).toLowerCase()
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
rU(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$rU=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bM(null,new C.cUi(),!1,d,!0,!1,null,l),$async$rU)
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
return A.d(new A.ml().aCT(85,2048,B.fy),$async$rU)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.jN(),$async$rU)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fj(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aXa(t,s,C.dld(s)),$async$rU)
case 12:v=new j.J7(f,r,s)
x=1
break
case 7:x=13
return A.d($.dpY().yc(D.bAz,null,null),$async$rU)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.jN(),$async$rU)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a3(D.c0J)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.bQ(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbw3(p))
if(B.f.fj(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aXa(t,l,C.dld(l)),$async$rU)
case 15:v=new j.J7(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bM(null,new C.cUj(),!1,d,!0,!1,null,l),$async$rU)
case 16:n=f
v=n==null?null:new C.J7("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bM(null,new C.cUk(),!1,d,!0,!0,null,l),$async$rU)
case 17:m=f
v=m==null?null:new C.J7(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rU,w)},
J7:function J7(d,e,f){this.a=d
this.b=e
this.c=f},
cUi:function cUi(){},
cUj:function cUj(){},
cUk:function cUk(){},
OH:function OH(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bLZ:function bLZ(d,e){this.a=d
this.b=e},
a_x:function a_x(d){this.a=d},
cEc:function cEc(d,e){this.a=d
this.b=e},
Pk:function Pk(d){this.a=d},
afb:function afb(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c1g:function c1g(d){this.a=d},
c1h:function c1h(d,e){this.a=d
this.b=e},
c1i:function c1i(d){this.a=d},
c1j:function c1j(d){this.a=d},
c1l:function c1l(d){this.a=d},
c1k:function c1k(d,e,f){this.a=d
this.b=e
this.c=f},
Se:function Se(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b22:function b22(d,e){this.a=d
this.b=e},
b2_:function b2_(d){this.a=d},
b21:function b21(d){this.a=d},
b20:function b20(d){this.a=d},
b23:function b23(d){this.a=d},
dHU(d){return new C.wl(d,A.H(y.N,y.F),new A.aa(A.jk(0,0),0,!1))},
d7M(d){var x,w=J.a7(d)
if(w.gZ(d))return null
x=w.ds(d,new C.d09(),y.N).bz(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
wl:function wl(d,e,f){var _=this
_.x=d
_.y=null
_.z=e
_.Q=null
_.as=f
_.b=null},
bGQ:function bGQ(){},
bGR:function bGR(d){this.a=d},
bGO:function bGO(){},
bGP:function bGP(){},
bGS:function bGS(d,e){this.a=d
this.b=e},
bGT:function bGT(d){this.a=d},
bGN:function bGN(d){this.a=d},
bGW:function bGW(){},
bGX:function bGX(){},
bGU:function bGU(){},
bGV:function bGV(){},
d09:function d09(){},
a0C(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a0C=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a3(D.c17)
x=1
break}x=3
return A.d(A.bM(null,new C.d_r(A.cQ(h,0,A.df(12,"count",y.r),A.a8(h).c).bz(0)),!1,d,!0,!0,null,y.C),$async$a0C)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.wS(d,e,f,u.c,u.d,g,t),$async$a0C)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a0C,w)},
BD:function BD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d_r:function d_r(d){this.a=d},
d_q:function d_q(d,e){this.a=d
this.b=e},
d27(d,e,f,g,h,i,j,k,l){return new C.apX(g,d,k,h,i,e,j,l,f,null)},
apX:function apX(d,e,f,g,h,i,j,k,l,m){var _=this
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
b2f:function b2f(){},
b2c:function b2c(d){this.a=d},
b2e:function b2e(d){this.a=d},
b2d:function b2d(d){this.a=d},
cN1(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.af)
v=new A.b3(16,16)
u=d[x]
w.push(new A.bs(1,B.ak,A.x(t,A.w(A.a([A.f(u.a,1,B.N,t,t,B.bY,t,t),B.aB,A.f(u.b,t,t,t,t,B.by,B.a4,t)],s),B.t,B.h,B.j),B.p,t,t,new A.R(B.ah,t,t,new A.cq(v,v,v,v),t,t,B.z),t,t,t,D.av4,t,t,t),t))
B.e.m(r,w)}return A.F(r,B.t,B.h,B.j,0,t)},
amt(d,e,f){var x,w=null
if(f){x=A.hm(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.ag,B.bd,w,w,B.d2,w)
x=new A.ap(A.hA(A.f(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.ca(B.S,w,w,B.u,w,w,B.ag,w,w,B.d2)
x=new A.ap(A.bH(A.f(d,w,w,w,w,w,w,w),e,x),w)}return A.aB(x,52,w)},
d6I(d,e,f,g){var x=null,w=y.p,v=A.a([new A.cX(1,B.b0,A.f(d,x,x,x,x,B.bY,B.a4,x),x)],w)
if(g)B.e.m(v,A.a([B.d9,D.Q4],w))
v=A.a([new A.cf(d,76,e,!1,!0,x),B.ax,A.F(v,B.t,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.m(v,A.a([B.aB,A.f(f,x,x,x,x,B.J,B.a4,x)],w))
return A.bu(B.an,A.a([new A.N(B.j5,A.c2(A.w(v,B.t,B.h,B.j),x,x),x),D.bQQ],w),B.x,B.ay,x)},
cMJ(d,e){var x,w,v=null,u=A.aO(d,B.dN,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a_)
w.push(e[x])
B.e.m(s,w)}return A.bJ(!0,new A.e9(new A.aU(0,1/0,0,u.a.b*0.9),A.e3(A.w(s,B.C,B.h,B.j),B.x,v,B.aq,v,B.aw),v),v,B.a3,!1)},
adA:function adA(d){this.a=d},
daE(d){var x,w,v,u
for(x=new A.cg(d),w=y.E,x=new A.ac(x,x.gA(0),w.i("ac<X.E>")),w=w.i("X.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bEV[B.k.aD(v,5)]},
d26(d,e,f,g,h,i,j){return new C.apW(d,i,f,e,g,j,h,null)},
A1:function A1(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
apW:function apW(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b25:function b25(d,e){this.a=d
this.b=e},
b26:function b26(d,e){this.a=d
this.b=e},
b28:function b28(){},
b27:function b27(d){this.a=d},
b24:function b24(d,e){this.a=d
this.b=e},
Sf:function Sf(d,e){this.c=d
this.a=e},
L5:function L5(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ag1:function ag1(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
cbx:function cbx(d,e){this.a=d
this.b=e},
bqy:function bqy(d,e){this.a=d
this.b=e},
b_V:function b_V(){},
b_W:function b_W(){},
anu:function anu(){},
Jb:function Jb(){},
b2L:function b2L(d,e){this.a=d
this.b=e},
adz:function adz(){},
dem(d,e,f,g,h,i,j,k){return new C.a6y(A.dTX(C.dUH(),i,j),d,g,h,e,A.amU(e),f,i.i("@<0>").b9(j).b9(k).i("a6y<1,2,3>"))},
blP(d,e,f,g,h,i,j,k,l,m){return new A.yh(d,h,f,j,k,g,e,i,l.i("@<0>").b9(m).i("yh<1,2>"))},
a6y:function a6y(d,e,f,g,h,i,j,k){var _=this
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
G=c[378]
H=c[185]
I=c[253]
K=c[157]
E=c[225]
L=c[261]
M=c[174]
N=c[173]
O=c[249]
P=c[158]
Q=c[432]
C=a.updateHolder(c[119],C)
D=c[218]
R=c[384]
S=c[399]
F=c[216]
T=c[404]
C.J7.prototype={
gaq(d){return this.c}}
C.OH.prototype={
t(d){var x=null,w=A.a2(18),v=A.a2(18)
return A.fx(!1,w,!0,new A.N(B.hn,A.w(A.a([A.x(x,A.b2(this.c,$.aI,x,x,26),B.p,x,x,new A.R(B.ah,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.ax,A.f(this.d,x,x,x,x,B.ig,x,x)],y.p),B.t,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bLZ(this,d),x,x,x,x,x,x,x)}}
C.a_x.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.by7[x]
v=new A.b3(14,14)
s.push(A.fx(!1,new A.cq(v,v,v,v),!0,new A.N(B.o1,A.aun(w,B.jL,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cEc(d,w),u,u,u,u,u,u,u))}return new A.N(D.atr,A.w(A.a([D.caE,B.T,A.TL(1,s,4,8,8,u,B.ed,!0)],t),B.G,B.h,B.I),u)}}
C.Pk.prototype={
P(){return new C.afb(new A.aK(B.at,$.ab()),D.iC)}}
C.afb.prototype={
af(){this.ar()
this.ID("")},
n(){var x=this.d
x.a0$=$.ab()
x.X$=0
this.a8()},
ID(d){return this.bjk(d)},
bjk(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$ID=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c1g(s))
v=3
m=B.f.B(d)
l=m.length===0
r=l?"trending":"search"
k=A.p(r)
q=A.H(y.N,y.z)
J.b4(q,"api_key","hesiTgROn0yX7ND3qxoBYcYGpMAouZKa")
J.b4(q,"limit","24")
J.b4(q,"rating","pg")
l=!l
if(l)J.b4(q,"q",m)
if(l)J.b4(q,"lang","pt")
p=A.al0("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aXE(p,null),$async$ID)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bm.iI(0,A.ji(A.jf(q.e)).bL(0,q.w),null)),"data"))
s.p(new C.c1h(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c1i(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c1j(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$ID,w)},
t(d){var x=this,w=null,v=A.aO(d,w,y.w).w,u=A.cw(w,B.a6,!1,w,!0,B.x,w,A.cC(),x.d,w,w,w,w,w,2,D.aGb,B.a2,!0,w,!0,w,!1,w,B.aF,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaVy(),w,!1,w,w,!1,w,!0,w,B.aq,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.az,w,B.b8,w,B.tr,w,w),t=x.r
if(t!=null)t=A.c2(A.f(t,w,w,w,w,B.n7,B.a4,w),w,w)
else t=x.f?D.c_g:N.bbZ(D.c_E,new C.c1l(x),x.e.length,w,w,!1)
return A.aB(new A.N(D.atp,A.w(A.a([u,B.ac,A.V(t,1),B.ax,D.adZ],y.p),B.G,B.h,B.j),w),v.a.b*0.62,w)}}
C.Se.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aO(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b0(s.c,"asset:"))return A.aun(B.f.bC(s.c,6),B.jL,120,120)
if(p==="image"||p==="gif")return A.d_(r,A.hV(A.a2(16),new A.e9(new A.aU(0,q,0,320),A.hr(s.c,new C.b20(q),B.bh,r,new C.b21(q),r,r),r)),B.a2,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b22(s,d),r,r,r,r,r,r,!1,B.b_)
p=A.a2(16)
x=s.f
w=x?$.aI:B.ah
v=A.a2(16)
u=A.b2(Q.Px,x?B.u:$.aI,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.f(t,2,B.N,r,r,A.aJ(r,r,x?B.u:B.y,r,r,r,r,r,r,r,r,13,r,r,B.D,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fx(!1,p,!0,A.x(r,A.F(A.a([u,B.a9,new A.cX(1,B.b0,t,r),B.b9,A.b2(B.vT,x?B.u:B.Z,r,r,18)],y.p),B.t,B.h,B.I,0,r),B.p,r,new A.aU(0,q,0,1/0),new A.R(w,r,r,v,r,r,B.z),r,r,r,D.asW,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b23(s),r,r,r,r,r,r,r)},
gaq(d){return this.e}}
C.wl.prototype={
cT(){var x=this,w=y.T,v=A.eW(x).F(A.cD($.b8(),new C.bGQ(),y.D,w),w)
A.eW(x).OE(new C.bGR(x))
if(v==null)return B.a6
w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.MQ(0,"typing:"+x.x,B.yY).bAZ(new C.bGS(x,v),"typing")
w.Qx(0)
x.y=w
x.Q=A.q8(B.hV,new C.bGT(x))
return B.a6},
alv(){var x,w=this,v=w.z
v.e8(v,new C.bGN(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c7(v,v.r,v.e,A.v(v).i("c7<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aS(w.ga2(0))||!B.e.dQ(x,J.dvp(w.ga2(0))))w.sa2(0,x)},
adP(d){var x,w=this,v=w.y,u=A.eW(w).a_(0,$.b8(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.ce(w.as).a<2e6)return
w.as=x
v.aft(0,"typing",A.S(["id",t,"name",d],y.N,y.z),B.Hw).cK(new C.bGW(),new C.bGX(),y.H)},
d_(d){var x=this.y,w=A.eW(this).a_(0,$.b8(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.jk(0,0),0,!1)
x.aft(0,"typing",A.S(["id",v,"stop",!0],y.N,y.z),B.Hw).cK(new C.bGU(),new C.bGV(),y.H)}}
C.BD.prototype={}
C.apX.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cf(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.cX(1,B.b0,A.f(s.c,1,B.N,r,r,B.a0,r,r),r)],x)
if(s.z)B.e.m(w,A.a([B.d9,D.Q4],x))
w=A.a([A.F(w,B.t,B.h,B.j,0,r)],x)
v=s.y
if(v!=null){u=A.a2(999)
w.push(new A.N(B.qL,A.x(r,A.f(v,1,r,r,r,B.jz,r,r),B.p,r,r,new A.R(B.dR,r,r,u,r,r,B.z),r,r,r,B.Dx,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.f(v,1,B.N,r,r,A.aJ(r,r,B.Z,r,r,r,r,r,r,r,r,13,r,r,B.b7,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.F(A.a([q,B.a7,A.V(A.w(w,B.G,B.h,B.I),1)],x),B.t,B.h,B.j,0,r)
q=A.a([new A.f0(0,B.cU,B.y.ck(0.06),B.a2g,14)],y.V)
w=A.aO(d,B.aU,y.w).w
v=new C.b2f().$3(B.oy,"Voltar",new C.b2c(d))
u=s.r
v=A.a([v,B.a7,A.V(u==null?t:A.az(t,u,r),1)],x)
B.e.m(v,A.a([B.a7,A.L2(A.x(B.H,S.Q_,B.p,r,r,r,r,44,r,r,r,r,44),r,new C.b2d(s),new C.b2e(s),r,D.bQN,"Mais op\xe7\xf5es",y.N)],x))
return A.x(r,A.w(A.a([A.F(v,B.t,B.h,B.j,0,r)],x),B.C,B.h,B.I),B.p,r,r,new A.R(B.u,r,r,B.ud,q,r,B.z),r,r,r,new A.Y(20,w.r.b+20,20,14),r,r,r)},
gaq(d){return this.c}}
C.adA.prototype={
t(d){return B.a8}}
C.A1.prototype={
t(d){var x=null,w=A.aO(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.u,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.N(E.NY,A.f(v,x,x,x,x,A.aJ(x,x,C.daE(v),x,x,x,x,x,x,x,x,12,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.f(this.c,x,x,x,x,A.aJ(x,x,s?B.u:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bn,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.e9(new A.aU(0,w.a.a*0.78,0,1/0),A.x(x,A.w(o,B.G,B.h,B.I),B.p,x,x,new A.R(r,x,x,new A.cq(F.yQ,F.yQ,new A.b3(q,q),new A.b3(p,p)),x,x,B.z),x,x,x,new A.Y(14,t,14,10),x,x,x),x)}}
C.apW.prototype={
ajb(d){if(!P.Hl(this.c.a.a)){d.O(y.q).f.a3(D.c0E)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.m(r,A.a([A.az(A.x(B.H,I.w2,B.p,t,t,B.fr,t,44,t,t,t,t,44),u.e,t),B.a9],s))
x=A.a2(24)
w=A.aX(B.y,1.5)
r.push(A.V(A.x(B.ba,A.cw(t,B.a6,!1,t,!0,B.x,t,A.cC(),u.c,t,t,t,t,t,2,A.jo(t,B.aJ,t,B.a3,t,t,t,t,!0,B.aJ,t,t,t,t,t,t,!1,t,t,t,t,B.aJ,t,t,t,t,t,t,t,t,B.lA,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a2,!0,t,!0,t,!1,t,B.aF,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b25(u,d),t,!1,t,t,!1,t,!0,t,B.aq,t,t,t,t,t,t,t,t,t,t,t,B.dJ,!0,B.az,t,B.b8,t,B.aaB,t,t),B.p,t,t,new A.R(B.u,t,w,x,t,t,B.z),t,48,t,B.cg,t,t,t),1))
r.push(B.a9)
r.push(A.br(t,!0,t,A.az(A.x(B.H,D.aEG,B.p,t,t,B.fr,t,44,t,t,t,t,44),new C.b26(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.ab,t))
v=A.F(r,B.t,B.h,B.j,0,t)
r=A.a([new A.f0(0,B.cU,B.y.ck(0.12),B.lg,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.m(x,A.a([A.aB(A.Ll(B.x,new C.b27(u),w,t,B.im,B.bA,new C.b28()),34,t),B.ac],s))
x.push(v)
return A.x(t,A.bJ(!0,new A.N(B.fP,A.w(x,B.C,B.h,B.I),t),t,D.asp,!1),B.p,t,t,new A.R(B.u,t,t,B.pY,r,t,B.z),t,t,t,t,t,t,t)}}
C.Sf.prototype={
t(d){var x=null,w=this.c
return A.aoA(B.fo,w==null?D.bZA:new A.N(D.att,A.c2(A.f(w,x,x,x,x,B.kt,x,x),x,x),x),B.c6,B.aS)}}
C.L5.prototype={
P(){return new C.ag1()}}
C.ag1.prototype={
af(){var x,w=this
w.ar()
x=w.a
w.e=x.d
x.c.am(0,w.ga2g())},
bk(d){var x,w,v=this
v.bD(d)
x=d.c
if(x!==v.a.c){w=v.ga2g()
x.a1(0,w)
v.a.c.am(0,w)}if(!v.d)v.e=v.a.d},
n(){this.a.c.a1(0,this.ga2g())
this.a8()},
aVB(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbA(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.cbx(w,x))},
b8j(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aO(x,null,y.w).w
w=this.a
if(x.ax)w.c.fX(0)
else w.c.hR(0,B.ew,T.D7)},
t(d){var x,w,v,u=this,t=null,s=B.k.ad(u.a.d-u.e,0,99),r=y.p,q=A.a([A.iH(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.x(B.H,D.aEA,B.p,t,t,D.agU,t,44,t,t,t,t,44)],r)
if(x){x=A.a2(10)
v=A.aX(B.y,2)
r.push(A.c9(t,A.x(B.H,A.f(""+s,t,t,t,t,B.ig,t,t),B.p,t,B.lU,new A.R(B.u,t,v,x,t,t,B.z),t,20,t,O.Du,t,t,t),t,t,t,-6,-6,t))}q.push(A.c9(16,A.br(t,!0,t,A.az(A.bu(B.an,r,B.p,B.ay,t),u.gb8i(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.ab,t),t,t,t,20,t,t))}return A.bu(B.an,q,B.x,B.ay,t)}}
C.bqy.prototype={
J(){return"PopupMenuPosition."+this.b}}
C.b_V.prototype={
$1(d){return A.lZ(d,null,!0,null,null,y.S,y.z)},
gY4(d){return D.ahL},
azF(d,e,f,g,h){return this.gY4(this).$3$1(e,f,g,h)}}
C.b_W.prototype={
$3$1(d,e,f,g){return C.dem(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.anu.prototype={}
C.Jb.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b2L(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.adz.prototype={}
C.a6y.prototype={}
var z=a.updateTypes(["~()","a_x(K)","Pk(K)","E<~>(c)","t<c>()","wl(c)","yh<0^,1^>(0^(){$allTransitiveDependencies!z<hc>?,argument!O?,dependencies!z<hc>?,from!kV?,isAutoDispose!B,name!c?,retry!by?(u,O)?})<fh<1^>,O?>"])
C.cUi.prototype={
$1(d){var x=null,w=y.p
return new A.N(D.au_,A.w(A.a([A.F(A.a([new C.OH(B.i0,"Foto","photo",x),new C.OH(D.aD0,"Ficheiro","file",x),new C.OH(L.k4,"Sticker","sticker",x),new C.OH(D.aCU,"GIF","gif",x)],w),B.t,B.a1r,B.j,0,x)],w),B.t,B.h,B.I),x)},
$S:43}
C.cUj.prototype={
$1(d){return D.ct1},
$S:z+1}
C.cUk.prototype={
$1(d){return D.cqg},
$S:z+2}
C.bLZ.prototype={
$0(){return A.al(this.b,!1).an(this.a.e)},
$S:0}
C.cEc.prototype={
$0(){return A.al(this.a,!1).an(this.b)},
$S:0}
C.c1g.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c1h.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bg(this.b,y.P),v=A.v(w),w=new A.ac(w,w.gA(w),v.i("ac<X.E>")),u=y.f,v=v.i("X.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bd(s,new A.T(A.a_(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.a_(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c1i.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c1j.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c1l.prototype={
$2(d,e){var x=null,w=this.a
return A.fx(!1,x,!0,A.hV(A.a2(10),A.hr(w.e[e].a,x,B.bh,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c1k(w,d,e),x,x,x,x,x,x,x)},
$S:1365}
C.c1k.prototype={
$0(){return A.al(this.b,!1).an(this.a.e[this.c].b)},
$S:0}
C.b22.prototype={
$0(){var x=y.H
return A.al(this.b,!1).eB(A.nc(new C.b2_(this.a),null,x),x)},
$S:0}
C.b2_.prototype={
$1(d){var x=null
return A.kC(A.d1Q(B.as,x,B.u,x),B.as,A.c2(H.d36(B.a3,A.kY(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1366}
C.b21.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1367}
C.b20.prototype={
$3(d,e,f){var x=null
return A.x(x,D.aEQ,B.p,B.ah,x,x,x,120,x,x,x,x,this.a)},
$S:49}
C.b23.prototype={
$0(){return A.qo(A.dn(this.a.c,0,null),B.ka,null)},
$S:0}
C.bGQ.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bGR.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aL(0)
x=w.y
w.y=null
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yk(x).cK(new C.bGO(),new C.bGP(),y.H)}},
$S:0}
C.bGO.prototype={
$1(d){},
$S:119}
C.bGP.prototype={
$1(d){},
$S:14}
C.bGS.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.e1(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.y(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.y(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.M(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.T(v,new A.aa(Date.now(),0,!1).dv(5e6)))}u.alv()},
$S:264}
C.bGT.prototype={
$1(d){return this.a.alv()},
$S:56}
C.bGN.prototype={
$2(d,e){return e.b.f7(this.a)},
$S:1368}
C.bGW.prototype={
$1(d){},
$S:262}
C.bGX.prototype={
$1(d){},
$S:14}
C.bGU.prototype={
$1(d){},
$S:262}
C.bGV.prototype={
$1(d){},
$S:14}
C.d09.prototype={
$1(d){return B.e.gI(d.split(" "))},
$S:22}
C.d_r.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.f(t.length===0?"Anexo":t,2,B.N,r,r,B.Ja,r,r)
s=u.d
s=s==null?r:A.f(s,r,r,r,r,r,r,r)
p.push(A.jO(!1,B.a3,r,r,!0,r,r,r,!0,r,D.aEz,r,r,r,r,new C.d_q(d,u),!1,r,r,r,r,r,s,r,t,r,E.PW,r))}return A.bJ(!0,new A.N(D.ats,A.w(A.a([D.cdz,B.ao,D.ceE,B.M,new A.cX(1,B.b0,A.d6(p,r,r,r,!1,!0),r)],q),B.G,B.h,B.I),r),r,B.a3,!0)},
$S:31}
C.d_q.prototype={
$0(){return A.al(this.a,!1).an(this.b)},
$S:0}
C.b2f.prototype={
$3(d,e,f){var x=null
return A.m9(A.az(A.x(B.H,d,B.p,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1369}
C.b2c.prototype={
$0(){return A.hQ(this.a,!1)},
$S:0}
C.b2e.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b2d.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u].a
r.push(A.bqx(A.f(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bQF)
return r},
$S:80}
C.b25.prototype={
$1(d){return this.a.ajb(this.b)},
$S:3}
C.b26.prototype={
$0(){return this.a.ajb(this.b)},
$S:0}
C.b28.prototype={
$2(d,e){return B.a9},
$S:91}
C.b27.prototype={
$2(d,e){var x=null,w=this.a,v=A.a2(17),u=A.aX(B.y,1.5)
return A.az(A.x(B.H,A.f(w.w[e],x,x,x,x,B.dC,x,x),B.p,x,x,new A.R(B.u,x,u,v,x,x,B.z),x,34,x,B.ce,x,x,x),new C.b24(w,e),x)},
$S:183}
C.b24.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.cbx.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b2L.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("Jb.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.afb.prototype,"gaVy","ID",3)
w(C,"dVG","dHU",5)
v(C.wl.prototype,"gia","cT",4)
var t
v(t=C.ag1.prototype,"ga2g","aVB",0)
v(t,"gb8i","b8j",0)
u(C,"dUH",1,function(){return{$allTransitiveDependencies:B.cM,argument:B.cM,dependencies:B.cM,from:B.cM,isAutoDispose:B.cM,name:B.cM,retry:B.cM}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["blP",function(d,e,f,g,h,i,j,k){return C.blP(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.blP(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.blP(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.O,[C.J7,C.BD,C.b_V,C.b_W,C.anu])
w(A.bz,[C.cUi,C.cUj,C.cUk,C.b2_,C.b21,C.b20,C.bGQ,C.bGO,C.bGP,C.bGS,C.bGT,C.bGW,C.bGX,C.bGU,C.bGV,C.d09,C.d_r,C.b2f,C.b2e,C.b2d,C.b25])
w(A.G,[C.OH,C.a_x,C.Se,C.apX,C.adA,C.A1,C.apW,C.Sf])
w(A.bQ,[C.bLZ,C.cEc,C.c1g,C.c1h,C.c1i,C.c1j,C.c1k,C.b22,C.b23,C.bGR,C.d_q,C.b2c,C.b26,C.b24,C.cbx,C.b2L])
w(A.I,[C.Pk,C.L5])
w(A.Z,[C.afb,C.ag1])
w(A.cy,[C.c1l,C.bGN,C.b28,C.b27])
v(C.wl,A.fh)
v(C.bqy,A.fn)
v(C.adz,A.kV)
v(C.Jb,C.adz)
v(C.a6y,C.Jb)
x(C.adz,C.anu)})()
A.bD(b.typeUniverse,JSON.parse('{"a_x":{"G":[],"e":[],"h":[]},"Pk":{"I":[],"e":[],"h":[]},"OH":{"G":[],"e":[],"h":[]},"afb":{"Z":["Pk"]},"Se":{"G":[],"e":[],"h":[]},"wl":{"fh":["t<c>"]},"apX":{"G":[],"e":[],"h":[]},"adA":{"G":[],"e":[],"h":[]},"L5":{"I":[],"e":[],"h":[]},"A1":{"G":[],"e":[],"h":[]},"apW":{"G":[],"e":[],"h":[]},"Sf":{"G":[],"e":[],"h":[]},"ag1":{"Z":["L5"]},"Jb":{"kV":[],"hc":[],"HJ":[],"m0":[]},"a6y":{"Jb":["1","2","2","3","2","yh<1,2>"],"kV":[],"hc":[],"HJ":[],"m0":[],"Jb.0":"1"}}'))
A.akS(b.typeUniverse,JSON.parse('{"anu":5,"adz":6}'))
var y=(function rtii(){var x=A.D
return{D:x("cF"),E:x("cg"),V:x("r<f0>"),X:x("r<pQ<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dK"),S:x("fh<@>"),F:x("+(c,aa)"),C:x("BD"),N:x("c"),q:x("di"),z:x("@"),r:x("u"),B:x("J7?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ce8=new A.C("Powered by GIPHY",null,G.zO,null,null,null,null,null,null,null)
D.adZ=new A.d8(B.ee,null,null,D.ce8,null)
D.agU=new A.R(B.y,null,null,null,B.je,null,B.ar)
D.Lp=new C.b_V()
D.ahL=new C.b_W()
D.asp=new A.Y(0,0,0,24)
D.asW=new A.Y(12,10,14,10)
D.atp=new A.Y(16,16,16,12)
D.atr=new A.Y(16,16,16,24)
D.ats=new A.Y(16,16,16,8)
D.att=new A.Y(16,2,16,8)
D.au_=new A.Y(20,18,20,24)
D.av4=new A.Y(8,12,8,12)
D.aCU=new A.b5(57404,"HeroiconsSolid",null,!1)
D.aD0=new A.b5(57436,"HeroiconsSolid",null,!1)
D.aEz=new A.aY(B.eA,null,B.Z,null,null,null)
D.aCK=new A.b5(57347,"HeroiconsSolid",null,!1)
D.aEA=new A.aY(D.aCK,20,B.u,null,null,null)
D.aEG=new A.aY(B.mq,20,B.u,null,null,null)
D.aEQ=new A.aY(B.i0,null,B.Z,null,null,null)
D.Q4=new A.aY(B.hZ,18,B.S,null,"Verificado",null)
D.aDx=new A.aY(B.vY,null,null,null,null,null)
D.aGb=new A.dD(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aDx,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.by7=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bAz=x([],A.D("r<di5>"))
D.bAD=x([],A.D("r<+(c,~())>"))
D.iC=x([],y.L)
D.ang=new A.a3(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.F)
D.ao_=new A.a3(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.F)
D.aoX=new A.a3(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.F)
D.anF=new A.a3(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.F)
D.bEV=x([D.ang,B.dT,D.ao_,D.aoX,D.anF],A.D("r<a3>"))
D.bQF=new A.jQ("report",!0,R.abJ,null,A.D("jQ<c>"))
D.bQN=new C.bqy(1,"under")
D.cpi=new C.adA(null)
D.bQQ=new A.eA(null,0,0,null,null,null,D.cpi,null)
D.bZA=new A.bK(1/0,null,null,null)
D.c_g=new M.BU(12,3,null)
D.c_E=new A.BX(3,6,6,1,null)
D.cdQ=new A.C("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.c0E=new A.bI(D.cdQ,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.cfE=new A.C("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.c0J=new A.bI(D.cfE,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.ccw=new A.C("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.c17=new A.bI(D.ccw,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.caE=new A.C("Stickers",null,B.a0,null,null,null,null,null,null,null)
D.cdz=new A.C("Que mensagem queres denunciar?",null,B.h6,null,null,null,null,null,null,null)
D.ceE=new A.C("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.J,null,null,null,null,null,null,null)
D.cqg=new C.Pk(null)
D.ct1=new C.a_x(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e9_","Dn",()=>D.Lp.azF(0,C.dVG(),A.D("wl"),A.D("t<c>"),y.N))})()};
(a=>{a["g507eUeDFCQtmEGm8n+5uECfV9o="]=a.current})($__dart_deferred_initializers__);