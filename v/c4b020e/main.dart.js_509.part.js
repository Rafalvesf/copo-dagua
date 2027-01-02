((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,H,I,K,L,M,E,N,O,P,F,Q,G,R,C={
e5D(){var x,w=$.JU(),v=J.on(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aJ(B.k.hN(w.oF(256),16),2,"0")
return B.e.h3(v)},
b0m(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$b0m=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.O()
q=r.b
q===$&&A.b()
q=q.gbh().e.a
u=(q==null?null:q.r).a
t=B.f.v(e,".")?B.e.ga4(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.e5D()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.R("chat-attachments")
x=3
return A.d(q.zd(s,d,new A.p0("3600",!1,f)),$async$b0m)
case 3:r=r.b.ay
r===$&&A.b()
v=r.R("chat-attachments").uA(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$b0m,w)},
dAZ(d){var x,w=B.e.ga4(d.split(".")).toLowerCase()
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
tK(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$tK=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bB(null,new C.d7v(),!1,d,!0,!1,null,l),$async$tK)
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
return A.d(new A.ml().aH1(85,2048,B.fB),$async$tK)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.jO(),$async$tK)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fA(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.b0m(t,s,C.dAZ(s)),$async$tK)
case 12:v=new j.Kw(f,r,s)
x=1
break
case 7:x=13
return A.d($.dG3().yS(D.bDe,null,null),$async$tK)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.jO(),$async$tK)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.S(y.q).f.a2(D.c4k)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.bP(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbDW(p))
if(B.f.fA(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.b0m(t,l,C.dAZ(l)),$async$tK)
case 15:v=new j.Kw(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bB(null,new C.d7w(),!1,d,!0,!1,null,l),$async$tK)
case 16:n=f
v=n==null?null:new C.Kw("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bB(null,new C.d7x(),!1,d,!0,!0,null,l),$async$tK)
case 17:m=f
v=m==null?null:new C.Kw(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$tK,w)},
Kw:function Kw(d,e,f){this.a=d
this.b=e
this.c=f},
d7v:function d7v(){},
d7w:function d7w(){},
d7x:function d7x(){},
Qf:function Qf(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bT1:function bT1(d,e){this.a=d
this.b=e},
a1s:function a1s(d){this.a=d},
cQ9:function cQ9(d,e){this.a=d
this.b=e},
QV:function QV(d){this.a=d},
ahK:function ahK(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c9e:function c9e(d){this.a=d},
c9f:function c9f(d,e){this.a=d
this.b=e},
c9g:function c9g(d){this.a=d},
c9h:function c9h(d){this.a=d},
c9j:function c9j(d){this.a=d},
c9i:function c9i(d,e,f){this.a=d
this.b=e
this.c=f},
TU:function TU(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b6x:function b6x(d,e){this.a=d
this.b=e},
b6u:function b6u(d){this.a=d},
b6w:function b6w(d){this.a=d},
b6v:function b6v(d){this.a=d},
b6y:function b6y(d){this.a=d},
dYp(d){return new C.xk(d,A.J(y.N,y.F),new A.a9(A.jC(0,0),0,!1))},
dmW(d){var x,w=J.a7(d)
if(w.ga1(d))return null
x=w.dG(d,new C.deO(),y.N).bq(0)
w=x.length
if(w===1)return x[0]+" est\xe1 a escrever\u2026"
if(w===2)return x[0]+" e "+x[1]+" est\xe3o a escrever\u2026"
return""+w+" pessoas est\xe3o a escrever\u2026"},
xk:function xk(d,e,f){var _=this
_.x=d
_.y=null
_.z=e
_.Q=null
_.as=f
_.b=null},
bNR:function bNR(){},
bNS:function bNS(d){this.a=d},
bNP:function bNP(){},
bNQ:function bNQ(){},
bNT:function bNT(d,e){this.a=d
this.b=e},
bNU:function bNU(d){this.a=d},
bNO:function bNO(d){this.a=d},
bNX:function bNX(){},
bNY:function bNY(){},
bNV:function bNV(){},
bNW:function bNW(){},
deO:function deO(){},
a2z(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a2z=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.S(y.q).f.a2(D.c4N)
x=1
break}x=3
return A.d(A.bB(null,new C.de1(A.cK(h,0,A.df(12,"count",y.r),A.a8(h).c).bq(0)),!1,d,!0,!0,null,y.C),$async$a2z)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(M.xT(d,e,f,u.c,u.d,g,t),$async$a2z)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a2z,w)},
CN:function CN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
de1:function de1(d){this.a=d},
de0:function de0(d,e){this.a=d
this.b=e},
dgT(d,e,f,g,h,i,j,k,l){return new C.ata(g,d,k,h,i,e,j,l,f,null)},
ata:function ata(d,e,f,g,h,i,j,k,l,m){var _=this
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
b6K:function b6K(){},
b6H:function b6H(d){this.a=d},
b6J:function b6J(d){this.a=d},
b6I:function b6I(d){this.a=d},
d_z(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.af)
v=new A.b2(16,16)
u=d[x]
w.push(new A.b7(1,B.ac,A.v(t,A.x(A.a([A.f(u.a,1,B.N,t,t,B.c0,t,t),B.an,A.f(u.b,t,t,t,t,B.bK,B.a5,t)],s),B.r,B.h,B.i),B.m,t,t,new A.L(B.ab,t,t,new A.cb(v,v,v,v),t,t,B.x),t,t,t,D.axa,t,t,t),t))
B.e.n(r,w)}return A.z(r,B.r,B.h,B.i,0,t)},
apA(d,e,f){var x,w=null
if(f){x=A.fu(w,w,w,w,w,w,w,w,w,B.z,w,w,w,w,B.al,B.b7,w,w,B.d9,w)
x=new A.aq(A.fG(A.f(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.ca(B.P,w,w,B.u,w,w,B.al,w,w,B.d9)
x=new A.aq(A.bH(A.f(d,w,w,w,w,w,w,w),e,x),w)}return A.aA(x,52,w)},
dlF(d,e,f,g){var x=null,w=y.p,v=A.a([new A.cM(1,B.aT,A.f(d,x,x,x,x,B.c0,B.a5,x),x)],w)
if(g)B.e.n(v,A.a([B.cf,D.RH],w))
v=A.a([new A.cn(d,76,e,!1,!0,x),B.av,A.z(v,B.r,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.an,A.f(f,x,x,x,x,B.G,B.a5,x)],w))
return A.bn(B.aj,A.a([new A.I(B.hJ,A.bY(A.x(v,B.r,B.h,B.i),x,x),x),D.bUd],w),B.y,B.aq,x)},
d_g(d,e){var x,w,v=null,u=A.aK(d,B.dP,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.Z)
w.push(e[x])
B.e.n(s,w)}return A.bN(!0,new A.ea(new A.aY(0,1/0,0,u.a.b*0.9),A.e8(A.x(s,B.C,B.h,B.i),B.y,v,v,B.ar,v,B.ax),v),v,B.a4,!1)},
ag8:function ag8(d){this.a=d},
dpZ(d){var x,w,v,u
for(x=new A.co(d),w=y.V,x=new A.ad(x,x.gA(0),w.i("ad<Y.E>")),w=w.i("Y.E"),v=0;x.p();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bHB[B.k.az(v,5)]},
dgS(d,e,f,g,h,i,j){return new C.at9(d,i,f,e,g,j,h,null)},
B5:function B5(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
at9:function at9(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b6A:function b6A(d,e){this.a=d
this.b=e},
b6B:function b6B(d,e){this.a=d
this.b=e},
b6D:function b6D(){},
b6C:function b6C(d){this.a=d},
b6z:function b6z(d,e){this.a=d
this.b=e},
TV:function TV(d,e){this.c=d
this.a=e},
MA:function MA(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aiD:function aiD(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
cka:function cka(d,e){this.a=d
this.b=e},
bwH:function bwH(d,e){this.a=d
this.b=e},
b4o:function b4o(){},
b4p:function b4p(){},
aqC:function aqC(){},
KC:function KC(){},
b7g:function b7g(d,e){this.a=d
this.b=e},
ag7:function ag7(){},
dtV(d,e,f,g,h,i,j,k){return new C.a8P(A.e9G(C.eay(),i,j),d,g,h,e,A.aq_(e),f,i.i("@<0>").bb(j).bb(k).i("a8P<1,2,3>"))},
brR(d,e,f,g,h,i,j,k,l,m){return new A.zm(d,h,f,j,k,g,e,i,l.i("@<0>").bb(m).i("zm<1,2>"))},
a8P:function a8P(d,e,f,g,h,i,j,k){var _=this
_.as=d
_.at=e
_.b=f
_.c=g
_.d=h
_.e=i
_.f=j
_.$ti=k}},D,S,T,U
J=c[1]
A=c[0]
B=c[2]
H=c[439]
I=c[492]
K=c[212]
L=c[296]
M=c[178]
E=c[260]
N=c[195]
O=c[194]
P=c[284]
F=c[252]
Q=c[179]
G=c[250]
R=c[491]
C=a.updateHolder(c[135],C)
D=c[264]
S=c[435]
T=c[453]
U=c[462]
C.Kw.prototype={
gau(d){return this.c}}
C.Qf.prototype={
t(d){var x=null,w=A.W(18),v=A.W(18)
return A.fN(!1,w,!0,new A.I(B.fx,A.x(A.a([A.v(x,A.b3(this.c,$.aL,x,x,26),B.m,x,x,new A.L(B.ab,x,x,v,x,x,B.x),x,58,x,x,x,x,58),B.av,A.f(this.d,x,x,x,x,B.hx,x,x)],y.p),B.r,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bT1(this,d),x,x,x,x,x,x,x)}}
C.a1s.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bAH[x]
v=new A.b2(14,14)
s.push(A.fN(!1,new A.cb(v,v,v,v),!0,new A.I(B.mH,A.a6U(w,B.jg,u,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cQ9(d,w),u,u,u,u,u,u,u))}return new A.I(D.avB,A.x(A.a([D.ceF,B.R,A.M3(1,s,4,8,8,u,B.ev,!0)],t),B.A,B.h,B.I),u)}}
C.QV.prototype={
P(){return new C.ahK(new A.aO(B.aw,$.ae()),F.hk)}}
C.ahK.prototype={
ac(){this.an()
this.JL("")},
q(){var x=this.d
x.a_$=$.ae()
x.W$=0
this.a8()},
JL(d){return this.bqz(d)},
bqz(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$JL=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.m(new C.c9e(s))
v=3
m=B.f.C(d)
l=m.length===0
r=l?"trending":"search"
k=A.o(r)
q=A.J(y.N,y.z)
J.b6(q,"api_key","hesiTgROn0yX7ND3qxoBYcYGpMAouZKa")
J.b6(q,"limit","24")
J.b6(q,"rating","pg")
l=!l
if(l)J.b6(q,"q",m)
if(l)J.b6(q,"lang","pt")
p=A.ao0("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.b0U(p,null),$async$JL)
case 6:o=f
q=o
n=y.j.a(J.i(y.P.a(B.bo.iV(0,A.jy(A.jv(q.e)).bQ(0,q.w),null)),"data"))
s.m(new C.c9f(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.m(new C.c9g(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.m(new C.c9h(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$JL,w)},
t(d){var x=this,w=null,v=A.aK(d,w,y.w).w,u=A.cv(w,B.ae,!1,w,!0,B.y,w,A.cz(),x.d,w,w,w,w,w,2,D.aIw,B.a2,!0,w,!0,w,!1,w,B.aF,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gb_B(),w,!1,w,w,!1,w,!0,w,B.ar,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.aC,w,B.b3,w,B.uk,w,w),t=x.r
if(t!=null)t=A.bY(A.f(t,w,w,w,w,B.nG,B.a5,w),w,w)
else t=x.f?D.c2R:O.bh4(D.c3f,new C.c9j(x),x.e.length,w,w,!1)
return A.aA(new A.I(D.avz,A.x(A.a([u,B.ag,A.T(t,1),B.av,D.afS],y.p),B.A,B.h,B.i),w),v.a.b*0.62,w)}}
C.TU.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aK(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.aL(s.c,"asset:"))return A.a6U(B.f.b6(s.c,6),B.jg,120,r,120)
if(p==="image"||p==="gif")return A.cZ(r,A.eZ(A.W(16),new A.ea(new A.aY(0,q,0,320),A.h5(s.c,new C.b6v(q),B.ba,r,new C.b6w(q),r,r),r)),B.a2,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b6x(s,d),r,r,r,r,r,r,!1,B.aR)
p=A.W(16)
x=s.f
w=x?$.aL:B.ab
v=A.W(16)
u=A.b3(R.R3,x?B.u:$.aL,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.f(t,2,B.N,r,r,A.aI(r,r,x?B.u:B.z,r,r,r,r,r,r,r,r,13,r,r,B.B,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fN(!1,p,!0,A.v(r,A.z(A.a([u,B.a7,new A.cM(1,B.aT,t,r),B.b2,A.b3(B.rO,x?B.u:B.a1,r,r,18)],y.p),B.r,B.h,B.I,0,r),B.m,r,new A.aY(0,q,0,1/0),new A.L(w,r,r,v,r,r,B.x),r,r,r,D.av3,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b6y(s),r,r,r,r,r,r,r)},
gau(d){return this.e}}
C.xk.prototype={
d3(){var x=this,w=y.T,v=A.f9(x).E(A.cH($.bb(),new C.bNR(),y.D,w),w)
A.f9(x).Qb(new C.bNS(x))
if(v==null)return B.ae
w=$.O().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.Og(0,"typing:"+x.x,B.zM).bIY(new C.bNT(x,v),"typing")
w.S4(0)
x.y=w
x.Q=A.qR(B.hI,new C.bNU(x))
return B.ae},
aoK(){var x,w=this,v=w.z
v.es(v,new C.bNO(new A.a9(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c2(v,v.r,v.e,A.w(v).i("c2<2>"));v.p();)x.push(v.d.a)
if(x.length!==J.aV(w.ga3(0))||!B.e.dY(x,J.dLz(w.ga3(0))))w.sa3(0,x)},
agJ(d){var x,w=this,v=w.y,u=A.f9(w).X(0,$.bb(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.a9(Date.now(),0,!1)
if(x.cm(w.as).a<2e6)return
w.as=x
v.aip(0,"typing",A.U(["id",t,"name",d],y.N,y.z),B.IT).cR(new C.bNX(),new C.bNY(),y.H)},
cW(d){var x=this.y,w=A.f9(this).X(0,$.bb(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.a9(A.jC(0,0),0,!1)
x.aip(0,"typing",A.U(["id",v,"stop",!0],y.N,y.z),B.IT).cR(new C.bNV(),new C.bNW(),y.H)}}
C.CN.prototype={}
C.ata.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cn(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.cM(1,B.aT,A.f(s.c,1,B.N,r,r,B.Q,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.cf,D.RH],x))
w=A.a([A.z(w,B.r,B.h,B.i,0,r)],x)
v=s.y
if(v!=null){u=A.W(999)
w.push(new A.I(B.wf,A.v(r,A.f(v,1,r,r,r,B.jR,r,r),B.m,r,r,new A.L(B.ea,r,r,u,r,r,B.x),r,r,r,B.ll,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.f(v,1,B.N,r,r,A.aI(r,r,B.a1,r,r,r,r,r,r,r,r,13,r,r,B.bc,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.z(A.a([q,B.a3,A.T(A.x(w,B.A,B.h,B.I),1)],x),B.r,B.h,B.i,0,r)
q=A.aK(d,B.aJ,y.w).w
w=new C.b6K().$3(B.il,"Voltar",new C.b6H(d))
v=s.r
w=A.a([w,B.a3,A.T(v==null?t:A.as(t,v,r),1)],x)
B.e.n(w,A.a([B.a3,A.Mx(A.v(B.E,T.RC,B.m,r,r,r,r,44,r,r,r,r,44),r,new C.b6I(s),new C.b6J(s),r,D.bUa,"Mais op\xe7\xf5es",y.N)],x))
return A.v(r,A.x(A.a([A.z(w,B.r,B.h,B.i,0,r)],x),B.C,B.h,B.I),B.m,r,r,B.i7,r,r,r,new A.Z(20,q.r.b+20,20,14),r,r,r)},
gau(d){return this.c}}
C.ag8.prototype={
t(d){return B.ad}}
C.B5.prototype={
t(d){var x=null,w=A.aK(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.z:B.u,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.I(E.Pp,A.f(v,x,x,x,x,A.aI(x,x,C.dpZ(v),x,x,x,x,x,x,x,x,12,x,x,B.B,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.f(this.c,x,x,x,x,A.aI(x,x,s?B.u:B.z,x,x,x,x,x,x,x,x,15,x,x,B.bm,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.ea(new A.aY(0,w.a.a*0.78,0,1/0),A.v(x,A.x(o,B.A,B.h,B.I),B.m,x,x,new A.L(r,x,x,new A.cb(G.zE,G.zE,new A.b2(q,q),new A.b2(p,p)),x,x,B.x),x,x,x,new A.Z(14,t,14,10),x,x,x),x)}}
C.at9.prototype={
amo(d){if(!Q.IC(this.c.a.a)){d.S(y.q).f.a2(D.c4e)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.as(A.v(B.E,I.FM,B.m,t,t,B.iI,t,44,t,t,t,t,44),u.e,t),B.a7],s))
x=A.W(24)
w=A.aX(B.z,B.K,1.5)
r.push(A.T(A.v(B.b9,A.cv(t,B.ae,!1,t,!0,B.y,t,A.cz(),u.c,t,t,t,t,t,2,A.j9(t,B.aK,t,B.a4,t,t,t,t,!0,B.aK,t,t,t,t,t,t,!1,t,t,t,t,B.aK,t,t,t,t,t,t,t,t,B.m2,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a2,!0,t,!0,t,!1,t,B.aF,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b6A(u,d),t,!1,t,t,!1,t,!0,t,B.ar,t,t,t,t,t,t,t,t,t,t,t,B.dC,!0,B.aC,t,B.b3,t,B.acj,t,t),B.m,t,t,new A.L(B.u,t,w,x,t,t,B.x),t,48,t,B.cp,t,t,t),1))
r.push(B.a7)
r.push(A.bk(t,!0,t,A.as(A.v(B.E,D.aGU,B.m,t,t,B.iI,t,44,t,t,t,t,44),new C.b6B(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a9,t))
v=A.z(r,B.r,B.h,B.i,0,t)
r=A.a([new A.eS(0,B.cS,B.z.cC(0.12),B.kB,24)],y.E)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aA(A.Gl(B.y,new C.b6C(u),w,t,B.h8,B.bC,new C.b6D()),34,t),B.ag],s))
x.push(v)
return A.v(t,A.bN(!0,new A.I(B.eD,A.x(x,B.C,B.h,B.I),t),t,D.auv,!1),B.m,t,t,new A.L(B.u,t,t,B.o_,r,t,B.x),t,t,t,t,t,t,t)}}
C.TV.prototype={
t(d){var x=null,w=this.c
return A.Tl(B.fn,w==null?F.ab2:new A.I(D.avE,A.bY(A.f(w,x,x,x,x,B.m5,x,x),x,x),x),B.c3,B.aO)}}
C.MA.prototype={
P(){return new C.aiD()}}
C.aiD.prototype={
ac(){var x,w=this
w.an()
x=w.a
w.e=x.d
x.c.al(0,w.ga4t())},
bl(d){var x,w,v=this
v.bC(d)
x=d.c
if(x!==v.a.c){w=v.ga4t()
x.a0(0,w)
v.a.c.al(0,w)}if(!v.d)v.e=v.a.d},
q(){this.a.c.a0(0,this.ga4t())
this.a8()},
b_E(){var x,w=this,v=w.a.c.f
if(v.length===0)return
v=B.e.gd5(v).at
v.toString
x=v>300
if(x!==w.d)w.m(new C.cka(w,x))},
bec(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aK(x,null,y.w).w
w=this.a
if(x.ax)w.c.h4(0)
else w.c.ii(0,B.dS,U.E7)},
t(d){var x,w,v,u=this,t=null,s=B.k.a7(u.a.d-u.e,0,99),r=y.p,q=A.a([A.hN(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.v(B.E,D.aGP,B.m,t,t,D.aiT,t,44,t,t,t,t,44)],r)
if(x){x=A.W(10)
v=A.aX(B.z,B.K,2)
r.push(A.bQ(t,A.v(B.E,A.f(""+s,t,t,t,t,B.hx,t,t),B.m,t,B.mn,new A.L(B.u,t,v,x,t,t,B.x),t,20,t,P.Ez,t,t,t),t,t,t,-6,-6,t))}q.push(A.bQ(16,A.bk(t,!0,t,A.as(A.bn(B.aj,r,B.m,B.aq,t),u.gbeb(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a9,t),t,t,t,20,t,t))}return A.bn(B.aj,q,B.y,B.aq,t)}}
C.bwH.prototype={
J(){return"PopupMenuPosition."+this.b}}
C.b4o.prototype={
$1(d){return A.mn(d,null,!0,null,null,y.S,y.z)},
ga_4(d){return D.ajV},
aDA(d,e,f,g,h){return this.ga_4(this).$3$1(e,f,g,h)}}
C.b4p.prototype={
$3$1(d,e,f,g){return C.dtV(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.aqC.prototype={}
C.KC.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b7g(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.ag7.prototype={}
C.a8P.prototype={}
var z=a.updateTypes(["~()","a1s(N)","QV(N)","E<~>(c)","q<c>()","xk(c)","zm<0^,1^>(0^(){$allTransitiveDependencies!D<hs>?,argument!P?,dependencies!D<hs>?,from!lh?,isAutoDispose!C,name!c?,retry!bC?(u,P)?})<ft<1^>,P?>"])
C.d7v.prototype={
$1(d){var x=null,w=y.p
return new A.I(D.aw9,A.x(A.a([A.z(A.a([new C.Qf(B.iU,"Foto","photo",x),new C.Qf(D.aFh,"Ficheiro","file",x),new C.Qf(L.ks,"Sticker","sticker",x),new C.Qf(D.aFa,"GIF","gif",x)],w),B.r,B.a3b,B.i,0,x)],w),B.r,B.h,B.I),x)},
$S:43}
C.d7w.prototype={
$1(d){return D.cyg},
$S:z+1}
C.d7x.prototype={
$1(d){return D.cvu},
$S:z+2}
C.bT1.prototype={
$0(){return A.ag(this.b,!1).ag(this.a.e)},
$S:0}
C.cQ9.prototype={
$0(){return A.ag(this.a,!1).ag(this.b)},
$S:0}
C.c9e.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c9f.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bc(this.b,y.P),v=A.w(w),w=new A.ad(w,w.gA(w),v.i("ad<Y.E>")),u=y.f,v=v.i("Y.E");w.p();){t=w.d
x=t==null?v.a(t):t
J.b4(s,new A.S(A.a0(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_width_small")),"url")),A.a0(J.i(u.a(J.i(u.a(J.i(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c9g.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c9h.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c9j.prototype={
$2(d,e){var x=null,w=this.a
return A.fN(!1,x,!0,A.eZ(A.W(10),A.h5(w.e[e].a,x,B.ba,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c9i(w,d,e),x,x,x,x,x,x,x)},
$S:1398}
C.c9i.prototype={
$0(){return A.ag(this.b,!1).ag(this.a.e[this.c].b)},
$S:0}
C.b6x.prototype={
$0(){var x=y.H
return A.ag(this.b,!1).eE(A.nJ(new C.b6u(this.a),null,x),x)},
$S:0}
C.b6u.prototype={
$1(d){var x=null
return A.iY(A.dgA(B.at,x,B.u,x),B.at,A.bY(K.dhX(B.a4,A.kV(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1399}
C.b6w.prototype={
$3(d,e,f){return f==null?e:A.zO(0,180,0,this.a)},
$C:"$3",
$R:3,
$S:1400}
C.b6v.prototype={
$3(d,e,f){var x=null
return A.v(x,D.aH5,B.m,B.ab,x,x,x,120,x,x,x,x,this.a)},
$S:48}
C.b6y.prototype={
$0(){return A.mG(A.de(this.a.c,0,null),B.hh,null)},
$S:0}
C.bNR.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bNS.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.av(0)
x=w.y
w.y=null
if(x!=null){w=$.O().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yZ(x).cR(new C.bNP(),new C.bNQ(),y.H)}},
$S:0}
C.bNP.prototype={
$1(d){},
$S:93}
C.bNQ.prototype={
$1(d){},
$S:14}
C.bNT.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.e7(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.y(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.y(t.h(0,"name"))
x=u==null?null:B.f.C(u)
u=this.a
w=u.z
if(J.r(t.h(0,"stop"),!0))w.K(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.S(v,new A.a9(Date.now(),0,!1).cq(5e6)))}u.aoK()},
$S:315}
C.bNU.prototype={
$1(d){return this.a.aoK()},
$S:59}
C.bNO.prototype={
$2(d,e){return e.b.eq(this.a)},
$S:1401}
C.bNX.prototype={
$1(d){},
$S:266}
C.bNY.prototype={
$1(d){},
$S:14}
C.bNV.prototype={
$1(d){},
$S:266}
C.bNW.prototype={
$1(d){},
$S:14}
C.deO.prototype={
$1(d){return B.e.gI(d.split(" "))},
$S:23}
C.de1.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.G)(x),++v){u=x[v]
t=B.f.C(u.b)
t=A.f(t.length===0?"Anexo":t,2,B.N,r,r,B.KA,r,r)
s=u.d
s=s==null?r:A.f(s,r,r,r,r,r,r,r)
p.push(A.k7(!1,B.a4,r,r,!0,r,r,r,!0,r,D.aGO,r,r,r,r,new C.de0(d,u),!1,r,r,r,r,r,s,r,t,r,E.Rw,r))}return A.bN(!0,new A.I(D.avC,A.x(A.a([D.chR,B.am,D.cj2,B.O,new A.cM(1,B.aT,A.d6(p,r,r,r,!1,!0),r)],q),B.A,B.h,B.I),r),r,B.a4,!0)},
$S:31}
C.de0.prototype={
$0(){return A.ag(this.a,!1).ag(this.b)},
$S:0}
C.b6K.prototype={
$3(d,e,f){var x=null
return A.lW(A.as(A.v(B.E,d,B.m,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1402}
C.b6H.prototype={
$0(){return A.i2(this.a,!1)},
$S:0}
C.b6J.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.G)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b6I.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.G)(x),++u){t=x[u].a
r.push(A.bwG(A.f(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bU2)
return r},
$S:84}
C.b6A.prototype={
$1(d){return this.a.amo(this.b)},
$S:3}
C.b6B.prototype={
$0(){return this.a.amo(this.b)},
$S:0}
C.b6D.prototype={
$2(d,e){return B.a7},
$S:86}
C.b6C.prototype={
$2(d,e){var x=null,w=this.a,v=A.W(17),u=A.aX(B.z,B.K,1.5)
return A.as(A.v(B.E,A.f(w.w[e],x,x,x,x,B.da,x,x),B.m,x,x,new A.L(B.u,x,u,v,x,x,B.x),x,34,x,B.c9,x,x,x),new C.b6z(w,e),x)},
$S:139}
C.b6z.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.cka.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b7g.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("KC.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.ahK.prototype,"gb_B","JL",3)
w(C,"ebz","dYp",5)
v(C.xk.prototype,"gik","d3",4)
var t
v(t=C.aiD.prototype,"ga4t","b_E",0)
v(t,"gbeb","bec",0)
u(C,"eay",1,function(){return{$allTransitiveDependencies:B.d4,argument:B.d4,dependencies:B.d4,from:B.d4,isAutoDispose:B.d4,name:B.d4,retry:B.d4}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["brR",function(d,e,f,g,h,i,j,k){return C.brR(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.brR(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.brR(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.P,[C.Kw,C.CN,C.b4o,C.b4p,C.aqC])
w(A.bs,[C.d7v,C.d7w,C.d7x,C.b6u,C.b6w,C.b6v,C.bNR,C.bNP,C.bNQ,C.bNT,C.bNU,C.bNX,C.bNY,C.bNV,C.bNW,C.deO,C.de1,C.b6K,C.b6J,C.b6I,C.b6A])
w(A.F,[C.Qf,C.a1s,C.TU,C.ata,C.ag8,C.B5,C.at9,C.TV])
w(A.bM,[C.bT1,C.cQ9,C.c9e,C.c9f,C.c9g,C.c9h,C.c9i,C.b6x,C.b6y,C.bNS,C.de0,C.b6H,C.b6B,C.b6z,C.cka,C.b7g])
w(A.K,[C.QV,C.MA])
w(A.a1,[C.ahK,C.aiD])
w(A.ci,[C.c9j,C.bNO,C.b6D,C.b6C])
v(C.xk,A.ft)
v(C.bwH,A.fe)
v(C.ag7,A.lh)
v(C.KC,C.ag7)
v(C.a8P,C.KC)
x(C.ag7,C.aqC)})()
A.bt(b.typeUniverse,JSON.parse('{"a1s":{"F":[],"e":[],"h":[]},"QV":{"K":[],"e":[],"h":[]},"Qf":{"F":[],"e":[],"h":[]},"ahK":{"a1":["QV"]},"TU":{"F":[],"e":[],"h":[]},"xk":{"ft":["q<c>"]},"ata":{"F":[],"e":[],"h":[]},"ag8":{"F":[],"e":[],"h":[]},"MA":{"K":[],"e":[],"h":[]},"B5":{"F":[],"e":[],"h":[]},"at9":{"F":[],"e":[],"h":[]},"TV":{"F":[],"e":[],"h":[]},"aiD":{"a1":["MA"]},"KC":{"lh":[],"hs":[],"J0":[],"mp":[]},"a8P":{"KC":["1","2","2","3","2","zm<1,2>"],"lh":[],"hs":[],"J0":[],"mp":[],"KC.0":"1"}}'))
A.a1I(b.typeUniverse,JSON.parse('{"aqC":5,"ag7":6}'))
var y=(function rtii(){var x=A.B
return{D:x("cI"),V:x("co"),E:x("p<eS>"),X:x("p<qz<c>>"),L:x("p<+(c,c)>"),s:x("p<c>"),p:x("p<e>"),j:x("q<@>"),P:x("a2<c,@>"),f:x("a2<@,@>"),w:x("dw"),S:x("ft<@>"),F:x("+(c,a9)"),C:x("CN"),N:x("c"),q:x("dh"),z:x("@"),r:x("u"),B:x("Kw?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cir=new A.A("Powered by GIPHY",null,H.Ky,null,null,null,null,null,null,null)
D.afS=new A.cX(B.e6,null,null,D.cir,null)
D.aiT=new A.L(B.z,null,null,null,B.fC,null,B.as)
D.MU=new C.b4o()
D.ajV=new C.b4p()
D.auv=new A.Z(0,0,0,24)
D.av3=new A.Z(12,10,14,10)
D.avz=new A.Z(16,16,16,12)
D.avB=new A.Z(16,16,16,24)
D.avC=new A.Z(16,16,16,8)
D.avE=new A.Z(16,2,16,8)
D.aw9=new A.Z(20,18,20,24)
D.axa=new A.Z(8,12,8,12)
D.aFa=new A.b8(57404,"HeroiconsSolid",null,!1)
D.aFh=new A.b8(57436,"HeroiconsSolid",null,!1)
D.aGO=new A.b0(B.fy,null,B.a1,null,null,null)
D.aF0=new A.b8(57347,"HeroiconsSolid",null,!1)
D.aGP=new A.b0(D.aF0,20,B.u,null,null,null)
D.aGU=new A.b0(B.mU,20,B.u,null,null,null)
D.aH5=new A.b0(B.iU,null,B.a1,null,null,null)
D.RH=new A.b0(B.ij,18,B.P,null,"Verificado",null)
D.aFQ=new A.b0(B.wQ,null,null,null,null,null)
D.aIw=new A.dI(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aFQ,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bAH=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bDe=x([],A.B("p<dxI>"))
D.bDk=x([],A.B("p<+(c,~())>"))
D.app=new A.a6(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.J)
D.aq6=new A.a6(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.J)
D.ar0=new A.a6(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.J)
D.apM=new A.a6(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.J)
D.bHB=x([D.app,B.ec,D.aq6,D.ar0,D.apM],A.B("p<a6>"))
D.bU2=new A.k9("report",!0,S.adq,null,A.B("k9<c>"))
D.bUa=new C.bwH(1,"under")
D.cuw=new C.ag8(null)
D.bUd=new A.es(null,0,0,null,null,null,D.cuw,null)
D.c2R=new N.D1(12,3,null)
D.c3f=new A.D4(3,6,6,1,null)
D.ci8=new A.A("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.c4e=new A.bL(D.ci8,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.y,null)
D.ckb=new A.A("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.c4k=new A.bL(D.ckb,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.y,null)
D.cgK=new A.A("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.c4N=new A.bL(D.cgK,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.y,null)
D.ceF=new A.A("Stickers",null,B.Q,null,null,null,null,null,null,null)
D.chR=new A.A("Que mensagem queres denunciar?",null,B.hw,null,null,null,null,null,null,null)
D.cj2=new A.A("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.G,null,null,null,null,null,null,null)
D.cvu=new C.QV(null)
D.cyg=new C.a1s(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eqB","Ey",()=>D.MU.aDA(0,C.ebz(),A.B("xk"),A.B("q<c>"),y.N))})()};
(a=>{a["fEpYb95gAfABwPh4riY9moXxzhc="]=a.current})($__dart_deferred_initializers__);