((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,Q,C={
dJM(){var x,w=$.Ic(),v=J.nQ(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aP(B.j.hD(w.pE(256),16),2,"0")
return B.e.hh(v)},
aVE(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aVE=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.O()
q=r.b
q===$&&A.b()
q=q.gbs().e.a
u=(q==null?null:q.r).a
t=B.f.u(e,".")?B.e.ga5(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dJM()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.R("chat-attachments")
x=3
return A.d(q.yf(s,d,new A.qE("3600",!1,f)),$async$aVE)
case 3:r=r.b.ay
r===$&&A.b()
v=r.R("chat-attachments").Ch(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aVE,w)},
dfz(d){var x,w=B.e.ga5(d.split(".")).toLowerCase()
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
rI(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$rI=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bO(null,new C.cP4(),!1,d,!0,!1,null,l),$async$rI)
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
return A.d(new A.mX().aBD(85,2048,B.fJ),$async$rI)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.kg(),$async$rI)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fd(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aVE(t,s,C.dfz(s)),$async$rI)
case 12:v=new j.IP(f,r,s)
x=1
break
case 7:x=13
return A.d($.dk6().xV(D.bzT,null,null),$async$rI)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.kg(),$async$rI)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a3(D.c_a)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.c9(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbtN(p))
if(B.f.fd(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aVE(t,l,C.dfz(l)),$async$rI)
case 15:v=new j.IP(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bO(null,new C.cP5(),!1,d,!0,!1,null,l),$async$rI)
case 16:n=f
v=n==null?null:new C.IP("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bO(null,new C.cP6(),!1,d,!0,!0,null,l),$async$rI)
case 17:m=f
v=m==null?null:new C.IP(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rI,w)},
IP:function IP(d,e,f){this.a=d
this.b=e
this.c=f},
cP4:function cP4(){},
cP5:function cP5(){},
cP6:function cP6(){},
Ol:function Ol(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bKX:function bKX(d,e){this.a=d
this.b=e},
ZU:function ZU(d){this.a=d},
czO:function czO(d,e){this.a=d
this.b=e},
OZ:function OZ(d){this.a=d},
aek:function aek(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c0g:function c0g(d){this.a=d},
c0h:function c0h(d,e){this.a=d
this.b=e},
c0i:function c0i(d){this.a=d},
c0j:function c0j(d){this.a=d},
c0l:function c0l(d){this.a=d},
c0k:function c0k(d,e,f){this.a=d
this.b=e
this.c=f},
RC:function RC(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b0p:function b0p(d,e){this.a=d
this.b=e},
b0m:function b0m(d){this.a=d},
b0o:function b0o(d){this.a=d},
b0n:function b0n(d){this.a=d},
b0q:function b0q(d){this.a=d},
dBO(d){return new C.w7(d,A.F(y.N,y.F),new A.aa(A.jm(0,0),0,!1))},
d1Y(d){var x,w=J.a6(d)
if(w.gY(d))return null
x=w.dr(d,new C.cVw(),y.N).bt(0)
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
bFz:function bFz(){},
bFA:function bFA(d){this.a=d},
bFx:function bFx(){},
bFy:function bFy(){},
bFB:function bFB(d,e){this.a=d
this.b=e},
bFC:function bFC(d){this.a=d},
bFw:function bFw(d){this.a=d},
bFF:function bFF(){},
bFG:function bFG(){},
bFD:function bFD(){},
bFE:function bFE(){},
cVw:function cVw(){},
a_X(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a_X=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a3(D.c_y)
x=1
break}x=3
return A.d(A.bO(null,new C.cUQ(A.dq(h,0,A.el(12,"count",y.r),A.a8(h).c).bt(0)),!1,d,!0,!0,null,y.C),$async$a_X)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.wA(d,e,f,u.c,u.d,g,t),$async$a_X)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a_X,w)},
Bf:function Bf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cUQ:function cUQ(d){this.a=d},
cUP:function cUP(d,e){this.a=d
this.b=e},
cXq(d,e,f,g,h,i,j,k,l){return new C.aoD(g,d,k,h,i,e,j,l,f,null)},
aoD:function aoD(d,e,f,g,h,i,j,k,l,m){var _=this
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
b0C:function b0C(){},
b0z:function b0z(d){this.a=d},
b0B:function b0B(d){this.a=d},
b0A:function b0A(d){this.a=d},
cI7(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.af)
v=new A.b8(16,16)
u=d[x]
w.push(new A.bH(1,B.ap,A.y(t,A.x(A.a([A.h(u.a,1,B.V,t,t,B.cd,t,t),B.aN,A.h(u.b,t,t,t,t,B.bl,B.a3,t)],s),B.u,B.h,B.k),B.r,t,t,new A.R(B.an,t,t,new A.cJ(v,v,v,v),t,t,B.z),t,t,t,D.auy,t,t,t),t))
B.e.n(r,w)}return A.J(r,B.u,B.h,B.k,0,t)},
alk(d,e,f){var x,w=null
if(f){x=A.ha(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.ad,B.bj,w,w,B.da,w)
x=new A.an(A.hv(A.h(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.cc(B.a4,w,w,B.t,w,w,B.ad,w,w,B.da)
x=new A.an(A.bE(A.h(d,w,w,w,w,w,w,w),e,x),w)}return A.aF(x,52,w)},
d0V(d,e,f,g){var x=null,w=y.p,v=A.a([new A.d3(1,B.b5,A.h(d,x,x,x,x,B.cd,B.a3,x),x)],w)
if(g)B.e.n(v,A.a([B.dA,D.Pm],w))
v=A.a([new A.cl(d,76,e,!1,!0,x),B.aD,A.J(v,B.u,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aN,A.h(f,x,x,x,x,B.L,B.a3,x)],w))
return new A.bq(B.au,x,B.az,B.x,A.a([new A.Q(B.iY,A.bX(A.x(v,B.u,B.h,B.k),x,x),x),D.bQa],w),x)},
cHP(d,e){var x,w,v=null,u=A.aS(d,B.dr,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a_)
w.push(e[x])
B.e.n(s,w)}return A.bF(!0,new A.dW(new A.aP(0,1/0,0,u.a.b*0.9),A.dX(A.x(s,B.E,B.h,B.k),B.x,v,B.al,v,B.av),v),v,B.Z,!1)},
acK:function acK(d){this.a=d},
d4U(d){var x,w,v,u
for(x=new A.cf(d),w=y.E,x=new A.af(x,x.gA(0),w.i("af<U.E>")),w=w.i("U.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bEg[B.j.aD(v,5)]},
cXp(d,e,f,g,h,i,j){return new C.aoC(d,i,f,e,g,j,h,null)},
zG:function zG(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aoC:function aoC(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b0s:function b0s(d,e){this.a=d
this.b=e},
b0t:function b0t(d,e){this.a=d
this.b=e},
b0v:function b0v(){},
b0u:function b0u(d){this.a=d},
b0r:function b0r(d,e){this.a=d
this.b=e},
RD:function RD(d,e){this.c=d
this.a=e},
KH:function KH(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
af3:function af3(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
c9o:function c9o(d,e){this.a=d
this.b=e},
bpw:function bpw(d,e){this.a=d
this.b=e},
aZg:function aZg(){},
aZh:function aZh(){},
amb:function amb(){},
IT:function IT(){},
b17:function b17(d,e){this.a=d
this.b=e},
acJ:function acJ(){},
d8J(d,e,f,g,h,i,j,k){return new C.a5U(A.dNA(C.dOj(),i,j),d,g,h,e,A.alJ(e),f,i.i("@<0>").b8(j).b8(k).i("a5U<1,2,3>"))},
bkp(d,e,f,g,h,i,j,k,l,m){return new A.y3(d,h,f,j,k,g,e,i,l.i("@<0>").b8(m).i("y3<1,2>"))},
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
G=c[389]
H=c[179]
I=c[260]
K=c[155]
E=c[238]
L=c[170]
M=c[168]
N=c[270]
O=c[390]
P=c[156]
Q=c[434]
C=a.updateHolder(c[122],C)
D=c[232]
R=c[386]
S=c[400]
F=c[230]
T=c[406]
C.IP.prototype={
gao(d){return this.c}}
C.Ol.prototype={
t(d){var x=null,w=A.a5(18),v=A.a5(18)
return A.f9(!1,w,!0,new A.Q(B.hG,A.x(A.a([A.y(x,A.aZ(this.c,$.ay,x,x,26),B.r,x,x,new A.R(B.an,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aD,A.h(this.d,x,x,x,x,B.iB,x,x)],y.p),B.u,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bKX(this,d),x,x,x,x,x,x,x)}}
C.ZU.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bxx[x]
v=new A.b8(14,14)
s.push(A.f9(!1,new A.cJ(v,v,v,v),!0,new A.Q(B.qf,A.at3(w,B.jI,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.czO(d,w),u,u,u,u,u,u,u))}return new A.Q(D.asZ,A.x(A.a([D.c8B,B.S,A.T6(1,s,4,8,8,u,B.e2,!0)],t),B.G,B.h,B.I),u)}}
C.OZ.prototype={
P(){return new C.aek(new A.aJ(B.aq,$.ab()),D.il)}}
C.aek.prototype={
af(){this.ar()
this.HS("")},
m(){var x=this.d
x.a0$=$.ab()
x.X$=0
this.a7()},
HS(d){return this.bhp(d)},
bhp(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$HS=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c0g(s))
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
p=A.ajV("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aW5(p,null),$async$HS)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bq.j7(0,A.jj(A.jh(q.e)).bJ(0,q.w),null)),"data"))
s.p(new C.c0h(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c0i(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c0j(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$HS,w)},
t(d){var x=this,w=null,v=A.aS(d,w,y.w).w,u=A.cr(w,B.aa,!1,w,!0,B.x,w,A.cv(),x.d,w,w,w,w,w,2,D.aFK,B.a1,!0,w,!0,w,!1,w,B.aC,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaTS(),w,!1,w,w,!1,w,!0,w,B.al,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.ay,w,B.b4,w,B.t4,w,w),t=x.r
if(t!=null)t=A.bX(A.h(t,w,w,w,w,B.mE,B.a3,w),w,w)
else t=x.f?D.bYK:M.baw(D.bZ7,new C.c0l(x),x.e.length,w,w,!1)
return A.aF(new A.Q(D.asX,A.x(A.a([u,B.ac,A.a2(t,1),B.aD,D.adi],y.p),B.G,B.h,B.k),w),v.a.b*0.62,w)}}
C.RC.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aS(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b1(s.c,"asset:"))return A.at3(B.f.bC(s.c,6),B.jI,120,120)
if(p==="image"||p==="gif")return A.d5(r,A.hW(A.a5(16),new A.dW(new A.aP(0,q,0,320),A.iy(s.c,new C.b0n(q),B.bo,r,new C.b0o(q),r,r),r),B.bi),B.a1,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b0p(s,d),r,r,r,r,r,r,!1,B.b_)
p=A.a5(16)
x=s.f
w=x?$.ay:B.an
v=A.a5(16)
u=A.aZ(Q.OV,x?B.t:$.ay,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.h(t,2,B.V,r,r,A.aI(r,r,x?B.t:B.y,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.f9(!1,p,!0,A.y(r,A.J(A.a([u,B.ab,new A.d3(1,B.b5,t,r),B.b7,A.aZ(B.vu,x?B.t:B.Y,r,r,18)],y.p),B.u,B.h,B.I,0,r),B.r,r,new A.aP(0,q,0,1/0),new A.R(w,r,r,v,r,r,B.z),r,r,r,D.ass,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b0q(s),r,r,r,r,r,r,r)},
gao(d){return this.e}}
C.w7.prototype={
d0(){var x=this,w=y.T,v=A.eU(x).F(A.cB($.bc(),new C.bFz(),y.D,w),w)
A.eU(x).NR(new C.bFA(x))
if(v==null)return B.aa
w=$.O().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.LZ(0,"typing:"+x.x,B.yy).byF(new C.bFB(x,v),"typing")
w.PK(0)
x.y=w
x.Q=A.rr(B.hF,new C.bFC(x))
return B.aa},
aku(){var x,w=this,v=w.z
v.eg(v,new C.bFw(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c4(v,v.r,v.e,A.u(v).i("c4<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aT(w.gZ(0))||!B.e.e5(x,J.dpn(w.gZ(0))))w.sZ(0,x)},
acQ(d){var x,w=this,v=w.y,u=A.eU(w).a_(0,$.bc(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.cd(w.as).a<2e6)return
w.as=x
v.aew(0,"typing",A.S(["id",t,"name",d],y.N,y.z),B.H3).cI(new C.bFF(),new C.bFG(),y.H)},
cZ(d){var x=this.y,w=A.eU(this).a_(0,$.bc(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.jm(0,0),0,!1)
x.aew(0,"typing",A.S(["id",v,"stop",!0],y.N,y.z),B.H3).cI(new C.bFD(),new C.bFE(),y.H)}}
C.Bf.prototype={}
C.aoD.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cl(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.d3(1,B.b5,A.h(s.c,1,B.V,r,r,B.a6,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.dA,D.Pm],x))
w=A.a([A.J(w,B.u,B.h,B.k,0,r)],x)
v=s.y
if(v!=null){u=A.a5(999)
w.push(new A.Q(B.q9,A.y(r,A.h(v,1,r,r,r,B.jv,r,r),B.r,r,r,new A.R(B.du,r,r,u,r,r,B.z),r,r,r,B.Db,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.h(v,1,B.V,r,r,A.aI(r,r,B.Y,r,r,r,r,r,r,r,r,13,r,r,B.b2,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.J(A.a([q,B.ah,A.a2(A.x(w,B.G,B.h,B.I),1)],x),B.u,B.h,B.k,0,r)
q=A.a([new A.d4(0,B.bp,B.y.c3(0.06),B.Gu,14)],y.V)
w=A.aS(d,B.b3,y.w).w
v=new C.b0C().$3(B.qs,"Voltar",new C.b0z(d))
u=s.r
v=A.a([v,B.ah,A.a2(u==null?t:A.aM(t,u,r),1)],x)
B.e.n(v,A.a([B.ah,A.KE(A.y(B.H,S.Pq,B.r,r,r,r,r,44,r,r,r,r,44),r,new C.b0A(s),new C.b0B(s),r,D.bQ6,"Mais op\xe7\xf5es",y.N)],x))
return A.y(r,A.x(A.a([A.J(v,B.u,B.h,B.k,0,r)],x),B.E,B.h,B.I),B.r,r,r,new A.R(B.t,r,r,B.tP,q,r,B.z),r,r,r,new A.a0(20,w.r.b+20,20,14),r,r,r)},
gao(d){return this.c}}
C.acK.prototype={
t(d){return B.a7}}
C.zG.prototype={
t(d){var x=null,w=A.aS(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.Q(E.Ng,A.h(v,x,x,x,x,A.aI(x,x,C.d4U(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.h(this.c,x,x,x,x,A.aI(x,x,s?B.t:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bk,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.dW(new A.aP(0,w.a.a*0.78,0,1/0),A.y(x,A.x(o,B.G,B.h,B.I),B.r,x,x,new A.R(r,x,x,new A.cJ(F.yq,F.yq,new A.b8(q,q),new A.b8(p,p)),x,x,B.z),x,x,x,new A.a0(14,t,14,10),x,x,x),x)}}
C.aoC.prototype={
aif(d){if(!P.H1(this.c.a.a)){d.O(y.q).f.a3(D.c_5)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.aM(A.y(B.H,I.vD,B.r,t,t,B.fc,t,44,t,t,t,t,44),u.e,t),B.ab],s))
x=A.a5(24)
w=A.aV(B.y,1.5)
r.push(A.a2(A.y(B.bn,A.cr(t,B.aa,!1,t,!0,B.x,t,A.cv(),u.c,t,t,t,t,t,2,A.iX(t,B.aR,t,B.Z,t,t,t,t,!0,B.aR,t,t,t,t,t,t,!1,t,t,t,t,B.aR,t,t,t,t,t,t,t,t,B.l9,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a1,!0,t,!0,t,!1,t,B.aC,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b0s(u,d),t,!1,t,t,!1,t,!0,t,B.al,t,t,t,t,t,t,t,t,t,t,t,B.eg,!0,B.ay,t,B.b4,t,B.a9Q,t,t),B.r,t,t,new A.R(B.t,t,w,x,t,t,B.z),t,48,t,B.cc,t,t,t),1))
r.push(B.ab)
r.push(A.bl(t,!0,t,A.aM(A.y(B.H,D.aEg,B.r,t,t,B.fc,t,44,t,t,t,t,44),new C.b0t(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a5,t))
v=A.J(r,B.u,B.h,B.k,0,t)
r=A.a([new A.d4(0,B.bp,B.y.c3(0.12),B.k9,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aF(A.EN(B.x,new C.b0u(u),w,t,B.i3,B.bI,new C.b0v()),34,t),B.ac],s))
x.push(v)
return A.y(t,A.bF(!0,new A.Q(B.eU,A.x(x,B.E,B.h,B.I),t),t,D.arY,!1),B.r,t,t,new A.R(B.t,t,t,B.pu,r,t,B.z),t,t,t,t,t,t,t)}}
C.RD.prototype={
t(d){var x=null,w=this.c
return A.anf(B.fx,w==null?D.bYa:new A.Q(D.at0,A.bX(A.h(w,x,x,x,x,B.kl,x,x),x,x),x),B.c7,B.aO)}}
C.KH.prototype={
P(){return new C.af3()}}
C.af3.prototype={
af(){var x,w=this
w.ar()
x=w.a
w.e=x.d
x.c.am(0,w.ga1s())},
bh(d){var x,w,v=this
v.bD(d)
x=d.c
if(x!==v.a.c){w=v.ga1s()
x.a1(0,w)
v.a.c.am(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.a1(0,this.ga1s())
this.a7()},
aTV(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbA(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.c9o(w,x))},
b6C(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aS(x,null,y.w).w
w=this.a
if(x.ax)w.c.hi(0)
else w.c.hN(0,B.eB,T.CN)},
t(d){var x,w,v,u=this,t=null,s=B.j.ah(u.a.d-u.e,0,99),r=y.p,q=A.a([A.id(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.y(B.H,D.aEa,B.r,t,t,D.afW,t,44,t,t,t,t,44)],r)
if(x){x=A.a5(10)
v=A.aV(B.y,2)
r.push(A.cd(t,A.y(B.H,A.h(""+s,t,t,t,t,B.iB,t,t),B.r,t,B.n_,new A.R(B.t,t,v,x,t,t,B.z),t,20,t,O.NR,t,t,t),t,t,t,-6,-6,t))}q.push(A.cd(16,A.bl(t,!0,t,A.aM(new A.bq(B.au,t,B.az,B.r,r,t),u.gb6B(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a5,t),t,t,t,20,t,t))}return new A.bq(B.au,t,B.az,B.x,q,t)}}
C.bpw.prototype={
I(){return"PopupMenuPosition."+this.b}}
C.aZg.prototype={
$1(d){return A.n3(d,null,!0,null,null,y.S,y.z)},
gXc(d){return D.ahi},
ayp(d,e,f,g,h){return this.gXc(this).$3$1(e,f,g,h)}}
C.aZh.prototype={
$3$1(d,e,f,g){return C.d8J(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.amb.prototype={}
C.IT.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b17(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.acJ.prototype={}
C.a5U.prototype={}
var z=a.updateTypes(["~()","ZU(N)","OZ(N)","D<~>(c)","t<c>()","w7(c)","y3<0^,1^>(0^(){$allTransitiveDependencies!A<hb>?,argument!M?,dependencies!A<hb>?,from!kQ?,isAutoDispose!B,name!c?,retry!bz?(v,M)?})<fu<1^>,M?>"])
C.cP4.prototype={
$1(d){var x=null,w=y.p
return new A.Q(D.atx,A.x(A.a([A.J(A.a([new C.Ol(B.j5,"Foto","photo",x),new C.Ol(D.aCB,"Ficheiro","file",x),new C.Ol(N.jZ,"Sticker","sticker",x),new C.Ol(D.aCt,"GIF","gif",x)],w),B.u,B.a0N,B.k,0,x)],w),B.u,B.h,B.I),x)},
$S:69}
C.cP5.prototype={
$1(d){return D.cpU},
$S:z+1}
C.cP6.prototype={
$1(d){return D.cnh},
$S:z+2}
C.bKX.prototype={
$0(){return A.ao(this.b,!1).ap(this.a.e)},
$S:0}
C.czO.prototype={
$0(){return A.ao(this.a,!1).ap(this.b)},
$S:0}
C.c0g.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c0h.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bd(this.b,y.P),v=A.u(w),w=new A.af(w,w.gA(w),v.i("af<U.E>")),u=y.f,v=v.i("U.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bg(s,new A.W(A.X(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.X(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c0i.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c0j.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c0l.prototype={
$2(d,e){var x=null,w=this.a
return A.f9(!1,x,!0,A.hW(A.a5(10),A.iy(w.e[e].a,x,B.bo,x,x,x,x),B.bi),x,!0,x,x,x,x,x,x,x,x,new C.c0k(w,d,e),x,x,x,x,x,x,x)},
$S:1327}
C.c0k.prototype={
$0(){return A.ao(this.b,!1).ap(this.a.e[this.c].b)},
$S:0}
C.b0p.prototype={
$0(){var x=y.H
return A.ao(this.b,!1).fF(A.tA(new C.b0m(this.a),null,x),x)},
$S:0}
C.b0m.prototype={
$1(d){var x=null
return A.ll(A.cX8(B.ao,x,B.t,x),B.ao,A.bX(H.cYp(B.Z,A.nO(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1328}
C.b0o.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1329}
C.b0n.prototype={
$3(d,e,f){var x=null
return A.y(x,D.aEp,B.r,B.an,x,x,x,120,x,x,x,x,this.a)},
$S:62}
C.b0q.prototype={
$0(){return A.ww(A.dA(this.a.c,0,null),B.oc,null)},
$S:0}
C.bFz.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bFA.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aJ(0)
x=w.y
w.y=null
if(x!=null){w=$.O().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.y3(x).cI(new C.bFx(),new C.bFy(),y.H)}},
$S:0}
C.bFx.prototype={
$1(d){},
$S:114}
C.bFy.prototype={
$1(d){},
$S:14}
C.bFB.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.e0(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.w(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.w(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.K(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.W(v,new A.aa(Date.now(),0,!1).dB(5e6)))}u.aku()},
$S:200}
C.bFC.prototype={
$1(d){return this.a.aku()},
$S:61}
C.bFw.prototype={
$2(d,e){return e.b.f4(this.a)},
$S:1330}
C.bFF.prototype={
$1(d){},
$S:242}
C.bFG.prototype={
$1(d){},
$S:14}
C.bFD.prototype={
$1(d){},
$S:242}
C.bFE.prototype={
$1(d){},
$S:14}
C.cVw.prototype={
$1(d){return B.e.gJ(d.split(" "))},
$S:23}
C.cUQ.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.H)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.h(t.length===0?"Anexo":t,2,B.V,r,r,B.ID,r,r)
s=u.d
s=s==null?r:A.h(s,r,r,r,r,r,r,r)
p.push(A.jr(!1,B.Z,r,r,!0,r,r,r,!0,r,D.aE9,r,r,r,r,new C.cUP(d,u),!1,r,r,r,r,r,s,r,t,r,E.Pk,r))}return A.bF(!0,new A.Q(D.at_,A.x(A.a([D.cbh,B.aw,D.cci,B.M,new A.d3(1,B.b5,A.cZ(p,r,r,r,r,!1,!0),r)],q),B.G,B.h,B.I),r),r,B.Z,!0)},
$S:30}
C.cUP.prototype={
$0(){return A.ao(this.a,!1).ap(this.b)},
$S:0}
C.b0C.prototype={
$3(d,e,f){var x=null
return A.kY(A.aM(A.y(B.H,d,B.r,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1331}
C.b0z.prototype={
$0(){return A.i3(this.a,!1)},
$S:0}
C.b0B.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.H)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b0A.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.H)(x),++u){t=x[u].a
r.push(A.bpv(A.h(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bPZ)
return r},
$S:63}
C.b0s.prototype={
$1(d){return this.a.aif(this.b)},
$S:3}
C.b0t.prototype={
$0(){return this.a.aif(this.b)},
$S:0}
C.b0v.prototype={
$2(d,e){return B.ab},
$S:78}
C.b0u.prototype={
$2(d,e){var x=null,w=this.a,v=A.a5(17),u=A.aV(B.y,1.5)
return A.aM(A.y(B.H,A.h(w.w[e],x,x,x,x,B.dD,x,x),B.r,x,x,new A.R(B.t,x,u,v,x,x,B.z),x,34,x,B.cs,x,x,x),new C.b0r(w,e),x)},
$S:187}
C.b0r.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.c9o.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b17.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("IT.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.aek.prototype,"gaTS","HS",3)
w(C,"dPg","dBO",5)
v(C.w7.prototype,"giH","d0",4)
var t
v(t=C.af3.prototype,"ga1s","aTV",0)
v(t,"gb6B","b6C",0)
u(C,"dOj",1,function(){return{$allTransitiveDependencies:B.cL,argument:B.cL,dependencies:B.cL,from:B.cL,isAutoDispose:B.cL,name:B.cL,retry:B.cL}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bkp",function(d,e,f,g,h,i,j,k){return C.bkp(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bkp(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bkp(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.M,[C.IP,C.Bf,C.aZg,C.aZh,C.amb])
w(A.bw,[C.cP4,C.cP5,C.cP6,C.b0m,C.b0o,C.b0n,C.bFz,C.bFx,C.bFy,C.bFB,C.bFC,C.bFF,C.bFG,C.bFD,C.bFE,C.cVw,C.cUQ,C.b0C,C.b0B,C.b0A,C.b0s])
w(A.G,[C.Ol,C.ZU,C.RC,C.aoD,C.acK,C.zG,C.aoC,C.RD])
w(A.bR,[C.bKX,C.czO,C.c0g,C.c0h,C.c0i,C.c0j,C.c0k,C.b0p,C.b0q,C.bFA,C.cUP,C.b0z,C.b0t,C.b0r,C.c9o,C.b17])
w(A.I,[C.OZ,C.KH])
w(A.a_,[C.aek,C.af3])
w(A.cG,[C.c0l,C.bFw,C.b0v,C.b0u])
v(C.w7,A.fu)
v(C.bpw,A.fd)
v(C.acJ,A.kQ)
v(C.IT,C.acJ)
v(C.a5U,C.IT)
x(C.acJ,C.amb)})()
A.bG(b.typeUniverse,JSON.parse('{"ZU":{"G":[],"e":[],"f":[]},"OZ":{"I":[],"e":[],"f":[]},"Ol":{"G":[],"e":[],"f":[]},"aek":{"a_":["OZ"]},"RC":{"G":[],"e":[],"f":[]},"w7":{"fu":["t<c>"]},"aoD":{"G":[],"e":[],"f":[]},"acK":{"G":[],"e":[],"f":[]},"KH":{"I":[],"e":[],"f":[]},"zG":{"G":[],"e":[],"f":[]},"aoC":{"G":[],"e":[],"f":[]},"RD":{"G":[],"e":[],"f":[]},"af3":{"a_":["KH"]},"IT":{"kQ":[],"hb":[],"Hn":[],"lP":[]},"a5U":{"IT":["1","2","2","3","2","y3<1,2>"],"kQ":[],"hb":[],"Hn":[],"lP":[],"IT.0":"1"}}'))
A.Qa(b.typeUniverse,JSON.parse('{"amb":5,"acJ":6}'))
var y=(function rtii(){var x=A.C
return{D:x("cI"),E:x("cf"),V:x("r<d4>"),X:x("r<pH<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dU"),S:x("fu<@>"),F:x("+(c,aa)"),C:x("Bf"),N:x("c"),q:x("di"),z:x("@"),r:x("v"),B:x("IP?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cbS=new A.E("Powered by GIPHY",null,G.IB,null,null,null,null,null,null,null)
D.adi=new A.dn(B.e4,null,null,D.cbS,null)
D.afW=new A.R(B.y,null,null,null,B.k3,null,B.ar)
D.KO=new C.aZg()
D.ahi=new C.aZh()
D.arY=new A.a0(0,0,0,24)
D.ass=new A.a0(12,10,14,10)
D.asX=new A.a0(16,16,16,12)
D.asZ=new A.a0(16,16,16,24)
D.at_=new A.a0(16,16,16,8)
D.at0=new A.a0(16,2,16,8)
D.atx=new A.a0(20,18,20,24)
D.auy=new A.a0(8,12,8,12)
D.aCt=new A.b3(57404,"HeroiconsSolid",null,!1)
D.aCB=new A.b3(57436,"HeroiconsSolid",null,!1)
D.Pm=new A.b0(B.hK,18,B.a4,null,"Verificado",null)
D.aE9=new A.b0(B.fg,null,B.Y,null,null,null)
D.aCj=new A.b3(57347,"HeroiconsSolid",null,!1)
D.aEa=new A.b0(D.aCj,20,B.t,null,null,null)
D.aEg=new A.b0(B.o4,20,B.t,null,null,null)
D.aEp=new A.b0(B.j5,null,B.Y,null,null,null)
D.aDd=new A.b0(B.vx,null,null,null,null,null)
D.aFK=new A.dI(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aDd,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bxx=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bzT=x([],A.C("r<dct>"))
D.bzX=x([],A.C("r<+(c,~())>"))
D.il=x([],y.L)
D.amE=new A.Y(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.C)
D.anr=new A.Y(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.C)
D.aot=new A.Y(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.C)
D.an4=new A.Y(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.C)
D.bEg=x([D.amE,B.dw,D.anr,D.aot,D.an4],A.C("r<Y>"))
D.bPZ=new A.jO("report",!0,R.ab1,null,A.C("jO<c>"))
D.bQ6=new C.bpw(1,"under")
D.cmk=new C.acK(null)
D.bQa=new A.eN(null,0,0,null,null,null,D.cmk,null)
D.bYa=new A.bS(1/0,null,null,null)
D.bYK=new L.Bv(12,3,null)
D.bZ7=new A.By(3,6,6,1,null)
D.cbz=new A.E("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.c_5=new A.bJ(D.cbz,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.cdd=new A.E("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.c_a=new A.bJ(D.cdd,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.cah=new A.E("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.c_y=new A.bJ(D.cah,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c8B=new A.E("Stickers",null,B.a6,null,null,null,null,null,null,null)
D.cbh=new A.E("Que mensagem queres denunciar?",null,B.fY,null,null,null,null,null,null,null)
D.cci=new A.E("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.L,null,null,null,null,null,null,null)
D.cnh=new C.OZ(null)
D.cpU=new C.ZU(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e2c","CY",()=>D.KO.ayp(0,C.dPg(),A.C("w7"),A.C("t<c>"),y.N))})()};
(a=>{a["H/8SEDKHipmNpYU+S/HFyXgnycA="]=a.current})($__dart_deferred_initializers__);