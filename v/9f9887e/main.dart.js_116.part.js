((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dMK(d){var x,w,v=A.aU("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fB(C.f.C(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aNa(w,x)},
cJv(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cJv=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.ie("partner_today",y.z),$async$cJv)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.an(o==null?C.ai:o)
while(o.q()){q=o.gE(o)
if(p.b(q)){n=J.i(q,"event")
n=A.p(n==null?"Evento":n)
m=A.w(J.i(q,"booking_number"))
l=A.aF(J.i(q,"people"))
l=l==null?null:C.k.F(l)
k=A.aF(J.i(q,"arrived"))
k=k==null?null:C.k.F(k)
if(k==null)k=0
J.bn(r,new A.aNB([k,n,m,l]))}}p=A.aF(J.i(s,"charged_cents"))
p=p==null?null:C.k.F(p)
if(p==null)p=0
o=A.aF(J.i(s,"charged_count"))
o=o==null?null:C.k.F(o)
if(o==null)o=0
v=new B.avX(r,p,o)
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
return A.m($async$cJv,w)},
avX:function avX(d,e,f){this.a=d
this.b=e
this.c=f},
duE(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
g=A.p(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cZ(A.p(x==null?"":x))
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
p=A.cZ(A.p(p==null?"":p))
p=p==null?k:p.dH()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.an(j==null?C.ai:j)
while(j.q()){n=j.gE(j)
if(t.b(n)&&A.cZ(A.p(J.i(n,"at")))!=null){m=J.a6(n)
l=m.h(n,"partner")
l=A.p(l==null?"Parceiro":l)
o.push(new A.aMY(A.d9(A.p(m.h(n,"at"))).dH(),l))}}return new B.U6(h,g,x,w,v,u,r,s,q,p,o)},
cJt(){var x=0,w=A.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cJt=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.ie("my_entries",y.z),$async$cJt)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.an(s),o=y.f;p.q();){q=p.gE(p)
if(o.b(q))J.bn(r,B.duE(q))}v=r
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
return A.m($async$cJt,w)},
dM3(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbs().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cKB(w)
u=u.ch
u===$&&A.b()
return u.M_(0,"entries-"+w,C.ym).NT(new B.cKy(d),C.GQ,x.$1("user_id"),v,"event_checkins").NT(new B.cKz(d),C.GQ,x.$1("user_id"),v,"booking_arrivals").NT(new B.cKA(d),C.GR,x.$1("buyer_id"),v,"event_tickets").PJ(0)},
U6:function U6(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cKB:function cKB(d){this.a=d},
cKy:function cKy(d){this.a=d},
cKz:function cKz(d){this.a=d},
cKA:function cKA(d){this.a=d},
drc(){return new B.Jo(null)},
ddy(d){return C.f.aO(C.j.k(A.hZ(d)),2,"0")+":"+C.f.aO(C.j.k(A.hN(d)),2,"0")},
Jo:function Jo(d){this.a=d},
b5t:function b5t(){},
afj:function afj(d){this.a=d},
afk:function afk(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
caZ:function caZ(d){this.a=d},
caY:function caY(d){this.a=d},
caT:function caT(d,e){this.a=d
this.b=e},
caW:function caW(d){this.a=d},
caV:function caV(d){this.a=d},
caX:function caX(d){this.a=d},
caU:function caU(d){this.a=d},
afY:function afY(d){this.a=d},
afZ:function afZ(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cgx:function cgx(d,e){this.a=d
this.b=e},
cgy:function cgy(){},
adC:function adC(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bW1:function bW1(d){this.a=d},
Pi:function Pi(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aew:function aew(d,e){this.c=d
this.a=e},
acl:function acl(d,e){this.c=d
this.a=e},
ahL:function ahL(d,e){this.c=d
this.a=e},
ajn:function ajn(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aj6:function aj6(d,e,f){this.c=d
this.d=e
this.a=f},
aGP:function aGP(d,e){this.c=d
this.a=e},
abK:function abK(d){this.a=d},
abL:function abL(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bI0:function bI0(d){this.a=d},
bI_:function bI_(){},
bHZ:function bHZ(d,e){this.a=d
this.b=e},
aTf:function aTf(){},
aTB:function aTB(){},
aTG:function aTG(){},
V4:function V4(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agQ:function agQ(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.ed$=e
_.bD$=f
_.c=_.a=null},
cqz:function cqz(){},
cqA:function cqA(d,e){this.a=d
this.b=e},
cqB:function cqB(d){this.a=d},
Xy:function Xy(d){this.a=d},
aFe:function aFe(d){this.a=d},
aTK:function aTK(){},
akJ:function akJ(){},
apX:function apX(d,e,f){this.c=d
this.a=e
this.b=f},
duu(d,e){},
a5b:function a5b(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aJN:function aJN(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cav:function cav(d){this.a=d},
cau:function cau(d,e){this.a=d
this.b=e},
aTz:function aTz(){},
dur(d,e){var x=null,w=d===D.aql?250:0
return new B.a5e(d,w,e,new A.ls(x,x,y.J),new B.xS(x,C.Bh,x,!1,!1,C.aQ,C.jo,1),$.ab())},
a5e:function a5e(d,e,f,g,h,i){var _=this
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
biz:function biz(d){this.a=d},
biA:function biA(d){this.a=d},
biB:function biB(d){this.a=d},
biC:function biC(d){this.a=d},
xS:function xS(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
ayU:function ayU(d){this.a=d},
bBO:function bBO(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bBP:function bBP(){}},D,E,F,G,H,I,K,L,M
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
B.avX.prototype={}
B.U6.prototype={}
B.Jo.prototype={
b8(d,e){var x=y.E
return e.G(A.cz($.bb(),new B.b5t(),y.D,x),x)===C.d4?D.coa:D.cnT}}
B.afj.prototype={
P(){return new B.afk()}}
B.afk.prototype={
ac(){var x=this
x.ap()
$.aA.b3$.push(x)
x.km()
x.r=B.dM3(new B.caZ(x))},
m(){var x,w,v=this
$.aA.ic(v)
x=v.w
if(x!=null)x.aI(0)
x=v.r
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.y4(x)}v.a7()},
nj(d){if(d===C.es)this.km()},
D6(d){return this.b6V(d)},
km(){return this.D6(!1)},
b6V(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$D6=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.E(y.N,y.Y)
o=u.e
o=J.an(o==null?D.byK:o)
while(o.q()){t=o.gE(o)
p.j(0,t.a,t)}x=3
return A.d(B.cJt(),$async$D6)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.caT(u,s))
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
q=A.a([new B.Pi("QR code",C.vj,!q,new B.caW(u),t),new B.Pi("Scannear",C.vo,q,new B.caX(u),t)],p)
if(u.d)p=D.bf5
else{x=A.a([D.ckZ,C.T,D.ajb,C.bO,D.cly,C.ao],p)
w=s==null
if(w&&!u.f)x.push(L.a8E)
else if(w)x.push(new B.ahL(r,t))
else{w=J.a6(s)
if(w.gY(s))x.push(D.bKn)
else{v=A.a([],p)
for(w=w.gW(s);w.q();)C.e.n(v,A.a([D.pS,new B.aGP(w.gE(w),t)],p))
v.push(D.pS)
C.e.n(x,v)}}p=x}return new B.adC(r,q,p,t)}}
B.afY.prototype={
P(){return new B.afZ()}}
B.afZ.prototype={
ac(){this.ap()
$.aA.b3$.push(this)
this.km()},
m(){$.aA.ic(this)
this.a7()},
nj(d){if(d===C.es)this.km()},
km(){var x=0,w=A.n(y.H),v,u=this,t
var $async$km=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cJv(),$async$km)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.cgx(u,t))
case 1:return A.l(v,w)}})
return A.m($async$km,w)},
Qv(){var x=0,w=A.n(y.H),v=this,u
var $async$Qv=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ae(u).ag("/cobrar",null,y.X),$async$Qv)
case 2:if(v.c!=null)v.km()
return A.l(null,w)}})
return A.m($async$Qv,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gD5(),k=y.p,j=A.a([new B.Pi("Scannear",C.vo,!0,new B.cgy(),n),new B.Pi("Cobrar",C.lP,!1,o.gaTJ(),n)],k),i=A.a([D.cmO,C.T,new B.V4(290,!1,l,n),C.bO,D.clz,C.ao],k),h=m==null
if(h&&!o.e)i.push(G.a8B)
else if(h)i.push(new B.ahL(l,n))
else{h=A.a([],k)
x=m.a
if(x.length===0)h.push(D.bKO)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u].a
s=t[1]
r=A.a([],v)
q=t[2]
if(q!=null)r.push(q)
q=t[3]
if(q!=null)r.push(q===1?"1 pessoa":A.p(q)+" pessoas")
r=C.e.a0(r," \xb7 ")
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
t=p}C.e.n(h,A.a([D.pS,new B.ajn(s,r,t,q>0,n,n)],k))}h.push(D.pS)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
h.push(new B.ajn("Cobrado hoje",k,n,!1,E.cIQ(m.b),n))
h.push(D.pS)
C.e.n(i,h)}return new B.adC(l,j,i,n)}}
B.adC.prototype={
t(d){var x=null,w=C.CY.B(0,new A.a3(0,A.aT(d,C.b4,y.w).w.r.b,0,0)),v=A.a([new A.db(C.bi,x,x,A.pX(C.lN,new B.bW1(d),"Voltar"),x),C.T,D.cbd,C.aA,A.em(C.bk,this.d,C.r,C.bp,8,8),C.aA],y.p)
C.e.n(v,this.e)
return A.cO(x,C.bA,A.bF(!0,A.B2(A.d2(v,x,w,x,x,!1,!1),x,this.c),x,C.Y,!1),!0,x)}}
B.Pi.prototype={
t(d){var x=this,w=null,v=x.e,u=v?C.t:C.x,t=v?$.ay:C.t
return A.bh(w,!0,w,A.hj(!1,C.aM,!0,w,A.eZ(!1,w,!0,A.aG(new A.S(C.bZ,A.N(A.a([A.b4(x.d,u,w,w,16),C.bf,A.h(x.c,w,w,w,w,A.aH(w,w,u,w,w,w,w,w,w,w,w,14,w,w,C.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],y.p),C.u,C.h,C.I,0,w),w),38,w),C.ab,!0,w,w,w,w,w,w,w,w,x.f,w,w,w,w,w,w,w),C.r,t,0,w,w,C.ab,w,w,C.cX),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,v,w,w,w,w,w,w,C.a4,w)}}
B.aew.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.L,x,x)}}
B.acl.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.aG,x,x)}}
B.ahL.prototype={
t(d){var x=null
return new A.S(C.pZ,A.x(A.a([D.c8q,new A.am(A.cR(C.t3,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.l),x)}}
B.ajn.prototype={
t(d){var x,w,v=this,u=null,t=y.p,s=A.a([A.h(v.c,u,u,u,u,C.a9,u,u)],t),r=v.d
if(r.length!==0)s.push(A.h(r,u,u,u,u,C.L,u,u))
t=A.a([A.a5(A.x(s,C.G,C.h,C.l),1),C.af],t)
s=v.e
if(s!=null){r=v.f
x=r?C.cL:C.dG
w=A.X(999)
t.push(A.B(u,A.h(s,u,u,u,u,A.aH(u,u,r?C.cU:C.cn,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.r,u,u,new A.O(x,u,u,w,u,u,C.z),u,u,u,C.dJ,u,u,u))}s=v.r
if(s!=null)t.push(A.h(s,u,u,u,u,C.a9,u,u))
return new A.S(C.co,A.N(t,C.u,C.h,C.l,0,u),u)}}
B.aj6.prototype={
t(d){var x=null,w=this.d,v=w?C.cL:C.dG,u=A.X(999)
return A.B(x,A.h(this.c,x,x,x,x,A.aH(x,x,w?C.cU:C.cn,x,x,x,x,x,x,x,x,12,x,x,C.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.r,x,x,new A.O(v,x,x,u,x,x,C.z),x,x,x,C.dJ,x,x,x)}}
B.aGP.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s)
if(l!=null)k.push(C.cP[A.ey(l)-1]+", "+A.aw(l)+" "+C.bc[A.aq(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.p(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.a0(k," \xb7 ")
k=m.z
t=k.length===0?n:C.e.ga5(k)
k=m.y
if(k!=null)s=new A.W("Entrou \xe0s "+B.ddy(k),!0)
else if(t!=null){k=new A.W("Chegou \xe0s "+B.ddy(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bSf
else if(x)k=D.bRg
else k=m.f?D.bQK:D.bRQ
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=y.p
x=A.a([A.h(m.b,n,n,n,n,C.a9,n,n)],k)
if(u.length!==0)x.push(new A.S(K.N2,A.h(u,n,n,n,n,C.L,n,n),n))
return new A.S(C.co,A.N(A.a([A.a5(A.x(x,C.G,C.h,C.l),1),C.af,new B.aj6(o,q,n)],k),C.G,C.h,C.l,0,n),n)}}
B.abK.prototype={
P(){return new B.abL(new A.aa(Date.now(),0,!1),C.lB)}}
B.abL.prototype={
ac(){var x=this
x.ap()
$.aA.b3$.push(x)
x.km()
x.as=A.ro(C.hu,new B.bI0(x))},
m(){var x,w=this
$.aA.ic(w)
x=w.Q
if(x!=null)x.aI(0)
x=w.as
if(x!=null)x.aI(0)
w.a7()},
nj(d){var x
if(d===C.es)this.km()
else if(d===C.mL){x=this.Q
if(x!=null)x.aI(0)}},
km(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$km=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aI(0)
x=3
return A.d(A.alx(),$async$km)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bHZ(u,t))
s=t==null?null:t.b
if(s==null)s=C.jL
u.Q=A.dd(s,u.gD5())
case 1:return A.l(v,w)}})
return A.m($async$km,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.gS().G($.bb(),y.D).b,l=o.w,k=l==null
if(k)x=n
else{x=l.c
x=x==null?n:C.f.C(x).length!==0}if(x===!0){x=l.c
x.toString
w=C.f.C(x)}else{x=m==null?n:m.b
w=x==null?"":x}x=o.y.cd(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.k.eF(C.j.aL(x,1000)/1000)
u=C.k.ah(C.j.aL(x,1000)/C.j.aL(o.z.a,1000),0,1)
x=A.X(16)
t=A.bE(C.fd,0.5)
s=A.X(16)
r=A.bE(C.fd,0.5)
k=!k
if(k)q=A.ax7(C.t,A.kn("/q/"+l.a),C.yc,C.yd,C.Y,"C\xf3digo QR da conta",186)
else q=o.x?D.bXP:A.c_(A.x(A.a([C.Pl,C.aC,D.cfi,new A.am(A.cR(C.t3,n,n,o.gD5(),n,n),n)],y.p),C.u,C.h,C.I),n,n)
p=y.p
s=A.a([A.B(n,A.aG(q,186,186),C.r,n,n,new A.O(C.t,n,r,s,n,n,C.z),n,n,n,C.cM,n,n,214)],p)
if(k){k=A.X(2)
C.e.n(s,A.a([C.ae,A.B(C.bi,A.arF(C.J,A.B(n,n,C.r,n,n,new A.O(C.u5,n,n,A.X(2),n,n,C.z),n,n,n,n,n,n,n),n,u),C.r,n,n,new A.O(C.fd,n,n,k,n,n,C.z),n,4,n,n,n,n,214),C.aC,A.bh(n,n,n,A.h("Novo c\xf3digo em "+v+" s",n,n,n,n,C.L,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,C.a4,n)],p))}s.push(C.T)
k=w.length===0?"?":w
r=m==null?n:m.go
s.push(A.N(A.a([new A.cg(k,32,r,!1,!0,n),C.af,new A.df(1,C.bd,A.x(A.a([A.h(w,n,n,n,n,C.a9,n,n),D.chb],p),C.G,C.h,C.l),n)],p),C.u,C.bS,C.l,0,n))
return A.B(n,A.x(s,C.u,C.h,C.l),C.r,n,n,new A.O(C.t,n,t,x,n,n,C.z),n,n,n,C.cM,n,n,n)}}
B.aTf.prototype={}
B.aTB.prototype={}
B.aTG.prototype={}
B.V4.prototype={
P(){return new B.agQ(B.dur(D.aqk,D.brU),null,null)}}
B.agQ.prototype={
gKo(){var x,w=this,v=w.e
if(v===$){x=A.cF(null,M.MS,null,null,w)
w.e!==$&&A.b0()
w.e=x
v=x}return v},
ac(){this.ap()
$.aA.b3$.push(this)},
bX(){var x,w,v=this
v.dI()
x=v.c
x.toString
if(A.aT(x,null,y.w).w.ax)v.gKo().cY(0)
else{x=v.gKo()
w=x.r
if(!(w!=null&&w.a!=null))x.aCq(0,!0)}},
nj(d){if(this.f)return
if(d===C.es)this.d.jY(0)
else if(d===C.mL)this.d.cY(0)},
m(){var x=this
$.aA.ic(x)
x.gKo().m()
x.d.m()
x.aPr()},
DG(d){return this.b8O(d)},
b8O(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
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
s.XP()
s.a4(D.bZ9)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cY(0),$async$DG)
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
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=x.d,s=y.p
s=A.a([A.hV(A.X(16),A.aG(new A.bB(C.av,w,C.e0,C.y,A.a([C.iF,new B.a5b(t,x.gb8N(),new B.cqz(),w),A.c_(A.aG(new A.bB(C.av,w,C.aD,C.y,A.a([D.bPl,A.f4(x.gKo(),new B.cqA(x,u),w)],s),w),u,u),w,w),A.ca(16,A.c_(A.B(w,D.cfD,C.r,w,w,new A.O(C.t,w,w,A.X(999),w,w,C.z),w,w,w,C.dJ,w,w,w),w,w),w,w,0,0,w,w)],s),w),v,w),C.bg)],s)
if(x.a.d)s.push(new A.kf(t,new B.cqB(x),w,w,y.n))
return A.x(s,C.E,C.h,C.l)}}
B.Xy.prototype={
t(d){return D.aoY}}
B.aFe.prototype={
aX(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aC(),m=A.bd()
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
u.Aj(D.bJ_,D.ye)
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
B.aTK.prototype={}
B.akJ.prototype={
m(){var x=this,w=x.bD$
if(w!=null)w.a2(0,x.gfU())
x.bD$=null
x.a7()},
bT(){this.cv()
this.cP()
this.fV()}}
B.apX.prototype={
I(){return"DetectionSpeed."+this.b}}
B.a5b.prototype={
P(){return new B.aJN()}}
B.aJN.prototype={
b7I(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.kf(x,new B.cav(this),null,null,y.n)},
XY(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$XY=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hd(t,A.u(t).i("hd<1>")).Ya(s.d,!1,B.dMn())
x=2
return A.d(u.jY(0),$async$XY)
case 2:return A.l(null,w)}})
return A.m($async$XY,w)},
MF(){var x=0,w=A.n(y.H),v=this,u
var $async$MF=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aI(0)
x=2
return A.d(y.x.b(u)?u:A.e6(u,y.H),$async$MF)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cY(0),$async$MF)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$MF,w)},
ac(){var x,w=this
w.ap()
x=w.a.c
w.d!==$&&A.bu()
w.d=x
w.XY()},
m(){this.a7()
this.MF()},
nj(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.xH}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jY(0)
break
case 2:w.cY(0)
break}}}
B.aTz.prototype={}
B.a5e.prototype={
bit(){var x=this
x.CW=$.HY().gavv().Ya(new B.biz(x),!1,new B.biA(x))
x.cx=$.HY().gaD_().li(new B.biB(x))
x.cy=$.HY().gaE3().li(new B.biC(x))},
b8_(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aI(0)
w=x.cx
if(w!=null)w.aI(0)
w=x.cy
if(w!=null)w.aI(0)
x.cy=x.cx=x.CW=null
w=x.a
x.sv(0,w.br0(!1,w.r===C.jo?C.jo:C.abd))
return!0},
jY(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jY=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.xR(C.xG,A.xQ(null,null,C.xG.geT(0))))
if(s.a.e){x=1
break}r=C.Bh
q=new B.bBO(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bit()
x=7
return A.d($.HY().lt(0,q),$async$jY)
case 7:p=f
if(!s.db)s.sv(0,s.a.brm(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tz){o=m
if(!s.db)s.sv(0,s.a.bro(C.Bh,o,!0,!1,C.aQ,C.jo,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jY,w)},
cY(d){var x=0,w=A.n(y.H),v=this
var $async$cY=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b8_()?2:3
break
case 2:x=4
return A.d($.HY().cY(0),$async$cY)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cY,w)},
tK(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tK=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.al(A.xR(C.a1i,A.xQ(null,null,C.a1i.geT(0))))
if(u.db)A.al(A.xR(C.xG,A.xQ(null,null,C.xG.geT(0))))
if(!t.e){x=1
break}if(t.r===C.jo){x=1
break}x=3
return A.d($.HY().tK(),$async$tK)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tK,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.ha()
x=3
return A.d($.HY().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.xS.prototype={
Me(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.xS(w,v,f,u,t,s,r,k==null?x.w:k)},
br0(d,e){var x=null
return this.Me(x,x,x,x,d,x,e,x)},
brm(d,e,f,g,h,i){return this.Me(d,e,null,f,g,h,i,null)},
bro(d,e,f,g,h,i,j){return this.Me(null,d,e,f,g,h,i,j)},
bqL(d){var x=null
return this.Me(x,x,x,x,x,x,x,d)},
bqG(d){var x=null
return this.Me(x,x,x,x,x,x,d,x)}}
B.ayU.prototype={
t(d){var x=null,w=A.a([D.bK9],y.p)
w.push(A.h(C.k6.geT(0),x,x,x,x,C.a9X,x,x))
return A.kt(A.c_(A.x(w,C.u,C.h,C.I),x,x),C.an,!0)}}
B.bBO.prototype={
ZP(){var x,w,v=this,u=A.E(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("ak<1,v>")
x=A.U(new A.ak(x,new B.bBP(),w),w.i("aX.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["D<~>()","D<~>({announce:C})","D<~>(mE)","Xy(M,tz,e?)","ch(M,xS,e?)","e(M,xS,e?)","~(L,c6)"])
B.cKB.prototype={
$1(d){return new H.Fw(I.y7,d,this.a)},
$S:1375}
B.cKy.prototype={
$1(d){return this.a.$0()},
$S:126}
B.cKz.prototype={
$1(d){return this.a.$0()},
$S:126}
B.cKA.prototype={
$1(d){return this.a.$0()},
$S:126}
B.b5t.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:111}
B.caZ.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aI(0)
x.w=A.dd(C.eg,new B.caY(x))},
$S:0}
B.caY.prototype={
$0(){return this.a.D6(!0)},
$S:0}
B.caT.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.caW.prototype={
$0(){var x=this.a
return x.p(new B.caV(x))},
$S:0}
B.caV.prototype={
$0(){return this.a.d=!1},
$S:0}
B.caX.prototype={
$0(){var x=this.a
return x.p(new B.caU(x))},
$S:0}
B.caU.prototype={
$0(){return this.a.d=!0},
$S:0}
B.cgx.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.cgy.prototype={
$0(){},
$S:0}
B.bW1.prototype={
$0(){return A.ap(this.a,!1).ji()},
$S:0}
B.bI0.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bI_())},
$S:59}
B.bI_.prototype={
$0(){},
$S:0}
B.bHZ.prototype={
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
B.cqz.prototype={
$3(d,e,f){return D.cl7},
$S:z+3}
B.cqA.prototype={
$2(d,e){var x=null,w=this.a.gKo().x
w===$&&A.b()
return A.ca(x,A.B(x,x,C.r,C.u5,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:290}
B.cqB.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jo)return C.a8
x=t===C.abe
t=x?C.cL:C.dG
w=A.X(999)
v=x?"Ligada":"Desligada"
return new A.S(D.arN,A.bh(u,!0,u,A.eZ(!1,u,!0,A.B(u,A.N(A.a([D.azU,A.B(u,A.h(v,u,u,u,u,A.aH(u,u,x?C.cU:C.cn,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.r,u,u,new A.O(t,u,u,w,u,u,C.z),u,u,u,C.dJ,u,u,u)],y.p),C.u,C.h,C.l,0,u),C.r,u,F.kq,D.afV,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbCH(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a4,u),u)},
$S:z+4}
B.cav.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.aoZ}x=e.c
if(x!=null){w=new B.ayU(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jM(new B.cau(this.a,e))},
$S:z+5}
B.cau.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b7I(u,e)
v.a.toString
x=u.f
v=A.ai(1/0,e.a,e.b)
u=A.ai(1/0,e.c,e.d)
w=A.uW(A.Gi(A.DU(C.J,A.aG($.HY().avA(),x.b,x.a),C.r,C.bw),new A.af(v,u)),C.y,null)
return w},
$S:109}
B.biz.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.B(0,d)},
$S:1376}
B.biA.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xd(d)},
$S:70}
B.biB.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqG(d))},
$S:1377}
B.biC.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqL(d))},
$S:113}
B.bBP.prototype={
$1(d){return d.c},
$S:1378};(function aliases(){var x=B.akJ.prototype
x.aPr=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.afk.prototype,"gD5",0,0,null,["$1$announce","$0"],["D6","km"],1,0,0)
var t
w(t=B.afZ.prototype,"gD5","km",0)
w(t,"gaTJ","Qv",0)
w(B.abL.prototype,"gD5","km",0)
v(B.agQ.prototype,"gb8N","DG",2)
u(B,"dMn","duu",6)
w(t=B.a5e.prototype,"gbCH","tK",0)
w(t,"geG","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.L,[B.avX,B.U6,B.xS,B.bBO])
v(A.bv,[B.cKB,B.cKy,B.cKz,B.cKA,B.b5t,B.bI0,B.cqz,B.cqB,B.cav,B.biz,B.biA,B.biB,B.biC,B.bBP])
u(B.Jo,A.ev)
v(A.G,[B.afj,B.afY,B.V4,B.a5b])
v(A.a_,[B.aTB,B.aTG,B.aTK,B.aTz])
u(B.afk,B.aTB)
v(A.bN,[B.caZ,B.caY,B.caT,B.caW,B.caV,B.caX,B.caU,B.cgx,B.cgy,B.bW1,B.bI_,B.bHZ])
u(B.afZ,B.aTG)
v(A.H,[B.adC,B.Pi,B.aew,B.acl,B.ahL,B.ajn,B.aj6,B.aGP,B.Xy,B.ayU])
u(B.abK,A.dB)
u(B.aTf,A.dx)
u(B.abL,B.aTf)
u(B.akJ,B.aTK)
u(B.agQ,B.akJ)
v(A.cL,[B.cqA,B.cau])
u(B.aFe,A.qp)
u(B.apX,A.fj)
u(B.aJN,B.aTz)
u(B.a5e,A.cY)
x(B.aTf,A.el)
x(B.aTB,A.el)
x(B.aTG,A.el)
x(B.aTK,A.el)
w(B.akJ,A.i0)
x(B.aTz,A.el)})()
A.bq(b.typeUniverse,JSON.parse('{"afj":{"G":[],"e":[],"f":[]},"afY":{"G":[],"e":[],"f":[]},"abK":{"G":[],"e":[],"f":[]},"Jo":{"G":[],"e":[],"f":[]},"afk":{"a_":["afj"],"el":[]},"afZ":{"a_":["afY"],"el":[]},"adC":{"H":[],"e":[],"f":[]},"Pi":{"H":[],"e":[],"f":[]},"aew":{"H":[],"e":[],"f":[]},"acl":{"H":[],"e":[],"f":[]},"ahL":{"H":[],"e":[],"f":[]},"ajn":{"H":[],"e":[],"f":[]},"aj6":{"H":[],"e":[],"f":[]},"aGP":{"H":[],"e":[],"f":[]},"abL":{"a_":["abK"],"el":[]},"V4":{"G":[],"e":[],"f":[]},"Xy":{"H":[],"e":[],"f":[]},"agQ":{"a_":["V4"],"el":[]},"aFe":{"aW":[]},"a5b":{"G":[],"e":[],"f":[]},"aJN":{"a_":["a5b"],"el":[]},"a5e":{"cY":["xS"],"aW":[]},"ayU":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.A
return{D:x("cH"),x:x("D<~>"),k:x("r<kP>"),G:x("r<U6>"),v:x("r<fN>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(v,c,c?,v?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dC"),Y:x("U6"),N:x("c"),n:x("kf<xS>"),J:x("ls<mE>"),q:x("dj"),z:x("@"),r:x("t<U6>?"),g:x("t<@>?"),X:x("L?"),t:x("avX?"),E:x("rs?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.af9=new A.dQ(C.tE,C.ad,C.tE,C.ad)
D.afV=new A.O(null,null,D.af9,null,null,null,C.z)
D.cpr=new B.aj6("S\xf3 funciona na tua conta",!0,null)
D.ajb=new A.eS(C.J,null,null,D.cpr,null)
D.c51=new A.P(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cb4=new A.F("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c51,C.a3,null,null,null,null,null,null)
D.bKr=new A.S(C.i5,D.cb4,null)
D.ajf=new A.eS(C.J,null,null,D.bKr,null)
D.aoY=new A.ok(C.cn,!0,D.ajf,null)
D.aoZ=new A.ok(C.an,!0,null,null)
D.aqk=new B.apX(0,0,"noDuplicates")
D.aql=new B.apX(1,1,"normal")
D.pS=new A.kz(0.5,0.5,null,null,C.fd,null)
D.arN=new A.a3(0,14,0,0)
D.cgx=new A.F("Lanterna",null,C.ce,null,null,null,null,null,null,null)
D.azU=new A.bJ(1,C.at,D.cgx,null)
D.cmN=new B.aew("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bPY=new B.V4(420,!0,null,null)
D.bf5=x([D.cmN,C.T,D.bPY],y.p)
D.brU=x([C.tA],y.k)
D.cq7=x([],y.k)
D.byK=x([],y.G)
D.bJ_=new A.K(16,2)
D.aCm=new A.aZ(57911,"MaterialIcons",null,!1)
D.aCT=new A.ba(D.aCm,null,C.t,null,null,null)
D.bK9=new A.S(C.MZ,D.aCT,null)
D.cdb=new A.F("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.ce,null,null,null,null,null,null,null)
D.bKn=new A.S(C.pZ,D.cdb,null)
D.chq=new A.F("Sem marca\xe7\xf5es para hoje.",null,C.ce,null,null,null,null,null,null,null)
D.bKO=new A.S(C.fZ,D.chq,null)
D.clN=new B.aFe(null)
D.apU=new A.t_(D.clN,null,C.aQ,null,null)
D.bPl=new A.eV(0,0,0,0,null,null,D.apU,null)
D.ye=new A.b7(14,14)
D.bQK=new A.W("Bilhete",!1)
D.bRg=new A.W("Organizas",!1)
D.bRQ=new A.W("Por entrar",!1)
D.bSf=new A.W("Sem bilhete pago",!1)
D.bXP=new A.k9(186,186,8,C.fe,0,null)
D.c9q=new A.F("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.bZ9=new A.bH(D.c9q,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.y,null)
D.c8q=new A.F("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.ce,C.a3,null,null,null,null,null,null)
D.cbd=new A.F("Entrada",null,C.hT,null,null,null,null,null,null,null)
D.cfi=new A.F("Sem liga\xe7\xe3o",null,C.L,null,null,null,null,null,null,null)
D.cfD=new A.F("\xc0 procura de um QR\u2026",null,C.kj,null,null,null,null,null,null,null)
D.chb=new A.F("Um QR para todos os eventos",null,C.L,null,null,null,null,null,null,null)
D.ckZ=new B.abK(null)
D.cl7=new B.Xy(null)
D.cly=new B.acl("D\xc1 ENTRADA EM",null)
D.clz=new B.acl("HOJE",null)
D.cmO=new B.aew("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cnT=new B.afj(null)
D.coa=new B.afY(null)})()};
(a=>{a["T19Hwcv0i+goEQ2hstsVcLkZeOA="]=a.current})($__dart_deferred_initializers__);