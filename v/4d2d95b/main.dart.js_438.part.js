((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,E,L,M,N,O,P,C={
dIK(){var x,w=$.I4(),v=J.nN(16,y.N)
for(x=0;x<16;++x)v[x]=B.f.aP(B.j.hC(w.py(256),16),2,"0")
return B.e.hg(v)},
aVc(d,e,f){var x=0,w=A.n(y.N),v,u,t,s,r,q
var $async$aVc=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:r=$.P()
q=r.b
q===$&&A.b()
q=q.gbq().e.a
u=(q==null?null:q.r).a
t=B.f.u(e,".")?B.e.ga5(e.split(".")).toLowerCase():"bin"
s=u+"/"+C.dIK()+"."+t
q=r.b.ay
q===$&&A.b()
q=q.S("chat-attachments")
x=3
return A.d(q.ye(s,d,new A.qB("3600",!1,f)),$async$aVc)
case 3:r=r.b.ay
r===$&&A.b()
v=r.S("chat-attachments").Cf(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aVc,w)},
des(d){var x,w=B.e.ga5(d.split(".")).toLowerCase()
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
rG(d){var x=0,w=A.n(y.B),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$rG=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:l=y.N
x=3
return A.d(A.bO(null,new C.cO6(),!1,d,!0,!1,null,l),$async$rG)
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
return A.d(new A.mY().aBs(85,2048,B.fJ),$async$rG)
case 10:u=f
if(u==null){v=null
x=1
break}x=11
return A.d(u.kb(),$async$rG)
case 11:t=f
s=u.b
if(s.length===0)s="foto.jpg"
r=B.f.fb(s.toLowerCase(),".gif")?"gif":"image"
j=C
x=12
return A.d(C.aVc(t,s,C.des(s)),$async$rG)
case 12:v=new j.IE(f,r,s)
x=1
break
case 7:x=13
return A.d($.dj3().xU(D.bz_,null,null),$async$rG)
case 13:q=f
if(q==null){v=null
x=1
break}x=14
return A.d(q.kb(),$async$rG)
case 14:t=f
l=q.b
if(l.length===0)l="ficheiro"
if(t.length>15728640){if(d.e!=null)d.O(y.q).f.a3(D.bZl)
v=null
x=1
break}p=l.toLowerCase()
o=B.e.c8(A.a([".jpg",".jpeg",".png",".webp",".heic"],y.s),B.f.gbtD(p))
if(B.f.fb(p,".gif"))r="gif"
else r=o?"image":"file"
j=C
x=15
return A.d(C.aVc(t,l,C.des(l)),$async$rG)
case 15:v=new j.IE(f,r,l)
x=1
break
case 8:x=16
return A.d(A.bO(null,new C.cO7(),!1,d,!0,!1,null,l),$async$rG)
case 16:n=f
v=n==null?null:new C.IE("asset:"+n,"sticker",null)
x=1
break
case 9:x=17
return A.d(A.bO(null,new C.cO8(),!1,d,!0,!0,null,l),$async$rG)
case 17:m=f
v=m==null?null:new C.IE(m,"gif","GIF")
x=1
break
case 5:v=null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rG,w)},
IE:function IE(d,e,f){this.a=d
this.b=e
this.c=f},
cO6:function cO6(){},
cO7:function cO7(){},
cO8:function cO8(){},
Od:function Od(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bKc:function bKc(d,e){this.a=d
this.b=e},
ZB:function ZB(d){this.a=d},
cyT:function cyT(d,e){this.a=d
this.b=e},
OQ:function OQ(d){this.a=d},
ae0:function ae0(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
c_l:function c_l(d){this.a=d},
c_m:function c_m(d,e){this.a=d
this.b=e},
c_n:function c_n(d){this.a=d},
c_o:function c_o(d){this.a=d},
c_q:function c_q(d){this.a=d},
c_p:function c_p(d,e,f){this.a=d
this.b=e
this.c=f},
Rx:function Rx(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b_Y:function b_Y(d,e){this.a=d
this.b=e},
b_V:function b_V(d){this.a=d},
b_X:function b_X(d){this.a=d},
b_W:function b_W(d){this.a=d},
b_Z:function b_Z(d){this.a=d},
dAM(d){return new C.w2(d,A.E(y.N,y.F),new A.aa(A.jj(0,0),0,!1))},
d0Z(d){var x,w=J.a6(d)
if(w.gY(d))return null
x=w.dm(d,new C.cUA(),y.N).bw(0)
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
bEP:function bEP(){},
bEQ:function bEQ(d){this.a=d},
bEN:function bEN(){},
bEO:function bEO(){},
bER:function bER(d,e){this.a=d
this.b=e},
bES:function bES(d){this.a=d},
bEM:function bEM(d){this.a=d},
bEV:function bEV(){},
bEW:function bEW(){},
bET:function bET(){},
bEU:function bEU(){},
cUA:function cUA(){},
a_E(d,e,f,g,h){var x=0,w=A.n(y.H),v,u,t
var $async$a_E=A.j(function(i,j){if(i===1)return A.k(j,w)
for(;;)switch(x){case 0:if(h.length===0){d.O(y.q).f.a3(D.bZJ)
x=1
break}x=3
return A.d(A.bO(null,new C.cTU(A.dl(h,0,A.ek(12,"count",y.r),A.a8(h).c).bw(0)),!1,d,!0,!0,null,y.C),$async$a_E)
case 3:u=j
if(u==null||d.e==null){x=1
break}t=u.a
x=4
return A.d(K.wv(d,e,f,u.c,u.d,g,t),$async$a_E)
case 4:case 1:return A.l(v,w)}})
return A.m($async$a_E,w)},
B9:function B9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cTU:function cTU(d){this.a=d},
cTT:function cTT(d,e){this.a=d
this.b=e},
cWu(d,e,f,g,h,i,j,k,l){return new C.aog(g,d,k,h,i,e,j,l,f,null)},
aog:function aog(d,e,f,g,h,i,j,k,l,m){var _=this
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
b0a:function b0a(){},
b07:function b07(d){this.a=d},
b09:function b09(d){this.a=d},
b08:function b08(d){this.a=d},
cHb(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<3;++x){w=A.a([],s)
if(x>0)w.push(B.ae)
v=new A.b8(16,16)
u=d[x]
w.push(new A.bG(1,B.ap,A.y(t,A.w(A.a([A.i(u.a,1,B.S,t,t,B.ca,t,t),B.aK,A.i(u.b,t,t,t,t,B.bp,B.a4,t)],s),B.u,B.h,B.k),B.r,t,t,new A.R(B.al,t,t,new A.cH(v,v,v,v),t,t,B.z),t,t,t,D.atW,t,t,t),t))
B.e.n(r,w)}return A.K(r,B.u,B.h,B.k,0,t)},
al_(d,e,f){var x,w=null
if(f){x=A.hk(w,w,w,w,w,w,w,w,w,B.y,w,w,w,w,B.ad,B.bi,w,w,B.d8,w)
x=new A.an(A.hv(A.i(d,w,w,w,w,w,w,w),e,x),w)}else{x=A.cc(B.a2,w,w,B.t,w,w,B.ad,w,w,B.d8)
x=new A.an(A.bC(A.i(d,w,w,w,w,w,w,w),e,x),w)}return A.aB(x,52,w)},
d_W(d,e,f,g){var x=null,w=y.p,v=A.a([new A.d_(1,B.b4,A.i(d,x,x,x,x,B.ca,B.a4,x),x)],w)
if(g)B.e.n(v,A.a([B.dQ,D.Ph],w))
v=A.a([new A.cj(d,76,e,!1,!0,x),B.aC,A.K(v,B.u,B.h,B.I,0,x)],w)
if(f.length!==0)B.e.n(v,A.a([B.aK,A.i(f,x,x,x,x,B.L,B.a4,x)],w))
return A.bH(B.au,A.a([new A.Q(B.iX,A.bV(A.w(v,B.u,B.h,B.k),x,x),x),D.bPf],w),B.x,B.ay,x)},
cGT(d,e){var x,w,v=null,u=A.aR(d,B.dp,y.w).w,t=y.p,s=A.a([],t)
for(x=0;x<e.length;++x){w=A.a([],t)
if(x>0)w.push(B.a_)
w.push(e[x])
B.e.n(s,w)}return A.bE(!0,new A.dX(new A.aQ(0,1/0,0,u.a.b*0.9),A.e_(A.w(s,B.E,B.h,B.k),B.x,v,B.ao,v,B.av),v),v,B.Y,!1)},
acs:function acs(d){this.a=d},
d3S(d){var x,w,v,u
for(x=new A.cf(d),w=y.E,x=new A.af(x,x.gA(0),w.i("af<U.E>")),w=w.i("U.E"),v=0;x.q();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&2147483647}return D.bDm[B.j.aD(v,5)]},
cWt(d,e,f,g,h,i,j){return new C.aof(d,i,f,e,g,j,h,null)},
zC:function zC(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aof:function aof(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b00:function b00(d,e){this.a=d
this.b=e},
b01:function b01(d,e){this.a=d
this.b=e},
b03:function b03(){},
b02:function b02(d){this.a=d},
b0_:function b0_(d,e){this.a=d
this.b=e},
Ry:function Ry(d,e){this.c=d
this.a=e},
Kz:function Kz(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aeL:function aeL(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
c8E:function c8E(d,e){this.a=d
this.b=e},
boO:function boO(d,e){this.a=d
this.b=e},
aYP:function aYP(){},
aYQ:function aYQ(){},
alQ:function alQ(){},
II:function II(){},
b0G:function b0G(d,e){this.a=d
this.b=e},
acr:function acr(){},
d7F(d,e,f,g,h,i,j,k){return new C.a5y(A.dMz(C.dNi(),i,j),d,g,h,e,A.alo(e),f,i.i("@<0>").b7(j).b7(k).i("a5y<1,2,3>"))},
bjN(d,e,f,g,h,i,j,k,l,m){return new A.xZ(d,h,f,j,k,g,e,i,l.i("@<0>").b7(m).i("xZ<1,2>"))},
a5y:function a5y(d,e,f,g,h,i,j,k){var _=this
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
G=c[381]
H=c[178]
I=c[250]
K=c[155]
E=c[229]
L=c[168]
M=c[260]
N=c[382]
O=c[156]
P=c[426]
C=a.updateHolder(c[121],C)
D=c[223]
Q=c[377]
R=c[392]
F=c[221]
S=c[398]
C.IE.prototype={
gan(d){return this.c}}
C.Od.prototype={
t(d){var x=null,w=A.a5(18),v=A.a5(18)
return A.fo(!1,w,!0,new A.Q(B.hF,A.w(A.a([A.y(x,A.b_(this.c,$.ay,x,x,26),B.r,x,x,new A.R(B.al,x,x,v,x,x,B.z),x,58,x,x,x,x,58),B.aC,A.i(this.d,x,x,x,x,B.iA,x,x)],y.p),B.u,B.h,B.I),x),x,!0,x,x,x,x,x,x,x,x,new C.bKc(this,d),x,x,x,x,x,x,x)}}
C.ZB.prototype={
t(d){var x,w,v,u=null,t=y.p,s=A.a([],t)
for(x=0;x<8;++x){w=D.bwD[x]
v=new A.b8(14,14)
s.push(A.fo(!1,new A.cH(v,v,v,v),!0,new A.Q(B.qa,A.asL(w,B.jG,u,u),u),u,!0,u,u,u,u,u,u,u,u,new C.cyT(d,w),u,u,u,u,u,u,u))}return new A.Q(D.asm,A.w(A.a([D.c7O,B.V,A.T1(1,s,4,8,8,u,B.e0,!0)],t),B.G,B.h,B.I),u)}}
C.OQ.prototype={
P(){return new C.ae0(new A.aL(B.at,$.ab()),D.im)}}
C.ae0.prototype={
af(){this.au()
this.HP("")},
m(){var x=this.d
x.a0$=$.ab()
x.X$=0
this.a9()},
HP(d){return this.bhe(d)},
bhe(d){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$HP=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:s.p(new C.c_l(s))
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
p=A.ajB("https","api.giphy.com","/v1/gifs/"+k,q)
x=6
return A.d(A.aVE(p,null),$async$HP)
case 6:o=f
q=o
n=y.j.a(J.h(y.P.a(B.bo.j6(0,A.jg(A.jd(q.e)).bJ(0,q.w),null)),"data"))
s.p(new C.c_m(s,n))
t.push(5)
x=4
break
case 3:v=2
i=u.pop()
s.p(new C.c_n(s))
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new C.c_o(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$HP,w)},
t(d){var x=this,w=null,v=A.aR(d,w,y.w).w,u=A.cz(w,B.aa,!1,w,!0,B.x,w,A.cA(),x.d,w,w,w,w,w,2,D.aF1,B.a1,!0,w,!0,w,!1,w,B.aE,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,x.gaTG(),w,!1,w,w,!1,w,!0,w,B.ao,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.az,w,B.b7,w,B.rW,w,w),t=x.r
if(t!=null)t=A.bV(A.i(t,w,w,w,w,B.mE,B.a4,w),w,w)
else t=x.f?D.bXU:A.as2(D.bYh,new C.c_q(x),x.e.length,w,w,!1)
return A.aB(new A.Q(D.ask,A.w(A.a([u,B.ac,A.a0(t,1),B.aC,D.ad1],y.p),B.G,B.h,B.k),w),v.a.b*0.62,w)}}
C.Rx.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=A.aR(d,r,y.w).w.a.a*0.62,p=s.d
if(p==="sticker"&&B.f.b2(s.c,"asset:"))return A.asL(B.f.bB(s.c,6),B.jG,120,120)
if(p==="image"||p==="gif")return A.d2(r,A.i5(A.a5(16),new A.dX(new A.aQ(0,q,0,320),A.iI(s.c,new C.b_W(q),B.bm,r,new C.b_X(q),r,r),r)),B.a1,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.b_Y(s,d),r,r,r,r,r,r,!1,B.b1)
p=A.a5(16)
x=s.f
w=x?$.ay:B.al
v=A.a5(16)
u=A.b_(P.OI,x?B.t:$.ay,r,r,r)
t=s.e
if(t==null)t="Ficheiro"
t=A.i(t,2,B.S,r,r,A.aM(r,r,x?B.t:B.y,r,r,r,r,r,r,r,r,13,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r)
return A.fo(!1,p,!0,A.y(r,A.K(A.a([u,B.ab,new A.d_(1,B.b4,t,r),B.b5,A.b_(B.vm,x?B.t:B.Z,r,r,18)],y.p),B.u,B.h,B.I,0,r),B.r,r,new A.aQ(0,q,0,1/0),new A.R(w,r,r,v,r,r,B.z),r,r,r,D.arR,r,r,r),r,!0,r,r,r,r,r,r,r,r,new C.b_Z(s),r,r,r,r,r,r,r)},
gan(d){return this.e}}
C.w2.prototype={
d_(){var x=this,w=y.T,v=A.eR(x).G(A.cy($.bc(),new C.bEP(),y.D,w),w)
A.eR(x).NM(new C.bEQ(x))
if(v==null)return B.aa
w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w=w.LW(0,"typing:"+x.x,B.yv).byv(new C.bER(x,v),"typing")
w.PD(0)
x.y=w
x.Q=A.rp(B.hE,new C.bES(x))
return B.aa},
akk(){var x,w=this,v=w.z
v.ee(v,new C.bEM(new A.aa(Date.now(),0,!1)))
x=A.a([],y.s)
for(v=new A.c3(v,v.r,v.e,A.u(v).i("c3<2>"));v.q();)x.push(v.d.a)
if(x.length!==J.aS(w.gZ(0))||!B.e.e3(x,J.dok(w.gZ(0))))w.sZ(0,x)},
acJ(d){var x,w=this,v=w.y,u=A.eR(w).a_(0,$.bc(),y.D).b,t=u==null?null:u.a
if(v==null||t==null)return
x=new A.aa(Date.now(),0,!1)
if(x.c6(w.as).a<2e6)return
w.as=x
v.aeo(0,"typing",A.S(["id",t,"name",d],y.N,y.z),B.GN).cD(new C.bEV(),new C.bEW(),y.H)},
cX(d){var x=this.y,w=A.eR(this).a_(0,$.bc(),y.D).b,v=w==null?null:w.a
if(x==null||v==null)return
this.as=new A.aa(A.jj(0,0),0,!1)
x.aeo(0,"typing",A.S(["id",v,"stop",!0],y.N,y.z),B.GN).cD(new C.bET(),new C.bEU(),y.H)}}
C.B9.prototype={}
C.aog.prototype={
t(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q==null)q=new A.cj(s.c,40,s.d,!1,!0,r)
x=y.p
w=A.a([new A.d_(1,B.b4,A.i(s.c,1,B.S,r,r,B.a5,r,r),r)],x)
if(s.z)B.e.n(w,A.a([B.dQ,D.Ph],x))
w=A.a([A.K(w,B.u,B.h,B.k,0,r)],x)
v=s.y
if(v!=null){u=A.a5(999)
w.push(new A.Q(B.q7,A.y(r,A.i(v,1,r,r,r,B.js,r,r),B.r,r,r,new A.R(B.dr,r,r,u,r,r,B.z),r,r,r,B.D_,r,r,r),r))}else{v=s.e
if(v!=null)w.push(A.i(v,1,B.S,r,r,A.aM(r,r,B.Z,r,r,r,r,r,r,r,r,13,r,r,B.b2,r,r,!0,r,r,r,r,r,r,r,r),r,r))}t=A.K(A.a([q,B.ag,A.a0(A.w(w,B.G,B.h,B.I),1)],x),B.u,B.h,B.k,0,r)
q=A.a([new A.f3(0,B.cV,B.y.cc(0.06),B.a1q,14)],y.V)
w=A.aR(d,B.b3,y.w).w
v=new C.b0a().$3(B.qn,"Voltar",new C.b07(d))
u=s.r
v=A.a([v,B.ag,A.a0(u==null?t:A.aI(t,u,r),1)],x)
B.e.n(v,A.a([B.ag,A.Kw(A.y(B.H,R.Pc,B.r,r,r,r,r,44,r,r,r,r,44),r,new C.b08(s),new C.b09(s),r,D.bPb,"Mais op\xe7\xf5es",y.N)],x))
return A.y(r,A.w(A.a([A.K(v,B.u,B.h,B.k,0,r)],x),B.E,B.h,B.I),B.r,r,r,new A.R(B.t,r,r,B.tH,q,r,B.z),r,r,r,new A.Z(20,w.r.b+20,20,14),r,r,r)},
gan(d){return this.c}}
C.acs.prototype={
t(d){return B.a9}}
C.zC.prototype={
t(d){var x=null,w=A.aR(d,x,y.w).w,v=this.e,u=v==null,t=u?10:8,s=this.d,r=s?B.y:B.t,q=s?18:6,p=s?6:18,o=A.a([],y.p)
if(!u)o.push(new A.Q(E.N_,A.i(v,x,x,x,x,A.aM(x,x,C.d3S(v),x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),x))
o.push(A.i(this.c,x,x,x,x,A.aM(x,x,s?B.t:B.y,x,x,x,x,x,x,x,x,15,x,x,B.bk,x,1.4,!0,x,x,x,x,x,x,x,x),x,x))
return new A.dX(new A.aQ(0,w.a.a*0.78,0,1/0),A.y(x,A.w(o,B.G,B.h,B.I),B.r,x,x,new A.R(r,x,x,new A.cH(F.yn,F.yn,new A.b8(q,q),new A.b8(p,p)),x,x,B.z),x,x,x,new A.Z(14,t,14,10),x,x,x),x)}}
C.aof.prototype={
ai6(d){if(!O.GX(this.c.a.a)){d.O(y.q).f.a3(D.bZg)
return}this.d.$0()},
t(d){var x,w,v,u=this,t=null,s=y.p,r=A.a([],s)
B.e.n(r,A.a([A.aI(A.y(B.H,I.vw,B.r,t,t,B.fd,t,44,t,t,t,t,44),u.e,t),B.ab],s))
x=A.a5(24)
w=A.aV(B.y,1.5)
r.push(A.a0(A.y(B.bj,A.cz(t,B.aa,!1,t,!0,B.x,t,A.cA(),u.c,t,t,t,t,t,2,A.j5(t,B.aL,t,B.Y,t,t,t,t,!0,B.aL,t,t,t,t,t,t,!1,t,t,t,t,B.aL,t,t,t,t,t,t,t,t,B.l8,u.f,t,t,t,t,t,!0,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.a1,!0,t,!0,t,!1,t,B.aE,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,u.r,t,new C.b00(u,d),t,!1,t,t,!1,t,!0,t,B.ao,t,t,t,t,t,t,t,t,t,t,t,B.e2,!0,B.az,t,B.b7,t,B.a9A,t,t),B.r,t,t,new A.R(B.t,t,w,x,t,t,B.z),t,48,t,B.cc,t,t,t),1))
r.push(B.ab)
r.push(A.bq(t,!0,t,A.aI(A.y(B.H,D.aDw,B.r,t,t,B.fd,t,44,t,t,t,t,44),new C.b01(u,d),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Enviar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a6,t))
v=A.K(r,B.u,B.h,B.k,0,t)
r=A.a([new A.f3(0,B.cV,B.y.cc(0.12),B.mk,24)],y.V)
x=A.a([],s)
w=u.w.length
if(w!==0&&u.x!=null)B.e.n(x,A.a([A.aB(A.EI(B.x,new C.b02(u),w,t,B.hA,B.bG,new C.b03()),34,t),B.ac],s))
x.push(v)
return A.y(t,A.bE(!0,new A.Q(B.eS,A.w(x,B.E,B.h,B.I),t),t,D.arm,!1),B.r,t,t,new A.R(B.t,t,t,B.pp,r,t,B.z),t,t,t,t,t,t,t)}}
C.Ry.prototype={
t(d){var x=null,w=this.c
return A.amT(B.fw,w==null?D.bXl:new A.Q(D.aso,A.bV(A.i(w,x,x,x,x,B.ke,x,x),x,x),x),B.c4,B.aR)}}
C.Kz.prototype={
P(){return new C.aeL()}}
C.aeL.prototype={
af(){var x,w=this
w.au()
x=w.a
w.e=x.d
x.c.am(0,w.ga1m())},
bi(d){var x,w,v=this
v.bC(d)
x=d.c
if(x!==v.a.c){w=v.ga1m()
x.a1(0,w)
v.a.c.am(0,w)}if(!v.d)v.e=v.a.d},
m(){this.a.c.a1(0,this.ga1m())
this.a9()},
aTJ(){var x,w=this,v=w.a.c
if(v.f.length===0)return
v=v.gbA(0).at
v.toString
x=v>300
if(x!==w.d)w.p(new C.c8E(w,x))},
b6p(){var x,w
if(this.a.c.f.length===0)return
x=this.c
x.toString
x=A.aR(x,null,y.w).w
w=this.a
if(x.ax)w.c.h4(0)
else w.c.hK(0,B.el,S.CE)},
t(d){var x,w,v,u=this,t=null,s=B.j.ah(u.a.d-u.e,0,99),r=y.p,q=A.a([A.is(0,u.a.e)],r)
if(u.d){x=s>0
w=x?"Descer at\xe9 \xe0s "+s+" mensagens novas":"Descer at\xe9 \xe0 \xfaltima mensagem"
r=A.a([A.y(B.H,D.aDq,B.r,t,t,D.afN,t,44,t,t,t,t,44)],r)
if(x){x=A.a5(10)
v=A.aV(B.y,2)
r.push(A.ca(t,A.y(B.H,A.i(""+s,t,t,t,t,B.iA,t,t),B.r,t,B.mZ,new A.R(B.t,t,v,x,t,t,B.z),t,20,t,N.ND,t,t,t),t,t,t,-6,-6,t))}q.push(A.ca(16,A.bq(t,!0,t,A.aI(A.bH(B.au,r,B.r,B.ay,t),u.gb6o(),t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a6,t),t,t,t,20,t,t))}return A.bH(B.au,q,B.x,B.ay,t)}}
C.boO.prototype={
I(){return"PopupMenuPosition."+this.b}}
C.aYP.prototype={
$1(d){return A.n5(d,null,!0,null,null,y.S,y.z)},
gX7(d){return D.agB},
ayg(d,e,f,g,h){return this.gX7(this).$3$1(e,f,g,h)}}
C.aYQ.prototype={
$3$1(d,e,f,g){return C.d7F(d,null,!0,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
C.alQ.prototype={}
C.II.prototype={
$1(d){var x=this
return x.as.$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry(new C.b0G(x,d),null,d,null,x,x.f,x.b,x.c)}}
C.acr.prototype={}
C.a5y.prototype={}
var z=a.updateTypes(["~()","ZB(M)","OQ(M)","D<~>(c)","t<c>()","w2(c)","xZ<0^,1^>(0^(){$allTransitiveDependencies!z<h9>?,argument!N?,dependencies!z<h9>?,from!kN?,isAutoDispose!B,name!c?,retry!bu?(v,N)?})<fq<1^>,N?>"])
C.cO6.prototype={
$1(d){var x=null,w=y.p
return new A.Q(D.asW,A.w(A.a([A.K(A.a([new C.Od(B.j3,"Foto","photo",x),new C.Od(D.aBX,"Ficheiro","file",x),new C.Od(M.jV,"Sticker","sticker",x),new C.Od(D.aBP,"GIF","gif",x)],w),B.u,B.a0C,B.k,0,x)],w),B.u,B.h,B.I),x)},
$S:67}
C.cO7.prototype={
$1(d){return D.cp0},
$S:z+1}
C.cO8.prototype={
$1(d){return D.cmp},
$S:z+2}
C.bKc.prototype={
$0(){return A.ao(this.b,!1).ap(this.a.e)},
$S:0}
C.cyT.prototype={
$0(){return A.ao(this.a,!1).ap(this.b)},
$S:0}
C.c_l.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
C.c_m.prototype={
$0(){var x,w,v,u,t,s=A.a([],y.L)
for(w=J.bd(this.b,y.P),v=A.u(w),w=new A.af(w,w.gA(w),v.i("af<U.E>")),u=y.f,v=v.i("U.E");w.q();){t=w.d
x=t==null?v.a(t):t
J.bf(s,new A.V(A.X(J.h(u.a(J.h(u.a(J.h(x,"images")),"fixed_width_small")),"url")),A.X(J.h(u.a(J.h(u.a(J.h(x,"images")),"fixed_height")),"url"))))}return this.a.e=s},
$S:0}
C.c_n.prototype={
$0(){return this.a.r="N\xe3o foi poss\xedvel carregar os GIFs."},
$S:0}
C.c_o.prototype={
$0(){return this.a.f=!1},
$S:0}
C.c_q.prototype={
$2(d,e){var x=null,w=this.a
return A.fo(!1,x,!0,A.i5(A.a5(10),A.iI(w.e[e].a,x,B.bm,x,x,x,x)),x,!0,x,x,x,x,x,x,x,x,new C.c_p(w,d,e),x,x,x,x,x,x,x)},
$S:1333}
C.c_p.prototype={
$0(){return A.ao(this.b,!1).ap(this.a.e[this.c].b)},
$S:0}
C.b_Y.prototype={
$0(){var x=y.H
return A.ao(this.b,!1).fE(A.ts(new C.b_V(this.a),null,x),x)},
$S:0}
C.b_V.prototype={
$1(d){var x=null
return A.lh(A.cWc(B.an,x,B.t,x),B.an,A.bV(H.cXs(B.Y,A.m6(this.a.c,x,x,!1,x,x,!1,x,x,x),2.5,0.8),x,x),x,!1,x,x)},
$S:1334}
C.b_X.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:1335}
C.b_W.prototype={
$3(d,e,f){var x=null
return A.y(x,D.aDG,B.r,B.al,x,x,x,120,x,x,x,x,this.a)},
$S:52}
C.b_Z.prototype={
$0(){return A.rE(A.dm(this.a.c,0,null),B.kL,null)},
$S:0}
C.bEP.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
C.bEQ.prototype={
$0(){var x,w=this.a,v=w.Q
if(v!=null)v.aJ(0)
x=w.y
w.y=null
if(x!=null){w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.y0(x).cD(new C.bEN(),new C.bEO(),y.H)}},
$S:0}
C.bEN.prototype={
$1(d){},
$S:119}
C.bEO.prototype={
$1(d){},
$S:14}
C.bER.prototype={
$1(d){var x,w,v,u=y.f,t=u.b(d.h(0,"payload"))?A.dZ(u.a(d.h(0,"payload")),y.N,y.z):d,s=A.x(t.h(0,"id"))
if(s==null||s===this.b)return
u=A.x(t.h(0,"name"))
x=u==null?null:B.f.B(u)
u=this.a
w=u.z
if(J.o(t.h(0,"stop"),!0))w.K(0,s)
else{v=x==null||x.length===0?"Algu\xe9m":x
w.j(0,s,new A.V(v,new A.aa(Date.now(),0,!1).dK(5e6)))}u.akk()},
$S:232}
C.bES.prototype={
$1(d){return this.a.akk()},
$S:57}
C.bEM.prototype={
$2(d,e){return e.b.f3(this.a)},
$S:1336}
C.bEV.prototype={
$1(d){},
$S:249}
C.bEW.prototype={
$1(d){},
$S:14}
C.bET.prototype={
$1(d){},
$S:249}
C.bEU.prototype={
$1(d){},
$S:14}
C.cUA.prototype={
$1(d){return B.e.gJ(d.split(" "))},
$S:22}
C.cTU.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=y.p,p=A.a([],q)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.H)(x),++v){u=x[v]
t=B.f.B(u.b)
t=A.i(t.length===0?"Anexo":t,2,B.S,r,r,B.Im,r,r)
s=u.d
s=s==null?r:A.i(s,r,r,r,r,r,r,r)
p.push(A.jo(!1,B.Y,r,r,!0,r,r,r,!0,r,D.aDp,r,r,r,r,new C.cTT(d,u),!1,r,r,r,r,r,s,r,t,r,E.P8,r))}return A.bE(!0,new A.Q(D.asn,A.w(A.a([D.caw,B.aw,D.cbw,B.M,new A.d_(1,B.b4,A.d5(p,r,r,r,!1,!0),r)],q),B.G,B.h,B.I),r),r,B.Y,!0)},
$S:29}
C.cTT.prototype={
$0(){return A.ao(this.a,!1).ap(this.b)},
$S:0}
C.b0a.prototype={
$3(d,e,f){var x=null
return A.kW(A.aI(A.y(B.H,d,B.r,x,x,x,x,44,x,x,x,x,44),f,x),x,e)},
$S:1337}
C.b07.prototype={
$0(){return A.i2(this.a,!1)},
$S:0}
C.b09.prototype={
$1(d){var x,w,v,u
if(d==="report"){this.a.w.$0()
return}for(x=this.a.Q,w=x.length,v=0;v<x.length;x.length===w||(0,A.H)(x),++v){u=x[v]
if(u.a===d)u.b.$0()}},
$S:3}
C.b08.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.X)
for(x=this.a.Q,w=x.length,v=y.N,u=0;u<x.length;x.length===w||(0,A.H)(x),++u){t=x[u].a
r.push(A.boN(A.i(t,s,s,s,s,s,s,s),!0,t,v))}r.push(D.bP3)
return r},
$S:63}
C.b00.prototype={
$1(d){return this.a.ai6(this.b)},
$S:3}
C.b01.prototype={
$0(){return this.a.ai6(this.b)},
$S:0}
C.b03.prototype={
$2(d,e){return B.ab},
$S:74}
C.b02.prototype={
$2(d,e){var x=null,w=this.a,v=A.a5(17),u=A.aV(B.y,1.5)
return A.aI(A.y(B.H,A.i(w.w[e],x,x,x,x,B.dB,x,x),B.r,x,x,new A.R(B.t,x,u,v,x,x,B.z),x,34,x,B.cw,x,x,x),new C.b0_(w,e),x)},
$S:188}
C.b0_.prototype={
$0(){var x=this.a
return x.x.$1(x.w[this.b])},
$S:0}
C.c8E.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!w)x.e=x.a.d},
$S:0}
C.b0G.prototype={
$0(){return this.a.at.$1(this.b)},
$S(){return this.a.$ti.i("II.0()")}};(function installTearOffs(){var x=a._instance_1u,w=a._static_1,v=a._instance_0u,u=a.installStaticTearOff
x(C.ae0.prototype,"gaTG","HP",3)
w(C,"dOg","dAM",5)
v(C.w2.prototype,"giG","d_",4)
var t
v(t=C.aeL.prototype,"ga1m","aTJ",0)
v(t,"gb6o","b6p",0)
u(C,"dNi",1,function(){return{$allTransitiveDependencies:B.cH,argument:B.cH,dependencies:B.cH,from:B.cH,isAutoDispose:B.cH,name:B.cH,retry:B.cH}},["$2$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry","$8$$allTransitiveDependencies$argument$dependencies$from$isAutoDispose$name$retry"],["bjN",function(d,e,f,g,h,i,j,k){return C.bjN(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bjN(d,e,f,g,h,i,j,k,y.S,y.z)},function(d,e,f,g,h,i,j,k){return C.bjN(d,e,f,g,h,i,j,k,y.S,y.z)}],6,1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.N,[C.IE,C.B9,C.aYP,C.aYQ,C.alQ])
w(A.bx,[C.cO6,C.cO7,C.cO8,C.b_V,C.b_X,C.b_W,C.bEP,C.bEN,C.bEO,C.bER,C.bES,C.bEV,C.bEW,C.bET,C.bEU,C.cUA,C.cTU,C.b0a,C.b09,C.b08,C.b00])
w(A.G,[C.Od,C.ZB,C.Rx,C.aog,C.acs,C.zC,C.aof,C.Ry])
w(A.bS,[C.bKc,C.cyT,C.c_l,C.c_m,C.c_n,C.c_o,C.c_p,C.b_Y,C.b_Z,C.bEQ,C.cTT,C.b07,C.b01,C.b0_,C.c8E,C.b0G])
w(A.I,[C.OQ,C.Kz])
w(A.a2,[C.ae0,C.aeL])
w(A.cI,[C.c_q,C.bEM,C.b03,C.b02])
v(C.w2,A.fq)
v(C.boO,A.fi)
v(C.acr,A.kN)
v(C.II,C.acr)
v(C.a5y,C.II)
x(C.acr,C.alQ)})()
A.bF(b.typeUniverse,JSON.parse('{"ZB":{"G":[],"e":[],"f":[]},"OQ":{"I":[],"e":[],"f":[]},"Od":{"G":[],"e":[],"f":[]},"ae0":{"a2":["OQ"]},"Rx":{"G":[],"e":[],"f":[]},"w2":{"fq":["t<c>"]},"aog":{"G":[],"e":[],"f":[]},"acs":{"G":[],"e":[],"f":[]},"Kz":{"I":[],"e":[],"f":[]},"zC":{"G":[],"e":[],"f":[]},"aof":{"G":[],"e":[],"f":[]},"Ry":{"G":[],"e":[],"f":[]},"aeL":{"a2":["Kz"]},"II":{"kN":[],"h9":[],"Hi":[],"lL":[]},"a5y":{"II":["1","2","2","3","2","xZ<1,2>"],"kN":[],"h9":[],"Hi":[],"lL":[],"II.0":"1"}}'))
A.ajs(b.typeUniverse,JSON.parse('{"alQ":5,"acr":6}'))
var y=(function rtii(){var x=A.C
return{D:x("cG"),E:x("cf"),V:x("r<f3>"),X:x("r<pB<c>>"),L:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dQ"),S:x("fq<@>"),F:x("+(c,aa)"),C:x("B9"),N:x("c"),q:x("df"),z:x("@"),r:x("v"),B:x("IE?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cb5=new A.F("Powered by GIPHY",null,G.Ik,null,null,null,null,null,null,null)
D.ad1=new A.di(B.e4,null,null,D.cb5,null)
D.afN=new A.R(B.y,null,null,null,B.j7,null,B.aq)
D.Kx=new C.aYP()
D.agB=new C.aYQ()
D.arm=new A.Z(0,0,0,24)
D.arR=new A.Z(12,10,14,10)
D.ask=new A.Z(16,16,16,12)
D.asm=new A.Z(16,16,16,24)
D.asn=new A.Z(16,16,16,8)
D.aso=new A.Z(16,2,16,8)
D.asW=new A.Z(20,18,20,24)
D.atW=new A.Z(8,12,8,12)
D.aBP=new A.b3(57404,"HeroiconsSolid",null,!1)
D.aBX=new A.b3(57436,"HeroiconsSolid",null,!1)
D.aDp=new A.b2(B.eD,null,B.Z,null,null,null)
D.aBF=new A.b3(57347,"HeroiconsSolid",null,!1)
D.aDq=new A.b2(D.aBF,20,B.t,null,null,null)
D.aDw=new A.b2(B.nY,20,B.t,null,null,null)
D.aDG=new A.b2(B.j3,null,B.Z,null,null,null)
D.Ph=new A.b2(B.hJ,18,B.a2,null,"Verificado",null)
D.aCv=new A.b2(B.vp,null,null,null,null,null)
D.aF1=new A.dP(null,null,null,null,null,null,null,null,null,null,"Pesquisar GIFs",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.aCv,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bwD=x(["assets/mascot/duo_clink.png","assets/mascot/duo_wave.png","assets/mascot/duo_chat.png","assets/mascot/duo_budget.png","assets/mascot/duo_sleep.png","assets/mascot/duo_sad.png","assets/mascot/glass_gold.png","assets/mascot/glass_rose.png"],y.s)
D.bz_=x([],A.C("r<dbn>"))
D.bz3=x([],A.C("r<+(c,~())>"))
D.im=x([],y.L)
D.am_=new A.Y(1,0.6039215686274509,0.30980392156862746,0.3411764705882353,B.B)
D.amO=new A.Y(1,0.5411764705882353,0.41568627450980394,0.1803921568627451,B.B)
D.anS=new A.Y(1,0.30980392156862746,0.3686274509803922,0.5411764705882353,B.B)
D.amq=new A.Y(1,0.47843137254901963,0.30980392156862746,0.5411764705882353,B.B)
D.bDm=x([D.am_,B.dK,D.amO,D.anS,D.amq],A.C("r<Y>"))
D.bP3=new A.jM("report",!0,Q.aaM,null,A.C("jM<c>"))
D.bPb=new C.boO(1,"under")
D.clu=new C.acs(null)
D.bPf=new A.eL(null,0,0,null,null,null,D.clu,null)
D.bXl=new A.bR(1/0,null,null,null)
D.bXU=new L.Bq(12,3,null)
D.bYh=new A.yn(3,6,6,1,null)
D.caO=new A.F("Esta palavra n\xe3o \xe9 permitida. Escolhe outra.",null,null,null,null,null,null,null,null,null)
D.bZg=new A.bK(D.caO,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.ccp=new A.F("O ficheiro tem de ter at\xe9 15 MB.",null,null,null,null,null,null,null,null,null)
D.bZl=new A.bK(D.ccp,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c9w=new A.F("Ainda n\xe3o h\xe1 mensagens da outra pessoa para denunciar.",null,null,null,null,null,null,null,null,null)
D.bZJ=new A.bK(D.c9w,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c7O=new A.F("Stickers",null,B.a5,null,null,null,null,null,null,null)
D.caw=new A.F("Que mensagem queres denunciar?",null,B.fV,null,null,null,null,null,null,null)
D.cbw=new A.F("Tamb\xe9m podes tocar sem largar numa mensagem.",null,B.L,null,null,null,null,null,null,null)
D.cmp=new C.OQ(null)
D.cp0=new C.ZB(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e19","CU",()=>D.Kx.ayg(0,C.dOg(),A.C("w2"),A.C("t<c>"),y.N))})()};
(a=>{a["xLQgRAZ9lAwTWq9VzHTwbjFaVac="]=a.current})($__dart_deferred_initializers__);