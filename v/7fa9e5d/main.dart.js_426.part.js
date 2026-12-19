((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,C={
dHV(){var x,w=$.I_(),v=J.nO(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aO(B.j.hD(w.pC(256),16),2,"0")
return B.e.hz(v)},
aV8(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aV8=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.P()
q=r.b
q===$&&A.b()
q=q.gbs().e.a
u=(q==null?null:q.r).a
t=B.f.u(e,".")?B.e.ga5(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dHV()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.R("chat-attachments")
x=3
return A.d(q.yf(s,d,new A.qA("3600",!1,f)),$async$aV8)
case 3:r=r.b.ay
r===$&&A.b()
v=r.R("chat-attachments").Ci(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aV8,w)},
ddT(d){var x,w=B.e.ga5(d.split(".")).toLowerCase()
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
return A.d(A.bQ(null,new C.cNx(),!1,d,!0,!1,null,l),$async$rG)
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
return A.d(new A.mW().aBA(85,2048,B.fB),$async$rG)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.kg(),$async$rG)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fb(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aV8(t,s,C.ddT(s)),$async$rG)
case 12:v=new j.IC(f,r,s)
x=1
break
case 7:x=13
return A.d($.dio().xV(D.byQ,null,null),$async$rG)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.kg(),$async$rG)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a4(D.bYT)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.c9(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbtz(p))
if(B.f.fb(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aV8(t,l,C.ddT(l)),$async$rG)
case 15:v=new j.IC(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bQ(null,new C.cNy(),!1,d,!0,!1,null,l),$async$rG)
case 16:n=f
v=n==null?null:new C.IC("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bQ(null,new C.cNz(),!1,d,!0,!0,null,l),$async$rG)
case 17:m=f
v=m==null?null:new C.IC(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rG,w)},
IC:function IC(d,e,f){this.a=d
this.b=e
this.c=f},
cNx:function cNx(){},
cNy:function cNy(){},
cNz:function cNz(){},
O6:function O6(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bKr:function bKr(d,e){this.a=d
this.b=e},
ZJ:function ZJ(d){this.a=d},
cyJ:function cyJ(d,e){this.a=d
this.b=e},
OJ:function OJ(d){this.a=d},
ae6:function ae6(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c_p:function c_p(d){this.a=d},
c_q:function c_q(d,e){this.a=d
this.b=e},
c_r:function c_r(d){this.a=d},
c_s:function c_s(d){this.a=d},
c_u:function c_u(d){this.a=d},
c_t:function c_t(d,e,f){this.a=d
this.b=e
this.c=f},
Rs:function Rs(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b_S:function b_S(d,e){this.a=d
this.b=e},
b_P:function b_P(d){this.a=d},
b_R:function b_R(d){this.a=d},
b_Q:function b_Q(d){this.a=d},
b_T:function b_T(d){this.a=d},
dA1(d){return new C.w6(d,A.F(y.N,y.F),new A.aa(A.jj(0,0),0,!1))},
d0l(d){var x,w=J.a6(d)
if(w.gY(d))return null
x=w.dq(d,new C.cTW(),y.N).bx(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
w6:function w6(d,e,f){var _=this
_.x=d
_.y=null
_.z=e
_.Q=null
_.as=f
_.b=null},
bF3:function bF3(){},
bF4:function bF4(d){this.a=d},
bF1:function bF1(){},
bF2:function bF2(){},
bF5:function bF5(d,e){this.a=d
this.b=e},
bF6:function bF6(d){this.a=d},
bF0:function bF0(d){this.a=d},
bF9:function bF9(){},
bFa:function bFa(){},
bF7:function bF7(){},
bF8:function bF8(){},
cTW:function cTW(){},
a_J(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a_J=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a4(D.bZg)
x=1
break}x=3
return A.d(A.bQ(null,new C.cTh(A.dw(h,0,A.ev(12,"count",y.r),A.a8(h).c).bx(0)),!1,d,!0,!0,null,y.C),$async$a_J)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.wx(d,e,f,u.c,u.d,g,t),$async$a_J)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a_J,w)},
B6:function B6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cTh:function cTh(d){this.a=d},
cTg:function cTg(d,e){this.a=d
this.b=e},
cVR(d,e,f,g,h,i,j,k,l){return new C.aon(g,d,k,h,i,e,j,l,f,null)},
aon:function aon(d,e,f,g,h,i,j,k,l,m){var _=this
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
b04:function b04(){},
b01:function b01(d){this.a=d},
b03:function b03(d){this.a=d},
b02:function b02(d){this.a=d},
cGK(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.af)
v=new A.ba(16,16)
u=d[x]
w.push(new A.bI(1,B.at,A.A(t,A.x(A.a([A.h(u.a,1,B.a1,t,t,B.cd,t,t),B.aP,A.h(u.b,t,t,t,t,B.bk,B.a3,t)],s),B.u,B.h,B.l),B.r,t,t,new A.Q(B.aq,t,t,new A.cI(v,v,v,v),t,t,B.z),t,t,t,D.au9,t,t,t),t))
B.e.n(r,w)}return A.N(r,B.u,B.h,B.l,0,t)},
al2(d,e,f){var x,w=null
if(f){x=A.fY(w,w,w,w,w,w,w,w,w,B.x,w,w,w,w,B.ab,B.bm,w,w,B.dg,w)
x=new A.am(A.ht(A.h(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.cd(B.x,w,w,B.t,w,w,B.ab,w,w,B.dg)
x=new A.am(A.bE(A.h(d,w,w,w,w,w,w,w),e,x),w)}return A.aG(x,52,w)},
d_i(d,e,f,g){var x=null,w=y.p,v=A.a([new A.df(1,B.be,A.h(d,x,x,x,x,B.cd,B.a3,x),x)],w)
if(g)B.e.n(v,A.a([B.dM,D.Ph],w))
v=A.a([new A.cg(d,76,e,!1,!0,x),B.aC,A.N(v,B.u,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aP,A.h(f,x,x,x,x,B.L,B.a3,x)],w))
return new A.bC(B.av,x,B.aD,B.y,A.a([new A.S(B.iL,A.c_(A.x(v,B.u,B.h,B.l),x,x),x),D.bP0],w),x)},
cGr(d,e){var x,w,v=null,u=A.aT(d,B.dP,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a_)
w.push(e[x])
B.e.n(s,w)}return A.bF(!0,new A.e7(new A.aQ(0,1/0,0,u.a.b*0.9),A.dU(A.x(s,B.E,B.h,B.l),B.y,v,B.ak,v,B.au),v),v,B.Y,!1)},
acu:function acu(d){this.a=d},
d3f(d){var x,w,v,u
for(x=new A.cf(d),w=y.E,x=new A.aj(x,x.gA(0),w.i("aj<V.E>")),w=w.i("V.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bDe[B.j.aD(v,5)]},
cVQ(d,e,f,g,h,i,j){return new C.aom(d,i,f,e,g,j,h,null)},
zA:function zA(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aom:function aom(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b_V:function b_V(d,e){this.a=d
this.b=e},
b_W:function b_W(d,e){this.a=d
this.b=e},
b_Y:function b_Y(){},
b_X:function b_X(d){this.a=d},
b_U:function b_U(d,e){this.a=d
this.b=e},
Rt:function Rt(d,e){this.c=d
this.a=e},
Kt:function Kt(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aeR:function aeR(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
c8u:function c8u(d,e){this.a=d
this.b=e},
bp4:function bp4(d,e){this.a=d
this.b=e},
aYJ:function aYJ(){},
aYK:function aYK(){},
alV:function alV(){},
IG:function IG(){},
b0A:function b0A(d,e){this.a=d
this.b=e},
act:function act(){},
d77(d,e,f,g,h,i,j,k){return new C.a5I(A.dLH(C.dMo(),i,j),d,g,h,e,A.alq(e),f,i.i("@<0>").b7(j).b7(k).i("a5I<1,2,3>"))},
bjY(d,e,f,g,h,i,j,k,l,m){return new A.xW(d,h,f,j,k,g,e,i,l.i("@<0>").b7(m).i("xW<1,2>"))},
a5I:function a5I(d,e,f,g,h,i,j,k){var _=this
_.as=d
_.at=e
_.b=f
_.c=g
_.d=h
_.e=i
_.f=j
_.$ti=k}},D,Q,R,F,S
J=c[1]
A=c[0]
B=c[2]
G=c[384]
H=c[180]
I=c[335]
K=c[156]
E=c[238]
L=c[172]
M=c[170]
N=c[271]
O=c[157]
P=c[433]
C=a.updateHolder(c[123],C)
D=c[232]
Q=c[382]
R=c[396]
F=c[230]
S=c[405]
C.IC.prototype={
gau(d){return this.c}}
C.O6.prototype={
t(d){var x=null,w=A.a2(18),v=A.a2(18)
return A.eZ(!1,w,!0,new A.S(B.h0,A.x(A.a([A.A(x,A.b1(this.c,$.ay,x,x,26),B.r,x,x,new A.Q(B.aq,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aC,A.h(this.d,x,x,x,x,B.kk,x,x)],y.p),B.u,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bKr(this,d),x,x,x,x,x,x,x)}}
C.ZJ.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bwB[x]
v=new A.ba(14,14)
s.push(A.eZ(!1,new A.cI(v,v,v,v),!0,new A.S(B.q5,A.asN(w,B.jF,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cyJ(d,w),u,u,u,u,u,u,u))}return new A.S(D.asA,A.x(A.a([D.c7n,B.T,A.a3B(1,s,4,8,8,u,B.e6,!0)],t),B.G,B.h,B.I),u)}}
C.OJ.prototype={
P(){return new C.ae6(new A.aI(B.ao,$.ab()),D.ih)}}
C.ae6.prototype={
ad(){this.aq()
this.HU("")},
m(){var x=this.d
x.a_$=$.ab()
x.X$=0
this.a7()},
HU(d){return this.bhe(d)},
bhe(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$HU=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c_p(s))
v=3
m=B.f.C(d)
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
p=A.ajC("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aVA(p,null),$async$HU)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bo.j7(0,A.jg(A.jd(q.e)).bI(0,q.w),null)),"data"))
s.p(new C.c_q(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c_r(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c_s(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$HU,w)},
t(d){var x=this,w=null,v=A.aT(d,w,y.w).w,u=A.cr(w,B.a7,!1,w,!0,B.y,w,A.ct(),x.d,w,w,w,w,w,2,D.aEW,B.a0,!0,w,!0,w,!1,w,B.aB,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaTK(),w,!1,w,w,!1,w,!0,w,B.ak,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.ax,w,B.b1,w,B.rX,w,w),t=x.r
if(t!=null)t=A.c_(A.h(t,w,w,w,w,B.mu,B.a3,w),w,w)
else t=x.f?D.bXt:M.b9Z(D.bXR,new C.c_u(x),x.e.length,w,w,!1)
return A.aG(new A.S(D.asy,A.x(A.a([u,B.ad,A.a4(t,1),B.aC,D.ad4],y.p),B.G,B.h,B.l),w),v.a.b*0.62,w)}}
C.Rs.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aT(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b2(s.c,"asset:"))return A.asN(B.f.bC(s.c,6),B.jF,120,120)
if(p==="image"||p==="gif")return A.d5(r,A.hV(A.a2(16),new A.e7(new A.aQ(0,q,0,320),A.ju(s.c,new C.b_Q(q),B.bw,r,new C.b_R(q),r,r),r),B.bh),B.a0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b_S(s,d),r,r,r,r,r,r,!1,B.b_)
p=A.a2(16)
x=s.f
w=x?$.ay:B.aq
v=A.a2(16)
u=A.b1(P.OP,x?B.t:$.ay,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.h(t,2,B.a1,r,r,A.aH(r,r,x?B.t:B.x,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.eZ(!1,p,!0,A.A(r,A.N(A.a([u,B.a9,new A.df(1,B.be,t,r),B.bg,A.b1(I.vj,x?B.t:B.X,r,r,18)],y.p),B.u,B.h,B.I,0,r),B.r,r,new A.aQ(0,q,0,1/0),new A.Q(w,r,r,v,r,r,B.z),r,r,r,D.as4,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b_T(s),r,r,r,r,r,r,r)},
gau(d){return this.e}}
C.w6.prototype={
d0(){var x=this,w=y.T,v=A.eT(x).G(A.cz($.bc(),new C.bF3(),y.D,w),w)
A.eT(x).NP(new C.bF4(x))
if(v==null)return B.a7
w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.LZ(0,"typing:"+x.x,B.yp).byq(new C.bF5(x,v),"typing")
w.PI(0)
x.y=w
x.Q=A.rn(B.hw,new C.bF6(x))
return B.a7},
akp(){var x,w=this,v=w.z
v.ef(v,new C.bF0(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c5(v,v.r,v.e,A.u(v).i("c5<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aS(w.gZ(0))||!B.e.e4(x,J.dnC(w.gZ(0))))w.sZ(0,x)},
acL(d){var x,w=this,v=w.y,u=A.eT(w).a0(0,$.bc(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.cd(w.as).a<2e6)return
w.as=x
v.aer(0,"typing",A.R(["id",t,"name",d],y.N,y.z),B.GW).cH(new C.bF9(),new C.bFa(),y.H)},
cZ(d){var x=this.y,w=A.eT(this).a0(0,$.bc(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.jj(0,0),0,!1)
x.aer(0,"typing",A.R(["id",v,"stop",!0],y.N,y.z),B.GW).cH(new C.bF7(),new C.bF8(),y.H)}}
C.B6.prototype={}
C.aon.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cg(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.df(1,B.be,A.h(s.c,1,B.a1,r,r,B.aa,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.dM,D.Ph],x))
w=A.a([A.N(w,B.u,B.h,B.l,0,r)],x)
v=s.y
if(v!=null){u=A.a2(999)
w.push(new A.S(B.uS,A.A(r,A.h(v,1,r,r,r,B.jn,r,r),B.r,r,r,new A.Q(B.cZ,r,r,u,r,r,B.z),r,r,r,B.D3,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.h(v,1,B.a1,r,r,A.aH(r,r,B.X,r,r,r,r,r,r,r,r,13,r,r,B.b0,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.N(A.a([q,B.aj,A.a4(A.x(w,B.G,B.h,B.I),1)],x),B.u,B.h,B.l,0,r)
q=A.a([new A.d3(0,B.bn,B.x.c3(0.06),B.Go,14)],y.V)
w=A.aT(d,B.b4,y.w).w
v=new C.b04().$3(B.Ed,"Voltar",new C.b01(d))
u=s.r
v=A.a([v,B.aj,A.a4(u==null?t:A.aO(t,u,r),1)],x)
B.e.n(v,A.a([B.aj,A.Es(A.A(B.J,R.Ee,B.r,r,r,B.cf,r,44,r,r,r,r,44),r,new C.b02(s),new C.b03(s),r,D.bOX,"Mais op\xe7\xf5es",y.N)],x))
return A.A(r,A.x(A.a([A.N(v,B.u,B.h,B.l,0,r)],x),B.E,B.h,B.I),B.r,r,r,new A.Q(B.t,r,r,B.tH,q,r,B.z),r,r,r,new A.a3(20,w.r.b+20,20,14),r,r,r)},
gau(d){return this.c}}
C.acu.prototype={
t(d){return B.a8}}
C.zA.prototype={
t(d){var x=null,w=A.aT(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.x:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.S(E.N3,A.h(v,x,x,x,x,A.aH(x,x,C.d3f(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.h(this.c,x,x,x,x,A.aH(x,x,s?B.t:B.x,x,x,x,x,x,x,x,x,15,x,x,B.bi,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.e7(new A.aQ(0,w.a.a*0.78,0,1/0),A.A(x,A.x(o,B.G,B.h,B.I),B.r,x,x,new A.Q(r,x,x,new A.cI(F.yi,F.yi,new A.ba(q,q),new A.ba(p,p)),x,x,B.z),x,x,x,new A.a3(14,t,14,10),x,x,x),x)}}
C.aom.prototype={
aia(d){if(!O.GT(this.c.a.a)){d.O(y.q).f.a4(D.bYO)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.aO(A.A(B.J,B.nX,B.r,t,t,B.cf,t,44,t,t,t,t,44),u.e,t),B.a9],s))
x=A.a2(24)
w=A.aW(B.x,1.5)
r.push(A.a4(A.A(B.bj,A.cr(t,B.a7,!1,t,!0,B.y,t,A.ct(),u.c,t,t,t,t,t,2,A.iV(t,B.aQ,t,B.Y,t,t,t,t,!0,B.aQ,t,t,t,t,t,t,!1,t,t,t,t,B.aQ,t,t,t,t,t,t,t,t,B.l5,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a0,!0,t,!0,t,!1,t,B.aB,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b_V(u,d),t,!1,t,t,!1,t,!0,t,B.ak,t,t,t,t,t,t,t,t,t,t,t,B.eG,!0,B.ax,t,B.b1,t,B.a9H,t,t),B.r,t,t,new A.Q(B.t,t,w,x,t,t,B.z),t,48,t,B.bZ,t,t,t),1))
r.push(B.a9)
r.push(A.bi(t,!0,t,A.aO(A.A(B.J,D.aDw,B.r,t,t,B.cf,t,44,t,t,t,t,44),new C.b_W(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a4,t))
v=A.N(r,B.u,B.h,B.l,0,t)
r=A.a([new A.d3(0,B.bn,B.x.c3(0.12),B.k9,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aG(A.a4N(B.y,new C.b_X(u),w,t,B.jD,B.bQ,new C.b_Y()),34,t),B.ad],s))
x.push(v)
return A.A(t,A.bF(!0,new A.S(B.hA,A.x(x,B.E,B.h,B.I),t),t,D.arF,!1),B.r,t,t,new A.Q(B.t,t,t,B.pk,r,t,B.z),t,t,t,t,t,t,t)}}
C.Rt.prototype={
t(d){var x=null,w=this.c
return A.amZ(B.f9,w==null?D.bWS:new A.S(D.asD,A.c_(A.h(w,x,x,x,x,B.jq,x,x),x,x),x),B.c8,B.aM)}}
C.Kt.prototype={
P(){return new C.aeR()}}
C.aeR.prototype={
ad(){var x,w=this
w.aq()
x=w.a
w.e=x.d
x.c.am(0,w.ga1o())},
bh(d){var x,w,v=this
v.bD(d)
x=d.c
if(x!==v.a.c){w=v.ga1o()
x.a2(0,w)
v.a.c.am(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.a2(0,this.ga1o())
this.a7()},
aTN(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbz(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.c8u(w,x))},
b6t(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aT(x,null,y.w).w
w=this.a
if(x.ax)w.c.hf(0)
else w.c.i4(0,B.ew,S.CE)},
t(d){var x,w,v,u=this,t=null,s=B.j.ah(u.a.d-u.e,0,99),r=y.p,q=A.a([A.j8(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.A(B.J,D.aDr,B.r,t,t,D.afC,t,44,t,t,t,t,44)],r)
if(x){x=A.a2(10)
v=A.aW(B.x,2)
r.push(A.ca(t,A.A(B.J,A.h(""+s,t,t,t,t,B.kk,t,t),B.r,t,B.lp,new A.Q(B.t,t,v,x,t,t,B.z),t,20,t,B.D0,t,t,t),t,t,t,-6,-6,t))}q.push(A.ca(16,A.bi(t,!0,t,A.aO(new A.bC(B.av,t,B.aD,B.r,r,t),u.gb6s(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a4,t),t,t,t,20,t,t))}return new A.bC(B.av,t,B.aD,B.y,q,t)}}
C.bp4.prototype={
I(){return"PopupMenuPosition."+this.b}}
C.aYJ.prototype={
$1(d){return A.n2(d,null,!0,null,null,y.S,y.z)},
gX8(d){return D.ah_},
ayk(d,e,f,g,h){return this.gX8(this).$3$1(e,f,g,h)}}
C.aYK.prototype={
$3$1(d,e,f,g){return C.d77(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.alV.prototype={}
C.IG.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b0A(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.act.prototype={}
C.a5I.prototype={}
var z=a.updateTypes(["~()","ZJ(M)","OJ(M)","D<~>(c)","t<c>()","w6(c)","xW<0^,1^>(0^(){$allTransitiveDependencies!z<hb>?,argument!L?,dependencies!z<hb>?,from!kT?,isAutoDispose!C,name!c?,retry!bx?(v,L)?})<fq<1^>,L?>"])
C.cNx.prototype={
$1(d){var x=null,w=y.p
return new A.S(D.at5,A.x(A.a([A.N(A.a([new C.O6(B.iX,"Foto","photo",x),new C.O6(D.aC6,"Ficheiro","file",x),new C.O6(N.jY,"Sticker","sticker",x),new C.O6(D.aBZ,"GIF","gif",x)],w),B.u,B.a0H,B.l,0,x)],w),B.u,B.h,B.I),x)},
$S:68}
C.cNy.prototype={
$1(d){return D.coH},
$S:z+1}
C.cNz.prototype={
$1(d){return D.cm2},
$S:z+2}
C.bKr.prototype={
$0(){return A.ao(this.b,!1).ao(this.a.e)},
$S:0}
C.cyJ.prototype={
$0(){return A.ao(this.a,!1).ao(this.b)},
$S:0}
C.c_p.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c_q.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bj(this.b,y.P),v=A.u(w),w=new A.aj(w,w.gA(w),v.i("aj<V.E>")),u=y.f,v=v.i("V.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bo(s,new A.Z(A.a_(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.a_(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c_r.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c_s.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c_u.prototype={
$2(d,e){var x=null,w=this.a
return A.eZ(!1,x,!0,A.hV(A.a2(10),A.ju(w.e[e].a,x,B.bw,x,x,x,x),B.bh),x,!0,x,x,x,x,x,x,x,x,new C.c_t(w,d,e),x,x,x,x,x,x,x)},
$S:1332}
C.c_t.prototype={
$0(){return A.ao(this.b,!1).ao(this.a.e[this.c].b)},
$S:0}
C.b_S.prototype={
$0(){var x=y.H
return A.ao(this.b,!1).h3(A.tw(new C.b_P(this.a),null,x),x)},
$S:0}
C.b_P.prototype={
$1(d){var x=null
return A.lo(A.cVz(B.am,x,B.t,x),B.am,A.c_(H.cWQ(B.Y,A.or(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1333}
C.b_R.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1334}
C.b_Q.prototype={
$3(d,e,f){var x=null
return A.A(x,D.aDE,B.r,B.aq,x,x,x,120,x,x,x,x,this.a)},
$S:67}
C.b_T.prototype={
$0(){return A.zb(A.dA(this.a.c,0,null),B.qo,null)},
$S:0}
C.bF3.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:17}
C.bF4.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aI(0)
x=w.y
w.y=null
if(x!=null){w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.y3(x).cH(new C.bF1(),new C.bF2(),y.H)}},
$S:0}
C.bF1.prototype={
$1(d){},
$S:123}
C.bF2.prototype={
$1(d){},
$S:13}
C.bF5.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.dY(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.w(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.w(t.h(0,"name"))
x=u==null?null:B.f.C(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.K(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.Z(v,new A.aa(Date.now(),0,!1).e8(5e6)))}u.akp()},
$S:196}
C.bF6.prototype={
$1(d){return this.a.akp()},
$S:59}
C.bF0.prototype={
$2(d,e){return e.b.f3(this.a)},
$S:1335}
C.bF9.prototype={
$1(d){},
$S:266}
C.bFa.prototype={
$1(d){},
$S:13}
C.bF7.prototype={
$1(d){},
$S:266}
C.bF8.prototype={
$1(d){},
$S:13}
C.cTW.prototype={
$1(d){return B.e.gJ(d.split(" "))},
$S:25}
C.cTh.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
t=B.f.C(u.b)
t=A.h(t.length===0?"Anexo":t,2,B.a1,r,r,B.Iw,r,r)
s=u.d
s=s==null?r:A.h(s,r,r,r,r,r,r,r)
p.push(A.jo(!1,B.Y,r,r,!0,r,r,r,!0,r,D.aDq,r,r,r,r,new C.cTg(d,u),!1,r,r,r,r,r,s,r,t,r,E.Pf,r))}return A.bF(!0,new A.S(D.asB,A.x(A.a([D.ca3,B.an,D.cb4,B.M,new A.df(1,B.be,A.d2(p,r,r,r,r,!1,!0),r)],q),B.G,B.h,B.I),r),r,B.Y,!0)},
$S:33}
C.cTg.prototype={
$0(){return A.ao(this.a,!1).ao(this.b)},
$S:0}
C.b04.prototype={
$3(d,e,f){var x=null
return A.kD(A.aO(A.A(B.J,d,B.r,x,x,B.cf,x,44,x,x,x,x,44),f,x),x,e)},
$S:1336}
C.b01.prototype={
$0(){return A.iL(this.a,!1)},
$S:0}
C.b03.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b02.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u].a
r.push(A.bp3(A.h(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bOP)
return r},
$S:61}
C.b_V.prototype={
$1(d){return this.a.aia(this.b)},
$S:3}
C.b_W.prototype={
$0(){return this.a.aia(this.b)},
$S:0}
C.b_Y.prototype={
$2(d,e){return B.a9},
$S:122}
C.b_X.prototype={
$2(d,e){var x=null,w=this.a,v=A.a2(17),u=A.aW(B.x,1.5)
return A.aO(A.A(B.J,A.h(w.w[e],x,x,x,x,B.dy,x,x),B.r,x,x,new A.Q(B.t,x,u,v,x,x,B.z),x,34,x,B.cF,x,x,x),new C.b_U(w,e),x)},
$S:209}
C.b_U.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.c8u.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b0A.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("IG.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.ae6.prototype,"gaTK","HU",3)
w(C,"dNl","dA1",5)
v(C.w6.prototype,"giG","d0",4)
var t
v(t=C.aeR.prototype,"ga1o","aTN",0)
v(t,"gb6s","b6t",0)
u(C,"dMo",1,function(){return{$allTransitiveDependencies:B.cM,argument:B.cM,dependencies:B.cM,from:B.cM,isAutoDispose:B.cM,name:B.cM,retry:B.cM}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bjY",function(d,e,f,g,h,i,j,k){return C.bjY(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bjY(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bjY(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.L,[C.IC,C.B6,C.aYJ,C.aYK,C.alV])
w(A.bz,[C.cNx,C.cNy,C.cNz,C.b_P,C.b_R,C.b_Q,C.bF3,C.bF1,C.bF2,C.bF5,C.bF6,C.bF9,C.bFa,C.bF7,C.bF8,C.cTW,C.cTh,C.b04,C.b03,C.b02,C.b_V])
w(A.H,[C.O6,C.ZJ,C.Rs,C.aon,C.acu,C.zA,C.aom,C.Rt])
w(A.bM,[C.bKr,C.cyJ,C.c_p,C.c_q,C.c_r,C.c_s,C.c_t,C.b_S,C.b_T,C.bF4,C.cTg,C.b01,C.b_W,C.b_U,C.c8u,C.b0A])
w(A.G,[C.OJ,C.Kt])
w(A.Y,[C.ae6,C.aeR])
w(A.cL,[C.c_u,C.bF0,C.b_Y,C.b_X])
v(C.w6,A.fq)
v(C.bp4,A.fj)
v(C.act,A.kT)
v(C.IG,C.act)
v(C.a5I,C.IG)
x(C.act,C.alV)})()
A.bt(b.typeUniverse,JSON.parse('{"ZJ":{"H":[],"e":[],"f":[]},"OJ":{"G":[],"e":[],"f":[]},"O6":{"H":[],"e":[],"f":[]},"ae6":{"Y":["OJ"]},"Rs":{"H":[],"e":[],"f":[]},"w6":{"fq":["t<c>"]},"aon":{"H":[],"e":[],"f":[]},"acu":{"H":[],"e":[],"f":[]},"Kt":{"G":[],"e":[],"f":[]},"zA":{"H":[],"e":[],"f":[]},"aom":{"H":[],"e":[],"f":[]},"Rt":{"H":[],"e":[],"f":[]},"aeR":{"Y":["Kt"]},"IG":{"kT":[],"hb":[],"He":[],"lP":[]},"a5I":{"IG":["1","2","2","3","2","xW<1,2>"],"kT":[],"hb":[],"He":[],"lP":[],"IG.0":"1"}}'))
A.PZ(b.typeUniverse,JSON.parse('{"alV":5,"act":6}'))
var y=(function rtii(){var x=A.B
return{D:x("cH"),E:x("cf"),V:x("r<d3>"),X:x("r<pF<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a5<c,@>"),f:x("a5<@,@>"),w:x("dC"),S:x("fq<@>"),F:x("+(c,aa)"),C:x("B6"),N:x("c"),q:x("dj"),z:x("@"),r:x("v"),B:x("IC?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.caD=new A.E("Powered by GIPHY",null,G.Iu,null,null,null,null,null,null,null)
D.ad4=new A.db(B.dQ,null,null,D.caD,null)
D.afC=new A.Q(B.x,null,null,null,B.ig,null,B.ap)
D.KF=new C.aYJ()
D.ah_=new C.aYK()
D.arF=new A.a3(0,0,0,24)
D.as4=new A.a3(12,10,14,10)
D.asy=new A.a3(16,16,16,12)
D.asA=new A.a3(16,16,16,24)
D.asB=new A.a3(16,16,16,8)
D.asD=new A.a3(16,2,16,8)
D.at5=new A.a3(20,18,20,24)
D.au9=new A.a3(8,12,8,12)
D.aBZ=new A.b2(57404,"HeroiconsSolid",null,!1)
D.aC6=new A.b2(57436,"HeroiconsSolid",null,!1)
D.Ph=new A.b8(B.hE,18,B.bt,null,"Verificado",null)
D.aDq=new A.b8(B.fh,null,B.X,null,null,null)
D.aBO=new A.b2(57347,"HeroiconsSolid",null,!1)
D.aDr=new A.b8(D.aBO,20,B.t,null,null,null)
D.aDw=new A.b8(B.nU,20,B.t,null,null,null)
D.aDE=new A.b8(B.iX,null,B.X,null,null,null)
D.aCG=new A.b8(B.vn,null,null,null,null,null)
D.aEW=new A.dG(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aCG,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bwB=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.byQ=x([],A.B("r<daO>"))
D.byU=x([],A.B("r<+(c,~())>"))
D.ih=x([],y.L)
D.amk=new A.W(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.C)
D.an8=new A.W(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.C)
D.aoa=new A.W(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.C)
D.amL=new A.W(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.C)
D.bDe=x([D.amk,B.d8,D.an8,D.aoa,D.amL],A.B("r<W>"))
D.bOP=new A.jO("report",!0,Q.aaQ,null,A.B("jO<c>"))
D.bOX=new C.bp4(1,"under")
D.cl5=new C.acu(null)
D.bP0=new A.eV(null,0,0,null,null,null,D.cl5,null)
D.bWS=new A.bT(1/0,null,null,null)
D.bXt=new L.Bl(12,3,null)
D.bXR=new A.Bo(3,6,6,1,null)
D.cak=new A.E("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.bYO=new A.bH(D.cak,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.cbY=new A.E("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.bYT=new A.bH(D.cbY,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.c94=new A.E("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.bZg=new A.bH(D.c94,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.c7n=new A.E("Stickers",null,B.aa,null,null,null,null,null,null,null)
D.ca3=new A.E("Que mensagem queres denunciar?",null,B.fR,null,null,null,null,null,null,null)
D.cb4=new A.E("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.L,null,null,null,null,null,null,null)
D.cm2=new C.OJ(null)
D.coH=new C.ZJ(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e09","CP",()=>D.KF.ayk(0,C.dNl(),A.B("w6"),A.B("t<c>"),y.N))})()};
(a=>{a["otFYXEWrkm+Qcf5dSSRxX05uHbA="]=a.current})($__dart_deferred_initializers__);