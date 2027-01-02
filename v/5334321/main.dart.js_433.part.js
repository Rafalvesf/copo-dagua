((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,Q,C={
dMH(){var x,w=$.Id(),v=J.nP(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aP(B.j.hJ(w.ol(256),16),2,"0")
return B.e.hm(v)},
aW9(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aW9=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.Q()
q=r.b
q===$&&A.b()
q=q.gbr().e.a
u=(q==null?null:q.r).a
t=B.f.u(e,".")?B.e.ga6(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dMH()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.S("chat-attachments")
x=3
return A.d(q.yt(s,d,new A.pr("3600",!1,f)),$async$aW9)
case 3:r=r.b.ay
r===$&&A.b()
v=r.S("chat-attachments").yK(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aW9,w)},
dia(d){var x,w=B.e.ga6(d.split(".")).toLowerCase()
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
rN(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$rN=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bO(null,new C.cRt(),!1,d,!0,!1,null,l),$async$rN)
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
return A.d(new A.md().aCB(85,2048,B.fs),$async$rN)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.jN(),$async$rN)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fi(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aW9(t,s,C.dia(s)),$async$rN)
case 12:v=new j.IO(f,r,s)
x=1
break
case 7:x=13
return A.d($.dmS().y9(D.bAk,null,null),$async$rN)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.jN(),$async$rN)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a3(D.c0g)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.bS(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbvv(p))
if(B.f.fi(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aW9(t,l,C.dia(l)),$async$rN)
case 15:v=new j.IO(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bO(null,new C.cRu(),!1,d,!0,!1,null,l),$async$rN)
case 16:n=f
v=n==null?null:new C.IO("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bO(null,new C.cRv(),!1,d,!0,!0,null,l),$async$rN)
case 17:m=f
v=m==null?null:new C.IO(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rN,w)},
IO:function IO(d,e,f){this.a=d
this.b=e
this.c=f},
cRt:function cRt(){},
cRu:function cRu(){},
cRv:function cRv(){},
Oo:function Oo(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bLq:function bLq(d,e){this.a=d
this.b=e},
ZZ:function ZZ(d){this.a=d},
cBX:function cBX(d,e){this.a=d
this.b=e},
P0:function P0(d){this.a=d},
aeB:function aeB(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c0w:function c0w(d){this.a=d},
c0x:function c0x(d,e){this.a=d
this.b=e},
c0y:function c0y(d){this.a=d},
c0z:function c0z(d){this.a=d},
c0B:function c0B(d){this.a=d},
c0A:function c0A(d,e,f){this.a=d
this.b=e
this.c=f},
RJ:function RJ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b0Y:function b0Y(d,e){this.a=d
this.b=e},
b0V:function b0V(d){this.a=d},
b0X:function b0X(d){this.a=d},
b0W:function b0W(d){this.a=d},
b0Z:function b0Z(d){this.a=d},
dEJ(d){return new C.w9(d,A.F(y.N,y.F),new A.aa(A.ji(0,0),0,!1))},
d4H(d){var x,w=J.a7(d)
if(w.gY(d))return null
x=w.dr(d,new C.cY8(),y.N).by(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
w9:function w9(d,e,f){var _=this
_.x=d
_.y=null
_.z=e
_.Q=null
_.as=f
_.b=null},
bGh:function bGh(){},
bGi:function bGi(d){this.a=d},
bGf:function bGf(){},
bGg:function bGg(){},
bGj:function bGj(d,e){this.a=d
this.b=e},
bGk:function bGk(d){this.a=d},
bGe:function bGe(d){this.a=d},
bGn:function bGn(){},
bGo:function bGo(){},
bGl:function bGl(){},
bGm:function bGm(){},
cY8:function cY8(){},
a06(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a06=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a3(D.c0E)
x=1
break}x=3
return A.d(A.bO(null,new C.cXq(A.cY(h,0,A.dy(12,"count",y.r),A.a8(h).c).by(0)),!1,d,!0,!0,null,y.C),$async$a06)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.wD(d,e,f,u.c,u.d,g,t),$async$a06)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a06,w)},
Bn:function Bn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cXq:function cXq(d){this.a=d},
cXp:function cXp(d,e){this.a=d
this.b=e},
d_5(d,e,f,g,h,i,j,k,l){return new C.ap3(g,d,k,h,i,e,j,l,f,null)},
ap3:function ap3(d,e,f,g,h,i,j,k,l,m){var _=this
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
b1a:function b1a(){},
b17:function b17(d){this.a=d},
b19:function b19(d){this.a=d},
b18:function b18(d){this.a=d},
cKm(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.ag)
v=new A.b6(16,16)
u=d[x]
w.push(new A.bx(1,B.al,A.y(t,A.w(A.a([A.h(u.a,1,B.P,t,t,B.c6,t,t),B.aJ,A.h(u.b,t,t,t,t,B.bp,B.a4,t)],s),B.u,B.h,B.k),B.q,t,t,new A.S(B.ak,t,t,new A.cy(v,v,v,v),t,t,B.z),t,t,t,D.av2,t,t,t),t))
B.e.n(r,w)}return A.H(r,B.u,B.h,B.k,0,t)},
alI(d,e,f){var x,w=null
if(f){x=A.h0(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.af,B.ba,w,w,B.cX,w)
x=new A.ao(A.hc(A.h(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.c8(B.W,w,w,B.t,w,w,B.af,w,w,B.cX)
x=new A.ao(A.bB(A.h(d,w,w,w,w,w,w,w),e,x),w)}return A.aA(x,52,w)},
d3E(d,e,f,g){var x=null,w=y.p,v=A.a([new A.cR(1,B.aU,A.h(d,x,x,x,x,B.c6,B.a4,x),x)],w)
if(g)B.e.n(v,A.a([B.dI,D.PP],w))
v=A.a([new A.ce(d,76,e,!1,!0,x),B.aC,A.H(v,B.u,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aJ,A.h(f,x,x,x,x,B.K,B.a4,x)],w))
return A.bH(B.ar,A.a([new A.N(B.iY,A.cc(A.w(v,B.u,B.h,B.k),x,x),x),D.bQB],w),B.x,B.ay,x)},
cK3(d,e){var x,w,v=null,u=A.aP(d,B.dn,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.Z)
w.push(e[x])
B.e.n(s,w)}return A.bG(!0,new A.e8(new A.aT(0,1/0,0,u.a.b*0.9),A.dV(A.w(s,B.E,B.h,B.k),B.x,v,B.ap,v,B.av),v),v,B.a0,!1)},
ad2:function ad2(d){this.a=d},
d7y(d){var x,w,v,u
for(x=new A.cf(d),w=y.E,x=new A.af(x,x.gA(0),w.i("af<U.E>")),w=w.i("U.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bED[B.j.aC(v,5)]},
d_4(d,e,f,g,h,i,j){return new C.ap2(d,i,f,e,g,j,h,null)},
zM:function zM(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ap2:function ap2(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b10:function b10(d,e){this.a=d
this.b=e},
b11:function b11(d,e){this.a=d
this.b=e},
b13:function b13(){},
b12:function b12(d){this.a=d},
b1_:function b1_(d,e){this.a=d
this.b=e},
RK:function RK(d,e){this.c=d
this.a=e},
KL:function KL(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
afn:function afn(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
caj:function caj(d,e){this.a=d
this.b=e},
bq1:function bq1(d,e){this.a=d
this.b=e},
aZQ:function aZQ(){},
aZR:function aZR(){},
amE:function amE(){},
IT:function IT(){},
b1G:function b1G(d,e){this.a=d
this.b=e},
ad1:function ad1(){},
dbj(d,e,f,g,h,i,j,k){return new C.a63(A.dQE(C.dRo(),i,j),d,g,h,e,A.am7(e),f,i.i("@<0>").b9(j).b9(k).i("a63<1,2,3>"))},
bkM(d,e,f,g,h,i,j,k,l,m){return new A.y3(d,h,f,j,k,g,e,i,l.i("@<0>").b9(m).i("y3<1,2>"))},
a63:function a63(d,e,f,g,h,i,j,k){var _=this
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
G=c[378]
H=c[179]
I=c[246]
K=c[153]
E=c[218]
L=c[169]
M=c[168]
N=c[256]
O=c[242]
P=c[154]
Q=c[420]
C=a.updateHolder(c[118],C)
D=c[211]
R=c[374]
S=c[389]
F=c[209]
T=c[395]
C.IO.prototype={
gaq(d){return this.c}}
C.Oo.prototype={
t(d){var x=null,w=A.a5(18),v=A.a5(18)
return A.fy(!1,w,!0,new A.N(B.hg,A.w(A.a([A.y(x,A.b1(this.c,$.aC,x,x,26),B.q,x,x,new A.S(B.ak,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aC,A.h(this.d,x,x,x,x,B.i5,x,x)],y.p),B.u,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bLq(this,d),x,x,x,x,x,x,x)}}
C.ZZ.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bxX[x]
v=new A.b6(14,14)
s.push(A.fy(!1,new A.cy(v,v,v,v),!0,new A.N(B.nW,A.atw(w,B.jJ,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cBX(d,w),u,u,u,u,u,u,u))}return new A.N(D.atn,A.w(A.a([D.c9Y,B.V,A.Tf(1,s,4,8,8,u,B.e6,!0)],t),B.G,B.h,B.I),u)}}
C.P0.prototype={
P(){return new C.aeB(new A.aJ(B.at,$.ab()),D.iu)}}
C.aeB.prototype={
af(){this.ar()
this.Ir("")},
m(){var x=this.d
x.a_$=$.ab()
x.X$=0
this.a9()},
Ir(d){return this.biN(d)},
biN(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$Ir=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c0w(s))
v=3
m=B.f.B(d)
l=m.length===0
r=l?"trending":"search"
k=A.p(r)
q=A.F(y.N,y.z)
J.b4(q,"api_key","hesiTgROn0yX7ND3qxoBYcYGpMAouZKa")
J.b4(q,"limit","24")
J.b4(q,"rating","pg")
l=!l
if(l)J.b4(q,"q",m)
if(l)J.b4(q,"lang","pt")
p=A.akf("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aWD(p,null),$async$Ir)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bl.iJ(0,A.jg(A.jd(q.e)).bL(0,q.w),null)),"data"))
s.p(new C.c0x(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c0y(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c0z(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Ir,w)},
t(d){var x=this,w=null,v=A.aP(d,w,y.w).w,u=A.cx(w,B.a7,!1,w,!0,B.x,w,A.cA(),x.d,w,w,w,w,w,2,D.aGb,B.a2,!0,w,!0,w,!1,w,B.aE,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaV7(),w,!1,w,w,!1,w,!0,w,B.ap,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.az,w,B.b9,w,B.te,w,w),t=x.r
if(t!=null)t=A.cc(A.h(t,w,w,w,w,B.n0,B.a4,w),w,w)
else t=x.f?D.bZQ:M.baW(D.c_d,new C.c0B(x),x.e.length,w,w,!1)
return A.aA(new A.N(D.atl,A.w(A.a([u,B.ad,A.Z(t,1),B.aC,D.adJ],y.p),B.G,B.h,B.k),w),v.a.b*0.62,w)}}
C.RJ.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aP(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b1(s.c,"asset:"))return A.atw(B.f.bE(s.c,6),B.jJ,120,120)
if(p==="image"||p==="gif")return A.d4(r,A.iz(A.a5(16),new A.e8(new A.aT(0,q,0,320),A.hD(s.c,new C.b0W(q),B.bj,r,new C.b0X(q),r,r),r)),B.a2,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b0Y(s,d),r,r,r,r,r,r,!1,B.aZ)
p=A.a5(16)
x=s.f
w=x?$.aC:B.ak
v=A.a5(16)
u=A.b1(Q.Pg,x?B.t:$.aC,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.h(t,2,B.P,r,r,A.aL(r,r,x?B.t:B.y,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fy(!1,p,!0,A.y(r,A.H(A.a([u,B.aa,new A.cR(1,B.aU,t,r),B.b7,A.b1(B.vD,x?B.t:B.a_,r,r,18)],y.p),B.u,B.h,B.I,0,r),B.q,r,new A.aT(0,q,0,1/0),new A.S(w,r,r,v,r,r,B.z),r,r,r,D.asS,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b0Z(s),r,r,r,r,r,r,r)},
gaq(d){return this.e}}
C.w9.prototype={
cS(){var x=this,w=y.T,v=A.eS(x).F(A.cL($.bf(),new C.bGh(),y.D,w),w)
A.eS(x).Oo(new C.bGi(x))
if(v==null)return B.a7
w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.MA(0,"typing:"+x.x,B.yG).bAq(new C.bGj(x,v),"typing")
w.Qh(0)
x.y=w
x.Q=A.q4(B.hL,new C.bGk(x))
return B.a7},
alb(){var x,w=this,v=w.z
v.e7(v,new C.bGe(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c5(v,v.r,v.e,A.u(v).i("c5<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aR(w.ga2(0))||!B.e.e3(x,J.dsf(w.ga2(0))))w.sa2(0,x)},
adz(d){var x,w=this,v=w.y,u=A.eS(w).Z(0,$.bf(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.c9(w.as).a<2e6)return
w.as=x
v.afc(0,"typing",A.R(["id",t,"name",d],y.N,y.z),B.Hg).cI(new C.bGn(),new C.bGo(),y.H)},
d_(d){var x=this.y,w=A.eS(this).Z(0,$.bf(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.ji(0,0),0,!1)
x.afc(0,"typing",A.R(["id",v,"stop",!0],y.N,y.z),B.Hg).cI(new C.bGl(),new C.bGm(),y.H)}}
C.Bn.prototype={}
C.ap3.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.ce(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.cR(1,B.aU,A.h(s.c,1,B.P,r,r,B.a3,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.dI,D.PP],x))
w=A.a([A.H(w,B.u,B.h,B.k,0,r)],x)
v=s.y
if(v!=null){u=A.a5(999)
w.push(new A.N(B.qy,A.y(r,A.h(v,1,r,r,r,B.jv,r,r),B.q,r,r,new A.S(B.dF,r,r,u,r,r,B.z),r,r,r,B.Di,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.h(v,1,B.P,r,r,A.aL(r,r,B.a_,r,r,r,r,r,r,r,r,13,r,r,B.b6,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.H(A.a([q,B.ae,A.Z(A.w(w,B.G,B.h,B.I),1)],x),B.u,B.h,B.k,0,r)
q=A.a([new A.eZ(0,B.cP,B.y.cg(0.06),B.a20,14)],y.V)
w=A.aP(d,B.b3,y.w).w
v=new C.b1a().$3(B.qN,"Voltar",new C.b17(d))
u=s.r
v=A.a([v,B.ae,A.Z(u==null?t:A.aF(t,u,r),1)],x)
B.e.n(v,A.a([B.ae,A.KI(A.y(B.H,S.PK,B.q,r,r,r,r,44,r,r,r,r,44),r,new C.b18(s),new C.b19(s),r,D.bQx,"Mais op\xe7\xf5es",y.N)],x))
return A.y(r,A.w(A.a([A.H(v,B.u,B.h,B.k,0,r)],x),B.E,B.h,B.I),B.q,r,r,new A.S(B.t,r,r,B.tY,q,r,B.z),r,r,r,new A.X(20,w.r.b+20,20,14),r,r,r)},
gaq(d){return this.c}}
C.ad2.prototype={
t(d){return B.a8}}
C.zM.prototype={
t(d){var x=null,w=A.aP(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.N(E.ND,A.h(v,x,x,x,x,A.aL(x,x,C.d7y(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.h(this.c,x,x,x,x,A.aL(x,x,s?B.t:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bn,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.e8(new A.aT(0,w.a.a*0.78,0,1/0),A.y(x,A.w(o,B.G,B.h,B.I),B.q,x,x,new A.S(r,x,x,new A.cy(F.yy,F.yy,new A.b6(q,q),new A.b6(p,p)),x,x,B.z),x,x,x,new A.X(14,t,14,10),x,x,x),x)}}
C.ap2.prototype={
aiX(d){if(!P.H1(this.c.a.a)){d.O(y.q).f.a3(D.c0b)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.aF(A.y(B.H,I.vM,B.q,t,t,B.fj,t,44,t,t,t,t,44),u.e,t),B.aa],s))
x=A.a5(24)
w=A.b_(B.y,1.5)
r.push(A.Z(A.y(B.bk,A.cx(t,B.a7,!1,t,!0,B.x,t,A.cA(),u.c,t,t,t,t,t,2,A.jm(t,B.aN,t,B.a0,t,t,t,t,!0,B.aN,t,t,t,t,t,t,!1,t,t,t,t,B.aN,t,t,t,t,t,t,t,t,B.lr,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a2,!0,t,!0,t,!1,t,B.aE,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b10(u,d),t,!1,t,t,!1,t,!0,t,B.ap,t,t,t,t,t,t,t,t,t,t,t,B.dJ,!0,B.az,t,B.b9,t,B.aai,t,t),B.q,t,t,new A.S(B.t,t,w,x,t,t,B.z),t,48,t,B.cd,t,t,t),1))
r.push(B.aa)
r.push(A.bq(t,!0,t,A.aF(A.y(B.H,D.aEE,B.q,t,t,B.fj,t,44,t,t,t,t,44),new C.b11(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a9,t))
v=A.H(r,B.u,B.h,B.k,0,t)
r=A.a([new A.eZ(0,B.cP,B.y.cg(0.12),B.l9,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aA(A.L0(B.x,new C.b12(u),w,t,B.ic,B.bK,new C.b13()),34,t),B.ad],s))
x.push(v)
return A.y(t,A.bG(!0,new A.N(B.fI,A.w(x,B.E,B.h,B.I),t),t,D.asm,!1),B.q,t,t,new A.S(B.t,t,t,B.pN,r,t,B.z),t,t,t,t,t,t,t)}}
C.RK.prototype={
t(d){var x=null,w=this.c
return A.anH(B.fg,w==null?D.bZe:new A.N(D.atp,A.cc(A.h(w,x,x,x,x,B.km,x,x),x,x),x),B.c4,B.aS)}}
C.KL.prototype={
P(){return new C.afn()}}
C.afn.prototype={
af(){var x,w=this
w.ar()
x=w.a
w.e=x.d
x.c.al(0,w.ga20())},
bj(d){var x,w,v=this
v.bC(d)
x=d.c
if(x!==v.a.c){w=v.ga20()
x.a1(0,w)
v.a.c.al(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.a1(0,this.ga20())
this.a9()},
aVa(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbz(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.caj(w,x))},
b7R(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aP(x,null,y.w).w
w=this.a
if(x.ax)w.c.fV(0)
else w.c.hQ(0,B.em,T.CV)},
t(d){var x,w,v,u=this,t=null,s=B.j.ag(u.a.d-u.e,0,99),r=y.p,q=A.a([A.iI(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.y(B.H,D.aEy,B.q,t,t,D.agC,t,44,t,t,t,t,44)],r)
if(x){x=A.a5(10)
v=A.b_(B.y,2)
r.push(A.c9(t,A.y(B.H,A.h(""+s,t,t,t,t,B.i5,t,t),B.q,t,B.kz,new A.S(B.t,t,v,x,t,t,B.z),t,20,t,O.Df,t,t,t),t,t,t,-6,-6,t))}q.push(A.c9(16,A.bq(t,!0,t,A.aF(A.bH(B.ar,r,B.q,B.ay,t),u.gb7Q(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a9,t),t,t,t,20,t,t))}return A.bH(B.ar,q,B.x,B.ay,t)}}
C.bq1.prototype={
J(){return"PopupMenuPosition."+this.b}}
C.aZQ.prototype={
$1(d){return A.lR(d,null,!0,null,null,y.S,y.z)},
gXN(d){return D.aht},
azm(d,e,f,g,h){return this.gXN(this).$3$1(e,f,g,h)}}
C.aZR.prototype={
$3$1(d,e,f,g){return C.dbj(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.amE.prototype={}
C.IT.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b1G(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.ad1.prototype={}
C.a63.prototype={}
var z=a.updateTypes(["~()","ZZ(M)","P0(M)","E<~>(c)","t<c>()","w9(c)","y3<0^,1^>(0^(){$allTransitiveDependencies!z<he>?,argument!P?,dependencies!z<he>?,from!kR?,isAutoDispose!B,name!c?,retry!bw?(v,P)?})<fi<1^>,P?>"])
C.cRt.prototype={
$1(d){var x=null,w=y.p
return new A.N(D.atY,A.w(A.a([A.H(A.a([new C.Oo(B.hR,"Foto","photo",x),new C.Oo(D.aD0,"Ficheiro","file",x),new C.Oo(N.jZ,"Sticker","sticker",x),new C.Oo(D.aCT,"GIF","gif",x)],w),B.u,B.a1a,B.k,0,x)],w),B.u,B.h,B.I),x)},
$S:59}
C.cRu.prototype={
$1(d){return D.crF},
$S:z+1}
C.cRv.prototype={
$1(d){return D.coZ},
$S:z+2}
C.bLq.prototype={
$0(){return A.an(this.b,!1).an(this.a.e)},
$S:0}
C.cBX.prototype={
$0(){return A.an(this.a,!1).an(this.b)},
$S:0}
C.c0w.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c0x.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bg(this.b,y.P),v=A.u(w),w=new A.af(w,w.gA(w),v.i("af<U.E>")),u=y.f,v=v.i("U.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bc(s,new A.T(A.Y(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.Y(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c0y.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c0z.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c0B.prototype={
$2(d,e){var x=null,w=this.a
return A.fy(!1,x,!0,A.iz(A.a5(10),A.hD(w.e[e].a,x,B.bj,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c0A(w,d,e),x,x,x,x,x,x,x)},
$S:1354}
C.c0A.prototype={
$0(){return A.an(this.b,!1).an(this.a.e[this.c].b)},
$S:0}
C.b0Y.prototype={
$0(){var x=y.H
return A.an(this.b,!1).fa(A.tA(new C.b0V(this.a),null,x),x)},
$S:0}
C.b0V.prototype={
$1(d){var x=null
return A.kw(A.cZO(B.ao,x,B.t,x),B.ao,A.cc(H.d03(B.a0,A.mc(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1355}
C.b0X.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1356}
C.b0W.prototype={
$3(d,e,f){var x=null
return A.y(x,D.aEO,B.q,B.ak,x,x,x,120,x,x,x,x,this.a)},
$S:46}
C.b0Z.prototype={
$0(){return A.rM(A.dr(this.a.c,0,null),B.l_,null)},
$S:0}
C.bGh.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bGi.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aL(0)
x=w.y
w.y=null
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yg(x).cI(new C.bGf(),new C.bGg(),y.H)}},
$S:0}
C.bGf.prototype={
$1(d){},
$S:113}
C.bGg.prototype={
$1(d){},
$S:14}
C.bGj.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.e_(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.x(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.x(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.M(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.T(v,new A.aa(Date.now(),0,!1).dO(5e6)))}u.alb()},
$S:235}
C.bGk.prototype={
$1(d){return this.a.alb()},
$S:55}
C.bGe.prototype={
$2(d,e){return e.b.eU(this.a)},
$S:1357}
C.bGn.prototype={
$1(d){},
$S:243}
C.bGo.prototype={
$1(d){},
$S:14}
C.bGl.prototype={
$1(d){},
$S:243}
C.bGm.prototype={
$1(d){},
$S:14}
C.cY8.prototype={
$1(d){return B.e.gI(d.split(" "))},
$S:22}
C.cXq.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.h(t.length===0?"Anexo":t,2,B.P,r,r,B.IY,r,r)
s=u.d
s=s==null?r:A.h(s,r,r,r,r,r,r,r)
p.push(A.jL(!1,B.a0,r,r,!0,r,r,r,!0,r,D.aEx,r,r,r,r,new C.cXp(d,u),!1,r,r,r,r,r,s,r,t,r,E.PG,r))}return A.bG(!0,new A.N(D.ato,A.w(A.a([D.ccI,B.aw,D.cdM,B.M,new A.cR(1,B.aU,A.db(p,r,r,r,!1,!0),r)],q),B.G,B.h,B.I),r),r,B.a0,!0)},
$S:30}
C.cXp.prototype={
$0(){return A.an(this.a,!1).an(this.b)},
$S:0}
C.b1a.prototype={
$3(d,e,f){var x=null
return A.l1(A.aF(A.y(B.H,d,B.q,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1358}
C.b17.prototype={
$0(){return A.i5(this.a,!1)},
$S:0}
C.b19.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b18.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u].a
r.push(A.bq0(A.h(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bQp)
return r},
$S:65}
C.b10.prototype={
$1(d){return this.a.aiX(this.b)},
$S:3}
C.b11.prototype={
$0(){return this.a.aiX(this.b)},
$S:0}
C.b13.prototype={
$2(d,e){return B.aa},
$S:91}
C.b12.prototype={
$2(d,e){var x=null,w=this.a,v=A.a5(17),u=A.b_(B.y,1.5)
return A.aF(A.y(B.H,A.h(w.w[e],x,x,x,x,B.dA,x,x),B.q,x,x,new A.S(B.t,x,u,v,x,x,B.z),x,34,x,B.co,x,x,x),new C.b1_(w,e),x)},
$S:166}
C.b1_.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.caj.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b1G.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("IT.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.aeB.prototype,"gaV7","Ir",3)
w(C,"dSm","dEJ",5)
v(C.w9.prototype,"gia","cS",4)
var t
v(t=C.afn.prototype,"ga20","aVa",0)
v(t,"gb7Q","b7R",0)
u(C,"dRo",1,function(){return{$allTransitiveDependencies:B.cI,argument:B.cI,dependencies:B.cI,from:B.cI,isAutoDispose:B.cI,name:B.cI,retry:B.cI}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bkM",function(d,e,f,g,h,i,j,k){return C.bkM(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bkM(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bkM(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.P,[C.IO,C.Bn,C.aZQ,C.aZR,C.amE])
w(A.bF,[C.cRt,C.cRu,C.cRv,C.b0V,C.b0X,C.b0W,C.bGh,C.bGf,C.bGg,C.bGj,C.bGk,C.bGn,C.bGo,C.bGl,C.bGm,C.cY8,C.cXq,C.b1a,C.b19,C.b18,C.b10])
w(A.G,[C.Oo,C.ZZ,C.RJ,C.ap3,C.ad2,C.zM,C.ap2,C.RK])
w(A.bU,[C.bLq,C.cBX,C.c0w,C.c0x,C.c0y,C.c0z,C.c0A,C.b0Y,C.b0Z,C.bGi,C.cXp,C.b17,C.b11,C.b1_,C.caj,C.b1G])
w(A.J,[C.P0,C.KL])
w(A.a1,[C.aeB,C.afn])
w(A.cN,[C.c0B,C.bGe,C.b13,C.b12])
v(C.w9,A.fi)
v(C.bq1,A.fu)
v(C.ad1,A.kR)
v(C.IT,C.ad1)
v(C.a63,C.IT)
x(C.ad1,C.amE)})()
A.bI(b.typeUniverse,JSON.parse('{"ZZ":{"G":[],"e":[],"f":[]},"P0":{"J":[],"e":[],"f":[]},"Oo":{"G":[],"e":[],"f":[]},"aeB":{"a1":["P0"]},"RJ":{"G":[],"e":[],"f":[]},"w9":{"fi":["t<c>"]},"ap3":{"G":[],"e":[],"f":[]},"ad2":{"G":[],"e":[],"f":[]},"KL":{"J":[],"e":[],"f":[]},"zM":{"G":[],"e":[],"f":[]},"ap2":{"G":[],"e":[],"f":[]},"RK":{"G":[],"e":[],"f":[]},"afn":{"a1":["KL"]},"IT":{"kR":[],"he":[],"Ho":[],"lU":[]},"a63":{"IT":["1","2","2","3","2","y3<1,2>"],"kR":[],"he":[],"Ho":[],"lU":[],"IT.0":"1"}}'))
A.ak6(b.typeUniverse,JSON.parse('{"amE":5,"ad1":6}'))
var y=(function rtii(){var x=A.C
return{D:x("cH"),E:x("cf"),V:x("r<eZ>"),X:x("r<pL<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dM"),S:x("fi<@>"),F:x("+(c,aa)"),C:x("Bn"),N:x("c"),q:x("dm"),z:x("@"),r:x("v"),B:x("IO?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cdh=new A.D("Powered by GIPHY",null,G.IW,null,null,null,null,null,null,null)
D.adJ=new A.dh(B.e7,null,null,D.cdh,null)
D.agC=new A.S(B.y,null,null,null,B.ja,null,B.aq)
D.L6=new C.aZQ()
D.aht=new C.aZR()
D.asm=new A.X(0,0,0,24)
D.asS=new A.X(12,10,14,10)
D.atl=new A.X(16,16,16,12)
D.atn=new A.X(16,16,16,24)
D.ato=new A.X(16,16,16,8)
D.atp=new A.X(16,2,16,8)
D.atY=new A.X(20,18,20,24)
D.av2=new A.X(8,12,8,12)
D.aCT=new A.b3(57404,"HeroiconsSolid",null,!1)
D.aD0=new A.b3(57436,"HeroiconsSolid",null,!1)
D.aEx=new A.aZ(B.er,null,B.a_,null,null,null)
D.aCJ=new A.b3(57347,"HeroiconsSolid",null,!1)
D.aEy=new A.aZ(D.aCJ,20,B.t,null,null,null)
D.aEE=new A.aZ(B.ml,20,B.t,null,null,null)
D.aEO=new A.aZ(B.hR,null,B.a_,null,null,null)
D.PP=new A.aZ(B.hP,18,B.W,null,"Verificado",null)
D.aDy=new A.aZ(B.vH,null,null,null,null,null)
D.aGb=new A.dL(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aDy,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bxX=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bAk=x([],A.C("r<df2>"))
D.bAo=x([],A.C("r<+(c,~())>"))
D.iu=x([],y.L)
D.amY=new A.a_(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.B)
D.anM=new A.a_(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.B)
D.aoQ=new A.a_(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.B)
D.ano=new A.a_(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.B)
D.bED=x([D.amY,B.dR,D.anM,D.aoQ,D.ano],A.C("r<a_>"))
D.bQp=new A.jO("report",!0,R.abs,null,A.C("jO<c>"))
D.bQx=new C.bq1(1,"under")
D.co3=new C.ad2(null)
D.bQB=new A.ez(null,0,0,null,null,null,D.co3,null)
D.bZe=new A.bK(1/0,null,null,null)
D.bZQ=new L.BE(12,3,null)
D.c_d=new A.BH(3,6,6,1,null)
D.cd_=new A.D("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.c0b=new A.bL(D.cd_,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.ceI=new A.D("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.c0g=new A.bL(D.ceI,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.cbI=new A.D("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.c0E=new A.bL(D.cbI,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c9Y=new A.D("Stickers",null,B.a3,null,null,null,null,null,null,null)
D.ccI=new A.D("Que mensagem queres denunciar?",null,B.fZ,null,null,null,null,null,null,null)
D.cdM=new A.D("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.K,null,null,null,null,null,null,null)
D.coZ=new C.P0(null)
D.crF=new C.ZZ(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e5w","D4",()=>D.L6.azm(0,C.dSm(),A.C("w9"),A.C("t<c>"),y.N))})()};
(a=>{a["bykKvciqZGAOVET4+UtIktdBm2k="]=a.current})($__dart_deferred_initializers__);