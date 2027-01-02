((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,L,E,M,N,O,P,Q,C={
dWu(){var x,w=$.Jm(),v=J.o9(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aQ(B.l.hL(w.oz(256),16),2,"0")
return B.e.hd(v)},
aZg(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aZg=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.R()
q=r.b
q===$&&A.b()
q=q.gbr().e.a
u=(q==null?null:q.r).a
t=B.f.v(e,".")?B.e.ga6(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dWu()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.S("chat-attachments")
x=3
return A.d(q.yP(s,d,new A.pQ("3600",!1,f)),$async$aZg)
case 3:r=r.b.ay
r===$&&A.b()
v=r.S("chat-attachments").z6(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aZg,w)},
drm(d){var x,w=B.e.ga6(d.split(".")).toLowerCase()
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
tj(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$tj=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bN(null,new C.cZM(),!1,d,!0,!1,null,l),$async$tj)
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
return A.d(new A.mE().aER(85,2048,B.fB),$async$tj)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.k_(),$async$tj)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fv(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aZg(t,s,C.drm(s)),$async$tj)
case 12:v=new j.JX(f,r,s)
x=1
break
case 7:x=13
return A.d($.dw9().yu(D.bBL,null,null),$async$tj)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.k_(),$async$tj)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.R(y.q).f.a3(D.c26)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.bP(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbA_(p))
if(B.f.fv(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aZg(t,l,C.drm(l)),$async$tj)
case 15:v=new j.JX(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bN(null,new C.cZN(),!1,d,!0,!1,null,l),$async$tj)
case 16:n=f
v=n==null?null:new C.JX("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bN(null,new C.cZO(),!1,d,!0,!0,null,l),$async$tj)
case 17:m=f
v=m==null?null:new C.JX(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$tj,w)},
JX:function JX(d,e,f){this.a=d
this.b=e
this.c=f},
cZM:function cZM(){},
cZN:function cZN(){},
cZO:function cZO(){},
Pw:function Pw(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bQ0:function bQ0(d,e){this.a=d
this.b=e},
a0u:function a0u(d){this.a=d},
cJu:function cJu(d,e){this.a=d
this.b=e},
Qa:function Qa(d){this.a=d},
agz:function agz(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c5L:function c5L(d){this.a=d},
c5M:function c5M(d,e){this.a=d
this.b=e},
c5N:function c5N(d){this.a=d},
c5O:function c5O(d){this.a=d},
c5Q:function c5Q(d){this.a=d},
c5P:function c5P(d,e,f){this.a=d
this.b=e
this.c=f},
SY:function SY(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b4c:function b4c(d,e){this.a=d
this.b=e},
b49:function b49(d){this.a=d},
b4b:function b4b(d){this.a=d},
b4a:function b4a(d){this.a=d},
b4d:function b4d(d){this.a=d},
dOm(d){return new C.wV(d,A.H(y.N,y.F),new A.aa(A.js(0,0),0,!1))},
ddE(d){var x,w=J.a7(d)
if(w.gZ(d))return null
x=w.dC(d,new C.d5G(),y.N).bB(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
wV:function wV(d,e,f){var _=this
_.x=d
_.y=null
_.z=e
_.Q=null
_.as=f
_.b=null},
bKO:function bKO(){},
bKP:function bKP(d){this.a=d},
bKM:function bKM(){},
bKN:function bKN(){},
bKQ:function bKQ(d,e){this.a=d
this.b=e},
bKR:function bKR(d){this.a=d},
bKL:function bKL(d){this.a=d},
bKU:function bKU(){},
bKV:function bKV(){},
bKS:function bKS(){},
bKT:function bKT(){},
d5G:function d5G(){},
a1z(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a1z=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.R(y.q).f.a3(D.c2v)
x=1
break}x=3
return A.d(A.bN(null,new C.d4Y(A.cT(h,0,A.di(12,"count",y.r),A.a8(h).c).bB(0)),!1,d,!0,!0,null,y.C),$async$a1z)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(L.xt(d,e,f,u.c,u.d,g,t),$async$a1z)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a1z,w)},
Ch:function Ch(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d4Y:function d4Y(d){this.a=d},
d4X:function d4X(d,e){this.a=d
this.b=e},
d7J(d,e,f,g,h,i,j,k,l){return new C.arB(g,d,k,h,i,e,j,l,f,null)},
arB:function arB(d,e,f,g,h,i,j,k,l,m){var _=this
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
b4p:function b4p(){},
b4m:function b4m(d){this.a=d},
b4o:function b4o(d){this.a=d},
b4n:function b4n(d){this.a=d},
cSw(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.ag)
v=new A.b5(16,16)
u=d[x]
w.push(new A.bv(1,B.ak,A.x(t,A.w(A.a([A.f(u.a,1,B.O,t,t,B.bZ,t,t),B.aB,A.f(u.b,t,t,t,t,B.bA,B.a5,t)],s),B.t,B.h,B.i),B.n,t,t,new A.Q(B.ah,t,t,new A.cA(v,v,v,v),t,t,B.z),t,t,t,D.aw5,t,t,t),t))
B.e.n(r,w)}return A.G(r,B.t,B.h,B.i,0,t)},
ao7(d,e,f){var x,w=null
if(f){x=A.hh(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.ai,B.bb,w,w,B.d5,w)
x=new A.ap(A.hu(A.f(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.cc(B.R,w,w,B.u,w,w,B.ai,w,w,B.d5)
x=new A.ap(A.bF(A.f(d,w,w,w,w,w,w,w),e,x),w)}return A.az(x,52,w)},
dcv(d,e,f,g){var x=null,w=y.p,v=A.a([new A.cY(1,B.aZ,A.f(d,x,x,x,x,B.bZ,B.a5,x),x)],w)
if(g)B.e.n(v,A.a([B.cJ,D.QY],w))
v=A.a([new A.cn(d,76,e,!1,!0,x),B.ay,A.G(v,B.t,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aB,A.f(f,x,x,x,x,B.K,B.a5,x)],w))
return A.bu(B.al,A.a([new A.M(B.jb,A.c7(A.w(v,B.t,B.h,B.i),x,x),x),D.bSa],w),B.x,B.av,x)},
cSd(d,e){var x,w,v=null,u=A.aN(d,B.dF,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a0)
w.push(e[x])
B.e.n(s,w)}return A.bK(!0,new A.e9(new A.aV(0,1/0,0,u.a.b*0.9),A.e2(A.w(s,B.B,B.h,B.i),B.x,v,B.as,v,B.ax),v),v,B.a4,!1)},
aeW:function aeW(d){this.a=d},
dgA(d){var x,w,v,u
for(x=new A.cj(d),w=y.V,x=new A.ac(x,x.gA(0),w.i("ac<X.E>")),w=w.i("X.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bG6[B.l.aA(v,5)]},
d7I(d,e,f,g,h,i,j){return new C.arA(d,i,f,e,g,j,h,null)},
AC:function AC(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
arA:function arA(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b4f:function b4f(d,e){this.a=d
this.b=e},
b4g:function b4g(d,e){this.a=d
this.b=e},
b4i:function b4i(){},
b4h:function b4h(d){this.a=d},
b4e:function b4e(d,e){this.a=d
this.b=e},
SZ:function SZ(d,e){this.c=d
this.a=e},
LU:function LU(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ahr:function ahr(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
cg0:function cg0(d,e){this.a=d
this.b=e},
btJ:function btJ(d,e){this.a=d
this.b=e},
b23:function b23(){},
b24:function b24(){},
ap9:function ap9(){},
K0:function K0(){},
b4V:function b4V(d,e){this.a=d
this.b=e},
aeV:function aeV(){},
dkp(d,e,f,g,h,i,j,k){return new C.a7L(A.e_x(C.e0o(),i,j),d,g,h,e,A.aoz(e),f,i.i("@<0>").b8(j).b8(k).i("a7L<1,2,3>"))},
boV(d,e,f,g,h,i,j,k,l,m){return new A.yW(d,h,f,j,k,g,e,i,l.i("@<0>").b8(m).i("yW<1,2>"))},
a7L:function a7L(d,e,f,g,h,i,j,k){var _=this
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
G=c[396]
H=c[195]
I=c[264]
K=c[273]
L=c[165]
E=c[236]
M=c[181]
N=c[180]
O=c[260]
P=c[166]
Q=c[447]
C=a.updateHolder(c[123],C)
D=c[228]
R=c[402]
S=c[416]
F=c[226]
T=c[421]
C.JX.prototype={
gav(d){return this.c}}
C.Pw.prototype={
t(d){var x=null,w=A.a0(18),v=A.a0(18)
return A.fB(!1,w,!0,new A.M(B.fW,A.w(A.a([A.x(x,A.b2(this.c,$.aJ,x,x,26),B.n,x,x,new A.Q(B.ah,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.ay,A.f(this.d,x,x,x,x,B.ik,x,x)],y.p),B.t,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bQ0(this,d),x,x,x,x,x,x,x)}}
C.a0u.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bzi[x]
v=new A.b5(14,14)
s.push(A.fB(!1,new A.cA(v,v,v,v),!0,new A.M(B.mp,A.a5R(w,B.j0,u,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cJu(d,w),u,u,u,u,u,u,u))}return new A.M(D.auv,A.w(A.a([D.cc7,B.V,A.Uu(1,s,4,8,8,u,B.eo,!0)],t),B.F,B.h,B.I),u)}}
C.Qa.prototype={
O(){return new C.agz(new A.aL(B.at,$.ab()),D.iE)}}
C.agz.prototype={
af(){this.aq()
this.J9("")},
m(){var x=this.d
x.a0$=$.ab()
x.X$=0
this.a8()},
J9(d){return this.bmU(d)},
bmU(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$J9=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c5L(s))
v=3
m=B.f.B(d)
l=m.length===0
r=l?"trending":"search"
k=A.p(r)
q=A.H(y.N,y.z)
J.b4(q,"api_key","hesiTgROn0yX7ND3qxoBYcYGpMAouZKa")
J.b4(q,"limit","24")
J.b4(q,"rating","pg")
l=!l
if(l)J.b4(q,"q",m)
if(l)J.b4(q,"lang","pt")
p=A.amA("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aZO(p,null),$async$J9)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bm.iR(0,A.jq(A.jn(q.e)).bL(0,q.w),null)),"data"))
s.p(new C.c5M(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c5N(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c5O(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$J9,w)},
t(d){var x=this,w=null,v=A.aN(d,w,y.w).w,u=A.cy(w,B.a9,!1,w,!0,B.x,w,A.cE(),x.d,w,w,w,w,w,2,D.aHf,B.a3,!0,w,!0,w,!1,w,B.aF,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaXV(),w,!1,w,w,!1,w,!0,w,B.as,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.az,w,B.b9,w,B.tM,w,w),t=x.r
if(t!=null)t=A.c7(A.f(t,w,w,w,w,B.nl,B.a5,w),w,w)
else t=x.f?D.c0D:N.beo(D.c11,new C.c5Q(x),x.e.length,w,w,!1)
return A.az(new A.M(D.aut,A.w(A.a([u,B.af,A.V(t,1),B.ay,D.aeT],y.p),B.F,B.h,B.i),w),v.a.b*0.62,w)}}
C.SY.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aN(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.aZ(s.c,"asset:"))return A.a5R(B.f.by(s.c,6),B.j0,120,r,120)
if(p==="image"||p==="gif")return A.d2(r,A.fO(A.a0(16),new A.e9(new A.aV(0,q,0,320),A.hA(s.c,new C.b4a(q),B.bk,r,new C.b4b(q),r,r),r)),B.a3,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b4c(s,d),r,r,r,r,r,r,!1,B.b_)
p=A.a0(16)
x=s.f
w=x?$.aJ:B.ah
v=A.a0(16)
u=A.b2(Q.Qo,x?B.u:$.aJ,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.f(t,2,B.O,r,r,A.aK(r,r,x?B.u:B.y,r,r,r,r,r,r,r,r,13,r,r,B.D,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fB(!1,p,!0,A.x(r,A.G(A.a([u,B.a8,new A.cY(1,B.aZ,t,r),B.b8,A.b2(B.wb,x?B.u:B.a_,r,r,18)],y.p),B.t,B.h,B.I,0,r),B.n,r,new A.aV(0,q,0,1/0),new A.Q(w,r,r,v,r,r,B.z),r,r,r,D.au0,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b4d(s),r,r,r,r,r,r,r)},
gav(d){return this.e}}
C.wV.prototype={
cY(){var x=this,w=y.T,v=A.f2(x).F(A.cF($.b8(),new C.bKO(),y.D,w),w)
A.f2(x).Pk(new C.bKP(x))
if(v==null)return B.a9
w=$.R().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.Ns(0,"typing:"+x.x,B.zi).bEY(new C.bKQ(x,v),"typing")
w.Rd(0)
x.y=w
x.Q=A.qw(B.hn,new C.bKR(x))
return B.a9},
amR(){var x,w=this,v=w.z
v.el(v,new C.bKL(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c0(v,v.r,v.e,A.v(v).i("c0<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aU(w.ga2(0))||!B.e.dN(x,J.dBF(w.ga2(0))))w.sa2(0,x)},
af6(d){var x,w=this,v=w.y,u=A.f2(w).a1(0,$.b8(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.cc(w.as).a<2e6)return
w.as=x
v.agL(0,"typing",A.S(["id",t,"name",d],y.N,y.z),B.Ij).cM(new C.bKU(),new C.bKV(),y.H)},
cW(d){var x=this.y,w=A.f2(this).a1(0,$.b8(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.js(0,0),0,!1)
x.agL(0,"typing",A.S(["id",v,"stop",!0],y.N,y.z),B.Ij).cM(new C.bKS(),new C.bKT(),y.H)}}
C.Ch.prototype={}
C.arB.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cn(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.cY(1,B.aZ,A.f(s.c,1,B.O,r,r,B.a1,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.cJ,D.QY],x))
w=A.a([A.G(w,B.t,B.h,B.i,0,r)],x)
v=s.y
if(v!=null){u=A.a0(999)
w.push(new A.M(B.vG,A.x(r,A.f(v,1,r,r,r,B.jE,r,r),B.n,r,r,new A.Q(B.dW,r,r,u,r,r,B.z),r,r,r,B.E2,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.f(v,1,B.O,r,r,A.aK(r,r,B.a_,r,r,r,r,r,r,r,r,13,r,r,B.b6,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.G(A.a([q,B.a7,A.V(A.w(w,B.F,B.h,B.I),1)],x),B.t,B.h,B.i,0,r)
q=A.aN(d,B.aT,y.w).w
w=new C.b4p().$3(B.le,"Voltar",new C.b4m(d))
v=s.r
w=A.a([w,B.a7,A.V(v==null?t:A.ax(t,v,r),1)],x)
B.e.n(w,A.a([B.a7,A.LR(A.x(B.E,S.QT,B.n,r,r,r,r,44,r,r,r,r,44),r,new C.b4n(s),new C.b4o(s),r,D.bS7,"Mais op\xe7\xf5es",y.N)],x))
return A.x(r,A.w(A.a([A.G(w,B.t,B.h,B.i,0,r)],x),B.B,B.h,B.I),B.n,r,r,B.M4,r,r,r,new A.Z(20,q.r.b+20,20,14),r,r,r)},
gav(d){return this.c}}
C.aeW.prototype={
t(d){return B.aa}}
C.AC.prototype={
t(d){var x=null,w=A.aN(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.u,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.M(E.ON,A.f(v,x,x,x,x,A.aK(x,x,C.dgA(v),x,x,x,x,x,x,x,x,12,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.f(this.c,x,x,x,x,A.aK(x,x,s?B.u:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bn,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.e9(new A.aV(0,w.a.a*0.78,0,1/0),A.x(x,A.w(o,B.F,B.h,B.I),B.n,x,x,new A.Q(r,x,x,new A.cA(F.zb,F.zb,new A.b5(q,q),new A.b5(p,p)),x,x,B.z),x,x,x,new A.Z(14,t,14,10),x,x,x),x)}}
C.arA.prototype={
akv(d){if(!P.I2(this.c.a.a)){d.R(y.q).f.a3(D.c21)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.ax(A.x(B.E,I.wk,B.n,t,t,B.fw,t,44,t,t,t,t,44),u.e,t),B.a8],s))
x=A.a0(24)
w=A.aY(B.y,B.J,1.5)
r.push(A.V(A.x(B.ba,A.cy(t,B.a9,!1,t,!0,B.x,t,A.cE(),u.c,t,t,t,t,t,2,A.jx(t,B.aJ,t,B.a4,t,t,t,t,!0,B.aJ,t,t,t,t,t,t,!1,t,t,t,t,B.aJ,t,t,t,t,t,t,t,t,B.lJ,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a3,!0,t,!0,t,!1,t,B.aF,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b4f(u,d),t,!1,t,t,!1,t,!0,t,B.as,t,t,t,t,t,t,t,t,t,t,t,B.dP,!0,B.az,t,B.b9,t,B.abp,t,t),B.n,t,t,new A.Q(B.u,t,w,x,t,t,B.z),t,48,t,B.ci,t,t,t),1))
r.push(B.a8)
r.push(A.bt(t,!0,t,A.ax(A.x(B.E,D.aFK,B.n,t,t,B.fw,t,44,t,t,t,t,44),new C.b4g(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.ac,t))
v=A.G(r,B.t,B.h,B.i,0,t)
r=A.a([new A.eN(0,B.cE,B.y.co(0.12),B.ki,24)],y.E)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.az(A.FO(B.x,new C.b4h(u),w,t,B.hh,B.bx,new C.b4i()),34,t),B.af],s))
x.push(v)
return A.x(t,A.bK(!0,new A.M(B.fV,A.w(x,B.B,B.h,B.I),t),t,D.att,!1),B.n,t,t,new A.Q(B.u,t,t,B.nG,r,t,B.z),t,t,t,t,t,t,t)}}
C.SZ.prototype={
t(d){var x=null,w=this.c
return A.a2g(B.f7,w==null?D.c_W:new A.M(D.aux,A.c7(A.f(w,x,x,x,x,B.kz,x,x),x,x),x),B.c5,B.aL)}}
C.LU.prototype={
O(){return new C.ahr()}}
C.ahr.prototype={
af(){var x,w=this
w.aq()
x=w.a
w.e=x.d
x.c.ak(0,w.ga3b())},
bi(d){var x,w,v=this
v.bC(d)
x=d.c
if(x!==v.a.c){w=v.ga3b()
x.Y(0,w)
v.a.c.ak(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.Y(0,this.ga3b())
this.a8()},
aXY(){var x,w=this,v=w.a.c.f
if(v.length===0)return
v=B.e.gd0(v).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.cg0(w,x))},
bb3(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aN(x,null,y.w).w
w=this.a
if(x.ax)w.c.h0(0)
else w.c.ig(0,B.e9,T.DB)},
t(d){var x,w,v,u=this,t=null,s=B.l.aa(u.a.d-u.e,0,99),r=y.p,q=A.a([A.iD(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.x(B.E,D.aFE,B.n,t,t,D.ahN,t,44,t,t,t,t,44)],r)
if(x){x=A.a0(10)
v=A.aY(B.y,B.J,2)
r.push(A.c4(t,A.x(B.E,A.f(""+s,t,t,t,t,B.ik,t,t),B.n,t,B.m4,new A.Q(B.u,t,v,x,t,t,B.z),t,20,t,O.E0,t,t,t),t,t,t,-6,-6,t))}q.push(A.c4(16,A.bt(t,!0,t,A.ax(A.bu(B.al,r,B.n,B.av,t),u.gbb2(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.ac,t),t,t,t,20,t,t))}return A.bu(B.al,q,B.x,B.av,t)}}
C.btJ.prototype={
J(){return"PopupMenuPosition."+this.b}}
C.b23.prototype={
$1(d){return A.me(d,null,!0,null,null,y.S,y.z)},
gYO(d){return D.aiN},
aBt(d,e,f,g,h){return this.gYO(this).$3$1(e,f,g,h)}}
C.b24.prototype={
$3$1(d,e,f,g){return C.dkp(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.ap9.prototype={}
C.K0.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b4V(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.aeV.prototype={}
C.a7L.prototype={}
var z=a.updateTypes(["~()","a0u(L)","Qa(L)","F<~>(c)","t<c>()","wV(c)","yW<0^,1^>(0^(){$allTransitiveDependencies!z<hj>?,argument!O?,dependencies!z<hj>?,from!l7?,isAutoDispose!A,name!c?,retry!by?(u,O)?})<fo<1^>,O?>"])
C.cZM.prototype={
$1(d){var x=null,w=y.p
return new A.M(D.av3,A.w(A.a([A.G(A.a([new C.Pw(B.i2,"Foto","photo",x),new C.Pw(D.aE3,"Ficheiro","file",x),new C.Pw(K.k7,"Sticker","sticker",x),new C.Pw(D.aDX,"GIF","gif",x)],w),B.t,B.a2m,B.i,0,x)],w),B.t,B.h,B.I),x)},
$S:53}
C.cZN.prototype={
$1(d){return D.cuA},
$S:z+1}
C.cZO.prototype={
$1(d){return D.crP},
$S:z+2}
C.bQ0.prototype={
$0(){return A.ak(this.b,!1).al(this.a.e)},
$S:0}
C.cJu.prototype={
$0(){return A.ak(this.a,!1).al(this.b)},
$S:0}
C.c5L.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c5M.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bi(this.b,y.P),v=A.v(w),w=new A.ac(w,w.gA(w),v.i("ac<X.E>")),u=y.f,v=v.i("X.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.be(s,new A.T(A.a1(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.a1(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c5N.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c5O.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c5Q.prototype={
$2(d,e){var x=null,w=this.a
return A.fB(!1,x,!0,A.fO(A.a0(10),A.hA(w.e[e].a,x,B.bk,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c5P(w,d,e),x,x,x,x,x,x,x)},
$S:1383}
C.c5P.prototype={
$0(){return A.ak(this.b,!1).al(this.a.e[this.c].b)},
$S:0}
C.b4c.prototype={
$0(){var x=y.H
return A.ak(this.b,!1).eL(A.nu(new C.b49(this.a),null,x),x)},
$S:0}
C.b49.prototype={
$1(d){var x=null
return A.k2(A.d7r(B.aq,x,B.u,x),B.aq,A.c7(H.d8M(B.a4,A.ma(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1384}
C.b4b.prototype={
$3(d,e,f){return f==null?e:A.zn(0,180,0,this.a)},
$C:"$3",
$R:3,
$S:1385}
C.b4a.prototype={
$3(d,e,f){var x=null
return A.x(x,D.aFU,B.n,B.ah,x,x,x,120,x,x,x,x,this.a)},
$S:52}
C.b4d.prototype={
$0(){return A.qO(A.dp(this.a.c,0,null),B.kc,null)},
$S:0}
C.bKO.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bKP.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.au(0)
x=w.y
w.y=null
if(x!=null){w=$.R().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yB(x).cM(new C.bKM(),new C.bKN(),y.H)}},
$S:0}
C.bKM.prototype={
$1(d){},
$S:116}
C.bKN.prototype={
$1(d){},
$S:14}
C.bKQ.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.e5(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.y(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.y(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.M(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.T(v,new A.aa(Date.now(),0,!1).dj(5e6)))}u.amR()},
$S:240}
C.bKR.prototype={
$1(d){return this.a.amR()},
$S:60}
C.bKL.prototype={
$2(d,e){return e.b.eW(this.a)},
$S:1386}
C.bKU.prototype={
$1(d){},
$S:256}
C.bKV.prototype={
$1(d){},
$S:14}
C.bKS.prototype={
$1(d){},
$S:256}
C.bKT.prototype={
$1(d){},
$S:14}
C.d5G.prototype={
$1(d){return B.e.gI(d.split(" "))},
$S:24}
C.d4Y.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.K)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.f(t.length===0?"Anexo":t,2,B.O,r,r,B.JX,r,r)
s=u.d
s=s==null?r:A.f(s,r,r,r,r,r,r,r)
p.push(A.jZ(!1,B.a4,r,r,!0,r,r,r,!0,r,D.aFD,r,r,r,r,new C.d4X(d,u),!1,r,r,r,r,r,s,r,t,r,E.QP,r))}return A.bK(!0,new A.M(D.auw,A.w(A.a([D.cf2,B.ao,D.cg7,B.N,new A.cY(1,B.aZ,A.dc(p,r,r,r,!1,!0),r)],q),B.F,B.h,B.I),r),r,B.a4,!0)},
$S:29}
C.d4X.prototype={
$0(){return A.ak(this.a,!1).al(this.b)},
$S:0}
C.b4p.prototype={
$3(d,e,f){var x=null
return A.lM(A.ax(A.x(B.E,d,B.n,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1387}
C.b4m.prototype={
$0(){return A.hW(this.a,!1)},
$S:0}
C.b4o.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.K)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b4n.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.K)(x),++u){t=x[u].a
r.push(A.btI(A.f(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bS_)
return r},
$S:83}
C.b4f.prototype={
$1(d){return this.a.akv(this.b)},
$S:3}
C.b4g.prototype={
$0(){return this.a.akv(this.b)},
$S:0}
C.b4i.prototype={
$2(d,e){return B.a8},
$S:81}
C.b4h.prototype={
$2(d,e){var x=null,w=this.a,v=A.a0(17),u=A.aY(B.y,B.J,1.5)
return A.ax(A.x(B.E,A.f(w.w[e],x,x,x,x,B.de,x,x),B.n,x,x,new A.Q(B.u,x,u,v,x,x,B.z),x,34,x,B.ca,x,x,x),new C.b4e(w,e),x)},
$S:159}
C.b4e.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.cg0.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b4V.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("K0.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.agz.prototype,"gaXV","J9",3)
w(C,"e1o","dOm",5)
v(C.wV.prototype,"gii","cY",4)
var t
v(t=C.ahr.prototype,"ga3b","aXY",0)
v(t,"gbb2","bb3",0)
u(C,"e0o",1,function(){return{$allTransitiveDependencies:B.cS,argument:B.cS,dependencies:B.cS,from:B.cS,isAutoDispose:B.cS,name:B.cS,retry:B.cS}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["boV",function(d,e,f,g,h,i,j,k){return C.boV(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.boV(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.boV(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.O,[C.JX,C.Ch,C.b23,C.b24,C.ap9])
w(A.bA,[C.cZM,C.cZN,C.cZO,C.b49,C.b4b,C.b4a,C.bKO,C.bKM,C.bKN,C.bKQ,C.bKR,C.bKU,C.bKV,C.bKS,C.bKT,C.d5G,C.d4Y,C.b4p,C.b4o,C.b4n,C.b4f])
w(A.E,[C.Pw,C.a0u,C.SY,C.arB,C.aeW,C.AC,C.arA,C.SZ])
w(A.bQ,[C.bQ0,C.cJu,C.c5L,C.c5M,C.c5N,C.c5O,C.c5P,C.b4c,C.b4d,C.bKP,C.d4X,C.b4m,C.b4g,C.b4e,C.cg0,C.b4V])
w(A.I,[C.Qa,C.LU])
w(A.Y,[C.agz,C.ahr])
w(A.cs,[C.c5Q,C.bKL,C.b4i,C.b4h])
v(C.wV,A.fo)
v(C.btJ,A.fi)
v(C.aeV,A.l7)
v(C.K0,C.aeV)
v(C.a7L,C.K0)
x(C.aeV,C.ap9)})()
A.bz(b.typeUniverse,JSON.parse('{"a0u":{"E":[],"e":[],"h":[]},"Qa":{"I":[],"e":[],"h":[]},"Pw":{"E":[],"e":[],"h":[]},"agz":{"Y":["Qa"]},"SY":{"E":[],"e":[],"h":[]},"wV":{"fo":["t<c>"]},"arB":{"E":[],"e":[],"h":[]},"aeW":{"E":[],"e":[],"h":[]},"LU":{"I":[],"e":[],"h":[]},"AC":{"E":[],"e":[],"h":[]},"arA":{"E":[],"e":[],"h":[]},"SZ":{"E":[],"e":[],"h":[]},"ahr":{"Y":["LU"]},"K0":{"l7":[],"hj":[],"Iq":[],"mg":[]},"a7L":{"K0":["1","2","2","3","2","yW<1,2>"],"l7":[],"hj":[],"Iq":[],"mg":[],"K0.0":"1"}}'))
A.a0M(b.typeUniverse,JSON.parse('{"ap9":5,"aeV":6}'))
var y=(function rtii(){var x=A.B
return{D:x("cH"),V:x("cj"),E:x("r<eN>"),X:x("r<qc<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a3<c,@>"),f:x("a3<@,@>"),w:x("dI"),S:x("fo<@>"),F:x("+(c,aa)"),C:x("Ch"),N:x("c"),q:x("dm"),z:x("@"),r:x("u"),B:x("JX?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cfC=new A.D("Powered by GIPHY",null,G.Aa,null,null,null,null,null,null,null)
D.aeT=new A.d9(B.eu,null,null,D.cfC,null)
D.ahN=new A.Q(B.y,null,null,null,B.jl,null,B.ap)
D.Md=new C.b23()
D.aiN=new C.b24()
D.att=new A.Z(0,0,0,24)
D.au0=new A.Z(12,10,14,10)
D.aut=new A.Z(16,16,16,12)
D.auv=new A.Z(16,16,16,24)
D.auw=new A.Z(16,16,16,8)
D.aux=new A.Z(16,2,16,8)
D.av3=new A.Z(20,18,20,24)
D.aw5=new A.Z(8,12,8,12)
D.aDX=new A.b3(57404,"HeroiconsSolid",null,!1)
D.aE3=new A.b3(57436,"HeroiconsSolid",null,!1)
D.aFD=new A.b_(B.eE,null,B.a_,null,null,null)
D.aDN=new A.b3(57347,"HeroiconsSolid",null,!1)
D.aFE=new A.b_(D.aDN,20,B.u,null,null,null)
D.aFK=new A.b_(B.mE,20,B.u,null,null,null)
D.aFU=new A.b_(B.i2,null,B.a_,null,null,null)
D.QY=new A.b_(B.i0,18,B.R,null,"Verificado",null)
D.aED=new A.b_(B.wg,null,null,null,null,null)
D.aHf=new A.dH(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aED,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bzi=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bBL=x([],A.B("r<do8>"))
D.bBP=x([],A.B("r<+(c,~())>"))
D.iE=x([],y.L)
D.aom=new A.a4(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.H)
D.ap5=new A.a4(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.H)
D.aq3=new A.a4(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.H)
D.aoL=new A.a4(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.H)
D.bG6=x([D.aom,B.dY,D.ap5,D.aq3,D.aoL],A.B("r<a4>"))
D.bS_=new A.k0("report",!0,R.acv,null,A.B("k0<c>"))
D.bS7=new C.btJ(1,"under")
D.cqP=new C.aeW(null)
D.bSa=new A.ep(null,0,0,null,null,null,D.cqP,null)
D.c_W=new A.bJ(1/0,null,null,null)
D.c0D=new M.Cv(12,3,null)
D.c11=new A.Cy(3,6,6,1,null)
D.cfj=new A.D("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.c21=new A.bL(D.cfj,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.x,null)
D.ch7=new A.D("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.c26=new A.bL(D.ch7,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.x,null)
D.ce_=new A.D("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.c2v=new A.bL(D.ce_,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.x,null)
D.cc7=new A.D("Stickers",null,B.a1,null,null,null,null,null,null,null)
D.cf2=new A.D("Que mensagem queres denunciar?",null,B.hb,null,null,null,null,null,null,null)
D.cg7=new A.D("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.K,null,null,null,null,null,null,null)
D.crP=new C.Qa(null)
D.cuA=new C.a0u(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"efW","DZ",()=>D.Md.aBt(0,C.e1o(),A.B("wV"),A.B("t<c>"),y.N))})()};
(a=>{a["ava4Rf74P4HM0J6cIcEc9ZOrQhE="]=a.current})($__dart_deferred_initializers__);