((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,C={
dHZ(){var x,w=$.HZ(),v=J.nO(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aO(B.j.hD(w.pC(256),16),2,"0")
return B.e.hz(v)},
aVa(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aVa=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.Q()
q=r.b
q===$&&A.b()
q=q.gbs().e.a
u=(q==null?null:q.r).a
t=B.f.u(e,".")?B.e.ga5(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dHZ()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.R("chat-attachments")
x=3
return A.d(q.yg(s,d,new A.qB("3600",!1,f)),$async$aVa)
case 3:r=r.b.ay
r===$&&A.b()
v=r.R("chat-attachments").Ci(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aVa,w)},
ddW(d){var x,w=B.e.ga5(d.split(".")).toLowerCase()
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
rH(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$rH=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bQ(null,new C.cNC(),!1,d,!0,!1,null,l),$async$rH)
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
return A.d(new A.mV().aBA(85,2048,B.fB),$async$rH)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.kh(),$async$rH)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fb(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aVa(t,s,C.ddW(s)),$async$rH)
case 12:v=new j.IB(f,r,s)
x=1
break
case 7:x=13
return A.d($.dir().xW(D.bz9,null,null),$async$rH)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.kh(),$async$rH)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a4(D.bZv)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.c9(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbtz(p))
if(B.f.fb(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aVa(t,l,C.ddW(l)),$async$rH)
case 15:v=new j.IB(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bQ(null,new C.cND(),!1,d,!0,!1,null,l),$async$rH)
case 16:n=f
v=n==null?null:new C.IB("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bQ(null,new C.cNE(),!1,d,!0,!0,null,l),$async$rH)
case 17:m=f
v=m==null?null:new C.IB(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rH,w)},
IB:function IB(d,e,f){this.a=d
this.b=e
this.c=f},
cNC:function cNC(){},
cND:function cND(){},
cNE:function cNE(){},
O6:function O6(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bKu:function bKu(d,e){this.a=d
this.b=e},
ZL:function ZL(d){this.a=d},
cyL:function cyL(d,e){this.a=d
this.b=e},
OJ:function OJ(d){this.a=d},
ae9:function ae9(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c_s:function c_s(d){this.a=d},
c_t:function c_t(d,e){this.a=d
this.b=e},
c_u:function c_u(d){this.a=d},
c_v:function c_v(d){this.a=d},
c_x:function c_x(d){this.a=d},
c_w:function c_w(d,e,f){this.a=d
this.b=e
this.c=f},
Rs:function Rs(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b_U:function b_U(d,e){this.a=d
this.b=e},
b_R:function b_R(d){this.a=d},
b_T:function b_T(d){this.a=d},
b_S:function b_S(d){this.a=d},
b_V:function b_V(d){this.a=d},
dA4(d){return new C.w7(d,A.E(y.N,y.F),new A.aa(A.jj(0,0),0,!1))},
d0p(d){var x,w=J.a6(d)
if(w.gY(d))return null
x=w.dq(d,new C.cU0(),y.N).bx(0)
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
bF6:function bF6(){},
bF7:function bF7(d){this.a=d},
bF4:function bF4(){},
bF5:function bF5(){},
bF8:function bF8(d,e){this.a=d
this.b=e},
bF9:function bF9(d){this.a=d},
bF3:function bF3(d){this.a=d},
bFc:function bFc(){},
bFd:function bFd(){},
bFa:function bFa(){},
bFb:function bFb(){},
cU0:function cU0(){},
a_L(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a_L=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a4(D.bZT)
x=1
break}x=3
return A.d(A.bQ(null,new C.cTm(A.dr(h,0,A.eu(12,"count",y.r),A.a8(h).c).bx(0)),!1,d,!0,!0,null,y.C),$async$a_L)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.wy(d,e,f,u.c,u.d,g,t),$async$a_L)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a_L,w)},
B6:function B6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cTm:function cTm(d){this.a=d},
cTl:function cTl(d,e){this.a=d
this.b=e},
cVW(d,e,f,g,h,i,j,k,l){return new C.aop(g,d,k,h,i,e,j,l,f,null)},
aop:function aop(d,e,f,g,h,i,j,k,l,m){var _=this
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
b06:function b06(){},
b03:function b03(d){this.a=d},
b05:function b05(d){this.a=d},
b04:function b04(d){this.a=d},
cGM(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.af)
v=new A.b7(16,16)
u=d[x]
w.push(new A.bJ(1,B.at,A.B(t,A.x(A.a([A.h(u.a,1,B.a1,t,t,B.cd,t,t),B.aR,A.h(u.b,t,t,t,t,B.bj,B.a3,t)],s),B.u,B.h,B.l),B.r,t,t,new A.O(B.ac,t,t,new A.cI(v,v,v,v),t,t,B.z),t,t,t,D.aua,t,t,t),t))
B.e.n(r,w)}return A.N(r,B.u,B.h,B.l,0,t)},
al5(d,e,f){var x,w=null
if(f){x=A.fZ(w,w,w,w,w,w,w,w,w,B.x,w,w,w,w,B.ab,B.bl,w,w,B.df,w)
x=new A.am(A.ht(A.h(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.cd(B.x,w,w,B.t,w,w,B.ab,w,w,B.df)
x=new A.am(A.bD(A.h(d,w,w,w,w,w,w,w),e,x),w)}return A.aG(x,52,w)},
d_m(d,e,f,g){var x=null,w=y.p,v=A.a([new A.df(1,B.bd,A.h(d,x,x,x,x,B.cd,B.a3,x),x)],w)
if(g)B.e.n(v,A.a([B.dM,D.Pi],w))
v=A.a([new A.cg(d,76,e,!1,!0,x),B.aC,A.N(v,B.u,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aR,A.h(f,x,x,x,x,B.L,B.a3,x)],w))
return new A.bB(B.av,x,B.aD,B.y,A.a([new A.S(B.iK,A.c_(A.x(v,B.u,B.h,B.l),x,x),x),D.bPk],w),x)},
cGt(d,e){var x,w,v=null,u=A.aT(d,B.dP,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a_)
w.push(e[x])
B.e.n(s,w)}return A.bF(!0,new A.e7(new A.aQ(0,1/0,0,u.a.b*0.9),A.dU(A.x(s,B.E,B.h,B.l),B.y,v,B.al,v,B.au),v),v,B.Y,!1)},
acx:function acx(d){this.a=d},
d3j(d){var x,w,v,u
for(x=new A.cf(d),w=y.E,x=new A.aj(x,x.gA(0),w.i("aj<V.E>")),w=w.i("V.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bDy[B.j.aD(v,5)]},
cVV(d,e,f,g,h,i,j){return new C.aoo(d,i,f,e,g,j,h,null)},
zA:function zA(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aoo:function aoo(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b_X:function b_X(d,e){this.a=d
this.b=e},
b_Y:function b_Y(d,e){this.a=d
this.b=e},
b0_:function b0_(){},
b_Z:function b_Z(d){this.a=d},
b_W:function b_W(d,e){this.a=d
this.b=e},
Rt:function Rt(d,e){this.c=d
this.a=e},
Ks:function Ks(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aeU:function aeU(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
c8x:function c8x(d,e){this.a=d
this.b=e},
bp6:function bp6(d,e){this.a=d
this.b=e},
aYL:function aYL(){},
aYM:function aYM(){},
alY:function alY(){},
IF:function IF(){},
b0C:function b0C(d,e){this.a=d
this.b=e},
acw:function acw(){},
d7b(d,e,f,g,h,i,j,k){return new C.a5M(A.dLL(C.dMs(),i,j),d,g,h,e,A.alt(e),f,i.i("@<0>").b7(j).b7(k).i("a5M<1,2,3>"))},
bk_(d,e,f,g,h,i,j,k,l,m){return new A.xW(d,h,f,j,k,g,e,i,l.i("@<0>").b7(m).i("xW<1,2>"))},
a5M:function a5M(d,e,f,g,h,i,j,k){var _=this
_.as=d
_.at=e
_.b=f
_.c=g
_.d=h
_.e=i
_.f=j
_.$ti=k}},D,P,Q,R,F,S
J=c[1]
A=c[0]
B=c[2]
G=c[383]
H=c[180]
I=c[335]
K=c[156]
E=c[239]
L=c[172]
M=c[170]
N=c[157]
O=c[432]
C=a.updateHolder(c[123],C)
D=c[234]
P=c[270]
Q=c[381]
R=c[396]
F=c[232]
S=c[404]
C.IB.prototype={
gau(d){return this.c}}
C.O6.prototype={
t(d){var x=null,w=A.X(18),v=A.X(18)
return A.eZ(!1,w,!0,new A.S(B.h0,A.x(A.a([A.B(x,A.b4(this.c,$.ay,x,x,26),B.r,x,x,new A.O(B.ac,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aC,A.h(this.d,x,x,x,x,B.kj,x,x)],y.p),B.u,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bKu(this,d),x,x,x,x,x,x,x)}}
C.ZL.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bwT[x]
v=new A.b7(14,14)
s.push(A.eZ(!1,new A.cI(v,v,v,v),!0,new A.S(B.q3,A.asP(w,B.jC,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cyL(d,w),u,u,u,u,u,u,u))}return new A.S(D.asB,A.x(A.a([D.c80,B.T,A.a3E(1,s,4,8,8,u,B.e7,!0)],t),B.G,B.h,B.I),u)}}
C.OJ.prototype={
P(){return new C.ae9(new A.aI(B.ap,$.ab()),D.ie)}}
C.ae9.prototype={
ac(){this.ap()
this.HU("")},
m(){var x=this.d
x.a_$=$.ab()
x.X$=0
this.a7()},
HU(d){return this.bhd(d)},
bhd(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$HU=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c_s(s))
v=3
m=B.f.C(d)
l=m.length===0
r=l?"trending":"search"
k=A.p(r)
q=A.E(y.N,y.z)
J.b3(q,"api_key","hesiTgROn0yX7ND3qxoBYcYGpMAouZKa")
J.b3(q,"limit","24")
J.b3(q,"rating","pg")
l=!l
if(l)J.b3(q,"q",m)
if(l)J.b3(q,"lang","pt")
p=A.ajF("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aVC(p,null),$async$HU)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bn.j8(0,A.jg(A.je(q.e)).bI(0,q.w),null)),"data"))
s.p(new C.c_t(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c_u(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c_v(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$HU,w)},
t(d){var x=this,w=null,v=A.aT(d,w,y.w).w,u=A.cr(w,B.a7,!1,w,!0,B.y,w,A.ct(),x.d,w,w,w,w,w,2,D.aF0,B.a0,!0,w,!0,w,!1,w,B.aB,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaTK(),w,!1,w,w,!1,w,!0,w,B.al,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.ax,w,B.b1,w,B.rT,w,w),t=x.r
if(t!=null)t=A.c_(A.h(t,w,w,w,w,B.mv,B.a3,w),w,w)
else t=x.f?D.bY5:M.ba0(D.bYt,new C.c_x(x),x.e.length,w,w,!1)
return A.aG(new A.S(D.asz,A.x(A.a([u,B.ae,A.a5(t,1),B.aC,D.ad4],y.p),B.G,B.h,B.l),w),v.a.b*0.62,w)}}
C.Rs.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aT(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b2(s.c,"asset:"))return A.asP(B.f.bF(s.c,6),B.jC,120,120)
if(p==="image"||p==="gif")return A.d5(r,A.hV(A.X(16),new A.e7(new A.aQ(0,q,0,320),A.ju(s.c,new C.b_S(q),B.bw,r,new C.b_T(q),r,r),r),B.bg),B.a0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b_U(s,d),r,r,r,r,r,r,!1,B.b_)
p=A.X(16)
x=s.f
w=x?$.ay:B.ac
v=A.X(16)
u=A.b4(O.OM,x?B.t:$.ay,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.h(t,2,B.a1,r,r,A.aH(r,r,x?B.t:B.x,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.eZ(!1,p,!0,A.B(r,A.N(A.a([u,B.aa,new A.df(1,B.bd,t,r),B.bf,A.b4(I.vf,x?B.t:B.V,r,r,18)],y.p),B.u,B.h,B.I,0,r),B.r,r,new A.aQ(0,q,0,1/0),new A.O(w,r,r,v,r,r,B.z),r,r,r,D.as5,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b_V(s),r,r,r,r,r,r,r)},
gau(d){return this.e}}
C.w7.prototype={
d0(){var x=this,w=y.T,v=A.eT(x).G(A.cz($.bb(),new C.bF6(),y.D,w),w)
A.eT(x).NQ(new C.bF7(x))
if(v==null)return B.a7
w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.M_(0,"typing:"+x.x,B.ym).byq(new C.bF8(x,v),"typing")
w.PJ(0)
x.y=w
x.Q=A.ro(B.hu,new C.bF9(x))
return B.a7},
akp(){var x,w=this,v=w.z
v.eg(v,new C.bF3(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c5(v,v.r,v.e,A.u(v).i("c5<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aS(w.gZ(0))||!B.e.e5(x,J.dnF(w.gZ(0))))w.sZ(0,x)},
acL(d){var x,w=this,v=w.y,u=A.eT(w).a1(0,$.bb(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.cd(w.as).a<2e6)return
w.as=x
v.aer(0,"typing",A.R(["id",t,"name",d],y.N,y.z),B.GV).cH(new C.bFc(),new C.bFd(),y.H)},
cY(d){var x=this.y,w=A.eT(this).a1(0,$.bb(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.jj(0,0),0,!1)
x.aer(0,"typing",A.R(["id",v,"stop",!0],y.N,y.z),B.GV).cH(new C.bFa(),new C.bFb(),y.H)}}
C.B6.prototype={}
C.aop.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cg(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.df(1,B.bd,A.h(s.c,1,B.a1,r,r,B.a9,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.dM,D.Pi],x))
w=A.a([A.N(w,B.u,B.h,B.l,0,r)],x)
v=s.y
if(v!=null){u=A.X(999)
w.push(new A.S(B.uO,A.B(r,A.h(v,1,r,r,r,B.jk,r,r),B.r,r,r,new A.O(B.cL,r,r,u,r,r,B.z),r,r,r,B.D4,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.h(v,1,B.a1,r,r,A.aH(r,r,B.V,r,r,r,r,r,r,r,r,13,r,r,B.b0,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.N(A.a([q,B.ak,A.a5(A.x(w,B.G,B.h,B.I),1)],x),B.u,B.h,B.l,0,r)
q=A.a([new A.d3(0,B.bm,B.x.c3(0.06),B.Gn,14)],y.V)
w=A.aT(d,B.b4,y.w).w
v=new C.b06().$3(B.Ed,"Voltar",new C.b03(d))
u=s.r
v=A.a([v,B.ak,A.a5(u==null?t:A.aO(t,u,r),1)],x)
B.e.n(v,A.a([B.ak,A.Er(A.B(B.J,R.Ee,B.r,r,r,B.cf,r,44,r,r,r,r,44),r,new C.b04(s),new C.b05(s),r,D.bPg,"Mais op\xe7\xf5es",y.N)],x))
return A.B(r,A.x(A.a([A.N(v,B.u,B.h,B.l,0,r)],x),B.E,B.h,B.I),B.r,r,r,new A.O(B.t,r,r,B.tD,q,r,B.z),r,r,r,new A.a3(20,w.r.b+20,20,14),r,r,r)},
gau(d){return this.c}}
C.acx.prototype={
t(d){return B.a8}}
C.zA.prototype={
t(d){var x=null,w=A.aT(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.x:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.S(E.N_,A.h(v,x,x,x,x,A.aH(x,x,C.d3j(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.h(this.c,x,x,x,x,A.aH(x,x,s?B.t:B.x,x,x,x,x,x,x,x,x,15,x,x,B.bh,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.e7(new A.aQ(0,w.a.a*0.78,0,1/0),A.B(x,A.x(o,B.G,B.h,B.I),B.r,x,x,new A.O(r,x,x,new A.cI(F.yf,F.yf,new A.b7(q,q),new A.b7(p,p)),x,x,B.z),x,x,x,new A.a3(14,t,14,10),x,x,x),x)}}
C.aoo.prototype={
aia(d){if(!N.GS(this.c.a.a)){d.O(y.q).f.a4(D.bZq)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.aO(A.B(B.J,B.qf,B.r,t,t,B.cf,t,44,t,t,t,t,44),u.e,t),B.aa],s))
x=A.X(24)
w=A.bE(B.x,1.5)
r.push(A.a5(A.B(B.bi,A.cr(t,B.a7,!1,t,!0,B.y,t,A.ct(),u.c,t,t,t,t,t,2,A.iV(t,B.aS,t,B.Y,t,t,t,t,!0,B.aS,t,t,t,t,t,t,!1,t,t,t,t,B.aS,t,t,t,t,t,t,t,t,B.l4,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a0,!0,t,!0,t,!1,t,B.aB,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b_X(u,d),t,!1,t,t,!1,t,!0,t,B.al,t,t,t,t,t,t,t,t,t,t,t,B.eG,!0,B.ax,t,B.b1,t,B.a9I,t,t),B.r,t,t,new A.O(B.t,t,w,x,t,t,B.z),t,48,t,B.bZ,t,t,t),1))
r.push(B.aa)
r.push(A.bh(t,!0,t,A.aO(A.B(B.J,D.aDE,B.r,t,t,B.cf,t,44,t,t,t,t,44),new C.b_Y(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a4,t))
v=A.N(r,B.u,B.h,B.l,0,t)
r=A.a([new A.d3(0,B.bm,B.x.c3(0.12),B.k8,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aG(A.a4R(B.y,new C.b_Z(u),w,t,B.jA,B.bQ,new C.b0_()),34,t),B.ae],s))
x.push(v)
return A.B(t,A.bF(!0,new A.S(B.hy,A.x(x,B.E,B.h,B.I),t),t,D.arG,!1),B.r,t,t,new A.O(B.t,t,t,B.pj,r,t,B.z),t,t,t,t,t,t,t)}}
C.Rt.prototype={
t(d){var x=null,w=this.c
return A.an1(B.f9,w==null?D.bXu:new A.S(D.asE,A.c_(A.h(w,x,x,x,x,B.jn,x,x),x,x),x),B.c8,B.aM)}}
C.Ks.prototype={
P(){return new C.aeU()}}
C.aeU.prototype={
ac(){var x,w=this
w.ap()
x=w.a
w.e=x.d
x.c.am(0,w.ga1o())},
bh(d){var x,w,v=this
v.bC(d)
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
if(x!==w.d)w.p(new C.c8x(w,x))},
b6t(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aT(x,null,y.w).w
w=this.a
if(x.ax)w.c.hf(0)
else w.c.i4(0,B.ew,S.CF)},
t(d){var x,w,v,u=this,t=null,s=B.j.ah(u.a.d-u.e,0,99),r=y.p,q=A.a([A.j9(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.B(B.J,D.aDy,B.r,t,t,D.afC,t,44,t,t,t,t,44)],r)
if(x){x=A.X(10)
v=A.bE(B.x,2)
r.push(A.ca(t,A.B(B.J,A.h(""+s,t,t,t,t,B.kj,t,t),B.r,t,B.lo,new A.O(B.t,t,v,x,t,t,B.z),t,20,t,B.D1,t,t,t),t,t,t,-6,-6,t))}q.push(A.ca(16,A.bh(t,!0,t,A.aO(new A.bB(B.av,t,B.aD,B.r,r,t),u.gb6s(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a4,t),t,t,t,20,t,t))}return new A.bB(B.av,t,B.aD,B.y,q,t)}}
C.bp6.prototype={
I(){return"PopupMenuPosition."+this.b}}
C.aYL.prototype={
$1(d){return A.n1(d,null,!0,null,null,y.S,y.z)},
gX8(d){return D.ah0},
ayk(d,e,f,g,h){return this.gX8(this).$3$1(e,f,g,h)}}
C.aYM.prototype={
$3$1(d,e,f,g){return C.d7b(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.alY.prototype={}
C.IF.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b0C(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.acw.prototype={}
C.a5M.prototype={}
var z=a.updateTypes(["~()","ZL(M)","OJ(M)","D<~>(c)","t<c>()","w7(c)","xW<0^,1^>(0^(){$allTransitiveDependencies!y<hb>?,argument!L?,dependencies!y<hb>?,from!kT?,isAutoDispose!C,name!c?,retry!bx?(v,L)?})<fq<1^>,L?>"])
C.cNC.prototype={
$1(d){var x=null,w=y.p
return new A.S(D.at6,A.x(A.a([A.N(A.a([new C.O6(B.jY,"Foto","photo",x),new C.O6(D.aC7,"Ficheiro","file",x),new C.O6(P.kE,"Sticker","sticker",x),new C.O6(D.aC_,"GIF","gif",x)],w),B.u,B.a0I,B.l,0,x)],w),B.u,B.h,B.I),x)},
$S:68}
C.cND.prototype={
$1(d){return D.cpk},
$S:z+1}
C.cNE.prototype={
$1(d){return D.cmG},
$S:z+2}
C.bKu.prototype={
$0(){return A.ap(this.b,!1).aq(this.a.e)},
$S:0}
C.cyL.prototype={
$0(){return A.ap(this.a,!1).aq(this.b)},
$S:0}
C.c_s.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c_t.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bi(this.b,y.P),v=A.u(w),w=new A.aj(w,w.gA(w),v.i("aj<V.E>")),u=y.f,v=v.i("V.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bn(s,new A.W(A.a0(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.a0(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c_u.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c_v.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c_x.prototype={
$2(d,e){var x=null,w=this.a
return A.eZ(!1,x,!0,A.hV(A.X(10),A.ju(w.e[e].a,x,B.bw,x,x,x,x),B.bg),x,!0,x,x,x,x,x,x,x,x,new C.c_w(w,d,e),x,x,x,x,x,x,x)},
$S:1332}
C.c_w.prototype={
$0(){return A.ap(this.b,!1).aq(this.a.e[this.c].b)},
$S:0}
C.b_U.prototype={
$0(){var x=y.H
return A.ap(this.b,!1).h3(A.tv(new C.b_R(this.a),null,x),x)},
$S:0}
C.b_R.prototype={
$1(d){var x=null
return A.ln(A.cVE(B.an,x,B.t,x),B.an,A.c_(H.cWV(B.Y,A.or(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1333}
C.b_T.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1334}
C.b_S.prototype={
$3(d,e,f){var x=null
return A.B(x,D.aDL,B.r,B.ac,x,x,x,120,x,x,x,x,this.a)},
$S:67}
C.b_V.prototype={
$0(){return A.zb(A.dA(this.a.c,0,null),B.qk,null)},
$S:0}
C.bF6.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:17}
C.bF7.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aI(0)
x=w.y
w.y=null
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.y4(x).cH(new C.bF4(),new C.bF5(),y.H)}},
$S:0}
C.bF4.prototype={
$1(d){},
$S:123}
C.bF5.prototype={
$1(d){},
$S:13}
C.bF8.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.dY(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.w(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.w(t.h(0,"name"))
x=u==null?null:B.f.C(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.K(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.W(v,new A.aa(Date.now(),0,!1).e9(5e6)))}u.akp()},
$S:196}
C.bF9.prototype={
$1(d){return this.a.akp()},
$S:59}
C.bF3.prototype={
$2(d,e){return e.b.f3(this.a)},
$S:1335}
C.bFc.prototype={
$1(d){},
$S:266}
C.bFd.prototype={
$1(d){},
$S:13}
C.bFa.prototype={
$1(d){},
$S:266}
C.bFb.prototype={
$1(d){},
$S:13}
C.cU0.prototype={
$1(d){return B.e.gJ(d.split(" "))},
$S:25}
C.cTm.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
t=B.f.C(u.b)
t=A.h(t.length===0?"Anexo":t,2,B.a1,r,r,B.Iv,r,r)
s=u.d
s=s==null?r:A.h(s,r,r,r,r,r,r,r)
p.push(A.jo(!1,B.Y,r,r,!0,r,r,r,!0,r,D.aDw,r,r,r,r,new C.cTl(d,u),!1,r,r,r,r,r,s,r,t,r,E.Ph,r))}return A.bF(!0,new A.S(D.asC,A.x(A.a([D.caG,B.ao,D.cbH,B.M,new A.df(1,B.bd,A.d2(p,r,r,r,r,!1,!0),r)],q),B.G,B.h,B.I),r),r,B.Y,!0)},
$S:33}
C.cTl.prototype={
$0(){return A.ap(this.a,!1).aq(this.b)},
$S:0}
C.b06.prototype={
$3(d,e,f){var x=null
return A.kE(A.aO(A.B(B.J,d,B.r,x,x,B.cf,x,44,x,x,x,x,44),f,x),x,e)},
$S:1336}
C.b03.prototype={
$0(){return A.iL(this.a,!1)},
$S:0}
C.b05.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b04.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u].a
r.push(A.bp5(A.h(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bP8)
return r},
$S:61}
C.b_X.prototype={
$1(d){return this.a.aia(this.b)},
$S:3}
C.b_Y.prototype={
$0(){return this.a.aia(this.b)},
$S:0}
C.b0_.prototype={
$2(d,e){return B.aa},
$S:122}
C.b_Z.prototype={
$2(d,e){var x=null,w=this.a,v=A.X(17),u=A.bE(B.x,1.5)
return A.aO(A.B(B.J,A.h(w.w[e],x,x,x,x,B.dx,x,x),B.r,x,x,new A.O(B.t,x,u,v,x,x,B.z),x,34,x,B.cF,x,x,x),new C.b_W(w,e),x)},
$S:209}
C.b_W.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.c8x.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b0C.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("IF.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.ae9.prototype,"gaTK","HU",3)
w(C,"dNq","dA4",5)
v(C.w7.prototype,"giH","d0",4)
var t
v(t=C.aeU.prototype,"ga1o","aTN",0)
v(t,"gb6s","b6t",0)
u(C,"dMs",1,function(){return{$allTransitiveDependencies:B.cK,argument:B.cK,dependencies:B.cK,from:B.cK,isAutoDispose:B.cK,name:B.cK,retry:B.cK}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bk_",function(d,e,f,g,h,i,j,k){return C.bk_(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bk_(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bk_(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.L,[C.IB,C.B6,C.aYL,C.aYM,C.alY])
w(A.bv,[C.cNC,C.cND,C.cNE,C.b_R,C.b_T,C.b_S,C.bF6,C.bF4,C.bF5,C.bF8,C.bF9,C.bFc,C.bFd,C.bFa,C.bFb,C.cU0,C.cTm,C.b06,C.b05,C.b04,C.b_X])
w(A.H,[C.O6,C.ZL,C.Rs,C.aop,C.acx,C.zA,C.aoo,C.Rt])
w(A.bN,[C.bKu,C.cyL,C.c_s,C.c_t,C.c_u,C.c_v,C.c_w,C.b_U,C.b_V,C.bF7,C.cTl,C.b03,C.b_Y,C.b_W,C.c8x,C.b0C])
w(A.G,[C.OJ,C.Ks])
w(A.a_,[C.ae9,C.aeU])
w(A.cL,[C.c_x,C.bF3,C.b0_,C.b_Z])
v(C.w7,A.fq)
v(C.bp6,A.fj)
v(C.acw,A.kT)
v(C.IF,C.acw)
v(C.a5M,C.IF)
x(C.acw,C.alY)})()
A.bq(b.typeUniverse,JSON.parse('{"ZL":{"H":[],"e":[],"f":[]},"OJ":{"G":[],"e":[],"f":[]},"O6":{"H":[],"e":[],"f":[]},"ae9":{"a_":["OJ"]},"Rs":{"H":[],"e":[],"f":[]},"w7":{"fq":["t<c>"]},"aop":{"H":[],"e":[],"f":[]},"acx":{"H":[],"e":[],"f":[]},"Ks":{"G":[],"e":[],"f":[]},"zA":{"H":[],"e":[],"f":[]},"aoo":{"H":[],"e":[],"f":[]},"Rt":{"H":[],"e":[],"f":[]},"aeU":{"a_":["Ks"]},"IF":{"kT":[],"hb":[],"Hd":[],"lO":[]},"a5M":{"IF":["1","2","2","3","2","xW<1,2>"],"kT":[],"hb":[],"Hd":[],"lO":[],"IF.0":"1"}}'))
A.PZ(b.typeUniverse,JSON.parse('{"alY":5,"acw":6}'))
var y=(function rtii(){var x=A.A
return{D:x("cH"),E:x("cf"),V:x("r<d3>"),X:x("r<pF<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dC"),S:x("fq<@>"),F:x("+(c,aa)"),C:x("B6"),N:x("c"),q:x("dj"),z:x("@"),r:x("v"),B:x("IB?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cbf=new A.F("Powered by GIPHY",null,G.It,null,null,null,null,null,null,null)
D.ad4=new A.db(B.dQ,null,null,D.cbf,null)
D.afC=new A.O(B.x,null,null,null,B.id,null,B.aq)
D.KC=new C.aYL()
D.ah0=new C.aYM()
D.arG=new A.a3(0,0,0,24)
D.as5=new A.a3(12,10,14,10)
D.asz=new A.a3(16,16,16,12)
D.asB=new A.a3(16,16,16,24)
D.asC=new A.a3(16,16,16,8)
D.asE=new A.a3(16,2,16,8)
D.at6=new A.a3(20,18,20,24)
D.aua=new A.a3(8,12,8,12)
D.aC_=new A.aZ(57404,"HeroiconsSolid",null,!1)
D.aC7=new A.aZ(57436,"HeroiconsSolid",null,!1)
D.Pi=new A.ba(B.hC,18,B.bs,null,"Verificado",null)
D.aDw=new A.ba(B.fi,null,B.V,null,null,null)
D.aBP=new A.aZ(57347,"HeroiconsSolid",null,!1)
D.aDy=new A.ba(D.aBP,20,B.t,null,null,null)
D.aDE=new A.ba(B.nW,20,B.t,null,null,null)
D.aDL=new A.ba(B.jY,null,B.V,null,null,null)
D.aCP=new A.ba(B.vh,null,null,null,null,null)
D.aF0=new A.dG(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aCP,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bwT=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bz9=x([],A.A("r<daS>"))
D.bzd=x([],A.A("r<+(c,~())>"))
D.ie=x([],y.L)
D.aml=new A.Y(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.C)
D.an9=new A.Y(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.C)
D.aob=new A.Y(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.C)
D.amM=new A.Y(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.C)
D.bDy=x([D.aml,B.cU,D.an9,D.aob,D.amM],A.A("r<Y>"))
D.bP8=new A.jO("report",!0,Q.aaQ,null,A.A("jO<c>"))
D.bPg=new C.bp6(1,"under")
D.clJ=new C.acx(null)
D.bPk=new A.eV(null,0,0,null,null,null,D.clJ,null)
D.bXu=new A.bT(1/0,null,null,null)
D.bY5=new L.Bk(12,3,null)
D.bYt=new A.Bn(3,6,6,1,null)
D.caX=new A.F("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.bZq=new A.bH(D.caX,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.ccA=new A.F("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.bZv=new A.bH(D.ccA,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.c9I=new A.F("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.bZT=new A.bH(D.c9I,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.c80=new A.F("Stickers",null,B.a9,null,null,null,null,null,null,null)
D.caG=new A.F("Que mensagem queres denunciar?",null,B.fR,null,null,null,null,null,null,null)
D.cbH=new A.F("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.L,null,null,null,null,null,null,null)
D.cmG=new C.OJ(null)
D.cpk=new C.ZL(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0e","CO",()=>D.KC.ayk(0,C.dNq(),A.A("w7"),A.A("t<c>"),y.N))})()};
(a=>{a["KTNgBADmc4QUNWb9cWlPFQPIzQo="]=a.current})($__dart_deferred_initializers__);