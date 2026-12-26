((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,E,K,L,M,N,O,C={
dI6(){var x,w=$.HY(),v=J.nQ(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aO(B.j.hD(w.pD(256),16),2,"0")
return B.e.hz(v)},
aV9(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aV9=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.P()
q=r.b
q===$&&A.b()
q=q.gbs().e.a
u=(q==null?null:q.r).a
t=B.f.u(e,".")?B.e.ga5(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dI6()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.R("chat-attachments")
x=3
return A.d(q.yf(s,d,new A.qB("3600",!1,f)),$async$aV9)
case 3:r=r.b.ay
r===$&&A.b()
v=r.R("chat-attachments").Ci(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aV9,w)},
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
rD(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$rD=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bR(null,new C.cNF(),!1,d,!0,!1,null,l),$async$rD)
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
return A.d(new A.mW().aBz(85,2048,B.fD),$async$rD)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.kg(),$async$rD)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fb(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aV9(t,s,C.de3(s)),$async$rD)
case 12:v=new j.IA(f,r,s)
x=1
break
case 7:x=13
return A.d($.diz().xV(D.byV,null,null),$async$rD)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.kg(),$async$rD)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a4(D.bZ0)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.c9(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbtx(p))
if(B.f.fb(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aV9(t,l,C.de3(l)),$async$rD)
case 15:v=new j.IA(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bR(null,new C.cNG(),!1,d,!0,!1,null,l),$async$rD)
case 16:n=f
v=n==null?null:new C.IA("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bR(null,new C.cNH(),!1,d,!0,!0,null,l),$async$rD)
case 17:m=f
v=m==null?null:new C.IA(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rD,w)},
IA:function IA(d,e,f){this.a=d
this.b=e
this.c=f},
cNF:function cNF(){},
cNG:function cNG(){},
cNH:function cNH(){},
O6:function O6(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bKx:function bKx(d,e){this.a=d
this.b=e},
ZJ:function ZJ(d){this.a=d},
cyR:function cyR(d,e){this.a=d
this.b=e},
OJ:function OJ(d){this.a=d},
ae9:function ae9(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c_w:function c_w(d){this.a=d},
c_x:function c_x(d,e){this.a=d
this.b=e},
c_y:function c_y(d){this.a=d},
c_z:function c_z(d){this.a=d},
c_B:function c_B(d){this.a=d},
c_A:function c_A(d,e,f){this.a=d
this.b=e
this.c=f},
Rs:function Rs(d,e,f,g,h){var _=this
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
dAc(d){return new C.w7(d,A.E(y.N,y.F),new A.aa(A.jj(0,0),0,!1))},
d0w(d){var x,w=J.a6(d)
if(w.gY(d))return null
x=w.dq(d,new C.cU5(),y.N).bx(0)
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
bF9:function bF9(){},
bFa:function bFa(d){this.a=d},
bF7:function bF7(){},
bF8:function bF8(){},
bFb:function bFb(d,e){this.a=d
this.b=e},
bFc:function bFc(d){this.a=d},
bF6:function bF6(d){this.a=d},
bFf:function bFf(){},
bFg:function bFg(){},
bFd:function bFd(){},
bFe:function bFe(){},
cU5:function cU5(){},
a_J(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a_J=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a4(D.bZo)
x=1
break}x=3
return A.d(A.bR(null,new C.cTp(A.dv(h,0,A.eu(12,"count",y.r),A.a8(h).c).bx(0)),!1,d,!0,!0,null,y.C),$async$a_J)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(I.wy(d,e,f,u.c,u.d,g,t),$async$a_J)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a_J,w)},
B5:function B5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cTp:function cTp(d){this.a=d},
cTo:function cTo(d,e){this.a=d
this.b=e},
cW0(d,e,f,g,h,i,j,k,l){return new C.aon(g,d,k,h,i,e,j,l,f,null)},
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
b07:function b07(){},
b04:function b04(d){this.a=d},
b06:function b06(d){this.a=d},
b05:function b05(d){this.a=d},
cGS(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.af)
v=new A.ba(16,16)
u=d[x]
w.push(new A.bI(1,B.at,A.A(t,A.x(A.a([A.h(u.a,1,B.a1,t,t,B.cb,t,t),B.aP,A.h(u.b,t,t,t,t,B.bk,B.a3,t)],s),B.u,B.h,B.l),B.r,t,t,new A.Q(B.aq,t,t,new A.cH(v,v,v,v),t,t,B.z),t,t,t,D.au9,t,t,t),t))
B.e.n(r,w)}return A.N(r,B.u,B.h,B.l,0,t)},
al3(d,e,f){var x,w=null
if(f){x=A.fY(w,w,w,w,w,w,w,w,w,B.x,w,w,w,w,B.aa,B.bm,w,w,B.dg,w)
x=new A.am(A.ht(A.h(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.cd(B.x,w,w,B.t,w,w,B.aa,w,w,B.dg)
x=new A.am(A.bD(A.h(d,w,w,w,w,w,w,w),e,x),w)}return A.aG(x,52,w)},
d_t(d,e,f,g){var x=null,w=y.p,v=A.a([new A.dc(1,B.be,A.h(d,x,x,x,x,B.cb,B.a3,x),x)],w)
if(g)B.e.n(v,A.a([B.dM,D.Pg],w))
v=A.a([new A.cg(d,76,e,!1,!0,x),B.aD,A.N(v,B.u,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aP,A.h(f,x,x,x,x,B.L,B.a3,x)],w))
return new A.bx(B.av,x,B.aB,B.y,A.a([new A.S(B.iL,A.bZ(A.x(v,B.u,B.h,B.l),x,x),x),D.bP7],w),x)},
cGz(d,e){var x,w,v=null,u=A.aT(d,B.dP,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a0)
w.push(e[x])
B.e.n(s,w)}return A.bF(!0,new A.e7(new A.aQ(0,1/0,0,u.a.b*0.9),A.dU(A.x(s,B.E,B.h,B.l),B.y,v,B.ak,v,B.au),v),v,B.Y,!1)},
acx:function acx(d){this.a=d},
d3q(d){var x,w,v,u
for(x=new A.cf(d),w=y.E,x=new A.aj(x,x.gA(0),w.i("aj<V.E>")),w=w.i("V.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bDj[B.j.aD(v,5)]},
cW_(d,e,f,g,h,i,j){return new C.aom(d,i,f,e,g,j,h,null)},
zy:function zy(d,e,f,g){var _=this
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
b_Y:function b_Y(d,e){this.a=d
this.b=e},
b_Z:function b_Z(d,e){this.a=d
this.b=e},
b00:function b00(){},
b0_:function b0_(d){this.a=d},
b_X:function b_X(d,e){this.a=d
this.b=e},
Rt:function Rt(d,e){this.c=d
this.a=e},
Kr:function Kr(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aeU:function aeU(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
c8D:function c8D(d,e){this.a=d
this.b=e},
bp7:function bp7(d,e){this.a=d
this.b=e},
aYM:function aYM(){},
aYN:function aYN(){},
alV:function alV(){},
IE:function IE(){},
b0D:function b0D(d,e){this.a=d
this.b=e},
acw:function acw(){},
d7h(d,e,f,g,h,i,j,k){return new C.a5K(A.dLT(C.dMA(),i,j),d,g,h,e,A.alr(e),f,i.i("@<0>").b8(j).b8(k).i("a5K<1,2,3>"))},
bk_(d,e,f,g,h,i,j,k,l,m){return new A.xW(d,h,f,j,k,g,e,i,l.i("@<0>").b8(m).i("xW<1,2>"))},
a5K:function a5K(d,e,f,g,h,i,j,k){var _=this
_.as=d
_.at=e
_.b=f
_.c=g
_.d=h
_.e=i
_.f=j
_.$ti=k}},D,P,Q,F,R
J=c[1]
A=c[0]
B=c[2]
G=c[373]
H=c[173]
I=c[151]
E=c[229]
K=c[165]
L=c[163]
M=c[261]
N=c[418]
O=c[152]
C=a.updateHolder(c[121],C)
D=c[223]
P=c[371]
Q=c[383]
F=c[221]
R=c[390]
C.IA.prototype={
gau(d){return this.c}}
C.O6.prototype={
t(d){var x=null,w=A.a3(18),v=A.a3(18)
return A.f_(!1,w,!0,new A.S(B.hC,A.x(A.a([A.A(x,A.b1(this.c,$.ax,x,x,26),B.r,x,x,new A.Q(B.aq,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aD,A.h(this.d,x,x,x,x,B.kj,x,x)],y.p),B.u,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bKx(this,d),x,x,x,x,x,x,x)}}
C.ZJ.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bwG[x]
v=new A.ba(14,14)
s.push(A.f_(!1,new A.cH(v,v,v,v),!0,new A.S(B.q7,A.asN(w,B.jE,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cyR(d,w),u,u,u,u,u,u,u))}return new A.S(D.asA,A.x(A.a([D.c7v,B.S,A.a3B(1,s,4,8,8,u,B.e6,!0)],t),B.G,B.h,B.I),u)}}
C.OJ.prototype={
P(){return new C.ae9(new A.aI(B.ao,$.ab()),D.ih)}}
C.ae9.prototype={
ae(){this.aq()
this.HU("")},
m(){var x=this.d
x.a_$=$.ab()
x.X$=0
this.a7()},
HU(d){return this.bhc(d)},
bhc(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$HU=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c_w(s))
v=3
m=B.f.C(d)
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
p=A.ajD("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aVC(p,null),$async$HU)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bo.j8(0,A.jg(A.jd(q.e)).bI(0,q.w),null)),"data"))
s.p(new C.c_x(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c_y(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c_z(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$HU,w)},
t(d){var x=this,w=null,v=A.aT(d,w,y.w).w,u=A.cs(w,B.a7,!1,w,!0,B.y,w,A.cv(),x.d,w,w,w,w,w,2,D.aF0,B.a_,!0,w,!0,w,!1,w,B.aC,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaTJ(),w,!1,w,w,!1,w,!0,w,B.ak,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.ax,w,B.b2,w,B.rZ,w,w),t=x.r
if(t!=null)t=A.bZ(A.h(t,w,w,w,w,B.mt,B.a3,w),w,w)
else t=x.f?D.bXB:L.ba0(D.bXZ,new C.c_B(x),x.e.length,w,w,!1)
return A.aG(new A.S(D.asy,A.x(A.a([u,B.ac,A.a4(t,1),B.aD,D.ad4],y.p),B.G,B.h,B.l),w),v.a.b*0.62,w)}}
C.Rs.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aT(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b2(s.c,"asset:"))return A.asN(B.f.bC(s.c,6),B.jE,120,120)
if(p==="image"||p==="gif")return A.d4(r,A.hV(A.a3(16),new A.e7(new A.aQ(0,q,0,320),A.ju(s.c,new C.b_T(q),B.bw,r,new C.b_U(q),r,r),r),B.bh),B.a_,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b_V(s,d),r,r,r,r,r,r,!1,B.aZ)
p=A.a3(16)
x=s.f
w=x?$.ax:B.aq
v=A.a3(16)
u=A.b1(N.OO,x?B.t:$.ax,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.h(t,2,B.a1,r,r,A.aH(r,r,x?B.t:B.x,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.f_(!1,p,!0,A.A(r,A.N(A.a([u,B.a9,new A.dc(1,B.be,t,r),B.bg,A.b1(B.vk,x?B.t:B.X,r,r,18)],y.p),B.u,B.h,B.I,0,r),B.r,r,new A.aQ(0,q,0,1/0),new A.Q(w,r,r,v,r,r,B.z),r,r,r,D.as4,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b_W(s),r,r,r,r,r,r,r)},
gau(d){return this.e}}
C.w7.prototype={
d0(){var x=this,w=y.T,v=A.eT(x).F(A.cB($.bc(),new C.bF9(),y.D,w),w)
A.eT(x).NO(new C.bFa(x))
if(v==null)return B.a7
w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.LY(0,"typing:"+x.x,B.yl).byo(new C.bFb(x,v),"typing")
w.PH(0)
x.y=w
x.Q=A.rm(B.hy,new C.bFc(x))
return B.a7},
ako(){var x,w=this,v=w.z
v.ef(v,new C.bF6(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c5(v,v.r,v.e,A.u(v).i("c5<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aS(w.gZ(0))||!B.e.e4(x,J.dnN(w.gZ(0))))w.sZ(0,x)},
acK(d){var x,w=this,v=w.y,u=A.eT(w).a0(0,$.bc(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.cd(w.as).a<2e6)return
w.as=x
v.aeq(0,"typing",A.R(["id",t,"name",d],y.N,y.z),B.GT).cH(new C.bFf(),new C.bFg(),y.H)},
cZ(d){var x=this.y,w=A.eT(this).a0(0,$.bc(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.jj(0,0),0,!1)
x.aeq(0,"typing",A.R(["id",v,"stop",!0],y.N,y.z),B.GT).cH(new C.bFd(),new C.bFe(),y.H)}}
C.B5.prototype={}
C.aon.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cg(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.dc(1,B.be,A.h(s.c,1,B.a1,r,r,B.ab,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.dM,D.Pg],x))
w=A.a([A.N(w,B.u,B.h,B.l,0,r)],x)
v=s.y
if(v!=null){u=A.a3(999)
w.push(new A.S(B.uT,A.A(r,A.h(v,1,r,r,r,B.jn,r,r),B.r,r,r,new A.Q(B.cZ,r,r,u,r,r,B.z),r,r,r,B.CZ,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.h(v,1,B.a1,r,r,A.aH(r,r,B.X,r,r,r,r,r,r,r,r,13,r,r,B.b1,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.N(A.a([q,B.aj,A.a4(A.x(w,B.G,B.h,B.I),1)],x),B.u,B.h,B.l,0,r)
q=A.a([new A.d3(0,B.bn,B.x.c3(0.06),B.Gk,14)],y.V)
w=A.aT(d,B.b3,y.w).w
v=new C.b07().$3(B.E8,"Voltar",new C.b04(d))
u=s.r
v=A.a([v,B.aj,A.a4(u==null?t:A.aO(t,u,r),1)],x)
B.e.n(v,A.a([B.aj,A.Er(A.A(B.J,Q.E9,B.r,r,r,B.cd,r,44,r,r,r,r,44),r,new C.b05(s),new C.b06(s),r,D.bP3,"Mais op\xe7\xf5es",y.N)],x))
return A.A(r,A.x(A.a([A.N(v,B.u,B.h,B.l,0,r)],x),B.E,B.h,B.I),B.r,r,r,new A.Q(B.t,r,r,B.tJ,q,r,B.z),r,r,r,new A.a2(20,w.r.b+20,20,14),r,r,r)},
gau(d){return this.c}}
C.acx.prototype={
t(d){return B.a8}}
C.zy.prototype={
t(d){var x=null,w=A.aT(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.x:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.S(E.N3,A.h(v,x,x,x,x,A.aH(x,x,C.d3q(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.h(this.c,x,x,x,x,A.aH(x,x,s?B.t:B.x,x,x,x,x,x,x,x,x,15,x,x,B.bi,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.e7(new A.aQ(0,w.a.a*0.78,0,1/0),A.A(x,A.x(o,B.G,B.h,B.I),B.r,x,x,new A.Q(r,x,x,new A.cH(F.ye,F.ye,new A.ba(q,q),new A.ba(p,p)),x,x,B.z),x,x,x,new A.a2(14,t,14,10),x,x,x),x)}}
C.aom.prototype={
ai9(d){if(!O.GR(this.c.a.a)){d.O(y.q).f.a4(D.bYW)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.aO(A.A(B.J,B.nX,B.r,t,t,B.cd,t,44,t,t,t,t,44),u.e,t),B.a9],s))
x=A.a3(24)
w=A.aW(B.x,1.5)
r.push(A.a4(A.A(B.bj,A.cs(t,B.a7,!1,t,!0,B.y,t,A.cv(),u.c,t,t,t,t,t,2,A.iU(t,B.aQ,t,B.Y,t,t,t,t,!0,B.aQ,t,t,t,t,t,t,!1,t,t,t,t,B.aQ,t,t,t,t,t,t,t,t,B.l5,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a_,!0,t,!0,t,!1,t,B.aC,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b_Y(u,d),t,!1,t,t,!1,t,!0,t,B.ak,t,t,t,t,t,t,t,t,t,t,t,B.eH,!0,B.ax,t,B.b2,t,B.a9H,t,t),B.r,t,t,new A.Q(B.t,t,w,x,t,t,B.z),t,48,t,B.c_,t,t,t),1))
r.push(B.a9)
r.push(A.bj(t,!0,t,A.aO(A.A(B.J,D.aDA,B.r,t,t,B.cd,t,44,t,t,t,t,44),new C.b_Z(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a4,t))
v=A.N(r,B.u,B.h,B.l,0,t)
r=A.a([new A.d3(0,B.bn,B.x.c3(0.12),B.k7,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aG(A.a4P(B.y,new C.b0_(u),w,t,B.jC,B.bQ,new C.b00()),34,t),B.ac],s))
x.push(v)
return A.A(t,A.bF(!0,new A.S(B.fd,A.x(x,B.E,B.h,B.I),t),t,D.arF,!1),B.r,t,t,new A.Q(B.t,t,t,B.pm,r,t,B.z),t,t,t,t,t,t,t)}}
C.Rt.prototype={
t(d){var x=null,w=this.c
return A.amZ(B.f8,w==null?D.bX_:new A.S(D.asD,A.bZ(A.h(w,x,x,x,x,B.jp,x,x),x,x),x),B.c9,B.aJ)}}
C.Kr.prototype={
P(){return new C.aeU()}}
C.aeU.prototype={
ae(){var x,w=this
w.aq()
x=w.a
w.e=x.d
x.c.am(0,w.ga1n())},
bh(d){var x,w,v=this
v.bD(d)
x=d.c
if(x!==v.a.c){w=v.ga1n()
x.a2(0,w)
v.a.c.am(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.a2(0,this.ga1n())
this.a7()},
aTM(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbz(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.c8D(w,x))},
b6r(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aT(x,null,y.w).w
w=this.a
if(x.ax)w.c.hf(0)
else w.c.i4(0,B.ex,R.CA)},
t(d){var x,w,v,u=this,t=null,s=B.j.ah(u.a.d-u.e,0,99),r=y.p,q=A.a([A.iW(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.A(B.J,D.aDv,B.r,t,t,D.afC,t,44,t,t,t,t,44)],r)
if(x){x=A.a3(10)
v=A.aW(B.x,2)
r.push(A.ca(t,A.A(B.J,A.h(""+s,t,t,t,t,B.kj,t,t),B.r,t,B.lp,new A.Q(B.t,t,v,x,t,t,B.z),t,20,t,B.CW,t,t,t),t,t,t,-6,-6,t))}q.push(A.ca(16,A.bj(t,!0,t,A.aO(new A.bx(B.av,t,B.aB,B.r,r,t),u.gb6q(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a4,t),t,t,t,20,t,t))}return new A.bx(B.av,t,B.aB,B.y,q,t)}}
C.bp7.prototype={
I(){return"PopupMenuPosition."+this.b}}
C.aYM.prototype={
$1(d){return A.n2(d,null,!0,null,null,y.S,y.z)},
gX7(d){return D.ah_},
ayj(d,e,f,g,h){return this.gX7(this).$3$1(e,f,g,h)}}
C.aYN.prototype={
$3$1(d,e,f,g){return C.d7h(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.alV.prototype={}
C.IE.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b0D(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.acw.prototype={}
C.a5K.prototype={}
var z=a.updateTypes(["~()","ZJ(L)","OJ(L)","D<~>(c)","t<c>()","w7(c)","xW<0^,1^>(0^(){$allTransitiveDependencies!z<hb>?,argument!M?,dependencies!z<hb>?,from!kS?,isAutoDispose!B,name!c?,retry!bw?(v,M)?})<fq<1^>,M?>"])
C.cNF.prototype={
$1(d){var x=null,w=y.p
return new A.S(D.at5,A.x(A.a([A.N(A.a([new C.O6(B.iX,"Foto","photo",x),new C.O6(D.aC9,"Ficheiro","file",x),new C.O6(M.jW,"Sticker","sticker",x),new C.O6(D.aC1,"GIF","gif",x)],w),B.u,B.a0F,B.l,0,x)],w),B.u,B.h,B.I),x)},
$S:71}
C.cNG.prototype={
$1(d){return D.coM},
$S:z+1}
C.cNH.prototype={
$1(d){return D.cm8},
$S:z+2}
C.bKx.prototype={
$0(){return A.an(this.b,!1).ao(this.a.e)},
$S:0}
C.cyR.prototype={
$0(){return A.an(this.a,!1).ao(this.b)},
$S:0}
C.c_w.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c_x.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bk(this.b,y.P),v=A.u(w),w=new A.aj(w,w.gA(w),v.i("aj<V.E>")),u=y.f,v=v.i("V.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bo(s,new A.Y(A.Z(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.Z(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c_y.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c_z.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c_B.prototype={
$2(d,e){var x=null,w=this.a
return A.f_(!1,x,!0,A.hV(A.a3(10),A.ju(w.e[e].a,x,B.bw,x,x,x,x),B.bh),x,!0,x,x,x,x,x,x,x,x,new C.c_A(w,d,e),x,x,x,x,x,x,x)},
$S:1339}
C.c_A.prototype={
$0(){return A.an(this.b,!1).ao(this.a.e[this.c].b)},
$S:0}
C.b_V.prototype={
$0(){var x=y.H
return A.an(this.b,!1).fM(A.tt(new C.b_S(this.a),null,x),x)},
$S:0}
C.b_S.prototype={
$1(d){var x=null
return A.lp(A.cVJ(B.am,x,B.t,x),B.am,A.bZ(H.cX0(B.Y,A.or(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1340}
C.b_U.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1341}
C.b_T.prototype={
$3(d,e,f){var x=null
return A.A(x,D.aDJ,B.r,B.aq,x,x,x,120,x,x,x,x,this.a)},
$S:70}
C.b_W.prototype={
$0(){return A.z9(A.dy(this.a.c,0,null),B.qr,null)},
$S:0}
C.bF9.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bFa.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aJ(0)
x=w.y
w.y=null
if(x!=null){w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.y3(x).cH(new C.bF7(),new C.bF8(),y.H)}},
$S:0}
C.bF7.prototype={
$1(d){},
$S:107}
C.bF8.prototype={
$1(d){},
$S:13}
C.bFb.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.dY(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.w(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.w(t.h(0,"name"))
x=u==null?null:B.f.C(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.K(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.Y(v,new A.aa(Date.now(),0,!1).e8(5e6)))}u.ako()},
$S:216}
C.bFc.prototype={
$1(d){return this.a.ako()},
$S:62}
C.bF6.prototype={
$2(d,e){return e.b.f3(this.a)},
$S:1342}
C.bFf.prototype={
$1(d){},
$S:266}
C.bFg.prototype={
$1(d){},
$S:13}
C.bFd.prototype={
$1(d){},
$S:266}
C.bFe.prototype={
$1(d){},
$S:13}
C.cU5.prototype={
$1(d){return B.e.gJ(d.split(" "))},
$S:25}
C.cTp.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
t=B.f.C(u.b)
t=A.h(t.length===0?"Anexo":t,2,B.a1,r,r,B.Iu,r,r)
s=u.d
s=s==null?r:A.h(s,r,r,r,r,r,r,r)
p.push(A.jo(!1,B.Y,r,r,!0,r,r,r,!0,r,D.aDu,r,r,r,r,new C.cTo(d,u),!1,r,r,r,r,r,s,r,t,r,E.Pe,r))}return A.bF(!0,new A.S(D.asB,A.x(A.a([D.cab,B.an,D.cbc,B.M,new A.dc(1,B.be,A.cZ(p,r,r,r,r,!1,!0),r)],q),B.G,B.h,B.I),r),r,B.Y,!0)},
$S:32}
C.cTo.prototype={
$0(){return A.an(this.a,!1).ao(this.b)},
$S:0}
C.b07.prototype={
$3(d,e,f){var x=null
return A.kC(A.aO(A.A(B.J,d,B.r,x,x,B.cd,x,44,x,x,x,x,44),f,x),x,e)},
$S:1343}
C.b04.prototype={
$0(){return A.iK(this.a,!1)},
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
r.push(A.bp6(A.h(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bOW)
return r},
$S:60}
C.b_Y.prototype={
$1(d){return this.a.ai9(this.b)},
$S:3}
C.b_Z.prototype={
$0(){return this.a.ai9(this.b)},
$S:0}
C.b00.prototype={
$2(d,e){return B.a9},
$S:118}
C.b0_.prototype={
$2(d,e){var x=null,w=this.a,v=A.a3(17),u=A.aW(B.x,1.5)
return A.aO(A.A(B.J,A.h(w.w[e],x,x,x,x,B.dx,x,x),B.r,x,x,new A.Q(B.t,x,u,v,x,x,B.z),x,34,x,B.cF,x,x,x),new C.b_X(w,e),x)},
$S:256}
C.b_X.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.c8D.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b0D.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("IE.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.ae9.prototype,"gaTJ","HU",3)
w(C,"dNx","dAc",5)
v(C.w7.prototype,"giH","d0",4)
var t
v(t=C.aeU.prototype,"ga1n","aTM",0)
v(t,"gb6q","b6r",0)
u(C,"dMA",1,function(){return{$allTransitiveDependencies:B.cM,argument:B.cM,dependencies:B.cM,from:B.cM,isAutoDispose:B.cM,name:B.cM,retry:B.cM}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bk_",function(d,e,f,g,h,i,j,k){return C.bk_(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bk_(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bk_(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.M,[C.IA,C.B5,C.aYM,C.aYN,C.alV])
w(A.bC,[C.cNF,C.cNG,C.cNH,C.b_S,C.b_U,C.b_T,C.bF9,C.bF7,C.bF8,C.bFb,C.bFc,C.bFf,C.bFg,C.bFd,C.bFe,C.cU5,C.cTp,C.b07,C.b06,C.b05,C.b_Y])
w(A.H,[C.O6,C.ZJ,C.Rs,C.aon,C.acx,C.zy,C.aom,C.Rt])
w(A.bX,[C.bKx,C.cyR,C.c_w,C.c_x,C.c_y,C.c_z,C.c_A,C.b_V,C.b_W,C.bFa,C.cTo,C.b04,C.b_Z,C.b_X,C.c8D,C.b0D])
w(A.G,[C.OJ,C.Kr])
w(A.a0,[C.ae9,C.aeU])
w(A.cM,[C.c_B,C.bF6,C.b00,C.b0_])
v(C.w7,A.fq)
v(C.bp7,A.fj)
v(C.acw,A.kS)
v(C.IE,C.acw)
v(C.a5K,C.IE)
x(C.acw,C.alV)})()
A.bE(b.typeUniverse,JSON.parse('{"ZJ":{"H":[],"e":[],"f":[]},"OJ":{"G":[],"e":[],"f":[]},"O6":{"H":[],"e":[],"f":[]},"ae9":{"a0":["OJ"]},"Rs":{"H":[],"e":[],"f":[]},"w7":{"fq":["t<c>"]},"aon":{"H":[],"e":[],"f":[]},"acx":{"H":[],"e":[],"f":[]},"Kr":{"G":[],"e":[],"f":[]},"zy":{"H":[],"e":[],"f":[]},"aom":{"H":[],"e":[],"f":[]},"Rt":{"H":[],"e":[],"f":[]},"aeU":{"a0":["Kr"]},"IE":{"kS":[],"hb":[],"Hc":[],"lQ":[]},"a5K":{"IE":["1","2","2","3","2","xW<1,2>"],"kS":[],"hb":[],"Hc":[],"lQ":[],"IE.0":"1"}}'))
A.PZ(b.typeUniverse,JSON.parse('{"alV":5,"acw":6}'))
var y=(function rtii(){var x=A.C
return{D:x("cL"),E:x("cf"),V:x("r<d3>"),X:x("r<pG<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a5<c,@>"),f:x("a5<@,@>"),w:x("dR"),S:x("fq<@>"),F:x("+(c,aa)"),C:x("B5"),N:x("c"),q:x("dq"),z:x("@"),r:x("v"),B:x("IA?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.caL=new A.F("Powered by GIPHY",null,G.Is,null,null,null,null,null,null,null)
D.ad4=new A.db(B.dQ,null,null,D.caL,null)
D.afC=new A.Q(B.x,null,null,null,B.ig,null,B.ap)
D.KD=new C.aYM()
D.ah_=new C.aYN()
D.arF=new A.a2(0,0,0,24)
D.as4=new A.a2(12,10,14,10)
D.asy=new A.a2(16,16,16,12)
D.asA=new A.a2(16,16,16,24)
D.asB=new A.a2(16,16,16,8)
D.asD=new A.a2(16,2,16,8)
D.at5=new A.a2(20,18,20,24)
D.au9=new A.a2(8,12,8,12)
D.aC1=new A.b2(57404,"HeroiconsSolid",null,!1)
D.aC9=new A.b2(57436,"HeroiconsSolid",null,!1)
D.Pg=new A.b8(B.hG,18,B.bt,null,"Verificado",null)
D.aDu=new A.b8(B.fg,null,B.X,null,null,null)
D.aBQ=new A.b2(57347,"HeroiconsSolid",null,!1)
D.aDv=new A.b8(D.aBQ,20,B.t,null,null,null)
D.aDA=new A.b8(B.nU,20,B.t,null,null,null)
D.aDJ=new A.b8(B.iX,null,B.X,null,null,null)
D.aCJ=new A.b8(B.vo,null,null,null,null,null)
D.aF0=new A.dF(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aCJ,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bwG=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.byV=x([],A.C("r<daZ>"))
D.byZ=x([],A.C("r<+(c,~())>"))
D.ih=x([],y.L)
D.aml=new A.W(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.C)
D.an9=new A.W(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.C)
D.aob=new A.W(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.C)
D.amM=new A.W(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.C)
D.bDj=x([D.aml,B.d8,D.an9,D.aob,D.amM],A.C("r<W>"))
D.bOW=new A.jO("report",!0,P.aaP,null,A.C("jO<c>"))
D.bP3=new C.bp7(1,"under")
D.clb=new C.acx(null)
D.bP7=new A.eV(null,0,0,null,null,null,D.clb,null)
D.bX_=new A.bO(1/0,null,null,null)
D.bXB=new K.Bk(12,3,null)
D.bXZ=new A.Bn(3,6,6,1,null)
D.cas=new A.F("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.bYW=new A.bH(D.cas,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.cc5=new A.F("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.bZ0=new A.bH(D.cc5,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.c9c=new A.F("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.bZo=new A.bH(D.c9c,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.c7v=new A.F("Stickers",null,B.ab,null,null,null,null,null,null,null)
D.cab=new A.F("Que mensagem queres denunciar?",null,B.fS,null,null,null,null,null,null,null)
D.cbc=new A.F("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.L,null,null,null,null,null,null,null)
D.cm8=new C.OJ(null)
D.coM=new C.ZJ(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0n","CO",()=>D.KD.ayj(0,C.dNx(),A.C("w7"),A.C("t<c>"),y.N))})()};
(a=>{a["1iaPGxiUciJxkUMIsMfn4QejbM8="]=a.current})($__dart_deferred_initializers__);