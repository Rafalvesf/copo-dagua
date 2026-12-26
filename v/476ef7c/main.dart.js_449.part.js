((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,Q,C={
dPY(){var x,w=$.Iw(),v=J.nV(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aP(B.k.hI(w.on(256),16),2,"0")
return B.e.h9(v)},
aXb(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aXb=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.Q()
q=r.b
q===$&&A.b()
q=q.gbp().e.a
u=(q==null?null:q.r).a
t=B.f.v(e,".")?B.e.ga6(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dPY()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.S("chat-attachments")
x=3
return A.d(q.yw(s,d,new A.pw("3600",!1,f)),$async$aXb)
case 3:r=r.b.ay
r===$&&A.b()
v=r.S("chat-attachments").yN(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aXb,w)},
dlg(d){var x,w=B.e.ga6(d.split(".")).toLowerCase()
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
return A.d(A.bM(null,new C.cUm(),!1,d,!0,!1,null,l),$async$rS)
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
return A.d(new A.ml().aCU(85,2048,B.fy),$async$rS)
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
return A.d(C.aXb(t,s,C.dlg(s)),$async$rS)
case 12:v=new j.J5(f,r,s)
x=1
break
case 7:x=13
return A.d($.dq0().yb(D.bAy,null,null),$async$rS)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.jN(),$async$rS)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.P(y.q).f.a3(D.c0F)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.bP(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbw2(p))
if(B.f.fj(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aXb(t,l,C.dlg(l)),$async$rS)
case 15:v=new j.J5(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bM(null,new C.cUn(),!1,d,!0,!1,null,l),$async$rS)
case 16:n=f
v=n==null?null:new C.J5("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bM(null,new C.cUo(),!1,d,!0,!0,null,l),$async$rS)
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
cUm:function cUm(){},
cUn:function cUn(){},
cUo:function cUo(){},
OF:function OF(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bLX:function bLX(d,e){this.a=d
this.b=e},
a_w:function a_w(d){this.a=d},
cEj:function cEj(d,e){this.a=d
this.b=e},
Pi:function Pi(d){this.a=d},
afb:function afb(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c1e:function c1e(d){this.a=d},
c1f:function c1f(d,e){this.a=d
this.b=e},
c1g:function c1g(d){this.a=d},
c1h:function c1h(d){this.a=d},
c1j:function c1j(d){this.a=d},
c1i:function c1i(d,e,f){this.a=d
this.b=e
this.c=f},
Sb:function Sb(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b23:function b23(d,e){this.a=d
this.b=e},
b20:function b20(d){this.a=d},
b22:function b22(d){this.a=d},
b21:function b21(d){this.a=d},
b24:function b24(d){this.a=d},
dHV(d){return new C.wn(d,A.H(y.N,y.F),new A.aa(A.jl(0,0),0,!1))},
d7Q(d){var x,w=J.a7(d)
if(w.gY(d))return null
x=w.ds(d,new C.d0d(),y.N).bz(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
wn:function wn(d,e,f){var _=this
_.x=d
_.y=null
_.z=e
_.Q=null
_.as=f
_.b=null},
bGO:function bGO(){},
bGP:function bGP(d){this.a=d},
bGM:function bGM(){},
bGN:function bGN(){},
bGQ:function bGQ(d,e){this.a=d
this.b=e},
bGR:function bGR(d){this.a=d},
bGL:function bGL(d){this.a=d},
bGU:function bGU(){},
bGV:function bGV(){},
bGS:function bGS(){},
bGT:function bGT(){},
d0d:function d0d(){},
a0C(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a0C=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.P(y.q).f.a3(D.c13)
x=1
break}x=3
return A.d(A.bM(null,new C.d_v(A.cP(h,0,A.df(12,"count",y.r),A.a8(h).c).bz(0)),!1,d,!0,!0,null,y.C),$async$a0C)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.wU(d,e,f,u.c,u.d,g,t),$async$a0C)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a0C,w)},
BD:function BD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d_v:function d_v(d){this.a=d},
d_u:function d_u(d,e){this.a=d
this.b=e},
d2b(d,e,f,g,h,i,j,k,l){return new C.apZ(g,d,k,h,i,e,j,l,f,null)},
apZ:function apZ(d,e,f,g,h,i,j,k,l,m){var _=this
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
b2g:function b2g(){},
b2d:function b2d(d){this.a=d},
b2f:function b2f(d){this.a=d},
b2e:function b2e(d){this.a=d},
cN8(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.af)
v=new A.b3(16,16)
u=d[x]
w.push(new A.bs(1,B.ak,A.x(t,A.w(A.a([A.f(u.a,1,B.N,t,t,B.bY,t,t),B.aB,A.f(u.b,t,t,t,t,B.by,B.a4,t)],s),B.t,B.h,B.j),B.p,t,t,new A.R(B.ah,t,t,new A.cr(v,v,v,v),t,t,B.z),t,t,t,D.av2,t,t,t),t))
B.e.n(r,w)}return A.F(r,B.t,B.h,B.j,0,t)},
amu(d,e,f){var x,w=null
if(f){x=A.hm(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.ag,B.be,w,w,B.d2,w)
x=new A.ap(A.hA(A.f(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.cc(B.S,w,w,B.u,w,w,B.ag,w,w,B.d2)
x=new A.ap(A.bH(A.f(d,w,w,w,w,w,w,w),e,x),w)}return A.aC(x,52,w)},
d6M(d,e,f,g){var x=null,w=y.p,v=A.a([new A.cX(1,B.b1,A.f(d,x,x,x,x,B.bY,B.a4,x),x)],w)
if(g)B.e.n(v,A.a([B.d9,D.Q5],w))
v=A.a([new A.cf(d,76,e,!1,!0,x),B.ay,A.F(v,B.t,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aB,A.f(f,x,x,x,x,B.J,B.a4,x)],w))
return A.bu(B.an,A.a([new A.N(B.j5,A.c2(A.w(v,B.t,B.h,B.j),x,x),x),D.bQN],w),B.x,B.ax,x)},
cMQ(d,e){var x,w,v=null,u=A.aO(d,B.dN,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a_)
w.push(e[x])
B.e.n(s,w)}return A.bJ(!0,new A.e9(new A.aU(0,1/0,0,u.a.b*0.9),A.e3(A.w(s,B.C,B.h,B.j),B.x,v,B.aq,v,B.aw),v),v,B.a3,!1)},
adA:function adA(d){this.a=d},
daI(d){var x,w,v,u
for(x=new A.cg(d),w=y.E,x=new A.ac(x,x.gA(0),w.i("ac<X.E>")),w=w.i("X.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bEU[B.k.aE(v,5)]},
d2a(d,e,f,g,h,i,j){return new C.apY(d,i,f,e,g,j,h,null)},
A1:function A1(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
apY:function apY(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b26:function b26(d,e){this.a=d
this.b=e},
b27:function b27(d,e){this.a=d
this.b=e},
b29:function b29(){},
b28:function b28(d){this.a=d},
b25:function b25(d,e){this.a=d
this.b=e},
Sc:function Sc(d,e){this.c=d
this.a=e},
L3:function L3(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ag1:function ag1(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
cbv:function cbv(d,e){this.a=d
this.b=e},
bqw:function bqw(d,e){this.a=d
this.b=e},
b_W:function b_W(){},
b_X:function b_X(){},
anw:function anw(){},
J9:function J9(){},
b2M:function b2M(d,e){this.a=d
this.b=e},
adz:function adz(){},
deq(d,e,f,g,h,i,j,k){return new C.a6y(A.dTY(C.dUI(),i,j),d,g,h,e,A.amW(e),f,i.i("@<0>").b9(j).b9(k).i("a6y<1,2,3>"))},
blQ(d,e,f,g,h,i,j,k,l,m){return new A.yj(d,h,f,j,k,g,e,i,l.i("@<0>").b9(m).i("yj<1,2>"))},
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
C.J5.prototype={
gaq(d){return this.c}}
C.OF.prototype={
t(d){var x=null,w=A.a3(18),v=A.a3(18)
return A.fx(!1,w,!0,new A.N(B.hn,A.w(A.a([A.x(x,A.b2(this.c,$.aI,x,x,26),B.p,x,x,new A.R(B.ah,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.ay,A.f(this.d,x,x,x,x,B.ig,x,x)],y.p),B.t,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bLX(this,d),x,x,x,x,x,x,x)}}
C.a_w.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.by6[x]
v=new A.b3(14,14)
s.push(A.fx(!1,new A.cr(v,v,v,v),!0,new A.N(B.o2,A.aup(w,B.jN,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cEj(d,w),u,u,u,u,u,u,u))}return new A.N(D.atp,A.w(A.a([D.caA,B.V,A.TI(1,s,4,8,8,u,B.ed,!0)],t),B.G,B.h,B.I),u)}}
C.Pi.prototype={
O(){return new C.afb(new A.aJ(B.at,$.ab()),D.iD)}}
C.afb.prototype={
af(){this.ar()
this.ID("")},
m(){var x=this.d
x.a0$=$.ab()
x.X$=0
this.a8()},
ID(d){return this.bjj(d)},
bjj(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$ID=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c1e(s))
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
p=A.al1("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aXF(p,null),$async$ID)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bm.iI(0,A.ji(A.jf(q.e)).bL(0,q.w),null)),"data"))
s.p(new C.c1f(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c1g(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c1h(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$ID,w)},
t(d){var x=this,w=null,v=A.aO(d,w,y.w).w,u=A.cw(w,B.a7,!1,w,!0,B.x,w,A.cC(),x.d,w,w,w,w,w,2,D.aGa,B.a2,!0,w,!0,w,!1,w,B.aF,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaVw(),w,!1,w,w,!1,w,!0,w,B.aq,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.az,w,B.b8,w,B.tu,w,w),t=x.r
if(t!=null)t=A.c2(A.f(t,w,w,w,w,B.n8,B.a4,w),w,w)
else t=x.f?D.c_c:N.bc_(D.c_A,new C.c1j(x),x.e.length,w,w,!1)
return A.aC(new A.N(D.atn,A.w(A.a([u,B.ac,A.V(t,1),B.ay,D.adX],y.p),B.G,B.h,B.j),w),v.a.b*0.62,w)}}
C.Sb.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aO(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b0(s.c,"asset:"))return A.aup(B.f.bC(s.c,6),B.jN,120,120)
if(p==="image"||p==="gif")return A.d_(r,A.hV(A.a3(16),new A.e9(new A.aU(0,q,0,320),A.hr(s.c,new C.b21(q),B.bh,r,new C.b22(q),r,r),r)),B.a2,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b23(s,d),r,r,r,r,r,r,!1,B.b_)
p=A.a3(16)
x=s.f
w=x?$.aI:B.ah
v=A.a3(16)
u=A.b2(Q.Px,x?B.u:$.aI,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.f(t,2,B.N,r,r,A.aK(r,r,x?B.u:B.y,r,r,r,r,r,r,r,r,13,r,r,B.D,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fx(!1,p,!0,A.x(r,A.F(A.a([u,B.aa,new A.cX(1,B.b1,t,r),B.bb,A.b2(B.vT,x?B.u:B.Z,r,r,18)],y.p),B.t,B.h,B.I,0,r),B.p,r,new A.aU(0,q,0,1/0),new A.R(w,r,r,v,r,r,B.z),r,r,r,D.asV,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b24(s),r,r,r,r,r,r,r)},
gaq(d){return this.e}}
C.wn.prototype={
cT(){var x=this,w=y.T,v=A.eX(x).F(A.cI($.ba(),new C.bGO(),y.D,w),w)
A.eX(x).OF(new C.bGP(x))
if(v==null)return B.a7
w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.MR(0,"typing:"+x.x,B.yV).bAY(new C.bGQ(x,v),"typing")
w.Qy(0)
x.y=w
x.Q=A.q8(B.hV,new C.bGR(x))
return B.a7},
aly(){var x,w=this,v=w.z
v.e8(v,new C.bGL(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c7(v,v.r,v.e,A.v(v).i("c7<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aT(w.ga2(0))||!B.e.dQ(x,J.dvq(w.ga2(0))))w.sa2(0,x)},
adR(d){var x,w=this,v=w.y,u=A.eX(w).a_(0,$.ba(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.ce(w.as).a<2e6)return
w.as=x
v.afv(0,"typing",A.S(["id",t,"name",d],y.N,y.z),B.Ht).cK(new C.bGU(),new C.bGV(),y.H)},
cZ(d){var x=this.y,w=A.eX(this).a_(0,$.ba(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.jl(0,0),0,!1)
x.afv(0,"typing",A.S(["id",v,"stop",!0],y.N,y.z),B.Ht).cK(new C.bGS(),new C.bGT(),y.H)}}
C.BD.prototype={}
C.apZ.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cf(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.cX(1,B.b1,A.f(s.c,1,B.N,r,r,B.a0,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.d9,D.Q5],x))
w=A.a([A.F(w,B.t,B.h,B.j,0,r)],x)
v=s.y
if(v!=null){u=A.a3(999)
w.push(new A.N(B.qL,A.x(r,A.f(v,1,r,r,r,B.jA,r,r),B.p,r,r,new A.R(B.dR,r,r,u,r,r,B.z),r,r,r,B.Du,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.f(v,1,B.N,r,r,A.aK(r,r,B.Z,r,r,r,r,r,r,r,r,13,r,r,B.b7,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.F(A.a([q,B.a6,A.V(A.w(w,B.G,B.h,B.I),1)],x),B.t,B.h,B.j,0,r)
q=A.a([new A.f_(0,B.cT,B.y.ck(0.06),B.a2h,14)],y.V)
w=A.aO(d,B.aU,y.w).w
v=new C.b2g().$3(B.oz,"Voltar",new C.b2d(d))
u=s.r
v=A.a([v,B.a6,A.V(u==null?t:A.ay(t,u,r),1)],x)
B.e.n(v,A.a([B.a6,A.L0(A.x(B.H,S.Q0,B.p,r,r,r,r,44,r,r,r,r,44),r,new C.b2e(s),new C.b2f(s),r,D.bQK,"Mais op\xe7\xf5es",y.N)],x))
return A.x(r,A.w(A.a([A.F(v,B.t,B.h,B.j,0,r)],x),B.C,B.h,B.I),B.p,r,r,new A.R(B.u,r,r,B.ue,q,r,B.z),r,r,r,new A.Z(20,w.r.b+20,20,14),r,r,r)},
gaq(d){return this.c}}
C.adA.prototype={
t(d){return B.a8}}
C.A1.prototype={
t(d){var x=null,w=A.aO(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.u,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.N(E.NY,A.f(v,x,x,x,x,A.aK(x,x,C.daI(v),x,x,x,x,x,x,x,x,12,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.f(this.c,x,x,x,x,A.aK(x,x,s?B.u:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bn,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.e9(new A.aU(0,w.a.a*0.78,0,1/0),A.x(x,A.w(o,B.G,B.h,B.I),B.p,x,x,new A.R(r,x,x,new A.cr(F.yN,F.yN,new A.b3(q,q),new A.b3(p,p)),x,x,B.z),x,x,x,new A.Z(14,t,14,10),x,x,x),x)}}
C.apY.prototype={
ajd(d){if(!P.Hj(this.c.a.a)){d.P(y.q).f.a3(D.c0A)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.ay(A.x(B.H,I.w1,B.p,t,t,B.fr,t,44,t,t,t,t,44),u.e,t),B.aa],s))
x=A.a3(24)
w=A.aX(B.y,1.5)
r.push(A.V(A.x(B.b9,A.cw(t,B.a7,!1,t,!0,B.x,t,A.cC(),u.c,t,t,t,t,t,2,A.jo(t,B.aJ,t,B.a3,t,t,t,t,!0,B.aJ,t,t,t,t,t,t,!1,t,t,t,t,B.aJ,t,t,t,t,t,t,t,t,B.lA,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a2,!0,t,!0,t,!1,t,B.aF,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b26(u,d),t,!1,t,t,!1,t,!0,t,B.aq,t,t,t,t,t,t,t,t,t,t,t,B.dJ,!0,B.az,t,B.b8,t,B.aaB,t,t),B.p,t,t,new A.R(B.u,t,w,x,t,t,B.z),t,48,t,B.ch,t,t,t),1))
r.push(B.aa)
r.push(A.br(t,!0,t,A.ay(A.x(B.H,D.aEF,B.p,t,t,B.fr,t,44,t,t,t,t,44),new C.b27(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a9,t))
v=A.F(r,B.t,B.h,B.j,0,t)
r=A.a([new A.f_(0,B.cT,B.y.ck(0.12),B.lg,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aC(A.Lj(B.x,new C.b28(u),w,t,B.im,B.bA,new C.b29()),34,t),B.ac],s))
x.push(v)
return A.x(t,A.bJ(!0,new A.N(B.fQ,A.w(x,B.C,B.h,B.I),t),t,D.aso,!1),B.p,t,t,new A.R(B.u,t,t,B.pY,r,t,B.z),t,t,t,t,t,t,t)}}
C.Sc.prototype={
t(d){var x=null,w=this.c
return A.aoC(B.fo,w==null?D.bZw:new A.N(D.atr,A.c2(A.f(w,x,x,x,x,B.ks,x,x),x,x),x),B.c6,B.aS)}}
C.L3.prototype={
O(){return new C.ag1()}}
C.ag1.prototype={
af(){var x,w=this
w.ar()
x=w.a
w.e=x.d
x.c.am(0,w.ga2i())},
bk(d){var x,w,v=this
v.bD(d)
x=d.c
if(x!==v.a.c){w=v.ga2i()
x.a1(0,w)
v.a.c.am(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.a1(0,this.ga2i())
this.a8()},
aVz(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbA(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.cbv(w,x))},
b8h(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aO(x,null,y.w).w
w=this.a
if(x.ax)w.c.fX(0)
else w.c.hQ(0,B.ev,T.D4)},
t(d){var x,w,v,u=this,t=null,s=B.k.ad(u.a.d-u.e,0,99),r=y.p,q=A.a([A.iH(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.x(B.H,D.aEz,B.p,t,t,D.agS,t,44,t,t,t,t,44)],r)
if(x){x=A.a3(10)
v=A.aX(B.y,2)
r.push(A.c9(t,A.x(B.H,A.f(""+s,t,t,t,t,B.ig,t,t),B.p,t,B.lU,new A.R(B.u,t,v,x,t,t,B.z),t,20,t,O.Dr,t,t,t),t,t,t,-6,-6,t))}q.push(A.c9(16,A.br(t,!0,t,A.ay(A.bu(B.an,r,B.p,B.ax,t),u.gb8g(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a9,t),t,t,t,20,t,t))}return A.bu(B.an,q,B.x,B.ax,t)}}
C.bqw.prototype={
J(){return"PopupMenuPosition."+this.b}}
C.b_W.prototype={
$1(d){return A.lZ(d,null,!0,null,null,y.S,y.z)},
gY6(d){return D.ahJ},
azG(d,e,f,g,h){return this.gY6(this).$3$1(e,f,g,h)}}
C.b_X.prototype={
$3$1(d,e,f,g){return C.deq(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.anw.prototype={}
C.J9.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b2M(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.adz.prototype={}
C.a6y.prototype={}
var z=a.updateTypes(["~()","a_w(K)","Pi(K)","E<~>(c)","t<c>()","wn(c)","yj<0^,1^>(0^(){$allTransitiveDependencies!z<hc>?,argument!O?,dependencies!z<hc>?,from!kV?,isAutoDispose!B,name!c?,retry!by?(u,O)?})<fi<1^>,O?>"])
C.cUm.prototype={
$1(d){var x=null,w=y.p
return new A.N(D.atY,A.w(A.a([A.F(A.a([new C.OF(B.i0,"Foto","photo",x),new C.OF(D.aD_,"Ficheiro","file",x),new C.OF(L.k5,"Sticker","sticker",x),new C.OF(D.aCT,"GIF","gif",x)],w),B.t,B.a1s,B.j,0,x)],w),B.t,B.h,B.I),x)},
$S:51}
C.cUn.prototype={
$1(d){return D.csY},
$S:z+1}
C.cUo.prototype={
$1(d){return D.cqc},
$S:z+2}
C.bLX.prototype={
$0(){return A.al(this.b,!1).an(this.a.e)},
$S:0}
C.cEj.prototype={
$0(){return A.al(this.a,!1).an(this.b)},
$S:0}
C.c1e.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c1f.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bg(this.b,y.P),v=A.v(w),w=new A.ac(w,w.gA(w),v.i("ac<X.E>")),u=y.f,v=v.i("X.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bd(s,new A.T(A.a_(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.a_(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c1g.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c1h.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c1j.prototype={
$2(d,e){var x=null,w=this.a
return A.fx(!1,x,!0,A.hV(A.a3(10),A.hr(w.e[e].a,x,B.bh,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c1i(w,d,e),x,x,x,x,x,x,x)},
$S:1362}
C.c1i.prototype={
$0(){return A.al(this.b,!1).an(this.a.e[this.c].b)},
$S:0}
C.b23.prototype={
$0(){var x=y.H
return A.al(this.b,!1).eB(A.nd(new C.b20(this.a),null,x),x)},
$S:0}
C.b20.prototype={
$1(d){var x=null
return A.kC(A.d1U(B.as,x,B.u,x),B.as,A.c2(H.d3a(B.a3,A.kY(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1363}
C.b22.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1364}
C.b21.prototype={
$3(d,e,f){var x=null
return A.x(x,D.aEP,B.p,B.ah,x,x,x,120,x,x,x,x,this.a)},
$S:52}
C.b24.prototype={
$0(){return A.qo(A.dn(this.a.c,0,null),B.ka,null)},
$S:0}
C.bGO.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bGP.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aL(0)
x=w.y
w.y=null
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yj(x).cK(new C.bGM(),new C.bGN(),y.H)}},
$S:0}
C.bGM.prototype={
$1(d){},
$S:128}
C.bGN.prototype={
$1(d){},
$S:14}
C.bGQ.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.e1(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.y(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.y(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.M(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.T(v,new A.aa(Date.now(),0,!1).dv(5e6)))}u.aly()},
$S:233}
C.bGR.prototype={
$1(d){return this.a.aly()},
$S:55}
C.bGL.prototype={
$2(d,e){return e.b.f7(this.a)},
$S:1365}
C.bGU.prototype={
$1(d){},
$S:229}
C.bGV.prototype={
$1(d){},
$S:14}
C.bGS.prototype={
$1(d){},
$S:229}
C.bGT.prototype={
$1(d){},
$S:14}
C.d0d.prototype={
$1(d){return B.e.gI(d.split(" "))},
$S:21}
C.d_v.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.f(t.length===0?"Anexo":t,2,B.N,r,r,B.J8,r,r)
s=u.d
s=s==null?r:A.f(s,r,r,r,r,r,r,r)
p.push(A.jO(!1,B.a3,r,r,!0,r,r,r,!0,r,D.aEy,r,r,r,r,new C.d_u(d,u),!1,r,r,r,r,r,s,r,t,r,E.PX,r))}return A.bJ(!0,new A.N(D.atq,A.w(A.a([D.cdv,B.ao,D.ceA,B.M,new A.cX(1,B.b1,A.d6(p,r,r,r,!1,!0),r)],q),B.G,B.h,B.I),r),r,B.a3,!0)},
$S:29}
C.d_u.prototype={
$0(){return A.al(this.a,!1).an(this.b)},
$S:0}
C.b2g.prototype={
$3(d,e,f){var x=null
return A.m9(A.ay(A.x(B.H,d,B.p,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1366}
C.b2d.prototype={
$0(){return A.hQ(this.a,!1)},
$S:0}
C.b2f.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b2e.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u].a
r.push(A.bqv(A.f(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bQC)
return r},
$S:79}
C.b26.prototype={
$1(d){return this.a.ajd(this.b)},
$S:3}
C.b27.prototype={
$0(){return this.a.ajd(this.b)},
$S:0}
C.b29.prototype={
$2(d,e){return B.aa},
$S:93}
C.b28.prototype={
$2(d,e){var x=null,w=this.a,v=A.a3(17),u=A.aX(B.y,1.5)
return A.ay(A.x(B.H,A.f(w.w[e],x,x,x,x,B.dn,x,x),B.p,x,x,new A.R(B.u,x,u,v,x,x,B.z),x,34,x,B.ce,x,x,x),new C.b25(w,e),x)},
$S:186}
C.b25.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.cbv.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b2M.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("J9.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.afb.prototype,"gaVw","ID",3)
w(C,"dVH","dHV",5)
v(C.wn.prototype,"gia","cT",4)
var t
v(t=C.ag1.prototype,"ga2i","aVz",0)
v(t,"gb8g","b8h",0)
u(C,"dUI",1,function(){return{$allTransitiveDependencies:B.cM,argument:B.cM,dependencies:B.cM,from:B.cM,isAutoDispose:B.cM,name:B.cM,retry:B.cM}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["blQ",function(d,e,f,g,h,i,j,k){return C.blQ(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.blQ(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.blQ(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.O,[C.J5,C.BD,C.b_W,C.b_X,C.anw])
w(A.bz,[C.cUm,C.cUn,C.cUo,C.b20,C.b22,C.b21,C.bGO,C.bGM,C.bGN,C.bGQ,C.bGR,C.bGU,C.bGV,C.bGS,C.bGT,C.d0d,C.d_v,C.b2g,C.b2f,C.b2e,C.b26])
w(A.G,[C.OF,C.a_w,C.Sb,C.apZ,C.adA,C.A1,C.apY,C.Sc])
w(A.bQ,[C.bLX,C.cEj,C.c1e,C.c1f,C.c1g,C.c1h,C.c1i,C.b23,C.b24,C.bGP,C.d_u,C.b2d,C.b27,C.b25,C.cbv,C.b2M])
w(A.I,[C.Pi,C.L3])
w(A.Y,[C.afb,C.ag1])
w(A.cy,[C.c1j,C.bGL,C.b29,C.b28])
v(C.wn,A.fi)
v(C.bqw,A.fn)
v(C.adz,A.kV)
v(C.J9,C.adz)
v(C.a6y,C.J9)
x(C.adz,C.anw)})()
A.bD(b.typeUniverse,JSON.parse('{"a_w":{"G":[],"e":[],"h":[]},"Pi":{"I":[],"e":[],"h":[]},"OF":{"G":[],"e":[],"h":[]},"afb":{"Y":["Pi"]},"Sb":{"G":[],"e":[],"h":[]},"wn":{"fi":["t<c>"]},"apZ":{"G":[],"e":[],"h":[]},"adA":{"G":[],"e":[],"h":[]},"L3":{"I":[],"e":[],"h":[]},"A1":{"G":[],"e":[],"h":[]},"apY":{"G":[],"e":[],"h":[]},"Sc":{"G":[],"e":[],"h":[]},"ag1":{"Y":["L3"]},"J9":{"kV":[],"hc":[],"HH":[],"m0":[]},"a6y":{"J9":["1","2","2","3","2","yj<1,2>"],"kV":[],"hc":[],"HH":[],"m0":[],"J9.0":"1"}}'))
A.akT(b.typeUniverse,JSON.parse('{"anw":5,"adz":6}'))
var y=(function rtii(){var x=A.D
return{D:x("cE"),E:x("cg"),V:x("r<f_>"),X:x("r<pQ<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dK"),S:x("fi<@>"),F:x("+(c,aa)"),C:x("BD"),N:x("c"),q:x("di"),z:x("@"),r:x("u"),B:x("J5?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ce4=new A.C("Powered by GIPHY",null,G.zK,null,null,null,null,null,null,null)
D.adX=new A.d8(B.ee,null,null,D.ce4,null)
D.agS=new A.R(B.y,null,null,null,B.jf,null,B.ar)
D.Lo=new C.b_W()
D.ahJ=new C.b_X()
D.aso=new A.Z(0,0,0,24)
D.asV=new A.Z(12,10,14,10)
D.atn=new A.Z(16,16,16,12)
D.atp=new A.Z(16,16,16,24)
D.atq=new A.Z(16,16,16,8)
D.atr=new A.Z(16,2,16,8)
D.atY=new A.Z(20,18,20,24)
D.av2=new A.Z(8,12,8,12)
D.aCT=new A.b5(57404,"HeroiconsSolid",null,!1)
D.aD_=new A.b5(57436,"HeroiconsSolid",null,!1)
D.aEy=new A.aY(B.eA,null,B.Z,null,null,null)
D.aCJ=new A.b5(57347,"HeroiconsSolid",null,!1)
D.aEz=new A.aY(D.aCJ,20,B.u,null,null,null)
D.aEF=new A.aY(B.mq,20,B.u,null,null,null)
D.aEP=new A.aY(B.i0,null,B.Z,null,null,null)
D.Q5=new A.aY(B.hZ,18,B.S,null,"Verificado",null)
D.aDw=new A.aY(B.vY,null,null,null,null,null)
D.aGa=new A.dC(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aDw,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.by6=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bAy=x([],A.D("r<di8>"))
D.bAC=x([],A.D("r<+(c,~())>"))
D.iD=x([],y.L)
D.anf=new A.a2(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.F)
D.anZ=new A.a2(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.F)
D.aoW=new A.a2(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.F)
D.anE=new A.a2(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.F)
D.bEU=x([D.anf,B.dT,D.anZ,D.aoW,D.anE],A.D("r<a2>"))
D.bQC=new A.jQ("report",!0,R.abI,null,A.D("jQ<c>"))
D.bQK=new C.bqw(1,"under")
D.cpe=new C.adA(null)
D.bQN=new A.eA(null,0,0,null,null,null,D.cpe,null)
D.bZw=new A.bK(1/0,null,null,null)
D.c_c=new M.BT(12,3,null)
D.c_A=new A.BW(3,6,6,1,null)
D.cdM=new A.C("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.c0A=new A.bI(D.cdM,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.cfA=new A.C("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.c0F=new A.bI(D.cfA,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.ccs=new A.C("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.c13=new A.bI(D.ccs,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.caA=new A.C("Stickers",null,B.a0,null,null,null,null,null,null,null)
D.cdv=new A.C("Que mensagem queres denunciar?",null,B.h7,null,null,null,null,null,null,null)
D.ceA=new A.C("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.J,null,null,null,null,null,null,null)
D.cqc=new C.Pi(null)
D.csY=new C.a_w(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e8Z","Dm",()=>D.Lo.azG(0,C.dVH(),A.D("wn"),A.D("t<c>"),y.N))})()};
(a=>{a["36SRV5DvjxAZuwiNI4dFootjn7k="]=a.current})($__dart_deferred_initializers__);