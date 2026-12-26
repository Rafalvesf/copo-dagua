((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,C={
dIz(){var x,w=$.I1(),v=J.nN(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aO(B.j.hD(w.pE(256),16),2,"0")
return B.e.hz(v)},
aVm(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aVm=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.P()
q=r.b
q===$&&A.b()
q=q.gbs().e.a
u=(q==null?null:q.r).a
t=B.f.u(e,".")?B.e.ga5(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dIz()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.R("chat-attachments")
x=3
return A.d(q.yf(s,d,new A.qA("3600",!1,f)),$async$aVm)
case 3:r=r.b.ay
r===$&&A.b()
v=r.R("chat-attachments").Ch(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aVm,w)},
det(d){var x,w=B.e.ga5(d.split(".")).toLowerCase()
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
return A.d(A.bP(null,new C.cO2(),!1,d,!0,!1,null,l),$async$rE)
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
return A.d(C.aVm(t,s,C.det(s)),$async$rE)
case 12:v=new j.IF(f,r,s)
x=1
break
case 7:x=13
return A.d($.dj_().xV(D.bze,null,null),$async$rE)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.kg(),$async$rE)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a4(D.bZl)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.c9(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbtC(p))
if(B.f.fb(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aVm(t,l,C.det(l)),$async$rE)
case 15:v=new j.IF(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bP(null,new C.cO3(),!1,d,!0,!1,null,l),$async$rE)
case 16:n=f
v=n==null?null:new C.IF("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bP(null,new C.cO4(),!1,d,!0,!0,null,l),$async$rE)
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
cO2:function cO2(){},
cO3:function cO3(){},
cO4:function cO4(){},
Og:function Og(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bKB:function bKB(d,e){this.a=d
this.b=e},
ZP:function ZP(d){this.a=d},
cz2:function cz2(d,e){this.a=d
this.b=e},
OU:function OU(d){this.a=d},
aef:function aef(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c_J:function c_J(d){this.a=d},
c_K:function c_K(d,e){this.a=d
this.b=e},
c_L:function c_L(d){this.a=d},
c_M:function c_M(d){this.a=d},
c_O:function c_O(d){this.a=d},
c_N:function c_N(d,e,f){this.a=d
this.b=e
this.c=f},
Rz:function Rz(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b05:function b05(d,e){this.a=d
this.b=e},
b02:function b02(d){this.a=d},
b04:function b04(d){this.a=d},
b03:function b03(d){this.a=d},
b06:function b06(d){this.a=d},
dAE(d){return new C.w4(d,A.E(y.N,y.F),new A.aa(A.jl(0,0),0,!1))},
d0U(d){var x,w=J.a6(d)
if(w.gY(d))return null
x=w.dq(d,new C.cUt(),y.N).bv(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
w4:function w4(d,e,f){var _=this
_.x=d
_.y=null
_.z=e
_.Q=null
_.as=f
_.b=null},
bFd:function bFd(){},
bFe:function bFe(d){this.a=d},
bFb:function bFb(){},
bFc:function bFc(){},
bFf:function bFf(d,e){this.a=d
this.b=e},
bFg:function bFg(d){this.a=d},
bFa:function bFa(d){this.a=d},
bFj:function bFj(){},
bFk:function bFk(){},
bFh:function bFh(){},
bFi:function bFi(){},
cUt:function cUt(){},
a_R(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a_R=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a4(D.bZJ)
x=1
break}x=3
return A.d(A.bP(null,new C.cTN(A.dp(h,0,A.em(12,"count",y.r),A.a8(h).c).bv(0)),!1,d,!0,!0,null,y.C),$async$a_R)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.ww(d,e,f,u.c,u.d,g,t),$async$a_R)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a_R,w)},
B7:function B7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cTN:function cTN(d){this.a=d},
cTM:function cTM(d,e){this.a=d
this.b=e},
cWo(d,e,f,g,h,i,j,k,l){return new C.aou(g,d,k,h,i,e,j,l,f,null)},
aou:function aou(d,e,f,g,h,i,j,k,l,m){var _=this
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
b0i:function b0i(){},
b0f:function b0f(d){this.a=d},
b0h:function b0h(d){this.a=d},
b0g:function b0g(d){this.a=d},
cHb(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.af)
v=new A.b8(16,16)
u=d[x]
w.push(new A.bI(1,B.at,A.y(t,A.x(A.a([A.h(u.a,1,B.Y,t,t,B.cg,t,t),B.aS,A.h(u.b,t,t,t,t,B.bj,B.a3,t)],s),B.u,B.h,B.l),B.r,t,t,new A.R(B.an,t,t,new A.cI(v,v,v,v),t,t,B.z),t,t,t,D.aug,t,t,t),t))
B.e.n(r,w)}return A.L(r,B.u,B.h,B.l,0,t)},
alb(d,e,f){var x,w=null
if(f){x=A.fY(w,w,w,w,w,w,w,w,w,B.x,w,w,w,w,B.aa,B.bi,w,w,B.dd,w)
x=new A.am(A.hu(A.h(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.cc(B.x,w,w,B.t,w,w,B.aa,w,w,B.dd)
x=new A.am(A.bE(A.h(d,w,w,w,w,w,w,w),e,x),w)}return A.aG(x,52,w)},
d_R(d,e,f,g){var x=null,w=y.p,v=A.a([new A.d6(1,B.b4,A.h(d,x,x,x,x,B.cg,B.a3,x),x)],w)
if(g)B.e.n(v,A.a([B.dM,D.Pc],w))
v=A.a([new A.ci(d,76,e,!1,!0,x),B.aB,A.L(v,B.u,B.h,B.J,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aS,A.h(f,x,x,x,x,B.L,B.a3,x)],w))
return new A.br(B.av,x,B.aA,B.y,A.a([new A.Q(B.iP,A.bZ(A.x(v,B.u,B.h,B.l),x,x),x),D.bPs],w),x)},
cGT(d,e){var x,w,v=null,u=A.aS(d,B.dS,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a0)
w.push(e[x])
B.e.n(s,w)}return A.bF(!0,new A.dZ(new A.aP(0,1/0,0,u.a.b*0.9),A.dW(A.x(s,B.E,B.h,B.l),B.y,v,B.ak,v,B.au),v),v,B.Z,!1)},
acD:function acD(d){this.a=d},
d3O(d){var x,w,v,u
for(x=new A.ce(d),w=y.E,x=new A.ah(x,x.gA(0),w.i("ah<U.E>")),w=w.i("U.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bDC[B.j.aD(v,5)]},
cWn(d,e,f,g,h,i,j){return new C.aot(d,i,f,e,g,j,h,null)},
zz:function zz(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aot:function aot(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b08:function b08(d,e){this.a=d
this.b=e},
b09:function b09(d,e){this.a=d
this.b=e},
b0b:function b0b(){},
b0a:function b0a(d){this.a=d},
b07:function b07(d,e){this.a=d
this.b=e},
RA:function RA(d,e){this.c=d
this.a=e},
Ky:function Ky(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aeZ:function aeZ(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
c8N:function c8N(d,e){this.a=d
this.b=e},
bpc:function bpc(d,e){this.a=d
this.b=e},
aYX:function aYX(){},
aYY:function aYY(){},
am1:function am1(){},
IJ:function IJ(){},
b0O:function b0O(d,e){this.a=d
this.b=e},
acC:function acC(){},
d7D(d,e,f,g,h,i,j,k){return new C.a5N(A.dMm(C.dN5(),i,j),d,g,h,e,A.alz(e),f,i.i("@<0>").b7(j).b7(k).i("a5N<1,2,3>"))},
bk4(d,e,f,g,h,i,j,k,l,m){return new A.xV(d,h,f,j,k,g,e,i,l.i("@<0>").b7(m).i("xV<1,2>"))},
a5N:function a5N(d,e,f,g,h,i,j,k){var _=this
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
G=c[390]
H=c[180]
I=c[261]
K=c[156]
E=c[237]
L=c[172]
M=c[170]
N=c[271]
O=c[157]
P=c[436]
C=a.updateHolder(c[123],C)
D=c[231]
Q=c[388]
R=c[400]
F=c[229]
S=c[407]
C.IF.prototype={
gaq(d){return this.c}}
C.Og.prototype={
t(d){var x=null,w=A.a5(18),v=A.a5(18)
return A.f1(!1,w,!0,new A.Q(B.hF,A.x(A.a([A.y(x,A.aY(this.c,$.ay,x,x,26),B.r,x,x,new A.R(B.an,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aB,A.h(this.d,x,x,x,x,B.jo,x,x)],y.p),B.u,B.h,B.J),x),x,!0,x,x,x,x,x,x,x,x,new C.bKB(this,d),x,x,x,x,x,x,x)}}
C.ZP.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bwZ[x]
v=new A.b8(14,14)
s.push(A.f1(!1,new A.cI(v,v,v,v),!0,new A.Q(B.qb,A.asV(w,B.jC,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cz2(d,w),u,u,u,u,u,u,u))}return new A.Q(D.asH,A.x(A.a([D.c7L,B.S,A.T2(1,s,4,8,8,u,B.e_,!0)],t),B.G,B.h,B.J),u)}}
C.OU.prototype={
P(){return new C.aef(new A.aI(B.ao,$.ab()),D.ij)}}
C.aef.prototype={
ae(){this.ar()
this.HS("")},
m(){var x=this.d
x.a_$=$.ab()
x.X$=0
this.a7()},
HS(d){return this.bhg(d)},
bhg(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$HS=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c_J(s))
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
p=A.ajM("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aVO(p,null),$async$HS)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bo.j7(0,A.ji(A.jf(q.e)).bJ(0,q.w),null)),"data"))
s.p(new C.c_K(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c_L(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c_M(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$HS,w)},
t(d){var x=this,w=null,v=A.aS(d,w,y.w).w,u=A.cs(w,B.a8,!1,w,!0,B.y,w,A.cv(),x.d,w,w,w,w,w,2,D.aFh,B.a1,!0,w,!0,w,!1,w,B.aC,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaTM(),w,!1,w,w,!1,w,!0,w,B.ak,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.ax,w,B.b2,w,B.t2,w,w),t=x.r
if(t!=null)t=A.bZ(A.h(t,w,w,w,w,B.my,B.a3,w),w,w)
else t=x.f?D.bXW:M.bab(D.bYj,new C.c_O(x),x.e.length,w,w,!1)
return A.aG(new A.Q(D.asF,A.x(A.a([u,B.ac,A.a3(t,1),B.aB,D.ad3],y.p),B.G,B.h,B.l),w),v.a.b*0.62,w)}}
C.Rz.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aS(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b1(s.c,"asset:"))return A.asV(B.f.bC(s.c,6),B.jC,120,120)
if(p==="image"||p==="gif")return A.d4(r,A.hV(A.a5(16),new A.dZ(new A.aP(0,q,0,320),A.j0(s.c,new C.b03(q),B.bq,r,new C.b04(q),r,r),r),B.bh),B.a1,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b05(s,d),r,r,r,r,r,r,!1,B.aZ)
p=A.a5(16)
x=s.f
w=x?$.ay:B.an
v=A.a5(16)
u=A.aY(P.OM,x?B.t:$.ay,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.h(t,2,B.Y,r,r,A.aH(r,r,x?B.t:B.x,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.f1(!1,p,!0,A.y(r,A.L(A.a([u,B.ab,new A.d6(1,B.b4,t,r),B.bf,A.aY(B.vq,x?B.t:B.X,r,r,18)],y.p),B.u,B.h,B.J,0,r),B.r,r,new A.aP(0,q,0,1/0),new A.R(w,r,r,v,r,r,B.z),r,r,r,D.asa,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b06(s),r,r,r,r,r,r,r)},
gaq(d){return this.e}}
C.w4.prototype={
d0(){var x=this,w=y.T,v=A.eV(x).G(A.cB($.bc(),new C.bFd(),y.D,w),w)
A.eV(x).NR(new C.bFe(x))
if(v==null)return B.a8
w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.M_(0,"typing:"+x.x,B.yt).byt(new C.bFf(x,v),"typing")
w.PK(0)
x.y=w
x.Q=A.rn(B.hE,new C.bFg(x))
return B.a8},
akr(){var x,w=this,v=w.z
v.ef(v,new C.bFa(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c5(v,v.r,v.e,A.u(v).i("c5<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aT(w.gZ(0))||!B.e.e4(x,J.doe(w.gZ(0))))w.sZ(0,x)},
acN(d){var x,w=this,v=w.y,u=A.eV(w).a0(0,$.bc(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.cd(w.as).a<2e6)return
w.as=x
v.aet(0,"typing",A.S(["id",t,"name",d],y.N,y.z),B.GZ).cH(new C.bFj(),new C.bFk(),y.H)},
cZ(d){var x=this.y,w=A.eV(this).a0(0,$.bc(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.jl(0,0),0,!1)
x.aet(0,"typing",A.S(["id",v,"stop",!0],y.N,y.z),B.GZ).cH(new C.bFh(),new C.bFi(),y.H)}}
C.B7.prototype={}
C.aou.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.ci(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.d6(1,B.b4,A.h(s.c,1,B.Y,r,r,B.a5,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.dM,D.Pc],x))
w=A.a([A.L(w,B.u,B.h,B.l,0,r)],x)
v=s.y
if(v!=null){u=A.a5(999)
w.push(new A.Q(B.q5,A.y(r,A.h(v,1,r,r,r,B.jn,r,r),B.r,r,r,new A.R(B.d4,r,r,u,r,r,B.z),r,r,r,B.D7,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.h(v,1,B.Y,r,r,A.aH(r,r,B.X,r,r,r,r,r,r,r,r,13,r,r,B.b1,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.L(A.a([q,B.aj,A.a3(A.x(w,B.G,B.h,B.J),1)],x),B.u,B.h,B.l,0,r)
q=A.a([new A.d3(0,B.bn,B.x.c3(0.06),B.Gp,14)],y.V)
w=A.aS(d,B.b3,y.w).w
v=new C.b0i().$3(B.qq,"Voltar",new C.b0f(d))
u=s.r
v=A.a([v,B.aj,A.a3(u==null?t:A.aM(t,u,r),1)],x)
B.e.n(v,A.a([B.aj,A.Kv(A.y(B.H,R.Pg,B.r,r,r,r,r,44,r,r,r,r,44),r,new C.b0g(s),new C.b0h(s),r,D.bPo,"Mais op\xe7\xf5es",y.N)],x))
return A.y(r,A.x(A.a([A.L(v,B.u,B.h,B.l,0,r)],x),B.E,B.h,B.J),B.r,r,r,new A.R(B.t,r,r,B.tO,q,r,B.z),r,r,r,new A.a1(20,w.r.b+20,20,14),r,r,r)},
gaq(d){return this.c}}
C.acD.prototype={
t(d){return B.a9}}
C.zz.prototype={
t(d){var x=null,w=A.aS(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.x:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.Q(E.N8,A.h(v,x,x,x,x,A.aH(x,x,C.d3O(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.h(this.c,x,x,x,x,A.aH(x,x,s?B.t:B.x,x,x,x,x,x,x,x,x,15,x,x,B.bm,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.dZ(new A.aP(0,w.a.a*0.78,0,1/0),A.y(x,A.x(o,B.G,B.h,B.J),B.r,x,x,new A.R(r,x,x,new A.cI(F.yl,F.yl,new A.b8(q,q),new A.b8(p,p)),x,x,B.z),x,x,x,new A.a1(14,t,14,10),x,x,x),x)}}
C.aot.prototype={
aic(d){if(!O.GT(this.c.a.a)){d.O(y.q).f.a4(D.bZg)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.aM(A.y(B.H,I.vz,B.r,t,t,B.fc,t,44,t,t,t,t,44),u.e,t),B.ab],s))
x=A.a5(24)
w=A.aV(B.x,1.5)
r.push(A.a3(A.y(B.bl,A.cs(t,B.a8,!1,t,!0,B.y,t,A.cv(),u.c,t,t,t,t,t,2,A.iW(t,B.aP,t,B.Z,t,t,t,t,!0,B.aP,t,t,t,t,t,t,!1,t,t,t,t,B.aP,t,t,t,t,t,t,t,t,B.l4,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a1,!0,t,!0,t,!1,t,B.aC,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b08(u,d),t,!1,t,t,!1,t,!0,t,B.ak,t,t,t,t,t,t,t,t,t,t,t,B.ec,!0,B.ax,t,B.b2,t,B.a9E,t,t),B.r,t,t,new A.R(B.t,t,w,x,t,t,B.z),t,48,t,B.c7,t,t,t),1))
r.push(B.ab)
r.push(A.bj(t,!0,t,A.aM(A.y(B.H,D.aDS,B.r,t,t,B.fc,t,44,t,t,t,t,44),new C.b09(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a4,t))
v=A.L(r,B.u,B.h,B.l,0,t)
r=A.a([new A.d3(0,B.bn,B.x.c3(0.12),B.k6,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aG(A.KN(B.y,new C.b0a(u),w,t,B.iC,B.bP,new C.b0b()),34,t),B.ac],s))
x.push(v)
return A.y(t,A.bF(!0,new A.Q(B.eT,A.x(x,B.E,B.h,B.J),t),t,D.arH,!1),B.r,t,t,new A.R(B.t,t,t,B.pp,r,t,B.z),t,t,t,t,t,t,t)}}
C.RA.prototype={
t(d){var x=null,w=this.c
return A.an6(B.fv,w==null?D.bXl:new A.Q(D.asJ,A.bZ(A.h(w,x,x,x,x,B.kj,x,x),x,x),x),B.ca,B.aK)}}
C.Ky.prototype={
P(){return new C.aeZ()}}
C.aeZ.prototype={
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
aTP(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbA(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.c8N(w,x))},
b6v(){var x,w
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
r=A.a([A.y(B.H,D.aDM,B.r,t,t,D.afD,t,44,t,t,t,t,44)],r)
if(x){x=A.a5(10)
v=A.aV(B.x,2)
r.push(A.cf(t,A.y(B.H,A.h(""+s,t,t,t,t,B.jo,t,t),B.r,t,B.lq,new A.R(B.t,t,v,x,t,t,B.z),t,20,t,B.D4,t,t,t),t,t,t,-6,-6,t))}q.push(A.cf(16,A.bj(t,!0,t,A.aM(new A.br(B.av,t,B.aA,B.r,r,t),u.gb6u(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a4,t),t,t,t,20,t,t))}return new A.br(B.av,t,B.aA,B.y,q,t)}}
C.bpc.prototype={
I(){return"PopupMenuPosition."+this.b}}
C.aYX.prototype={
$1(d){return A.n1(d,null,!0,null,null,y.S,y.z)},
gXb(d){return D.ah0},
ayn(d,e,f,g,h){return this.gXb(this).$3$1(e,f,g,h)}}
C.aYY.prototype={
$3$1(d,e,f,g){return C.d7D(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.am1.prototype={}
C.IJ.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b0O(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.acC.prototype={}
C.a5N.prototype={}
var z=a.updateTypes(["~()","ZP(N)","OU(N)","D<~>(c)","t<c>()","w4(c)","xV<0^,1^>(0^(){$allTransitiveDependencies!A<hb>?,argument!M?,dependencies!A<hb>?,from!kR?,isAutoDispose!C,name!c?,retry!by?(v,M)?})<ft<1^>,M?>"])
C.cO2.prototype={
$1(d){var x=null,w=y.p
return new A.Q(D.atc,A.x(A.a([A.L(A.a([new C.Og(B.iX,"Foto","photo",x),new C.Og(D.aCf,"Ficheiro","file",x),new C.Og(N.jV,"Sticker","sticker",x),new C.Og(D.aC7,"GIF","gif",x)],w),B.u,B.a0D,B.l,0,x)],w),B.u,B.h,B.J),x)},
$S:68}
C.cO3.prototype={
$1(d){return D.cp3},
$S:z+1}
C.cO4.prototype={
$1(d){return D.cmp},
$S:z+2}
C.bKB.prototype={
$0(){return A.ao(this.b,!1).ao(this.a.e)},
$S:0}
C.cz2.prototype={
$0(){return A.ao(this.a,!1).ao(this.b)},
$S:0}
C.c_J.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c_K.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bi(this.b,y.P),v=A.u(w),w=new A.ah(w,w.gA(w),v.i("ah<U.E>")),u=y.f,v=v.i("U.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bo(s,new A.Y(A.a_(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.a_(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c_L.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c_M.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c_O.prototype={
$2(d,e){var x=null,w=this.a
return A.f1(!1,x,!0,A.hV(A.a5(10),A.j0(w.e[e].a,x,B.bq,x,x,x,x),B.bh),x,!0,x,x,x,x,x,x,x,x,new C.c_N(w,d,e),x,x,x,x,x,x,x)},
$S:1321}
C.c_N.prototype={
$0(){return A.ao(this.b,!1).ao(this.a.e[this.c].b)},
$S:0}
C.b05.prototype={
$0(){var x=y.H
return A.ao(this.b,!1).fM(A.tv(new C.b02(this.a),null,x),x)},
$S:0}
C.b02.prototype={
$1(d){var x=null
return A.ln(A.cW6(B.am,x,B.t,x),B.am,A.bZ(H.cXo(B.Z,A.oo(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1322}
C.b04.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1323}
C.b03.prototype={
$3(d,e,f){var x=null
return A.y(x,D.aE_,B.r,B.an,x,x,x,120,x,x,x,x,this.a)},
$S:69}
C.b06.prototype={
$0(){return A.ws(A.dy(this.a.c,0,null),B.o6,null)},
$S:0}
C.bFd.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bFe.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aJ(0)
x=w.y
w.y=null
if(x!=null){w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.y3(x).cH(new C.bFb(),new C.bFc(),y.H)}},
$S:0}
C.bFb.prototype={
$1(d){},
$S:118}
C.bFc.prototype={
$1(d){},
$S:14}
C.bFf.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.e_(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.w(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.w(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.K(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.Y(v,new A.aa(Date.now(),0,!1).e8(5e6)))}u.akr()},
$S:203}
C.bFg.prototype={
$1(d){return this.a.akr()},
$S:60}
C.bFa.prototype={
$2(d,e){return e.b.ff(this.a)},
$S:1324}
C.bFj.prototype={
$1(d){},
$S:264}
C.bFk.prototype={
$1(d){},
$S:14}
C.bFh.prototype={
$1(d){},
$S:264}
C.bFi.prototype={
$1(d){},
$S:14}
C.cUt.prototype={
$1(d){return B.e.gJ(d.split(" "))},
$S:25}
C.cTN.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.h(t.length===0?"Anexo":t,2,B.Y,r,r,B.Iy,r,r)
s=u.d
s=s==null?r:A.h(s,r,r,r,r,r,r,r)
p.push(A.jp(!1,B.Z,r,r,!0,r,r,r,!0,r,D.aDL,r,r,r,r,new C.cTM(d,u),!1,r,r,r,r,r,s,r,t,r,E.Pa,r))}return A.bF(!0,new A.Q(D.asI,A.x(A.a([D.car,B.ar,D.cbt,B.M,new A.d6(1,B.b4,A.cX(p,r,r,r,r,!1,!0),r)],q),B.G,B.h,B.J),r),r,B.Z,!0)},
$S:31}
C.cTM.prototype={
$0(){return A.ao(this.a,!1).ao(this.b)},
$S:0}
C.b0i.prototype={
$3(d,e,f){var x=null
return A.kY(A.aM(A.y(B.H,d,B.r,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1325}
C.b0f.prototype={
$0(){return A.ii(this.a,!1)},
$S:0}
C.b0h.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b0g.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u].a
r.push(A.bpb(A.h(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bPg)
return r},
$S:66}
C.b08.prototype={
$1(d){return this.a.aic(this.b)},
$S:3}
C.b09.prototype={
$0(){return this.a.aic(this.b)},
$S:0}
C.b0b.prototype={
$2(d,e){return B.ab},
$S:88}
C.b0a.prototype={
$2(d,e){var x=null,w=this.a,v=A.a5(17),u=A.aV(B.x,1.5)
return A.aM(A.y(B.H,A.h(w.w[e],x,x,x,x,B.dx,x,x),B.r,x,x,new A.R(B.t,x,u,v,x,x,B.z),x,34,x,B.cz,x,x,x),new C.b07(w,e),x)},
$S:165}
C.b07.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.c8N.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b0O.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("IJ.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.aef.prototype,"gaTM","HS",3)
w(C,"dO2","dAE",5)
v(C.w4.prototype,"giG","d0",4)
var t
v(t=C.aeZ.prototype,"ga1q","aTP",0)
v(t,"gb6u","b6v",0)
u(C,"dN5",1,function(){return{$allTransitiveDependencies:B.cL,argument:B.cL,dependencies:B.cL,from:B.cL,isAutoDispose:B.cL,name:B.cL,retry:B.cL}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bk4",function(d,e,f,g,h,i,j,k){return C.bk4(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bk4(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bk4(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.M,[C.IF,C.B7,C.aYX,C.aYY,C.am1])
w(A.bv,[C.cO2,C.cO3,C.cO4,C.b02,C.b04,C.b03,C.bFd,C.bFb,C.bFc,C.bFf,C.bFg,C.bFj,C.bFk,C.bFh,C.bFi,C.cUt,C.cTN,C.b0i,C.b0h,C.b0g,C.b08])
w(A.G,[C.Og,C.ZP,C.Rz,C.aou,C.acD,C.zz,C.aot,C.RA])
w(A.bU,[C.bKB,C.cz2,C.c_J,C.c_K,C.c_L,C.c_M,C.c_N,C.b05,C.b06,C.bFe,C.cTM,C.b0f,C.b09,C.b07,C.c8N,C.b0O])
w(A.H,[C.OU,C.Ky])
w(A.Z,[C.aef,C.aeZ])
w(A.cL,[C.c_O,C.bFa,C.b0b,C.b0a])
v(C.w4,A.ft)
v(C.bpc,A.fm)
v(C.acC,A.kR)
v(C.IJ,C.acC)
v(C.a5N,C.IJ)
x(C.acC,C.am1)})()
A.bD(b.typeUniverse,JSON.parse('{"ZP":{"G":[],"e":[],"f":[]},"OU":{"H":[],"e":[],"f":[]},"Og":{"G":[],"e":[],"f":[]},"aef":{"Z":["OU"]},"Rz":{"G":[],"e":[],"f":[]},"w4":{"ft":["t<c>"]},"aou":{"G":[],"e":[],"f":[]},"acD":{"G":[],"e":[],"f":[]},"Ky":{"H":[],"e":[],"f":[]},"zz":{"G":[],"e":[],"f":[]},"aot":{"G":[],"e":[],"f":[]},"RA":{"G":[],"e":[],"f":[]},"aeZ":{"Z":["Ky"]},"IJ":{"kR":[],"hb":[],"He":[],"lP":[]},"a5N":{"IJ":["1","2","2","3","2","xV<1,2>"],"kR":[],"hb":[],"He":[],"lP":[],"IJ.0":"1"}}'))
A.Q7(b.typeUniverse,JSON.parse('{"am1":5,"acC":6}'))
var y=(function rtii(){var x=A.B
return{D:x("cH"),E:x("ce"),V:x("r<d3>"),X:x("r<pF<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dS"),S:x("ft<@>"),F:x("+(c,aa)"),C:x("B7"),N:x("c"),q:x("dr"),z:x("@"),r:x("v"),B:x("IF?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cb2=new A.F("Powered by GIPHY",null,G.Iw,null,null,null,null,null,null,null)
D.ad3=new A.dc(B.dT,null,null,D.cb2,null)
D.afD=new A.R(B.x,null,null,null,B.k_,null,B.aq)
D.KH=new C.aYX()
D.ah0=new C.aYY()
D.arH=new A.a1(0,0,0,24)
D.asa=new A.a1(12,10,14,10)
D.asF=new A.a1(16,16,16,12)
D.asH=new A.a1(16,16,16,24)
D.asI=new A.a1(16,16,16,8)
D.asJ=new A.a1(16,2,16,8)
D.atc=new A.a1(20,18,20,24)
D.aug=new A.a1(8,12,8,12)
D.aC7=new A.b2(57404,"HeroiconsSolid",null,!1)
D.aCf=new A.b2(57436,"HeroiconsSolid",null,!1)
D.Pc=new A.b3(B.hJ,18,B.bE,null,"Verificado",null)
D.aDL=new A.b3(B.fh,null,B.X,null,null,null)
D.aBY=new A.b2(57347,"HeroiconsSolid",null,!1)
D.aDM=new A.b3(D.aBY,20,B.t,null,null,null)
D.aDS=new A.b3(B.nZ,20,B.t,null,null,null)
D.aE_=new A.b3(B.iX,null,B.X,null,null,null)
D.aCS=new A.b3(B.vt,null,null,null,null,null)
D.aFh=new A.dE(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aCS,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bwZ=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bze=x([],A.B("r<dbm>"))
D.bzi=x([],A.B("r<+(c,~())>"))
D.ij=x([],y.L)
D.amn=new A.W(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.C)
D.ana=new A.W(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.C)
D.aoc=new A.W(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.C)
D.amO=new A.W(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.C)
D.bDC=x([D.amn,B.d5,D.ana,D.aoc,D.amO],A.B("r<W>"))
D.bPg=new A.jN("report",!0,Q.aaO,null,A.B("jN<c>"))
D.bPo=new C.bpc(1,"under")
D.cls=new C.acD(null)
D.bPs=new A.eT(null,0,0,null,null,null,D.cls,null)
D.bXl=new A.bQ(1/0,null,null,null)
D.bXW=new L.Bm(12,3,null)
D.bYj=new A.Bp(3,6,6,1,null)
D.caJ=new A.F("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.bZg=new A.bH(D.caJ,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.cco=new A.F("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.bZl=new A.bH(D.cco,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.c9r=new A.F("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.bZJ=new A.bH(D.c9r,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.c7L=new A.F("Stickers",null,B.a5,null,null,null,null,null,null,null)
D.car=new A.F("Que mensagem queres denunciar?",null,B.fT,null,null,null,null,null,null,null)
D.cbt=new A.F("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.L,null,null,null,null,null,null,null)
D.cmp=new C.OU(null)
D.cp3=new C.ZP(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0U","CP",()=>D.KH.ayn(0,C.dO2(),A.B("w4"),A.B("t<c>"),y.N))})()};
(a=>{a["5FR3QxPzIV62PnxVBfdXhVSSMZM="]=a.current})($__dart_deferred_initializers__);