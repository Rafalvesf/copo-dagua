((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,Q,C={
dKN(){var x,w=$.Ib(),v=J.nO(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aP(B.j.hK(w.pD(256),16),2,"0")
return B.e.hl(v)},
aVJ(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aVJ=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.Q()
q=r.b
q===$&&A.b()
q=q.gbv().e.a
u=(q==null?null:q.r).a
t=B.f.u(e,".")?B.e.ga6(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dKN()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.S("chat-attachments")
x=3
return A.d(q.yr(s,d,new A.qK("3600",!1,f)),$async$aVJ)
case 3:r=r.b.ay
r===$&&A.b()
v=r.S("chat-attachments").CD(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aVJ,w)},
dgw(d){var x,w=B.e.ga6(d.split(".")).toLowerCase()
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
rL(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$rL=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bN(null,new C.cQ_(),!1,d,!0,!1,null,l),$async$rL)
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
return A.d(new A.mW().aCs(85,2048,B.fO),$async$rL)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.kf(),$async$rL)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.ff(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aVJ(t,s,C.dgw(s)),$async$rL)
case 12:v=new j.IL(f,r,s)
x=1
break
case 7:x=13
return A.d($.dl4().y7(D.bzH,null,null),$async$rL)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.kf(),$async$rL)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a3(D.c_u)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.c4(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbvf(p))
if(B.f.ff(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aVJ(t,l,C.dgw(l)),$async$rL)
case 15:v=new j.IL(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bN(null,new C.cQ0(),!1,d,!0,!1,null,l),$async$rL)
case 16:n=f
v=n==null?null:new C.IL("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bN(null,new C.cQ1(),!1,d,!0,!0,null,l),$async$rL)
case 17:m=f
v=m==null?null:new C.IL(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rL,w)},
IL:function IL(d,e,f){this.a=d
this.b=e
this.c=f},
cQ_:function cQ_(){},
cQ0:function cQ0(){},
cQ1:function cQ1(){},
Om:function Om(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bKS:function bKS(d,e){this.a=d
this.b=e},
ZP:function ZP(d){this.a=d},
cAG:function cAG(d,e){this.a=d
this.b=e},
OZ:function OZ(d){this.a=d},
aej:function aej(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c_L:function c_L(d){this.a=d},
c_M:function c_M(d,e){this.a=d
this.b=e},
c_N:function c_N(d){this.a=d},
c_O:function c_O(d){this.a=d},
c_Q:function c_Q(d){this.a=d},
c_P:function c_P(d,e,f){this.a=d
this.b=e
this.c=f},
RH:function RH(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b0v:function b0v(d,e){this.a=d
this.b=e},
b0s:function b0s(d){this.a=d},
b0u:function b0u(d){this.a=d},
b0t:function b0t(d){this.a=d},
b0w:function b0w(d){this.a=d},
dCQ(d){return new C.w5(d,A.F(y.N,y.F),new A.aa(A.jk(0,0),0,!1))},
d32(d){var x,w=J.a6(d)
if(w.gY(d))return null
x=w.dr(d,new C.cWx(),y.N).by(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
w5:function w5(d,e,f){var _=this
_.x=d
_.y=null
_.z=e
_.Q=null
_.as=f
_.b=null},
bFI:function bFI(){},
bFJ:function bFJ(d){this.a=d},
bFG:function bFG(){},
bFH:function bFH(){},
bFK:function bFK(d,e){this.a=d
this.b=e},
bFL:function bFL(d){this.a=d},
bFF:function bFF(d){this.a=d},
bFO:function bFO(){},
bFP:function bFP(){},
bFM:function bFM(){},
bFN:function bFN(){},
cWx:function cWx(){},
a_X(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a_X=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a3(D.c_R)
x=1
break}x=3
return A.d(A.bN(null,new C.cVR(A.d2(h,0,A.dU(12,"count",y.r),A.a8(h).c).by(0)),!1,d,!0,!0,null,y.C),$async$a_X)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.wy(d,e,f,u.c,u.d,g,t),$async$a_X)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a_X,w)},
Bf:function Bf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cVR:function cVR(d){this.a=d},
cVQ:function cVQ(d,e){this.a=d
this.b=e},
cYs(d,e,f,g,h,i,j,k,l){return new C.aoG(g,d,k,h,i,e,j,l,f,null)},
aoG:function aoG(d,e,f,g,h,i,j,k,l,m){var _=this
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
b0I:function b0I(){},
b0F:function b0F(d){this.a=d},
b0H:function b0H(d){this.a=d},
b0G:function b0G(d){this.a=d},
cJ0(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.af)
v=new A.b6(16,16)
u=d[x]
w.push(new A.bw(1,B.ak,A.x(t,A.w(A.a([A.h(u.a,1,B.R,t,t,B.cb,t,t),B.aK,A.h(u.b,t,t,t,t,B.bp,B.a4,t)],s),B.u,B.h,B.k),B.r,t,t,new A.S(B.am,t,t,new A.cA(v,v,v,v),t,t,B.z),t,t,t,D.auD,t,t,t),t))
B.e.n(r,w)}return A.G(r,B.u,B.h,B.k,0,t)},
alo(d,e,f){var x,w=null
if(f){x=A.fX(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.ae,B.b6,w,w,B.cW,w)
x=new A.an(A.ha(A.h(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.c7(B.Y,w,w,B.t,w,w,B.ae,w,w,B.cW)
x=new A.an(A.bA(A.h(d,w,w,w,w,w,w,w),e,x),w)}return A.aD(x,52,w)},
d1Z(d,e,f,g){var x=null,w=y.p,v=A.a([new A.d1(1,B.b8,A.h(d,x,x,x,x,B.cb,B.a4,x),x)],w)
if(g)B.e.n(v,A.a([B.dS,D.PL],w))
v=A.a([new A.ce(d,76,e,!1,!0,x),B.aB,A.G(v,B.u,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aK,A.h(f,x,x,x,x,B.L,B.a4,x)],w))
return A.bH(B.at,A.a([new A.O(B.iY,A.bV(A.w(v,B.u,B.h,B.k),x,x),x),D.bPW],w),B.x,B.ay,x)},
cII(d,e){var x,w,v=null,u=A.aP(d,B.dk,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a_)
w.push(e[x])
B.e.n(s,w)}return A.bG(!0,new A.e7(new A.aS(0,1/0,0,u.a.b*0.9),A.dV(A.w(s,B.E,B.h,B.k),B.x,v,B.ap,v,B.av),v),v,B.a0,!1)},
acM:function acM(d){this.a=d},
d5T(d){var x,w,v,u
for(x=new A.cf(d),w=y.E,x=new A.af(x,x.gA(0),w.i("af<U.E>")),w=w.i("U.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bE0[B.j.aD(v,5)]},
cYr(d,e,f,g,h,i,j){return new C.aoF(d,i,f,e,g,j,h,null)},
zG:function zG(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aoF:function aoF(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b0y:function b0y(d,e){this.a=d
this.b=e},
b0z:function b0z(d,e){this.a=d
this.b=e},
b0B:function b0B(){},
b0A:function b0A(d){this.a=d},
b0x:function b0x(d,e){this.a=d
this.b=e},
RI:function RI(d,e){this.c=d
this.a=e},
KI:function KI(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
af4:function af4(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
c9r:function c9r(d,e){this.a=d
this.b=e},
bpv:function bpv(d,e){this.a=d
this.b=e},
aZm:function aZm(){},
aZn:function aZn(){},
amg:function amg(){},
IQ:function IQ(){},
b1d:function b1d(d,e){this.a=d
this.b=e},
acL:function acL(){},
d9E(d,e,f,g,h,i,j,k){return new C.a5Q(A.dOD(C.dPm(),i,j),d,g,h,e,A.alL(e),f,i.i("@<0>").b9(j).b9(k).i("a5Q<1,2,3>"))},
bkh(d,e,f,g,h,i,j,k,l,m){return new A.y_(d,h,f,j,k,g,e,i,l.i("@<0>").b9(m).i("y_<1,2>"))},
a5Q:function a5Q(d,e,f,g,h,i,j,k){var _=this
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
H=c[179]
I=c[243]
K=c[151]
E=c[217]
L=c[168]
M=c[166]
N=c[253]
O=c[239]
P=c[152]
Q=c[419]
C=a.updateHolder(c[117],C)
D=c[211]
R=c[374]
S=c[388]
F=c[209]
T=c[394]
C.IL.prototype={
gaq(d){return this.c}}
C.Om.prototype={
t(d){var x=null,w=A.a5(18),v=A.a5(18)
return A.fx(!1,w,!0,new A.O(B.hK,A.w(A.a([A.x(x,A.b1(this.c,$.aC,x,x,26),B.r,x,x,new A.S(B.am,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aB,A.h(this.d,x,x,x,x,B.iF,x,x)],y.p),B.u,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bKS(this,d),x,x,x,x,x,x,x)}}
C.ZP.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bxl[x]
v=new A.b6(14,14)
s.push(A.fx(!1,new A.cA(v,v,v,v),!0,new A.O(B.nS,A.at9(w,B.jI,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cAG(d,w),u,u,u,u,u,u,u))}return new A.O(D.at2,A.w(A.a([D.c98,B.V,A.Td(1,s,4,8,8,u,B.e5,!0)],t),B.G,B.h,B.I),u)}}
C.OZ.prototype={
R(){return new C.aej(new A.aJ(B.as,$.ab()),D.it)}}
C.aej.prototype={
ag(){this.av()
this.In("")},
m(){var x=this.d
x.Z$=$.ab()
x.X$=0
this.a9()},
In(d){return this.bix(d)},
bix(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$In=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c_L(s))
v=3
m=B.f.B(d)
l=m.length===0
r=l?"trending":"search"
k=A.p(r)
q=A.F(y.N,y.z)
J.b4(q,"api_key","hesiTgROn0yX7ND3qxoBYcYGpMAouZKa")
J.b4(q,"limit","24")
J.b4(q,"rating","pg")
l=!l
if(l)J.b4(q,"q",m)
if(l)J.b4(q,"lang","pt")
p=A.ajX("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aW9(p,null),$async$In)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bn.j8(0,A.ji(A.jf(q.e)).bL(0,q.w),null)),"data"))
s.p(new C.c_M(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c_N(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c_O(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$In,w)},
t(d){var x=this,w=null,v=A.aP(d,w,y.w).w,u=A.cw(w,B.ac,!1,w,!0,B.x,w,A.cy(),x.d,w,w,w,w,w,2,D.aFK,B.a2,!0,w,!0,w,!1,w,B.aE,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaUU(),w,!1,w,w,!1,w,!0,w,B.ap,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.az,w,B.ba,w,B.t7,w,w),t=x.r
if(t!=null)t=A.bV(A.h(t,w,w,w,w,B.mX,B.a4,w),w,w)
else t=x.f?D.bZ3:M.bar(D.bZr,new C.c_Q(x),x.e.length,w,w,!1)
return A.aD(new A.O(D.at0,A.w(A.a([u,B.ad,A.X(t,1),B.aB,D.adB],y.p),B.G,B.h,B.k),w),v.a.b*0.62,w)}}
C.RH.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aP(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b3(s.c,"asset:"))return A.at9(B.f.bB(s.c,6),B.jI,120,120)
if(p==="image"||p==="gif")return A.d5(r,A.ij(A.a5(16),new A.e7(new A.aS(0,q,0,320),A.iI(s.c,new C.b0t(q),B.bk,r,new C.b0u(q),r,r),r)),B.a2,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b0v(s,d),r,r,r,r,r,r,!1,B.b1)
p=A.a5(16)
x=s.f
w=x?$.aC:B.am
v=A.a5(16)
u=A.b1(Q.Pb,x?B.t:$.aC,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.h(t,2,B.R,r,r,A.aL(r,r,x?B.t:B.y,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fx(!1,p,!0,A.x(r,A.G(A.a([u,B.a8,new A.d1(1,B.b8,t,r),B.b7,A.b1(B.vu,x?B.t:B.Z,r,r,18)],y.p),B.u,B.h,B.I,0,r),B.r,r,new A.aS(0,q,0,1/0),new A.S(w,r,r,v,r,r,B.z),r,r,r,D.asx,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b0w(s),r,r,r,r,r,r,r)},
gaq(d){return this.e}}
C.w5.prototype={
d1(){var x=this,w=y.T,v=A.eT(x).G(A.cO($.bd(),new C.bFI(),y.D,w),w)
A.eT(x).Ok(new C.bFJ(x))
if(v==null)return B.ac
w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.Mv(0,"typing:"+x.x,B.yw).bAa(new C.bFK(x,v),"typing")
w.Qc(0)
x.y=w
x.Q=A.rv(B.hJ,new C.bFL(x))
return B.ac},
al5(){var x,w=this,v=w.z
v.ee(v,new C.bFF(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c5(v,v.r,v.e,A.u(v).i("c5<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aR(w.ga2(0))||!B.e.e3(x,J.dqo(w.ga2(0))))w.sa2(0,x)},
adu(d){var x,w=this,v=w.y,u=A.eT(w).a_(0,$.bd(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.c2(w.as).a<2e6)return
w.as=x
v.af8(0,"typing",A.R(["id",t,"name",d],y.N,y.z),B.H9).cH(new C.bFO(),new C.bFP(),y.H)},
cZ(d){var x=this.y,w=A.eT(this).a_(0,$.bd(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.jk(0,0),0,!1)
x.af8(0,"typing",A.R(["id",v,"stop",!0],y.N,y.z),B.H9).cH(new C.bFM(),new C.bFN(),y.H)}}
C.Bf.prototype={}
C.aoG.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.ce(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.d1(1,B.b8,A.h(s.c,1,B.R,r,r,B.a5,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.dS,D.PL],x))
w=A.a([A.G(w,B.u,B.h,B.k,0,r)],x)
v=s.y
if(v!=null){u=A.a5(999)
w.push(new A.O(B.qr,A.x(r,A.h(v,1,r,r,r,B.js,r,r),B.r,r,r,new A.S(B.dB,r,r,u,r,r,B.z),r,r,r,B.Dd,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.h(v,1,B.R,r,r,A.aL(r,r,B.Z,r,r,r,r,r,r,r,r,13,r,r,B.b5,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.G(A.a([q,B.ag,A.X(A.w(w,B.G,B.h,B.I),1)],x),B.u,B.h,B.k,0,r)
q=A.a([new A.eZ(0,B.cP,B.y.cf(0.06),B.a1U,14)],y.V)
w=A.aP(d,B.b4,y.w).w
v=new C.b0I().$3(B.qH,"Voltar",new C.b0F(d))
u=s.r
v=A.a([v,B.ag,A.X(u==null?t:A.aH(t,u,r),1)],x)
B.e.n(v,A.a([B.ag,A.KF(A.x(B.H,S.PG,B.r,r,r,r,r,44,r,r,r,r,44),r,new C.b0G(s),new C.b0H(s),r,D.bPS,"Mais op\xe7\xf5es",y.N)],x))
return A.x(r,A.w(A.a([A.G(v,B.u,B.h,B.k,0,r)],x),B.E,B.h,B.I),B.r,r,r,new A.S(B.t,r,r,B.tS,q,r,B.z),r,r,r,new A.a_(20,w.r.b+20,20,14),r,r,r)},
gaq(d){return this.c}}
C.acM.prototype={
t(d){return B.a7}}
C.zG.prototype={
t(d){var x=null,w=A.aP(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.O(E.Nv,A.h(v,x,x,x,x,A.aL(x,x,C.d5T(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.h(this.c,x,x,x,x,A.aL(x,x,s?B.t:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bl,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.e7(new A.aS(0,w.a.a*0.78,0,1/0),A.x(x,A.w(o,B.G,B.h,B.I),B.r,x,x,new A.S(r,x,x,new A.cA(F.yo,F.yo,new A.b6(q,q),new A.b6(p,p)),x,x,B.z),x,x,x,new A.a_(14,t,14,10),x,x,x),x)}}
C.aoF.prototype={
aiS(d){if(!P.GY(this.c.a.a)){d.O(y.q).f.a3(D.c_p)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.aH(A.x(B.H,I.vD,B.r,t,t,B.fg,t,44,t,t,t,t,44),u.e,t),B.a8],s))
x=A.a5(24)
w=A.b_(B.y,1.5)
r.push(A.X(A.x(B.bj,A.cw(t,B.ac,!1,t,!0,B.x,t,A.cy(),u.c,t,t,t,t,t,2,A.j8(t,B.aN,t,B.a0,t,t,t,t,!0,B.aN,t,t,t,t,t,t,!1,t,t,t,t,B.aN,t,t,t,t,t,t,t,t,B.ll,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a2,!0,t,!0,t,!1,t,B.aE,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b0y(u,d),t,!1,t,t,!1,t,!0,t,B.ap,t,t,t,t,t,t,t,t,t,t,t,B.dV,!0,B.az,t,B.ba,t,B.aaa,t,t),B.r,t,t,new A.S(B.t,t,w,x,t,t,B.z),t,48,t,B.cd,t,t,t),1))
r.push(B.a8)
r.push(A.br(t,!0,t,A.aH(A.x(B.H,D.aEd,B.r,t,t,B.fg,t,44,t,t,t,t,44),new C.b0z(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.ab,t))
v=A.G(r,B.u,B.h,B.k,0,t)
r=A.a([new A.eZ(0,B.cP,B.y.cf(0.12),B.l1,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aD(A.EH(B.x,new C.b0A(u),w,t,B.hF,B.bH,new C.b0B()),34,t),B.ad],s))
x.push(v)
return A.x(t,A.bG(!0,new A.O(B.eX,A.w(x,B.E,B.h,B.I),t),t,D.as3,!1),B.r,t,t,new A.S(B.t,t,t,B.pJ,r,t,B.z),t,t,t,t,t,t,t)}}
C.RI.prototype={
t(d){var x=null,w=this.c
return A.anj(B.fB,w==null?D.bYt:new A.O(D.at4,A.bV(A.h(w,x,x,x,x,B.kl,x,x),x,x),x),B.c4,B.aS)}}
C.KI.prototype={
R(){return new C.af4()}}
C.af4.prototype={
ag(){var x,w=this
w.av()
x=w.a
w.e=x.d
x.c.al(0,w.ga1X())},
bl(d){var x,w,v=this
v.bE(d)
x=d.c
if(x!==v.a.c){w=v.ga1X()
x.a0(0,w)
v.a.c.al(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.a0(0,this.ga1X())
this.a9()},
aUX(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbA(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.c9r(w,x))},
b7D(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aP(x,null,y.w).w
w=this.a
if(x.ax)w.c.fW(0)
else w.c.hR(0,B.em,T.CO)},
t(d){var x,w,v,u=this,t=null,s=B.j.ah(u.a.d-u.e,0,99),r=y.p,q=A.a([A.iq(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.x(B.H,D.aE7,B.r,t,t,D.agq,t,44,t,t,t,t,44)],r)
if(x){x=A.a5(10)
v=A.b_(B.y,2)
r.push(A.cc(t,A.x(B.H,A.h(""+s,t,t,t,t,B.iF,t,t),B.r,t,B.kx,new A.S(B.t,t,v,x,t,t,B.z),t,20,t,O.Da,t,t,t),t,t,t,-6,-6,t))}q.push(A.cc(16,A.br(t,!0,t,A.aH(A.bH(B.at,r,B.r,B.ay,t),u.gb7C(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.ab,t),t,t,t,20,t,t))}return A.bH(B.at,q,B.x,B.ay,t)}}
C.bpv.prototype={
J(){return"PopupMenuPosition."+this.b}}
C.aZm.prototype={
$1(d){return A.n4(d,null,!0,null,null,y.S,y.z)},
gXJ(d){return D.ahg},
azd(d,e,f,g,h){return this.gXJ(this).$3$1(e,f,g,h)}}
C.aZn.prototype={
$3$1(d,e,f,g){return C.d9E(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.amg.prototype={}
C.IQ.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b1d(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.acL.prototype={}
C.a5Q.prototype={}
var z=a.updateTypes(["~()","ZP(M)","OZ(M)","E<~>(c)","t<c>()","w5(c)","y_<0^,1^>(0^(){$allTransitiveDependencies!z<hc>?,argument!N?,dependencies!z<hc>?,from!kP?,isAutoDispose!B,name!c?,retry!bv?(v,N)?})<fy<1^>,N?>"])
C.cQ_.prototype={
$1(d){var x=null,w=y.p
return new A.O(D.atB,A.w(A.a([A.G(A.a([new C.Om(B.iq,"Foto","photo",x),new C.Om(D.aCC,"Ficheiro","file",x),new C.Om(N.jZ,"Sticker","sticker",x),new C.Om(D.aCu,"GIF","gif",x)],w),B.u,B.a14,B.k,0,x)],w),B.u,B.h,B.I),x)},
$S:60}
C.cQ0.prototype={
$1(d){return D.cqJ},
$S:z+1}
C.cQ1.prototype={
$1(d){return D.co2},
$S:z+2}
C.bKS.prototype={
$0(){return A.ao(this.b,!1).ao(this.a.e)},
$S:0}
C.cAG.prototype={
$0(){return A.ao(this.a,!1).ao(this.b)},
$S:0}
C.c_L.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c_M.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bf(this.b,y.P),v=A.u(w),w=new A.af(w,w.gA(w),v.i("af<U.E>")),u=y.f,v=v.i("U.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bh(s,new A.T(A.a0(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.a0(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c_N.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c_O.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c_Q.prototype={
$2(d,e){var x=null,w=this.a
return A.fx(!1,x,!0,A.ij(A.a5(10),A.iI(w.e[e].a,x,B.bk,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c_P(w,d,e),x,x,x,x,x,x,x)},
$S:1349}
C.c_P.prototype={
$0(){return A.ao(this.b,!1).ao(this.a.e[this.c].b)},
$S:0}
C.b0v.prototype={
$0(){var x=y.H
return A.ao(this.b,!1).fz(A.tx(new C.b0s(this.a),null,x),x)},
$S:0}
C.b0s.prototype={
$1(d){var x=null
return A.kX(A.cYa(B.ao,x,B.t,x),B.ao,A.bV(H.cZq(B.a0,A.lM(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1350}
C.b0u.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1351}
C.b0t.prototype={
$3(d,e,f){var x=null
return A.x(x,D.aEn,B.r,B.am,x,x,x,120,x,x,x,x,this.a)},
$S:45}
C.b0w.prototype={
$0(){return A.rK(A.dq(this.a.c,0,null),B.kU,null)},
$S:0}
C.bFI.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bFJ.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aL(0)
x=w.y
w.y=null
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.ye(x).cH(new C.bFG(),new C.bFH(),y.H)}},
$S:0}
C.bFG.prototype={
$1(d){},
$S:124}
C.bFH.prototype={
$1(d){},
$S:14}
C.bFK.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.dZ(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.y(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.y(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.M(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.T(v,new A.aa(Date.now(),0,!1).dL(5e6)))}u.al5()},
$S:199}
C.bFL.prototype={
$1(d){return this.a.al5()},
$S:57}
C.bFF.prototype={
$2(d,e){return e.b.eV(this.a)},
$S:1352}
C.bFO.prototype={
$1(d){},
$S:232}
C.bFP.prototype={
$1(d){},
$S:14}
C.bFM.prototype={
$1(d){},
$S:232}
C.bFN.prototype={
$1(d){},
$S:14}
C.cWx.prototype={
$1(d){return B.e.gI(d.split(" "))},
$S:23}
C.cVR.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.h(t.length===0?"Anexo":t,2,B.R,r,r,B.IQ,r,r)
s=u.d
s=s==null?r:A.h(s,r,r,r,r,r,r,r)
p.push(A.jK(!1,B.a0,r,r,!0,r,r,r,!0,r,D.aE6,r,r,r,r,new C.cVQ(d,u),!1,r,r,r,r,r,s,r,t,r,E.PC,r))}return A.bG(!0,new A.O(D.at3,A.w(A.a([D.cbT,B.aw,D.ccW,B.M,new A.d1(1,B.b8,A.db(p,r,r,r,!1,!0),r)],q),B.G,B.h,B.I),r),r,B.a0,!0)},
$S:29}
C.cVQ.prototype={
$0(){return A.ao(this.a,!1).ao(this.b)},
$S:0}
C.b0I.prototype={
$3(d,e,f){var x=null
return A.l0(A.aH(A.x(B.H,d,B.r,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1353}
C.b0F.prototype={
$0(){return A.i2(this.a,!1)},
$S:0}
C.b0H.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b0G.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u].a
r.push(A.bpu(A.h(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bPK)
return r},
$S:66}
C.b0y.prototype={
$1(d){return this.a.aiS(this.b)},
$S:3}
C.b0z.prototype={
$0(){return this.a.aiS(this.b)},
$S:0}
C.b0B.prototype={
$2(d,e){return B.a8},
$S:77}
C.b0A.prototype={
$2(d,e){var x=null,w=this.a,v=A.a5(17),u=A.b_(B.y,1.5)
return A.aH(A.x(B.H,A.h(w.w[e],x,x,x,x,B.dG,x,x),B.r,x,x,new A.S(B.t,x,u,v,x,x,B.z),x,34,x,B.ct,x,x,x),new C.b0x(w,e),x)},
$S:189}
C.b0x.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.c9r.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b1d.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("IQ.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.aej.prototype,"gaUU","In",3)
w(C,"dQk","dCQ",5)
v(C.w5.prototype,"giJ","d1",4)
var t
v(t=C.af4.prototype,"ga1X","aUX",0)
v(t,"gb7C","b7D",0)
u(C,"dPm",1,function(){return{$allTransitiveDependencies:B.cI,argument:B.cI,dependencies:B.cI,from:B.cI,isAutoDispose:B.cI,name:B.cI,retry:B.cI}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bkh",function(d,e,f,g,h,i,j,k){return C.bkh(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bkh(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bkh(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.N,[C.IL,C.Bf,C.aZm,C.aZn,C.amg])
w(A.bD,[C.cQ_,C.cQ0,C.cQ1,C.b0s,C.b0u,C.b0t,C.bFI,C.bFG,C.bFH,C.bFK,C.bFL,C.bFO,C.bFP,C.bFM,C.bFN,C.cWx,C.cVR,C.b0I,C.b0H,C.b0G,C.b0y])
w(A.H,[C.Om,C.ZP,C.RH,C.aoG,C.acM,C.zG,C.aoF,C.RI])
w(A.bY,[C.bKS,C.cAG,C.c_L,C.c_M,C.c_N,C.c_O,C.c_P,C.b0v,C.b0w,C.bFJ,C.cVQ,C.b0F,C.b0z,C.b0x,C.c9r,C.b1d])
w(A.J,[C.OZ,C.KI])
w(A.a2,[C.aej,C.af4])
w(A.cM,[C.c_Q,C.bFF,C.b0B,C.b0A])
v(C.w5,A.fy)
v(C.bpv,A.fs)
v(C.acL,A.kP)
v(C.IQ,C.acL)
v(C.a5Q,C.IQ)
x(C.acL,C.amg)})()
A.bI(b.typeUniverse,JSON.parse('{"ZP":{"H":[],"e":[],"f":[]},"OZ":{"J":[],"e":[],"f":[]},"Om":{"H":[],"e":[],"f":[]},"aej":{"a2":["OZ"]},"RH":{"H":[],"e":[],"f":[]},"w5":{"fy":["t<c>"]},"aoG":{"H":[],"e":[],"f":[]},"acM":{"H":[],"e":[],"f":[]},"KI":{"J":[],"e":[],"f":[]},"zG":{"H":[],"e":[],"f":[]},"aoF":{"H":[],"e":[],"f":[]},"RI":{"H":[],"e":[],"f":[]},"af4":{"a2":["KI"]},"IQ":{"kP":[],"hc":[],"Hk":[],"lQ":[]},"a5Q":{"IQ":["1","2","2","3","2","y_<1,2>"],"kP":[],"hc":[],"Hk":[],"lQ":[],"IQ.0":"1"}}'))
A.ajO(b.typeUniverse,JSON.parse('{"amg":5,"acL":6}'))
var y=(function rtii(){var x=A.C
return{D:x("cJ"),E:x("cf"),V:x("r<eZ>"),X:x("r<pG<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dL"),S:x("fy<@>"),F:x("+(c,aa)"),C:x("Bf"),N:x("c"),q:x("dl"),z:x("@"),r:x("v"),B:x("IL?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ccs=new A.D("Powered by GIPHY",null,G.IO,null,null,null,null,null,null,null)
D.adB=new A.dv(B.dZ,null,null,D.ccs,null)
D.agq=new A.S(B.y,null,null,null,B.j7,null,B.aq)
D.KY=new C.aZm()
D.ahg=new C.aZn()
D.as3=new A.a_(0,0,0,24)
D.asx=new A.a_(12,10,14,10)
D.at0=new A.a_(16,16,16,12)
D.at2=new A.a_(16,16,16,24)
D.at3=new A.a_(16,16,16,8)
D.at4=new A.a_(16,2,16,8)
D.atB=new A.a_(20,18,20,24)
D.auD=new A.a_(8,12,8,12)
D.aCu=new A.b3(57404,"HeroiconsSolid",null,!1)
D.aCC=new A.b3(57436,"HeroiconsSolid",null,!1)
D.aE6=new A.b0(B.er,null,B.Z,null,null,null)
D.aCj=new A.b3(57347,"HeroiconsSolid",null,!1)
D.aE7=new A.b0(D.aCj,20,B.t,null,null,null)
D.aEd=new A.b0(B.mi,20,B.t,null,null,null)
D.aEn=new A.b0(B.iq,null,B.Z,null,null,null)
D.PL=new A.b0(B.hP,18,B.Y,null,"Verificado",null)
D.aD9=new A.b0(B.vy,null,null,null,null,null)
D.aFK=new A.dK(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aD9,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bxl=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bzH=x([],A.C("r<ddo>"))
D.bzL=x([],A.C("r<+(c,~())>"))
D.it=x([],y.L)
D.amJ=new A.Y(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.B)
D.anx=new A.Y(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.B)
D.aoB=new A.Y(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.B)
D.an9=new A.Y(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.B)
D.bE0=x([D.amJ,B.dN,D.anx,D.aoB,D.an9],A.C("r<Y>"))
D.bPK=new A.jN("report",!0,R.abk,null,A.C("jN<c>"))
D.bPS=new C.bpv(1,"under")
D.cn7=new C.acM(null)
D.bPW=new A.eI(null,0,0,null,null,null,D.cn7,null)
D.bYt=new A.bK(1/0,null,null,null)
D.bZ3=new L.Bx(12,3,null)
D.bZr=new A.BA(3,6,6,1,null)
D.cca=new A.D("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.c_p=new A.bL(D.cca,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.cdQ=new A.D("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.c_u=new A.bL(D.cdQ,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.caT=new A.D("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.c_R=new A.bL(D.caT,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c98=new A.D("Stickers",null,B.a5,null,null,null,null,null,null,null)
D.cbT=new A.D("Que mensagem queres denunciar?",null,B.h_,null,null,null,null,null,null,null)
D.ccW=new A.D("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.L,null,null,null,null,null,null,null)
D.co2=new C.OZ(null)
D.cqJ=new C.ZP(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e3j","D_",()=>D.KY.azd(0,C.dQk(),A.C("w5"),A.C("t<c>"),y.N))})()};
(a=>{a["z+E8p8IdASvxOh3Y+fUABgKoVVY="]=a.current})($__dart_deferred_initializers__);