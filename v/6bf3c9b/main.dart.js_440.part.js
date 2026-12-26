((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,E,K,L,M,N,O,C={
dI8(){var x,w=$.I0(),v=J.nQ(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aO(B.j.hD(w.pD(256),16),2,"0")
return B.e.hz(v)},
aV8(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aV8=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.P()
q=r.b
q===$&&A.b()
q=q.gbs().e.a
u=(q==null?null:q.r).a
t=B.f.u(e,".")?B.e.ga5(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dI8()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.R("chat-attachments")
x=3
return A.d(q.yf(s,d,new A.qB("3600",!1,f)),$async$aV8)
case 3:r=r.b.ay
r===$&&A.b()
v=r.R("chat-attachments").Ci(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aV8,w)},
de5(d){var x,w=B.e.ga5(d.split(".")).toLowerCase()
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
rD(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$rD=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bO(null,new C.cNF(),!1,d,!0,!1,null,l),$async$rD)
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
return A.d(new A.mX().aBC(85,2048,B.fD),$async$rD)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.kg(),$async$rD)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fa(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aV8(t,s,C.de5(s)),$async$rD)
case 12:v=new j.IC(f,r,s)
x=1
break
case 7:x=13
return A.d($.diC().xV(D.byQ,null,null),$async$rD)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.kg(),$async$rD)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a4(D.bYT)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.c9(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbtz(p))
if(B.f.fa(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aV8(t,l,C.de5(l)),$async$rD)
case 15:v=new j.IC(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bO(null,new C.cNG(),!1,d,!0,!1,null,l),$async$rD)
case 16:n=f
v=n==null?null:new C.IC("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bO(null,new C.cNH(),!1,d,!0,!0,null,l),$async$rD)
case 17:m=f
v=m==null?null:new C.IC(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rD,w)},
IC:function IC(d,e,f){this.a=d
this.b=e
this.c=f},
cNF:function cNF(){},
cNG:function cNG(){},
cNH:function cNH(){},
Oa:function Oa(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bKq:function bKq(d,e){this.a=d
this.b=e},
ZK:function ZK(d){this.a=d},
cyS:function cyS(d,e){this.a=d
this.b=e},
OO:function OO(d){this.a=d},
ae9:function ae9(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c_y:function c_y(d){this.a=d},
c_z:function c_z(d,e){this.a=d
this.b=e},
c_A:function c_A(d){this.a=d},
c_B:function c_B(d){this.a=d},
c_D:function c_D(d){this.a=d},
c_C:function c_C(d,e,f){this.a=d
this.b=e
this.c=f},
Rt:function Rt(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b_U:function b_U(d,e){this.a=d
this.b=e},
b_R:function b_R(d){this.a=d},
b_T:function b_T(d){this.a=d},
b_S:function b_S(d){this.a=d},
b_V:function b_V(d){this.a=d},
dAe(d){return new C.w6(d,A.E(y.N,y.F),new A.ab(A.jk(0,0),0,!1))},
d0w(d){var x,w=J.a6(d)
if(w.gY(d))return null
x=w.dq(d,new C.cU5(),y.N).bx(0)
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
bF2:function bF2(){},
bF3:function bF3(d){this.a=d},
bF0:function bF0(){},
bF1:function bF1(){},
bF4:function bF4(d,e){this.a=d
this.b=e},
bF5:function bF5(d){this.a=d},
bF_:function bF_(d){this.a=d},
bF8:function bF8(){},
bF9:function bF9(){},
bF6:function bF6(){},
bF7:function bF7(){},
cU5:function cU5(){},
a_K(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a_K=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a4(D.bZg)
x=1
break}x=3
return A.d(A.bO(null,new C.cTp(A.dv(h,0,A.eu(12,"count",y.r),A.a8(h).c).bx(0)),!1,d,!0,!0,null,y.C),$async$a_K)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(I.wx(d,e,f,u.c,u.d,g,t),$async$a_K)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a_K,w)},
B7:function B7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cTp:function cTp(d){this.a=d},
cTo:function cTo(d,e){this.a=d
this.b=e},
cW0(d,e,f,g,h,i,j,k,l){return new C.aoo(g,d,k,h,i,e,j,l,f,null)},
aoo:function aoo(d,e,f,g,h,i,j,k,l,m){var _=this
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
b06:function b06(){},
b03:function b03(d){this.a=d},
b05:function b05(d){this.a=d},
b04:function b04(d){this.a=d},
cGT(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.ac)
v=new A.ba(16,16)
u=d[x]
w.push(new A.bI(1,B.at,A.A(t,A.x(A.a([A.h(u.a,1,B.a1,t,t,B.cc,t,t),B.aP,A.h(u.b,t,t,t,t,B.bk,B.a3,t)],s),B.u,B.h,B.l),B.r,t,t,new A.Q(B.ap,t,t,new A.cI(v,v,v,v),t,t,B.z),t,t,t,D.au5,t,t,t),t))
B.e.n(r,w)}return A.M(r,B.u,B.h,B.l,0,t)},
al4(d,e,f){var x,w=null
if(f){x=A.fY(w,w,w,w,w,w,w,w,w,B.x,w,w,w,w,B.aa,B.bi,w,w,B.de,w)
x=new A.am(A.ht(A.h(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.cd(B.x,w,w,B.t,w,w,B.aa,w,w,B.de)
x=new A.am(A.bE(A.h(d,w,w,w,w,w,w,w),e,x),w)}return A.aG(x,52,w)},
d_t(d,e,f,g){var x=null,w=y.p,v=A.a([new A.dc(1,B.be,A.h(d,x,x,x,x,B.cc,B.a3,x),x)],w)
if(g)B.e.n(v,A.a([B.dM,D.Pj],w))
v=A.a([new A.cg(d,76,e,!1,!0,x),B.aD,A.M(v,B.u,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aP,A.h(f,x,x,x,x,B.L,B.a3,x)],w))
return new A.bx(B.av,x,B.aB,B.y,A.a([new A.S(B.iM,A.bZ(A.x(v,B.u,B.h,B.l),x,x),x),D.bP_],w),x)},
cGA(d,e){var x,w,v=null,u=A.aS(d,B.dD,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a0)
w.push(e[x])
B.e.n(s,w)}return A.bF(!0,new A.dX(new A.aP(0,1/0,0,u.a.b*0.9),A.dT(A.x(s,B.E,B.h,B.l),B.y,v,B.ak,v,B.au),v),v,B.Y,!1)},
acx:function acx(d){this.a=d},
d3r(d){var x,w,v,u
for(x=new A.cf(d),w=y.E,x=new A.aj(x,x.gA(0),w.i("aj<V.E>")),w=w.i("V.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bDb[B.j.aD(v,5)]},
cW_(d,e,f,g,h,i,j){return new C.aon(d,i,f,e,g,j,h,null)},
zz:function zz(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aon:function aon(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b_X:function b_X(d,e){this.a=d
this.b=e},
b_Y:function b_Y(d,e){this.a=d
this.b=e},
b0_:function b0_(){},
b_Z:function b_Z(d){this.a=d},
b_W:function b_W(d,e){this.a=d
this.b=e},
Ru:function Ru(d,e){this.c=d
this.a=e},
Ku:function Ku(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aeU:function aeU(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
c8E:function c8E(d,e){this.a=d
this.b=e},
bp_:function bp_(d,e){this.a=d
this.b=e},
aYL:function aYL(){},
aYM:function aYM(){},
alW:function alW(){},
IG:function IG(){},
b0C:function b0C(d,e){this.a=d
this.b=e},
acw:function acw(){},
d7i(d,e,f,g,h,i,j,k){return new C.a5K(A.dLV(C.dMC(),i,j),d,g,h,e,A.als(e),f,i.i("@<0>").b7(j).b7(k).i("a5K<1,2,3>"))},
bjS(d,e,f,g,h,i,j,k,l,m){return new A.xW(d,h,f,j,k,g,e,i,l.i("@<0>").b7(m).i("xW<1,2>"))},
a5K:function a5K(d,e,f,g,h,i,j,k){var _=this
_.as=d
_.at=e
_.b=f
_.c=g
_.d=h
_.e=i
_.f=j
_.$ti=k}},D,P,Q,F,R
J=c[1]
A=c[0]
B=c[2]
G=c[387]
H=c[179]
I=c[155]
E=c[237]
K=c[170]
L=c[168]
M=c[270]
N=c[156]
O=c[435]
C=a.updateHolder(c[122],C)
D=c[231]
P=c[385]
Q=c[397]
F=c[229]
R=c[405]
C.IC.prototype={
gau(d){return this.c}}
C.Oa.prototype={
t(d){var x=null,w=A.a4(18),v=A.a4(18)
return A.f_(!1,w,!0,new A.S(B.hD,A.x(A.a([A.A(x,A.b_(this.c,$.ay,x,x,26),B.r,x,x,new A.Q(B.ap,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aD,A.h(this.d,x,x,x,x,B.jp,x,x)],y.p),B.u,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bKq(this,d),x,x,x,x,x,x,x)}}
C.ZK.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bwB[x]
v=new A.ba(14,14)
s.push(A.f_(!1,new A.cI(v,v,v,v),!0,new A.S(B.q8,A.asO(w,B.jF,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cyS(d,w),u,u,u,u,u,u,u))}return new A.S(D.asy,A.x(A.a([D.c7k,B.S,A.SV(1,s,4,8,8,u,B.dY,!0)],t),B.G,B.h,B.I),u)}}
C.OO.prototype={
P(){return new C.ae9(new A.aI(B.an,$.aa()),D.ig)}}
C.ae9.prototype={
ae(){this.aq()
this.HV("")},
m(){var x=this.d
x.a_$=$.aa()
x.X$=0
this.a7()},
HV(d){return this.bhe(d)},
bhe(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$HV=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c_y(s))
v=3
m=B.f.C(d)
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
p=A.ajE("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aVB(p,null),$async$HV)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bo.j8(0,A.jh(A.je(q.e)).bI(0,q.w),null)),"data"))
s.p(new C.c_z(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c_A(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c_B(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$HV,w)},
t(d){var x=this,w=null,v=A.aS(d,w,y.w).w,u=A.cs(w,B.a7,!1,w,!0,B.y,w,A.cv(),x.d,w,w,w,w,w,2,D.aEX,B.a_,!0,w,!0,w,!1,w,B.aC,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaTL(),w,!1,w,w,!1,w,!0,w,B.ak,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.ax,w,B.b2,w,B.rZ,w,w),t=x.r
if(t!=null)t=A.bZ(A.h(t,w,w,w,w,B.mt,B.a3,w),w,w)
else t=x.f?D.bXt:L.ba_(D.bXR,new C.c_D(x),x.e.length,w,w,!1)
return A.aG(new A.S(D.asw,A.x(A.a([u,B.ad,A.a5(t,1),B.aD,D.ad5],y.p),B.G,B.h,B.l),w),v.a.b*0.62,w)}}
C.Rt.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aS(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b2(s.c,"asset:"))return A.asO(B.f.bB(s.c,6),B.jF,120,120)
if(p==="image"||p==="gif")return A.d4(r,A.hV(A.a4(16),new A.dX(new A.aP(0,q,0,320),A.ju(s.c,new C.b_S(q),B.bt,r,new C.b_T(q),r,r),r),B.bh),B.a_,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b_U(s,d),r,r,r,r,r,r,!1,B.aZ)
p=A.a4(16)
x=s.f
w=x?$.ay:B.ap
v=A.a4(16)
u=A.b_(O.OR,x?B.t:$.ay,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.h(t,2,B.a1,r,r,A.aH(r,r,x?B.t:B.x,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.f_(!1,p,!0,A.A(r,A.M(A.a([u,B.ab,new A.dc(1,B.be,t,r),B.bf,A.b_(B.vl,x?B.t:B.X,r,r,18)],y.p),B.u,B.h,B.I,0,r),B.r,r,new A.aP(0,q,0,1/0),new A.Q(w,r,r,v,r,r,B.z),r,r,r,D.as1,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b_V(s),r,r,r,r,r,r,r)},
gau(d){return this.e}}
C.w6.prototype={
d0(){var x=this,w=y.T,v=A.eT(x).G(A.cB($.bc(),new C.bF2(),y.D,w),w)
A.eT(x).NQ(new C.bF3(x))
if(v==null)return B.a7
w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.M_(0,"typing:"+x.x,B.yn).byq(new C.bF4(x,v),"typing")
w.PJ(0)
x.y=w
x.Q=A.rm(B.hz,new C.bF5(x))
return B.a7},
akq(){var x,w=this,v=w.z
v.ef(v,new C.bF_(new A.ab(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c5(v,v.r,v.e,A.u(v).i("c5<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aT(w.gZ(0))||!B.e.e4(x,J.dnQ(w.gZ(0))))w.sZ(0,x)},
acM(d){var x,w=this,v=w.y,u=A.eT(w).a0(0,$.bc(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.ab(Date.now(),0,!1)
if(x.cd(w.as).a<2e6)return
w.as=x
v.aes(0,"typing",A.R(["id",t,"name",d],y.N,y.z),B.GT).cG(new C.bF8(),new C.bF9(),y.H)},
cZ(d){var x=this.y,w=A.eT(this).a0(0,$.bc(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.ab(A.jk(0,0),0,!1)
x.aes(0,"typing",A.R(["id",v,"stop",!0],y.N,y.z),B.GT).cG(new C.bF6(),new C.bF7(),y.H)}}
C.B7.prototype={}
C.aoo.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cg(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.dc(1,B.be,A.h(s.c,1,B.a1,r,r,B.a8,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.dM,D.Pj],x))
w=A.a([A.M(w,B.u,B.h,B.l,0,r)],x)
v=s.y
if(v!=null){u=A.a4(999)
w.push(new A.S(B.uT,A.A(r,A.h(v,1,r,r,r,B.jo,r,r),B.r,r,r,new A.Q(B.d5,r,r,u,r,r,B.z),r,r,r,B.CY,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.h(v,1,B.a1,r,r,A.aH(r,r,B.X,r,r,r,r,r,r,r,r,13,r,r,B.b1,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.M(A.a([q,B.aj,A.a5(A.x(w,B.G,B.h,B.I),1)],x),B.u,B.h,B.l,0,r)
q=A.a([new A.d3(0,B.bn,B.x.c3(0.06),B.Gk,14)],y.V)
w=A.aS(d,B.b3,y.w).w
v=new C.b06().$3(B.E7,"Voltar",new C.b03(d))
u=s.r
v=A.a([v,B.aj,A.a5(u==null?t:A.aO(t,u,r),1)],x)
B.e.n(v,A.a([B.aj,A.Et(A.A(B.J,Q.E8,B.r,r,r,B.c9,r,44,r,r,r,r,44),r,new C.b04(s),new C.b05(s),r,D.bOW,"Mais op\xe7\xf5es",y.N)],x))
return A.A(r,A.x(A.a([A.M(v,B.u,B.h,B.l,0,r)],x),B.E,B.h,B.I),B.r,r,r,new A.Q(B.t,r,r,B.tJ,q,r,B.z),r,r,r,new A.a2(20,w.r.b+20,20,14),r,r,r)},
gau(d){return this.c}}
C.acx.prototype={
t(d){return B.a9}}
C.zz.prototype={
t(d){var x=null,w=A.aS(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.x:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.S(E.N5,A.h(v,x,x,x,x,A.aH(x,x,C.d3r(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.h(this.c,x,x,x,x,A.aH(x,x,s?B.t:B.x,x,x,x,x,x,x,x,x,15,x,x,B.bm,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.dX(new A.aP(0,w.a.a*0.78,0,1/0),A.A(x,A.x(o,B.G,B.h,B.I),B.r,x,x,new A.Q(r,x,x,new A.cI(F.yg,F.yg,new A.ba(q,q),new A.ba(p,p)),x,x,B.z),x,x,x,new A.a2(14,t,14,10),x,x,x),x)}}
C.aon.prototype={
aib(d){if(!N.GT(this.c.a.a)){d.O(y.q).f.a4(D.bYO)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.aO(A.A(B.J,B.nZ,B.r,t,t,B.c9,t,44,t,t,t,t,44),u.e,t),B.ab],s))
x=A.a4(24)
w=A.aW(B.x,1.5)
r.push(A.a5(A.A(B.bj,A.cs(t,B.a7,!1,t,!0,B.y,t,A.cv(),u.c,t,t,t,t,t,2,A.iU(t,B.aQ,t,B.Y,t,t,t,t,!0,B.aQ,t,t,t,t,t,t,!1,t,t,t,t,B.aQ,t,t,t,t,t,t,t,t,B.l4,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a_,!0,t,!0,t,!1,t,B.aC,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b_X(u,d),t,!1,t,t,!1,t,!0,t,B.ak,t,t,t,t,t,t,t,t,t,t,t,B.eI,!0,B.ax,t,B.b2,t,B.a9J,t,t),B.r,t,t,new A.Q(B.t,t,w,x,t,t,B.z),t,48,t,B.c2,t,t,t),1))
r.push(B.ab)
r.push(A.bj(t,!0,t,A.aO(A.A(B.J,D.aDx,B.r,t,t,B.c9,t,44,t,t,t,t,44),new C.b_Y(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a4,t))
v=A.M(r,B.u,B.h,B.l,0,t)
r=A.a([new A.d3(0,B.bn,B.x.c3(0.12),B.k7,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aG(A.a4P(B.y,new C.b_Z(u),w,t,B.iy,B.bQ,new C.b0_()),34,t),B.ad],s))
x.push(v)
return A.A(t,A.bF(!0,new A.S(B.eS,A.x(x,B.E,B.h,B.I),t),t,D.arC,!1),B.r,t,t,new A.Q(B.t,t,t,B.po,r,t,B.z),t,t,t,t,t,t,t)}}
C.Ru.prototype={
t(d){var x=null,w=this.c
return A.an_(B.fu,w==null?D.bWS:new A.S(D.asA,A.bZ(A.h(w,x,x,x,x,B.jr,x,x),x,x),x),B.ca,B.aJ)}}
C.Ku.prototype={
P(){return new C.aeU()}}
C.aeU.prototype={
ae(){var x,w=this
w.aq()
x=w.a
w.e=x.d
x.c.am(0,w.ga1p())},
bh(d){var x,w,v=this
v.bC(d)
x=d.c
if(x!==v.a.c){w=v.ga1p()
x.a2(0,w)
v.a.c.am(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.a2(0,this.ga1p())
this.a7()},
aTO(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbz(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.c8E(w,x))},
b6t(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aS(x,null,y.w).w
w=this.a
if(x.ax)w.c.hg(0)
else w.c.i4(0,B.ez,R.CA)},
t(d){var x,w,v,u=this,t=null,s=B.j.ah(u.a.d-u.e,0,99),r=y.p,q=A.a([A.iW(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.A(B.J,D.aDs,B.r,t,t,D.afD,t,44,t,t,t,t,44)],r)
if(x){x=A.a4(10)
v=A.aW(B.x,2)
r.push(A.cb(t,A.A(B.J,A.h(""+s,t,t,t,t,B.jp,t,t),B.r,t,B.lo,new A.Q(B.t,t,v,x,t,t,B.z),t,20,t,B.CV,t,t,t),t,t,t,-6,-6,t))}q.push(A.cb(16,A.bj(t,!0,t,A.aO(new A.bx(B.av,t,B.aB,B.r,r,t),u.gb6s(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a4,t),t,t,t,20,t,t))}return new A.bx(B.av,t,B.aB,B.y,q,t)}}
C.bp_.prototype={
I(){return"PopupMenuPosition."+this.b}}
C.aYL.prototype={
$1(d){return A.n3(d,null,!0,null,null,y.S,y.z)},
gX9(d){return D.ah_},
aym(d,e,f,g,h){return this.gX9(this).$3$1(e,f,g,h)}}
C.aYM.prototype={
$3$1(d,e,f,g){return C.d7i(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.alW.prototype={}
C.IG.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b0C(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.acw.prototype={}
C.a5K.prototype={}
var z=a.updateTypes(["~()","ZK(N)","OO(N)","D<~>(c)","t<c>()","w6(c)","xW<0^,1^>(0^(){$allTransitiveDependencies!z<hb>?,argument!L?,dependencies!z<hb>?,from!kS?,isAutoDispose!C,name!c?,retry!bw?(v,L)?})<fq<1^>,L?>"])
C.cNF.prototype={
$1(d){var x=null,w=y.p
return new A.S(D.at2,A.x(A.a([A.M(A.a([new C.Oa(B.iX,"Foto","photo",x),new C.Oa(D.aC5,"Ficheiro","file",x),new C.Oa(M.jY,"Sticker","sticker",x),new C.Oa(D.aBY,"GIF","gif",x)],w),B.u,B.a0H,B.l,0,x)],w),B.u,B.h,B.I),x)},
$S:72}
C.cNG.prototype={
$1(d){return D.coB},
$S:z+1}
C.cNH.prototype={
$1(d){return D.clX},
$S:z+2}
C.bKq.prototype={
$0(){return A.an(this.b,!1).ao(this.a.e)},
$S:0}
C.cyS.prototype={
$0(){return A.an(this.a,!1).ao(this.b)},
$S:0}
C.c_y.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c_z.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bk(this.b,y.P),v=A.u(w),w=new A.aj(w,w.gA(w),v.i("aj<V.E>")),u=y.f,v=v.i("V.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bo(s,new A.Y(A.Z(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.Z(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c_A.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c_B.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c_D.prototype={
$2(d,e){var x=null,w=this.a
return A.f_(!1,x,!0,A.hV(A.a4(10),A.ju(w.e[e].a,x,B.bt,x,x,x,x),B.bh),x,!0,x,x,x,x,x,x,x,x,new C.c_C(w,d,e),x,x,x,x,x,x,x)},
$S:1318}
C.c_C.prototype={
$0(){return A.an(this.b,!1).ao(this.a.e[this.c].b)},
$S:0}
C.b_U.prototype={
$0(){var x=y.H
return A.an(this.b,!1).fM(A.tu(new C.b_R(this.a),null,x),x)},
$S:0}
C.b_R.prototype={
$1(d){var x=null
return A.lo(A.cVJ(B.am,x,B.t,x),B.am,A.bZ(H.cX0(B.Y,A.or(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1319}
C.b_T.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1320}
C.b_S.prototype={
$3(d,e,f){var x=null
return A.A(x,D.aDF,B.r,B.ap,x,x,x,120,x,x,x,x,this.a)},
$S:70}
C.b_V.prototype={
$0(){return A.za(A.dy(this.a.c,0,null),B.qq,null)},
$S:0}
C.bF2.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:17}
C.bF3.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aJ(0)
x=w.y
w.y=null
if(x!=null){w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.y3(x).cG(new C.bF0(),new C.bF1(),y.H)}},
$S:0}
C.bF0.prototype={
$1(d){},
$S:111}
C.bF1.prototype={
$1(d){},
$S:13}
C.bF4.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.dZ(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.w(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.w(t.h(0,"name"))
x=u==null?null:B.f.C(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.K(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.Y(v,new A.ab(Date.now(),0,!1).e8(5e6)))}u.akq()},
$S:263}
C.bF5.prototype={
$1(d){return this.a.akq()},
$S:59}
C.bF_.prototype={
$2(d,e){return e.b.fp(this.a)},
$S:1321}
C.bF8.prototype={
$1(d){},
$S:218}
C.bF9.prototype={
$1(d){},
$S:13}
C.bF6.prototype={
$1(d){},
$S:218}
C.bF7.prototype={
$1(d){},
$S:13}
C.cU5.prototype={
$1(d){return B.e.gJ(d.split(" "))},
$S:26}
C.cTp.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
t=B.f.C(u.b)
t=A.h(t.length===0?"Anexo":t,2,B.a1,r,r,B.Iu,r,r)
s=u.d
s=s==null?r:A.h(s,r,r,r,r,r,r,r)
p.push(A.jo(!1,B.Y,r,r,!0,r,r,r,!0,r,D.aDr,r,r,r,r,new C.cTo(d,u),!1,r,r,r,r,r,s,r,t,r,E.Ph,r))}return A.bF(!0,new A.S(D.asz,A.x(A.a([D.ca0,B.ar,D.cb1,B.M,new A.dc(1,B.be,A.cX(p,r,r,r,r,!1,!0),r)],q),B.G,B.h,B.I),r),r,B.Y,!0)},
$S:33}
C.cTo.prototype={
$0(){return A.an(this.a,!1).ao(this.b)},
$S:0}
C.b06.prototype={
$3(d,e,f){var x=null
return A.kB(A.aO(A.A(B.J,d,B.r,x,x,B.c9,x,44,x,x,x,x,44),f,x),x,e)},
$S:1322}
C.b03.prototype={
$0(){return A.iK(this.a,!1)},
$S:0}
C.b05.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b04.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u].a
r.push(A.boZ(A.h(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bOO)
return r},
$S:61}
C.b_X.prototype={
$1(d){return this.a.aib(this.b)},
$S:3}
C.b_Y.prototype={
$0(){return this.a.aib(this.b)},
$S:0}
C.b0_.prototype={
$2(d,e){return B.ab},
$S:110}
C.b_Z.prototype={
$2(d,e){var x=null,w=this.a,v=A.a4(17),u=A.aW(B.x,1.5)
return A.aO(A.A(B.J,A.h(w.w[e],x,x,x,x,B.dy,x,x),B.r,x,x,new A.Q(B.t,x,u,v,x,x,B.z),x,34,x,B.cF,x,x,x),new C.b_W(w,e),x)},
$S:287}
C.b_W.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.c8E.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b0C.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("IG.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.ae9.prototype,"gaTL","HV",3)
w(C,"dNz","dAe",5)
v(C.w6.prototype,"giH","d0",4)
var t
v(t=C.aeU.prototype,"ga1p","aTO",0)
v(t,"gb6s","b6t",0)
u(C,"dMC",1,function(){return{$allTransitiveDependencies:B.cM,argument:B.cM,dependencies:B.cM,from:B.cM,isAutoDispose:B.cM,name:B.cM,retry:B.cM}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bjS",function(d,e,f,g,h,i,j,k){return C.bjS(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bjS(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bjS(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.L,[C.IC,C.B7,C.aYL,C.aYM,C.alW])
w(A.bt,[C.cNF,C.cNG,C.cNH,C.b_R,C.b_T,C.b_S,C.bF2,C.bF0,C.bF1,C.bF4,C.bF5,C.bF8,C.bF9,C.bF6,C.bF7,C.cU5,C.cTp,C.b06,C.b05,C.b04,C.b_X])
w(A.G,[C.Oa,C.ZK,C.Rt,C.aoo,C.acx,C.zz,C.aon,C.Ru])
w(A.bT,[C.bKq,C.cyS,C.c_y,C.c_z,C.c_A,C.c_B,C.c_C,C.b_U,C.b_V,C.bF3,C.cTo,C.b03,C.b_Y,C.b_W,C.c8E,C.b0C])
w(A.H,[C.OO,C.Ku])
w(A.a0,[C.ae9,C.aeU])
w(A.cJ,[C.c_D,C.bF_,C.b0_,C.b_Z])
v(C.w6,A.fq)
v(C.bp_,A.fj)
v(C.acw,A.kS)
v(C.IG,C.acw)
v(C.a5K,C.IG)
x(C.acw,C.alW)})()
A.bD(b.typeUniverse,JSON.parse('{"ZK":{"G":[],"e":[],"f":[]},"OO":{"H":[],"e":[],"f":[]},"Oa":{"G":[],"e":[],"f":[]},"ae9":{"a0":["OO"]},"Rt":{"G":[],"e":[],"f":[]},"w6":{"fq":["t<c>"]},"aoo":{"G":[],"e":[],"f":[]},"acx":{"G":[],"e":[],"f":[]},"Ku":{"H":[],"e":[],"f":[]},"zz":{"G":[],"e":[],"f":[]},"aon":{"G":[],"e":[],"f":[]},"Ru":{"G":[],"e":[],"f":[]},"aeU":{"a0":["Ku"]},"IG":{"kS":[],"hb":[],"He":[],"lQ":[]},"a5K":{"IG":["1","2","2","3","2","xW<1,2>"],"kS":[],"hb":[],"He":[],"lQ":[],"IG.0":"1"}}'))
A.Q0(b.typeUniverse,JSON.parse('{"alW":5,"acw":6}'))
var y=(function rtii(){var x=A.B
return{D:x("cH"),E:x("cf"),V:x("r<d3>"),X:x("r<pH<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a3<c,@>"),f:x("a3<@,@>"),w:x("dS"),S:x("fq<@>"),F:x("+(c,ab)"),C:x("B7"),N:x("c"),q:x("dj"),z:x("@"),r:x("v"),B:x("IC?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.caA=new A.F("Powered by GIPHY",null,G.Is,null,null,null,null,null,null,null)
D.ad5=new A.db(B.dQ,null,null,D.caA,null)
D.afD=new A.Q(B.x,null,null,null,B.ie,null,B.ao)
D.KC=new C.aYL()
D.ah_=new C.aYM()
D.arC=new A.a2(0,0,0,24)
D.as1=new A.a2(12,10,14,10)
D.asw=new A.a2(16,16,16,12)
D.asy=new A.a2(16,16,16,24)
D.asz=new A.a2(16,16,16,8)
D.asA=new A.a2(16,2,16,8)
D.at2=new A.a2(20,18,20,24)
D.au5=new A.a2(8,12,8,12)
D.aBY=new A.b2(57404,"HeroiconsSolid",null,!1)
D.aC5=new A.b2(57436,"HeroiconsSolid",null,!1)
D.Pj=new A.b8(B.hH,18,B.bB,null,"Verificado",null)
D.aDr=new A.b8(B.ff,null,B.X,null,null,null)
D.aBM=new A.b2(57347,"HeroiconsSolid",null,!1)
D.aDs=new A.b8(D.aBM,20,B.t,null,null,null)
D.aDx=new A.b8(B.nW,20,B.t,null,null,null)
D.aDF=new A.b8(B.iX,null,B.X,null,null,null)
D.aCF=new A.b8(B.vp,null,null,null,null,null)
D.aEX=new A.dF(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aCF,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bwB=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.byQ=x([],A.B("r<db0>"))
D.byU=x([],A.B("r<+(c,~())>"))
D.ig=x([],y.L)
D.aml=new A.W(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.C)
D.an8=new A.W(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.C)
D.aoa=new A.W(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.C)
D.amM=new A.W(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.C)
D.bDb=x([D.aml,B.d6,D.an8,D.aoa,D.amM],A.B("r<W>"))
D.bOO=new A.jO("report",!0,P.aaP,null,A.B("jO<c>"))
D.bOW=new C.bp_(1,"under")
D.cl_=new C.acx(null)
D.bP_=new A.eV(null,0,0,null,null,null,D.cl_,null)
D.bWS=new A.bP(1/0,null,null,null)
D.bXt=new K.Bm(12,3,null)
D.bXR=new A.Bp(3,6,6,1,null)
D.cah=new A.F("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.bYO=new A.bH(D.cah,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.cbW=new A.F("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.bYT=new A.bH(D.cbW,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.c90=new A.F("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.bZg=new A.bH(D.c90,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.c7k=new A.F("Stickers",null,B.a8,null,null,null,null,null,null,null)
D.ca0=new A.F("Que mensagem queres denunciar?",null,B.fS,null,null,null,null,null,null,null)
D.cb1=new A.F("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.L,null,null,null,null,null,null,null)
D.clX=new C.OO(null)
D.coB=new C.ZK(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0p","CP",()=>D.KC.aym(0,C.dNz(),A.B("w6"),A.B("t<c>"),y.N))})()};
(a=>{a["+biXPVjf0XQh0rMNRliHcHCvQiI="]=a.current})($__dart_deferred_initializers__);