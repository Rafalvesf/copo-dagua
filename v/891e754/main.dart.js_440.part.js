((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,Q,C={
dQ8(){var x,w=$.IA(),v=J.nU(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aP(B.k.hK(w.oo(256),16),2,"0")
return B.e.h9(v)},
aXb(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aXb=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.Q()
q=r.b
q===$&&A.b()
q=q.gbo().e.a
u=(q==null?null:q.r).a
t=B.f.v(e,".")?B.e.ga6(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dQ8()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.S("chat-attachments")
x=3
return A.d(q.yw(s,d,new A.px("3600",!1,f)),$async$aXb)
case 3:r=r.b.ay
r===$&&A.b()
v=r.S("chat-attachments").yN(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aXb,w)},
dlp(d){var x,w=B.e.ga6(d.split(".")).toLowerCase()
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
rT(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$rT=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bM(null,new C.cUv(),!1,d,!0,!1,null,l),$async$rT)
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
return A.d(new A.ml().aCR(85,2048,B.fC),$async$rT)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.jN(),$async$rT)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fj(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aXb(t,s,C.dlp(s)),$async$rT)
case 12:v=new j.J9(f,r,s)
x=1
break
case 7:x=13
return A.d($.dq9().yb(D.bAB,null,null),$async$rT)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.jN(),$async$rT)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a3(D.c0N)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.bR(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbw1(p))
if(B.f.fj(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aXb(t,l,C.dlp(l)),$async$rT)
case 15:v=new j.J9(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bM(null,new C.cUw(),!1,d,!0,!1,null,l),$async$rT)
case 16:n=f
v=n==null?null:new C.J9("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bM(null,new C.cUx(),!1,d,!0,!0,null,l),$async$rT)
case 17:m=f
v=m==null?null:new C.J9(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rT,w)},
J9:function J9(d,e,f){this.a=d
this.b=e
this.c=f},
cUv:function cUv(){},
cUw:function cUw(){},
cUx:function cUx(){},
OI:function OI(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bM1:function bM1(d,e){this.a=d
this.b=e},
a_v:function a_v(d){this.a=d},
cEf:function cEf(d,e){this.a=d
this.b=e},
Pl:function Pl(d){this.a=d},
af9:function af9(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c19:function c19(d){this.a=d},
c1a:function c1a(d,e){this.a=d
this.b=e},
c1b:function c1b(d){this.a=d},
c1c:function c1c(d){this.a=d},
c1e:function c1e(d){this.a=d},
c1d:function c1d(d,e,f){this.a=d
this.b=e
this.c=f},
Se:function Se(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b26:function b26(d,e){this.a=d
this.b=e},
b23:function b23(d){this.a=d},
b25:function b25(d){this.a=d},
b24:function b24(d){this.a=d},
b27:function b27(d){this.a=d},
dI4(d){return new C.wm(d,A.H(y.N,y.F),new A.aa(A.jk(0,0),0,!1))},
d7Y(d){var x,w=J.a7(d)
if(w.gZ(d))return null
x=w.dt(d,new C.d0l(),y.N).bz(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
wm:function wm(d,e,f){var _=this
_.x=d
_.y=null
_.z=e
_.Q=null
_.as=f
_.b=null},
bGT:function bGT(){},
bGU:function bGU(d){this.a=d},
bGR:function bGR(){},
bGS:function bGS(){},
bGV:function bGV(d,e){this.a=d
this.b=e},
bGW:function bGW(d){this.a=d},
bGQ:function bGQ(d){this.a=d},
bGZ:function bGZ(){},
bH_:function bH_(){},
bGX:function bGX(){},
bGY:function bGY(){},
d0l:function d0l(){},
a0A(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a0A=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a3(D.c1b)
x=1
break}x=3
return A.d(A.bM(null,new C.d_D(A.cJ(h,0,A.d9(12,"count",y.r),A.a8(h).c).bz(0)),!1,d,!0,!0,null,y.C),$async$a0A)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.wT(d,e,f,u.c,u.d,g,t),$async$a0A)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a0A,w)},
BC:function BC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d_D:function d_D(d){this.a=d},
d_C:function d_C(d,e){this.a=d
this.b=e},
d2k(d,e,f,g,h,i,j,k,l){return new C.apU(g,d,k,h,i,e,j,l,f,null)},
apU:function apU(d,e,f,g,h,i,j,k,l,m){var _=this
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
b2j:function b2j(){},
b2g:function b2g(d){this.a=d},
b2i:function b2i(d){this.a=d},
b2h:function b2h(d){this.a=d},
cNg(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.af)
v=new A.b3(16,16)
u=d[x]
w.push(new A.bt(1,B.ak,A.x(t,A.w(A.a([A.f(u.a,1,B.N,t,t,B.bY,t,t),B.aB,A.f(u.b,t,t,t,t,B.by,B.a4,t)],s),B.t,B.h,B.j),B.p,t,t,new A.R(B.ah,t,t,new A.cq(v,v,v,v),t,t,B.z),t,t,t,D.av7,t,t,t),t))
B.e.n(r,w)}return A.G(r,B.t,B.h,B.j,0,t)},
amr(d,e,f){var x,w=null
if(f){x=A.hm(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.ag,B.bb,w,w,B.d2,w)
x=new A.ap(A.hA(A.f(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.cc(B.R,w,w,B.u,w,w,B.ag,w,w,B.d2)
x=new A.ap(A.bH(A.f(d,w,w,w,w,w,w,w),e,x),w)}return A.aB(x,52,w)},
d6U(d,e,f,g){var x=null,w=y.p,v=A.a([new A.cX(1,B.b0,A.f(d,x,x,x,x,B.bY,B.a4,x),x)],w)
if(g)B.e.n(v,A.a([B.d_,D.Q5],w))
v=A.a([new A.ce(d,76,e,!1,!0,x),B.ay,A.G(v,B.t,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aB,A.f(f,x,x,x,x,B.J,B.a4,x)],w))
return A.bv(B.an,A.a([new A.N(B.j7,A.c2(A.w(v,B.t,B.h,B.j),x,x),x),D.bQQ],w),B.x,B.ax,x)},
cMY(d,e){var x,w,v=null,u=A.aP(d,B.dO,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a_)
w.push(e[x])
B.e.n(s,w)}return A.bK(!0,new A.e9(new A.aU(0,1/0,0,u.a.b*0.9),A.e3(A.w(s,B.C,B.h,B.j),B.x,v,B.aq,v,B.aw),v),v,B.a3,!1)},
adz:function adz(d){this.a=d},
daP(d){var x,w,v,u
for(x=new A.cg(d),w=y.E,x=new A.ab(x,x.gA(0),w.i("ab<X.E>")),w=w.i("X.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bEX[B.k.aD(v,5)]},
d2j(d,e,f,g,h,i,j){return new C.apT(d,i,f,e,g,j,h,null)},
A0:function A0(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
apT:function apT(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b29:function b29(d,e){this.a=d
this.b=e},
b2a:function b2a(d,e){this.a=d
this.b=e},
b2c:function b2c(){},
b2b:function b2b(d){this.a=d},
b28:function b28(d,e){this.a=d
this.b=e},
Sf:function Sf(d,e){this.c=d
this.a=e},
L6:function L6(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ag_:function ag_(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
cbq:function cbq(d,e){this.a=d
this.b=e},
bqB:function bqB(d,e){this.a=d
this.b=e},
b_Z:function b_Z(){},
b0_:function b0_(){},
ans:function ans(){},
Jd:function Jd(){},
b2P:function b2P(d,e){this.a=d
this.b=e},
ady:function ady(){},
dex(d,e,f,g,h,i,j,k){return new C.a6x(A.dU8(C.dUT(),i,j),d,g,h,e,A.amS(e),f,i.i("@<0>").ba(j).ba(k).i("a6x<1,2,3>"))},
blU(d,e,f,g,h,i,j,k,l,m){return new A.yi(d,h,f,j,k,g,e,i,l.i("@<0>").ba(m).i("yi<1,2>"))},
a6x:function a6x(d,e,f,g,h,i,j,k){var _=this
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
G=c[377]
H=c[184]
I=c[252]
K=c[156]
E=c[224]
L=c[173]
M=c[172]
N=c[260]
O=c[248]
P=c[157]
Q=c[431]
C=a.updateHolder(c[118],C)
D=c[217]
R=c[383]
S=c[398]
F=c[215]
T=c[403]
C.J9.prototype={
gaq(d){return this.c}}
C.OI.prototype={
t(d){var x=null,w=A.a2(18),v=A.a2(18)
return A.fx(!1,w,!0,new A.N(B.hp,A.w(A.a([A.x(x,A.b2(this.c,$.aI,x,x,26),B.p,x,x,new A.R(B.ah,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.ay,A.f(this.d,x,x,x,x,B.ih,x,x)],y.p),B.t,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bM1(this,d),x,x,x,x,x,x,x)}}
C.a_v.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.by9[x]
v=new A.b3(14,14)
s.push(A.fx(!1,new A.cq(v,v,v,v),!0,new A.N(B.o1,A.auk(w,B.jM,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cEf(d,w),u,u,u,u,u,u,u))}return new A.N(D.atu,A.w(A.a([D.caJ,B.V,A.TL(1,s,4,8,8,u,B.ef,!0)],t),B.F,B.h,B.I),u)}}
C.Pl.prototype={
R(){return new C.af9(new A.aJ(B.at,$.ac()),D.iE)}}
C.af9.prototype={
af(){this.ar()
this.IC("")},
m(){var x=this.d
x.a0$=$.ac()
x.X$=0
this.a8()},
IC(d){return this.bji(d)},
bji(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$IC=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c19(s))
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
p=A.akZ("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aXF(p,null),$async$IC)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bm.iI(0,A.ji(A.jf(q.e)).bL(0,q.w),null)),"data"))
s.p(new C.c1a(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c1b(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c1c(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$IC,w)},
t(d){var x=this,w=null,v=A.aP(d,w,y.w).w,u=A.cx(w,B.a7,!1,w,!0,B.x,w,A.cB(),x.d,w,w,w,w,w,2,D.aGe,B.a1,!0,w,!0,w,!1,w,B.aF,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaVw(),w,!1,w,w,!1,w,!0,w,B.aq,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.az,w,B.b8,w,B.tq,w,w),t=x.r
if(t!=null)t=A.c2(A.f(t,w,w,w,w,B.n7,B.a4,w),w,w)
else t=x.f?D.c_k:M.bc2(D.c_I,new C.c1e(x),x.e.length,w,w,!1)
return A.aB(new A.N(D.ats,A.w(A.a([u,B.ae,A.V(t,1),B.ay,D.adZ],y.p),B.F,B.h,B.j),w),v.a.b*0.62,w)}}
C.Se.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aP(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b0(s.c,"asset:"))return A.auk(B.f.bC(s.c,6),B.jM,120,120)
if(p==="image"||p==="gif")return A.d_(r,A.hV(A.a2(16),new A.e9(new A.aU(0,q,0,320),A.hr(s.c,new C.b24(q),B.bh,r,new C.b25(q),r,r),r)),B.a1,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b26(s,d),r,r,r,r,r,r,!1,B.aX)
p=A.a2(16)
x=s.f
w=x?$.aI:B.ah
v=A.a2(16)
u=A.b2(Q.Px,x?B.u:$.aI,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.f(t,2,B.N,r,r,A.aK(r,r,x?B.u:B.y,r,r,r,r,r,r,r,r,13,r,r,B.D,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fx(!1,p,!0,A.x(r,A.G(A.a([u,B.a9,new A.cX(1,B.b0,t,r),B.bd,A.b2(B.vT,x?B.u:B.Z,r,r,18)],y.p),B.t,B.h,B.I,0,r),B.p,r,new A.aU(0,q,0,1/0),new A.R(w,r,r,v,r,r,B.z),r,r,r,D.at_,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b27(s),r,r,r,r,r,r,r)},
gaq(d){return this.e}}
C.wm.prototype={
cT(){var x=this,w=y.T,v=A.eX(x).F(A.cD($.b8(),new C.bGT(),y.D,w),w)
A.eX(x).OD(new C.bGU(x))
if(v==null)return B.a7
w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.MP(0,"typing:"+x.x,B.yX).bAX(new C.bGV(x,v),"typing")
w.Qw(0)
x.y=w
x.Q=A.q9(B.hV,new C.bGW(x))
return B.a7},
alr(){var x,w=this,v=w.z
v.e8(v,new C.bGQ(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c7(v,v.r,v.e,A.v(v).i("c7<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aS(w.ga2(0))||!B.e.dR(x,J.dvA(w.ga2(0))))w.sa2(0,x)},
adN(d){var x,w=this,v=w.y,u=A.eX(w).a_(0,$.b8(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.cf(w.as).a<2e6)return
w.as=x
v.afr(0,"typing",A.S(["id",t,"name",d],y.N,y.z),B.Hu).cK(new C.bGZ(),new C.bH_(),y.H)},
d_(d){var x=this.y,w=A.eX(this).a_(0,$.b8(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.jk(0,0),0,!1)
x.afr(0,"typing",A.S(["id",v,"stop",!0],y.N,y.z),B.Hu).cK(new C.bGX(),new C.bGY(),y.H)}}
C.BC.prototype={}
C.apU.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.ce(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.cX(1,B.b0,A.f(s.c,1,B.N,r,r,B.a2,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.d_,D.Q5],x))
w=A.a([A.G(w,B.t,B.h,B.j,0,r)],x)
v=s.y
if(v!=null){u=A.a2(999)
w.push(new A.N(B.qJ,A.x(r,A.f(v,1,r,r,r,B.jB,r,r),B.p,r,r,new A.R(B.dS,r,r,u,r,r,B.z),r,r,r,B.Dt,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.f(v,1,B.N,r,r,A.aK(r,r,B.Z,r,r,r,r,r,r,r,r,13,r,r,B.b7,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.G(A.a([q,B.a6,A.V(A.w(w,B.F,B.h,B.I),1)],x),B.t,B.h,B.j,0,r)
q=A.a([new A.f0(0,B.cT,B.y.ck(0.06),B.a2g,14)],y.V)
w=A.aP(d,B.aU,y.w).w
v=new C.b2j().$3(B.oy,"Voltar",new C.b2g(d))
u=s.r
v=A.a([v,B.a6,A.V(u==null?t:A.az(t,u,r),1)],x)
B.e.n(v,A.a([B.a6,A.L3(A.x(B.H,S.Q0,B.p,r,r,r,r,44,r,r,r,r,44),r,new C.b2h(s),new C.b2i(s),r,D.bQN,"Mais op\xe7\xf5es",y.N)],x))
return A.x(r,A.w(A.a([A.G(v,B.t,B.h,B.j,0,r)],x),B.C,B.h,B.I),B.p,r,r,new A.R(B.u,r,r,B.uc,q,r,B.z),r,r,r,new A.Y(20,w.r.b+20,20,14),r,r,r)},
gaq(d){return this.c}}
C.adz.prototype={
t(d){return B.a8}}
C.A0.prototype={
t(d){var x=null,w=A.aP(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.u,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.N(E.NX,A.f(v,x,x,x,x,A.aK(x,x,C.daP(v),x,x,x,x,x,x,x,x,12,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.f(this.c,x,x,x,x,A.aK(x,x,s?B.u:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bp,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.e9(new A.aU(0,w.a.a*0.78,0,1/0),A.x(x,A.w(o,B.F,B.h,B.I),B.p,x,x,new A.R(r,x,x,new A.cq(F.yP,F.yP,new A.b3(q,q),new A.b3(p,p)),x,x,B.z),x,x,x,new A.Y(14,t,14,10),x,x,x),x)}}
C.apT.prototype={
aj9(d){if(!P.Hm(this.c.a.a)){d.O(y.q).f.a3(D.c0I)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.az(A.x(B.H,I.w1,B.p,t,t,B.fu,t,44,t,t,t,t,44),u.e,t),B.a9],s))
x=A.a2(24)
w=A.aX(B.y,1.5)
r.push(A.V(A.x(B.ba,A.cx(t,B.a7,!1,t,!0,B.x,t,A.cB(),u.c,t,t,t,t,t,2,A.jn(t,B.aJ,t,B.a3,t,t,t,t,!0,B.aJ,t,t,t,t,t,t,!1,t,t,t,t,B.aJ,t,t,t,t,t,t,t,t,B.lB,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a1,!0,t,!0,t,!1,t,B.aF,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b29(u,d),t,!1,t,t,!1,t,!0,t,B.aq,t,t,t,t,t,t,t,t,t,t,t,B.dK,!0,B.az,t,B.b8,t,B.aaA,t,t),B.p,t,t,new A.R(B.u,t,w,x,t,t,B.z),t,48,t,B.cg,t,t,t),1))
r.push(B.a9)
r.push(A.bs(t,!0,t,A.az(A.x(B.H,D.aEJ,B.p,t,t,B.fu,t,44,t,t,t,t,44),new C.b2a(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.ab,t))
v=A.G(r,B.t,B.h,B.j,0,t)
r=A.a([new A.f0(0,B.cT,B.y.ck(0.12),B.lf,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aB(A.Lm(B.x,new C.b2b(u),w,t,B.ip,B.bB,new C.b2c()),34,t),B.ae],s))
x.push(v)
return A.x(t,A.bK(!0,new A.N(B.fU,A.w(x,B.C,B.h,B.I),t),t,D.ass,!1),B.p,t,t,new A.R(B.u,t,t,B.pW,r,t,B.z),t,t,t,t,t,t,t)}}
C.Sf.prototype={
t(d){var x=null,w=this.c
return A.aox(B.fq,w==null?D.bZD:new A.N(D.atw,A.c2(A.f(w,x,x,x,x,B.kr,x,x),x,x),x),B.c7,B.aS)}}
C.L6.prototype={
R(){return new C.ag_()}}
C.ag_.prototype={
af(){var x,w=this
w.ar()
x=w.a
w.e=x.d
x.c.am(0,w.ga2f())},
bk(d){var x,w,v=this
v.bD(d)
x=d.c
if(x!==v.a.c){w=v.ga2f()
x.a1(0,w)
v.a.c.am(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.a1(0,this.ga2f())
this.a8()},
aVz(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbA(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.cbq(w,x))},
b8h(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aP(x,null,y.w).w
w=this.a
if(x.ax)w.c.fX(0)
else w.c.hR(0,B.ex,T.D4)},
t(d){var x,w,v,u=this,t=null,s=B.k.ad(u.a.d-u.e,0,99),r=y.p,q=A.a([A.iH(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.x(B.H,D.aED,B.p,t,t,D.agX,t,44,t,t,t,t,44)],r)
if(x){x=A.a2(10)
v=A.aX(B.y,2)
r.push(A.c9(t,A.x(B.H,A.f(""+s,t,t,t,t,B.ih,t,t),B.p,t,B.lV,new A.R(B.u,t,v,x,t,t,B.z),t,20,t,O.Dq,t,t,t),t,t,t,-6,-6,t))}q.push(A.c9(16,A.bs(t,!0,t,A.az(A.bv(B.an,r,B.p,B.ax,t),u.gb8g(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.ab,t),t,t,t,20,t,t))}return A.bv(B.an,q,B.x,B.ax,t)}}
C.bqB.prototype={
J(){return"PopupMenuPosition."+this.b}}
C.b_Z.prototype={
$1(d){return A.lZ(d,null,!0,null,null,y.S,y.z)},
gY2(d){return D.ahO},
azD(d,e,f,g,h){return this.gY2(this).$3$1(e,f,g,h)}}
C.b0_.prototype={
$3$1(d,e,f,g){return C.dex(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.ans.prototype={}
C.Jd.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b2P(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.ady.prototype={}
C.a6x.prototype={}
var z=a.updateTypes(["~()","a_v(K)","Pl(K)","E<~>(c)","t<c>()","wm(c)","yi<0^,1^>(0^(){$allTransitiveDependencies!z<hc>?,argument!P?,dependencies!z<hc>?,from!kV?,isAutoDispose!B,name!c?,retry!bp?(u,P)?})<fh<1^>,P?>"])
C.cUv.prototype={
$1(d){var x=null,w=y.p
return new A.N(D.au2,A.w(A.a([A.G(A.a([new C.OI(B.i0,"Foto","photo",x),new C.OI(D.aD2,"Ficheiro","file",x),new C.OI(N.k3,"Sticker","sticker",x),new C.OI(D.aCW,"GIF","gif",x)],w),B.t,B.a1r,B.j,0,x)],w),B.t,B.h,B.I),x)},
$S:52}
C.cUw.prototype={
$1(d){return D.ct8},
$S:z+1}
C.cUx.prototype={
$1(d){return D.cql},
$S:z+2}
C.bM1.prototype={
$0(){return A.an(this.b,!1).an(this.a.e)},
$S:0}
C.cEf.prototype={
$0(){return A.an(this.a,!1).an(this.b)},
$S:0}
C.c19.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c1a.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bf(this.b,y.P),v=A.v(w),w=new A.ab(w,w.gA(w),v.i("ab<X.E>")),u=y.f,v=v.i("X.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bc(s,new A.T(A.a_(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.a_(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c1b.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c1c.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c1e.prototype={
$2(d,e){var x=null,w=this.a
return A.fx(!1,x,!0,A.hV(A.a2(10),A.hr(w.e[e].a,x,B.bh,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c1d(w,d,e),x,x,x,x,x,x,x)},
$S:1373}
C.c1d.prototype={
$0(){return A.an(this.b,!1).an(this.a.e[this.c].b)},
$S:0}
C.b26.prototype={
$0(){var x=y.H
return A.an(this.b,!1).eG(A.nZ(new C.b23(this.a),null,x),x)},
$S:0}
C.b23.prototype={
$1(d){var x=null
return A.kC(A.d22(B.as,x,B.u,x),B.as,A.c2(H.d3i(B.a3,A.kY(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1374}
C.b25.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1375}
C.b24.prototype={
$3(d,e,f){var x=null
return A.x(x,D.aET,B.p,B.ah,x,x,x,120,x,x,x,x,this.a)},
$S:50}
C.b27.prototype={
$0(){return A.qp(A.dn(this.a.c,0,null),B.k9,null)},
$S:0}
C.bGT.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:15}
C.bGU.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aL(0)
x=w.y
w.y=null
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yj(x).cK(new C.bGR(),new C.bGS(),y.H)}},
$S:0}
C.bGR.prototype={
$1(d){},
$S:123}
C.bGS.prototype={
$1(d){},
$S:14}
C.bGV.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.e1(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.y(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.y(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.p(t.h(0,"stop"),!0))w.M(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.T(v,new A.aa(Date.now(),0,!1).dj(5e6)))}u.alr()},
$S:237}
C.bGW.prototype={
$1(d){return this.a.alr()},
$S:55}
C.bGQ.prototype={
$2(d,e){return e.b.eu(this.a)},
$S:1376}
C.bGZ.prototype={
$1(d){},
$S:282}
C.bH_.prototype={
$1(d){},
$S:14}
C.bGX.prototype={
$1(d){},
$S:282}
C.bGY.prototype={
$1(d){},
$S:14}
C.d0l.prototype={
$1(d){return B.e.gI(d.split(" "))},
$S:21}
C.d_D.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.f(t.length===0?"Anexo":t,2,B.N,r,r,B.J9,r,r)
s=u.d
s=s==null?r:A.f(s,r,r,r,r,r,r,r)
p.push(A.jN(!1,B.a3,r,r,!0,r,r,r,!0,r,D.aEC,r,r,r,r,new C.d_C(d,u),!1,r,r,r,r,r,s,r,t,r,E.PX,r))}return A.bK(!0,new A.N(D.atv,A.w(A.a([D.cdD,B.ao,D.ceI,B.M,new A.cX(1,B.b0,A.d7(p,r,r,r,!1,!0),r)],q),B.F,B.h,B.I),r),r,B.a3,!0)},
$S:32}
C.d_C.prototype={
$0(){return A.an(this.a,!1).an(this.b)},
$S:0}
C.b2j.prototype={
$3(d,e,f){var x=null
return A.m9(A.az(A.x(B.H,d,B.p,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1377}
C.b2g.prototype={
$0(){return A.hQ(this.a,!1)},
$S:0}
C.b2i.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b2h.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u].a
r.push(A.bqA(A.f(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bQF)
return r},
$S:83}
C.b29.prototype={
$1(d){return this.a.aj9(this.b)},
$S:3}
C.b2a.prototype={
$0(){return this.a.aj9(this.b)},
$S:0}
C.b2c.prototype={
$2(d,e){return B.a9},
$S:92}
C.b2b.prototype={
$2(d,e){var x=null,w=this.a,v=A.a2(17),u=A.aX(B.y,1.5)
return A.az(A.x(B.H,A.f(w.w[e],x,x,x,x,B.dC,x,x),B.p,x,x,new A.R(B.u,x,u,v,x,x,B.z),x,34,x,B.ce,x,x,x),new C.b28(w,e),x)},
$S:202}
C.b28.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.cbq.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b2P.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("Jd.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.af9.prototype,"gaVw","IC",3)
w(C,"dVS","dI4",5)
v(C.wm.prototype,"gia","cT",4)
var t
v(t=C.ag_.prototype,"ga2f","aVz",0)
v(t,"gb8g","b8h",0)
u(C,"dUT",1,function(){return{$allTransitiveDependencies:B.cM,argument:B.cM,dependencies:B.cM,from:B.cM,isAutoDispose:B.cM,name:B.cM,retry:B.cM}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["blU",function(d,e,f,g,h,i,j,k){return C.blU(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.blU(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.blU(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.P,[C.J9,C.BC,C.b_Z,C.b0_,C.ans])
w(A.bA,[C.cUv,C.cUw,C.cUx,C.b23,C.b25,C.b24,C.bGT,C.bGR,C.bGS,C.bGV,C.bGW,C.bGZ,C.bH_,C.bGX,C.bGY,C.d0l,C.d_D,C.b2j,C.b2i,C.b2h,C.b29])
w(A.F,[C.OI,C.a_v,C.Se,C.apU,C.adz,C.A0,C.apT,C.Sf])
w(A.bQ,[C.bM1,C.cEf,C.c19,C.c1a,C.c1b,C.c1c,C.c1d,C.b26,C.b27,C.bGU,C.d_C,C.b2g,C.b2a,C.b28,C.cbq,C.b2P])
w(A.I,[C.Pl,C.L6])
w(A.Z,[C.af9,C.ag_])
w(A.cC,[C.c1e,C.bGQ,C.b2c,C.b2b])
v(C.wm,A.fh)
v(C.bqB,A.fs)
v(C.ady,A.kV)
v(C.Jd,C.ady)
v(C.a6x,C.Jd)
x(C.ady,C.ans)})()
A.bD(b.typeUniverse,JSON.parse('{"a_v":{"F":[],"e":[],"h":[]},"Pl":{"I":[],"e":[],"h":[]},"OI":{"F":[],"e":[],"h":[]},"af9":{"Z":["Pl"]},"Se":{"F":[],"e":[],"h":[]},"wm":{"fh":["t<c>"]},"apU":{"F":[],"e":[],"h":[]},"adz":{"F":[],"e":[],"h":[]},"L6":{"I":[],"e":[],"h":[]},"A0":{"F":[],"e":[],"h":[]},"apT":{"F":[],"e":[],"h":[]},"Sf":{"F":[],"e":[],"h":[]},"ag_":{"Z":["L6"]},"Jd":{"kV":[],"hc":[],"HK":[],"m0":[]},"a6x":{"Jd":["1","2","2","3","2","yi<1,2>"],"kV":[],"hc":[],"HK":[],"m0":[],"Jd.0":"1"}}'))
A.akQ(b.typeUniverse,JSON.parse('{"ans":5,"ady":6}'))
var y=(function rtii(){var x=A.D
return{D:x("cM"),E:x("cg"),V:x("r<f0>"),X:x("r<pR<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a5<c,@>"),f:x("a5<@,@>"),w:x("dJ"),S:x("fh<@>"),F:x("+(c,aa)"),C:x("BC"),N:x("c"),q:x("di"),z:x("@"),r:x("u"),B:x("J9?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cec=new A.C("Powered by GIPHY",null,G.zM,null,null,null,null,null,null,null)
D.adZ=new A.da(B.eh,null,null,D.cec,null)
D.agX=new A.R(B.y,null,null,null,B.jg,null,B.ar)
D.Ln=new C.b_Z()
D.ahO=new C.b0_()
D.ass=new A.Y(0,0,0,24)
D.at_=new A.Y(12,10,14,10)
D.ats=new A.Y(16,16,16,12)
D.atu=new A.Y(16,16,16,24)
D.atv=new A.Y(16,16,16,8)
D.atw=new A.Y(16,2,16,8)
D.au2=new A.Y(20,18,20,24)
D.av7=new A.Y(8,12,8,12)
D.aCW=new A.b5(57404,"HeroiconsSolid",null,!1)
D.aD2=new A.b5(57436,"HeroiconsSolid",null,!1)
D.aEC=new A.aY(B.eC,null,B.Z,null,null,null)
D.aCM=new A.b5(57347,"HeroiconsSolid",null,!1)
D.aED=new A.aY(D.aCM,20,B.u,null,null,null)
D.aEJ=new A.aY(B.mq,20,B.u,null,null,null)
D.aET=new A.aY(B.i0,null,B.Z,null,null,null)
D.Q5=new A.aY(B.hZ,18,B.R,null,"Verificado",null)
D.aDz=new A.aY(B.vY,null,null,null,null,null)
D.aGe=new A.dD(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aDz,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.by9=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bAB=x([],A.D("r<dif>"))
D.bAF=x([],A.D("r<+(c,~())>"))
D.iE=x([],y.L)
D.anj=new A.a3(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.G)
D.ao2=new A.a3(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.G)
D.ap_=new A.a3(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.G)
D.anI=new A.a3(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.G)
D.bEX=x([D.anj,B.dU,D.ao2,D.ap_,D.anI],A.D("r<a3>"))
D.bQF=new A.jP("report",!0,R.abK,null,A.D("jP<c>"))
D.bQN=new C.bqB(1,"under")
D.cpn=new C.adz(null)
D.bQQ=new A.eB(null,0,0,null,null,null,D.cpn,null)
D.bZD=new A.bI(1/0,null,null,null)
D.c_k=new L.BT(12,3,null)
D.c_I=new A.BW(3,6,6,1,null)
D.cdU=new A.C("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.c0I=new A.bJ(D.cdU,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.cfI=new A.C("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.c0N=new A.bJ(D.cfI,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.ccA=new A.C("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.c1b=new A.bJ(D.ccA,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.caJ=new A.C("Stickers",null,B.a2,null,null,null,null,null,null,null)
D.cdD=new A.C("Que mensagem queres denunciar?",null,B.ha,null,null,null,null,null,null,null)
D.ceI=new A.C("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.J,null,null,null,null,null,null,null)
D.cql=new C.Pl(null)
D.ct8=new C.a_v(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e9b","Dn",()=>D.Ln.azD(0,C.dVS(),A.D("wm"),A.D("t<c>"),y.N))})()};
(a=>{a["pX6fGdHvqqyJFNz3iax9R9xfppU="]=a.current})($__dart_deferred_initializers__);