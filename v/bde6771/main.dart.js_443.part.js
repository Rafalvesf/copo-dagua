((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,Q,C={
dJp(){var x,w=$.Ia(),v=J.nQ(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aP(B.j.hD(w.pE(256),16),2,"0")
return B.e.hg(v)},
aVA(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aVA=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.P()
q=r.b
q===$&&A.b()
q=q.gbs().e.a
u=(q==null?null:q.r).a
t=B.f.u(e,".")?B.e.ga5(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dJp()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.R("chat-attachments")
x=3
return A.d(q.yf(s,d,new A.qB("3600",!1,f)),$async$aVA)
case 3:r=r.b.ay
r===$&&A.b()
v=r.R("chat-attachments").Cg(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aVA,w)},
dfd(d){var x,w=B.e.ga5(d.split(".")).toLowerCase()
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
rG(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$rG=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bQ(null,new C.cOJ(),!1,d,!0,!1,null,l),$async$rG)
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
return A.d(new A.mX().aBD(85,2048,B.fI),$async$rG)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.kg(),$async$rG)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fc(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aVA(t,s,C.dfd(s)),$async$rG)
case 12:v=new j.IN(f,r,s)
x=1
break
case 7:x=13
return A.d($.djK().xV(D.bzN,null,null),$async$rG)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.kg(),$async$rG)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a3(D.c_4)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.c9(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbtK(p))
if(B.f.fc(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aVA(t,l,C.dfd(l)),$async$rG)
case 15:v=new j.IN(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bQ(null,new C.cOK(),!1,d,!0,!1,null,l),$async$rG)
case 16:n=f
v=n==null?null:new C.IN("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bQ(null,new C.cOL(),!1,d,!0,!0,null,l),$async$rG)
case 17:m=f
v=m==null?null:new C.IN(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rG,w)},
IN:function IN(d,e,f){this.a=d
this.b=e
this.c=f},
cOJ:function cOJ(){},
cOK:function cOK(){},
cOL:function cOL(){},
Ol:function Ol(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bKU:function bKU(d,e){this.a=d
this.b=e},
ZU:function ZU(d){this.a=d},
czA:function czA(d,e){this.a=d
this.b=e},
OZ:function OZ(d){this.a=d},
aek:function aek(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c00:function c00(d){this.a=d},
c01:function c01(d,e){this.a=d
this.b=e},
c02:function c02(d){this.a=d},
c03:function c03(d){this.a=d},
c05:function c05(d){this.a=d},
c04:function c04(d,e,f){this.a=d
this.b=e
this.c=f},
RC:function RC(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b0l:function b0l(d,e){this.a=d
this.b=e},
b0i:function b0i(d){this.a=d},
b0k:function b0k(d){this.a=d},
b0j:function b0j(d){this.a=d},
b0m:function b0m(d){this.a=d},
dBr(d){return new C.w7(d,A.F(y.N,y.F),new A.ab(A.jm(0,0),0,!1))},
d1D(d){var x,w=J.a6(d)
if(w.gY(d))return null
x=w.dr(d,new C.cVa(),y.N).bt(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
w7:function w7(d,e,f){var _=this
_.x=d
_.y=null
_.z=e
_.Q=null
_.as=f
_.b=null},
bFw:function bFw(){},
bFx:function bFx(d){this.a=d},
bFu:function bFu(){},
bFv:function bFv(){},
bFy:function bFy(d,e){this.a=d
this.b=e},
bFz:function bFz(d){this.a=d},
bFt:function bFt(d){this.a=d},
bFC:function bFC(){},
bFD:function bFD(){},
bFA:function bFA(){},
bFB:function bFB(){},
cVa:function cVa(){},
a_X(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a_X=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a3(D.c_s)
x=1
break}x=3
return A.d(A.bQ(null,new C.cUu(A.dh(h,0,A.eg(12,"count",y.r),A.a8(h).c).bt(0)),!1,d,!0,!0,null,y.C),$async$a_X)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.wA(d,e,f,u.c,u.d,g,t),$async$a_X)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a_X,w)},
Bc:function Bc(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cUu:function cUu(d){this.a=d},
cUt:function cUt(d,e){this.a=d
this.b=e},
cX4(d,e,f,g,h,i,j,k,l){return new C.aoB(g,d,k,h,i,e,j,l,f,null)},
aoB:function aoB(d,e,f,g,h,i,j,k,l,m){var _=this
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
b0y:function b0y(){},
b0v:function b0v(d){this.a=d},
b0x:function b0x(d){this.a=d},
b0w:function b0w(d){this.a=d},
cHO(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.af)
v=new A.b8(16,16)
u=d[x]
w.push(new A.bI(1,B.as,A.y(t,A.x(A.a([A.h(u.a,1,B.V,t,t,B.cd,t,t),B.aN,A.h(u.b,t,t,t,t,B.bm,B.a3,t)],s),B.u,B.h,B.k),B.r,t,t,new A.R(B.an,t,t,new A.cI(v,v,v,v),t,t,B.z),t,t,t,D.auw,t,t,t),t))
B.e.n(r,w)}return A.K(r,B.u,B.h,B.k,0,t)},
alj(d,e,f){var x,w=null
if(f){x=A.h9(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.ad,B.bj,w,w,B.da,w)
x=new A.am(A.hu(A.h(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.cc(B.a4,w,w,B.t,w,w,B.ad,w,w,B.da)
x=new A.am(A.bF(A.h(d,w,w,w,w,w,w,w),e,x),w)}return A.aF(x,52,w)},
d0A(d,e,f,g){var x=null,w=y.p,v=A.a([new A.d4(1,B.b5,A.h(d,x,x,x,x,B.cd,B.a3,x),x)],w)
if(g)B.e.n(v,A.a([B.dy,D.Pk],w))
v=A.a([new A.cm(d,76,e,!1,!0,x),B.aD,A.K(v,B.u,B.h,B.J,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aN,A.h(f,x,x,x,x,B.L,B.a3,x)],w))
return new A.bp(B.au,x,B.az,B.x,A.a([new A.Q(B.iW,A.bX(A.x(v,B.u,B.h,B.k),x,x),x),D.bQ5],w),x)},
cHv(d,e){var x,w,v=null,u=A.aS(d,B.dH,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a_)
w.push(e[x])
B.e.n(s,w)}return A.bG(!0,new A.dZ(new A.aP(0,1/0,0,u.a.b*0.9),A.dW(A.x(s,B.E,B.h,B.k),B.x,v,B.al,v,B.av),v),v,B.Z,!1)},
acK:function acK(d){this.a=d},
d4y(d){var x,w,v,u
for(x=new A.cf(d),w=y.E,x=new A.af(x,x.gA(0),w.i("af<U.E>")),w=w.i("U.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bEb[B.j.aD(v,5)]},
cX3(d,e,f,g,h,i,j){return new C.aoA(d,i,f,e,g,j,h,null)},
zE:function zE(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aoA:function aoA(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b0o:function b0o(d,e){this.a=d
this.b=e},
b0p:function b0p(d,e){this.a=d
this.b=e},
b0r:function b0r(){},
b0q:function b0q(d){this.a=d},
b0n:function b0n(d,e){this.a=d
this.b=e},
RD:function RD(d,e){this.c=d
this.a=e},
KG:function KG(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
af3:function af3(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
c98:function c98(d,e){this.a=d
this.b=e},
bpt:function bpt(d,e){this.a=d
this.b=e},
aZc:function aZc(){},
aZd:function aZd(){},
am9:function am9(){},
IR:function IR(){},
b13:function b13(d,e){this.a=d
this.b=e},
acJ:function acJ(){},
d8n(d,e,f,g,h,i,j,k){return new C.a5U(A.dNc(C.dNW(),i,j),d,g,h,e,A.alH(e),f,i.i("@<0>").b8(j).b8(k).i("a5U<1,2,3>"))},
bkl(d,e,f,g,h,i,j,k,l,m){return new A.y1(d,h,f,j,k,g,e,i,l.i("@<0>").b8(m).i("y1<1,2>"))},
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
G=c[387]
H=c[178]
I=c[258]
K=c[155]
E=c[235]
L=c[170]
M=c[168]
N=c[268]
O=c[388]
P=c[156]
Q=c[434]
C=a.updateHolder(c[122],C)
D=c[229]
R=c[384]
S=c[398]
F=c[227]
T=c[405]
C.IN.prototype={
gao(d){return this.c}}
C.Ol.prototype={
t(d){var x=null,w=A.a5(18),v=A.a5(18)
return A.f9(!1,w,!0,new A.Q(B.hG,A.x(A.a([A.y(x,A.aY(this.c,$.ay,x,x,26),B.r,x,x,new A.R(B.an,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aD,A.h(this.d,x,x,x,x,B.iA,x,x)],y.p),B.u,B.h,B.J),x),x,!0,x,x,x,x,x,x,x,x,new C.bKU(this,d),x,x,x,x,x,x,x)}}
C.ZU.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bxs[x]
v=new A.b8(14,14)
s.push(A.f9(!1,new A.cI(v,v,v,v),!0,new A.Q(B.qc,A.at1(w,B.jJ,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.czA(d,w),u,u,u,u,u,u,u))}return new A.Q(D.asW,A.x(A.a([D.c8v,B.S,A.T6(1,s,4,8,8,u,B.e0,!0)],t),B.G,B.h,B.J),u)}}
C.OZ.prototype={
P(){return new C.aek(new A.aI(B.ap,$.aa()),D.il)}}
C.aek.prototype={
ae(){this.ar()
this.HS("")},
m(){var x=this.d
x.a0$=$.aa()
x.X$=0
this.a7()},
HS(d){return this.bhm(d)},
bhm(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$HS=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c00(s))
v=3
m=B.f.B(d)
l=m.length===0
r=l?"trending":"search"
k=A.p(r)
q=A.F(y.N,y.z)
J.b6(q,"api_key","hesiTgROn0yX7ND3qxoBYcYGpMAouZKa")
J.b6(q,"limit","24")
J.b6(q,"rating","pg")
l=!l
if(l)J.b6(q,"q",m)
if(l)J.b6(q,"lang","pt")
p=A.ajU("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aW1(p,null),$async$HS)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.br.j7(0,A.jj(A.jg(q.e)).bJ(0,q.w),null)),"data"))
s.p(new C.c01(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c02(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c03(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$HS,w)},
t(d){var x=this,w=null,v=A.aS(d,w,y.w).w,u=A.cr(w,B.aa,!1,w,!0,B.x,w,A.cv(),x.d,w,w,w,w,w,2,D.aFF,B.a1,!0,w,!0,w,!1,w,B.aC,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaTS(),w,!1,w,w,!1,w,!0,w,B.al,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.ay,w,B.b4,w,B.t2,w,w),t=x.r
if(t!=null)t=A.bX(A.h(t,w,w,w,w,B.mC,B.a3,w),w,w)
else t=x.f?D.bYE:M.bar(D.bZ1,new C.c05(x),x.e.length,w,w,!1)
return A.aF(new A.Q(D.asU,A.x(A.a([u,B.ac,A.a2(t,1),B.aD,D.adf],y.p),B.G,B.h,B.k),w),v.a.b*0.62,w)}}
C.RC.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aS(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b2(s.c,"asset:"))return A.at1(B.f.bD(s.c,6),B.jJ,120,120)
if(p==="image"||p==="gif")return A.d5(r,A.hV(A.a5(16),new A.dZ(new A.aP(0,q,0,320),A.iy(s.c,new C.b0j(q),B.bp,r,new C.b0k(q),r,r),r),B.bi),B.a1,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b0l(s,d),r,r,r,r,r,r,!1,B.b_)
p=A.a5(16)
x=s.f
w=x?$.ay:B.an
v=A.a5(16)
u=A.aY(Q.OT,x?B.t:$.ay,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.h(t,2,B.V,r,r,A.aH(r,r,x?B.t:B.y,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.f9(!1,p,!0,A.y(r,A.K(A.a([u,B.ab,new A.d4(1,B.b5,t,r),B.be,A.aY(B.vp,x?B.t:B.Y,r,r,18)],y.p),B.u,B.h,B.J,0,r),B.r,r,new A.aP(0,q,0,1/0),new A.R(w,r,r,v,r,r,B.z),r,r,r,D.asp,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b0m(s),r,r,r,r,r,r,r)},
gao(d){return this.e}}
C.w7.prototype={
d0(){var x=this,w=y.T,v=A.eV(x).F(A.cB($.bc(),new C.bFw(),y.D,w),w)
A.eV(x).NS(new C.bFx(x))
if(v==null)return B.aa
w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.M_(0,"typing:"+x.x,B.ys).byC(new C.bFy(x,v),"typing")
w.PL(0)
x.y=w
x.Q=A.ro(B.hF,new C.bFz(x))
return B.aa},
aku(){var x,w=this,v=w.z
v.eg(v,new C.bFt(new A.ab(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c4(v,v.r,v.e,A.u(v).i("c4<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aU(w.gZ(0))||!B.e.e5(x,J.dp0(w.gZ(0))))w.sZ(0,x)},
acQ(d){var x,w=this,v=w.y,u=A.eV(w).a_(0,$.bc(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.ab(Date.now(),0,!1)
if(x.cd(w.as).a<2e6)return
w.as=x
v.aew(0,"typing",A.S(["id",t,"name",d],y.N,y.z),B.H0).cI(new C.bFC(),new C.bFD(),y.H)},
cZ(d){var x=this.y,w=A.eV(this).a_(0,$.bc(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.ab(A.jm(0,0),0,!1)
x.aew(0,"typing",A.S(["id",v,"stop",!0],y.N,y.z),B.H0).cI(new C.bFA(),new C.bFB(),y.H)}}
C.Bc.prototype={}
C.aoB.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cm(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.d4(1,B.b5,A.h(s.c,1,B.V,r,r,B.a6,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.dy,D.Pk],x))
w=A.a([A.K(w,B.u,B.h,B.k,0,r)],x)
v=s.y
if(v!=null){u=A.a5(999)
w.push(new A.Q(B.q6,A.y(r,A.h(v,1,r,r,r,B.ju,r,r),B.r,r,r,new A.R(B.dr,r,r,u,r,r,B.z),r,r,r,B.D7,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.h(v,1,B.V,r,r,A.aH(r,r,B.Y,r,r,r,r,r,r,r,r,13,r,r,B.b2,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.K(A.a([q,B.ah,A.a2(A.x(w,B.G,B.h,B.J),1)],x),B.u,B.h,B.k,0,r)
q=A.a([new A.cZ(0,B.bo,B.y.c3(0.06),B.Gr,14)],y.V)
w=A.aS(d,B.b3,y.w).w
v=new C.b0y().$3(B.qq,"Voltar",new C.b0v(d))
u=s.r
v=A.a([v,B.ah,A.a2(u==null?t:A.aM(t,u,r),1)],x)
B.e.n(v,A.a([B.ah,A.KD(A.y(B.H,S.Po,B.r,r,r,r,r,44,r,r,r,r,44),r,new C.b0w(s),new C.b0x(s),r,D.bQ1,"Mais op\xe7\xf5es",y.N)],x))
return A.y(r,A.x(A.a([A.K(v,B.u,B.h,B.k,0,r)],x),B.E,B.h,B.J),B.r,r,r,new A.R(B.t,r,r,B.tN,q,r,B.z),r,r,r,new A.a0(20,w.r.b+20,20,14),r,r,r)},
gao(d){return this.c}}
C.acK.prototype={
t(d){return B.a7}}
C.zE.prototype={
t(d){var x=null,w=A.aS(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.Q(E.Nd,A.h(v,x,x,x,x,A.aH(x,x,C.d4y(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.h(this.c,x,x,x,x,A.aH(x,x,s?B.t:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bl,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.dZ(new A.aP(0,w.a.a*0.78,0,1/0),A.y(x,A.x(o,B.G,B.h,B.J),B.r,x,x,new A.R(r,x,x,new A.cI(F.yk,F.yk,new A.b8(q,q),new A.b8(p,p)),x,x,B.z),x,x,x,new A.a0(14,t,14,10),x,x,x),x)}}
C.aoA.prototype={
aif(d){if(!P.H_(this.c.a.a)){d.O(y.q).f.a3(D.c__)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.aM(A.y(B.H,I.vy,B.r,t,t,B.fc,t,44,t,t,t,t,44),u.e,t),B.ab],s))
x=A.a5(24)
w=A.aV(B.y,1.5)
r.push(A.a2(A.y(B.bk,A.cr(t,B.aa,!1,t,!0,B.x,t,A.cv(),u.c,t,t,t,t,t,2,A.iX(t,B.aR,t,B.Z,t,t,t,t,!0,B.aR,t,t,t,t,t,t,!1,t,t,t,t,B.aR,t,t,t,t,t,t,t,t,B.l6,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a1,!0,t,!0,t,!1,t,B.aC,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b0o(u,d),t,!1,t,t,!1,t,!0,t,B.al,t,t,t,t,t,t,t,t,t,t,t,B.ee,!0,B.ay,t,B.b4,t,B.a9P,t,t),B.r,t,t,new A.R(B.t,t,w,x,t,t,B.z),t,48,t,B.cc,t,t,t),1))
r.push(B.ab)
r.push(A.bl(t,!0,t,A.aM(A.y(B.H,D.aEd,B.r,t,t,B.fc,t,44,t,t,t,t,44),new C.b0p(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a5,t))
v=A.K(r,B.u,B.h,B.k,0,t)
r=A.a([new A.cZ(0,B.bo,B.y.c3(0.12),B.ka,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aF(A.EK(B.x,new C.b0q(u),w,t,B.i3,B.bI,new C.b0r()),34,t),B.ac],s))
x.push(v)
return A.y(t,A.bG(!0,new A.Q(B.eU,A.x(x,B.E,B.h,B.J),t),t,D.arW,!1),B.r,t,t,new A.R(B.t,t,t,B.ps,r,t,B.z),t,t,t,t,t,t,t)}}
C.RD.prototype={
t(d){var x=null,w=this.c
return A.and(B.fx,w==null?D.bY4:new A.Q(D.asY,A.bX(A.h(w,x,x,x,x,B.kl,x,x),x,x),x),B.c7,B.aO)}}
C.KG.prototype={
P(){return new C.af3()}}
C.af3.prototype={
ae(){var x,w=this
w.ar()
x=w.a
w.e=x.d
x.c.am(0,w.ga1s())},
bh(d){var x,w,v=this
v.bC(d)
x=d.c
if(x!==v.a.c){w=v.ga1s()
x.a1(0,w)
v.a.c.am(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.a1(0,this.ga1s())
this.a7()},
aTV(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbz(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.c98(w,x))},
b6A(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aS(x,null,y.w).w
w=this.a
if(x.ax)w.c.hh(0)
else w.c.hN(0,B.eA,T.CI)},
t(d){var x,w,v,u=this,t=null,s=B.j.ah(u.a.d-u.e,0,99),r=y.p,q=A.a([A.ic(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.y(B.H,D.aE7,B.r,t,t,D.afT,t,44,t,t,t,t,44)],r)
if(x){x=A.a5(10)
v=A.aV(B.y,2)
r.push(A.cd(t,A.y(B.H,A.h(""+s,t,t,t,t,B.iA,t,t),B.r,t,B.mY,new A.R(B.t,t,v,x,t,t,B.z),t,20,t,O.NP,t,t,t),t,t,t,-6,-6,t))}q.push(A.cd(16,A.bl(t,!0,t,A.aM(new A.bp(B.au,t,B.az,B.r,r,t),u.gb6z(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a5,t),t,t,t,20,t,t))}return new A.bp(B.au,t,B.az,B.x,q,t)}}
C.bpt.prototype={
I(){return"PopupMenuPosition."+this.b}}
C.aZc.prototype={
$1(d){return A.n3(d,null,!0,null,null,y.S,y.z)},
gXc(d){return D.ahh},
ayp(d,e,f,g,h){return this.gXc(this).$3$1(e,f,g,h)}}
C.aZd.prototype={
$3$1(d,e,f,g){return C.d8n(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.am9.prototype={}
C.IR.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b13(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.acJ.prototype={}
C.a5U.prototype={}
var z=a.updateTypes(["~()","ZU(M)","OZ(M)","D<~>(c)","t<c>()","w7(c)","y1<0^,1^>(0^(){$allTransitiveDependencies!A<ha>?,argument!N?,dependencies!A<ha>?,from!kO?,isAutoDispose!B,name!c?,retry!bz?(v,N)?})<fu<1^>,N?>"])
C.cOJ.prototype={
$1(d){var x=null,w=y.p
return new A.Q(D.atu,A.x(A.a([A.K(A.a([new C.Ol(B.j3,"Foto","photo",x),new C.Ol(D.aCy,"Ficheiro","file",x),new C.Ol(N.k_,"Sticker","sticker",x),new C.Ol(D.aCq,"GIF","gif",x)],w),B.u,B.a0M,B.k,0,x)],w),B.u,B.h,B.J),x)},
$S:68}
C.cOK.prototype={
$1(d){return D.cpP},
$S:z+1}
C.cOL.prototype={
$1(d){return D.cna},
$S:z+2}
C.bKU.prototype={
$0(){return A.ap(this.b,!1).ap(this.a.e)},
$S:0}
C.czA.prototype={
$0(){return A.ap(this.a,!1).ap(this.b)},
$S:0}
C.c00.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c01.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bf(this.b,y.P),v=A.u(w),w=new A.af(w,w.gA(w),v.i("af<U.E>")),u=y.f,v=v.i("U.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bh(s,new A.W(A.Y(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.Y(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c02.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c03.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c05.prototype={
$2(d,e){var x=null,w=this.a
return A.f9(!1,x,!0,A.hV(A.a5(10),A.iy(w.e[e].a,x,B.bp,x,x,x,x),B.bi),x,!0,x,x,x,x,x,x,x,x,new C.c04(w,d,e),x,x,x,x,x,x,x)},
$S:1325}
C.c04.prototype={
$0(){return A.ap(this.b,!1).ap(this.a.e[this.c].b)},
$S:0}
C.b0l.prototype={
$0(){var x=y.H
return A.ap(this.b,!1).fN(A.ty(new C.b0i(this.a),null,x),x)},
$S:0}
C.b0i.prototype={
$1(d){var x=null
return A.lm(A.cWN(B.ao,x,B.t,x),B.ao,A.bX(H.cY4(B.Z,A.nO(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1326}
C.b0k.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1327}
C.b0j.prototype={
$3(d,e,f){var x=null
return A.y(x,D.aEm,B.r,B.an,x,x,x,120,x,x,x,x,this.a)},
$S:62}
C.b0m.prototype={
$0(){return A.ww(A.dz(this.a.c,0,null),B.ob,null)},
$S:0}
C.bFw.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bFx.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aJ(0)
x=w.y
w.y=null
if(x!=null){w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.y3(x).cI(new C.bFu(),new C.bFv(),y.H)}},
$S:0}
C.bFu.prototype={
$1(d){},
$S:114}
C.bFv.prototype={
$1(d){},
$S:14}
C.bFy.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.e0(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.w(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.w(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.K(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.W(v,new A.ab(Date.now(),0,!1).dE(5e6)))}u.aku()},
$S:230}
C.bFz.prototype={
$1(d){return this.a.aku()},
$S:61}
C.bFt.prototype={
$2(d,e){return e.b.fg(this.a)},
$S:1328}
C.bFC.prototype={
$1(d){},
$S:258}
C.bFD.prototype={
$1(d){},
$S:14}
C.bFA.prototype={
$1(d){},
$S:258}
C.bFB.prototype={
$1(d){},
$S:14}
C.cVa.prototype={
$1(d){return B.e.gJ(d.split(" "))},
$S:25}
C.cUu.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.h(t.length===0?"Anexo":t,2,B.V,r,r,B.IA,r,r)
s=u.d
s=s==null?r:A.h(s,r,r,r,r,r,r,r)
p.push(A.jq(!1,B.Z,r,r,!0,r,r,r,!0,r,D.aE6,r,r,r,r,new C.cUt(d,u),!1,r,r,r,r,r,s,r,t,r,E.Pi,r))}return A.bG(!0,new A.Q(D.asX,A.x(A.a([D.cbb,B.aw,D.ccd,B.M,new A.d4(1,B.b5,A.d3(p,r,r,r,r,!1,!0),r)],q),B.G,B.h,B.J),r),r,B.Z,!0)},
$S:31}
C.cUt.prototype={
$0(){return A.ap(this.a,!1).ap(this.b)},
$S:0}
C.b0y.prototype={
$3(d,e,f){var x=null
return A.kX(A.aM(A.y(B.H,d,B.r,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1329}
C.b0v.prototype={
$0(){return A.i2(this.a,!1)},
$S:0}
C.b0x.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b0w.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u].a
r.push(A.bps(A.h(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bPU)
return r},
$S:63}
C.b0o.prototype={
$1(d){return this.a.aif(this.b)},
$S:3}
C.b0p.prototype={
$0(){return this.a.aif(this.b)},
$S:0}
C.b0r.prototype={
$2(d,e){return B.ab},
$S:78}
C.b0q.prototype={
$2(d,e){var x=null,w=this.a,v=A.a5(17),u=A.aV(B.y,1.5)
return A.aM(A.y(B.H,A.h(w.w[e],x,x,x,x,B.dC,x,x),B.r,x,x,new A.R(B.t,x,u,v,x,x,B.z),x,34,x,B.cF,x,x,x),new C.b0n(w,e),x)},
$S:173}
C.b0n.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.c98.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b13.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("IR.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.aek.prototype,"gaTS","HS",3)
w(C,"dOT","dBr",5)
v(C.w7.prototype,"giH","d0",4)
var t
v(t=C.af3.prototype,"ga1s","aTV",0)
v(t,"gb6z","b6A",0)
u(C,"dNW",1,function(){return{$allTransitiveDependencies:B.cL,argument:B.cL,dependencies:B.cL,from:B.cL,isAutoDispose:B.cL,name:B.cL,retry:B.cL}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bkl",function(d,e,f,g,h,i,j,k){return C.bkl(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bkl(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bkl(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.N,[C.IN,C.Bc,C.aZc,C.aZd,C.am9])
w(A.by,[C.cOJ,C.cOK,C.cOL,C.b0i,C.b0k,C.b0j,C.bFw,C.bFu,C.bFv,C.bFy,C.bFz,C.bFC,C.bFD,C.bFA,C.bFB,C.cVa,C.cUu,C.b0y,C.b0x,C.b0w,C.b0o])
w(A.G,[C.Ol,C.ZU,C.RC,C.aoB,C.acK,C.zE,C.aoA,C.RD])
w(A.bR,[C.bKU,C.czA,C.c00,C.c01,C.c02,C.c03,C.c04,C.b0l,C.b0m,C.bFx,C.cUt,C.b0v,C.b0p,C.b0n,C.c98,C.b13])
w(A.H,[C.OZ,C.KG])
w(A.a_,[C.aek,C.af3])
w(A.cJ,[C.c05,C.bFt,C.b0r,C.b0q])
v(C.w7,A.fu)
v(C.bpt,A.fm)
v(C.acJ,A.kO)
v(C.IR,C.acJ)
v(C.a5U,C.IR)
x(C.acJ,C.am9)})()
A.bE(b.typeUniverse,JSON.parse('{"ZU":{"G":[],"e":[],"f":[]},"OZ":{"H":[],"e":[],"f":[]},"Ol":{"G":[],"e":[],"f":[]},"aek":{"a_":["OZ"]},"RC":{"G":[],"e":[],"f":[]},"w7":{"fu":["t<c>"]},"aoB":{"G":[],"e":[],"f":[]},"acK":{"G":[],"e":[],"f":[]},"KG":{"H":[],"e":[],"f":[]},"zE":{"G":[],"e":[],"f":[]},"aoA":{"G":[],"e":[],"f":[]},"RD":{"G":[],"e":[],"f":[]},"af3":{"a_":["KG"]},"IR":{"kO":[],"ha":[],"Hl":[],"lQ":[]},"a5U":{"IR":["1","2","2","3","2","y1<1,2>"],"kO":[],"ha":[],"Hl":[],"lQ":[],"IR.0":"1"}}'))
A.Qa(b.typeUniverse,JSON.parse('{"am9":5,"acJ":6}'))
var y=(function rtii(){var x=A.C
return{D:x("cH"),E:x("cf"),V:x("r<cZ>"),X:x("r<pG<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dU"),S:x("fu<@>"),F:x("+(c,ab)"),C:x("Bc"),N:x("c"),q:x("dk"),z:x("@"),r:x("v"),B:x("IN?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cbN=new A.E("Powered by GIPHY",null,G.Iy,null,null,null,null,null,null,null)
D.adf=new A.dd(B.e2,null,null,D.cbN,null)
D.afT=new A.R(B.y,null,null,null,B.k4,null,B.aq)
D.KK=new C.aZc()
D.ahh=new C.aZd()
D.arW=new A.a0(0,0,0,24)
D.asp=new A.a0(12,10,14,10)
D.asU=new A.a0(16,16,16,12)
D.asW=new A.a0(16,16,16,24)
D.asX=new A.a0(16,16,16,8)
D.asY=new A.a0(16,2,16,8)
D.atu=new A.a0(20,18,20,24)
D.auw=new A.a0(8,12,8,12)
D.aCq=new A.b3(57404,"HeroiconsSolid",null,!1)
D.aCy=new A.b3(57436,"HeroiconsSolid",null,!1)
D.Pk=new A.b2(B.hK,18,B.a4,null,"Verificado",null)
D.aE6=new A.b2(B.fg,null,B.Y,null,null,null)
D.aCg=new A.b3(57347,"HeroiconsSolid",null,!1)
D.aE7=new A.b2(D.aCg,20,B.t,null,null,null)
D.aEd=new A.b2(B.o3,20,B.t,null,null,null)
D.aEm=new A.b2(B.j3,null,B.Y,null,null,null)
D.aDa=new A.b2(B.vs,null,null,null,null,null)
D.aFF=new A.dI(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aDa,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bxs=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bzN=x([],A.C("r<dc7>"))
D.bzR=x([],A.C("r<+(c,~())>"))
D.il=x([],y.L)
D.amD=new A.X(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.C)
D.anq=new A.X(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.C)
D.aos=new A.X(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.C)
D.an3=new A.X(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.C)
D.bEb=x([D.amD,B.dt,D.anq,D.aos,D.an3],A.C("r<X>"))
D.bPU=new A.jN("report",!0,R.ab_,null,A.C("jN<c>"))
D.bQ1=new C.bpt(1,"under")
D.cmd=new C.acK(null)
D.bQ5=new A.eN(null,0,0,null,null,null,D.cmd,null)
D.bY4=new A.bS(1/0,null,null,null)
D.bYE=new L.Bs(12,3,null)
D.bZ1=new A.Bv(3,6,6,1,null)
D.cbt=new A.E("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.c__=new A.bJ(D.cbt,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.cd8=new A.E("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.c_4=new A.bJ(D.cd8,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.cab=new A.E("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.c_s=new A.bJ(D.cab,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c8v=new A.E("Stickers",null,B.a6,null,null,null,null,null,null,null)
D.cbb=new A.E("Que mensagem queres denunciar?",null,B.fY,null,null,null,null,null,null,null)
D.ccd=new A.E("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.L,null,null,null,null,null,null,null)
D.cna=new C.OZ(null)
D.cpP=new C.ZU(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e1O","CV",()=>D.KK.ayp(0,C.dOT(),A.C("w7"),A.C("t<c>"),y.N))})()};
(a=>{a["btSg/5u/zdi9Qk++o1IE9cV9oGU="]=a.current})($__dart_deferred_initializers__);