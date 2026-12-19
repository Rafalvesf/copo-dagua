((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,Q,C={
dA8(){var x,w=$.Hf(),v=J.nk(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aM(B.j.hA(w.pb(256),16),2,"0")
return B.e.i1(v)},
aSa(d,e,f){var x=0,w=A.m(y.N),v,u,t,s,r,q
var $async$aSa=A.i(function(g,h){if(g===1)return A.j(h,w)
for(;;)switch(x){case 0:r=$.P()
q=r.b
q===$&&A.b()
q=q.gbq().e.a
u=(q==null?null:q.r).a
t=B.f.v(e,".")?B.e.ga8(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dA8()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.T("chat-attachments")
x=3
return A.d(q.xJ(s,d,new A.qj("3600",!1,f)),$async$aSa)
case 3:r=r.b.ay
r===$&&A.b()
v=r.T("chat-attachments").BQ(s)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$aSa,w)},
d7B(d){var x,w=B.e.ga8(d.split(".")).toLowerCase()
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
rj(d){var x=0,w=A.m(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$rj=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bM(null,new C.cIl(),!1,d,!0,!1,null,l),$async$rj)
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
return A.d(new A.mw().aAe(85,2048,B.fG),$async$rj)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.jT(),$async$rj)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.ft(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aSa(t,s,C.d7B(s)),$async$rj)
case 12:v=new j.HO(f,r,s)
x=1
break
case 7:x=13
return A.d($.dc0().xp(D.byD,null,null),$async$rj)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.jT(),$async$rj)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.P(y.q).f.a2(D.bZj)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.c8(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbr5(p))
if(B.f.ft(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aSa(t,l,C.d7B(l)),$async$rj)
case 15:v=new j.HO(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bM(null,new C.cIm(),!1,d,!0,!1,null,l),$async$rj)
case 16:n=f
v=n==null?null:new C.HO("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bM(null,new C.cIn(),!1,d,!0,!0,null,l),$async$rj)
case 17:m=f
v=m==null?null:new C.HO(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$rj,w)},
HO:function HO(d,e,f){this.a=d
this.b=e
this.c=f},
cIl:function cIl(){},
cIm:function cIm(){},
cIn:function cIn(){},
N8:function N8(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bDX:function bDX(d,e){this.a=d
this.b=e},
Y8:function Y8(d){this.a=d},
ctf:function ctf(d,e){this.a=d
this.b=e},
NL:function NL(d){this.a=d},
acn:function acn(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
bTD:function bTD(d){this.a=d},
bTF:function bTF(d){this.a=d},
bTE:function bTE(d,e,f){this.a=d
this.b=e
this.c=f},
Qj:function Qj(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aXK:function aXK(d,e){this.a=d
this.b=e},
aXH:function aXH(d){this.a=d},
aXJ:function aXJ(d){this.a=d},
aXI:function aXI(d){this.a=d},
aXL:function aXL(d){this.a=d},
dso(d){return new C.vu(d,A.L(y.N,y.F),new A.aa(A.kY(0,0),0,!1))},
cVR(d){var x,w=J.a4(d)
if(w.gZ(d))return null
x=w.dl(d,new C.cOP(),y.N).bt(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
vu:function vu(d,e,f){var _=this
_.x=d
_.y=null
_.z=e
_.Q=null
_.as=f
_.b=null},
bz0:function bz0(){},
bz1:function bz1(d){this.a=d},
byZ:function byZ(){},
bz_:function bz_(){},
bz2:function bz2(d,e){this.a=d
this.b=e},
bz3:function bz3(d){this.a=d},
byY:function byY(d){this.a=d},
bz6:function bz6(){},
bz7:function bz7(){},
bz4:function bz4(){},
bz5:function bz5(){},
cOP:function cOP(){},
Zg(d,e,f,g,h){var x=0,w=A.m(y.H),v,u,t
var $async$Zg=A.i(function(i,j){if(i===1)return A.j(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.P(y.q).f.a2(D.bZG)
x=1
break}x=3
return A.d(A.bM(null,new C.cO9(A.d7(h,0,A.dN(12,"count",y.r),A.a7(h).c).bt(0)),!1,d,!0,!0,null,y.C),$async$Zg)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.vV(d,e,f,u.c,u.d,g,t),$async$Zg)
case 4:case 1:return A.k(v,w)}})
return A.l($async$Zg,w)},
Az:function Az(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cO9:function cO9(d){this.a=d},
cO8:function cO8(d,e){this.a=d
this.b=e},
cQz(d,e,f,g,h,i,j,k,l){return new C.amF(g,d,k,h,i,e,j,l,f,null)},
amF:function amF(d,e,f,g,h,i,j,k,l,m){var _=this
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
aXX:function aXX(){},
aXU:function aXU(d){this.a=d},
aXW:function aXW(d){this.a=d},
aXV:function aXV(d){this.a=d},
cBs(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.af)
v=new A.b0(16,16)
u=d[x]
w.push(new A.bt(1,B.al,A.w(t,A.v(A.a([A.f(u.a,1,B.R,t,t,B.c9,t,t),B.aO,A.f(u.b,t,t,t,t,B.bn,B.a4,t)],s),B.u,B.h,B.k),B.r,t,t,new A.Q(B.am,t,t,new A.cx(v,v,v,v),t,t,B.z),t,t,t,D.atz,t,t,t),t))
B.e.p(r,w)}return A.D(r,B.u,B.h,B.k,0,t)},
ajq(d,e,f){var x,w=null
if(f){x=A.fP(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.ae,B.b6,w,w,B.cR,w)
x=new A.ak(A.h0(A.f(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.c5(B.Y,w,w,B.t,w,w,B.ae,w,w,B.cR)
x=new A.ak(A.bx(A.f(d,w,w,w,w,w,w,w),e,x),w)}return A.aB(x,52,w)},
cUN(d,e,f,g){var x=null,w=y.p,v=A.a([new A.d_(1,B.b8,A.f(d,x,x,x,x,B.c9,B.a4,x),x)],w)
if(g)B.e.p(v,A.a([B.dL,D.P4],w))
v=A.a([new A.cb(d,76,e,!1,!0,x),B.aB,A.D(v,B.u,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.p(v,A.a([B.aO,A.f(f,x,x,x,x,B.L,B.a4,x)],w))
return A.bF(B.at,A.a([new A.N(B.iQ,A.bS(A.v(v,B.u,B.h,B.k),x,x),x),D.bOM],w),B.x,B.ay,x)},
cB9(d,e){var x,w,v=null,u=A.aM(d,B.dd,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a0)
w.push(e[x])
B.e.p(s,w)}return A.bE(!0,new A.dZ(new A.aO(0,1/0,0,u.a.b*0.9),A.dM(A.v(s,B.E,B.h,B.k),B.x,v,B.ap,v,B.av),v),v,B.a_,!1)},
aaR:function aaR(d){this.a=d},
cYC(d){var x,w,v,u
for(x=new A.cc(d),w=y.E,x=new A.ac(x,x.gA(0),w.i("ac<U.E>")),w=w.i("U.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bCX[B.j.aA(v,5)]},
cQy(d,e,f,g,h,i,j){return new C.amE(d,i,f,e,g,j,h,null)},
yZ:function yZ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
amE:function amE(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aXN:function aXN(d,e){this.a=d
this.b=e},
aXO:function aXO(d,e){this.a=d
this.b=e},
aXQ:function aXQ(){},
aXP:function aXP(d){this.a=d},
aXM:function aXM(d,e){this.a=d
this.b=e},
Qk:function Qk(d,e){this.c=d
this.a=e},
JG:function JG(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ad6:function ad6(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
c2c:function c2c(d,e){this.a=d
this.b=e},
bkJ:function bkJ(d,e){this.a=d
this.b=e},
aVI:function aVI(){},
aVJ:function aVJ(){},
akk:function akk(){},
HT:function HT(){},
aYs:function aYs(d,e){this.a=d
this.b=e},
aaQ:function aaQ(){},
d1h(d,e,f,g,h,i,j,k){return new C.a4a(A.dDW(C.dEE(),i,j),d,g,h,e,A.ajP(e),f,i.i("@<0>").b2(j).b2(k).i("a4a<1,2,3>"))},
bfu(d,e,f,g,h,i,j,k,l,m){return new A.xk(d,h,f,j,k,g,e,i,l.i("@<0>").b2(m).i("xk<1,2>"))},
a4a:function a4a(d,e,f,g,h,i,j,k){var _=this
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
G=c[376]
H=c[178]
I=c[242]
K=c[151]
E=c[216]
L=c[167]
M=c[165]
N=c[252]
O=c[238]
P=c[152]
Q=c[416]
C=a.updateHolder(c[117],C)
D=c[210]
R=c[372]
S=c[386]
F=c[208]
T=c[392]
C.HO.prototype={}
C.N8.prototype={
t(d){var x=null,w=A.a3(18),v=A.a3(18)
return A.fq(!1,w,!0,new A.N(B.hC,A.v(A.a([A.w(x,A.aX(this.c,$.az,x,x,26),B.r,x,x,new A.Q(B.am,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aB,A.f(this.d,x,x,x,x,B.ix,x,x)],y.p),B.u,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bDX(this,d),x,x,x,x,x,x,x)}}
C.Y8.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bwh[x]
v=new A.b0(14,14)
s.push(A.fq(!1,new A.cx(v,v,v,v),!0,new A.N(B.nB,A.aqJ(w,B.jx,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.ctf(d,w),u,u,u,u,u,u,u))}return new A.N(D.arZ,A.v(A.a([D.c7T,B.V,A.RN(1,s,4,8,8,u,B.e_,!0)],t),B.G,B.h,B.I),u)}}
C.NL.prototype={
R(){return new C.acn(new A.aG(B.as,$.a8()),D.ik)}}
C.acn.prototype={
ad(){this.aq()
this.PR("")},
m(){var x=this.d
x.U$=$.a8()
x.W$=0
this.a7()},
PR(d){return this.beX(d)},
beX(d){var x=0,w=A.m(y.H),v,u=this
var $async$PR=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u.n(new C.bTD(u))
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$PR,w)},
t(d){var x=this,w=null,v=A.aM(d,w,y.w).w,u=A.cr(w,B.ac,!1,w,!0,B.x,w,A.ct(),x.d,w,w,w,w,w,2,D.aEF,B.a2,!0,w,!0,w,!1,w,B.aE,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaS9(),w,!1,w,w,!1,w,!0,w,B.ap,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.az,w,B.b7,w,B.rS,w,w),t=x.r
if(t!=null)t=A.bS(A.f(t,w,w,w,w,B.mH,B.a4,w),w,w)
else t=x.f?D.bXT:M.b6a(D.bYg,new C.bTF(x),x.e.length,w,w,!1)
return A.aB(new A.N(D.arX,A.v(A.a([u,B.ad,A.W(t,1),B.aB,D.acK],y.p),B.G,B.h,B.k),w),v.a.b*0.62,w)}}
C.Qj.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aM(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b4(s.c,"asset:"))return A.aqJ(B.f.bE(s.c,6),B.jx,120,120)
if(p==="image"||p==="gif")return A.d1(r,A.i5(A.a3(16),new A.dZ(new A.aO(0,q,0,320),A.ir(s.c,new C.aXI(q),B.bl,r,new C.aXJ(q),r,r),r)),B.a2,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.aXK(s,d),r,r,r,r,r,r,!1,B.b1)
p=A.a3(16)
x=s.f
w=x?$.az:B.am
v=A.a3(16)
u=A.aX(Q.Ov,x?B.t:$.az,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.f(t,2,B.R,r,r,A.aI(r,r,x?B.t:B.y,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fq(!1,p,!0,A.w(r,A.D(A.a([u,B.ab,new A.d_(1,B.b8,t,r),B.b5,A.aX(B.v8,x?B.t:B.Z,r,r,18)],y.p),B.u,B.h,B.I,0,r),B.r,r,new A.aO(0,q,0,1/0),new A.Q(w,r,r,v,r,r,B.z),r,r,r,D.art,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.aXL(s),r,r,r,r,r,r,r)}}
C.vu.prototype={
cV(){var x=this,w=y.T,v=A.eR(x).F(A.cH($.b8(),new C.bz0(),y.D,w),w)
A.eR(x).Ng(new C.bz1(x))
if(v==null)return B.ac
w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.Lr(0,"typing:"+x.x,B.y9).bvT(new C.bz2(x,v),"typing")
w.P5(0)
x.y=w
x.Q=A.r3(B.hB,new C.bz3(x))
return B.ac},
aj6(){var x,w=this,v=w.z
v.el(v,new C.byY(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c3(v,v.r,v.e,A.t(v).i("c3<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aW(w.ga1(0))||!B.e.dY(x,J.dgL(w.ga1(0))))w.sa1(0,x)},
abJ(d){var x,w=this,v=w.y,u=A.eR(w).a0(0,$.b8(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.c7(w.as).a<2e6)return
w.as=x
v.adn(0,"typing",A.T(["id",t,"name",d],y.N,y.z),B.GD).cM(new C.bz6(),new C.bz7(),y.H)},
cR(d){var x=this.y,w=A.eR(this).a0(0,$.b8(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.kY(0,0),0,!1)
x.adn(0,"typing",A.T(["id",v,"stop",!0],y.N,y.z),B.GD).cM(new C.bz4(),new C.bz5(),y.H)}}
C.Az.prototype={}
C.amF.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cb(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.d_(1,B.b8,A.f(s.c,1,B.R,r,r,B.a5,r,r),r)],x)
if(s.z)B.e.p(w,A.a([B.dL,D.P4],x))
w=A.a([A.D(w,B.u,B.h,B.k,0,r)],x)
v=s.y
if(v!=null){u=A.a3(999)
w.push(new A.N(B.qb,A.w(r,A.f(v,1,r,r,r,B.jj,r,r),B.r,r,r,new A.Q(B.dv,r,r,u,r,r,B.z),r,r,r,B.CK,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.f(v,1,B.R,r,r,A.aI(r,r,B.Z,r,r,r,r,r,r,r,r,13,r,r,B.b3,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.D(A.a([q,B.ag,A.W(A.v(w,B.G,B.h,B.I),1)],x),B.u,B.h,B.k,0,r)
q=A.a([new A.eQ(0,B.cL,B.y.c9(0.06),B.a1b,14)],y.V)
w=A.aM(d,B.b2,y.w).w
v=new C.aXX().$3(B.qr,"Voltar",new C.aXU(d))
u=s.r
v=A.a([v,B.ag,A.W(u==null?t:A.aF(t,u,r),1)],x)
B.e.p(v,A.a([B.ag,A.JD(A.w(B.H,S.P_,B.r,r,r,r,r,44,r,r,r,r,44),r,new C.aXV(s),new C.aXW(s),r,D.bOI,"Mais op\xe7\xf5es",y.N)],x))
return A.w(r,A.v(A.a([A.D(v,B.u,B.h,B.k,0,r)],x),B.E,B.h,B.I),B.r,r,r,new A.Q(B.t,r,r,B.tC,q,r,B.z),r,r,r,new A.Y(20,w.r.b+20,20,14),r,r,r)}}
C.aaR.prototype={
t(d){return B.aa}}
C.yZ.prototype={
t(d){var x=null,w=A.aM(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.N(E.MS,A.f(v,x,x,x,x,A.aI(x,x,C.cYC(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.f(this.c,x,x,x,x,A.aI(x,x,s?B.t:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bj,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.dZ(new A.aO(0,w.a.a*0.78,0,1/0),A.w(x,A.v(o,B.G,B.h,B.I),B.r,x,x,new A.Q(r,x,x,new A.cx(F.y1,F.y1,new A.b0(q,q),new A.b0(p,p)),x,x,B.z),x,x,x,new A.Y(14,t,14,10),x,x,x),x)}}
C.amE.prototype={
agX(d){if(!P.G5(this.c.a.a)){d.P(y.q).f.a2(D.bZe)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.p(r,A.a([A.aF(A.w(B.H,I.vh,B.r,t,t,B.fb,t,44,t,t,t,t,44),u.e,t),B.ab],s))
x=A.a3(24)
w=A.aR(B.y,1.5)
r.push(A.W(A.w(B.bi,A.cr(t,B.ac,!1,t,!0,B.x,t,A.ct(),u.c,t,t,t,t,t,2,A.iU(t,B.aM,t,B.a_,t,t,t,t,!0,B.aM,t,t,t,t,t,t,!1,t,t,t,t,B.aM,t,t,t,t,t,t,t,t,B.l6,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a2,!0,t,!0,t,!1,t,B.aE,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.aXN(u,d),t,!1,t,t,!1,t,!0,t,B.ap,t,t,t,t,t,t,t,t,t,t,t,B.dO,!0,B.az,t,B.b7,t,B.a9m,t,t),B.r,t,t,new A.Q(B.t,t,w,x,t,t,B.z),t,48,t,B.cb,t,t,t),1))
r.push(B.ab)
r.push(A.bm(t,!0,t,A.aF(A.w(B.H,D.aD7,B.r,t,t,B.fb,t,44,t,t,t,t,44),new C.aXO(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a9,t))
v=A.D(r,B.u,B.h,B.k,0,t)
r=A.a([new A.eQ(0,B.cL,B.y.c9(0.12),B.kO,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.p(x,A.a([A.aB(A.DW(B.x,new C.aXP(u),w,t,B.hx,B.bx,new C.aXQ()),34,t),B.ad],s))
x.push(v)
return A.w(t,A.bE(!0,new A.N(B.eR,A.v(x,B.E,B.h,B.I),t),t,D.ar_,!1),B.r,t,t,new A.Q(B.t,t,t,B.pu,r,t,B.z),t,t,t,t,t,t,t)}}
C.Qk.prototype={
t(d){var x=null,w=this.c
return A.alk(B.ft,w==null?D.bXi:new A.N(D.as0,A.bS(A.f(w,x,x,x,x,B.k9,x,x),x,x),x),B.c2,B.aS)}}
C.JG.prototype={
R(){return new C.ad6()}}
C.ad6.prototype={
ad(){var x,w=this
w.aq()
x=w.a
w.e=x.d
x.c.ai(0,w.ga0w())},
bf(d){var x,w,v=this
v.bz(d)
x=d.c
if(x!==v.a.c){w=v.ga0w()
x.a_(0,w)
v.a.c.ai(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.a_(0,this.ga0w())
this.a7()},
aSd(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbv(0).at
v.toString
x=v>300
if(x!==w.d)w.n(new C.c2c(w,x))},
b4o(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aM(x,null,y.w).w
w=this.a
if(x.ax)w.c.fL(0)
else w.c.hI(0,B.eh,T.Cl)},
t(d){var x,w,v,u=this,t=null,s=B.j.ae(u.a.d-u.e,0,99),r=y.p,q=A.a([A.ia(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.w(B.H,D.aD1,B.r,t,t,D.afy,t,44,t,t,t,t,44)],r)
if(x){x=A.a3(10)
v=A.aR(B.y,2)
r.push(A.c8(t,A.w(B.H,A.f(""+s,t,t,t,t,B.ix,t,t),B.r,t,B.kl,new A.Q(B.t,t,v,x,t,t,B.z),t,20,t,O.CH,t,t,t),t,t,t,-6,-6,t))}q.push(A.c8(16,A.bm(t,!0,t,A.aF(A.bF(B.at,r,B.r,B.ay,t),u.gb4n(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a9,t),t,t,t,20,t,t))}return A.bF(B.at,q,B.x,B.ay,t)}}
C.bkJ.prototype={
K(){return"PopupMenuPosition."+this.b}}
C.aVI.prototype={
$1(d){return A.mF(d,null,!0,null,null,y.S,y.z)},
gWx(d){return D.agk},
awU(d,e,f,g,h){return this.gWx(this).$3$1(e,f,g,h)}}
C.aVJ.prototype={
$3$1(d,e,f,g){return C.d1h(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.akk.prototype={}
C.HT.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.aYs(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.aaQ.prototype={}
C.a4a.prototype={}
var z=a.updateTypes(["~()","Y8(K)","NL(K)","F<~>(c)","r<c>()","vu(c)","xk<0^,1^>(0^(){$allTransitiveDependencies!z<h2>?,argument!O?,dependencies!z<h2>?,from!kB?,isAutoDispose!C,name!c?,retry!br?(u,O)?})<fr<1^>,O?>"])
C.cIl.prototype={
$1(d){var x=null,w=y.p
return new A.N(D.asx,A.v(A.a([A.D(A.a([new C.N8(B.ih,"Foto","photo",x),new C.N8(D.aBx,"Ficheiro","file",x),new C.N8(N.jP,"Sticker","sticker",x),new C.N8(D.aBp,"GIF","gif",x)],w),B.u,B.a0n,B.k,0,x)],w),B.u,B.h,B.I),x)},
$S:59}
C.cIm.prototype={
$1(d){return D.cpj},
$S:z+1}
C.cIn.prototype={
$1(d){return D.cmG},
$S:z+2}
C.bDX.prototype={
$0(){return A.am(this.b,!1).an(this.a.e)},
$S:0}
C.ctf.prototype={
$0(){return A.am(this.a,!1).an(this.b)},
$S:0}
C.bTD.prototype={
$0(){return this.a.r="A pesquisa de GIFs ainda n\xe3o est\xe1 configurada."},
$S:0}
C.bTF.prototype={
$2(d,e){var x=null,w=this.a
return A.fq(!1,x,!0,A.i5(A.a3(10),A.ir(w.e[e].a,x,B.bl,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.bTE(w,d,e),x,x,x,x,x,x,x)},
$S:1274}
C.bTE.prototype={
$0(){return A.am(this.b,!1).an(this.a.e[this.c].b)},
$S:0}
C.aXK.prototype={
$0(){var x=y.H
return A.am(this.b,!1).fj(A.t5(new C.aXH(this.a),null,x),x)},
$S:0}
C.aXH.prototype={
$1(d){var x=null
return A.kI(A.cQi(B.ao,x,B.t,x),B.ao,A.bS(H.cRu(B.a_,A.lL(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1275}
C.aXJ.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1276}
C.aXI.prototype={
$3(d,e,f){var x=null
return A.w(x,D.aDh,B.r,B.am,x,x,x,120,x,x,x,x,this.a)},
$S:46}
C.aXL.prototype={
$0(){return A.ri(A.e1(this.a.c,0,null),B.kH,null)},
$S:0}
C.bz0.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bz1.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aL(0)
x=w.y
w.y=null
if(x!=null){w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.xy(x).cM(new C.byZ(),new C.bz_(),y.H)}},
$S:0}
C.byZ.prototype={
$1(d){},
$S:109}
C.bz_.prototype={
$1(d){},
$S:14}
C.bz2.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.eW(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.x(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.x(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.n(t.h(0,"stop"),!0))w.M(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.k(0,s,new A.S(v,new A.aa(Date.now(),0,!1).e2(5e6)))}u.aj6()},
$S:435}
C.bz3.prototype={
$1(d){return this.a.aj6()},
$S:60}
C.byY.prototype={
$2(d,e){return e.b.eZ(this.a)},
$S:1277}
C.bz6.prototype={
$1(d){},
$S:251}
C.bz7.prototype={
$1(d){},
$S:14}
C.bz4.prototype={
$1(d){},
$S:251}
C.bz5.prototype={
$1(d){},
$S:14}
C.cOP.prototype={
$1(d){return B.e.gN(d.split(" "))},
$S:21}
C.cO9.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.f(t.length===0?"Anexo":t,2,B.R,r,r,B.Ie,r,r)
s=u.d
s=s==null?r:A.f(s,r,r,r,r,r,r,r)
p.push(A.ju(!1,B.a_,r,r,!0,r,r,r,!0,r,D.aD0,r,r,r,r,new C.cO8(d,u),!1,r,r,r,r,r,s,r,t,r,E.OW,r))}return A.bE(!0,new A.N(D.as_,A.v(A.a([D.caD,B.aw,D.cbG,B.M,new A.d_(1,B.b8,A.d6(p,r,r,r,!1,!0),r)],q),B.G,B.h,B.I),r),r,B.a_,!0)},
$S:29}
C.cO8.prototype={
$0(){return A.am(this.a,!1).an(this.b)},
$S:0}
C.aXX.prototype={
$3(d,e,f){var x=null
return A.kM(A.aF(A.w(B.H,d,B.r,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1278}
C.aXU.prototype={
$0(){return A.hT(this.a,!1)},
$S:0}
C.aXW.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.aXV.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u].a
r.push(A.bkI(A.f(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bOA)
return r},
$S:64}
C.aXN.prototype={
$1(d){return this.a.agX(this.b)},
$S:3}
C.aXO.prototype={
$0(){return this.a.agX(this.b)},
$S:0}
C.aXQ.prototype={
$2(d,e){return B.ab},
$S:80}
C.aXP.prototype={
$2(d,e){var x=null,w=this.a,v=A.a3(17),u=A.aR(B.y,1.5)
return A.aF(A.w(B.H,A.f(w.w[e],x,x,x,x,B.dA,x,x),B.r,x,x,new A.Q(B.t,x,u,v,x,x,B.z),x,34,x,B.ct,x,x,x),new C.aXM(w,e),x)},
$S:187}
C.aXM.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.c2c.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.aYs.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("HT.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.acn.prototype,"gaS9","PR",3)
w(C,"dFD","dso",5)
v(C.vu.prototype,"giu","cV",4)
var t
v(t=C.ad6.prototype,"ga0w","aSd",0)
v(t,"gb4n","b4o",0)
u(C,"dEE",1,function(){return{$allTransitiveDependencies:B.cD,argument:B.cD,dependencies:B.cD,from:B.cD,isAutoDispose:B.cD,name:B.cD,retry:B.cD}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bfu",function(d,e,f,g,h,i,j,k){return C.bfu(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bfu(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bfu(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.O,[C.HO,C.Az,C.aVI,C.aVJ,C.akk])
w(A.bA,[C.cIl,C.cIm,C.cIn,C.aXH,C.aXJ,C.aXI,C.bz0,C.byZ,C.bz_,C.bz2,C.bz3,C.bz6,C.bz7,C.bz4,C.bz5,C.cOP,C.cO9,C.aXX,C.aXW,C.aXV,C.aXN])
w(A.E,[C.N8,C.Y8,C.Qj,C.amF,C.aaR,C.yZ,C.amE,C.Qk])
w(A.bW,[C.bDX,C.ctf,C.bTD,C.bTE,C.aXK,C.aXL,C.bz1,C.cO8,C.aXU,C.aXO,C.aXM,C.c2c,C.aYs])
w(A.G,[C.NL,C.JG])
w(A.a0,[C.acn,C.ad6])
w(A.cG,[C.bTF,C.byY,C.aXQ,C.aXP])
v(C.vu,A.fr)
v(C.bkJ,A.fj)
v(C.aaQ,A.kB)
v(C.HT,C.aaQ)
v(C.a4a,C.HT)
x(C.aaQ,C.akk)})()
A.bH(b.typeUniverse,JSON.parse('{"Y8":{"E":[],"e":[]},"NL":{"G":[],"e":[]},"N8":{"E":[],"e":[]},"acn":{"a0":["NL"]},"Qj":{"E":[],"e":[]},"vu":{"fr":["r<c>"]},"amF":{"E":[],"e":[]},"aaR":{"E":[],"e":[]},"JG":{"G":[],"e":[]},"yZ":{"E":[],"e":[]},"amE":{"E":[],"e":[]},"Qk":{"E":[],"e":[]},"ad6":{"a0":["JG"]},"HT":{"kB":[],"h2":[],"Gr":[],"lu":[]},"a4a":{"HT":["1","2","2","3","2","xk<1,2>"],"kB":[],"h2":[],"Gr":[],"lu":[],"HT.0":"1"}}'))
A.ahP(b.typeUniverse,JSON.parse('{"akk":5,"aaQ":6}'))
var y=(function rtii(){var x=A.A
return{D:x("cF"),E:x("cc"),V:x("q<eQ>"),X:x("q<pj<c>>"),s:x("q<c>"),p:x("q<e>"),f:x("a5<@,@>"),w:x("dC"),S:x("fr<@>"),F:x("+(c,aa)"),C:x("Az"),N:x("c"),q:x("dh"),z:x("@"),r:x("u"),B:x("HO?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cbc=new A.B("Powered by GIPHY",null,G.Ic,null,null,null,null,null,null,null)
D.acK=new A.dm(B.dS,null,null,D.cbc,null)
D.afy=new A.Q(B.y,null,null,null,B.j_,null,B.aq)
D.Kn=new C.aVI()
D.agk=new C.aVJ()
D.ar_=new A.Y(0,0,0,24)
D.art=new A.Y(12,10,14,10)
D.arX=new A.Y(16,16,16,12)
D.arZ=new A.Y(16,16,16,24)
D.as_=new A.Y(16,16,16,8)
D.as0=new A.Y(16,2,16,8)
D.asx=new A.Y(20,18,20,24)
D.atz=new A.Y(8,12,8,12)
D.aBp=new A.aZ(57404,"HeroiconsSolid",null,!1)
D.aBx=new A.aZ(57436,"HeroiconsSolid",null,!1)
D.aD0=new A.aT(B.em,null,B.Z,null,null,null)
D.aBf=new A.aZ(57347,"HeroiconsSolid",null,!1)
D.aD1=new A.aT(D.aBf,20,B.t,null,null,null)
D.aD7=new A.aT(B.m1,20,B.t,null,null,null)
D.aDh=new A.aT(B.ih,null,B.Z,null,null,null)
D.P4=new A.aT(B.hH,18,B.Y,null,"Verificado",null)
D.aC4=new A.aT(B.vc,null,null,null,null,null)
D.aEF=new A.dB(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aC4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bwh=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.byD=x([],A.A("q<d4z>"))
D.byI=x([],A.A("q<+(c,~())>"))
D.ik=x([],A.A("q<+(c,c)>"))
D.alJ=new A.X(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.B)
D.amx=new A.X(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.B)
D.anB=new A.X(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.B)
D.am9=new A.X(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.B)
D.bCX=x([D.alJ,B.dG,D.amx,D.anB,D.am9],A.A("q<X>"))
D.bOA=new A.jy("report",!0,R.aaw,null,A.A("jy<c>"))
D.bOI=new C.bkJ(1,"under")
D.clL=new C.aaR(null)
D.bOM=new A.ew(null,0,0,null,null,null,D.clL,null)
D.bXi=new A.bJ(1/0,null,null,null)
D.bXT=new L.AS(12,3,null)
D.bYg=new A.AV(3,6,6,1,null)
D.caV=new A.B("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.bZe=new A.bK(D.caV,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.ccA=new A.B("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.bZj=new A.bK(D.ccA,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c9D=new A.B("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.bZG=new A.bK(D.c9D,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c7T=new A.B("Stickers",null,B.a5,null,null,null,null,null,null,null)
D.caD=new A.B("Que mensagem queres denunciar?",null,B.fS,null,null,null,null,null,null,null)
D.cbG=new A.B("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.L,null,null,null,null,null,null,null)
D.cmG=new C.NL(null)
D.cpj=new C.Y8(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dSI","Ce",()=>D.Kn.awU(0,C.dFD(),A.A("vu"),A.A("r<c>"),y.N))})()};
(a=>{a["JgOTKybIblmOuoGHdqfIVoi1IKM="]=a.current})($__dart_deferred_initializers__);