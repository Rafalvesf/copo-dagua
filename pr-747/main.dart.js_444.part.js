((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,C={
dyr(){var x,w=$.H8(),v=J.nk(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aJ(B.j.ht(w.pc(256),16),2,"0")
return B.e.ig(v)},
aRZ(d,e,f){var x=0,w=A.m(y.N),v,u,t,s,r,q
var $async$aRZ=A.i(function(g,h){if(g===1)return A.j(h,w)
for(;;)switch(x){case 0:r=$.O()
q=r.b
q===$&&A.b()
q=q.gbo().e.a
u=(q==null?null:q.r).a
t=B.f.u(e,".")?B.e.ga5(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dyr()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.S("chat-attachments")
x=3
return A.d(q.xC(s,d,new A.qc("3600",!1,f)),$async$aRZ)
case 3:r=r.b.ay
r===$&&A.b()
v=r.S("chat-attachments").Bx(s)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$aRZ,w)},
d63(d){var x,w=B.e.ga5(d.split(".")).toLowerCase()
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
re(d){var x=0,w=A.m(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$re=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bO(null,new C.cGT(),!1,d,!0,!1,null,l),$async$re)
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
return A.d(new A.mw().azn(85,2048,B.fy),$async$re)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.jU(),$async$re)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fi(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aRZ(t,s,C.d63(s)),$async$re)
case 12:v=new j.HL(f,r,s)
x=1
break
case 7:x=13
return A.d($.das().xh(D.byi,null,null),$async$re)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.jU(),$async$re)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.P(y.q).f.a4(D.bYg)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.cd(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbps(p))
if(B.f.fi(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aRZ(t,l,C.d63(l)),$async$re)
case 15:v=new j.HL(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bO(null,new C.cGU(),!1,d,!0,!1,null,l),$async$re)
case 16:n=f
v=n==null?null:new C.HL("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bO(null,new C.cGV(),!1,d,!0,!0,null,l),$async$re)
case 17:m=f
v=m==null?null:new C.HL(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$re,w)},
HL:function HL(d,e,f){this.a=d
this.b=e
this.c=f},
cGT:function cGT(){},
cGU:function cGU(){},
cGV:function cGV(){},
N3:function N3(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bDR:function bDR(d,e){this.a=d
this.b=e},
Ya:function Ya(d){this.a=d},
cs6:function cs6(d,e){this.a=d
this.b=e},
NH:function NH(d){this.a=d},
acn:function acn(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
bTU:function bTU(d){this.a=d},
bTW:function bTW(d){this.a=d},
bTV:function bTV(d,e,f){this.a=d
this.b=e
this.c=f},
Qc:function Qc(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aXt:function aXt(d,e){this.a=d
this.b=e},
aXq:function aXq(d){this.a=d},
aXs:function aXs(d){this.a=d},
aXr:function aXr(d){this.a=d},
aXu:function aXu(d){this.a=d},
dqJ(d){return new C.vx(d,A.M(y.N,y.F),new A.aa(A.kZ(0,0),0,!1))},
cUd(d){var x,w=J.a4(d)
if(w.gZ(d))return null
x=w.dm(d,new C.cNg(),y.N).bq(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
vx:function vx(d,e,f){var _=this
_.x=d
_.y=null
_.z=e
_.Q=null
_.as=f
_.b=null},
byF:function byF(){},
byG:function byG(d){this.a=d},
byD:function byD(){},
byE:function byE(){},
byH:function byH(d,e){this.a=d
this.b=e},
byI:function byI(d){this.a=d},
byC:function byC(d){this.a=d},
byL:function byL(){},
byM:function byM(){},
byJ:function byJ(){},
byK:function byK(){},
cNg:function cNg(){},
Zc(d,e,f,g,h){var x=0,w=A.m(y.H),v,u,t
var $async$Zc=A.i(function(i,j){if(i===1)return A.j(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.P(y.q).f.a4(D.bYE)
x=1
break}x=3
return A.d(A.bO(null,new C.cMA(A.dq(h,0,A.e8(12,"count",y.r),A.a7(h).c).bq(0)),!1,d,!0,!0,null,y.C),$async$Zc)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.vY(d,e,f,u.c,u.d,g,t),$async$Zc)
case 4:case 1:return A.k(v,w)}})
return A.l($async$Zc,w)},
As:function As(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cMA:function cMA(d){this.a=d},
cMz:function cMz(d,e){this.a=d
this.b=e},
cP1(d,e,f,g,h,i,j,k,l){return new C.amz(g,d,k,h,i,e,j,l,f,null)},
amz:function amz(d,e,f,g,h,i,j,k,l,m){var _=this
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
aXG:function aXG(){},
aXD:function aXD(d){this.a=d},
aXF:function aXF(d){this.a=d},
aXE:function aXE(d){this.a=d},
cA7(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.af)
v=new A.b2(16,16)
u=d[x]
w.push(new A.bH(1,B.at,A.x(t,A.v(A.a([A.f(u.a,1,B.Y,t,t,B.cd,t,t),B.aR,A.f(u.b,t,t,t,t,B.bi,B.a3,t)],s),B.u,B.h,B.k),B.r,t,t,new A.Q(B.an,t,t,new A.cE(v,v,v,v),t,t,B.z),t,t,t,D.atk,t,t,t),t))
B.e.p(r,w)}return A.I(r,B.u,B.h,B.k,0,t)},
aji(d,e,f){var x,w=null
if(f){x=A.fQ(w,w,w,w,w,w,w,w,w,B.x,w,w,w,w,B.aa,B.bh,w,w,B.d7,w)
x=new A.aj(A.hi(A.f(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.c7(B.x,w,w,B.t,w,w,B.aa,w,w,B.d7)
x=new A.aj(A.bB(A.f(d,w,w,w,w,w,w,w),e,x),w)}return A.aE(x,52,w)},
cTb(d,e,f,g){var x=null,w=y.p,v=A.a([new A.d3(1,B.b3,A.f(d,x,x,x,x,B.cd,B.a3,x),x)],w)
if(g)B.e.p(v,A.a([B.dG,D.OA],w))
v=A.a([new A.cg(d,76,e,!1,!0,x),B.aB,A.I(v,B.u,B.h,B.J,0,x)],w)
if(f.length!==0)B.e.p(v,A.a([B.aR,A.f(f,x,x,x,x,B.L,B.a3,x)],w))
return new A.bn(B.av,x,B.aA,B.y,A.a([new A.P(B.iI,A.bW(A.v(v,B.u,B.h,B.k),x,x),x),D.bOo],w),x)},
czP(d,e){var x,w,v=null,u=A.aO(d,B.dM,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a0)
w.push(e[x])
B.e.p(s,w)}return A.bE(!0,new A.dS(new A.aM(0,1/0,0,u.a.b*0.9),A.dO(A.v(s,B.E,B.h,B.k),B.y,v,B.ak,v,B.au),v),v,B.Z,!1)},
aaM:function aaM(d){this.a=d},
cX1(d){var x,w,v,u
for(x=new A.ca(d),w=y.E,x=new A.ai(x,x.gA(0),w.i("ai<U.E>")),w=w.i("U.E"),v=0;x.t();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bCF[B.j.az(v,5)]},
cP0(d,e,f,g,h,i,j){return new C.amy(d,i,f,e,g,j,h,null)},
yU:function yU(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
amy:function amy(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aXw:function aXw(d,e){this.a=d
this.b=e},
aXx:function aXx(d,e){this.a=d
this.b=e},
aXz:function aXz(){},
aXy:function aXy(d){this.a=d},
aXv:function aXv(d,e){this.a=d
this.b=e},
Qd:function Qd(d,e){this.c=d
this.a=e},
Jz:function Jz(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ad5:function ad5(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
c1V:function c1V(d,e){this.a=d
this.b=e},
bkz:function bkz(d,e){this.a=d
this.b=e},
aVr:function aVr(){},
aVs:function aVs(){},
akb:function akb(){},
HP:function HP(){},
aYb:function aYb(d,e){this.a=d
this.b=e},
aaL:function aaL(){},
d_M(d,e,f,g,h,i,j,k){return new C.a49(A.dCb(C.dCU(),i,j),d,g,h,e,A.ajI(e),f,i.i("@<0>").b0(j).b0(k).i("a49<1,2,3>"))},
bfq(d,e,f,g,h,i,j,k,l,m){return new A.xi(d,h,f,j,k,g,e,i,l.i("@<0>").b0(m).i("xi<1,2>"))},
a49:function a49(d,e,f,g,h,i,j,k){var _=this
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
C.HL.prototype={}
C.N3.prototype={
q(d){var x=null,w=A.a2(18),v=A.a2(18)
return A.eV(!1,w,!0,new A.P(B.hx,A.v(A.a([A.x(x,A.aT(this.c,$.ax,x,x,26),B.r,x,x,new A.Q(B.an,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aB,A.f(this.d,x,x,x,x,B.jh,x,x)],y.p),B.u,B.h,B.J),x),x,!0,x,x,x,x,x,x,x,x,new C.bDR(this,d),x,x,x,x,x,x,x)}}
C.Ya.prototype={
q(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bw1[x]
v=new A.b2(14,14)
s.push(A.eV(!1,new A.cE(v,v,v,v),!0,new A.P(B.pU,A.aqC(w,B.ju,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cs6(d,w),u,u,u,u,u,u,u))}return new A.P(D.arL,A.v(A.a([D.c6G,B.S,A.RD(1,s,4,8,8,u,B.dV,!0)],t),B.G,B.h,B.J),u)}}
C.NH.prototype={
R(){return new C.acn(new A.aG(B.ao,$.a8()),D.ib)}}
C.acn.prototype={
ab(){this.ap()
this.Pr("")},
m(){var x=this.d
x.U$=$.a8()
x.Y$=0
this.a6()},
Pr(d){return this.bdG(d)},
bdG(d){var x=0,w=A.m(y.H),v,u=this
var $async$Pr=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u.n(new C.bTU(u))
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$Pr,w)},
q(d){var x=this,w=null,v=A.aO(d,w,y.w).w,u=A.cn(w,B.a8,!1,w,!0,B.y,w,A.cs(),x.d,w,w,w,w,w,2,D.aEk,B.a1,!0,w,!0,w,!1,w,B.aC,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaQZ(),w,!1,w,w,!1,w,!0,w,B.ak,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.ax,w,B.b0,w,B.rM,w,w),t=x.r
if(t!=null)t=A.bW(A.f(t,w,w,w,w,B.mn,B.a3,w),w,w)
else t=x.f?D.bWR:M.b63(D.bXe,new C.bTW(x),x.e.length,w,w,!1)
return A.aE(new A.P(D.arJ,A.v(A.a([u,B.ac,A.a1(t,1),B.aB,D.acg],y.p),B.G,B.h,B.k),w),v.a.b*0.62,w)}}
C.Qc.prototype={
q(d){var x,w,v,u,t,s=this,r=null,q=A.aO(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b5(s.c,"asset:"))return A.aqC(B.f.bC(s.c,6),B.ju,120,120)
if(p==="image"||p==="gif")return A.d1(r,A.hN(A.a2(16),new A.dS(new A.aM(0,q,0,320),A.iK(s.c,new C.aXr(q),B.bo,r,new C.aXs(q),r,r),r),B.bg),B.a1,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.aXt(s,d),r,r,r,r,r,r,!1,B.aY)
p=A.a2(16)
x=s.f
w=x?$.ax:B.an
v=A.a2(16)
u=A.aT(P.O9,x?B.t:$.ax,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.f(t,2,B.Y,r,r,A.aF(r,r,x?B.t:B.x,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.eV(!1,p,!0,A.x(r,A.I(A.a([u,B.ab,new A.d3(1,B.b3,t,r),B.be,A.aT(B.v4,x?B.t:B.X,r,r,18)],y.p),B.u,B.h,B.J,0,r),B.r,r,new A.aM(0,q,0,1/0),new A.Q(w,r,r,v,r,r,B.z),r,r,r,D.are,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.aXu(s),r,r,r,r,r,r,r)}}
C.vx.prototype={
cU(){var x=this,w=y.T,v=A.eM(x).F(A.cw($.b6(),new C.byF(),y.D,w),w)
A.eM(x).MP(new C.byG(x))
if(v==null)return B.a8
w=$.O().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.KX(0,"typing:"+x.x,B.y6).buc(new C.byH(x,v),"typing")
w.OE(0)
x.y=w
x.Q=A.qY(B.hw,new C.byI(x))
return B.a8},
air(){var x,w=this,v=w.z
v.ej(v,new C.byC(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c3(v,v.r,v.e,A.t(v).i("c3<2>"));v.t();)x.push(v.d.a)
if(x.length!==J.aX(w.ga_(0))||!B.e.dY(x,J.df7(w.ga_(0))))w.sa_(0,x)},
ab1(d){var x,w=this,v=w.y,u=A.eM(w).a0(0,$.b6(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.cb(w.as).a<2e6)return
w.as=x
v.acG(0,"typing",A.T(["id",t,"name",d],y.N,y.z),B.Gu).cJ(new C.byL(),new C.byM(),y.H)},
cR(d){var x=this.y,w=A.eM(this).a0(0,$.b6(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.kZ(0,0),0,!1)
x.acG(0,"typing",A.T(["id",v,"stop",!0],y.N,y.z),B.Gu).cJ(new C.byJ(),new C.byK(),y.H)}}
C.As.prototype={}
C.amz.prototype={
q(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cg(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.d3(1,B.b3,A.f(s.c,1,B.Y,r,r,B.a5,r,r),r)],x)
if(s.z)B.e.p(w,A.a([B.dG,D.OA],x))
w=A.a([A.I(w,B.u,B.h,B.k,0,r)],x)
v=s.y
if(v!=null){u=A.a2(999)
w.push(new A.P(B.pO,A.x(r,A.f(v,1,r,r,r,B.jg,r,r),B.r,r,r,new A.Q(B.cZ,r,r,u,r,r,B.z),r,r,r,B.CF,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.f(v,1,B.Y,r,r,A.aF(r,r,B.X,r,r,r,r,r,r,r,r,13,r,r,B.b_,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.I(A.a([q,B.aj,A.a1(A.v(w,B.G,B.h,B.J),1)],x),B.u,B.h,B.k,0,r)
q=A.a([new A.d0(0,B.bm,B.x.c_(0.06),B.FW,14)],y.V)
w=A.aO(d,B.b1,y.w).w
v=new C.aXG().$3(B.q8,"Voltar",new C.aXD(d))
u=s.r
v=A.a([v,B.aj,A.a1(u==null?t:A.aK(t,u,r),1)],x)
B.e.p(v,A.a([B.aj,A.Jw(A.x(B.H,R.OE,B.r,r,r,r,r,44,r,r,r,r,44),r,new C.aXE(s),new C.aXF(s),r,D.bOk,"Mais op\xe7\xf5es",y.N)],x))
return A.x(r,A.v(A.a([A.I(v,B.u,B.h,B.k,0,r)],x),B.E,B.h,B.J),B.r,r,r,new A.Q(B.t,r,r,B.tx,q,r,B.z),r,r,r,new A.a_(20,w.r.b+20,20,14),r,r,r)}}
C.aaM.prototype={
q(d){return B.a9}}
C.yU.prototype={
q(d){var x=null,w=A.aO(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.x:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.P(E.My,A.f(v,x,x,x,x,A.aF(x,x,C.cX1(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.f(this.c,x,x,x,x,A.aF(x,x,s?B.t:B.x,x,x,x,x,x,x,x,x,15,x,x,B.bl,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.dS(new A.aM(0,w.a.a*0.78,0,1/0),A.x(x,A.v(o,B.G,B.h,B.J),B.r,x,x,new A.Q(r,x,x,new A.cE(F.xZ,F.xZ,new A.b2(q,q),new A.b2(p,p)),x,x,B.z),x,x,x,new A.a_(14,t,14,10),x,x,x),x)}}
C.amy.prototype={
agh(d){if(!O.G2(this.c.a.a)){d.P(y.q).f.a4(D.bYb)
return}this.d.$0()},
q(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.p(r,A.a([A.aK(A.x(B.H,I.vd,B.r,t,t,B.f7,t,44,t,t,t,t,44),u.e,t),B.ab],s))
x=A.a2(24)
w=A.aQ(B.x,1.5)
r.push(A.a1(A.x(B.bk,A.cn(t,B.a8,!1,t,!0,B.y,t,A.cs(),u.c,t,t,t,t,t,2,A.iF(t,B.aO,t,B.Z,t,t,t,t,!0,B.aO,t,t,t,t,t,t,!1,t,t,t,t,B.aO,t,t,t,t,t,t,t,t,B.kT,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a1,!0,t,!0,t,!1,t,B.aC,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.aXw(u,d),t,!1,t,t,!1,t,!0,t,B.ak,t,t,t,t,t,t,t,t,t,t,t,B.e7,!0,B.ax,t,B.b0,t,B.a8U,t,t),B.r,t,t,new A.Q(B.t,t,w,x,t,t,B.z),t,48,t,B.c5,t,t,t),1))
r.push(B.ab)
r.push(A.bd(t,!0,t,A.aK(A.x(B.H,D.aCV,B.r,t,t,B.f7,t,44,t,t,t,t,44),new C.aXx(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a4,t))
v=A.I(r,B.u,B.h,B.k,0,t)
r=A.a([new A.d0(0,B.bm,B.x.c_(0.12),B.jX,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.p(x,A.a([A.aE(A.JM(B.y,new C.aXy(u),w,t,B.iv,B.bN,new C.aXz()),34,t),B.ac],s))
x.push(v)
return A.x(t,A.bE(!0,new A.P(B.eO,A.v(x,B.E,B.h,B.J),t),t,D.aqL,!1),B.r,t,t,new A.Q(B.t,t,t,B.pa,r,t,B.z),t,t,t,t,t,t,t)}}
C.Qd.prototype={
q(d){var x=null,w=this.c
return A.ald(B.fp,w==null?D.bWg:new A.P(D.arN,A.bW(A.f(w,x,x,x,x,B.k9,x,x),x,x),x),B.c8,B.aK)}}
C.Jz.prototype={
R(){return new C.ad5()}}
C.ad5.prototype={
ab(){var x,w=this
w.ap()
x=w.a
w.e=x.d
x.c.al(0,w.ga0_())},
be(d){var x,w,v=this
v.by(d)
x=d.c
if(x!==v.a.c){w=v.ga0_()
x.a1(0,w)
v.a.c.al(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.a1(0,this.ga0_())
this.a6()},
aR2(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbw(0).at
v.toString
x=v>300
if(x!==w.d)w.n(new C.c1V(w,x))},
b3h(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aO(x,null,y.w).w
w=this.a
if(x.ax)w.c.h5(0)
else w.c.hU(0,B.es,S.Ce)},
q(d){var x,w,v,u=this,t=null,s=B.j.af(u.a.d-u.e,0,99),r=y.p,q=A.a([A.iq(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.x(B.H,D.aCP,B.r,t,t,D.aeQ,t,44,t,t,t,t,44)],r)
if(x){x=A.a2(10)
v=A.aQ(B.x,2)
r.push(A.cc(t,A.x(B.H,A.f(""+s,t,t,t,t,B.jh,t,t),B.r,t,B.le,new A.Q(B.t,t,v,x,t,t,B.z),t,20,t,B.CC,t,t,t),t,t,t,-6,-6,t))}q.push(A.cc(16,A.bd(t,!0,t,A.aK(new A.bn(B.av,t,B.aA,B.r,r,t),u.gb3g(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a4,t),t,t,t,20,t,t))}return new A.bn(B.av,t,B.aA,B.y,q,t)}}
C.bkz.prototype={
J(){return"PopupMenuPosition."+this.b}}
C.aVr.prototype={
$1(d){return A.mD(d,null,!0,null,null,y.S,y.z)},
gW_(d){return D.aga},
aw2(d,e,f,g,h){return this.gW_(this).$3$1(e,f,g,h)}}
C.aVs.prototype={
$3$1(d,e,f,g){return C.d_M(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.akb.prototype={}
C.HP.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.aYb(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.aaL.prototype={}
C.a49.prototype={}
var z=a.updateTypes(["~()","Ya(K)","NH(K)","F<~>(c)","r<c>()","vx(c)","xi<0^,1^>(0^(){$allTransitiveDependencies!A<h1>?,argument!L?,dependencies!A<h1>?,from!kD?,isAutoDispose!B,name!c?,retry!bu?(u,L)?})<fk<1^>,L?>"])
C.cGT.prototype={
$1(d){var x=null,w=y.p
return new A.P(D.asg,A.v(A.a([A.I(A.a([new C.N3(B.iQ,"Foto","photo",x),new C.N3(D.aBi,"Ficheiro","file",x),new C.N3(N.jN,"Sticker","sticker",x),new C.N3(D.aBa,"GIF","gif",x)],w),B.u,B.a0_,B.k,0,x)],w),B.u,B.h,B.J),x)},
$S:67}
C.cGU.prototype={
$1(d){return D.cnR},
$S:z+1}
C.cGV.prototype={
$1(d){return D.cle},
$S:z+2}
C.bDR.prototype={
$0(){return A.al(this.b,!1).an(this.a.e)},
$S:0}
C.cs6.prototype={
$0(){return A.al(this.a,!1).an(this.b)},
$S:0}
C.bTU.prototype={
$0(){return this.a.r="A pesquisa de GIFs ainda n\xe3o est\xe1 configurada."},
$S:0}
C.bTW.prototype={
$2(d,e){var x=null,w=this.a
return A.eV(!1,x,!0,A.hN(A.a2(10),A.iK(w.e[e].a,x,B.bo,x,x,x,x),B.bg),x,!0,x,x,x,x,x,x,x,x,new C.bTV(w,d,e),x,x,x,x,x,x,x)},
$S:1246}
C.bTV.prototype={
$0(){return A.al(this.b,!1).an(this.a.e[this.c].b)},
$S:0}
C.aXt.prototype={
$0(){var x=y.H
return A.al(this.b,!1).fA(A.t5(new C.aXq(this.a),null,x),x)},
$S:0}
C.aXq.prototype={
$1(d){var x=null
return A.l8(A.cOL(B.am,x,B.t,x),B.am,A.bW(H.cPZ(B.Z,A.nX(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1247}
C.aXs.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1248}
C.aXr.prototype={
$3(d,e,f){var x=null
return A.x(x,D.aD2,B.r,B.an,x,x,x,120,x,x,x,x,this.a)},
$S:70}
C.aXu.prototype={
$0(){return A.vU(A.eh(this.a.c,0,null),B.nT,null)},
$S:0}
C.byF.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.byG.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aM(0)
x=w.y
w.y=null
if(x!=null){w=$.O().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.xq(x).cJ(new C.byD(),new C.byE(),y.H)}},
$S:0}
C.byD.prototype={
$1(d){},
$S:122}
C.byE.prototype={
$1(d){},
$S:14}
C.byH.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.eX(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.w(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.w(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.n(t.h(0,"stop"),!0))w.K(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.k(0,s,new A.Y(v,new A.aa(Date.now(),0,!1).ek(5e6)))}u.air()},
$S:428}
C.byI.prototype={
$1(d){return this.a.air()},
$S:58}
C.byC.prototype={
$2(d,e){return e.b.fb(this.a)},
$S:1249}
C.byL.prototype={
$1(d){},
$S:228}
C.byM.prototype={
$1(d){},
$S:14}
C.byJ.prototype={
$1(d){},
$S:228}
C.byK.prototype={
$1(d){},
$S:14}
C.cNg.prototype={
$1(d){return B.e.gM(d.split(" "))},
$S:25}
C.cMA.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.f(t.length===0?"Anexo":t,2,B.Y,r,r,B.I0,r,r)
s=u.d
s=s==null?r:A.f(s,r,r,r,r,r,r,r)
p.push(A.j9(!1,B.Z,r,r,!0,r,r,r,!0,r,D.aCO,r,r,r,r,new C.cMz(d,u),!1,r,r,r,r,r,s,r,t,r,E.Oy,r))}return A.bE(!0,new A.P(D.arM,A.v(A.a([D.c9m,B.ar,D.cao,B.M,new A.d3(1,B.b3,A.cV(p,r,r,r,r,!1,!0),r)],q),B.G,B.h,B.J),r),r,B.Z,!0)},
$S:31}
C.cMz.prototype={
$0(){return A.al(this.a,!1).an(this.b)},
$S:0}
C.aXG.prototype={
$3(d,e,f){var x=null
return A.kK(A.aK(A.x(B.H,d,B.r,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1250}
C.aXD.prototype={
$0(){return A.i4(this.a,!1)},
$S:0}
C.aXF.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.aXE.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u].a
r.push(A.bky(A.f(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bOc)
return r},
$S:65}
C.aXw.prototype={
$1(d){return this.a.agh(this.b)},
$S:3}
C.aXx.prototype={
$0(){return this.a.agh(this.b)},
$S:0}
C.aXz.prototype={
$2(d,e){return B.ab},
$S:82}
C.aXy.prototype={
$2(d,e){var x=null,w=this.a,v=A.a2(17),u=A.aQ(B.x,1.5)
return A.aK(A.x(B.H,A.f(w.w[e],x,x,x,x,B.ds,x,x),B.r,x,x,new A.Q(B.t,x,u,v,x,x,B.z),x,34,x,B.cv,x,x,x),new C.aXv(w,e),x)},
$S:164}
C.aXv.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.c1V.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.aYb.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("HP.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.acn.prototype,"gaQZ","Pr",3)
w(C,"dDR","dqJ",5)
v(C.vx.prototype,"git","cU",4)
var t
v(t=C.ad5.prototype,"ga0_","aR2",0)
v(t,"gb3g","b3h",0)
u(C,"dCU",1,function(){return{$allTransitiveDependencies:B.cG,argument:B.cG,dependencies:B.cG,from:B.cG,isAutoDispose:B.cG,name:B.cG,retry:B.cG}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bfq",function(d,e,f,g,h,i,j,k){return C.bfq(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bfq(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bfq(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.L,[C.HL,C.As,C.aVr,C.aVs,C.akb])
w(A.br,[C.cGT,C.cGU,C.cGV,C.aXq,C.aXs,C.aXr,C.byF,C.byD,C.byE,C.byH,C.byI,C.byL,C.byM,C.byJ,C.byK,C.cNg,C.cMA,C.aXG,C.aXF,C.aXE,C.aXw])
w(A.D,[C.N3,C.Ya,C.Qc,C.amz,C.aaM,C.yU,C.amy,C.Qd])
w(A.bR,[C.bDR,C.cs6,C.bTU,C.bTV,C.aXt,C.aXu,C.byG,C.cMz,C.aXD,C.aXx,C.aXv,C.c1V,C.aYb])
w(A.E,[C.NH,C.Jz])
w(A.X,[C.acn,C.ad5])
w(A.cF,[C.bTW,C.byC,C.aXz,C.aXy])
v(C.vx,A.fk)
v(C.bkz,A.fe)
v(C.aaL,A.kD)
v(C.HP,C.aaL)
v(C.a49,C.HP)
x(C.aaL,C.akb)})()
A.bz(b.typeUniverse,JSON.parse('{"Ya":{"D":[],"e":[]},"NH":{"E":[],"e":[]},"N3":{"D":[],"e":[]},"acn":{"X":["NH"]},"Qc":{"D":[],"e":[]},"vx":{"fk":["r<c>"]},"amz":{"D":[],"e":[]},"aaM":{"D":[],"e":[]},"Jz":{"E":[],"e":[]},"yU":{"D":[],"e":[]},"amy":{"D":[],"e":[]},"Qd":{"D":[],"e":[]},"ad5":{"X":["Jz"]},"HP":{"kD":[],"h1":[],"Gn":[],"lw":[]},"a49":{"HP":["1","2","2","3","2","xi<1,2>"],"kD":[],"h1":[],"Gn":[],"lw":[],"HP.0":"1"}}'))
A.OT(b.typeUniverse,JSON.parse('{"akb":5,"aaL":6}'))
var y=(function rtii(){var x=A.z
return{D:x("cD"),E:x("ca"),V:x("q<d0>"),X:x("q<ph<c>>"),s:x("q<c>"),p:x("q<e>"),f:x("a5<@,@>"),w:x("dJ"),S:x("fk<@>"),F:x("+(c,aa)"),C:x("As"),N:x("c"),q:x("dj"),z:x("@"),r:x("u"),B:x("HL?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.c9Y=new A.C("Powered by GIPHY",null,G.HZ,null,null,null,null,null,null,null)
D.acg=new A.da(B.dN,null,null,D.c9Y,null)
D.aeQ=new A.Q(B.x,null,null,null,B.jS,null,B.aq)
D.K9=new C.aVr()
D.aga=new C.aVs()
D.aqL=new A.a_(0,0,0,24)
D.are=new A.a_(12,10,14,10)
D.arJ=new A.a_(16,16,16,12)
D.arL=new A.a_(16,16,16,24)
D.arM=new A.a_(16,16,16,8)
D.arN=new A.a_(16,2,16,8)
D.asg=new A.a_(20,18,20,24)
D.atk=new A.a_(8,12,8,12)
D.aBa=new A.aW(57404,"HeroiconsSolid",null,!1)
D.aBi=new A.aW(57436,"HeroiconsSolid",null,!1)
D.OA=new A.aY(B.hB,18,B.bD,null,"Verificado",null)
D.aCO=new A.aY(B.fc,null,B.X,null,null,null)
D.aB0=new A.aW(57347,"HeroiconsSolid",null,!1)
D.aCP=new A.aY(D.aB0,20,B.t,null,null,null)
D.aCV=new A.aY(B.nL,20,B.t,null,null,null)
D.aD2=new A.aY(B.iQ,null,B.X,null,null,null)
D.aBV=new A.aY(B.v7,null,null,null,null,null)
D.aEk=new A.dv(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aBV,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bw1=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.byi=x([],A.z("q<d32>"))
D.byn=x([],A.z("q<+(c,~())>"))
D.ib=x([],A.z("q<+(c,c)>"))
D.alu=new A.V(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.C)
D.amh=new A.V(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.C)
D.anj=new A.V(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.C)
D.alV=new A.V(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.C)
D.bCF=x([D.alu,B.d_,D.amh,D.anj,D.alV],A.z("q<V>"))
D.bOc=new A.jy("report",!0,Q.aa3,null,A.z("jy<c>"))
D.bOk=new C.bkz(1,"under")
D.ckh=new C.aaM(null)
D.bOo=new A.eI(null,0,0,null,null,null,D.ckh,null)
D.bWg=new A.bP(1/0,null,null,null)
D.bWR=new L.AI(12,3,null)
D.bXe=new A.AL(3,6,6,1,null)
D.c9E=new A.C("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.bYb=new A.bG(D.c9E,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.y,null)
D.cbj=new A.C("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.bYg=new A.bG(D.cbj,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.y,null)
D.c8m=new A.C("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.bYE=new A.bG(D.c8m,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.y,null)
D.c6G=new A.C("Stickers",null,B.a5,null,null,null,null,null,null,null)
D.c9m=new A.C("Que mensagem queres denunciar?",null,B.fN,null,null,null,null,null,null,null)
D.cao=new A.C("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.L,null,null,null,null,null,null,null)
D.cle=new C.NH(null)
D.cnR=new C.Ya(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dQO","C5",()=>D.K9.aw2(0,C.dDR(),A.z("vx"),A.z("r<c>"),y.N))})()};
(a=>{a["VqRfJF3fBzFfj9x0HdUCEgXyAeg="]=a.current})($__dart_deferred_initializers__);