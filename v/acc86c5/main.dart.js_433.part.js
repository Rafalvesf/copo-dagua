((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,Q,C={
dKn(){var x,w=$.Ia(),v=J.nN(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aP(B.j.hK(w.pD(256),16),2,"0")
return B.e.hl(v)},
aVy(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aVy=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.Q()
q=r.b
q===$&&A.b()
q=q.gbv().e.a
u=(q==null?null:q.r).a
t=B.f.u(e,".")?B.e.ga6(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dKn()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.S("chat-attachments")
x=3
return A.d(q.yp(s,d,new A.qI("3600",!1,f)),$async$aVy)
case 3:r=r.b.ay
r===$&&A.b()
v=r.S("chat-attachments").CB(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aVy,w)},
dg8(d){var x,w=B.e.ga6(d.split(".")).toLowerCase()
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
rJ(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$rJ=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bN(null,new C.cPC(),!1,d,!0,!1,null,l),$async$rJ)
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
return A.d(new A.mW().aCu(85,2048,B.fM),$async$rJ)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.ke(),$async$rJ)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.ff(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aVy(t,s,C.dg8(s)),$async$rJ)
case 12:v=new j.IK(f,r,s)
x=1
break
case 7:x=13
return A.d($.dkG().y5(D.bzA,null,null),$async$rJ)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.ke(),$async$rJ)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a3(D.c_o)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.c3(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbvf(p))
if(B.f.ff(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aVy(t,l,C.dg8(l)),$async$rJ)
case 15:v=new j.IK(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bN(null,new C.cPD(),!1,d,!0,!1,null,l),$async$rJ)
case 16:n=f
v=n==null?null:new C.IK("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bN(null,new C.cPE(),!1,d,!0,!0,null,l),$async$rJ)
case 17:m=f
v=m==null?null:new C.IK(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rJ,w)},
IK:function IK(d,e,f){this.a=d
this.b=e
this.c=f},
cPC:function cPC(){},
cPD:function cPD(){},
cPE:function cPE(){},
Ol:function Ol(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bKI:function bKI(d,e){this.a=d
this.b=e},
ZN:function ZN(d){this.a=d},
cAi:function cAi(d,e){this.a=d
this.b=e},
OY:function OY(d){this.a=d},
aef:function aef(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c_t:function c_t(d){this.a=d},
c_u:function c_u(d,e){this.a=d
this.b=e},
c_v:function c_v(d){this.a=d},
c_w:function c_w(d){this.a=d},
c_y:function c_y(d){this.a=d},
c_x:function c_x(d,e,f){this.a=d
this.b=e
this.c=f},
RF:function RF(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b0m:function b0m(d,e){this.a=d
this.b=e},
b0j:function b0j(d){this.a=d},
b0l:function b0l(d){this.a=d},
b0k:function b0k(d){this.a=d},
b0n:function b0n(d){this.a=d},
dCq(d){return new C.w2(d,A.F(y.N,y.F),new A.aa(A.jj(0,0),0,!1))},
d2G(d){var x,w=J.a6(d)
if(w.gY(d))return null
x=w.dr(d,new C.cW8(),y.N).by(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
w2:function w2(d,e,f){var _=this
_.x=d
_.y=null
_.z=e
_.Q=null
_.as=f
_.b=null},
bFA:function bFA(){},
bFB:function bFB(d){this.a=d},
bFy:function bFy(){},
bFz:function bFz(){},
bFC:function bFC(d,e){this.a=d
this.b=e},
bFD:function bFD(d){this.a=d},
bFx:function bFx(d){this.a=d},
bFG:function bFG(){},
bFH:function bFH(){},
bFE:function bFE(){},
bFF:function bFF(){},
cW8:function cW8(){},
a_V(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a_V=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a3(D.c_L)
x=1
break}x=3
return A.d(A.bN(null,new C.cVt(A.d3(h,0,A.dV(12,"count",y.r),A.a8(h).c).by(0)),!1,d,!0,!0,null,y.C),$async$a_V)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.wu(d,e,f,u.c,u.d,g,t),$async$a_V)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a_V,w)},
Be:function Be(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cVt:function cVt(d){this.a=d},
cVs:function cVs(d,e){this.a=d
this.b=e},
cY3(d,e,f,g,h,i,j,k,l){return new C.aoA(g,d,k,h,i,e,j,l,f,null)},
aoA:function aoA(d,e,f,g,h,i,j,k,l,m){var _=this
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
b0z:function b0z(){},
b0w:function b0w(d){this.a=d},
b0y:function b0y(d){this.a=d},
b0x:function b0x(d){this.a=d},
cID(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.af)
v=new A.b6(16,16)
u=d[x]
w.push(new A.by(1,B.al,A.x(t,A.w(A.a([A.h(u.a,1,B.R,t,t,B.cb,t,t),B.aP,A.h(u.b,t,t,t,t,B.bp,B.a4,t)],s),B.u,B.h,B.k),B.r,t,t,new A.S(B.am,t,t,new A.cz(v,v,v,v),t,t,B.z),t,t,t,D.auv,t,t,t),t))
B.e.n(r,w)}return A.G(r,B.u,B.h,B.k,0,t)},
alj(d,e,f){var x,w=null
if(f){x=A.fX(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.ae,B.b7,w,w,B.cW,w)
x=new A.an(A.ha(A.h(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.c7(B.Y,w,w,B.t,w,w,B.ae,w,w,B.cW)
x=new A.an(A.bA(A.h(d,w,w,w,w,w,w,w),e,x),w)}return A.aC(x,52,w)},
d1B(d,e,f,g){var x=null,w=y.p,v=A.a([new A.d1(1,B.ba,A.h(d,x,x,x,x,B.cb,B.a4,x),x)],w)
if(g)B.e.n(v,A.a([B.dR,D.PH],w))
v=A.a([new A.ce(d,76,e,!1,!0,x),B.aB,A.G(v,B.u,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aP,A.h(f,x,x,x,x,B.L,B.a4,x)],w))
return A.bH(B.at,A.a([new A.O(B.iX,A.bU(A.w(v,B.u,B.h,B.k),x,x),x),D.bPQ],w),B.x,B.ay,x)},
cIk(d,e){var x,w,v=null,u=A.aP(d,B.dj,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a0)
w.push(e[x])
B.e.n(s,w)}return A.bG(!0,new A.e6(new A.aS(0,1/0,0,u.a.b*0.9),A.dU(A.w(s,B.E,B.h,B.k),B.x,v,B.ap,v,B.av),v),v,B.a_,!1)},
acI:function acI(d){this.a=d},
d5x(d){var x,w,v,u
for(x=new A.cf(d),w=y.E,x=new A.af(x,x.gA(0),w.i("af<U.E>")),w=w.i("U.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bDU[B.j.aD(v,5)]},
cY2(d,e,f,g,h,i,j){return new C.aoz(d,i,f,e,g,j,h,null)},
zE:function zE(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aoz:function aoz(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b0p:function b0p(d,e){this.a=d
this.b=e},
b0q:function b0q(d,e){this.a=d
this.b=e},
b0s:function b0s(){},
b0r:function b0r(d){this.a=d},
b0o:function b0o(d,e){this.a=d
this.b=e},
RG:function RG(d,e){this.c=d
this.a=e},
KH:function KH(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
af_:function af_(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
c95:function c95(d,e){this.a=d
this.b=e},
bpn:function bpn(d,e){this.a=d
this.b=e},
aZd:function aZd(){},
aZe:function aZe(){},
ama:function ama(){},
IP:function IP(){},
b14:function b14(d,e){this.a=d
this.b=e},
acH:function acH(){},
d9h(d,e,f,g,h,i,j,k){return new C.a5O(A.dOd(C.dOX(),i,j),d,g,h,e,A.alG(e),f,i.i("@<0>").b9(j).b9(k).i("a5O<1,2,3>"))},
bk9(d,e,f,g,h,i,j,k,l,m){return new A.xX(d,h,f,j,k,g,e,i,l.i("@<0>").b9(m).i("xX<1,2>"))},
a5O:function a5O(d,e,f,g,h,i,j,k){var _=this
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
G=c[376]
H=c[178]
I=c[242]
K=c[151]
E=c[216]
L=c[167]
M=c[165]
N=c[252]
O=c[238]
P=c[152]
Q=c[416]
C=a.updateHolder(c[117],C)
D=c[210]
R=c[372]
S=c[386]
F=c[208]
T=c[392]
C.IK.prototype={
gaq(d){return this.c}}
C.Ol.prototype={
t(d){var x=null,w=A.a5(18),v=A.a5(18)
return A.fx(!1,w,!0,new A.O(B.hK,A.w(A.a([A.x(x,A.b1(this.c,$.aA,x,x,26),B.r,x,x,new A.S(B.am,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aB,A.h(this.d,x,x,x,x,B.iE,x,x)],y.p),B.u,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bKI(this,d),x,x,x,x,x,x,x)}}
C.ZN.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bxe[x]
v=new A.b6(14,14)
s.push(A.fx(!1,new A.cz(v,v,v,v),!0,new A.O(B.nP,A.at1(w,B.jG,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cAi(d,w),u,u,u,u,u,u,u))}return new A.O(D.asV,A.w(A.a([D.c8Z,B.V,A.Tb(1,s,4,8,8,u,B.e4,!0)],t),B.G,B.h,B.I),u)}}
C.OY.prototype={
P(){return new C.aef(new A.aJ(B.as,$.ab()),D.is)}}
C.aef.prototype={
af(){this.av()
this.Ik("")},
m(){var x=this.d
x.Z$=$.ab()
x.X$=0
this.a9()},
Ik(d){return this.biz(d)},
biz(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$Ik=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c_t(s))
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
p=A.ajS("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aVZ(p,null),$async$Ik)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bn.j8(0,A.jh(A.jf(q.e)).bL(0,q.w),null)),"data"))
s.p(new C.c_u(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c_v(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c_w(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Ik,w)},
t(d){var x=this,w=null,v=A.aP(d,w,y.w).w,u=A.cv(w,B.ac,!1,w,!0,B.x,w,A.cx(),x.d,w,w,w,w,w,2,D.aFC,B.a2,!0,w,!0,w,!1,w,B.aE,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaUW(),w,!1,w,w,!1,w,!0,w,B.ap,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.az,w,B.b9,w,B.t7,w,w),t=x.r
if(t!=null)t=A.bU(A.h(t,w,w,w,w,B.mT,B.a4,w),w,w)
else t=x.f?D.bYY:M.baj(D.bZl,new C.c_y(x),x.e.length,w,w,!1)
return A.aC(new A.O(D.asT,A.w(A.a([u,B.ad,A.X(t,1),B.aB,D.adx],y.p),B.G,B.h,B.k),w),v.a.b*0.62,w)}}
C.RF.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aP(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b3(s.c,"asset:"))return A.at1(B.f.bD(s.c,6),B.jG,120,120)
if(p==="image"||p==="gif")return A.d5(r,A.ij(A.a5(16),new A.e6(new A.aS(0,q,0,320),A.iH(s.c,new C.b0k(q),B.bm,r,new C.b0l(q),r,r),r)),B.a2,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b0m(s,d),r,r,r,r,r,r,!1,B.b2)
p=A.a5(16)
x=s.f
w=x?$.aA:B.am
v=A.a5(16)
u=A.b1(Q.P7,x?B.t:$.aA,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.h(t,2,B.R,r,r,A.aL(r,r,x?B.t:B.y,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fx(!1,p,!0,A.x(r,A.G(A.a([u,B.ab,new A.d1(1,B.ba,t,r),B.b6,A.b1(B.vu,x?B.t:B.Z,r,r,18)],y.p),B.u,B.h,B.I,0,r),B.r,r,new A.aS(0,q,0,1/0),new A.S(w,r,r,v,r,r,B.z),r,r,r,D.asp,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b0n(s),r,r,r,r,r,r,r)},
gaq(d){return this.e}}
C.w2.prototype={
d1(){var x=this,w=y.T,v=A.eY(x).G(A.cO($.bd(),new C.bFA(),y.D,w),w)
A.eY(x).Oi(new C.bFB(x))
if(v==null)return B.ac
w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.Mt(0,"typing:"+x.x,B.yw).bAa(new C.bFC(x,v),"typing")
w.Qb(0)
x.y=w
x.Q=A.rt(B.hJ,new C.bFD(x))
return B.ac},
al6(){var x,w=this,v=w.z
v.ef(v,new C.bFx(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c5(v,v.r,v.e,A.u(v).i("c5<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aR(w.ga_(0))||!B.e.e3(x,J.dpZ(w.ga_(0))))w.sa_(0,x)},
adv(d){var x,w=this,v=w.y,u=A.eY(w).a0(0,$.bd(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.c9(w.as).a<2e6)return
w.as=x
v.af9(0,"typing",A.R(["id",t,"name",d],y.N,y.z),B.H7).cH(new C.bFG(),new C.bFH(),y.H)},
cZ(d){var x=this.y,w=A.eY(this).a0(0,$.bd(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.jj(0,0),0,!1)
x.af9(0,"typing",A.R(["id",v,"stop",!0],y.N,y.z),B.H7).cH(new C.bFE(),new C.bFF(),y.H)}}
C.Be.prototype={}
C.aoA.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.ce(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.d1(1,B.ba,A.h(s.c,1,B.R,r,r,B.a5,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.dR,D.PH],x))
w=A.a([A.G(w,B.u,B.h,B.k,0,r)],x)
v=s.y
if(v!=null){u=A.a5(999)
w.push(new A.O(B.qr,A.x(r,A.h(v,1,r,r,r,B.jr,r,r),B.r,r,r,new A.S(B.dA,r,r,u,r,r,B.z),r,r,r,B.Dc,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.h(v,1,B.R,r,r,A.aL(r,r,B.Z,r,r,r,r,r,r,r,r,13,r,r,B.b4,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.G(A.a([q,B.ag,A.X(A.w(w,B.G,B.h,B.I),1)],x),B.u,B.h,B.k,0,r)
q=A.a([new A.eX(0,B.cP,B.y.cf(0.06),B.a1Q,14)],y.V)
w=A.aP(d,B.b3,y.w).w
v=new C.b0z().$3(B.qH,"Voltar",new C.b0w(d))
u=s.r
v=A.a([v,B.ag,A.X(u==null?t:A.aH(t,u,r),1)],x)
B.e.n(v,A.a([B.ag,A.KE(A.x(B.H,S.PC,B.r,r,r,r,r,44,r,r,r,r,44),r,new C.b0x(s),new C.b0y(s),r,D.bPM,"Mais op\xe7\xf5es",y.N)],x))
return A.x(r,A.w(A.a([A.G(v,B.u,B.h,B.k,0,r)],x),B.E,B.h,B.I),B.r,r,r,new A.S(B.t,r,r,B.tS,q,r,B.z),r,r,r,new A.a0(20,w.r.b+20,20,14),r,r,r)},
gaq(d){return this.c}}
C.acI.prototype={
t(d){return B.aa}}
C.zE.prototype={
t(d){var x=null,w=A.aP(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.O(E.Ns,A.h(v,x,x,x,x,A.aL(x,x,C.d5x(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.h(this.c,x,x,x,x,A.aL(x,x,s?B.t:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bk,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.e6(new A.aS(0,w.a.a*0.78,0,1/0),A.x(x,A.w(o,B.G,B.h,B.I),B.r,x,x,new A.S(r,x,x,new A.cz(F.yo,F.yo,new A.b6(q,q),new A.b6(p,p)),x,x,B.z),x,x,x,new A.a0(14,t,14,10),x,x,x),x)}}
C.aoz.prototype={
aiT(d){if(!P.GY(this.c.a.a)){d.O(y.q).f.a3(D.c_j)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.aH(A.x(B.H,I.vD,B.r,t,t,B.fg,t,44,t,t,t,t,44),u.e,t),B.ab],s))
x=A.a5(24)
w=A.aZ(B.y,1.5)
r.push(A.X(A.x(B.bj,A.cv(t,B.ac,!1,t,!0,B.x,t,A.cx(),u.c,t,t,t,t,t,2,A.j8(t,B.aM,t,B.a_,t,t,t,t,!0,B.aM,t,t,t,t,t,t,!1,t,t,t,t,B.aM,t,t,t,t,t,t,t,t,B.lk,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a2,!0,t,!0,t,!1,t,B.aE,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b0p(u,d),t,!1,t,t,!1,t,!0,t,B.ap,t,t,t,t,t,t,t,t,t,t,t,B.dU,!0,B.az,t,B.b9,t,B.aa6,t,t),B.r,t,t,new A.S(B.t,t,w,x,t,t,B.z),t,48,t,B.cd,t,t,t),1))
r.push(B.ab)
r.push(A.bq(t,!0,t,A.aH(A.x(B.H,D.aE4,B.r,t,t,B.fg,t,44,t,t,t,t,44),new C.b0q(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a9,t))
v=A.G(r,B.u,B.h,B.k,0,t)
r=A.a([new A.eX(0,B.cP,B.y.cf(0.12),B.l_,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aC(A.EH(B.x,new C.b0r(u),w,t,B.hE,B.by,new C.b0s()),34,t),B.ad],s))
x.push(v)
return A.x(t,A.bG(!0,new A.O(B.eW,A.w(x,B.E,B.h,B.I),t),t,D.arW,!1),B.r,t,t,new A.S(B.t,t,t,B.pI,r,t,B.z),t,t,t,t,t,t,t)}}
C.RG.prototype={
t(d){var x=null,w=this.c
return A.and(B.fz,w==null?D.bYn:new A.O(D.asX,A.bU(A.h(w,x,x,x,x,B.kj,x,x),x,x),x),B.c4,B.aT)}}
C.KH.prototype={
P(){return new C.af_()}}
C.af_.prototype={
af(){var x,w=this
w.av()
x=w.a
w.e=x.d
x.c.ak(0,w.ga1Y())},
bl(d){var x,w,v=this
v.bE(d)
x=d.c
if(x!==v.a.c){w=v.ga1Y()
x.a1(0,w)
v.a.c.ak(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.a1(0,this.ga1Y())
this.a9()},
aUZ(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbz(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.c95(w,x))},
b7F(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aP(x,null,y.w).w
w=this.a
if(x.ax)w.c.fV(0)
else w.c.hR(0,B.em,T.CN)},
t(d){var x,w,v,u=this,t=null,s=B.j.ag(u.a.d-u.e,0,99),r=y.p,q=A.a([A.iq(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.x(B.H,D.aDZ,B.r,t,t,D.agl,t,44,t,t,t,t,44)],r)
if(x){x=A.a5(10)
v=A.aZ(B.y,2)
r.push(A.cc(t,A.x(B.H,A.h(""+s,t,t,t,t,B.iE,t,t),B.r,t,B.kv,new A.S(B.t,t,v,x,t,t,B.z),t,20,t,O.D9,t,t,t),t,t,t,-6,-6,t))}q.push(A.cc(16,A.bq(t,!0,t,A.aH(A.bH(B.at,r,B.r,B.ay,t),u.gb7E(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a9,t),t,t,t,20,t,t))}return A.bH(B.at,q,B.x,B.ay,t)}}
C.bpn.prototype={
I(){return"PopupMenuPosition."+this.b}}
C.aZd.prototype={
$1(d){return A.n3(d,null,!0,null,null,y.S,y.z)},
gXJ(d){return D.aha},
azf(d,e,f,g,h){return this.gXJ(this).$3$1(e,f,g,h)}}
C.aZe.prototype={
$3$1(d,e,f,g){return C.d9h(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.ama.prototype={}
C.IP.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b14(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.acH.prototype={}
C.a5O.prototype={}
var z=a.updateTypes(["~()","ZN(M)","OY(M)","E<~>(c)","t<c>()","w2(c)","xX<0^,1^>(0^(){$allTransitiveDependencies!z<hc>?,argument!N?,dependencies!z<hc>?,from!kQ?,isAutoDispose!B,name!c?,retry!bv?(v,N)?})<fy<1^>,N?>"])
C.cPC.prototype={
$1(d){var x=null,w=y.p
return new A.O(D.att,A.w(A.a([A.G(A.a([new C.Ol(B.ip,"Foto","photo",x),new C.Ol(D.aCu,"Ficheiro","file",x),new C.Ol(N.jY,"Sticker","sticker",x),new C.Ol(D.aCm,"GIF","gif",x)],w),B.u,B.a10,B.k,0,x)],w),B.u,B.h,B.I),x)},
$S:62}
C.cPD.prototype={
$1(d){return D.cqx},
$S:z+1}
C.cPE.prototype={
$1(d){return D.cnS},
$S:z+2}
C.bKI.prototype={
$0(){return A.ao(this.b,!1).ao(this.a.e)},
$S:0}
C.cAi.prototype={
$0(){return A.ao(this.a,!1).ao(this.b)},
$S:0}
C.c_t.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c_u.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bf(this.b,y.P),v=A.u(w),w=new A.af(w,w.gA(w),v.i("af<U.E>")),u=y.f,v=v.i("U.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bh(s,new A.T(A.a_(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.a_(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c_v.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c_w.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c_y.prototype={
$2(d,e){var x=null,w=this.a
return A.fx(!1,x,!0,A.ij(A.a5(10),A.iH(w.e[e].a,x,B.bm,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c_x(w,d,e),x,x,x,x,x,x,x)},
$S:1349}
C.c_x.prototype={
$0(){return A.ao(this.b,!1).ao(this.a.e[this.c].b)},
$S:0}
C.b0m.prototype={
$0(){var x=y.H
return A.ao(this.b,!1).fz(A.tu(new C.b0j(this.a),null,x),x)},
$S:0}
C.b0j.prototype={
$1(d){var x=null
return A.kX(A.cXM(B.ao,x,B.t,x),B.ao,A.bU(H.cZ1(B.a_,A.m8(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1350}
C.b0l.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1351}
C.b0k.prototype={
$3(d,e,f){var x=null
return A.x(x,D.aEe,B.r,B.am,x,x,x,120,x,x,x,x,this.a)},
$S:47}
C.b0n.prototype={
$0(){return A.rI(A.dq(this.a.c,0,null),B.kT,null)},
$S:0}
C.bFA.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bFB.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aL(0)
x=w.y
w.y=null
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yc(x).cH(new C.bFy(),new C.bFz(),y.H)}},
$S:0}
C.bFy.prototype={
$1(d){},
$S:119}
C.bFz.prototype={
$1(d){},
$S:14}
C.bFC.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.dZ(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.y(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.y(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.M(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.T(v,new A.aa(Date.now(),0,!1).dO(5e6)))}u.al6()},
$S:253}
C.bFD.prototype={
$1(d){return this.a.al6()},
$S:60}
C.bFx.prototype={
$2(d,e){return e.b.f4(this.a)},
$S:1352}
C.bFG.prototype={
$1(d){},
$S:226}
C.bFH.prototype={
$1(d){},
$S:14}
C.bFE.prototype={
$1(d){},
$S:226}
C.bFF.prototype={
$1(d){},
$S:14}
C.cW8.prototype={
$1(d){return B.e.gJ(d.split(" "))},
$S:22}
C.cVt.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.h(t.length===0?"Anexo":t,2,B.R,r,r,B.IM,r,r)
s=u.d
s=s==null?r:A.h(s,r,r,r,r,r,r,r)
p.push(A.jJ(!1,B.a_,r,r,!0,r,r,r,!0,r,D.aDY,r,r,r,r,new C.cVs(d,u),!1,r,r,r,r,r,s,r,t,r,E.Py,r))}return A.bG(!0,new A.O(D.asW,A.w(A.a([D.cbJ,B.aw,D.ccM,B.M,new A.d1(1,B.ba,A.db(p,r,r,r,!1,!0),r)],q),B.G,B.h,B.I),r),r,B.a_,!0)},
$S:30}
C.cVs.prototype={
$0(){return A.ao(this.a,!1).ao(this.b)},
$S:0}
C.b0z.prototype={
$3(d,e,f){var x=null
return A.l0(A.aH(A.x(B.H,d,B.r,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1353}
C.b0w.prototype={
$0(){return A.i1(this.a,!1)},
$S:0}
C.b0y.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b0x.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u].a
r.push(A.bpm(A.h(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bPE)
return r},
$S:63}
C.b0p.prototype={
$1(d){return this.a.aiT(this.b)},
$S:3}
C.b0q.prototype={
$0(){return this.a.aiT(this.b)},
$S:0}
C.b0s.prototype={
$2(d,e){return B.ab},
$S:77}
C.b0r.prototype={
$2(d,e){var x=null,w=this.a,v=A.a5(17),u=A.aZ(B.y,1.5)
return A.aH(A.x(B.H,A.h(w.w[e],x,x,x,x,B.dF,x,x),B.r,x,x,new A.S(B.t,x,u,v,x,x,B.z),x,34,x,B.cx,x,x,x),new C.b0o(w,e),x)},
$S:163}
C.b0o.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.c95.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b14.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("IP.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.aef.prototype,"gaUW","Ik",3)
w(C,"dPW","dCq",5)
v(C.w2.prototype,"giJ","d1",4)
var t
v(t=C.af_.prototype,"ga1Y","aUZ",0)
v(t,"gb7E","b7F",0)
u(C,"dOX",1,function(){return{$allTransitiveDependencies:B.cI,argument:B.cI,dependencies:B.cI,from:B.cI,isAutoDispose:B.cI,name:B.cI,retry:B.cI}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bk9",function(d,e,f,g,h,i,j,k){return C.bk9(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bk9(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bk9(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.N,[C.IK,C.Be,C.aZd,C.aZe,C.ama])
w(A.bE,[C.cPC,C.cPD,C.cPE,C.b0j,C.b0l,C.b0k,C.bFA,C.bFy,C.bFz,C.bFC,C.bFD,C.bFG,C.bFH,C.bFE,C.bFF,C.cW8,C.cVt,C.b0z,C.b0y,C.b0x,C.b0p])
w(A.H,[C.Ol,C.ZN,C.RF,C.aoA,C.acI,C.zE,C.aoz,C.RG])
w(A.bY,[C.bKI,C.cAi,C.c_t,C.c_u,C.c_v,C.c_w,C.c_x,C.b0m,C.b0n,C.bFB,C.cVs,C.b0w,C.b0q,C.b0o,C.c95,C.b14])
w(A.J,[C.OY,C.KH])
w(A.a2,[C.aef,C.af_])
w(A.cM,[C.c_y,C.bFx,C.b0s,C.b0r])
v(C.w2,A.fy)
v(C.bpn,A.fs)
v(C.acH,A.kQ)
v(C.IP,C.acH)
v(C.a5O,C.IP)
x(C.acH,C.ama)})()
A.bI(b.typeUniverse,JSON.parse('{"ZN":{"H":[],"e":[],"f":[]},"OY":{"J":[],"e":[],"f":[]},"Ol":{"H":[],"e":[],"f":[]},"aef":{"a2":["OY"]},"RF":{"H":[],"e":[],"f":[]},"w2":{"fy":["t<c>"]},"aoA":{"H":[],"e":[],"f":[]},"acI":{"H":[],"e":[],"f":[]},"KH":{"J":[],"e":[],"f":[]},"zE":{"H":[],"e":[],"f":[]},"aoz":{"H":[],"e":[],"f":[]},"RG":{"H":[],"e":[],"f":[]},"af_":{"a2":["KH"]},"IP":{"kQ":[],"hc":[],"Hj":[],"lO":[]},"a5O":{"IP":["1","2","2","3","2","xX<1,2>"],"kQ":[],"hc":[],"Hj":[],"lO":[],"IP.0":"1"}}'))
A.ajJ(b.typeUniverse,JSON.parse('{"ama":5,"acH":6}'))
var y=(function rtii(){var x=A.C
return{D:x("cJ"),E:x("cf"),V:x("r<eX>"),X:x("r<pF<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dL"),S:x("fy<@>"),F:x("+(c,aa)"),C:x("Be"),N:x("c"),q:x("dl"),z:x("@"),r:x("v"),B:x("IK?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cci=new A.D("Powered by GIPHY",null,G.IK,null,null,null,null,null,null,null)
D.adx=new A.dv(B.dY,null,null,D.cci,null)
D.agl=new A.S(B.y,null,null,null,B.j6,null,B.aq)
D.KV=new C.aZd()
D.aha=new C.aZe()
D.arW=new A.a0(0,0,0,24)
D.asp=new A.a0(12,10,14,10)
D.asT=new A.a0(16,16,16,12)
D.asV=new A.a0(16,16,16,24)
D.asW=new A.a0(16,16,16,8)
D.asX=new A.a0(16,2,16,8)
D.att=new A.a0(20,18,20,24)
D.auv=new A.a0(8,12,8,12)
D.aCm=new A.b3(57404,"HeroiconsSolid",null,!1)
D.aCu=new A.b3(57436,"HeroiconsSolid",null,!1)
D.aDY=new A.b0(B.er,null,B.Z,null,null,null)
D.aCc=new A.b3(57347,"HeroiconsSolid",null,!1)
D.aDZ=new A.b0(D.aCc,20,B.t,null,null,null)
D.aE4=new A.b0(B.mf,20,B.t,null,null,null)
D.aEe=new A.b0(B.ip,null,B.Z,null,null,null)
D.PH=new A.b0(B.hP,18,B.Y,null,"Verificado",null)
D.aD1=new A.b0(B.vy,null,null,null,null,null)
D.aFC=new A.dK(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aD1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bxe=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bzA=x([],A.C("r<dd1>"))
D.bzE=x([],A.C("r<+(c,~())>"))
D.is=x([],y.L)
D.amC=new A.Y(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.B)
D.anq=new A.Y(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.B)
D.aou=new A.Y(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.B)
D.an2=new A.Y(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.B)
D.bDU=x([D.amC,B.dM,D.anq,D.aou,D.an2],A.C("r<Y>"))
D.bPE=new A.jM("report",!0,R.abg,null,A.C("jM<c>"))
D.bPM=new C.bpn(1,"under")
D.cmX=new C.acI(null)
D.bPQ=new A.eH(null,0,0,null,null,null,D.cmX,null)
D.bYn=new A.bK(1/0,null,null,null)
D.bYY=new L.Bw(12,3,null)
D.bZl=new A.Bz(3,6,6,1,null)
D.cc0=new A.D("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.c_j=new A.bL(D.cc0,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.cdG=new A.D("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.c_o=new A.bL(D.cdG,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.caJ=new A.D("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.c_L=new A.bL(D.caJ,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c8Z=new A.D("Stickers",null,B.a5,null,null,null,null,null,null,null)
D.cbJ=new A.D("Que mensagem queres denunciar?",null,B.fY,null,null,null,null,null,null,null)
D.ccM=new A.D("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.L,null,null,null,null,null,null,null)
D.cnS=new C.OY(null)
D.cqx=new C.ZN(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e2V","CZ",()=>D.KV.azf(0,C.dPW(),A.C("w2"),A.C("t<c>"),y.N))})()};
(a=>{a["uo0DtU4/6TpM27NSrZTp+nNmQYU="]=a.current})($__dart_deferred_initializers__);