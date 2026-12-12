((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dMK(d){var x,w,v=A.aU("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fA(C.f.C(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aN5(w,x)},
cJt(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cJt=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
x=7
return A.d(p.ie("partner_today",y.z),$async$cJt)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.ao(o==null?C.ah:o)
while(o.q()){q=o.gE(o)
if(p.b(q)){n=J.i(q,"event")
n=A.p(n==null?"Evento":n)
m=A.w(J.i(q,"booking_number"))
l=A.aF(J.i(q,"people"))
l=l==null?null:C.k.G(l)
k=A.aF(J.i(q,"arrived"))
k=k==null?null:C.k.G(k)
if(k==null)k=0
J.bo(r,new A.aNw([k,n,m,l]))}}p=A.aF(J.i(s,"charged_cents"))
p=p==null?null:C.k.G(p)
if(p==null)p=0
o=A.aF(J.i(s,"charged_count"))
o=o==null?null:C.k.G(o)
if(o==null)o=0
v=new B.avT(r,p,o)
x=1
break
u=2
x=6
break
case 4:u=3
i=t.pop()
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cJt,w)},
avT:function avT(d,e,f){this.a=d
this.b=e
this.c=f},
duE(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
g=A.p(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cV(A.p(x==null?"":x))
w=A.w(j.h(d,"location"))
v=J.o(j.h(d,"role"),"organizer")
u=J.o(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.w(J.i(i,"status")):k
if(s){s=A.aF(J.i(i,"quantity"))
s=s==null?k:C.k.G(s)
if(s==null)s=1}else s=1
q=A.aF(j.h(d,"table"))
q=q==null?k:C.k.G(q)
p=j.h(d,"checked_in_at")
p=A.cV(A.p(p==null?"":p))
p=p==null?k:p.dI()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.ao(j==null?C.ah:j)
while(j.q()){n=j.gE(j)
if(t.b(n)&&A.cV(A.p(J.i(n,"at")))!=null){m=J.a6(n)
l=m.h(n,"partner")
l=A.p(l==null?"Parceiro":l)
o.push(new A.aMT(A.d9(A.p(m.h(n,"at"))).dI(),l))}}return new B.U5(h,g,x,w,v,u,r,s,q,p,o)},
cJr(){var x=0,w=A.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cJr=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
x=7
return A.d(p.ie("my_entries",y.z),$async$cJr)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ao(s),o=y.f;p.q();){q=p.gE(p)
if(o.b(q))J.bo(r,B.duE(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cJr,w)},
dM3(d){var x,w,v="public",u=$.P().b
u===$&&A.b()
x=u.gbs().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cKz(w)
u=u.ch
u===$&&A.b()
return u.LY(0,"entries-"+w,C.yl).NR(new B.cKw(d),C.GN,x.$1("user_id"),v,"event_checkins").NR(new B.cKx(d),C.GN,x.$1("user_id"),v,"booking_arrivals").NR(new B.cKy(d),C.GO,x.$1("buyer_id"),v,"event_tickets").PH(0)},
U5:function U5(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n},
cKz:function cKz(d){this.a=d},
cKw:function cKw(d){this.a=d},
cKx:function cKx(d){this.a=d},
cKy:function cKy(d){this.a=d},
drc(){return new B.Jn(null)},
ddy(d){return C.f.aO(C.j.k(A.hZ(d)),2,"0")+":"+C.f.aO(C.j.k(A.hN(d)),2,"0")},
Jn:function Jn(d){this.a=d},
b5p:function b5p(){},
afh:function afh(d){this.a=d},
afi:function afi(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
caW:function caW(d){this.a=d},
caV:function caV(d){this.a=d},
caQ:function caQ(d,e){this.a=d
this.b=e},
caT:function caT(d){this.a=d},
caS:function caS(d){this.a=d},
caU:function caU(d){this.a=d},
caR:function caR(d){this.a=d},
afU:function afU(d){this.a=d},
afV:function afV(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cgs:function cgs(d,e){this.a=d
this.b=e},
cgt:function cgt(){},
adA:function adA(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bVZ:function bVZ(d){this.a=d},
Pi:function Pi(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aeu:function aeu(d,e){this.c=d
this.a=e},
acj:function acj(d,e){this.c=d
this.a=e},
ahH:function ahH(d,e){this.c=d
this.a=e},
ajj:function ajj(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aj2:function aj2(d,e,f){this.c=d
this.d=e
this.a=f},
aGK:function aGK(d,e){this.c=d
this.a=e},
abI:function abI(d){this.a=d},
abJ:function abJ(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bHY:function bHY(d){this.a=d},
bHX:function bHX(){},
bHW:function bHW(d,e){this.a=d
this.b=e},
aTa:function aTa(){},
aTw:function aTw(){},
aTB:function aTB(){},
V3:function V3(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agM:function agM(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.ec$=e
_.bE$=f
_.c=_.a=null},
cqv:function cqv(){},
cqu:function cqu(d,e){this.a=d
this.b=e},
cqw:function cqw(d){this.a=d},
Xv:function Xv(d){this.a=d},
aF9:function aF9(d){this.a=d},
aTF:function aTF(){},
akF:function akF(){},
apT:function apT(d,e,f){this.c=d
this.a=e
this.b=f},
duu(d,e){},
a58:function a58(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aJH:function aJH(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cas:function cas(d){this.a=d},
car:function car(d,e){this.a=d
this.b=e},
aTu:function aTu(){},
dur(d,e){var x=null,w=d===D.aqk?250:0
return new B.a5b(d,w,e,new A.lu(x,x,y.J),new B.xS(x,C.Bd,x,!1,!1,C.aS,C.jq,1),$.ab())},
a5b:function a5b(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.X$=0
_.a_$=i
_.aG$=_.bt$=0},
biv:function biv(d){this.a=d},
biw:function biw(d){this.a=d},
bix:function bix(d){this.a=d},
biy:function biy(d){this.a=d},
xS:function xS(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
ayP:function ayP(d){this.a=d},
bBM:function bBM(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bBN:function bBN(){}},D,E,F,G,H,I,K,L,M
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[13],B)
D=c[267]
E=c[86]
F=c[185]
G=c[269]
H=c[123]
I=c[231]
K=c[270]
L=c[268]
M=c[271]
B.avT.prototype={}
B.U5.prototype={}
B.Jn.prototype={
b8(d,e){var x=y.E
return e.F(A.cB($.bc(),new B.b5p(),y.D,x),x)===C.d4?D.cnz:D.cnj}}
B.afh.prototype={
P(){return new B.afi()}}
B.afi.prototype={
ae(){var x=this
x.aq()
$.aA.b3$.push(x)
x.kl()
x.r=B.dM3(new B.caW(x))},
m(){var x,w,v=this
$.aA.ic(v)
x=v.w
if(x!=null)x.aJ(0)
x=v.r
if(x!=null){w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.y3(x)}v.a7()},
nj(d){if(d===C.eu)this.kl()},
D6(d){return this.b6U(d)},
kl(){return this.D6(!1)},
b6U(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$D6=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.E(y.N,y.Y)
o=u.e
o=J.ao(o==null?D.bzi:o)
while(o.q()){t=o.gE(o)
p.j(0,t.a,t)}x=3
return A.d(B.cJr(),$async$D6)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.caQ(u,s))
if(!d||s==null){x=1
break}for(o=J.ao(s);o.q();){t=o.gE(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga5(t).b:null}if(q!=null){p=u.c.O(y.q).f
o=A.h(q,null,null,null,null,null,null,null)
p.a4(new A.bH(o,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.y,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$D6,w)},
t(d){var x,w,v,u=this,t=null,s=u.e,r=u.gD5(),q=u.d,p=y.p
q=A.a([new B.Pi("QR code",C.qj,!q,new B.caT(u),t),new B.Pi("Scannear",C.vu,q,new B.caU(u),t)],p)
if(u.d)p=D.beU
else{x=A.a([D.ckp,C.S,D.ajb,C.bO,D.ckZ,C.an],p)
w=s==null
if(w&&!u.f)x.push(L.a8C)
else if(w)x.push(new B.ahH(r,t))
else{w=J.a6(s)
if(w.gY(s))x.push(D.bK7)
else{v=A.a([],p)
for(w=w.gW(s);w.q();)C.e.n(v,A.a([D.pW,new B.aGK(w.gE(w),t)],p))
v.push(D.pW)
C.e.n(x,v)}}p=x}return new B.adA(r,q,p,t)}}
B.afU.prototype={
P(){return new B.afV()}}
B.afV.prototype={
ae(){this.aq()
$.aA.b3$.push(this)
this.kl()},
m(){$.aA.ic(this)
this.a7()},
nj(d){if(d===C.eu)this.kl()},
kl(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kl=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cJt(),$async$kl)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.cgs(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kl,w)},
Qt(){var x=0,w=A.n(y.H),v=this,u
var $async$Qt=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ae(u).ag("/cobrar",null,y.X),$async$Qt)
case 2:if(v.c!=null)v.kl()
return A.l(null,w)}})
return A.m($async$Qt,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gD5(),k=y.p,j=A.a([new B.Pi("Scannear",C.vu,!0,new B.cgt(),n),new B.Pi("Cobrar",C.kG,!1,o.gaTI(),n)],k),i=A.a([D.cme,C.S,new B.V3(290,!1,l,n),C.bO,D.cl_,C.an],k),h=m==null
if(h&&!o.e)i.push(G.a8z)
else if(h)i.push(new B.ahH(l,n))
else{h=A.a([],k)
x=m.a
if(x.length===0)h.push(D.bKy)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u].a
s=t[1]
r=A.a([],v)
q=t[2]
if(q!=null)r.push(q)
q=t[3]
if(q!=null)r.push(q===1?"1 pessoa":A.p(q)+" pessoas")
r=C.e.a1(r,", ")
q=t[3]
if(q!=null){t=t[0]
q=A.p(q)
q=t>0?""+t+" de "+q+" chegaram":"0 de "+q
p=q
q=t
t=p}else{t=t[0]
q=t===1?"1 chegou":""+t+" chegaram"
p=q
q=t
t=p}C.e.n(h,A.a([D.pW,new B.ajj(s,r,t,q>0,n,n)],k))}h.push(D.pW)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
h.push(new B.ajj("Cobrado hoje",k,n,!1,E.cIO(m.b),n))
h.push(D.pW)
C.e.n(i,h)}return new B.adA(l,j,i,n)}}
B.adA.prototype={
t(d){var x=null,w=C.CT.B(0,new A.a3(0,A.aT(d,C.b5,y.w).w.r.b,0,0)),v=A.a([new A.da(C.bj,x,x,A.o4(C.lO,new B.bVZ(d),"Voltar"),x),C.S,D.caH,C.aA,A.em(C.bl,this.d,C.r,C.bq,8,8),C.aA],y.p)
C.e.n(v,this.e)
return A.cO(x,C.bA,A.bF(!0,A.B1(A.cZ(v,x,w,x,x,!1,!1),x,this.c),x,C.Y,!1),!0,x)}}
B.Pi.prototype={
t(d){var x=this,w=null,v=x.e,u=v?C.t:C.x,t=v?$.ax:C.t
return A.bj(w,!0,w,A.hj(!1,C.aJ,!0,w,A.eZ(!1,w,!0,A.aG(new A.S(C.c_,A.N(A.a([A.b1(x.d,u,w,w,16),C.bh,A.h(x.c,w,w,w,w,A.aH(w,w,u,w,w,w,w,w,w,w,w,14,w,w,C.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],y.p),C.u,C.h,C.I,0,w),w),38,w),C.aa,!0,w,w,w,w,w,w,w,w,x.f,w,w,w,w,w,w,w),C.r,t,0,w,w,C.aa,w,w,C.cW),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,v,w,w,w,w,w,w,C.a4,w)}}
B.aeu.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.L,x,x)}}
B.acj.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.aH,x,x)}}
B.ahH.prototype={
t(d){var x=null
return new A.S(C.q2,A.x(A.a([D.c7U,new A.am(A.cR(C.t9,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.l),x)}}
B.ajj.prototype={
t(d){var x,w,v=this,u=null,t=y.p,s=A.a([A.h(v.c,u,u,u,u,C.ab,u,u)],t),r=v.d
if(r.length!==0)s.push(A.h(r,u,u,u,u,C.L,u,u))
t=A.a([A.a4(A.x(s,C.G,C.h,C.l),1),C.af],t)
s=v.e
if(s!=null){r=v.f
x=r?C.cZ:C.e3
w=A.a2(999)
t.push(A.A(u,A.h(s,u,u,u,u,A.aH(u,u,r?C.d8:C.cx,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.r,u,u,new A.Q(x,u,u,w,u,u,C.z),u,u,u,C.dK,u,u,u))}s=v.r
if(s!=null)t.push(A.h(s,u,u,u,u,C.ab,u,u))
return new A.S(C.cm,A.N(t,C.u,C.h,C.l,0,u),u)}}
B.aj2.prototype={
t(d){var x=null,w=this.d,v=w?C.cZ:C.e3,u=A.a2(999)
return A.A(x,A.h(this.c,x,x,x,x,A.aH(x,x,w?C.d8:C.cx,x,x,x,x,x,x,x,x,12,x,x,C.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.r,x,x,new A.Q(v,x,x,u,x,x,C.z),x,x,x,C.dK,x,x,x)}}
B.aGK.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s)
if(l!=null)k.push(C.cG[A.er(l)-1]+", "+A.aw(l)+" "+C.bc[A.aq(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.p(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.a1(k,", ")
k=m.z
t=k.length===0?n:C.e.ga5(k)
k=m.y
if(k!=null)s=new A.Y("Entrou \xe0s "+B.ddy(k),!0)
else if(t!=null){k=new A.Y("Chegou \xe0s "+B.ddy(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bRR
else if(x)k=D.bQW
else k=m.f?D.bQu:D.bRu
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=y.p
x=A.a([A.h(m.b,n,n,n,n,C.ab,n,n)],k)
if(u.length!==0)x.push(new A.S(K.N4,A.h(u,n,n,n,n,C.L,n,n),n))
return new A.S(C.cm,A.N(A.a([A.a4(A.x(x,C.G,C.h,C.l),1),C.af,new B.aj2(o,q,n)],k),C.G,C.h,C.l,0,n),n)}}
B.abI.prototype={
P(){return new B.abJ(new A.aa(Date.now(),0,!1),C.lC)}}
B.abJ.prototype={
ae(){var x=this
x.aq()
$.aA.b3$.push(x)
x.kl()
x.as=A.rm(C.hy,new B.bHY(x))},
m(){var x,w=this
$.aA.ic(w)
x=w.Q
if(x!=null)x.aJ(0)
x=w.as
if(x!=null)x.aJ(0)
w.a7()},
nj(d){var x
if(d===C.eu)this.kl()
else if(d===C.mI){x=this.Q
if(x!=null)x.aJ(0)}},
kl(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kl=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aJ(0)
x=3
return A.d(A.aVv(),$async$kl)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bHW(u,t))
s=t==null?null:t.b
if(s==null)s=C.kA
u.Q=A.dh(s,u.gD5())
case 1:return A.l(v,w)}})
return A.m($async$kl,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.gS().F($.bc(),y.D).b,l=o.w,k=l==null
if(k)x=n
else{x=l.c
x=x==null?n:C.f.C(x).length!==0}if(x===!0){x=l.c
x.toString
w=C.f.C(x)}else{x=m==null?n:m.b
w=x==null?"":x}x=o.y.cd(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.k.eE(C.j.aL(x,1000)/1000)
u=C.k.ah(C.j.aL(x,1000)/C.j.aL(o.z.a,1000),0,1)
x=A.a2(16)
t=A.aW(C.bb,0.5)
s=A.a2(16)
r=A.aW(C.bb,0.5)
k=!k
if(k)q=A.bqC(C.t,A.kK("/q/"+l.a),C.GQ,C.GR,C.Y,"C\xf3digo QR da conta",186)
else q=o.x?D.bXk:A.bZ(A.x(A.a([C.aDC,C.aC,D.ceL,new A.am(A.cR(C.t9,n,n,o.gD5(),n,n),n)],y.p),C.u,C.h,C.I),n,n)
p=y.p
s=A.a([A.A(n,A.aG(q,186,186),C.r,n,n,new A.Q(C.t,n,r,s,n,n,C.z),n,n,n,C.cN,n,n,214)],p)
if(k){k=A.a2(2)
C.e.n(s,A.a([C.ad,A.A(C.bj,A.arB(C.J,A.A(n,n,C.r,n,n,new A.Q(C.ub,n,n,A.a2(2),n,n,C.z),n,n,n,n,n,n,n),n,u),C.r,n,n,new A.Q(C.bb,n,n,k,n,n,C.z),n,4,n,n,n,n,214),C.aC,A.bj(n,n,n,A.h("Novo c\xf3digo em "+v+" s",n,n,n,n,C.L,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,C.a4,n)],p))}s.push(C.S)
k=w.length===0?"?":w
r=m==null?n:m.go
s.push(A.N(A.a([new A.cg(k,32,r,!1,!0,n),C.af,new A.dc(1,C.be,A.x(A.a([A.h(w,n,n,n,n,C.ab,n,n),D.cgD],p),C.G,C.h,C.l),n)],p),C.u,C.bS,C.l,0,n))
return A.A(n,A.x(s,C.u,C.h,C.l),C.r,n,n,new A.Q(C.t,n,t,x,n,n,C.z),n,n,n,C.cN,n,n,n)}}
B.aTa.prototype={}
B.aTw.prototype={}
B.aTB.prototype={}
B.V3.prototype={
P(){return new B.agM(B.dur(D.aqj,D.brI),null,null)}}
B.agM.prototype={
gKn(){var x,w=this,v=w.e
if(v===$){x=A.cF(null,M.MU,null,null,w)
w.e!==$&&A.b0()
w.e=x
v=x}return v},
ae(){this.aq()
$.aA.b3$.push(this)},
bX(){var x,w,v=this
v.dJ()
x=v.c
x.toString
if(A.aT(x,null,y.w).w.ax)v.gKn().cZ(0)
else{x=v.gKn()
w=x.r
if(!(w!=null&&w.a!=null))x.aCp(0,!0)}},
nj(d){if(this.f)return
if(d===C.eu)this.d.jX(0)
else if(d===C.mI)this.d.cZ(0)},
m(){var x=this
$.aA.ic(x)
x.gKn().m()
x.d.m()
x.aPq()},
DG(d){return this.b8N(d)},
b8N(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$DG=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dMK(t)
if(p==null){s=u.c.O(y.q).f
s.XO()
s.a4(D.bYE)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cZ(0),$async$DG)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ae(r).ag(m,null,y.X),$async$DG)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jX(0),$async$DG)
case 5:case 1:return A.l(v,w)}})
return A.m($async$DG,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a2(16),s=x.d,r=y.p,q=A.bZ(A.aG(new A.bA(C.av,w,C.aD,C.y,A.a([D.bP7,A.f3(x.gKn(),new B.cqu(x,u),w)],r),w),u,u),w,w),p=A.a2(999)
r=A.a([A.hV(t,A.aG(new A.bA(C.av,w,C.dZ,C.y,A.a([C.iG,new B.a58(s,x.gb8M(),new B.cqv(),w),q,A.ca(16,A.bZ(A.A(w,D.cf5,C.r,w,w,new A.Q(C.t,w,A.aW(C.bb,1),p,w,w,C.z),w,w,w,C.dK,w,w,w),w,w),w,w,0,0,w,w)],r),w),v,w),C.bg)],r)
if(x.a.d)r.push(new A.ke(s,new B.cqw(x),w,w,y.n))
return A.x(r,C.E,C.h,C.l)}}
B.Xv.prototype={
t(d){return D.aoX}}
B.aF9.prototype={
aZ(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aD(),m=A.be()
m.r=C.t.gv(0)
m.b=C.bT
m.c=4
m.d=C.jj
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cN(n,C.aR,o,o,A.a([],v))
u.ar(new A.f8(2,44))
u.ar(new A.cW(2,16))
u.Aj(D.bIL,D.ye)
u.ar(new A.cW(44,2))
d.e0(u,m)
u=new A.cN(n,C.aR,o,o,A.a([],v))
t=x-44
u.ar(new A.f8(t,2))
s=x-16
u.ar(new A.cW(s,2))
r=x-2
u.Aj(new A.K(r,16),D.ye)
u.ar(new A.cW(r,44))
d.e0(u,m)
u=new A.cN(n,C.aR,o,o,A.a([],v))
q=w-44
u.ar(new A.f8(r,q))
p=w-16
u.ar(new A.cW(r,p))
r=w-2
u.Aj(new A.K(s,r),D.ye)
u.ar(new A.cW(t,r))
d.e0(u,m)
v=new A.cN(n,C.aR,o,o,A.a([],v))
v.ar(new A.f8(44,r))
v.ar(new A.cW(16,r))
v.Aj(new A.K(2,p),D.ye)
v.ar(new A.cW(2,q))
d.e0(v,m)},
dU(d){return!1}}
B.aTF.prototype={}
B.akF.prototype={
m(){var x=this,w=x.bE$
if(w!=null)w.a2(0,x.gfV())
x.bE$=null
x.a7()},
bT(){this.cw()
this.cQ()
this.fW()}}
B.apT.prototype={
I(){return"DetectionSpeed."+this.b}}
B.a58.prototype={
P(){return new B.aJH()}}
B.aJH.prototype={
b7H(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.ke(x,new B.cas(this),null,null,y.n)},
XX(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$XX=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hd(t,A.u(t).i("hd<1>")).Y9(s.d,!1,B.dMn())
x=2
return A.d(u.jX(0),$async$XX)
case 2:return A.l(null,w)}})
return A.m($async$XX,w)},
MD(){var x=0,w=A.n(y.H),v=this,u
var $async$MD=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aJ(0)
x=2
return A.d(y.x.b(u)?u:A.e6(u,y.H),$async$MD)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cZ(0),$async$MD)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$MD,w)},
ae(){var x,w=this
w.aq()
x=w.a.c
w.d!==$&&A.bu()
w.d=x
w.XX()},
m(){this.a7()
this.MD()},
nj(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.xK}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jX(0)
break
case 2:w.cZ(0)
break}}}
B.aTu.prototype={}
B.a5b.prototype={
bis(){var x=this
x.CW=$.HX().gavu().Y9(new B.biv(x),!1,new B.biw(x))
x.cx=$.HX().gaCZ().lh(new B.bix(x))
x.cy=$.HX().gaE2().lh(new B.biy(x))},
b7Z(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aJ(0)
w=x.cx
if(w!=null)w.aJ(0)
w=x.cy
if(w!=null)w.aJ(0)
x.cy=x.cx=x.CW=null
w=x.a
x.sv(0,w.bqZ(!1,w.r===C.jq?C.jq:C.abc))
return!0},
jX(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jX=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.xR(C.xJ,A.xQ(null,null,C.xJ.geS(0))))
if(s.a.e){x=1
break}r=C.Bd
q=new B.bBM(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bis()
x=7
return A.d($.HX().ls(0,q),$async$jX)
case 7:p=f
if(!s.db)s.sv(0,s.a.brk(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tx){o=m
if(!s.db)s.sv(0,s.a.brm(C.Bd,o,!0,!1,C.aS,C.jq,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jX,w)},
cZ(d){var x=0,w=A.n(y.H),v=this
var $async$cZ=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b7Z()?2:3
break
case 2:x=4
return A.d($.HX().cZ(0),$async$cZ)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cZ,w)},
tL(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tL=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.al(A.xR(C.a1f,A.xQ(null,null,C.a1f.geS(0))))
if(u.db)A.al(A.xR(C.xJ,A.xQ(null,null,C.xJ.geS(0))))
if(!t.e){x=1
break}if(t.r===C.jq){x=1
break}x=3
return A.d($.HX().tL(),$async$tL)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tL,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.ha()
x=3
return A.d($.HX().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.xS.prototype={
Mc(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.xS(w,v,f,u,t,s,r,k==null?x.w:k)},
bqZ(d,e){var x=null
return this.Mc(x,x,x,x,d,x,e,x)},
brk(d,e,f,g,h,i){return this.Mc(d,e,null,f,g,h,i,null)},
brm(d,e,f,g,h,i,j){return this.Mc(null,d,e,f,g,h,i,j)},
bqJ(d){var x=null
return this.Mc(x,x,x,x,x,x,x,d)},
bqE(d){var x=null
return this.Mc(x,x,x,x,x,x,d,x)}}
B.ayP.prototype={
t(d){var x=null,w=A.a([D.bJV],y.p)
w.push(A.h(C.k5.geS(0),x,x,x,x,C.a9V,x,x))
return A.kr(A.bZ(A.x(w,C.u,C.h,C.I),x,x),C.am,!0)}}
B.bBM.prototype={
ZO(){var x,w,v=this,u=A.E(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("ak<1,v>")
x=A.U(new A.ak(x,new B.bBN(),w),w.i("aY.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["D<~>()","D<~>({announce:B})","D<~>(mE)","Xv(L,tx,e?)","ch(L,xS,e?)","e(L,xS,e?)","~(M,c6)"])
B.cKz.prototype={
$1(d){return new H.Fv(I.y9,d,this.a)},
$S:1381}
B.cKw.prototype={
$1(d){return this.a.$0()},
$S:130}
B.cKx.prototype={
$1(d){return this.a.$0()},
$S:130}
B.cKy.prototype={
$1(d){return this.a.$0()},
$S:130}
B.b5p.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:116}
B.caW.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aJ(0)
x.w=A.dh(C.e4,new B.caV(x))},
$S:0}
B.caV.prototype={
$0(){return this.a.D6(!0)},
$S:0}
B.caQ.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.caT.prototype={
$0(){var x=this.a
return x.p(new B.caS(x))},
$S:0}
B.caS.prototype={
$0(){return this.a.d=!1},
$S:0}
B.caU.prototype={
$0(){var x=this.a
return x.p(new B.caR(x))},
$S:0}
B.caR.prototype={
$0(){return this.a.d=!0},
$S:0}
B.cgs.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.cgt.prototype={
$0(){},
$S:0}
B.bVZ.prototype={
$0(){return A.an(this.a,!1).iO()},
$S:0}
B.bHY.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bHX())},
$S:63}
B.bHX.prototype={
$0(){},
$S:0}
B.bHW.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).e8(v)
u.z=v>3e7?x:C.lC}},
$S:0}
B.cqv.prototype={
$3(d,e,f){return D.cky},
$S:z+3}
B.cqu.prototype={
$2(d,e){var x=null,w=this.a.gKn().x
w===$&&A.b()
return A.ca(x,A.A(x,x,C.r,C.ub,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:235}
B.cqw.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jq)return C.a8
x=t===C.abd
t=x?C.cZ:C.e3
w=A.a2(999)
v=x?"Ligada":"Desligada"
return new A.S(D.arM,A.bj(u,!0,u,A.eZ(!1,u,!0,A.A(u,A.N(A.a([D.azU,A.A(u,A.h(v,u,u,u,u,A.aH(u,u,x?C.d8:C.cx,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.r,u,u,new A.Q(t,u,u,w,u,u,C.z),u,u,u,C.dK,u,u,u)],y.p),C.u,C.h,C.l,0,u),C.r,u,F.kq,D.afW,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbCF(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a4,u),u)},
$S:z+4}
B.cas.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.aoY}x=e.c
if(x!=null){w=new B.ayP(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jM(new B.car(this.a,e))},
$S:z+5}
B.car.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b7H(u,e)
v.a.toString
x=u.f
v=A.ai(1/0,e.a,e.b)
u=A.ai(1/0,e.c,e.d)
w=A.uW(A.Gh(A.DU(C.J,A.aG($.HX().avz(),x.b,x.a),C.r,C.bw),new A.af(v,u)),C.y,null)
return w},
$S:122}
B.biv.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.B(0,d)},
$S:1382}
B.biw.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xd(d)},
$S:66}
B.bix.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqE(d))},
$S:1383}
B.biy.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqJ(d))},
$S:111}
B.bBN.prototype={
$1(d){return d.c},
$S:1384};(function aliases(){var x=B.akF.prototype
x.aPq=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.afi.prototype,"gD5",0,0,null,["$1$announce","$0"],["D6","kl"],1,0,0)
var t
w(t=B.afV.prototype,"gD5","kl",0)
w(t,"gaTI","Qt",0)
w(B.abJ.prototype,"gD5","kl",0)
v(B.agM.prototype,"gb8M","DG",2)
u(B,"dMn","duu",6)
w(t=B.a5b.prototype,"gbCF","tL",0)
w(t,"geF","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.M,[B.avT,B.U5,B.xS,B.bBM])
v(A.bC,[B.cKz,B.cKw,B.cKx,B.cKy,B.b5p,B.bHY,B.cqv,B.cqw,B.cas,B.biv,B.biw,B.bix,B.biy,B.bBN])
u(B.Jn,A.eD)
v(A.G,[B.afh,B.afU,B.V3,B.a58])
v(A.a0,[B.aTw,B.aTB,B.aTF,B.aTu])
u(B.afi,B.aTw)
v(A.bX,[B.caW,B.caV,B.caQ,B.caT,B.caS,B.caU,B.caR,B.cgs,B.cgt,B.bVZ,B.bHX,B.bHW])
u(B.afV,B.aTB)
v(A.H,[B.adA,B.Pi,B.aeu,B.acj,B.ahH,B.ajj,B.aj2,B.aGK,B.Xv,B.ayP])
u(B.abI,A.dD)
u(B.aTa,A.dz)
u(B.abJ,B.aTa)
u(B.akF,B.aTF)
u(B.agM,B.akF)
v(A.cM,[B.cqu,B.car])
u(B.aF9,A.rY)
u(B.apT,A.fi)
u(B.aJH,B.aTu)
u(B.a5b,A.d_)
x(B.aTa,A.el)
x(B.aTw,A.el)
x(B.aTB,A.el)
x(B.aTF,A.el)
w(B.akF,A.i_)
x(B.aTu,A.el)})()
A.bE(b.typeUniverse,JSON.parse('{"afh":{"G":[],"e":[],"f":[]},"afU":{"G":[],"e":[],"f":[]},"abI":{"G":[],"e":[],"f":[]},"Jn":{"G":[],"e":[],"f":[]},"afi":{"a0":["afh"],"el":[]},"afV":{"a0":["afU"],"el":[]},"adA":{"H":[],"e":[],"f":[]},"Pi":{"H":[],"e":[],"f":[]},"aeu":{"H":[],"e":[],"f":[]},"acj":{"H":[],"e":[],"f":[]},"ahH":{"H":[],"e":[],"f":[]},"ajj":{"H":[],"e":[],"f":[]},"aj2":{"H":[],"e":[],"f":[]},"aGK":{"H":[],"e":[],"f":[]},"abJ":{"a0":["abI"],"el":[]},"V3":{"G":[],"e":[],"f":[]},"Xv":{"H":[],"e":[],"f":[]},"agM":{"a0":["V3"],"el":[]},"aF9":{"aX":[]},"a58":{"G":[],"e":[],"f":[]},"aJH":{"a0":["a58"],"el":[]},"a5b":{"d_":["xS"],"aX":[]},"ayP":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cL"),x:x("D<~>"),k:x("r<kO>"),G:x("r<U5>"),v:x("r<fZ>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(v,c,c?,v?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a5<@,@>"),w:x("dS"),Y:x("U5"),N:x("c"),n:x("ke<xS>"),J:x("lu<mE>"),q:x("dq"),z:x("@"),r:x("t<U5>?"),g:x("t<@>?"),X:x("M?"),t:x("avT?"),E:x("ua?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.afa=new A.dM(C.pn,C.ac,C.pn,C.ac)
D.afW=new A.Q(null,null,D.afa,null,null,null,C.z)
D.coQ=new B.aj2("S\xf3 funciona na tua conta",!0,null)
D.ajb=new A.eS(C.J,null,null,D.coQ,null)
D.c4v=new A.O(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cay=new A.F("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c4v,C.a3,null,null,null,null,null,null)
D.bKb=new A.S(C.i9,D.cay,null)
D.ajf=new A.eS(C.J,null,null,D.bKb,null)
D.aoX=new A.ok(C.cx,!0,D.ajf,null)
D.aoY=new A.ok(C.am,!0,null,null)
D.aqj=new B.apT(0,0,"noDuplicates")
D.aqk=new B.apT(1,1,"normal")
D.pW=new A.kw(0.5,0.5,null,null,C.bb,null)
D.arM=new A.a3(0,14,0,0)
D.cg_=new A.F("Lanterna",null,C.ce,null,null,null,null,null,null,null)
D.azU=new A.bI(1,C.at,D.cg_,null)
D.cmd=new B.aeu("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bPK=new B.V3(420,!0,null,null)
D.beU=x([D.cmd,C.S,D.bPK],y.p)
D.brI=x([C.tG],y.k)
D.cpx=x([],y.k)
D.bzi=x([],y.G)
D.bIL=new A.K(16,2)
D.aCs=new A.b2(57911,"MaterialIcons",null,!1)
D.aCM=new A.b8(D.aCs,null,C.t,null,null,null)
D.bJV=new A.S(C.N0,D.aCM,null)
D.ccF=new A.F("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.ce,null,null,null,null,null,null,null)
D.bK7=new A.S(C.q2,D.ccF,null)
D.cgS=new A.F("Sem marca\xe7\xf5es para hoje.",null,C.ce,null,null,null,null,null,null,null)
D.bKy=new A.S(C.h0,D.cgS,null)
D.cld=new B.aF9(null)
D.apT=new A.rX(D.cld,null,C.aS,null,null)
D.bP7=new A.eV(0,0,0,0,null,null,D.apT,null)
D.ye=new A.ba(14,14)
D.bQu=new A.Y("Bilhete",!1)
D.bQW=new A.Y("Organizas",!1)
D.bRu=new A.Y("Por entrar",!1)
D.bRR=new A.Y("Sem bilhete pago",!1)
D.bXk=new A.kB(186,186,8,C.fx,0,null)
D.c8T=new A.F("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.bYE=new A.bH(D.c8T,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.y,null)
D.c7U=new A.F("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.ce,C.a3,null,null,null,null,null,null)
D.caH=new A.F("Entrada",null,C.hX,null,null,null,null,null,null,null)
D.ceL=new A.F("Sem liga\xe7\xe3o",null,C.L,null,null,null,null,null,null,null)
D.cf5=new A.F("\xc0 procura de um QR\u2026",null,C.kj,null,null,null,null,null,null,null)
D.cgD=new A.F("Um QR para todos os eventos",null,C.L,null,null,null,null,null,null,null)
D.ckp=new B.abI(null)
D.cky=new B.Xv(null)
D.ckZ=new B.acj("D\xc1 ENTRADA EM",null)
D.cl_=new B.acj("HOJE",null)
D.cme=new B.aeu("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cnj=new B.afh(null)
D.cnz=new B.afU(null)})()};
(a=>{a["3R1poTnOH4yN0mdnKoOqgIf40SY="]=a.current})($__dart_deferred_initializers__);