((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,H,I,K,L,M,E,N,O,P,F,Q,R,G,C={
e25(){var x,w=$.JL(),v=J.ok(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aP(B.l.hL(w.oD(256),16),2,"0")
return B.e.hf(v)},
b_G(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$b_G=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.Q()
q=r.b
q===$&&A.b()
q=q.gbj().e.a
u=(q==null?null:q.r).a
t=B.f.v(e,".")?B.e.ga5(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.e25()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.R("chat-attachments")
x=3
return A.d(q.z6(s,d,new A.oV("3600",!1,f)),$async$b_G)
case 3:r=r.b.ay
r===$&&A.b()
v=r.R("chat-attachments").uA(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$b_G,w)},
dxC(d){var x,w=B.e.ga5(d.split(".")).toLowerCase()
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
tD(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$tD=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bH(null,new C.d4A(),!1,d,!0,!1,null,l),$async$tD)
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
return A.d(new A.ml().aGc(85,2048,B.fp),$async$tD)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.jN(),$async$tD)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fz(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.b_G(t,s,C.dxC(s)),$async$tD)
case 12:v=new j.Kn(f,r,s)
x=1
break
case 7:x=13
return A.d($.dCD().yM(D.bCU,null,null),$async$tD)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.jN(),$async$tD)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.S(y.q).f.a2(D.c3N)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.bN(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbCq(p))
if(B.f.fz(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.b_G(t,l,C.dxC(l)),$async$tD)
case 15:v=new j.Kn(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bH(null,new C.d4B(),!1,d,!0,!1,null,l),$async$tD)
case 16:n=f
v=n==null?null:new C.Kn("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bH(null,new C.d4C(),!1,d,!0,!0,null,l),$async$tD)
case 17:m=f
v=m==null?null:new C.Kn(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$tD,w)},
Kn:function Kn(d,e,f){this.a=d
this.b=e
this.c=f},
d4A:function d4A(){},
d4B:function d4B(){},
d4C:function d4C(){},
Q5:function Q5(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bSi:function bSi(d,e){this.a=d
this.b=e},
a1c:function a1c(d){this.a=d},
cOE:function cOE(d,e){this.a=d
this.b=e},
QK:function QK(d){this.a=d},
ahq:function ahq(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c8t:function c8t(d){this.a=d},
c8u:function c8u(d,e){this.a=d
this.b=e},
c8v:function c8v(d){this.a=d},
c8w:function c8w(d){this.a=d},
c8y:function c8y(d){this.a=d},
c8x:function c8x(d,e,f){this.a=d
this.b=e
this.c=f},
TD:function TD(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b5T:function b5T(d,e){this.a=d
this.b=e},
b5Q:function b5Q(d){this.a=d},
b5S:function b5S(d){this.a=d},
b5R:function b5R(d){this.a=d},
b5U:function b5U(d){this.a=d},
dUW(d){return new C.xf(d,A.I(y.N,y.F),new A.a9(A.jv(0,0),0,!1))},
djH(d){var x,w=J.a7(d)
if(w.ga0(d))return null
x=w.dC(d,new C.dbC(),y.N).bs(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
xf:function xf(d,e,f){var _=this
_.x=d
_.y=null
_.z=e
_.Q=null
_.as=f
_.b=null},
bN7:function bN7(){},
bN8:function bN8(d){this.a=d},
bN5:function bN5(){},
bN6:function bN6(){},
bN9:function bN9(d,e){this.a=d
this.b=e},
bNa:function bNa(d){this.a=d},
bN4:function bN4(d){this.a=d},
bNd:function bNd(){},
bNe:function bNe(){},
bNb:function bNb(){},
bNc:function bNc(){},
dbC:function dbC(){},
a2l(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a2l=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.S(y.q).f.a2(D.c4f)
x=1
break}x=3
return A.d(A.bH(null,new C.daS(A.cW(h,0,A.dn(12,"count",y.r),A.a8(h).c).bs(0)),!1,d,!0,!0,null,y.C),$async$a2l)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(M.xO(d,e,f,u.c,u.d,g,t),$async$a2l)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a2l,w)},
CE:function CE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
daS:function daS(d){this.a=d},
daR:function daR(d,e){this.a=d
this.b=e},
ddI(d,e,f,g,h,i,j,k,l){return new C.asC(g,d,k,h,i,e,j,l,f,null)},
asC:function asC(d,e,f,g,h,i,j,k,l,m){var _=this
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
b65:function b65(){},
b62:function b62(d){this.a=d},
b64:function b64(d){this.a=d},
b63:function b63(d){this.a=d},
cXM(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.ag)
v=new A.b3(16,16)
u=d[x]
w.push(new A.ba(1,B.ac,A.v(t,A.x(A.a([A.f(u.a,1,B.O,t,t,B.bY,t,t),B.ay,A.f(u.b,t,t,t,t,B.bF,B.a6,t)],s),B.t,B.h,B.i),B.m,t,t,new A.N(B.ab,t,t,new A.ck(v,v,v,v),t,t,B.y),t,t,t,D.awP,t,t,t),t))
B.e.m(r,w)}return A.B(r,B.t,B.h,B.i,0,t)},
ap7(d,e,f){var x,w=null
if(f){x=A.fC(w,w,w,w,w,w,w,w,w,B.z,w,w,w,w,B.aj,B.bd,w,w,B.dh,w)
x=new A.aq(A.fL(A.f(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.c8(B.P,w,w,B.u,w,w,B.aj,w,w,B.dh)
x=new A.aq(A.bE(A.f(d,w,w,w,w,w,w,w),e,x),w)}return A.aB(x,52,w)},
dit(d,e,f,g){var x=null,w=y.p,v=A.a([new A.cQ(1,B.aU,A.f(d,x,x,x,x,B.bY,B.a6,x),x)],w)
if(g)B.e.m(v,A.a([B.cl,D.Ro],w))
v=A.a([new A.co(d,76,e,!1,!0,x),B.av,A.B(v,B.t,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.m(v,A.a([B.ay,A.f(f,x,x,x,x,B.J,B.a6,x)],w))
return A.bo(B.al,A.a([new A.M(B.hD,A.c3(A.x(v,B.t,B.h,B.i),x,x),x),D.bTH],w),B.x,B.at,x)},
cXt(d,e){var x,w,v=null,u=A.aN(d,B.dN,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a1)
w.push(e[x])
B.e.m(s,w)}return A.bM(!0,new A.ec(new A.aW(0,1/0,0,u.a.b*0.9),A.e8(A.x(s,B.C,B.h,B.i),B.x,v,v,B.ar,v,B.au),v),v,B.a3,!1)},
afP:function afP(d){this.a=d},
dmI(d){var x,w,v,u
for(x=new A.cl(d),w=y.V,x=new A.ae(x,x.gA(0),w.i("ae<X.E>")),w=w.i("X.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bHg[B.l.aC(v,5)]},
ddH(d,e,f,g,h,i,j){return new C.asB(d,i,f,e,g,j,h,null)},
AY:function AY(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
asB:function asB(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b5W:function b5W(d,e){this.a=d
this.b=e},
b5X:function b5X(d,e){this.a=d
this.b=e},
b5Z:function b5Z(){},
b5Y:function b5Y(d){this.a=d},
b5V:function b5V(d,e){this.a=d
this.b=e},
TE:function TE(d,e){this.c=d
this.a=e},
Mp:function Mp(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aik:function aik(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
cjh:function cjh(d,e){this.a=d
this.b=e},
bw4:function bw4(d,e){this.a=d
this.b=e},
b3K:function b3K(){},
b3L:function b3L(){},
aq8:function aq8(){},
Ks:function Ks(){},
b6C:function b6C(d,e){this.a=d
this.b=e},
afO:function afO(){},
dqB(d,e,f,g,h,i,j,k){return new C.a8A(A.e68(C.e70(),i,j),d,g,h,e,A.apx(e),f,i.i("@<0>").ba(j).ba(k).i("a8A<1,2,3>"))},
brd(d,e,f,g,h,i,j,k,l,m){return new A.zi(d,h,f,j,k,g,e,i,l.i("@<0>").ba(m).i("zi<1,2>"))},
a8A:function a8A(d,e,f,g,h,i,j,k){var _=this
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
H=c[429]
I=c[206]
K=c[283]
L=c[292]
M=c[173]
E=c[254]
N=c[190]
O=c[189]
P=c[278]
F=c[246]
Q=c[174]
R=c[478]
G=c[244]
C=a.updateHolder(c[130],C)
D=c[258]
S=c[425]
T=c[442]
U=c[450]
C.Kn.prototype={
gaw(d){return this.c}}
C.Q5.prototype={
t(d){var x=null,w=A.Y(18),v=A.Y(18)
return A.fJ(!1,w,!0,new A.M(B.fK,A.x(A.a([A.v(x,A.b2(this.c,$.aJ,x,x,26),B.m,x,x,new A.N(B.ab,x,x,v,x,x,B.y),x,58,x,x,x,x,58),B.av,A.f(this.d,x,x,x,x,B.ho,x,x)],y.p),B.t,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bSi(this,d),x,x,x,x,x,x,x)}}
C.a1c.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bAo[x]
v=new A.b3(14,14)
s.push(A.fJ(!1,new A.ck(v,v,v,v),!0,new A.M(B.mA,A.a6F(w,B.jb,u,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cOE(d,w),u,u,u,u,u,u,u))}return new A.M(D.avf,A.x(A.a([D.ce2,B.V,A.LU(1,s,4,8,8,u,B.er,!0)],t),B.A,B.h,B.I),u)}}
C.QK.prototype={
P(){return new C.ahq(new A.aP(B.aw,$.ad()),F.hc)}}
C.ahq.prototype={
ae(){this.ap()
this.JA("")},
p(){var x=this.d
x.a_$=$.ad()
x.W$=0
this.a7()},
JA(d){return this.bpd(d)},
bpd(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$JA=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.n(new C.c8t(s))
v=3
m=B.f.B(d)
l=m.length===0
r=l?"trending":"search"
k=A.o(r)
q=A.I(y.N,y.z)
J.b5(q,"api_key","hesiTgROn0yX7ND3qxoBYcYGpMAouZKa")
J.b5(q,"limit","24")
J.b5(q,"rating","pg")
l=!l
if(l)J.b5(q,"q",m)
if(l)J.b5(q,"lang","pt")
p=A.any("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.b0e(p,null),$async$JA)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bo.iU(0,A.jt(A.jr(q.e)).bL(0,q.w),null)),"data"))
s.n(new C.c8u(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.n(new C.c8v(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.n(new C.c8w(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$JA,w)},
t(d){var x=this,w=null,v=A.aN(d,w,y.w).w,u=A.cz(w,B.ad,!1,w,!0,B.x,w,A.cA(),x.d,w,w,w,w,w,2,D.aIe,B.a2,!0,w,!0,w,!1,w,B.aG,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaZE(),w,!1,w,w,!1,w,!0,w,B.ar,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.aA,w,B.b9,w,B.u7,w,w),t=x.r
if(t!=null)t=A.c3(A.f(t,w,w,w,w,B.ny,B.a6,w),w,w)
else t=x.f?D.c2j:O.bgt(D.c2I,new C.c8y(x),x.e.length,w,w,!1)
return A.aB(new A.M(D.avd,A.x(A.a([u,B.af,A.U(t,1),B.av,D.afv],y.p),B.A,B.h,B.i),w),v.a.b*0.62,w)}}
C.TD.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aN(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.aM(s.c,"asset:"))return A.a6F(B.f.b6(s.c,6),B.jb,120,r,120)
if(p==="image"||p==="gif")return A.d_(r,A.fb(A.Y(16),new A.ec(new A.aW(0,q,0,320),A.hE(s.c,new C.b5R(q),B.bf,r,new C.b5S(q),r,r),r)),B.a2,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b5T(s,d),r,r,r,r,r,r,!1,B.aS)
p=A.Y(16)
x=s.f
w=x?$.aJ:B.ab
v=A.Y(16)
u=A.b2(R.QP,x?B.u:$.aJ,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.f(t,2,B.O,r,r,A.aK(r,r,x?B.u:B.z,r,r,r,r,r,r,r,r,13,r,r,B.D,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fJ(!1,p,!0,A.v(r,A.B(A.a([u,B.a8,new A.cQ(1,B.aU,t,r),B.b8,A.b2(B.rB,x?B.u:B.Z,r,r,18)],y.p),B.t,B.h,B.I,0,r),B.m,r,new A.aW(0,q,0,1/0),new A.N(w,r,r,v,r,r,B.y),r,r,r,D.auJ,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b5U(s),r,r,r,r,r,r,r)},
gaw(d){return this.e}}
C.xf.prototype={
d2(){var x=this,w=y.T,v=A.f5(x).E(A.cG($.bb(),new C.bN7(),y.D,w),w)
A.f5(x).PW(new C.bN8(x))
if(v==null)return B.ad
w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.O1(0,"typing:"+x.x,B.zF).bHq(new C.bN9(x,v),"typing")
w.RS(0)
x.y=w
x.Q=A.qM(B.hB,new C.bNa(x))
return B.ad},
ao1(){var x,w=this,v=w.z
v.ep(v,new C.bN4(new A.a9(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c4(v,v.r,v.e,A.w(v).i("c4<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aT(w.ga3(0))||!B.e.dX(x,J.dI8(w.ga3(0))))w.sa3(0,x)},
aga(d){var x,w=this,v=w.y,u=A.f5(w).X(0,$.bb(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.a9(Date.now(),0,!1)
if(x.cf(w.as).a<2e6)return
w.as=x
v.ahP(0,"typing",A.T(["id",t,"name",d],y.N,y.z),B.IJ).cQ(new C.bNd(),new C.bNe(),y.H)},
cV(d){var x=this.y,w=A.f5(this).X(0,$.bb(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.a9(A.jv(0,0),0,!1)
x.ahP(0,"typing",A.T(["id",v,"stop",!0],y.N,y.z),B.IJ).cQ(new C.bNb(),new C.bNc(),y.H)}}
C.CE.prototype={}
C.asC.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.co(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.cQ(1,B.aU,A.f(s.c,1,B.O,r,r,B.S,r,r),r)],x)
if(s.z)B.e.m(w,A.a([B.cl,D.Ro],x))
w=A.a([A.B(w,B.t,B.h,B.i,0,r)],x)
v=s.y
if(v!=null){u=A.Y(999)
w.push(new A.M(B.w2,A.v(r,A.f(v,1,r,r,r,B.jN,r,r),B.m,r,r,new A.N(B.e3,r,r,u,r,r,B.y),r,r,r,B.lg,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.f(v,1,B.O,r,r,A.aK(r,r,B.Z,r,r,r,r,r,r,r,r,13,r,r,B.b7,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.B(A.a([q,B.a5,A.U(A.x(w,B.A,B.h,B.I),1)],x),B.t,B.h,B.i,0,r)
q=A.aN(d,B.aO,y.w).w
w=new C.b65().$3(B.ko,"Voltar",new C.b62(d))
v=s.r
w=A.a([w,B.a5,A.U(v==null?t:A.aw(t,v,r),1)],x)
B.e.m(w,A.a([B.a5,A.Mm(A.v(B.F,T.Rj,B.m,r,r,r,r,44,r,r,r,r,44),r,new C.b63(s),new C.b64(s),r,D.bTE,"Mais op\xe7\xf5es",y.N)],x))
return A.v(r,A.x(A.a([A.B(w,B.t,B.h,B.i,0,r)],x),B.C,B.h,B.I),B.m,r,r,B.ja,r,r,r,new A.a1(20,q.r.b+20,20,14),r,r,r)},
gaw(d){return this.c}}
C.afP.prototype={
t(d){return B.aa}}
C.AY.prototype={
t(d){var x=null,w=A.aN(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.z:B.u,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.M(E.Pd,A.f(v,x,x,x,x,A.aK(x,x,C.dmI(v),x,x,x,x,x,x,x,x,12,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.f(this.c,x,x,x,x,A.aK(x,x,s?B.u:B.z,x,x,x,x,x,x,x,x,15,x,x,B.bm,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.ec(new A.aW(0,w.a.a*0.78,0,1/0),A.v(x,A.x(o,B.A,B.h,B.I),B.m,x,x,new A.N(r,x,x,new A.ck(G.zx,G.zx,new A.b3(q,q),new A.b3(p,p)),x,x,B.y),x,x,x,new A.a1(14,t,14,10),x,x,x),x)}}
C.asB.prototype={
alG(d){if(!Q.It(this.c.a.a)){d.S(y.q).f.a2(D.c3H)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.m(r,A.a([A.aw(A.v(B.F,K.wH,B.m,t,t,B.fE,t,44,t,t,t,t,44),u.e,t),B.a8],s))
x=A.Y(24)
w=A.aX(B.z,B.K,1.5)
r.push(A.U(A.v(B.b6,A.cz(t,B.ad,!1,t,!0,B.x,t,A.cA(),u.c,t,t,t,t,t,2,A.jk(t,B.aK,t,B.a3,t,t,t,t,!0,B.aK,t,t,t,t,t,t,!1,t,t,t,t,B.aK,t,t,t,t,t,t,t,t,B.lY,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a2,!0,t,!0,t,!1,t,B.aG,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b5W(u,d),t,!1,t,t,!1,t,!0,t,B.ar,t,t,t,t,t,t,t,t,t,t,t,B.dV,!0,B.aA,t,B.b9,t,B.ac1,t,t),B.m,t,t,new A.N(B.u,t,w,x,t,t,B.y),t,48,t,B.ck,t,t,t),1))
r.push(B.a8)
r.push(A.bx(t,!0,t,A.aw(A.v(B.F,D.aGE,B.m,t,t,B.fE,t,44,t,t,t,t,44),new C.b5X(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.ae,t))
v=A.B(r,B.t,B.h,B.i,0,t)
r=A.a([new A.eQ(0,B.cN,B.z.ct(0.12),B.kv,24)],y.E)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.m(x,A.a([A.aB(A.Gf(B.x,new C.b5Y(u),w,t,B.hv,B.bB,new C.b5Z()),34,t),B.af],s))
x.push(v)
return A.v(t,A.bM(!0,new A.M(B.h5,A.x(x,B.C,B.h,B.I),t),t,D.au9,!1),B.m,t,t,new A.N(B.u,t,t,B.nS,r,t,B.y),t,t,t,t,t,t,t)}}
C.TE.prototype={
t(d){var x=null,w=this.c
return A.T4(B.eU,w==null?F.aaM:new A.M(D.avh,A.c3(A.f(w,x,x,x,x,B.kM,x,x),x,x),x),B.c3,B.aN)}}
C.Mp.prototype={
P(){return new C.aik()}}
C.aik.prototype={
ae(){var x,w=this
w.ap()
x=w.a
w.e=x.d
x.c.am(0,w.ga45())},
bl(d){var x,w,v=this
v.bC(d)
x=d.c
if(x!==v.a.c){w=v.ga45()
x.a1(0,w)
v.a.c.am(0,w)}if(!v.d)v.e=v.a.d},
p(){this.a.c.a1(0,this.ga45())
this.a7()},
aZH(){var x,w=this,v=w.a.c.f
if(v.length===0)return
v=B.e.gd4(v).at
v.toString
x=v>300
if(x!==w.d)w.n(new C.cjh(w,x))},
bd7(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aN(x,null,y.w).w
w=this.a
if(x.ax)w.c.h2(0)
else w.c.ii(0,B.e6,U.E_)},
t(d){var x,w,v,u=this,t=null,s=B.l.aa(u.a.d-u.e,0,99),r=y.p,q=A.a([A.is(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.v(B.F,D.aGy,B.m,t,t,D.aiv,t,44,t,t,t,t,44)],r)
if(x){x=A.Y(10)
v=A.aX(B.z,B.K,2)
r.push(A.bZ(t,A.v(B.F,A.f(""+s,t,t,t,t,B.ho,t,t),B.m,t,B.mg,new A.N(B.u,t,v,x,t,t,B.y),t,20,t,P.Eq,t,t,t),t,t,t,-6,-6,t))}q.push(A.bZ(16,A.bx(t,!0,t,A.aw(A.bo(B.al,r,B.m,B.at,t),u.gbd6(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.ae,t),t,t,t,20,t,t))}return A.bo(B.al,q,B.x,B.at,t)}}
C.bw4.prototype={
J(){return"PopupMenuPosition."+this.b}}
C.b3K.prototype={
$1(d){return A.mo(d,null,!0,null,null,y.S,y.z)},
gZI(d){return D.ajx},
aCM(d,e,f,g,h){return this.gZI(this).$3$1(e,f,g,h)}}
C.b3L.prototype={
$3$1(d,e,f,g){return C.dqB(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.aq8.prototype={}
C.Ks.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b6C(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.afO.prototype={}
C.a8A.prototype={}
var z=a.updateTypes(["~()","a1c(L)","QK(L)","E<~>(c)","r<c>()","xf(c)","zi<0^,1^>(0^(){$allTransitiveDependencies!D<ho>?,argument!O?,dependencies!D<ho>?,from!lg?,isAutoDispose!z,name!c?,retry!bB?(u,O)?})<fs<1^>,O?>"])
C.d4A.prototype={
$1(d){var x=null,w=y.p
return new A.M(D.avN,A.x(A.a([A.B(A.a([new C.Q5(B.ie,"Foto","photo",x),new C.Q5(D.aEV,"Ficheiro","file",x),new C.Q5(L.kl,"Sticker","sticker",x),new C.Q5(D.aEO,"GIF","gif",x)],w),B.t,B.a2T,B.i,0,x)],w),B.t,B.h,B.I),x)},
$S:42}
C.d4B.prototype={
$1(d){return D.cx4},
$S:z+1}
C.d4C.prototype={
$1(d){return D.cul},
$S:z+2}
C.bSi.prototype={
$0(){return A.ai(this.b,!1).ai(this.a.e)},
$S:0}
C.cOE.prototype={
$0(){return A.ai(this.a,!1).ai(this.b)},
$S:0}
C.c8t.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c8u.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bi(this.b,y.P),v=A.w(w),w=new A.ae(w,w.gA(w),v.i("ae<X.E>")),u=y.f,v=v.i("X.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.b6(s,new A.S(A.a0(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.a0(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c8v.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c8w.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c8y.prototype={
$2(d,e){var x=null,w=this.a
return A.fJ(!1,x,!0,A.fb(A.Y(10),A.hE(w.e[e].a,x,B.bf,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c8x(w,d,e),x,x,x,x,x,x,x)},
$S:1396}
C.c8x.prototype={
$0(){return A.ai(this.b,!1).ai(this.a.e[this.c].b)},
$S:0}
C.b5T.prototype={
$0(){var x=y.H
return A.ai(this.b,!1).eB(A.nG(new C.b5Q(this.a),null,x),x)},
$S:0}
C.b5Q.prototype={
$1(d){var x=null
return A.jJ(A.ddo(B.aq,x,B.u,x),B.aq,A.c3(I.deM(B.a3,A.ko(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1397}
C.b5S.prototype={
$3(d,e,f){return f==null?e:A.zK(0,180,0,this.a)},
$C:"$3",
$R:3,
$S:1398}
C.b5R.prototype={
$3(d,e,f){var x=null
return A.v(x,D.aGQ,B.m,B.ab,x,x,x,120,x,x,x,x,this.a)},
$S:47}
C.b5U.prototype={
$0(){return A.o_(A.dh(this.a.c,0,null),B.ii,null)},
$S:0}
C.bN7.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bN8.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.av(0)
x=w.y
w.y=null
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yT(x).cQ(new C.bN5(),new C.bN6(),y.H)}},
$S:0}
C.bN5.prototype={
$1(d){},
$S:93}
C.bN6.prototype={
$1(d){},
$S:14}
C.bN9.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.e7(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.y(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.y(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.p(t.h(0,"stop"),!0))w.K(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.S(v,new A.a9(Date.now(),0,!1).di(5e6)))}u.ao1()},
$S:245}
C.bNa.prototype={
$1(d){return this.a.ao1()},
$S:55}
C.bN4.prototype={
$2(d,e){return e.b.eO(this.a)},
$S:1399}
C.bNd.prototype={
$1(d){},
$S:311}
C.bNe.prototype={
$1(d){},
$S:14}
C.bNb.prototype={
$1(d){},
$S:311}
C.bNc.prototype={
$1(d){},
$S:14}
C.dbC.prototype={
$1(d){return B.e.gI(d.split(" "))},
$S:23}
C.daS.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.H)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.f(t.length===0?"Anexo":t,2,B.O,r,r,B.Kq,r,r)
s=u.d
s=s==null?r:A.f(s,r,r,r,r,r,r,r)
p.push(A.k2(!1,B.a3,r,r,!0,r,r,r,!0,r,D.aGx,r,r,r,r,new C.daR(d,u),!1,r,r,r,r,r,s,r,t,r,E.Rf,r))}return A.bM(!0,new A.M(D.avg,A.x(A.a([D.ch9,B.am,D.cii,B.N,new A.cQ(1,B.aU,A.db(p,r,r,r,!1,!0),r)],q),B.A,B.h,B.I),r),r,B.a3,!0)},
$S:32}
C.daR.prototype={
$0(){return A.ai(this.a,!1).ai(this.b)},
$S:0}
C.b65.prototype={
$3(d,e,f){var x=null
return A.lV(A.aw(A.v(B.F,d,B.m,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1400}
C.b62.prototype={
$0(){return A.i0(this.a,!1)},
$S:0}
C.b64.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.H)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b63.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.H)(x),++u){t=x[u].a
r.push(A.bw3(A.f(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bTw)
return r},
$S:81}
C.b5W.prototype={
$1(d){return this.a.alG(this.b)},
$S:3}
C.b5X.prototype={
$0(){return this.a.alG(this.b)},
$S:0}
C.b5Z.prototype={
$2(d,e){return B.a8},
$S:85}
C.b5Y.prototype={
$2(d,e){var x=null,w=this.a,v=A.Y(17),u=A.aX(B.z,B.K,1.5)
return A.aw(A.v(B.F,A.f(w.w[e],x,x,x,x,B.di,x,x),B.m,x,x,new A.N(B.u,x,u,v,x,x,B.y),x,34,x,B.ca,x,x,x),new C.b5V(w,e),x)},
$S:138}
C.b5V.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.cjh.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b6C.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("Ks.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.ahq.prototype,"gaZE","JA",3)
w(C,"e81","dUW",5)
v(C.xf.prototype,"gik","d2",4)
var t
v(t=C.aik.prototype,"ga45","aZH",0)
v(t,"gbd6","bd7",0)
u(C,"e70",1,function(){return{$allTransitiveDependencies:B.cZ,argument:B.cZ,dependencies:B.cZ,from:B.cZ,isAutoDispose:B.cZ,name:B.cZ,retry:B.cZ}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["brd",function(d,e,f,g,h,i,j,k){return C.brd(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.brd(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.brd(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.O,[C.Kn,C.CE,C.b3K,C.b3L,C.aq8])
w(A.bt,[C.d4A,C.d4B,C.d4C,C.b5Q,C.b5S,C.b5R,C.bN7,C.bN5,C.bN6,C.bN9,C.bNa,C.bNd,C.bNe,C.bNb,C.bNc,C.dbC,C.daS,C.b65,C.b64,C.b63,C.b5W])
w(A.F,[C.Q5,C.a1c,C.TD,C.asC,C.afP,C.AY,C.asB,C.TE])
w(A.bN,[C.bSi,C.cOE,C.c8t,C.c8u,C.c8v,C.c8w,C.c8x,C.b5T,C.b5U,C.bN8,C.daR,C.b62,C.b5X,C.b5V,C.cjh,C.b6C])
w(A.J,[C.QK,C.Mp])
w(A.a_,[C.ahq,C.aik])
w(A.cj,[C.c8y,C.bN4,C.b5Z,C.b5Y])
v(C.xf,A.fs)
v(C.bw4,A.fk)
v(C.afO,A.lg)
v(C.Ks,C.afO)
v(C.a8A,C.Ks)
x(C.afO,C.aq8)})()
A.bw(b.typeUniverse,JSON.parse('{"a1c":{"F":[],"e":[],"h":[]},"QK":{"J":[],"e":[],"h":[]},"Q5":{"F":[],"e":[],"h":[]},"ahq":{"a_":["QK"]},"TD":{"F":[],"e":[],"h":[]},"xf":{"fs":["r<c>"]},"asC":{"F":[],"e":[],"h":[]},"afP":{"F":[],"e":[],"h":[]},"Mp":{"J":[],"e":[],"h":[]},"AY":{"F":[],"e":[],"h":[]},"asB":{"F":[],"e":[],"h":[]},"TE":{"F":[],"e":[],"h":[]},"aik":{"a_":["Mp"]},"Ks":{"lg":[],"ho":[],"IR":[],"mq":[]},"a8A":{"Ks":["1","2","2","3","2","zi<1,2>"],"lg":[],"ho":[],"IR":[],"mq":[],"Ks.0":"1"}}'))
A.a1u(b.typeUniverse,JSON.parse('{"aq8":5,"afO":6}'))
var y=(function rtii(){var x=A.A
return{D:x("cJ"),V:x("cl"),E:x("q<eQ>"),X:x("q<qt<c>>"),L:x("q<+(c,c)>"),s:x("q<c>"),p:x("q<e>"),j:x("r<@>"),P:x("a2<c,@>"),f:x("a2<@,@>"),w:x("dz"),S:x("fs<@>"),F:x("+(c,a9)"),C:x("CE"),N:x("c"),q:x("dj"),z:x("@"),r:x("u"),B:x("Kn?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.chK=new A.C("Powered by GIPHY",null,H.Ko,null,null,null,null,null,null,null)
D.afv=new A.d3(B.e_,null,null,D.chK,null)
D.aiv=new A.N(B.z,null,null,null,B.ik,null,B.ap)
D.MH=new C.b3K()
D.ajx=new C.b3L()
D.au9=new A.a1(0,0,0,24)
D.auJ=new A.a1(12,10,14,10)
D.avd=new A.a1(16,16,16,12)
D.avf=new A.a1(16,16,16,24)
D.avg=new A.a1(16,16,16,8)
D.avh=new A.a1(16,2,16,8)
D.avN=new A.a1(20,18,20,24)
D.awP=new A.a1(8,12,8,12)
D.aEO=new A.b7(57404,"HeroiconsSolid",null,!1)
D.aEV=new A.b7(57436,"HeroiconsSolid",null,!1)
D.aGx=new A.b_(B.fl,null,B.Z,null,null,null)
D.aEE=new A.b7(57347,"HeroiconsSolid",null,!1)
D.aGy=new A.b_(D.aEE,20,B.u,null,null,null)
D.aGE=new A.b_(B.mP,20,B.u,null,null,null)
D.aGQ=new A.b_(B.ie,null,B.Z,null,null,null)
D.Ro=new A.b_(B.ic,18,B.P,null,"Verificado",null)
D.aFu=new A.b_(B.wD,null,null,null,null,null)
D.aIe=new A.dL(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aFu,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bAo=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bCU=x([],A.A("q<dum>"))
D.bD_=x([],A.A("q<+(c,~())>"))
D.ap3=new A.a6(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.H)
D.apL=new A.a6(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.H)
D.aqF=new A.a6(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.H)
D.apq=new A.a6(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.H)
D.bHg=x([D.ap3,B.e5,D.apL,D.aqF,D.apq],A.A("q<a6>"))
D.bTw=new A.k4("report",!0,S.ad7,null,A.A("k4<c>"))
D.bTE=new C.bw4(1,"under")
D.ctm=new C.afP(null)
D.bTH=new A.er(null,0,0,null,null,null,D.ctm,null)
D.c2j=new N.CS(12,3,null)
D.c2I=new A.CV(3,6,6,1,null)
D.chr=new A.C("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.c3H=new A.bL(D.chr,null,null,null,null,null,null,null,null,null,null,null,null,B.X,!1,null,null,null,B.x,null)
D.cjm=new A.C("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.c3N=new A.bL(D.cjm,null,null,null,null,null,null,null,null,null,null,null,null,B.X,!1,null,null,null,B.x,null)
D.cg4=new A.C("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.c4f=new A.bL(D.cg4,null,null,null,null,null,null,null,null,null,null,null,null,B.X,!1,null,null,null,B.x,null)
D.ce2=new A.C("Stickers",null,B.S,null,null,null,null,null,null,null)
D.ch9=new A.C("Que mensagem queres denunciar?",null,B.hn,null,null,null,null,null,null,null)
D.cii=new A.C("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.J,null,null,null,null,null,null,null)
D.cul=new C.QK(null)
D.cx4=new C.a1c(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"emW","Ep",()=>D.MH.aCM(0,C.e81(),A.A("xf"),A.A("r<c>"),y.N))})()};
(a=>{a["erbFv3eR04UDLVHRSUuAjdKZu7s="]=a.current})($__dart_deferred_initializers__);