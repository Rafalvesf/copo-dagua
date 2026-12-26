((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,Q,C={
dOs(){var x,w=$.Ik(),v=J.nR(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aP(B.k.hJ(w.oj(256),16),2,"0")
return B.e.hm(v)},
aWF(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aWF=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.Q()
q=r.b
q===$&&A.b()
q=q.gbr().e.a
u=(q==null?null:q.r).a
t=B.f.u(e,".")?B.e.ga6(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dOs()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.S("chat-attachments")
x=3
return A.d(q.yu(s,d,new A.pu("3600",!1,f)),$async$aWF)
case 3:r=r.b.ay
r===$&&A.b()
v=r.S("chat-attachments").yL(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aWF,w)},
djS(d){var x,w=B.e.ga6(d.split(".")).toLowerCase()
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
rP(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$rP=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bN(null,new C.cT6(),!1,d,!0,!1,null,l),$async$rP)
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
return A.d(new A.mk().aCI(85,2048,B.fx),$async$rP)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.jN(),$async$rP)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fj(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aWF(t,s,C.djS(s)),$async$rP)
case 12:v=new j.IV(f,r,s)
x=1
break
case 7:x=13
return A.d($.doA().ya(D.bAC,null,null),$async$rP)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.jN(),$async$rP)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a3(D.c0F)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.bS(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbvB(p))
if(B.f.fj(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aWF(t,l,C.djS(l)),$async$rP)
case 15:v=new j.IV(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bN(null,new C.cT7(),!1,d,!0,!1,null,l),$async$rP)
case 16:n=f
v=n==null?null:new C.IV("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bN(null,new C.cT8(),!1,d,!0,!0,null,l),$async$rP)
case 17:m=f
v=m==null?null:new C.IV(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rP,w)},
IV:function IV(d,e,f){this.a=d
this.b=e
this.c=f},
cT6:function cT6(){},
cT7:function cT7(){},
cT8:function cT8(){},
Oy:function Oy(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bLs:function bLs(d,e){this.a=d
this.b=e},
a_c:function a_c(d){this.a=d},
cCY:function cCY(d,e){this.a=d
this.b=e},
Pb:function Pb(d){this.a=d},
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
RZ:function RZ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b1w:function b1w(d,e){this.a=d
this.b=e},
b1t:function b1t(d){this.a=d},
b1v:function b1v(d){this.a=d},
b1u:function b1u(d){this.a=d},
b1x:function b1x(d){this.a=d},
dGq(d){return new C.w9(d,A.G(y.N,y.F),new A.aa(A.jj(0,0),0,!1))},
d6m(d){var x,w=J.a7(d)
if(w.gY(d))return null
x=w.ds(d,new C.cZO(),y.N).bz(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
w9:function w9(d,e,f){var _=this
_.x=d
_.y=null
_.z=e
_.Q=null
_.as=f
_.b=null},
bGi:function bGi(){},
bGj:function bGj(d){this.a=d},
bGg:function bGg(){},
bGh:function bGh(){},
bGk:function bGk(d,e){this.a=d
this.b=e},
bGl:function bGl(d){this.a=d},
bGf:function bGf(d){this.a=d},
bGo:function bGo(){},
bGp:function bGp(){},
bGm:function bGm(){},
bGn:function bGn(){},
cZO:function cZO(){},
a0i(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a0i=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a3(D.c13)
x=1
break}x=3
return A.d(A.bN(null,new C.cZ7(A.cI(h,0,A.d8(12,"count",y.r),A.a8(h).c).bz(0)),!1,d,!0,!0,null,y.C),$async$a0i)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.wF(d,e,f,u.c,u.d,g,t),$async$a0i)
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
b1J:function b1J(){},
b1G:function b1G(d){this.a=d},
b1I:function b1I(d){this.a=d},
b1H:function b1H(d){this.a=d},
cLW(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.af)
v=new A.b3(16,16)
u=d[x]
w.push(new A.bu(1,B.ak,A.x(t,A.w(A.a([A.h(u.a,1,B.N,t,t,B.bZ,t,t),B.aE,A.h(u.b,t,t,t,t,B.bu,B.a4,t)],s),B.u,B.h,B.j),B.q,t,t,new A.R(B.ai,t,t,new A.cr(v,v,v,v),t,t,B.z),t,t,t,D.avg,t,t,t),t))
B.e.n(r,w)}return A.H(r,B.u,B.h,B.j,0,t)},
alY(d,e,f){var x,w=null
if(f){x=A.hc(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.ag,B.b9,w,w,B.d_,w)
x=new A.ap(A.hn(A.h(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.cc(B.S,w,w,B.t,w,w,B.ag,w,w,B.d_)
x=new A.ap(A.bG(A.h(d,w,w,w,w,w,w,w),e,x),w)}return A.aC(x,52,w)},
d5k(d,e,f,g){var x=null,w=y.p,v=A.a([new A.cV(1,B.aY,A.h(d,x,x,x,x,B.bZ,B.a4,x),x)],w)
if(g)B.e.n(v,A.a([B.d6,D.PS],w))
v=A.a([new A.cd(d,76,e,!1,!0,x),B.aB,A.H(v,B.u,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aE,A.h(f,x,x,x,x,B.J,B.a4,x)],w))
return A.bH(B.as,A.a([new A.N(B.j2,A.c7(A.w(v,B.u,B.h,B.j),x,x),x),D.bQP],w),B.x,B.az,x)},
cLD(d,e){var x,w,v=null,u=A.aP(d,B.dv,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.Z)
w.push(e[x])
B.e.n(s,w)}return A.bI(!0,new A.e9(new A.aU(0,1/0,0,u.a.b*0.9),A.dW(A.w(s,B.D,B.h,B.j),B.x,v,B.ap,v,B.aw),v),v,B.a0,!1)},
add:function add(d){this.a=d},
d9d(d){var x,w,v,u
for(x=new A.cg(d),w=y.E,x=new A.ab(x,x.gA(0),w.i("ab<W.E>")),w=w.i("W.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bEV[B.k.aE(v,5)]},
d0L(d,e,f,g,h,i,j){return new C.apj(d,i,f,e,g,j,h,null)},
zR:function zR(d,e,f,g){var _=this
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
b1z:function b1z(d,e){this.a=d
this.b=e},
b1A:function b1A(d,e){this.a=d
this.b=e},
b1C:function b1C(){},
b1B:function b1B(d){this.a=d},
b1y:function b1y(d,e){this.a=d
this.b=e},
S_:function S_(d,e){this.c=d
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
caQ:function caQ(d,e){this.a=d
this.b=e},
bq2:function bq2(d,e){this.a=d
this.b=e},
b_o:function b_o(){},
b_p:function b_p(){},
amU:function amU(){},
J_:function J_(){},
b2e:function b2e(d,e){this.a=d
this.b=e},
adc:function adc(){},
dcZ(d,e,f,g,h,i,j,k){return new C.a6d(A.dSp(C.dT9(),i,j),d,g,h,e,A.amn(e),f,i.i("@<0>").ba(j).ba(k).i("a6d<1,2,3>"))},
bll(d,e,f,g,h,i,j,k,l,m){return new A.y7(d,h,f,j,k,g,e,i,l.i("@<0>").ba(m).i("y7<1,2>"))},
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
G=c[391]
H=c[187]
I=c[256]
K=c[159]
E=c[228]
L=c[177]
M=c[176]
N=c[265]
O=c[252]
P=c[160]
Q=c[436]
C=a.updateHolder(c[123],C)
D=c[221]
R=c[387]
S=c[402]
F=c[219]
T=c[408]
C.IV.prototype={
gaq(d){return this.c}}
C.Oy.prototype={
t(d){var x=null,w=A.a5(18),v=A.a5(18)
return A.fy(!1,w,!0,new A.N(B.hk,A.w(A.a([A.x(x,A.b2(this.c,$.aG,x,x,26),B.q,x,x,new A.R(B.ai,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aB,A.h(this.d,x,x,x,x,B.ib,x,x)],y.p),B.u,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bLs(this,d),x,x,x,x,x,x,x)}}
C.a_c.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.byd[x]
v=new A.b3(14,14)
s.push(A.fy(!1,new A.cr(v,v,v,v),!0,new A.N(B.m9,A.atO(w,B.jI,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cCY(d,w),u,u,u,u,u,u,u))}return new A.N(D.atB,A.w(A.a([D.cat,B.V,A.Tv(1,s,4,8,8,u,B.e9,!0)],t),B.G,B.h,B.I),u)}}
C.Pb.prototype={
P(){return new C.aeM(new A.aJ(B.au,$.ac()),D.iA)}}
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
p=A.akv("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aX8(p,null),$async$Iv)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bl.iI(0,A.jh(A.je(q.e)).bL(0,q.w),null)),"data"))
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
t(d){var x=this,w=null,v=A.aP(d,w,y.w).w,u=A.cu(w,B.a9,!1,w,!0,B.x,w,A.cy(),x.d,w,w,w,w,w,2,D.aGn,B.a2,!0,w,!0,w,!1,w,B.aF,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaVf(),w,!1,w,w,!1,w,!0,w,B.ap,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.ax,w,B.b8,w,B.tn,w,w),t=x.r
if(t!=null)t=A.c7(A.h(t,w,w,w,w,B.n6,B.a4,w),w,w)
else t=x.f?D.c_e:M.bbu(D.c_C,new C.c0O(x),x.e.length,w,w,!1)
return A.aC(new A.N(D.atz,A.w(A.a([u,B.ae,A.X(t,1),B.aB,D.adO],y.p),B.G,B.h,B.j),w),v.a.b*0.62,w)}}
C.RZ.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aP(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b_(s.c,"asset:"))return A.atO(B.f.bC(s.c,6),B.jI,120,120)
if(p==="image"||p==="gif")return A.d0(r,A.i9(A.a5(16),new A.e9(new A.aU(0,q,0,320),A.hD(s.c,new C.b1u(q),B.bj,r,new C.b1v(q),r,r),r)),B.a2,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b1w(s,d),r,r,r,r,r,r,!1,B.aZ)
p=A.a5(16)
x=s.f
w=x?$.aG:B.ai
v=A.a5(16)
u=A.b2(Q.Pj,x?B.t:$.aG,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.h(t,2,B.N,r,r,A.aM(r,r,x?B.t:B.y,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fy(!1,p,!0,A.x(r,A.H(A.a([u,B.ab,new A.cV(1,B.aY,t,r),B.bc,A.b2(B.vL,x?B.t:B.a_,r,r,18)],y.p),B.u,B.h,B.I,0,r),B.q,r,new A.aU(0,q,0,1/0),new A.R(w,r,r,v,r,r,B.z),r,r,r,D.at6,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b1x(s),r,r,r,r,r,r,r)},
gaq(d){return this.e}}
C.w9.prototype={
cT(){var x=this,w=y.T,v=A.eT(x).F(A.cG($.bc(),new C.bGi(),y.D,w),w)
A.eT(x).Or(new C.bGj(x))
if(v==null)return B.a9
w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.MC(0,"typing:"+x.x,B.yM).bAw(new C.bGk(x,v),"typing")
w.Qk(0)
x.y=w
x.Q=A.q6(B.hR,new C.bGl(x))
return B.a9},
ali(){var x,w=this,v=w.z
v.e8(v,new C.bGf(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c5(v,v.r,v.e,A.v(v).i("c5<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aR(w.ga2(0))||!B.e.dY(x,J.dtX(w.ga2(0))))w.sa2(0,x)},
adF(d){var x,w=this,v=w.y,u=A.eT(w).a_(0,$.bc(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.c4(w.as).a<2e6)return
w.as=x
v.afj(0,"typing",A.S(["id",t,"name",d],y.N,y.z),B.Hm).cJ(new C.bGo(),new C.bGp(),y.H)},
d_(d){var x=this.y,w=A.eT(this).a_(0,$.bc(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.jj(0,0),0,!1)
x.afj(0,"typing",A.S(["id",v,"stop",!0],y.N,y.z),B.Hm).cJ(new C.bGm(),new C.bGn(),y.H)}}
C.Bu.prototype={}
C.apk.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cd(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.cV(1,B.aY,A.h(s.c,1,B.N,r,r,B.a3,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.d6,D.PS],x))
w=A.a([A.H(w,B.u,B.h,B.j,0,r)],x)
v=s.y
if(v!=null){u=A.a5(999)
w.push(new A.N(B.qD,A.x(r,A.h(v,1,r,r,r,B.jv,r,r),B.q,r,r,new A.R(B.dQ,r,r,u,r,r,B.z),r,r,r,B.Dl,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.h(v,1,B.N,r,r,A.aM(r,r,B.a_,r,r,r,r,r,r,r,r,13,r,r,B.b7,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.H(A.a([q,B.a7,A.X(A.w(w,B.G,B.h,B.I),1)],x),B.u,B.h,B.j,0,r)
q=A.a([new A.f_(0,B.cR,B.y.ck(0.06),B.a23,14)],y.V)
w=A.aP(d,B.b1,y.w).w
v=new C.b1J().$3(B.qU,"Voltar",new C.b1G(d))
u=s.r
v=A.a([v,B.a7,A.X(u==null?t:A.aA(t,u,r),1)],x)
B.e.n(v,A.a([B.a7,A.KQ(A.x(B.H,S.PN,B.q,r,r,r,r,44,r,r,r,r,44),r,new C.b1H(s),new C.b1I(s),r,D.bQM,"Mais op\xe7\xf5es",y.N)],x))
return A.x(r,A.w(A.a([A.H(v,B.u,B.h,B.j,0,r)],x),B.D,B.h,B.I),B.q,r,r,new A.R(B.t,r,r,B.u7,q,r,B.z),r,r,r,new A.Y(20,w.r.b+20,20,14),r,r,r)},
gaq(d){return this.c}}
C.add.prototype={
t(d){return B.a6}}
C.zR.prototype={
t(d){var x=null,w=A.aP(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.N(E.NH,A.h(v,x,x,x,x,A.aM(x,x,C.d9d(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.h(this.c,x,x,x,x,A.aM(x,x,s?B.t:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bn,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.e9(new A.aU(0,w.a.a*0.78,0,1/0),A.x(x,A.w(o,B.G,B.h,B.I),B.q,x,x,new A.R(r,x,x,new A.cr(F.yE,F.yE,new A.b3(q,q),new A.b3(p,p)),x,x,B.z),x,x,x,new A.Y(14,t,14,10),x,x,x),x)}}
C.apj.prototype={
aj3(d){if(!P.H6(this.c.a.a)){d.O(y.q).f.a3(D.c0A)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.aA(A.x(B.H,I.vT,B.q,t,t,B.fp,t,44,t,t,t,t,44),u.e,t),B.ab],s))
x=A.a5(24)
w=A.aX(B.y,1.5)
r.push(A.X(A.x(B.bi,A.cu(t,B.a9,!1,t,!0,B.x,t,A.cy(),u.c,t,t,t,t,t,2,A.jm(t,B.aJ,t,B.a0,t,t,t,t,!0,B.aJ,t,t,t,t,t,t,!1,t,t,t,t,B.aJ,t,t,t,t,t,t,t,t,B.lw,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a2,!0,t,!0,t,!1,t,B.aF,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b1z(u,d),t,!1,t,t,!1,t,!0,t,B.ap,t,t,t,t,t,t,t,t,t,t,t,B.dJ,!0,B.ax,t,B.b8,t,B.aan,t,t),B.q,t,t,new A.R(B.t,t,w,x,t,t,B.z),t,48,t,B.cf,t,t,t),1))
r.push(B.ab)
r.push(A.bs(t,!0,t,A.aA(A.x(B.H,D.aER,B.q,t,t,B.fp,t,44,t,t,t,t,44),new C.b1A(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.aa,t))
v=A.H(r,B.u,B.h,B.j,0,t)
r=A.a([new A.f_(0,B.cR,B.y.ck(0.12),B.ld,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aC(A.L8(B.x,new C.b1B(u),w,t,B.ij,B.bK,new C.b1C()),34,t),B.ae],s))
x.push(v)
return A.x(t,A.bI(!0,new A.N(B.fO,A.w(x,B.D,B.h,B.I),t),t,D.asz,!1),B.q,t,t,new A.R(B.t,t,t,B.pT,r,t,B.z),t,t,t,t,t,t,t)}}
C.S_.prototype={
t(d){var x=null,w=this.c
return A.anY(B.fl,w==null?D.bZB:new A.N(D.atD,A.c7(A.h(w,x,x,x,x,B.kp,x,x),x,x),x),B.c6,B.aS)}}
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
if(x!==w.d)w.p(new C.caQ(w,x))},
b80(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aP(x,null,y.w).w
w=this.a
if(x.ax)w.c.fW(0)
else w.c.hQ(0,B.es,T.CY)},
t(d){var x,w,v,u=this,t=null,s=B.k.ad(u.a.d-u.e,0,99),r=y.p,q=A.a([A.iJ(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.x(B.H,D.aEL,B.q,t,t,D.agM,t,44,t,t,t,t,44)],r)
if(x){x=A.a5(10)
v=A.aX(B.y,2)
r.push(A.c9(t,A.x(B.H,A.h(""+s,t,t,t,t,B.ib,t,t),B.q,t,B.kC,new A.R(B.t,t,v,x,t,t,B.z),t,20,t,O.Di,t,t,t),t,t,t,-6,-6,t))}q.push(A.c9(16,A.bs(t,!0,t,A.aA(A.bH(B.as,r,B.q,B.az,t),u.gb8_(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.aa,t),t,t,t,20,t,t))}return A.bH(B.as,q,B.x,B.az,t)}}
C.bq2.prototype={
J(){return"PopupMenuPosition."+this.b}}
C.b_o.prototype={
$1(d){return A.lW(d,null,!0,null,null,y.S,y.z)},
gXT(d){return D.ahD},
azu(d,e,f,g,h){return this.gXT(this).$3$1(e,f,g,h)}}
C.b_p.prototype={
$3$1(d,e,f,g){return C.dcZ(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.amU.prototype={}
C.J_.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b2e(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.adc.prototype={}
C.a6d.prototype={}
var z=a.updateTypes(["~()","a_c(K)","Pb(K)","E<~>(c)","t<c>()","w9(c)","y7<0^,1^>(0^(){$allTransitiveDependencies!z<hd>?,argument!O?,dependencies!z<hd>?,from!kU?,isAutoDispose!C,name!c?,retry!bp?(u,O)?})<fg<1^>,O?>"])
C.cT6.prototype={
$1(d){var x=null,w=y.p
return new A.N(D.aub,A.w(A.a([A.H(A.a([new C.Oy(B.hY,"Foto","photo",x),new C.Oy(D.aDc,"Ficheiro","file",x),new C.Oy(N.k0,"Sticker","sticker",x),new C.Oy(D.aD5,"GIF","gif",x)],w),B.u,B.a1d,B.j,0,x)],w),B.u,B.h,B.I),x)},
$S:60}
C.cT7.prototype={
$1(d){return D.csm},
$S:z+1}
C.cT8.prototype={
$1(d){return D.cpC},
$S:z+2}
C.bLs.prototype={
$0(){return A.ao(this.b,!1).ap(this.a.e)},
$S:0}
C.cCY.prototype={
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
J.ba(s,new A.T(A.a0(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.a0(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c0L.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c0M.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c0O.prototype={
$2(d,e){var x=null,w=this.a
return A.fy(!1,x,!0,A.i9(A.a5(10),A.hD(w.e[e].a,x,B.bj,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c0N(w,d,e),x,x,x,x,x,x,x)},
$S:1358}
C.c0N.prototype={
$0(){return A.ao(this.b,!1).ap(this.a.e[this.c].b)},
$S:0}
C.b1w.prototype={
$0(){var x=y.H
return A.ao(this.b,!1).fa(A.tB(new C.b1t(this.a),null,x),x)},
$S:0}
C.b1t.prototype={
$1(d){var x=null
return A.kB(A.d0u(B.ar,x,B.t,x),B.ar,A.c7(H.d1K(B.a0,A.lT(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1359}
C.b1v.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1360}
C.b1u.prototype={
$3(d,e,f){var x=null
return A.x(x,D.aF0,B.q,B.ai,x,x,x,120,x,x,x,x,this.a)},
$S:48}
C.b1x.prototype={
$0(){return A.rO(A.ds(this.a.c,0,null),B.l3,null)},
$S:0}
C.bGi.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bGj.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aM(0)
x=w.y
w.y=null
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yh(x).cJ(new C.bGg(),new C.bGh(),y.H)}},
$S:0}
C.bGg.prototype={
$1(d){},
$S:126}
C.bGh.prototype={
$1(d){},
$S:14}
C.bGk.prototype={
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
C.bGl.prototype={
$1(d){return this.a.ali()},
$S:54}
C.bGf.prototype={
$2(d,e){return e.b.eu(this.a)},
$S:1361}
C.bGo.prototype={
$1(d){},
$S:268}
C.bGp.prototype={
$1(d){},
$S:14}
C.bGm.prototype={
$1(d){},
$S:268}
C.bGn.prototype={
$1(d){},
$S:14}
C.cZO.prototype={
$1(d){return B.e.gI(d.split(" "))},
$S:22}
C.cZ7.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.h(t.length===0?"Anexo":t,2,B.N,r,r,B.J4,r,r)
s=u.d
s=s==null?r:A.h(s,r,r,r,r,r,r,r)
p.push(A.jL(!1,B.a0,r,r,!0,r,r,r,!0,r,D.aEK,r,r,r,r,new C.cZ6(d,u),!1,r,r,r,r,r,s,r,t,r,E.PJ,r))}return A.bI(!0,new A.N(D.atC,A.w(A.a([D.cdb,B.an,D.cee,B.M,new A.cV(1,B.aY,A.db(p,r,r,r,!1,!0),r)],q),B.G,B.h,B.I),r),r,B.a0,!0)},
$S:30}
C.cZ6.prototype={
$0(){return A.ao(this.a,!1).ap(this.b)},
$S:0}
C.b1J.prototype={
$3(d,e,f){var x=null
return A.l4(A.aA(A.x(B.H,d,B.q,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1362}
C.b1G.prototype={
$0(){return A.hQ(this.a,!1)},
$S:0}
C.b1I.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b1H.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u].a
r.push(A.bq1(A.h(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bQE)
return r},
$S:68}
C.b1z.prototype={
$1(d){return this.a.aj3(this.b)},
$S:3}
C.b1A.prototype={
$0(){return this.a.aj3(this.b)},
$S:0}
C.b1C.prototype={
$2(d,e){return B.ab},
$S:88}
C.b1B.prototype={
$2(d,e){var x=null,w=this.a,v=A.a5(17),u=A.aX(B.y,1.5)
return A.aA(A.x(B.H,A.h(w.w[e],x,x,x,x,B.dp,x,x),B.q,x,x,new A.R(B.t,x,u,v,x,x,B.z),x,34,x,B.ce,x,x,x),new C.b1y(w,e),x)},
$S:200}
C.b1y.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.caQ.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b2e.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("J_.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.aeM.prototype,"gaVf","Iv",3)
w(C,"dU9","dGq",5)
v(C.w9.prototype,"gi9","cT",4)
var t
v(t=C.afC.prototype,"ga25","aVi",0)
v(t,"gb8_","b80",0)
u(C,"dT9",1,function(){return{$allTransitiveDependencies:B.cK,argument:B.cK,dependencies:B.cK,from:B.cK,isAutoDispose:B.cK,name:B.cK,retry:B.cK}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bll",function(d,e,f,g,h,i,j,k){return C.bll(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bll(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bll(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.O,[C.IV,C.Bu,C.b_o,C.b_p,C.amU])
w(A.bx,[C.cT6,C.cT7,C.cT8,C.b1t,C.b1v,C.b1u,C.bGi,C.bGg,C.bGh,C.bGk,C.bGl,C.bGo,C.bGp,C.bGm,C.bGn,C.cZO,C.cZ7,C.b1J,C.b1I,C.b1H,C.b1z])
w(A.F,[C.Oy,C.a_c,C.RZ,C.apk,C.add,C.zR,C.apj,C.S_])
w(A.bR,[C.bLs,C.cCY,C.c0J,C.c0K,C.c0L,C.c0M,C.c0N,C.b1w,C.b1x,C.bGj,C.cZ6,C.b1G,C.b1A,C.b1y,C.caQ,C.b2e])
w(A.I,[C.Pb,C.KT])
w(A.Z,[C.aeM,C.afC])
w(A.cz,[C.c0O,C.bGf,C.b1C,C.b1B])
v(C.w9,A.fg)
v(C.bq2,A.fm)
v(C.adc,A.kU)
v(C.J_,C.adc)
v(C.a6d,C.J_)
x(C.adc,C.amU)})()
A.bC(b.typeUniverse,JSON.parse('{"a_c":{"F":[],"e":[],"f":[]},"Pb":{"I":[],"e":[],"f":[]},"Oy":{"F":[],"e":[],"f":[]},"aeM":{"Z":["Pb"]},"RZ":{"F":[],"e":[],"f":[]},"w9":{"fg":["t<c>"]},"apk":{"F":[],"e":[],"f":[]},"add":{"F":[],"e":[],"f":[]},"KT":{"I":[],"e":[],"f":[]},"zR":{"F":[],"e":[],"f":[]},"apj":{"F":[],"e":[],"f":[]},"S_":{"F":[],"e":[],"f":[]},"afC":{"Z":["KT"]},"J_":{"kU":[],"hd":[],"Hu":[],"lZ":[]},"a6d":{"J_":["1","2","2","3","2","y7<1,2>"],"kU":[],"hd":[],"Hu":[],"lZ":[],"J_.0":"1"}}'))
A.akm(b.typeUniverse,JSON.parse('{"amU":5,"adc":6}'))
var y=(function rtii(){var x=A.A
return{D:x("cD"),E:x("cg"),V:x("r<f_>"),X:x("r<pP<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dI"),S:x("fg<@>"),F:x("+(c,aa)"),C:x("Bu"),N:x("c"),q:x("dh"),z:x("@"),r:x("u"),B:x("IV?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cdL=new A.D("Powered by GIPHY",null,G.J2,null,null,null,null,null,null,null)
D.adO=new A.dj(B.eb,null,null,D.cdL,null)
D.agM=new A.R(B.y,null,null,null,B.jb,null,B.aq)
D.Lc=new C.b_o()
D.ahD=new C.b_p()
D.asz=new A.Y(0,0,0,24)
D.at6=new A.Y(12,10,14,10)
D.atz=new A.Y(16,16,16,12)
D.atB=new A.Y(16,16,16,24)
D.atC=new A.Y(16,16,16,8)
D.atD=new A.Y(16,2,16,8)
D.aub=new A.Y(20,18,20,24)
D.avg=new A.Y(8,12,8,12)
D.aD5=new A.b5(57404,"HeroiconsSolid",null,!1)
D.aDc=new A.b5(57436,"HeroiconsSolid",null,!1)
D.aEK=new A.aZ(B.ev,null,B.a_,null,null,null)
D.aCW=new A.b5(57347,"HeroiconsSolid",null,!1)
D.aEL=new A.aZ(D.aCW,20,B.t,null,null,null)
D.aER=new A.aZ(B.mq,20,B.t,null,null,null)
D.aF0=new A.aZ(B.hY,null,B.a_,null,null,null)
D.PS=new A.aZ(B.hW,18,B.S,null,"Verificado",null)
D.aDJ=new A.aZ(B.vP,null,null,null,null,null)
D.aGn=new A.dB(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aDJ,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.byd=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bAC=x([],A.A("r<dgI>"))
D.bAG=x([],A.A("r<+(c,~())>"))
D.iA=x([],y.L)
D.an7=new A.a_(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.B)
D.anX=new A.a_(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.B)
D.ap0=new A.a_(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.B)
D.anz=new A.a_(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.B)
D.bEV=x([D.an7,B.dS,D.anX,D.ap0,D.anz],A.A("r<a_>"))
D.bQE=new A.jO("report",!0,R.abz,null,A.A("jO<c>"))
D.bQM=new C.bq2(1,"under")
D.coH=new C.add(null)
D.bQP=new A.ey(null,0,0,null,null,null,D.coH,null)
D.bZB=new A.bL(1/0,null,null,null)
D.c_e=new L.BL(12,3,null)
D.c_C=new A.BO(3,6,6,1,null)
D.cds=new A.D("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.c0A=new A.bM(D.cds,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.cfc=new A.D("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.c0F=new A.bM(D.cfc,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.ccb=new A.D("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.c13=new A.bM(D.ccb,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.cat=new A.D("Stickers",null,B.a3,null,null,null,null,null,null,null)
D.cdb=new A.D("Que mensagem queres denunciar?",null,B.h3,null,null,null,null,null,null,null)
D.cee=new A.D("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.J,null,null,null,null,null,null,null)
D.cpC=new C.Pb(null)
D.csm=new C.a_c(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e7k","Dc",()=>D.Lc.azu(0,C.dU9(),A.A("w9"),A.A("t<c>"),y.N))})()};
(a=>{a["KPB4dfK8vphXTk0MxW13Z4SqEK8="]=a.current})($__dart_deferred_initializers__);