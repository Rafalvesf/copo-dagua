((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,Q,C={
dLc(){var x,w=$.Ib(),v=J.nO(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aP(B.j.hI(w.pD(256),16),2,"0")
return B.e.hm(v)},
aVI(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aVI=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.Q()
q=r.b
q===$&&A.b()
q=q.gbt().e.a
u=(q==null?null:q.r).a
t=B.f.u(e,".")?B.e.ga6(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dLc()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.S("chat-attachments")
x=3
return A.d(q.yt(s,d,new A.qJ("3600",!1,f)),$async$aVI)
case 3:r=r.b.ay
r===$&&A.b()
v=r.S("chat-attachments").CG(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aVI,w)},
dgS(d){var x,w=B.e.ga6(d.split(".")).toLowerCase()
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
rK(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$rK=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bO(null,new C.cQj(),!1,d,!0,!1,null,l),$async$rK)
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
return A.d(new A.mX().aCy(85,2048,B.fN),$async$rK)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.ke(),$async$rK)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.ff(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aVI(t,s,C.dgS(s)),$async$rK)
case 12:v=new j.IM(f,r,s)
x=1
break
case 7:x=13
return A.d($.dls().y9(D.bzV,null,null),$async$rK)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.ke(),$async$rK)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a3(D.c_L)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.bT(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbvn(p))
if(B.f.ff(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aVI(t,l,C.dgS(l)),$async$rK)
case 15:v=new j.IM(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bO(null,new C.cQk(),!1,d,!0,!1,null,l),$async$rK)
case 16:n=f
v=n==null?null:new C.IM("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bO(null,new C.cQl(),!1,d,!0,!0,null,l),$async$rK)
case 17:m=f
v=m==null?null:new C.IM(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rK,w)},
IM:function IM(d,e,f){this.a=d
this.b=e
this.c=f},
cQj:function cQj(){},
cQk:function cQk(){},
cQl:function cQl(){},
On:function On(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bKT:function bKT(d,e){this.a=d
this.b=e},
ZT:function ZT(d){this.a=d},
cAW:function cAW(d,e){this.a=d
this.b=e},
P_:function P_(d){this.a=d},
aej:function aej(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c_R:function c_R(d){this.a=d},
c_S:function c_S(d,e){this.a=d
this.b=e},
c_T:function c_T(d){this.a=d},
c_U:function c_U(d){this.a=d},
c_W:function c_W(d){this.a=d},
c_V:function c_V(d,e,f){this.a=d
this.b=e
this.c=f},
RI:function RI(d,e,f,g,h){var _=this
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
dDg(d){return new C.w6(d,A.F(y.N,y.F),new A.aa(A.ji(0,0),0,!1))},
d3q(d){var x,w=J.a6(d)
if(w.gY(d))return null
x=w.dr(d,new C.cWV(),y.N).bz(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
w6:function w6(d,e,f){var _=this
_.x=d
_.y=null
_.z=e
_.Q=null
_.as=f
_.b=null},
bFJ:function bFJ(){},
bFK:function bFK(d){this.a=d},
bFH:function bFH(){},
bFI:function bFI(){},
bFL:function bFL(d,e){this.a=d
this.b=e},
bFM:function bFM(d){this.a=d},
bFG:function bFG(d){this.a=d},
bFP:function bFP(){},
bFQ:function bFQ(){},
bFN:function bFN(){},
bFO:function bFO(){},
cWV:function cWV(){},
a_Z(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a_Z=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a3(D.c07)
x=1
break}x=3
return A.d(A.bO(null,new C.cWe(A.d3(h,0,A.dU(12,"count",y.r),A.a8(h).c).bz(0)),!1,d,!0,!0,null,y.C),$async$a_Z)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.wz(d,e,f,u.c,u.d,g,t),$async$a_Z)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a_Z,w)},
Bi:function Bi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cWe:function cWe(d){this.a=d},
cWd:function cWd(d,e){this.a=d
this.b=e},
cYQ(d,e,f,g,h,i,j,k,l){return new C.aoG(g,d,k,h,i,e,j,l,f,null)},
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
cJi(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.ag)
v=new A.b6(16,16)
u=d[x]
w.push(new A.bu(1,B.aj,A.x(t,A.w(A.a([A.h(u.a,1,B.Q,t,t,B.c6,t,t),B.aJ,A.h(u.b,t,t,t,t,B.bp,B.a5,t)],s),B.u,B.h,B.k),B.q,t,t,new A.S(B.am,t,t,new A.cz(v,v,v,v),t,t,B.z),t,t,t,D.auJ,t,t,t),t))
B.e.n(r,w)}return A.G(r,B.u,B.h,B.k,0,t)},
alo(d,e,f){var x,w=null
if(f){x=A.fZ(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.ae,B.ba,w,w,B.cX,w)
x=new A.ao(A.hb(A.h(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.c8(B.W,w,w,B.t,w,w,B.ae,w,w,B.cX)
x=new A.ao(A.bA(A.h(d,w,w,w,w,w,w,w),e,x),w)}return A.aD(x,52,w)},
d2m(d,e,f,g){var x=null,w=y.p,v=A.a([new A.cP(1,B.aU,A.h(d,x,x,x,x,B.c6,B.a5,x),x)],w)
if(g)B.e.n(v,A.a([B.dV,D.PK],w))
v=A.a([new A.cd(d,76,e,!1,!0,x),B.aB,A.G(v,B.u,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aJ,A.h(f,x,x,x,x,B.K,B.a5,x)],w))
return A.bH(B.at,A.a([new A.N(B.iZ,A.ca(A.w(v,B.u,B.h,B.k),x,x),x),D.bQ9],w),B.x,B.ay,x)},
cJ_(d,e){var x,w,v=null,u=A.aP(d,B.dk,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a_)
w.push(e[x])
B.e.n(s,w)}return A.bG(!0,new A.e7(new A.aT(0,1/0,0,u.a.b*0.9),A.dV(A.w(s,B.E,B.h,B.k),B.x,v,B.ap,v,B.av),v),v,B.Z,!1)},
acM:function acM(d){this.a=d},
d6f(d){var x,w,v,u
for(x=new A.ce(d),w=y.E,x=new A.af(x,x.gA(0),w.i("af<U.E>")),w=w.i("U.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bEf[B.j.aC(v,5)]},
cYP(d,e,f,g,h,i,j){return new C.aoF(d,i,f,e,g,j,h,null)},
zI:function zI(d,e,f,g){var _=this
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
RJ:function RJ(d,e){this.c=d
this.a=e},
KJ:function KJ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
af4:function af4(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
c9x:function c9x(d,e){this.a=d
this.b=e},
bpw:function bpw(d,e){this.a=d
this.b=e},
aZn:function aZn(){},
aZo:function aZo(){},
amg:function amg(){},
IR:function IR(){},
b1d:function b1d(d,e){this.a=d
this.b=e},
acL:function acL(){},
da0(d,e,f,g,h,i,j,k){return new C.a5Q(A.dP4(C.dPO(),i,j),d,g,h,e,A.alL(e),f,i.i("@<0>").b9(j).b9(k).i("a5Q<1,2,3>"))},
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
G=c[375]
H=c[177]
I=c[241]
K=c[150]
E=c[215]
L=c[166]
M=c[165]
N=c[251]
O=c[237]
P=c[151]
Q=c[416]
C=a.updateHolder(c[116],C)
D=c[209]
R=c[371]
S=c[385]
F=c[207]
T=c[391]
C.IM.prototype={
gaq(d){return this.c}}
C.On.prototype={
t(d){var x=null,w=A.a5(18),v=A.a5(18)
return A.fx(!1,w,!0,new A.N(B.hK,A.w(A.a([A.x(x,A.b1(this.c,$.aB,x,x,26),B.q,x,x,new A.S(B.am,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aB,A.h(this.d,x,x,x,x,B.iG,x,x)],y.p),B.u,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bKT(this,d),x,x,x,x,x,x,x)}}
C.ZT.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bxz[x]
v=new A.b6(14,14)
s.push(A.fx(!1,new A.cz(v,v,v,v),!0,new A.N(B.nT,A.at9(w,B.jH,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cAW(d,w),u,u,u,u,u,u,u))}return new A.N(D.at4,A.w(A.a([D.c9q,B.V,A.Te(1,s,4,8,8,u,B.e4,!0)],t),B.G,B.h,B.I),u)}}
C.P_.prototype={
R(){return new C.aej(new A.aJ(B.as,$.ab()),D.iu)}}
C.aej.prototype={
ag(){this.av()
this.Iq("")},
m(){var x=this.d
x.Z$=$.ab()
x.X$=0
this.a9()},
Iq(d){return this.biF(d)},
biF(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$Iq=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c_R(s))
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
return A.d(A.aWa(p,null),$async$Iq)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bo.j6(0,A.jg(A.jd(q.e)).bL(0,q.w),null)),"data"))
s.p(new C.c_S(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c_T(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c_U(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Iq,w)},
t(d){var x=this,w=null,v=A.aP(d,w,y.w).w,u=A.cx(w,B.ad,!1,w,!0,B.x,w,A.cB(),x.d,w,w,w,w,w,2,D.aFR,B.a2,!0,w,!0,w,!1,w,B.aF,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaV1(),w,!1,w,w,!1,w,!0,w,B.ap,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.az,w,B.b9,w,B.t8,w,w),t=x.r
if(t!=null)t=A.ca(A.h(t,w,w,w,w,B.mX,B.a5,w),w,w)
else t=x.f?D.bZk:M.bar(D.bZI,new C.c_W(x),x.e.length,w,w,!1)
return A.aD(new A.N(D.at2,A.w(A.a([u,B.ac,A.Y(t,1),B.aB,D.adC],y.p),B.G,B.h,B.k),w),v.a.b*0.62,w)}}
C.RI.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aP(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b3(s.c,"asset:"))return A.at9(B.f.bB(s.c,6),B.jH,120,120)
if(p==="image"||p==="gif")return A.d5(r,A.ij(A.a5(16),new A.e7(new A.aT(0,q,0,320),A.iu(s.c,new C.b0t(q),B.bk,r,new C.b0u(q),r,r),r)),B.a2,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b0v(s,d),r,r,r,r,r,r,!1,B.b4)
p=A.a5(16)
x=s.f
w=x?$.aB:B.am
v=A.a5(16)
u=A.b1(Q.Pb,x?B.t:$.aB,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.h(t,2,B.Q,r,r,A.aL(r,r,x?B.t:B.y,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fx(!1,p,!0,A.x(r,A.G(A.a([u,B.aa,new A.cP(1,B.aU,t,r),B.b8,A.b1(B.vu,x?B.t:B.a0,r,r,18)],y.p),B.u,B.h,B.I,0,r),B.q,r,new A.aT(0,q,0,1/0),new A.S(w,r,r,v,r,r,B.z),r,r,r,D.asz,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b0w(s),r,r,r,r,r,r,r)},
gaq(d){return this.e}}
C.w6.prototype={
d1(){var x=this,w=y.T,v=A.eS(x).F(A.cN($.be(),new C.bFJ(),y.D,w),w)
A.eS(x).On(new C.bFK(x))
if(v==null)return B.ad
w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.My(0,"typing:"+x.x,B.yw).bAi(new C.bFL(x,v),"typing")
w.Qf(0)
x.y=w
x.Q=A.ru(B.hJ,new C.bFM(x))
return B.ad},
al7(){var x,w=this,v=w.z
v.ed(v,new C.bFG(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c4(v,v.r,v.e,A.u(v).i("c4<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aS(w.ga2(0))||!B.e.e3(x,J.dqO(w.ga2(0))))w.sa2(0,x)},
adw(d){var x,w=this,v=w.y,u=A.eS(w).a_(0,$.be(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.c3(w.as).a<2e6)return
w.as=x
v.af9(0,"typing",A.R(["id",t,"name",d],y.N,y.z),B.Hb).cH(new C.bFP(),new C.bFQ(),y.H)},
cZ(d){var x=this.y,w=A.eS(this).a_(0,$.be(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.ji(0,0),0,!1)
x.af9(0,"typing",A.R(["id",v,"stop",!0],y.N,y.z),B.Hb).cH(new C.bFN(),new C.bFO(),y.H)}}
C.Bi.prototype={}
C.aoG.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cd(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.cP(1,B.aU,A.h(s.c,1,B.Q,r,r,B.a3,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.dV,D.PK],x))
w=A.a([A.G(w,B.u,B.h,B.k,0,r)],x)
v=s.y
if(v!=null){u=A.a5(999)
w.push(new A.N(B.qr,A.x(r,A.h(v,1,r,r,r,B.jt,r,r),B.q,r,r,new A.S(B.dB,r,r,u,r,r,B.z),r,r,r,B.Dd,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.h(v,1,B.Q,r,r,A.aL(r,r,B.a0,r,r,r,r,r,r,r,r,13,r,r,B.b6,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.G(A.a([q,B.af,A.Y(A.w(w,B.G,B.h,B.I),1)],x),B.u,B.h,B.k,0,r)
q=A.a([new A.eZ(0,B.cP,B.y.cf(0.06),B.a1U,14)],y.V)
w=A.aP(d,B.b2,y.w).w
v=new C.b0I().$3(B.qH,"Voltar",new C.b0F(d))
u=s.r
v=A.a([v,B.af,A.Y(u==null?t:A.aH(t,u,r),1)],x)
B.e.n(v,A.a([B.af,A.KG(A.x(B.H,S.PF,B.q,r,r,r,r,44,r,r,r,r,44),r,new C.b0G(s),new C.b0H(s),r,D.bQ5,"Mais op\xe7\xf5es",y.N)],x))
return A.x(r,A.w(A.a([A.G(v,B.u,B.h,B.k,0,r)],x),B.E,B.h,B.I),B.q,r,r,new A.S(B.t,r,r,B.tT,q,r,B.z),r,r,r,new A.X(20,w.r.b+20,20,14),r,r,r)},
gaq(d){return this.c}}
C.acM.prototype={
t(d){return B.a7}}
C.zI.prototype={
t(d){var x=null,w=A.aP(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.N(E.Nw,A.h(v,x,x,x,x,A.aL(x,x,C.d6f(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.h(this.c,x,x,x,x,A.aL(x,x,s?B.t:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bm,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.e7(new A.aT(0,w.a.a*0.78,0,1/0),A.x(x,A.w(o,B.G,B.h,B.I),B.q,x,x,new A.S(r,x,x,new A.cz(F.yo,F.yo,new A.b6(q,q),new A.b6(p,p)),x,x,B.z),x,x,x,new A.X(14,t,14,10),x,x,x),x)}}
C.aoF.prototype={
aiT(d){if(!P.GY(this.c.a.a)){d.O(y.q).f.a3(D.c_G)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.aH(A.x(B.H,I.vD,B.q,t,t,B.fg,t,44,t,t,t,t,44),u.e,t),B.aa],s))
x=A.a5(24)
w=A.b_(B.y,1.5)
r.push(A.Y(A.x(B.bj,A.cx(t,B.ad,!1,t,!0,B.x,t,A.cB(),u.c,t,t,t,t,t,2,A.jm(t,B.aN,t,B.Z,t,t,t,t,!0,B.aN,t,t,t,t,t,t,!1,t,t,t,t,B.aN,t,t,t,t,t,t,t,t,B.ln,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a2,!0,t,!0,t,!1,t,B.aF,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b0y(u,d),t,!1,t,t,!1,t,!0,t,B.ap,t,t,t,t,t,t,t,t,t,t,t,B.dF,!0,B.az,t,B.b9,t,B.aab,t,t),B.q,t,t,new A.S(B.t,t,w,x,t,t,B.z),t,48,t,B.ce,t,t,t),1))
r.push(B.aa)
r.push(A.br(t,!0,t,A.aH(A.x(B.H,D.aEk,B.q,t,t,B.fg,t,44,t,t,t,t,44),new C.b0z(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.ab,t))
v=A.G(r,B.u,B.h,B.k,0,t)
r=A.a([new A.eZ(0,B.cP,B.y.cf(0.12),B.l3,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aD(A.KZ(B.x,new C.b0A(u),w,t,B.ia,B.bK,new C.b0B()),34,t),B.ac],s))
x.push(v)
return A.x(t,A.bG(!0,new A.N(B.eX,A.w(x,B.E,B.h,B.I),t),t,D.as4,!1),B.q,t,t,new A.S(B.t,t,t,B.pJ,r,t,B.z),t,t,t,t,t,t,t)}}
C.RJ.prototype={
t(d){var x=null,w=this.c
return A.anj(B.fC,w==null?D.bYK:new A.N(D.at6,A.ca(A.h(w,x,x,x,x,B.kl,x,x),x,x),x),B.c4,B.aS)}}
C.KJ.prototype={
R(){return new C.af4()}}
C.af4.prototype={
ag(){var x,w=this
w.av()
x=w.a
w.e=x.d
x.c.al(0,w.ga1Y())},
bl(d){var x,w,v=this
v.bE(d)
x=d.c
if(x!==v.a.c){w=v.ga1Y()
x.a1(0,w)
v.a.c.al(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.a1(0,this.ga1Y())
this.a9()},
aV4(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbA(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.c9x(w,x))},
b7L(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aP(x,null,y.w).w
w=this.a
if(x.ax)w.c.fW(0)
else w.c.hQ(0,B.em,T.CO)},
t(d){var x,w,v,u=this,t=null,s=B.j.ah(u.a.d-u.e,0,99),r=y.p,q=A.a([A.iI(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.x(B.H,D.aEe,B.q,t,t,D.agr,t,44,t,t,t,t,44)],r)
if(x){x=A.a5(10)
v=A.b_(B.y,2)
r.push(A.cb(t,A.x(B.H,A.h(""+s,t,t,t,t,B.iG,t,t),B.q,t,B.ky,new A.S(B.t,t,v,x,t,t,B.z),t,20,t,O.Da,t,t,t),t,t,t,-6,-6,t))}q.push(A.cb(16,A.br(t,!0,t,A.aH(A.bH(B.at,r,B.q,B.ay,t),u.gb7K(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.ab,t),t,t,t,20,t,t))}return A.bH(B.at,q,B.x,B.ay,t)}}
C.bpw.prototype={
J(){return"PopupMenuPosition."+this.b}}
C.aZn.prototype={
$1(d){return A.n5(d,null,!0,null,null,y.S,y.z)},
gXK(d){return D.ahh},
azj(d,e,f,g,h){return this.gXK(this).$3$1(e,f,g,h)}}
C.aZo.prototype={
$3$1(d,e,f,g){return C.da0(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.amg.prototype={}
C.IR.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b1d(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.acL.prototype={}
C.a5Q.prototype={}
var z=a.updateTypes(["~()","ZT(M)","P_(M)","E<~>(c)","t<c>()","w6(c)","y_<0^,1^>(0^(){$allTransitiveDependencies!z<hd>?,argument!P?,dependencies!z<hd>?,from!kP?,isAutoDispose!B,name!c?,retry!bw?(v,P)?})<fz<1^>,P?>"])
C.cQj.prototype={
$1(d){var x=null,w=y.p
return new A.N(D.atE,A.w(A.a([A.G(A.a([new C.On(B.ir,"Foto","photo",x),new C.On(D.aCI,"Ficheiro","file",x),new C.On(N.jY,"Sticker","sticker",x),new C.On(D.aCA,"GIF","gif",x)],w),B.u,B.a13,B.k,0,x)],w),B.u,B.h,B.I),x)},
$S:62}
C.cQk.prototype={
$1(d){return D.cr2},
$S:z+1}
C.cQl.prototype={
$1(d){return D.com},
$S:z+2}
C.bKT.prototype={
$0(){return A.an(this.b,!1).an(this.a.e)},
$S:0}
C.cAW.prototype={
$0(){return A.an(this.a,!1).an(this.b)},
$S:0}
C.c_R.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c_S.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bg(this.b,y.P),v=A.u(w),w=new A.af(w,w.gA(w),v.i("af<U.E>")),u=y.f,v=v.i("U.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bf(s,new A.T(A.Z(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.Z(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c_T.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c_U.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c_W.prototype={
$2(d,e){var x=null,w=this.a
return A.fx(!1,x,!0,A.ij(A.a5(10),A.iu(w.e[e].a,x,B.bk,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c_V(w,d,e),x,x,x,x,x,x,x)},
$S:1353}
C.c_V.prototype={
$0(){return A.an(this.b,!1).an(this.a.e[this.c].b)},
$S:0}
C.b0v.prototype={
$0(){var x=y.H
return A.an(this.b,!1).fj(A.ty(new C.b0s(this.a),null,x),x)},
$S:0}
C.b0s.prototype={
$1(d){var x=null
return A.kv(A.cYy(B.ao,x,B.t,x),B.ao,A.ca(H.cZO(B.Z,A.lM(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1354}
C.b0u.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1355}
C.b0t.prototype={
$3(d,e,f){var x=null
return A.x(x,D.aEu,B.q,B.am,x,x,x,120,x,x,x,x,this.a)},
$S:46}
C.b0w.prototype={
$0(){return A.rJ(A.dr(this.a.c,0,null),B.kW,null)},
$S:0}
C.bFJ.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bFK.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aL(0)
x=w.y
w.y=null
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yg(x).cH(new C.bFH(),new C.bFI(),y.H)}},
$S:0}
C.bFH.prototype={
$1(d){},
$S:118}
C.bFI.prototype={
$1(d){},
$S:14}
C.bFL.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.dZ(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.y(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.y(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.M(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.T(v,new A.aa(Date.now(),0,!1).dL(5e6)))}u.al7()},
$S:234}
C.bFM.prototype={
$1(d){return this.a.al7()},
$S:64}
C.bFG.prototype={
$2(d,e){return e.b.eV(this.a)},
$S:1356}
C.bFP.prototype={
$1(d){},
$S:262}
C.bFQ.prototype={
$1(d){},
$S:14}
C.bFN.prototype={
$1(d){},
$S:262}
C.bFO.prototype={
$1(d){},
$S:14}
C.cWV.prototype={
$1(d){return B.e.gI(d.split(" "))},
$S:23}
C.cWe.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.h(t.length===0?"Anexo":t,2,B.Q,r,r,B.IR,r,r)
s=u.d
s=s==null?r:A.h(s,r,r,r,r,r,r,r)
p.push(A.jK(!1,B.Z,r,r,!0,r,r,r,!0,r,D.aEd,r,r,r,r,new C.cWd(d,u),!1,r,r,r,r,r,s,r,t,r,E.PB,r))}return A.bG(!0,new A.N(D.at5,A.w(A.a([D.cca,B.aw,D.cdd,B.M,new A.cP(1,B.aU,A.db(p,r,r,r,!1,!0),r)],q),B.G,B.h,B.I),r),r,B.Z,!0)},
$S:29}
C.cWd.prototype={
$0(){return A.an(this.a,!1).an(this.b)},
$S:0}
C.b0I.prototype={
$3(d,e,f){var x=null
return A.l0(A.aH(A.x(B.H,d,B.q,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1357}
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
r.push(A.bpv(A.h(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bPY)
return r},
$S:66}
C.b0y.prototype={
$1(d){return this.a.aiT(this.b)},
$S:3}
C.b0z.prototype={
$0(){return this.a.aiT(this.b)},
$S:0}
C.b0B.prototype={
$2(d,e){return B.aa},
$S:85}
C.b0A.prototype={
$2(d,e){var x=null,w=this.a,v=A.a5(17),u=A.b_(B.y,1.5)
return A.aH(A.x(B.H,A.h(w.w[e],x,x,x,x,B.dG,x,x),B.q,x,x,new A.S(B.t,x,u,v,x,x,B.z),x,34,x,B.ct,x,x,x),new C.b0x(w,e),x)},
$S:192}
C.b0x.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.c9x.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b1d.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("IR.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.aej.prototype,"gaV1","Iq",3)
w(C,"dQM","dDg",5)
v(C.w6.prototype,"giH","d1",4)
var t
v(t=C.af4.prototype,"ga1Y","aV4",0)
v(t,"gb7K","b7L",0)
u(C,"dPO",1,function(){return{$allTransitiveDependencies:B.cI,argument:B.cI,dependencies:B.cI,from:B.cI,isAutoDispose:B.cI,name:B.cI,retry:B.cI}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bkh",function(d,e,f,g,h,i,j,k){return C.bkh(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bkh(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bkh(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.P,[C.IM,C.Bi,C.aZn,C.aZo,C.amg])
w(A.bE,[C.cQj,C.cQk,C.cQl,C.b0s,C.b0u,C.b0t,C.bFJ,C.bFH,C.bFI,C.bFL,C.bFM,C.bFP,C.bFQ,C.bFN,C.bFO,C.cWV,C.cWe,C.b0I,C.b0H,C.b0G,C.b0y])
w(A.H,[C.On,C.ZT,C.RI,C.aoG,C.acM,C.zI,C.aoF,C.RJ])
w(A.bY,[C.bKT,C.cAW,C.c_R,C.c_S,C.c_T,C.c_U,C.c_V,C.b0v,C.b0w,C.bFK,C.cWd,C.b0F,C.b0z,C.b0x,C.c9x,C.b1d])
w(A.J,[C.P_,C.KJ])
w(A.a2,[C.aej,C.af4])
w(A.cS,[C.c_W,C.bFG,C.b0B,C.b0A])
v(C.w6,A.fz)
v(C.bpw,A.ft)
v(C.acL,A.kP)
v(C.IR,C.acL)
v(C.a5Q,C.IR)
x(C.acL,C.amg)})()
A.bI(b.typeUniverse,JSON.parse('{"ZT":{"H":[],"e":[],"f":[]},"P_":{"J":[],"e":[],"f":[]},"On":{"H":[],"e":[],"f":[]},"aej":{"a2":["P_"]},"RI":{"H":[],"e":[],"f":[]},"w6":{"fz":["t<c>"]},"aoG":{"H":[],"e":[],"f":[]},"acM":{"H":[],"e":[],"f":[]},"KJ":{"J":[],"e":[],"f":[]},"zI":{"H":[],"e":[],"f":[]},"aoF":{"H":[],"e":[],"f":[]},"RJ":{"H":[],"e":[],"f":[]},"af4":{"a2":["KJ"]},"IR":{"kP":[],"hd":[],"Hk":[],"lR":[]},"a5Q":{"IR":["1","2","2","3","2","y_<1,2>"],"kP":[],"hd":[],"Hk":[],"lR":[],"IR.0":"1"}}'))
A.ajO(b.typeUniverse,JSON.parse('{"amg":5,"acL":6}'))
var y=(function rtii(){var x=A.D
return{D:x("cJ"),E:x("ce"),V:x("r<eZ>"),X:x("r<pG<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dL"),S:x("fz<@>"),F:x("+(c,aa)"),C:x("Bi"),N:x("c"),q:x("dl"),z:x("@"),r:x("v"),B:x("IM?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ccK=new A.C("Powered by GIPHY",null,G.IP,null,null,null,null,null,null,null)
D.adC=new A.dn(B.e6,null,null,D.ccK,null)
D.agr=new A.S(B.y,null,null,null,B.j8,null,B.aq)
D.KZ=new C.aZn()
D.ahh=new C.aZo()
D.as4=new A.X(0,0,0,24)
D.asz=new A.X(12,10,14,10)
D.at2=new A.X(16,16,16,12)
D.at4=new A.X(16,16,16,24)
D.at5=new A.X(16,16,16,8)
D.at6=new A.X(16,2,16,8)
D.atE=new A.X(20,18,20,24)
D.auJ=new A.X(8,12,8,12)
D.aCA=new A.b3(57404,"HeroiconsSolid",null,!1)
D.aCI=new A.b3(57436,"HeroiconsSolid",null,!1)
D.aEd=new A.b0(B.ep,null,B.a0,null,null,null)
D.aCp=new A.b3(57347,"HeroiconsSolid",null,!1)
D.aEe=new A.b0(D.aCp,20,B.t,null,null,null)
D.aEk=new A.b0(B.mj,20,B.t,null,null,null)
D.aEu=new A.b0(B.ir,null,B.a0,null,null,null)
D.PK=new A.b0(B.hP,18,B.W,null,"Verificado",null)
D.aDf=new A.b0(B.vy,null,null,null,null,null)
D.aFR=new A.dK(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aDf,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bxz=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bzV=x([],A.D("r<ddK>"))
D.bzZ=x([],A.D("r<+(c,~())>"))
D.iu=x([],y.L)
D.amK=new A.a0(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.B)
D.any=new A.a0(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.B)
D.aoC=new A.a0(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.B)
D.ana=new A.a0(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.B)
D.bEf=x([D.amK,B.dO,D.any,D.aoC,D.ana],A.D("r<a0>"))
D.bPY=new A.jN("report",!0,R.abl,null,A.D("jN<c>"))
D.bQ5=new C.bpw(1,"under")
D.cnr=new C.acM(null)
D.bQ9=new A.eI(null,0,0,null,null,null,D.cnr,null)
D.bYK=new A.bL(1/0,null,null,null)
D.bZk=new L.Bz(12,3,null)
D.bZI=new A.BC(3,6,6,1,null)
D.ccs=new A.C("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.c_G=new A.bK(D.ccs,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.ce9=new A.C("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.c_L=new A.bK(D.ce9,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.cba=new A.C("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.c07=new A.bK(D.cba,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c9q=new A.C("Stickers",null,B.a3,null,null,null,null,null,null,null)
D.cca=new A.C("Que mensagem queres denunciar?",null,B.fZ,null,null,null,null,null,null,null)
D.cdd=new A.C("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.K,null,null,null,null,null,null,null)
D.com=new C.P_(null)
D.cr2=new C.ZT(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e3P","D1",()=>D.KZ.azj(0,C.dQM(),A.D("w6"),A.D("t<c>"),y.N))})()};
(a=>{a["z8WAZrCIkWOnLfHqXZbmrsxTJXA="]=a.current})($__dart_deferred_initializers__);