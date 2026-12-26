((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,C={
dI2(){var x,w=$.I1(),v=J.nP(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aO(B.j.hD(w.pC(256),16),2,"0")
return B.e.hz(v)},
aVb(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aVb=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.P()
q=r.b
q===$&&A.b()
q=q.gbs().e.a
u=(q==null?null:q.r).a
t=B.f.u(e,".")?B.e.ga5(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dI2()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.R("chat-attachments")
x=3
return A.d(q.yg(s,d,new A.qC("3600",!1,f)),$async$aVb)
case 3:r=r.b.ay
r===$&&A.b()
v=r.R("chat-attachments").Ci(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aVb,w)},
de_(d){var x,w=B.e.ga5(d.split(".")).toLowerCase()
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
return A.d(A.bQ(null,new C.cNF(),!1,d,!0,!1,null,l),$async$rI)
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
return A.d(new A.mW().aBA(85,2048,B.fB),$async$rI)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.kh(),$async$rI)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fb(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aVb(t,s,C.de_(s)),$async$rI)
case 12:v=new j.IE(f,r,s)
x=1
break
case 7:x=13
return A.d($.div().xW(D.bzb,null,null),$async$rI)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.kh(),$async$rI)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a4(D.bZw)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.c9(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbtA(p))
if(B.f.fb(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aVb(t,l,C.de_(l)),$async$rI)
case 15:v=new j.IE(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bQ(null,new C.cNG(),!1,d,!0,!1,null,l),$async$rI)
case 16:n=f
v=n==null?null:new C.IE("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bQ(null,new C.cNH(),!1,d,!0,!0,null,l),$async$rI)
case 17:m=f
v=m==null?null:new C.IE(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rI,w)},
IE:function IE(d,e,f){this.a=d
this.b=e
this.c=f},
cNF:function cNF(){},
cNG:function cNG(){},
cNH:function cNH(){},
O8:function O8(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bKv:function bKv(d,e){this.a=d
this.b=e},
ZM:function ZM(d){this.a=d},
cyO:function cyO(d,e){this.a=d
this.b=e},
OL:function OL(d){this.a=d},
aea:function aea(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c_t:function c_t(d){this.a=d},
c_u:function c_u(d,e){this.a=d
this.b=e},
c_v:function c_v(d){this.a=d},
c_w:function c_w(d){this.a=d},
c_y:function c_y(d){this.a=d},
c_x:function c_x(d,e,f){this.a=d
this.b=e
this.c=f},
Ru:function Ru(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b_V:function b_V(d,e){this.a=d
this.b=e},
b_S:function b_S(d){this.a=d},
b_U:function b_U(d){this.a=d},
b_T:function b_T(d){this.a=d},
b_W:function b_W(d){this.a=d},
dA8(d){return new C.w8(d,A.E(y.N,y.F),new A.aa(A.jj(0,0),0,!1))},
d0s(d){var x,w=J.a6(d)
if(w.gY(d))return null
x=w.dq(d,new C.cU3(),y.N).bx(0)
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
cU3:function cU3(){},
a_M(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a_M=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a4(D.bZU)
x=1
break}x=3
return A.d(A.bQ(null,new C.cTp(A.dw(h,0,A.ev(12,"count",y.r),A.a8(h).c).bx(0)),!1,d,!0,!0,null,y.C),$async$a_M)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.wz(d,e,f,u.c,u.d,g,t),$async$a_M)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a_M,w)},
B7:function B7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cTp:function cTp(d){this.a=d},
cTo:function cTo(d,e){this.a=d
this.b=e},
cVZ(d,e,f,g,h,i,j,k,l){return new C.aoq(g,d,k,h,i,e,j,l,f,null)},
aoq:function aoq(d,e,f,g,h,i,j,k,l,m){var _=this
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
b07:function b07(){},
b04:function b04(d){this.a=d},
b06:function b06(d){this.a=d},
b05:function b05(d){this.a=d},
cGP(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.af)
v=new A.b9(16,16)
u=d[x]
w.push(new A.bJ(1,B.at,A.B(t,A.x(A.a([A.h(u.a,1,B.a1,t,t,B.cd,t,t),B.aR,A.h(u.b,t,t,t,t,B.bk,B.a3,t)],s),B.u,B.h,B.l),B.r,t,t,new A.Q(B.aq,t,t,new A.cI(v,v,v,v),t,t,B.z),t,t,t,D.aub,t,t,t),t))
B.e.n(r,w)}return A.N(r,B.u,B.h,B.l,0,t)},
al6(d,e,f){var x,w=null
if(f){x=A.fZ(w,w,w,w,w,w,w,w,w,B.x,w,w,w,w,B.ab,B.bm,w,w,B.dg,w)
x=new A.am(A.ht(A.h(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.cd(B.x,w,w,B.t,w,w,B.ab,w,w,B.dg)
x=new A.am(A.bE(A.h(d,w,w,w,w,w,w,w),e,x),w)}return A.aG(x,52,w)},
d_p(d,e,f,g){var x=null,w=y.p,v=A.a([new A.df(1,B.be,A.h(d,x,x,x,x,B.cd,B.a3,x),x)],w)
if(g)B.e.n(v,A.a([B.dM,D.Pi],w))
v=A.a([new A.cg(d,76,e,!1,!0,x),B.aC,A.N(v,B.u,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aR,A.h(f,x,x,x,x,B.L,B.a3,x)],w))
return new A.bC(B.av,x,B.aD,B.y,A.a([new A.S(B.iK,A.c_(A.x(v,B.u,B.h,B.l),x,x),x),D.bPl],w),x)},
cGw(d,e){var x,w,v=null,u=A.aT(d,B.dP,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a_)
w.push(e[x])
B.e.n(s,w)}return A.bF(!0,new A.e7(new A.aQ(0,1/0,0,u.a.b*0.9),A.dU(A.x(s,B.E,B.h,B.l),B.y,v,B.ak,v,B.au),v),v,B.Y,!1)},
acy:function acy(d){this.a=d},
d3m(d){var x,w,v,u
for(x=new A.cf(d),w=y.E,x=new A.aj(x,x.gA(0),w.i("aj<V.E>")),w=w.i("V.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bDz[B.j.aD(v,5)]},
cVY(d,e,f,g,h,i,j){return new C.aop(d,i,f,e,g,j,h,null)},
zB:function zB(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aop:function aop(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b_Y:function b_Y(d,e){this.a=d
this.b=e},
b_Z:function b_Z(d,e){this.a=d
this.b=e},
b00:function b00(){},
b0_:function b0_(d){this.a=d},
b_X:function b_X(d,e){this.a=d
this.b=e},
Rv:function Rv(d,e){this.c=d
this.a=e},
Kv:function Kv(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aeV:function aeV(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
c8y:function c8y(d,e){this.a=d
this.b=e},
bp7:function bp7(d,e){this.a=d
this.b=e},
aYM:function aYM(){},
aYN:function aYN(){},
alZ:function alZ(){},
II:function II(){},
b0D:function b0D(d,e){this.a=d
this.b=e},
acx:function acx(){},
d7e(d,e,f,g,h,i,j,k){return new C.a5N(A.dLP(C.dMw(),i,j),d,g,h,e,A.alu(e),f,i.i("@<0>").b7(j).b7(k).i("a5N<1,2,3>"))},
bk0(d,e,f,g,h,i,j,k,l,m){return new A.xX(d,h,f,j,k,g,e,i,l.i("@<0>").b7(m).i("xX<1,2>"))},
a5N:function a5N(d,e,f,g,h,i,j,k){var _=this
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
G=c[384]
H=c[180]
I=c[335]
K=c[156]
E=c[239]
L=c[172]
M=c[170]
N=c[157]
O=c[433]
C=a.updateHolder(c[123],C)
D=c[234]
P=c[270]
Q=c[382]
R=c[396]
F=c[232]
S=c[405]
C.IE.prototype={
gau(d){return this.c}}
C.O8.prototype={
t(d){var x=null,w=A.a2(18),v=A.a2(18)
return A.eZ(!1,w,!0,new A.S(B.h0,A.x(A.a([A.B(x,A.b5(this.c,$.ay,x,x,26),B.r,x,x,new A.Q(B.aq,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aC,A.h(this.d,x,x,x,x,B.kj,x,x)],y.p),B.u,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bKv(this,d),x,x,x,x,x,x,x)}}
C.ZM.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bwV[x]
v=new A.b9(14,14)
s.push(A.eZ(!1,new A.cI(v,v,v,v),!0,new A.S(B.q4,A.asQ(w,B.jC,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cyO(d,w),u,u,u,u,u,u,u))}return new A.S(D.asC,A.x(A.a([D.c80,B.T,A.a3F(1,s,4,8,8,u,B.e8,!0)],t),B.G,B.h,B.I),u)}}
C.OL.prototype={
P(){return new C.aea(new A.aI(B.ao,$.ab()),D.ie)}}
C.aea.prototype={
ad(){this.aq()
this.HU("")},
m(){var x=this.d
x.a_$=$.ab()
x.X$=0
this.a7()},
HU(d){return this.bhe(d)},
bhe(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$HU=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c_t(s))
v=3
m=B.f.C(d)
l=m.length===0
r=l?"trending":"search"
k=A.p(r)
q=A.E(y.N,y.z)
J.b4(q,"api_key","hesiTgROn0yX7ND3qxoBYcYGpMAouZKa")
J.b4(q,"limit","24")
J.b4(q,"rating","pg")
l=!l
if(l)J.b4(q,"q",m)
if(l)J.b4(q,"lang","pt")
p=A.ajG("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aVD(p,null),$async$HU)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bo.j8(0,A.jg(A.je(q.e)).bI(0,q.w),null)),"data"))
s.p(new C.c_u(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c_v(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c_w(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$HU,w)},
t(d){var x=this,w=null,v=A.aT(d,w,y.w).w,u=A.cr(w,B.a7,!1,w,!0,B.y,w,A.ct(),x.d,w,w,w,w,w,2,D.aF2,B.a0,!0,w,!0,w,!1,w,B.aB,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaTK(),w,!1,w,w,!1,w,!0,w,B.ak,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.ax,w,B.b1,w,B.rU,w,w),t=x.r
if(t!=null)t=A.c_(A.h(t,w,w,w,w,B.mv,B.a3,w),w,w)
else t=x.f?D.bY6:M.ba1(D.bYu,new C.c_y(x),x.e.length,w,w,!1)
return A.aG(new A.S(D.asA,A.x(A.a([u,B.ad,A.a4(t,1),B.aC,D.ad6],y.p),B.G,B.h,B.l),w),v.a.b*0.62,w)}}
C.Ru.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aT(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b2(s.c,"asset:"))return A.asQ(B.f.bC(s.c,6),B.jC,120,120)
if(p==="image"||p==="gif")return A.d5(r,A.hV(A.a2(16),new A.e7(new A.aQ(0,q,0,320),A.ju(s.c,new C.b_T(q),B.bw,r,new C.b_U(q),r,r),r),B.bh),B.a0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b_V(s,d),r,r,r,r,r,r,!1,B.b_)
p=A.a2(16)
x=s.f
w=x?$.ay:B.aq
v=A.a2(16)
u=A.b5(O.OM,x?B.t:$.ay,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.h(t,2,B.a1,r,r,A.aH(r,r,x?B.t:B.x,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.eZ(!1,p,!0,A.B(r,A.N(A.a([u,B.a9,new A.df(1,B.be,t,r),B.bg,A.b5(I.vg,x?B.t:B.V,r,r,18)],y.p),B.u,B.h,B.I,0,r),B.r,r,new A.aQ(0,q,0,1/0),new A.Q(w,r,r,v,r,r,B.z),r,r,r,D.as6,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b_W(s),r,r,r,r,r,r,r)},
gau(d){return this.e}}
C.w8.prototype={
d0(){var x=this,w=y.T,v=A.eT(x).G(A.cz($.bc(),new C.bF7(),y.D,w),w)
A.eT(x).NP(new C.bF8(x))
if(v==null)return B.a7
w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.LZ(0,"typing:"+x.x,B.ym).byr(new C.bF9(x,v),"typing")
w.PI(0)
x.y=w
x.Q=A.rp(B.hu,new C.bFa(x))
return B.a7},
akp(){var x,w=this,v=w.z
v.eg(v,new C.bF4(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c5(v,v.r,v.e,A.u(v).i("c5<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aS(w.gZ(0))||!B.e.e5(x,J.dnJ(w.gZ(0))))w.sZ(0,x)},
acL(d){var x,w=this,v=w.y,u=A.eT(w).a0(0,$.bc(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.cd(w.as).a<2e6)return
w.as=x
v.aer(0,"typing",A.R(["id",t,"name",d],y.N,y.z),B.GU).cH(new C.bFd(),new C.bFe(),y.H)},
cZ(d){var x=this.y,w=A.eT(this).a0(0,$.bc(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.jj(0,0),0,!1)
x.aer(0,"typing",A.R(["id",v,"stop",!0],y.N,y.z),B.GU).cH(new C.bFb(),new C.bFc(),y.H)}}
C.B7.prototype={}
C.aoq.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cg(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.df(1,B.be,A.h(s.c,1,B.a1,r,r,B.aa,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.dM,D.Pi],x))
w=A.a([A.N(w,B.u,B.h,B.l,0,r)],x)
v=s.y
if(v!=null){u=A.a2(999)
w.push(new A.S(B.uP,A.B(r,A.h(v,1,r,r,r,B.jk,r,r),B.r,r,r,new A.Q(B.cZ,r,r,u,r,r,B.z),r,r,r,B.D2,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.h(v,1,B.a1,r,r,A.aH(r,r,B.V,r,r,r,r,r,r,r,r,13,r,r,B.b0,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.N(A.a([q,B.aj,A.a4(A.x(w,B.G,B.h,B.I),1)],x),B.u,B.h,B.l,0,r)
q=A.a([new A.d3(0,B.bn,B.x.c3(0.06),B.Gm,14)],y.V)
w=A.aT(d,B.b4,y.w).w
v=new C.b07().$3(B.Eb,"Voltar",new C.b04(d))
u=s.r
v=A.a([v,B.aj,A.a4(u==null?t:A.aO(t,u,r),1)],x)
B.e.n(v,A.a([B.aj,A.Et(A.B(B.J,R.Ec,B.r,r,r,B.cf,r,44,r,r,r,r,44),r,new C.b05(s),new C.b06(s),r,D.bPh,"Mais op\xe7\xf5es",y.N)],x))
return A.B(r,A.x(A.a([A.N(v,B.u,B.h,B.l,0,r)],x),B.E,B.h,B.I),B.r,r,r,new A.Q(B.t,r,r,B.tE,q,r,B.z),r,r,r,new A.a3(20,w.r.b+20,20,14),r,r,r)},
gau(d){return this.c}}
C.acy.prototype={
t(d){return B.a8}}
C.zB.prototype={
t(d){var x=null,w=A.aT(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.x:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.S(E.N_,A.h(v,x,x,x,x,A.aH(x,x,C.d3m(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.h(this.c,x,x,x,x,A.aH(x,x,s?B.t:B.x,x,x,x,x,x,x,x,x,15,x,x,B.bi,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.e7(new A.aQ(0,w.a.a*0.78,0,1/0),A.B(x,A.x(o,B.G,B.h,B.I),B.r,x,x,new A.Q(r,x,x,new A.cI(F.yf,F.yf,new A.b9(q,q),new A.b9(p,p)),x,x,B.z),x,x,x,new A.a3(14,t,14,10),x,x,x),x)}}
C.aop.prototype={
aia(d){if(!N.GV(this.c.a.a)){d.O(y.q).f.a4(D.bZr)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.aO(A.B(B.J,B.qg,B.r,t,t,B.cf,t,44,t,t,t,t,44),u.e,t),B.a9],s))
x=A.a2(24)
w=A.aW(B.x,1.5)
r.push(A.a4(A.B(B.bj,A.cr(t,B.a7,!1,t,!0,B.y,t,A.ct(),u.c,t,t,t,t,t,2,A.iV(t,B.aS,t,B.Y,t,t,t,t,!0,B.aS,t,t,t,t,t,t,!1,t,t,t,t,B.aS,t,t,t,t,t,t,t,t,B.l4,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a0,!0,t,!0,t,!1,t,B.aB,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b_Y(u,d),t,!1,t,t,!1,t,!0,t,B.ak,t,t,t,t,t,t,t,t,t,t,t,B.eH,!0,B.ax,t,B.b1,t,B.a9J,t,t),B.r,t,t,new A.Q(B.t,t,w,x,t,t,B.z),t,48,t,B.bZ,t,t,t),1))
r.push(B.a9)
r.push(A.bi(t,!0,t,A.aO(A.B(B.J,D.aDF,B.r,t,t,B.cf,t,44,t,t,t,t,44),new C.b_Z(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a4,t))
v=A.N(r,B.u,B.h,B.l,0,t)
r=A.a([new A.d3(0,B.bn,B.x.c3(0.12),B.k8,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aG(A.a4S(B.y,new C.b0_(u),w,t,B.jA,B.bQ,new C.b00()),34,t),B.ad],s))
x.push(v)
return A.B(t,A.bF(!0,new A.S(B.hy,A.x(x,B.E,B.h,B.I),t),t,D.arH,!1),B.r,t,t,new A.Q(B.t,t,t,B.pj,r,t,B.z),t,t,t,t,t,t,t)}}
C.Rv.prototype={
t(d){var x=null,w=this.c
return A.an2(B.fa,w==null?D.bXv:new A.S(D.asF,A.c_(A.h(w,x,x,x,x,B.jn,x,x),x,x),x),B.c8,B.aM)}}
C.Kv.prototype={
P(){return new C.aeV()}}
C.aeV.prototype={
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
if(x!==w.d)w.p(new C.c8y(w,x))},
b6t(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aT(x,null,y.w).w
w=this.a
if(x.ax)w.c.hf(0)
else w.c.i4(0,B.ex,S.CD)},
t(d){var x,w,v,u=this,t=null,s=B.j.ah(u.a.d-u.e,0,99),r=y.p,q=A.a([A.j9(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.B(B.J,D.aDz,B.r,t,t,D.afE,t,44,t,t,t,t,44)],r)
if(x){x=A.a2(10)
v=A.aW(B.x,2)
r.push(A.ca(t,A.B(B.J,A.h(""+s,t,t,t,t,B.kj,t,t),B.r,t,B.lo,new A.Q(B.t,t,v,x,t,t,B.z),t,20,t,B.D_,t,t,t),t,t,t,-6,-6,t))}q.push(A.ca(16,A.bi(t,!0,t,A.aO(new A.bC(B.av,t,B.aD,B.r,r,t),u.gb6s(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a4,t),t,t,t,20,t,t))}return new A.bC(B.av,t,B.aD,B.y,q,t)}}
C.bp7.prototype={
I(){return"PopupMenuPosition."+this.b}}
C.aYM.prototype={
$1(d){return A.n3(d,null,!0,null,null,y.S,y.z)},
gX8(d){return D.ah1},
ayk(d,e,f,g,h){return this.gX8(this).$3$1(e,f,g,h)}}
C.aYN.prototype={
$3$1(d,e,f,g){return C.d7e(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.alZ.prototype={}
C.II.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b0D(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.acx.prototype={}
C.a5N.prototype={}
var z=a.updateTypes(["~()","ZM(M)","OL(M)","D<~>(c)","t<c>()","w8(c)","xX<0^,1^>(0^(){$allTransitiveDependencies!y<hb>?,argument!L?,dependencies!y<hb>?,from!kU?,isAutoDispose!C,name!c?,retry!by?(v,L)?})<fq<1^>,L?>"])
C.cNF.prototype={
$1(d){var x=null,w=y.p
return new A.S(D.at7,A.x(A.a([A.N(A.a([new C.O8(B.jY,"Foto","photo",x),new C.O8(D.aC8,"Ficheiro","file",x),new C.O8(P.kE,"Sticker","sticker",x),new C.O8(D.aC0,"GIF","gif",x)],w),B.u,B.a0J,B.l,0,x)],w),B.u,B.h,B.I),x)},
$S:68}
C.cNG.prototype={
$1(d){return D.cpk},
$S:z+1}
C.cNH.prototype={
$1(d){return D.cmG},
$S:z+2}
C.bKv.prototype={
$0(){return A.ao(this.b,!1).ao(this.a.e)},
$S:0}
C.cyO.prototype={
$0(){return A.ao(this.a,!1).ao(this.b)},
$S:0}
C.c_t.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c_u.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bj(this.b,y.P),v=A.u(w),w=new A.aj(w,w.gA(w),v.i("aj<V.E>")),u=y.f,v=v.i("V.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bo(s,new A.W(A.a_(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.a_(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c_v.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c_w.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c_y.prototype={
$2(d,e){var x=null,w=this.a
return A.eZ(!1,x,!0,A.hV(A.a2(10),A.ju(w.e[e].a,x,B.bw,x,x,x,x),B.bh),x,!0,x,x,x,x,x,x,x,x,new C.c_x(w,d,e),x,x,x,x,x,x,x)},
$S:1332}
C.c_x.prototype={
$0(){return A.ao(this.b,!1).ao(this.a.e[this.c].b)},
$S:0}
C.b_V.prototype={
$0(){var x=y.H
return A.ao(this.b,!1).h3(A.tx(new C.b_S(this.a),null,x),x)},
$S:0}
C.b_S.prototype={
$1(d){var x=null
return A.lo(A.cVH(B.am,x,B.t,x),B.am,A.c_(H.cWY(B.Y,A.os(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1333}
C.b_U.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1334}
C.b_T.prototype={
$3(d,e,f){var x=null
return A.B(x,D.aDM,B.r,B.aq,x,x,x,120,x,x,x,x,this.a)},
$S:67}
C.b_W.prototype={
$0(){return A.zc(A.dA(this.a.c,0,null),B.ql,null)},
$S:0}
C.bF7.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:17}
C.bF8.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aI(0)
x=w.y
w.y=null
if(x!=null){w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.y4(x).cH(new C.bF5(),new C.bF6(),y.H)}},
$S:0}
C.bF5.prototype={
$1(d){},
$S:123}
C.bF6.prototype={
$1(d){},
$S:13}
C.bF9.prototype={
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
C.bFa.prototype={
$1(d){return this.a.akp()},
$S:59}
C.bF4.prototype={
$2(d,e){return e.b.f3(this.a)},
$S:1335}
C.bFd.prototype={
$1(d){},
$S:266}
C.bFe.prototype={
$1(d){},
$S:13}
C.bFb.prototype={
$1(d){},
$S:266}
C.bFc.prototype={
$1(d){},
$S:13}
C.cU3.prototype={
$1(d){return B.e.gJ(d.split(" "))},
$S:25}
C.cTp.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
t=B.f.C(u.b)
t=A.h(t.length===0?"Anexo":t,2,B.a1,r,r,B.Iu,r,r)
s=u.d
s=s==null?r:A.h(s,r,r,r,r,r,r,r)
p.push(A.jo(!1,B.Y,r,r,!0,r,r,r,!0,r,D.aDx,r,r,r,r,new C.cTo(d,u),!1,r,r,r,r,r,s,r,t,r,E.Ph,r))}return A.bF(!0,new A.S(D.asD,A.x(A.a([D.caH,B.an,D.cbI,B.M,new A.df(1,B.be,A.d2(p,r,r,r,r,!1,!0),r)],q),B.G,B.h,B.I),r),r,B.Y,!0)},
$S:33}
C.cTo.prototype={
$0(){return A.ao(this.a,!1).ao(this.b)},
$S:0}
C.b07.prototype={
$3(d,e,f){var x=null
return A.kE(A.aO(A.B(B.J,d,B.r,x,x,B.cf,x,44,x,x,x,x,44),f,x),x,e)},
$S:1336}
C.b04.prototype={
$0(){return A.iL(this.a,!1)},
$S:0}
C.b06.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b05.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u].a
r.push(A.bp6(A.h(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bP9)
return r},
$S:61}
C.b_Y.prototype={
$1(d){return this.a.aia(this.b)},
$S:3}
C.b_Z.prototype={
$0(){return this.a.aia(this.b)},
$S:0}
C.b00.prototype={
$2(d,e){return B.a9},
$S:122}
C.b0_.prototype={
$2(d,e){var x=null,w=this.a,v=A.a2(17),u=A.aW(B.x,1.5)
return A.aO(A.B(B.J,A.h(w.w[e],x,x,x,x,B.dy,x,x),B.r,x,x,new A.Q(B.t,x,u,v,x,x,B.z),x,34,x,B.cF,x,x,x),new C.b_X(w,e),x)},
$S:209}
C.b_X.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.c8y.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b0D.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("II.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.aea.prototype,"gaTK","HU",3)
w(C,"dNu","dA8",5)
v(C.w8.prototype,"giH","d0",4)
var t
v(t=C.aeV.prototype,"ga1o","aTN",0)
v(t,"gb6s","b6t",0)
u(C,"dMw",1,function(){return{$allTransitiveDependencies:B.cM,argument:B.cM,dependencies:B.cM,from:B.cM,isAutoDispose:B.cM,name:B.cM,retry:B.cM}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bk0",function(d,e,f,g,h,i,j,k){return C.bk0(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bk0(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bk0(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.L,[C.IE,C.B7,C.aYM,C.aYN,C.alZ])
w(A.bw,[C.cNF,C.cNG,C.cNH,C.b_S,C.b_U,C.b_T,C.bF7,C.bF5,C.bF6,C.bF9,C.bFa,C.bFd,C.bFe,C.bFb,C.bFc,C.cU3,C.cTp,C.b07,C.b06,C.b05,C.b_Y])
w(A.H,[C.O8,C.ZM,C.Ru,C.aoq,C.acy,C.zB,C.aop,C.Rv])
w(A.bN,[C.bKv,C.cyO,C.c_t,C.c_u,C.c_v,C.c_w,C.c_x,C.b_V,C.b_W,C.bF8,C.cTo,C.b04,C.b_Z,C.b_X,C.c8y,C.b0D])
w(A.G,[C.OL,C.Kv])
w(A.Z,[C.aea,C.aeV])
w(A.cL,[C.c_y,C.bF4,C.b00,C.b0_])
v(C.w8,A.fq)
v(C.bp7,A.fj)
v(C.acx,A.kU)
v(C.II,C.acx)
v(C.a5N,C.II)
x(C.acx,C.alZ)})()
A.br(b.typeUniverse,JSON.parse('{"ZM":{"H":[],"e":[],"f":[]},"OL":{"G":[],"e":[],"f":[]},"O8":{"H":[],"e":[],"f":[]},"aea":{"Z":["OL"]},"Ru":{"H":[],"e":[],"f":[]},"w8":{"fq":["t<c>"]},"aoq":{"H":[],"e":[],"f":[]},"acy":{"H":[],"e":[],"f":[]},"Kv":{"G":[],"e":[],"f":[]},"zB":{"H":[],"e":[],"f":[]},"aop":{"H":[],"e":[],"f":[]},"Rv":{"H":[],"e":[],"f":[]},"aeV":{"Z":["Kv"]},"II":{"kU":[],"hb":[],"Hg":[],"lP":[]},"a5N":{"II":["1","2","2","3","2","xX<1,2>"],"kU":[],"hb":[],"Hg":[],"lP":[],"II.0":"1"}}'))
A.Q0(b.typeUniverse,JSON.parse('{"alZ":5,"acx":6}'))
var y=(function rtii(){var x=A.A
return{D:x("cH"),E:x("cf"),V:x("r<d3>"),X:x("r<pG<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a5<c,@>"),f:x("a5<@,@>"),w:x("dC"),S:x("fq<@>"),F:x("+(c,aa)"),C:x("B7"),N:x("c"),q:x("dj"),z:x("@"),r:x("v"),B:x("IE?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cbg=new A.F("Powered by GIPHY",null,G.Is,null,null,null,null,null,null,null)
D.ad6=new A.db(B.dQ,null,null,D.cbg,null)
D.afE=new A.Q(B.x,null,null,null,B.id,null,B.ap)
D.KC=new C.aYM()
D.ah1=new C.aYN()
D.arH=new A.a3(0,0,0,24)
D.as6=new A.a3(12,10,14,10)
D.asA=new A.a3(16,16,16,12)
D.asC=new A.a3(16,16,16,24)
D.asD=new A.a3(16,16,16,8)
D.asF=new A.a3(16,2,16,8)
D.at7=new A.a3(20,18,20,24)
D.aub=new A.a3(8,12,8,12)
D.aC0=new A.b_(57404,"HeroiconsSolid",null,!1)
D.aC8=new A.b_(57436,"HeroiconsSolid",null,!1)
D.Pi=new A.bb(B.hC,18,B.bt,null,"Verificado",null)
D.aDx=new A.bb(B.fi,null,B.V,null,null,null)
D.aBQ=new A.b_(57347,"HeroiconsSolid",null,!1)
D.aDz=new A.bb(D.aBQ,20,B.t,null,null,null)
D.aDF=new A.bb(B.nW,20,B.t,null,null,null)
D.aDM=new A.bb(B.jY,null,B.V,null,null,null)
D.aCQ=new A.bb(B.vi,null,null,null,null,null)
D.aF2=new A.dG(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aCQ,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bwV=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bzb=x([],A.A("r<daV>"))
D.bzf=x([],A.A("r<+(c,~())>"))
D.ie=x([],y.L)
D.amm=new A.X(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.C)
D.ana=new A.X(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.C)
D.aoc=new A.X(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.C)
D.amN=new A.X(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.C)
D.bDz=x([D.amm,B.d8,D.ana,D.aoc,D.amN],A.A("r<X>"))
D.bP9=new A.jO("report",!0,Q.aaS,null,A.A("jO<c>"))
D.bPh=new C.bp7(1,"under")
D.clJ=new C.acy(null)
D.bPl=new A.eV(null,0,0,null,null,null,D.clJ,null)
D.bXv=new A.bT(1/0,null,null,null)
D.bY6=new L.Bm(12,3,null)
D.bYu=new A.Bp(3,6,6,1,null)
D.caY=new A.F("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.bZr=new A.bH(D.caY,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.ccB=new A.F("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.bZw=new A.bH(D.ccB,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.c9I=new A.F("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.bZU=new A.bH(D.c9I,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.c80=new A.F("Stickers",null,B.aa,null,null,null,null,null,null,null)
D.caH=new A.F("Que mensagem queres denunciar?",null,B.fR,null,null,null,null,null,null,null)
D.cbI=new A.F("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.L,null,null,null,null,null,null,null)
D.cmG=new C.OL(null)
D.cpk=new C.ZM(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0i","CQ",()=>D.KC.ayk(0,C.dNu(),A.A("w8"),A.A("t<c>"),y.N))})()};
(a=>{a["6Hq5YSpqZGNIompiAomtWdpZ+8o="]=a.current})($__dart_deferred_initializers__);