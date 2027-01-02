((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,Q,C={
dJM(){var x,w=$.I9(),v=J.nP(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aP(B.j.hC(w.py(256),16),2,"0")
return B.e.hh(v)},
aVp(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aVp=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.Q()
q=r.b
q===$&&A.b()
q=q.gbq().e.a
u=(q==null?null:q.r).a
t=B.f.u(e,".")?B.e.ga5(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dJM()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.S("chat-attachments")
x=3
return A.d(q.yf(s,d,new A.qD("3600",!1,f)),$async$aVp)
case 3:r=r.b.ay
r===$&&A.b()
v=r.S("chat-attachments").Cg(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aVp,w)},
dfw(d){var x,w=B.e.ga5(d.split(".")).toLowerCase()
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
return A.d(A.bO(null,new C.cP5(),!1,d,!0,!1,null,l),$async$rJ)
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
return A.d(new A.mZ().aBv(85,2048,B.fM),$async$rJ)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.kc(),$async$rJ)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fb(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aVp(t,s,C.dfw(s)),$async$rJ)
case 12:v=new j.IJ(f,r,s)
x=1
break
case 7:x=13
return A.d($.dk6().xV(D.bza,null,null),$async$rJ)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.kc(),$async$rJ)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a3(D.bZI)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.c_(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbtE(p))
if(B.f.fb(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aVp(t,l,C.dfw(l)),$async$rJ)
case 15:v=new j.IJ(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bO(null,new C.cP6(),!1,d,!0,!1,null,l),$async$rJ)
case 16:n=f
v=n==null?null:new C.IJ("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bO(null,new C.cP7(),!1,d,!0,!0,null,l),$async$rJ)
case 17:m=f
v=m==null?null:new C.IJ(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rJ,w)},
IJ:function IJ(d,e,f){this.a=d
this.b=e
this.c=f},
cP5:function cP5(){},
cP6:function cP6(){},
cP7:function cP7(){},
Oh:function Oh(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bKF:function bKF(d,e){this.a=d
this.b=e},
ZH:function ZH(d){this.a=d},
czL:function czL(d,e){this.a=d
this.b=e},
OU:function OU(d){this.a=d},
ae7:function ae7(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c_S:function c_S(d){this.a=d},
c_T:function c_T(d,e){this.a=d
this.b=e},
c_U:function c_U(d){this.a=d},
c_V:function c_V(d){this.a=d},
c_X:function c_X(d){this.a=d},
c_W:function c_W(d,e,f){this.a=d
this.b=e
this.c=f},
RB:function RB(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b0b:function b0b(d,e){this.a=d
this.b=e},
b08:function b08(d){this.a=d},
b0a:function b0a(d){this.a=d},
b09:function b09(d){this.a=d},
b0c:function b0c(d){this.a=d},
dBP(d){return new C.w7(d,A.E(y.N,y.F),new A.aa(A.jk(0,0),0,!1))},
d2_(d){var x,w=J.a6(d)
if(w.gY(d))return null
x=w.dm(d,new C.cVz(),y.N).bw(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
w7:function w7(d,e,f){var _=this
_.x=d
_.y=null
_.z=e
_.Q=null
_.as=f
_.b=null},
bFh:function bFh(){},
bFi:function bFi(d){this.a=d},
bFf:function bFf(){},
bFg:function bFg(){},
bFj:function bFj(d,e){this.a=d
this.b=e},
bFk:function bFk(d){this.a=d},
bFe:function bFe(d){this.a=d},
bFn:function bFn(){},
bFo:function bFo(){},
bFl:function bFl(){},
bFm:function bFm(){},
cVz:function cVz(){},
a_M(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a_M=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a3(D.c_4)
x=1
break}x=3
return A.d(A.bO(null,new C.cUU(A.d2(h,0,A.dV(12,"count",y.r),A.a8(h).c).bw(0)),!1,d,!0,!0,null,y.C),$async$a_M)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.wA(d,e,f,u.c,u.d,g,t),$async$a_M)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a_M,w)},
Bb:function Bb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cUU:function cUU(d){this.a=d},
cUT:function cUT(d,e){this.a=d
this.b=e},
cXs(d,e,f,g,h,i,j,k,l){return new C.aov(g,d,k,h,i,e,j,l,f,null)},
aov:function aov(d,e,f,g,h,i,j,k,l,m){var _=this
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
b0o:function b0o(){},
b0l:function b0l(d){this.a=d},
b0n:function b0n(d){this.a=d},
b0m:function b0m(d){this.a=d},
cI7(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.ae)
v=new A.b7(16,16)
u=d[x]
w.push(new A.bC(1,B.an,A.y(t,A.w(A.a([A.h(u.a,1,B.R,t,t,B.cc,t,t),B.aN,A.h(u.b,t,t,t,t,B.bp,B.a4,t)],s),B.u,B.h,B.k),B.r,t,t,new A.S(B.al,t,t,new A.cA(v,v,v,v),t,t,B.z),t,t,t,D.au3,t,t,t),t))
B.e.n(r,w)}return A.J(r,B.u,B.h,B.k,0,t)},
al7(d,e,f){var x,w=null
if(f){x=A.hk(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.ag,B.ba,w,w,B.d9,w)
x=new A.an(A.hw(A.h(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.cc(B.a2,w,w,B.t,w,w,B.ag,w,w,B.d9)
x=new A.an(A.bD(A.h(d,w,w,w,w,w,w,w),e,x),w)}return A.aB(x,52,w)},
d0X(d,e,f,g){var x=null,w=y.p,v=A.a([new A.d0(1,B.b6,A.h(d,x,x,x,x,B.cc,B.a4,x),x)],w)
if(g)B.e.n(v,A.a([B.dA,D.Pq],w))
v=A.a([new A.cg(d,76,e,!1,!0,x),B.aD,A.J(v,B.u,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aN,A.h(f,x,x,x,x,B.L,B.a4,x)],w))
return A.bG(B.as,A.a([new A.O(B.iZ,A.bW(A.w(v,B.u,B.h,B.k),x,x),x),D.bPp],w),B.x,B.ay,x)},
cHP(d,e){var x,w,v=null,u=A.aP(d,B.dp,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.Z)
w.push(e[x])
B.e.n(s,w)}return A.bF(!0,new A.e1(new A.aR(0,1/0,0,u.a.b*0.9),A.dZ(A.w(s,B.E,B.h,B.k),B.x,v,B.ap,v,B.aw),v),v,B.Y,!1)},
acA:function acA(d){this.a=d},
d4S(d){var x,w,v,u
for(x=new A.cf(d),w=y.E,x=new A.af(x,x.gA(0),w.i("af<U.E>")),w=w.i("U.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bDw[B.j.aD(v,5)]},
cXr(d,e,f,g,h,i,j){return new C.aou(d,i,f,e,g,j,h,null)},
zC:function zC(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aou:function aou(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b0e:function b0e(d,e){this.a=d
this.b=e},
b0f:function b0f(d,e){this.a=d
this.b=e},
b0h:function b0h(){},
b0g:function b0g(d){this.a=d},
b0d:function b0d(d,e){this.a=d
this.b=e},
RC:function RC(d,e){this.c=d
this.a=e},
KD:function KD(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aeS:function aeS(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
c9c:function c9c(d,e){this.a=d
this.b=e},
bpg:function bpg(d,e){this.a=d
this.b=e},
aZ2:function aZ2(){},
aZ3:function aZ3(){},
am2:function am2(){},
IN:function IN(){},
b0U:function b0U(d,e){this.a=d
this.b=e},
acz:function acz(){},
d8F(d,e,f,g,h,i,j,k){return new C.a5E(A.dNC(C.dOl(),i,j),d,g,h,e,A.alw(e),f,i.i("@<0>").b7(j).b7(k).i("a5E<1,2,3>"))},
bk1(d,e,f,g,h,i,j,k,l,m){return new A.y0(d,h,f,j,k,g,e,i,l.i("@<0>").b7(m).i("y0<1,2>"))},
a5E:function a5E(d,e,f,g,h,i,j,k){var _=this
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
G=c[382]
H=c[180]
I=c[252]
K=c[155]
E=c[231]
L=c[170]
M=c[168]
N=c[262]
O=c[248]
P=c[156]
Q=c[426]
C=a.updateHolder(c[121],C)
D=c[225]
R=c[378]
S=c[392]
F=c[223]
T=c[398]
C.IJ.prototype={
gan(d){return this.c}}
C.Oh.prototype={
t(d){var x=null,w=A.a5(18),v=A.a5(18)
return A.fy(!1,w,!0,new A.O(B.hG,A.w(A.a([A.y(x,A.aX(this.c,$.ay,x,x,26),B.r,x,x,new A.S(B.al,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aD,A.h(this.d,x,x,x,x,B.iD,x,x)],y.p),B.u,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bKF(this,d),x,x,x,x,x,x,x)}}
C.ZH.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bwN[x]
v=new A.b7(14,14)
s.push(A.fy(!1,new A.cA(v,v,v,v),!0,new A.O(B.qh,A.asX(w,B.jJ,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.czL(d,w),u,u,u,u,u,u,u))}return new A.O(D.asu,A.w(A.a([D.c8e,B.V,A.T6(1,s,4,8,8,u,B.e0,!0)],t),B.G,B.h,B.I),u)}}
C.OU.prototype={
R(){return new C.ae7(new A.aL(B.ar,$.ab()),D.iq)}}
C.ae7.prototype={
ag(){this.aq()
this.HQ("")},
m(){var x=this.d
x.a0$=$.ab()
x.X$=0
this.a8()},
HQ(d){return this.bhf(d)},
bhf(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$HQ=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c_S(s))
v=3
m=B.f.B(d)
l=m.length===0
r=l?"trending":"search"
k=A.p(r)
q=A.E(y.N,y.z)
J.b5(q,"api_key","hesiTgROn0yX7ND3qxoBYcYGpMAouZKa")
J.b5(q,"limit","24")
J.b5(q,"rating","pg")
l=!l
if(l)J.b5(q,"q",m)
if(l)J.b5(q,"lang","pt")
p=A.ajJ("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aVQ(p,null),$async$HQ)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bo.j7(0,A.jh(A.je(q.e)).bJ(0,q.w),null)),"data"))
s.p(new C.c_T(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c_U(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c_V(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$HQ,w)},
t(d){var x=this,w=null,v=A.aP(d,w,y.w).w,u=A.cz(w,B.ab,!1,w,!0,B.x,w,A.cB(),x.d,w,w,w,w,w,2,D.aFb,B.a1,!0,w,!0,w,!1,w,B.aE,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaTJ(),w,!1,w,w,!1,w,!0,w,B.ap,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.az,w,B.b7,w,B.t2,w,w),t=x.r
if(t!=null)t=A.bW(A.h(t,w,w,w,w,B.mG,B.a4,w),w,w)
else t=x.f?D.bYh:M.bac(D.bYF,new C.c_X(x),x.e.length,w,w,!1)
return A.aB(new A.O(D.ass,A.w(A.a([u,B.ad,A.Z(t,1),B.aD,D.adc],y.p),B.G,B.h,B.k),w),v.a.b*0.62,w)}}
C.RB.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aP(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.aY(s.c,"asset:"))return A.asX(B.f.bB(s.c,6),B.jJ,120,120)
if(p==="image"||p==="gif")return A.d4(r,A.i4(A.a5(16),new A.e1(new A.aR(0,q,0,320),A.iG(s.c,new C.b09(q),B.bm,r,new C.b0a(q),r,r),r)),B.a1,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b0b(s,d),r,r,r,r,r,r,!1,B.b1)
p=A.a5(16)
x=s.f
w=x?$.ay:B.al
v=A.a5(16)
u=A.aX(Q.OR,x?B.t:$.ay,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.h(t,2,B.R,r,r,A.aM(r,r,x?B.t:B.y,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fy(!1,p,!0,A.y(r,A.J(A.a([u,B.ac,new A.d0(1,B.b6,t,r),B.b5,A.aX(B.vs,x?B.t:B.a_,r,r,18)],y.p),B.u,B.h,B.I,0,r),B.r,r,new A.aR(0,q,0,1/0),new A.S(w,r,r,v,r,r,B.z),r,r,r,D.arZ,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b0c(s),r,r,r,r,r,r,r)},
gan(d){return this.e}}
C.w7.prototype={
d_(){var x=this,w=y.T,v=A.eS(x).F(A.cy($.bd(),new C.bFh(),y.D,w),w)
A.eS(x).NL(new C.bFi(x))
if(v==null)return B.ab
w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.LV(0,"typing:"+x.x,B.yB).byx(new C.bFj(x,v),"typing")
w.PC(0)
x.y=w
x.Q=A.rr(B.hF,new C.bFk(x))
return B.ab},
akl(){var x,w=this,v=w.z
v.ee(v,new C.bFe(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c4(v,v.r,v.e,A.u(v).i("c4<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aS(w.gZ(0))||!B.e.e3(x,J.dpn(w.gZ(0))))w.sZ(0,x)},
acK(d){var x,w=this,v=w.y,u=A.eS(w).a_(0,$.bd(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.c1(w.as).a<2e6)return
w.as=x
v.aep(0,"typing",A.R(["id",t,"name",d],y.N,y.z),B.GW).cD(new C.bFn(),new C.bFo(),y.H)},
cX(d){var x=this.y,w=A.eS(this).a_(0,$.bd(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.jk(0,0),0,!1)
x.aep(0,"typing",A.R(["id",v,"stop",!0],y.N,y.z),B.GW).cD(new C.bFl(),new C.bFm(),y.H)}}
C.Bb.prototype={}
C.aov.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cg(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.d0(1,B.b6,A.h(s.c,1,B.R,r,r,B.a5,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.dA,D.Pq],x))
w=A.a([A.J(w,B.u,B.h,B.k,0,r)],x)
v=s.y
if(v!=null){u=A.a5(999)
w.push(new A.O(B.qf,A.y(r,A.h(v,1,r,r,r,B.ju,r,r),B.r,r,r,new A.S(B.dt,r,r,u,r,r,B.z),r,r,r,B.D7,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.h(v,1,B.R,r,r,A.aM(r,r,B.a_,r,r,r,r,r,r,r,r,13,r,r,B.b3,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.J(A.a([q,B.af,A.Z(A.w(w,B.G,B.h,B.I),1)],x),B.u,B.h,B.k,0,r)
q=A.a([new A.f_(0,B.cP,B.y.cc(0.06),B.a1z,14)],y.V)
w=A.aP(d,B.b2,y.w).w
v=new C.b0o().$3(B.qu,"Voltar",new C.b0l(d))
u=s.r
v=A.a([v,B.af,A.Z(u==null?t:A.aH(t,u,r),1)],x)
B.e.n(v,A.a([B.af,A.KA(A.y(B.H,S.Pl,B.r,r,r,r,r,44,r,r,r,r,44),r,new C.b0m(s),new C.b0n(s),r,D.bPl,"Mais op\xe7\xf5es",y.N)],x))
return A.y(r,A.w(A.a([A.J(v,B.u,B.h,B.k,0,r)],x),B.E,B.h,B.I),B.r,r,r,new A.S(B.t,r,r,B.tO,q,r,B.z),r,r,r,new A.a_(20,w.r.b+20,20,14),r,r,r)},
gan(d){return this.c}}
C.acA.prototype={
t(d){return B.a9}}
C.zC.prototype={
t(d){var x=null,w=A.aP(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.O(E.Nc,A.h(v,x,x,x,x,A.aM(x,x,C.d4S(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.h(this.c,x,x,x,x,A.aM(x,x,s?B.t:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bj,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.e1(new A.aR(0,w.a.a*0.78,0,1/0),A.y(x,A.w(o,B.G,B.h,B.I),B.r,x,x,new A.S(r,x,x,new A.cA(F.yt,F.yt,new A.b7(q,q),new A.b7(p,p)),x,x,B.z),x,x,x,new A.a_(14,t,14,10),x,x,x),x)}}
C.aou.prototype={
ai7(d){if(!P.GZ(this.c.a.a)){d.O(y.q).f.a3(D.bZD)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.aH(A.y(B.H,I.vD,B.r,t,t,B.ff,t,44,t,t,t,t,44),u.e,t),B.ac],s))
x=A.a5(24)
w=A.b_(B.y,1.5)
r.push(A.Z(A.y(B.bl,A.cz(t,B.ab,!1,t,!0,B.x,t,A.cB(),u.c,t,t,t,t,t,2,A.j6(t,B.aL,t,B.Y,t,t,t,t,!0,B.aL,t,t,t,t,t,t,!1,t,t,t,t,B.aL,t,t,t,t,t,t,t,t,B.ld,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a1,!0,t,!0,t,!1,t,B.aE,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b0e(u,d),t,!1,t,t,!1,t,!0,t,B.ap,t,t,t,t,t,t,t,t,t,t,t,B.e2,!0,B.az,t,B.b7,t,B.a9K,t,t),B.r,t,t,new A.S(B.t,t,w,x,t,t,B.z),t,48,t,B.cd,t,t,t),1))
r.push(B.ac)
r.push(A.bq(t,!0,t,A.aH(A.y(B.H,D.aDE,B.r,t,t,B.ff,t,44,t,t,t,t,44),new C.b0f(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a6,t))
v=A.J(r,B.u,B.h,B.k,0,t)
r=A.a([new A.f_(0,B.cP,B.y.cc(0.12),B.kV,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aB(A.EK(B.x,new C.b0g(u),w,t,B.hB,B.by,new C.b0h()),34,t),B.ad],s))
x.push(v)
return A.y(t,A.bF(!0,new A.O(B.eV,A.w(x,B.E,B.h,B.I),t),t,D.arw,!1),B.r,t,t,new A.S(B.t,t,t,B.pw,r,t,B.z),t,t,t,t,t,t,t)}}
C.RC.prototype={
t(d){var x=null,w=this.c
return A.an7(B.fz,w==null?D.bXH:new A.O(D.asw,A.bW(A.h(w,x,x,x,x,B.ki,x,x),x,x),x),B.c4,B.aR)}}
C.KD.prototype={
R(){return new C.aeS()}}
C.aeS.prototype={
ag(){var x,w=this
w.aq()
x=w.a
w.e=x.d
x.c.am(0,w.ga1l())},
bi(d){var x,w,v=this
v.bC(d)
x=d.c
if(x!==v.a.c){w=v.ga1l()
x.a1(0,w)
v.a.c.am(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.a1(0,this.ga1l())
this.a8()},
aTM(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbA(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.c9c(w,x))},
b6q(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aP(x,null,y.w).w
w=this.a
if(x.ax)w.c.fP(0)
else w.c.hK(0,B.em,T.CI)},
t(d){var x,w,v,u=this,t=null,s=B.j.ah(u.a.d-u.e,0,99),r=y.p,q=A.a([A.ir(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.y(B.H,D.aDy,B.r,t,t,D.afZ,t,44,t,t,t,t,44)],r)
if(x){x=A.a5(10)
v=A.b_(B.y,2)
r.push(A.c9(t,A.y(B.H,A.h(""+s,t,t,t,t,B.iD,t,t),B.r,t,B.ly,new A.S(B.t,t,v,x,t,t,B.z),t,20,t,O.D4,t,t,t),t,t,t,-6,-6,t))}q.push(A.c9(16,A.bq(t,!0,t,A.aH(A.bG(B.as,r,B.r,B.ay,t),u.gb6p(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a6,t),t,t,t,20,t,t))}return A.bG(B.as,q,B.x,B.ay,t)}}
C.bpg.prototype={
I(){return"PopupMenuPosition."+this.b}}
C.aZ2.prototype={
$1(d){return A.n6(d,null,!0,null,null,y.S,y.z)},
gX7(d){return D.agO},
ayj(d,e,f,g,h){return this.gX7(this).$3$1(e,f,g,h)}}
C.aZ3.prototype={
$3$1(d,e,f,g){return C.d8F(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.am2.prototype={}
C.IN.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b0U(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.acz.prototype={}
C.a5E.prototype={}
var z=a.updateTypes(["~()","ZH(M)","OU(M)","D<~>(c)","t<c>()","w7(c)","y0<0^,1^>(0^(){$allTransitiveDependencies!z<h9>?,argument!N?,dependencies!z<h9>?,from!kO?,isAutoDispose!C,name!c?,retry!bu?(v,N)?})<fq<1^>,N?>"])
C.cP5.prototype={
$1(d){var x=null,w=y.p
return new A.O(D.at3,A.w(A.a([A.J(A.a([new C.Oh(B.il,"Foto","photo",x),new C.Oh(D.aC3,"Ficheiro","file",x),new C.Oh(N.jY,"Sticker","sticker",x),new C.Oh(D.aBW,"GIF","gif",x)],w),B.u,B.a0K,B.k,0,x)],w),B.u,B.h,B.I),x)},
$S:62}
C.cP6.prototype={
$1(d){return D.cpq},
$S:z+1}
C.cP7.prototype={
$1(d){return D.cmP},
$S:z+2}
C.bKF.prototype={
$0(){return A.ao(this.b,!1).ao(this.a.e)},
$S:0}
C.czL.prototype={
$0(){return A.ao(this.a,!1).ao(this.b)},
$S:0}
C.c_S.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c_T.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bc(this.b,y.P),v=A.u(w),w=new A.af(w,w.gA(w),v.i("af<U.E>")),u=y.f,v=v.i("U.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bf(s,new A.V(A.X(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.X(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c_U.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c_V.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c_X.prototype={
$2(d,e){var x=null,w=this.a
return A.fy(!1,x,!0,A.i4(A.a5(10),A.iG(w.e[e].a,x,B.bm,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c_W(w,d,e),x,x,x,x,x,x,x)},
$S:1338}
C.c_W.prototype={
$0(){return A.ao(this.b,!1).ao(this.a.e[this.c].b)},
$S:0}
C.b0b.prototype={
$0(){var x=y.H
return A.ao(this.b,!1).fE(A.tx(new C.b08(this.a),null,x),x)},
$S:0}
C.b08.prototype={
$1(d){var x=null
return A.li(A.cXa(B.ao,x,B.t,x),B.ao,A.bW(H.cYq(B.Y,A.lK(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1339}
C.b0a.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1340}
C.b09.prototype={
$3(d,e,f){var x=null
return A.y(x,D.aDO,B.r,B.al,x,x,x,120,x,x,x,x,this.a)},
$S:46}
C.b0c.prototype={
$0(){return A.rH(A.dn(this.a.c,0,null),B.kO,null)},
$S:0}
C.bFh.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bFi.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aJ(0)
x=w.y
w.y=null
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.y3(x).cD(new C.bFf(),new C.bFg(),y.H)}},
$S:0}
C.bFf.prototype={
$1(d){},
$S:119}
C.bFg.prototype={
$1(d){},
$S:14}
C.bFj.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.dY(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.x(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.x(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.K(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.V(v,new A.aa(Date.now(),0,!1).dL(5e6)))}u.akl()},
$S:258}
C.bFk.prototype={
$1(d){return this.a.akl()},
$S:60}
C.bFe.prototype={
$2(d,e){return e.b.f0(this.a)},
$S:1341}
C.bFn.prototype={
$1(d){},
$S:219}
C.bFo.prototype={
$1(d){},
$S:14}
C.bFl.prototype={
$1(d){},
$S:219}
C.bFm.prototype={
$1(d){},
$S:14}
C.cVz.prototype={
$1(d){return B.e.gJ(d.split(" "))},
$S:22}
C.cUU.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.H)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.h(t.length===0?"Anexo":t,2,B.R,r,r,B.Iw,r,r)
s=u.d
s=s==null?r:A.h(s,r,r,r,r,r,r,r)
p.push(A.jp(!1,B.Y,r,r,!0,r,r,r,!0,r,D.aDx,r,r,r,r,new C.cUT(d,u),!1,r,r,r,r,r,s,r,t,r,E.Ph,r))}return A.bF(!0,new A.O(D.asv,A.w(A.a([D.caX,B.av,D.cbY,B.M,new A.d0(1,B.b6,A.d7(p,r,r,r,!1,!0),r)],q),B.G,B.h,B.I),r),r,B.Y,!0)},
$S:29}
C.cUT.prototype={
$0(){return A.ao(this.a,!1).ao(this.b)},
$S:0}
C.b0o.prototype={
$3(d,e,f){var x=null
return A.kY(A.aH(A.y(B.H,d,B.r,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1342}
C.b0l.prototype={
$0(){return A.i1(this.a,!1)},
$S:0}
C.b0n.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.H)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b0m.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.H)(x),++u){t=x[u].a
r.push(A.bpf(A.h(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bPd)
return r},
$S:66}
C.b0e.prototype={
$1(d){return this.a.ai7(this.b)},
$S:3}
C.b0f.prototype={
$0(){return this.a.ai7(this.b)},
$S:0}
C.b0h.prototype={
$2(d,e){return B.ac},
$S:76}
C.b0g.prototype={
$2(d,e){var x=null,w=this.a,v=A.a5(17),u=A.b_(B.y,1.5)
return A.aH(A.y(B.H,A.h(w.w[e],x,x,x,x,B.dE,x,x),B.r,x,x,new A.S(B.t,x,u,v,x,x,B.z),x,34,x,B.cw,x,x,x),new C.b0d(w,e),x)},
$S:166}
C.b0d.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.c9c.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b0U.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("IN.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.ae7.prototype,"gaTJ","HQ",3)
w(C,"dPj","dBP",5)
v(C.w7.prototype,"giH","d_",4)
var t
v(t=C.aeS.prototype,"ga1l","aTM",0)
v(t,"gb6p","b6q",0)
u(C,"dOl",1,function(){return{$allTransitiveDependencies:B.cG,argument:B.cG,dependencies:B.cG,from:B.cG,isAutoDispose:B.cG,name:B.cG,retry:B.cG}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bk1",function(d,e,f,g,h,i,j,k){return C.bk1(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bk1(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bk1(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.N,[C.IJ,C.Bb,C.aZ2,C.aZ3,C.am2])
w(A.bx,[C.cP5,C.cP6,C.cP7,C.b08,C.b0a,C.b09,C.bFh,C.bFf,C.bFg,C.bFj,C.bFk,C.bFn,C.bFo,C.bFl,C.bFm,C.cVz,C.cUU,C.b0o,C.b0n,C.b0m,C.b0e])
w(A.G,[C.Oh,C.ZH,C.RB,C.aov,C.acA,C.zC,C.aou,C.RC])
w(A.bS,[C.bKF,C.czL,C.c_S,C.c_T,C.c_U,C.c_V,C.c_W,C.b0b,C.b0c,C.bFi,C.cUT,C.b0l,C.b0f,C.b0d,C.c9c,C.b0U])
w(A.I,[C.OU,C.KD])
w(A.a2,[C.ae7,C.aeS])
w(A.cG,[C.c_X,C.bFe,C.b0h,C.b0g])
v(C.w7,A.fq)
v(C.bpg,A.fj)
v(C.acz,A.kO)
v(C.IN,C.acz)
v(C.a5E,C.IN)
x(C.acz,C.am2)})()
A.bH(b.typeUniverse,JSON.parse('{"ZH":{"G":[],"e":[],"f":[]},"OU":{"I":[],"e":[],"f":[]},"Oh":{"G":[],"e":[],"f":[]},"ae7":{"a2":["OU"]},"RB":{"G":[],"e":[],"f":[]},"w7":{"fq":["t<c>"]},"aov":{"G":[],"e":[],"f":[]},"acA":{"G":[],"e":[],"f":[]},"KD":{"I":[],"e":[],"f":[]},"zC":{"G":[],"e":[],"f":[]},"aou":{"G":[],"e":[],"f":[]},"RC":{"G":[],"e":[],"f":[]},"aeS":{"a2":["KD"]},"IN":{"kO":[],"h9":[],"Hk":[],"lO":[]},"a5E":{"IN":["1","2","2","3","2","y0<1,2>"],"kO":[],"h9":[],"Hk":[],"lO":[],"IN.0":"1"}}'))
A.ajA(b.typeUniverse,JSON.parse('{"am2":5,"acz":6}'))
var y=(function rtii(){var x=A.B
return{D:x("cI"),E:x("cf"),V:x("r<f_>"),X:x("r<pD<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dQ"),S:x("fq<@>"),F:x("+(c,aa)"),C:x("Bb"),N:x("c"),q:x("dk"),z:x("@"),r:x("v"),B:x("IJ?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cbw=new A.F("Powered by GIPHY",null,G.Iu,null,null,null,null,null,null,null)
D.adc=new A.dt(B.e4,null,null,D.cbw,null)
D.afZ=new A.S(B.y,null,null,null,B.j9,null,B.aq)
D.KI=new C.aZ2()
D.agO=new C.aZ3()
D.arw=new A.a_(0,0,0,24)
D.arZ=new A.a_(12,10,14,10)
D.ass=new A.a_(16,16,16,12)
D.asu=new A.a_(16,16,16,24)
D.asv=new A.a_(16,16,16,8)
D.asw=new A.a_(16,2,16,8)
D.at3=new A.a_(20,18,20,24)
D.au3=new A.a_(8,12,8,12)
D.aBW=new A.b3(57404,"HeroiconsSolid",null,!1)
D.aC3=new A.b3(57436,"HeroiconsSolid",null,!1)
D.aDx=new A.b0(B.eF,null,B.a_,null,null,null)
D.aBM=new A.b3(57347,"HeroiconsSolid",null,!1)
D.aDy=new A.b0(D.aBM,20,B.t,null,null,null)
D.aDE=new A.b0(B.o3,20,B.t,null,null,null)
D.aDO=new A.b0(B.il,null,B.a_,null,null,null)
D.Pq=new A.b0(B.hK,18,B.a2,null,"Verificado",null)
D.aCB=new A.b0(B.vw,null,null,null,null,null)
D.aFb=new A.dP(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aCB,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bwN=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bza=x([],A.B("r<dcp>"))
D.bze=x([],A.B("r<+(c,~())>"))
D.iq=x([],y.L)
D.amc=new A.Y(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.B)
D.an0=new A.Y(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.B)
D.ao4=new A.Y(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.B)
D.amD=new A.Y(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.B)
D.bDw=x([D.amc,B.dM,D.an0,D.ao4,D.amD],A.B("r<Y>"))
D.bPd=new A.jN("report",!0,R.aaX,null,A.B("jN<c>"))
D.bPl=new C.bpg(1,"under")
D.clU=new C.acA(null)
D.bPp=new A.eH(null,0,0,null,null,null,D.clU,null)
D.bXH=new A.bP(1/0,null,null,null)
D.bYh=new L.Bs(12,3,null)
D.bYF=new A.Bv(3,6,6,1,null)
D.cbe=new A.F("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.bZD=new A.bK(D.cbe,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.ccQ=new A.F("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.bZI=new A.bK(D.ccQ,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c9X=new A.F("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.c_4=new A.bK(D.c9X,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c8e=new A.F("Stickers",null,B.a5,null,null,null,null,null,null,null)
D.caX=new A.F("Que mensagem queres denunciar?",null,B.fY,null,null,null,null,null,null,null)
D.cbY=new A.F("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.L,null,null,null,null,null,null,null)
D.cmP=new C.OU(null)
D.cpq=new C.ZH(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e2d","CW",()=>D.KI.ayj(0,C.dPj(),A.B("w7"),A.B("t<c>"),y.N))})()};
(a=>{a["rgJ/It/WkB7MNMAUYiWCyIs6xkk="]=a.current})($__dart_deferred_initializers__);