((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,Q,C={
dMb(){var x,w=$.I8(),v=J.nN(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aP(B.j.hJ(w.oi(256),16),2,"0")
return B.e.hm(v)},
aVZ(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aVZ=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.Q()
q=r.b
q===$&&A.b()
q=q.gbr().e.a
u=(q==null?null:q.r).a
t=B.f.u(e,".")?B.e.ga6(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dMb()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.S("chat-attachments")
x=3
return A.d(q.yt(s,d,new A.pq("3600",!1,f)),$async$aVZ)
case 3:r=r.b.ay
r===$&&A.b()
v=r.S("chat-attachments").yK(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aVZ,w)},
dhJ(d){var x,w=B.e.ga6(d.split(".")).toLowerCase()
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
return A.d(A.bO(null,new C.cRa(),!1,d,!0,!1,null,l),$async$rM)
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
return A.d(new A.ma().aCB(85,2048,B.fs),$async$rM)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.jN(),$async$rM)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fh(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aVZ(t,s,C.dhJ(s)),$async$rM)
case 12:v=new j.IK(f,r,s)
x=1
break
case 7:x=13
return A.d($.dmo().y9(D.bAf,null,null),$async$rM)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.jN(),$async$rM)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a3(D.c06)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.bS(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbvu(p))
if(B.f.fh(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aVZ(t,l,C.dhJ(l)),$async$rM)
case 15:v=new j.IK(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bO(null,new C.cRb(),!1,d,!0,!1,null,l),$async$rM)
case 16:n=f
v=n==null?null:new C.IK("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bO(null,new C.cRc(),!1,d,!0,!0,null,l),$async$rM)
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
cRa:function cRa(){},
cRb:function cRb(){},
cRc:function cRc(){},
Ok:function Ok(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bLc:function bLc(d,e){this.a=d
this.b=e},
ZT:function ZT(d){this.a=d},
cBG:function cBG(d,e){this.a=d
this.b=e},
OX:function OX(d){this.a=d},
aer:function aer(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c0g:function c0g(d){this.a=d},
c0h:function c0h(d,e){this.a=d
this.b=e},
c0i:function c0i(d){this.a=d},
c0j:function c0j(d){this.a=d},
c0l:function c0l(d){this.a=d},
c0k:function c0k(d,e,f){this.a=d
this.b=e
this.c=f},
RF:function RF(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b0N:function b0N(d,e){this.a=d
this.b=e},
b0K:function b0K(d){this.a=d},
b0M:function b0M(d){this.a=d},
b0L:function b0L(d){this.a=d},
b0O:function b0O(d){this.a=d},
dEd(d){return new C.w8(d,A.F(y.N,y.F),new A.aa(A.ji(0,0),0,!1))},
d4j(d){var x,w=J.a7(d)
if(w.gY(d))return null
x=w.dr(d,new C.cXN(),y.N).by(0)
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
bG3:function bG3(){},
bG4:function bG4(d){this.a=d},
bG1:function bG1(){},
bG2:function bG2(){},
bG5:function bG5(d,e){this.a=d
this.b=e},
bG6:function bG6(d){this.a=d},
bG0:function bG0(d){this.a=d},
bG9:function bG9(){},
bGa:function bGa(){},
bG7:function bG7(){},
bG8:function bG8(){},
cXN:function cXN(){},
a00(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a00=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a3(D.c0u)
x=1
break}x=3
return A.d(A.bO(null,new C.cX6(A.cY(h,0,A.dx(12,"count",y.r),A.a8(h).c).by(0)),!1,d,!0,!0,null,y.C),$async$a00)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.wC(d,e,f,u.c,u.d,g,t),$async$a00)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a00,w)},
Bl:function Bl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cX6:function cX6(d){this.a=d},
cX5:function cX5(d,e){this.a=d
this.b=e},
cZJ(d,e,f,g,h,i,j,k,l){return new C.aoT(g,d,k,h,i,e,j,l,f,null)},
aoT:function aoT(d,e,f,g,h,i,j,k,l,m){var _=this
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
b1_:function b1_(){},
b0X:function b0X(d){this.a=d},
b0Z:function b0Z(d){this.a=d},
b0Y:function b0Y(d){this.a=d},
cK5(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.ag)
v=new A.b6(16,16)
u=d[x]
w.push(new A.bw(1,B.al,A.y(t,A.w(A.a([A.h(u.a,1,B.P,t,t,B.c6,t,t),B.aJ,A.h(u.b,t,t,t,t,B.bp,B.a5,t)],s),B.u,B.h,B.k),B.q,t,t,new A.S(B.ak,t,t,new A.cy(v,v,v,v),t,t,B.z),t,t,t,D.auZ,t,t,t),t))
B.e.n(r,w)}return A.H(r,B.u,B.h,B.k,0,t)},
alx(d,e,f){var x,w=null
if(f){x=A.fZ(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.af,B.ba,w,w,B.cX,w)
x=new A.ao(A.hb(A.h(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.c8(B.W,w,w,B.t,w,w,B.af,w,w,B.cX)
x=new A.ao(A.bA(A.h(d,w,w,w,w,w,w,w),e,x),w)}return A.aA(x,52,w)},
d3g(d,e,f,g){var x=null,w=y.p,v=A.a([new A.cR(1,B.aU,A.h(d,x,x,x,x,B.c6,B.a5,x),x)],w)
if(g)B.e.n(v,A.a([B.dH,D.PP],w))
v=A.a([new A.ce(d,76,e,!1,!0,x),B.aC,A.H(v,B.u,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aJ,A.h(f,x,x,x,x,B.K,B.a5,x)],w))
return A.bH(B.ar,A.a([new A.N(B.iY,A.c9(A.w(v,B.u,B.h,B.k),x,x),x),D.bQs],w),B.x,B.ay,x)},
cJN(d,e){var x,w,v=null,u=A.aP(d,B.dm,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.Z)
w.push(e[x])
B.e.n(s,w)}return A.bG(!0,new A.e7(new A.aT(0,1/0,0,u.a.b*0.9),A.dV(A.w(s,B.E,B.h,B.k),B.x,v,B.ap,v,B.av),v),v,B.a0,!1)},
acT:function acT(d){this.a=d},
d78(d){var x,w,v,u
for(x=new A.cf(d),w=y.E,x=new A.af(x,x.gA(0),w.i("af<U.E>")),w=w.i("U.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bEy[B.j.aC(v,5)]},
cZI(d,e,f,g,h,i,j){return new C.aoS(d,i,f,e,g,j,h,null)},
zL:function zL(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aoS:function aoS(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b0Q:function b0Q(d,e){this.a=d
this.b=e},
b0R:function b0R(d,e){this.a=d
this.b=e},
b0T:function b0T(){},
b0S:function b0S(d){this.a=d},
b0P:function b0P(d,e){this.a=d
this.b=e},
RG:function RG(d,e){this.c=d
this.a=e},
KH:function KH(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
afd:function afd(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
ca3:function ca3(d,e){this.a=d
this.b=e},
bpO:function bpO(d,e){this.a=d
this.b=e},
aZF:function aZF(){},
aZG:function aZG(){},
ams:function ams(){},
IP:function IP(){},
b1v:function b1v(d,e){this.a=d
this.b=e},
acS:function acS(){},
daT(d,e,f,g,h,i,j,k){return new C.a5U(A.dQ5(C.dQP(),i,j),d,g,h,e,A.alW(e),f,i.i("@<0>").b9(j).b9(k).i("a5U<1,2,3>"))},
bky(d,e,f,g,h,i,j,k,l,m){return new A.y2(d,h,f,j,k,g,e,i,l.i("@<0>").b9(m).i("y2<1,2>"))},
a5U:function a5U(d,e,f,g,h,i,j,k){var _=this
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
C.Ok.prototype={
t(d){var x=null,w=A.a5(18),v=A.a5(18)
return A.fx(!1,w,!0,new A.N(B.hL,A.w(A.a([A.y(x,A.b1(this.c,$.aC,x,x,26),B.q,x,x,new A.S(B.ak,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aC,A.h(this.d,x,x,x,x,B.i5,x,x)],y.p),B.u,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bLc(this,d),x,x,x,x,x,x,x)}}
C.ZT.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bxR[x]
v=new A.b6(14,14)
s.push(A.fx(!1,new A.cy(v,v,v,v),!0,new A.N(B.nV,A.atn(w,B.jI,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cBG(d,w),u,u,u,u,u,u,u))}return new A.N(D.atj,A.w(A.a([D.c9P,B.V,A.Tb(1,s,4,8,8,u,B.e6,!0)],t),B.G,B.h,B.I),u)}}
C.OX.prototype={
P(){return new C.aer(new A.aJ(B.at,$.ab()),D.iu)}}
C.aer.prototype={
ah(){this.av()
this.Ir("")},
m(){var x=this.d
x.Z$=$.ab()
x.X$=0
this.a9()},
Ir(d){return this.biM(d)},
biM(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$Ir=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c0g(s))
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
p=A.ak5("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aWs(p,null),$async$Ir)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bo.j6(0,A.jg(A.jd(q.e)).bL(0,q.w),null)),"data"))
s.p(new C.c0h(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c0i(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c0j(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Ir,w)},
t(d){var x=this,w=null,v=A.aP(d,w,y.w).w,u=A.cx(w,B.ac,!1,w,!0,B.x,w,A.cA(),x.d,w,w,w,w,w,2,D.aG7,B.a2,!0,w,!0,w,!1,w,B.aE,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaV6(),w,!1,w,w,!1,w,!0,w,B.ap,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.az,w,B.b9,w,B.tc,w,w),t=x.r
if(t!=null)t=A.c9(A.h(t,w,w,w,w,B.n_,B.a5,w),w,w)
else t=x.f?D.bZG:M.baI(D.c_3,new C.c0l(x),x.e.length,w,w,!1)
return A.aA(new A.N(D.ath,A.w(A.a([u,B.ad,A.Z(t,1),B.aC,D.adI],y.p),B.G,B.h,B.k),w),v.a.b*0.62,w)}}
C.RF.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aP(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b3(s.c,"asset:"))return A.atn(B.f.bE(s.c,6),B.jI,120,120)
if(p==="image"||p==="gif")return A.d5(r,A.iz(A.a5(16),new A.e7(new A.aT(0,q,0,320),A.hD(s.c,new C.b0L(q),B.bj,r,new C.b0M(q),r,r),r)),B.a2,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b0N(s,d),r,r,r,r,r,r,!1,B.b4)
p=A.a5(16)
x=s.f
w=x?$.aC:B.ak
v=A.a5(16)
u=A.b1(Q.Pg,x?B.t:$.aC,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.h(t,2,B.P,r,r,A.aL(r,r,x?B.t:B.y,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fx(!1,p,!0,A.y(r,A.H(A.a([u,B.a9,new A.cR(1,B.aU,t,r),B.b7,A.b1(B.vz,x?B.t:B.a_,r,r,18)],y.p),B.u,B.h,B.I,0,r),B.q,r,new A.aT(0,q,0,1/0),new A.S(w,r,r,v,r,r,B.z),r,r,r,D.asO,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b0O(s),r,r,r,r,r,r,r)},
gaq(d){return this.e}}
C.w8.prototype={
d1(){var x=this,w=y.T,v=A.eS(x).F(A.cK($.be(),new C.bG3(),y.D,w),w)
A.eS(x).Oo(new C.bG4(x))
if(v==null)return B.ac
w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.MA(0,"typing:"+x.x,B.yC).bAp(new C.bG5(x,v),"typing")
w.Qh(0)
x.y=w
x.Q=A.rv(B.hK,new C.bG6(x))
return B.ac},
ala(){var x,w=this,v=w.z
v.e7(v,new C.bG0(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c5(v,v.r,v.e,A.u(v).i("c5<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aR(w.ga2(0))||!B.e.e3(x,J.drL(w.ga2(0))))w.sa2(0,x)},
ady(d){var x,w=this,v=w.y,u=A.eS(w).a0(0,$.be(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.c9(w.as).a<2e6)return
w.as=x
v.afb(0,"typing",A.R(["id",t,"name",d],y.N,y.z),B.Hd).cI(new C.bG9(),new C.bGa(),y.H)},
cZ(d){var x=this.y,w=A.eS(this).a0(0,$.be(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.ji(0,0),0,!1)
x.afb(0,"typing",A.R(["id",v,"stop",!0],y.N,y.z),B.Hd).cI(new C.bG7(),new C.bG8(),y.H)}}
C.Bl.prototype={}
C.aoT.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.ce(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.cR(1,B.aU,A.h(s.c,1,B.P,r,r,B.a3,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.dH,D.PP],x))
w=A.a([A.H(w,B.u,B.h,B.k,0,r)],x)
v=s.y
if(v!=null){u=A.a5(999)
w.push(new A.N(B.qv,A.y(r,A.h(v,1,r,r,r,B.ju,r,r),B.q,r,r,new A.S(B.dE,r,r,u,r,r,B.z),r,r,r,B.Df,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.h(v,1,B.P,r,r,A.aL(r,r,B.a_,r,r,r,r,r,r,r,r,13,r,r,B.b6,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.H(A.a([q,B.ae,A.Z(A.w(w,B.G,B.h,B.I),1)],x),B.u,B.h,B.k,0,r)
q=A.a([new A.eZ(0,B.cP,B.y.cg(0.06),B.a20,14)],y.V)
w=A.aP(d,B.b2,y.w).w
v=new C.b1_().$3(B.qL,"Voltar",new C.b0X(d))
u=s.r
v=A.a([v,B.ae,A.Z(u==null?t:A.aF(t,u,r),1)],x)
B.e.n(v,A.a([B.ae,A.KE(A.y(B.H,S.PK,B.q,r,r,r,r,44,r,r,r,r,44),r,new C.b0Y(s),new C.b0Z(s),r,D.bQo,"Mais op\xe7\xf5es",y.N)],x))
return A.y(r,A.w(A.a([A.H(v,B.u,B.h,B.k,0,r)],x),B.E,B.h,B.I),B.q,r,r,new A.S(B.t,r,r,B.tW,q,r,B.z),r,r,r,new A.Y(20,w.r.b+20,20,14),r,r,r)},
gaq(d){return this.c}}
C.acT.prototype={
t(d){return B.a8}}
C.zL.prototype={
t(d){var x=null,w=A.aP(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.N(E.NA,A.h(v,x,x,x,x,A.aL(x,x,C.d78(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.h(this.c,x,x,x,x,A.aL(x,x,s?B.t:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bm,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.e7(new A.aT(0,w.a.a*0.78,0,1/0),A.y(x,A.w(o,B.G,B.h,B.I),B.q,x,x,new A.S(r,x,x,new A.cy(F.yu,F.yu,new A.b6(q,q),new A.b6(p,p)),x,x,B.z),x,x,x,new A.Y(14,t,14,10),x,x,x),x)}}
C.aoS.prototype={
aiW(d){if(!P.GX(this.c.a.a)){d.O(y.q).f.a3(D.c01)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.aF(A.y(B.H,I.vI,B.q,t,t,B.fj,t,44,t,t,t,t,44),u.e,t),B.a9],s))
x=A.a5(24)
w=A.b0(B.y,1.5)
r.push(A.Z(A.y(B.bk,A.cx(t,B.ac,!1,t,!0,B.x,t,A.cA(),u.c,t,t,t,t,t,2,A.jm(t,B.aN,t,B.a0,t,t,t,t,!0,B.aN,t,t,t,t,t,t,!1,t,t,t,t,B.aN,t,t,t,t,t,t,t,t,B.lo,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a2,!0,t,!0,t,!1,t,B.aE,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b0Q(u,d),t,!1,t,t,!1,t,!0,t,B.ap,t,t,t,t,t,t,t,t,t,t,t,B.dI,!0,B.az,t,B.b9,t,B.aai,t,t),B.q,t,t,new A.S(B.t,t,w,x,t,t,B.z),t,48,t,B.cd,t,t,t),1))
r.push(B.a9)
r.push(A.bq(t,!0,t,A.aF(A.y(B.H,D.aEA,B.q,t,t,B.fj,t,44,t,t,t,t,44),new C.b0R(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a7,t))
v=A.H(r,B.u,B.h,B.k,0,t)
r=A.a([new A.eZ(0,B.cP,B.y.cg(0.12),B.l6,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aA(A.KX(B.x,new C.b0S(u),w,t,B.ic,B.bK,new C.b0T()),34,t),B.ad],s))
x.push(v)
return A.y(t,A.bG(!0,new A.N(B.fI,A.w(x,B.E,B.h,B.I),t),t,D.asi,!1),B.q,t,t,new A.S(B.t,t,t,B.pL,r,t,B.z),t,t,t,t,t,t,t)}}
C.RG.prototype={
t(d){var x=null,w=this.c
return A.anw(B.fg,w==null?D.bZ4:new A.N(D.atl,A.c9(A.h(w,x,x,x,x,B.kl,x,x),x,x),x),B.c4,B.aS)}}
C.KH.prototype={
P(){return new C.afd()}}
C.afd.prototype={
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
aV9(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbz(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.ca3(w,x))},
b7Q(){var x,w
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
r=A.a([A.y(B.H,D.aEu,B.q,t,t,D.agB,t,44,t,t,t,t,44)],r)
if(x){x=A.a5(10)
v=A.b0(B.y,2)
r.push(A.ca(t,A.y(B.H,A.h(""+s,t,t,t,t,B.i5,t,t),B.q,t,B.ky,new A.S(B.t,t,v,x,t,t,B.z),t,20,t,O.Dc,t,t,t),t,t,t,-6,-6,t))}q.push(A.ca(16,A.bq(t,!0,t,A.aF(A.bH(B.ar,r,B.q,B.ay,t),u.gb7P(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a7,t),t,t,t,20,t,t))}return A.bH(B.ar,q,B.x,B.ay,t)}}
C.bpO.prototype={
J(){return"PopupMenuPosition."+this.b}}
C.aZF.prototype={
$1(d){return A.n6(d,null,!0,null,null,y.S,y.z)},
gXN(d){return D.ahs},
azl(d,e,f,g,h){return this.gXN(this).$3$1(e,f,g,h)}}
C.aZG.prototype={
$3$1(d,e,f,g){return C.daT(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.ams.prototype={}
C.IP.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b1v(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.acS.prototype={}
C.a5U.prototype={}
var z=a.updateTypes(["~()","ZT(L)","OX(L)","E<~>(c)","t<c>()","w8(c)","y2<0^,1^>(0^(){$allTransitiveDependencies!z<hd>?,argument!P?,dependencies!z<hd>?,from!kQ?,isAutoDispose!B,name!c?,retry!bv?(v,P)?})<fz<1^>,P?>"])
C.cRa.prototype={
$1(d){var x=null,w=y.p
return new A.N(D.atU,A.w(A.a([A.H(A.a([new C.Ok(B.hR,"Foto","photo",x),new C.Ok(D.aCX,"Ficheiro","file",x),new C.Ok(N.jY,"Sticker","sticker",x),new C.Ok(D.aCP,"GIF","gif",x)],w),B.u,B.a1a,B.k,0,x)],w),B.u,B.h,B.I),x)},
$S:62}
C.cRb.prototype={
$1(d){return D.crw},
$S:z+1}
C.cRc.prototype={
$1(d){return D.coQ},
$S:z+2}
C.bLc.prototype={
$0(){return A.an(this.b,!1).an(this.a.e)},
$S:0}
C.cBG.prototype={
$0(){return A.an(this.a,!1).an(this.b)},
$S:0}
C.c0g.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c0h.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bg(this.b,y.P),v=A.u(w),w=new A.af(w,w.gA(w),v.i("af<U.E>")),u=y.f,v=v.i("U.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bf(s,new A.T(A.X(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.X(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c0i.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c0j.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c0l.prototype={
$2(d,e){var x=null,w=this.a
return A.fx(!1,x,!0,A.iz(A.a5(10),A.hD(w.e[e].a,x,B.bj,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c0k(w,d,e),x,x,x,x,x,x,x)},
$S:1352}
C.c0k.prototype={
$0(){return A.an(this.b,!1).an(this.a.e[this.c].b)},
$S:0}
C.b0N.prototype={
$0(){var x=y.H
return A.an(this.b,!1).fa(A.tz(new C.b0K(this.a),null,x),x)},
$S:0}
C.b0K.prototype={
$1(d){var x=null
return A.kw(A.cZr(B.ao,x,B.t,x),B.ao,A.c9(H.d_H(B.a0,A.m9(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1353}
C.b0M.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1354}
C.b0L.prototype={
$3(d,e,f){var x=null
return A.y(x,D.aEK,B.q,B.ak,x,x,x,120,x,x,x,x,this.a)},
$S:48}
C.b0O.prototype={
$0(){return A.rL(A.dr(this.a.c,0,null),B.kY,null)},
$S:0}
C.bG3.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bG4.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aL(0)
x=w.y
w.y=null
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yg(x).cI(new C.bG1(),new C.bG2(),y.H)}},
$S:0}
C.bG1.prototype={
$1(d){},
$S:127}
C.bG2.prototype={
$1(d){},
$S:14}
C.bG5.prototype={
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
C.bG6.prototype={
$1(d){return this.a.ala()},
$S:59}
C.bG0.prototype={
$2(d,e){return e.b.eU(this.a)},
$S:1355}
C.bG9.prototype={
$1(d){},
$S:259}
C.bGa.prototype={
$1(d){},
$S:14}
C.bG7.prototype={
$1(d){},
$S:259}
C.bG8.prototype={
$1(d){},
$S:14}
C.cXN.prototype={
$1(d){return B.e.gI(d.split(" "))},
$S:23}
C.cX6.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.h(t.length===0?"Anexo":t,2,B.P,r,r,B.IV,r,r)
s=u.d
s=s==null?r:A.h(s,r,r,r,r,r,r,r)
p.push(A.jK(!1,B.a0,r,r,!0,r,r,r,!0,r,D.aEt,r,r,r,r,new C.cX5(d,u),!1,r,r,r,r,r,s,r,t,r,E.PG,r))}return A.bG(!0,new A.N(D.atk,A.w(A.a([D.ccz,B.aw,D.cdD,B.M,new A.cR(1,B.aU,A.db(p,r,r,r,!1,!0),r)],q),B.G,B.h,B.I),r),r,B.a0,!0)},
$S:29}
C.cX5.prototype={
$0(){return A.an(this.a,!1).an(this.b)},
$S:0}
C.b1_.prototype={
$3(d,e,f){var x=null
return A.l0(A.aF(A.y(B.H,d,B.q,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1356}
C.b0X.prototype={
$0(){return A.i4(this.a,!1)},
$S:0}
C.b0Z.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b0Y.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u].a
r.push(A.bpN(A.h(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bQg)
return r},
$S:66}
C.b0Q.prototype={
$1(d){return this.a.aiW(this.b)},
$S:3}
C.b0R.prototype={
$0(){return this.a.aiW(this.b)},
$S:0}
C.b0T.prototype={
$2(d,e){return B.a9},
$S:86}
C.b0S.prototype={
$2(d,e){var x=null,w=this.a,v=A.a5(17),u=A.b0(B.y,1.5)
return A.aF(A.y(B.H,A.h(w.w[e],x,x,x,x,B.dz,x,x),B.q,x,x,new A.S(B.t,x,u,v,x,x,B.z),x,34,x,B.co,x,x,x),new C.b0P(w,e),x)},
$S:185}
C.b0P.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.ca3.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b1v.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("IP.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.aer.prototype,"gaV6","Ir",3)
w(C,"dRN","dEd",5)
v(C.w8.prototype,"giH","d1",4)
var t
v(t=C.afd.prototype,"ga20","aV9",0)
v(t,"gb7P","b7Q",0)
u(C,"dQP",1,function(){return{$allTransitiveDependencies:B.cI,argument:B.cI,dependencies:B.cI,from:B.cI,isAutoDispose:B.cI,name:B.cI,retry:B.cI}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bky",function(d,e,f,g,h,i,j,k){return C.bky(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bky(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bky(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.P,[C.IK,C.Bl,C.aZF,C.aZG,C.ams])
w(A.bE,[C.cRa,C.cRb,C.cRc,C.b0K,C.b0M,C.b0L,C.bG3,C.bG1,C.bG2,C.bG5,C.bG6,C.bG9,C.bGa,C.bG7,C.bG8,C.cXN,C.cX6,C.b1_,C.b0Z,C.b0Y,C.b0Q])
w(A.G,[C.Ok,C.ZT,C.RF,C.aoT,C.acT,C.zL,C.aoS,C.RG])
w(A.bU,[C.bLc,C.cBG,C.c0g,C.c0h,C.c0i,C.c0j,C.c0k,C.b0N,C.b0O,C.bG4,C.cX5,C.b0X,C.b0R,C.b0P,C.ca3,C.b1v])
w(A.J,[C.OX,C.KH])
w(A.a1,[C.aer,C.afd])
w(A.cN,[C.c0l,C.bG0,C.b0T,C.b0S])
v(C.w8,A.fz)
v(C.bpO,A.ft)
v(C.acS,A.kQ)
v(C.IP,C.acS)
v(C.a5U,C.IP)
x(C.acS,C.ams)})()
A.bI(b.typeUniverse,JSON.parse('{"ZT":{"G":[],"e":[],"f":[]},"OX":{"J":[],"e":[],"f":[]},"Ok":{"G":[],"e":[],"f":[]},"aer":{"a1":["OX"]},"RF":{"G":[],"e":[],"f":[]},"w8":{"fz":["t<c>"]},"aoT":{"G":[],"e":[],"f":[]},"acT":{"G":[],"e":[],"f":[]},"KH":{"J":[],"e":[],"f":[]},"zL":{"G":[],"e":[],"f":[]},"aoS":{"G":[],"e":[],"f":[]},"RG":{"G":[],"e":[],"f":[]},"afd":{"a1":["KH"]},"IP":{"kQ":[],"hd":[],"Hj":[],"lR":[]},"a5U":{"IP":["1","2","2","3","2","y2<1,2>"],"kQ":[],"hd":[],"Hj":[],"lR":[],"IP.0":"1"}}'))
A.ajX(b.typeUniverse,JSON.parse('{"ams":5,"acS":6}'))
var y=(function rtii(){var x=A.C
return{D:x("cH"),E:x("cf"),V:x("r<eZ>"),X:x("r<pK<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dM"),S:x("fz<@>"),F:x("+(c,aa)"),C:x("Bl"),N:x("c"),q:x("dl"),z:x("@"),r:x("v"),B:x("IK?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cd8=new A.D("Powered by GIPHY",null,G.IT,null,null,null,null,null,null,null)
D.adI=new A.dn(B.e7,null,null,D.cd8,null)
D.agB=new A.S(B.y,null,null,null,B.j9,null,B.aq)
D.L3=new C.aZF()
D.ahs=new C.aZG()
D.asi=new A.Y(0,0,0,24)
D.asO=new A.Y(12,10,14,10)
D.ath=new A.Y(16,16,16,12)
D.atj=new A.Y(16,16,16,24)
D.atk=new A.Y(16,16,16,8)
D.atl=new A.Y(16,2,16,8)
D.atU=new A.Y(20,18,20,24)
D.auZ=new A.Y(8,12,8,12)
D.aCP=new A.b3(57404,"HeroiconsSolid",null,!1)
D.aCX=new A.b3(57436,"HeroiconsSolid",null,!1)
D.aEt=new A.aZ(B.eq,null,B.a_,null,null,null)
D.aCF=new A.b3(57347,"HeroiconsSolid",null,!1)
D.aEu=new A.aZ(D.aCF,20,B.t,null,null,null)
D.aEA=new A.aZ(B.mk,20,B.t,null,null,null)
D.aEK=new A.aZ(B.hR,null,B.a_,null,null,null)
D.PP=new A.aZ(B.hP,18,B.W,null,"Verificado",null)
D.aDu=new A.aZ(B.vD,null,null,null,null,null)
D.aG7=new A.dL(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aDu,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bxR=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bAf=x([],A.C("r<deC>"))
D.bAj=x([],A.C("r<+(c,~())>"))
D.iu=x([],y.L)
D.amX=new A.a_(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.B)
D.anL=new A.a_(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.B)
D.aoP=new A.a_(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.B)
D.ann=new A.a_(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.B)
D.bEy=x([D.amX,B.dQ,D.anL,D.aoP,D.ann],A.C("r<a_>"))
D.bQg=new A.jN("report",!0,R.abr,null,A.C("jN<c>"))
D.bQo=new C.bpO(1,"under")
D.cnV=new C.acT(null)
D.bQs=new A.ez(null,0,0,null,null,null,D.cnV,null)
D.bZ4=new A.bK(1/0,null,null,null)
D.bZG=new L.BC(12,3,null)
D.c_3=new A.BF(3,6,6,1,null)
D.ccR=new A.D("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.c01=new A.bL(D.ccR,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.cez=new A.D("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.c06=new A.bL(D.cez,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.cbz=new A.D("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.c0u=new A.bL(D.cbz,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c9P=new A.D("Stickers",null,B.a3,null,null,null,null,null,null,null)
D.ccz=new A.D("Que mensagem queres denunciar?",null,B.fY,null,null,null,null,null,null,null)
D.cdD=new A.D("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.K,null,null,null,null,null,null,null)
D.coQ=new C.OX(null)
D.crw=new C.ZT(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e4T","D2",()=>D.L3.azl(0,C.dRN(),A.C("w8"),A.C("t<c>"),y.N))})()};
(a=>{a["N3LGIWesAXKFrKbKwyx9XKfWY4A="]=a.current})($__dart_deferred_initializers__);