((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,Q,C={
dJd(){var x,w=$.I7(),v=J.nO(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aP(B.j.hC(w.py(256),16),2,"0")
return B.e.hg(v)},
aVf(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aVf=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.Q()
q=r.b
q===$&&A.b()
q=q.gbq().e.a
u=(q==null?null:q.r).a
t=B.f.u(e,".")?B.e.ga5(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dJd()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.S("chat-attachments")
x=3
return A.d(q.yf(s,d,new A.qB("3600",!1,f)),$async$aVf)
case 3:r=r.b.ay
r===$&&A.b()
v=r.S("chat-attachments").Cg(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aVf,w)},
deX(d){var x,w=B.e.ga5(d.split(".")).toLowerCase()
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
return A.d(A.bO(null,new C.cOy(),!1,d,!0,!1,null,l),$async$rG)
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
return A.d(new A.mZ().aBv(85,2048,B.fK),$async$rG)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.kb(),$async$rG)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fb(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aVf(t,s,C.deX(s)),$async$rG)
case 12:v=new j.IH(f,r,s)
x=1
break
case 7:x=13
return A.d($.djy().xV(D.bz7,null,null),$async$rG)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.kb(),$async$rG)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a3(D.bZB)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.c6(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbtF(p))
if(B.f.fb(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aVf(t,l,C.deX(l)),$async$rG)
case 15:v=new j.IH(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bO(null,new C.cOz(),!1,d,!0,!1,null,l),$async$rG)
case 16:n=f
v=n==null?null:new C.IH("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bO(null,new C.cOA(),!1,d,!0,!0,null,l),$async$rG)
case 17:m=f
v=m==null?null:new C.IH(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rG,w)},
IH:function IH(d,e,f){this.a=d
this.b=e
this.c=f},
cOy:function cOy(){},
cOz:function cOz(){},
cOA:function cOA(){},
Of:function Of(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bKf:function bKf(d,e){this.a=d
this.b=e},
ZG:function ZG(d){this.a=d},
czk:function czk(d,e){this.a=d
this.b=e},
OR:function OR(d){this.a=d},
ae4:function ae4(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c_r:function c_r(d){this.a=d},
c_s:function c_s(d,e){this.a=d
this.b=e},
c_t:function c_t(d){this.a=d},
c_u:function c_u(d){this.a=d},
c_w:function c_w(d){this.a=d},
c_v:function c_v(d,e,f){this.a=d
this.b=e
this.c=f},
RB:function RB(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b00:function b00(d,e){this.a=d
this.b=e},
b_Y:function b_Y(d){this.a=d},
b0_:function b0_(d){this.a=d},
b_Z:function b_Z(d){this.a=d},
b01:function b01(d){this.a=d},
dBg(d){return new C.w4(d,A.F(y.N,y.F),new A.aa(A.jj(0,0),0,!1))},
d1q(d){var x,w=J.a6(d)
if(w.gY(d))return null
x=w.dm(d,new C.cV1(),y.N).bw(0)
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
bES:function bES(){},
bET:function bET(d){this.a=d},
bEQ:function bEQ(){},
bER:function bER(){},
bEU:function bEU(d,e){this.a=d
this.b=e},
bEV:function bEV(d){this.a=d},
bEP:function bEP(d){this.a=d},
bEY:function bEY(){},
bEZ:function bEZ(){},
bEW:function bEW(){},
bEX:function bEX(){},
cV1:function cV1(){},
a_J(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a_J=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a3(D.bZZ)
x=1
break}x=3
return A.d(A.bO(null,new C.cUl(A.da(h,0,A.e6(12,"count",y.r),A.a8(h).c).bw(0)),!1,d,!0,!0,null,y.C),$async$a_J)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.wy(d,e,f,u.c,u.d,g,t),$async$a_J)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a_J,w)},
Ba:function Ba(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cUl:function cUl(d){this.a=d},
cUk:function cUk(d,e){this.a=d
this.b=e},
cWW(d,e,f,g,h,i,j,k,l){return new C.aon(g,d,k,h,i,e,j,l,f,null)},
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
b0d:function b0d(){},
b0a:function b0a(d){this.a=d},
b0c:function b0c(d){this.a=d},
b0b:function b0b(d){this.a=d},
cHC(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.ae)
v=new A.b8(16,16)
u=d[x]
w.push(new A.bC(1,B.am,A.y(t,A.w(A.a([A.h(u.a,1,B.R,t,t,B.cb,t,t),B.aL,A.h(u.b,t,t,t,t,B.bp,B.a4,t)],s),B.u,B.h,B.k),B.r,t,t,new A.S(B.al,t,t,new A.cB(v,v,v,v),t,t,B.z),t,t,t,D.au0,t,t,t),t))
B.e.n(r,w)}return A.J(r,B.u,B.h,B.k,0,t)},
al4(d,e,f){var x,w=null
if(f){x=A.hl(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.af,B.b9,w,w,B.d9,w)
x=new A.an(A.hw(A.h(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.cc(B.a2,w,w,B.t,w,w,B.af,w,w,B.d9)
x=new A.an(A.bD(A.h(d,w,w,w,w,w,w,w),e,x),w)}return A.aB(x,52,w)},
d0n(d,e,f,g){var x=null,w=y.p,v=A.a([new A.d0(1,B.b5,A.h(d,x,x,x,x,B.cb,B.a4,x),x)],w)
if(g)B.e.n(v,A.a([B.dA,D.Pm],w))
v=A.a([new A.cj(d,76,e,!1,!0,x),B.aD,A.J(v,B.u,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aL,A.h(f,x,x,x,x,B.L,B.a4,x)],w))
return A.bH(B.au,A.a([new A.P(B.iW,A.bV(A.w(v,B.u,B.h,B.k),x,x),x),D.bPn],w),B.x,B.ay,x)},
cHj(d,e){var x,w,v=null,u=A.aP(d,B.dp,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.Z)
w.push(e[x])
B.e.n(s,w)}return A.bF(!0,new A.dX(new A.aR(0,1/0,0,u.a.b*0.9),A.dZ(A.w(s,B.E,B.h,B.k),B.x,v,B.ap,v,B.av),v),v,B.Y,!1)},
acw:function acw(d){this.a=d},
d4j(d){var x,w,v,u
for(x=new A.cf(d),w=y.E,x=new A.af(x,x.gA(0),w.i("af<U.E>")),w=w.i("U.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bDu[B.j.aD(v,5)]},
cWV(d,e,f,g,h,i,j){return new C.aom(d,i,f,e,g,j,h,null)},
zC:function zC(d,e,f,g){var _=this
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
b03:function b03(d,e){this.a=d
this.b=e},
b04:function b04(d,e){this.a=d
this.b=e},
b06:function b06(){},
b05:function b05(d){this.a=d},
b02:function b02(d,e){this.a=d
this.b=e},
RC:function RC(d,e){this.c=d
this.a=e},
KB:function KB(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aeP:function aeP(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
c8O:function c8O(d,e){this.a=d
this.b=e},
boR:function boR(d,e){this.a=d
this.b=e},
aYS:function aYS(){},
aYT:function aYT(){},
alW:function alW(){},
IL:function IL(){},
b0J:function b0J(d,e){this.a=d
this.b=e},
acv:function acv(){},
d86(d,e,f,g,h,i,j,k){return new C.a5B(A.dN2(C.dNM(),i,j),d,g,h,e,A.alt(e),f,i.i("@<0>").b7(j).b7(k).i("a5B<1,2,3>"))},
bjR(d,e,f,g,h,i,j,k,l,m){return new A.y0(d,h,f,j,k,g,e,i,l.i("@<0>").b7(m).i("y0<1,2>"))},
a5B:function a5B(d,e,f,g,h,i,j,k){var _=this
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
G=c[380]
H=c[179]
I=c[252]
K=c[154]
E=c[230]
L=c[169]
M=c[167]
N=c[260]
O=c[247]
P=c[155]
Q=c[424]
C=a.updateHolder(c[121],C)
D=c[224]
R=c[376]
S=c[390]
F=c[222]
T=c[396]
C.IH.prototype={
gan(d){return this.c}}
C.Of.prototype={
t(d){var x=null,w=A.a5(18),v=A.a5(18)
return A.fy(!1,w,!0,new A.P(B.hF,A.w(A.a([A.y(x,A.aZ(this.c,$.ay,x,x,26),B.r,x,x,new A.S(B.al,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aD,A.h(this.d,x,x,x,x,B.iA,x,x)],y.p),B.u,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bKf(this,d),x,x,x,x,x,x,x)}}
C.ZG.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bwK[x]
v=new A.b8(14,14)
s.push(A.fy(!1,new A.cB(v,v,v,v),!0,new A.P(B.qe,A.asQ(w,B.jI,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.czk(d,w),u,u,u,u,u,u,u))}return new A.P(D.asr,A.w(A.a([D.c85,B.V,A.T6(1,s,4,8,8,u,B.e0,!0)],t),B.G,B.h,B.I),u)}}
C.OR.prototype={
R(){return new C.ae4(new A.aL(B.ar,$.ab()),D.im)}}
C.ae4.prototype={
ag(){this.aq()
this.HQ("")},
m(){var x=this.d
x.a0$=$.ab()
x.X$=0
this.a8()},
HQ(d){return this.bhg(d)},
bhg(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$HQ=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c_r(s))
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
p=A.ajG("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aVG(p,null),$async$HQ)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bo.j7(0,A.jg(A.jd(q.e)).bJ(0,q.w),null)),"data"))
s.p(new C.c_s(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c_t(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c_u(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$HQ,w)},
t(d){var x=this,w=null,v=A.aP(d,w,y.w).w,u=A.cz(w,B.ab,!1,w,!0,B.x,w,A.cA(),x.d,w,w,w,w,w,2,D.aF8,B.a1,!0,w,!0,w,!1,w,B.aE,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaTJ(),w,!1,w,w,!1,w,!0,w,B.ap,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.az,w,B.b7,w,B.rY,w,w),t=x.r
if(t!=null)t=A.bV(A.h(t,w,w,w,w,B.mG,B.a4,w),w,w)
else t=x.f?D.bYa:M.ba1(D.bYy,new C.c_w(x),x.e.length,w,w,!1)
return A.aB(new A.P(D.asp,A.w(A.a([u,B.ad,A.a_(t,1),B.aD,D.ad8],y.p),B.G,B.h,B.k),w),v.a.b*0.62,w)}}
C.RB.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aP(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b2(s.c,"asset:"))return A.asQ(B.f.bB(s.c,6),B.jI,120,120)
if(p==="image"||p==="gif")return A.d3(r,A.i5(A.a5(16),new A.dX(new A.aR(0,q,0,320),A.iI(s.c,new C.b_Z(q),B.bm,r,new C.b0_(q),r,r),r)),B.a1,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b00(s,d),r,r,r,r,r,r,!1,B.b1)
p=A.a5(16)
x=s.f
w=x?$.ay:B.al
v=A.a5(16)
u=A.aZ(Q.ON,x?B.t:$.ay,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.h(t,2,B.R,r,r,A.aM(r,r,x?B.t:B.y,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fy(!1,p,!0,A.y(r,A.J(A.a([u,B.ac,new A.d0(1,B.b5,t,r),B.b4,A.aZ(B.vp,x?B.t:B.a_,r,r,18)],y.p),B.u,B.h,B.I,0,r),B.r,r,new A.aR(0,q,0,1/0),new A.S(w,r,r,v,r,r,B.z),r,r,r,D.arW,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b01(s),r,r,r,r,r,r,r)},
gan(d){return this.e}}
C.w4.prototype={
d_(){var x=this,w=y.T,v=A.eS(x).F(A.cy($.bc(),new C.bES(),y.D,w),w)
A.eS(x).NL(new C.bET(x))
if(v==null)return B.ab
w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.LW(0,"typing:"+x.x,B.yw).byy(new C.bEU(x,v),"typing")
w.PC(0)
x.y=w
x.Q=A.rp(B.hE,new C.bEV(x))
return B.ab},
akm(){var x,w=this,v=w.z
v.ee(v,new C.bEP(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c4(v,v.r,v.e,A.u(v).i("c4<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aS(w.gZ(0))||!B.e.e3(x,J.doP(w.gZ(0))))w.sZ(0,x)},
acL(d){var x,w=this,v=w.y,u=A.eS(w).a_(0,$.bc(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.c0(w.as).a<2e6)return
w.as=x
v.aeq(0,"typing",A.R(["id",t,"name",d],y.N,y.z),B.GQ).cD(new C.bEY(),new C.bEZ(),y.H)},
cX(d){var x=this.y,w=A.eS(this).a_(0,$.bc(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.jj(0,0),0,!1)
x.aeq(0,"typing",A.R(["id",v,"stop",!0],y.N,y.z),B.GQ).cD(new C.bEW(),new C.bEX(),y.H)}}
C.Ba.prototype={}
C.aon.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cj(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.d0(1,B.b5,A.h(s.c,1,B.R,r,r,B.a5,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.dA,D.Pm],x))
w=A.a([A.J(w,B.u,B.h,B.k,0,r)],x)
v=s.y
if(v!=null){u=A.a5(999)
w.push(new A.P(B.qb,A.y(r,A.h(v,1,r,r,r,B.js,r,r),B.r,r,r,new A.S(B.dt,r,r,u,r,r,B.z),r,r,r,B.D3,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.h(v,1,B.R,r,r,A.aM(r,r,B.a_,r,r,r,r,r,r,r,r,13,r,r,B.b3,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.J(A.a([q,B.ag,A.a_(A.w(w,B.G,B.h,B.I),1)],x),B.u,B.h,B.k,0,r)
q=A.a([new A.eZ(0,B.cQ,B.y.cc(0.06),B.a1w,14)],y.V)
w=A.aP(d,B.b2,y.w).w
v=new C.b0d().$3(B.qr,"Voltar",new C.b0a(d))
u=s.r
v=A.a([v,B.ag,A.a_(u==null?t:A.aH(t,u,r),1)],x)
B.e.n(v,A.a([B.ag,A.Ky(A.y(B.H,S.Ph,B.r,r,r,r,r,44,r,r,r,r,44),r,new C.b0b(s),new C.b0c(s),r,D.bPj,"Mais op\xe7\xf5es",y.N)],x))
return A.y(r,A.w(A.a([A.J(v,B.u,B.h,B.k,0,r)],x),B.E,B.h,B.I),B.r,r,r,new A.S(B.t,r,r,B.tJ,q,r,B.z),r,r,r,new A.Z(20,w.r.b+20,20,14),r,r,r)},
gan(d){return this.c}}
C.acw.prototype={
t(d){return B.a9}}
C.zC.prototype={
t(d){var x=null,w=A.aP(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.P(E.N5,A.h(v,x,x,x,x,A.aM(x,x,C.d4j(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.h(this.c,x,x,x,x,A.aM(x,x,s?B.t:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bj,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.dX(new A.aR(0,w.a.a*0.78,0,1/0),A.y(x,A.w(o,B.G,B.h,B.I),B.r,x,x,new A.S(r,x,x,new A.cB(F.yp,F.yp,new A.b8(q,q),new A.b8(p,p)),x,x,B.z),x,x,x,new A.Z(14,t,14,10),x,x,x),x)}}
C.aom.prototype={
ai8(d){if(!P.GY(this.c.a.a)){d.O(y.q).f.a3(D.bZw)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.aH(A.y(B.H,I.vz,B.r,t,t,B.ff,t,44,t,t,t,t,44),u.e,t),B.ac],s))
x=A.a5(24)
w=A.aY(B.y,1.5)
r.push(A.a_(A.y(B.bl,A.cz(t,B.ab,!1,t,!0,B.x,t,A.cA(),u.c,t,t,t,t,t,2,A.j5(t,B.aM,t,B.Y,t,t,t,t,!0,B.aM,t,t,t,t,t,t,!1,t,t,t,t,B.aM,t,t,t,t,t,t,t,t,B.la,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a1,!0,t,!0,t,!1,t,B.aE,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b03(u,d),t,!1,t,t,!1,t,!0,t,B.ap,t,t,t,t,t,t,t,t,t,t,t,B.e2,!0,B.az,t,B.b7,t,B.a9G,t,t),B.r,t,t,new A.S(B.t,t,w,x,t,t,B.z),t,48,t,B.cc,t,t,t),1))
r.push(B.ac)
r.push(A.bq(t,!0,t,A.aH(A.y(B.H,D.aDC,B.r,t,t,B.ff,t,44,t,t,t,t,44),new C.b04(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a6,t))
v=A.J(r,B.u,B.h,B.k,0,t)
r=A.a([new A.eZ(0,B.cQ,B.y.cc(0.12),B.kR,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aB(A.EK(B.x,new C.b05(u),w,t,B.hA,B.by,new C.b06()),34,t),B.ad],s))
x.push(v)
return A.y(t,A.bF(!0,new A.P(B.eU,A.w(x,B.E,B.h,B.I),t),t,D.art,!1),B.r,t,t,new A.S(B.t,t,t,B.pt,r,t,B.z),t,t,t,t,t,t,t)}}
C.RC.prototype={
t(d){var x=null,w=this.c
return A.an_(B.fx,w==null?D.bXB:new A.P(D.ast,A.bV(A.h(w,x,x,x,x,B.kg,x,x),x,x),x),B.c5,B.aR)}}
C.KB.prototype={
R(){return new C.aeP()}}
C.aeP.prototype={
ag(){var x,w=this
w.aq()
x=w.a
w.e=x.d
x.c.am(0,w.ga1m())},
bi(d){var x,w,v=this
v.bC(d)
x=d.c
if(x!==v.a.c){w=v.ga1m()
x.a1(0,w)
v.a.c.am(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.a1(0,this.ga1m())
this.a8()},
aTM(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbA(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.c8O(w,x))},
b6r(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aP(x,null,y.w).w
w=this.a
if(x.ax)w.c.fP(0)
else w.c.hK(0,B.el,T.CG)},
t(d){var x,w,v,u=this,t=null,s=B.j.ah(u.a.d-u.e,0,99),r=y.p,q=A.a([A.ir(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.y(B.H,D.aDw,B.r,t,t,D.afU,t,44,t,t,t,t,44)],r)
if(x){x=A.a5(10)
v=A.aY(B.y,2)
r.push(A.c9(t,A.y(B.H,A.h(""+s,t,t,t,t,B.iA,t,t),B.r,t,B.lv,new A.S(B.t,t,v,x,t,t,B.z),t,20,t,O.D0,t,t,t),t,t,t,-6,-6,t))}q.push(A.c9(16,A.bq(t,!0,t,A.aH(A.bH(B.au,r,B.r,B.ay,t),u.gb6q(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a6,t),t,t,t,20,t,t))}return A.bH(B.au,q,B.x,B.ay,t)}}
C.boR.prototype={
I(){return"PopupMenuPosition."+this.b}}
C.aYS.prototype={
$1(d){return A.n6(d,null,!0,null,null,y.S,y.z)},
gX7(d){return D.agJ},
ayj(d,e,f,g,h){return this.gX7(this).$3$1(e,f,g,h)}}
C.aYT.prototype={
$3$1(d,e,f,g){return C.d86(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.alW.prototype={}
C.IL.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b0J(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.acv.prototype={}
C.a5B.prototype={}
var z=a.updateTypes(["~()","ZG(M)","OR(M)","D<~>(c)","t<c>()","w4(c)","y0<0^,1^>(0^(){$allTransitiveDependencies!z<h9>?,argument!N?,dependencies!z<h9>?,from!kN?,isAutoDispose!B,name!c?,retry!bu?(v,N)?})<fq<1^>,N?>"])
C.cOy.prototype={
$1(d){var x=null,w=y.p
return new A.P(D.at0,A.w(A.a([A.J(A.a([new C.Of(B.j3,"Foto","photo",x),new C.Of(D.aC1,"Ficheiro","file",x),new C.Of(N.jX,"Sticker","sticker",x),new C.Of(D.aBU,"GIF","gif",x)],w),B.u,B.a0H,B.k,0,x)],w),B.u,B.h,B.I),x)},
$S:65}
C.cOz.prototype={
$1(d){return D.cpj},
$S:z+1}
C.cOA.prototype={
$1(d){return D.cmI},
$S:z+2}
C.bKf.prototype={
$0(){return A.ao(this.b,!1).ap(this.a.e)},
$S:0}
C.czk.prototype={
$0(){return A.ao(this.a,!1).ap(this.b)},
$S:0}
C.c_r.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c_s.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bd(this.b,y.P),v=A.u(w),w=new A.af(w,w.gA(w),v.i("af<U.E>")),u=y.f,v=v.i("U.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bf(s,new A.W(A.X(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.X(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c_t.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c_u.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c_w.prototype={
$2(d,e){var x=null,w=this.a
return A.fy(!1,x,!0,A.i5(A.a5(10),A.iI(w.e[e].a,x,B.bm,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c_v(w,d,e),x,x,x,x,x,x,x)},
$S:1334}
C.c_v.prototype={
$0(){return A.ao(this.b,!1).ap(this.a.e[this.c].b)},
$S:0}
C.b00.prototype={
$0(){var x=y.H
return A.ao(this.b,!1).fE(A.tt(new C.b_Y(this.a),null,x),x)},
$S:0}
C.b_Y.prototype={
$1(d){var x=null
return A.li(A.cWE(B.ao,x,B.t,x),B.ao,A.bV(H.cXU(B.Y,A.m7(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1335}
C.b0_.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1336}
C.b_Z.prototype={
$3(d,e,f){var x=null
return A.y(x,D.aDM,B.r,B.al,x,x,x,120,x,x,x,x,this.a)},
$S:50}
C.b01.prototype={
$0(){return A.rE(A.dn(this.a.c,0,null),B.kL,null)},
$S:0}
C.bES.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bET.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aK(0)
x=w.y
w.y=null
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.y3(x).cD(new C.bEQ(),new C.bER(),y.H)}},
$S:0}
C.bEQ.prototype={
$1(d){},
$S:119}
C.bER.prototype={
$1(d){},
$S:14}
C.bEU.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.dY(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.x(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.x(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.K(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.W(v,new A.aa(Date.now(),0,!1).dK(5e6)))}u.akm()},
$S:231}
C.bEV.prototype={
$1(d){return this.a.akm()},
$S:55}
C.bEP.prototype={
$2(d,e){return e.b.f4(this.a)},
$S:1337}
C.bEY.prototype={
$1(d){},
$S:289}
C.bEZ.prototype={
$1(d){},
$S:14}
C.bEW.prototype={
$1(d){},
$S:289}
C.bEX.prototype={
$1(d){},
$S:14}
C.cV1.prototype={
$1(d){return B.e.gJ(d.split(" "))},
$S:24}
C.cUl.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.H)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.h(t.length===0?"Anexo":t,2,B.R,r,r,B.Ir,r,r)
s=u.d
s=s==null?r:A.h(s,r,r,r,r,r,r,r)
p.push(A.jo(!1,B.Y,r,r,!0,r,r,r,!0,r,D.aDv,r,r,r,r,new C.cUk(d,u),!1,r,r,r,r,r,s,r,t,r,E.Pd,r))}return A.bF(!0,new A.P(D.ass,A.w(A.a([D.caO,B.aw,D.cbP,B.M,new A.d0(1,B.b5,A.d6(p,r,r,r,!1,!0),r)],q),B.G,B.h,B.I),r),r,B.Y,!0)},
$S:29}
C.cUk.prototype={
$0(){return A.ao(this.a,!1).ap(this.b)},
$S:0}
C.b0d.prototype={
$3(d,e,f){var x=null
return A.kX(A.aH(A.y(B.H,d,B.r,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1338}
C.b0a.prototype={
$0(){return A.i2(this.a,!1)},
$S:0}
C.b0c.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.H)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b0b.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.H)(x),++u){t=x[u].a
r.push(A.boQ(A.h(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bPb)
return r},
$S:62}
C.b03.prototype={
$1(d){return this.a.ai8(this.b)},
$S:3}
C.b04.prototype={
$0(){return this.a.ai8(this.b)},
$S:0}
C.b06.prototype={
$2(d,e){return B.ac},
$S:75}
C.b05.prototype={
$2(d,e){var x=null,w=this.a,v=A.a5(17),u=A.aY(B.y,1.5)
return A.aH(A.y(B.H,A.h(w.w[e],x,x,x,x,B.dE,x,x),B.r,x,x,new A.S(B.t,x,u,v,x,x,B.z),x,34,x,B.cw,x,x,x),new C.b02(w,e),x)},
$S:172}
C.b02.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.c8O.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b0J.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("IL.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.ae4.prototype,"gaTJ","HQ",3)
w(C,"dOK","dBg",5)
v(C.w4.prototype,"giG","d_",4)
var t
v(t=C.aeP.prototype,"ga1m","aTM",0)
v(t,"gb6q","b6r",0)
u(C,"dNM",1,function(){return{$allTransitiveDependencies:B.cH,argument:B.cH,dependencies:B.cH,from:B.cH,isAutoDispose:B.cH,name:B.cH,retry:B.cH}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bjR",function(d,e,f,g,h,i,j,k){return C.bjR(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bjR(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bjR(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.N,[C.IH,C.Ba,C.aYS,C.aYT,C.alW])
w(A.bx,[C.cOy,C.cOz,C.cOA,C.b_Y,C.b0_,C.b_Z,C.bES,C.bEQ,C.bER,C.bEU,C.bEV,C.bEY,C.bEZ,C.bEW,C.bEX,C.cV1,C.cUl,C.b0d,C.b0c,C.b0b,C.b03])
w(A.G,[C.Of,C.ZG,C.RB,C.aon,C.acw,C.zC,C.aom,C.RC])
w(A.bS,[C.bKf,C.czk,C.c_r,C.c_s,C.c_t,C.c_u,C.c_v,C.b00,C.b01,C.bET,C.cUk,C.b0a,C.b04,C.b02,C.c8O,C.b0J])
w(A.I,[C.OR,C.KB])
w(A.a2,[C.ae4,C.aeP])
w(A.cI,[C.c_w,C.bEP,C.b06,C.b05])
v(C.w4,A.fq)
v(C.boR,A.fi)
v(C.acv,A.kN)
v(C.IL,C.acv)
v(C.a5B,C.IL)
x(C.acv,C.alW)})()
A.bG(b.typeUniverse,JSON.parse('{"ZG":{"G":[],"e":[],"f":[]},"OR":{"I":[],"e":[],"f":[]},"Of":{"G":[],"e":[],"f":[]},"ae4":{"a2":["OR"]},"RB":{"G":[],"e":[],"f":[]},"w4":{"fq":["t<c>"]},"aon":{"G":[],"e":[],"f":[]},"acw":{"G":[],"e":[],"f":[]},"KB":{"I":[],"e":[],"f":[]},"zC":{"G":[],"e":[],"f":[]},"aom":{"G":[],"e":[],"f":[]},"RC":{"G":[],"e":[],"f":[]},"aeP":{"a2":["KB"]},"IL":{"kN":[],"h9":[],"Hk":[],"lM":[]},"a5B":{"IL":["1","2","2","3","2","y0<1,2>"],"kN":[],"h9":[],"Hk":[],"lM":[],"IL.0":"1"}}'))
A.ajx(b.typeUniverse,JSON.parse('{"alW":5,"acv":6}'))
var y=(function rtii(){var x=A.C
return{D:x("cH"),E:x("cf"),V:x("r<eZ>"),X:x("r<pD<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dQ"),S:x("fq<@>"),F:x("+(c,aa)"),C:x("Ba"),N:x("c"),q:x("dj"),z:x("@"),r:x("v"),B:x("IH?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cbn=new A.E("Powered by GIPHY",null,G.Ip,null,null,null,null,null,null,null)
D.ad8=new A.dt(B.e4,null,null,D.cbn,null)
D.afU=new A.S(B.y,null,null,null,B.j7,null,B.aq)
D.KC=new C.aYS()
D.agJ=new C.aYT()
D.art=new A.Z(0,0,0,24)
D.arW=new A.Z(12,10,14,10)
D.asp=new A.Z(16,16,16,12)
D.asr=new A.Z(16,16,16,24)
D.ass=new A.Z(16,16,16,8)
D.ast=new A.Z(16,2,16,8)
D.at0=new A.Z(20,18,20,24)
D.au0=new A.Z(8,12,8,12)
D.aBU=new A.b3(57404,"HeroiconsSolid",null,!1)
D.aC1=new A.b3(57436,"HeroiconsSolid",null,!1)
D.aDv=new A.b0(B.eE,null,B.a_,null,null,null)
D.aBK=new A.b3(57347,"HeroiconsSolid",null,!1)
D.aDw=new A.b0(D.aBK,20,B.t,null,null,null)
D.aDC=new A.b0(B.o0,20,B.t,null,null,null)
D.aDM=new A.b0(B.j3,null,B.a_,null,null,null)
D.Pm=new A.b0(B.hJ,18,B.a2,null,"Verificado",null)
D.aCA=new A.b0(B.vs,null,null,null,null,null)
D.aF8=new A.dP(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aCA,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bwK=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bz7=x([],A.C("r<dbQ>"))
D.bzb=x([],A.C("r<+(c,~())>"))
D.im=x([],y.L)
D.am7=new A.Y(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.B)
D.amW=new A.Y(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.B)
D.ao_=new A.Y(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.B)
D.amy=new A.Y(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.B)
D.bDu=x([D.am7,B.dM,D.amW,D.ao_,D.amy],A.C("r<Y>"))
D.bPb=new A.jN("report",!0,R.aaT,null,A.C("jN<c>"))
D.bPj=new C.boR(1,"under")
D.clN=new C.acw(null)
D.bPn=new A.eM(null,0,0,null,null,null,D.clN,null)
D.bXB=new A.bQ(1/0,null,null,null)
D.bYa=new L.Br(12,3,null)
D.bYy=new A.Bu(3,6,6,1,null)
D.cb5=new A.E("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.bZw=new A.bK(D.cb5,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.ccH=new A.E("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.bZB=new A.bK(D.ccH,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c9O=new A.E("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.bZZ=new A.bK(D.c9O,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c85=new A.E("Stickers",null,B.a5,null,null,null,null,null,null,null)
D.caO=new A.E("Que mensagem queres denunciar?",null,B.fW,null,null,null,null,null,null,null)
D.cbP=new A.E("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.L,null,null,null,null,null,null,null)
D.cmI=new C.OR(null)
D.cpj=new C.ZG(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e1E","CW",()=>D.KC.ayj(0,C.dOK(),A.C("w4"),A.C("t<c>"),y.N))})()};
(a=>{a["J7vtKEUNEAWrMWQBZruVs31wOww="]=a.current})($__dart_deferred_initializers__);