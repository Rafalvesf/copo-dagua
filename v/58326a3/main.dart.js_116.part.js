((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dMO(d){var x,w,v=A.aU("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fB(C.f.C(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aNb(w,x)},
cJy(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cJy=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
x=7
return A.d(p.ie("partner_today",y.z),$async$cJy)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.an(o==null?C.ah:o)
while(o.q()){q=o.gE(o)
if(p.b(q)){n=J.i(q,"event")
n=A.p(n==null?"Evento":n)
m=A.w(J.i(q,"booking_number"))
l=A.aF(J.i(q,"people"))
l=l==null?null:C.k.F(l)
k=A.aF(J.i(q,"arrived"))
k=k==null?null:C.k.F(k)
if(k==null)k=0
J.bo(r,new A.aNC([k,n,m,l]))}}p=A.aF(J.i(s,"charged_cents"))
p=p==null?null:C.k.F(p)
if(p==null)p=0
o=A.aF(J.i(s,"charged_count"))
o=o==null?null:C.k.F(o)
if(o==null)o=0
v=new B.avY(r,p,o)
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
return A.m($async$cJy,w)},
avY:function avY(d,e,f){this.a=d
this.b=e
this.c=f},
duI(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
g=A.p(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cW(A.p(x==null?"":x))
w=A.w(j.h(d,"location"))
v=J.o(j.h(d,"role"),"organizer")
u=J.o(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.w(J.i(i,"status")):k
if(s){s=A.aF(J.i(i,"quantity"))
s=s==null?k:C.k.F(s)
if(s==null)s=1}else s=1
q=A.aF(j.h(d,"table"))
q=q==null?k:C.k.F(q)
p=j.h(d,"checked_in_at")
p=A.cW(A.p(p==null?"":p))
p=p==null?k:p.dH()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.an(j==null?C.ah:j)
while(j.q()){n=j.gE(j)
if(t.b(n)&&A.cW(A.p(J.i(n,"at")))!=null){m=J.a6(n)
l=m.h(n,"partner")
l=A.p(l==null?"Parceiro":l)
o.push(new A.aMZ(A.d9(A.p(m.h(n,"at"))).dH(),l))}}return new B.U8(h,g,x,w,v,u,r,s,q,p,o)},
cJw(){var x=0,w=A.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cJw=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
x=7
return A.d(p.ie("my_entries",y.z),$async$cJw)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.an(s),o=y.f;p.q();){q=p.gE(p)
if(o.b(q))J.bo(r,B.duI(q))}v=r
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
return A.m($async$cJw,w)},
dM7(d){var x,w,v="public",u=$.P().b
u===$&&A.b()
x=u.gbs().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cKE(w)
u=u.ch
u===$&&A.b()
return u.LZ(0,"entries-"+w,C.ym).NS(new B.cKB(d),C.GP,x.$1("user_id"),v,"event_checkins").NS(new B.cKC(d),C.GP,x.$1("user_id"),v,"booking_arrivals").NS(new B.cKD(d),C.GQ,x.$1("buyer_id"),v,"event_tickets").PI(0)},
U8:function U8(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cKE:function cKE(d){this.a=d},
cKB:function cKB(d){this.a=d},
cKC:function cKC(d){this.a=d},
cKD:function cKD(d){this.a=d},
drg(){return new B.Jr(null)},
ddC(d){return C.f.aO(C.j.k(A.hZ(d)),2,"0")+":"+C.f.aO(C.j.k(A.hN(d)),2,"0")},
Jr:function Jr(d){this.a=d},
b5u:function b5u(){},
afk:function afk(d){this.a=d},
afl:function afl(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
cb_:function cb_(d){this.a=d},
caZ:function caZ(d){this.a=d},
caU:function caU(d,e){this.a=d
this.b=e},
caX:function caX(d){this.a=d},
caW:function caW(d){this.a=d},
caY:function caY(d){this.a=d},
caV:function caV(d){this.a=d},
afZ:function afZ(d){this.a=d},
ag_:function ag_(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cgy:function cgy(d,e){this.a=d
this.b=e},
cgz:function cgz(){},
adD:function adD(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bW2:function bW2(d){this.a=d},
Pk:function Pk(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aex:function aex(d,e){this.c=d
this.a=e},
acm:function acm(d,e){this.c=d
this.a=e},
ahM:function ahM(d,e){this.c=d
this.a=e},
ajo:function ajo(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aj7:function aj7(d,e,f){this.c=d
this.d=e
this.a=f},
aGQ:function aGQ(d,e){this.c=d
this.a=e},
abL:function abL(d){this.a=d},
abM:function abM(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bI1:function bI1(d){this.a=d},
bI0:function bI0(){},
bI_:function bI_(d,e){this.a=d
this.b=e},
aTg:function aTg(){},
aTC:function aTC(){},
aTH:function aTH(){},
V6:function V6(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agR:function agR(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.ed$=e
_.bE$=f
_.c=_.a=null},
cqB:function cqB(){},
cqA:function cqA(d,e){this.a=d
this.b=e},
cqC:function cqC(d){this.a=d},
Xz:function Xz(d){this.a=d},
aFf:function aFf(d){this.a=d},
aTL:function aTL(){},
akK:function akK(){},
apY:function apY(d,e,f){this.c=d
this.a=e
this.b=f},
duy(d,e){},
a5c:function a5c(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aJO:function aJO(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
caw:function caw(d){this.a=d},
cav:function cav(d,e){this.a=d
this.b=e},
aTA:function aTA(){},
duv(d,e){var x=null,w=d===D.aqm?250:0
return new B.a5f(d,w,e,new A.lt(x,x,y.J),new B.xT(x,C.Bf,x,!1,!1,C.aQ,C.jo,1),$.ab())},
a5f:function a5f(d,e,f,g,h,i){var _=this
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
biA:function biA(d){this.a=d},
biB:function biB(d){this.a=d},
biC:function biC(d){this.a=d},
biD:function biD(d){this.a=d},
xT:function xT(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
ayV:function ayV(d){this.a=d},
bBP:function bBP(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bBQ:function bBQ(){}},D,E,F,G,H,I,K,L,M
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[13],B)
D=c[277]
E=c[86]
F=c[194]
G=c[279]
H=c[125]
I=c[241]
K=c[280]
L=c[278]
M=c[281]
B.avY.prototype={}
B.U8.prototype={}
B.Jr.prototype={
b8(d,e){var x=y.E
return e.G(A.cz($.bc(),new B.b5u(),y.D,x),x)===C.d4?D.coa:D.cnT}}
B.afk.prototype={
P(){return new B.afl()}}
B.afl.prototype={
ad(){var x=this
x.aq()
$.aA.b3$.push(x)
x.km()
x.r=B.dM7(new B.cb_(x))},
m(){var x,w,v=this
$.aA.ic(v)
x=v.w
if(x!=null)x.aI(0)
x=v.r
if(x!=null){w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.y4(x)}v.a7()},
nj(d){if(d===C.et)this.km()},
D6(d){return this.b6W(d)},
km(){return this.D6(!1)},
b6W(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$D6=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.E(y.N,y.Y)
o=u.e
o=J.an(o==null?D.byM:o)
while(o.q()){t=o.gE(o)
p.j(0,t.a,t)}x=3
return A.d(B.cJw(),$async$D6)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.caU(u,s))
if(!d||s==null){x=1
break}for(o=J.an(s);o.q();){t=o.gE(o)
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
q=A.a([new B.Pk("QR code",C.vk,!q,new B.caX(u),t),new B.Pk("Scannear",C.vp,q,new B.caY(u),t)],p)
if(u.d)p=D.bf7
else{x=A.a([D.ckZ,C.T,D.ajc,C.bO,D.cly,C.an],p)
w=s==null
if(w&&!u.f)x.push(L.a8F)
else if(w)x.push(new B.ahM(r,t))
else{w=J.a6(s)
if(w.gY(s))x.push(D.bKo)
else{v=A.a([],p)
for(w=w.gW(s);w.q();)C.e.n(v,A.a([D.pT,new B.aGQ(w.gE(w),t)],p))
v.push(D.pT)
C.e.n(x,v)}}p=x}return new B.adD(r,q,p,t)}}
B.afZ.prototype={
P(){return new B.ag_()}}
B.ag_.prototype={
ad(){this.aq()
$.aA.b3$.push(this)
this.km()},
m(){$.aA.ic(this)
this.a7()},
nj(d){if(d===C.et)this.km()},
km(){var x=0,w=A.n(y.H),v,u=this,t
var $async$km=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cJy(),$async$km)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.cgy(u,t))
case 1:return A.l(v,w)}})
return A.m($async$km,w)},
Qu(){var x=0,w=A.n(y.H),v=this,u
var $async$Qu=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ae(u).ag("/cobrar",null,y.X),$async$Qu)
case 2:if(v.c!=null)v.km()
return A.l(null,w)}})
return A.m($async$Qu,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gD5(),k=y.p,j=A.a([new B.Pk("Scannear",C.vp,!0,new B.cgz(),n),new B.Pk("Cobrar",C.lP,!1,o.gaTJ(),n)],k),i=A.a([D.cmO,C.T,new B.V6(290,!1,l,n),C.bO,D.clz,C.an],k),h=m==null
if(h&&!o.e)i.push(G.a8C)
else if(h)i.push(new B.ahM(l,n))
else{h=A.a([],k)
x=m.a
if(x.length===0)h.push(D.bKP)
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
t=p}C.e.n(h,A.a([D.pT,new B.ajo(s,r,t,q>0,n,n)],k))}h.push(D.pT)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
h.push(new B.ajo("Cobrado hoje",k,n,!1,E.cIT(m.b),n))
h.push(D.pT)
C.e.n(i,h)}return new B.adD(l,j,i,n)}}
B.adD.prototype={
t(d){var x=null,w=C.CW.B(0,new A.a3(0,A.aT(d,C.b4,y.w).w.r.b,0,0)),v=A.a([new A.db(C.bj,x,x,A.pY(C.lN,new B.bW2(d),"Voltar"),x),C.T,D.cbe,C.aA,A.em(C.bl,this.d,C.r,C.bq,8,8),C.aA],y.p)
C.e.n(v,this.e)
return A.cO(x,C.bA,A.bF(!0,A.B3(A.d2(v,x,w,x,x,!1,!1),x,this.c),x,C.Y,!1),!0,x)}}
B.Pk.prototype={
t(d){var x=this,w=null,v=x.e,u=v?C.t:C.x,t=v?$.ay:C.t
return A.bi(w,!0,w,A.hj(!1,C.aM,!0,w,A.eZ(!1,w,!0,A.aG(new A.S(C.bZ,A.N(A.a([A.b5(x.d,u,w,w,16),C.bg,A.h(x.c,w,w,w,w,A.aH(w,w,u,w,w,w,w,w,w,w,w,14,w,w,C.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],y.p),C.u,C.h,C.I,0,w),w),38,w),C.ab,!0,w,w,w,w,w,w,w,w,x.f,w,w,w,w,w,w,w),C.r,t,0,w,w,C.ab,w,w,C.cW),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,v,w,w,w,w,w,w,C.a4,w)}}
B.aex.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.L,x,x)}}
B.acm.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.aG,x,x)}}
B.ahM.prototype={
t(d){var x=null
return new A.S(C.q_,A.x(A.a([D.c8q,new A.am(A.cR(C.t4,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.l),x)}}
B.ajo.prototype={
t(d){var x,w,v=this,u=null,t=y.p,s=A.a([A.h(v.c,u,u,u,u,C.aa,u,u)],t),r=v.d
if(r.length!==0)s.push(A.h(r,u,u,u,u,C.L,u,u))
t=A.a([A.a4(A.x(s,C.G,C.h,C.l),1),C.af],t)
s=v.e
if(s!=null){r=v.f
x=r?C.cZ:C.e5
w=A.a2(999)
t.push(A.B(u,A.h(s,u,u,u,u,A.aH(u,u,r?C.d8:C.cx,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.r,u,u,new A.Q(x,u,u,w,u,u,C.z),u,u,u,C.dJ,u,u,u))}s=v.r
if(s!=null)t.push(A.h(s,u,u,u,u,C.aa,u,u))
return new A.S(C.cn,A.N(t,C.u,C.h,C.l,0,u),u)}}
B.aj7.prototype={
t(d){var x=null,w=this.d,v=w?C.cZ:C.e5,u=A.a2(999)
return A.B(x,A.h(this.c,x,x,x,x,A.aH(x,x,w?C.d8:C.cx,x,x,x,x,x,x,x,x,12,x,x,C.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.r,x,x,new A.Q(v,x,x,u,x,x,C.z),x,x,x,C.dJ,x,x,x)}}
B.aGQ.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s)
if(l!=null)k.push(C.cG[A.es(l)-1]+", "+A.aw(l)+" "+C.bc[A.aq(l)-1])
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
if(k!=null)s=new A.W("Entrou \xe0s "+B.ddC(k),!0)
else if(t!=null){k=new A.W("Chegou \xe0s "+B.ddC(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bSg
else if(x)k=D.bRh
else k=m.f?D.bQL:D.bRR
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=y.p
x=A.a([A.h(m.b,n,n,n,n,C.aa,n,n)],k)
if(u.length!==0)x.push(new A.S(K.N2,A.h(u,n,n,n,n,C.L,n,n),n))
return new A.S(C.cn,A.N(A.a([A.a4(A.x(x,C.G,C.h,C.l),1),C.af,new B.aj7(o,q,n)],k),C.G,C.h,C.l,0,n),n)}}
B.abL.prototype={
P(){return new B.abM(new A.aa(Date.now(),0,!1),C.lB)}}
B.abM.prototype={
ad(){var x=this
x.aq()
$.aA.b3$.push(x)
x.km()
x.as=A.rp(C.hu,new B.bI1(x))},
m(){var x,w=this
$.aA.ic(w)
x=w.Q
if(x!=null)x.aI(0)
x=w.as
if(x!=null)x.aI(0)
w.a7()},
nj(d){var x
if(d===C.et)this.km()
else if(d===C.mL){x=this.Q
if(x!=null)x.aI(0)}},
km(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$km=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aI(0)
x=3
return A.d(A.aly(),$async$km)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bI_(u,t))
s=t==null?null:t.b
if(s==null)s=C.jL
u.Q=A.dd(s,u.gD5())
case 1:return A.l(v,w)}})
return A.m($async$km,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.gS().G($.bc(),y.D).b,l=o.w,k=l==null
if(k)x=n
else{x=l.c
x=x==null?n:C.f.C(x).length!==0}if(x===!0){x=l.c
x.toString
w=C.f.C(x)}else{x=m==null?n:m.b
w=x==null?"":x}x=o.y.cd(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.k.eF(C.j.aL(x,1000)/1000)
u=C.k.ah(C.j.aL(x,1000)/C.j.aL(o.z.a,1000),0,1)
x=A.a2(16)
t=A.aW(C.bb,0.5)
s=A.a2(16)
r=A.aW(C.bb,0.5)
k=!k
if(k)q=A.ax8(C.t,A.kn("/q/"+l.a),C.yc,C.yd,C.Y,"C\xf3digo QR da conta",186)
else q=o.x?D.bXQ:A.c_(A.x(A.a([C.Pl,C.aC,D.cfi,new A.am(A.cR(C.t4,n,n,o.gD5(),n,n),n)],y.p),C.u,C.h,C.I),n,n)
p=y.p
s=A.a([A.B(n,A.aG(q,186,186),C.r,n,n,new A.Q(C.t,n,r,s,n,n,C.z),n,n,n,C.cN,n,n,214)],p)
if(k){k=A.a2(2)
C.e.n(s,A.a([C.ad,A.B(C.bj,A.arG(C.J,A.B(n,n,C.r,n,n,new A.Q(C.u6,n,n,A.a2(2),n,n,C.z),n,n,n,n,n,n,n),n,u),C.r,n,n,new A.Q(C.bb,n,n,k,n,n,C.z),n,4,n,n,n,n,214),C.aC,A.bi(n,n,n,A.h("Novo c\xf3digo em "+v+" s",n,n,n,n,C.L,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,C.a4,n)],p))}s.push(C.T)
k=w.length===0?"?":w
r=m==null?n:m.go
s.push(A.N(A.a([new A.cg(k,32,r,!1,!0,n),C.af,new A.df(1,C.be,A.x(A.a([A.h(w,n,n,n,n,C.aa,n,n),D.chb],p),C.G,C.h,C.l),n)],p),C.u,C.bS,C.l,0,n))
return A.B(n,A.x(s,C.u,C.h,C.l),C.r,n,n,new A.Q(C.t,n,t,x,n,n,C.z),n,n,n,C.cN,n,n,n)}}
B.aTg.prototype={}
B.aTC.prototype={}
B.aTH.prototype={}
B.V6.prototype={
P(){return new B.agR(B.duv(D.aql,D.brW),null,null)}}
B.agR.prototype={
gKo(){var x,w=this,v=w.e
if(v===$){x=A.cF(null,M.MS,null,null,w)
w.e!==$&&A.b1()
w.e=x
v=x}return v},
ad(){this.aq()
$.aA.b3$.push(this)},
bX(){var x,w,v=this
v.dI()
x=v.c
x.toString
if(A.aT(x,null,y.w).w.ax)v.gKo().cZ(0)
else{x=v.gKo()
w=x.r
if(!(w!=null&&w.a!=null))x.aCq(0,!0)}},
nj(d){if(this.f)return
if(d===C.et)this.d.jY(0)
else if(d===C.mL)this.d.cZ(0)},
m(){var x=this
$.aA.ic(x)
x.gKo().m()
x.d.m()
x.aPr()},
DG(d){return this.b8P(d)},
b8P(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$DG=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dMO(t)
if(p==null){s=u.c.O(y.q).f
s.XP()
s.a4(D.bZa)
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
return A.d(s.jY(0),$async$DG)
case 5:case 1:return A.l(v,w)}})
return A.m($async$DG,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a2(16),s=x.d,r=y.p,q=A.c_(A.aG(new A.bC(C.av,w,C.aD,C.y,A.a([D.bPm,A.f4(x.gKo(),new B.cqA(x,u),w)],r),w),u,u),w,w),p=A.a2(999)
r=A.a([A.hV(t,A.aG(new A.bC(C.av,w,C.e0,C.y,A.a([C.iF,new B.a5c(s,x.gb8O(),new B.cqB(),w),q,A.ca(16,A.c_(A.B(w,D.cfD,C.r,w,w,new A.Q(C.t,w,A.aW(C.bb,1),p,w,w,C.z),w,w,w,C.dJ,w,w,w),w,w),w,w,0,0,w,w)],r),w),v,w),C.bh)],r)
if(x.a.d)r.push(new A.kf(s,new B.cqC(x),w,w,y.n))
return A.x(r,C.E,C.h,C.l)}}
B.Xz.prototype={
t(d){return D.aoZ}}
B.aFf.prototype={
aX(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aC(),m=A.be()
m.r=C.t.gv(0)
m.b=C.bR
m.c=4
m.d=C.io
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cM(n,C.aP,o,o,A.a([],v))
u.ar(new A.f1(2,44))
u.ar(new A.cT(2,16))
u.Aj(D.bJ0,D.ye)
u.ar(new A.cT(44,2))
d.dX(u,m)
u=new A.cM(n,C.aP,o,o,A.a([],v))
t=x-44
u.ar(new A.f1(t,2))
s=x-16
u.ar(new A.cT(s,2))
r=x-2
u.Aj(new A.K(r,16),D.ye)
u.ar(new A.cT(r,44))
d.dX(u,m)
u=new A.cM(n,C.aP,o,o,A.a([],v))
q=w-44
u.ar(new A.f1(r,q))
p=w-16
u.ar(new A.cT(r,p))
r=w-2
u.Aj(new A.K(s,r),D.ye)
u.ar(new A.cT(t,r))
d.dX(u,m)
v=new A.cM(n,C.aP,o,o,A.a([],v))
v.ar(new A.f1(44,r))
v.ar(new A.cT(16,r))
v.Aj(new A.K(2,p),D.ye)
v.ar(new A.cT(2,q))
d.dX(v,m)},
dN(d){return!1}}
B.aTL.prototype={}
B.akK.prototype={
m(){var x=this,w=x.bE$
if(w!=null)w.a2(0,x.gfU())
x.bE$=null
x.a7()},
bT(){this.cv()
this.cQ()
this.fV()}}
B.apY.prototype={
I(){return"DetectionSpeed."+this.b}}
B.a5c.prototype={
P(){return new B.aJO()}}
B.aJO.prototype={
b7J(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.kf(x,new B.caw(this),null,null,y.n)},
XY(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$XY=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hd(t,A.u(t).i("hd<1>")).Ya(s.d,!1,B.dMr())
x=2
return A.d(u.jY(0),$async$XY)
case 2:return A.l(null,w)}})
return A.m($async$XY,w)},
ME(){var x=0,w=A.n(y.H),v=this,u
var $async$ME=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aI(0)
x=2
return A.d(y.x.b(u)?u:A.e6(u,y.H),$async$ME)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cZ(0),$async$ME)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$ME,w)},
ad(){var x,w=this
w.aq()
x=w.a.c
w.d!==$&&A.bv()
w.d=x
w.XY()},
m(){this.a7()
this.ME()},
nj(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.xH}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jY(0)
break
case 2:w.cZ(0)
break}}}
B.aTA.prototype={}
B.a5f.prototype={
biu(){var x=this
x.CW=$.I0().gavv().Ya(new B.biA(x),!1,new B.biB(x))
x.cx=$.I0().gaD_().li(new B.biC(x))
x.cy=$.I0().gaE3().li(new B.biD(x))},
b80(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aI(0)
w=x.cx
if(w!=null)w.aI(0)
w=x.cy
if(w!=null)w.aI(0)
x.cy=x.cx=x.CW=null
w=x.a
x.sv(0,w.br1(!1,w.r===C.jo?C.jo:C.abf))
return!0},
jY(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jY=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.xS(C.xG,A.xR(null,null,C.xG.geT(0))))
if(s.a.e){x=1
break}r=C.Bf
q=new B.bBP(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.biu()
x=7
return A.d($.I0().lt(0,q),$async$jY)
case 7:p=f
if(!s.db)s.sv(0,s.a.brn(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tB){o=m
if(!s.db)s.sv(0,s.a.brp(C.Bf,o,!0,!1,C.aQ,C.jo,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jY,w)},
cZ(d){var x=0,w=A.n(y.H),v=this
var $async$cZ=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b80()?2:3
break
case 2:x=4
return A.d($.I0().cZ(0),$async$cZ)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cZ,w)},
tK(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tK=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.al(A.xS(C.a1j,A.xR(null,null,C.a1j.geT(0))))
if(u.db)A.al(A.xS(C.xG,A.xR(null,null,C.xG.geT(0))))
if(!t.e){x=1
break}if(t.r===C.jo){x=1
break}x=3
return A.d($.I0().tK(),$async$tK)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tK,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.ha()
x=3
return A.d($.I0().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.xT.prototype={
Md(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.xT(w,v,f,u,t,s,r,k==null?x.w:k)},
br1(d,e){var x=null
return this.Md(x,x,x,x,d,x,e,x)},
brn(d,e,f,g,h,i){return this.Md(d,e,null,f,g,h,i,null)},
brp(d,e,f,g,h,i,j){return this.Md(null,d,e,f,g,h,i,j)},
bqM(d){var x=null
return this.Md(x,x,x,x,x,x,x,d)},
bqH(d){var x=null
return this.Md(x,x,x,x,x,x,d,x)}}
B.ayV.prototype={
t(d){var x=null,w=A.a([D.bKa],y.p)
w.push(A.h(C.k6.geT(0),x,x,x,x,C.a9Y,x,x))
return A.kt(A.c_(A.x(w,C.u,C.h,C.I),x,x),C.am,!0)}}
B.bBP.prototype={
ZP(){var x,w,v=this,u=A.E(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("ak<1,v>")
x=A.U(new A.ak(x,new B.bBQ(),w),w.i("aY.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["D<~>()","D<~>({announce:C})","D<~>(mF)","Xz(M,tB,e?)","ch(M,xT,e?)","e(M,xT,e?)","~(L,c6)"])
B.cKE.prototype={
$1(d){return new H.Fy(I.y7,d,this.a)},
$S:1375}
B.cKB.prototype={
$1(d){return this.a.$0()},
$S:126}
B.cKC.prototype={
$1(d){return this.a.$0()},
$S:126}
B.cKD.prototype={
$1(d){return this.a.$0()},
$S:126}
B.b5u.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:111}
B.cb_.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aI(0)
x.w=A.dd(C.eh,new B.caZ(x))},
$S:0}
B.caZ.prototype={
$0(){return this.a.D6(!0)},
$S:0}
B.caU.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.caX.prototype={
$0(){var x=this.a
return x.p(new B.caW(x))},
$S:0}
B.caW.prototype={
$0(){return this.a.d=!1},
$S:0}
B.caY.prototype={
$0(){var x=this.a
return x.p(new B.caV(x))},
$S:0}
B.caV.prototype={
$0(){return this.a.d=!0},
$S:0}
B.cgy.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.cgz.prototype={
$0(){},
$S:0}
B.bW2.prototype={
$0(){return A.ao(this.a,!1).ji()},
$S:0}
B.bI1.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bI0())},
$S:59}
B.bI0.prototype={
$0(){},
$S:0}
B.bI_.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).e9(v)
u.z=v>3e7?x:C.lB}},
$S:0}
B.cqB.prototype={
$3(d,e,f){return D.cl7},
$S:z+3}
B.cqA.prototype={
$2(d,e){var x=null,w=this.a.gKo().x
w===$&&A.b()
return A.ca(x,A.B(x,x,C.r,C.u6,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:290}
B.cqC.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jo)return C.a8
x=t===C.abg
t=x?C.cZ:C.e5
w=A.a2(999)
v=x?"Ligada":"Desligada"
return new A.S(D.arO,A.bi(u,!0,u,A.eZ(!1,u,!0,A.B(u,A.N(A.a([D.azV,A.B(u,A.h(v,u,u,u,u,A.aH(u,u,x?C.d8:C.cx,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.r,u,u,new A.Q(t,u,u,w,u,u,C.z),u,u,u,C.dJ,u,u,u)],y.p),C.u,C.h,C.l,0,u),C.r,u,F.kq,D.afX,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbCI(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a4,u),u)},
$S:z+4}
B.caw.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.ap_}x=e.c
if(x!=null){w=new B.ayV(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jM(new B.cav(this.a,e))},
$S:z+5}
B.cav.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b7J(u,e)
v.a.toString
x=u.f
v=A.ai(1/0,e.a,e.b)
u=A.ai(1/0,e.c,e.d)
w=A.uX(A.Gl(A.DW(C.J,A.aG($.I0().avA(),x.b,x.a),C.r,C.bw),new A.af(v,u)),C.y,null)
return w},
$S:109}
B.biA.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.B(0,d)},
$S:1376}
B.biB.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xd(d)},
$S:70}
B.biC.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqH(d))},
$S:1377}
B.biD.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqM(d))},
$S:113}
B.bBQ.prototype={
$1(d){return d.c},
$S:1378};(function aliases(){var x=B.akK.prototype
x.aPr=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.afl.prototype,"gD5",0,0,null,["$1$announce","$0"],["D6","km"],1,0,0)
var t
w(t=B.ag_.prototype,"gD5","km",0)
w(t,"gaTJ","Qu",0)
w(B.abM.prototype,"gD5","km",0)
v(B.agR.prototype,"gb8O","DG",2)
u(B,"dMr","duy",6)
w(t=B.a5f.prototype,"gbCI","tK",0)
w(t,"geG","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.L,[B.avY,B.U8,B.xT,B.bBP])
v(A.bw,[B.cKE,B.cKB,B.cKC,B.cKD,B.b5u,B.bI1,B.cqB,B.cqC,B.caw,B.biA,B.biB,B.biC,B.biD,B.bBQ])
u(B.Jr,A.ew)
v(A.G,[B.afk,B.afZ,B.V6,B.a5c])
v(A.Z,[B.aTC,B.aTH,B.aTL,B.aTA])
u(B.afl,B.aTC)
v(A.bN,[B.cb_,B.caZ,B.caU,B.caX,B.caW,B.caY,B.caV,B.cgy,B.cgz,B.bW2,B.bI0,B.bI_])
u(B.ag_,B.aTH)
v(A.H,[B.adD,B.Pk,B.aex,B.acm,B.ahM,B.ajo,B.aj7,B.aGQ,B.Xz,B.ayV])
u(B.abL,A.dB)
u(B.aTg,A.dx)
u(B.abM,B.aTg)
u(B.akK,B.aTL)
u(B.agR,B.akK)
v(A.cL,[B.cqA,B.cav])
u(B.aFf,A.qq)
u(B.apY,A.fj)
u(B.aJO,B.aTA)
u(B.a5f,A.cZ)
x(B.aTg,A.el)
x(B.aTC,A.el)
x(B.aTH,A.el)
x(B.aTL,A.el)
w(B.akK,A.i0)
x(B.aTA,A.el)})()
A.br(b.typeUniverse,JSON.parse('{"afk":{"G":[],"e":[],"f":[]},"afZ":{"G":[],"e":[],"f":[]},"abL":{"G":[],"e":[],"f":[]},"Jr":{"G":[],"e":[],"f":[]},"afl":{"Z":["afk"],"el":[]},"ag_":{"Z":["afZ"],"el":[]},"adD":{"H":[],"e":[],"f":[]},"Pk":{"H":[],"e":[],"f":[]},"aex":{"H":[],"e":[],"f":[]},"acm":{"H":[],"e":[],"f":[]},"ahM":{"H":[],"e":[],"f":[]},"ajo":{"H":[],"e":[],"f":[]},"aj7":{"H":[],"e":[],"f":[]},"aGQ":{"H":[],"e":[],"f":[]},"abM":{"Z":["abL"],"el":[]},"V6":{"G":[],"e":[],"f":[]},"Xz":{"H":[],"e":[],"f":[]},"agR":{"Z":["V6"],"el":[]},"aFf":{"aX":[]},"a5c":{"G":[],"e":[],"f":[]},"aJO":{"Z":["a5c"],"el":[]},"a5f":{"cZ":["xT"],"aX":[]},"ayV":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.A
return{D:x("cH"),x:x("D<~>"),k:x("r<kQ>"),G:x("r<U8>"),v:x("r<fN>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(v,c,c?,v?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a5<@,@>"),w:x("dC"),Y:x("U8"),N:x("c"),n:x("kf<xT>"),J:x("lt<mF>"),q:x("dj"),z:x("@"),r:x("t<U8>?"),g:x("t<@>?"),X:x("L?"),t:x("avY?"),E:x("rt?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.afb=new A.dN(C.pk,C.ac,C.pk,C.ac)
D.afX=new A.Q(null,null,D.afb,null,null,null,C.z)
D.cpq=new B.aj7("S\xf3 funciona na tua conta",!0,null)
D.ajc=new A.eS(C.J,null,null,D.cpq,null)
D.c51=new A.O(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cb5=new A.F("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c51,C.a3,null,null,null,null,null,null)
D.bKs=new A.S(C.i5,D.cb5,null)
D.ajg=new A.eS(C.J,null,null,D.bKs,null)
D.aoZ=new A.ol(C.cx,!0,D.ajg,null)
D.ap_=new A.ol(C.am,!0,null,null)
D.aql=new B.apY(0,0,"noDuplicates")
D.aqm=new B.apY(1,1,"normal")
D.pT=new A.kz(0.5,0.5,null,null,C.bb,null)
D.arO=new A.a3(0,14,0,0)
D.cgx=new A.F("Lanterna",null,C.ce,null,null,null,null,null,null,null)
D.azV=new A.bJ(1,C.at,D.cgx,null)
D.cmN=new B.aex("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bPZ=new B.V6(420,!0,null,null)
D.bf7=x([D.cmN,C.T,D.bPZ],y.p)
D.brW=x([C.tB],y.k)
D.cq7=x([],y.k)
D.byM=x([],y.G)
D.bJ0=new A.K(16,2)
D.aCn=new A.b_(57911,"MaterialIcons",null,!1)
D.aCU=new A.bb(D.aCn,null,C.t,null,null,null)
D.bKa=new A.S(C.MZ,D.aCU,null)
D.cdc=new A.F("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.ce,null,null,null,null,null,null,null)
D.bKo=new A.S(C.q_,D.cdc,null)
D.chq=new A.F("Sem marca\xe7\xf5es para hoje.",null,C.ce,null,null,null,null,null,null,null)
D.bKP=new A.S(C.fZ,D.chq,null)
D.clN=new B.aFf(null)
D.apV=new A.t1(D.clN,null,C.aQ,null,null)
D.bPm=new A.eV(0,0,0,0,null,null,D.apV,null)
D.ye=new A.b9(14,14)
D.bQL=new A.W("Bilhete",!1)
D.bRh=new A.W("Organizas",!1)
D.bRR=new A.W("Por entrar",!1)
D.bSg=new A.W("Sem bilhete pago",!1)
D.bXQ=new A.k9(186,186,8,C.fe,0,null)
D.c9p=new A.F("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.bZa=new A.bH(D.c9p,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.y,null)
D.c8q=new A.F("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.ce,C.a3,null,null,null,null,null,null)
D.cbe=new A.F("Entrada",null,C.hT,null,null,null,null,null,null,null)
D.cfi=new A.F("Sem liga\xe7\xe3o",null,C.L,null,null,null,null,null,null,null)
D.cfD=new A.F("\xc0 procura de um QR\u2026",null,C.kj,null,null,null,null,null,null,null)
D.chb=new A.F("Um QR para todos os eventos",null,C.L,null,null,null,null,null,null,null)
D.ckZ=new B.abL(null)
D.cl7=new B.Xz(null)
D.cly=new B.acm("D\xc1 ENTRADA EM",null)
D.clz=new B.acm("HOJE",null)
D.cmO=new B.aex("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cnT=new B.afk(null)
D.coa=new B.afZ(null)})()};
(a=>{a["W7Yazv5xXp434ZzgqG34Pz8l2nA="]=a.current})($__dart_deferred_initializers__);