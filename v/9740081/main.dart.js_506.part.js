((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,H,I,K,L,M,E,N,O,P,F,Q,R,G,C={
e4F(){var x,w=$.JR(),v=J.oo(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aI(B.k.hL(w.oF(256),16),2,"0")
return B.e.h3(v)},
b0g(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$b0g=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.P()
q=r.b
q===$&&A.b()
q=q.gbk().e.a
u=(q==null?null:q.r).a
t=B.f.v(e,".")?B.e.ga4(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.e4F()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.P("chat-attachments")
x=3
return A.d(q.zb(s,d,new A.p0("3600",!1,f)),$async$b0g)
case 3:r=r.b.ay
r===$&&A.b()
v=r.P("chat-attachments").uA(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$b0g,w)},
dA8(d){var x,w=B.e.ga4(d.split(".")).toLowerCase()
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
tJ(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$tJ=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bC(null,new C.d6X(),!1,d,!0,!1,null,l),$async$tJ)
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
return A.d(new A.mk().aGT(85,2048,B.fA),$async$tJ)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.jO(),$async$tJ)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fA(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.b0g(t,s,C.dA8(s)),$async$tJ)
case 12:v=new j.Kt(f,r,s)
x=1
break
case 7:x=13
return A.d($.dFa().yR(D.bDm,null,null),$async$tJ)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.jO(),$async$tJ)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.S(y.q).f.a2(D.c4x)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.bN(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbDE(p))
if(B.f.fA(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.b0g(t,l,C.dA8(l)),$async$tJ)
case 15:v=new j.Kt(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bC(null,new C.d6Y(),!1,d,!0,!1,null,l),$async$tJ)
case 16:n=f
v=n==null?null:new C.Kt("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bC(null,new C.d6Z(),!1,d,!0,!0,null,l),$async$tJ)
case 17:m=f
v=m==null?null:new C.Kt(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$tJ,w)},
Kt:function Kt(d,e,f){this.a=d
this.b=e
this.c=f},
d6X:function d6X(){},
d6Y:function d6Y(){},
d6Z:function d6Z(){},
Qc:function Qc(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bSY:function bSY(d,e){this.a=d
this.b=e},
a1o:function a1o(d){this.a=d},
cPJ:function cPJ(d,e){this.a=d
this.b=e},
QS:function QS(d){this.a=d},
ahC:function ahC(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c98:function c98(d){this.a=d},
c99:function c99(d,e){this.a=d
this.b=e},
c9a:function c9a(d){this.a=d},
c9b:function c9b(d){this.a=d},
c9d:function c9d(d){this.a=d},
c9c:function c9c(d,e,f){this.a=d
this.b=e
this.c=f},
TO:function TO(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b6r:function b6r(d,e){this.a=d
this.b=e},
b6o:function b6o(d){this.a=d},
b6q:function b6q(d){this.a=d},
b6p:function b6p(d){this.a=d},
b6s:function b6s(d){this.a=d},
dXu(d){return new C.xk(d,A.J(y.N,y.F),new A.a9(A.jy(0,0),0,!1))},
dm9(d){var x,w=J.a7(d)
if(w.ga1(d))return null
x=w.dH(d,new C.de3(),y.N).bs(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
xk:function xk(d,e,f){var _=this
_.x=d
_.y=null
_.z=e
_.Q=null
_.as=f
_.b=null},
bNN:function bNN(){},
bNO:function bNO(d){this.a=d},
bNL:function bNL(){},
bNM:function bNM(){},
bNP:function bNP(d,e){this.a=d
this.b=e},
bNQ:function bNQ(d){this.a=d},
bNK:function bNK(d){this.a=d},
bNT:function bNT(){},
bNU:function bNU(){},
bNR:function bNR(){},
bNS:function bNS(){},
de3:function de3(){},
a2x(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a2x=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.S(y.q).f.a2(D.c5_)
x=1
break}x=3
return A.d(A.bC(null,new C.ddh(A.cP(h,0,A.df(12,"count",y.r),A.a8(h).c).bs(0)),!1,d,!0,!0,null,y.C),$async$a2x)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(M.xT(d,e,f,u.c,u.d,g,t),$async$a2x)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a2x,w)},
CK:function CK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ddh:function ddh(d){this.a=d},
ddg:function ddg(d,e){this.a=d
this.b=e},
dg8(d,e,f,g,h,i,j,k,l){return new C.at1(g,d,k,h,i,e,j,l,f,null)},
at1:function at1(d,e,f,g,h,i,j,k,l,m){var _=this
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
b6E:function b6E(){},
b6B:function b6B(d){this.a=d},
b6D:function b6D(d){this.a=d},
b6C:function b6C(d){this.a=d},
d_4(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.af)
v=new A.b2(16,16)
u=d[x]
w.push(new A.b8(1,B.ac,A.v(t,A.x(A.a([A.f(u.a,1,B.O,t,t,B.c0,t,t),B.an,A.f(u.b,t,t,t,t,B.bG,B.a6,t)],s),B.r,B.h,B.i),B.m,t,t,new A.L(B.ab,t,t,new A.cg(v,v,v,v),t,t,B.x),t,t,t,D.axc,t,t,t),t))
B.e.n(r,w)}return A.z(r,B.r,B.h,B.i,0,t)},
aps(d,e,f){var x,w=null
if(f){x=A.fu(w,w,w,w,w,w,w,w,w,B.z,w,w,w,w,B.aj,B.bd,w,w,B.d8,w)
x=new A.aq(A.fF(A.f(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.c9(B.P,w,w,B.u,w,w,B.aj,w,w,B.d8)
x=new A.aq(A.bE(A.f(d,w,w,w,w,w,w,w),e,x),w)}return A.aB(x,52,w)},
dkU(d,e,f,g){var x=null,w=y.p,v=A.a([new A.cR(1,B.aV,A.f(d,x,x,x,x,B.c0,B.a6,x),x)],w)
if(g)B.e.n(v,A.a([B.cm,D.RD],w))
v=A.a([new A.cp(d,76,e,!1,!0,x),B.av,A.z(v,B.r,B.h,B.J,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.an,A.f(f,x,x,x,x,B.H,B.a6,x)],w))
return A.bp(B.ak,A.a([new A.I(B.hI,A.c0(A.x(v,B.r,B.h,B.i),x,x),x),D.bUn],w),B.y,B.at,x)},
cZM(d,e){var x,w,v=null,u=A.aL(d,B.dR,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.Y)
w.push(e[x])
B.e.n(s,w)}return A.bM(!0,new A.ed(new A.aY(0,1/0,0,u.a.b*0.9),A.eb(A.x(s,B.C,B.h,B.i),B.y,v,v,B.ar,v,B.aw),v),v,B.a4,!1)},
ag0:function ag0(d){this.a=d},
dpa(d){var x,w,v,u
for(x=new A.cl(d),w=y.V,x=new A.ae(x,x.gA(0),w.i("ae<Y.E>")),w=w.i("Y.E"),v=0;x.p();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bHK[B.k.az(v,5)]},
dg7(d,e,f,g,h,i,j){return new C.at0(d,i,f,e,g,j,h,null)},
B2:function B2(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
at0:function at0(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b6u:function b6u(d,e){this.a=d
this.b=e},
b6v:function b6v(d,e){this.a=d
this.b=e},
b6x:function b6x(){},
b6w:function b6w(d){this.a=d},
b6t:function b6t(d,e){this.a=d
this.b=e},
TP:function TP(d,e){this.c=d
this.a=e},
Mw:function Mw(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aiw:function aiw(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
cjU:function cjU(d,e){this.a=d
this.b=e},
bwC:function bwC(d,e){this.a=d
this.b=e},
b4i:function b4i(){},
b4j:function b4j(){},
aqu:function aqu(){},
Ky:function Ky(){},
b7a:function b7a(d,e){this.a=d
this.b=e},
ag_:function ag_(){},
dt3(d,e,f,g,h,i,j,k){return new C.a8L(A.e8I(C.e9A(),i,j),d,g,h,e,A.apS(e),f,i.i("@<0>").bb(j).bb(k).i("a8L<1,2,3>"))},
brM(d,e,f,g,h,i,j,k,l,m){return new A.zm(d,h,f,j,k,g,e,i,l.i("@<0>").bb(m).i("zm<1,2>"))},
a8L:function a8L(d,e,f,g,h,i,j,k){var _=this
_.as=d
_.at=e
_.b=f
_.c=g
_.d=h
_.e=i
_.f=j
_.$ti=k}},D,S,T,U
J=c[1]
A=c[0]
B=c[2]
H=c[436]
I=c[209]
K=c[286]
L=c[295]
M=c[175]
E=c[257]
N=c[192]
O=c[191]
P=c[281]
F=c[249]
Q=c[176]
R=c[487]
G=c[247]
C=a.updateHolder(c[132],C)
D=c[261]
S=c[432]
T=c[450]
U=c[458]
C.Kt.prototype={
gaw(d){return this.c}}
C.Qc.prototype={
t(d){var x=null,w=A.X(18),v=A.X(18)
return A.fM(!1,w,!0,new A.I(B.fv,A.x(A.a([A.v(x,A.b3(this.c,$.aK,x,x,26),B.m,x,x,new A.L(B.ab,x,x,v,x,x,B.x),x,58,x,x,x,x,58),B.av,A.f(this.d,x,x,x,x,B.hu,x,x)],y.p),B.r,B.h,B.J),x),x,!0,x,x,x,x,x,x,x,x,new C.bSY(this,d),x,x,x,x,x,x,x)}}
C.a1o.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bAR[x]
v=new A.b2(14,14)
s.push(A.fM(!1,new A.cg(v,v,v,v),!0,new A.I(B.mF,A.a6Q(w,B.jg,u,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cPJ(d,w),u,u,u,u,u,u,u))}return new A.I(D.avD,A.x(A.a([D.ceT,B.R,A.M_(1,s,4,8,8,u,B.eu,!0)],t),B.A,B.h,B.J),u)}}
C.QS.prototype={
R(){return new C.ahC(new A.aP(B.ax,$.ad()),F.hi)}}
C.ahC.prototype={
ad(){this.ap()
this.JL("")},
q(){var x=this.d
x.a_$=$.ad()
x.X$=0
this.a7()},
JL(d){return this.bqf(d)},
bqf(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$JL=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.m(new C.c98(s))
v=3
m=B.f.C(d)
l=m.length===0
r=l?"trending":"search"
k=A.o(r)
q=A.J(y.N,y.z)
J.b5(q,"api_key","hesiTgROn0yX7ND3qxoBYcYGpMAouZKa")
J.b5(q,"limit","24")
J.b5(q,"rating","pg")
l=!l
if(l)J.b5(q,"q",m)
if(l)J.b5(q,"lang","pt")
p=A.anT("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.b0O(p,null),$async$JL)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bo.iV(0,A.jv(A.jt(q.e)).bO(0,q.w),null)),"data"))
s.m(new C.c99(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.m(new C.c9a(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.m(new C.c9b(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$JL,w)},
t(d){var x=this,w=null,v=A.aL(d,w,y.w).w,u=A.cz(w,B.ad,!1,w,!0,B.y,w,A.cB(),x.d,w,w,w,w,w,2,D.aIE,B.a2,!0,w,!0,w,!1,w,B.aG,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gb_p(),w,!1,w,w,!1,w,!0,w,B.ar,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.aB,w,B.b8,w,B.ui,w,w),t=x.r
if(t!=null)t=A.c0(A.f(t,w,w,w,w,B.nF,B.a6,w),w,w)
else t=x.f?D.c33:O.bh1(D.c3s,new C.c9d(x),x.e.length,w,w,!1)
return A.aB(new A.I(D.avB,A.x(A.a([u,B.ag,A.T(t,1),B.av,D.afP],y.p),B.A,B.h,B.i),w),v.a.b*0.62,w)}}
C.TO.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aL(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.aM(s.c,"asset:"))return A.a6Q(B.f.b6(s.c,6),B.jg,120,r,120)
if(p==="image"||p==="gif")return A.cY(r,A.fe(A.X(16),new A.ed(new A.aY(0,q,0,320),A.hh(s.c,new C.b6p(q),B.ba,r,new C.b6q(q),r,r),r)),B.a2,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b6r(s,d),r,r,r,r,r,r,!1,B.aQ)
p=A.X(16)
x=s.f
w=x?$.aK:B.ab
v=A.X(16)
u=A.b3(R.R1,x?B.u:$.aK,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.f(t,2,B.O,r,r,A.aJ(r,r,x?B.u:B.z,r,r,r,r,r,r,r,r,13,r,r,B.B,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fM(!1,p,!0,A.v(r,A.z(A.a([u,B.a7,new A.cR(1,B.aV,t,r),B.b5,A.b3(B.rN,x?B.u:B.a_,r,r,18)],y.p),B.r,B.h,B.J,0,r),B.m,r,new A.aY(0,q,0,1/0),new A.L(w,r,r,v,r,r,B.x),r,r,r,D.av5,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b6s(s),r,r,r,r,r,r,r)},
gaw(d){return this.e}}
C.xk.prototype={
d3(){var x=this,w=y.T,v=A.f7(x).E(A.cH($.bc(),new C.bNN(),y.D,w),w)
A.f7(x).Q9(new C.bNO(x))
if(v==null)return B.ad
w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.Oe(0,"typing:"+x.x,B.zM).bIG(new C.bNP(x,v),"typing")
w.S2(0)
x.y=w
x.Q=A.qO(B.hG,new C.bNQ(x))
return B.ad},
aoC(){var x,w=this,v=w.z
v.er(v,new C.bNK(new A.a9(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c4(v,v.r,v.e,A.w(v).i("c4<2>"));v.p();)x.push(v.d.a)
if(x.length!==J.aW(w.ga3(0))||!B.e.dY(x,J.dKF(w.ga3(0))))w.sa3(0,x)},
agB(d){var x,w=this,v=w.y,u=A.f7(w).V(0,$.bc(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.a9(Date.now(),0,!1)
if(x.ca(w.as).a<2e6)return
w.as=x
v.aih(0,"typing",A.U(["id",t,"name",d],y.N,y.z),B.IS).cR(new C.bNT(),new C.bNU(),y.H)},
cW(d){var x=this.y,w=A.f7(this).V(0,$.bc(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.a9(A.jy(0,0),0,!1)
x.aih(0,"typing",A.U(["id",v,"stop",!0],y.N,y.z),B.IS).cR(new C.bNR(),new C.bNS(),y.H)}}
C.CK.prototype={}
C.at1.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cp(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.cR(1,B.aV,A.f(s.c,1,B.O,r,r,B.Q,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.cm,D.RD],x))
w=A.a([A.z(w,B.r,B.h,B.i,0,r)],x)
v=s.y
if(v!=null){u=A.X(999)
w.push(new A.I(B.wc,A.v(r,A.f(v,1,r,r,r,B.jS,r,r),B.m,r,r,new A.L(B.e9,r,r,u,r,r,B.x),r,r,r,B.lj,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.f(v,1,B.O,r,r,A.aJ(r,r,B.a_,r,r,r,r,r,r,r,r,13,r,r,B.b9,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.z(A.a([q,B.a3,A.T(A.x(w,B.A,B.h,B.J),1)],x),B.r,B.h,B.i,0,r)
q=A.aL(d,B.aI,y.w).w
w=new C.b6E().$3(B.ks,"Voltar",new C.b6B(d))
v=s.r
w=A.a([w,B.a3,A.T(v==null?t:A.at(t,v,r),1)],x)
B.e.n(w,A.a([B.a3,A.Mt(A.v(B.E,T.Ry,B.m,r,r,r,r,44,r,r,r,r,44),r,new C.b6C(s),new C.b6D(s),r,D.bUk,"Mais op\xe7\xf5es",y.N)],x))
return A.v(r,A.x(A.a([A.z(w,B.r,B.h,B.i,0,r)],x),B.C,B.h,B.J),B.m,r,r,B.iK,r,r,r,new A.a_(20,q.r.b+20,20,14),r,r,r)},
gaw(d){return this.c}}
C.ag0.prototype={
t(d){return B.ae}}
C.B2.prototype={
t(d){var x=null,w=A.aL(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.z:B.u,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.I(E.Po,A.f(v,x,x,x,x,A.aJ(x,x,C.dpa(v),x,x,x,x,x,x,x,x,12,x,x,B.B,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.f(this.c,x,x,x,x,A.aJ(x,x,s?B.u:B.z,x,x,x,x,x,x,x,x,15,x,x,B.bm,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.ed(new A.aY(0,w.a.a*0.78,0,1/0),A.v(x,A.x(o,B.A,B.h,B.J),B.m,x,x,new A.L(r,x,x,new A.cg(G.zE,G.zE,new A.b2(q,q),new A.b2(p,p)),x,x,B.x),x,x,x,new A.a_(14,t,14,10),x,x,x),x)}}
C.at0.prototype={
amg(d){if(!Q.Ix(this.c.a.a)){d.S(y.q).f.a2(D.c4r)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.at(A.v(B.E,K.wQ,B.m,t,t,B.fP,t,44,t,t,t,t,44),u.e,t),B.a7],s))
x=A.X(24)
w=A.aX(B.z,B.K,1.5)
r.push(A.T(A.v(B.b6,A.cz(t,B.ad,!1,t,!0,B.y,t,A.cB(),u.c,t,t,t,t,t,2,A.jm(t,B.aM,t,B.a4,t,t,t,t,!0,B.aM,t,t,t,t,t,t,!1,t,t,t,t,B.aM,t,t,t,t,t,t,t,t,B.m2,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a2,!0,t,!0,t,!1,t,B.aG,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b6u(u,d),t,!1,t,t,!1,t,!0,t,B.ar,t,t,t,t,t,t,t,t,t,t,t,B.e0,!0,B.aB,t,B.b8,t,B.ace,t,t),B.m,t,t,new A.L(B.u,t,w,x,t,t,B.x),t,48,t,B.co,t,t,t),1))
r.push(B.a7)
r.push(A.bk(t,!0,t,A.at(A.v(B.E,D.aH2,B.m,t,t,B.fP,t,44,t,t,t,t,44),new C.b6v(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.aa,t))
v=A.z(r,B.r,B.h,B.i,0,t)
r=A.a([new A.eS(0,B.cP,B.z.cv(0.12),B.kz,24)],y.E)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aB(A.Gi(B.y,new C.b6w(u),w,t,B.hA,B.bC,new C.b6x()),34,t),B.ag],s))
x.push(v)
return A.v(t,A.bM(!0,new A.I(B.eC,A.x(x,B.C,B.h,B.J),t),t,D.aux,!1),B.m,t,t,new A.L(B.u,t,t,B.o_,r,t,B.x),t,t,t,t,t,t,t)}}
C.TP.prototype={
t(d){var x=null,w=this.c
return A.Tf(B.f0,w==null?F.aaZ:new A.I(D.avF,A.c0(A.f(w,x,x,x,x,B.kP,x,x),x,x),x),B.c5,B.aO)}}
C.Mw.prototype={
R(){return new C.aiw()}}
C.aiw.prototype={
ad(){var x,w=this
w.ap()
x=w.a
w.e=x.d
x.c.am(0,w.ga4n())},
bl(d){var x,w,v=this
v.bC(d)
x=d.c
if(x!==v.a.c){w=v.ga4n()
x.a0(0,w)
v.a.c.am(0,w)}if(!v.d)v.e=v.a.d},
q(){this.a.c.a0(0,this.ga4n())
this.a7()},
b_s(){var x,w=this,v=w.a.c.f
if(v.length===0)return
v=B.e.gd5(v).at
v.toString
x=v>300
if(x!==w.d)w.m(new C.cjU(w,x))},
bdZ(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aL(x,null,y.w).w
w=this.a
if(x.ax)w.c.h4(0)
else w.c.ii(0,B.ec,U.E8)},
t(d){var x,w,v,u=this,t=null,s=B.k.a9(u.a.d-u.e,0,99),r=y.p,q=A.a([A.hX(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.v(B.E,D.aGY,B.m,t,t,D.aiQ,t,44,t,t,t,t,44)],r)
if(x){x=A.X(10)
v=A.aX(B.z,B.K,2)
r.push(A.bS(t,A.v(B.E,A.f(""+s,t,t,t,t,B.hu,t,t),B.m,t,B.mk,new A.L(B.u,t,v,x,t,t,B.x),t,20,t,P.Ez,t,t,t),t,t,t,-6,-6,t))}q.push(A.bS(16,A.bk(t,!0,t,A.at(A.bp(B.ak,r,B.m,B.at,t),u.gbdY(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.aa,t),t,t,t,20,t,t))}return A.bp(B.ak,q,B.y,B.at,t)}}
C.bwC.prototype={
J(){return"PopupMenuPosition."+this.b}}
C.b4i.prototype={
$1(d){return A.mn(d,null,!0,null,null,y.S,y.z)},
ga__(d){return D.ajS},
aDr(d,e,f,g,h){return this.ga__(this).$3$1(e,f,g,h)}}
C.b4j.prototype={
$3$1(d,e,f,g){return C.dt3(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.aqu.prototype={}
C.Ky.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b7a(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.ag_.prototype={}
C.a8L.prototype={}
var z=a.updateTypes(["~()","a1o(N)","QS(N)","E<~>(c)","r<c>()","xk(c)","zm<0^,1^>(0^(){$allTransitiveDependencies!D<hr>?,argument!O?,dependencies!D<hr>?,from!lh?,isAutoDispose!C,name!c?,retry!bB?(u,O)?})<ft<1^>,O?>"])
C.d6X.prototype={
$1(d){var x=null,w=y.p
return new A.I(D.awb,A.x(A.a([A.z(A.a([new C.Qc(B.iV,"Foto","photo",x),new C.Qc(D.aFl,"Ficheiro","file",x),new C.Qc(L.kq,"Sticker","sticker",x),new C.Qc(D.aFe,"GIF","gif",x)],w),B.r,B.a36,B.i,0,x)],w),B.r,B.h,B.J),x)},
$S:45}
C.d6Y.prototype={
$1(d){return D.cyl},
$S:z+1}
C.d6Z.prototype={
$1(d){return D.cvz},
$S:z+2}
C.bSY.prototype={
$0(){return A.ai(this.b,!1).af(this.a.e)},
$S:0}
C.cPJ.prototype={
$0(){return A.ai(this.a,!1).af(this.b)},
$S:0}
C.c98.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c99.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bj(this.b,y.P),v=A.w(w),w=new A.ae(w,w.gA(w),v.i("ae<Y.E>")),u=y.f,v=v.i("Y.E");w.p();){t=w.d
x=t==null?v.a(t):t
J.b6(s,new A.S(A.a1(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.a1(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c9a.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c9b.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c9d.prototype={
$2(d,e){var x=null,w=this.a
return A.fM(!1,x,!0,A.fe(A.X(10),A.hh(w.e[e].a,x,B.ba,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c9c(w,d,e),x,x,x,x,x,x,x)},
$S:1396}
C.c9c.prototype={
$0(){return A.ai(this.b,!1).af(this.a.e[this.c].b)},
$S:0}
C.b6r.prototype={
$0(){var x=y.H
return A.ai(this.b,!1).eD(A.nJ(new C.b6o(this.a),null,x),x)},
$S:0}
C.b6o.prototype={
$1(d){var x=null
return A.jc(A.dfP(B.as,x,B.u,x),B.as,A.c0(I.dhc(B.a4,A.kr(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1397}
C.b6q.prototype={
$3(d,e,f){return f==null?e:A.zO(0,180,0,this.a)},
$C:"$3",
$R:3,
$S:1398}
C.b6p.prototype={
$3(d,e,f){var x=null
return A.v(x,D.aHe,B.m,B.ab,x,x,x,120,x,x,x,x,this.a)},
$S:47}
C.b6s.prototype={
$0(){return A.o3(A.dj(this.a.c,0,null),B.ip,null)},
$S:0}
C.bNN.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bNO.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.av(0)
x=w.y
w.y=null
if(x!=null){w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yY(x).cR(new C.bNL(),new C.bNM(),y.H)}},
$S:0}
C.bNL.prototype={
$1(d){},
$S:104}
C.bNM.prototype={
$1(d){},
$S:14}
C.bNP.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.ea(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.y(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.y(t.h(0,"name"))
x=u==null?null:B.f.C(u)
u=this.a
w=u.z
if(J.q(t.h(0,"stop"),!0))w.K(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.S(v,new A.a9(Date.now(),0,!1).cm(5e6)))}u.aoC()},
$S:215}
C.bNQ.prototype={
$1(d){return this.a.aoC()},
$S:56}
C.bNK.prototype={
$2(d,e){return e.b.ep(this.a)},
$S:1399}
C.bNT.prototype={
$1(d){},
$S:289}
C.bNU.prototype={
$1(d){},
$S:14}
C.bNR.prototype={
$1(d){},
$S:289}
C.bNS.prototype={
$1(d){},
$S:14}
C.de3.prototype={
$1(d){return B.e.gI(d.split(" "))},
$S:24}
C.ddh.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.G)(x),++v){u=x[v]
t=B.f.C(u.b)
t=A.f(t.length===0?"Anexo":t,2,B.O,r,r,B.Ky,r,r)
s=u.d
s=s==null?r:A.f(s,r,r,r,r,r,r,r)
p.push(A.k4(!1,B.a4,r,r,!0,r,r,r,!0,r,D.aGX,r,r,r,r,new C.ddg(d,u),!1,r,r,r,r,r,s,r,t,r,E.Rs,r))}return A.bM(!0,new A.I(D.avE,A.x(A.a([D.ci5,B.am,D.cjh,B.N,new A.cR(1,B.aV,A.d5(p,r,r,r,!1,!0),r)],q),B.A,B.h,B.J),r),r,B.a4,!0)},
$S:32}
C.ddg.prototype={
$0(){return A.ai(this.a,!1).af(this.b)},
$S:0}
C.b6E.prototype={
$3(d,e,f){var x=null
return A.lX(A.at(A.v(B.E,d,B.m,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1400}
C.b6B.prototype={
$0(){return A.i2(this.a,!1)},
$S:0}
C.b6D.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.G)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b6C.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.G)(x),++u){t=x[u].a
r.push(A.bwB(A.f(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bUc)
return r},
$S:82}
C.b6u.prototype={
$1(d){return this.a.amg(this.b)},
$S:3}
C.b6v.prototype={
$0(){return this.a.amg(this.b)},
$S:0}
C.b6x.prototype={
$2(d,e){return B.a7},
$S:87}
C.b6w.prototype={
$2(d,e){var x=null,w=this.a,v=A.X(17),u=A.aX(B.z,B.K,1.5)
return A.at(A.v(B.E,A.f(w.w[e],x,x,x,x,B.d9,x,x),B.m,x,x,new A.L(B.u,x,u,v,x,x,B.x),x,34,x,B.c9,x,x,x),new C.b6t(w,e),x)},
$S:140}
C.b6t.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.cjU.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b7a.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("Ky.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.ahC.prototype,"gb_p","JL",3)
w(C,"eaB","dXu",5)
v(C.xk.prototype,"gik","d3",4)
var t
v(t=C.aiw.prototype,"ga4n","b_s",0)
v(t,"gbdY","bdZ",0)
u(C,"e9A",1,function(){return{$allTransitiveDependencies:B.d4,argument:B.d4,dependencies:B.d4,from:B.d4,isAutoDispose:B.d4,name:B.d4,retry:B.d4}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["brM",function(d,e,f,g,h,i,j,k){return C.brM(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.brM(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.brM(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.O,[C.Kt,C.CK,C.b4i,C.b4j,C.aqu])
w(A.bu,[C.d6X,C.d6Y,C.d6Z,C.b6o,C.b6q,C.b6p,C.bNN,C.bNL,C.bNM,C.bNP,C.bNQ,C.bNT,C.bNU,C.bNR,C.bNS,C.de3,C.ddh,C.b6E,C.b6D,C.b6C,C.b6u])
w(A.F,[C.Qc,C.a1o,C.TO,C.at1,C.ag0,C.B2,C.at0,C.TP])
w(A.bN,[C.bSY,C.cPJ,C.c98,C.c99,C.c9a,C.c9b,C.c9c,C.b6r,C.b6s,C.bNO,C.ddg,C.b6B,C.b6v,C.b6t,C.cjU,C.b7a])
w(A.K,[C.QS,C.Mw])
w(A.a0,[C.ahC,C.aiw])
w(A.cj,[C.c9d,C.bNK,C.b6x,C.b6w])
v(C.xk,A.ft)
v(C.bwC,A.fd)
v(C.ag_,A.lh)
v(C.Ky,C.ag_)
v(C.a8L,C.Ky)
x(C.ag_,C.aqu)})()
A.bw(b.typeUniverse,JSON.parse('{"a1o":{"F":[],"e":[],"h":[]},"QS":{"K":[],"e":[],"h":[]},"Qc":{"F":[],"e":[],"h":[]},"ahC":{"a0":["QS"]},"TO":{"F":[],"e":[],"h":[]},"xk":{"ft":["r<c>"]},"at1":{"F":[],"e":[],"h":[]},"ag0":{"F":[],"e":[],"h":[]},"Mw":{"K":[],"e":[],"h":[]},"B2":{"F":[],"e":[],"h":[]},"at0":{"F":[],"e":[],"h":[]},"TP":{"F":[],"e":[],"h":[]},"aiw":{"a0":["Mw"]},"Ky":{"lh":[],"hr":[],"IW":[],"mp":[]},"a8L":{"Ky":["1","2","2","3","2","zm<1,2>"],"lh":[],"hr":[],"IW":[],"mp":[],"Ky.0":"1"}}'))
A.a1G(b.typeUniverse,JSON.parse('{"aqu":5,"ag_":6}'))
var y=(function rtii(){var x=A.B
return{D:x("cJ"),V:x("cl"),E:x("p<eS>"),X:x("p<qx<c>>"),L:x("p<+(c,c)>"),s:x("p<c>"),p:x("p<e>"),j:x("r<@>"),P:x("a2<c,@>"),f:x("a2<@,@>"),w:x("dx"),S:x("ft<@>"),F:x("+(c,a9)"),C:x("CK"),N:x("c"),q:x("dk"),z:x("@"),r:x("u"),B:x("Kt?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ciG=new A.A("Powered by GIPHY",null,H.Kw,null,null,null,null,null,null,null)
D.afP=new A.d0(B.dS,null,null,D.ciG,null)
D.aiQ=new A.L(B.z,null,null,null,B.fY,null,B.aq)
D.MS=new C.b4i()
D.ajS=new C.b4j()
D.aux=new A.a_(0,0,0,24)
D.av5=new A.a_(12,10,14,10)
D.avB=new A.a_(16,16,16,12)
D.avD=new A.a_(16,16,16,24)
D.avE=new A.a_(16,16,16,8)
D.avF=new A.a_(16,2,16,8)
D.awb=new A.a_(20,18,20,24)
D.axc=new A.a_(8,12,8,12)
D.aFe=new A.b7(57404,"HeroiconsSolid",null,!1)
D.aFl=new A.b7(57436,"HeroiconsSolid",null,!1)
D.aGX=new A.b0(B.fw,null,B.a_,null,null,null)
D.aF4=new A.b7(57347,"HeroiconsSolid",null,!1)
D.aGY=new A.b0(D.aF4,20,B.u,null,null,null)
D.aH2=new A.b0(B.mT,20,B.u,null,null,null)
D.aHe=new A.b0(B.iV,null,B.a_,null,null,null)
D.RD=new A.b0(B.ik,18,B.P,null,"Verificado",null)
D.aFV=new A.b0(B.wM,null,null,null,null,null)
D.aIE=new A.dJ(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aFV,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bAR=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bDm=x([],A.B("p<dwS>"))
D.bDs=x([],A.B("p<+(c,~())>"))
D.apo=new A.a5(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.I)
D.aq5=new A.a5(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.I)
D.ar_=new A.a5(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.I)
D.apL=new A.a5(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.I)
D.bHK=x([D.apo,B.eb,D.aq5,D.ar_,D.apL],A.B("p<a5>"))
D.bUc=new A.k6("report",!0,S.adm,null,A.B("k6<c>"))
D.bUk=new C.bwC(1,"under")
D.cuA=new C.ag0(null)
D.bUn=new A.er(null,0,0,null,null,null,D.cuA,null)
D.c33=new N.CY(12,3,null)
D.c3s=new A.D0(3,6,6,1,null)
D.cin=new A.A("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.c4r=new A.bL(D.cin,null,null,null,null,null,null,null,null,null,null,null,null,B.X,!1,null,null,null,B.y,null)
D.ckm=new A.A("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.c4x=new A.bL(D.ckm,null,null,null,null,null,null,null,null,null,null,null,null,B.X,!1,null,null,null,B.y,null)
D.cgY=new A.A("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.c5_=new A.bL(D.cgY,null,null,null,null,null,null,null,null,null,null,null,null,B.X,!1,null,null,null,B.y,null)
D.ceT=new A.A("Stickers",null,B.Q,null,null,null,null,null,null,null)
D.ci5=new A.A("Que mensagem queres denunciar?",null,B.ht,null,null,null,null,null,null,null)
D.cjh=new A.A("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.H,null,null,null,null,null,null,null)
D.cvz=new C.QS(null)
D.cyl=new C.a1o(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"epz","Eu",()=>D.MS.aDr(0,C.eaB(),A.B("xk"),A.B("r<c>"),y.N))})()};
(a=>{a["FK/FUzb4Gu6m6+YY/1aJ3BTUgXY="]=a.current})($__dart_deferred_initializers__);