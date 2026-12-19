((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,Q,C={
dIf(){var x,w=$.I_(),v=J.nN(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aP(B.j.hB(w.py(256),16),2,"0")
return B.e.hf(v)},
aV2(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aV2=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.O()
q=r.b
q===$&&A.b()
q=q.gbq().e.a
u=(q==null?null:q.r).a
t=B.f.u(e,".")?B.e.ga5(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dIf()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.S("chat-attachments")
x=3
return A.d(q.ye(s,d,new A.qA("3600",!1,f)),$async$aV2)
case 3:r=r.b.ay
r===$&&A.b()
v=r.S("chat-attachments").Ce(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aV2,w)},
de3(d){var x,w=B.e.ga5(d.split(".")).toLowerCase()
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
rC(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$rC=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bO(null,new C.cNI(),!1,d,!0,!1,null,l),$async$rC)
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
return A.d(new A.mX().aBl(85,2048,B.fH),$async$rC)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.kb(),$async$rC)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fb(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aV2(t,s,C.de3(s)),$async$rC)
case 12:v=new j.IB(f,r,s)
x=1
break
case 7:x=13
return A.d($.diB().xU(D.byS,null,null),$async$rC)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.kb(),$async$rC)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a4(D.bZ7)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.c7(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbtr(p))
if(B.f.fb(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aV2(t,l,C.de3(l)),$async$rC)
case 15:v=new j.IB(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bO(null,new C.cNJ(),!1,d,!0,!1,null,l),$async$rC)
case 16:n=f
v=n==null?null:new C.IB("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bO(null,new C.cNK(),!1,d,!0,!0,null,l),$async$rC)
case 17:m=f
v=m==null?null:new C.IB(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rC,w)},
IB:function IB(d,e,f){this.a=d
this.b=e
this.c=f},
cNI:function cNI(){},
cNJ:function cNJ(){},
cNK:function cNK(){},
Ob:function Ob(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bK3:function bK3(d,e){this.a=d
this.b=e},
Zx:function Zx(d){this.a=d},
cyu:function cyu(d,e){this.a=d
this.b=e},
OO:function OO(d){this.a=d},
adX:function adX(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c_d:function c_d(d){this.a=d},
c_e:function c_e(d,e){this.a=d
this.b=e},
c_f:function c_f(d){this.a=d},
c_g:function c_g(d){this.a=d},
c_i:function c_i(d){this.a=d},
c_h:function c_h(d,e,f){this.a=d
this.b=e
this.c=f},
Rt:function Rt(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b_N:function b_N(d,e){this.a=d
this.b=e},
b_K:function b_K(d){this.a=d},
b_M:function b_M(d){this.a=d},
b_L:function b_L(d){this.a=d},
b_O:function b_O(d){this.a=d},
dAh(d){return new C.w1(d,A.E(y.N,y.F),new A.aa(A.jj(0,0),0,!1))},
d0z(d){var x,w=J.a6(d)
if(w.gY(d))return null
x=w.dm(d,new C.cU9(),y.N).bv(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
w1:function w1(d,e,f){var _=this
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
cU9:function cU9(){},
a_A(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a_A=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a4(D.bZv)
x=1
break}x=3
return A.d(A.bO(null,new C.cTt(A.dl(h,0,A.ek(12,"count",y.r),A.a8(h).c).bv(0)),!1,d,!0,!0,null,y.C),$async$a_A)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.wt(d,e,f,u.c,u.d,g,t),$async$a_A)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a_A,w)},
B7:function B7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cTt:function cTt(d){this.a=d},
cTs:function cTs(d,e){this.a=d
this.b=e},
cW3(d,e,f,g,h,i,j,k,l){return new C.aob(g,d,k,h,i,e,j,l,f,null)},
aob:function aob(d,e,f,g,h,i,j,k,l,m){var _=this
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
b0_:function b0_(){},
b_X:function b_X(d){this.a=d},
b_Z:function b_Z(d){this.a=d},
b_Y:function b_Y(d){this.a=d},
cGO(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.ae)
v=new A.b8(16,16)
u=d[x]
w.push(new A.bF(1,B.ao,A.y(t,A.x(A.a([A.i(u.a,1,B.S,t,t,B.ca,t,t),B.aL,A.i(u.b,t,t,t,t,B.bo,B.a4,t)],s),B.u,B.h,B.k),B.r,t,t,new A.R(B.al,t,t,new A.cH(v,v,v,v),t,t,B.z),t,t,t,D.atM,t,t,t),t))
B.e.n(r,w)}return A.K(r,B.u,B.h,B.k,0,t)},
akU(d,e,f){var x,w=null
if(f){x=A.hj(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.ad,B.bi,w,w,B.d8,w)
x=new A.an(A.hv(A.i(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.cb(B.a3,w,w,B.t,w,w,B.ad,w,w,B.d8)
x=new A.an(A.bC(A.i(d,w,w,w,w,w,w,w),e,x),w)}return A.aE(x,52,w)},
d_v(d,e,f,g){var x=null,w=y.p,v=A.a([new A.d_(1,B.b4,A.i(d,x,x,x,x,B.ca,B.a4,x),x)],w)
if(g)B.e.n(v,A.a([B.dx,D.P3],w))
v=A.a([new A.cn(d,76,e,!1,!0,x),B.aC,A.K(v,B.u,B.h,B.J,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aL,A.i(f,x,x,x,x,B.L,B.a4,x)],w))
return A.bH(B.au,A.a([new A.Q(B.iU,A.bY(A.x(v,B.u,B.h,B.k),x,x),x),D.bP5],w),B.x,B.ay,x)},
cGv(d,e){var x,w,v=null,u=A.aR(d,B.dn,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a_)
w.push(e[x])
B.e.n(s,w)}return A.bE(!0,new A.dX(new A.aQ(0,1/0,0,u.a.b*0.9),A.e_(A.x(s,B.E,B.h,B.k),B.x,v,B.ap,v,B.av),v),v,B.Y,!1)},
aco:function aco(d){this.a=d},
d3s(d){var x,w,v,u
for(x=new A.cf(d),w=y.E,x=new A.af(x,x.gA(0),w.i("af<U.E>")),w=w.i("U.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bDd[B.j.aD(v,5)]},
cW2(d,e,f,g,h,i,j){return new C.aoa(d,i,f,e,g,j,h,null)},
zA:function zA(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aoa:function aoa(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b_Q:function b_Q(d,e){this.a=d
this.b=e},
b_R:function b_R(d,e){this.a=d
this.b=e},
b_T:function b_T(){},
b_S:function b_S(d){this.a=d},
b_P:function b_P(d,e){this.a=d
this.b=e},
Ru:function Ru(d,e){this.c=d
this.a=e},
Kx:function Kx(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aeG:function aeG(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
c8k:function c8k(d,e){this.a=d
this.b=e},
boF:function boF(d,e){this.a=d
this.b=e},
aYE:function aYE(){},
aYF:function aYF(){},
alK:function alK(){},
IF:function IF(){},
b0v:function b0v(d,e){this.a=d
this.b=e},
acn:function acn(){},
d7f(d,e,f,g,h,i,j,k){return new C.a5u(A.dM4(C.dMO(),i,j),d,g,h,e,A.ali(e),f,i.i("@<0>").b7(j).b7(k).i("a5u<1,2,3>"))},
bjE(d,e,f,g,h,i,j,k,l,m){return new A.xZ(d,h,f,j,k,g,e,i,l.i("@<0>").b7(m).i("xZ<1,2>"))},
a5u:function a5u(d,e,f,g,h,i,j,k){var _=this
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
G=c[383]
H=c[178]
I=c[252]
K=c[155]
E=c[229]
L=c[169]
M=c[167]
N=c[262]
O=c[384]
P=c[156]
Q=c[428]
C=a.updateHolder(c[121],C)
D=c[223]
R=c[379]
S=c[394]
F=c[221]
T=c[400]
C.IB.prototype={
gan(d){return this.c}}
C.Ob.prototype={
t(d){var x=null,w=A.a5(18),v=A.a5(18)
return A.fo(!1,w,!0,new A.Q(B.hD,A.x(A.a([A.y(x,A.b_(this.c,$.ay,x,x,26),B.r,x,x,new A.R(B.al,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aC,A.i(this.d,x,x,x,x,B.iz,x,x)],y.p),B.u,B.h,B.J),x),x,!0,x,x,x,x,x,x,x,x,new C.bK3(this,d),x,x,x,x,x,x,x)}}
C.Zx.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bwv[x]
v=new A.b8(14,14)
s.push(A.fo(!1,new A.cH(v,v,v,v),!0,new A.Q(B.q8,A.asE(w,B.jD,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cyu(d,w),u,u,u,u,u,u,u))}return new A.Q(D.asb,A.x(A.a([D.c7u,B.V,A.SX(1,s,4,8,8,u,B.e1,!0)],t),B.G,B.h,B.J),u)}}
C.OO.prototype={
R(){return new C.adX(new A.aL(B.at,$.ab()),D.il)}}
C.adX.prototype={
ag(){this.av()
this.HO("")},
m(){var x=this.d
x.a0$=$.ab()
x.X$=0
this.a9()},
HO(d){return this.bh2(d)},
bh2(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$HO=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c_d(s))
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
p=A.ajv("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aVu(p,null),$async$HO)
case 6:o=f
q=o
n=y.j.a(J.h(y.P.a(B.bn.j6(0,A.jf(A.jc(q.e)).bJ(0,q.w),null)),"data"))
s.p(new C.c_e(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c_f(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c_g(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$HO,w)},
t(d){var x=this,w=null,v=A.aR(d,w,y.w).w,u=A.cz(w,B.aa,!1,w,!0,B.x,w,A.cD(),x.d,w,w,w,w,w,2,D.aEV,B.a1,!0,w,!0,w,!1,w,B.aD,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaTz(),w,!1,w,w,!1,w,!0,w,B.ap,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.aA,w,B.b7,w,B.rW,w,w),t=x.r
if(t!=null)t=A.bY(A.i(t,w,w,w,w,B.mE,B.a4,w),w,w)
else t=x.f?D.bXH:M.b9O(D.bY4,new C.c_i(x),x.e.length,w,w,!1)
return A.aE(new A.Q(D.as9,A.x(A.a([u,B.ac,A.a1(t,1),B.aC,D.acT],y.p),B.G,B.h,B.k),w),v.a.b*0.62,w)}}
C.Rt.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aR(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b1(s.c,"asset:"))return A.asE(B.f.bB(s.c,6),B.jD,120,120)
if(p==="image"||p==="gif")return A.d2(r,A.ij(A.a5(16),new A.dX(new A.aQ(0,q,0,320),A.iI(s.c,new C.b_L(q),B.bm,r,new C.b_M(q),r,r),r)),B.a1,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b_N(s,d),r,r,r,r,r,r,!1,B.b1)
p=A.a5(16)
x=s.f
w=x?$.ay:B.al
v=A.a5(16)
u=A.b_(Q.OC,x?B.t:$.ay,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.i(t,2,B.S,r,r,A.aM(r,r,x?B.t:B.y,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fo(!1,p,!0,A.y(r,A.K(A.a([u,B.ab,new A.d_(1,B.b4,t,r),B.b5,A.b_(B.vm,x?B.t:B.Z,r,r,18)],y.p),B.u,B.h,B.J,0,r),B.r,r,new A.aQ(0,q,0,1/0),new A.R(w,r,r,v,r,r,B.z),r,r,r,D.arF,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b_O(s),r,r,r,r,r,r,r)},
gan(d){return this.e}}
C.w1.prototype={
d_(){var x=this,w=y.T,v=A.eR(x).G(A.cy($.bc(),new C.bEG(),y.D,w),w)
A.eR(x).NK(new C.bEH(x))
if(v==null)return B.aa
w=$.O().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.LU(0,"typing:"+x.x,B.yw).byj(new C.bEI(x,v),"typing")
w.PC(0)
x.y=w
x.Q=A.rm(B.hC,new C.bEJ(x))
return B.aa},
ake(){var x,w=this,v=w.z
v.ee(v,new C.bED(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c3(v,v.r,v.e,A.u(v).i("c3<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aS(w.gZ(0))||!B.e.e3(x,J.dnS(w.gZ(0))))w.sZ(0,x)},
acD(d){var x,w=this,v=w.y,u=A.eR(w).a_(0,$.bc(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.cb(w.as).a<2e6)return
w.as=x
v.aei(0,"typing",A.S(["id",t,"name",d],y.N,y.z),B.GJ).cC(new C.bEM(),new C.bEN(),y.H)},
cX(d){var x=this.y,w=A.eR(this).a_(0,$.bc(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.jj(0,0),0,!1)
x.aei(0,"typing",A.S(["id",v,"stop",!0],y.N,y.z),B.GJ).cC(new C.bEK(),new C.bEL(),y.H)}}
C.B7.prototype={}
C.aob.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cn(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.d_(1,B.b4,A.i(s.c,1,B.S,r,r,B.a5,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.dx,D.P3],x))
w=A.a([A.K(w,B.u,B.h,B.k,0,r)],x)
v=s.y
if(v!=null){u=A.a5(999)
w.push(new A.Q(B.q4,A.y(r,A.i(v,1,r,r,r,B.jq,r,r),B.r,r,r,new A.R(B.dq,r,r,u,r,r,B.z),r,r,r,B.CY,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.i(v,1,B.S,r,r,A.aM(r,r,B.Z,r,r,r,r,r,r,r,r,13,r,r,B.b2,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.K(A.a([q,B.ah,A.a1(A.x(w,B.G,B.h,B.J),1)],x),B.u,B.h,B.k,0,r)
q=A.a([new A.f8(0,B.d_,B.y.cc(0.06),B.a1i,14)],y.V)
w=A.aR(d,B.b3,y.w).w
v=new C.b0_().$3(B.ql,"Voltar",new C.b_X(d))
u=s.r
v=A.a([v,B.ah,A.a1(u==null?t:A.aJ(t,u,r),1)],x)
B.e.n(v,A.a([B.ah,A.Ku(A.y(B.H,S.P6,B.r,r,r,r,r,44,r,r,r,r,44),r,new C.b_Y(s),new C.b_Z(s),r,D.bP1,"Mais op\xe7\xf5es",y.N)],x))
return A.y(r,A.x(A.a([A.K(v,B.u,B.h,B.k,0,r)],x),B.E,B.h,B.J),B.r,r,r,new A.R(B.t,r,r,B.tH,q,r,B.z),r,r,r,new A.Z(20,w.r.b+20,20,14),r,r,r)},
gan(d){return this.c}}
C.aco.prototype={
t(d){return B.a9}}
C.zA.prototype={
t(d){var x=null,w=A.aR(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.Q(E.MV,A.i(v,x,x,x,x,A.aM(x,x,C.d3s(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.i(this.c,x,x,x,x,A.aM(x,x,s?B.t:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bk,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.dX(new A.aQ(0,w.a.a*0.78,0,1/0),A.y(x,A.x(o,B.G,B.h,B.J),B.r,x,x,new A.R(r,x,x,new A.cH(F.yo,F.yo,new A.b8(q,q),new A.b8(p,p)),x,x,B.z),x,x,x,new A.Z(14,t,14,10),x,x,x),x)}}
C.aoa.prototype={
ai0(d){if(!P.GR(this.c.a.a)){d.O(y.q).f.a4(D.bZ2)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.aJ(A.y(B.H,I.vw,B.r,t,t,B.fc,t,44,t,t,t,t,44),u.e,t),B.ab],s))
x=A.a5(24)
w=A.aV(B.y,1.5)
r.push(A.a1(A.y(B.bj,A.cz(t,B.aa,!1,t,!0,B.x,t,A.cD(),u.c,t,t,t,t,t,2,A.j4(t,B.aP,t,B.Y,t,t,t,t,!0,B.aP,t,t,t,t,t,t,!1,t,t,t,t,B.aP,t,t,t,t,t,t,t,t,B.l6,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a1,!0,t,!0,t,!1,t,B.aD,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b_Q(u,d),t,!1,t,t,!1,t,!0,t,B.ap,t,t,t,t,t,t,t,t,t,t,t,B.ee,!0,B.aA,t,B.b7,t,B.a9r,t,t),B.r,t,t,new A.R(B.t,t,w,x,t,t,B.z),t,48,t,B.cc,t,t,t),1))
r.push(B.ab)
r.push(A.bp(t,!0,t,A.aJ(A.y(B.H,D.aDq,B.r,t,t,B.fc,t,44,t,t,t,t,44),new C.b_R(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a6,t))
v=A.K(r,B.u,B.h,B.k,0,t)
r=A.a([new A.f8(0,B.d_,B.y.cc(0.12),B.mk,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aE(A.EC(B.x,new C.b_S(u),w,t,B.i1,B.bG,new C.b_T()),34,t),B.ac],s))
x.push(v)
return A.y(t,A.bE(!0,new A.Q(B.eS,A.x(x,B.E,B.h,B.J),t),t,D.ara,!1),B.r,t,t,new A.R(B.t,t,t,B.pn,r,t,B.z),t,t,t,t,t,t,t)}}
C.Ru.prototype={
t(d){var x=null,w=this.c
return A.amO(B.fw,w==null?D.bX7:new A.Q(D.asd,A.bY(A.i(w,x,x,x,x,B.kd,x,x),x,x),x),B.c4,B.aR)}}
C.Kx.prototype={
R(){return new C.aeG()}}
C.aeG.prototype={
ag(){var x,w=this
w.av()
x=w.a
w.e=x.d
x.c.am(0,w.ga1f())},
bk(d){var x,w,v=this
v.bE(d)
x=d.c
if(x!==v.a.c){w=v.ga1f()
x.a1(0,w)
v.a.c.am(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.a1(0,this.ga1f())
this.a9()},
aTC(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbA(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.c8k(w,x))},
b6f(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aR(x,null,y.w).w
w=this.a
if(x.ax)w.c.hg(0)
else w.c.i3(0,B.ez,T.CD)},
t(d){var x,w,v,u=this,t=null,s=B.j.ah(u.a.d-u.e,0,99),r=y.p,q=A.a([A.is(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.y(B.H,D.aDk,B.r,t,t,D.afF,t,44,t,t,t,t,44)],r)
if(x){x=A.a5(10)
v=A.aV(B.y,2)
r.push(A.cc(t,A.y(B.H,A.i(""+s,t,t,t,t,B.iz,t,t),B.r,t,B.n_,new A.R(B.t,t,v,x,t,t,B.z),t,20,t,O.Nw,t,t,t),t,t,t,-6,-6,t))}q.push(A.cc(16,A.bp(t,!0,t,A.aJ(A.bH(B.au,r,B.r,B.ay,t),u.gb6e(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a6,t),t,t,t,20,t,t))}return A.bH(B.au,q,B.x,B.ay,t)}}
C.boF.prototype={
I(){return"PopupMenuPosition."+this.b}}
C.aYE.prototype={
$1(d){return A.n4(d,null,!0,null,null,y.S,y.z)},
gX1(d){return D.agt},
ay9(d,e,f,g,h){return this.gX1(this).$3$1(e,f,g,h)}}
C.aYF.prototype={
$3$1(d,e,f,g){return C.d7f(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.alK.prototype={}
C.IF.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b0v(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.acn.prototype={}
C.a5u.prototype={}
var z=a.updateTypes(["~()","Zx(N)","OO(N)","D<~>(c)","t<c>()","w1(c)","xZ<0^,1^>(0^(){$allTransitiveDependencies!z<h9>?,argument!M?,dependencies!z<h9>?,from!kM?,isAutoDispose!C,name!c?,retry!bu?(v,M)?})<fq<1^>,M?>"])
C.cNI.prototype={
$1(d){var x=null,w=y.p
return new A.Q(D.asL,A.x(A.a([A.K(A.a([new C.Ob(B.j2,"Foto","photo",x),new C.Ob(D.aBO,"Ficheiro","file",x),new C.Ob(N.jS,"Sticker","sticker",x),new C.Ob(D.aBG,"GIF","gif",x)],w),B.u,B.a0u,B.k,0,x)],w),B.u,B.h,B.J),x)},
$S:65}
C.cNJ.prototype={
$1(d){return D.coG},
$S:z+1}
C.cNK.prototype={
$1(d){return D.cm4},
$S:z+2}
C.bK3.prototype={
$0(){return A.ap(this.b,!1).ap(this.a.e)},
$S:0}
C.cyu.prototype={
$0(){return A.ap(this.a,!1).ap(this.b)},
$S:0}
C.c_d.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c_e.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bd(this.b,y.P),v=A.u(w),w=new A.af(w,w.gA(w),v.i("af<U.E>")),u=y.f,v=v.i("U.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bf(s,new A.W(A.X(J.h(u.a(J.h(u.a(J.h(x,"images")),"fixed_width_small")),"url")),A.X(J.h(u.a(J.h(u.a(J.h(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c_f.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c_g.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c_i.prototype={
$2(d,e){var x=null,w=this.a
return A.fo(!1,x,!0,A.ij(A.a5(10),A.iI(w.e[e].a,x,B.bm,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c_h(w,d,e),x,x,x,x,x,x,x)},
$S:1329}
C.c_h.prototype={
$0(){return A.ap(this.b,!1).ap(this.a.e[this.c].b)},
$S:0}
C.b_N.prototype={
$0(){var x=y.H
return A.ap(this.b,!1).fE(A.tq(new C.b_K(this.a),null,x),x)},
$S:0}
C.b_K.prototype={
$1(d){var x=null
return A.lh(A.cVM(B.an,x,B.t,x),B.an,A.bY(H.cX1(B.Y,A.m6(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1330}
C.b_M.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1331}
C.b_L.prototype={
$3(d,e,f){var x=null
return A.y(x,D.aDA,B.r,B.al,x,x,x,120,x,x,x,x,this.a)},
$S:51}
C.b_O.prototype={
$0(){return A.us(A.du(this.a.c,0,null),B.m3,null)},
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
if(x!=null){w=$.O().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.y0(x).cC(new C.bEE(),new C.bEF(),y.H)}},
$S:0}
C.bEE.prototype={
$1(d){},
$S:119}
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
w.j(0,s,new A.W(v,new A.aa(Date.now(),0,!1).dK(5e6)))}u.ake()},
$S:231}
C.bEJ.prototype={
$1(d){return this.a.ake()},
$S:57}
C.bED.prototype={
$2(d,e){return e.b.f3(this.a)},
$S:1332}
C.bEM.prototype={
$1(d){},
$S:236}
C.bEN.prototype={
$1(d){},
$S:14}
C.bEK.prototype={
$1(d){},
$S:236}
C.bEL.prototype={
$1(d){},
$S:14}
C.cU9.prototype={
$1(d){return B.e.gJ(d.split(" "))},
$S:22}
C.cTt.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.H)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.i(t.length===0?"Anexo":t,2,B.S,r,r,B.Ij,r,r)
s=u.d
s=s==null?r:A.i(s,r,r,r,r,r,r,r)
p.push(A.jn(!1,B.Y,r,r,!0,r,r,r,!0,r,D.aDj,r,r,r,r,new C.cTs(d,u),!1,r,r,r,r,r,s,r,t,r,E.P1,r))}return A.bE(!0,new A.Q(D.asc,A.x(A.a([D.caa,B.aw,D.cbb,B.M,new A.d_(1,B.b4,A.d5(p,r,r,r,!1,!0),r)],q),B.G,B.h,B.J),r),r,B.Y,!0)},
$S:29}
C.cTs.prototype={
$0(){return A.ap(this.a,!1).ap(this.b)},
$S:0}
C.b0_.prototype={
$3(d,e,f){var x=null
return A.kV(A.aJ(A.y(B.H,d,B.r,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1333}
C.b_X.prototype={
$0(){return A.i2(this.a,!1)},
$S:0}
C.b_Z.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.H)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b_Y.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.H)(x),++u){t=x[u].a
r.push(A.boE(A.i(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bOU)
return r},
$S:62}
C.b_Q.prototype={
$1(d){return this.a.ai0(this.b)},
$S:3}
C.b_R.prototype={
$0(){return this.a.ai0(this.b)},
$S:0}
C.b_T.prototype={
$2(d,e){return B.ab},
$S:75}
C.b_S.prototype={
$2(d,e){var x=null,w=this.a,v=A.a5(17),u=A.aV(B.y,1.5)
return A.aJ(A.y(B.H,A.i(w.w[e],x,x,x,x,B.dB,x,x),B.r,x,x,new A.R(B.t,x,u,v,x,x,B.z),x,34,x,B.cr,x,x,x),new C.b_P(w,e),x)},
$S:171}
C.b_P.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.c8k.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b0v.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("IF.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.adX.prototype,"gaTz","HO",3)
w(C,"dNM","dAh",5)
v(C.w1.prototype,"giG","d_",4)
var t
v(t=C.aeG.prototype,"ga1f","aTC",0)
v(t,"gb6e","b6f",0)
u(C,"dMO",1,function(){return{$allTransitiveDependencies:B.cG,argument:B.cG,dependencies:B.cG,from:B.cG,isAutoDispose:B.cG,name:B.cG,retry:B.cG}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bjE",function(d,e,f,g,h,i,j,k){return C.bjE(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bjE(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bjE(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.M,[C.IB,C.B7,C.aYE,C.aYF,C.alK])
w(A.bx,[C.cNI,C.cNJ,C.cNK,C.b_K,C.b_M,C.b_L,C.bEG,C.bEE,C.bEF,C.bEI,C.bEJ,C.bEM,C.bEN,C.bEK,C.bEL,C.cU9,C.cTt,C.b0_,C.b_Z,C.b_Y,C.b_Q])
w(A.G,[C.Ob,C.Zx,C.Rt,C.aob,C.aco,C.zA,C.aoa,C.Ru])
w(A.bS,[C.bK3,C.cyu,C.c_d,C.c_e,C.c_f,C.c_g,C.c_h,C.b_N,C.b_O,C.bEH,C.cTs,C.b_X,C.b_R,C.b_P,C.c8k,C.b0v])
w(A.I,[C.OO,C.Kx])
w(A.a2,[C.adX,C.aeG])
w(A.cI,[C.c_i,C.bED,C.b_T,C.b_S])
v(C.w1,A.fq)
v(C.boF,A.fh)
v(C.acn,A.kM)
v(C.IF,C.acn)
v(C.a5u,C.IF)
x(C.acn,C.alK)})()
A.bG(b.typeUniverse,JSON.parse('{"Zx":{"G":[],"e":[],"f":[]},"OO":{"I":[],"e":[],"f":[]},"Ob":{"G":[],"e":[],"f":[]},"adX":{"a2":["OO"]},"Rt":{"G":[],"e":[],"f":[]},"w1":{"fq":["t<c>"]},"aob":{"G":[],"e":[],"f":[]},"aco":{"G":[],"e":[],"f":[]},"Kx":{"I":[],"e":[],"f":[]},"zA":{"G":[],"e":[],"f":[]},"aoa":{"G":[],"e":[],"f":[]},"Ru":{"G":[],"e":[],"f":[]},"aeG":{"a2":["Kx"]},"IF":{"kM":[],"h9":[],"Hc":[],"lL":[]},"a5u":{"IF":["1","2","2","3","2","xZ<1,2>"],"kM":[],"h9":[],"Hc":[],"lL":[],"IF.0":"1"}}'))
A.ajm(b.typeUniverse,JSON.parse('{"alK":5,"acn":6}'))
var y=(function rtii(){var x=A.B
return{D:x("cG"),E:x("cf"),V:x("r<f8>"),X:x("r<pC<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dP"),S:x("fq<@>"),F:x("+(c,aa)"),C:x("B7"),N:x("c"),q:x("df"),z:x("@"),r:x("v"),B:x("IB?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.caL=new A.F("Powered by GIPHY",null,G.Ih,null,null,null,null,null,null,null)
D.acT=new A.di(B.e4,null,null,D.caL,null)
D.afF=new A.R(B.y,null,null,null,B.jX,null,B.aq)
D.Ks=new C.aYE()
D.agt=new C.aYF()
D.ara=new A.Z(0,0,0,24)
D.arF=new A.Z(12,10,14,10)
D.as9=new A.Z(16,16,16,12)
D.asb=new A.Z(16,16,16,24)
D.asc=new A.Z(16,16,16,8)
D.asd=new A.Z(16,2,16,8)
D.asL=new A.Z(20,18,20,24)
D.atM=new A.Z(8,12,8,12)
D.aBG=new A.b3(57404,"HeroiconsSolid",null,!1)
D.aBO=new A.b3(57436,"HeroiconsSolid",null,!1)
D.P3=new A.b2(B.hH,18,B.a3,null,"Verificado",null)
D.aDj=new A.b2(B.eV,null,B.Z,null,null,null)
D.aBw=new A.b3(57347,"HeroiconsSolid",null,!1)
D.aDk=new A.b2(D.aBw,20,B.t,null,null,null)
D.aDq=new A.b2(B.o_,20,B.t,null,null,null)
D.aDA=new A.b2(B.j2,null,B.Z,null,null,null)
D.aCo=new A.b2(B.vp,null,null,null,null,null)
D.aEV=new A.dS(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aCo,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bwv=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.byS=x([],A.B("r<daX>"))
D.byW=x([],A.B("r<+(c,~())>"))
D.il=x([],y.L)
D.alR=new A.Y(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.C)
D.amD=new A.Y(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.C)
D.anH=new A.Y(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.C)
D.amh=new A.Y(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.C)
D.bDd=x([D.alR,B.ds,D.amD,D.anH,D.amh],A.B("r<Y>"))
D.bOU=new A.jL("report",!0,R.aaD,null,A.B("jL<c>"))
D.bP1=new C.boF(1,"under")
D.cl9=new C.aco(null)
D.bP5=new A.eK(null,0,0,null,null,null,D.cl9,null)
D.bX7=new A.bR(1/0,null,null,null)
D.bXH=new L.Bo(12,3,null)
D.bY4=new A.Br(3,6,6,1,null)
D.cas=new A.F("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.bZ2=new A.bK(D.cas,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.cc4=new A.F("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.bZ7=new A.bK(D.cc4,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c9a=new A.F("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.bZv=new A.bK(D.c9a,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c7u=new A.F("Stickers",null,B.a5,null,null,null,null,null,null,null)
D.caa=new A.F("Que mensagem queres denunciar?",null,B.fT,null,null,null,null,null,null,null)
D.cbb=new A.F("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.L,null,null,null,null,null,null,null)
D.cm4=new C.OO(null)
D.coG=new C.Zx(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0F","CU",()=>D.Ks.ay9(0,C.dNM(),A.B("w1"),A.B("t<c>"),y.N))})()};
(a=>{a["0Ka677stYjLMDaNHthUt2ghWnFg="]=a.current})($__dart_deferred_initializers__);