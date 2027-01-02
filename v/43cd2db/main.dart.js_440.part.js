((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,Q,C={
dPx(){var x,w=$.Iv(),v=J.nU(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aP(B.k.hK(w.on(256),16),2,"0")
return B.e.h9(v)},
aX4(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aX4=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.Q()
q=r.b
q===$&&A.b()
q=q.gbo().e.a
u=(q==null?null:q.r).a
t=B.f.v(e,".")?B.e.ga6(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dPx()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.S("chat-attachments")
x=3
return A.d(q.yt(s,d,new A.pw("3600",!1,f)),$async$aX4)
case 3:r=r.b.ay
r===$&&A.b()
v=r.S("chat-attachments").yK(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aX4,w)},
dkQ(d){var x,w=B.e.ga6(d.split(".")).toLowerCase()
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
rS(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$rS=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bM(null,new C.cTZ(),!1,d,!0,!1,null,l),$async$rS)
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
return A.d(new A.mk().aCQ(85,2048,B.fB),$async$rS)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.jN(),$async$rS)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fj(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aX4(t,s,C.dkQ(s)),$async$rS)
case 12:v=new j.J5(f,r,s)
x=1
break
case 7:x=13
return A.d($.dpB().y9(D.bAr,null,null),$async$rS)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.jN(),$async$rS)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a3(D.c0C)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.bS(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbvX(p))
if(B.f.fj(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aX4(t,l,C.dkQ(l)),$async$rS)
case 15:v=new j.J5(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bM(null,new C.cU_(),!1,d,!0,!1,null,l),$async$rS)
case 16:n=f
v=n==null?null:new C.J5("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bM(null,new C.cU0(),!1,d,!0,!0,null,l),$async$rS)
case 17:m=f
v=m==null?null:new C.J5(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rS,w)},
J5:function J5(d,e,f){this.a=d
this.b=e
this.c=f},
cTZ:function cTZ(){},
cU_:function cU_(){},
cU0:function cU0(){},
OE:function OE(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bLU:function bLU(d,e){this.a=d
this.b=e},
a_q:function a_q(d){this.a=d},
cDI:function cDI(d,e){this.a=d
this.b=e},
Ph:function Ph(d){this.a=d},
af5:function af5(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c12:function c12(d){this.a=d},
c13:function c13(d,e){this.a=d
this.b=e},
c14:function c14(d){this.a=d},
c15:function c15(d){this.a=d},
c17:function c17(d){this.a=d},
c16:function c16(d,e,f){this.a=d
this.b=e
this.c=f},
S8:function S8(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b1Z:function b1Z(d,e){this.a=d
this.b=e},
b1W:function b1W(d){this.a=d},
b1Y:function b1Y(d){this.a=d},
b1X:function b1X(d){this.a=d},
b2_:function b2_(d){this.a=d},
dHu(d){return new C.wj(d,A.H(y.N,y.F),new A.aa(A.jk(0,0),0,!1))},
d7o(d){var x,w=J.a7(d)
if(w.gY(d))return null
x=w.dt(d,new C.d_M(),y.N).bz(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
wj:function wj(d,e,f){var _=this
_.x=d
_.y=null
_.z=e
_.Q=null
_.as=f
_.b=null},
bGL:function bGL(){},
bGM:function bGM(d){this.a=d},
bGJ:function bGJ(){},
bGK:function bGK(){},
bGN:function bGN(d,e){this.a=d
this.b=e},
bGO:function bGO(d){this.a=d},
bGI:function bGI(d){this.a=d},
bGR:function bGR(){},
bGS:function bGS(){},
bGP:function bGP(){},
bGQ:function bGQ(){},
d_M:function d_M(){},
a0w(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a0w=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a3(D.c10)
x=1
break}x=3
return A.d(A.bM(null,new C.d_3(A.cJ(h,0,A.d9(12,"count",y.r),A.a8(h).c).bz(0)),!1,d,!0,!0,null,y.C),$async$a0w)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.wQ(d,e,f,u.c,u.d,g,t),$async$a0w)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a0w,w)},
Bz:function Bz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d_3:function d_3(d){this.a=d},
d_2:function d_2(d,e){this.a=d
this.b=e},
d1M(d,e,f,g,h,i,j,k,l){return new C.apN(g,d,k,h,i,e,j,l,f,null)},
apN:function apN(d,e,f,g,h,i,j,k,l,m){var _=this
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
b2b:function b2b(){},
b28:function b28(d){this.a=d},
b2a:function b2a(d){this.a=d},
b29:function b29(d){this.a=d},
cMJ(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.af)
v=new A.b3(16,16)
u=d[x]
w.push(new A.bt(1,B.ak,A.x(t,A.w(A.a([A.f(u.a,1,B.N,t,t,B.bY,t,t),B.aB,A.f(u.b,t,t,t,t,B.by,B.a4,t)],s),B.t,B.h,B.j),B.p,t,t,new A.R(B.ah,t,t,new A.cq(v,v,v,v),t,t,B.z),t,t,t,D.av2,t,t,t),t))
B.e.n(r,w)}return A.G(r,B.t,B.h,B.j,0,t)},
amn(d,e,f){var x,w=null
if(f){x=A.hm(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.ag,B.b9,w,w,B.d2,w)
x=new A.ap(A.hA(A.f(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.cc(B.R,w,w,B.u,w,w,B.ag,w,w,B.d2)
x=new A.ap(A.bH(A.f(d,w,w,w,w,w,w,w),e,x),w)}return A.aB(x,52,w)},
d6k(d,e,f,g){var x=null,w=y.p,v=A.a([new A.cX(1,B.b1,A.f(d,x,x,x,x,B.bY,B.a4,x),x)],w)
if(g)B.e.n(v,A.a([B.d_,D.Q1],w))
v=A.a([new A.cd(d,76,e,!1,!0,x),B.ax,A.G(v,B.t,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aB,A.f(f,x,x,x,x,B.J,B.a4,x)],w))
return A.bz(B.ao,A.a([new A.N(B.j6,A.c2(A.w(v,B.t,B.h,B.j),x,x),x),D.bQF],w),B.x,B.ay,x)},
cMq(d,e){var x,w,v=null,u=A.aO(d,B.dD,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a_)
w.push(e[x])
B.e.n(s,w)}return A.bK(!0,new A.e6(new A.aU(0,1/0,0,u.a.b*0.9),A.dX(A.w(s,B.C,B.h,B.j),B.x,v,B.aq,v,B.aw),v),v,B.a2,!1)},
adv:function adv(d){this.a=d},
daf(d){var x,w,v,u
for(x=new A.cg(d),w=y.E,x=new A.ab(x,x.gA(0),w.i("ab<X.E>")),w=w.i("X.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bEM[B.k.aD(v,5)]},
d1L(d,e,f,g,h,i,j){return new C.apM(d,i,f,e,g,j,h,null)},
zV:function zV(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
apM:function apM(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b21:function b21(d,e){this.a=d
this.b=e},
b22:function b22(d,e){this.a=d
this.b=e},
b24:function b24(){},
b23:function b23(d){this.a=d},
b20:function b20(d,e){this.a=d
this.b=e},
S9:function S9(d,e){this.c=d
this.a=e},
L1:function L1(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
afY:function afY(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
cbj:function cbj(d,e){this.a=d
this.b=e},
bqt:function bqt(d,e){this.a=d
this.b=e},
b_R:function b_R(){},
b_S:function b_S(){},
ann:function ann(){},
J9:function J9(){},
b2H:function b2H(d,e){this.a=d
this.b=e},
adu:function adu(){},
ddY(d,e,f,g,h,i,j,k){return new C.a6s(A.dTv(C.dUf(),i,j),d,g,h,e,A.amO(e),f,i.i("@<0>").ba(j).ba(k).i("a6s<1,2,3>"))},
blM(d,e,f,g,h,i,j,k,l,m){return new A.yf(d,h,f,j,k,g,e,i,l.i("@<0>").ba(m).i("yf<1,2>"))},
a6s:function a6s(d,e,f,g,h,i,j,k){var _=this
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
H=c[185]
I=c[253]
K=c[157]
E=c[225]
L=c[174]
M=c[173]
N=c[261]
O=c[249]
P=c[158]
Q=c[432]
C=a.updateHolder(c[119],C)
D=c[218]
R=c[383]
S=c[398]
F=c[216]
T=c[403]
C.J5.prototype={
gaq(d){return this.c}}
C.OE.prototype={
t(d){var x=null,w=A.a4(18),v=A.a4(18)
return A.fx(!1,w,!0,new A.N(B.ho,A.w(A.a([A.x(x,A.b2(this.c,$.aI,x,x,26),B.p,x,x,new A.R(B.ah,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.ax,A.f(this.d,x,x,x,x,B.ie,x,x)],y.p),B.t,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bLU(this,d),x,x,x,x,x,x,x)}}
C.a_q.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.by_[x]
v=new A.b3(14,14)
s.push(A.fx(!1,new A.cq(v,v,v,v),!0,new A.N(B.o0,A.aud(w,B.jK,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cDI(d,w),u,u,u,u,u,u,u))}return new A.N(D.atp,A.w(A.a([D.cay,B.V,A.TG(1,s,4,8,8,u,B.eb,!0)],t),B.G,B.h,B.I),u)}}
C.Ph.prototype={
P(){return new C.af5(new A.aM(B.av,$.ac()),D.iC)}}
C.af5.prototype={
af(){this.ar()
this.IB("")},
m(){var x=this.d
x.a0$=$.ac()
x.X$=0
this.a8()},
IB(d){return this.bjd(d)},
bjd(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$IB=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c12(s))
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
p=A.akV("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aXx(p,null),$async$IB)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bm.iI(0,A.ji(A.jf(q.e)).bL(0,q.w),null)),"data"))
s.p(new C.c13(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c14(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c15(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$IB,w)},
t(d){var x=this,w=null,v=A.aO(d,w,y.w).w,u=A.cu(w,B.a7,!1,w,!0,B.x,w,A.cz(),x.d,w,w,w,w,w,2,D.aG7,B.a1,!0,w,!0,w,!1,w,B.aF,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaVv(),w,!1,w,w,!1,w,!0,w,B.aq,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.az,w,B.b8,w,B.tp,w,w),t=x.r
if(t!=null)t=A.c2(A.f(t,w,w,w,w,B.n5,B.a4,w),w,w)
else t=x.f?D.c_9:M.bbV(D.c_x,new C.c17(x),x.e.length,w,w,!1)
return A.aB(new A.N(D.atn,A.w(A.a([u,B.ae,A.W(t,1),B.ax,D.adU],y.p),B.G,B.h,B.j),w),v.a.b*0.62,w)}}
C.S8.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aO(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b_(s.c,"asset:"))return A.aud(B.f.bC(s.c,6),B.jK,120,120)
if(p==="image"||p==="gif")return A.d_(r,A.hU(A.a4(16),new A.e6(new A.aU(0,q,0,320),A.hr(s.c,new C.b1X(q),B.bf,r,new C.b1Y(q),r,r),r)),B.a1,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b1Z(s,d),r,r,r,r,r,r,!1,B.aX)
p=A.a4(16)
x=s.f
w=x?$.aI:B.ah
v=A.a4(16)
u=A.b2(Q.Pt,x?B.u:$.aI,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.f(t,2,B.N,r,r,A.aJ(r,r,x?B.u:B.y,r,r,r,r,r,r,r,r,13,r,r,B.D,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fx(!1,p,!0,A.x(r,A.G(A.a([u,B.aa,new A.cX(1,B.b1,t,r),B.be,A.b2(B.vP,x?B.u:B.Z,r,r,18)],y.p),B.t,B.h,B.I,0,r),B.p,r,new A.aU(0,q,0,1/0),new A.R(w,r,r,v,r,r,B.z),r,r,r,D.asV,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b2_(s),r,r,r,r,r,r,r)},
gaq(d){return this.e}}
C.wj.prototype={
cT(){var x=this,w=y.T,v=A.eW(x).F(A.cC($.b8(),new C.bGL(),y.D,w),w)
A.eW(x).OA(new C.bGM(x))
if(v==null)return B.a7
w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.MM(0,"typing:"+x.x,B.yS).bAS(new C.bGN(x,v),"typing")
w.Qt(0)
x.y=w
x.Q=A.q8(B.hV,new C.bGO(x))
return B.a7},
alq(){var x,w=this,v=w.z
v.e8(v,new C.bGI(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c6(v,v.r,v.e,A.v(v).i("c6<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aS(w.ga2(0))||!B.e.dY(x,J.dv1(w.ga2(0))))w.sa2(0,x)},
adM(d){var x,w=this,v=w.y,u=A.eW(w).a_(0,$.b8(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.cf(w.as).a<2e6)return
w.as=x
v.afq(0,"typing",A.S(["id",t,"name",d],y.N,y.z),B.Hu).cK(new C.bGR(),new C.bGS(),y.H)},
d_(d){var x=this.y,w=A.eW(this).a_(0,$.b8(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.jk(0,0),0,!1)
x.afq(0,"typing",A.S(["id",v,"stop",!0],y.N,y.z),B.Hu).cK(new C.bGP(),new C.bGQ(),y.H)}}
C.Bz.prototype={}
C.apN.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cd(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.cX(1,B.b1,A.f(s.c,1,B.N,r,r,B.a3,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.d_,D.Q1],x))
w=A.a([A.G(w,B.t,B.h,B.j,0,r)],x)
v=s.y
if(v!=null){u=A.a4(999)
w.push(new A.N(B.qI,A.x(r,A.f(v,1,r,r,r,B.jz,r,r),B.p,r,r,new A.R(B.dO,r,r,u,r,r,B.z),r,r,r,B.Ds,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.f(v,1,B.N,r,r,A.aJ(r,r,B.Z,r,r,r,r,r,r,r,r,13,r,r,B.b7,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.G(A.a([q,B.a6,A.W(A.w(w,B.G,B.h,B.I),1)],x),B.t,B.h,B.j,0,r)
q=A.a([new A.f_(0,B.cT,B.y.ck(0.06),B.a2c,14)],y.V)
w=A.aO(d,B.aU,y.w).w
v=new C.b2b().$3(B.ox,"Voltar",new C.b28(d))
u=s.r
v=A.a([v,B.a6,A.W(u==null?t:A.az(t,u,r),1)],x)
B.e.n(v,A.a([B.a6,A.KZ(A.x(B.H,S.PX,B.p,r,r,r,r,44,r,r,r,r,44),r,new C.b29(s),new C.b2a(s),r,D.bQC,"Mais op\xe7\xf5es",y.N)],x))
return A.x(r,A.w(A.a([A.G(v,B.t,B.h,B.j,0,r)],x),B.C,B.h,B.I),B.p,r,r,new A.R(B.u,r,r,B.ua,q,r,B.z),r,r,r,new A.Y(20,w.r.b+20,20,14),r,r,r)},
gaq(d){return this.c}}
C.adv.prototype={
t(d){return B.a8}}
C.zV.prototype={
t(d){var x=null,w=A.aO(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.u,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.N(E.NT,A.f(v,x,x,x,x,A.aJ(x,x,C.daf(v),x,x,x,x,x,x,x,x,12,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.f(this.c,x,x,x,x,A.aJ(x,x,s?B.u:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bp,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.e6(new A.aU(0,w.a.a*0.78,0,1/0),A.x(x,A.w(o,B.G,B.h,B.I),B.p,x,x,new A.R(r,x,x,new A.cq(F.yK,F.yK,new A.b3(q,q),new A.b3(p,p)),x,x,B.z),x,x,x,new A.Y(14,t,14,10),x,x,x),x)}}
C.apM.prototype={
aj8(d){if(!P.Hg(this.c.a.a)){d.O(y.q).f.a3(D.c0x)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.az(A.x(B.H,I.vY,B.p,t,t,B.fu,t,44,t,t,t,t,44),u.e,t),B.aa],s))
x=A.a4(24)
w=A.aX(B.y,1.5)
r.push(A.W(A.x(B.bc,A.cu(t,B.a7,!1,t,!0,B.x,t,A.cz(),u.c,t,t,t,t,t,2,A.jn(t,B.aJ,t,B.a2,t,t,t,t,!0,B.aJ,t,t,t,t,t,t,!1,t,t,t,t,B.aJ,t,t,t,t,t,t,t,t,B.lz,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a1,!0,t,!0,t,!1,t,B.aF,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b21(u,d),t,!1,t,t,!1,t,!0,t,B.aq,t,t,t,t,t,t,t,t,t,t,t,B.dH,!0,B.az,t,B.b8,t,B.aav,t,t),B.p,t,t,new A.R(B.u,t,w,x,t,t,B.z),t,48,t,B.cg,t,t,t),1))
r.push(B.aa)
r.push(A.bs(t,!0,t,A.az(A.x(B.H,D.aEC,B.p,t,t,B.fu,t,44,t,t,t,t,44),new C.b22(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a9,t))
v=A.G(r,B.t,B.h,B.j,0,t)
r=A.a([new A.f_(0,B.cT,B.y.ck(0.12),B.ld,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aB(A.Lh(B.x,new C.b23(u),w,t,B.im,B.bB,new C.b24()),34,t),B.ae],s))
x.push(v)
return A.x(t,A.bK(!0,new A.N(B.fS,A.w(x,B.C,B.h,B.I),t),t,D.asn,!1),B.p,t,t,new A.R(B.u,t,t,B.pW,r,t,B.z),t,t,t,t,t,t,t)}}
C.S9.prototype={
t(d){var x=null,w=this.c
return A.aoq(B.fq,w==null?D.bZs:new A.N(D.atr,A.c2(A.f(w,x,x,x,x,B.kr,x,x),x,x),x),B.c7,B.aS)}}
C.L1.prototype={
P(){return new C.afY()}}
C.afY.prototype={
af(){var x,w=this
w.ar()
x=w.a
w.e=x.d
x.c.am(0,w.ga2d())},
bk(d){var x,w,v=this
v.bD(d)
x=d.c
if(x!==v.a.c){w=v.ga2d()
x.a1(0,w)
v.a.c.am(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.a1(0,this.ga2d())
this.a8()},
aVy(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbA(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.cbj(w,x))},
b8f(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aO(x,null,y.w).w
w=this.a
if(x.ax)w.c.fX(0)
else w.c.hR(0,B.ev,T.D3)},
t(d){var x,w,v,u=this,t=null,s=B.k.ad(u.a.d-u.e,0,99),r=y.p,q=A.a([A.iG(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.x(B.H,D.aEw,B.p,t,t,D.agS,t,44,t,t,t,t,44)],r)
if(x){x=A.a4(10)
v=A.aX(B.y,2)
r.push(A.c8(t,A.x(B.H,A.f(""+s,t,t,t,t,B.ie,t,t),B.p,t,B.lT,new A.R(B.u,t,v,x,t,t,B.z),t,20,t,O.Dp,t,t,t),t,t,t,-6,-6,t))}q.push(A.c8(16,A.bs(t,!0,t,A.az(A.bz(B.ao,r,B.p,B.ay,t),u.gb8e(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a9,t),t,t,t,20,t,t))}return A.bz(B.ao,q,B.x,B.ay,t)}}
C.bqt.prototype={
J(){return"PopupMenuPosition."+this.b}}
C.b_R.prototype={
$1(d){return A.lY(d,null,!0,null,null,y.S,y.z)},
gY0(d){return D.ahJ},
azC(d,e,f,g,h){return this.gY0(this).$3$1(e,f,g,h)}}
C.b_S.prototype={
$3$1(d,e,f,g){return C.ddY(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.ann.prototype={}
C.J9.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b2H(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.adu.prototype={}
C.a6s.prototype={}
var z=a.updateTypes(["~()","a_q(K)","Ph(K)","E<~>(c)","t<c>()","wj(c)","yf<0^,1^>(0^(){$allTransitiveDependencies!z<hc>?,argument!P?,dependencies!z<hc>?,from!kT?,isAutoDispose!B,name!c?,retry!bp?(u,P)?})<fg<1^>,P?>"])
C.cTZ.prototype={
$1(d){var x=null,w=y.p
return new A.N(D.atY,A.w(A.a([A.G(A.a([new C.OE(B.i0,"Foto","photo",x),new C.OE(D.aCX,"Ficheiro","file",x),new C.OE(N.k2,"Sticker","sticker",x),new C.OE(D.aCQ,"GIF","gif",x)],w),B.t,B.a1n,B.j,0,x)],w),B.t,B.h,B.I),x)},
$S:49}
C.cU_.prototype={
$1(d){return D.csT},
$S:z+1}
C.cU0.prototype={
$1(d){return D.cq5},
$S:z+2}
C.bLU.prototype={
$0(){return A.ao(this.b,!1).an(this.a.e)},
$S:0}
C.cDI.prototype={
$0(){return A.ao(this.a,!1).an(this.b)},
$S:0}
C.c12.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c13.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bf(this.b,y.P),v=A.v(w),w=new A.ab(w,w.gA(w),v.i("ab<X.E>")),u=y.f,v=v.i("X.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bc(s,new A.T(A.a_(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.a_(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c14.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c15.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c17.prototype={
$2(d,e){var x=null,w=this.a
return A.fx(!1,x,!0,A.hU(A.a4(10),A.hr(w.e[e].a,x,B.bf,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c16(w,d,e),x,x,x,x,x,x,x)},
$S:1371}
C.c16.prototype={
$0(){return A.ao(this.b,!1).an(this.a.e[this.c].b)},
$S:0}
C.b1Z.prototype={
$0(){var x=y.H
return A.ao(this.b,!1).f9(A.tF(new C.b1W(this.a),null,x),x)},
$S:0}
C.b1W.prototype={
$1(d){var x=null
return A.kA(A.d1u(B.as,x,B.u,x),B.as,A.c2(H.d2K(B.a2,A.kW(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1372}
C.b1Y.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1373}
C.b1X.prototype={
$3(d,e,f){var x=null
return A.x(x,D.aEM,B.p,B.ah,x,x,x,120,x,x,x,x,this.a)},
$S:47}
C.b2_.prototype={
$0(){return A.qo(A.dn(this.a.c,0,null),B.k8,null)},
$S:0}
C.bGL.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bGM.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aL(0)
x=w.y
w.y=null
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yg(x).cK(new C.bGJ(),new C.bGK(),y.H)}},
$S:0}
C.bGJ.prototype={
$1(d){},
$S:117}
C.bGK.prototype={
$1(d){},
$S:14}
C.bGN.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.e2(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.y(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.y(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.p(t.h(0,"stop"),!0))w.M(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.T(v,new A.aa(Date.now(),0,!1).dj(5e6)))}u.alq()},
$S:288}
C.bGO.prototype={
$1(d){return this.a.alq()},
$S:53}
C.bGI.prototype={
$2(d,e){return e.b.eu(this.a)},
$S:1374}
C.bGR.prototype={
$1(d){},
$S:255}
C.bGS.prototype={
$1(d){},
$S:14}
C.bGP.prototype={
$1(d){},
$S:255}
C.bGQ.prototype={
$1(d){},
$S:14}
C.d_M.prototype={
$1(d){return B.e.gI(d.split(" "))},
$S:21}
C.d_3.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.f(t.length===0?"Anexo":t,2,B.N,r,r,B.J9,r,r)
s=u.d
s=s==null?r:A.f(s,r,r,r,r,r,r,r)
p.push(A.jN(!1,B.a2,r,r,!0,r,r,r,!0,r,D.aEv,r,r,r,r,new C.d_2(d,u),!1,r,r,r,r,r,s,r,t,r,E.PT,r))}return A.bK(!0,new A.N(D.atq,A.w(A.a([D.cdq,B.an,D.cev,B.M,new A.cX(1,B.b1,A.d7(p,r,r,r,!1,!0),r)],q),B.G,B.h,B.I),r),r,B.a2,!0)},
$S:31}
C.d_2.prototype={
$0(){return A.ao(this.a,!1).an(this.b)},
$S:0}
C.b2b.prototype={
$3(d,e,f){var x=null
return A.m8(A.az(A.x(B.H,d,B.p,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1375}
C.b28.prototype={
$0(){return A.hP(this.a,!1)},
$S:0}
C.b2a.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b29.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u].a
r.push(A.bqs(A.f(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bQu)
return r},
$S:84}
C.b21.prototype={
$1(d){return this.a.aj8(this.b)},
$S:3}
C.b22.prototype={
$0(){return this.a.aj8(this.b)},
$S:0}
C.b24.prototype={
$2(d,e){return B.aa},
$S:95}
C.b23.prototype={
$2(d,e){var x=null,w=this.a,v=A.a4(17),u=A.aX(B.y,1.5)
return A.az(A.x(B.H,A.f(w.w[e],x,x,x,x,B.dm,x,x),B.p,x,x,new A.R(B.u,x,u,v,x,x,B.z),x,34,x,B.ce,x,x,x),new C.b20(w,e),x)},
$S:176}
C.b20.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.cbj.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b2H.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("J9.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.af5.prototype,"gaVv","IB",3)
w(C,"dVe","dHu",5)
v(C.wj.prototype,"gia","cT",4)
var t
v(t=C.afY.prototype,"ga2d","aVy",0)
v(t,"gb8e","b8f",0)
u(C,"dUf",1,function(){return{$allTransitiveDependencies:B.cL,argument:B.cL,dependencies:B.cL,from:B.cL,isAutoDispose:B.cL,name:B.cL,retry:B.cL}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["blM",function(d,e,f,g,h,i,j,k){return C.blM(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.blM(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.blM(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.P,[C.J5,C.Bz,C.b_R,C.b_S,C.ann])
w(A.bA,[C.cTZ,C.cU_,C.cU0,C.b1W,C.b1Y,C.b1X,C.bGL,C.bGJ,C.bGK,C.bGN,C.bGO,C.bGR,C.bGS,C.bGP,C.bGQ,C.d_M,C.d_3,C.b2b,C.b2a,C.b29,C.b21])
w(A.F,[C.OE,C.a_q,C.S8,C.apN,C.adv,C.zV,C.apM,C.S9])
w(A.bQ,[C.bLU,C.cDI,C.c12,C.c13,C.c14,C.c15,C.c16,C.b1Z,C.b2_,C.bGM,C.d_2,C.b28,C.b22,C.b20,C.cbj,C.b2H])
w(A.I,[C.Ph,C.L1])
w(A.Z,[C.af5,C.afY])
w(A.cA,[C.c17,C.bGI,C.b24,C.b23])
v(C.wj,A.fg)
v(C.bqt,A.fs)
v(C.adu,A.kT)
v(C.J9,C.adu)
v(C.a6s,C.J9)
x(C.adu,C.ann)})()
A.bC(b.typeUniverse,JSON.parse('{"a_q":{"F":[],"e":[],"h":[]},"Ph":{"I":[],"e":[],"h":[]},"OE":{"F":[],"e":[],"h":[]},"af5":{"Z":["Ph"]},"S8":{"F":[],"e":[],"h":[]},"wj":{"fg":["t<c>"]},"apN":{"F":[],"e":[],"h":[]},"adv":{"F":[],"e":[],"h":[]},"L1":{"I":[],"e":[],"h":[]},"zV":{"F":[],"e":[],"h":[]},"apM":{"F":[],"e":[],"h":[]},"S9":{"F":[],"e":[],"h":[]},"afY":{"Z":["L1"]},"J9":{"kT":[],"hc":[],"HF":[],"m_":[]},"a6s":{"J9":["1","2","2","3","2","yf<1,2>"],"kT":[],"hc":[],"HF":[],"m_":[],"J9.0":"1"}}'))
A.akM(b.typeUniverse,JSON.parse('{"ann":5,"adu":6}'))
var y=(function rtii(){var x=A.D
return{D:x("cM"),E:x("cg"),V:x("r<f_>"),X:x("r<pQ<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a5<c,@>"),f:x("a5<@,@>"),w:x("dE"),S:x("fg<@>"),F:x("+(c,aa)"),C:x("Bz"),N:x("c"),q:x("di"),z:x("@"),r:x("u"),B:x("J5?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ce_=new A.C("Powered by GIPHY",null,G.zJ,null,null,null,null,null,null,null)
D.adU=new A.df(B.ee,null,null,D.ce_,null)
D.agS=new A.R(B.y,null,null,null,B.jf,null,B.ar)
D.Ll=new C.b_R()
D.ahJ=new C.b_S()
D.asn=new A.Y(0,0,0,24)
D.asV=new A.Y(12,10,14,10)
D.atn=new A.Y(16,16,16,12)
D.atp=new A.Y(16,16,16,24)
D.atq=new A.Y(16,16,16,8)
D.atr=new A.Y(16,2,16,8)
D.atY=new A.Y(20,18,20,24)
D.av2=new A.Y(8,12,8,12)
D.aCQ=new A.b5(57404,"HeroiconsSolid",null,!1)
D.aCX=new A.b5(57436,"HeroiconsSolid",null,!1)
D.aEv=new A.aY(B.eA,null,B.Z,null,null,null)
D.aCG=new A.b5(57347,"HeroiconsSolid",null,!1)
D.aEw=new A.aY(D.aCG,20,B.u,null,null,null)
D.aEC=new A.aY(B.mp,20,B.u,null,null,null)
D.aEM=new A.aY(B.i0,null,B.Z,null,null,null)
D.Q1=new A.aY(B.hZ,18,B.R,null,"Verificado",null)
D.aDt=new A.aY(B.vU,null,null,null,null,null)
D.aG7=new A.dD(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aDt,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.by_=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bAr=x([],A.D("r<dhG>"))
D.bAv=x([],A.D("r<+(c,~())>"))
D.iC=x([],y.L)
D.ane=new A.a2(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.F)
D.ao_=new A.a2(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.F)
D.aoX=new A.a2(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.F)
D.anD=new A.a2(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.F)
D.bEM=x([D.ane,B.dQ,D.ao_,D.aoX,D.anD],A.D("r<a2>"))
D.bQu=new A.jP("report",!0,R.abF,null,A.D("jP<c>"))
D.bQC=new C.bqt(1,"under")
D.cp7=new C.adv(null)
D.bQF=new A.eB(null,0,0,null,null,null,D.cp7,null)
D.bZs=new A.bI(1/0,null,null,null)
D.c_9=new L.BQ(12,3,null)
D.c_x=new A.BT(3,6,6,1,null)
D.cdH=new A.C("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.c0x=new A.bJ(D.cdH,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.cfv=new A.C("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.c0C=new A.bJ(D.cfv,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.ccn=new A.C("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.c10=new A.bJ(D.ccn,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.cay=new A.C("Stickers",null,B.a3,null,null,null,null,null,null,null)
D.cdq=new A.C("Que mensagem queres denunciar?",null,B.h8,null,null,null,null,null,null,null)
D.cev=new A.C("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.J,null,null,null,null,null,null,null)
D.cq5=new C.Ph(null)
D.csT=new C.a_q(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e8y","Dj",()=>D.Ll.azC(0,C.dVe(),A.D("wj"),A.D("t<c>"),y.N))})()};
(a=>{a["O7rvAcMki8N29q+LvodEtaSmE7s="]=a.current})($__dart_deferred_initializers__);