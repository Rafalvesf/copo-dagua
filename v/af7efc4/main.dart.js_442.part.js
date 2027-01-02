((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,Q,C={
dIa(){var x,w=$.I3(),v=J.nN(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aP(B.j.hB(w.pz(256),16),2,"0")
return B.e.hz(v)},
aV_(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aV_=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.P()
q=r.b
q===$&&A.b()
q=q.gbq().e.a
u=(q==null?null:q.r).a
t=B.f.u(e,".")?B.e.ga5(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dIa()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.R("chat-attachments")
x=3
return A.d(q.yd(s,d,new A.qy("3600",!1,f)),$async$aV_)
case 3:r=r.b.ay
r===$&&A.b()
v=r.R("chat-attachments").Ce(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aV_,w)},
ddY(d){var x,w=B.e.ga5(d.split(".")).toLowerCase()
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
rA(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$rA=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bP(null,new C.cNC(),!1,d,!0,!1,null,l),$async$rA)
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
return A.d(new A.mX().aBj(85,2048,B.fG),$async$rA)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.kb(),$async$rA)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fb(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aV_(t,s,C.ddY(s)),$async$rA)
case 12:v=new j.IE(f,r,s)
x=1
break
case 7:x=13
return A.d($.diu().xT(D.byF,null,null),$async$rA)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.kb(),$async$rA)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a4(D.bYW)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.c8(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbtk(p))
if(B.f.fb(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aV_(t,l,C.ddY(l)),$async$rA)
case 15:v=new j.IE(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bP(null,new C.cND(),!1,d,!0,!1,null,l),$async$rA)
case 16:n=f
v=n==null?null:new C.IE("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bP(null,new C.cNE(),!1,d,!0,!0,null,l),$async$rA)
case 17:m=f
v=m==null?null:new C.IE(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rA,w)},
IE:function IE(d,e,f){this.a=d
this.b=e
this.c=f},
cNC:function cNC(){},
cND:function cND(){},
cNE:function cNE(){},
Oe:function Oe(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bK5:function bK5(d,e){this.a=d
this.b=e},
Zx:function Zx(d){this.a=d},
cyh:function cyh(d,e){this.a=d
this.b=e},
OQ:function OQ(d){this.a=d},
adW:function adW(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c_b:function c_b(d){this.a=d},
c_c:function c_c(d,e){this.a=d
this.b=e},
c_d:function c_d(d){this.a=d},
c_e:function c_e(d){this.a=d},
c_g:function c_g(d){this.a=d},
c_f:function c_f(d,e,f){this.a=d
this.b=e
this.c=f},
Ru:function Ru(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b_L:function b_L(d,e){this.a=d
this.b=e},
b_I:function b_I(d){this.a=d},
b_K:function b_K(d){this.a=d},
b_J:function b_J(d){this.a=d},
b_M:function b_M(d){this.a=d},
dAa(d){return new C.w1(d,A.E(y.N,y.F),new A.aa(A.ji(0,0),0,!1))},
d0t(d){var x,w=J.a6(d)
if(w.gY(d))return null
x=w.dm(d,new C.cU3(),y.N).bv(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
w1:function w1(d,e,f){var _=this
_.x=d
_.y=null
_.z=e
_.Q=null
_.as=f
_.b=null},
bEI:function bEI(){},
bEJ:function bEJ(d){this.a=d},
bEG:function bEG(){},
bEH:function bEH(){},
bEK:function bEK(d,e){this.a=d
this.b=e},
bEL:function bEL(d){this.a=d},
bEF:function bEF(d){this.a=d},
bEO:function bEO(){},
bEP:function bEP(){},
bEM:function bEM(){},
bEN:function bEN(){},
cU3:function cU3(){},
a_A(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a_A=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a4(D.bZj)
x=1
break}x=3
return A.d(A.bP(null,new C.cTn(A.dj(h,0,A.eo(12,"count",y.r),A.a8(h).c).bv(0)),!1,d,!0,!0,null,y.C),$async$a_A)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.wu(d,e,f,u.c,u.d,g,t),$async$a_A)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a_A,w)},
B8:function B8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cTn:function cTn(d){this.a=d},
cTm:function cTm(d,e){this.a=d
this.b=e},
cVY(d,e,f,g,h,i,j,k,l){return new C.ao8(g,d,k,h,i,e,j,l,f,null)},
ao8:function ao8(d,e,f,g,h,i,j,k,l,m){var _=this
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
b_Y:function b_Y(){},
b_V:function b_V(d){this.a=d},
b_X:function b_X(d){this.a=d},
b_W:function b_W(d){this.a=d},
cGI(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.ae)
v=new A.b8(16,16)
u=d[x]
w.push(new A.bH(1,B.ap,A.y(t,A.x(A.a([A.i(u.a,1,B.V,t,t,B.ca,t,t),B.aO,A.i(u.b,t,t,t,t,B.bo,B.a4,t)],s),B.u,B.h,B.l),B.r,t,t,new A.R(B.am,t,t,new A.cI(v,v,v,v),t,t,B.z),t,t,t,D.atB,t,t,t),t))
B.e.n(r,w)}return A.K(r,B.u,B.h,B.l,0,t)},
akS(d,e,f){var x,w=null
if(f){x=A.hh(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.ad,B.bi,w,w,B.d8,w)
x=new A.an(A.hs(A.i(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.cb(B.a3,w,w,B.t,w,w,B.ad,w,w,B.d8)
x=new A.an(A.bC(A.i(d,w,w,w,w,w,w,w),e,x),w)}return A.aG(x,52,w)},
d_q(d,e,f,g){var x=null,w=y.p,v=A.a([new A.d_(1,B.b4,A.i(d,x,x,x,x,B.ca,B.a4,x),x)],w)
if(g)B.e.n(v,A.a([B.dy,D.P4],w))
v=A.a([new A.cj(d,76,e,!1,!0,x),B.aC,A.K(v,B.u,B.h,B.J,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aO,A.i(f,x,x,x,x,B.L,B.a4,x)],w))
return A.bG(B.at,A.a([new A.Q(B.iS,A.bY(A.x(v,B.u,B.h,B.l),x,x),x),D.bOT],w),B.x,B.ay,x)},
cGi(d,e){var x,w,v=null,u=A.aS(d,B.dq,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a0)
w.push(e[x])
B.e.n(s,w)}return A.bE(!0,new A.dX(new A.aQ(0,1/0,0,u.a.b*0.9),A.e_(A.x(s,B.E,B.h,B.l),B.x,v,B.ao,v,B.av),v),v,B.Z,!1)},
aco:function aco(d){this.a=d},
d3m(d){var x,w,v,u
for(x=new A.cf(d),w=y.E,x=new A.af(x,x.gA(0),w.i("af<U.E>")),w=w.i("U.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bD0[B.j.aD(v,5)]},
cVX(d,e,f,g,h,i,j){return new C.ao7(d,i,f,e,g,j,h,null)},
zA:function zA(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ao7:function ao7(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b_O:function b_O(d,e){this.a=d
this.b=e},
b_P:function b_P(d,e){this.a=d
this.b=e},
b_R:function b_R(){},
b_Q:function b_Q(d){this.a=d},
b_N:function b_N(d,e){this.a=d
this.b=e},
Rv:function Rv(d,e){this.c=d
this.a=e},
Kz:function Kz(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aeF:function aeF(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
c8i:function c8i(d,e){this.a=d
this.b=e},
boG:function boG(d,e){this.a=d
this.b=e},
aYC:function aYC(){},
aYD:function aYD(){},
alH:function alH(){},
II:function II(){},
b0t:function b0t(d,e){this.a=d
this.b=e},
acn:function acn(){},
d7b(d,e,f,g,h,i,j,k){return new C.a5v(A.dM_(C.dMJ(),i,j),d,g,h,e,A.alg(e),f,i.i("@<0>").b8(j).b8(k).i("a5v<1,2,3>"))},
bjF(d,e,f,g,h,i,j,k,l,m){return new A.xZ(d,h,f,j,k,g,e,i,l.i("@<0>").b8(m).i("xZ<1,2>"))},
a5v:function a5v(d,e,f,g,h,i,j,k){var _=this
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
H=c[177]
I=c[250]
K=c[154]
E=c[228]
L=c[168]
M=c[166]
N=c[260]
O=c[383]
P=c[155]
Q=c[427]
C=a.updateHolder(c[121],C)
D=c[222]
R=c[378]
S=c[393]
F=c[220]
T=c[399]
C.IE.prototype={
gan(d){return this.c}}
C.Oe.prototype={
t(d){var x=null,w=A.a5(18),v=A.a5(18)
return A.fp(!1,w,!0,new A.Q(B.hA,A.x(A.a([A.y(x,A.b_(this.c,$.ay,x,x,26),B.r,x,x,new A.R(B.am,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aC,A.i(this.d,x,x,x,x,B.iw,x,x)],y.p),B.u,B.h,B.J),x),x,!0,x,x,x,x,x,x,x,x,new C.bK5(this,d),x,x,x,x,x,x,x)}}
C.Zx.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bwi[x]
v=new A.b8(14,14)
s.push(A.fp(!1,new A.cI(v,v,v,v),!0,new A.Q(B.q9,A.asA(w,B.jC,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cyh(d,w),u,u,u,u,u,u,u))}return new A.Q(D.as0,A.x(A.a([D.c7k,B.U,A.SX(1,s,4,8,8,u,B.e1,!0)],t),B.G,B.h,B.J),u)}}
C.OQ.prototype={
P(){return new C.adW(new A.aL(B.as,$.ac()),D.ih)}}
C.adW.prototype={
ag(){this.av()
this.HO("")},
m(){var x=this.d
x.a0$=$.ac()
x.X$=0
this.a9()},
HO(d){return this.bgZ(d)},
bgZ(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$HO=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c_b(s))
v=3
m=B.f.B(d)
l=m.length===0
r=l?"trending":"search"
k=A.p(r)
q=A.E(y.N,y.z)
J.b6(q,"api_key","hesiTgROn0yX7ND3qxoBYcYGpMAouZKa")
J.b6(q,"limit","24")
J.b6(q,"rating","pg")
l=!l
if(l)J.b6(q,"q",m)
if(l)J.b6(q,"lang","pt")
p=A.ajt("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aVr(p,null),$async$HO)
case 6:o=f
q=o
n=y.j.a(J.h(y.P.a(B.bn.j6(0,A.je(A.jc(q.e)).bJ(0,q.w),null)),"data"))
s.p(new C.c_c(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c_d(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c_e(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$HO,w)},
t(d){var x=this,w=null,v=A.aS(d,w,y.w).w,u=A.cz(w,B.aa,!1,w,!0,B.x,w,A.cE(),x.d,w,w,w,w,w,2,D.aEI,B.a1,!0,w,!0,w,!1,w,B.aD,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaTx(),w,!1,w,w,!1,w,!0,w,B.ao,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.aA,w,B.b6,w,B.rW,w,w),t=x.r
if(t!=null)t=A.bY(A.i(t,w,w,w,w,B.mB,B.a4,w),w,w)
else t=x.f?D.bXv:M.b9M(D.bXT,new C.c_g(x),x.e.length,w,w,!1)
return A.aG(new A.Q(D.arZ,A.x(A.a([u,B.ac,A.a1(t,1),B.aC,D.acT],y.p),B.G,B.h,B.l),w),v.a.b*0.62,w)}}
C.Ru.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aS(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b1(s.c,"asset:"))return A.asA(B.f.bB(s.c,6),B.jC,120,120)
if(p==="image"||p==="gif")return A.d2(r,A.i5(A.a5(16),new A.dX(new A.aQ(0,q,0,320),A.iI(s.c,new C.b_J(q),B.bm,r,new C.b_K(q),r,r),r)),B.a1,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b_L(s,d),r,r,r,r,r,r,!1,B.b1)
p=A.a5(16)
x=s.f
w=x?$.ay:B.am
v=A.a5(16)
u=A.b_(Q.OD,x?B.t:$.ay,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.i(t,2,B.V,r,r,A.aM(r,r,x?B.t:B.y,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fp(!1,p,!0,A.y(r,A.K(A.a([u,B.ab,new A.d_(1,B.b4,t,r),B.b5,A.b_(B.vn,x?B.t:B.Y,r,r,18)],y.p),B.u,B.h,B.J,0,r),B.r,r,new A.aQ(0,q,0,1/0),new A.R(w,r,r,v,r,r,B.z),r,r,r,D.aru,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b_M(s),r,r,r,r,r,r,r)},
gan(d){return this.e}}
C.w1.prototype={
d_(){var x=this,w=y.T,v=A.eS(x).G(A.cx($.bc(),new C.bEI(),y.D,w),w)
A.eS(x).NK(new C.bEJ(x))
if(v==null)return B.aa
w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.LU(0,"typing:"+x.x,B.yv).byc(new C.bEK(x,v),"typing")
w.PC(0)
x.y=w
x.Q=A.rk(B.hz,new C.bEL(x))
return B.aa},
akd(){var x,w=this,v=w.z
v.ef(v,new C.bEF(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c3(v,v.r,v.e,A.u(v).i("c3<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aT(w.gZ(0))||!B.e.e3(x,J.dnL(w.gZ(0))))w.sZ(0,x)},
acC(d){var x,w=this,v=w.y,u=A.eS(w).a_(0,$.bc(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.cc(w.as).a<2e6)return
w.as=x
v.aeh(0,"typing",A.S(["id",t,"name",d],y.N,y.z),B.GO).cC(new C.bEO(),new C.bEP(),y.H)},
cX(d){var x=this.y,w=A.eS(this).a_(0,$.bc(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.ji(0,0),0,!1)
x.aeh(0,"typing",A.S(["id",v,"stop",!0],y.N,y.z),B.GO).cC(new C.bEM(),new C.bEN(),y.H)}}
C.B8.prototype={}
C.ao8.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cj(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.d_(1,B.b4,A.i(s.c,1,B.V,r,r,B.a5,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.dy,D.P4],x))
w=A.a([A.K(w,B.u,B.h,B.l,0,r)],x)
v=s.y
if(v!=null){u=A.a5(999)
w.push(new A.Q(B.q5,A.y(r,A.i(v,1,r,r,r,B.jp,r,r),B.r,r,r,new A.R(B.ds,r,r,u,r,r,B.z),r,r,r,B.D0,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.i(v,1,B.V,r,r,A.aM(r,r,B.Y,r,r,r,r,r,r,r,r,13,r,r,B.b2,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.K(A.a([q,B.ai,A.a1(A.x(w,B.G,B.h,B.J),1)],x),B.u,B.h,B.l,0,r)
q=A.a([new A.fb(0,B.d_,B.y.cd(0.06),B.a1j,14)],y.V)
w=A.aS(d,B.b3,y.w).w
v=new C.b_Y().$3(B.qk,"Voltar",new C.b_V(d))
u=s.r
v=A.a([v,B.ai,A.a1(u==null?t:A.aK(t,u,r),1)],x)
B.e.n(v,A.a([B.ai,A.Kw(A.y(B.H,S.P7,B.r,r,r,r,r,44,r,r,r,r,44),r,new C.b_W(s),new C.b_X(s),r,D.bOP,"Mais op\xe7\xf5es",y.N)],x))
return A.y(r,A.x(A.a([A.K(v,B.u,B.h,B.l,0,r)],x),B.E,B.h,B.J),B.r,r,r,new A.R(B.t,r,r,B.tH,q,r,B.z),r,r,r,new A.a_(20,w.r.b+20,20,14),r,r,r)},
gan(d){return this.c}}
C.aco.prototype={
t(d){return B.a9}}
C.zA.prototype={
t(d){var x=null,w=A.aS(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.Q(E.MX,A.i(v,x,x,x,x,A.aM(x,x,C.d3m(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.i(this.c,x,x,x,x,A.aM(x,x,s?B.t:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bj,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.dX(new A.aQ(0,w.a.a*0.78,0,1/0),A.y(x,A.x(o,B.G,B.h,B.J),B.r,x,x,new A.R(r,x,x,new A.cI(F.yn,F.yn,new A.b8(q,q),new A.b8(p,p)),x,x,B.z),x,x,x,new A.a_(14,t,14,10),x,x,x),x)}}
C.ao7.prototype={
ai_(d){if(!P.GU(this.c.a.a)){d.O(y.q).f.a4(D.bYR)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.aK(A.y(B.H,I.vx,B.r,t,t,B.fb,t,44,t,t,t,t,44),u.e,t),B.ab],s))
x=A.a5(24)
w=A.aV(B.y,1.5)
r.push(A.a1(A.y(B.bk,A.cz(t,B.aa,!1,t,!0,B.x,t,A.cE(),u.c,t,t,t,t,t,2,A.j4(t,B.aP,t,B.Z,t,t,t,t,!0,B.aP,t,t,t,t,t,t,!1,t,t,t,t,B.aP,t,t,t,t,t,t,t,t,B.l6,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a1,!0,t,!0,t,!1,t,B.aD,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b_O(u,d),t,!1,t,t,!1,t,!0,t,B.ao,t,t,t,t,t,t,t,t,t,t,t,B.ee,!0,B.aA,t,B.b6,t,B.a9s,t,t),B.r,t,t,new A.R(B.t,t,w,x,t,t,B.z),t,48,t,B.cc,t,t,t),1))
r.push(B.ab)
r.push(A.bo(t,!0,t,A.aK(A.y(B.H,D.aDe,B.r,t,t,B.fb,t,44,t,t,t,t,44),new C.b_P(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a6,t))
v=A.K(r,B.u,B.h,B.l,0,t)
r=A.a([new A.fb(0,B.d_,B.y.cd(0.12),B.mg,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aG(A.ED(B.x,new C.b_Q(u),w,t,B.hZ,B.bG,new C.b_R()),34,t),B.ac],s))
x.push(v)
return A.y(t,A.bE(!0,new A.Q(B.eT,A.x(x,B.E,B.h,B.J),t),t,D.ar_,!1),B.r,t,t,new A.R(B.t,t,t,B.po,r,t,B.z),t,t,t,t,t,t,t)}}
C.Rv.prototype={
t(d){var x=null,w=this.c
return A.amL(B.ft,w==null?D.bWW:new A.Q(D.as2,A.bY(A.i(w,x,x,x,x,B.ke,x,x),x,x),x),B.c4,B.aR)}}
C.Kz.prototype={
P(){return new C.aeF()}}
C.aeF.prototype={
ag(){var x,w=this
w.av()
x=w.a
w.e=x.d
x.c.am(0,w.ga1e())},
bk(d){var x,w,v=this
v.bE(d)
x=d.c
if(x!==v.a.c){w=v.ga1e()
x.a2(0,w)
v.a.c.am(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.a2(0,this.ga1e())
this.a9()},
aTA(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbA(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.c8i(w,x))},
b6c(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aS(x,null,y.w).w
w=this.a
if(x.ax)w.c.hg(0)
else w.c.i3(0,B.ez,T.CD)},
t(d){var x,w,v,u=this,t=null,s=B.j.ah(u.a.d-u.e,0,99),r=y.p,q=A.a([A.ic(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.y(B.H,D.aD8,B.r,t,t,D.afu,t,44,t,t,t,t,44)],r)
if(x){x=A.a5(10)
v=A.aV(B.y,2)
r.push(A.cc(t,A.y(B.H,A.i(""+s,t,t,t,t,B.iw,t,t),B.r,t,B.mX,new A.R(B.t,t,v,x,t,t,B.z),t,20,t,O.Nx,t,t,t),t,t,t,-6,-6,t))}q.push(A.cc(16,A.bo(t,!0,t,A.aK(A.bG(B.at,r,B.r,B.ay,t),u.gb6b(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a6,t),t,t,t,20,t,t))}return A.bG(B.at,q,B.x,B.ay,t)}}
C.boG.prototype={
I(){return"PopupMenuPosition."+this.b}}
C.aYC.prototype={
$1(d){return A.n4(d,null,!0,null,null,y.S,y.z)},
gX0(d){return D.agi},
ay7(d,e,f,g,h){return this.gX0(this).$3$1(e,f,g,h)}}
C.aYD.prototype={
$3$1(d,e,f,g){return C.d7b(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.alH.prototype={}
C.II.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b0t(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.acn.prototype={}
C.a5v.prototype={}
var z=a.updateTypes(["~()","Zx(N)","OQ(N)","D<~>(c)","t<c>()","w1(c)","xZ<0^,1^>(0^(){$allTransitiveDependencies!z<h8>?,argument!M?,dependencies!z<h8>?,from!kN?,isAutoDispose!C,name!c?,retry!bu?(v,M)?})<fr<1^>,M?>"])
C.cNC.prototype={
$1(d){var x=null,w=y.p
return new A.Q(D.asz,A.x(A.a([A.K(A.a([new C.Oe(B.j0,"Foto","photo",x),new C.Oe(D.aBC,"Ficheiro","file",x),new C.Oe(N.jT,"Sticker","sticker",x),new C.Oe(D.aBu,"GIF","gif",x)],w),B.u,B.a0v,B.l,0,x)],w),B.u,B.h,B.J),x)},
$S:67}
C.cND.prototype={
$1(d){return D.cou},
$S:z+1}
C.cNE.prototype={
$1(d){return D.clT},
$S:z+2}
C.bK5.prototype={
$0(){return A.ap(this.b,!1).ap(this.a.e)},
$S:0}
C.cyh.prototype={
$0(){return A.ap(this.a,!1).ap(this.b)},
$S:0}
C.c_b.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c_c.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bd(this.b,y.P),v=A.u(w),w=new A.af(w,w.gA(w),v.i("af<U.E>")),u=y.f,v=v.i("U.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bf(s,new A.W(A.X(J.h(u.a(J.h(u.a(J.h(x,"images")),"fixed_width_small")),"url")),A.X(J.h(u.a(J.h(u.a(J.h(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c_d.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c_e.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c_g.prototype={
$2(d,e){var x=null,w=this.a
return A.fp(!1,x,!0,A.i5(A.a5(10),A.iI(w.e[e].a,x,B.bm,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c_f(w,d,e),x,x,x,x,x,x,x)},
$S:1334}
C.c_f.prototype={
$0(){return A.ap(this.b,!1).ap(this.a.e[this.c].b)},
$S:0}
C.b_L.prototype={
$0(){var x=y.H
return A.ap(this.b,!1).fO(A.tq(new C.b_I(this.a),null,x),x)},
$S:0}
C.b_I.prototype={
$1(d){var x=null
return A.lg(A.cVG(B.an,x,B.t,x),B.an,A.bY(H.cWW(B.Z,A.nL(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1335}
C.b_K.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1336}
C.b_J.prototype={
$3(d,e,f){var x=null
return A.y(x,D.aDo,B.r,B.am,x,x,x,120,x,x,x,x,this.a)},
$S:65}
C.b_M.prototype={
$0(){return A.wr(A.dx(this.a.c,0,null),B.o7,null)},
$S:0}
C.bEI.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bEJ.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aJ(0)
x=w.y
w.y=null
if(x!=null){w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.y_(x).cC(new C.bEG(),new C.bEH(),y.H)}},
$S:0}
C.bEG.prototype={
$1(d){},
$S:109}
C.bEH.prototype={
$1(d){},
$S:14}
C.bEK.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.dZ(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.w(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.w(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.K(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.W(v,new A.aa(Date.now(),0,!1).dK(5e6)))}u.akd()},
$S:230}
C.bEL.prototype={
$1(d){return this.a.akd()},
$S:57}
C.bEF.prototype={
$2(d,e){return e.b.f4(this.a)},
$S:1337}
C.bEO.prototype={
$1(d){},
$S:238}
C.bEP.prototype={
$1(d){},
$S:14}
C.bEM.prototype={
$1(d){},
$S:238}
C.bEN.prototype={
$1(d){},
$S:14}
C.cU3.prototype={
$1(d){return B.e.gJ(d.split(" "))},
$S:25}
C.cTn.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.H)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.i(t.length===0?"Anexo":t,2,B.V,r,r,B.Io,r,r)
s=u.d
s=s==null?r:A.i(s,r,r,r,r,r,r,r)
p.push(A.jm(!1,B.Z,r,r,!0,r,r,r,!0,r,D.aD7,r,r,r,r,new C.cTm(d,u),!1,r,r,r,r,r,s,r,t,r,E.P2,r))}return A.bE(!0,new A.Q(D.as1,A.x(A.a([D.c9Z,B.aw,D.cb_,B.M,new A.d_(1,B.b4,A.d5(p,r,r,r,!1,!0),r)],q),B.G,B.h,B.J),r),r,B.Z,!0)},
$S:29}
C.cTm.prototype={
$0(){return A.ap(this.a,!1).ap(this.b)},
$S:0}
C.b_Y.prototype={
$3(d,e,f){var x=null
return A.kV(A.aK(A.y(B.H,d,B.r,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1338}
C.b_V.prototype={
$0(){return A.i1(this.a,!1)},
$S:0}
C.b_X.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.H)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b_W.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.H)(x),++u){t=x[u].a
r.push(A.boF(A.i(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bOH)
return r},
$S:63}
C.b_O.prototype={
$1(d){return this.a.ai_(this.b)},
$S:3}
C.b_P.prototype={
$0(){return this.a.ai_(this.b)},
$S:0}
C.b_R.prototype={
$2(d,e){return B.ab},
$S:81}
C.b_Q.prototype={
$2(d,e){var x=null,w=this.a,v=A.a5(17),u=A.aV(B.y,1.5)
return A.aK(A.y(B.H,A.i(w.w[e],x,x,x,x,B.dB,x,x),B.r,x,x,new A.R(B.t,x,u,v,x,x,B.z),x,34,x,B.cp,x,x,x),new C.b_N(w,e),x)},
$S:181}
C.b_N.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.c8i.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b0t.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("II.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.adW.prototype,"gaTx","HO",3)
w(C,"dNH","dAa",5)
v(C.w1.prototype,"giG","d_",4)
var t
v(t=C.aeF.prototype,"ga1e","aTA",0)
v(t,"gb6b","b6c",0)
u(C,"dMJ",1,function(){return{$allTransitiveDependencies:B.cH,argument:B.cH,dependencies:B.cH,from:B.cH,isAutoDispose:B.cH,name:B.cH,retry:B.cH}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bjF",function(d,e,f,g,h,i,j,k){return C.bjF(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bjF(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bjF(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.M,[C.IE,C.B8,C.aYC,C.aYD,C.alH])
w(A.bx,[C.cNC,C.cND,C.cNE,C.b_I,C.b_K,C.b_J,C.bEI,C.bEG,C.bEH,C.bEK,C.bEL,C.bEO,C.bEP,C.bEM,C.bEN,C.cU3,C.cTn,C.b_Y,C.b_X,C.b_W,C.b_O])
w(A.G,[C.Oe,C.Zx,C.Ru,C.ao8,C.aco,C.zA,C.ao7,C.Rv])
w(A.bS,[C.bK5,C.cyh,C.c_b,C.c_c,C.c_d,C.c_e,C.c_f,C.b_L,C.b_M,C.bEJ,C.cTm,C.b_V,C.b_P,C.b_N,C.c8i,C.b0t])
w(A.I,[C.OQ,C.Kz])
w(A.a2,[C.adW,C.aeF])
w(A.cJ,[C.c_g,C.bEF,C.b_R,C.b_Q])
v(C.w1,A.fr)
v(C.boG,A.fi)
v(C.acn,A.kN)
v(C.II,C.acn)
v(C.a5v,C.II)
x(C.acn,C.alH)})()
A.bF(b.typeUniverse,JSON.parse('{"Zx":{"G":[],"e":[],"f":[]},"OQ":{"I":[],"e":[],"f":[]},"Oe":{"G":[],"e":[],"f":[]},"adW":{"a2":["OQ"]},"Ru":{"G":[],"e":[],"f":[]},"w1":{"fr":["t<c>"]},"ao8":{"G":[],"e":[],"f":[]},"aco":{"G":[],"e":[],"f":[]},"Kz":{"I":[],"e":[],"f":[]},"zA":{"G":[],"e":[],"f":[]},"ao7":{"G":[],"e":[],"f":[]},"Rv":{"G":[],"e":[],"f":[]},"aeF":{"a2":["Kz"]},"II":{"kN":[],"h8":[],"Hf":[],"lL":[]},"a5v":{"II":["1","2","2","3","2","xZ<1,2>"],"kN":[],"h8":[],"Hf":[],"lL":[],"II.0":"1"}}'))
A.ajk(b.typeUniverse,JSON.parse('{"alH":5,"acn":6}'))
var y=(function rtii(){var x=A.B
return{D:x("cH"),E:x("cf"),V:x("r<fb>"),X:x("r<pD<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dS"),S:x("fr<@>"),F:x("+(c,aa)"),C:x("B8"),N:x("c"),q:x("df"),z:x("@"),r:x("v"),B:x("IE?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.caz=new A.F("Powered by GIPHY",null,G.Im,null,null,null,null,null,null,null)
D.acT=new A.dp(B.e3,null,null,D.caz,null)
D.afu=new A.R(B.y,null,null,null,B.jY,null,B.aq)
D.Kw=new C.aYC()
D.agi=new C.aYD()
D.ar_=new A.a_(0,0,0,24)
D.aru=new A.a_(12,10,14,10)
D.arZ=new A.a_(16,16,16,12)
D.as0=new A.a_(16,16,16,24)
D.as1=new A.a_(16,16,16,8)
D.as2=new A.a_(16,2,16,8)
D.asz=new A.a_(20,18,20,24)
D.atB=new A.a_(8,12,8,12)
D.aBu=new A.b3(57404,"HeroiconsSolid",null,!1)
D.aBC=new A.b3(57436,"HeroiconsSolid",null,!1)
D.P4=new A.b2(B.hE,18,B.a3,null,"Verificado",null)
D.aD7=new A.b2(B.ff,null,B.Y,null,null,null)
D.aBk=new A.b3(57347,"HeroiconsSolid",null,!1)
D.aD8=new A.b2(D.aBk,20,B.t,null,null,null)
D.aDe=new A.b2(B.o_,20,B.t,null,null,null)
D.aDo=new A.b2(B.j0,null,B.Y,null,null,null)
D.aCc=new A.b2(B.vq,null,null,null,null,null)
D.aEI=new A.dR(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aCc,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bwi=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.byF=x([],A.B("r<daS>"))
D.byJ=x([],A.B("r<+(c,~())>"))
D.ih=x([],y.L)
D.alG=new A.Y(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.C)
D.ams=new A.Y(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.C)
D.anw=new A.Y(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.C)
D.am6=new A.Y(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.C)
D.bD0=x([D.alG,B.du,D.ams,D.anw,D.am6],A.B("r<Y>"))
D.bOH=new A.jL("report",!0,R.aaE,null,A.B("jL<c>"))
D.bOP=new C.boG(1,"under")
D.ckW=new C.aco(null)
D.bOT=new A.eK(null,0,0,null,null,null,D.ckW,null)
D.bWW=new A.bR(1/0,null,null,null)
D.bXv=new L.Bo(12,3,null)
D.bXT=new A.Br(3,6,6,1,null)
D.cag=new A.F("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.bYR=new A.bJ(D.cag,null,null,null,null,null,null,null,null,null,null,null,null,B.S,!1,null,null,null,B.x,null)
D.cbT=new A.F("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.bYW=new A.bJ(D.cbT,null,null,null,null,null,null,null,null,null,null,null,null,B.S,!1,null,null,null,B.x,null)
D.c8Z=new A.F("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.bZj=new A.bJ(D.c8Z,null,null,null,null,null,null,null,null,null,null,null,null,B.S,!1,null,null,null,B.x,null)
D.c7k=new A.F("Stickers",null,B.a5,null,null,null,null,null,null,null)
D.c9Z=new A.F("Que mensagem queres denunciar?",null,B.fU,null,null,null,null,null,null,null)
D.cb_=new A.F("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.L,null,null,null,null,null,null,null)
D.clT=new C.OQ(null)
D.cou=new C.Zx(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0B","CT",()=>D.Kw.ay7(0,C.dNH(),A.B("w1"),A.B("t<c>"),y.N))})()};
(a=>{a["jfKVYiv25XzRNo4WXNt4KNTn28k="]=a.current})($__dart_deferred_initializers__);