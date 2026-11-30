((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,E,K,L,M,N,O,C={
dIi(){var x,w=$.I0(),v=J.nQ(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aO(B.j.hD(w.pD(256),16),2,"0")
return B.e.hz(v)},
aVe(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aVe=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.P()
q=r.b
q===$&&A.b()
q=q.gbt().e.a
u=(q==null?null:q.r).a
t=B.f.u(e,".")?B.e.ga5(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dIi()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.R("chat-attachments")
x=3
return A.d(q.yf(s,d,new A.qB("3600",!1,f)),$async$aVe)
case 3:r=r.b.ay
r===$&&A.b()
v=r.R("chat-attachments").Ci(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aVe,w)},
dee(d){var x,w=B.e.ga5(d.split(".")).toLowerCase()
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
rF(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$rF=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bP(null,new C.cNO(),!1,d,!0,!1,null,l),$async$rF)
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
return A.d(new A.mX().aBC(85,2048,B.fD),$async$rF)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.kg(),$async$rF)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fb(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aVe(t,s,C.dee(s)),$async$rF)
case 12:v=new j.IC(f,r,s)
x=1
break
case 7:x=13
return A.d($.diL().xV(D.byV,null,null),$async$rF)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.kg(),$async$rF)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a4(D.bYX)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.c9(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbtA(p))
if(B.f.fb(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aVe(t,l,C.dee(l)),$async$rF)
case 15:v=new j.IC(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bP(null,new C.cNP(),!1,d,!0,!1,null,l),$async$rF)
case 16:n=f
v=n==null?null:new C.IC("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bP(null,new C.cNQ(),!1,d,!0,!0,null,l),$async$rF)
case 17:m=f
v=m==null?null:new C.IC(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rF,w)},
IC:function IC(d,e,f){this.a=d
this.b=e
this.c=f},
cNO:function cNO(){},
cNP:function cNP(){},
cNQ:function cNQ(){},
Ob:function Ob(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bKv:function bKv(d,e){this.a=d
this.b=e},
ZL:function ZL(d){this.a=d},
cyZ:function cyZ(d,e){this.a=d
this.b=e},
OP:function OP(d){this.a=d},
aeb:function aeb(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c_D:function c_D(d){this.a=d},
c_E:function c_E(d,e){this.a=d
this.b=e},
c_F:function c_F(d){this.a=d},
c_G:function c_G(d){this.a=d},
c_I:function c_I(d){this.a=d},
c_H:function c_H(d,e,f){this.a=d
this.b=e
this.c=f},
Rv:function Rv(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b_Z:function b_Z(d,e){this.a=d
this.b=e},
b_W:function b_W(d){this.a=d},
b_Y:function b_Y(d){this.a=d},
b_X:function b_X(d){this.a=d},
b0_:function b0_(d){this.a=d},
dAo(d){return new C.w8(d,A.E(y.N,y.F),new A.ab(A.jl(0,0),0,!1))},
d0F(d){var x,w=J.a6(d)
if(w.gY(d))return null
x=w.dq(d,new C.cUe(),y.N).bs(0)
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
bF7:function bF7(){},
bF8:function bF8(d){this.a=d},
bF5:function bF5(){},
bF6:function bF6(){},
bF9:function bF9(d,e){this.a=d
this.b=e},
bFa:function bFa(d){this.a=d},
bF4:function bF4(d){this.a=d},
bFd:function bFd(){},
bFe:function bFe(){},
bFb:function bFb(){},
bFc:function bFc(){},
cUe:function cUe(){},
a_L(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a_L=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a4(D.bZk)
x=1
break}x=3
return A.d(A.bP(null,new C.cTy(A.dh(h,0,A.eq(12,"count",y.r),A.a8(h).c).bs(0)),!1,d,!0,!0,null,y.C),$async$a_L)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(I.wA(d,e,f,u.c,u.d,g,t),$async$a_L)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a_L,w)},
B7:function B7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cTy:function cTy(d){this.a=d},
cTx:function cTx(d,e){this.a=d
this.b=e},
cW9(d,e,f,g,h,i,j,k,l){return new C.aot(g,d,k,h,i,e,j,l,f,null)},
aot:function aot(d,e,f,g,h,i,j,k,l,m){var _=this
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
b0b:function b0b(){},
b08:function b08(d){this.a=d},
b0a:function b0a(d){this.a=d},
b09:function b09(d){this.a=d},
cH_(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.ac)
v=new A.ba(16,16)
u=d[x]
w.push(new A.bK(1,B.au,A.z(t,A.x(A.a([A.h(u.a,1,B.a1,t,t,B.ce,t,t),B.aS,A.h(u.b,t,t,t,t,B.bl,B.a3,t)],s),B.u,B.h,B.l),B.r,t,t,new A.Q(B.ap,t,t,new A.cI(v,v,v,v),t,t,B.z),t,t,t,D.au8,t,t,t),t))
B.e.n(r,w)}return A.L(r,B.u,B.h,B.l,0,t)},
al8(d,e,f){var x,w=null
if(f){x=A.fY(w,w,w,w,w,w,w,w,w,B.x,w,w,w,w,B.aa,B.bi,w,w,B.de,w)
x=new A.am(A.ht(A.h(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.cd(B.x,w,w,B.t,w,w,B.aa,w,w,B.de)
x=new A.am(A.bE(A.h(d,w,w,w,w,w,w,w),e,x),w)}return A.aG(x,52,w)},
d_C(d,e,f,g){var x=null,w=y.p,v=A.a([new A.da(1,B.bc,A.h(d,x,x,x,x,B.ce,B.a3,x),x)],w)
if(g)B.e.n(v,A.a([B.dM,D.Pl],w))
v=A.a([new A.ci(d,76,e,!1,!0,x),B.aA,A.L(v,B.u,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aS,A.h(f,x,x,x,x,B.L,B.a3,x)],w))
return new A.bx(B.av,x,B.aB,B.y,A.a([new A.S(B.iO,A.bY(A.x(v,B.u,B.h,B.l),x,x),x),D.bP4],w),x)},
cGH(d,e){var x,w,v=null,u=A.aS(d,B.dD,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a_)
w.push(e[x])
B.e.n(s,w)}return A.bF(!0,new A.dX(new A.aP(0,1/0,0,u.a.b*0.9),A.dT(A.x(s,B.E,B.h,B.l),B.y,v,B.ak,v,B.at),v),v,B.Y,!1)},
acz:function acz(d){this.a=d},
d3A(d){var x,w,v,u
for(x=new A.cf(d),w=y.E,x=new A.aj(x,x.gA(0),w.i("aj<V.E>")),w=w.i("V.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bDg[B.j.aD(v,5)]},
cW8(d,e,f,g,h,i,j){return new C.aos(d,i,f,e,g,j,h,null)},
zB:function zB(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aos:function aos(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b01:function b01(d,e){this.a=d
this.b=e},
b02:function b02(d,e){this.a=d
this.b=e},
b04:function b04(){},
b03:function b03(d){this.a=d},
b00:function b00(d,e){this.a=d
this.b=e},
Rw:function Rw(d,e){this.c=d
this.a=e},
Ku:function Ku(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aeW:function aeW(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
c8J:function c8J(d,e){this.a=d
this.b=e},
bp4:function bp4(d,e){this.a=d
this.b=e},
aYQ:function aYQ(){},
aYR:function aYR(){},
am_:function am_(){},
IG:function IG(){},
b0H:function b0H(d,e){this.a=d
this.b=e},
acy:function acy(){},
d7r(d,e,f,g,h,i,j,k){return new C.a5L(A.dM4(C.dMM(),i,j),d,g,h,e,A.alw(e),f,i.i("@<0>").b8(j).b8(k).i("a5L<1,2,3>"))},
bjX(d,e,f,g,h,i,j,k,l,m){return new A.xZ(d,h,f,j,k,g,e,i,l.i("@<0>").b8(m).i("xZ<1,2>"))},
a5L:function a5L(d,e,f,g,h,i,j,k){var _=this
_.as=d
_.at=e
_.b=f
_.c=g
_.d=h
_.e=i
_.f=j
_.$ti=k}},D,P,Q,F,R
J=c[1]
A=c[0]
B=c[2]
G=c[388]
H=c[179]
I=c[155]
E=c[237]
K=c[170]
L=c[168]
M=c[270]
N=c[156]
O=c[436]
C=a.updateHolder(c[122],C)
D=c[231]
P=c[386]
Q=c[398]
F=c[229]
R=c[406]
C.IC.prototype={
gar(d){return this.c}}
C.Ob.prototype={
t(d){var x=null,w=A.a2(18),v=A.a2(18)
return A.f_(!1,w,!0,new A.S(B.hD,A.x(A.a([A.z(x,A.b_(this.c,$.ay,x,x,26),B.r,x,x,new A.Q(B.ap,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aA,A.h(this.d,x,x,x,x,B.jp,x,x)],y.p),B.u,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bKv(this,d),x,x,x,x,x,x,x)}}
C.ZL.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bwF[x]
v=new A.ba(14,14)
s.push(A.f_(!1,new A.cI(v,v,v,v),!0,new A.S(B.q8,A.asT(w,B.jE,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cyZ(d,w),u,u,u,u,u,u,u))}return new A.S(D.asB,A.x(A.a([D.c7p,B.S,A.SX(1,s,4,8,8,u,B.dX,!0)],t),B.G,B.h,B.I),u)}}
C.OP.prototype={
P(){return new C.aeb(new A.aI(B.an,$.aa()),D.ii)}}
C.aeb.prototype={
ae(){this.aq()
this.HV("")},
m(){var x=this.d
x.a_$=$.aa()
x.X$=0
this.a7()},
HV(d){return this.bhf(d)},
bhf(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$HV=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c_D(s))
v=3
m=B.f.B(d)
l=m.length===0
r=l?"trending":"search"
k=A.p(r)
q=A.E(y.N,y.z)
J.b5(q,"api_key","hesiTgROn0yX7ND3qxoBYcYGpMAouZKa")
J.b5(q,"limit","24")
J.b5(q,"rating","pg")
l=!l
if(l)J.b5(q,"q",m)
if(l)J.b5(q,"lang","pt")
p=A.ajI("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aVH(p,null),$async$HV)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bo.j8(0,A.ji(A.jf(q.e)).bI(0,q.w),null)),"data"))
s.p(new C.c_E(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c_F(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c_G(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$HV,w)},
t(d){var x=this,w=null,v=A.aS(d,w,y.w).w,u=A.cs(w,B.a8,!1,w,!0,B.y,w,A.cv(),x.d,w,w,w,w,w,2,D.aF1,B.a0,!0,w,!0,w,!1,w,B.aC,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaTM(),w,!1,w,w,!1,w,!0,w,B.ak,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.ax,w,B.b2,w,B.rZ,w,w),t=x.r
if(t!=null)t=A.bY(A.h(t,w,w,w,w,B.mu,B.a3,w),w,w)
else t=x.f?D.bXx:L.ba4(D.bXV,new C.c_I(x),x.e.length,w,w,!1)
return A.aG(new A.S(D.asz,A.x(A.a([u,B.ad,A.a5(t,1),B.aA,D.ad7],y.p),B.G,B.h,B.l),w),v.a.b*0.62,w)}}
C.Rv.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aS(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b1(s.c,"asset:"))return A.asT(B.f.bC(s.c,6),B.jE,120,120)
if(p==="image"||p==="gif")return A.d4(r,A.hW(A.a2(16),new A.dX(new A.aP(0,q,0,320),A.j0(s.c,new C.b_X(q),B.bq,r,new C.b_Y(q),r,r),r),B.bh),B.a0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b_Z(s,d),r,r,r,r,r,r,!1,B.aZ)
p=A.a2(16)
x=s.f
w=x?$.ay:B.ap
v=A.a2(16)
u=A.b_(O.OT,x?B.t:$.ay,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.h(t,2,B.a1,r,r,A.aH(r,r,x?B.t:B.x,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.f_(!1,p,!0,A.z(r,A.L(A.a([u,B.ab,new A.da(1,B.bc,t,r),B.bf,A.b_(B.vl,x?B.t:B.X,r,r,18)],y.p),B.u,B.h,B.I,0,r),B.r,r,new A.aP(0,q,0,1/0),new A.Q(w,r,r,v,r,r,B.z),r,r,r,D.as4,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b0_(s),r,r,r,r,r,r,r)},
gar(d){return this.e}}
C.w8.prototype={
d0(){var x=this,w=y.T,v=A.eT(x).G(A.cB($.bc(),new C.bF7(),y.D,w),w)
A.eT(x).NQ(new C.bF8(x))
if(v==null)return B.a8
w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.M_(0,"typing:"+x.x,B.yn).byr(new C.bF9(x,v),"typing")
w.PJ(0)
x.y=w
x.Q=A.ro(B.hz,new C.bFa(x))
return B.a8},
akq(){var x,w=this,v=w.z
v.ef(v,new C.bF4(new A.ab(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c5(v,v.r,v.e,A.u(v).i("c5<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aT(w.gZ(0))||!B.e.e4(x,J.do_(w.gZ(0))))w.sZ(0,x)},
acM(d){var x,w=this,v=w.y,u=A.eT(w).a1(0,$.bc(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.ab(Date.now(),0,!1)
if(x.cd(w.as).a<2e6)return
w.as=x
v.aes(0,"typing",A.R(["id",t,"name",d],y.N,y.z),B.GU).cG(new C.bFd(),new C.bFe(),y.H)},
cZ(d){var x=this.y,w=A.eT(this).a1(0,$.bc(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.ab(A.jl(0,0),0,!1)
x.aes(0,"typing",A.R(["id",v,"stop",!0],y.N,y.z),B.GU).cG(new C.bFb(),new C.bFc(),y.H)}}
C.B7.prototype={}
C.aot.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.ci(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.da(1,B.bc,A.h(s.c,1,B.a1,r,r,B.a6,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.dM,D.Pl],x))
w=A.a([A.L(w,B.u,B.h,B.l,0,r)],x)
v=s.y
if(v!=null){u=A.a2(999)
w.push(new A.S(B.uT,A.z(r,A.h(v,1,r,r,r,B.jo,r,r),B.r,r,r,new A.Q(B.d5,r,r,u,r,r,B.z),r,r,r,B.CY,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.h(v,1,B.a1,r,r,A.aH(r,r,B.X,r,r,r,r,r,r,r,r,13,r,r,B.b1,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.L(A.a([q,B.aj,A.a5(A.x(w,B.G,B.h,B.I),1)],x),B.u,B.h,B.l,0,r)
q=A.a([new A.d3(0,B.bn,B.x.c3(0.06),B.Gk,14)],y.V)
w=A.aS(d,B.b3,y.w).w
v=new C.b0b().$3(B.E7,"Voltar",new C.b08(d))
u=s.r
v=A.a([v,B.aj,A.a5(u==null?t:A.aO(t,u,r),1)],x)
B.e.n(v,A.a([B.aj,A.Et(A.z(B.J,Q.E8,B.r,r,r,B.c9,r,44,r,r,r,r,44),r,new C.b09(s),new C.b0a(s),r,D.bP0,"Mais op\xe7\xf5es",y.N)],x))
return A.z(r,A.x(A.a([A.L(v,B.u,B.h,B.l,0,r)],x),B.E,B.h,B.I),B.r,r,r,new A.Q(B.t,r,r,B.tJ,q,r,B.z),r,r,r,new A.a3(20,w.r.b+20,20,14),r,r,r)},
gar(d){return this.c}}
C.acz.prototype={
t(d){return B.a9}}
C.zB.prototype={
t(d){var x=null,w=A.aS(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.x:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.S(E.N6,A.h(v,x,x,x,x,A.aH(x,x,C.d3A(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.h(this.c,x,x,x,x,A.aH(x,x,s?B.t:B.x,x,x,x,x,x,x,x,x,15,x,x,B.bm,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.dX(new A.aP(0,w.a.a*0.78,0,1/0),A.z(x,A.x(o,B.G,B.h,B.I),B.r,x,x,new A.Q(r,x,x,new A.cI(F.yg,F.yg,new A.ba(q,q),new A.ba(p,p)),x,x,B.z),x,x,x,new A.a3(14,t,14,10),x,x,x),x)}}
C.aos.prototype={
aib(d){if(!N.GT(this.c.a.a)){d.O(y.q).f.a4(D.bYS)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.aO(A.z(B.J,B.o_,B.r,t,t,B.c9,t,44,t,t,t,t,44),u.e,t),B.ab],s))
x=A.a2(24)
w=A.aW(B.x,1.5)
r.push(A.a5(A.z(B.bk,A.cs(t,B.a8,!1,t,!0,B.y,t,A.cv(),u.c,t,t,t,t,t,2,A.iV(t,B.aP,t,B.Y,t,t,t,t,!0,B.aP,t,t,t,t,t,t,!1,t,t,t,t,B.aP,t,t,t,t,t,t,t,t,B.l4,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a0,!0,t,!0,t,!1,t,B.aC,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b01(u,d),t,!1,t,t,!1,t,!0,t,B.ak,t,t,t,t,t,t,t,t,t,t,t,B.eJ,!0,B.ax,t,B.b2,t,B.a9L,t,t),B.r,t,t,new A.Q(B.t,t,w,x,t,t,B.z),t,48,t,B.c2,t,t,t),1))
r.push(B.ab)
r.push(A.bk(t,!0,t,A.aO(A.z(B.J,D.aDB,B.r,t,t,B.c9,t,44,t,t,t,t,44),new C.b02(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a4,t))
v=A.L(r,B.u,B.h,B.l,0,t)
r=A.a([new A.d3(0,B.bn,B.x.c3(0.12),B.k6,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aG(A.a4Q(B.y,new C.b03(u),w,t,B.iA,B.bQ,new C.b04()),34,t),B.ad],s))
x.push(v)
return A.z(t,A.bF(!0,new A.S(B.eT,A.x(x,B.E,B.h,B.I),t),t,D.arE,!1),B.r,t,t,new A.Q(B.t,t,t,B.pp,r,t,B.z),t,t,t,t,t,t,t)}}
C.Rw.prototype={
t(d){var x=null,w=this.c
return A.an4(B.fu,w==null?D.bWW:new A.S(D.asD,A.bY(A.h(w,x,x,x,x,B.ki,x,x),x,x),x),B.ca,B.aJ)}}
C.Ku.prototype={
P(){return new C.aeW()}}
C.aeW.prototype={
ae(){var x,w=this
w.aq()
x=w.a
w.e=x.d
x.c.am(0,w.ga1p())},
bh(d){var x,w,v=this
v.bD(d)
x=d.c
if(x!==v.a.c){w=v.ga1p()
x.a2(0,w)
v.a.c.am(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.a2(0,this.ga1p())
this.a7()},
aTP(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbz(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.c8J(w,x))},
b6u(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aS(x,null,y.w).w
w=this.a
if(x.ax)w.c.hg(0)
else w.c.i4(0,B.eA,R.CA)},
t(d){var x,w,v,u=this,t=null,s=B.j.ah(u.a.d-u.e,0,99),r=y.p,q=A.a([A.iX(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.z(B.J,D.aDw,B.r,t,t,D.afF,t,44,t,t,t,t,44)],r)
if(x){x=A.a2(10)
v=A.aW(B.x,2)
r.push(A.cb(t,A.z(B.J,A.h(""+s,t,t,t,t,B.jp,t,t),B.r,t,B.lp,new A.Q(B.t,t,v,x,t,t,B.z),t,20,t,B.CV,t,t,t),t,t,t,-6,-6,t))}q.push(A.cb(16,A.bk(t,!0,t,A.aO(new A.bx(B.av,t,B.aB,B.r,r,t),u.gb6t(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a4,t),t,t,t,20,t,t))}return new A.bx(B.av,t,B.aB,B.y,q,t)}}
C.bp4.prototype={
I(){return"PopupMenuPosition."+this.b}}
C.aYQ.prototype={
$1(d){return A.n3(d,null,!0,null,null,y.S,y.z)},
gX9(d){return D.ah1},
aym(d,e,f,g,h){return this.gX9(this).$3$1(e,f,g,h)}}
C.aYR.prototype={
$3$1(d,e,f,g){return C.d7r(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.am_.prototype={}
C.IG.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b0H(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.acy.prototype={}
C.a5L.prototype={}
var z=a.updateTypes(["~()","ZL(N)","OP(N)","D<~>(c)","t<c>()","w8(c)","xZ<0^,1^>(0^(){$allTransitiveDependencies!A<hb>?,argument!M?,dependencies!A<hb>?,from!kS?,isAutoDispose!C,name!c?,retry!bw?(v,M)?})<fr<1^>,M?>"])
C.cNO.prototype={
$1(d){var x=null,w=y.p
return new A.S(D.at5,A.x(A.a([A.L(A.a([new C.Ob(B.iY,"Foto","photo",x),new C.Ob(D.aC7,"Ficheiro","file",x),new C.Ob(M.jX,"Sticker","sticker",x),new C.Ob(D.aC_,"GIF","gif",x)],w),B.u,B.a0K,B.l,0,x)],w),B.u,B.h,B.I),x)},
$S:72}
C.cNP.prototype={
$1(d){return D.coH},
$S:z+1}
C.cNQ.prototype={
$1(d){return D.cm2},
$S:z+2}
C.bKv.prototype={
$0(){return A.an(this.b,!1).ao(this.a.e)},
$S:0}
C.cyZ.prototype={
$0(){return A.an(this.a,!1).ao(this.b)},
$S:0}
C.c_D.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c_E.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bj(this.b,y.P),v=A.u(w),w=new A.aj(w,w.gA(w),v.i("aj<V.E>")),u=y.f,v=v.i("V.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bo(s,new A.W(A.Z(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.Z(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c_F.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c_G.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c_I.prototype={
$2(d,e){var x=null,w=this.a
return A.f_(!1,x,!0,A.hW(A.a2(10),A.j0(w.e[e].a,x,B.bq,x,x,x,x),B.bh),x,!0,x,x,x,x,x,x,x,x,new C.c_H(w,d,e),x,x,x,x,x,x,x)},
$S:1318}
C.c_H.prototype={
$0(){return A.an(this.b,!1).ao(this.a.e[this.c].b)},
$S:0}
C.b_Z.prototype={
$0(){var x=y.H
return A.an(this.b,!1).fM(A.tw(new C.b_W(this.a),null,x),x)},
$S:0}
C.b_W.prototype={
$1(d){var x=null
return A.lo(A.cVS(B.am,x,B.t,x),B.am,A.bY(H.cX9(B.Y,A.or(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1319}
C.b_Y.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1320}
C.b_X.prototype={
$3(d,e,f){var x=null
return A.z(x,D.aDJ,B.r,B.ap,x,x,x,120,x,x,x,x,this.a)},
$S:70}
C.b0_.prototype={
$0(){return A.ww(A.dy(this.a.c,0,null),B.o4,null)},
$S:0}
C.bF7.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:17}
C.bF8.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aJ(0)
x=w.y
w.y=null
if(x!=null){w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.y3(x).cG(new C.bF5(),new C.bF6(),y.H)}},
$S:0}
C.bF5.prototype={
$1(d){},
$S:111}
C.bF6.prototype={
$1(d){},
$S:13}
C.bF9.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.dZ(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.w(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.w(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.K(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.W(v,new A.ab(Date.now(),0,!1).e8(5e6)))}u.akq()},
$S:263}
C.bFa.prototype={
$1(d){return this.a.akq()},
$S:59}
C.bF4.prototype={
$2(d,e){return e.b.fq(this.a)},
$S:1321}
C.bFd.prototype={
$1(d){},
$S:218}
C.bFe.prototype={
$1(d){},
$S:13}
C.bFb.prototype={
$1(d){},
$S:218}
C.bFc.prototype={
$1(d){},
$S:13}
C.cUe.prototype={
$1(d){return B.e.gJ(d.split(" "))},
$S:26}
C.cTy.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.h(t.length===0?"Anexo":t,2,B.a1,r,r,B.Iv,r,r)
s=u.d
s=s==null?r:A.h(s,r,r,r,r,r,r,r)
p.push(A.jp(!1,B.Y,r,r,!0,r,r,r,!0,r,D.aDv,r,r,r,r,new C.cTx(d,u),!1,r,r,r,r,r,s,r,t,r,E.Pj,r))}return A.bF(!0,new A.S(D.asC,A.x(A.a([D.ca5,B.ar,D.cb6,B.M,new A.da(1,B.bc,A.cX(p,r,r,r,r,!1,!0),r)],q),B.G,B.h,B.I),r),r,B.Y,!0)},
$S:33}
C.cTx.prototype={
$0(){return A.an(this.a,!1).ao(this.b)},
$S:0}
C.b0b.prototype={
$3(d,e,f){var x=null
return A.kB(A.aO(A.z(B.J,d,B.r,x,x,B.c9,x,44,x,x,x,x,44),f,x),x,e)},
$S:1322}
C.b08.prototype={
$0(){return A.iK(this.a,!1)},
$S:0}
C.b0a.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b09.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u].a
r.push(A.bp3(A.h(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bOT)
return r},
$S:61}
C.b01.prototype={
$1(d){return this.a.aib(this.b)},
$S:3}
C.b02.prototype={
$0(){return this.a.aib(this.b)},
$S:0}
C.b04.prototype={
$2(d,e){return B.ab},
$S:110}
C.b03.prototype={
$2(d,e){var x=null,w=this.a,v=A.a2(17),u=A.aW(B.x,1.5)
return A.aO(A.z(B.J,A.h(w.w[e],x,x,x,x,B.dn,x,x),B.r,x,x,new A.Q(B.t,x,u,v,x,x,B.z),x,34,x,B.cz,x,x,x),new C.b00(w,e),x)},
$S:287}
C.b00.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.c8J.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b0H.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("IG.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.aeb.prototype,"gaTM","HV",3)
w(C,"dNJ","dAo",5)
v(C.w8.prototype,"giH","d0",4)
var t
v(t=C.aeW.prototype,"ga1p","aTP",0)
v(t,"gb6t","b6u",0)
u(C,"dMM",1,function(){return{$allTransitiveDependencies:B.cM,argument:B.cM,dependencies:B.cM,from:B.cM,isAutoDispose:B.cM,name:B.cM,retry:B.cM}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bjX",function(d,e,f,g,h,i,j,k){return C.bjX(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bjX(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bjX(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.M,[C.IC,C.B7,C.aYQ,C.aYR,C.am_])
w(A.bt,[C.cNO,C.cNP,C.cNQ,C.b_W,C.b_Y,C.b_X,C.bF7,C.bF5,C.bF6,C.bF9,C.bFa,C.bFd,C.bFe,C.bFb,C.bFc,C.cUe,C.cTy,C.b0b,C.b0a,C.b09,C.b01])
w(A.G,[C.Ob,C.ZL,C.Rv,C.aot,C.acz,C.zB,C.aos,C.Rw])
w(A.bU,[C.bKv,C.cyZ,C.c_D,C.c_E,C.c_F,C.c_G,C.c_H,C.b_Z,C.b0_,C.bF8,C.cTx,C.b08,C.b02,C.b00,C.c8J,C.b0H])
w(A.H,[C.OP,C.Ku])
w(A.a0,[C.aeb,C.aeW])
w(A.cJ,[C.c_I,C.bF4,C.b04,C.b03])
v(C.w8,A.fr)
v(C.bp4,A.fk)
v(C.acy,A.kS)
v(C.IG,C.acy)
v(C.a5L,C.IG)
x(C.acy,C.am_)})()
A.bD(b.typeUniverse,JSON.parse('{"ZL":{"G":[],"e":[],"f":[]},"OP":{"H":[],"e":[],"f":[]},"Ob":{"G":[],"e":[],"f":[]},"aeb":{"a0":["OP"]},"Rv":{"G":[],"e":[],"f":[]},"w8":{"fr":["t<c>"]},"aot":{"G":[],"e":[],"f":[]},"acz":{"G":[],"e":[],"f":[]},"Ku":{"H":[],"e":[],"f":[]},"zB":{"G":[],"e":[],"f":[]},"aos":{"G":[],"e":[],"f":[]},"Rw":{"G":[],"e":[],"f":[]},"aeW":{"a0":["Ku"]},"IG":{"kS":[],"hb":[],"He":[],"lQ":[]},"a5L":{"IG":["1","2","2","3","2","xZ<1,2>"],"kS":[],"hb":[],"He":[],"lQ":[],"IG.0":"1"}}'))
A.Q2(b.typeUniverse,JSON.parse('{"am_":5,"acy":6}'))
var y=(function rtii(){var x=A.B
return{D:x("cH"),E:x("cf"),V:x("r<d3>"),X:x("r<pH<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dS"),S:x("fr<@>"),F:x("+(c,ab)"),C:x("B7"),N:x("c"),q:x("dk"),z:x("@"),r:x("v"),B:x("IC?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.caF=new A.F("Powered by GIPHY",null,G.It,null,null,null,null,null,null,null)
D.ad7=new A.dc(B.dP,null,null,D.caF,null)
D.afF=new A.Q(B.x,null,null,null,B.ih,null,B.ao)
D.KD=new C.aYQ()
D.ah1=new C.aYR()
D.arE=new A.a3(0,0,0,24)
D.as4=new A.a3(12,10,14,10)
D.asz=new A.a3(16,16,16,12)
D.asB=new A.a3(16,16,16,24)
D.asC=new A.a3(16,16,16,8)
D.asD=new A.a3(16,2,16,8)
D.at5=new A.a3(20,18,20,24)
D.au8=new A.a3(8,12,8,12)
D.aC_=new A.b2(57404,"HeroiconsSolid",null,!1)
D.aC7=new A.b2(57436,"HeroiconsSolid",null,!1)
D.Pl=new A.b7(B.hH,18,B.bC,null,"Verificado",null)
D.aDv=new A.b7(B.fg,null,B.X,null,null,null)
D.aBP=new A.b2(57347,"HeroiconsSolid",null,!1)
D.aDw=new A.b7(D.aBP,20,B.t,null,null,null)
D.aDB=new A.b7(B.nX,20,B.t,null,null,null)
D.aDJ=new A.b7(B.iY,null,B.X,null,null,null)
D.aCH=new A.b7(B.vp,null,null,null,null,null)
D.aF1=new A.dG(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aCH,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bwF=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.byV=x([],A.B("r<db9>"))
D.byZ=x([],A.B("r<+(c,~())>"))
D.ii=x([],y.L)
D.amn=new A.X(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.C)
D.ana=new A.X(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.C)
D.aoc=new A.X(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.C)
D.amO=new A.X(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.C)
D.bDg=x([D.amn,B.d6,D.ana,D.aoc,D.amO],A.B("r<X>"))
D.bOT=new A.jO("report",!0,P.aaR,null,A.B("jO<c>"))
D.bP0=new C.bp4(1,"under")
D.cl5=new C.acz(null)
D.bP4=new A.eV(null,0,0,null,null,null,D.cl5,null)
D.bWW=new A.bQ(1/0,null,null,null)
D.bXx=new K.Bm(12,3,null)
D.bXV=new A.Bp(3,6,6,1,null)
D.cam=new A.F("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.bYS=new A.bH(D.cam,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.cc0=new A.F("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.bYX=new A.bH(D.cc0,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.c95=new A.F("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.bZk=new A.bH(D.c95,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.c7p=new A.F("Stickers",null,B.a6,null,null,null,null,null,null,null)
D.ca5=new A.F("Que mensagem queres denunciar?",null,B.fS,null,null,null,null,null,null,null)
D.cb6=new A.F("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.L,null,null,null,null,null,null,null)
D.cm2=new C.OP(null)
D.coH=new C.ZL(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0A","CP",()=>D.KD.aym(0,C.dNJ(),A.B("w8"),A.B("t<c>"),y.N))})()};
(a=>{a["2e+JNp1F8i2qxASltJ9nombZPys="]=a.current})($__dart_deferred_initializers__);