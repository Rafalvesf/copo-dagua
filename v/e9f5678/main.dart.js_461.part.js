((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,Q,C={
dOs(){var x,w=$.Ij(),v=J.nS(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aP(B.k.hJ(w.oj(256),16),2,"0")
return B.e.ha(v)},
aWF(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aWF=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.Q()
q=r.b
q===$&&A.b()
q=q.gbs().e.a
u=(q==null?null:q.r).a
t=B.f.v(e,".")?B.e.ga6(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dOs()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.S("chat-attachments")
x=3
return A.d(q.yu(s,d,new A.pt("3600",!1,f)),$async$aWF)
case 3:r=r.b.ay
r===$&&A.b()
v=r.S("chat-attachments").yL(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aWF,w)},
djQ(d){var x,w=B.e.ga6(d.split(".")).toLowerCase()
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
rO(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$rO=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bM(null,new C.cT7(),!1,d,!0,!1,null,l),$async$rO)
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
return A.d(new A.mj().aCI(85,2048,B.fz),$async$rO)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.jN(),$async$rO)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fj(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aWF(t,s,C.djQ(s)),$async$rO)
case 12:v=new j.IV(f,r,s)
x=1
break
case 7:x=13
return A.d($.doz().ya(D.bA9,null,null),$async$rO)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.jN(),$async$rO)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a3(D.c03)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.bS(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbvB(p))
if(B.f.fj(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aWF(t,l,C.djQ(l)),$async$rO)
case 15:v=new j.IV(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bM(null,new C.cT8(),!1,d,!0,!1,null,l),$async$rO)
case 16:n=f
v=n==null?null:new C.IV("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bM(null,new C.cT9(),!1,d,!0,!0,null,l),$async$rO)
case 17:m=f
v=m==null?null:new C.IV(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rO,w)},
IV:function IV(d,e,f){this.a=d
this.b=e
this.c=f},
cT7:function cT7(){},
cT8:function cT8(){},
cT9:function cT9(){},
Ox:function Ox(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bLs:function bLs(d,e){this.a=d
this.b=e},
a_c:function a_c(d){this.a=d},
cCZ:function cCZ(d,e){this.a=d
this.b=e},
Pa:function Pa(d){this.a=d},
aeM:function aeM(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c0J:function c0J(d){this.a=d},
c0K:function c0K(d,e){this.a=d
this.b=e},
c0L:function c0L(d){this.a=d},
c0M:function c0M(d){this.a=d},
c0O:function c0O(d){this.a=d},
c0N:function c0N(d,e,f){this.a=d
this.b=e
this.c=f},
RX:function RX(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b1v:function b1v(d,e){this.a=d
this.b=e},
b1s:function b1s(d){this.a=d},
b1u:function b1u(d){this.a=d},
b1t:function b1t(d){this.a=d},
b1w:function b1w(d){this.a=d},
dGq(d){return new C.w8(d,A.G(y.N,y.F),new A.aa(A.jl(0,0),0,!1))},
d6l(d){var x,w=J.a7(d)
if(w.gY(d))return null
x=w.ds(d,new C.cZO(),y.N).bz(0)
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
bGj:function bGj(){},
bGk:function bGk(d){this.a=d},
bGh:function bGh(){},
bGi:function bGi(){},
bGl:function bGl(d,e){this.a=d
this.b=e},
bGm:function bGm(d){this.a=d},
bGg:function bGg(d){this.a=d},
bGp:function bGp(){},
bGq:function bGq(){},
bGn:function bGn(){},
bGo:function bGo(){},
cZO:function cZO(){},
a0i(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a0i=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a3(D.c0s)
x=1
break}x=3
return A.d(A.bM(null,new C.cZ7(A.cI(h,0,A.d9(12,"count",y.r),A.a8(h).c).bz(0)),!1,d,!0,!0,null,y.C),$async$a0i)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.wE(d,e,f,u.c,u.d,g,t),$async$a0i)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a0i,w)},
Bu:function Bu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cZ7:function cZ7(d){this.a=d},
cZ6:function cZ6(d,e){this.a=d
this.b=e},
d0M(d,e,f,g,h,i,j,k,l){return new C.apk(g,d,k,h,i,e,j,l,f,null)},
apk:function apk(d,e,f,g,h,i,j,k,l,m){var _=this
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
b1I:function b1I(){},
b1F:function b1F(d){this.a=d},
b1H:function b1H(d){this.a=d},
b1G:function b1G(d){this.a=d},
cLX(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.af)
v=new A.b3(16,16)
u=d[x]
w.push(new A.bw(1,B.ak,A.x(t,A.w(A.a([A.h(u.a,1,B.N,t,t,B.bX,t,t),B.aE,A.h(u.b,t,t,t,t,B.bF,B.a4,t)],s),B.u,B.h,B.j),B.q,t,t,new A.R(B.ai,t,t,new A.cr(v,v,v,v),t,t,B.z),t,t,t,D.auT,t,t,t),t))
B.e.n(r,w)}return A.H(r,B.u,B.h,B.j,0,t)},
alW(d,e,f){var x,w=null
if(f){x=A.hc(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.ag,B.b9,w,w,B.d1,w)
x=new A.ap(A.hn(A.h(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.ce(B.S,w,w,B.t,w,w,B.ag,w,w,B.d1)
x=new A.ap(A.bH(A.h(d,w,w,w,w,w,w,w),e,x),w)}return A.aA(x,52,w)},
d5j(d,e,f,g){var x=null,w=y.p,v=A.a([new A.cV(1,B.aZ,A.h(d,x,x,x,x,B.bX,B.a4,x),x)],w)
if(g)B.e.n(v,A.a([B.d7,D.PT],w))
v=A.a([new A.cc(d,76,e,!1,!0,x),B.aB,A.H(v,B.u,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aE,A.h(f,x,x,x,x,B.J,B.a4,x)],w))
return A.bD(B.aq,A.a([new A.N(B.j3,A.c7(A.w(v,B.u,B.h,B.j),x,x),x),D.bQj],w),B.x,B.ax,x)},
cLE(d,e){var x,w,v=null,u=A.aO(d,B.dt,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.Z)
w.push(e[x])
B.e.n(s,w)}return A.bI(!0,new A.e9(new A.aU(0,1/0,0,u.a.b*0.9),A.dX(A.w(s,B.C,B.h,B.j),B.x,v,B.ap,v,B.aw),v),v,B.a0,!1)},
add:function add(d){this.a=d},
d9b(d){var x,w,v,u
for(x=new A.cf(d),w=y.E,x=new A.ab(x,x.gA(0),w.i("ab<W.E>")),w=w.i("W.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bEs[B.k.aE(v,5)]},
d0L(d,e,f,g,h,i,j){return new C.apj(d,i,f,e,g,j,h,null)},
zQ:function zQ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
apj:function apj(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b1y:function b1y(d,e){this.a=d
this.b=e},
b1z:function b1z(d,e){this.a=d
this.b=e},
b1B:function b1B(){},
b1A:function b1A(d){this.a=d},
b1x:function b1x(d,e){this.a=d
this.b=e},
RY:function RY(d,e){this.c=d
this.a=e},
KT:function KT(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
afC:function afC(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
caZ:function caZ(d,e){this.a=d
this.b=e},
bq1:function bq1(d,e){this.a=d
this.b=e},
b_n:function b_n(){},
b_o:function b_o(){},
amT:function amT(){},
J_:function J_(){},
b2d:function b2d(d,e){this.a=d
this.b=e},
adc:function adc(){},
dcX(d,e,f,g,h,i,j,k){return new C.a6d(A.dSq(C.dT9(),i,j),d,g,h,e,A.aml(e),f,i.i("@<0>").ba(j).ba(k).i("a6d<1,2,3>"))},
blk(d,e,f,g,h,i,j,k,l,m){return new A.y7(d,h,f,j,k,g,e,i,l.i("@<0>").ba(m).i("y7<1,2>"))},
a6d:function a6d(d,e,f,g,h,i,j,k){var _=this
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
G=c[393]
H=c[186]
I=c[255]
K=c[158]
E=c[227]
L=c[176]
M=c[175]
N=c[264]
O=c[251]
P=c[159]
Q=c[437]
C=a.updateHolder(c[121],C)
D=c[220]
R=c[389]
S=c[404]
F=c[218]
T=c[409]
C.IV.prototype={
gaq(d){return this.c}}
C.Ox.prototype={
t(d){var x=null,w=A.a5(18),v=A.a5(18)
return A.fy(!1,w,!0,new A.N(B.hk,A.w(A.a([A.x(x,A.b2(this.c,$.aH,x,x,26),B.q,x,x,new A.R(B.ai,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aB,A.h(this.d,x,x,x,x,B.ia,x,x)],y.p),B.u,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bLs(this,d),x,x,x,x,x,x,x)}}
C.a_c.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bxL[x]
v=new A.b3(14,14)
s.push(A.fy(!1,new A.cr(v,v,v,v),!0,new A.N(B.o2,A.atO(w,B.jI,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cCZ(d,w),u,u,u,u,u,u,u))}return new A.N(D.ate,A.w(A.a([D.c9U,B.V,A.Tt(1,s,4,8,8,u,B.e8,!0)],t),B.G,B.h,B.I),u)}}
C.Pa.prototype={
P(){return new C.aeM(new A.aJ(B.at,$.ac()),D.iy)}}
C.aeM.prototype={
af(){this.ar()
this.Iv("")},
m(){var x=this.d
x.a0$=$.ac()
x.X$=0
this.a8()},
Iv(d){return this.biV(d)},
biV(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$Iv=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c0J(s))
v=3
m=B.f.B(d)
l=m.length===0
r=l?"trending":"search"
k=A.o(r)
q=A.G(y.N,y.z)
J.b4(q,"api_key","hesiTgROn0yX7ND3qxoBYcYGpMAouZKa")
J.b4(q,"limit","24")
J.b4(q,"rating","pg")
l=!l
if(l)J.b4(q,"q",m)
if(l)J.b4(q,"lang","pt")
p=A.akt("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aX8(p,null),$async$Iv)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bm.iI(0,A.jj(A.jg(q.e)).bL(0,q.w),null)),"data"))
s.p(new C.c0K(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c0L(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c0M(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Iv,w)},
t(d){var x=this,w=null,v=A.aO(d,w,y.w).w,u=A.cu(w,B.a8,!1,w,!0,B.x,w,A.cy(),x.d,w,w,w,w,w,2,D.aFV,B.a2,!0,w,!0,w,!1,w,B.aF,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaVf(),w,!1,w,w,!1,w,!0,w,B.ap,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.ay,w,B.b8,w,B.tn,w,w),t=x.r
if(t!=null)t=A.c7(A.h(t,w,w,w,w,B.n3,B.a4,w),w,w)
else t=x.f?D.bZD:M.bbt(D.c_0,new C.c0O(x),x.e.length,w,w,!1)
return A.aA(new A.N(D.atc,A.w(A.a([u,B.ae,A.X(t,1),B.aB,D.adK],y.p),B.G,B.h,B.j),w),v.a.b*0.62,w)}}
C.RX.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aO(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b_(s.c,"asset:"))return A.atO(B.f.bC(s.c,6),B.jI,120,120)
if(p==="image"||p==="gif")return A.d_(r,A.hV(A.a5(16),new A.e9(new A.aU(0,q,0,320),A.hD(s.c,new C.b1t(q),B.bh,r,new C.b1u(q),r,r),r)),B.a2,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b1v(s,d),r,r,r,r,r,r,!1,B.b_)
p=A.a5(16)
x=s.f
w=x?$.aH:B.ai
v=A.a5(16)
u=A.b2(Q.Pl,x?B.t:$.aH,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.h(t,2,B.N,r,r,A.aM(r,r,x?B.t:B.y,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fy(!1,p,!0,A.x(r,A.H(A.a([u,B.ad,new A.cV(1,B.aZ,t,r),B.be,A.b2(B.vN,x?B.t:B.a_,r,r,18)],y.p),B.u,B.h,B.I,0,r),B.q,r,new A.aU(0,q,0,1/0),new A.R(w,r,r,v,r,r,B.z),r,r,r,D.asK,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b1w(s),r,r,r,r,r,r,r)},
gaq(d){return this.e}}
C.w8.prototype={
cT(){var x=this,w=y.T,v=A.eT(x).F(A.cG($.bb(),new C.bGj(),y.D,w),w)
A.eT(x).Or(new C.bGk(x))
if(v==null)return B.a8
w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.MC(0,"typing:"+x.x,B.yP).bAw(new C.bGl(x,v),"typing")
w.Qk(0)
x.y=w
x.Q=A.q4(B.hR,new C.bGm(x))
return B.a8},
ali(){var x,w=this,v=w.z
v.e8(v,new C.bGg(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c5(v,v.r,v.e,A.v(v).i("c5<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aS(w.ga2(0))||!B.e.dY(x,J.dtX(w.ga2(0))))w.sa2(0,x)},
adF(d){var x,w=this,v=w.y,u=A.eT(w).a_(0,$.bb(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.cb(w.as).a<2e6)return
w.as=x
v.afj(0,"typing",A.S(["id",t,"name",d],y.N,y.z),B.Hr).cK(new C.bGp(),new C.bGq(),y.H)},
d_(d){var x=this.y,w=A.eT(this).a_(0,$.bb(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.jl(0,0),0,!1)
x.afj(0,"typing",A.S(["id",v,"stop",!0],y.N,y.z),B.Hr).cK(new C.bGn(),new C.bGo(),y.H)}}
C.Bu.prototype={}
C.apk.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cc(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.cV(1,B.aZ,A.h(s.c,1,B.N,r,r,B.a3,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.d7,D.PT],x))
w=A.a([A.H(w,B.u,B.h,B.j,0,r)],x)
v=s.y
if(v!=null){u=A.a5(999)
w.push(new A.N(B.qF,A.x(r,A.h(v,1,r,r,r,B.jw,r,r),B.q,r,r,new A.R(B.dQ,r,r,u,r,r,B.z),r,r,r,B.Dp,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.h(v,1,B.N,r,r,A.aM(r,r,B.a_,r,r,r,r,r,r,r,r,13,r,r,B.b7,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.H(A.a([q,B.a7,A.X(A.w(w,B.G,B.h,B.I),1)],x),B.u,B.h,B.j,0,r)
q=A.a([new A.f_(0,B.cR,B.y.ck(0.06),B.a23,14)],y.V)
w=A.aO(d,B.aW,y.w).w
v=new C.b1I().$3(B.qW,"Voltar",new C.b1F(d))
u=s.r
v=A.a([v,B.a7,A.X(u==null?t:A.aB(t,u,r),1)],x)
B.e.n(v,A.a([B.a7,A.KQ(A.x(B.H,S.PO,B.q,r,r,r,r,44,r,r,r,r,44),r,new C.b1G(s),new C.b1H(s),r,D.bQg,"Mais op\xe7\xf5es",y.N)],x))
return A.x(r,A.w(A.a([A.H(v,B.u,B.h,B.j,0,r)],x),B.C,B.h,B.I),B.q,r,r,new A.R(B.t,r,r,B.u8,q,r,B.z),r,r,r,new A.Y(20,w.r.b+20,20,14),r,r,r)},
gaq(d){return this.c}}
C.add.prototype={
t(d){return B.a6}}
C.zQ.prototype={
t(d){var x=null,w=A.aO(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.N(E.NM,A.h(v,x,x,x,x,A.aM(x,x,C.d9b(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.h(this.c,x,x,x,x,A.aM(x,x,s?B.t:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bn,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.e9(new A.aU(0,w.a.a*0.78,0,1/0),A.x(x,A.w(o,B.G,B.h,B.I),B.q,x,x,new A.R(r,x,x,new A.cr(F.yH,F.yH,new A.b3(q,q),new A.b3(p,p)),x,x,B.z),x,x,x,new A.Y(14,t,14,10),x,x,x),x)}}
C.apj.prototype={
aj3(d){if(!P.H5(this.c.a.a)){d.O(y.q).f.a3(D.c_Z)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.aB(A.x(B.H,I.vW,B.q,t,t,B.fq,t,44,t,t,t,t,44),u.e,t),B.ad],s))
x=A.a5(24)
w=A.aX(B.y,1.5)
r.push(A.X(A.x(B.bj,A.cu(t,B.a8,!1,t,!0,B.x,t,A.cy(),u.c,t,t,t,t,t,2,A.jo(t,B.aJ,t,B.a0,t,t,t,t,!0,B.aJ,t,t,t,t,t,t,!1,t,t,t,t,B.aJ,t,t,t,t,t,t,t,t,B.lv,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a2,!0,t,!0,t,!1,t,B.aF,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b1y(u,d),t,!1,t,t,!1,t,!0,t,B.ap,t,t,t,t,t,t,t,t,t,t,t,B.dJ,!0,B.ay,t,B.b8,t,B.aal,t,t),B.q,t,t,new A.R(B.t,t,w,x,t,t,B.z),t,48,t,B.ce,t,t,t),1))
r.push(B.ad)
r.push(A.bs(t,!0,t,A.aB(A.x(B.H,D.aEp,B.q,t,t,B.fq,t,44,t,t,t,t,44),new C.b1z(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a9,t))
v=A.H(r,B.u,B.h,B.j,0,t)
r=A.a([new A.f_(0,B.cR,B.y.ck(0.12),B.la,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aA(A.L8(B.x,new C.b1A(u),w,t,B.ii,B.bJ,new C.b1B()),34,t),B.ae],s))
x.push(v)
return A.x(t,A.bI(!0,new A.N(B.fP,A.w(x,B.C,B.h,B.I),t),t,D.asb,!1),B.q,t,t,new A.R(B.t,t,t,B.pU,r,t,B.z),t,t,t,t,t,t,t)}}
C.RY.prototype={
t(d){var x=null,w=this.c
return A.anY(B.fm,w==null?D.bZ_:new A.N(D.atg,A.c7(A.h(w,x,x,x,x,B.kn,x,x),x,x),x),B.c6,B.aS)}}
C.KT.prototype={
P(){return new C.afC()}}
C.afC.prototype={
af(){var x,w=this
w.ar()
x=w.a
w.e=x.d
x.c.am(0,w.ga25())},
bk(d){var x,w,v=this
v.bD(d)
x=d.c
if(x!==v.a.c){w=v.ga25()
x.a1(0,w)
v.a.c.am(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.a1(0,this.ga25())
this.a8()},
aVi(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbA(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.caZ(w,x))},
b80(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aO(x,null,y.w).w
w=this.a
if(x.ax)w.c.fW(0)
else w.c.hQ(0,B.et,T.D1)},
t(d){var x,w,v,u=this,t=null,s=B.k.ad(u.a.d-u.e,0,99),r=y.p,q=A.a([A.iJ(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.x(B.H,D.aEj,B.q,t,t,D.agI,t,44,t,t,t,t,44)],r)
if(x){x=A.a5(10)
v=A.aX(B.y,2)
r.push(A.c8(t,A.x(B.H,A.h(""+s,t,t,t,t,B.ia,t,t),B.q,t,B.lR,new A.R(B.t,t,v,x,t,t,B.z),t,20,t,O.Dm,t,t,t),t,t,t,-6,-6,t))}q.push(A.c8(16,A.bs(t,!0,t,A.aB(A.bD(B.aq,r,B.q,B.ax,t),u.gb8_(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a9,t),t,t,t,20,t,t))}return A.bD(B.aq,q,B.x,B.ax,t)}}
C.bq1.prototype={
J(){return"PopupMenuPosition."+this.b}}
C.b_n.prototype={
$1(d){return A.lW(d,null,!0,null,null,y.S,y.z)},
gXT(d){return D.ahy},
azu(d,e,f,g,h){return this.gXT(this).$3$1(e,f,g,h)}}
C.b_o.prototype={
$3$1(d,e,f,g){return C.dcX(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.amT.prototype={}
C.J_.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b2d(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.adc.prototype={}
C.a6d.prototype={}
var z=a.updateTypes(["~()","a_c(K)","Pa(K)","E<~>(c)","t<c>()","w8(c)","y7<0^,1^>(0^(){$allTransitiveDependencies!z<hd>?,argument!O?,dependencies!z<hd>?,from!kU?,isAutoDispose!C,name!c?,retry!bp?(u,O)?})<fg<1^>,O?>"])
C.cT7.prototype={
$1(d){var x=null,w=y.p
return new A.N(D.atO,A.w(A.a([A.H(A.a([new C.Ox(B.hY,"Foto","photo",x),new C.Ox(D.aCM,"Ficheiro","file",x),new C.Ox(N.k1,"Sticker","sticker",x),new C.Ox(D.aCF,"GIF","gif",x)],w),B.u,B.a1e,B.j,0,x)],w),B.u,B.h,B.I),x)},
$S:62}
C.cT8.prototype={
$1(d){return D.crM},
$S:z+1}
C.cT9.prototype={
$1(d){return D.cp1},
$S:z+2}
C.bLs.prototype={
$0(){return A.ao(this.b,!1).ap(this.a.e)},
$S:0}
C.cCZ.prototype={
$0(){return A.ao(this.a,!1).ap(this.b)},
$S:0}
C.c0J.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c0K.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bg(this.b,y.P),v=A.v(w),w=new A.ab(w,w.gA(w),v.i("ab<W.E>")),u=y.f,v=v.i("W.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bc(s,new A.T(A.a_(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.a_(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c0L.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c0M.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c0O.prototype={
$2(d,e){var x=null,w=this.a
return A.fy(!1,x,!0,A.hV(A.a5(10),A.hD(w.e[e].a,x,B.bh,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c0N(w,d,e),x,x,x,x,x,x,x)},
$S:1358}
C.c0N.prototype={
$0(){return A.ao(this.b,!1).ap(this.a.e[this.c].b)},
$S:0}
C.b1v.prototype={
$0(){var x=y.H
return A.ao(this.b,!1).f9(A.tB(new C.b1s(this.a),null,x),x)},
$S:0}
C.b1s.prototype={
$1(d){var x=null
return A.kB(A.d0u(B.as,x,B.t,x),B.as,A.c7(H.d1K(B.a0,A.kX(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1359}
C.b1u.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1360}
C.b1t.prototype={
$3(d,e,f){var x=null
return A.x(x,D.aEz,B.q,B.ai,x,x,x,120,x,x,x,x,this.a)},
$S:49}
C.b1w.prototype={
$0(){return A.rN(A.ds(this.a.c,0,null),B.l0,null)},
$S:0}
C.bGj.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bGk.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aM(0)
x=w.y
w.y=null
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yh(x).cK(new C.bGh(),new C.bGi(),y.H)}},
$S:0}
C.bGh.prototype={
$1(d){},
$S:122}
C.bGi.prototype={
$1(d){},
$S:14}
C.bGl.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.e1(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.y(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.y(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.p(t.h(0,"stop"),!0))w.M(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.T(v,new A.aa(Date.now(),0,!1).di(5e6)))}u.ali()},
$S:234}
C.bGm.prototype={
$1(d){return this.a.ali()},
$S:50}
C.bGg.prototype={
$2(d,e){return e.b.eu(this.a)},
$S:1361}
C.bGp.prototype={
$1(d){},
$S:268}
C.bGq.prototype={
$1(d){},
$S:14}
C.bGn.prototype={
$1(d){},
$S:268}
C.bGo.prototype={
$1(d){},
$S:14}
C.cZO.prototype={
$1(d){return B.e.gI(d.split(" "))},
$S:21}
C.cZ7.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.h(t.length===0?"Anexo":t,2,B.N,r,r,B.Ja,r,r)
s=u.d
s=s==null?r:A.h(s,r,r,r,r,r,r,r)
p.push(A.jO(!1,B.a0,r,r,!0,r,r,r,!0,r,D.aEi,r,r,r,r,new C.cZ6(d,u),!1,r,r,r,r,r,s,r,t,r,E.PK,r))}return A.bI(!0,new A.N(D.atf,A.w(A.a([D.ccD,B.an,D.cdH,B.M,new A.cV(1,B.aZ,A.d7(p,r,r,r,!1,!0),r)],q),B.G,B.h,B.I),r),r,B.a0,!0)},
$S:30}
C.cZ6.prototype={
$0(){return A.ao(this.a,!1).ap(this.b)},
$S:0}
C.b1I.prototype={
$3(d,e,f){var x=null
return A.m7(A.aB(A.x(B.H,d,B.q,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1362}
C.b1F.prototype={
$0(){return A.hQ(this.a,!1)},
$S:0}
C.b1H.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b1G.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u].a
r.push(A.bq0(A.h(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bQ8)
return r},
$S:68}
C.b1y.prototype={
$1(d){return this.a.aj3(this.b)},
$S:3}
C.b1z.prototype={
$0(){return this.a.aj3(this.b)},
$S:0}
C.b1B.prototype={
$2(d,e){return B.ad},
$S:89}
C.b1A.prototype={
$2(d,e){var x=null,w=this.a,v=A.a5(17),u=A.aX(B.y,1.5)
return A.aB(A.x(B.H,A.h(w.w[e],x,x,x,x,B.dD,x,x),B.q,x,x,new A.R(B.t,x,u,v,x,x,B.z),x,34,x,B.cm,x,x,x),new C.b1x(w,e),x)},
$S:200}
C.b1x.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.caZ.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b2d.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("J_.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.aeM.prototype,"gaVf","Iv",3)
w(C,"dU8","dGq",5)
v(C.w8.prototype,"gi9","cT",4)
var t
v(t=C.afC.prototype,"ga25","aVi",0)
v(t,"gb8_","b80",0)
u(C,"dT9",1,function(){return{$allTransitiveDependencies:B.cJ,argument:B.cJ,dependencies:B.cJ,from:B.cJ,isAutoDispose:B.cJ,name:B.cJ,retry:B.cJ}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["blk",function(d,e,f,g,h,i,j,k){return C.blk(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.blk(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.blk(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.O,[C.IV,C.Bu,C.b_n,C.b_o,C.amT])
w(A.by,[C.cT7,C.cT8,C.cT9,C.b1s,C.b1u,C.b1t,C.bGj,C.bGh,C.bGi,C.bGl,C.bGm,C.bGp,C.bGq,C.bGn,C.bGo,C.cZO,C.cZ7,C.b1I,C.b1H,C.b1G,C.b1y])
w(A.F,[C.Ox,C.a_c,C.RX,C.apk,C.add,C.zQ,C.apj,C.RY])
w(A.bR,[C.bLs,C.cCZ,C.c0J,C.c0K,C.c0L,C.c0M,C.c0N,C.b1v,C.b1w,C.bGk,C.cZ6,C.b1F,C.b1z,C.b1x,C.caZ,C.b2d])
w(A.I,[C.Pa,C.KT])
w(A.Z,[C.aeM,C.afC])
w(A.cz,[C.c0O,C.bGg,C.b1B,C.b1A])
v(C.w8,A.fg)
v(C.bq1,A.fn)
v(C.adc,A.kU)
v(C.J_,C.adc)
v(C.a6d,C.J_)
x(C.adc,C.amT)})()
A.bB(b.typeUniverse,JSON.parse('{"a_c":{"F":[],"e":[],"f":[]},"Pa":{"I":[],"e":[],"f":[]},"Ox":{"F":[],"e":[],"f":[]},"aeM":{"Z":["Pa"]},"RX":{"F":[],"e":[],"f":[]},"w8":{"fg":["t<c>"]},"apk":{"F":[],"e":[],"f":[]},"add":{"F":[],"e":[],"f":[]},"KT":{"I":[],"e":[],"f":[]},"zQ":{"F":[],"e":[],"f":[]},"apj":{"F":[],"e":[],"f":[]},"RY":{"F":[],"e":[],"f":[]},"afC":{"Z":["KT"]},"J_":{"kU":[],"hd":[],"Ht":[],"lZ":[]},"a6d":{"J_":["1","2","2","3","2","y7<1,2>"],"kU":[],"hd":[],"Ht":[],"lZ":[],"J_.0":"1"}}'))
A.akk(b.typeUniverse,JSON.parse('{"amT":5,"adc":6}'))
var y=(function rtii(){var x=A.B
return{D:x("cD"),E:x("cf"),V:x("r<f_>"),X:x("r<pN<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dI"),S:x("fg<@>"),F:x("+(c,aa)"),C:x("Bu"),N:x("c"),q:x("dh"),z:x("@"),r:x("u"),B:x("IV?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cdc=new A.D("Powered by GIPHY",null,G.J8,null,null,null,null,null,null,null)
D.adK=new A.dj(B.ea,null,null,D.cdc,null)
D.agI=new A.R(B.y,null,null,null,B.jc,null,B.ar)
D.Lg=new C.b_n()
D.ahy=new C.b_o()
D.asb=new A.Y(0,0,0,24)
D.asK=new A.Y(12,10,14,10)
D.atc=new A.Y(16,16,16,12)
D.ate=new A.Y(16,16,16,24)
D.atf=new A.Y(16,16,16,8)
D.atg=new A.Y(16,2,16,8)
D.atO=new A.Y(20,18,20,24)
D.auT=new A.Y(8,12,8,12)
D.aCF=new A.b5(57404,"HeroiconsSolid",null,!1)
D.aCM=new A.b5(57436,"HeroiconsSolid",null,!1)
D.aEi=new A.b0(B.ev,null,B.a_,null,null,null)
D.aCv=new A.b5(57347,"HeroiconsSolid",null,!1)
D.aEj=new A.b0(D.aCv,20,B.t,null,null,null)
D.aEp=new A.b0(B.mn,20,B.t,null,null,null)
D.aEz=new A.b0(B.hY,null,B.a_,null,null,null)
D.PT=new A.b0(B.hW,18,B.S,null,"Verificado",null)
D.aDi=new A.b0(B.vS,null,null,null,null,null)
D.aFV=new A.dB(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aDi,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bxL=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bA9=x([],A.B("r<dgG>"))
D.bAd=x([],A.B("r<+(c,~())>"))
D.iy=x([],y.L)
D.an0=new A.a2(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.E)
D.anO=new A.a2(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.E)
D.aoL=new A.a2(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.E)
D.anr=new A.a2(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.E)
D.bEs=x([D.an0,B.dS,D.anO,D.aoL,D.anr],A.B("r<a2>"))
D.bQ8=new A.jR("report",!0,R.abw,null,A.B("jR<c>"))
D.bQg=new C.bq1(1,"under")
D.co6=new C.add(null)
D.bQj=new A.ez(null,0,0,null,null,null,D.co6,null)
D.bZ_=new A.bK(1/0,null,null,null)
D.bZD=new L.BL(12,3,null)
D.c_0=new A.BO(3,6,6,1,null)
D.ccU=new A.D("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.c_Z=new A.bL(D.ccU,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.ceE=new A.D("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.c03=new A.bL(D.ceE,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.cbD=new A.D("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.c0s=new A.bL(D.cbD,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.c9U=new A.D("Stickers",null,B.a3,null,null,null,null,null,null,null)
D.ccD=new A.D("Que mensagem queres denunciar?",null,B.h4,null,null,null,null,null,null,null)
D.cdH=new A.D("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.J,null,null,null,null,null,null,null)
D.cp1=new C.Pa(null)
D.crM=new C.a_c(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e7j","Dc",()=>D.Lg.azu(0,C.dU8(),A.B("w8"),A.B("t<c>"),y.N))})()};
(a=>{a["jE5Xhlmxc/UNpHbcrntF7IkW6/E="]=a.current})($__dart_deferred_initializers__);