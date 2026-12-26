((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,Q,C={
dMy(){var x,w=$.Ic(),v=J.nO(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aP(B.j.hJ(w.ol(256),16),2,"0")
return B.e.hm(v)},
aW8(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aW8=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.Q()
q=r.b
q===$&&A.b()
q=q.gbr().e.a
u=(q==null?null:q.r).a
t=B.f.u(e,".")?B.e.ga6(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dMy()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.S("chat-attachments")
x=3
return A.d(q.yt(s,d,new A.pr("3600",!1,f)),$async$aW8)
case 3:r=r.b.ay
r===$&&A.b()
v=r.S("chat-attachments").yK(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aW8,w)},
di3(d){var x,w=B.e.ga6(d.split(".")).toLowerCase()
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
return A.d(A.bO(null,new C.cRo(),!1,d,!0,!1,null,l),$async$rN)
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
return A.d(new A.mc().aCB(85,2048,B.fs),$async$rN)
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
return A.d(C.aW8(t,s,C.di3(s)),$async$rN)
case 12:v=new j.IN(f,r,s)
x=1
break
case 7:x=13
return A.d($.dmL().y9(D.bAj,null,null),$async$rN)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.jN(),$async$rN)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a3(D.c0d)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.bS(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbvu(p))
if(B.f.fi(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aW8(t,l,C.di3(l)),$async$rN)
case 15:v=new j.IN(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bO(null,new C.cRp(),!1,d,!0,!1,null,l),$async$rN)
case 16:n=f
v=n==null?null:new C.IN("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bO(null,new C.cRq(),!1,d,!0,!0,null,l),$async$rN)
case 17:m=f
v=m==null?null:new C.IN(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rN,w)},
IN:function IN(d,e,f){this.a=d
this.b=e
this.c=f},
cRo:function cRo(){},
cRp:function cRp(){},
cRq:function cRq(){},
On:function On(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bLo:function bLo(d,e){this.a=d
this.b=e},
ZX:function ZX(d){this.a=d},
cBT:function cBT(d,e){this.a=d
this.b=e},
P_:function P_(d){this.a=d},
aey:function aey(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c0t:function c0t(d){this.a=d},
c0u:function c0u(d,e){this.a=d
this.b=e},
c0v:function c0v(d){this.a=d},
c0w:function c0w(d){this.a=d},
c0y:function c0y(d){this.a=d},
c0x:function c0x(d,e,f){this.a=d
this.b=e
this.c=f},
RI:function RI(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b0X:function b0X(d,e){this.a=d
this.b=e},
b0U:function b0U(d){this.a=d},
b0W:function b0W(d){this.a=d},
b0V:function b0V(d){this.a=d},
b0Y:function b0Y(d){this.a=d},
dEA(d){return new C.w9(d,A.F(y.N,y.F),new A.aa(A.ji(0,0),0,!1))},
d4C(d){var x,w=J.a7(d)
if(w.gY(d))return null
x=w.dr(d,new C.cY2(),y.N).by(0)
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
bGf:function bGf(){},
bGg:function bGg(d){this.a=d},
bGd:function bGd(){},
bGe:function bGe(){},
bGh:function bGh(d,e){this.a=d
this.b=e},
bGi:function bGi(d){this.a=d},
bGc:function bGc(d){this.a=d},
bGl:function bGl(){},
bGm:function bGm(){},
bGj:function bGj(){},
bGk:function bGk(){},
cY2:function cY2(){},
a04(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a04=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a3(D.c0B)
x=1
break}x=3
return A.d(A.bO(null,new C.cXk(A.cY(h,0,A.dy(12,"count",y.r),A.a8(h).c).by(0)),!1,d,!0,!0,null,y.C),$async$a04)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.wD(d,e,f,u.c,u.d,g,t),$async$a04)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a04,w)},
Bn:function Bn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cXk:function cXk(d){this.a=d},
cXj:function cXj(d,e){this.a=d
this.b=e},
d__(d,e,f,g,h,i,j,k,l){return new C.ap0(g,d,k,h,i,e,j,l,f,null)},
ap0:function ap0(d,e,f,g,h,i,j,k,l,m){var _=this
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
b19:function b19(){},
b16:function b16(d){this.a=d},
b18:function b18(d){this.a=d},
b17:function b17(d){this.a=d},
cKi(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.ag)
v=new A.b6(16,16)
u=d[x]
w.push(new A.bx(1,B.al,A.y(t,A.w(A.a([A.h(u.a,1,B.P,t,t,B.c6,t,t),B.aJ,A.h(u.b,t,t,t,t,B.bp,B.a4,t)],s),B.u,B.h,B.k),B.q,t,t,new A.S(B.ak,t,t,new A.cy(v,v,v,v),t,t,B.z),t,t,t,D.av2,t,t,t),t))
B.e.n(r,w)}return A.H(r,B.u,B.h,B.k,0,t)},
alF(d,e,f){var x,w=null
if(f){x=A.h0(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.af,B.ba,w,w,B.cX,w)
x=new A.ao(A.hc(A.h(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.c8(B.W,w,w,B.t,w,w,B.af,w,w,B.cX)
x=new A.ao(A.bB(A.h(d,w,w,w,w,w,w,w),e,x),w)}return A.aA(x,52,w)},
d3y(d,e,f,g){var x=null,w=y.p,v=A.a([new A.cR(1,B.aU,A.h(d,x,x,x,x,B.c6,B.a4,x),x)],w)
if(g)B.e.n(v,A.a([B.dI,D.PP],w))
v=A.a([new A.ce(d,76,e,!1,!0,x),B.aC,A.H(v,B.u,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aJ,A.h(f,x,x,x,x,B.K,B.a4,x)],w))
return A.bH(B.ar,A.a([new A.N(B.iY,A.c9(A.w(v,B.u,B.h,B.k),x,x),x),D.bQz],w),B.x,B.ay,x)},
cK_(d,e){var x,w,v=null,u=A.aP(d,B.dn,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.Z)
w.push(e[x])
B.e.n(s,w)}return A.bG(!0,new A.e7(new A.aT(0,1/0,0,u.a.b*0.9),A.dV(A.w(s,B.E,B.h,B.k),B.x,v,B.ap,v,B.av),v),v,B.a0,!1)},
ad_:function ad_(d){this.a=d},
d7s(d){var x,w,v,u
for(x=new A.cf(d),w=y.E,x=new A.af(x,x.gA(0),w.i("af<U.E>")),w=w.i("U.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bED[B.j.aC(v,5)]},
cZZ(d,e,f,g,h,i,j){return new C.ap_(d,i,f,e,g,j,h,null)},
zM:function zM(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ap_:function ap_(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b1_:function b1_(d,e){this.a=d
this.b=e},
b10:function b10(d,e){this.a=d
this.b=e},
b12:function b12(){},
b11:function b11(d){this.a=d},
b0Z:function b0Z(d,e){this.a=d
this.b=e},
RJ:function RJ(d,e){this.c=d
this.a=e},
KK:function KK(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
afk:function afk(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
cag:function cag(d,e){this.a=d
this.b=e},
bq_:function bq_(d,e){this.a=d
this.b=e},
aZP:function aZP(){},
aZQ:function aZQ(){},
amB:function amB(){},
IS:function IS(){},
b1F:function b1F(d,e){this.a=d
this.b=e},
acZ:function acZ(){},
dbc(d,e,f,g,h,i,j,k){return new C.a60(A.dQu(C.dRe(),i,j),d,g,h,e,A.am4(e),f,i.i("@<0>").b9(j).b9(k).i("a60<1,2,3>"))},
bkK(d,e,f,g,h,i,j,k,l,m){return new A.y3(d,h,f,j,k,g,e,i,l.i("@<0>").b9(m).i("y3<1,2>"))},
a60:function a60(d,e,f,g,h,i,j,k){var _=this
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
I=c[245]
K=c[152]
E=c[217]
L=c[168]
M=c[167]
N=c[255]
O=c[241]
P=c[153]
Q=c[419]
C=a.updateHolder(c[117],C)
D=c[210]
R=c[373]
S=c[388]
F=c[208]
T=c[394]
C.IN.prototype={
gaq(d){return this.c}}
C.On.prototype={
t(d){var x=null,w=A.a5(18),v=A.a5(18)
return A.fy(!1,w,!0,new A.N(B.hg,A.w(A.a([A.y(x,A.b1(this.c,$.aC,x,x,26),B.q,x,x,new A.S(B.ak,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aC,A.h(this.d,x,x,x,x,B.i5,x,x)],y.p),B.u,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bLo(this,d),x,x,x,x,x,x,x)}}
C.ZX.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bxV[x]
v=new A.b6(14,14)
s.push(A.fy(!1,new A.cy(v,v,v,v),!0,new A.N(B.nW,A.atv(w,B.jJ,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cBT(d,w),u,u,u,u,u,u,u))}return new A.N(D.atn,A.w(A.a([D.c9V,B.V,A.Te(1,s,4,8,8,u,B.e6,!0)],t),B.G,B.h,B.I),u)}}
C.P_.prototype={
P(){return new C.aey(new A.aJ(B.at,$.ab()),D.iu)}}
C.aey.prototype={
af(){this.ar()
this.Ir("")},
m(){var x=this.d
x.Z$=$.ab()
x.X$=0
this.a9()},
Ir(d){return this.biM(d)},
biM(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$Ir=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c0t(s))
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
p=A.akc("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aWC(p,null),$async$Ir)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bl.iI(0,A.jg(A.jd(q.e)).bL(0,q.w),null)),"data"))
s.p(new C.c0u(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c0v(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c0w(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Ir,w)},
t(d){var x=this,w=null,v=A.aP(d,w,y.w).w,u=A.cx(w,B.ac,!1,w,!0,B.x,w,A.cA(),x.d,w,w,w,w,w,2,D.aGb,B.a2,!0,w,!0,w,!1,w,B.aE,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaV6(),w,!1,w,w,!1,w,!0,w,B.ap,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.az,w,B.b9,w,B.te,w,w),t=x.r
if(t!=null)t=A.c9(A.h(t,w,w,w,w,B.n0,B.a4,w),w,w)
else t=x.f?D.bZN:M.baU(D.c_a,new C.c0y(x),x.e.length,w,w,!1)
return A.aA(new A.N(D.atl,A.w(A.a([u,B.ad,A.Z(t,1),B.aC,D.adJ],y.p),B.G,B.h,B.k),w),v.a.b*0.62,w)}}
C.RI.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aP(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b0(s.c,"asset:"))return A.atv(B.f.bE(s.c,6),B.jJ,120,120)
if(p==="image"||p==="gif")return A.d4(r,A.iz(A.a5(16),new A.e7(new A.aT(0,q,0,320),A.hD(s.c,new C.b0V(q),B.bj,r,new C.b0W(q),r,r),r)),B.a2,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b0X(s,d),r,r,r,r,r,r,!1,B.b1)
p=A.a5(16)
x=s.f
w=x?$.aC:B.ak
v=A.a5(16)
u=A.b1(Q.Pg,x?B.t:$.aC,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.h(t,2,B.P,r,r,A.aL(r,r,x?B.t:B.y,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fy(!1,p,!0,A.y(r,A.H(A.a([u,B.a9,new A.cR(1,B.aU,t,r),B.b7,A.b1(B.vD,x?B.t:B.a_,r,r,18)],y.p),B.u,B.h,B.I,0,r),B.q,r,new A.aT(0,q,0,1/0),new A.S(w,r,r,v,r,r,B.z),r,r,r,D.asS,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b0Y(s),r,r,r,r,r,r,r)},
gaq(d){return this.e}}
C.w9.prototype={
cW(){var x=this,w=y.T,v=A.eS(x).F(A.cL($.bf(),new C.bGf(),y.D,w),w)
A.eS(x).Oo(new C.bGg(x))
if(v==null)return B.ac
w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.MA(0,"typing:"+x.x,B.yG).bAp(new C.bGh(x,v),"typing")
w.Qh(0)
x.y=w
x.Q=A.q4(B.hL,new C.bGi(x))
return B.ac},
alb(){var x,w=this,v=w.z
v.e7(v,new C.bGc(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c5(v,v.r,v.e,A.u(v).i("c5<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aR(w.ga2(0))||!B.e.e3(x,J.ds7(w.ga2(0))))w.sa2(0,x)},
adz(d){var x,w=this,v=w.y,u=A.eS(w).a_(0,$.bf(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.c9(w.as).a<2e6)return
w.as=x
v.afc(0,"typing",A.R(["id",t,"name",d],y.N,y.z),B.Hg).cI(new C.bGl(),new C.bGm(),y.H)},
d_(d){var x=this.y,w=A.eS(this).a_(0,$.bf(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.ji(0,0),0,!1)
x.afc(0,"typing",A.R(["id",v,"stop",!0],y.N,y.z),B.Hg).cI(new C.bGj(),new C.bGk(),y.H)}}
C.Bn.prototype={}
C.ap0.prototype={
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
v=new C.b19().$3(B.qN,"Voltar",new C.b16(d))
u=s.r
v=A.a([v,B.ae,A.Z(u==null?t:A.aF(t,u,r),1)],x)
B.e.n(v,A.a([B.ae,A.KH(A.y(B.H,S.PK,B.q,r,r,r,r,44,r,r,r,r,44),r,new C.b17(s),new C.b18(s),r,D.bQv,"Mais op\xe7\xf5es",y.N)],x))
return A.y(r,A.w(A.a([A.H(v,B.u,B.h,B.k,0,r)],x),B.E,B.h,B.I),B.q,r,r,new A.S(B.t,r,r,B.tY,q,r,B.z),r,r,r,new A.X(20,w.r.b+20,20,14),r,r,r)},
gaq(d){return this.c}}
C.ad_.prototype={
t(d){return B.a7}}
C.zM.prototype={
t(d){var x=null,w=A.aP(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.N(E.ND,A.h(v,x,x,x,x,A.aL(x,x,C.d7s(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.h(this.c,x,x,x,x,A.aL(x,x,s?B.t:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bn,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.e7(new A.aT(0,w.a.a*0.78,0,1/0),A.y(x,A.w(o,B.G,B.h,B.I),B.q,x,x,new A.S(r,x,x,new A.cy(F.yy,F.yy,new A.b6(q,q),new A.b6(p,p)),x,x,B.z),x,x,x,new A.X(14,t,14,10),x,x,x),x)}}
C.ap_.prototype={
aiX(d){if(!P.H0(this.c.a.a)){d.O(y.q).f.a3(D.c08)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.aF(A.y(B.H,I.vM,B.q,t,t,B.fj,t,44,t,t,t,t,44),u.e,t),B.a9],s))
x=A.a5(24)
w=A.b_(B.y,1.5)
r.push(A.Z(A.y(B.bk,A.cx(t,B.ac,!1,t,!0,B.x,t,A.cA(),u.c,t,t,t,t,t,2,A.jm(t,B.aN,t,B.a0,t,t,t,t,!0,B.aN,t,t,t,t,t,t,!1,t,t,t,t,B.aN,t,t,t,t,t,t,t,t,B.lr,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a2,!0,t,!0,t,!1,t,B.aE,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b1_(u,d),t,!1,t,t,!1,t,!0,t,B.ap,t,t,t,t,t,t,t,t,t,t,t,B.dJ,!0,B.az,t,B.b9,t,B.aai,t,t),B.q,t,t,new A.S(B.t,t,w,x,t,t,B.z),t,48,t,B.cd,t,t,t),1))
r.push(B.a9)
r.push(A.bq(t,!0,t,A.aF(A.y(B.H,D.aEE,B.q,t,t,B.fj,t,44,t,t,t,t,44),new C.b10(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a8,t))
v=A.H(r,B.u,B.h,B.k,0,t)
r=A.a([new A.eZ(0,B.cP,B.y.cg(0.12),B.l9,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aA(A.L_(B.x,new C.b11(u),w,t,B.ic,B.bK,new C.b12()),34,t),B.ad],s))
x.push(v)
return A.y(t,A.bG(!0,new A.N(B.fI,A.w(x,B.E,B.h,B.I),t),t,D.asm,!1),B.q,t,t,new A.S(B.t,t,t,B.pN,r,t,B.z),t,t,t,t,t,t,t)}}
C.RJ.prototype={
t(d){var x=null,w=this.c
return A.anE(B.fg,w==null?D.bZb:new A.N(D.atp,A.c9(A.h(w,x,x,x,x,B.km,x,x),x,x),x),B.c4,B.aS)}}
C.KK.prototype={
P(){return new C.afk()}}
C.afk.prototype={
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
aV9(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbz(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.cag(w,x))},
b7Q(){var x,w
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
r.push(A.ca(t,A.y(B.H,A.h(""+s,t,t,t,t,B.i5,t,t),B.q,t,B.kz,new A.S(B.t,t,v,x,t,t,B.z),t,20,t,O.Df,t,t,t),t,t,t,-6,-6,t))}q.push(A.ca(16,A.bq(t,!0,t,A.aF(A.bH(B.ar,r,B.q,B.ay,t),u.gb7P(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a8,t),t,t,t,20,t,t))}return A.bH(B.ar,q,B.x,B.ay,t)}}
C.bq_.prototype={
J(){return"PopupMenuPosition."+this.b}}
C.aZP.prototype={
$1(d){return A.mj(d,null,!0,null,null,y.S,y.z)},
gXN(d){return D.aht},
azm(d,e,f,g,h){return this.gXN(this).$3$1(e,f,g,h)}}
C.aZQ.prototype={
$3$1(d,e,f,g){return C.dbc(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.amB.prototype={}
C.IS.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b1F(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.acZ.prototype={}
C.a60.prototype={}
var z=a.updateTypes(["~()","ZX(L)","P_(L)","E<~>(c)","t<c>()","w9(c)","y3<0^,1^>(0^(){$allTransitiveDependencies!z<he>?,argument!P?,dependencies!z<he>?,from!kR?,isAutoDispose!B,name!c?,retry!bw?(v,P)?})<fr<1^>,P?>"])
C.cRo.prototype={
$1(d){var x=null,w=y.p
return new A.N(D.atY,A.w(A.a([A.H(A.a([new C.On(B.hR,"Foto","photo",x),new C.On(D.aD0,"Ficheiro","file",x),new C.On(N.jZ,"Sticker","sticker",x),new C.On(D.aCT,"GIF","gif",x)],w),B.u,B.a1a,B.k,0,x)],w),B.u,B.h,B.I),x)},
$S:62}
C.cRp.prototype={
$1(d){return D.crC},
$S:z+1}
C.cRq.prototype={
$1(d){return D.coW},
$S:z+2}
C.bLo.prototype={
$0(){return A.an(this.b,!1).an(this.a.e)},
$S:0}
C.cBT.prototype={
$0(){return A.an(this.a,!1).an(this.b)},
$S:0}
C.c0t.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c0u.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bg(this.b,y.P),v=A.u(w),w=new A.af(w,w.gA(w),v.i("af<U.E>")),u=y.f,v=v.i("U.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bd(s,new A.T(A.Y(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.Y(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c0v.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c0w.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c0y.prototype={
$2(d,e){var x=null,w=this.a
return A.fy(!1,x,!0,A.iz(A.a5(10),A.hD(w.e[e].a,x,B.bj,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c0x(w,d,e),x,x,x,x,x,x,x)},
$S:1353}
C.c0x.prototype={
$0(){return A.an(this.b,!1).an(this.a.e[this.c].b)},
$S:0}
C.b0X.prototype={
$0(){var x=y.H
return A.an(this.b,!1).fa(A.tA(new C.b0U(this.a),null,x),x)},
$S:0}
C.b0U.prototype={
$1(d){var x=null
return A.kw(A.cZI(B.ao,x,B.t,x),B.ao,A.c9(H.d_Y(B.a0,A.mb(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1354}
C.b0W.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1355}
C.b0V.prototype={
$3(d,e,f){var x=null
return A.y(x,D.aEO,B.q,B.ak,x,x,x,120,x,x,x,x,this.a)},
$S:47}
C.b0Y.prototype={
$0(){return A.rM(A.dr(this.a.c,0,null),B.l_,null)},
$S:0}
C.bGf.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bGg.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aL(0)
x=w.y
w.y=null
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yg(x).cI(new C.bGd(),new C.bGe(),y.H)}},
$S:0}
C.bGd.prototype={
$1(d){},
$S:114}
C.bGe.prototype={
$1(d){},
$S:14}
C.bGh.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.e_(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.x(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.x(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.M(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.T(v,new A.aa(Date.now(),0,!1).dO(5e6)))}u.alb()},
$S:234}
C.bGi.prototype={
$1(d){return this.a.alb()},
$S:54}
C.bGc.prototype={
$2(d,e){return e.b.eU(this.a)},
$S:1356}
C.bGl.prototype={
$1(d){},
$S:259}
C.bGm.prototype={
$1(d){},
$S:14}
C.bGj.prototype={
$1(d){},
$S:259}
C.bGk.prototype={
$1(d){},
$S:14}
C.cY2.prototype={
$1(d){return B.e.gI(d.split(" "))},
$S:23}
C.cXk.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.h(t.length===0?"Anexo":t,2,B.P,r,r,B.IY,r,r)
s=u.d
s=s==null?r:A.h(s,r,r,r,r,r,r,r)
p.push(A.jK(!1,B.a0,r,r,!0,r,r,r,!0,r,D.aEx,r,r,r,r,new C.cXj(d,u),!1,r,r,r,r,r,s,r,t,r,E.PG,r))}return A.bG(!0,new A.N(D.ato,A.w(A.a([D.ccF,B.aw,D.cdJ,B.M,new A.cR(1,B.aU,A.db(p,r,r,r,!1,!0),r)],q),B.G,B.h,B.I),r),r,B.a0,!0)},
$S:30}
C.cXj.prototype={
$0(){return A.an(this.a,!1).an(this.b)},
$S:0}
C.b19.prototype={
$3(d,e,f){var x=null
return A.l1(A.aF(A.y(B.H,d,B.q,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1357}
C.b16.prototype={
$0(){return A.i5(this.a,!1)},
$S:0}
C.b18.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b17.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u].a
r.push(A.bpZ(A.h(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bQn)
return r},
$S:66}
C.b1_.prototype={
$1(d){return this.a.aiX(this.b)},
$S:3}
C.b10.prototype={
$0(){return this.a.aiX(this.b)},
$S:0}
C.b12.prototype={
$2(d,e){return B.a9},
$S:85}
C.b11.prototype={
$2(d,e){var x=null,w=this.a,v=A.a5(17),u=A.b_(B.y,1.5)
return A.aF(A.y(B.H,A.h(w.w[e],x,x,x,x,B.dA,x,x),B.q,x,x,new A.S(B.t,x,u,v,x,x,B.z),x,34,x,B.co,x,x,x),new C.b0Z(w,e),x)},
$S:178}
C.b0Z.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.cag.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b1F.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("IS.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.aey.prototype,"gaV6","Ir",3)
w(C,"dSc","dEA",5)
v(C.w9.prototype,"gio","cW",4)
var t
v(t=C.afk.prototype,"ga20","aV9",0)
v(t,"gb7P","b7Q",0)
u(C,"dRe",1,function(){return{$allTransitiveDependencies:B.cI,argument:B.cI,dependencies:B.cI,from:B.cI,isAutoDispose:B.cI,name:B.cI,retry:B.cI}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bkK",function(d,e,f,g,h,i,j,k){return C.bkK(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bkK(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bkK(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.P,[C.IN,C.Bn,C.aZP,C.aZQ,C.amB])
w(A.bE,[C.cRo,C.cRp,C.cRq,C.b0U,C.b0W,C.b0V,C.bGf,C.bGd,C.bGe,C.bGh,C.bGi,C.bGl,C.bGm,C.bGj,C.bGk,C.cY2,C.cXk,C.b19,C.b18,C.b17,C.b1_])
w(A.G,[C.On,C.ZX,C.RI,C.ap0,C.ad_,C.zM,C.ap_,C.RJ])
w(A.bU,[C.bLo,C.cBT,C.c0t,C.c0u,C.c0v,C.c0w,C.c0x,C.b0X,C.b0Y,C.bGg,C.cXj,C.b16,C.b10,C.b0Z,C.cag,C.b1F])
w(A.J,[C.P_,C.KK])
w(A.a1,[C.aey,C.afk])
w(A.cN,[C.c0y,C.bGc,C.b12,C.b11])
v(C.w9,A.fr)
v(C.bq_,A.fu)
v(C.acZ,A.kR)
v(C.IS,C.acZ)
v(C.a60,C.IS)
x(C.acZ,C.amB)})()
A.bI(b.typeUniverse,JSON.parse('{"ZX":{"G":[],"e":[],"f":[]},"P_":{"J":[],"e":[],"f":[]},"On":{"G":[],"e":[],"f":[]},"aey":{"a1":["P_"]},"RI":{"G":[],"e":[],"f":[]},"w9":{"fr":["t<c>"]},"ap0":{"G":[],"e":[],"f":[]},"ad_":{"G":[],"e":[],"f":[]},"KK":{"J":[],"e":[],"f":[]},"zM":{"G":[],"e":[],"f":[]},"ap_":{"G":[],"e":[],"f":[]},"RJ":{"G":[],"e":[],"f":[]},"afk":{"a1":["KK"]},"IS":{"kR":[],"he":[],"Hn":[],"lT":[]},"a60":{"IS":["1","2","2","3","2","y3<1,2>"],"kR":[],"he":[],"Hn":[],"lT":[],"IS.0":"1"}}'))
A.ak3(b.typeUniverse,JSON.parse('{"amB":5,"acZ":6}'))
var y=(function rtii(){var x=A.C
return{D:x("cH"),E:x("cf"),V:x("r<eZ>"),X:x("r<pL<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dM"),S:x("fr<@>"),F:x("+(c,aa)"),C:x("Bn"),N:x("c"),q:x("dl"),z:x("@"),r:x("v"),B:x("IN?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cde=new A.D("Powered by GIPHY",null,G.IW,null,null,null,null,null,null,null)
D.adJ=new A.dn(B.e7,null,null,D.cde,null)
D.agC=new A.S(B.y,null,null,null,B.ja,null,B.aq)
D.L6=new C.aZP()
D.aht=new C.aZQ()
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
D.bxV=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bAj=x([],A.C("r<deW>"))
D.bAn=x([],A.C("r<+(c,~())>"))
D.iu=x([],y.L)
D.amY=new A.a_(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.B)
D.anM=new A.a_(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.B)
D.aoQ=new A.a_(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.B)
D.ano=new A.a_(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.B)
D.bED=x([D.amY,B.dR,D.anM,D.aoQ,D.ano],A.C("r<a_>"))
D.bQn=new A.jN("report",!0,R.abs,null,A.C("jN<c>"))
D.bQv=new C.bq_(1,"under")
D.co0=new C.ad_(null)
D.bQz=new A.ez(null,0,0,null,null,null,D.co0,null)
D.bZb=new A.bK(1/0,null,null,null)
D.bZN=new L.BE(12,3,null)
D.c_a=new A.BH(3,6,6,1,null)
D.ccX=new A.D("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.c08=new A.bL(D.ccX,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.ceF=new A.D("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.c0d=new A.bL(D.ceF,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.cbF=new A.D("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.c0B=new A.bL(D.cbF,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c9V=new A.D("Stickers",null,B.a3,null,null,null,null,null,null,null)
D.ccF=new A.D("Que mensagem queres denunciar?",null,B.fZ,null,null,null,null,null,null,null)
D.cdJ=new A.D("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.K,null,null,null,null,null,null,null)
D.coW=new C.P_(null)
D.crC=new C.ZX(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e5k","D4",()=>D.L6.azm(0,C.dSc(),A.C("w9"),A.C("t<c>"),y.N))})()};
(a=>{a["9infLmiUfShZ3awaBMtCsoESWMI="]=a.current})($__dart_deferred_initializers__);