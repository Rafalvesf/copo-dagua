((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,Q,C={
dLb(){var x,w=$.If(),v=J.nR(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aP(B.j.hK(w.pC(256),16),2,"0")
return B.e.hl(v)},
aVN(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aVN=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.Q()
q=r.b
q===$&&A.b()
q=q.gbv().e.a
u=(q==null?null:q.r).a
t=B.f.u(e,".")?B.e.ga6(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dLb()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.S("chat-attachments")
x=3
return A.d(q.yp(s,d,new A.qI("3600",!1,f)),$async$aVN)
case 3:r=r.b.ay
r===$&&A.b()
v=r.S("chat-attachments").CD(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aVN,w)},
dgV(d){var x,w=B.e.ga6(d.split(".")).toLowerCase()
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
return A.d(A.bO(null,new C.cQs(),!1,d,!0,!1,null,l),$async$rM)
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
return A.d(new A.n_().aCv(85,2048,B.fO),$async$rM)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.kf(),$async$rM)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.ff(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aVN(t,s,C.dgV(s)),$async$rM)
case 12:v=new j.IP(f,r,s)
x=1
break
case 7:x=13
return A.d($.dlu().y5(D.bzL,null,null),$async$rM)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.kf(),$async$rM)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a3(D.c_D)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.c3(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbvg(p))
if(B.f.ff(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aVN(t,l,C.dgV(l)),$async$rM)
case 15:v=new j.IP(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bO(null,new C.cQt(),!1,d,!0,!1,null,l),$async$rM)
case 16:n=f
v=n==null?null:new C.IP("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bO(null,new C.cQu(),!1,d,!0,!0,null,l),$async$rM)
case 17:m=f
v=m==null?null:new C.IP(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rM,w)},
IP:function IP(d,e,f){this.a=d
this.b=e
this.c=f},
cQs:function cQs(){},
cQt:function cQt(){},
cQu:function cQu(){},
Oo:function Oo(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bLg:function bLg(d,e){this.a=d
this.b=e},
ZR:function ZR(d){this.a=d},
cB4:function cB4(d,e){this.a=d
this.b=e},
P0:function P0(d){this.a=d},
ael:function ael(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c0u:function c0u(d){this.a=d},
c0v:function c0v(d,e){this.a=d
this.b=e},
c0w:function c0w(d){this.a=d},
c0x:function c0x(d){this.a=d},
c0z:function c0z(d){this.a=d},
c0y:function c0y(d,e,f){this.a=d
this.b=e
this.c=f},
RJ:function RJ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b0A:function b0A(d,e){this.a=d
this.b=e},
b0x:function b0x(d){this.a=d},
b0z:function b0z(d){this.a=d},
b0y:function b0y(d){this.a=d},
b0B:function b0B(d){this.a=d},
dDe(d){return new C.w8(d,A.F(y.N,y.F),new A.aa(A.jl(0,0),0,!1))},
d3q(d){var x,w=J.a6(d)
if(w.gY(d))return null
x=w.dr(d,new C.cWY(),y.N).by(0)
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
bFT:function bFT(){},
bFU:function bFU(d){this.a=d},
bFR:function bFR(){},
bFS:function bFS(){},
bFV:function bFV(d,e){this.a=d
this.b=e},
bFW:function bFW(d){this.a=d},
bFQ:function bFQ(d){this.a=d},
bFZ:function bFZ(){},
bG_:function bG_(){},
bFX:function bFX(){},
bFY:function bFY(){},
cWY:function cWY(){},
a_Z(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a_Z=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a3(D.c0_)
x=1
break}x=3
return A.d(A.bO(null,new C.cWi(A.d2(h,0,A.dV(12,"count",y.r),A.a8(h).c).by(0)),!1,d,!0,!0,null,y.C),$async$a_Z)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.wB(d,e,f,u.c,u.d,g,t),$async$a_Z)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a_Z,w)},
Be:function Be(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cWi:function cWi(d){this.a=d},
cWh:function cWh(d,e){this.a=d
this.b=e},
cYR(d,e,f,g,h,i,j,k,l){return new C.aoK(g,d,k,h,i,e,j,l,f,null)},
aoK:function aoK(d,e,f,g,h,i,j,k,l,m){var _=this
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
b0N:function b0N(){},
b0K:function b0K(d){this.a=d},
b0M:function b0M(d){this.a=d},
b0L:function b0L(d){this.a=d},
cJs(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.ae)
v=new A.b5(16,16)
u=d[x]
w.push(new A.bA(1,B.am,A.y(t,A.w(A.a([A.h(u.a,1,B.R,t,t,B.cc,t,t),B.aP,A.h(u.b,t,t,t,t,B.bp,B.a5,t)],s),B.u,B.h,B.k),B.r,t,t,new A.S(B.al,t,t,new A.cC(v,v,v,v),t,t,B.z),t,t,t,D.aut,t,t,t),t))
B.e.n(r,w)}return A.I(r,B.u,B.h,B.k,0,t)},
alp(d,e,f){var x,w=null
if(f){x=A.ha(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.af,B.ba,w,w,B.cX,w)
x=new A.an(A.hm(A.h(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.c8(B.a0,w,w,B.t,w,w,B.af,w,w,B.cX)
x=new A.an(A.bD(A.h(d,w,w,w,w,w,w,w),e,x),w)}return A.aC(x,52,w)},
d2m(d,e,f,g){var x=null,w=y.p,v=A.a([new A.d1(1,B.b7,A.h(d,x,x,x,x,B.cc,B.a5,x),x)],w)
if(g)B.e.n(v,A.a([B.dF,D.PJ],w))
v=A.a([new A.cd(d,76,e,!1,!0,x),B.aC,A.I(v,B.u,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aP,A.h(f,x,x,x,x,B.L,B.a5,x)],w))
return A.bH(B.at,A.a([new A.O(B.iZ,A.bW(A.w(v,B.u,B.h,B.k),x,x),x),D.bQ1],w),B.x,B.ay,x)},
cJ9(d,e){var x,w,v=null,u=A.aP(d,B.dh,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a_)
w.push(e[x])
B.e.n(s,w)}return A.bG(!0,new A.e1(new A.aR(0,1/0,0,u.a.b*0.9),A.dW(A.w(s,B.E,B.h,B.k),B.x,v,B.ap,v,B.aw),v),v,B.Z,!1)},
acO:function acO(d){this.a=d},
d6i(d){var x,w,v,u
for(x=new A.cg(d),w=y.E,x=new A.af(x,x.gA(0),w.i("af<V.E>")),w=w.i("V.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bE6[B.j.aD(v,5)]},
cYQ(d,e,f,g,h,i,j){return new C.aoJ(d,i,f,e,g,j,h,null)},
zG:function zG(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aoJ:function aoJ(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b0D:function b0D(d,e){this.a=d
this.b=e},
b0E:function b0E(d,e){this.a=d
this.b=e},
b0G:function b0G(){},
b0F:function b0F(d){this.a=d},
b0C:function b0C(d,e){this.a=d
this.b=e},
RK:function RK(d,e){this.c=d
this.a=e},
KK:function KK(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
af5:function af5(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
ca6:function ca6(d,e){this.a=d
this.b=e},
bpG:function bpG(d,e){this.a=d
this.b=e},
aZq:function aZq(){},
aZr:function aZr(){},
ami:function ami(){},
IT:function IT(){},
b1i:function b1i(d,e){this.a=d
this.b=e},
acN:function acN(){},
da3(d,e,f,g,h,i,j,k){return new C.a5S(A.dP1(C.dPL(),i,j),d,g,h,e,A.alO(e),f,i.i("@<0>").b9(j).b9(k).i("a5S<1,2,3>"))},
bks(d,e,f,g,h,i,j,k,l,m){return new A.y4(d,h,f,j,k,g,e,i,l.i("@<0>").b9(m).i("y4<1,2>"))},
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
G=c[385]
H=c[181]
I=c[252]
K=c[155]
E=c[230]
L=c[171]
M=c[169]
N=c[263]
O=c[248]
P=c[156]
Q=c[428]
C=a.updateHolder(c[120],C)
D=c[224]
R=c[381]
S=c[395]
F=c[222]
T=c[401]
C.IP.prototype={
gaq(d){return this.c}}
C.Oo.prototype={
t(d){var x=null,w=A.a5(18),v=A.a5(18)
return A.fA(!1,w,!0,new A.O(B.hK,A.w(A.a([A.y(x,A.aX(this.c,$.aA,x,x,26),B.r,x,x,new A.S(B.al,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aC,A.h(this.d,x,x,x,x,B.iE,x,x)],y.p),B.u,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bLg(this,d),x,x,x,x,x,x,x)}}
C.ZR.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bxm[x]
v=new A.b5(14,14)
s.push(A.fA(!1,new A.cC(v,v,v,v),!0,new A.O(B.nO,A.atc(w,B.jJ,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cB4(d,w),u,u,u,u,u,u,u))}return new A.O(D.asV,A.w(A.a([D.c9e,B.V,A.Td(1,s,4,8,8,u,B.e4,!0)],t),B.G,B.h,B.I),u)}}
C.P0.prototype={
R(){return new C.ael(new A.aK(B.as,$.ab()),D.ir)}}
C.ael.prototype={
ag(){this.av()
this.Ik("")},
m(){var x=this.d
x.a_$=$.ab()
x.X$=0
this.a9()},
Ik(d){return this.biD(d)},
biD(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$Ik=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c0u(s))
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
p=A.ajY("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aWd(p,null),$async$Ik)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bo.j8(0,A.jj(A.jg(q.e)).bL(0,q.w),null)),"data"))
s.p(new C.c0v(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c0w(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c0x(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Ik,w)},
t(d){var x=this,w=null,v=A.aP(d,w,y.w).w,u=A.cx(w,B.ab,!1,w,!0,B.x,w,A.cB(),x.d,w,w,w,w,w,2,D.aFF,B.a2,!0,w,!0,w,!1,w,B.aE,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaUY(),w,!1,w,w,!1,w,!0,w,B.ap,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.az,w,B.b8,w,B.t9,w,w),t=x.r
if(t!=null)t=A.bW(A.h(t,w,w,w,w,B.mS,B.a5,w),w,w)
else t=x.f?D.bZb:M.baC(D.bZA,new C.c0z(x),x.e.length,w,w,!1)
return A.aC(new A.O(D.asT,A.w(A.a([u,B.ad,A.X(t,1),B.aC,D.adA],y.p),B.G,B.h,B.k),w),v.a.b*0.62,w)}}
C.RJ.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aP(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b1(s.c,"asset:"))return A.atc(B.f.bB(s.c,6),B.jJ,120,120)
if(p==="image"||p==="gif")return A.d4(r,A.i6(A.a5(16),new A.e1(new A.aR(0,q,0,320),A.iI(s.c,new C.b0y(q),B.bm,r,new C.b0z(q),r,r),r)),B.a2,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b0A(s,d),r,r,r,r,r,r,!1,B.b1)
p=A.a5(16)
x=s.f
w=x?$.aA:B.al
v=A.a5(16)
u=A.aX(Q.P9,x?B.t:$.aA,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.h(t,2,B.R,r,r,A.aL(r,r,x?B.t:B.y,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fA(!1,p,!0,A.y(r,A.I(A.a([u,B.ac,new A.d1(1,B.b7,t,r),B.b6,A.aX(B.vw,x?B.t:B.Y,r,r,18)],y.p),B.u,B.h,B.I,0,r),B.r,r,new A.aR(0,q,0,1/0),new A.S(w,r,r,v,r,r,B.z),r,r,r,D.asp,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b0B(s),r,r,r,r,r,r,r)},
gaq(d){return this.e}}
C.w8.prototype={
d1(){var x=this,w=y.T,v=A.eU(x).F(A.cw($.be(),new C.bFT(),y.D,w),w)
A.eU(x).Oj(new C.bFU(x))
if(v==null)return B.ab
w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.Mu(0,"typing:"+x.x,B.yD).bAb(new C.bFV(x,v),"typing")
w.Qd(0)
x.y=w
x.Q=A.rv(B.hI,new C.bFW(x))
return B.ab},
al8(){var x,w=this,v=w.z
v.eg(v,new C.bFQ(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c5(v,v.r,v.e,A.u(v).i("c5<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aS(w.ga0(0))||!B.e.e3(x,J.dqM(w.ga0(0))))w.sa0(0,x)},
adx(d){var x,w=this,v=w.y,u=A.eU(w).Z(0,$.be(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.c9(w.as).a<2e6)return
w.as=x
v.afb(0,"typing",A.R(["id",t,"name",d],y.N,y.z),B.H4).cJ(new C.bFZ(),new C.bG_(),y.H)},
cZ(d){var x=this.y,w=A.eU(this).Z(0,$.be(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.jl(0,0),0,!1)
x.afb(0,"typing",A.R(["id",v,"stop",!0],y.N,y.z),B.H4).cJ(new C.bFX(),new C.bFY(),y.H)}}
C.Be.prototype={}
C.aoK.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cd(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.d1(1,B.b7,A.h(s.c,1,B.R,r,r,B.a4,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.dF,D.PJ],x))
w=A.a([A.I(w,B.u,B.h,B.k,0,r)],x)
v=s.y
if(v!=null){u=A.a5(999)
w.push(new A.O(B.qq,A.y(r,A.h(v,1,r,r,r,B.ju,r,r),B.r,r,r,new A.S(B.dA,r,r,u,r,r,B.z),r,r,r,B.Df,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.h(v,1,B.R,r,r,A.aL(r,r,B.Y,r,r,r,r,r,r,r,r,13,r,r,B.b4,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.I(A.a([q,B.ag,A.X(A.w(w,B.G,B.h,B.I),1)],x),B.u,B.h,B.k,0,r)
q=A.a([new A.f0(0,B.cQ,B.y.ce(0.06),B.a1T,14)],y.V)
w=A.aP(d,B.b3,y.w).w
v=new C.b0N().$3(B.qG,"Voltar",new C.b0K(d))
u=s.r
v=A.a([v,B.ag,A.X(u==null?t:A.aH(t,u,r),1)],x)
B.e.n(v,A.a([B.ag,A.KH(A.y(B.H,S.PE,B.r,r,r,r,r,44,r,r,r,r,44),r,new C.b0L(s),new C.b0M(s),r,D.bPY,"Mais op\xe7\xf5es",y.N)],x))
return A.y(r,A.w(A.a([A.I(v,B.u,B.h,B.k,0,r)],x),B.E,B.h,B.I),B.r,r,r,new A.S(B.t,r,r,B.tT,q,r,B.z),r,r,r,new A.a0(20,w.r.b+20,20,14),r,r,r)},
gaq(d){return this.c}}
C.acO.prototype={
t(d){return B.a7}}
C.zG.prototype={
t(d){var x=null,w=A.aP(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.O(E.Nt,A.h(v,x,x,x,x,A.aL(x,x,C.d6i(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.h(this.c,x,x,x,x,A.aL(x,x,s?B.t:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bk,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.e1(new A.aR(0,w.a.a*0.78,0,1/0),A.y(x,A.w(o,B.G,B.h,B.I),B.r,x,x,new A.S(r,x,x,new A.cC(F.yv,F.yv,new A.b5(q,q),new A.b5(p,p)),x,x,B.z),x,x,x,new A.a0(14,t,14,10),x,x,x),x)}}
C.aoJ.prototype={
aiV(d){if(!P.H3(this.c.a.a)){d.O(y.q).f.a3(D.c_y)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.aH(A.y(B.H,I.vF,B.r,t,t,B.fi,t,44,t,t,t,t,44),u.e,t),B.ac],s))
x=A.a5(24)
w=A.b_(B.y,1.5)
r.push(A.X(A.y(B.bl,A.cx(t,B.ab,!1,t,!0,B.x,t,A.cB(),u.c,t,t,t,t,t,2,A.j9(t,B.aM,t,B.Z,t,t,t,t,!0,B.aM,t,t,t,t,t,t,!1,t,t,t,t,B.aM,t,t,t,t,t,t,t,t,B.lh,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a2,!0,t,!0,t,!1,t,B.aE,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b0D(u,d),t,!1,t,t,!1,t,!0,t,B.ap,t,t,t,t,t,t,t,t,t,t,t,B.dV,!0,B.az,t,B.b8,t,B.aa9,t,t),B.r,t,t,new A.S(B.t,t,w,x,t,t,B.z),t,48,t,B.cd,t,t,t),1))
r.push(B.ac)
r.push(A.br(t,!0,t,A.aH(A.y(B.H,D.aE6,B.r,t,t,B.fi,t,44,t,t,t,t,44),new C.b0E(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a6,t))
v=A.I(r,B.u,B.h,B.k,0,t)
r=A.a([new A.f0(0,B.cQ,B.y.ce(0.12),B.kY,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aC(A.EN(B.x,new C.b0F(u),w,t,B.hD,B.by,new C.b0G()),34,t),B.ad],s))
x.push(v)
return A.y(t,A.bG(!0,new A.O(B.eY,A.w(x,B.E,B.h,B.I),t),t,D.arW,!1),B.r,t,t,new A.S(B.t,t,t,B.pI,r,t,B.z),t,t,t,t,t,t,t)}}
C.RK.prototype={
t(d){var x=null,w=this.c
return A.anm(B.fC,w==null?D.bYB:new A.O(D.asX,A.bW(A.h(w,x,x,x,x,B.kj,x,x),x,x),x),B.c4,B.aT)}}
C.KK.prototype={
R(){return new C.af5()}}
C.af5.prototype={
ag(){var x,w=this
w.av()
x=w.a
w.e=x.d
x.c.am(0,w.ga20())},
bl(d){var x,w,v=this
v.bE(d)
x=d.c
if(x!==v.a.c){w=v.ga20()
x.a1(0,w)
v.a.c.am(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.a1(0,this.ga20())
this.a9()},
aV0(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbA(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.ca6(w,x))},
b7I(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aP(x,null,y.w).w
w=this.a
if(x.ax)w.c.fV(0)
else w.c.hR(0,B.ep,T.CQ)},
t(d){var x,w,v,u=this,t=null,s=B.j.ah(u.a.d-u.e,0,99),r=y.p,q=A.a([A.is(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.y(B.H,D.aE0,B.r,t,t,D.agl,t,44,t,t,t,t,44)],r)
if(x){x=A.a5(10)
v=A.b_(B.y,2)
r.push(A.cc(t,A.y(B.H,A.h(""+s,t,t,t,t,B.iE,t,t),B.r,t,B.lC,new A.S(B.t,t,v,x,t,t,B.z),t,20,t,O.Dc,t,t,t),t,t,t,-6,-6,t))}q.push(A.cc(16,A.br(t,!0,t,A.aH(A.bH(B.at,r,B.r,B.ay,t),u.gb7H(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a6,t),t,t,t,20,t,t))}return A.bH(B.at,q,B.x,B.ay,t)}}
C.bpG.prototype={
I(){return"PopupMenuPosition."+this.b}}
C.aZq.prototype={
$1(d){return A.n8(d,null,!0,null,null,y.S,y.z)},
gXM(d){return D.aha},
azg(d,e,f,g,h){return this.gXM(this).$3$1(e,f,g,h)}}
C.aZr.prototype={
$3$1(d,e,f,g){return C.da3(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.ami.prototype={}
C.IT.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b1i(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.acN.prototype={}
C.a5S.prototype={}
var z=a.updateTypes(["~()","ZR(M)","P0(M)","D<~>(c)","t<c>()","w8(c)","y4<0^,1^>(0^(){$allTransitiveDependencies!z<hc>?,argument!N?,dependencies!z<hc>?,from!kP?,isAutoDispose!B,name!c?,retry!bv?(v,N)?})<fs<1^>,N?>"])
C.cQs.prototype={
$1(d){var x=null,w=y.p
return new A.O(D.att,A.w(A.a([A.I(A.a([new C.Oo(B.im,"Foto","photo",x),new C.Oo(D.aCw,"Ficheiro","file",x),new C.Oo(N.jY,"Sticker","sticker",x),new C.Oo(D.aCo,"GIF","gif",x)],w),B.u,B.a13,B.k,0,x)],w),B.u,B.h,B.I),x)},
$S:57}
C.cQt.prototype={
$1(d){return D.cqG},
$S:z+1}
C.cQu.prototype={
$1(d){return D.co0},
$S:z+2}
C.bLg.prototype={
$0(){return A.ao(this.b,!1).ap(this.a.e)},
$S:0}
C.cB4.prototype={
$0(){return A.ao(this.a,!1).ap(this.b)},
$S:0}
C.c0u.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c0v.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bd(this.b,y.P),v=A.u(w),w=new A.af(w,w.gA(w),v.i("af<V.E>")),u=y.f,v=v.i("V.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bg(s,new A.U(A.Z(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.Z(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c0w.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c0x.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c0z.prototype={
$2(d,e){var x=null,w=this.a
return A.fA(!1,x,!0,A.i6(A.a5(10),A.iI(w.e[e].a,x,B.bm,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c0y(w,d,e),x,x,x,x,x,x,x)},
$S:1345}
C.c0y.prototype={
$0(){return A.ao(this.b,!1).ap(this.a.e[this.c].b)},
$S:0}
C.b0A.prototype={
$0(){var x=y.H
return A.ao(this.b,!1).fz(A.tA(new C.b0x(this.a),null,x),x)},
$S:0}
C.b0x.prototype={
$1(d){var x=null
return A.kX(A.cYz(B.ao,x,B.t,x),B.ao,A.bW(H.cZP(B.Z,A.lM(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1346}
C.b0z.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1347}
C.b0y.prototype={
$3(d,e,f){var x=null
return A.y(x,D.aEg,B.r,B.al,x,x,x,120,x,x,x,x,this.a)},
$S:46}
C.b0B.prototype={
$0(){return A.rK(A.dr(this.a.c,0,null),B.kS,null)},
$S:0}
C.bFT.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bFU.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aL(0)
x=w.y
w.y=null
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yc(x).cJ(new C.bFR(),new C.bFS(),y.H)}},
$S:0}
C.bFR.prototype={
$1(d){},
$S:109}
C.bFS.prototype={
$1(d){},
$S:14}
C.bFV.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.dZ(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.x(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.x(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.M(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.U(v,new A.aa(Date.now(),0,!1).dP(5e6)))}u.al8()},
$S:232}
C.bFW.prototype={
$1(d){return this.a.al8()},
$S:60}
C.bFQ.prototype={
$2(d,e){return e.b.f4(this.a)},
$S:1348}
C.bFZ.prototype={
$1(d){},
$S:260}
C.bG_.prototype={
$1(d){},
$S:14}
C.bFX.prototype={
$1(d){},
$S:260}
C.bFY.prototype={
$1(d){},
$S:14}
C.cWY.prototype={
$1(d){return B.e.gJ(d.split(" "))},
$S:24}
C.cWi.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.G)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.h(t.length===0?"Anexo":t,2,B.R,r,r,B.IL,r,r)
s=u.d
s=s==null?r:A.h(s,r,r,r,r,r,r,r)
p.push(A.jq(!1,B.Z,r,r,!0,r,r,r,!0,r,D.aE_,r,r,r,r,new C.cWh(d,u),!1,r,r,r,r,r,s,r,t,r,E.PA,r))}return A.bG(!0,new A.O(D.asW,A.w(A.a([D.cbZ,B.av,D.cd0,B.M,new A.d1(1,B.b7,A.d8(p,r,r,r,!1,!0),r)],q),B.G,B.h,B.I),r),r,B.Z,!0)},
$S:29}
C.cWh.prototype={
$0(){return A.ao(this.a,!1).ap(this.b)},
$S:0}
C.b0N.prototype={
$3(d,e,f){var x=null
return A.l0(A.aH(A.y(B.H,d,B.r,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1349}
C.b0K.prototype={
$0(){return A.i3(this.a,!1)},
$S:0}
C.b0M.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.G)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b0L.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.G)(x),++u){t=x[u].a
r.push(A.bpF(A.h(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bPQ)
return r},
$S:64}
C.b0D.prototype={
$1(d){return this.a.aiV(this.b)},
$S:3}
C.b0E.prototype={
$0(){return this.a.aiV(this.b)},
$S:0}
C.b0G.prototype={
$2(d,e){return B.ac},
$S:75}
C.b0F.prototype={
$2(d,e){var x=null,w=this.a,v=A.a5(17),u=A.b_(B.y,1.5)
return A.aH(A.y(B.H,A.h(w.w[e],x,x,x,x,B.dG,x,x),B.r,x,x,new A.S(B.t,x,u,v,x,x,B.z),x,34,x,B.cx,x,x,x),new C.b0C(w,e),x)},
$S:180}
C.b0C.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.ca6.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b1i.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("IT.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.ael.prototype,"gaUY","Ik",3)
w(C,"dQJ","dDe",5)
v(C.w8.prototype,"giJ","d1",4)
var t
v(t=C.af5.prototype,"ga20","aV0",0)
v(t,"gb7H","b7I",0)
u(C,"dPL",1,function(){return{$allTransitiveDependencies:B.cI,argument:B.cI,dependencies:B.cI,from:B.cI,isAutoDispose:B.cI,name:B.cI,retry:B.cI}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bks",function(d,e,f,g,h,i,j,k){return C.bks(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bks(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bks(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.N,[C.IP,C.Be,C.aZq,C.aZr,C.ami])
w(A.by,[C.cQs,C.cQt,C.cQu,C.b0x,C.b0z,C.b0y,C.bFT,C.bFR,C.bFS,C.bFV,C.bFW,C.bFZ,C.bG_,C.bFX,C.bFY,C.cWY,C.cWi,C.b0N,C.b0M,C.b0L,C.b0D])
w(A.H,[C.Oo,C.ZR,C.RJ,C.aoK,C.acO,C.zG,C.aoJ,C.RK])
w(A.bS,[C.bLg,C.cB4,C.c0u,C.c0v,C.c0w,C.c0x,C.c0y,C.b0A,C.b0B,C.bFU,C.cWh,C.b0K,C.b0E,C.b0C,C.ca6,C.b1i])
w(A.J,[C.P0,C.KK])
w(A.a2,[C.ael,C.af5])
w(A.cD,[C.c0z,C.bFQ,C.b0G,C.b0F])
v(C.w8,A.fs)
v(C.bpG,A.fm)
v(C.acN,A.kP)
v(C.IT,C.acN)
v(C.a5S,C.IT)
x(C.acN,C.ami)})()
A.bF(b.typeUniverse,JSON.parse('{"ZR":{"H":[],"e":[],"f":[]},"P0":{"J":[],"e":[],"f":[]},"Oo":{"H":[],"e":[],"f":[]},"ael":{"a2":["P0"]},"RJ":{"H":[],"e":[],"f":[]},"w8":{"fs":["t<c>"]},"aoK":{"H":[],"e":[],"f":[]},"acO":{"H":[],"e":[],"f":[]},"KK":{"J":[],"e":[],"f":[]},"zG":{"H":[],"e":[],"f":[]},"aoJ":{"H":[],"e":[],"f":[]},"RK":{"H":[],"e":[],"f":[]},"af5":{"a2":["KK"]},"IT":{"kP":[],"hc":[],"Hp":[],"lP":[]},"a5S":{"IT":["1","2","2","3","2","y4<1,2>"],"kP":[],"hc":[],"Hp":[],"lP":[],"IT.0":"1"}}'))
A.ajP(b.typeUniverse,JSON.parse('{"ami":5,"acN":6}'))
var y=(function rtii(){var x=A.C
return{D:x("cL"),E:x("cg"),V:x("r<f0>"),X:x("r<pI<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dL"),S:x("fs<@>"),F:x("+(c,aa)"),C:x("Be"),N:x("c"),q:x("dg"),z:x("@"),r:x("v"),B:x("IP?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ccy=new A.E("Powered by GIPHY",null,G.IJ,null,null,null,null,null,null,null)
D.adA=new A.dv(B.e6,null,null,D.ccy,null)
D.agl=new A.S(B.y,null,null,null,B.j9,null,B.ar)
D.KW=new C.aZq()
D.aha=new C.aZr()
D.arW=new A.a0(0,0,0,24)
D.asp=new A.a0(12,10,14,10)
D.asT=new A.a0(16,16,16,12)
D.asV=new A.a0(16,16,16,24)
D.asW=new A.a0(16,16,16,8)
D.asX=new A.a0(16,2,16,8)
D.att=new A.a0(20,18,20,24)
D.aut=new A.a0(8,12,8,12)
D.aCo=new A.b3(57404,"HeroiconsSolid",null,!1)
D.aCw=new A.b3(57436,"HeroiconsSolid",null,!1)
D.aE_=new A.b1(B.es,null,B.Y,null,null,null)
D.aCe=new A.b3(57347,"HeroiconsSolid",null,!1)
D.aE0=new A.b1(D.aCe,20,B.t,null,null,null)
D.aE6=new A.b1(B.md,20,B.t,null,null,null)
D.aEg=new A.b1(B.im,null,B.Y,null,null,null)
D.PJ=new A.b1(B.hP,18,B.a0,null,"Verificado",null)
D.aD3=new A.b1(B.vA,null,null,null,null,null)
D.aFF=new A.dK(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aD3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bxm=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bzL=x([],A.C("r<ddN>"))
D.bzP=x([],A.C("r<+(c,~())>"))
D.ir=x([],y.L)
D.amC=new A.Y(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.B)
D.anq=new A.Y(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.B)
D.aou=new A.Y(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.B)
D.an2=new A.Y(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.B)
D.bE6=x([D.amC,B.dN,D.anq,D.aou,D.an2],A.C("r<Y>"))
D.bPQ=new A.jP("report",!0,R.abi,null,A.C("jP<c>"))
D.bPY=new C.bpG(1,"under")
D.cn5=new C.acO(null)
D.bQ1=new A.eI(null,0,0,null,null,null,D.cn5,null)
D.bYB=new A.bK(1/0,null,null,null)
D.bZb=new L.Bw(12,3,null)
D.bZA=new A.Bz(3,6,6,1,null)
D.ccg=new A.E("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.c_y=new A.bL(D.ccg,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.cdV=new A.E("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.c_D=new A.bL(D.cdV,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.caZ=new A.E("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.c0_=new A.bL(D.caZ,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c9e=new A.E("Stickers",null,B.a4,null,null,null,null,null,null,null)
D.cbZ=new A.E("Que mensagem queres denunciar?",null,B.h_,null,null,null,null,null,null,null)
D.cd0=new A.E("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.L,null,null,null,null,null,null,null)
D.co0=new C.P0(null)
D.cqG=new C.ZR(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e3E","D_",()=>D.KW.azg(0,C.dQJ(),A.C("w8"),A.C("t<c>"),y.N))})()};
(a=>{a["7x+brO62VKzgeiKTGSrlmGZeP/w="]=a.current})($__dart_deferred_initializers__);