((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,L,E,M,N,O,P,Q,C={
dQC(){var x,w=$.IA(),v=J.nV(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aP(B.k.hI(w.on(256),16),2,"0")
return B.e.h9(v)},
aXg(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aXg=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.Q()
q=r.b
q===$&&A.b()
q=q.gbp().e.a
u=(q==null?null:q.r).a
t=B.f.v(e,".")?B.e.ga6(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dQC()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.S("chat-attachments")
x=3
return A.d(q.yv(s,d,new A.pw("3600",!1,f)),$async$aXg)
case 3:r=r.b.ay
r===$&&A.b()
v=r.S("chat-attachments").yM(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aXg,w)},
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
rR(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$rR=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bM(null,new C.cUX(),!1,d,!0,!1,null,l),$async$rR)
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
return A.d(new A.mm().aD_(85,2048,B.fy),$async$rR)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.jO(),$async$rR)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fj(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aXg(t,s,C.dlV(s)),$async$rR)
case 12:v=new j.J9(f,r,s)
x=1
break
case 7:x=13
return A.d($.dqE().ya(D.bB0,null,null),$async$rR)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.jO(),$async$rR)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.P(y.q).f.a3(D.c1a)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.bP(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbwa(p))
if(B.f.fj(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aXg(t,l,C.dlV(l)),$async$rR)
case 15:v=new j.J9(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bM(null,new C.cUY(),!1,d,!0,!1,null,l),$async$rR)
case 16:n=f
v=n==null?null:new C.J9("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bM(null,new C.cUZ(),!1,d,!0,!0,null,l),$async$rR)
case 17:m=f
v=m==null?null:new C.J9(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rR,w)},
J9:function J9(d,e,f){this.a=d
this.b=e
this.c=f},
cUX:function cUX(){},
cUY:function cUY(){},
cUZ:function cUZ(){},
OI:function OI(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bM7:function bM7(d,e){this.a=d
this.b=e},
a_y:function a_y(d){this.a=d},
cEV:function cEV(d,e){this.a=d
this.b=e},
Pm:function Pm(d){this.a=d},
afi:function afi(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c1N:function c1N(d){this.a=d},
c1O:function c1O(d,e){this.a=d
this.b=e},
c1P:function c1P(d){this.a=d},
c1Q:function c1Q(d){this.a=d},
c1S:function c1S(d){this.a=d},
c1R:function c1R(d,e,f){this.a=d
this.b=e
this.c=f},
Se:function Se(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b2a:function b2a(d,e){this.a=d
this.b=e},
b27:function b27(d){this.a=d},
b29:function b29(d){this.a=d},
b28:function b28(d){this.a=d},
b2b:function b2b(d){this.a=d},
dIz(d){return new C.wp(d,A.H(y.N,y.F),new A.aa(A.jm(0,0),0,!1))},
d8r(d){var x,w=J.a7(d)
if(w.gZ(d))return null
x=w.dt(d,new C.d0O(),y.N).bz(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
wp:function wp(d,e,f){var _=this
_.x=d
_.y=null
_.z=e
_.Q=null
_.as=f
_.b=null},
bGZ:function bGZ(){},
bH_:function bH_(d){this.a=d},
bGX:function bGX(){},
bGY:function bGY(){},
bH0:function bH0(d,e){this.a=d
this.b=e},
bH1:function bH1(d){this.a=d},
bGW:function bGW(d){this.a=d},
bH4:function bH4(){},
bH5:function bH5(){},
bH2:function bH2(){},
bH3:function bH3(){},
d0O:function d0O(){},
a0D(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a0D=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.P(y.q).f.a3(D.c1z)
x=1
break}x=3
return A.d(A.bM(null,new C.d05(A.cP(h,0,A.df(12,"count",y.r),A.a8(h).c).bz(0)),!1,d,!0,!0,null,y.C),$async$a0D)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(L.wW(d,e,f,u.c,u.d,g,t),$async$a0D)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a0D,w)},
BC:function BC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d05:function d05(d){this.a=d},
d04:function d04(d,e){this.a=d
this.b=e},
d2L(d,e,f,g,h,i,j,k,l){return new C.aq7(g,d,k,h,i,e,j,l,f,null)},
aq7:function aq7(d,e,f,g,h,i,j,k,l,m){var _=this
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
b2n:function b2n(){},
b2k:function b2k(d){this.a=d},
b2m:function b2m(d){this.a=d},
b2l:function b2l(d){this.a=d},
cNI(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.af)
v=new A.b3(16,16)
u=d[x]
w.push(new A.bs(1,B.ak,A.x(t,A.w(A.a([A.f(u.a,1,B.N,t,t,B.bY,t,t),B.aB,A.f(u.b,t,t,t,t,B.bz,B.a4,t)],s),B.t,B.h,B.j),B.o,t,t,new A.R(B.ag,t,t,new A.cw(v,v,v,v),t,t,B.z),t,t,t,D.avt,t,t,t),t))
B.e.n(r,w)}return A.F(r,B.t,B.h,B.j,0,t)},
amD(d,e,f){var x,w=null
if(f){x=A.ha(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.ah,B.ba,w,w,B.d3,w)
x=new A.ap(A.hp(A.f(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.ca(B.R,w,w,B.u,w,w,B.ah,w,w,B.d3)
x=new A.ap(A.bG(A.f(d,w,w,w,w,w,w,w),e,x),w)}return A.az(x,52,w)},
d7m(d,e,f,g){var x=null,w=y.p,v=A.a([new A.cZ(1,B.b4,A.f(d,x,x,x,x,B.bY,B.a4,x),x)],w)
if(g)B.e.n(v,A.a([B.cO,D.Qh],w))
v=A.a([new A.ch(d,76,e,!1,!0,x),B.ax,A.F(v,B.t,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aB,A.f(f,x,x,x,x,B.J,B.a4,x)],w))
return A.bu(B.an,A.a([new A.M(B.j5,A.c1(A.w(v,B.t,B.h,B.j),x,x),x),D.bRi],w),B.x,B.ay,x)},
cNp(d,e){var x,w,v=null,u=A.aO(d,B.dP,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a_)
w.push(e[x])
B.e.n(s,w)}return A.bJ(!0,new A.e6(new A.aU(0,1/0,0,u.a.b*0.9),A.e_(A.w(s,B.B,B.h,B.j),B.x,v,B.aq,v,B.aw),v),v,B.a3,!1)},
adG:function adG(d){this.a=d},
dbj(d){var x,w,v,u
for(x=new A.cf(d),w=y.V,x=new A.ac(x,x.gA(0),w.i("ac<X.E>")),w=w.i("X.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bFm[B.k.aE(v,5)]},
d2K(d,e,f,g,h,i,j){return new C.aq6(d,i,f,e,g,j,h,null)},
A0:function A0(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aq6:function aq6(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b2d:function b2d(d,e){this.a=d
this.b=e},
b2e:function b2e(d,e){this.a=d
this.b=e},
b2g:function b2g(){},
b2f:function b2f(d){this.a=d},
b2c:function b2c(d,e){this.a=d
this.b=e},
Sf:function Sf(d,e){this.c=d
this.a=e},
L8:function L8(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ag8:function ag8(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
cc3:function cc3(d,e){this.a=d
this.b=e},
bqI:function bqI(d,e){this.a=d
this.b=e},
b02:function b02(){},
b03:function b03(){},
anF:function anF(){},
Jd:function Jd(){},
b2T:function b2T(d,e){this.a=d
this.b=e},
adF:function adF(){},
df4(d,e,f,g,h,i,j,k){return new C.a6C(A.dUC(C.dVm(),i,j),d,g,h,e,A.an4(e),f,i.i("@<0>").b9(j).b9(k).i("a6C<1,2,3>"))},
bm0(d,e,f,g,h,i,j,k,l,m){return new A.yl(d,h,f,j,k,g,e,i,l.i("@<0>").b9(m).i("yl<1,2>"))},
a6C:function a6C(d,e,f,g,h,i,j,k){var _=this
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
G=c[381]
H=c[186]
I=c[255]
K=c[264]
L=c[157]
E=c[227]
M=c[174]
N=c[173]
O=c[251]
P=c[158]
Q=c[434]
C=a.updateHolder(c[119],C)
D=c[219]
R=c[387]
S=c[402]
F=c[217]
T=c[407]
C.J9.prototype={
gaq(d){return this.c}}
C.OI.prototype={
t(d){var x=null,w=A.a1(18),v=A.a1(18)
return A.fx(!1,w,!0,new A.M(B.hn,A.w(A.a([A.x(x,A.b2(this.c,$.aI,x,x,26),B.o,x,x,new A.R(B.ag,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.ax,A.f(this.d,x,x,x,x,B.ii,x,x)],y.p),B.t,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bM7(this,d),x,x,x,x,x,x,x)}}
C.a_y.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.byz[x]
v=new A.b3(14,14)
s.push(A.fx(!1,new A.cw(v,v,v,v),!0,new A.M(B.o6,A.auy(w,B.jM,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cEV(d,w),u,u,u,u,u,u,u))}return new A.M(D.atS,A.w(A.a([D.cb7,B.V,A.TL(1,s,4,8,8,u,B.ef,!0)],t),B.H,B.h,B.I),u)}}
C.Pm.prototype={
O(){return new C.afi(new A.aJ(B.at,$.ab()),D.iC)}}
C.afi.prototype={
af(){this.ar()
this.IE("")},
m(){var x=this.d
x.a_$=$.ab()
x.X$=0
this.a9()},
IE(d){return this.bjp(d)},
bjp(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$IE=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c1N(s))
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
p=A.ala("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aXL(p,null),$async$IE)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bm.iI(0,A.jk(A.jh(q.e)).bL(0,q.w),null)),"data"))
s.p(new C.c1O(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c1P(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c1Q(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$IE,w)},
t(d){var x=this,w=null,v=A.aO(d,w,y.w).w,u=A.cu(w,B.a8,!1,w,!0,B.x,w,A.cC(),x.d,w,w,w,w,w,2,D.aGC,B.a2,!0,w,!0,w,!1,w,B.aF,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaVD(),w,!1,w,w,!1,w,!0,w,B.aq,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.az,w,B.b8,w,B.tu,w,w),t=x.r
if(t!=null)t=A.c1(A.f(t,w,w,w,w,B.nd,B.a4,w),w,w)
else t=x.f?D.c_I:N.bc9(D.c05,new C.c1S(x),x.e.length,w,w,!1)
return A.az(new A.M(D.atQ,A.w(A.a([u,B.ac,A.U(t,1),B.ax,D.aeh],y.p),B.H,B.h,B.j),w),v.a.b*0.62,w)}}
C.Se.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aO(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b0(s.c,"asset:"))return A.auy(B.f.bB(s.c,6),B.jM,120,120)
if(p==="image"||p==="gif")return A.d0(r,A.hl(A.a1(16),new A.e6(new A.aU(0,q,0,320),A.hu(s.c,new C.b28(q),B.bk,r,new C.b29(q),r,r),r)),B.a2,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b2a(s,d),r,r,r,r,r,r,!1,B.b0)
p=A.a1(16)
x=s.f
w=x?$.aI:B.ag
v=A.a1(16)
u=A.b2(Q.PG,x?B.u:$.aI,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.f(t,2,B.N,r,r,A.aK(r,r,x?B.u:B.y,r,r,r,r,r,r,r,r,13,r,r,B.D,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fx(!1,p,!0,A.x(r,A.F(A.a([u,B.a7,new A.cZ(1,B.b4,t,r),B.bc,A.b2(B.vT,x?B.u:B.Z,r,r,18)],y.p),B.t,B.h,B.I,0,r),B.o,r,new A.aU(0,q,0,1/0),new A.R(w,r,r,v,r,r,B.z),r,r,r,D.atn,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b2b(s),r,r,r,r,r,r,r)},
gaq(d){return this.e}}
C.wp.prototype={
cT(){var x=this,w=y.T,v=A.eY(x).F(A.cD($.b9(),new C.bGZ(),y.D,w),w)
A.eY(x).OG(new C.bH_(x))
if(v==null)return B.a8
w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.MS(0,"typing:"+x.x,B.yV).bB6(new C.bH0(x,v),"typing")
w.Qz(0)
x.y=w
x.Q=A.q9(B.hV,new C.bH1(x))
return B.a8},
alB(){var x,w=this,v=w.z
v.e8(v,new C.bGW(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c7(v,v.r,v.e,A.v(v).i("c7<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aS(w.ga2(0))||!B.e.dP(x,J.dw4(w.ga2(0))))w.sa2(0,x)},
adU(d){var x,w=this,v=w.y,u=A.eY(w).a0(0,$.b9(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.ce(w.as).a<2e6)return
w.as=x
v.afy(0,"typing",A.S(["id",t,"name",d],y.N,y.z),B.Hz).cK(new C.bH4(),new C.bH5(),y.H)},
cZ(d){var x=this.y,w=A.eY(this).a0(0,$.b9(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.jm(0,0),0,!1)
x.afy(0,"typing",A.S(["id",v,"stop",!0],y.N,y.z),B.Hz).cK(new C.bH2(),new C.bH3(),y.H)}}
C.BC.prototype={}
C.aq7.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.ch(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.cZ(1,B.b4,A.f(s.c,1,B.N,r,r,B.a0,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.cO,D.Qh],x))
w=A.a([A.F(w,B.t,B.h,B.j,0,r)],x)
v=s.y
if(v!=null){u=A.a1(999)
w.push(new A.M(B.vn,A.x(r,A.f(v,1,r,r,r,B.jy,r,r),B.o,r,r,new A.R(B.dT,r,r,u,r,r,B.z),r,r,r,B.Dz,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.f(v,1,B.N,r,r,A.aK(r,r,B.Z,r,r,r,r,r,r,r,r,13,r,r,B.b6,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.F(A.a([q,B.a6,A.U(A.w(w,B.H,B.h,B.I),1)],x),B.t,B.h,B.j,0,r)
q=A.aO(d,B.aU,y.w).w
w=new C.b2n().$3(B.l7,"Voltar",new C.b2k(d))
v=s.r
w=A.a([w,B.a6,A.U(v==null?t:A.ay(t,v,r),1)],x)
B.e.n(w,A.a([B.a6,A.L5(A.x(B.F,S.Qc,B.o,r,r,r,r,44,r,r,r,r,44),r,new C.b2l(s),new C.b2m(s),r,D.bRf,"Mais op\xe7\xf5es",y.N)],x))
return A.x(r,A.w(A.a([A.F(w,B.t,B.h,B.j,0,r)],x),B.B,B.h,B.I),B.o,r,r,B.Lp,r,r,r,new A.Z(20,q.r.b+20,20,14),r,r,r)},
gaq(d){return this.c}}
C.adG.prototype={
t(d){return B.a9}}
C.A0.prototype={
t(d){var x=null,w=A.aO(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.u,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.M(E.O7,A.f(v,x,x,x,x,A.aK(x,x,C.dbj(v),x,x,x,x,x,x,x,x,12,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.f(this.c,x,x,x,x,A.aK(x,x,s?B.u:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bn,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.e6(new A.aU(0,w.a.a*0.78,0,1/0),A.x(x,A.w(o,B.H,B.h,B.I),B.o,x,x,new A.R(r,x,x,new A.cw(F.yO,F.yO,new A.b3(q,q),new A.b3(p,p)),x,x,B.z),x,x,x,new A.Z(14,t,14,10),x,x,x),x)}}
C.aq6.prototype={
ajg(d){if(!P.Hm(this.c.a.a)){d.P(y.q).f.a3(D.c15)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.ay(A.x(B.F,I.w0,B.o,t,t,B.fs,t,44,t,t,t,t,44),u.e,t),B.a7],s))
x=A.a1(24)
w=A.aX(B.y,1.5)
r.push(A.U(A.x(B.b9,A.cu(t,B.a8,!1,t,!0,B.x,t,A.cC(),u.c,t,t,t,t,t,2,A.jq(t,B.aJ,t,B.a3,t,t,t,t,!0,B.aJ,t,t,t,t,t,t,!1,t,t,t,t,B.aJ,t,t,t,t,t,t,t,t,B.lD,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a2,!0,t,!0,t,!1,t,B.aF,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b2d(u,d),t,!1,t,t,!1,t,!0,t,B.aq,t,t,t,t,t,t,t,t,t,t,t,B.dL,!0,B.az,t,B.b8,t,B.aaS,t,t),B.o,t,t,new A.R(B.u,t,w,x,t,t,B.z),t,48,t,B.ch,t,t,t),1))
r.push(B.a7)
r.push(A.br(t,!0,t,A.ay(A.x(B.F,D.aF6,B.o,t,t,B.fs,t,44,t,t,t,t,44),new C.b2e(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.aa,t))
v=A.F(r,B.t,B.h,B.j,0,t)
r=A.a([new A.eI(0,B.cE,B.y.cm(0.12),B.ke,24)],y.E)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.az(A.F5(B.x,new C.b2f(u),w,t,B.hd,B.bw,new C.b2g()),34,t),B.ac],s))
x.push(v)
return A.x(t,A.bJ(!0,new A.M(B.fQ,A.w(x,B.B,B.h,B.I),t),t,D.asR,!1),B.o,t,t,new A.R(B.u,t,t,B.q_,r,t,B.z),t,t,t,t,t,t,t)}}
C.Sf.prototype={
t(d){var x=null,w=this.c
return A.aoL(B.eL,w==null?D.c__:new A.M(D.atU,A.c1(A.f(w,x,x,x,x,B.ks,x,x),x,x),x),B.c7,B.aS)}}
C.L8.prototype={
O(){return new C.ag8()}}
C.ag8.prototype={
af(){var x,w=this
w.ar()
x=w.a
w.e=x.d
x.c.al(0,w.ga2l())},
bk(d){var x,w,v=this
v.bD(d)
x=d.c
if(x!==v.a.c){w=v.ga2l()
x.a1(0,w)
v.a.c.al(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.a1(0,this.ga2l())
this.a9()},
aVG(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbA(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.cc3(w,x))},
b8o(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aO(x,null,y.w).w
w=this.a
if(x.ax)w.c.fX(0)
else w.c.hQ(0,B.em,T.D6)},
t(d){var x,w,v,u=this,t=null,s=B.k.ad(u.a.d-u.e,0,99),r=y.p,q=A.a([A.iY(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.x(B.F,D.aF0,B.o,t,t,D.aha,t,44,t,t,t,t,44)],r)
if(x){x=A.a1(10)
v=A.aX(B.y,2)
r.push(A.c9(t,A.x(B.F,A.f(""+s,t,t,t,t,B.ii,t,t),B.o,t,B.lY,new A.R(B.u,t,v,x,t,t,B.z),t,20,t,O.Dw,t,t,t),t,t,t,-6,-6,t))}q.push(A.c9(16,A.br(t,!0,t,A.ay(A.bu(B.an,r,B.o,B.ay,t),u.gb8n(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.aa,t),t,t,t,20,t,t))}return A.bu(B.an,q,B.x,B.ay,t)}}
C.bqI.prototype={
J(){return"PopupMenuPosition."+this.b}}
C.b02.prototype={
$1(d){return A.lX(d,null,!0,null,null,y.S,y.z)},
gY9(d){return D.ai9},
azL(d,e,f,g,h){return this.gY9(this).$3$1(e,f,g,h)}}
C.b03.prototype={
$3$1(d,e,f,g){return C.df4(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.anF.prototype={}
C.Jd.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b2T(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.adF.prototype={}
C.a6C.prototype={}
var z=a.updateTypes(["~()","a_y(K)","Pm(K)","E<~>(c)","t<c>()","wp(c)","yl<0^,1^>(0^(){$allTransitiveDependencies!z<hd>?,argument!P?,dependencies!z<hd>?,from!kV?,isAutoDispose!B,name!c?,retry!by?(u,P)?})<fj<1^>,P?>"])
C.cUX.prototype={
$1(d){var x=null,w=y.p
return new A.M(D.auq,A.w(A.a([A.F(A.a([new C.OI(B.i1,"Foto","photo",x),new C.OI(D.aDs,"Ficheiro","file",x),new C.OI(K.k4,"Sticker","sticker",x),new C.OI(D.aDl,"GIF","gif",x)],w),B.t,B.a1G,B.j,0,x)],w),B.t,B.h,B.I),x)},
$S:49}
C.cUY.prototype={
$1(d){return D.ctv},
$S:z+1}
C.cUZ.prototype={
$1(d){return D.cqK},
$S:z+2}
C.bM7.prototype={
$0(){return A.ak(this.b,!1).am(this.a.e)},
$S:0}
C.cEV.prototype={
$0(){return A.ak(this.a,!1).am(this.b)},
$S:0}
C.c1N.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c1O.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bg(this.b,y.P),v=A.v(w),w=new A.ac(w,w.gA(w),v.i("ac<X.E>")),u=y.f,v=v.i("X.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bd(s,new A.T(A.a_(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.a_(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c1P.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c1Q.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c1S.prototype={
$2(d,e){var x=null,w=this.a
return A.fx(!1,x,!0,A.hl(A.a1(10),A.hu(w.e[e].a,x,B.bk,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c1R(w,d,e),x,x,x,x,x,x,x)},
$S:1365}
C.c1R.prototype={
$0(){return A.ak(this.b,!1).am(this.a.e[this.c].b)},
$S:0}
C.b2a.prototype={
$0(){var x=y.H
return A.ak(this.b,!1).eB(A.nd(new C.b27(this.a),null,x),x)},
$S:0}
C.b27.prototype={
$1(d){var x=null
return A.kD(A.d2t(B.as,x,B.u,x),B.as,A.c1(H.d3L(B.a3,A.ml(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1366}
C.b29.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1367}
C.b28.prototype={
$3(d,e,f){var x=null
return A.x(x,D.aFg,B.o,B.ag,x,x,x,120,x,x,x,x,this.a)},
$S:50}
C.b2b.prototype={
$0(){return A.qp(A.dp(this.a.c,0,null),B.k9,null)},
$S:0}
C.bGZ.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bH_.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aL(0)
x=w.y
w.y=null
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yi(x).cK(new C.bGX(),new C.bGY(),y.H)}},
$S:0}
C.bGX.prototype={
$1(d){},
$S:124}
C.bGY.prototype={
$1(d){},
$S:14}
C.bH0.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.e2(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.y(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.y(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.M(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.T(v,new A.aa(Date.now(),0,!1).df(5e6)))}u.alB()},
$S:234}
C.bH1.prototype={
$1(d){return this.a.alB()},
$S:55}
C.bGW.prototype={
$2(d,e){return e.b.eW(this.a)},
$S:1368}
C.bH4.prototype={
$1(d){},
$S:293}
C.bH5.prototype={
$1(d){},
$S:14}
C.bH2.prototype={
$1(d){},
$S:293}
C.bH3.prototype={
$1(d){},
$S:14}
C.d0O.prototype={
$1(d){return B.e.gI(d.split(" "))},
$S:21}
C.d05.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.f(t.length===0?"Anexo":t,2,B.N,r,r,B.Je,r,r)
s=u.d
s=s==null?r:A.f(s,r,r,r,r,r,r,r)
p.push(A.jQ(!1,B.a3,r,r,!0,r,r,r,!0,r,D.aF_,r,r,r,r,new C.d04(d,u),!1,r,r,r,r,r,s,r,t,r,E.Q7,r))}return A.bJ(!0,new A.M(D.atT,A.w(A.a([D.ce2,B.ao,D.cf7,B.M,new A.cZ(1,B.b4,A.d7(p,r,r,r,!1,!0),r)],q),B.H,B.h,B.I),r),r,B.a3,!0)},
$S:29}
C.d04.prototype={
$0(){return A.ak(this.a,!1).am(this.b)},
$S:0}
C.b2n.prototype={
$3(d,e,f){var x=null
return A.m7(A.ay(A.x(B.F,d,B.o,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1369}
C.b2k.prototype={
$0(){return A.hS(this.a,!1)},
$S:0}
C.b2m.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b2l.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u].a
r.push(A.bqH(A.f(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bR7)
return r},
$S:80}
C.b2d.prototype={
$1(d){return this.a.ajg(this.b)},
$S:3}
C.b2e.prototype={
$0(){return this.a.ajg(this.b)},
$S:0}
C.b2g.prototype={
$2(d,e){return B.a7},
$S:79}
C.b2f.prototype={
$2(d,e){var x=null,w=this.a,v=A.a1(17),u=A.aX(B.y,1.5)
return A.ay(A.x(B.F,A.f(w.w[e],x,x,x,x,B.dc,x,x),B.o,x,x,new A.R(B.u,x,u,v,x,x,B.z),x,34,x,B.ce,x,x,x),new C.b2c(w,e),x)},
$S:134}
C.b2c.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.cc3.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b2T.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("Jd.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.afi.prototype,"gaVD","IE",3)
w(C,"dWl","dIz",5)
v(C.wp.prototype,"gia","cT",4)
var t
v(t=C.ag8.prototype,"ga2l","aVG",0)
v(t,"gb8n","b8o",0)
u(C,"dVm",1,function(){return{$allTransitiveDependencies:B.cP,argument:B.cP,dependencies:B.cP,from:B.cP,isAutoDispose:B.cP,name:B.cP,retry:B.cP}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bm0",function(d,e,f,g,h,i,j,k){return C.bm0(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bm0(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bm0(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.P,[C.J9,C.BC,C.b02,C.b03,C.anF])
w(A.bz,[C.cUX,C.cUY,C.cUZ,C.b27,C.b29,C.b28,C.bGZ,C.bGX,C.bGY,C.bH0,C.bH1,C.bH4,C.bH5,C.bH2,C.bH3,C.d0O,C.d05,C.b2n,C.b2m,C.b2l,C.b2d])
w(A.G,[C.OI,C.a_y,C.Se,C.aq7,C.adG,C.A0,C.aq6,C.Sf])
w(A.bQ,[C.bM7,C.cEV,C.c1N,C.c1O,C.c1P,C.c1Q,C.c1R,C.b2a,C.b2b,C.bH_,C.d04,C.b2k,C.b2e,C.b2c,C.cc3,C.b2T])
w(A.I,[C.Pm,C.L8])
w(A.Y,[C.afi,C.ag8])
w(A.cx,[C.c1S,C.bGW,C.b2g,C.b2f])
v(C.wp,A.fj)
v(C.bqI,A.fo)
v(C.adF,A.kV)
v(C.Jd,C.adF)
v(C.a6C,C.Jd)
x(C.adF,C.anF)})()
A.bC(b.typeUniverse,JSON.parse('{"a_y":{"G":[],"e":[],"h":[]},"Pm":{"I":[],"e":[],"h":[]},"OI":{"G":[],"e":[],"h":[]},"afi":{"Y":["Pm"]},"Se":{"G":[],"e":[],"h":[]},"wp":{"fj":["t<c>"]},"aq7":{"G":[],"e":[],"h":[]},"adG":{"G":[],"e":[],"h":[]},"L8":{"I":[],"e":[],"h":[]},"A0":{"G":[],"e":[],"h":[]},"aq6":{"G":[],"e":[],"h":[]},"Sf":{"G":[],"e":[],"h":[]},"ag8":{"Y":["L8"]},"Jd":{"kV":[],"hd":[],"HK":[],"lZ":[]},"a6C":{"Jd":["1","2","2","3","2","yl<1,2>"],"kV":[],"hd":[],"HK":[],"lZ":[],"Jd.0":"1"}}'))
A.al1(b.typeUniverse,JSON.parse('{"anF":5,"adF":6}'))
var y=(function rtii(){var x=A.D
return{D:x("cF"),V:x("cf"),E:x("r<eI>"),X:x("r<pQ<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dM"),S:x("fj<@>"),F:x("+(c,aa)"),C:x("BC"),N:x("c"),q:x("di"),z:x("@"),r:x("u"),B:x("J9?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ceC=new A.C("Powered by GIPHY",null,G.zK,null,null,null,null,null,null,null)
D.aeh=new A.d8(B.et,null,null,D.ceC,null)
D.aha=new A.R(B.y,null,null,null,B.mz,null,B.ar)
D.Ly=new C.b02()
D.ai9=new C.b03()
D.asR=new A.Z(0,0,0,24)
D.atn=new A.Z(12,10,14,10)
D.atQ=new A.Z(16,16,16,12)
D.atS=new A.Z(16,16,16,24)
D.atT=new A.Z(16,16,16,8)
D.atU=new A.Z(16,2,16,8)
D.auq=new A.Z(20,18,20,24)
D.avt=new A.Z(8,12,8,12)
D.aDl=new A.b4(57404,"HeroiconsSolid",null,!1)
D.aDs=new A.b4(57436,"HeroiconsSolid",null,!1)
D.aF_=new A.aY(B.eB,null,B.Z,null,null,null)
D.aDb=new A.b4(57347,"HeroiconsSolid",null,!1)
D.aF0=new A.aY(D.aDb,20,B.u,null,null,null)
D.aF6=new A.aY(B.mu,20,B.u,null,null,null)
D.aFg=new A.aY(B.i1,null,B.Z,null,null,null)
D.Qh=new A.aY(B.i_,18,B.R,null,"Verificado",null)
D.aE_=new A.aY(B.vY,null,null,null,null,null)
D.aGC=new A.dD(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aE_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.byz=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bB0=x([],A.D("r<diM>"))
D.bB4=x([],A.D("r<+(c,~())>"))
D.iC=x([],y.L)
D.anI=new A.a3(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.G)
D.aor=new A.a3(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.G)
D.app=new A.a3(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.G)
D.ao6=new A.a3(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.G)
D.bFm=x([D.anI,B.dV,D.aor,D.app,D.ao6],A.D("r<a3>"))
D.bR7=new A.jS("report",!0,R.abY,null,A.D("jS<c>"))
D.bRf=new C.bqI(1,"under")
D.cpM=new C.adG(null)
D.bRi=new A.eG(null,0,0,null,null,null,D.cpM,null)
D.c__=new A.bH(1/0,null,null,null)
D.c_I=new M.BS(12,3,null)
D.c05=new A.BV(3,6,6,1,null)
D.cej=new A.C("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.c15=new A.bK(D.cej,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.cg7=new A.C("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.c1a=new A.bK(D.cg7,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.cd_=new A.C("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.c1z=new A.bK(D.cd_,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.cb7=new A.C("Stickers",null,B.a0,null,null,null,null,null,null,null)
D.ce2=new A.C("Que mensagem queres denunciar?",null,B.h7,null,null,null,null,null,null,null)
D.cf7=new A.C("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.J,null,null,null,null,null,null,null)
D.cqK=new C.Pm(null)
D.ctv=new C.a_y(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e9E","Dm",()=>D.Ly.azL(0,C.dWl(),A.D("wp"),A.D("t<c>"),y.N))})()};
(a=>{a["bhh9C3xQ8rp3SbWbbi44GjUNVQM="]=a.current})($__dart_deferred_initializers__);