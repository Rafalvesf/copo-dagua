((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,H,I,K,L,M,E,N,O,P,F,Q,G,R,C={
dXo(){var x,w=$.J_(),v=J.nU(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aF(B.l.hH(w.oh(256),16),2,"0")
return B.e.hD(v)},
aYd(d,e,f){var x=0,w=A.m(y.N),v,u,t,s,r,q
var $async$aYd=A.i(function(g,h){if(g===1)return A.j(h,w)
for(;;)switch(x){case 0:r=$.M()
q=r.b
q===$&&A.b()
q=q.gbe().e.a
u=(q==null?null:q.r).a
t=B.f.v(e,".")?B.e.ga7(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dXo()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.S("chat-attachments")
x=3
return A.d(q.yD(s,d,new A.ox("3600",!1,f)),$async$aYd)
case 3:r=r.b.ay
r===$&&A.b()
v=r.S("chat-attachments").tR(s)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$aYd,w)},
dtr(d){var x,w=B.e.ga7(d.split(".")).toLowerCase()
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
tm(d){var x=0,w=A.m(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$tm=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bx(null,new C.d1a(),!1,d,!0,!1,null,l),$async$tm)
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
return A.d(new A.m5().aEY(85,2048,B.fw),$async$tm)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.jw(),$async$tm)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fK(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aYd(t,s,C.dtr(s)),$async$tm)
case 12:v=new j.JC(f,r,s)
x=1
break
case 7:x=13
return A.d($.dyn().yi(D.bCF,null,null),$async$tm)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.jw(),$async$tm)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.T(y.q).f.a2(D.c3A)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.bM(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbAb(p))
if(B.f.fK(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aYd(t,l,C.dtr(l)),$async$tm)
case 15:v=new j.JC(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bx(null,new C.d1b(),!1,d,!0,!1,null,l),$async$tm)
case 16:n=f
v=n==null?null:new C.JC("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bx(null,new C.d1c(),!1,d,!0,!0,null,l),$async$tm)
case 17:m=f
v=m==null?null:new C.JC(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$tm,w)},
JC:function JC(d,e,f){this.a=d
this.b=e
this.c=f},
d1a:function d1a(){},
d1b:function d1b(){},
d1c:function d1c(){},
P3:function P3(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bMF:function bMF(d,e){this.a=d
this.b=e},
a_W:function a_W(d){this.a=d},
cJQ:function cJQ(d,e){this.a=d
this.b=e},
PJ:function PJ(d){this.a=d},
afU:function afU(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c2S:function c2S(d){this.a=d},
c2U:function c2U(d){this.a=d},
c2T:function c2T(d,e,f){this.a=d
this.b=e
this.c=f},
SJ:function SJ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b3d:function b3d(d,e){this.a=d
this.b=e},
b3a:function b3a(d){this.a=d},
b3c:function b3c(d){this.a=d},
b3b:function b3b(d){this.a=d},
b3e:function b3e(d){this.a=d},
dPn(d){return new C.wQ(d,A.P(y.N,y.F),new A.a8(A.lu(0,0),0,!1))},
dg1(d){var x,w=J.a6(d)
if(w.ga1(d))return null
x=w.dH(d,new C.d8q(),y.N).bk(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
wQ:function wQ(d,e,f){var _=this
_.x=d
_.y=null
_.z=e
_.Q=null
_.as=f
_.b=null},
bHE:function bHE(){},
bHF:function bHF(d){this.a=d},
bHC:function bHC(){},
bHD:function bHD(){},
bHG:function bHG(d,e){this.a=d
this.b=e},
bHH:function bHH(d){this.a=d},
bHB:function bHB(d){this.a=d},
bHK:function bHK(){},
bHL:function bHL(){},
bHI:function bHI(){},
bHJ:function bHJ(){},
d8q:function d8q(){},
a12(d,e,f,g,h){var x=0,w=A.m(y.H),v,u,t
var $async$a12=A.i(function(i,j){if(i===1)return A.j(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.T(y.q).f.a2(D.c42)
x=1
break}x=3
return A.d(A.bx(null,new C.d7E(A.cL(h,0,A.d8(12,"count",y.r),A.a7(h).c).bk(0)),!1,d,!0,!0,null,y.C),$async$a12)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(M.xm(d,e,f,u.c,u.d,g,t),$async$a12)
case 4:case 1:return A.k(v,w)}})
return A.l($async$a12,w)},
Cd:function Cd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d7E:function d7E(d){this.a=d},
d7D:function d7D(d,e){this.a=d
this.b=e},
dai(d,e,f,g,h,i,j,k,l){return new C.arj(g,d,k,h,i,e,j,l,f,null)},
arj:function arj(d,e,f,g,h,i,j,k,l,m){var _=this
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
b3q:function b3q(){},
b3n:function b3n(d){this.a=d},
b3p:function b3p(d){this.a=d},
b3o:function b3o(d){this.a=d},
cUi(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.af)
v=new A.aY(16,16)
u=d[x]
w.push(new A.b3(1,B.ad,A.t(t,A.u(A.a([A.f(u.a,t,1,B.M,t,t,B.bZ,t,t),B.an,A.f(u.b,t,t,t,t,t,B.bJ,B.a4,t)],s),B.r,t,B.h,B.i),B.m,t,t,new A.J(B.ab,t,t,new A.cb(v,v,v,v),t,t,B.y),t,t,t,D.aws,t,t,t),t))
B.e.n(r,w)}return A.y(r,B.r,t,B.h,B.i,0,t)},
anM(d,e,f){var x,w=null
if(f){x=A.fj(w,w,w,w,w,w,w,w,w,B.z,w,w,w,w,B.am,B.b4,w,w,B.cY,w)
x=new A.ao(A.fp(A.f(d,w,w,w,w,w,w,w,w),e,x),w)}else{x=A.c9(B.P,w,w,B.u,w,w,B.am,w,w,B.cY)
x=new A.ao(A.bF(A.f(d,w,w,w,w,w,w,w,w),e,x),w)}return A.ay(x,52,w)},
deN(d,e,f,g){var x=null,w=y.p,v=A.a([new A.cD(1,B.aQ,A.f(d,x,x,x,x,x,B.bZ,B.a4,x),x)],w)
if(g)B.e.n(v,A.a([B.cb,D.Rb],w))
v=A.a([new A.cm(d,76,e,!1,!0,x),B.av,A.y(v,B.r,x,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.an,A.f(f,x,x,x,x,x,B.G,B.a4,x)],w))
return A.bb(B.aj,A.a([new A.H(B.hE,A.bX(A.u(v,B.r,x,B.h,B.i),x,x),x),D.bTs],w),B.x,B.ao,x)},
cU_(d,e){var x,w,v=null,u=A.aE(d,B.dB,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.Y)
w.push(e[x])
B.e.n(s,w)}return A.bL(!0,new A.dY(new A.aP(0,1/0,0,u.a.b*0.9),A.dW(A.u(s,B.B,v,B.h,B.i),B.x,v,v,B.ar,v,B.aw),v),v,B.a5,!1)},
aeh:function aeh(d){this.a=d},
dj0(d){var x,w,v,u
for(x=new A.cn(d),w=y.V,x=new A.ab(x,x.gA(0),w.i("ab<X.E>")),w=w.i("X.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bH_[B.l.av(v,5)]},
dah(d,e,f,g,h,i,j){return new C.ari(d,i,f,e,g,j,h,null)},
Au:function Au(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ari:function ari(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b3g:function b3g(d,e){this.a=d
this.b=e},
b3h:function b3h(d,e){this.a=d
this.b=e},
b3j:function b3j(){},
b3i:function b3i(d){this.a=d},
b3f:function b3f(d,e){this.a=d
this.b=e},
SK:function SK(d,e){this.c=d
this.a=e},
LB:function LB(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agM:function agM(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
cdL:function cdL(d,e){this.a=d
this.b=e},
bsp:function bsp(d,e){this.a=d
this.b=e},
b1b:function b1b(){},
b1c:function b1c(){},
aoQ:function aoQ(){},
JI:function JI(){},
b3X:function b3X(d,e){this.a=d
this.b=e},
aeg:function aeg(){},
dmY(d,e,f,g,h,i,j,k){return new C.a7g(A.e0o(C.e1f(),i,j),d,g,h,e,A.aod(e),f,i.i("@<0>").b7(j).b7(k).i("a7g<1,2,3>"))},
bny(d,e,f,g,h,i,j,k,l,m){return new A.yN(d,h,f,j,k,g,e,i,l.i("@<0>").b7(m).i("yN<1,2>"))},
a7g:function a7g(d,e,f,g,h,i,j,k){var _=this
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
H=c[438]
I=c[491]
K=c[212]
L=c[296]
M=c[178]
E=c[260]
N=c[195]
O=c[194]
P=c[284]
F=c[252]
Q=c[179]
G=c[250]
R=c[490]
C=a.updateHolder(c[135],C)
D=c[264]
S=c[434]
T=c[453]
U=c[462]
C.JC.prototype={}
C.P3.prototype={
t(d){var x=null,w=A.V(18),v=A.V(18)
return A.fH(!1,w,!0,new A.H(B.fs,A.u(A.a([A.t(x,A.b_(this.c,$.aJ,x,x,26),B.m,x,x,new A.J(B.ab,x,x,v,x,x,B.y),x,58,x,x,x,x,58),B.av,A.f(this.d,x,x,x,x,x,B.hs,x,x)],y.p),B.r,x,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bMF(this,d),x,x,x,x,x,x,x)}}
C.a_W.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bA5[x]
v=new A.aY(14,14)
s.push(A.fH(!1,new A.cb(v,v,v,v),!0,new A.H(B.mw,A.a5j(w,B.jc,u,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cJQ(d,w),u,u,u,u,u,u,u))}return new A.H(D.auR,A.u(A.a([D.cdV,B.R,A.L5(1,s,4,8,8,u,B.et,!0)],t),B.A,u,B.h,B.I),u)}}
C.PJ.prototype={
R(){return new C.afU(new A.aK(B.ax,$.ac()),F.hf)}}
C.afU.prototype={
aa(){this.am()
this.RO("")},
p(){var x=this.d
x.U$=$.ac()
x.X$=0
this.a8()},
RO(d){return this.bnm(d)},
bnm(d){var x=0,w=A.m(y.H),v,u=this
var $async$RO=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u.m(new C.c2S(u))
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$RO,w)},
t(d){var x=this,w=null,v=A.aE(d,w,y.w).w,u=A.ct(w,B.ae,!1,w,!0,B.x,w,A.cw(),x.d,w,w,w,w,w,2,D.aHR,B.a3,!0,w,!0,w,!1,w,B.aF,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaY2(),w,!1,w,w,!1,w,!0,w,B.ar,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.aC,w,B.b2,w,B.u5,w,w),t=x.r
if(t!=null)t=A.bX(A.f(t,w,w,w,w,w,B.nv,B.a4,w),w,w)
else t=x.f?D.c26:O.bdi(D.c2v,new C.c2U(x),x.e.length,w,w,!1)
return A.ay(new A.H(D.auP,A.u(A.a([u,B.ag,A.S(t,1),B.av,D.aff],y.p),B.A,w,B.h,B.i),w),v.a.b*0.62,w)}}
C.SJ.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aE(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.aS(s.c,"asset:"))return A.a5j(B.f.b5(s.c,6),B.jc,120,r,120)
if(p==="image"||p==="gif")return A.cU(r,A.eN(A.V(16),new A.dY(new A.aP(0,q,0,320),A.fK(s.c,new C.b3b(q),B.b5,r,new C.b3c(q),r,r),r)),B.a3,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b3d(s,d),r,r,r,r,r,r,!1,B.aS)
p=A.V(16)
x=s.f
w=x?$.aJ:B.ab
v=A.V(16)
u=A.b_(R.Qy,x?B.u:$.aJ,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.f(t,r,2,B.M,r,r,A.aF(r,r,x?B.u:B.z,r,r,r,r,r,r,r,r,13,r,r,B.C,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fH(!1,p,!0,A.t(r,A.y(A.a([u,B.a7,new A.cD(1,B.aQ,t,r),B.b1,A.b_(B.rz,x?B.u:B.a_,r,r,18)],y.p),B.r,r,B.h,B.I,0,r),B.m,r,new A.aP(0,q,0,1/0),new A.J(w,r,r,v,r,r,B.y),r,r,r,D.auj,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b3e(s),r,r,r,r,r,r,r)}}
C.wQ.prototype={
cU(){var x=this,w=y.T,v=A.f3(x).E(A.cA($.b8(),new C.bHE(),y.D,w),w)
A.f3(x).Pc(new C.bHF(x))
if(v==null)return B.ae
w=$.M().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.Nh(0,"typing:"+x.x,B.zv).bF6(new C.bHG(x,v),"typing")
w.R1(0)
x.y=w
x.Q=A.qt(B.hC,new C.bHH(x))
return B.ae},
amX(){var x,w=this,v=w.z
v.ew(v,new C.bHB(new A.a8(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c1(v,v.r,v.e,A.v(v).i("c1<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aZ(w.ga3(0))||!B.e.dS(x,J.dDj(w.ga3(0))))w.sa3(0,x)},
afb(d){var x,w=this,v=w.y,u=A.f3(w).Y(0,$.b8(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.a8(Date.now(),0,!1)
if(x.cp(w.as).a<2e6)return
w.as=x
v.agQ(0,"typing",A.U(["id",t,"name",d],y.N,y.z),B.Iu).cR(new C.bHK(),new C.bHL(),y.H)},
cN(d){var x=this.y,w=A.f3(this).Y(0,$.b8(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.a8(A.lu(0,0),0,!1)
x.agQ(0,"typing",A.U(["id",v,"stop",!0],y.N,y.z),B.Iu).cR(new C.bHI(),new C.bHJ(),y.H)}}
C.Cd.prototype={}
C.arj.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cm(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.cD(1,B.aQ,A.f(s.c,r,1,B.M,r,r,B.Q,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.cb,D.Rb],x))
w=A.a([A.y(w,B.r,r,B.h,B.i,0,r)],x)
v=s.y
if(v!=null){u=A.V(999)
w.push(new A.H(B.vZ,A.t(r,A.f(v,r,1,r,r,r,B.jN,r,r),B.m,r,r,new A.J(B.e5,r,r,u,r,r,B.y),r,r,r,B.lb,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.f(v,r,1,B.M,r,r,A.aF(r,r,B.a_,r,r,r,r,r,r,r,r,13,r,r,B.ba,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.y(A.a([q,B.a0,A.S(A.u(w,B.A,r,B.h,B.I),1)],x),B.r,r,B.h,B.i,0,r)
q=A.aE(d,B.aI,y.w).w
w=new C.b3q().$3(B.ie,"Voltar",new C.b3n(d))
v=s.r
w=A.a([w,B.a0,A.S(v==null?t:A.ap(t,v,r),1)],x)
B.e.n(w,A.a([B.a0,A.Ly(A.t(B.E,T.R6,B.m,r,r,r,r,44,r,r,r,r,44),r,new C.b3o(s),new C.b3p(s),r,D.bTp,"Mais op\xe7\xf5es",y.N)],x))
return A.t(r,A.u(A.a([A.y(w,B.r,r,B.h,B.i,0,r)],x),B.B,r,B.h,B.I),B.m,r,r,B.i2,r,r,r,new A.Y(20,q.r.b+20,20,14),r,r,r)}}
C.aeh.prototype={
t(d){return B.ac}}
C.Au.prototype={
t(d){var x=null,w=A.aE(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.z:B.u,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.H(E.OX,A.f(v,x,x,x,x,x,A.aF(x,x,C.dj0(v),x,x,x,x,x,x,x,x,12,x,x,B.C,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.f(this.c,x,x,x,x,x,A.aF(x,x,s?B.u:B.z,x,x,x,x,x,x,x,x,15,x,x,B.bl,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.dY(new A.aP(0,w.a.a*0.78,0,1/0),A.t(x,A.u(o,B.A,x,B.h,B.I),B.m,x,x,new A.J(r,x,x,new A.cb(G.zn,G.zn,new A.aY(q,q),new A.aY(p,p)),x,x,B.y),x,x,x,new A.Y(14,t,14,10),x,x,x),x)}}
C.ari.prototype={
akF(d){if(!Q.HN(this.c.a.a)){d.T(y.q).f.a2(D.c3u)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.ap(A.t(B.E,I.Fo,B.m,t,t,B.iC,t,44,t,t,t,t,44),u.e,t),B.a7],s))
x=A.V(24)
w=A.aO(B.z,B.K,1.5)
r.push(A.S(A.t(B.bb,A.ct(t,B.ae,!1,t,!0,B.x,t,A.cw(),u.c,t,t,t,t,t,2,A.iY(t,B.aK,t,B.a5,t,t,t,t,!0,B.aK,t,t,t,t,t,t,!1,t,t,t,t,B.aK,t,t,t,t,t,t,t,t,B.lT,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a3,!0,t,!0,t,!1,t,B.aF,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b3g(u,d),t,!1,t,t,!1,t,!0,t,B.ar,t,t,t,t,t,t,t,t,t,t,t,B.dw,!0,B.aC,t,B.b2,t,B.abH,t,t),B.m,t,t,new A.J(B.u,t,w,x,t,t,B.y),t,48,t,B.ch,t,t,t),1))
r.push(B.a7)
r.push(A.bf(t,!0,t,A.ap(A.t(B.E,D.aGc,B.m,t,t,B.iC,t,44,t,t,t,t,44),new C.b3h(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a9,t))
v=A.y(r,B.r,t,B.h,B.i,0,t)
r=A.a([new A.eG(0,B.cH,B.z.cl(0.12),B.jB,24)],y.E)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.ay(A.FD(B.x,new C.b3i(u),w,t,B.h4,B.bB,new C.b3j()),34,t),B.ag],s))
x.push(v)
return A.t(t,A.bL(!0,new A.H(B.fP,A.u(x,B.B,t,B.h,B.I),t),t,D.atL,!1),B.m,t,t,new A.J(B.u,t,t,B.nR,r,t,B.y),t,t,t,t,t,t,t)}}
C.SK.prototype={
t(d){var x=null,w=this.c
return A.Jd(B.fh,w==null?F.aaq:new A.H(D.auU,A.bX(A.f(w,x,x,x,x,x,B.lW,x,x),x,x),x),B.x,B.c1,B.aO,x)}}
C.LB.prototype={
R(){return new C.agM()}}
C.agM.prototype={
aa(){var x,w=this
w.am()
x=w.a
w.e=x.d
x.c.ah(0,w.ga3d())},
bh(d){var x,w,v=this
v.bz(d)
x=d.c
if(x!==v.a.c){w=v.ga3d()
x.a0(0,w)
v.a.c.ah(0,w)}if(!v.d)v.e=v.a.d},
p(){this.a.c.a0(0,this.ga3d())
this.a8()},
aY6(){var x,w=this,v=w.a.c.f
if(v.length===0)return
v=B.e.gcu(v).at
v.toString
x=v>300
if(x!==w.d)w.m(new C.cdL(w,x))},
bbd(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aE(x,null,y.w).w
w=this.a
if(x.ax)w.c.fp(0)
else w.c.hw(0,B.dO,U.DK)},
t(d){var x,w,v,u=this,t=null,s=B.l.a5(u.a.d-u.e,0,99),r=y.p,q=A.a([A.h7(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.t(B.E,D.aG7,B.m,t,t,D.aih,t,44,t,t,t,t,44)],r)
if(x){x=A.V(10)
v=A.aO(B.z,B.K,2)
r.push(A.bu(t,A.t(B.E,A.f(""+s,t,t,t,t,t,B.hs,t,t),B.m,t,B.md,new A.J(B.u,t,v,x,t,t,B.y),t,20,t,P.Eb,t,t,t),t,t,t,-6,-6,t))}q.push(A.bu(16,A.bf(t,!0,t,A.ap(A.bb(B.aj,r,B.m,B.ao,t),u.gbbc(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a9,t),t,t,t,20,t,t))}return A.bb(B.aj,q,B.x,B.ao,t)}}
C.bsp.prototype={
J(){return"PopupMenuPosition."+this.b}}
C.b1b.prototype={
$1(d){return A.m8(d,null,!0,null,null,y.S,y.z)},
gZ0(d){return D.ajg},
aBs(d,e,f,g,h){return this.gZ0(this).$3$1(e,f,g,h)}}
C.b1c.prototype={
$3$1(d,e,f,g){return C.dmY(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.aoQ.prototype={}
C.JI.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b3X(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.aeg.prototype={}
C.a7g.prototype={}
var z=a.updateTypes(["~()","a_W(L)","PJ(L)","F<~>(c)","r<c>()","wQ(c)","yN<0^,1^>(0^(){$allTransitiveDependencies!D<hi>?,argument!R?,dependencies!D<hi>?,from!l5?,isAutoDispose!B,name!c?,retry!bA?(w,R)?})<fo<1^>,R?>"])
C.d1a.prototype={
$1(d){var x=null,w=y.p
return new A.H(D.avp,A.u(A.a([A.y(A.a([new C.P3(B.iP,"Foto","photo",x),new C.P3(D.aEz,"Ficheiro","file",x),new C.P3(L.km,"Sticker","sticker",x),new C.P3(D.aEs,"GIF","gif",x)],w),B.r,x,B.a2G,B.i,0,x)],w),B.r,x,B.h,B.I),x)},
$S:41}
C.d1b.prototype={
$1(d){return D.cxq},
$S:z+1}
C.d1c.prototype={
$1(d){return D.cuG},
$S:z+2}
C.bMF.prototype={
$0(){return A.ag(this.b,!1).ad(this.a.e)},
$S:0}
C.cJQ.prototype={
$0(){return A.ag(this.a,!1).ad(this.b)},
$S:0}
C.c2S.prototype={
$0(){return this.a.r="A pesquisa de GIFs ainda n\xe3o est\xe1 configurada."},
$S:0}
C.c2U.prototype={
$2(d,e){var x=null,w=this.a
return A.fH(!1,x,!0,A.eN(A.V(10),A.fK(w.e[e].a,x,B.b5,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c2T(w,d,e),x,x,x,x,x,x,x)},
$S:1326}
C.c2T.prototype={
$0(){return A.ag(this.b,!1).ad(this.a.e[this.c].b)},
$S:0}
C.b3d.prototype={
$0(){var x=y.H
return A.ag(this.b,!1).ev(A.nj(new C.b3a(this.a),null,x),x)},
$S:0}
C.b3a.prototype={
$1(d){var x=null
return A.iK(A.da0(B.at,x,B.u,x),B.at,A.bX(K.dbk(B.a5,A.kI(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1327}
C.b3c.prototype={
$3(d,e,f){return f==null?e:A.zc(0,180,0,this.a)},
$C:"$3",
$R:3,
$S:1328}
C.b3b.prototype={
$3(d,e,f){var x=null
return A.t(x,D.aGo,B.m,B.ab,x,x,x,120,x,x,x,x,this.a)},
$S:45}
C.b3e.prototype={
$0(){return A.ml(A.dS(this.a.c,0,null),B.hc,null)},
$S:0}
C.bHE.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bHF.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aA(0)
x=w.y
w.y=null
if(x!=null){w=$.M().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yq(x).cR(new C.bHC(),new C.bHD(),y.H)}},
$S:0}
C.bHC.prototype={
$1(d){},
$S:101}
C.bHD.prototype={
$1(d){},
$S:14}
C.bHG.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.f_(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.x(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.x(t.h(0,"name"))
x=u==null?null:B.f.C(u)
u=this.a
w=u.z
if(J.p(t.h(0,"stop"),!0))w.L(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.k(0,s,new A.Q(v,new A.a8(Date.now(),0,!1).cr(5e6)))}u.amX()},
$S:360}
C.bHH.prototype={
$1(d){return this.a.amX()},
$S:57}
C.bHB.prototype={
$2(d,e){return e.b.ep(this.a)},
$S:1329}
C.bHK.prototype={
$1(d){},
$S:264}
C.bHL.prototype={
$1(d){},
$S:14}
C.bHI.prototype={
$1(d){},
$S:264}
C.bHJ.prototype={
$1(d){},
$S:14}
C.d8q.prototype={
$1(d){return B.e.gI(d.split(" "))},
$S:22}
C.d7E.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.G)(x),++v){u=x[v]
t=B.f.C(u.b)
t=A.f(t.length===0?"Anexo":t,r,2,B.M,r,r,B.K8,r,r)
s=u.d
s=s==null?r:A.f(s,r,r,r,r,r,r,r,r)
p.push(A.jW(!1,B.a5,r,r,!0,r,r,r,!0,r,D.aG6,r,r,r,r,new C.d7D(d,u),!1,r,r,r,r,r,s,r,t,r,E.R0,r))}return A.bL(!0,new A.H(D.auS,A.u(A.a([D.ch7,B.ak,D.cij,B.O,new A.cD(1,B.aQ,A.d3(p,r,r,r,!1,!0),r)],q),B.A,r,B.h,B.I),r),r,B.a5,!0)},
$S:27}
C.d7D.prototype={
$0(){return A.ag(this.a,!1).ad(this.b)},
$S:0}
C.b3q.prototype={
$3(d,e,f){var x=null
return A.lL(A.ap(A.t(B.E,d,B.m,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1330}
C.b3n.prototype={
$0(){return A.hT(this.a,!1)},
$S:0}
C.b3p.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.G)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b3o.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.G)(x),++u){t=x[u].a
r.push(A.bso(A.f(t,s,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bTh)
return r},
$S:89}
C.b3g.prototype={
$1(d){return this.a.akF(this.b)},
$S:3}
C.b3h.prototype={
$0(){return this.a.akF(this.b)},
$S:0}
C.b3j.prototype={
$2(d,e){return B.a7},
$S:84}
C.b3i.prototype={
$2(d,e){var x=null,w=this.a,v=A.V(17),u=A.aO(B.z,B.K,1.5)
return A.ap(A.t(B.E,A.f(w.w[e],x,x,x,x,x,B.cZ,x,x),B.m,x,x,new A.J(B.u,x,u,v,x,x,B.y),x,34,x,B.c9,x,x,x),new C.b3f(w,e),x)},
$S:142}
C.b3f.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.cdL.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b3X.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("JI.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.afU.prototype,"gaY2","RO",3)
w(C,"e2g","dPn",5)
v(C.wQ.prototype,"gi6","cU",4)
var t
v(t=C.agM.prototype,"ga3d","aY6",0)
v(t,"gbbc","bbd",0)
u(C,"e1f",1,function(){return{$allTransitiveDependencies:B.d2,argument:B.d2,dependencies:B.d2,from:B.d2,isAutoDispose:B.d2,name:B.d2,retry:B.d2}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bny",function(d,e,f,g,h,i,j,k){return C.bny(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bny(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bny(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.R,[C.JC,C.Cd,C.b1b,C.b1c,C.aoQ])
w(A.bo,[C.d1a,C.d1b,C.d1c,C.b3a,C.b3c,C.b3b,C.bHE,C.bHC,C.bHD,C.bHG,C.bHH,C.bHK,C.bHL,C.bHI,C.bHJ,C.d8q,C.d7E,C.b3q,C.b3p,C.b3o,C.b3g])
w(A.C,[C.P3,C.a_W,C.SJ,C.arj,C.aeh,C.Au,C.ari,C.SK])
w(A.bN,[C.bMF,C.cJQ,C.c2S,C.c2T,C.b3d,C.b3e,C.bHF,C.d7D,C.b3n,C.b3h,C.b3f,C.cdL,C.b3X])
w(A.I,[C.PJ,C.LB])
w(A.a_,[C.afU,C.agM])
w(A.cf,[C.c2U,C.bHB,C.b3j,C.b3i])
v(C.wQ,A.fo)
v(C.bsp,A.f9)
v(C.aeg,A.l5)
v(C.JI,C.aeg)
v(C.a7g,C.JI)
x(C.aeg,C.aoQ)})()
A.bp(b.typeUniverse,JSON.parse('{"a_W":{"C":[],"e":[]},"PJ":{"I":[],"e":[]},"P3":{"C":[],"e":[]},"afU":{"a_":["PJ"]},"SJ":{"C":[],"e":[]},"wQ":{"fo":["r<c>"]},"arj":{"C":[],"e":[]},"aeh":{"C":[],"e":[]},"LB":{"I":[],"e":[]},"Au":{"C":[],"e":[]},"ari":{"C":[],"e":[]},"SK":{"C":[],"e":[]},"agM":{"a_":["LB"]},"JI":{"l5":[],"hi":[],"Ib":[],"ma":[]},"a7g":{"JI":["1","2","2","3","2","yN<1,2>"],"l5":[],"hi":[],"Ib":[],"ma":[],"JI.0":"1"}}'))
A.a0b(b.typeUniverse,JSON.parse('{"aoQ":5,"aeg":6}'))
var y=(function rtii(){var x=A.A
return{D:x("cG"),V:x("cn"),E:x("o<eG>"),X:x("o<qc<c>>"),s:x("o<c>"),p:x("o<e>"),f:x("a4<@,@>"),w:x("dr"),S:x("fo<@>"),F:x("+(c,a8)"),C:x("Cd"),N:x("c"),q:x("de"),z:x("@"),r:x("w"),B:x("JC?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.chI=new A.z("Powered by GIPHY",null,H.K6,null,null,null,null,null,null,null)
D.aff=new A.cT(B.e2,null,null,D.chI,null)
D.aih=new A.J(B.z,null,null,null,B.fx,null,B.as)
D.Ms=new C.b1b()
D.ajg=new C.b1c()
D.atL=new A.Y(0,0,0,24)
D.auj=new A.Y(12,10,14,10)
D.auP=new A.Y(16,16,16,12)
D.auR=new A.Y(16,16,16,24)
D.auS=new A.Y(16,16,16,8)
D.auU=new A.Y(16,2,16,8)
D.avp=new A.Y(20,18,20,24)
D.aws=new A.Y(8,12,8,12)
D.aEs=new A.b1(57404,"HeroiconsSolid",null,!1)
D.aEz=new A.b1(57436,"HeroiconsSolid",null,!1)
D.aG6=new A.aU(B.ft,null,B.a_,null,null,null)
D.aEi=new A.b1(57347,"HeroiconsSolid",null,!1)
D.aG7=new A.aU(D.aEi,20,B.u,null,null,null)
D.aGc=new A.aU(B.mI,20,B.u,null,null,null)
D.aGo=new A.aU(B.iP,null,B.a_,null,null,null)
D.Rb=new A.aU(B.ic,18,B.P,null,"Verificado",null)
D.aF8=new A.aU(B.wA,null,null,null,null,null)
D.aHR=new A.dE(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aF8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bA5=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bCF=x([],A.A("o<dqg>"))
D.bCL=x([],A.A("o<+(c,~())>"))
D.aoJ=new A.a5(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.J)
D.apq=new A.a5(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.J)
D.aqk=new A.a5(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.J)
D.ap5=new A.a5(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.J)
D.bH_=x([D.aoJ,B.e7,D.apq,D.aqk,D.ap5],A.A("o<a5>"))
D.bTh=new A.jY("report",!0,S.acP,null,A.A("jY<c>"))
D.bTp=new C.bsp(1,"under")
D.ctI=new C.aeh(null)
D.bTs=new A.ee(null,0,0,null,null,null,D.ctI,null)
D.c26=new N.Ct(12,3,null)
D.c2v=new A.Cw(3,6,6,1,null)
D.chp=new A.z("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.c3u=new A.bK(D.chp,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.x,null)
D.cjs=new A.z("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.c3A=new A.bK(D.cjs,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.x,null)
D.cg_=new A.z("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.c42=new A.bK(D.cg_,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.x,null)
D.cdV=new A.z("Stickers",null,B.Q,null,null,null,null,null,null,null)
D.ch7=new A.z("Que mensagem queres denunciar?",null,B.hr,null,null,null,null,null,null,null)
D.cij=new A.z("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.G,null,null,null,null,null,null,null)
D.cuG=new C.PJ(null)
D.cxq=new C.a_W(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"ego","DW",()=>D.Ms.aBs(0,C.e2g(),A.A("wQ"),A.A("r<c>"),y.N))})()};
(a=>{a["WdhPg5NQd0bujVAE0NGkhKQqg3A="]=a.current})($__dart_deferred_initializers__);