((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,Q,C={
dLP(){var x,w=$.I8(),v=J.nN(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aP(B.j.hJ(w.oi(256),16),2,"0")
return B.e.hm(v)},
aVV(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aVV=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.Q()
q=r.b
q===$&&A.b()
q=q.gbr().e.a
u=(q==null?null:q.r).a
t=B.f.u(e,".")?B.e.ga6(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dLP()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.S("chat-attachments")
x=3
return A.d(q.yt(s,d,new A.pq("3600",!1,f)),$async$aVV)
case 3:r=r.b.ay
r===$&&A.b()
v=r.S("chat-attachments").yK(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aVV,w)},
dhn(d){var x,w=B.e.ga6(d.split(".")).toLowerCase()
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
rM(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$rM=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bO(null,new C.cQP(),!1,d,!0,!1,null,l),$async$rM)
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
return A.d(new A.ma().aCB(85,2048,B.fr),$async$rM)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.jN(),$async$rM)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fg(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aVV(t,s,C.dhn(s)),$async$rM)
case 12:v=new j.IK(f,r,s)
x=1
break
case 7:x=13
return A.d($.dm1().y9(D.bAe,null,null),$async$rM)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.jN(),$async$rM)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a3(D.c05)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.bS(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbvt(p))
if(B.f.fg(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aVV(t,l,C.dhn(l)),$async$rM)
case 15:v=new j.IK(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bO(null,new C.cQQ(),!1,d,!0,!1,null,l),$async$rM)
case 16:n=f
v=n==null?null:new C.IK("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bO(null,new C.cQR(),!1,d,!0,!0,null,l),$async$rM)
case 17:m=f
v=m==null?null:new C.IK(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rM,w)},
IK:function IK(d,e,f){this.a=d
this.b=e
this.c=f},
cQP:function cQP(){},
cQQ:function cQQ(){},
cQR:function cQR(){},
Ol:function Ol(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bL6:function bL6(d,e){this.a=d
this.b=e},
ZR:function ZR(d){this.a=d},
cBm:function cBm(d,e){this.a=d
this.b=e},
OY:function OY(d){this.a=d},
aen:function aen(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c03:function c03(d){this.a=d},
c04:function c04(d,e){this.a=d
this.b=e},
c05:function c05(d){this.a=d},
c06:function c06(d){this.a=d},
c08:function c08(d){this.a=d},
c07:function c07(d,e,f){this.a=d
this.b=e
this.c=f},
RE:function RE(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b0J:function b0J(d,e){this.a=d
this.b=e},
b0G:function b0G(d){this.a=d},
b0I:function b0I(d){this.a=d},
b0H:function b0H(d){this.a=d},
b0K:function b0K(d){this.a=d},
dDR(d){return new C.w8(d,A.F(y.N,y.F),new A.aa(A.ji(0,0),0,!1))},
d3X(d){var x,w=J.a7(d)
if(w.gY(d))return null
x=w.dr(d,new C.cXr(),y.N).by(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
w8:function w8(d,e,f){var _=this
_.x=d
_.y=null
_.z=e
_.Q=null
_.as=f
_.b=null},
bFY:function bFY(){},
bFZ:function bFZ(d){this.a=d},
bFW:function bFW(){},
bFX:function bFX(){},
bG_:function bG_(d,e){this.a=d
this.b=e},
bG0:function bG0(d){this.a=d},
bFV:function bFV(d){this.a=d},
bG3:function bG3(){},
bG4:function bG4(){},
bG1:function bG1(){},
bG2:function bG2(){},
cXr:function cXr(){},
a_Z(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a_Z=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a3(D.c0t)
x=1
break}x=3
return A.d(A.bO(null,new C.cWL(A.d_(h,0,A.dP(12,"count",y.r),A.a8(h).c).by(0)),!1,d,!0,!0,null,y.C),$async$a_Z)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.wC(d,e,f,u.c,u.d,g,t),$async$a_Z)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a_Z,w)},
Bk:function Bk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cWL:function cWL(d){this.a=d},
cWK:function cWK(d,e){this.a=d
this.b=e},
cZn(d,e,f,g,h,i,j,k,l){return new C.aoP(g,d,k,h,i,e,j,l,f,null)},
aoP:function aoP(d,e,f,g,h,i,j,k,l,m){var _=this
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
b0W:function b0W(){},
b0T:function b0T(d){this.a=d},
b0V:function b0V(d){this.a=d},
b0U:function b0U(d){this.a=d},
cJM(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.ag)
v=new A.b6(16,16)
u=d[x]
w.push(new A.bw(1,B.ak,A.y(t,A.w(A.a([A.h(u.a,1,B.P,t,t,B.c6,t,t),B.aJ,A.h(u.b,t,t,t,t,B.bp,B.a5,t)],s),B.u,B.h,B.k),B.q,t,t,new A.S(B.am,t,t,new A.cy(v,v,v,v),t,t,B.z),t,t,t,D.auY,t,t,t),t))
B.e.n(r,w)}return A.H(r,B.u,B.h,B.k,0,t)},
alt(d,e,f){var x,w=null
if(f){x=A.fZ(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.af,B.ba,w,w,B.cX,w)
x=new A.ao(A.hb(A.h(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.c8(B.W,w,w,B.t,w,w,B.af,w,w,B.cX)
x=new A.ao(A.bA(A.h(d,w,w,w,w,w,w,w),e,x),w)}return A.aA(x,52,w)},
d2U(d,e,f,g){var x=null,w=y.p,v=A.a([new A.cR(1,B.aU,A.h(d,x,x,x,x,B.c6,B.a5,x),x)],w)
if(g)B.e.n(v,A.a([B.dH,D.PO],w))
v=A.a([new A.cd(d,76,e,!1,!0,x),B.aC,A.H(v,B.u,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aJ,A.h(f,x,x,x,x,B.K,B.a5,x)],w))
return A.bH(B.ar,A.a([new A.P(B.iY,A.c9(A.w(v,B.u,B.h,B.k),x,x),x),D.bQr],w),B.x,B.ay,x)},
cJt(d,e){var x,w,v=null,u=A.aP(d,B.dm,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a0)
w.push(e[x])
B.e.n(s,w)}return A.bG(!0,new A.e7(new A.aS(0,1/0,0,u.a.b*0.9),A.dV(A.w(s,B.E,B.h,B.k),B.x,v,B.ap,v,B.av),v),v,B.a_,!1)},
acP:function acP(d){this.a=d},
d6M(d){var x,w,v,u
for(x=new A.ce(d),w=y.E,x=new A.af(x,x.gA(0),w.i("af<U.E>")),w=w.i("U.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bEx[B.j.aC(v,5)]},
cZm(d,e,f,g,h,i,j){return new C.aoO(d,i,f,e,g,j,h,null)},
zK:function zK(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aoO:function aoO(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b0M:function b0M(d,e){this.a=d
this.b=e},
b0N:function b0N(d,e){this.a=d
this.b=e},
b0P:function b0P(){},
b0O:function b0O(d){this.a=d},
b0L:function b0L(d,e){this.a=d
this.b=e},
RF:function RF(d,e){this.c=d
this.a=e},
KH:function KH(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
af9:function af9(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
c9R:function c9R(d,e){this.a=d
this.b=e},
bpJ:function bpJ(d,e){this.a=d
this.b=e},
aZB:function aZB(){},
aZC:function aZC(){},
amo:function amo(){},
IP:function IP(){},
b1r:function b1r(d,e){this.a=d
this.b=e},
acO:function acO(){},
daw(d,e,f,g,h,i,j,k){return new C.a5S(A.dPJ(C.dQs(),i,j),d,g,h,e,A.alS(e),f,i.i("@<0>").b9(j).b9(k).i("a5S<1,2,3>"))},
bku(d,e,f,g,h,i,j,k,l,m){return new A.y2(d,h,f,j,k,g,e,i,l.i("@<0>").b9(m).i("y2<1,2>"))},
a5S:function a5S(d,e,f,g,h,i,j,k){var _=this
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
G=c[377]
H=c[178]
I=c[244]
K=c[152]
E=c[217]
L=c[168]
M=c[167]
N=c[254]
O=c[240]
P=c[153]
Q=c[419]
C=a.updateHolder(c[117],C)
D=c[210]
R=c[373]
S=c[388]
F=c[208]
T=c[394]
C.IK.prototype={
gaq(d){return this.c}}
C.Ol.prototype={
t(d){var x=null,w=A.a5(18),v=A.a5(18)
return A.fx(!1,w,!0,new A.P(B.hL,A.w(A.a([A.y(x,A.b1(this.c,$.aC,x,x,26),B.q,x,x,new A.S(B.am,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aC,A.h(this.d,x,x,x,x,B.i5,x,x)],y.p),B.u,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bL6(this,d),x,x,x,x,x,x,x)}}
C.ZR.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bxQ[x]
v=new A.b6(14,14)
s.push(A.fx(!1,new A.cy(v,v,v,v),!0,new A.P(B.nV,A.atj(w,B.jI,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cBm(d,w),u,u,u,u,u,u,u))}return new A.P(D.ati,A.w(A.a([D.c9O,B.V,A.Ta(1,s,4,8,8,u,B.e5,!0)],t),B.G,B.h,B.I),u)}}
C.OY.prototype={
P(){return new C.aen(new A.aJ(B.at,$.ab()),D.iu)}}
C.aen.prototype={
ah(){this.av()
this.Ip("")},
m(){var x=this.d
x.Z$=$.ab()
x.X$=0
this.a9()},
Ip(d){return this.biL(d)},
biL(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$Ip=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c03(s))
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
p=A.ak1("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aWo(p,null),$async$Ip)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bo.j6(0,A.jg(A.jd(q.e)).bL(0,q.w),null)),"data"))
s.p(new C.c04(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c05(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c06(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Ip,w)},
t(d){var x=this,w=null,v=A.aP(d,w,y.w).w,u=A.cx(w,B.ac,!1,w,!0,B.x,w,A.cA(),x.d,w,w,w,w,w,2,D.aG6,B.a2,!0,w,!0,w,!1,w,B.aE,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaV5(),w,!1,w,w,!1,w,!0,w,B.ap,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.az,w,B.b9,w,B.tc,w,w),t=x.r
if(t!=null)t=A.c9(A.h(t,w,w,w,w,B.mZ,B.a5,w),w,w)
else t=x.f?D.bZF:M.baE(D.c_2,new C.c08(x),x.e.length,w,w,!1)
return A.aA(new A.P(D.atg,A.w(A.a([u,B.ad,A.Y(t,1),B.aC,D.adH],y.p),B.G,B.h,B.k),w),v.a.b*0.62,w)}}
C.RE.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aP(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b3(s.c,"asset:"))return A.atj(B.f.bE(s.c,6),B.jI,120,120)
if(p==="image"||p==="gif")return A.d5(r,A.iz(A.a5(16),new A.e7(new A.aS(0,q,0,320),A.hD(s.c,new C.b0H(q),B.bj,r,new C.b0I(q),r,r),r)),B.a2,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b0J(s,d),r,r,r,r,r,r,!1,B.b4)
p=A.a5(16)
x=s.f
w=x?$.aC:B.am
v=A.a5(16)
u=A.b1(Q.Pf,x?B.t:$.aC,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.h(t,2,B.P,r,r,A.aL(r,r,x?B.t:B.y,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fx(!1,p,!0,A.y(r,A.H(A.a([u,B.a9,new A.cR(1,B.aU,t,r),B.b7,A.b1(B.vz,x?B.t:B.Z,r,r,18)],y.p),B.u,B.h,B.I,0,r),B.q,r,new A.aS(0,q,0,1/0),new A.S(w,r,r,v,r,r,B.z),r,r,r,D.asN,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b0K(s),r,r,r,r,r,r,r)},
gaq(d){return this.e}}
C.w8.prototype={
d1(){var x=this,w=y.T,v=A.eS(x).F(A.cK($.be(),new C.bFY(),y.D,w),w)
A.eS(x).Oo(new C.bFZ(x))
if(v==null)return B.ac
w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.Mz(0,"typing:"+x.x,B.yC).bAo(new C.bG_(x,v),"typing")
w.Qh(0)
x.y=w
x.Q=A.rv(B.hK,new C.bG0(x))
return B.ac},
ala(){var x,w=this,v=w.z
v.e7(v,new C.bFV(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c5(v,v.r,v.e,A.u(v).i("c5<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aU(w.ga2(0))||!B.e.e3(x,J.dro(w.ga2(0))))w.sa2(0,x)},
ady(d){var x,w=this,v=w.y,u=A.eS(w).a0(0,$.be(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.c9(w.as).a<2e6)return
w.as=x
v.afb(0,"typing",A.R(["id",t,"name",d],y.N,y.z),B.Hd).cI(new C.bG3(),new C.bG4(),y.H)},
cZ(d){var x=this.y,w=A.eS(this).a0(0,$.be(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.ji(0,0),0,!1)
x.afb(0,"typing",A.R(["id",v,"stop",!0],y.N,y.z),B.Hd).cI(new C.bG1(),new C.bG2(),y.H)}}
C.Bk.prototype={}
C.aoP.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cd(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.cR(1,B.aU,A.h(s.c,1,B.P,r,r,B.a3,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.dH,D.PO],x))
w=A.a([A.H(w,B.u,B.h,B.k,0,r)],x)
v=s.y
if(v!=null){u=A.a5(999)
w.push(new A.P(B.qv,A.y(r,A.h(v,1,r,r,r,B.ju,r,r),B.q,r,r,new A.S(B.dE,r,r,u,r,r,B.z),r,r,r,B.Df,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.h(v,1,B.P,r,r,A.aL(r,r,B.Z,r,r,r,r,r,r,r,r,13,r,r,B.b6,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.H(A.a([q,B.ae,A.Y(A.w(w,B.G,B.h,B.I),1)],x),B.u,B.h,B.k,0,r)
q=A.a([new A.eZ(0,B.cP,B.y.cg(0.06),B.a2_,14)],y.V)
w=A.aP(d,B.b2,y.w).w
v=new C.b0W().$3(B.qL,"Voltar",new C.b0T(d))
u=s.r
v=A.a([v,B.ae,A.Y(u==null?t:A.aF(t,u,r),1)],x)
B.e.n(v,A.a([B.ae,A.KE(A.y(B.H,S.PJ,B.q,r,r,r,r,44,r,r,r,r,44),r,new C.b0U(s),new C.b0V(s),r,D.bQn,"Mais op\xe7\xf5es",y.N)],x))
return A.y(r,A.w(A.a([A.H(v,B.u,B.h,B.k,0,r)],x),B.E,B.h,B.I),B.q,r,r,new A.S(B.t,r,r,B.tW,q,r,B.z),r,r,r,new A.a_(20,w.r.b+20,20,14),r,r,r)},
gaq(d){return this.c}}
C.acP.prototype={
t(d){return B.a7}}
C.zK.prototype={
t(d){var x=null,w=A.aP(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.P(E.NA,A.h(v,x,x,x,x,A.aL(x,x,C.d6M(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.h(this.c,x,x,x,x,A.aL(x,x,s?B.t:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bm,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.e7(new A.aS(0,w.a.a*0.78,0,1/0),A.y(x,A.w(o,B.G,B.h,B.I),B.q,x,x,new A.S(r,x,x,new A.cy(F.yu,F.yu,new A.b6(q,q),new A.b6(p,p)),x,x,B.z),x,x,x,new A.a_(14,t,14,10),x,x,x),x)}}
C.aoO.prototype={
aiW(d){if(!P.GX(this.c.a.a)){d.O(y.q).f.a3(D.c00)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.aF(A.y(B.H,I.vI,B.q,t,t,B.fh,t,44,t,t,t,t,44),u.e,t),B.a9],s))
x=A.a5(24)
w=A.b0(B.y,1.5)
r.push(A.Y(A.y(B.bk,A.cx(t,B.ac,!1,t,!0,B.x,t,A.cA(),u.c,t,t,t,t,t,2,A.jm(t,B.aN,t,B.a_,t,t,t,t,!0,B.aN,t,t,t,t,t,t,!1,t,t,t,t,B.aN,t,t,t,t,t,t,t,t,B.lo,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a2,!0,t,!0,t,!1,t,B.aE,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b0M(u,d),t,!1,t,t,!1,t,!0,t,B.ap,t,t,t,t,t,t,t,t,t,t,t,B.dI,!0,B.az,t,B.b9,t,B.aah,t,t),B.q,t,t,new A.S(B.t,t,w,x,t,t,B.z),t,48,t,B.cd,t,t,t),1))
r.push(B.a9)
r.push(A.bq(t,!0,t,A.aF(A.y(B.H,D.aEz,B.q,t,t,B.fh,t,44,t,t,t,t,44),new C.b0N(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a8,t))
v=A.H(r,B.u,B.h,B.k,0,t)
r=A.a([new A.eZ(0,B.cP,B.y.cg(0.12),B.l6,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aA(A.KX(B.x,new C.b0O(u),w,t,B.ic,B.bK,new C.b0P()),34,t),B.ad],s))
x.push(v)
return A.y(t,A.bG(!0,new A.P(B.fI,A.w(x,B.E,B.h,B.I),t),t,D.ash,!1),B.q,t,t,new A.S(B.t,t,t,B.pL,r,t,B.z),t,t,t,t,t,t,t)}}
C.RF.prototype={
t(d){var x=null,w=this.c
return A.ans(B.fe,w==null?D.bZ3:new A.P(D.atk,A.c9(A.h(w,x,x,x,x,B.kl,x,x),x,x),x),B.c4,B.aS)}}
C.KH.prototype={
P(){return new C.af9()}}
C.af9.prototype={
ah(){var x,w=this
w.av()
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
aV8(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbz(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.c9R(w,x))},
b7P(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aP(x,null,y.w).w
w=this.a
if(x.ax)w.c.fV(0)
else w.c.hQ(0,B.em,T.CS)},
t(d){var x,w,v,u=this,t=null,s=B.j.af(u.a.d-u.e,0,99),r=y.p,q=A.a([A.iI(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.y(B.H,D.aEt,B.q,t,t,D.agA,t,44,t,t,t,t,44)],r)
if(x){x=A.a5(10)
v=A.b0(B.y,2)
r.push(A.ca(t,A.y(B.H,A.h(""+s,t,t,t,t,B.i5,t,t),B.q,t,B.ky,new A.S(B.t,t,v,x,t,t,B.z),t,20,t,O.Dc,t,t,t),t,t,t,-6,-6,t))}q.push(A.ca(16,A.bq(t,!0,t,A.aF(A.bH(B.ar,r,B.q,B.ay,t),u.gb7O(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a8,t),t,t,t,20,t,t))}return A.bH(B.ar,q,B.x,B.ay,t)}}
C.bpJ.prototype={
J(){return"PopupMenuPosition."+this.b}}
C.aZB.prototype={
$1(d){return A.n6(d,null,!0,null,null,y.S,y.z)},
gXN(d){return D.ahr},
azl(d,e,f,g,h){return this.gXN(this).$3$1(e,f,g,h)}}
C.aZC.prototype={
$3$1(d,e,f,g){return C.daw(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.amo.prototype={}
C.IP.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b1r(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.acO.prototype={}
C.a5S.prototype={}
var z=a.updateTypes(["~()","ZR(M)","OY(M)","E<~>(c)","t<c>()","w8(c)","y2<0^,1^>(0^(){$allTransitiveDependencies!z<hd>?,argument!O?,dependencies!z<hd>?,from!kQ?,isAutoDispose!B,name!c?,retry!bv?(v,O)?})<fz<1^>,O?>"])
C.cQP.prototype={
$1(d){var x=null,w=y.p
return new A.P(D.atT,A.w(A.a([A.H(A.a([new C.Ol(B.hR,"Foto","photo",x),new C.Ol(D.aCX,"Ficheiro","file",x),new C.Ol(N.jY,"Sticker","sticker",x),new C.Ol(D.aCP,"GIF","gif",x)],w),B.u,B.a19,B.k,0,x)],w),B.u,B.h,B.I),x)},
$S:58}
C.cQQ.prototype={
$1(d){return D.cru},
$S:z+1}
C.cQR.prototype={
$1(d){return D.coO},
$S:z+2}
C.bL6.prototype={
$0(){return A.an(this.b,!1).an(this.a.e)},
$S:0}
C.cBm.prototype={
$0(){return A.an(this.a,!1).an(this.b)},
$S:0}
C.c03.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c04.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bg(this.b,y.P),v=A.u(w),w=new A.af(w,w.gA(w),v.i("af<U.E>")),u=y.f,v=v.i("U.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bf(s,new A.T(A.X(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.X(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c05.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c06.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c08.prototype={
$2(d,e){var x=null,w=this.a
return A.fx(!1,x,!0,A.iz(A.a5(10),A.hD(w.e[e].a,x,B.bj,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c07(w,d,e),x,x,x,x,x,x,x)},
$S:1352}
C.c07.prototype={
$0(){return A.an(this.b,!1).an(this.a.e[this.c].b)},
$S:0}
C.b0J.prototype={
$0(){var x=y.H
return A.an(this.b,!1).fj(A.tz(new C.b0G(this.a),null,x),x)},
$S:0}
C.b0G.prototype={
$1(d){var x=null
return A.kw(A.cZ5(B.ao,x,B.t,x),B.ao,A.c9(H.d_l(B.a_,A.m9(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1353}
C.b0I.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1354}
C.b0H.prototype={
$3(d,e,f){var x=null
return A.y(x,D.aEJ,B.q,B.am,x,x,x,120,x,x,x,x,this.a)},
$S:48}
C.b0K.prototype={
$0(){return A.rL(A.dr(this.a.c,0,null),B.kY,null)},
$S:0}
C.bFY.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bFZ.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aL(0)
x=w.y
w.y=null
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yg(x).cI(new C.bFW(),new C.bFX(),y.H)}},
$S:0}
C.bFW.prototype={
$1(d){},
$S:126}
C.bFX.prototype={
$1(d){},
$S:14}
C.bG_.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.e_(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.x(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.x(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.M(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.T(v,new A.aa(Date.now(),0,!1).dO(5e6)))}u.ala()},
$S:264}
C.bG0.prototype={
$1(d){return this.a.ala()},
$S:61}
C.bFV.prototype={
$2(d,e){return e.b.eU(this.a)},
$S:1355}
C.bG3.prototype={
$1(d){},
$S:256}
C.bG4.prototype={
$1(d){},
$S:14}
C.bG1.prototype={
$1(d){},
$S:256}
C.bG2.prototype={
$1(d){},
$S:14}
C.cXr.prototype={
$1(d){return B.e.gI(d.split(" "))},
$S:23}
C.cWL.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.h(t.length===0?"Anexo":t,2,B.P,r,r,B.IV,r,r)
s=u.d
s=s==null?r:A.h(s,r,r,r,r,r,r,r)
p.push(A.jK(!1,B.a_,r,r,!0,r,r,r,!0,r,D.aEs,r,r,r,r,new C.cWK(d,u),!1,r,r,r,r,r,s,r,t,r,E.PF,r))}return A.bG(!0,new A.P(D.atj,A.w(A.a([D.ccy,B.aw,D.cdC,B.M,new A.cR(1,B.aU,A.db(p,r,r,r,!1,!0),r)],q),B.G,B.h,B.I),r),r,B.a_,!0)},
$S:29}
C.cWK.prototype={
$0(){return A.an(this.a,!1).an(this.b)},
$S:0}
C.b0W.prototype={
$3(d,e,f){var x=null
return A.l0(A.aF(A.y(B.H,d,B.q,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1356}
C.b0T.prototype={
$0(){return A.i4(this.a,!1)},
$S:0}
C.b0V.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b0U.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u].a
r.push(A.bpI(A.h(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bQf)
return r},
$S:65}
C.b0M.prototype={
$1(d){return this.a.aiW(this.b)},
$S:3}
C.b0N.prototype={
$0(){return this.a.aiW(this.b)},
$S:0}
C.b0P.prototype={
$2(d,e){return B.a9},
$S:86}
C.b0O.prototype={
$2(d,e){var x=null,w=this.a,v=A.a5(17),u=A.b0(B.y,1.5)
return A.aF(A.y(B.H,A.h(w.w[e],x,x,x,x,B.dz,x,x),B.q,x,x,new A.S(B.t,x,u,v,x,x,B.z),x,34,x,B.co,x,x,x),new C.b0L(w,e),x)},
$S:175}
C.b0L.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.c9R.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b1r.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("IP.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.aen.prototype,"gaV5","Ip",3)
w(C,"dRq","dDR",5)
v(C.w8.prototype,"giH","d1",4)
var t
v(t=C.af9.prototype,"ga20","aV8",0)
v(t,"gb7O","b7P",0)
u(C,"dQs",1,function(){return{$allTransitiveDependencies:B.cI,argument:B.cI,dependencies:B.cI,from:B.cI,isAutoDispose:B.cI,name:B.cI,retry:B.cI}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bku",function(d,e,f,g,h,i,j,k){return C.bku(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bku(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bku(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.O,[C.IK,C.Bk,C.aZB,C.aZC,C.amo])
w(A.bE,[C.cQP,C.cQQ,C.cQR,C.b0G,C.b0I,C.b0H,C.bFY,C.bFW,C.bFX,C.bG_,C.bG0,C.bG3,C.bG4,C.bG1,C.bG2,C.cXr,C.cWL,C.b0W,C.b0V,C.b0U,C.b0M])
w(A.G,[C.Ol,C.ZR,C.RE,C.aoP,C.acP,C.zK,C.aoO,C.RF])
w(A.bU,[C.bL6,C.cBm,C.c03,C.c04,C.c05,C.c06,C.c07,C.b0J,C.b0K,C.bFZ,C.cWK,C.b0T,C.b0N,C.b0L,C.c9R,C.b1r])
w(A.J,[C.OY,C.KH])
w(A.a1,[C.aen,C.af9])
w(A.cN,[C.c08,C.bFV,C.b0P,C.b0O])
v(C.w8,A.fz)
v(C.bpJ,A.ft)
v(C.acO,A.kQ)
v(C.IP,C.acO)
v(C.a5S,C.IP)
x(C.acO,C.amo)})()
A.bI(b.typeUniverse,JSON.parse('{"ZR":{"G":[],"e":[],"f":[]},"OY":{"J":[],"e":[],"f":[]},"Ol":{"G":[],"e":[],"f":[]},"aen":{"a1":["OY"]},"RE":{"G":[],"e":[],"f":[]},"w8":{"fz":["t<c>"]},"aoP":{"G":[],"e":[],"f":[]},"acP":{"G":[],"e":[],"f":[]},"KH":{"J":[],"e":[],"f":[]},"zK":{"G":[],"e":[],"f":[]},"aoO":{"G":[],"e":[],"f":[]},"RF":{"G":[],"e":[],"f":[]},"af9":{"a1":["KH"]},"IP":{"kQ":[],"hd":[],"Hj":[],"lR":[]},"a5S":{"IP":["1","2","2","3","2","y2<1,2>"],"kQ":[],"hd":[],"Hj":[],"lR":[],"IP.0":"1"}}'))
A.ajT(b.typeUniverse,JSON.parse('{"amo":5,"acO":6}'))
var y=(function rtii(){var x=A.C
return{D:x("cH"),E:x("ce"),V:x("r<eZ>"),X:x("r<pK<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dL"),S:x("fz<@>"),F:x("+(c,aa)"),C:x("Bk"),N:x("c"),q:x("dl"),z:x("@"),r:x("v"),B:x("IK?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cd7=new A.D("Powered by GIPHY",null,G.IT,null,null,null,null,null,null,null)
D.adH=new A.dn(B.e6,null,null,D.cd7,null)
D.agA=new A.S(B.y,null,null,null,B.j9,null,B.aq)
D.L3=new C.aZB()
D.ahr=new C.aZC()
D.ash=new A.a_(0,0,0,24)
D.asN=new A.a_(12,10,14,10)
D.atg=new A.a_(16,16,16,12)
D.ati=new A.a_(16,16,16,24)
D.atj=new A.a_(16,16,16,8)
D.atk=new A.a_(16,2,16,8)
D.atT=new A.a_(20,18,20,24)
D.auY=new A.a_(8,12,8,12)
D.aCP=new A.b3(57404,"HeroiconsSolid",null,!1)
D.aCX=new A.b3(57436,"HeroiconsSolid",null,!1)
D.aEs=new A.aZ(B.eq,null,B.Z,null,null,null)
D.aCE=new A.b3(57347,"HeroiconsSolid",null,!1)
D.aEt=new A.aZ(D.aCE,20,B.t,null,null,null)
D.aEz=new A.aZ(B.mj,20,B.t,null,null,null)
D.aEJ=new A.aZ(B.hR,null,B.Z,null,null,null)
D.PO=new A.aZ(B.hP,18,B.W,null,"Verificado",null)
D.aDu=new A.aZ(B.vD,null,null,null,null,null)
D.aG6=new A.dK(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aDu,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bxQ=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bAe=x([],A.C("r<deg>"))
D.bAi=x([],A.C("r<+(c,~())>"))
D.iu=x([],y.L)
D.amW=new A.Z(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.B)
D.anK=new A.Z(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.B)
D.aoO=new A.Z(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.B)
D.anm=new A.Z(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.B)
D.bEx=x([D.amW,B.dQ,D.anK,D.aoO,D.anm],A.C("r<Z>"))
D.bQf=new A.jN("report",!0,R.abq,null,A.C("jN<c>"))
D.bQn=new C.bpJ(1,"under")
D.cnT=new C.acP(null)
D.bQr=new A.ez(null,0,0,null,null,null,D.cnT,null)
D.bZ3=new A.bK(1/0,null,null,null)
D.bZF=new L.BB(12,3,null)
D.c_2=new A.BE(3,6,6,1,null)
D.ccQ=new A.D("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.c00=new A.bL(D.ccQ,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.cey=new A.D("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.c05=new A.bL(D.cey,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.cby=new A.D("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.c0t=new A.bL(D.cby,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c9O=new A.D("Stickers",null,B.a3,null,null,null,null,null,null,null)
D.ccy=new A.D("Que mensagem queres denunciar?",null,B.fX,null,null,null,null,null,null,null)
D.cdC=new A.D("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.K,null,null,null,null,null,null,null)
D.coO=new C.OY(null)
D.cru=new C.ZR(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e4w","D1",()=>D.L3.azl(0,C.dRq(),A.C("w8"),A.C("t<c>"),y.N))})()};
(a=>{a["H0D4AksiReBgGlaOtRx48JM51F8="]=a.current})($__dart_deferred_initializers__);