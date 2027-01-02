((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,L,E,M,N,O,P,Q,C={
dQz(){var x,w=$.ID(),v=J.nV(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aP(B.k.hH(w.on(256),16),2,"0")
return B.e.h8(v)},
aXc(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aXc=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.Q()
q=r.b
q===$&&A.b()
q=q.gbo().e.a
u=(q==null?null:q.r).a
t=B.f.v(e,".")?B.e.ga6(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dQz()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.S("chat-attachments")
x=3
return A.d(q.yu(s,d,new A.pw("3600",!1,f)),$async$aXc)
case 3:r=r.b.ay
r===$&&A.b()
v=r.S("chat-attachments").yL(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aXc,w)},
dlV(d){var x,w=B.e.ga6(d.split(".")).toLowerCase()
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
return A.d(A.bM(null,new C.cUT(),!1,d,!0,!1,null,l),$async$rS)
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
return A.d(new A.mn().aCV(85,2048,B.fy),$async$rS)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.jN(),$async$rS)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fk(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aXc(t,s,C.dlV(s)),$async$rS)
case 12:v=new j.Ja(f,r,s)
x=1
break
case 7:x=13
return A.d($.dqD().y9(D.bB_,null,null),$async$rS)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.jN(),$async$rS)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.R(y.q).f.a3(D.c18)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.bO(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbvX(p))
if(B.f.fk(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aXc(t,l,C.dlV(l)),$async$rS)
case 15:v=new j.Ja(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bM(null,new C.cUU(),!1,d,!0,!1,null,l),$async$rS)
case 16:n=f
v=n==null?null:new C.Ja("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bM(null,new C.cUV(),!1,d,!0,!0,null,l),$async$rS)
case 17:m=f
v=m==null?null:new C.Ja(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rS,w)},
Ja:function Ja(d,e,f){this.a=d
this.b=e
this.c=f},
cUT:function cUT(){},
cUU:function cUU(){},
cUV:function cUV(){},
OJ:function OJ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bM3:function bM3(d,e){this.a=d
this.b=e},
a_x:function a_x(d){this.a=d},
cER:function cER(d,e){this.a=d
this.b=e},
Pm:function Pm(d){this.a=d},
afe:function afe(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c1I:function c1I(d){this.a=d},
c1J:function c1J(d,e){this.a=d
this.b=e},
c1K:function c1K(d){this.a=d},
c1L:function c1L(d){this.a=d},
c1N:function c1N(d){this.a=d},
c1M:function c1M(d,e,f){this.a=d
this.b=e
this.c=f},
Sf:function Sf(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b25:function b25(d,e){this.a=d
this.b=e},
b22:function b22(d){this.a=d},
b24:function b24(d){this.a=d},
b23:function b23(d){this.a=d},
b26:function b26(d){this.a=d},
dIx(d){return new C.wq(d,A.H(y.N,y.F),new A.aa(A.jl(0,0),0,!1))},
d8r(d){var x,w=J.a7(d)
if(w.gY(d))return null
x=w.dt(d,new C.d0M(),y.N).bz(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
wq:function wq(d,e,f){var _=this
_.x=d
_.y=null
_.z=e
_.Q=null
_.as=f
_.b=null},
bGV:function bGV(){},
bGW:function bGW(d){this.a=d},
bGT:function bGT(){},
bGU:function bGU(){},
bGX:function bGX(d,e){this.a=d
this.b=e},
bGY:function bGY(d){this.a=d},
bGS:function bGS(d){this.a=d},
bH0:function bH0(){},
bH1:function bH1(){},
bGZ:function bGZ(){},
bH_:function bH_(){},
d0M:function d0M(){},
a0C(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a0C=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.R(y.q).f.a3(D.c1x)
x=1
break}x=3
return A.d(A.bM(null,new C.d03(A.cP(h,0,A.df(12,"count",y.r),A.a8(h).c).bz(0)),!1,d,!0,!0,null,y.C),$async$a0C)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(L.wX(d,e,f,u.c,u.d,g,t),$async$a0C)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a0C,w)},
BD:function BD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d03:function d03(d){this.a=d},
d02:function d02(d,e){this.a=d
this.b=e},
d2K(d,e,f,g,h,i,j,k,l){return new C.aq3(g,d,k,h,i,e,j,l,f,null)},
aq3:function aq3(d,e,f,g,h,i,j,k,l,m){var _=this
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
b2i:function b2i(){},
b2f:function b2f(d){this.a=d},
b2h:function b2h(d){this.a=d},
b2g:function b2g(d){this.a=d},
cNE(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.af)
v=new A.b3(16,16)
u=d[x]
w.push(new A.bs(1,B.ak,A.x(t,A.w(A.a([A.f(u.a,1,B.N,t,t,B.bY,t,t),B.aB,A.f(u.b,t,t,t,t,B.bz,B.a4,t)],s),B.t,B.h,B.i),B.o,t,t,new A.R(B.ag,t,t,new A.cx(v,v,v,v),t,t,B.z),t,t,t,D.avs,t,t,t),t))
B.e.m(r,w)}return A.F(r,B.t,B.h,B.i,0,t)},
amA(d,e,f){var x,w=null
if(f){x=A.ha(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.ah,B.bb,w,w,B.d3,w)
x=new A.ap(A.ho(A.f(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.c9(B.R,w,w,B.u,w,w,B.ah,w,w,B.d3)
x=new A.ap(A.bE(A.f(d,w,w,w,w,w,w,w),e,x),w)}return A.aA(x,52,w)},
d7l(d,e,f,g){var x=null,w=y.p,v=A.a([new A.cX(1,B.b1,A.f(d,x,x,x,x,B.bY,B.a4,x),x)],w)
if(g)B.e.m(v,A.a([B.cO,D.Qj],w))
v=A.a([new A.cj(d,76,e,!1,!0,x),B.ax,A.F(v,B.t,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.m(v,A.a([B.aB,A.f(f,x,x,x,x,B.J,B.a4,x)],w))
return A.bu(B.an,A.a([new A.M(B.j5,A.c2(A.w(v,B.t,B.h,B.i),x,x),x),D.bRh],w),B.x,B.ay,x)},
cNl(d,e){var x,w,v=null,u=A.aO(d,B.dQ,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a_)
w.push(e[x])
B.e.m(s,w)}return A.bK(!0,new A.e6(new A.aU(0,1/0,0,u.a.b*0.9),A.dZ(A.w(s,B.B,B.h,B.i),B.x,v,B.ar,v,B.aw),v),v,B.a3,!1)},
adC:function adC(d){this.a=d},
dbk(d){var x,w,v,u
for(x=new A.cf(d),w=y.V,x=new A.ab(x,x.gA(0),w.i("ab<X.E>")),w=w.i("X.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bFk[B.k.aE(v,5)]},
d2J(d,e,f,g,h,i,j){return new C.aq2(d,i,f,e,g,j,h,null)},
A0:function A0(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aq2:function aq2(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b28:function b28(d,e){this.a=d
this.b=e},
b29:function b29(d,e){this.a=d
this.b=e},
b2b:function b2b(){},
b2a:function b2a(d){this.a=d},
b27:function b27(d,e){this.a=d
this.b=e},
Sg:function Sg(d,e){this.c=d
this.a=e},
La:function La(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ag4:function ag4(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
cbZ:function cbZ(d,e){this.a=d
this.b=e},
bqE:function bqE(d,e){this.a=d
this.b=e},
b_Y:function b_Y(){},
b_Z:function b_Z(){},
anC:function anC(){},
Je:function Je(){},
b2O:function b2O(d,e){this.a=d
this.b=e},
adB:function adB(){},
df5(d,e,f,g,h,i,j,k){return new C.a6y(A.dUz(C.dVj(),i,j),d,g,h,e,A.an1(e),f,i.i("@<0>").b9(j).b9(k).i("a6y<1,2,3>"))},
blX(d,e,f,g,h,i,j,k,l,m){return new A.yl(d,h,f,j,k,g,e,i,l.i("@<0>").b9(m).i("yl<1,2>"))},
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
G=c[388]
H=c[190]
I=c[259]
K=c[268]
L=c[160]
E=c[231]
M=c[178]
N=c[176]
O=c[255]
P=c[161]
Q=c[439]
C=a.updateHolder(c[121],C)
D=c[223]
R=c[394]
S=c[408]
F=c[221]
T=c[413]
C.Ja.prototype={
gaq(d){return this.c}}
C.OJ.prototype={
t(d){var x=null,w=A.a1(18),v=A.a1(18)
return A.fx(!1,w,!0,new A.M(B.hn,A.w(A.a([A.x(x,A.b2(this.c,$.aI,x,x,26),B.o,x,x,new A.R(B.ag,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.ax,A.f(this.d,x,x,x,x,B.ii,x,x)],y.p),B.t,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bM3(this,d),x,x,x,x,x,x,x)}}
C.a_x.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.byy[x]
v=new A.b3(14,14)
s.push(A.fx(!1,new A.cx(v,v,v,v),!0,new A.M(B.o7,A.aut(w,B.jM,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cER(d,w),u,u,u,u,u,u,u))}return new A.M(D.atS,A.w(A.a([D.cb5,B.U,A.TM(1,s,4,8,8,u,B.en,!0)],t),B.H,B.h,B.I),u)}}
C.Pm.prototype={
P(){return new C.afe(new A.aJ(B.at,$.ac()),D.iB)}}
C.afe.prototype={
af(){this.au()
this.IB("")},
n(){var x=this.d
x.a0$=$.ac()
x.X$=0
this.a8()},
IB(d){return this.bjd(d)},
bjd(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$IB=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c1I(s))
v=3
m=B.f.B(d)
l=m.length===0
r=l?"trending":"search"
k=A.p(r)
q=A.H(y.N,y.z)
J.b6(q,"api_key","hesiTgROn0yX7ND3qxoBYcYGpMAouZKa")
J.b6(q,"limit","24")
J.b6(q,"rating","pg")
l=!l
if(l)J.b6(q,"q",m)
if(l)J.b6(q,"lang","pt")
p=A.al7("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aXH(p,null),$async$IB)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bm.iI(0,A.jk(A.jh(q.e)).bK(0,q.w),null)),"data"))
s.p(new C.c1J(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c1K(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c1L(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$IB,w)},
t(d){var x=this,w=null,v=A.aO(d,w,y.w).w,u=A.cv(w,B.a8,!1,w,!0,B.x,w,A.cB(),x.d,w,w,w,w,w,2,D.aGA,B.a2,!0,w,!0,w,!1,w,B.aF,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaVt(),w,!1,w,w,!1,w,!0,w,B.ar,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.az,w,B.b8,w,B.ty,w,w),t=x.r
if(t!=null)t=A.c2(A.f(t,w,w,w,w,B.ne,B.a4,w),w,w)
else t=x.f?D.c_F:N.bc5(D.c03,new C.c1N(x),x.e.length,w,w,!1)
return A.aA(new A.M(D.atQ,A.w(A.a([u,B.ae,A.U(t,1),B.ax,D.aeh],y.p),B.H,B.h,B.i),w),v.a.b*0.62,w)}}
C.Sf.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aO(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b0(s.c,"asset:"))return A.aut(B.f.bA(s.c,6),B.jM,120,120)
if(p==="image"||p==="gif")return A.d0(r,A.h2(A.a1(16),new A.e6(new A.aU(0,q,0,320),A.ht(s.c,new C.b23(q),B.bk,r,new C.b24(q),r,r),r)),B.a2,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b25(s,d),r,r,r,r,r,r,!1,B.b0)
p=A.a1(16)
x=s.f
w=x?$.aI:B.ag
v=A.a1(16)
u=A.b2(Q.PJ,x?B.u:$.aI,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.f(t,2,B.N,r,r,A.aK(r,r,x?B.u:B.y,r,r,r,r,r,r,r,r,13,r,r,B.D,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fx(!1,p,!0,A.x(r,A.F(A.a([u,B.a7,new A.cX(1,B.b1,t,r),B.ba,A.b2(B.vT,x?B.u:B.Z,r,r,18)],y.p),B.t,B.h,B.I,0,r),B.o,r,new A.aU(0,q,0,1/0),new A.R(w,r,r,v,r,r,B.z),r,r,r,D.atn,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b26(s),r,r,r,r,r,r,r)},
gaq(d){return this.e}}
C.wq.prototype={
cT(){var x=this,w=y.T,v=A.eY(x).F(A.cD($.b8(),new C.bGV(),y.D,w),w)
A.eY(x).OG(new C.bGW(x))
if(v==null)return B.a8
w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.MQ(0,"typing:"+x.x,B.yU).bAT(new C.bGX(x,v),"typing")
w.Qz(0)
x.y=w
x.Q=A.q7(B.hV,new C.bGY(x))
return B.a8},
alw(){var x,w=this,v=w.z
v.e9(v,new C.bGS(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c7(v,v.r,v.e,A.v(v).i("c7<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aS(w.ga2(0))||!B.e.dQ(x,J.dw2(w.ga2(0))))w.sa2(0,x)},
adS(d){var x,w=this,v=w.y,u=A.eY(w).a_(0,$.b8(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.c9(w.as).a<2e6)return
w.as=x
v.afv(0,"typing",A.S(["id",t,"name",d],y.N,y.z),B.HB).cK(new C.bH0(),new C.bH1(),y.H)},
d3(d){var x=this.y,w=A.eY(this).a_(0,$.b8(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.jl(0,0),0,!1)
x.afv(0,"typing",A.S(["id",v,"stop",!0],y.N,y.z),B.HB).cK(new C.bGZ(),new C.bH_(),y.H)}}
C.BD.prototype={}
C.aq3.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cj(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.cX(1,B.b1,A.f(s.c,1,B.N,r,r,B.a0,r,r),r)],x)
if(s.z)B.e.m(w,A.a([B.cO,D.Qj],x))
w=A.a([A.F(w,B.t,B.h,B.i,0,r)],x)
v=s.y
if(v!=null){u=A.a1(999)
w.push(new A.M(B.vn,A.x(r,A.f(v,1,r,r,r,B.jy,r,r),B.o,r,r,new A.R(B.dU,r,r,u,r,r,B.z),r,r,r,B.DA,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.f(v,1,B.N,r,r,A.aK(r,r,B.Z,r,r,r,r,r,r,r,r,13,r,r,B.b6,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.F(A.a([q,B.a6,A.U(A.w(w,B.H,B.h,B.I),1)],x),B.t,B.h,B.i,0,r)
q=A.aO(d,B.aV,y.w).w
w=new C.b2i().$3(B.l8,"Voltar",new C.b2f(d))
v=s.r
w=A.a([w,B.a6,A.U(v==null?t:A.ay(t,v,r),1)],x)
B.e.m(w,A.a([B.a6,A.L7(A.x(B.F,S.Qe,B.o,r,r,r,r,44,r,r,r,r,44),r,new C.b2g(s),new C.b2h(s),r,D.bRe,"Mais op\xe7\xf5es",y.N)],x))
return A.x(r,A.w(A.a([A.F(w,B.t,B.h,B.i,0,r)],x),B.B,B.h,B.I),B.o,r,r,B.Lr,r,r,r,new A.Z(20,q.r.b+20,20,14),r,r,r)},
gaq(d){return this.c}}
C.adC.prototype={
t(d){return B.a9}}
C.A0.prototype={
t(d){var x=null,w=A.aO(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.u,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.M(E.O8,A.f(v,x,x,x,x,A.aK(x,x,C.dbk(v),x,x,x,x,x,x,x,x,12,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.f(this.c,x,x,x,x,A.aK(x,x,s?B.u:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bn,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.e6(new A.aU(0,w.a.a*0.78,0,1/0),A.x(x,A.w(o,B.H,B.h,B.I),B.o,x,x,new A.R(r,x,x,new A.cx(F.yN,F.yN,new A.b3(q,q),new A.b3(p,p)),x,x,B.z),x,x,x,new A.Z(14,t,14,10),x,x,x),x)}}
C.aq2.prototype={
ajb(d){if(!P.Hp(this.c.a.a)){d.R(y.q).f.a3(D.c13)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.m(r,A.a([A.ay(A.x(B.F,I.w0,B.o,t,t,B.fs,t,44,t,t,t,t,44),u.e,t),B.a7],s))
x=A.a1(24)
w=A.aX(B.y,1.5)
r.push(A.U(A.x(B.b9,A.cv(t,B.a8,!1,t,!0,B.x,t,A.cB(),u.c,t,t,t,t,t,2,A.jp(t,B.aJ,t,B.a3,t,t,t,t,!0,B.aJ,t,t,t,t,t,t,!1,t,t,t,t,B.aJ,t,t,t,t,t,t,t,t,B.lD,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a2,!0,t,!0,t,!1,t,B.aF,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b28(u,d),t,!1,t,t,!1,t,!0,t,B.ar,t,t,t,t,t,t,t,t,t,t,t,B.dM,!0,B.az,t,B.b8,t,B.aaS,t,t),B.o,t,t,new A.R(B.u,t,w,x,t,t,B.z),t,48,t,B.ch,t,t,t),1))
r.push(B.a7)
r.push(A.br(t,!0,t,A.ay(A.x(B.F,D.aF4,B.o,t,t,B.fs,t,44,t,t,t,t,44),new C.b29(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.aa,t))
v=A.F(r,B.t,B.h,B.i,0,t)
r=A.a([new A.eJ(0,B.cE,B.y.cl(0.12),B.ke,24)],y.E)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.m(x,A.a([A.aA(A.F7(B.x,new C.b2a(u),w,t,B.he,B.bw,new C.b2b()),34,t),B.ae],s))
x.push(v)
return A.x(t,A.bK(!0,new A.M(B.fS,A.w(x,B.B,B.h,B.I),t),t,D.asR,!1),B.o,t,t,new A.R(B.u,t,t,B.q2,r,t,B.z),t,t,t,t,t,t,t)}}
C.Sg.prototype={
t(d){var x=null,w=this.c
return A.aoJ(B.f4,w==null?D.bZX:new A.M(D.atU,A.c2(A.f(w,x,x,x,x,B.ku,x,x),x,x),x),B.c9,B.aS)}}
C.La.prototype={
P(){return new C.ag4()}}
C.ag4.prototype={
af(){var x,w=this
w.au()
x=w.a
w.e=x.d
x.c.am(0,w.ga2l())},
bk(d){var x,w,v=this
v.bE(d)
x=d.c
if(x!==v.a.c){w=v.ga2l()
x.a1(0,w)
v.a.c.am(0,w)}if(!v.d)v.e=v.a.d},
n(){this.a.c.a1(0,this.ga2l())
this.a8()},
aVw(){var x,w=this,v=w.a.c.f
if(v.length===0)return
v=B.e.gcV(v).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.cbZ(w,x))},
b8d(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aO(x,null,y.w).w
w=this.a
if(x.ax)w.c.fW(0)
else w.c.i6(0,B.el,T.D7)},
t(d){var x,w,v,u=this,t=null,s=B.k.ad(u.a.d-u.e,0,99),r=y.p,q=A.a([A.iZ(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.x(B.F,D.aEZ,B.o,t,t,D.ahb,t,44,t,t,t,t,44)],r)
if(x){x=A.a1(10)
v=A.aX(B.y,2)
r.push(A.ca(t,A.x(B.F,A.f(""+s,t,t,t,t,B.ii,t,t),B.o,t,B.lY,new A.R(B.u,t,v,x,t,t,B.z),t,20,t,O.Dx,t,t,t),t,t,t,-6,-6,t))}q.push(A.ca(16,A.br(t,!0,t,A.ay(A.bu(B.an,r,B.o,B.ay,t),u.gb8c(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.aa,t),t,t,t,20,t,t))}return A.bu(B.an,q,B.x,B.ay,t)}}
C.bqE.prototype={
J(){return"PopupMenuPosition."+this.b}}
C.b_Y.prototype={
$1(d){return A.lY(d,null,!0,null,null,y.S,y.z)},
gY8(d){return D.aib},
azG(d,e,f,g,h){return this.gY8(this).$3$1(e,f,g,h)}}
C.b_Z.prototype={
$3$1(d,e,f,g){return C.df5(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.anC.prototype={}
C.Je.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b2O(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.adB.prototype={}
C.a6y.prototype={}
var z=a.updateTypes(["~()","a_x(K)","Pm(K)","E<~>(c)","t<c>()","wq(c)","yl<0^,1^>(0^(){$allTransitiveDependencies!z<hd>?,argument!O?,dependencies!z<hd>?,from!kW?,isAutoDispose!B,name!c?,retry!bA?(u,O)?})<fj<1^>,O?>"])
C.cUT.prototype={
$1(d){var x=null,w=y.p
return new A.M(D.auq,A.w(A.a([A.F(A.a([new C.OJ(B.i1,"Foto","photo",x),new C.OJ(D.aDq,"Ficheiro","file",x),new C.OJ(K.k4,"Sticker","sticker",x),new C.OJ(D.aDj,"GIF","gif",x)],w),B.t,B.a1I,B.i,0,x)],w),B.t,B.h,B.I),x)},
$S:48}
C.cUU.prototype={
$1(d){return D.ctw},
$S:z+1}
C.cUV.prototype={
$1(d){return D.cqL},
$S:z+2}
C.bM3.prototype={
$0(){return A.ak(this.b,!1).al(this.a.e)},
$S:0}
C.cER.prototype={
$0(){return A.ak(this.a,!1).al(this.b)},
$S:0}
C.c1I.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c1J.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bg(this.b,y.P),v=A.v(w),w=new A.ab(w,w.gA(w),v.i("ab<X.E>")),u=y.f,v=v.i("X.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bd(s,new A.T(A.a_(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.a_(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c1K.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c1L.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c1N.prototype={
$2(d,e){var x=null,w=this.a
return A.fx(!1,x,!0,A.h2(A.a1(10),A.ht(w.e[e].a,x,B.bk,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c1M(w,d,e),x,x,x,x,x,x,x)},
$S:1366}
C.c1M.prototype={
$0(){return A.ak(this.b,!1).al(this.a.e[this.c].b)},
$S:0}
C.b25.prototype={
$0(){var x=y.H
return A.ak(this.b,!1).eC(A.nd(new C.b22(this.a),null,x),x)},
$S:0}
C.b22.prototype={
$1(d){var x=null
return A.ka(A.d2s(B.as,x,B.u,x),B.as,A.c2(H.d3K(B.a3,A.lV(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1367}
C.b24.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1368}
C.b23.prototype={
$3(d,e,f){var x=null
return A.x(x,D.aFe,B.o,B.ag,x,x,x,120,x,x,x,x,this.a)},
$S:51}
C.b26.prototype={
$0(){return A.qo(A.dp(this.a.c,0,null),B.k9,null)},
$S:0}
C.bGV.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bGW.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aK(0)
x=w.y
w.y=null
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yh(x).cK(new C.bGT(),new C.bGU(),y.H)}},
$S:0}
C.bGT.prototype={
$1(d){},
$S:125}
C.bGU.prototype={
$1(d){},
$S:14}
C.bGX.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.e1(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.y(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.y(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.M(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.T(v,new A.aa(Date.now(),0,!1).df(5e6)))}u.alw()},
$S:233}
C.bGY.prototype={
$1(d){return this.a.alw()},
$S:56}
C.bGS.prototype={
$2(d,e){return e.b.eL(this.a)},
$S:1369}
C.bH0.prototype={
$1(d){},
$S:260}
C.bH1.prototype={
$1(d){},
$S:14}
C.bGZ.prototype={
$1(d){},
$S:260}
C.bH_.prototype={
$1(d){},
$S:14}
C.d0M.prototype={
$1(d){return B.e.gI(d.split(" "))},
$S:22}
C.d03.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.f(t.length===0?"Anexo":t,2,B.N,r,r,B.Jh,r,r)
s=u.d
s=s==null?r:A.f(s,r,r,r,r,r,r,r)
p.push(A.jR(!1,B.a3,r,r,!0,r,r,r,!0,r,D.aEY,r,r,r,r,new C.d02(d,u),!1,r,r,r,r,r,s,r,t,r,E.Qa,r))}return A.bK(!0,new A.M(D.atT,A.w(A.a([D.ce0,B.ao,D.cf5,B.M,new A.cX(1,B.b1,A.db(p,r,r,r,!1,!0),r)],q),B.H,B.h,B.I),r),r,B.a3,!0)},
$S:31}
C.d02.prototype={
$0(){return A.ak(this.a,!1).al(this.b)},
$S:0}
C.b2i.prototype={
$3(d,e,f){var x=null
return A.m9(A.ay(A.x(B.F,d,B.o,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1370}
C.b2f.prototype={
$0(){return A.hR(this.a,!1)},
$S:0}
C.b2h.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b2g.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u].a
r.push(A.bqD(A.f(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bR6)
return r},
$S:82}
C.b28.prototype={
$1(d){return this.a.ajb(this.b)},
$S:3}
C.b29.prototype={
$0(){return this.a.ajb(this.b)},
$S:0}
C.b2b.prototype={
$2(d,e){return B.a7},
$S:83}
C.b2a.prototype={
$2(d,e){var x=null,w=this.a,v=A.a1(17),u=A.aX(B.y,1.5)
return A.ay(A.x(B.F,A.f(w.w[e],x,x,x,x,B.dc,x,x),B.o,x,x,new A.R(B.u,x,u,v,x,x,B.z),x,34,x,B.ca,x,x,x),new C.b27(w,e),x)},
$S:162}
C.b27.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.cbZ.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b2O.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("Je.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.afe.prototype,"gaVt","IB",3)
w(C,"dWi","dIx",5)
v(C.wq.prototype,"gi8","cT",4)
var t
v(t=C.ag4.prototype,"ga2l","aVw",0)
v(t,"gb8c","b8d",0)
u(C,"dVj",1,function(){return{$allTransitiveDependencies:B.cP,argument:B.cP,dependencies:B.cP,from:B.cP,isAutoDispose:B.cP,name:B.cP,retry:B.cP}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["blX",function(d,e,f,g,h,i,j,k){return C.blX(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.blX(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.blX(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.O,[C.Ja,C.BD,C.b_Y,C.b_Z,C.anC])
w(A.bw,[C.cUT,C.cUU,C.cUV,C.b22,C.b24,C.b23,C.bGV,C.bGT,C.bGU,C.bGX,C.bGY,C.bH0,C.bH1,C.bGZ,C.bH_,C.d0M,C.d03,C.b2i,C.b2h,C.b2g,C.b28])
w(A.G,[C.OJ,C.a_x,C.Sf,C.aq3,C.adC,C.A0,C.aq2,C.Sg])
w(A.bP,[C.bM3,C.cER,C.c1I,C.c1J,C.c1K,C.c1L,C.c1M,C.b25,C.b26,C.bGW,C.d02,C.b2f,C.b29,C.b27,C.cbZ,C.b2O])
w(A.I,[C.Pm,C.La])
w(A.Y,[C.afe,C.ag4])
w(A.cq,[C.c1N,C.bGS,C.b2b,C.b2a])
v(C.wq,A.fj)
v(C.bqE,A.fo)
v(C.adB,A.kW)
v(C.Je,C.adB)
v(C.a6y,C.Je)
x(C.adB,C.anC)})()
A.bz(b.typeUniverse,JSON.parse('{"a_x":{"G":[],"e":[],"h":[]},"Pm":{"I":[],"e":[],"h":[]},"OJ":{"G":[],"e":[],"h":[]},"afe":{"Y":["Pm"]},"Sf":{"G":[],"e":[],"h":[]},"wq":{"fj":["t<c>"]},"aq3":{"G":[],"e":[],"h":[]},"adC":{"G":[],"e":[],"h":[]},"La":{"I":[],"e":[],"h":[]},"A0":{"G":[],"e":[],"h":[]},"aq2":{"G":[],"e":[],"h":[]},"Sg":{"G":[],"e":[],"h":[]},"ag4":{"Y":["La"]},"Je":{"kW":[],"hd":[],"HN":[],"m_":[]},"a6y":{"Je":["1","2","2","3","2","yl<1,2>"],"kW":[],"hd":[],"HN":[],"m_":[],"Je.0":"1"}}'))
A.akZ(b.typeUniverse,JSON.parse('{"anC":5,"adB":6}'))
var y=(function rtii(){var x=A.A
return{D:x("cF"),V:x("cf"),E:x("r<eJ>"),X:x("r<pP<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dN"),S:x("fj<@>"),F:x("+(c,aa)"),C:x("BD"),N:x("c"),q:x("di"),z:x("@"),r:x("u"),B:x("Ja?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ceA=new A.D("Powered by GIPHY",null,G.zJ,null,null,null,null,null,null,null)
D.aeh=new A.d8(B.et,null,null,D.ceA,null)
D.ahb=new A.R(B.y,null,null,null,B.mA,null,B.ap)
D.Lz=new C.b_Y()
D.aib=new C.b_Z()
D.asR=new A.Z(0,0,0,24)
D.atn=new A.Z(12,10,14,10)
D.atQ=new A.Z(16,16,16,12)
D.atS=new A.Z(16,16,16,24)
D.atT=new A.Z(16,16,16,8)
D.atU=new A.Z(16,2,16,8)
D.auq=new A.Z(20,18,20,24)
D.avs=new A.Z(8,12,8,12)
D.aDj=new A.b4(57404,"HeroiconsSolid",null,!1)
D.aDq=new A.b4(57436,"HeroiconsSolid",null,!1)
D.aEY=new A.aY(B.eB,null,B.Z,null,null,null)
D.aD9=new A.b4(57347,"HeroiconsSolid",null,!1)
D.aEZ=new A.aY(D.aD9,20,B.u,null,null,null)
D.aF4=new A.aY(B.mv,20,B.u,null,null,null)
D.aFe=new A.aY(B.i1,null,B.Z,null,null,null)
D.Qj=new A.aY(B.i_,18,B.R,null,"Verificado",null)
D.aDY=new A.aY(B.vY,null,null,null,null,null)
D.aGA=new A.dG(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aDY,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.byy=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bB_=x([],A.A("r<diN>"))
D.bB3=x([],A.A("r<+(c,~())>"))
D.iB=x([],y.L)
D.anJ=new A.a3(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.G)
D.aos=new A.a3(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.G)
D.apq=new A.a3(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.G)
D.ao7=new A.a3(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.G)
D.bFk=x([D.anJ,B.dW,D.aos,D.apq,D.ao7],A.A("r<a3>"))
D.bR6=new A.jT("report",!0,R.abY,null,A.A("jT<c>"))
D.bRe=new C.bqE(1,"under")
D.cpM=new C.adC(null)
D.bRh=new A.eH(null,0,0,null,null,null,D.cpM,null)
D.bZX=new A.bH(1/0,null,null,null)
D.c_F=new M.BS(12,3,null)
D.c03=new A.BV(3,6,6,1,null)
D.ceh=new A.D("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.c13=new A.bJ(D.ceh,null,null,null,null,null,null,null,null,null,null,null,null,B.V,!1,null,null,null,B.x,null)
D.cg5=new A.D("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.c18=new A.bJ(D.cg5,null,null,null,null,null,null,null,null,null,null,null,null,B.V,!1,null,null,null,B.x,null)
D.ccY=new A.D("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.c1x=new A.bJ(D.ccY,null,null,null,null,null,null,null,null,null,null,null,null,B.V,!1,null,null,null,B.x,null)
D.cb5=new A.D("Stickers",null,B.a0,null,null,null,null,null,null,null)
D.ce0=new A.D("Que mensagem queres denunciar?",null,B.h8,null,null,null,null,null,null,null)
D.cf5=new A.D("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.J,null,null,null,null,null,null,null)
D.cqL=new C.Pm(null)
D.ctw=new C.a_x(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e9C","Dn",()=>D.Lz.azG(0,C.dWi(),A.A("wq"),A.A("t<c>"),y.N))})()};
(a=>{a["3n+jZYGs+OowMgXpeYw5Cwo4G2w="]=a.current})($__dart_deferred_initializers__);