((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,Q,C={
dI_(){var x,w=$.I1(),v=J.nN(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aP(B.j.hB(w.py(256),16),2,"0")
return B.e.hz(v)},
aUZ(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aUZ=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.P()
q=r.b
q===$&&A.b()
q=q.gbq().e.a
u=(q==null?null:q.r).a
t=B.f.u(e,".")?B.e.ga5(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dI_()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.R("chat-attachments")
x=3
return A.d(q.ya(s,d,new A.qy("3600",!1,f)),$async$aUZ)
case 3:r=r.b.ay
r===$&&A.b()
v=r.R("chat-attachments").Cc(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aUZ,w)},
ddO(d){var x,w=B.e.ga5(d.split(".")).toLowerCase()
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
rA(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$rA=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bP(null,new C.cNr(),!1,d,!0,!1,null,l),$async$rA)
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
return A.d(new A.mV().aBi(85,2048,B.fF),$async$rA)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.kb(),$async$rA)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fb(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aUZ(t,s,C.ddO(s)),$async$rA)
case 12:v=new j.IC(f,r,s)
x=1
break
case 7:x=13
return A.d($.dik().xQ(D.byF,null,null),$async$rA)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.kb(),$async$rA)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a4(D.bYV)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.c7(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbtg(p))
if(B.f.fb(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aUZ(t,l,C.ddO(l)),$async$rA)
case 15:v=new j.IC(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bP(null,new C.cNs(),!1,d,!0,!1,null,l),$async$rA)
case 16:n=f
v=n==null?null:new C.IC("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bP(null,new C.cNt(),!1,d,!0,!0,null,l),$async$rA)
case 17:m=f
v=m==null?null:new C.IC(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rA,w)},
IC:function IC(d,e,f){this.a=d
this.b=e
this.c=f},
cNr:function cNr(){},
cNs:function cNs(){},
cNt:function cNt(){},
Od:function Od(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bK3:function bK3(d,e){this.a=d
this.b=e},
Zv:function Zv(d){this.a=d},
cyd:function cyd(d,e){this.a=d
this.b=e},
OP:function OP(d){this.a=d},
adT:function adT(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c_7:function c_7(d){this.a=d},
c_8:function c_8(d,e){this.a=d
this.b=e},
c_9:function c_9(d){this.a=d},
c_a:function c_a(d){this.a=d},
c_c:function c_c(d){this.a=d},
c_b:function c_b(d,e,f){this.a=d
this.b=e
this.c=f},
Rt:function Rt(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b_J:function b_J(d,e){this.a=d
this.b=e},
b_G:function b_G(d){this.a=d},
b_I:function b_I(d){this.a=d},
b_H:function b_H(d){this.a=d},
b_K:function b_K(d){this.a=d},
dA0(d){return new C.w0(d,A.E(y.N,y.F),new A.aa(A.ji(0,0),0,!1))},
d0j(d){var x,w=J.a6(d)
if(w.gY(d))return null
x=w.dl(d,new C.cTT(),y.N).bv(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
w0:function w0(d,e,f){var _=this
_.x=d
_.y=null
_.z=e
_.Q=null
_.as=f
_.b=null},
bEG:function bEG(){},
bEH:function bEH(d){this.a=d},
bEE:function bEE(){},
bEF:function bEF(){},
bEI:function bEI(d,e){this.a=d
this.b=e},
bEJ:function bEJ(d){this.a=d},
bED:function bED(d){this.a=d},
bEM:function bEM(){},
bEN:function bEN(){},
bEK:function bEK(){},
bEL:function bEL(){},
cTT:function cTT(){},
a_y(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a_y=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a4(D.bZi)
x=1
break}x=3
return A.d(A.bP(null,new C.cTc(A.ds(h,0,A.en(12,"count",y.r),A.a8(h).c).bv(0)),!1,d,!0,!0,null,y.C),$async$a_y)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.wt(d,e,f,u.c,u.d,g,t),$async$a_y)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a_y,w)},
B7:function B7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cTc:function cTc(d){this.a=d},
cTb:function cTb(d,e){this.a=d
this.b=e},
cVN(d,e,f,g,h,i,j,k,l){return new C.ao5(g,d,k,h,i,e,j,l,f,null)},
ao5:function ao5(d,e,f,g,h,i,j,k,l,m){var _=this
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
b_W:function b_W(){},
b_T:function b_T(d){this.a=d},
b_V:function b_V(d){this.a=d},
b_U:function b_U(d){this.a=d},
cGx(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.ae)
v=new A.b8(16,16)
u=d[x]
w.push(new A.bG(1,B.ap,A.y(t,A.x(A.a([A.i(u.a,1,B.V,t,t,B.ca,t,t),B.aO,A.i(u.b,t,t,t,t,B.bo,B.a3,t)],s),B.u,B.h,B.l),B.r,t,t,new A.R(B.am,t,t,new A.cI(v,v,v,v),t,t,B.z),t,t,t,D.atA,t,t,t),t))
B.e.n(r,w)}return A.K(r,B.u,B.h,B.l,0,t)},
akP(d,e,f){var x,w=null
if(f){x=A.hh(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.ad,B.bi,w,w,B.d8,w)
x=new A.an(A.hs(A.i(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.cb(B.a4,w,w,B.t,w,w,B.ad,w,w,B.d8)
x=new A.an(A.bC(A.i(d,w,w,w,w,w,w,w),e,x),w)}return A.aG(x,52,w)},
d_f(d,e,f,g){var x=null,w=y.p,v=A.a([new A.d_(1,B.b4,A.i(d,x,x,x,x,B.ca,B.a3,x),x)],w)
if(g)B.e.n(v,A.a([B.dy,D.P3],w))
v=A.a([new A.cj(d,76,e,!1,!0,x),B.aC,A.K(v,B.u,B.h,B.J,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aO,A.i(f,x,x,x,x,B.L,B.a3,x)],w))
return A.bH(B.au,A.a([new A.Q(B.iS,A.bY(A.x(v,B.u,B.h,B.l),x,x),x),D.bOT],w),B.x,B.az,x)},
cGe(d,e){var x,w,v=null,u=A.aR(d,B.dq,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a0)
w.push(e[x])
B.e.n(s,w)}return A.bE(!0,new A.dX(new A.aQ(0,1/0,0,u.a.b*0.9),A.e_(A.x(s,B.E,B.h,B.l),B.x,v,B.ao,v,B.av),v),v,B.Z,!1)},
acm:function acm(d){this.a=d},
d3c(d){var x,w,v,u
for(x=new A.cf(d),w=y.E,x=new A.af(x,x.gA(0),w.i("af<U.E>")),w=w.i("U.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bD0[B.j.aD(v,5)]},
cVM(d,e,f,g,h,i,j){return new C.ao4(d,i,f,e,g,j,h,null)},
zz:function zz(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ao4:function ao4(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b_M:function b_M(d,e){this.a=d
this.b=e},
b_N:function b_N(d,e){this.a=d
this.b=e},
b_P:function b_P(){},
b_O:function b_O(d){this.a=d},
b_L:function b_L(d,e){this.a=d
this.b=e},
Ru:function Ru(d,e){this.c=d
this.a=e},
Kx:function Kx(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aeC:function aeC(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
c8e:function c8e(d,e){this.a=d
this.b=e},
boE:function boE(d,e){this.a=d
this.b=e},
aYA:function aYA(){},
aYB:function aYB(){},
alE:function alE(){},
IG:function IG(){},
b0r:function b0r(d,e){this.a=d
this.b=e},
acl:function acl(){},
d71(d,e,f,g,h,i,j,k){return new C.a5t(A.dLO(C.dMx(),i,j),d,g,h,e,A.ald(e),f,i.i("@<0>").b8(j).b8(k).i("a5t<1,2,3>"))},
bjD(d,e,f,g,h,i,j,k,l,m){return new A.xY(d,h,f,j,k,g,e,i,l.i("@<0>").b8(m).i("xY<1,2>"))},
a5t:function a5t(d,e,f,g,h,i,j,k){var _=this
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
G=c[382]
H=c[177]
I=c[250]
K=c[154]
E=c[228]
L=c[168]
M=c[166]
N=c[260]
O=c[383]
P=c[155]
Q=c[427]
C=a.updateHolder(c[121],C)
D=c[222]
R=c[378]
S=c[393]
F=c[220]
T=c[399]
C.IC.prototype={
gan(d){return this.c}}
C.Od.prototype={
t(d){var x=null,w=A.a5(18),v=A.a5(18)
return A.fp(!1,w,!0,new A.Q(B.hA,A.x(A.a([A.y(x,A.aZ(this.c,$.ay,x,x,26),B.r,x,x,new A.R(B.am,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aC,A.i(this.d,x,x,x,x,B.iw,x,x)],y.p),B.u,B.h,B.J),x),x,!0,x,x,x,x,x,x,x,x,new C.bK3(this,d),x,x,x,x,x,x,x)}}
C.Zv.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bwi[x]
v=new A.b8(14,14)
s.push(A.fp(!1,new A.cI(v,v,v,v),!0,new A.Q(B.q8,A.asx(w,B.jC,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cyd(d,w),u,u,u,u,u,u,u))}return new A.Q(D.as_,A.x(A.a([D.c7j,B.U,A.SW(1,s,4,8,8,u,B.e1,!0)],t),B.G,B.h,B.J),u)}}
C.OP.prototype={
P(){return new C.adT(new A.aL(B.as,$.ab()),D.ih)}}
C.adT.prototype={
ag(){this.av()
this.HN("")},
m(){var x=this.d
x.a0$=$.ab()
x.X$=0
this.a9()},
HN(d){return this.bgV(d)},
bgV(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$HN=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c_7(s))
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
p=A.ajq("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aVq(p,null),$async$HN)
case 6:o=f
q=o
n=y.j.a(J.h(y.P.a(B.bn.j6(0,A.je(A.jb(q.e)).bJ(0,q.w),null)),"data"))
s.p(new C.c_8(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c_9(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c_a(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$HN,w)},
t(d){var x=this,w=null,v=A.aR(d,w,y.w).w,u=A.cz(w,B.aa,!1,w,!0,B.x,w,A.cE(),x.d,w,w,w,w,w,2,D.aEI,B.a1,!0,w,!0,w,!1,w,B.aD,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaTw(),w,!1,w,w,!1,w,!0,w,B.ao,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.aA,w,B.b6,w,B.rW,w,w),t=x.r
if(t!=null)t=A.bY(A.i(t,w,w,w,w,B.mA,B.a3,w),w,w)
else t=x.f?D.bXu:M.b9K(D.bXS,new C.c_c(x),x.e.length,w,w,!1)
return A.aG(new A.Q(D.arY,A.x(A.a([u,B.ac,A.a1(t,1),B.aC,D.acS],y.p),B.G,B.h,B.l),w),v.a.b*0.62,w)}}
C.Rt.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aR(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b1(s.c,"asset:"))return A.asx(B.f.bB(s.c,6),B.jC,120,120)
if(p==="image"||p==="gif")return A.d2(r,A.i4(A.a5(16),new A.dX(new A.aQ(0,q,0,320),A.iF(s.c,new C.b_H(q),B.bm,r,new C.b_I(q),r,r),r)),B.a1,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b_J(s,d),r,r,r,r,r,r,!1,B.b0)
p=A.a5(16)
x=s.f
w=x?$.ay:B.am
v=A.a5(16)
u=A.aZ(Q.OC,x?B.t:$.ay,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.i(t,2,B.V,r,r,A.aM(r,r,x?B.t:B.y,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fp(!1,p,!0,A.y(r,A.K(A.a([u,B.ab,new A.d_(1,B.b4,t,r),B.b5,A.aZ(B.vl,x?B.t:B.Y,r,r,18)],y.p),B.u,B.h,B.J,0,r),B.r,r,new A.aQ(0,q,0,1/0),new A.R(w,r,r,v,r,r,B.z),r,r,r,D.art,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b_K(s),r,r,r,r,r,r,r)},
gan(d){return this.e}}
C.w0.prototype={
d_(){var x=this,w=y.T,v=A.eS(x).G(A.cx($.bc(),new C.bEG(),y.D,w),w)
A.eS(x).NJ(new C.bEH(x))
if(v==null)return B.aa
w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.LT(0,"typing:"+x.x,B.yt).by8(new C.bEI(x,v),"typing")
w.PB(0)
x.y=w
x.Q=A.rk(B.hz,new C.bEJ(x))
return B.aa},
akc(){var x,w=this,v=w.z
v.ef(v,new C.bED(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c3(v,v.r,v.e,A.u(v).i("c3<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aS(w.gZ(0))||!B.e.e3(x,J.dnB(w.gZ(0))))w.sZ(0,x)},
acB(d){var x,w=this,v=w.y,u=A.eS(w).a_(0,$.bc(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.cb(w.as).a<2e6)return
w.as=x
v.aeg(0,"typing",A.S(["id",t,"name",d],y.N,y.z),B.GN).cC(new C.bEM(),new C.bEN(),y.H)},
cX(d){var x=this.y,w=A.eS(this).a_(0,$.bc(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.ji(0,0),0,!1)
x.aeg(0,"typing",A.S(["id",v,"stop",!0],y.N,y.z),B.GN).cC(new C.bEK(),new C.bEL(),y.H)}}
C.B7.prototype={}
C.ao5.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cj(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.d_(1,B.b4,A.i(s.c,1,B.V,r,r,B.a5,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.dy,D.P3],x))
w=A.a([A.K(w,B.u,B.h,B.l,0,r)],x)
v=s.y
if(v!=null){u=A.a5(999)
w.push(new A.Q(B.q4,A.y(r,A.i(v,1,r,r,r,B.jp,r,r),B.r,r,r,new A.R(B.ds,r,r,u,r,r,B.z),r,r,r,B.CZ,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.i(v,1,B.V,r,r,A.aM(r,r,B.Y,r,r,r,r,r,r,r,r,13,r,r,B.b2,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.K(A.a([q,B.ai,A.a1(A.x(w,B.G,B.h,B.J),1)],x),B.u,B.h,B.l,0,r)
q=A.a([new A.f9(0,B.d_,B.y.cc(0.06),B.a1i,14)],y.V)
w=A.aR(d,B.b3,y.w).w
v=new C.b_W().$3(B.qk,"Voltar",new C.b_T(d))
u=s.r
v=A.a([v,B.ai,A.a1(u==null?t:A.aK(t,u,r),1)],x)
B.e.n(v,A.a([B.ai,A.Ku(A.y(B.H,S.P6,B.r,r,r,r,r,44,r,r,r,r,44),r,new C.b_U(s),new C.b_V(s),r,D.bOP,"Mais op\xe7\xf5es",y.N)],x))
return A.y(r,A.x(A.a([A.K(v,B.u,B.h,B.l,0,r)],x),B.E,B.h,B.J),B.r,r,r,new A.R(B.t,r,r,B.tH,q,r,B.z),r,r,r,new A.a_(20,w.r.b+20,20,14),r,r,r)},
gan(d){return this.c}}
C.acm.prototype={
t(d){return B.a9}}
C.zz.prototype={
t(d){var x=null,w=A.aR(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.Q(E.MW,A.i(v,x,x,x,x,A.aM(x,x,C.d3c(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.i(this.c,x,x,x,x,A.aM(x,x,s?B.t:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bj,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.dX(new A.aQ(0,w.a.a*0.78,0,1/0),A.y(x,A.x(o,B.G,B.h,B.J),B.r,x,x,new A.R(r,x,x,new A.cI(F.yl,F.yl,new A.b8(q,q),new A.b8(p,p)),x,x,B.z),x,x,x,new A.a_(14,t,14,10),x,x,x),x)}}
C.ao4.prototype={
ahZ(d){if(!P.GS(this.c.a.a)){d.O(y.q).f.a4(D.bYQ)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.aK(A.y(B.H,I.vv,B.r,t,t,B.fb,t,44,t,t,t,t,44),u.e,t),B.ab],s))
x=A.a5(24)
w=A.aV(B.y,1.5)
r.push(A.a1(A.y(B.bk,A.cz(t,B.aa,!1,t,!0,B.x,t,A.cE(),u.c,t,t,t,t,t,2,A.j3(t,B.aP,t,B.Z,t,t,t,t,!0,B.aP,t,t,t,t,t,t,!1,t,t,t,t,B.aP,t,t,t,t,t,t,t,t,B.l5,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a1,!0,t,!0,t,!1,t,B.aD,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b_M(u,d),t,!1,t,t,!1,t,!0,t,B.ao,t,t,t,t,t,t,t,t,t,t,t,B.ed,!0,B.aA,t,B.b6,t,B.a9r,t,t),B.r,t,t,new A.R(B.t,t,w,x,t,t,B.z),t,48,t,B.cc,t,t,t),1))
r.push(B.ab)
r.push(A.bo(t,!0,t,A.aK(A.y(B.H,D.aDe,B.r,t,t,B.fb,t,44,t,t,t,t,44),new C.b_N(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a6,t))
v=A.K(r,B.u,B.h,B.l,0,t)
r=A.a([new A.f9(0,B.d_,B.y.cc(0.12),B.mf,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aG(A.EB(B.x,new C.b_O(u),w,t,B.hZ,B.bG,new C.b_P()),34,t),B.ac],s))
x.push(v)
return A.y(t,A.bE(!0,new A.Q(B.eT,A.x(x,B.E,B.h,B.J),t),t,D.aqZ,!1),B.r,t,t,new A.R(B.t,t,t,B.pn,r,t,B.z),t,t,t,t,t,t,t)}}
C.Ru.prototype={
t(d){var x=null,w=this.c
return A.amI(B.ft,w==null?D.bWV:new A.Q(D.as1,A.bY(A.i(w,x,x,x,x,B.ke,x,x),x,x),x),B.c4,B.aR)}}
C.Kx.prototype={
P(){return new C.aeC()}}
C.aeC.prototype={
ag(){var x,w=this
w.av()
x=w.a
w.e=x.d
x.c.am(0,w.ga1d())},
bk(d){var x,w,v=this
v.bE(d)
x=d.c
if(x!==v.a.c){w=v.ga1d()
x.a1(0,w)
v.a.c.am(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.a1(0,this.ga1d())
this.a9()},
aTz(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbA(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.c8e(w,x))},
b69(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aR(x,null,y.w).w
w=this.a
if(x.ax)w.c.hg(0)
else w.c.i3(0,B.ez,T.CB)},
t(d){var x,w,v,u=this,t=null,s=B.j.ah(u.a.d-u.e,0,99),r=y.p,q=A.a([A.ib(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.y(B.H,D.aD8,B.r,t,t,D.aft,t,44,t,t,t,t,44)],r)
if(x){x=A.a5(10)
v=A.aV(B.y,2)
r.push(A.cc(t,A.y(B.H,A.i(""+s,t,t,t,t,B.iw,t,t),B.r,t,B.mW,new A.R(B.t,t,v,x,t,t,B.z),t,20,t,O.Nw,t,t,t),t,t,t,-6,-6,t))}q.push(A.cc(16,A.bo(t,!0,t,A.aK(A.bH(B.au,r,B.r,B.az,t),u.gb68(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a6,t),t,t,t,20,t,t))}return A.bH(B.au,q,B.x,B.az,t)}}
C.boE.prototype={
I(){return"PopupMenuPosition."+this.b}}
C.aYA.prototype={
$1(d){return A.n2(d,null,!0,null,null,y.S,y.z)},
gX_(d){return D.agh},
ay5(d,e,f,g,h){return this.gX_(this).$3$1(e,f,g,h)}}
C.aYB.prototype={
$3$1(d,e,f,g){return C.d71(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.alE.prototype={}
C.IG.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b0r(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.acl.prototype={}
C.a5t.prototype={}
var z=a.updateTypes(["~()","Zv(N)","OP(N)","D<~>(c)","t<c>()","w0(c)","xY<0^,1^>(0^(){$allTransitiveDependencies!A<h8>?,argument!M?,dependencies!A<h8>?,from!kM?,isAutoDispose!B,name!c?,retry!bu?(v,M)?})<fr<1^>,M?>"])
C.cNr.prototype={
$1(d){var x=null,w=y.p
return new A.Q(D.asy,A.x(A.a([A.K(A.a([new C.Od(B.j0,"Foto","photo",x),new C.Od(D.aBC,"Ficheiro","file",x),new C.Od(N.jT,"Sticker","sticker",x),new C.Od(D.aBu,"GIF","gif",x)],w),B.u,B.a0u,B.l,0,x)],w),B.u,B.h,B.J),x)},
$S:72}
C.cNs.prototype={
$1(d){return D.cot},
$S:z+1}
C.cNt.prototype={
$1(d){return D.clS},
$S:z+2}
C.bK3.prototype={
$0(){return A.ap(this.b,!1).ap(this.a.e)},
$S:0}
C.cyd.prototype={
$0(){return A.ap(this.a,!1).ap(this.b)},
$S:0}
C.c_7.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c_8.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bd(this.b,y.P),v=A.u(w),w=new A.af(w,w.gA(w),v.i("af<U.E>")),u=y.f,v=v.i("U.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bf(s,new A.W(A.X(J.h(u.a(J.h(u.a(J.h(x,"images")),"fixed_width_small")),"url")),A.X(J.h(u.a(J.h(u.a(J.h(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c_9.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c_a.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c_c.prototype={
$2(d,e){var x=null,w=this.a
return A.fp(!1,x,!0,A.i4(A.a5(10),A.iF(w.e[e].a,x,B.bm,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c_b(w,d,e),x,x,x,x,x,x,x)},
$S:1327}
C.c_b.prototype={
$0(){return A.ap(this.b,!1).ap(this.a.e[this.c].b)},
$S:0}
C.b_J.prototype={
$0(){var x=y.H
return A.ap(this.b,!1).fO(A.tq(new C.b_G(this.a),null,x),x)},
$S:0}
C.b_G.prototype={
$1(d){var x=null
return A.lg(A.cVv(B.an,x,B.t,x),B.an,A.bY(H.cWL(B.Z,A.nL(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1328}
C.b_I.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1329}
C.b_H.prototype={
$3(d,e,f){var x=null
return A.y(x,D.aDo,B.r,B.am,x,x,x,120,x,x,x,x,this.a)},
$S:64}
C.b_K.prototype={
$0(){return A.wq(A.dx(this.a.c,0,null),B.o6,null)},
$S:0}
C.bEG.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bEH.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aJ(0)
x=w.y
w.y=null
if(x!=null){w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.xX(x).cC(new C.bEE(),new C.bEF(),y.H)}},
$S:0}
C.bEE.prototype={
$1(d){},
$S:115}
C.bEF.prototype={
$1(d){},
$S:14}
C.bEI.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.dZ(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.w(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.w(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.K(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.W(v,new A.aa(Date.now(),0,!1).dK(5e6)))}u.akc()},
$S:201}
C.bEJ.prototype={
$1(d){return this.a.akc()},
$S:59}
C.bED.prototype={
$2(d,e){return e.b.f3(this.a)},
$S:1330}
C.bEM.prototype={
$1(d){},
$S:256}
C.bEN.prototype={
$1(d){},
$S:14}
C.bEK.prototype={
$1(d){},
$S:256}
C.bEL.prototype={
$1(d){},
$S:14}
C.cTT.prototype={
$1(d){return B.e.gJ(d.split(" "))},
$S:25}
C.cTc.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.H)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.i(t.length===0?"Anexo":t,2,B.V,r,r,B.In,r,r)
s=u.d
s=s==null?r:A.i(s,r,r,r,r,r,r,r)
p.push(A.jm(!1,B.Z,r,r,!0,r,r,r,!0,r,D.aD7,r,r,r,r,new C.cTb(d,u),!1,r,r,r,r,r,s,r,t,r,E.P1,r))}return A.bE(!0,new A.Q(D.as0,A.x(A.a([D.c9Y,B.aw,D.caZ,B.M,new A.d_(1,B.b4,A.d5(p,r,r,r,!1,!0),r)],q),B.G,B.h,B.J),r),r,B.Z,!0)},
$S:29}
C.cTb.prototype={
$0(){return A.ap(this.a,!1).ap(this.b)},
$S:0}
C.b_W.prototype={
$3(d,e,f){var x=null
return A.kV(A.aK(A.y(B.H,d,B.r,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1331}
C.b_T.prototype={
$0(){return A.i1(this.a,!1)},
$S:0}
C.b_V.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.H)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b_U.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.H)(x),++u){t=x[u].a
r.push(A.boD(A.i(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bOH)
return r},
$S:63}
C.b_M.prototype={
$1(d){return this.a.ahZ(this.b)},
$S:3}
C.b_N.prototype={
$0(){return this.a.ahZ(this.b)},
$S:0}
C.b_P.prototype={
$2(d,e){return B.ab},
$S:75}
C.b_O.prototype={
$2(d,e){var x=null,w=this.a,v=A.a5(17),u=A.aV(B.y,1.5)
return A.aK(A.y(B.H,A.i(w.w[e],x,x,x,x,B.dB,x,x),B.r,x,x,new A.R(B.t,x,u,v,x,x,B.z),x,34,x,B.cp,x,x,x),new C.b_L(w,e),x)},
$S:188}
C.b_L.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.c8e.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b0r.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("IG.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.adT.prototype,"gaTw","HN",3)
w(C,"dNv","dA0",5)
v(C.w0.prototype,"giG","d_",4)
var t
v(t=C.aeC.prototype,"ga1d","aTz",0)
v(t,"gb68","b69",0)
u(C,"dMx",1,function(){return{$allTransitiveDependencies:B.cH,argument:B.cH,dependencies:B.cH,from:B.cH,isAutoDispose:B.cH,name:B.cH,retry:B.cH}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bjD",function(d,e,f,g,h,i,j,k){return C.bjD(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bjD(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bjD(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.M,[C.IC,C.B7,C.aYA,C.aYB,C.alE])
w(A.bx,[C.cNr,C.cNs,C.cNt,C.b_G,C.b_I,C.b_H,C.bEG,C.bEE,C.bEF,C.bEI,C.bEJ,C.bEM,C.bEN,C.bEK,C.bEL,C.cTT,C.cTc,C.b_W,C.b_V,C.b_U,C.b_M])
w(A.G,[C.Od,C.Zv,C.Rt,C.ao5,C.acm,C.zz,C.ao4,C.Ru])
w(A.bS,[C.bK3,C.cyd,C.c_7,C.c_8,C.c_9,C.c_a,C.c_b,C.b_J,C.b_K,C.bEH,C.cTb,C.b_T,C.b_N,C.b_L,C.c8e,C.b0r])
w(A.I,[C.OP,C.Kx])
w(A.a2,[C.adT,C.aeC])
w(A.cJ,[C.c_c,C.bED,C.b_P,C.b_O])
v(C.w0,A.fr)
v(C.boE,A.fi)
v(C.acl,A.kM)
v(C.IG,C.acl)
v(C.a5t,C.IG)
x(C.acl,C.alE)})()
A.bF(b.typeUniverse,JSON.parse('{"Zv":{"G":[],"e":[],"f":[]},"OP":{"I":[],"e":[],"f":[]},"Od":{"G":[],"e":[],"f":[]},"adT":{"a2":["OP"]},"Rt":{"G":[],"e":[],"f":[]},"w0":{"fr":["t<c>"]},"ao5":{"G":[],"e":[],"f":[]},"acm":{"G":[],"e":[],"f":[]},"Kx":{"I":[],"e":[],"f":[]},"zz":{"G":[],"e":[],"f":[]},"ao4":{"G":[],"e":[],"f":[]},"Ru":{"G":[],"e":[],"f":[]},"aeC":{"a2":["Kx"]},"IG":{"kM":[],"h8":[],"Hd":[],"lL":[]},"a5t":{"IG":["1","2","2","3","2","xY<1,2>"],"kM":[],"h8":[],"Hd":[],"lL":[],"IG.0":"1"}}'))
A.ajh(b.typeUniverse,JSON.parse('{"alE":5,"acl":6}'))
var y=(function rtii(){var x=A.C
return{D:x("cH"),E:x("cf"),V:x("r<f9>"),X:x("r<pD<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dS"),S:x("fr<@>"),F:x("+(c,aa)"),C:x("B7"),N:x("c"),q:x("df"),z:x("@"),r:x("v"),B:x("IC?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cay=new A.F("Powered by GIPHY",null,G.Il,null,null,null,null,null,null,null)
D.acS=new A.dn(B.e3,null,null,D.cay,null)
D.aft=new A.R(B.y,null,null,null,B.jY,null,B.aq)
D.Kv=new C.aYA()
D.agh=new C.aYB()
D.aqZ=new A.a_(0,0,0,24)
D.art=new A.a_(12,10,14,10)
D.arY=new A.a_(16,16,16,12)
D.as_=new A.a_(16,16,16,24)
D.as0=new A.a_(16,16,16,8)
D.as1=new A.a_(16,2,16,8)
D.asy=new A.a_(20,18,20,24)
D.atA=new A.a_(8,12,8,12)
D.aBu=new A.b3(57404,"HeroiconsSolid",null,!1)
D.aBC=new A.b3(57436,"HeroiconsSolid",null,!1)
D.P3=new A.b2(B.hE,18,B.a4,null,"Verificado",null)
D.aD7=new A.b2(B.ff,null,B.Y,null,null,null)
D.aBk=new A.b3(57347,"HeroiconsSolid",null,!1)
D.aD8=new A.b2(D.aBk,20,B.t,null,null,null)
D.aDe=new A.b2(B.nZ,20,B.t,null,null,null)
D.aDo=new A.b2(B.j0,null,B.Y,null,null,null)
D.aCc=new A.b2(B.vo,null,null,null,null,null)
D.aEI=new A.dR(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aCc,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bwi=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.byF=x([],A.C("r<daI>"))
D.byJ=x([],A.C("r<+(c,~())>"))
D.ih=x([],y.L)
D.alF=new A.Y(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.C)
D.amr=new A.Y(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.C)
D.anv=new A.Y(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.C)
D.am5=new A.Y(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.C)
D.bD0=x([D.alF,B.du,D.amr,D.anv,D.am5],A.C("r<Y>"))
D.bOH=new A.jL("report",!0,R.aaD,null,A.C("jL<c>"))
D.bOP=new C.boE(1,"under")
D.ckV=new C.acm(null)
D.bOT=new A.eK(null,0,0,null,null,null,D.ckV,null)
D.bWV=new A.bR(1/0,null,null,null)
D.bXu=new L.Bn(12,3,null)
D.bXS=new A.Bq(3,6,6,1,null)
D.caf=new A.F("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.bYQ=new A.bJ(D.caf,null,null,null,null,null,null,null,null,null,null,null,null,B.S,!1,null,null,null,B.x,null)
D.cbS=new A.F("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.bYV=new A.bJ(D.cbS,null,null,null,null,null,null,null,null,null,null,null,null,B.S,!1,null,null,null,B.x,null)
D.c8Y=new A.F("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.bZi=new A.bJ(D.c8Y,null,null,null,null,null,null,null,null,null,null,null,null,B.S,!1,null,null,null,B.x,null)
D.c7j=new A.F("Stickers",null,B.a5,null,null,null,null,null,null,null)
D.c9Y=new A.F("Que mensagem queres denunciar?",null,B.fT,null,null,null,null,null,null,null)
D.caZ=new A.F("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.L,null,null,null,null,null,null,null)
D.clS=new C.OP(null)
D.cot=new C.Zv(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0p","CR",()=>D.Kv.ay5(0,C.dNv(),A.C("w0"),A.C("t<c>"),y.N))})()};
(a=>{a["GmlJW/Ub8Mcyn2YXGZJoHzmI+4g="]=a.current})($__dart_deferred_initializers__);