((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,Q,C={
dK9(){var x,w=$.Ia(),v=J.nQ(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aP(B.j.hC(w.py(256),16),2,"0")
return B.e.hh(v)},
aVq(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aVq=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.Q()
q=r.b
q===$&&A.b()
q=q.gbr().e.a
u=(q==null?null:q.r).a
t=B.f.u(e,".")?B.e.ga5(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dK9()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.S("chat-attachments")
x=3
return A.d(q.yg(s,d,new A.qF("3600",!1,f)),$async$aVq)
case 3:r=r.b.ay
r===$&&A.b()
v=r.S("chat-attachments").Cg(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aVq,w)},
dfV(d){var x,w=B.e.ga5(d.split(".")).toLowerCase()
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
rJ(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$rJ=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bM(null,new C.cPr(),!1,d,!0,!1,null,l),$async$rJ)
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
return A.d(new A.mZ().aBF(85,2048,B.fM),$async$rJ)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.kc(),$async$rJ)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fb(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aVq(t,s,C.dfV(s)),$async$rJ)
case 12:v=new j.IK(f,r,s)
x=1
break
case 7:x=13
return A.d($.dku().xW(D.bzg,null,null),$async$rJ)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.kc(),$async$rJ)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a3(D.bZO)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.c_(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbtR(p))
if(B.f.fb(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aVq(t,l,C.dfV(l)),$async$rJ)
case 15:v=new j.IK(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bM(null,new C.cPs(),!1,d,!0,!1,null,l),$async$rJ)
case 16:n=f
v=n==null?null:new C.IK("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bM(null,new C.cPt(),!1,d,!0,!0,null,l),$async$rJ)
case 17:m=f
v=m==null?null:new C.IK(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rJ,w)},
IK:function IK(d,e,f){this.a=d
this.b=e
this.c=f},
cPr:function cPr(){},
cPs:function cPs(){},
cPt:function cPt(){},
Oh:function Oh(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bKH:function bKH(d,e){this.a=d
this.b=e},
ZI:function ZI(d){this.a=d},
cA4:function cA4(d,e){this.a=d
this.b=e},
OU:function OU(d){this.a=d},
aea:function aea(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c_U:function c_U(d){this.a=d},
c_V:function c_V(d,e){this.a=d
this.b=e},
c_W:function c_W(d){this.a=d},
c_X:function c_X(d){this.a=d},
c_Z:function c_Z(d){this.a=d},
c_Y:function c_Y(d,e,f){this.a=d
this.b=e
this.c=f},
RC:function RC(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b0c:function b0c(d,e){this.a=d
this.b=e},
b09:function b09(d){this.a=d},
b0b:function b0b(d){this.a=d},
b0a:function b0a(d){this.a=d},
b0d:function b0d(d){this.a=d},
dCc(d){return new C.w7(d,A.F(y.N,y.F),new A.aa(A.jk(0,0),0,!1))},
d2n(d){var x,w=J.a6(d)
if(w.gY(d))return null
x=w.dm(d,new C.cVW(),y.N).bw(0)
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
bFj:function bFj(){},
bFk:function bFk(d){this.a=d},
bFh:function bFh(){},
bFi:function bFi(){},
bFl:function bFl(d,e){this.a=d
this.b=e},
bFm:function bFm(d){this.a=d},
bFg:function bFg(d){this.a=d},
bFp:function bFp(){},
bFq:function bFq(){},
bFn:function bFn(){},
bFo:function bFo(){},
cVW:function cVW(){},
a_O(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a_O=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a3(D.c_a)
x=1
break}x=3
return A.d(A.bM(null,new C.cVg(A.d2(h,0,A.dV(12,"count",y.r),A.a8(h).c).bw(0)),!1,d,!0,!0,null,y.C),$async$a_O)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.wA(d,e,f,u.c,u.d,g,t),$async$a_O)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a_O,w)},
Bb:function Bb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cVg:function cVg(d){this.a=d},
cVf:function cVf(d,e){this.a=d
this.b=e},
cXP(d,e,f,g,h,i,j,k,l){return new C.aow(g,d,k,h,i,e,j,l,f,null)},
aow:function aow(d,e,f,g,h,i,j,k,l,m){var _=this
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
b0p:function b0p(){},
b0m:function b0m(d){this.a=d},
b0o:function b0o(d){this.a=d},
b0n:function b0n(d){this.a=d},
cIs(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.ad)
v=new A.b7(16,16)
u=d[x]
w.push(new A.bD(1,B.an,A.y(t,A.w(A.a([A.h(u.a,1,B.R,t,t,B.cc,t,t),B.aN,A.h(u.b,t,t,t,t,B.bp,B.a4,t)],s),B.u,B.h,B.k),B.r,t,t,new A.S(B.al,t,t,new A.cB(v,v,v,v),t,t,B.z),t,t,t,D.au8,t,t,t),t))
B.e.n(r,w)}return A.I(r,B.u,B.h,B.k,0,t)},
ala(d,e,f){var x,w=null
if(f){x=A.h9(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.af,B.ba,w,w,B.cU,w)
x=new A.an(A.hl(A.h(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.c9(B.a2,w,w,B.t,w,w,B.af,w,w,B.cU)
x=new A.an(A.bC(A.h(d,w,w,w,w,w,w,w),e,x),w)}return A.aB(x,52,w)},
d1j(d,e,f,g){var x=null,w=y.p,v=A.a([new A.d0(1,B.b6,A.h(d,x,x,x,x,B.cc,B.a4,x),x)],w)
if(g)B.e.n(v,A.a([B.dB,D.Pw],w))
v=A.a([new A.cc(d,76,e,!1,!0,x),B.aD,A.I(v,B.u,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aN,A.h(f,x,x,x,x,B.L,B.a4,x)],w))
return A.bH(B.at,A.a([new A.O(B.iZ,A.bW(A.w(v,B.u,B.h,B.k),x,x),x),D.bPu],w),B.x,B.ay,x)},
cI9(d,e){var x,w,v=null,u=A.aP(d,B.dr,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.Z)
w.push(e[x])
B.e.n(s,w)}return A.bG(!0,new A.e1(new A.aR(0,1/0,0,u.a.b*0.9),A.dW(A.w(s,B.E,B.h,B.k),B.x,v,B.ao,v,B.av),v),v,B.Y,!1)},
acD:function acD(d){this.a=d},
d5f(d){var x,w,v,u
for(x=new A.cg(d),w=y.E,x=new A.af(x,x.gA(0),w.i("af<U.E>")),w=w.i("U.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bDB[B.j.aB(v,5)]},
cXO(d,e,f,g,h,i,j){return new C.aov(d,i,f,e,g,j,h,null)},
zD:function zD(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aov:function aov(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b0f:function b0f(d,e){this.a=d
this.b=e},
b0g:function b0g(d,e){this.a=d
this.b=e},
b0i:function b0i(){},
b0h:function b0h(d){this.a=d},
b0e:function b0e(d,e){this.a=d
this.b=e},
RD:function RD(d,e){this.c=d
this.a=e},
KE:function KE(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aeV:function aeV(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
c9w:function c9w(d,e){this.a=d
this.b=e},
bpi:function bpi(d,e){this.a=d
this.b=e},
aZ3:function aZ3(){},
aZ4:function aZ4(){},
am4:function am4(){},
IO:function IO(){},
b0V:function b0V(d,e){this.a=d
this.b=e},
acC:function acC(){},
d92(d,e,f,g,h,i,j,k){return new C.a5H(A.dO_(C.dOJ(),i,j),d,g,h,e,A.alz(e),f,i.i("@<0>").b7(j).b7(k).i("a5H<1,2,3>"))},
bk3(d,e,f,g,h,i,j,k,l,m){return new A.y1(d,h,f,j,k,g,e,i,l.i("@<0>").b7(m).i("y1<1,2>"))},
a5H:function a5H(d,e,f,g,h,i,j,k){var _=this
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
G=c[386]
H=c[181]
I=c[253]
K=c[155]
E=c[232]
L=c[171]
M=c[169]
N=c[264]
O=c[249]
P=c[156]
Q=c[429]
C=a.updateHolder(c[120],C)
D=c[226]
R=c[382]
S=c[396]
F=c[224]
T=c[402]
C.IK.prototype={
gao(d){return this.c}}
C.Oh.prototype={
t(d){var x=null,w=A.a5(18),v=A.a5(18)
return A.fz(!1,w,!0,new A.O(B.hI,A.w(A.a([A.y(x,A.aW(this.c,$.ay,x,x,26),B.r,x,x,new A.S(B.al,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aD,A.h(this.d,x,x,x,x,B.iD,x,x)],y.p),B.u,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bKH(this,d),x,x,x,x,x,x,x)}}
C.ZI.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bwT[x]
v=new A.b7(14,14)
s.push(A.fz(!1,new A.cB(v,v,v,v),!0,new A.O(B.nJ,A.asY(w,B.jJ,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cA4(d,w),u,u,u,u,u,u,u))}return new A.O(D.asA,A.w(A.a([D.c8l,B.V,A.T7(1,s,4,8,8,u,B.e1,!0)],t),B.G,B.h,B.I),u)}}
C.OU.prototype={
R(){return new C.aea(new A.aK(B.as,$.ab()),D.iq)}}
C.aea.prototype={
ag(){this.aq()
this.HR("")},
m(){var x=this.d
x.a0$=$.ab()
x.X$=0
this.a8()},
HR(d){return this.bhu(d)},
bhu(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$HR=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c_U(s))
v=3
m=B.f.B(d)
l=m.length===0
r=l?"trending":"search"
k=A.p(r)
q=A.F(y.N,y.z)
J.b5(q,"api_key","hesiTgROn0yX7ND3qxoBYcYGpMAouZKa")
J.b5(q,"limit","24")
J.b5(q,"rating","pg")
l=!l
if(l)J.b5(q,"q",m)
if(l)J.b5(q,"lang","pt")
p=A.ajM("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aVR(p,null),$async$HR)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bo.j7(0,A.jh(A.je(q.e)).bJ(0,q.w),null)),"data"))
s.p(new C.c_V(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c_W(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c_X(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$HR,w)},
t(d){var x=this,w=null,v=A.aP(d,w,y.w).w,u=A.cu(w,B.ab,!1,w,!0,B.x,w,A.cA(),x.d,w,w,w,w,w,2,D.aFh,B.a1,!0,w,!0,w,!1,w,B.aE,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaTT(),w,!1,w,w,!1,w,!0,w,B.ao,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.az,w,B.b7,w,B.t4,w,w),t=x.r
if(t!=null)t=A.bW(A.h(t,w,w,w,w,B.mJ,B.a4,w),w,w)
else t=x.f?D.bYn:M.bae(D.bYL,new C.c_Z(x),x.e.length,w,w,!1)
return A.aB(new A.O(D.asy,A.w(A.a([u,B.ae,A.X(t,1),B.aD,D.adj],y.p),B.G,B.h,B.k),w),v.a.b*0.62,w)}}
C.RC.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aP(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.aZ(s.c,"asset:"))return A.asY(B.f.bB(s.c,6),B.jJ,120,120)
if(p==="image"||p==="gif")return A.d4(r,A.i6(A.a5(16),new A.e1(new A.aR(0,q,0,320),A.iH(s.c,new C.b0a(q),B.bm,r,new C.b0b(q),r,r),r)),B.a1,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b0c(s,d),r,r,r,r,r,r,!1,B.b1)
p=A.a5(16)
x=s.f
w=x?$.ay:B.al
v=A.a5(16)
u=A.aW(Q.OX,x?B.t:$.ay,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.h(t,2,B.R,r,r,A.aM(r,r,x?B.t:B.y,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fz(!1,p,!0,A.y(r,A.I(A.a([u,B.ac,new A.d0(1,B.b6,t,r),B.b5,A.aW(B.vu,x?B.t:B.a_,r,r,18)],y.p),B.u,B.h,B.I,0,r),B.r,r,new A.aR(0,q,0,1/0),new A.S(w,r,r,v,r,r,B.z),r,r,r,D.as4,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b0d(s),r,r,r,r,r,r,r)},
gao(d){return this.e}}
C.w7.prototype={
d_(){var x=this,w=y.T,v=A.eU(x).F(A.cz($.bd(),new C.bFj(),y.D,w),w)
A.eU(x).NP(new C.bFk(x))
if(v==null)return B.ab
w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.M_(0,"typing:"+x.x,B.yB).byK(new C.bFl(x,v),"typing")
w.PG(0)
x.y=w
x.Q=A.rr(B.hH,new C.bFm(x))
return B.ab},
akq(){var x,w=this,v=w.z
v.ee(v,new C.bFg(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c5(v,v.r,v.e,A.u(v).i("c5<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aS(w.ga_(0))||!B.e.e3(x,J.dpL(w.ga_(0))))w.sa_(0,x)},
acP(d){var x,w=this,v=w.y,u=A.eU(w).Z(0,$.bd(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.c1(w.as).a<2e6)return
w.as=x
v.aeu(0,"typing",A.R(["id",t,"name",d],y.N,y.z),B.GY).cD(new C.bFp(),new C.bFq(),y.H)},
cX(d){var x=this.y,w=A.eU(this).Z(0,$.bd(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.jk(0,0),0,!1)
x.aeu(0,"typing",A.R(["id",v,"stop",!0],y.N,y.z),B.GY).cD(new C.bFn(),new C.bFo(),y.H)}}
C.Bb.prototype={}
C.aow.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cc(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.d0(1,B.b6,A.h(s.c,1,B.R,r,r,B.a5,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.dB,D.Pw],x))
w=A.a([A.I(w,B.u,B.h,B.k,0,r)],x)
v=s.y
if(v!=null){u=A.a5(999)
w.push(new A.O(B.qh,A.y(r,A.h(v,1,r,r,r,B.ju,r,r),B.r,r,r,new A.S(B.dv,r,r,u,r,r,B.z),r,r,r,B.D8,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.h(v,1,B.R,r,r,A.aM(r,r,B.a_,r,r,r,r,r,r,r,r,13,r,r,B.b4,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.I(A.a([q,B.ag,A.X(A.w(w,B.G,B.h,B.I),1)],x),B.u,B.h,B.k,0,r)
q=A.a([new A.f0(0,B.cP,B.y.cc(0.06),B.a1G,14)],y.V)
w=A.aP(d,B.b3,y.w).w
v=new C.b0p().$3(B.qx,"Voltar",new C.b0m(d))
u=s.r
v=A.a([v,B.ag,A.X(u==null?t:A.aH(t,u,r),1)],x)
B.e.n(v,A.a([B.ag,A.KB(A.y(B.H,S.Pr,B.r,r,r,r,r,44,r,r,r,r,44),r,new C.b0n(s),new C.b0o(s),r,D.bPq,"Mais op\xe7\xf5es",y.N)],x))
return A.y(r,A.w(A.a([A.I(v,B.u,B.h,B.k,0,r)],x),B.E,B.h,B.I),B.r,r,r,new A.S(B.t,r,r,B.tQ,q,r,B.z),r,r,r,new A.a_(20,w.r.b+20,20,14),r,r,r)},
gao(d){return this.c}}
C.acD.prototype={
t(d){return B.aa}}
C.zD.prototype={
t(d){var x=null,w=A.aP(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.O(E.Nh,A.h(v,x,x,x,x,A.aM(x,x,C.d5f(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.h(this.c,x,x,x,x,A.aM(x,x,s?B.t:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bj,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.e1(new A.aR(0,w.a.a*0.78,0,1/0),A.y(x,A.w(o,B.G,B.h,B.I),B.r,x,x,new A.S(r,x,x,new A.cB(F.yt,F.yt,new A.b7(q,q),new A.b7(p,p)),x,x,B.z),x,x,x,new A.a_(14,t,14,10),x,x,x),x)}}
C.aov.prototype={
aic(d){if(!P.H_(this.c.a.a)){d.O(y.q).f.a3(D.bZJ)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.aH(A.y(B.H,I.vD,B.r,t,t,B.fi,t,44,t,t,t,t,44),u.e,t),B.ac],s))
x=A.a5(24)
w=A.b_(B.y,1.5)
r.push(A.X(A.y(B.bl,A.cu(t,B.ab,!1,t,!0,B.x,t,A.cA(),u.c,t,t,t,t,t,2,A.j6(t,B.aL,t,B.Y,t,t,t,t,!0,B.aL,t,t,t,t,t,t,!1,t,t,t,t,B.aL,t,t,t,t,t,t,t,t,B.le,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a1,!0,t,!0,t,!1,t,B.aE,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b0f(u,d),t,!1,t,t,!1,t,!0,t,B.ao,t,t,t,t,t,t,t,t,t,t,t,B.dT,!0,B.az,t,B.b7,t,B.a9R,t,t),B.r,t,t,new A.S(B.t,t,w,x,t,t,B.z),t,48,t,B.cd,t,t,t),1))
r.push(B.ac)
r.push(A.bq(t,!0,t,A.aH(A.y(B.H,D.aDJ,B.r,t,t,B.fi,t,44,t,t,t,t,44),new C.b0g(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a6,t))
v=A.I(r,B.u,B.h,B.k,0,t)
r=A.a([new A.f0(0,B.cP,B.y.cc(0.12),B.kV,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aB(A.EL(B.x,new C.b0h(u),w,t,B.hC,B.by,new C.b0i()),34,t),B.ae],s))
x.push(v)
return A.y(t,A.bG(!0,new A.O(B.eX,A.w(x,B.E,B.h,B.I),t),t,D.arB,!1),B.r,t,t,new A.S(B.t,t,t,B.pz,r,t,B.z),t,t,t,t,t,t,t)}}
C.RD.prototype={
t(d){var x=null,w=this.c
return A.an8(B.fA,w==null?D.bXO:new A.O(D.asC,A.bW(A.h(w,x,x,x,x,B.kj,x,x),x,x),x),B.c4,B.aR)}}
C.KE.prototype={
R(){return new C.aeV()}}
C.aeV.prototype={
ag(){var x,w=this
w.aq()
x=w.a
w.e=x.d
x.c.am(0,w.ga1q())},
bi(d){var x,w,v=this
v.bC(d)
x=d.c
if(x!==v.a.c){w=v.ga1q()
x.a2(0,w)
v.a.c.am(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.a2(0,this.ga1q())
this.a8()},
aTW(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbA(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.c9w(w,x))},
b6B(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aP(x,null,y.w).w
w=this.a
if(x.ax)w.c.fP(0)
else w.c.hK(0,B.en,T.CJ)},
t(d){var x,w,v,u=this,t=null,s=B.j.ah(u.a.d-u.e,0,99),r=y.p,q=A.a([A.is(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.y(B.H,D.aDD,B.r,t,t,D.ag3,t,44,t,t,t,t,44)],r)
if(x){x=A.a5(10)
v=A.b_(B.y,2)
r.push(A.ca(t,A.y(B.H,A.h(""+s,t,t,t,t,B.iD,t,t),B.r,t,B.lz,new A.S(B.t,t,v,x,t,t,B.z),t,20,t,O.D5,t,t,t),t,t,t,-6,-6,t))}q.push(A.ca(16,A.bq(t,!0,t,A.aH(A.bH(B.at,r,B.r,B.ay,t),u.gb6A(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a6,t),t,t,t,20,t,t))}return A.bH(B.at,q,B.x,B.ay,t)}}
C.bpi.prototype={
I(){return"PopupMenuPosition."+this.b}}
C.aZ3.prototype={
$1(d){return A.n6(d,null,!0,null,null,y.S,y.z)},
gXd(d){return D.agT},
ays(d,e,f,g,h){return this.gXd(this).$3$1(e,f,g,h)}}
C.aZ4.prototype={
$3$1(d,e,f,g){return C.d92(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.am4.prototype={}
C.IO.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b0V(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.acC.prototype={}
C.a5H.prototype={}
var z=a.updateTypes(["~()","ZI(M)","OU(M)","D<~>(c)","t<c>()","w7(c)","y1<0^,1^>(0^(){$allTransitiveDependencies!z<hb>?,argument!N?,dependencies!z<hb>?,from!kO?,isAutoDispose!C,name!c?,retry!bv?(v,N)?})<fr<1^>,N?>"])
C.cPr.prototype={
$1(d){var x=null,w=y.p
return new A.O(D.at8,A.w(A.a([A.I(A.a([new C.Oh(B.il,"Foto","photo",x),new C.Oh(D.aC8,"Ficheiro","file",x),new C.Oh(N.jY,"Sticker","sticker",x),new C.Oh(D.aC0,"GIF","gif",x)],w),B.u,B.a0R,B.k,0,x)],w),B.u,B.h,B.I),x)},
$S:60}
C.cPs.prototype={
$1(d){return D.cpA},
$S:z+1}
C.cPt.prototype={
$1(d){return D.cmZ},
$S:z+2}
C.bKH.prototype={
$0(){return A.ao(this.b,!1).an(this.a.e)},
$S:0}
C.cA4.prototype={
$0(){return A.ao(this.a,!1).an(this.b)},
$S:0}
C.c_U.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c_V.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bc(this.b,y.P),v=A.u(w),w=new A.af(w,w.gA(w),v.i("af<U.E>")),u=y.f,v=v.i("U.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bf(s,new A.V(A.Y(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.Y(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c_W.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c_X.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c_Z.prototype={
$2(d,e){var x=null,w=this.a
return A.fz(!1,x,!0,A.i6(A.a5(10),A.iH(w.e[e].a,x,B.bm,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c_Y(w,d,e),x,x,x,x,x,x,x)},
$S:1338}
C.c_Y.prototype={
$0(){return A.ao(this.b,!1).an(this.a.e[this.c].b)},
$S:0}
C.b0c.prototype={
$0(){var x=y.H
return A.ao(this.b,!1).fs(A.tx(new C.b09(this.a),null,x),x)},
$S:0}
C.b09.prototype={
$1(d){var x=null
return A.li(A.cXx(B.ap,x,B.t,x),B.ap,A.bW(H.cYN(B.Y,A.lK(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1339}
C.b0b.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1340}
C.b0a.prototype={
$3(d,e,f){var x=null
return A.y(x,D.aDT,B.r,B.al,x,x,x,120,x,x,x,x,this.a)},
$S:45}
C.b0d.prototype={
$0(){return A.rH(A.dn(this.a.c,0,null),B.kP,null)},
$S:0}
C.bFj.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bFk.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aJ(0)
x=w.y
w.y=null
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.y4(x).cD(new C.bFh(),new C.bFi(),y.H)}},
$S:0}
C.bFh.prototype={
$1(d){},
$S:121}
C.bFi.prototype={
$1(d){},
$S:14}
C.bFl.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.dZ(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.x(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.x(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.K(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.V(v,new A.aa(Date.now(),0,!1).dL(5e6)))}u.akq()},
$S:232}
C.bFm.prototype={
$1(d){return this.a.akq()},
$S:57}
C.bFg.prototype={
$2(d,e){return e.b.f0(this.a)},
$S:1341}
C.bFp.prototype={
$1(d){},
$S:291}
C.bFq.prototype={
$1(d){},
$S:14}
C.bFn.prototype={
$1(d){},
$S:291}
C.bFo.prototype={
$1(d){},
$S:14}
C.cVW.prototype={
$1(d){return B.e.gJ(d.split(" "))},
$S:23}
C.cVg.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.H)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.h(t.length===0?"Anexo":t,2,B.R,r,r,B.IA,r,r)
s=u.d
s=s==null?r:A.h(s,r,r,r,r,r,r,r)
p.push(A.jp(!1,B.Y,r,r,!0,r,r,r,!0,r,D.aDC,r,r,r,r,new C.cVf(d,u),!1,r,r,r,r,r,s,r,t,r,E.Pn,r))}return A.bG(!0,new A.O(D.asB,A.w(A.a([D.cb3,B.aw,D.cc4,B.M,new A.d0(1,B.b6,A.d8(p,r,r,r,!1,!0),r)],q),B.G,B.h,B.I),r),r,B.Y,!0)},
$S:29}
C.cVf.prototype={
$0(){return A.ao(this.a,!1).an(this.b)},
$S:0}
C.b0p.prototype={
$3(d,e,f){var x=null
return A.kY(A.aH(A.y(B.H,d,B.r,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1342}
C.b0m.prototype={
$0(){return A.i3(this.a,!1)},
$S:0}
C.b0o.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.H)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b0n.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.H)(x),++u){t=x[u].a
r.push(A.bph(A.h(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bPi)
return r},
$S:64}
C.b0f.prototype={
$1(d){return this.a.aic(this.b)},
$S:3}
C.b0g.prototype={
$0(){return this.a.aic(this.b)},
$S:0}
C.b0i.prototype={
$2(d,e){return B.ac},
$S:74}
C.b0h.prototype={
$2(d,e){var x=null,w=this.a,v=A.a5(17),u=A.b_(B.y,1.5)
return A.aH(A.y(B.H,A.h(w.w[e],x,x,x,x,B.dF,x,x),B.r,x,x,new A.S(B.t,x,u,v,x,x,B.z),x,34,x,B.cw,x,x,x),new C.b0e(w,e),x)},
$S:177}
C.b0e.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.c9w.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b0V.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("IO.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.aea.prototype,"gaTT","HR",3)
w(C,"dPH","dCc",5)
v(C.w7.prototype,"giH","d_",4)
var t
v(t=C.aeV.prototype,"ga1q","aTW",0)
v(t,"gb6A","b6B",0)
u(C,"dOJ",1,function(){return{$allTransitiveDependencies:B.cG,argument:B.cG,dependencies:B.cG,from:B.cG,isAutoDispose:B.cG,name:B.cG,retry:B.cG}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bk3",function(d,e,f,g,h,i,j,k){return C.bk3(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bk3(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bk3(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.N,[C.IK,C.Bb,C.aZ3,C.aZ4,C.am4])
w(A.bu,[C.cPr,C.cPs,C.cPt,C.b09,C.b0b,C.b0a,C.bFj,C.bFh,C.bFi,C.bFl,C.bFm,C.bFp,C.bFq,C.bFn,C.bFo,C.cVW,C.cVg,C.b0p,C.b0o,C.b0n,C.b0f])
w(A.G,[C.Oh,C.ZI,C.RC,C.aow,C.acD,C.zD,C.aov,C.RD])
w(A.bS,[C.bKH,C.cA4,C.c_U,C.c_V,C.c_W,C.c_X,C.c_Y,C.b0c,C.b0d,C.bFk,C.cVf,C.b0m,C.b0g,C.b0e,C.c9w,C.b0V])
w(A.J,[C.OU,C.KE])
w(A.a2,[C.aea,C.aeV])
w(A.cC,[C.c_Z,C.bFg,C.b0i,C.b0h])
v(C.w7,A.fr)
v(C.bpi,A.fl)
v(C.acC,A.kO)
v(C.IO,C.acC)
v(C.a5H,C.IO)
x(C.acC,C.am4)})()
A.bF(b.typeUniverse,JSON.parse('{"ZI":{"G":[],"e":[],"f":[]},"OU":{"J":[],"e":[],"f":[]},"Oh":{"G":[],"e":[],"f":[]},"aea":{"a2":["OU"]},"RC":{"G":[],"e":[],"f":[]},"w7":{"fr":["t<c>"]},"aow":{"G":[],"e":[],"f":[]},"acD":{"G":[],"e":[],"f":[]},"KE":{"J":[],"e":[],"f":[]},"zD":{"G":[],"e":[],"f":[]},"aov":{"G":[],"e":[],"f":[]},"RD":{"G":[],"e":[],"f":[]},"aeV":{"a2":["KE"]},"IO":{"kO":[],"hb":[],"Hl":[],"lO":[]},"a5H":{"IO":["1","2","2","3","2","y1<1,2>"],"kO":[],"hb":[],"Hl":[],"lO":[],"IO.0":"1"}}'))
A.ajD(b.typeUniverse,JSON.parse('{"am4":5,"acC":6}'))
var y=(function rtii(){var x=A.B
return{D:x("cI"),E:x("cg"),V:x("r<f0>"),X:x("r<pG<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dI"),S:x("fr<@>"),F:x("+(c,aa)"),C:x("Bb"),N:x("c"),q:x("df"),z:x("@"),r:x("v"),B:x("IK?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cbD=new A.E("Powered by GIPHY",null,G.Iy,null,null,null,null,null,null,null)
D.adj=new A.dt(B.e5,null,null,D.cbD,null)
D.ag3=new A.S(B.y,null,null,null,B.j9,null,B.aq)
D.KN=new C.aZ3()
D.agT=new C.aZ4()
D.arB=new A.a_(0,0,0,24)
D.as4=new A.a_(12,10,14,10)
D.asy=new A.a_(16,16,16,12)
D.asA=new A.a_(16,16,16,24)
D.asB=new A.a_(16,16,16,8)
D.asC=new A.a_(16,2,16,8)
D.at8=new A.a_(20,18,20,24)
D.au8=new A.a_(8,12,8,12)
D.aC0=new A.b3(57404,"HeroiconsSolid",null,!1)
D.aC8=new A.b3(57436,"HeroiconsSolid",null,!1)
D.aDC=new A.b0(B.er,null,B.a_,null,null,null)
D.aBR=new A.b3(57347,"HeroiconsSolid",null,!1)
D.aDD=new A.b0(D.aBR,20,B.t,null,null,null)
D.aDJ=new A.b0(B.m6,20,B.t,null,null,null)
D.aDT=new A.b0(B.il,null,B.a_,null,null,null)
D.Pw=new A.b0(B.hM,18,B.a2,null,"Verificado",null)
D.aCG=new A.b0(B.vy,null,null,null,null,null)
D.aFh=new A.dG(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aCG,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bwT=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bzg=x([],A.B("r<dcN>"))
D.bzk=x([],A.B("r<+(c,~())>"))
D.iq=x([],y.L)
D.amh=new A.Z(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.B)
D.an5=new A.Z(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.B)
D.ao9=new A.Z(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.B)
D.amI=new A.Z(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.B)
D.bDB=x([D.amh,B.dM,D.an5,D.ao9,D.amI],A.B("r<Z>"))
D.bPi=new A.jN("report",!0,R.ab3,null,A.B("jN<c>"))
D.bPq=new C.bpi(1,"under")
D.cm3=new C.acD(null)
D.bPu=new A.eH(null,0,0,null,null,null,D.cm3,null)
D.bXO=new A.bP(1/0,null,null,null)
D.bYn=new L.Bt(12,3,null)
D.bYL=new A.Bw(3,6,6,1,null)
D.cbl=new A.E("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.bZJ=new A.bK(D.cbl,null,null,null,null,null,null,null,null,null,null,null,null,B.S,!1,null,null,null,B.x,null)
D.ccZ=new A.E("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.bZO=new A.bK(D.ccZ,null,null,null,null,null,null,null,null,null,null,null,null,B.S,!1,null,null,null,B.x,null)
D.ca3=new A.E("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.c_a=new A.bK(D.ca3,null,null,null,null,null,null,null,null,null,null,null,null,B.S,!1,null,null,null,B.x,null)
D.c8l=new A.E("Stickers",null,B.a5,null,null,null,null,null,null,null)
D.cb3=new A.E("Que mensagem queres denunciar?",null,B.fZ,null,null,null,null,null,null,null)
D.cc4=new A.E("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.L,null,null,null,null,null,null,null)
D.cmZ=new C.OU(null)
D.cpA=new C.ZI(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e2B","CX",()=>D.KN.ays(0,C.dPH(),A.B("w7"),A.B("t<c>"),y.N))})()};
(a=>{a["eebVrsxF+KPS9+Hy3/26wCjxi3s="]=a.current})($__dart_deferred_initializers__);