((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,Q,C={
dQ5(){var x,w=$.Ix(),v=J.nV(16,y.N)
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
s=u+"/"+C.dQ5()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.S("chat-attachments")
x=3
return A.d(q.yv(s,d,new A.pw("3600",!1,f)),$async$aXb)
case 3:r=r.b.ay
r===$&&A.b()
v=r.S("chat-attachments").yM(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aXb,w)},
dlo(d){var x,w=B.e.ga6(d.split(".")).toLowerCase()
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
return A.d(A.bM(null,new C.cUs(),!1,d,!0,!1,null,l),$async$rS)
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
return A.d(new A.mm().aCT(85,2048,B.fy),$async$rS)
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
return A.d(C.aXb(t,s,C.dlo(s)),$async$rS)
case 12:v=new j.J6(f,r,s)
x=1
break
case 7:x=13
return A.d($.dq8().ya(D.bAJ,null,null),$async$rS)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.jN(),$async$rS)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.P(y.q).f.a3(D.c0S)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.bP(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbw2(p))
if(B.f.fj(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aXb(t,l,C.dlo(l)),$async$rS)
case 15:v=new j.J6(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bM(null,new C.cUt(),!1,d,!0,!1,null,l),$async$rS)
case 16:n=f
v=n==null?null:new C.J6("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bM(null,new C.cUu(),!1,d,!0,!0,null,l),$async$rS)
case 17:m=f
v=m==null?null:new C.J6(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rS,w)},
J6:function J6(d,e,f){this.a=d
this.b=e
this.c=f},
cUs:function cUs(){},
cUt:function cUt(){},
cUu:function cUu(){},
OG:function OG(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bM_:function bM_(d,e){this.a=d
this.b=e},
a_y:function a_y(d){this.a=d},
cEp:function cEp(d,e){this.a=d
this.b=e},
Pj:function Pj(d){this.a=d},
afd:function afd(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c1j:function c1j(d){this.a=d},
c1k:function c1k(d,e){this.a=d
this.b=e},
c1l:function c1l(d){this.a=d},
c1m:function c1m(d){this.a=d},
c1o:function c1o(d){this.a=d},
c1n:function c1n(d,e,f){this.a=d
this.b=e
this.c=f},
Sc:function Sc(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b24:function b24(d,e){this.a=d
this.b=e},
b21:function b21(d){this.a=d},
b23:function b23(d){this.a=d},
b22:function b22(d){this.a=d},
b25:function b25(d){this.a=d},
dI2(d){return new C.wo(d,A.H(y.N,y.F),new A.aa(A.jm(0,0),0,!1))},
d7W(d){var x,w=J.a7(d)
if(w.gZ(d))return null
x=w.ds(d,new C.d0j(),y.N).bz(0)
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
bGR:function bGR(){},
bGS:function bGS(d){this.a=d},
bGP:function bGP(){},
bGQ:function bGQ(){},
bGT:function bGT(d,e){this.a=d
this.b=e},
bGU:function bGU(d){this.a=d},
bGO:function bGO(d){this.a=d},
bGX:function bGX(){},
bGY:function bGY(){},
bGV:function bGV(){},
bGW:function bGW(){},
d0j:function d0j(){},
a0D(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a0D=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.P(y.q).f.a3(D.c1g)
x=1
break}x=3
return A.d(A.bM(null,new C.d_B(A.cP(h,0,A.df(12,"count",y.r),A.a8(h).c).bz(0)),!1,d,!0,!0,null,y.C),$async$a0D)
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
d_B:function d_B(d){this.a=d},
d_A:function d_A(d,e){this.a=d
this.b=e},
d2h(d,e,f,g,h,i,j,k,l){return new C.aq0(g,d,k,h,i,e,j,l,f,null)},
aq0:function aq0(d,e,f,g,h,i,j,k,l,m){var _=this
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
b2h:function b2h(){},
b2e:function b2e(d){this.a=d},
b2g:function b2g(d){this.a=d},
b2f:function b2f(d){this.a=d},
cNe(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.af)
v=new A.b3(16,16)
u=d[x]
w.push(new A.bs(1,B.ak,A.x(t,A.w(A.a([A.f(u.a,1,B.N,t,t,B.bY,t,t),B.aB,A.f(u.b,t,t,t,t,B.by,B.a4,t)],s),B.t,B.h,B.j),B.p,t,t,new A.R(B.ah,t,t,new A.cr(v,v,v,v),t,t,B.z),t,t,t,D.avc,t,t,t),t))
B.e.n(r,w)}return A.F(r,B.t,B.h,B.j,0,t)},
amw(d,e,f){var x,w=null
if(f){x=A.hm(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.ag,B.ba,w,w,B.d3,w)
x=new A.ap(A.hA(A.f(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.cc(B.S,w,w,B.u,w,w,B.ag,w,w,B.d3)
x=new A.ap(A.bH(A.f(d,w,w,w,w,w,w,w),e,x),w)}return A.aC(x,52,w)},
d6S(d,e,f,g){var x=null,w=y.p,v=A.a([new A.cY(1,B.b1,A.f(d,x,x,x,x,B.bY,B.a4,x),x)],w)
if(g)B.e.n(v,A.a([B.d_,D.Q8],w))
v=A.a([new A.ch(d,76,e,!1,!0,x),B.ax,A.F(v,B.t,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aB,A.f(f,x,x,x,x,B.J,B.a4,x)],w))
return A.bu(B.an,A.a([new A.N(B.j4,A.c2(A.w(v,B.t,B.h,B.j),x,x),x),D.bQZ],w),B.x,B.ay,x)},
cMW(d,e){var x,w,v=null,u=A.aO(d,B.dP,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a_)
w.push(e[x])
B.e.n(s,w)}return A.bK(!0,new A.e9(new A.aU(0,1/0,0,u.a.b*0.9),A.e3(A.w(s,B.C,B.h,B.j),B.x,v,B.aq,v,B.aw),v),v,B.a3,!1)},
adC:function adC(d){this.a=d},
daO(d){var x,w,v,u
for(x=new A.cf(d),w=y.E,x=new A.ac(x,x.gA(0),w.i("ac<X.E>")),w=w.i("X.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bF4[B.k.aE(v,5)]},
d2g(d,e,f,g,h,i,j){return new C.aq_(d,i,f,e,g,j,h,null)},
A0:function A0(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aq_:function aq_(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b27:function b27(d,e){this.a=d
this.b=e},
b28:function b28(d,e){this.a=d
this.b=e},
b2a:function b2a(){},
b29:function b29(d){this.a=d},
b26:function b26(d,e){this.a=d
this.b=e},
Sd:function Sd(d,e){this.c=d
this.a=e},
L4:function L4(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ag3:function ag3(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
cbz:function cbz(d,e){this.a=d
this.b=e},
bqA:function bqA(d,e){this.a=d
this.b=e},
b_X:function b_X(){},
b_Y:function b_Y(){},
any:function any(){},
Ja:function Ja(){},
b2N:function b2N(d,e){this.a=d
this.b=e},
adB:function adB(){},
dez(d,e,f,g,h,i,j,k){return new C.a6A(A.dU5(C.dUQ(),i,j),d,g,h,e,A.amY(e),f,i.i("@<0>").b9(j).b9(k).i("a6A<1,2,3>"))},
blU(d,e,f,g,h,i,j,k,l,m){return new A.yj(d,h,f,j,k,g,e,i,l.i("@<0>").b9(m).i("yj<1,2>"))},
a6A:function a6A(d,e,f,g,h,i,j,k){var _=this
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
G=c[379]
H=c[185]
I=c[254]
K=c[157]
E=c[226]
L=c[263]
M=c[174]
N=c[173]
O=c[250]
P=c[158]
Q=c[432]
C=a.updateHolder(c[119],C)
D=c[218]
R=c[385]
S=c[400]
F=c[216]
T=c[405]
C.J6.prototype={
gaq(d){return this.c}}
C.OG.prototype={
t(d){var x=null,w=A.a2(18),v=A.a2(18)
return A.fx(!1,w,!0,new A.N(B.hm,A.w(A.a([A.x(x,A.b2(this.c,$.aI,x,x,26),B.p,x,x,new A.R(B.ah,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.ax,A.f(this.d,x,x,x,x,B.ih,x,x)],y.p),B.t,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bM_(this,d),x,x,x,x,x,x,x)}}
C.a_y.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.byh[x]
v=new A.b3(14,14)
s.push(A.fx(!1,new A.cr(v,v,v,v),!0,new A.N(B.o3,A.aur(w,B.jM,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cEp(d,w),u,u,u,u,u,u,u))}return new A.N(D.atz,A.w(A.a([D.caP,B.V,A.TJ(1,s,4,8,8,u,B.ee,!0)],t),B.G,B.h,B.I),u)}}
C.Pj.prototype={
O(){return new C.afd(new A.aJ(B.at,$.ab()),D.iC)}}
C.afd.prototype={
af(){this.ar()
this.ID("")},
m(){var x=this.d
x.a_$=$.ab()
x.X$=0
this.a9()},
ID(d){return this.bji(d)},
bji(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$ID=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c1j(s))
v=3
m=B.f.B(d)
l=m.length===0
r=l?"trending":"search"
k=A.p(r)
q=A.H(y.N,y.z)
J.b5(q,"api_key","hesiTgROn0yX7ND3qxoBYcYGpMAouZKa")
J.b5(q,"limit","24")
J.b5(q,"rating","pg")
l=!l
if(l)J.b5(q,"q",m)
if(l)J.b5(q,"lang","pt")
p=A.al3("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aXG(p,null),$async$ID)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bm.iI(0,A.jk(A.jh(q.e)).bL(0,q.w),null)),"data"))
s.p(new C.c1k(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c1l(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c1m(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$ID,w)},
t(d){var x=this,w=null,v=A.aO(d,w,y.w).w,u=A.cw(w,B.a7,!1,w,!0,B.x,w,A.cC(),x.d,w,w,w,w,w,2,D.aGk,B.a2,!0,w,!0,w,!1,w,B.aF,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaVv(),w,!1,w,w,!1,w,!0,w,B.aq,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.az,w,B.b8,w,B.tt,w,w),t=x.r
if(t!=null)t=A.c2(A.f(t,w,w,w,w,B.n8,B.a4,w),w,w)
else t=x.f?D.c_p:N.bc3(D.c_N,new C.c1o(x),x.e.length,w,w,!1)
return A.aC(new A.N(D.atx,A.w(A.a([u,B.ac,A.V(t,1),B.ax,D.ae0],y.p),B.G,B.h,B.j),w),v.a.b*0.62,w)}}
C.Sc.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aO(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b0(s.c,"asset:"))return A.aur(B.f.bB(s.c,6),B.jM,120,120)
if(p==="image"||p==="gif")return A.d0(r,A.hW(A.a2(16),new A.e9(new A.aU(0,q,0,320),A.hr(s.c,new C.b22(q),B.bk,r,new C.b23(q),r,r),r)),B.a2,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b24(s,d),r,r,r,r,r,r,!1,B.b_)
p=A.a2(16)
x=s.f
w=x?$.aI:B.ah
v=A.a2(16)
u=A.b2(Q.Pz,x?B.u:$.aI,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.f(t,2,B.N,r,r,A.aK(r,r,x?B.u:B.y,r,r,r,r,r,r,r,r,13,r,r,B.D,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fx(!1,p,!0,A.x(r,A.F(A.a([u,B.aa,new A.cY(1,B.b1,t,r),B.bc,A.b2(B.vS,x?B.u:B.Z,r,r,18)],y.p),B.t,B.h,B.I,0,r),B.p,r,new A.aU(0,q,0,1/0),new A.R(w,r,r,v,r,r,B.z),r,r,r,D.at4,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b25(s),r,r,r,r,r,r,r)},
gaq(d){return this.e}}
C.wo.prototype={
cT(){var x=this,w=y.T,v=A.eY(x).F(A.cI($.ba(),new C.bGR(),y.D,w),w)
A.eY(x).OF(new C.bGS(x))
if(v==null)return B.a7
w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.MR(0,"typing:"+x.x,B.yU).bAZ(new C.bGT(x,v),"typing")
w.Qy(0)
x.y=w
x.Q=A.q9(B.hU,new C.bGU(x))
return B.a7},
alx(){var x,w=this,v=w.z
v.e8(v,new C.bGO(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c7(v,v.r,v.e,A.v(v).i("c7<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aS(w.ga2(0))||!B.e.dP(x,J.dvy(w.ga2(0))))w.sa2(0,x)},
adQ(d){var x,w=this,v=w.y,u=A.eY(w).a0(0,$.ba(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.ce(w.as).a<2e6)return
w.as=x
v.afu(0,"typing",A.S(["id",t,"name",d],y.N,y.z),B.Hv).cK(new C.bGX(),new C.bGY(),y.H)},
cZ(d){var x=this.y,w=A.eY(this).a0(0,$.ba(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.jm(0,0),0,!1)
x.afu(0,"typing",A.S(["id",v,"stop",!0],y.N,y.z),B.Hv).cK(new C.bGV(),new C.bGW(),y.H)}}
C.BC.prototype={}
C.aq0.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.ch(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.cY(1,B.b1,A.f(s.c,1,B.N,r,r,B.a0,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.d_,D.Q8],x))
w=A.a([A.F(w,B.t,B.h,B.j,0,r)],x)
v=s.y
if(v!=null){u=A.a2(999)
w.push(new A.N(B.qM,A.x(r,A.f(v,1,r,r,r,B.jy,r,r),B.p,r,r,new A.R(B.dT,r,r,u,r,r,B.z),r,r,r,B.Du,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.f(v,1,B.N,r,r,A.aK(r,r,B.Z,r,r,r,r,r,r,r,r,13,r,r,B.b7,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.F(A.a([q,B.a6,A.V(A.w(w,B.G,B.h,B.I),1)],x),B.t,B.h,B.j,0,r)
q=A.a([new A.eS(0,B.cH,B.y.ck(0.06),B.a2l,14)],y.V)
w=A.aO(d,B.aU,y.w).w
v=new C.b2h().$3(B.l7,"Voltar",new C.b2e(d))
u=s.r
v=A.a([v,B.a6,A.V(u==null?t:A.ay(t,u,r),1)],x)
B.e.n(v,A.a([B.a6,A.L1(A.x(B.H,S.Q3,B.p,r,r,r,r,44,r,r,r,r,44),r,new C.b2f(s),new C.b2g(s),r,D.bQW,"Mais op\xe7\xf5es",y.N)],x))
return A.x(r,A.w(A.a([A.F(v,B.t,B.h,B.j,0,r)],x),B.C,B.h,B.I),B.p,r,r,new A.R(B.u,r,r,B.KZ,q,r,B.z),r,r,r,new A.Z(20,w.r.b+20,20,14),r,r,r)},
gaq(d){return this.c}}
C.adC.prototype={
t(d){return B.a8}}
C.A0.prototype={
t(d){var x=null,w=A.aO(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.u,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.N(E.O0,A.f(v,x,x,x,x,A.aK(x,x,C.daO(v),x,x,x,x,x,x,x,x,12,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.f(this.c,x,x,x,x,A.aK(x,x,s?B.u:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bn,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.e9(new A.aU(0,w.a.a*0.78,0,1/0),A.x(x,A.w(o,B.G,B.h,B.I),B.p,x,x,new A.R(r,x,x,new A.cr(F.yM,F.yM,new A.b3(q,q),new A.b3(p,p)),x,x,B.z),x,x,x,new A.Z(14,t,14,10),x,x,x),x)}}
C.aq_.prototype={
ajc(d){if(!P.Hk(this.c.a.a)){d.P(y.q).f.a3(D.c0N)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.ay(A.x(B.H,I.w0,B.p,t,t,B.fr,t,44,t,t,t,t,44),u.e,t),B.aa],s))
x=A.a2(24)
w=A.aX(B.y,1.5)
r.push(A.V(A.x(B.b9,A.cw(t,B.a7,!1,t,!0,B.x,t,A.cC(),u.c,t,t,t,t,t,2,A.jq(t,B.aJ,t,B.a3,t,t,t,t,!0,B.aJ,t,t,t,t,t,t,!1,t,t,t,t,B.aJ,t,t,t,t,t,t,t,t,B.lD,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a2,!0,t,!0,t,!1,t,B.aF,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b27(u,d),t,!1,t,t,!1,t,!0,t,B.aq,t,t,t,t,t,t,t,t,t,t,t,B.dK,!0,B.az,t,B.b8,t,B.aaF,t,t),B.p,t,t,new A.R(B.u,t,w,x,t,t,B.z),t,48,t,B.ch,t,t,t),1))
r.push(B.aa)
r.push(A.br(t,!0,t,A.ay(A.x(B.H,D.aEO,B.p,t,t,B.fr,t,44,t,t,t,t,44),new C.b28(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a9,t))
v=A.F(r,B.t,B.h,B.j,0,t)
r=A.a([new A.eS(0,B.cH,B.y.ck(0.12),B.kf,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aC(A.Lk(B.x,new C.b29(u),w,t,B.io,B.bA,new C.b2a()),34,t),B.ac],s))
x.push(v)
return A.x(t,A.bK(!0,new A.N(B.fQ,A.w(x,B.C,B.h,B.I),t),t,D.asy,!1),B.p,t,t,new A.R(B.u,t,t,B.q_,r,t,B.z),t,t,t,t,t,t,t)}}
C.Sd.prototype={
t(d){var x=null,w=this.c
return A.aoE(B.f3,w==null?D.bZI:new A.N(D.atB,A.c2(A.f(w,x,x,x,x,B.kt,x,x),x,x),x),B.c6,B.aS)}}
C.L4.prototype={
O(){return new C.ag3()}}
C.ag3.prototype={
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
aVy(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbA(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.cbz(w,x))},
b8g(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aO(x,null,y.w).w
w=this.a
if(x.ax)w.c.fX(0)
else w.c.hQ(0,B.em,T.D3)},
t(d){var x,w,v,u=this,t=null,s=B.k.ad(u.a.d-u.e,0,99),r=y.p,q=A.a([A.iX(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.x(B.H,D.aEI,B.p,t,t,D.agW,t,44,t,t,t,t,44)],r)
if(x){x=A.a2(10)
v=A.aX(B.y,2)
r.push(A.c9(t,A.x(B.H,A.f(""+s,t,t,t,t,B.ih,t,t),B.p,t,B.lX,new A.R(B.u,t,v,x,t,t,B.z),t,20,t,O.Dr,t,t,t),t,t,t,-6,-6,t))}q.push(A.c9(16,A.br(t,!0,t,A.ay(A.bu(B.an,r,B.p,B.ay,t),u.gb8f(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a9,t),t,t,t,20,t,t))}return A.bu(B.an,q,B.x,B.ay,t)}}
C.bqA.prototype={
J(){return"PopupMenuPosition."+this.b}}
C.b_X.prototype={
$1(d){return A.lX(d,null,!0,null,null,y.S,y.z)},
gY6(d){return D.ahR},
azF(d,e,f,g,h){return this.gY6(this).$3$1(e,f,g,h)}}
C.b_Y.prototype={
$3$1(d,e,f,g){return C.dez(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.any.prototype={}
C.Ja.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b2N(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.adB.prototype={}
C.a6A.prototype={}
var z=a.updateTypes(["~()","a_y(K)","Pj(K)","E<~>(c)","t<c>()","wo(c)","yj<0^,1^>(0^(){$allTransitiveDependencies!z<hc>?,argument!P?,dependencies!z<hc>?,from!kV?,isAutoDispose!B,name!c?,retry!by?(u,P)?})<fj<1^>,P?>"])
C.cUs.prototype={
$1(d){var x=null,w=y.p
return new A.N(D.au7,A.w(A.a([A.F(A.a([new C.OG(B.i0,"Foto","photo",x),new C.OG(D.aD9,"Ficheiro","file",x),new C.OG(L.k4,"Sticker","sticker",x),new C.OG(D.aD2,"GIF","gif",x)],w),B.t,B.a1w,B.j,0,x)],w),B.t,B.h,B.I),x)},
$S:49}
C.cUt.prototype={
$1(d){return D.ctc},
$S:z+1}
C.cUu.prototype={
$1(d){return D.cqr},
$S:z+2}
C.bM_.prototype={
$0(){return A.al(this.b,!1).an(this.a.e)},
$S:0}
C.cEp.prototype={
$0(){return A.al(this.a,!1).an(this.b)},
$S:0}
C.c1j.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c1k.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bg(this.b,y.P),v=A.v(w),w=new A.ac(w,w.gA(w),v.i("ac<X.E>")),u=y.f,v=v.i("X.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bd(s,new A.T(A.a_(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.a_(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c1l.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c1m.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c1o.prototype={
$2(d,e){var x=null,w=this.a
return A.fx(!1,x,!0,A.hW(A.a2(10),A.hr(w.e[e].a,x,B.bk,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c1n(w,d,e),x,x,x,x,x,x,x)},
$S:1365}
C.c1n.prototype={
$0(){return A.al(this.b,!1).an(this.a.e[this.c].b)},
$S:0}
C.b24.prototype={
$0(){var x=y.H
return A.al(this.b,!1).eB(A.nd(new C.b21(this.a),null,x),x)},
$S:0}
C.b21.prototype={
$1(d){var x=null
return A.kD(A.d2_(B.as,x,B.u,x),B.as,A.c2(H.d3g(B.a3,A.ml(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1366}
C.b23.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1367}
C.b22.prototype={
$3(d,e,f){var x=null
return A.x(x,D.aEY,B.p,B.ah,x,x,x,120,x,x,x,x,this.a)},
$S:50}
C.b25.prototype={
$0(){return A.qp(A.dp(this.a.c,0,null),B.k9,null)},
$S:0}
C.bGR.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bGS.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aL(0)
x=w.y
w.y=null
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yi(x).cK(new C.bGP(),new C.bGQ(),y.H)}},
$S:0}
C.bGP.prototype={
$1(d){},
$S:124}
C.bGQ.prototype={
$1(d){},
$S:14}
C.bGT.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.e1(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.y(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.y(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.M(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.T(v,new A.aa(Date.now(),0,!1).dv(5e6)))}u.alx()},
$S:234}
C.bGU.prototype={
$1(d){return this.a.alx()},
$S:55}
C.bGO.prototype={
$2(d,e){return e.b.f7(this.a)},
$S:1368}
C.bGX.prototype={
$1(d){},
$S:293}
C.bGY.prototype={
$1(d){},
$S:14}
C.bGV.prototype={
$1(d){},
$S:293}
C.bGW.prototype={
$1(d){},
$S:14}
C.d0j.prototype={
$1(d){return B.e.gI(d.split(" "))},
$S:21}
C.d_B.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.f(t.length===0?"Anexo":t,2,B.N,r,r,B.Ja,r,r)
s=u.d
s=s==null?r:A.f(s,r,r,r,r,r,r,r)
p.push(A.jP(!1,B.a3,r,r,!0,r,r,r,!0,r,D.aEH,r,r,r,r,new C.d_A(d,u),!1,r,r,r,r,r,s,r,t,r,E.PZ,r))}return A.bK(!0,new A.N(D.atA,A.w(A.a([D.cdK,B.ao,D.ceP,B.M,new A.cY(1,B.b1,A.d7(p,r,r,r,!1,!0),r)],q),B.G,B.h,B.I),r),r,B.a3,!0)},
$S:29}
C.d_A.prototype={
$0(){return A.al(this.a,!1).an(this.b)},
$S:0}
C.b2h.prototype={
$3(d,e,f){var x=null
return A.m7(A.ay(A.x(B.H,d,B.p,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1369}
C.b2e.prototype={
$0(){return A.hR(this.a,!1)},
$S:0}
C.b2g.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b2f.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u].a
r.push(A.bqz(A.f(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bQO)
return r},
$S:79}
C.b27.prototype={
$1(d){return this.a.ajc(this.b)},
$S:3}
C.b28.prototype={
$0(){return this.a.ajc(this.b)},
$S:0}
C.b2a.prototype={
$2(d,e){return B.aa},
$S:89}
C.b29.prototype={
$2(d,e){var x=null,w=this.a,v=A.a2(17),u=A.aX(B.y,1.5)
return A.ay(A.x(B.H,A.f(w.w[e],x,x,x,x,B.db,x,x),B.p,x,x,new A.R(B.u,x,u,v,x,x,B.z),x,34,x,B.ce,x,x,x),new C.b26(w,e),x)},
$S:193}
C.b26.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.cbz.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b2N.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("Ja.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.afd.prototype,"gaVv","ID",3)
w(C,"dVP","dI2",5)
v(C.wo.prototype,"gia","cT",4)
var t
v(t=C.ag3.prototype,"ga2i","aVy",0)
v(t,"gb8f","b8g",0)
u(C,"dUQ",1,function(){return{$allTransitiveDependencies:B.cO,argument:B.cO,dependencies:B.cO,from:B.cO,isAutoDispose:B.cO,name:B.cO,retry:B.cO}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["blU",function(d,e,f,g,h,i,j,k){return C.blU(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.blU(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.blU(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.P,[C.J6,C.BC,C.b_X,C.b_Y,C.any])
w(A.bz,[C.cUs,C.cUt,C.cUu,C.b21,C.b23,C.b22,C.bGR,C.bGP,C.bGQ,C.bGT,C.bGU,C.bGX,C.bGY,C.bGV,C.bGW,C.d0j,C.d_B,C.b2h,C.b2g,C.b2f,C.b27])
w(A.G,[C.OG,C.a_y,C.Sc,C.aq0,C.adC,C.A0,C.aq_,C.Sd])
w(A.bQ,[C.bM_,C.cEp,C.c1j,C.c1k,C.c1l,C.c1m,C.c1n,C.b24,C.b25,C.bGS,C.d_A,C.b2e,C.b28,C.b26,C.cbz,C.b2N])
w(A.I,[C.Pj,C.L4])
w(A.Y,[C.afd,C.ag3])
w(A.cy,[C.c1o,C.bGO,C.b2a,C.b29])
v(C.wo,A.fj)
v(C.bqA,A.fo)
v(C.adB,A.kV)
v(C.Ja,C.adB)
v(C.a6A,C.Ja)
x(C.adB,C.any)})()
A.bD(b.typeUniverse,JSON.parse('{"a_y":{"G":[],"e":[],"h":[]},"Pj":{"I":[],"e":[],"h":[]},"OG":{"G":[],"e":[],"h":[]},"afd":{"Y":["Pj"]},"Sc":{"G":[],"e":[],"h":[]},"wo":{"fj":["t<c>"]},"aq0":{"G":[],"e":[],"h":[]},"adC":{"G":[],"e":[],"h":[]},"L4":{"I":[],"e":[],"h":[]},"A0":{"G":[],"e":[],"h":[]},"aq_":{"G":[],"e":[],"h":[]},"Sd":{"G":[],"e":[],"h":[]},"ag3":{"Y":["L4"]},"Ja":{"kV":[],"hc":[],"HI":[],"lZ":[]},"a6A":{"Ja":["1","2","2","3","2","yj<1,2>"],"kV":[],"hc":[],"HI":[],"lZ":[],"Ja.0":"1"}}'))
A.akV(b.typeUniverse,JSON.parse('{"any":5,"adB":6}'))
var y=(function rtii(){var x=A.D
return{D:x("cE"),E:x("cf"),V:x("r<eS>"),X:x("r<pQ<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dL"),S:x("fj<@>"),F:x("+(c,aa)"),C:x("BC"),N:x("c"),q:x("di"),z:x("@"),r:x("u"),B:x("J6?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cej=new A.C("Powered by GIPHY",null,G.zJ,null,null,null,null,null,null,null)
D.ae0=new A.d8(B.ef,null,null,D.cej,null)
D.agW=new A.R(B.y,null,null,null,B.ka,null,B.ar)
D.Lr=new C.b_X()
D.ahR=new C.b_Y()
D.asy=new A.Z(0,0,0,24)
D.at4=new A.Z(12,10,14,10)
D.atx=new A.Z(16,16,16,12)
D.atz=new A.Z(16,16,16,24)
D.atA=new A.Z(16,16,16,8)
D.atB=new A.Z(16,2,16,8)
D.au7=new A.Z(20,18,20,24)
D.avc=new A.Z(8,12,8,12)
D.aD2=new A.b6(57404,"HeroiconsSolid",null,!1)
D.aD9=new A.b6(57436,"HeroiconsSolid",null,!1)
D.aEH=new A.aY(B.eA,null,B.Z,null,null,null)
D.aCT=new A.b6(57347,"HeroiconsSolid",null,!1)
D.aEI=new A.aY(D.aCT,20,B.u,null,null,null)
D.aEO=new A.aY(B.ms,20,B.u,null,null,null)
D.aEY=new A.aY(B.i0,null,B.Z,null,null,null)
D.Q8=new A.aY(B.hZ,18,B.S,null,"Verificado",null)
D.aDG=new A.aY(B.vX,null,null,null,null,null)
D.aGk=new A.dC(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aDG,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.byh=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bAJ=x([],A.D("r<dig>"))
D.bAN=x([],A.D("r<+(c,~())>"))
D.iC=x([],y.L)
D.ano=new A.a3(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.F)
D.ao7=new A.a3(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.F)
D.ap5=new A.a3(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.F)
D.anN=new A.a3(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.F)
D.bF4=x([D.ano,B.dV,D.ao7,D.ap5,D.anN],A.D("r<a3>"))
D.bQO=new A.jR("report",!0,R.abM,null,A.D("jR<c>"))
D.bQW=new C.bqA(1,"under")
D.cpt=new C.adC(null)
D.bQZ=new A.eG(null,0,0,null,null,null,D.cpt,null)
D.bZI=new A.bI(1/0,null,null,null)
D.c_p=new M.BS(12,3,null)
D.c_N=new A.BV(3,6,6,1,null)
D.ce0=new A.C("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.c0N=new A.bJ(D.ce0,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.cfP=new A.C("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.c0S=new A.bJ(D.cfP,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.ccH=new A.C("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.c1g=new A.bJ(D.ccH,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.caP=new A.C("Stickers",null,B.a0,null,null,null,null,null,null,null)
D.cdK=new A.C("Que mensagem queres denunciar?",null,B.h7,null,null,null,null,null,null,null)
D.ceP=new A.C("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.J,null,null,null,null,null,null,null)
D.cqr=new C.Pj(null)
D.ctc=new C.a_y(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e96","Dm",()=>D.Lr.azF(0,C.dVP(),A.D("wo"),A.D("t<c>"),y.N))})()};
(a=>{a["qXz8DFYwbHMvlOqlLUES6cmI8tE="]=a.current})($__dart_deferred_initializers__);