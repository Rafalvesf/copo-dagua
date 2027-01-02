((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,Q,C={
dQa(){var x,w=$.Iy(),v=J.nV(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aP(B.k.hI(w.on(256),16),2,"0")
return B.e.h9(v)},
aXd(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aXd=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.Q()
q=r.b
q===$&&A.b()
q=q.gbp().e.a
u=(q==null?null:q.r).a
t=B.f.v(e,".")?B.e.ga6(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dQa()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.S("chat-attachments")
x=3
return A.d(q.yv(s,d,new A.pv("3600",!1,f)),$async$aXd)
case 3:r=r.b.ay
r===$&&A.b()
v=r.S("chat-attachments").yM(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aXd,w)},
dls(d){var x,w=B.e.ga6(d.split(".")).toLowerCase()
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
rR(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$rR=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bM(null,new C.cUw(),!1,d,!0,!1,null,l),$async$rR)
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
return A.d(new A.mm().aCU(85,2048,B.fy),$async$rR)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.jN(),$async$rR)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fj(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aXd(t,s,C.dls(s)),$async$rR)
case 12:v=new j.J7(f,r,s)
x=1
break
case 7:x=13
return A.d($.dqc().ya(D.bAO,null,null),$async$rR)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.jN(),$async$rR)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.P(y.q).f.a3(D.c0X)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.bP(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbw3(p))
if(B.f.fj(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aXd(t,l,C.dls(l)),$async$rR)
case 15:v=new j.J7(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bM(null,new C.cUx(),!1,d,!0,!1,null,l),$async$rR)
case 16:n=f
v=n==null?null:new C.J7("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bM(null,new C.cUy(),!1,d,!0,!0,null,l),$async$rR)
case 17:m=f
v=m==null?null:new C.J7(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rR,w)},
J7:function J7(d,e,f){this.a=d
this.b=e
this.c=f},
cUw:function cUw(){},
cUx:function cUx(){},
cUy:function cUy(){},
OG:function OG(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bM1:function bM1(d,e){this.a=d
this.b=e},
a_y:function a_y(d){this.a=d},
cEs:function cEs(d,e){this.a=d
this.b=e},
Pj:function Pj(d){this.a=d},
aff:function aff(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c1l:function c1l(d){this.a=d},
c1m:function c1m(d,e){this.a=d
this.b=e},
c1n:function c1n(d){this.a=d},
c1o:function c1o(d){this.a=d},
c1q:function c1q(d){this.a=d},
c1p:function c1p(d,e,f){this.a=d
this.b=e
this.c=f},
Sc:function Sc(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b26:function b26(d,e){this.a=d
this.b=e},
b23:function b23(d){this.a=d},
b25:function b25(d){this.a=d},
b24:function b24(d){this.a=d},
b27:function b27(d){this.a=d},
dI7(d){return new C.wo(d,A.H(y.N,y.F),new A.aa(A.jm(0,0),0,!1))},
d8_(d){var x,w=J.a7(d)
if(w.gZ(d))return null
x=w.ds(d,new C.d0n(),y.N).bz(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
wo:function wo(d,e,f){var _=this
_.x=d
_.y=null
_.z=e
_.Q=null
_.as=f
_.b=null},
bGT:function bGT(){},
bGU:function bGU(d){this.a=d},
bGR:function bGR(){},
bGS:function bGS(){},
bGV:function bGV(d,e){this.a=d
this.b=e},
bGW:function bGW(d){this.a=d},
bGQ:function bGQ(d){this.a=d},
bGZ:function bGZ(){},
bH_:function bH_(){},
bGX:function bGX(){},
bGY:function bGY(){},
d0n:function d0n(){},
a0D(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a0D=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.P(y.q).f.a3(D.c1l)
x=1
break}x=3
return A.d(A.bM(null,new C.d_F(A.cP(h,0,A.df(12,"count",y.r),A.a8(h).c).bz(0)),!1,d,!0,!0,null,y.C),$async$a0D)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.wV(d,e,f,u.c,u.d,g,t),$async$a0D)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a0D,w)},
BC:function BC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d_F:function d_F(d){this.a=d},
d_E:function d_E(d,e){this.a=d
this.b=e},
d2l(d,e,f,g,h,i,j,k,l){return new C.aq3(g,d,k,h,i,e,j,l,f,null)},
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
b2j:function b2j(){},
b2g:function b2g(d){this.a=d},
b2i:function b2i(d){this.a=d},
b2h:function b2h(d){this.a=d},
cNh(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.af)
v=new A.b3(16,16)
u=d[x]
w.push(new A.bs(1,B.ak,A.x(t,A.w(A.a([A.f(u.a,1,B.N,t,t,B.bY,t,t),B.aB,A.f(u.b,t,t,t,t,B.bz,B.a4,t)],s),B.t,B.h,B.j),B.p,t,t,new A.R(B.ag,t,t,new A.cw(v,v,v,v),t,t,B.z),t,t,t,D.ave,t,t,t),t))
B.e.n(r,w)}return A.F(r,B.t,B.h,B.j,0,t)},
amz(d,e,f){var x,w=null
if(f){x=A.hn(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.ah,B.ba,w,w,B.d3,w)
x=new A.ap(A.hB(A.f(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.cc(B.S,w,w,B.u,w,w,B.ah,w,w,B.d3)
x=new A.ap(A.bI(A.f(d,w,w,w,w,w,w,w),e,x),w)}return A.aC(x,52,w)},
d6W(d,e,f,g){var x=null,w=y.p,v=A.a([new A.cY(1,B.b1,A.f(d,x,x,x,x,B.bY,B.a4,x),x)],w)
if(g)B.e.n(v,A.a([B.d_,D.Qa],w))
v=A.a([new A.ch(d,76,e,!1,!0,x),B.ax,A.F(v,B.t,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aB,A.f(f,x,x,x,x,B.J,B.a4,x)],w))
return A.bu(B.an,A.a([new A.N(B.j5,A.c2(A.w(v,B.t,B.h,B.j),x,x),x),D.bR4],w),B.x,B.ay,x)},
cMZ(d,e){var x,w,v=null,u=A.aO(d,B.dP,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a_)
w.push(e[x])
B.e.n(s,w)}return A.bK(!0,new A.e6(new A.aU(0,1/0,0,u.a.b*0.9),A.dZ(A.w(s,B.B,B.h,B.j),B.x,v,B.aq,v,B.aw),v),v,B.a3,!1)},
adE:function adE(d){this.a=d},
daS(d){var x,w,v,u
for(x=new A.cf(d),w=y.V,x=new A.ac(x,x.gA(0),w.i("ac<X.E>")),w=w.i("X.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bF9[B.k.aE(v,5)]},
d2k(d,e,f,g,h,i,j){return new C.aq2(d,i,f,e,g,j,h,null)},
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
b29:function b29(d,e){this.a=d
this.b=e},
b2a:function b2a(d,e){this.a=d
this.b=e},
b2c:function b2c(){},
b2b:function b2b(d){this.a=d},
b28:function b28(d,e){this.a=d
this.b=e},
Sd:function Sd(d,e){this.c=d
this.a=e},
L5:function L5(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ag5:function ag5(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
cbB:function cbB(d,e){this.a=d
this.b=e},
bqC:function bqC(d,e){this.a=d
this.b=e},
b_Z:function b_Z(){},
b0_:function b0_(){},
anB:function anB(){},
Jb:function Jb(){},
b2P:function b2P(d,e){this.a=d
this.b=e},
adD:function adD(){},
deD(d,e,f,g,h,i,j,k){return new C.a6B(A.dUa(C.dUV(),i,j),d,g,h,e,A.an0(e),f,i.i("@<0>").b9(j).b9(k).i("a6B<1,2,3>"))},
blW(d,e,f,g,h,i,j,k,l,m){return new A.yj(d,h,f,j,k,g,e,i,l.i("@<0>").b9(m).i("yj<1,2>"))},
a6B:function a6B(d,e,f,g,h,i,j,k){var _=this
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
G=c[380]
H=c[185]
I=c[254]
K=c[157]
E=c[226]
L=c[263]
M=c[174]
N=c[173]
O=c[250]
P=c[158]
Q=c[433]
C=a.updateHolder(c[119],C)
D=c[218]
R=c[386]
S=c[401]
F=c[216]
T=c[406]
C.J7.prototype={
gaq(d){return this.c}}
C.OG.prototype={
t(d){var x=null,w=A.a2(18),v=A.a2(18)
return A.fx(!1,w,!0,new A.N(B.hm,A.w(A.a([A.x(x,A.b2(this.c,$.aI,x,x,26),B.p,x,x,new A.R(B.ag,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.ax,A.f(this.d,x,x,x,x,B.ii,x,x)],y.p),B.t,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bM1(this,d),x,x,x,x,x,x,x)}}
C.a_y.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bym[x]
v=new A.b3(14,14)
s.push(A.fx(!1,new A.cw(v,v,v,v),!0,new A.N(B.o3,A.auu(w,B.jM,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cEs(d,w),u,u,u,u,u,u,u))}return new A.N(D.atB,A.w(A.a([D.caU,B.V,A.TJ(1,s,4,8,8,u,B.ef,!0)],t),B.H,B.h,B.I),u)}}
C.Pj.prototype={
O(){return new C.aff(new A.aJ(B.at,$.ab()),D.iC)}}
C.aff.prototype={
af(){this.ar()
this.ID("")},
m(){var x=this.d
x.a_$=$.ab()
x.X$=0
this.a9()},
ID(d){return this.bjj(d)},
bjj(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$ID=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c1l(s))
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
p=A.al6("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aXI(p,null),$async$ID)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bm.iI(0,A.jk(A.jh(q.e)).bL(0,q.w),null)),"data"))
s.p(new C.c1m(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c1n(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c1o(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$ID,w)},
t(d){var x=this,w=null,v=A.aO(d,w,y.w).w,u=A.cu(w,B.a7,!1,w,!0,B.x,w,A.cC(),x.d,w,w,w,w,w,2,D.aGn,B.a2,!0,w,!0,w,!1,w,B.aF,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaVw(),w,!1,w,w,!1,w,!0,w,B.aq,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.az,w,B.b8,w,B.tt,w,w),t=x.r
if(t!=null)t=A.c2(A.f(t,w,w,w,w,B.n9,B.a4,w),w,w)
else t=x.f?D.c_u:N.bc5(D.c_S,new C.c1q(x),x.e.length,w,w,!1)
return A.aC(new A.N(D.atz,A.w(A.a([u,B.ac,A.V(t,1),B.ax,D.ae2],y.p),B.H,B.h,B.j),w),v.a.b*0.62,w)}}
C.Sc.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aO(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b0(s.c,"asset:"))return A.auu(B.f.bB(s.c,6),B.jM,120,120)
if(p==="image"||p==="gif")return A.d0(r,A.hW(A.a2(16),new A.e6(new A.aU(0,q,0,320),A.hs(s.c,new C.b24(q),B.bk,r,new C.b25(q),r,r),r)),B.a2,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b26(s,d),r,r,r,r,r,r,!1,B.b_)
p=A.a2(16)
x=s.f
w=x?$.aI:B.ag
v=A.a2(16)
u=A.b2(Q.PB,x?B.u:$.aI,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.f(t,2,B.N,r,r,A.aK(r,r,x?B.u:B.y,r,r,r,r,r,r,r,r,13,r,r,B.D,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fx(!1,p,!0,A.x(r,A.F(A.a([u,B.aa,new A.cY(1,B.b1,t,r),B.bc,A.b2(B.vT,x?B.u:B.Z,r,r,18)],y.p),B.t,B.h,B.I,0,r),B.p,r,new A.aU(0,q,0,1/0),new A.R(w,r,r,v,r,r,B.z),r,r,r,D.at6,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b27(s),r,r,r,r,r,r,r)},
gaq(d){return this.e}}
C.wo.prototype={
cT(){var x=this,w=y.T,v=A.eY(x).F(A.cI($.ba(),new C.bGT(),y.D,w),w)
A.eY(x).OF(new C.bGU(x))
if(v==null)return B.a7
w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.MR(0,"typing:"+x.x,B.yT).bB_(new C.bGV(x,v),"typing")
w.Qy(0)
x.y=w
x.Q=A.q8(B.hV,new C.bGW(x))
return B.a7},
alx(){var x,w=this,v=w.z
v.e8(v,new C.bGQ(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c7(v,v.r,v.e,A.v(v).i("c7<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aS(w.ga2(0))||!B.e.dP(x,J.dvD(w.ga2(0))))w.sa2(0,x)},
adQ(d){var x,w=this,v=w.y,u=A.eY(w).a0(0,$.ba(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.ce(w.as).a<2e6)return
w.as=x
v.afu(0,"typing",A.S(["id",t,"name",d],y.N,y.z),B.Hv).cK(new C.bGZ(),new C.bH_(),y.H)},
cZ(d){var x=this.y,w=A.eY(this).a0(0,$.ba(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.jm(0,0),0,!1)
x.afu(0,"typing",A.S(["id",v,"stop",!0],y.N,y.z),B.Hv).cK(new C.bGX(),new C.bGY(),y.H)}}
C.BC.prototype={}
C.aq3.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.ch(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.cY(1,B.b1,A.f(s.c,1,B.N,r,r,B.a0,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.d_,D.Qa],x))
w=A.a([A.F(w,B.t,B.h,B.j,0,r)],x)
v=s.y
if(v!=null){u=A.a2(999)
w.push(new A.N(B.qM,A.x(r,A.f(v,1,r,r,r,B.jy,r,r),B.p,r,r,new A.R(B.dT,r,r,u,r,r,B.z),r,r,r,B.Dt,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.f(v,1,B.N,r,r,A.aK(r,r,B.Z,r,r,r,r,r,r,r,r,13,r,r,B.b6,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.F(A.a([q,B.a6,A.V(A.w(w,B.H,B.h,B.I),1)],x),B.t,B.h,B.j,0,r)
q=A.aO(d,B.aU,y.w).w
w=new C.b2j().$3(B.l6,"Voltar",new C.b2g(d))
v=s.r
w=A.a([w,B.a6,A.V(v==null?t:A.ay(t,v,r),1)],x)
B.e.n(w,A.a([B.a6,A.L2(A.x(B.G,S.Q5,B.p,r,r,r,r,44,r,r,r,r,44),r,new C.b2h(s),new C.b2i(s),r,D.bR1,"Mais op\xe7\xf5es",y.N)],x))
return A.x(r,A.w(A.a([A.F(w,B.t,B.h,B.j,0,r)],x),B.B,B.h,B.I),B.p,r,r,B.Lk,r,r,r,new A.Z(20,q.r.b+20,20,14),r,r,r)},
gaq(d){return this.c}}
C.adE.prototype={
t(d){return B.a8}}
C.A0.prototype={
t(d){var x=null,w=A.aO(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.u,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.N(E.O2,A.f(v,x,x,x,x,A.aK(x,x,C.daS(v),x,x,x,x,x,x,x,x,12,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.f(this.c,x,x,x,x,A.aK(x,x,s?B.u:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bn,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.e6(new A.aU(0,w.a.a*0.78,0,1/0),A.x(x,A.w(o,B.H,B.h,B.I),B.p,x,x,new A.R(r,x,x,new A.cw(F.yM,F.yM,new A.b3(q,q),new A.b3(p,p)),x,x,B.z),x,x,x,new A.Z(14,t,14,10),x,x,x),x)}}
C.aq2.prototype={
ajc(d){if(!P.Hl(this.c.a.a)){d.P(y.q).f.a3(D.c0S)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.ay(A.x(B.G,I.w0,B.p,t,t,B.fr,t,44,t,t,t,t,44),u.e,t),B.aa],s))
x=A.a2(24)
w=A.aX(B.y,1.5)
r.push(A.V(A.x(B.b9,A.cu(t,B.a7,!1,t,!0,B.x,t,A.cC(),u.c,t,t,t,t,t,2,A.jq(t,B.aJ,t,B.a3,t,t,t,t,!0,B.aJ,t,t,t,t,t,t,!1,t,t,t,t,B.aJ,t,t,t,t,t,t,t,t,B.lC,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a2,!0,t,!0,t,!1,t,B.aF,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b29(u,d),t,!1,t,t,!1,t,!0,t,B.aq,t,t,t,t,t,t,t,t,t,t,t,B.dL,!0,B.az,t,B.b8,t,B.aaH,t,t),B.p,t,t,new A.R(B.u,t,w,x,t,t,B.z),t,48,t,B.ch,t,t,t),1))
r.push(B.aa)
r.push(A.br(t,!0,t,A.ay(A.x(B.G,D.aER,B.p,t,t,B.fr,t,44,t,t,t,t,44),new C.b2a(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a9,t))
v=A.F(r,B.t,B.h,B.j,0,t)
r=A.a([new A.eX(0,B.cN,B.y.cm(0.12),B.ke,24)],y.E)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aC(A.Ll(B.x,new C.b2b(u),w,t,B.hR,B.by,new C.b2c()),34,t),B.ac],s))
x.push(v)
return A.x(t,A.bK(!0,new A.N(B.fQ,A.w(x,B.B,B.h,B.I),t),t,D.asA,!1),B.p,t,t,new A.R(B.u,t,t,B.q_,r,t,B.z),t,t,t,t,t,t,t)}}
C.Sd.prototype={
t(d){var x=null,w=this.c
return A.aoH(B.eK,w==null?D.bZM:new A.N(D.atD,A.c2(A.f(w,x,x,x,x,B.ks,x,x),x,x),x),B.c6,B.aS)}}
C.L5.prototype={
O(){return new C.ag5()}}
C.ag5.prototype={
af(){var x,w=this
w.ar()
x=w.a
w.e=x.d
x.c.al(0,w.ga2i())},
bk(d){var x,w,v=this
v.bD(d)
x=d.c
if(x!==v.a.c){w=v.ga2i()
x.a1(0,w)
v.a.c.al(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.a1(0,this.ga2i())
this.a9()},
aVz(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbA(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.cbB(w,x))},
b8h(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aO(x,null,y.w).w
w=this.a
if(x.ax)w.c.fX(0)
else w.c.hQ(0,B.en,T.D2)},
t(d){var x,w,v,u=this,t=null,s=B.k.ad(u.a.d-u.e,0,99),r=y.p,q=A.a([A.iX(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.x(B.G,D.aEL,B.p,t,t,D.agW,t,44,t,t,t,t,44)],r)
if(x){x=A.a2(10)
v=A.aX(B.y,2)
r.push(A.c9(t,A.x(B.G,A.f(""+s,t,t,t,t,B.ii,t,t),B.p,t,B.lW,new A.R(B.u,t,v,x,t,t,B.z),t,20,t,O.Dq,t,t,t),t,t,t,-6,-6,t))}q.push(A.c9(16,A.br(t,!0,t,A.ay(A.bu(B.an,r,B.p,B.ay,t),u.gb8g(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a9,t),t,t,t,20,t,t))}return A.bu(B.an,q,B.x,B.ay,t)}}
C.bqC.prototype={
J(){return"PopupMenuPosition."+this.b}}
C.b_Z.prototype={
$1(d){return A.lX(d,null,!0,null,null,y.S,y.z)},
gY6(d){return D.ahS},
azF(d,e,f,g,h){return this.gY6(this).$3$1(e,f,g,h)}}
C.b0_.prototype={
$3$1(d,e,f,g){return C.deD(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.anB.prototype={}
C.Jb.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b2P(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.adD.prototype={}
C.a6B.prototype={}
var z=a.updateTypes(["~()","a_y(K)","Pj(K)","E<~>(c)","t<c>()","wo(c)","yj<0^,1^>(0^(){$allTransitiveDependencies!z<hc>?,argument!P?,dependencies!z<hc>?,from!kV?,isAutoDispose!B,name!c?,retry!by?(u,P)?})<fj<1^>,P?>"])
C.cUw.prototype={
$1(d){var x=null,w=y.p
return new A.N(D.au9,A.w(A.a([A.F(A.a([new C.OG(B.i1,"Foto","photo",x),new C.OG(D.aDb,"Ficheiro","file",x),new C.OG(L.k4,"Sticker","sticker",x),new C.OG(D.aD4,"GIF","gif",x)],w),B.t,B.a1y,B.j,0,x)],w),B.t,B.h,B.I),x)},
$S:52}
C.cUx.prototype={
$1(d){return D.cth},
$S:z+1}
C.cUy.prototype={
$1(d){return D.cqw},
$S:z+2}
C.bM1.prototype={
$0(){return A.al(this.b,!1).an(this.a.e)},
$S:0}
C.cEs.prototype={
$0(){return A.al(this.a,!1).an(this.b)},
$S:0}
C.c1l.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c1m.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bg(this.b,y.P),v=A.v(w),w=new A.ac(w,w.gA(w),v.i("ac<X.E>")),u=y.f,v=v.i("X.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bd(s,new A.T(A.a_(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.a_(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c1n.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c1o.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c1q.prototype={
$2(d,e){var x=null,w=this.a
return A.fx(!1,x,!0,A.hW(A.a2(10),A.hs(w.e[e].a,x,B.bk,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c1p(w,d,e),x,x,x,x,x,x,x)},
$S:1365}
C.c1p.prototype={
$0(){return A.al(this.b,!1).an(this.a.e[this.c].b)},
$S:0}
C.b26.prototype={
$0(){var x=y.H
return A.al(this.b,!1).eB(A.nd(new C.b23(this.a),null,x),x)},
$S:0}
C.b23.prototype={
$1(d){var x=null
return A.kD(A.d23(B.as,x,B.u,x),B.as,A.c2(H.d3k(B.a3,A.ml(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1366}
C.b25.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1367}
C.b24.prototype={
$3(d,e,f){var x=null
return A.x(x,D.aF0,B.p,B.ag,x,x,x,120,x,x,x,x,this.a)},
$S:49}
C.b27.prototype={
$0(){return A.qo(A.dp(this.a.c,0,null),B.k9,null)},
$S:0}
C.bGT.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bGU.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aL(0)
x=w.y
w.y=null
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yi(x).cK(new C.bGR(),new C.bGS(),y.H)}},
$S:0}
C.bGR.prototype={
$1(d){},
$S:120}
C.bGS.prototype={
$1(d){},
$S:14}
C.bGV.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.e2(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.y(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.y(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.M(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.T(v,new A.aa(Date.now(),0,!1).dv(5e6)))}u.alx()},
$S:221}
C.bGW.prototype={
$1(d){return this.a.alx()},
$S:55}
C.bGQ.prototype={
$2(d,e){return e.b.f7(this.a)},
$S:1368}
C.bGZ.prototype={
$1(d){},
$S:269}
C.bH_.prototype={
$1(d){},
$S:14}
C.bGX.prototype={
$1(d){},
$S:269}
C.bGY.prototype={
$1(d){},
$S:14}
C.d0n.prototype={
$1(d){return B.e.gI(d.split(" "))},
$S:21}
C.d_F.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.f(t.length===0?"Anexo":t,2,B.N,r,r,B.Ja,r,r)
s=u.d
s=s==null?r:A.f(s,r,r,r,r,r,r,r)
p.push(A.jQ(!1,B.a3,r,r,!0,r,r,r,!0,r,D.aEK,r,r,r,r,new C.d_E(d,u),!1,r,r,r,r,r,s,r,t,r,E.Q0,r))}return A.bK(!0,new A.N(D.atC,A.w(A.a([D.cdP,B.ao,D.ceU,B.M,new A.cY(1,B.b1,A.d7(p,r,r,r,!1,!0),r)],q),B.H,B.h,B.I),r),r,B.a3,!0)},
$S:29}
C.d_E.prototype={
$0(){return A.al(this.a,!1).an(this.b)},
$S:0}
C.b2j.prototype={
$3(d,e,f){var x=null
return A.m7(A.ay(A.x(B.G,d,B.p,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1369}
C.b2g.prototype={
$0(){return A.hR(this.a,!1)},
$S:0}
C.b2i.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b2h.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u].a
r.push(A.bqB(A.f(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bQU)
return r},
$S:79}
C.b29.prototype={
$1(d){return this.a.ajc(this.b)},
$S:3}
C.b2a.prototype={
$0(){return this.a.ajc(this.b)},
$S:0}
C.b2c.prototype={
$2(d,e){return B.aa},
$S:90}
C.b2b.prototype={
$2(d,e){var x=null,w=this.a,v=A.a2(17),u=A.aX(B.y,1.5)
return A.ay(A.x(B.G,A.f(w.w[e],x,x,x,x,B.db,x,x),B.p,x,x,new A.R(B.u,x,u,v,x,x,B.z),x,34,x,B.ce,x,x,x),new C.b28(w,e),x)},
$S:191}
C.b28.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.cbB.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b2P.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("Jb.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.aff.prototype,"gaVw","ID",3)
w(C,"dVU","dI7",5)
v(C.wo.prototype,"gia","cT",4)
var t
v(t=C.ag5.prototype,"ga2i","aVz",0)
v(t,"gb8g","b8h",0)
u(C,"dUV",1,function(){return{$allTransitiveDependencies:B.cO,argument:B.cO,dependencies:B.cO,from:B.cO,isAutoDispose:B.cO,name:B.cO,retry:B.cO}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["blW",function(d,e,f,g,h,i,j,k){return C.blW(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.blW(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.blW(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.P,[C.J7,C.BC,C.b_Z,C.b0_,C.anB])
w(A.bz,[C.cUw,C.cUx,C.cUy,C.b23,C.b25,C.b24,C.bGT,C.bGR,C.bGS,C.bGV,C.bGW,C.bGZ,C.bH_,C.bGX,C.bGY,C.d0n,C.d_F,C.b2j,C.b2i,C.b2h,C.b29])
w(A.G,[C.OG,C.a_y,C.Sc,C.aq3,C.adE,C.A0,C.aq2,C.Sd])
w(A.bQ,[C.bM1,C.cEs,C.c1l,C.c1m,C.c1n,C.c1o,C.c1p,C.b26,C.b27,C.bGU,C.d_E,C.b2g,C.b2a,C.b28,C.cbB,C.b2P])
w(A.I,[C.Pj,C.L5])
w(A.Y,[C.aff,C.ag5])
w(A.cx,[C.c1q,C.bGQ,C.b2c,C.b2b])
v(C.wo,A.fj)
v(C.bqC,A.fo)
v(C.adD,A.kV)
v(C.Jb,C.adD)
v(C.a6B,C.Jb)
x(C.adD,C.anB)})()
A.bE(b.typeUniverse,JSON.parse('{"a_y":{"G":[],"e":[],"h":[]},"Pj":{"I":[],"e":[],"h":[]},"OG":{"G":[],"e":[],"h":[]},"aff":{"Y":["Pj"]},"Sc":{"G":[],"e":[],"h":[]},"wo":{"fj":["t<c>"]},"aq3":{"G":[],"e":[],"h":[]},"adE":{"G":[],"e":[],"h":[]},"L5":{"I":[],"e":[],"h":[]},"A0":{"G":[],"e":[],"h":[]},"aq2":{"G":[],"e":[],"h":[]},"Sd":{"G":[],"e":[],"h":[]},"ag5":{"Y":["L5"]},"Jb":{"kV":[],"hc":[],"HJ":[],"lZ":[]},"a6B":{"Jb":["1","2","2","3","2","yj<1,2>"],"kV":[],"hc":[],"HJ":[],"lZ":[],"Jb.0":"1"}}'))
A.akY(b.typeUniverse,JSON.parse('{"anB":5,"adD":6}'))
var y=(function rtii(){var x=A.D
return{D:x("cE"),V:x("cf"),E:x("r<eX>"),X:x("r<pP<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dL"),S:x("fj<@>"),F:x("+(c,aa)"),C:x("BC"),N:x("c"),q:x("di"),z:x("@"),r:x("u"),B:x("J7?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ceo=new A.C("Powered by GIPHY",null,G.zI,null,null,null,null,null,null,null)
D.ae2=new A.d8(B.eg,null,null,D.ceo,null)
D.agW=new A.R(B.y,null,null,null,B.mx,null,B.ar)
D.Lt=new C.b_Z()
D.ahS=new C.b0_()
D.asA=new A.Z(0,0,0,24)
D.at6=new A.Z(12,10,14,10)
D.atz=new A.Z(16,16,16,12)
D.atB=new A.Z(16,16,16,24)
D.atC=new A.Z(16,16,16,8)
D.atD=new A.Z(16,2,16,8)
D.au9=new A.Z(20,18,20,24)
D.ave=new A.Z(8,12,8,12)
D.aD4=new A.b4(57404,"HeroiconsSolid",null,!1)
D.aDb=new A.b4(57436,"HeroiconsSolid",null,!1)
D.aEK=new A.aY(B.eB,null,B.Z,null,null,null)
D.aCV=new A.b4(57347,"HeroiconsSolid",null,!1)
D.aEL=new A.aY(D.aCV,20,B.u,null,null,null)
D.aER=new A.aY(B.ms,20,B.u,null,null,null)
D.aF0=new A.aY(B.i1,null,B.Z,null,null,null)
D.Qa=new A.aY(B.i_,18,B.S,null,"Verificado",null)
D.aDJ=new A.aY(B.vY,null,null,null,null,null)
D.aGn=new A.dC(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aDJ,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bym=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bAO=x([],A.D("r<dik>"))
D.bAS=x([],A.D("r<+(c,~())>"))
D.iC=x([],y.L)
D.anq=new A.a3(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.F)
D.ao9=new A.a3(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.F)
D.ap7=new A.a3(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.F)
D.anP=new A.a3(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.F)
D.bF9=x([D.anq,B.dV,D.ao9,D.ap7,D.anP],A.D("r<a3>"))
D.bQU=new A.jS("report",!0,R.abO,null,A.D("jS<c>"))
D.bR1=new C.bqC(1,"under")
D.cpy=new C.adE(null)
D.bR4=new A.eG(null,0,0,null,null,null,D.cpy,null)
D.bZM=new A.bG(1/0,null,null,null)
D.c_u=new M.BS(12,3,null)
D.c_S=new A.BV(3,6,6,1,null)
D.ce5=new A.C("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.c0S=new A.bJ(D.ce5,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.cfU=new A.C("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.c0X=new A.bJ(D.cfU,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.ccM=new A.C("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.c1l=new A.bJ(D.ccM,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.caU=new A.C("Stickers",null,B.a0,null,null,null,null,null,null,null)
D.cdP=new A.C("Que mensagem queres denunciar?",null,B.h7,null,null,null,null,null,null,null)
D.ceU=new A.C("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.J,null,null,null,null,null,null,null)
D.cqw=new C.Pj(null)
D.cth=new C.a_y(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e9c","Dm",()=>D.Lt.azF(0,C.dVU(),A.D("wo"),A.D("t<c>"),y.N))})()};
(a=>{a["opslfMK5yqxGxLADqQyPincPsag="]=a.current})($__dart_deferred_initializers__);