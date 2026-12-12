((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,C={
dIw(){var x,w=$.I2(),v=J.nN(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aO(B.j.hD(w.pE(256),16),2,"0")
return B.e.hz(v)},
aVk(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aVk=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.P()
q=r.b
q===$&&A.b()
q=q.gbs().e.a
u=(q==null?null:q.r).a
t=B.f.u(e,".")?B.e.ga5(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dIw()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.R("chat-attachments")
x=3
return A.d(q.yf(s,d,new A.qA("3600",!1,f)),$async$aVk)
case 3:r=r.b.ay
r===$&&A.b()
v=r.R("chat-attachments").Ch(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aVk,w)},
deq(d){var x,w=B.e.ga5(d.split(".")).toLowerCase()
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
rE(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$rE=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bP(null,new C.cNZ(),!1,d,!0,!1,null,l),$async$rE)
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
return A.d(new A.mW().aBC(85,2048,B.fE),$async$rE)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.kg(),$async$rE)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fb(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aVk(t,s,C.deq(s)),$async$rE)
case 12:v=new j.IF(f,r,s)
x=1
break
case 7:x=13
return A.d($.diX().xV(D.bzm,null,null),$async$rE)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.kg(),$async$rE)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a4(D.bZt)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.c9(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbtB(p))
if(B.f.fb(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aVk(t,l,C.deq(l)),$async$rE)
case 15:v=new j.IF(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bP(null,new C.cO_(),!1,d,!0,!1,null,l),$async$rE)
case 16:n=f
v=n==null?null:new C.IF("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bP(null,new C.cO0(),!1,d,!0,!0,null,l),$async$rE)
case 17:m=f
v=m==null?null:new C.IF(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rE,w)},
IF:function IF(d,e,f){this.a=d
this.b=e
this.c=f},
cNZ:function cNZ(){},
cO_:function cO_(){},
cO0:function cO0(){},
Og:function Og(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bKz:function bKz(d,e){this.a=d
this.b=e},
ZO:function ZO(d){this.a=d},
cyZ:function cyZ(d,e){this.a=d
this.b=e},
OU:function OU(d){this.a=d},
aed:function aed(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c_H:function c_H(d){this.a=d},
c_I:function c_I(d,e){this.a=d
this.b=e},
c_J:function c_J(d){this.a=d},
c_K:function c_K(d){this.a=d},
c_M:function c_M(d){this.a=d},
c_L:function c_L(d,e,f){this.a=d
this.b=e
this.c=f},
Ry:function Ry(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b03:function b03(d,e){this.a=d
this.b=e},
b00:function b00(d){this.a=d},
b02:function b02(d){this.a=d},
b01:function b01(d){this.a=d},
b04:function b04(d){this.a=d},
dAB(d){return new C.w5(d,A.E(y.N,y.F),new A.aa(A.jl(0,0),0,!1))},
d0Q(d){var x,w=J.a6(d)
if(w.gY(d))return null
x=w.dq(d,new C.cUp(),y.N).bv(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
w5:function w5(d,e,f){var _=this
_.x=d
_.y=null
_.z=e
_.Q=null
_.as=f
_.b=null},
bFb:function bFb(){},
bFc:function bFc(d){this.a=d},
bF9:function bF9(){},
bFa:function bFa(){},
bFd:function bFd(d,e){this.a=d
this.b=e},
bFe:function bFe(d){this.a=d},
bF8:function bF8(d){this.a=d},
bFh:function bFh(){},
bFi:function bFi(){},
bFf:function bFf(){},
bFg:function bFg(){},
cUp:function cUp(){},
a_Q(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a_Q=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a4(D.bZR)
x=1
break}x=3
return A.d(A.bP(null,new C.cTJ(A.dp(h,0,A.el(12,"count",y.r),A.a8(h).c).bv(0)),!1,d,!0,!0,null,y.C),$async$a_Q)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.wx(d,e,f,u.c,u.d,g,t),$async$a_Q)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a_Q,w)},
B9:function B9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cTJ:function cTJ(d){this.a=d},
cTI:function cTI(d,e){this.a=d
this.b=e},
cWk(d,e,f,g,h,i,j,k,l){return new C.aos(g,d,k,h,i,e,j,l,f,null)},
aos:function aos(d,e,f,g,h,i,j,k,l,m){var _=this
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
b0g:function b0g(){},
b0d:function b0d(d){this.a=d},
b0f:function b0f(d){this.a=d},
b0e:function b0e(d){this.a=d},
cH7(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.ag)
v=new A.b8(16,16)
u=d[x]
w.push(new A.bJ(1,B.at,A.z(t,A.w(A.a([A.h(u.a,1,B.Y,t,t,B.cd,t,t),B.aQ,A.h(u.b,t,t,t,t,B.bk,B.a3,t)],s),B.u,B.h,B.l),B.r,t,t,new A.R(B.an,t,t,new A.cI(v,v,v,v),t,t,B.z),t,t,t,D.auj,t,t,t),t))
B.e.n(r,w)}return A.L(r,B.u,B.h,B.l,0,t)},
al9(d,e,f){var x,w=null
if(f){x=A.fY(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.ac,B.bj,w,w,B.db,w)
x=new A.am(A.hu(A.h(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.cc(B.a4,w,w,B.t,w,w,B.ac,w,w,B.db)
x=new A.am(A.bE(A.h(d,w,w,w,w,w,w,w),e,x),w)}return A.aG(x,52,w)},
d_N(d,e,f,g){var x=null,w=y.p,v=A.a([new A.da(1,B.b7,A.h(d,x,x,x,x,B.cd,B.a3,x),x)],w)
if(g)B.e.n(v,A.a([B.dN,D.Pe],w))
v=A.a([new A.ci(d,76,e,!1,!0,x),B.aC,A.L(v,B.u,B.h,B.J,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aQ,A.h(f,x,x,x,x,B.L,B.a3,x)],w))
return new A.br(B.aw,x,B.aB,B.x,A.a([new A.Q(B.iR,A.bY(A.w(v,B.u,B.h,B.l),x,x),x),D.bPB],w),x)},
cGP(d,e){var x,w,v=null,u=A.aS(d,B.dC,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a0)
w.push(e[x])
B.e.n(s,w)}return A.bF(!0,new A.dZ(new A.aP(0,1/0,0,u.a.b*0.9),A.dW(A.w(s,B.E,B.h,B.l),B.x,v,B.al,v,B.au),v),v,B.Z,!1)},
acB:function acB(d){this.a=d},
d3K(d){var x,w,v,u
for(x=new A.ce(d),w=y.E,x=new A.ah(x,x.gA(0),w.i("ah<U.E>")),w=w.i("U.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bDK[B.j.aD(v,5)]},
cWj(d,e,f,g,h,i,j){return new C.aor(d,i,f,e,g,j,h,null)},
zB:function zB(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aor:function aor(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b06:function b06(d,e){this.a=d
this.b=e},
b07:function b07(d,e){this.a=d
this.b=e},
b09:function b09(){},
b08:function b08(d){this.a=d},
b05:function b05(d,e){this.a=d
this.b=e},
Rz:function Rz(d,e){this.c=d
this.a=e},
Ky:function Ky(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aeX:function aeX(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
c8L:function c8L(d,e){this.a=d
this.b=e},
bpa:function bpa(d,e){this.a=d
this.b=e},
aYV:function aYV(){},
aYW:function aYW(){},
am_:function am_(){},
IJ:function IJ(){},
b0M:function b0M(d,e){this.a=d
this.b=e},
acA:function acA(){},
d7A(d,e,f,g,h,i,j,k){return new C.a5M(A.dMj(C.dN2(),i,j),d,g,h,e,A.alx(e),f,i.i("@<0>").b7(j).b7(k).i("a5M<1,2,3>"))},
bk2(d,e,f,g,h,i,j,k,l,m){return new A.xW(d,h,f,j,k,g,e,i,l.i("@<0>").b7(m).i("xW<1,2>"))},
a5M:function a5M(d,e,f,g,h,i,j,k){var _=this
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
G=c[394]
H=c[181]
I=c[263]
K=c[157]
E=c[238]
L=c[173]
M=c[171]
N=c[273]
O=c[158]
P=c[441]
C=a.updateHolder(c[123],C)
D=c[232]
Q=c[392]
R=c[404]
F=c[230]
S=c[411]
C.IF.prototype={
gaq(d){return this.c}}
C.Og.prototype={
t(d){var x=null,w=A.a5(18),v=A.a5(18)
return A.f8(!1,w,!0,new A.Q(B.hF,A.w(A.a([A.z(x,A.aZ(this.c,$.ay,x,x,26),B.r,x,x,new A.R(B.an,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aC,A.h(this.d,x,x,x,x,B.jp,x,x)],y.p),B.u,B.h,B.J),x),x,!0,x,x,x,x,x,x,x,x,new C.bKz(this,d),x,x,x,x,x,x,x)}}
C.ZO.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bx5[x]
v=new A.b8(14,14)
s.push(A.f8(!1,new A.cI(v,v,v,v),!0,new A.Q(B.q9,A.asT(w,B.jD,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cyZ(d,w),u,u,u,u,u,u,u))}return new A.Q(D.asL,A.w(A.a([D.c7V,B.T,A.T1(1,s,4,8,8,u,B.e_,!0)],t),B.G,B.h,B.J),u)}}
C.OU.prototype={
P(){return new C.aed(new A.aI(B.ap,$.ab()),D.il)}}
C.aed.prototype={
ae(){this.ar()
this.HS("")},
m(){var x=this.d
x.a_$=$.ab()
x.X$=0
this.a7()},
HS(d){return this.bhf(d)},
bhf(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$HS=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c_H(s))
v=3
m=B.f.B(d)
l=m.length===0
r=l?"trending":"search"
k=A.p(r)
q=A.E(y.N,y.z)
J.b6(q,"api_key","hesiTgROn0yX7ND3qxoBYcYGpMAouZKa")
J.b6(q,"limit","24")
J.b6(q,"rating","pg")
l=!l
if(l)J.b6(q,"q",m)
if(l)J.b6(q,"lang","pt")
p=A.ajK("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aVM(p,null),$async$HS)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bp.j7(0,A.ji(A.jf(q.e)).bJ(0,q.w),null)),"data"))
s.p(new C.c_I(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c_J(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c_K(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$HS,w)},
t(d){var x=this,w=null,v=A.aS(d,w,y.w).w,u=A.cs(w,B.a9,!1,w,!0,B.x,w,A.cv(),x.d,w,w,w,w,w,2,D.aFl,B.a1,!0,w,!0,w,!1,w,B.aD,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaTL(),w,!1,w,w,!1,w,!0,w,B.al,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.ay,w,B.b3,w,B.t_,w,w),t=x.r
if(t!=null)t=A.bY(A.h(t,w,w,w,w,B.my,B.a3,w),w,w)
else t=x.f?D.bY3:M.ba9(D.bYr,new C.c_M(x),x.e.length,w,w,!1)
return A.aG(new A.Q(D.asJ,A.w(A.a([u,B.ad,A.a2(t,1),B.aC,D.ad6],y.p),B.G,B.h,B.l),w),v.a.b*0.62,w)}}
C.Ry.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aS(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b1(s.c,"asset:"))return A.asT(B.f.bC(s.c,6),B.jD,120,120)
if(p==="image"||p==="gif")return A.d4(r,A.hV(A.a5(16),new A.dZ(new A.aP(0,q,0,320),A.j0(s.c,new C.b01(q),B.bs,r,new C.b02(q),r,r),r),B.bi),B.a1,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b03(s,d),r,r,r,r,r,r,!1,B.b_)
p=A.a5(16)
x=s.f
w=x?$.ay:B.an
v=A.a5(16)
u=A.aZ(P.ON,x?B.t:$.ay,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.h(t,2,B.Y,r,r,A.aH(r,r,x?B.t:B.y,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.f8(!1,p,!0,A.z(r,A.L(A.a([u,B.ab,new A.da(1,B.b7,t,r),B.bg,A.aZ(B.vp,x?B.t:B.X,r,r,18)],y.p),B.u,B.h,B.J,0,r),B.r,r,new A.aP(0,q,0,1/0),new A.R(w,r,r,v,r,r,B.z),r,r,r,D.ase,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b04(s),r,r,r,r,r,r,r)},
gaq(d){return this.e}}
C.w5.prototype={
d0(){var x=this,w=y.T,v=A.eV(x).G(A.cB($.bc(),new C.bFb(),y.D,w),w)
A.eV(x).NR(new C.bFc(x))
if(v==null)return B.a9
w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.M_(0,"typing:"+x.x,B.ys).bys(new C.bFd(x,v),"typing")
w.PK(0)
x.y=w
x.Q=A.rn(B.hE,new C.bFe(x))
return B.a9},
akr(){var x,w=this,v=w.z
v.ef(v,new C.bF8(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c5(v,v.r,v.e,A.u(v).i("c5<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aT(w.gZ(0))||!B.e.e4(x,J.dob(w.gZ(0))))w.sZ(0,x)},
acN(d){var x,w=this,v=w.y,u=A.eV(w).a0(0,$.bc(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.cd(w.as).a<2e6)return
w.as=x
v.aet(0,"typing",A.S(["id",t,"name",d],y.N,y.z),B.GY).cH(new C.bFh(),new C.bFi(),y.H)},
cZ(d){var x=this.y,w=A.eV(this).a0(0,$.bc(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.jl(0,0),0,!1)
x.aet(0,"typing",A.S(["id",v,"stop",!0],y.N,y.z),B.GY).cH(new C.bFf(),new C.bFg(),y.H)}}
C.B9.prototype={}
C.aos.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.ci(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.da(1,B.b7,A.h(s.c,1,B.Y,r,r,B.a6,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.dN,D.Pe],x))
w=A.a([A.L(w,B.u,B.h,B.l,0,r)],x)
v=s.y
if(v!=null){u=A.a5(999)
w.push(new A.Q(B.q3,A.z(r,A.h(v,1,r,r,r,B.jo,r,r),B.r,r,r,new A.R(B.dp,r,r,u,r,r,B.z),r,r,r,B.D6,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.h(v,1,B.Y,r,r,A.aH(r,r,B.X,r,r,r,r,r,r,r,r,13,r,r,B.b2,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.L(A.a([q,B.aj,A.a2(A.w(w,B.G,B.h,B.J),1)],x),B.u,B.h,B.l,0,r)
q=A.a([new A.d3(0,B.bo,B.y.c3(0.06),B.Go,14)],y.V)
w=A.aS(d,B.b4,y.w).w
v=new C.b0g().$3(B.qn,"Voltar",new C.b0d(d))
u=s.r
v=A.a([v,B.aj,A.a2(u==null?t:A.aM(t,u,r),1)],x)
B.e.n(v,A.a([B.aj,A.Kv(A.z(B.H,R.Pi,B.r,r,r,r,r,44,r,r,r,r,44),r,new C.b0e(s),new C.b0f(s),r,D.bPx,"Mais op\xe7\xf5es",y.N)],x))
return A.z(r,A.w(A.a([A.L(v,B.u,B.h,B.l,0,r)],x),B.E,B.h,B.J),B.r,r,r,new A.R(B.t,r,r,B.tM,q,r,B.z),r,r,r,new A.a1(20,w.r.b+20,20,14),r,r,r)},
gaq(d){return this.c}}
C.acB.prototype={
t(d){return B.aa}}
C.zB.prototype={
t(d){var x=null,w=A.aS(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.Q(E.N7,A.h(v,x,x,x,x,A.aH(x,x,C.d3K(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.h(this.c,x,x,x,x,A.aH(x,x,s?B.t:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bn,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.dZ(new A.aP(0,w.a.a*0.78,0,1/0),A.z(x,A.w(o,B.G,B.h,B.J),B.r,x,x,new A.R(r,x,x,new A.cI(F.yk,F.yk,new A.b8(q,q),new A.b8(p,p)),x,x,B.z),x,x,x,new A.a1(14,t,14,10),x,x,x),x)}}
C.aor.prototype={
aic(d){if(!O.GU(this.c.a.a)){d.O(y.q).f.a4(D.bZo)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.aM(A.z(B.H,I.vy,B.r,t,t,B.fc,t,44,t,t,t,t,44),u.e,t),B.ab],s))
x=A.a5(24)
w=A.aV(B.y,1.5)
r.push(A.a2(A.z(B.bl,A.cs(t,B.a9,!1,t,!0,B.x,t,A.cv(),u.c,t,t,t,t,t,2,A.iW(t,B.aR,t,B.Z,t,t,t,t,!0,B.aR,t,t,t,t,t,t,!1,t,t,t,t,B.aR,t,t,t,t,t,t,t,t,B.l3,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a1,!0,t,!0,t,!1,t,B.aD,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b06(u,d),t,!1,t,t,!1,t,!0,t,B.al,t,t,t,t,t,t,t,t,t,t,t,B.eb,!0,B.ay,t,B.b3,t,B.a9I,t,t),B.r,t,t,new A.R(B.t,t,w,x,t,t,B.z),t,48,t,B.cb,t,t,t),1))
r.push(B.ab)
r.push(A.bk(t,!0,t,A.aM(A.z(B.H,D.aDX,B.r,t,t,B.fc,t,44,t,t,t,t,44),new C.b07(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a5,t))
v=A.L(r,B.u,B.h,B.l,0,t)
r=A.a([new A.d3(0,B.bo,B.y.c3(0.12),B.k7,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aG(A.KN(B.x,new C.b08(u),w,t,B.iE,B.bP,new C.b09()),34,t),B.ad],s))
x.push(v)
return A.z(t,A.bF(!0,new A.Q(B.eT,A.w(x,B.E,B.h,B.J),t),t,D.arL,!1),B.r,t,t,new A.R(B.t,t,t,B.po,r,t,B.z),t,t,t,t,t,t,t)}}
C.Rz.prototype={
t(d){var x=null,w=this.c
return A.an4(B.fw,w==null?D.bXu:new A.Q(D.asN,A.bY(A.h(w,x,x,x,x,B.kk,x,x),x,x),x),B.c9,B.aN)}}
C.Ky.prototype={
P(){return new C.aeX()}}
C.aeX.prototype={
ae(){var x,w=this
w.ar()
x=w.a
w.e=x.d
x.c.am(0,w.ga1q())},
bh(d){var x,w,v=this
v.bD(d)
x=d.c
if(x!==v.a.c){w=v.ga1q()
x.a1(0,w)
v.a.c.am(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.a1(0,this.ga1q())
this.a7()},
aTO(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbA(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.c8L(w,x))},
b6u(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aS(x,null,y.w).w
w=this.a
if(x.ax)w.c.hg(0)
else w.c.i5(0,B.ey,S.CG)},
t(d){var x,w,v,u=this,t=null,s=B.j.ah(u.a.d-u.e,0,99),r=y.p,q=A.a([A.iH(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.z(B.H,D.aDR,B.r,t,t,D.afI,t,44,t,t,t,t,44)],r)
if(x){x=A.a5(10)
v=A.aV(B.y,2)
r.push(A.cf(t,A.z(B.H,A.h(""+s,t,t,t,t,B.jp,t,t),B.r,t,B.lp,new A.R(B.t,t,v,x,t,t,B.z),t,20,t,B.D3,t,t,t),t,t,t,-6,-6,t))}q.push(A.cf(16,A.bk(t,!0,t,A.aM(new A.br(B.aw,t,B.aB,B.r,r,t),u.gb6t(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a5,t),t,t,t,20,t,t))}return new A.br(B.aw,t,B.aB,B.x,q,t)}}
C.bpa.prototype={
I(){return"PopupMenuPosition."+this.b}}
C.aYV.prototype={
$1(d){return A.n1(d,null,!0,null,null,y.S,y.z)},
gXb(d){return D.ah5},
ayn(d,e,f,g,h){return this.gXb(this).$3$1(e,f,g,h)}}
C.aYW.prototype={
$3$1(d,e,f,g){return C.d7A(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.am_.prototype={}
C.IJ.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b0M(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.acA.prototype={}
C.a5M.prototype={}
var z=a.updateTypes(["~()","ZO(N)","OU(N)","D<~>(c)","t<c>()","w5(c)","xW<0^,1^>(0^(){$allTransitiveDependencies!A<hb>?,argument!M?,dependencies!A<hb>?,from!kQ?,isAutoDispose!C,name!c?,retry!by?(v,M)?})<ft<1^>,M?>"])
C.cNZ.prototype={
$1(d){var x=null,w=y.p
return new A.Q(D.atg,A.w(A.a([A.L(A.a([new C.Og(B.iY,"Foto","photo",x),new C.Og(D.aCi,"Ficheiro","file",x),new C.Og(N.jW,"Sticker","sticker",x),new C.Og(D.aCa,"GIF","gif",x)],w),B.u,B.a0G,B.l,0,x)],w),B.u,B.h,B.J),x)},
$S:68}
C.cO_.prototype={
$1(d){return D.cpb},
$S:z+1}
C.cO0.prototype={
$1(d){return D.cmx},
$S:z+2}
C.bKz.prototype={
$0(){return A.ap(this.b,!1).ao(this.a.e)},
$S:0}
C.cyZ.prototype={
$0(){return A.ap(this.a,!1).ao(this.b)},
$S:0}
C.c_H.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c_I.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bi(this.b,y.P),v=A.u(w),w=new A.ah(w,w.gA(w),v.i("ah<U.E>")),u=y.f,v=v.i("U.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bo(s,new A.Y(A.a_(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.a_(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c_J.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c_K.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c_M.prototype={
$2(d,e){var x=null,w=this.a
return A.f8(!1,x,!0,A.hV(A.a5(10),A.j0(w.e[e].a,x,B.bs,x,x,x,x),B.bi),x,!0,x,x,x,x,x,x,x,x,new C.c_L(w,d,e),x,x,x,x,x,x,x)},
$S:1321}
C.c_L.prototype={
$0(){return A.ap(this.b,!1).ao(this.a.e[this.c].b)},
$S:0}
C.b03.prototype={
$0(){var x=y.H
return A.ap(this.b,!1).fM(A.tw(new C.b00(this.a),null,x),x)},
$S:0}
C.b00.prototype={
$1(d){var x=null
return A.ln(A.cW2(B.ao,x,B.t,x),B.ao,A.bY(H.cXk(B.Z,A.oo(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1322}
C.b02.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1323}
C.b01.prototype={
$3(d,e,f){var x=null
return A.z(x,D.aE4,B.r,B.an,x,x,x,120,x,x,x,x,this.a)},
$S:69}
C.b04.prototype={
$0(){return A.wt(A.dy(this.a.c,0,null),B.o6,null)},
$S:0}
C.bFb.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bFc.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aJ(0)
x=w.y
w.y=null
if(x!=null){w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.y3(x).cH(new C.bF9(),new C.bFa(),y.H)}},
$S:0}
C.bF9.prototype={
$1(d){},
$S:118}
C.bFa.prototype={
$1(d){},
$S:14}
C.bFd.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.e_(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.x(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.x(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.K(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.Y(v,new A.aa(Date.now(),0,!1).e8(5e6)))}u.akr()},
$S:203}
C.bFe.prototype={
$1(d){return this.a.akr()},
$S:60}
C.bF8.prototype={
$2(d,e){return e.b.ff(this.a)},
$S:1324}
C.bFh.prototype={
$1(d){},
$S:264}
C.bFi.prototype={
$1(d){},
$S:14}
C.bFf.prototype={
$1(d){},
$S:264}
C.bFg.prototype={
$1(d){},
$S:14}
C.cUp.prototype={
$1(d){return B.e.gJ(d.split(" "))},
$S:25}
C.cTJ.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.h(t.length===0?"Anexo":t,2,B.Y,r,r,B.Ix,r,r)
s=u.d
s=s==null?r:A.h(s,r,r,r,r,r,r,r)
p.push(A.jp(!1,B.Z,r,r,!0,r,r,r,!0,r,D.aDQ,r,r,r,r,new C.cTI(d,u),!1,r,r,r,r,r,s,r,t,r,E.Pc,r))}return A.bF(!0,new A.Q(D.asM,A.w(A.a([D.caB,B.av,D.cbD,B.M,new A.da(1,B.b7,A.cX(p,r,r,r,r,!1,!0),r)],q),B.G,B.h,B.J),r),r,B.Z,!0)},
$S:31}
C.cTI.prototype={
$0(){return A.ap(this.a,!1).ao(this.b)},
$S:0}
C.b0g.prototype={
$3(d,e,f){var x=null
return A.kY(A.aM(A.z(B.H,d,B.r,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1325}
C.b0d.prototype={
$0(){return A.i2(this.a,!1)},
$S:0}
C.b0f.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b0e.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u].a
r.push(A.bp9(A.h(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bPp)
return r},
$S:66}
C.b06.prototype={
$1(d){return this.a.aic(this.b)},
$S:3}
C.b07.prototype={
$0(){return this.a.aic(this.b)},
$S:0}
C.b09.prototype={
$2(d,e){return B.ab},
$S:88}
C.b08.prototype={
$2(d,e){var x=null,w=this.a,v=A.a5(17),u=A.aV(B.y,1.5)
return A.aM(A.z(B.H,A.h(w.w[e],x,x,x,x,B.dx,x,x),B.r,x,x,new A.R(B.t,x,u,v,x,x,B.z),x,34,x,B.cy,x,x,x),new C.b05(w,e),x)},
$S:165}
C.b05.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.c8L.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b0M.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("IJ.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.aed.prototype,"gaTL","HS",3)
w(C,"dO_","dAB",5)
v(C.w5.prototype,"giG","d0",4)
var t
v(t=C.aeX.prototype,"ga1q","aTO",0)
v(t,"gb6t","b6u",0)
u(C,"dN2",1,function(){return{$allTransitiveDependencies:B.cL,argument:B.cL,dependencies:B.cL,from:B.cL,isAutoDispose:B.cL,name:B.cL,retry:B.cL}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bk2",function(d,e,f,g,h,i,j,k){return C.bk2(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bk2(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bk2(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.M,[C.IF,C.B9,C.aYV,C.aYW,C.am_])
w(A.bv,[C.cNZ,C.cO_,C.cO0,C.b00,C.b02,C.b01,C.bFb,C.bF9,C.bFa,C.bFd,C.bFe,C.bFh,C.bFi,C.bFf,C.bFg,C.cUp,C.cTJ,C.b0g,C.b0f,C.b0e,C.b06])
w(A.G,[C.Og,C.ZO,C.Ry,C.aos,C.acB,C.zB,C.aor,C.Rz])
w(A.bQ,[C.bKz,C.cyZ,C.c_H,C.c_I,C.c_J,C.c_K,C.c_L,C.b03,C.b04,C.bFc,C.cTI,C.b0d,C.b07,C.b05,C.c8L,C.b0M])
w(A.H,[C.OU,C.Ky])
w(A.Z,[C.aed,C.aeX])
w(A.cL,[C.c_M,C.bF8,C.b09,C.b08])
v(C.w5,A.ft)
v(C.bpa,A.fm)
v(C.acA,A.kQ)
v(C.IJ,C.acA)
v(C.a5M,C.IJ)
x(C.acA,C.am_)})()
A.bC(b.typeUniverse,JSON.parse('{"ZO":{"G":[],"e":[],"f":[]},"OU":{"H":[],"e":[],"f":[]},"Og":{"G":[],"e":[],"f":[]},"aed":{"Z":["OU"]},"Ry":{"G":[],"e":[],"f":[]},"w5":{"ft":["t<c>"]},"aos":{"G":[],"e":[],"f":[]},"acB":{"G":[],"e":[],"f":[]},"Ky":{"H":[],"e":[],"f":[]},"zB":{"G":[],"e":[],"f":[]},"aor":{"G":[],"e":[],"f":[]},"Rz":{"G":[],"e":[],"f":[]},"aeX":{"Z":["Ky"]},"IJ":{"kQ":[],"hb":[],"Hf":[],"lP":[]},"a5M":{"IJ":["1","2","2","3","2","xW<1,2>"],"kQ":[],"hb":[],"Hf":[],"lP":[],"IJ.0":"1"}}'))
A.Q6(b.typeUniverse,JSON.parse('{"am_":5,"acA":6}'))
var y=(function rtii(){var x=A.B
return{D:x("cH"),E:x("ce"),V:x("r<d3>"),X:x("r<pF<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dS"),S:x("ft<@>"),F:x("+(c,aa)"),C:x("B9"),N:x("c"),q:x("dr"),z:x("@"),r:x("v"),B:x("IF?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cbc=new A.F("Powered by GIPHY",null,G.Iv,null,null,null,null,null,null,null)
D.ad6=new A.dc(B.dT,null,null,D.cbc,null)
D.afI=new A.R(B.y,null,null,null,B.k0,null,B.ar)
D.KG=new C.aYV()
D.ah5=new C.aYW()
D.arL=new A.a1(0,0,0,24)
D.ase=new A.a1(12,10,14,10)
D.asJ=new A.a1(16,16,16,12)
D.asL=new A.a1(16,16,16,24)
D.asM=new A.a1(16,16,16,8)
D.asN=new A.a1(16,2,16,8)
D.atg=new A.a1(20,18,20,24)
D.auj=new A.a1(8,12,8,12)
D.aCa=new A.b2(57404,"HeroiconsSolid",null,!1)
D.aCi=new A.b2(57436,"HeroiconsSolid",null,!1)
D.Pe=new A.b3(B.hJ,18,B.a4,null,"Verificado",null)
D.aDQ=new A.b3(B.fh,null,B.X,null,null,null)
D.aC0=new A.b2(57347,"HeroiconsSolid",null,!1)
D.aDR=new A.b3(D.aC0,20,B.t,null,null,null)
D.aDX=new A.b3(B.nZ,20,B.t,null,null,null)
D.aE4=new A.b3(B.iY,null,B.X,null,null,null)
D.aCV=new A.b3(B.vs,null,null,null,null,null)
D.aFl=new A.dG(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aCV,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bx5=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bzm=x([],A.B("r<dbj>"))
D.bzq=x([],A.B("r<+(c,~())>"))
D.il=x([],y.L)
D.amr=new A.W(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.C)
D.ane=new A.W(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.C)
D.aog=new A.W(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.C)
D.amS=new A.W(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.C)
D.bDK=x([D.amr,B.dq,D.ane,D.aog,D.amS],A.B("r<W>"))
D.bPp=new A.jN("report",!0,Q.aaR,null,A.B("jN<c>"))
D.bPx=new C.bpa(1,"under")
D.clA=new C.acB(null)
D.bPB=new A.eS(null,0,0,null,null,null,D.clA,null)
D.bXu=new A.bR(1/0,null,null,null)
D.bY3=new L.Bp(12,3,null)
D.bYr=new A.Bs(3,6,6,1,null)
D.caT=new A.F("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.bZo=new A.bI(D.caT,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.ccy=new A.F("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.bZt=new A.bI(D.ccy,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.c9B=new A.F("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.bZR=new A.bI(D.c9B,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.c7V=new A.F("Stickers",null,B.a6,null,null,null,null,null,null,null)
D.caB=new A.F("Que mensagem queres denunciar?",null,B.fT,null,null,null,null,null,null,null)
D.cbD=new A.F("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.L,null,null,null,null,null,null,null)
D.cmx=new C.OU(null)
D.cpb=new C.ZO(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0R","CS",()=>D.KG.ayn(0,C.dO_(),A.B("w5"),A.B("t<c>"),y.N))})()};
(a=>{a["7XQE8kdKELdSNDXwXJmA8137azM="]=a.current})($__dart_deferred_initializers__);