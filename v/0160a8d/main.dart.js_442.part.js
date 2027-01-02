((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,Q,C={
dIr(){var x,w=$.I2(),v=J.nN(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aP(B.j.hB(w.py(256),16),2,"0")
return B.e.hg(v)},
aV7(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aV7=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.P()
q=r.b
q===$&&A.b()
q=q.gbq().e.a
u=(q==null?null:q.r).a
t=B.f.u(e,".")?B.e.ga5(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dIr()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.S("chat-attachments")
x=3
return A.d(q.ye(s,d,new A.qA("3600",!1,f)),$async$aV7)
case 3:r=r.b.ay
r===$&&A.b()
v=r.S("chat-attachments").Cf(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aV7,w)},
deb(d){var x,w=B.e.ga5(d.split(".")).toLowerCase()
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
rD(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$rD=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bO(null,new C.cNR(),!1,d,!0,!1,null,l),$async$rD)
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
return A.d(new A.mX().aBm(85,2048,B.fH),$async$rD)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.kb(),$async$rD)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fb(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aV7(t,s,C.deb(s)),$async$rD)
case 12:v=new j.ID(f,r,s)
x=1
break
case 7:x=13
return A.d($.diL().xU(D.byV,null,null),$async$rD)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.kb(),$async$rD)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a4(D.bZd)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.c8(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbts(p))
if(B.f.fb(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aV7(t,l,C.deb(l)),$async$rD)
case 15:v=new j.ID(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bO(null,new C.cNS(),!1,d,!0,!1,null,l),$async$rD)
case 16:n=f
v=n==null?null:new C.ID("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bO(null,new C.cNT(),!1,d,!0,!0,null,l),$async$rD)
case 17:m=f
v=m==null?null:new C.ID(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rD,w)},
ID:function ID(d,e,f){this.a=d
this.b=e
this.c=f},
cNR:function cNR(){},
cNS:function cNS(){},
cNT:function cNT(){},
Ob:function Ob(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bK8:function bK8(d,e){this.a=d
this.b=e},
Zx:function Zx(d){this.a=d},
cyE:function cyE(d,e){this.a=d
this.b=e},
OO:function OO(d){this.a=d},
adX:function adX(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c_i:function c_i(d){this.a=d},
c_j:function c_j(d,e){this.a=d
this.b=e},
c_k:function c_k(d){this.a=d},
c_l:function c_l(d){this.a=d},
c_n:function c_n(d){this.a=d},
c_m:function c_m(d,e,f){this.a=d
this.b=e
this.c=f},
Ru:function Ru(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b_T:function b_T(d,e){this.a=d
this.b=e},
b_Q:function b_Q(d){this.a=d},
b_S:function b_S(d){this.a=d},
b_R:function b_R(d){this.a=d},
b_U:function b_U(d){this.a=d},
dAt(d){return new C.w2(d,A.E(y.N,y.F),new A.aa(A.jj(0,0),0,!1))},
d0H(d){var x,w=J.a6(d)
if(w.gY(d))return null
x=w.dm(d,new C.cUi(),y.N).bv(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
w2:function w2(d,e,f){var _=this
_.x=d
_.y=null
_.z=e
_.Q=null
_.as=f
_.b=null},
bEL:function bEL(){},
bEM:function bEM(d){this.a=d},
bEJ:function bEJ(){},
bEK:function bEK(){},
bEN:function bEN(d,e){this.a=d
this.b=e},
bEO:function bEO(d){this.a=d},
bEI:function bEI(d){this.a=d},
bER:function bER(){},
bES:function bES(){},
bEP:function bEP(){},
bEQ:function bEQ(){},
cUi:function cUi(){},
a_A(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a_A=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a4(D.bZB)
x=1
break}x=3
return A.d(A.bO(null,new C.cTC(A.dl(h,0,A.ek(12,"count",y.r),A.a8(h).c).bv(0)),!1,d,!0,!0,null,y.C),$async$a_A)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.wv(d,e,f,u.c,u.d,g,t),$async$a_A)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a_A,w)},
B7:function B7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cTC:function cTC(d){this.a=d},
cTB:function cTB(d,e){this.a=d
this.b=e},
cWc(d,e,f,g,h,i,j,k,l){return new C.aoc(g,d,k,h,i,e,j,l,f,null)},
aoc:function aoc(d,e,f,g,h,i,j,k,l,m){var _=this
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
b05:function b05(){},
b02:function b02(d){this.a=d},
b04:function b04(d){this.a=d},
b03:function b03(d){this.a=d},
cGX(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.ae)
v=new A.b8(16,16)
u=d[x]
w.push(new A.bG(1,B.ao,A.y(t,A.x(A.a([A.i(u.a,1,B.S,t,t,B.ca,t,t),B.aL,A.i(u.b,t,t,t,t,B.bo,B.a4,t)],s),B.u,B.h,B.k),B.r,t,t,new A.R(B.al,t,t,new A.cH(v,v,v,v),t,t,B.z),t,t,t,D.atS,t,t,t),t))
B.e.n(r,w)}return A.K(r,B.u,B.h,B.k,0,t)},
akV(d,e,f){var x,w=null
if(f){x=A.hj(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.ad,B.bi,w,w,B.d8,w)
x=new A.an(A.hv(A.i(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.cb(B.a2,w,w,B.t,w,w,B.ad,w,w,B.d8)
x=new A.an(A.bC(A.i(d,w,w,w,w,w,w,w),e,x),w)}return A.aB(x,52,w)},
d_E(d,e,f,g){var x=null,w=y.p,v=A.a([new A.d_(1,B.b4,A.i(d,x,x,x,x,B.ca,B.a4,x),x)],w)
if(g)B.e.n(v,A.a([B.dQ,D.Pd],w))
v=A.a([new A.cm(d,76,e,!1,!0,x),B.aC,A.K(v,B.u,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aL,A.i(f,x,x,x,x,B.L,B.a4,x)],w))
return A.bH(B.au,A.a([new A.Q(B.iX,A.bY(A.x(v,B.u,B.h,B.k),x,x),x),D.bP8],w),B.x,B.ay,x)},
cGE(d,e){var x,w,v=null,u=A.aR(d,B.dn,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a_)
w.push(e[x])
B.e.n(s,w)}return A.bE(!0,new A.dX(new A.aQ(0,1/0,0,u.a.b*0.9),A.e_(A.x(s,B.E,B.h,B.k),B.x,v,B.ap,v,B.av),v),v,B.Y,!1)},
aco:function aco(d){this.a=d},
d3A(d){var x,w,v,u
for(x=new A.cf(d),w=y.E,x=new A.af(x,x.gA(0),w.i("af<U.E>")),w=w.i("U.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bDg[B.j.aD(v,5)]},
cWb(d,e,f,g,h,i,j){return new C.aob(d,i,f,e,g,j,h,null)},
zA:function zA(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aob:function aob(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b_W:function b_W(d,e){this.a=d
this.b=e},
b_X:function b_X(d,e){this.a=d
this.b=e},
b_Z:function b_Z(){},
b_Y:function b_Y(d){this.a=d},
b_V:function b_V(d,e){this.a=d
this.b=e},
Rv:function Rv(d,e){this.c=d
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
c8p:function c8p(d,e){this.a=d
this.b=e},
boK:function boK(d,e){this.a=d
this.b=e},
aYK:function aYK(){},
aYL:function aYL(){},
alL:function alL(){},
IH:function IH(){},
b0B:function b0B(d,e){this.a=d
this.b=e},
acn:function acn(){},
d7n(d,e,f,g,h,i,j,k){return new C.a5u(A.dMg(C.dN_(),i,j),d,g,h,e,A.alj(e),f,i.i("@<0>").b7(j).b7(k).i("a5u<1,2,3>"))},
bjJ(d,e,f,g,h,i,j,k,l,m){return new A.xZ(d,h,f,j,k,g,e,i,l.i("@<0>").b7(m).i("xZ<1,2>"))},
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
H=c[179]
I=c[251]
K=c[155]
E=c[230]
L=c[169]
M=c[167]
N=c[261]
O=c[384]
P=c[156]
Q=c[428]
C=a.updateHolder(c[121],C)
D=c[224]
R=c[379]
S=c[394]
F=c[222]
T=c[400]
C.ID.prototype={
gan(d){return this.c}}
C.Ob.prototype={
t(d){var x=null,w=A.a5(18),v=A.a5(18)
return A.fo(!1,w,!0,new A.Q(B.hD,A.x(A.a([A.y(x,A.b_(this.c,$.ay,x,x,26),B.r,x,x,new A.R(B.al,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aC,A.i(this.d,x,x,x,x,B.iB,x,x)],y.p),B.u,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bK8(this,d),x,x,x,x,x,x,x)}}
C.Zx.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bwy[x]
v=new A.b8(14,14)
s.push(A.fo(!1,new A.cH(v,v,v,v),!0,new A.Q(B.q6,A.asG(w,B.jE,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cyE(d,w),u,u,u,u,u,u,u))}return new A.Q(D.asi,A.x(A.a([D.c7E,B.V,A.SY(1,s,4,8,8,u,B.e0,!0)],t),B.G,B.h,B.I),u)}}
C.OO.prototype={
P(){return new C.adX(new A.aL(B.at,$.ab()),D.io)}}
C.adX.prototype={
ag(){this.au()
this.HO("")},
m(){var x=this.d
x.a0$=$.ab()
x.X$=0
this.a9()},
HO(d){return this.bh3(d)},
bh3(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$HO=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c_i(s))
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
p=A.ajw("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aVz(p,null),$async$HO)
case 6:o=f
q=o
n=y.j.a(J.h(y.P.a(B.bn.j6(0,A.jf(A.jc(q.e)).bJ(0,q.w),null)),"data"))
s.p(new C.c_j(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c_k(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c_l(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$HO,w)},
t(d){var x=this,w=null,v=A.aR(d,w,y.w).w,u=A.cz(w,B.aa,!1,w,!0,B.x,w,A.cD(),x.d,w,w,w,w,w,2,D.aEY,B.a1,!0,w,!0,w,!1,w,B.aD,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaTA(),w,!1,w,w,!1,w,!0,w,B.ap,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.aA,w,B.b7,w,B.rV,w,w),t=x.r
if(t!=null)t=A.bY(A.i(t,w,w,w,w,B.mE,B.a4,w),w,w)
else t=x.f?D.bXN:M.b9U(D.bYa,new C.c_n(x),x.e.length,w,w,!1)
return A.aB(new A.Q(D.asg,A.x(A.a([u,B.ac,A.a1(t,1),B.aC,D.acZ],y.p),B.G,B.h,B.k),w),v.a.b*0.62,w)}}
C.Ru.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aR(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b1(s.c,"asset:"))return A.asG(B.f.bB(s.c,6),B.jE,120,120)
if(p==="image"||p==="gif")return A.d2(r,A.i5(A.a5(16),new A.dX(new A.aQ(0,q,0,320),A.iI(s.c,new C.b_R(q),B.bm,r,new C.b_S(q),r,r),r)),B.a1,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b_T(s,d),r,r,r,r,r,r,!1,B.b1)
p=A.a5(16)
x=s.f
w=x?$.ay:B.al
v=A.a5(16)
u=A.b_(Q.OE,x?B.t:$.ay,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.i(t,2,B.S,r,r,A.aM(r,r,x?B.t:B.y,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fo(!1,p,!0,A.y(r,A.K(A.a([u,B.ab,new A.d_(1,B.b4,t,r),B.b5,A.b_(B.vm,x?B.t:B.Z,r,r,18)],y.p),B.u,B.h,B.I,0,r),B.r,r,new A.aQ(0,q,0,1/0),new A.R(w,r,r,v,r,r,B.z),r,r,r,D.arN,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b_U(s),r,r,r,r,r,r,r)},
gan(d){return this.e}}
C.w2.prototype={
d_(){var x=this,w=y.T,v=A.eR(x).G(A.cy($.bc(),new C.bEL(),y.D,w),w)
A.eR(x).NK(new C.bEM(x))
if(v==null)return B.aa
w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.LU(0,"typing:"+x.x,B.yv).byk(new C.bEN(x,v),"typing")
w.PC(0)
x.y=w
x.Q=A.rn(B.hC,new C.bEO(x))
return B.aa},
ake(){var x,w=this,v=w.z
v.ee(v,new C.bEI(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c3(v,v.r,v.e,A.u(v).i("c3<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aS(w.gZ(0))||!B.e.e3(x,J.do1(w.gZ(0))))w.sZ(0,x)},
acD(d){var x,w=this,v=w.y,u=A.eR(w).a_(0,$.bc(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.c6(w.as).a<2e6)return
w.as=x
v.aei(0,"typing",A.S(["id",t,"name",d],y.N,y.z),B.GN).cC(new C.bER(),new C.bES(),y.H)},
cX(d){var x=this.y,w=A.eR(this).a_(0,$.bc(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.jj(0,0),0,!1)
x.aei(0,"typing",A.S(["id",v,"stop",!0],y.N,y.z),B.GN).cC(new C.bEP(),new C.bEQ(),y.H)}}
C.B7.prototype={}
C.aoc.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cm(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.d_(1,B.b4,A.i(s.c,1,B.S,r,r,B.a5,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.dQ,D.Pd],x))
w=A.a([A.K(w,B.u,B.h,B.k,0,r)],x)
v=s.y
if(v!=null){u=A.a5(999)
w.push(new A.Q(B.q3,A.y(r,A.i(v,1,r,r,r,B.jr,r,r),B.r,r,r,new A.R(B.dq,r,r,u,r,r,B.z),r,r,r,B.D0,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.i(v,1,B.S,r,r,A.aM(r,r,B.Z,r,r,r,r,r,r,r,r,13,r,r,B.b2,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.K(A.a([q,B.ag,A.a1(A.x(w,B.G,B.h,B.I),1)],x),B.u,B.h,B.k,0,r)
q=A.a([new A.f9(0,B.d_,B.y.cc(0.06),B.a1m,14)],y.V)
w=A.aR(d,B.b3,y.w).w
v=new C.b05().$3(B.qk,"Voltar",new C.b02(d))
u=s.r
v=A.a([v,B.ag,A.a1(u==null?t:A.aI(t,u,r),1)],x)
B.e.n(v,A.a([B.ag,A.Ku(A.y(B.H,S.P8,B.r,r,r,r,r,44,r,r,r,r,44),r,new C.b03(s),new C.b04(s),r,D.bP4,"Mais op\xe7\xf5es",y.N)],x))
return A.y(r,A.x(A.a([A.K(v,B.u,B.h,B.k,0,r)],x),B.E,B.h,B.I),B.r,r,r,new A.R(B.t,r,r,B.tG,q,r,B.z),r,r,r,new A.Z(20,w.r.b+20,20,14),r,r,r)},
gan(d){return this.c}}
C.aco.prototype={
t(d){return B.a9}}
C.zA.prototype={
t(d){var x=null,w=A.aR(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.Q(E.MW,A.i(v,x,x,x,x,A.aM(x,x,C.d3A(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.i(this.c,x,x,x,x,A.aM(x,x,s?B.t:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bk,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.dX(new A.aQ(0,w.a.a*0.78,0,1/0),A.y(x,A.x(o,B.G,B.h,B.I),B.r,x,x,new A.R(r,x,x,new A.cH(F.yn,F.yn,new A.b8(q,q),new A.b8(p,p)),x,x,B.z),x,x,x,new A.Z(14,t,14,10),x,x,x),x)}}
C.aob.prototype={
ai0(d){if(!P.GV(this.c.a.a)){d.O(y.q).f.a4(D.bZ8)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.aI(A.y(B.H,I.vw,B.r,t,t,B.fd,t,44,t,t,t,t,44),u.e,t),B.ab],s))
x=A.a5(24)
w=A.aV(B.y,1.5)
r.push(A.a1(A.y(B.bj,A.cz(t,B.aa,!1,t,!0,B.x,t,A.cD(),u.c,t,t,t,t,t,2,A.j4(t,B.aQ,t,B.Y,t,t,t,t,!0,B.aQ,t,t,t,t,t,t,!1,t,t,t,t,B.aQ,t,t,t,t,t,t,t,t,B.l6,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a1,!0,t,!0,t,!1,t,B.aD,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b_W(u,d),t,!1,t,t,!1,t,!0,t,B.ap,t,t,t,t,t,t,t,t,t,t,t,B.ee,!0,B.aA,t,B.b7,t,B.a9w,t,t),B.r,t,t,new A.R(B.t,t,w,x,t,t,B.z),t,48,t,B.cc,t,t,t),1))
r.push(B.ab)
r.push(A.bq(t,!0,t,A.aI(A.y(B.H,D.aDs,B.r,t,t,B.fd,t,44,t,t,t,t,44),new C.b_X(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a6,t))
v=A.K(r,B.u,B.h,B.k,0,t)
r=A.a([new A.f9(0,B.d_,B.y.cc(0.12),B.mk,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aB(A.EG(B.x,new C.b_Y(u),w,t,B.i1,B.bG,new C.b_Z()),34,t),B.ac],s))
x.push(v)
return A.y(t,A.bE(!0,new A.Q(B.eR,A.x(x,B.E,B.h,B.I),t),t,D.arj,!1),B.r,t,t,new A.R(B.t,t,t,B.pm,r,t,B.z),t,t,t,t,t,t,t)}}
C.Rv.prototype={
t(d){var x=null,w=this.c
return A.amP(B.fv,w==null?D.bXe:new A.Q(D.ask,A.bY(A.i(w,x,x,x,x,B.kd,x,x),x,x),x),B.c4,B.aR)}}
C.Kx.prototype={
P(){return new C.aeG()}}
C.aeG.prototype={
ag(){var x,w=this
w.au()
x=w.a
w.e=x.d
x.c.am(0,w.ga1g())},
bi(d){var x,w,v=this
v.bC(d)
x=d.c
if(x!==v.a.c){w=v.ga1g()
x.a1(0,w)
v.a.c.am(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.a1(0,this.ga1g())
this.a9()},
aTD(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbA(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.c8p(w,x))},
b6g(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aR(x,null,y.w).w
w=this.a
if(x.ax)w.c.h4(0)
else w.c.hK(0,B.el,T.CF)},
t(d){var x,w,v,u=this,t=null,s=B.j.ah(u.a.d-u.e,0,99),r=y.p,q=A.a([A.is(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.y(B.H,D.aDm,B.r,t,t,D.afK,t,44,t,t,t,t,44)],r)
if(x){x=A.a5(10)
v=A.aV(B.y,2)
r.push(A.cc(t,A.y(B.H,A.i(""+s,t,t,t,t,B.iB,t,t),B.r,t,B.n_,new A.R(B.t,t,v,x,t,t,B.z),t,20,t,O.Nz,t,t,t),t,t,t,-6,-6,t))}q.push(A.cc(16,A.bq(t,!0,t,A.aI(A.bH(B.au,r,B.r,B.ay,t),u.gb6f(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a6,t),t,t,t,20,t,t))}return A.bH(B.au,q,B.x,B.ay,t)}}
C.boK.prototype={
I(){return"PopupMenuPosition."+this.b}}
C.aYK.prototype={
$1(d){return A.n4(d,null,!0,null,null,y.S,y.z)},
gX1(d){return D.agy},
aya(d,e,f,g,h){return this.gX1(this).$3$1(e,f,g,h)}}
C.aYL.prototype={
$3$1(d,e,f,g){return C.d7n(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.alL.prototype={}
C.IH.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b0B(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.acn.prototype={}
C.a5u.prototype={}
var z=a.updateTypes(["~()","Zx(N)","OO(N)","D<~>(c)","t<c>()","w2(c)","xZ<0^,1^>(0^(){$allTransitiveDependencies!z<h9>?,argument!M?,dependencies!z<h9>?,from!kM?,isAutoDispose!C,name!c?,retry!bu?(v,M)?})<fq<1^>,M?>"])
C.cNR.prototype={
$1(d){var x=null,w=y.p
return new A.Q(D.asS,A.x(A.a([A.K(A.a([new C.Ob(B.j3,"Foto","photo",x),new C.Ob(D.aBT,"Ficheiro","file",x),new C.Ob(N.jS,"Sticker","sticker",x),new C.Ob(D.aBL,"GIF","gif",x)],w),B.u,B.a0y,B.k,0,x)],w),B.u,B.h,B.I),x)},
$S:65}
C.cNS.prototype={
$1(d){return D.coO},
$S:z+1}
C.cNT.prototype={
$1(d){return D.cmc},
$S:z+2}
C.bK8.prototype={
$0(){return A.ao(this.b,!1).ap(this.a.e)},
$S:0}
C.cyE.prototype={
$0(){return A.ao(this.a,!1).ap(this.b)},
$S:0}
C.c_i.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c_j.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bd(this.b,y.P),v=A.u(w),w=new A.af(w,w.gA(w),v.i("af<U.E>")),u=y.f,v=v.i("U.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bf(s,new A.V(A.Y(J.h(u.a(J.h(u.a(J.h(x,"images")),"fixed_width_small")),"url")),A.Y(J.h(u.a(J.h(u.a(J.h(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c_k.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c_l.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c_n.prototype={
$2(d,e){var x=null,w=this.a
return A.fo(!1,x,!0,A.i5(A.a5(10),A.iI(w.e[e].a,x,B.bm,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c_m(w,d,e),x,x,x,x,x,x,x)},
$S:1329}
C.c_m.prototype={
$0(){return A.ao(this.b,!1).ap(this.a.e[this.c].b)},
$S:0}
C.b_T.prototype={
$0(){var x=y.H
return A.ao(this.b,!1).fE(A.tq(new C.b_Q(this.a),null,x),x)},
$S:0}
C.b_Q.prototype={
$1(d){var x=null
return A.lh(A.cVV(B.an,x,B.t,x),B.an,A.bY(H.cXa(B.Y,A.m6(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1330}
C.b_S.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1331}
C.b_R.prototype={
$3(d,e,f){var x=null
return A.y(x,D.aDC,B.r,B.al,x,x,x,120,x,x,x,x,this.a)},
$S:51}
C.b_U.prototype={
$0(){return A.us(A.du(this.a.c,0,null),B.m3,null)},
$S:0}
C.bEL.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bEM.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aJ(0)
x=w.y
w.y=null
if(x!=null){w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.y0(x).cC(new C.bEJ(),new C.bEK(),y.H)}},
$S:0}
C.bEJ.prototype={
$1(d){},
$S:119}
C.bEK.prototype={
$1(d){},
$S:14}
C.bEN.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.dZ(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.w(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.w(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.K(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.V(v,new A.aa(Date.now(),0,!1).dK(5e6)))}u.ake()},
$S:231}
C.bEO.prototype={
$1(d){return this.a.ake()},
$S:57}
C.bEI.prototype={
$2(d,e){return e.b.f3(this.a)},
$S:1332}
C.bER.prototype={
$1(d){},
$S:236}
C.bES.prototype={
$1(d){},
$S:14}
C.bEP.prototype={
$1(d){},
$S:236}
C.bEQ.prototype={
$1(d){},
$S:14}
C.cUi.prototype={
$1(d){return B.e.gJ(d.split(" "))},
$S:22}
C.cTC.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.H)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.i(t.length===0?"Anexo":t,2,B.S,r,r,B.Im,r,r)
s=u.d
s=s==null?r:A.i(s,r,r,r,r,r,r,r)
p.push(A.jo(!1,B.Y,r,r,!0,r,r,r,!0,r,D.aDl,r,r,r,r,new C.cTB(d,u),!1,r,r,r,r,r,s,r,t,r,E.P4,r))}return A.bE(!0,new A.Q(D.asj,A.x(A.a([D.cak,B.aw,D.cbk,B.M,new A.d_(1,B.b4,A.d5(p,r,r,r,!1,!0),r)],q),B.G,B.h,B.I),r),r,B.Y,!0)},
$S:29}
C.cTB.prototype={
$0(){return A.ao(this.a,!1).ap(this.b)},
$S:0}
C.b05.prototype={
$3(d,e,f){var x=null
return A.kV(A.aI(A.y(B.H,d,B.r,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1333}
C.b02.prototype={
$0(){return A.i2(this.a,!1)},
$S:0}
C.b04.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.H)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b03.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.H)(x),++u){t=x[u].a
r.push(A.boJ(A.i(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bOX)
return r},
$S:62}
C.b_W.prototype={
$1(d){return this.a.ai0(this.b)},
$S:3}
C.b_X.prototype={
$0(){return this.a.ai0(this.b)},
$S:0}
C.b_Z.prototype={
$2(d,e){return B.ab},
$S:75}
C.b_Y.prototype={
$2(d,e){var x=null,w=this.a,v=A.a5(17),u=A.aV(B.y,1.5)
return A.aI(A.y(B.H,A.i(w.w[e],x,x,x,x,B.dz,x,x),B.r,x,x,new A.R(B.t,x,u,v,x,x,B.z),x,34,x,B.cC,x,x,x),new C.b_V(w,e),x)},
$S:171}
C.b_V.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.c8p.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b0B.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("IH.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.adX.prototype,"gaTA","HO",3)
w(C,"dNY","dAt",5)
v(C.w2.prototype,"giG","d_",4)
var t
v(t=C.aeG.prototype,"ga1g","aTD",0)
v(t,"gb6f","b6g",0)
u(C,"dN_",1,function(){return{$allTransitiveDependencies:B.cG,argument:B.cG,dependencies:B.cG,from:B.cG,isAutoDispose:B.cG,name:B.cG,retry:B.cG}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bjJ",function(d,e,f,g,h,i,j,k){return C.bjJ(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bjJ(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bjJ(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.M,[C.ID,C.B7,C.aYK,C.aYL,C.alL])
w(A.bx,[C.cNR,C.cNS,C.cNT,C.b_Q,C.b_S,C.b_R,C.bEL,C.bEJ,C.bEK,C.bEN,C.bEO,C.bER,C.bES,C.bEP,C.bEQ,C.cUi,C.cTC,C.b05,C.b04,C.b03,C.b_W])
w(A.G,[C.Ob,C.Zx,C.Ru,C.aoc,C.aco,C.zA,C.aob,C.Rv])
w(A.bS,[C.bK8,C.cyE,C.c_i,C.c_j,C.c_k,C.c_l,C.c_m,C.b_T,C.b_U,C.bEM,C.cTB,C.b02,C.b_X,C.b_V,C.c8p,C.b0B])
w(A.I,[C.OO,C.Kx])
w(A.a2,[C.adX,C.aeG])
w(A.cI,[C.c_n,C.bEI,C.b_Z,C.b_Y])
v(C.w2,A.fq)
v(C.boK,A.fi)
v(C.acn,A.kM)
v(C.IH,C.acn)
v(C.a5u,C.IH)
x(C.acn,C.alL)})()
A.bF(b.typeUniverse,JSON.parse('{"Zx":{"G":[],"e":[],"f":[]},"OO":{"I":[],"e":[],"f":[]},"Ob":{"G":[],"e":[],"f":[]},"adX":{"a2":["OO"]},"Ru":{"G":[],"e":[],"f":[]},"w2":{"fq":["t<c>"]},"aoc":{"G":[],"e":[],"f":[]},"aco":{"G":[],"e":[],"f":[]},"Kx":{"I":[],"e":[],"f":[]},"zA":{"G":[],"e":[],"f":[]},"aob":{"G":[],"e":[],"f":[]},"Rv":{"G":[],"e":[],"f":[]},"aeG":{"a2":["Kx"]},"IH":{"kM":[],"h9":[],"Hg":[],"lL":[]},"a5u":{"IH":["1","2","2","3","2","xZ<1,2>"],"kM":[],"h9":[],"Hg":[],"lL":[],"IH.0":"1"}}'))
A.ajn(b.typeUniverse,JSON.parse('{"alL":5,"acn":6}'))
var y=(function rtii(){var x=A.B
return{D:x("cG"),E:x("cf"),V:x("r<f9>"),X:x("r<pB<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dP"),S:x("fq<@>"),F:x("+(c,aa)"),C:x("B7"),N:x("c"),q:x("df"),z:x("@"),r:x("v"),B:x("ID?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.caU=new A.F("Powered by GIPHY",null,G.Ik,null,null,null,null,null,null,null)
D.acZ=new A.di(B.e3,null,null,D.caU,null)
D.afK=new A.R(B.y,null,null,null,B.jX,null,B.aq)
D.Ku=new C.aYK()
D.agy=new C.aYL()
D.arj=new A.Z(0,0,0,24)
D.arN=new A.Z(12,10,14,10)
D.asg=new A.Z(16,16,16,12)
D.asi=new A.Z(16,16,16,24)
D.asj=new A.Z(16,16,16,8)
D.ask=new A.Z(16,2,16,8)
D.asS=new A.Z(20,18,20,24)
D.atS=new A.Z(8,12,8,12)
D.aBL=new A.b3(57404,"HeroiconsSolid",null,!1)
D.aBT=new A.b3(57436,"HeroiconsSolid",null,!1)
D.aDl=new A.b2(B.eU,null,B.Z,null,null,null)
D.aBB=new A.b3(57347,"HeroiconsSolid",null,!1)
D.aDm=new A.b2(D.aBB,20,B.t,null,null,null)
D.aDs=new A.b2(B.nZ,20,B.t,null,null,null)
D.aDC=new A.b2(B.j3,null,B.Z,null,null,null)
D.Pd=new A.b2(B.hH,18,B.a2,null,"Verificado",null)
D.aCr=new A.b2(B.vp,null,null,null,null,null)
D.aEY=new A.dS(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aCr,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bwy=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.byV=x([],A.B("r<db5>"))
D.byZ=x([],A.B("r<+(c,~())>"))
D.io=x([],y.L)
D.alX=new A.X(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.B)
D.amL=new A.X(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.B)
D.anP=new A.X(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.B)
D.amn=new A.X(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.B)
D.bDg=x([D.alX,B.dI,D.amL,D.anP,D.amn],A.B("r<X>"))
D.bOX=new A.jM("report",!0,R.aaJ,null,A.B("jM<c>"))
D.bP4=new C.boK(1,"under")
D.clh=new C.aco(null)
D.bP8=new A.eK(null,0,0,null,null,null,D.clh,null)
D.bXe=new A.bR(1/0,null,null,null)
D.bXN=new L.Bo(12,3,null)
D.bYa=new A.Br(3,6,6,1,null)
D.caC=new A.F("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.bZ8=new A.bK(D.caC,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.ccd=new A.F("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.bZd=new A.bK(D.ccd,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c9k=new A.F("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.bZB=new A.bK(D.c9k,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c7E=new A.F("Stickers",null,B.a5,null,null,null,null,null,null,null)
D.cak=new A.F("Que mensagem queres denunciar?",null,B.fT,null,null,null,null,null,null,null)
D.cbk=new A.F("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.L,null,null,null,null,null,null,null)
D.cmc=new C.OO(null)
D.coO=new C.Zx(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0R","CT",()=>D.Ku.aya(0,C.dNY(),A.B("w2"),A.B("t<c>"),y.N))})()};
(a=>{a["cVdwx4cM81xLifMOOIWL+s3OFrw="]=a.current})($__dart_deferred_initializers__);