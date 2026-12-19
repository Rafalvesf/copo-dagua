((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dMX(d){var x,w,v=A.aU("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fB(C.f.C(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aNe(w,x)},
cJI(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cJI=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.ie("partner_today",y.z),$async$cJI)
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
m=A.x(J.i(q,"booking_number"))
l=A.aF(J.i(q,"people"))
l=l==null?null:C.k.G(l)
k=A.aF(J.i(q,"arrived"))
k=k==null?null:C.k.G(k)
if(k==null)k=0
J.bn(r,new A.aNF([k,n,m,l]))}}p=A.aF(J.i(s,"charged_cents"))
p=p==null?null:C.k.G(p)
if(p==null)p=0
o=A.aF(J.i(s,"charged_count"))
o=o==null?null:C.k.G(o)
if(o==null)o=0
v=new B.aw1(r,p,o)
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
return A.m($async$cJI,w)},
aw1:function aw1(d,e,f){this.a=d
this.b=e
this.c=f},
duR(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
g=A.p(g==null?"Evento":g)
x=j.h(d,"date")
x=A.d_(A.p(x==null?"":x))
w=A.x(j.h(d,"location"))
v=J.o(j.h(d,"role"),"organizer")
u=J.o(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.x(J.i(i,"status")):k
if(s){s=A.aF(J.i(i,"quantity"))
s=s==null?k:C.k.G(s)
if(s==null)s=1}else s=1
q=A.aF(j.h(d,"table"))
q=q==null?k:C.k.G(q)
p=j.h(d,"checked_in_at")
p=A.d_(A.p(p==null?"":p))
p=p==null?k:p.dH()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.an(j==null?C.ai:j)
while(j.q()){n=j.gE(j)
if(t.b(n)&&A.d_(A.p(J.i(n,"at")))!=null){m=J.a6(n)
l=m.h(n,"partner")
l=A.p(l==null?"Parceiro":l)
o.push(new A.aN1(A.d9(A.p(m.h(n,"at"))).dH(),l))}}return new B.U5(h,g,x,w,v,u,r,s,q,p,o)},
cJG(){var x=0,w=A.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cJG=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.ie("my_entries",y.z),$async$cJG)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.an(s),o=y.f;p.q();){q=p.gE(p)
if(o.b(q))J.bn(r,B.duR(q))}v=r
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
return A.m($async$cJG,w)},
dMg(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbs().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cKO(w)
u=u.ch
u===$&&A.b()
return u.M1(0,"entries-"+w,C.yo).NV(new B.cKL(d),C.GQ,x.$1("user_id"),v,"event_checkins").NV(new B.cKM(d),C.GQ,x.$1("user_id"),v,"booking_arrivals").NV(new B.cKN(d),C.GR,x.$1("buyer_id"),v,"event_tickets").PL(0)},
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
cKO:function cKO(d){this.a=d},
cKL:function cKL(d){this.a=d},
cKM:function cKM(d){this.a=d},
cKN:function cKN(d){this.a=d},
drp(){return new B.Jp(null)},
ddM(d){return C.f.aO(C.j.k(A.i0(d)),2,"0")+":"+C.f.aO(C.j.k(A.hN(d)),2,"0")},
Jp:function Jp(d){this.a=d},
b5x:function b5x(){},
afl:function afl(d){this.a=d},
afm:function afm(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
cb6:function cb6(d){this.a=d},
cb5:function cb5(d){this.a=d},
cb0:function cb0(d,e){this.a=d
this.b=e},
cb3:function cb3(d){this.a=d},
cb2:function cb2(d){this.a=d},
cb4:function cb4(d){this.a=d},
cb1:function cb1(d){this.a=d},
ag_:function ag_(d){this.a=d},
ag0:function ag0(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cgF:function cgF(d,e){this.a=d
this.b=e},
cgG:function cgG(){},
adE:function adE(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bW9:function bW9(d){this.a=d},
Pi:function Pi(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aey:function aey(d,e){this.c=d
this.a=e},
acn:function acn(d,e){this.c=d
this.a=e},
ahN:function ahN(d,e){this.c=d
this.a=e},
ajq:function ajq(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aj9:function aj9(d,e,f){this.c=d
this.d=e
this.a=f},
aGT:function aGT(d,e){this.c=d
this.a=e},
abM:function abM(d){this.a=d},
abN:function abN(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bI9:function bI9(d){this.a=d},
bI8:function bI8(){},
bI7:function bI7(d,e){this.a=d
this.b=e},
aTj:function aTj(){},
aTF:function aTF(){},
aTK:function aTK(){},
V3:function V3(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agS:function agS(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.e7$=e
_.bB$=f
_.c=_.a=null},
cqH:function cqH(){},
cqI:function cqI(d,e){this.a=d
this.b=e},
cqJ:function cqJ(d){this.a=d},
Xy:function Xy(d){this.a=d},
aFi:function aFi(d){this.a=d},
aTO:function aTO(){},
akM:function akM(){},
aq0:function aq0(d,e,f){this.c=d
this.a=e
this.b=f},
duH(d,e){},
a5b:function a5b(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aJR:function aJR(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
caD:function caD(d){this.a=d},
caC:function caC(d,e){this.a=d
this.b=e},
aTD:function aTD(){},
duE(d,e){var x=null,w=d===D.aqk?250:0
return new B.a5e(d,w,e,new A.ls(x,x,y.J),new B.xV(x,C.Bi,x,!1,!1,C.aR,C.jo,1),$.ab())},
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
biI:function biI(d){this.a=d},
biJ:function biJ(d){this.a=d},
biK:function biK(d){this.a=d},
biL:function biL(d){this.a=d},
xV:function xV(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
ayZ:function ayZ(d){this.a=d},
bBX:function bBX(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bBY:function bBY(){}},D,E,F,G,H,I,K,L,M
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
B.aw1.prototype={}
B.U5.prototype={}
B.Jp.prototype={
b8(d,e){var x=y.E
return e.F(A.cA($.bb(),new B.b5x(),y.D,x),x)===C.d4?D.cof:D.cnY}}
B.afl.prototype={
P(){return new B.afm()}}
B.afm.prototype={
ac(){var x=this
x.ap()
$.aA.b3$.push(x)
x.km()
x.r=B.dMg(new B.cb6(x))},
m(){var x,w,v=this
$.aA.ic(v)
x=v.w
if(x!=null)x.aI(0)
x=v.r
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.y3(x)}v.a7()},
nj(d){if(d===C.et)this.km()},
D8(d){return this.b76(d)},
km(){return this.D8(!1)},
b76(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$D8=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.F(y.N,y.Y)
o=u.e
o=J.an(o==null?D.byK:o)
while(o.q()){t=o.gE(o)
p.j(0,t.a,t)}x=3
return A.d(B.cJG(),$async$D8)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.cb0(u,s))
if(!d||s==null){x=1
break}for(o=J.an(s);o.q();){t=o.gE(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga5(t).b:null}if(q!=null){p=u.c.O(y.q).f
o=A.h(q,null,null,null,null,null,null,null)
p.a3(new A.bH(o,null,null,null,null,null,null,null,null,null,null,null,null,C.S,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$D8,w)},
t(d){var x,w,v,u=this,t=null,s=u.e,r=u.gD7(),q=u.d,p=y.p
q=A.a([new B.Pi("QR code",C.vl,!q,new B.cb3(u),t),new B.Pi("Scannear",C.vq,q,new B.cb4(u),t)],p)
if(u.d)p=D.bf5
else{x=A.a([D.cl3,C.U,D.ajb,C.bO,D.clD,C.ap],p)
w=s==null
if(w&&!u.f)x.push(L.a8F)
else if(w)x.push(new B.ahN(r,t))
else{w=J.a6(s)
if(w.gY(s))x.push(D.bKm)
else{v=A.a([],p)
for(w=w.gW(s);w.q();)C.e.n(v,A.a([D.pT,new B.aGT(w.gE(w),t)],p))
v.push(D.pT)
C.e.n(x,v)}}p=x}return new B.adE(r,q,p,t)}}
B.ag_.prototype={
P(){return new B.ag0()}}
B.ag0.prototype={
ac(){this.ap()
$.aA.b3$.push(this)
this.km()},
m(){$.aA.ic(this)
this.a7()},
nj(d){if(d===C.et)this.km()},
km(){var x=0,w=A.n(y.H),v,u=this,t
var $async$km=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cJI(),$async$km)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.cgF(u,t))
case 1:return A.l(v,w)}})
return A.m($async$km,w)},
Qx(){var x=0,w=A.n(y.H),v=this,u
var $async$Qx=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ae(u).ag("/cobrar",null,y.X),$async$Qx)
case 2:if(v.c!=null)v.km()
return A.l(null,w)}})
return A.m($async$Qx,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gD7(),k=y.p,j=A.a([new B.Pi("Scannear",C.vq,!0,new B.cgG(),n),new B.Pi("Cobrar",C.lQ,!1,o.gaTU(),n)],k),i=A.a([D.cmT,C.U,new B.V3(290,!1,l,n),C.bO,D.clE,C.ap],k),h=m==null
if(h&&!o.e)i.push(G.a8C)
else if(h)i.push(new B.ahN(l,n))
else{h=A.a([],k)
x=m.a
if(x.length===0)h.push(D.bKM)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u].a
s=t[1]
r=A.a([],v)
q=t[2]
if(q!=null)r.push(q)
q=t[3]
if(q!=null)r.push(q===1?"1 pessoa":A.p(q)+" pessoas")
r=C.e.a1(r," \xb7 ")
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
t=p}C.e.n(h,A.a([D.pT,new B.ajq(s,r,t,q>0,n,n)],k))}h.push(D.pT)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
h.push(new B.ajq("Cobrado hoje",k,n,!1,E.cJ2(m.b),n))
h.push(D.pT)
C.e.n(i,h)}return new B.adE(l,j,i,n)}}
B.adE.prototype={
t(d){var x=null,w=C.CZ.B(0,new A.a3(0,A.aT(d,C.b5,y.w).w.r.b,0,0)),v=A.a([new A.dd(C.bi,x,x,A.pY(C.lO,new B.bW9(d),"Voltar"),x),C.U,D.cbf,C.aB,A.em(C.bl,this.d,C.r,C.bq,8,8),C.aB],y.p)
C.e.n(v,this.e)
return A.cO(x,C.bA,A.bF(!0,A.B6(A.d3(v,x,w,x,x,!1,!1),x,this.c),x,C.Y,!1),!0,x)}}
B.Pi.prototype={
t(d){var x=this,w=null,v=x.e,u=v?C.t:C.z,t=v?$.ay:C.t
return A.bh(w,!0,w,A.hj(!1,C.aN,!0,w,A.f0(!1,w,!0,A.aG(new A.S(C.bZ,A.N(A.a([A.b4(x.d,u,w,w,16),C.bg,A.h(x.c,w,w,w,w,A.aH(w,w,u,w,w,w,w,w,w,w,w,14,w,w,C.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],y.p),C.u,C.h,C.I,0,w),w),38,w),C.ab,!0,w,w,w,w,w,w,w,w,x.f,w,w,w,w,w,w,w),C.r,t,0,w,w,C.ab,w,w,C.cX),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,v,w,w,w,w,w,w,C.a5,w)}}
B.aey.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.L,x,x)}}
B.acn.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.aH,x,x)}}
B.ahN.prototype={
t(d){var x=null
return new A.S(C.q_,A.w(A.a([D.c8r,new A.al(A.cP(C.t4,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.l),x)}}
B.ajq.prototype={
t(d){var x,w,v=this,u=null,t=y.p,s=A.a([A.h(v.c,u,u,u,u,C.aa,u,u)],t),r=v.d
if(r.length!==0)s.push(A.h(r,u,u,u,u,C.L,u,u))
t=A.a([A.a5(A.w(s,C.G,C.h,C.l),1),C.ag],t)
s=v.e
if(s!=null){r=v.f
x=r?C.cL:C.dG
w=A.X(999)
t.push(A.B(u,A.h(s,u,u,u,u,A.aH(u,u,r?C.cU:C.cn,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.r,u,u,new A.P(x,u,u,w,u,u,C.y),u,u,u,C.dJ,u,u,u))}s=v.r
if(s!=null)t.push(A.h(s,u,u,u,u,C.aa,u,u))
return new A.S(C.co,A.N(t,C.u,C.h,C.l,0,u),u)}}
B.aj9.prototype={
t(d){var x=null,w=this.d,v=w?C.cL:C.dG,u=A.X(999)
return A.B(x,A.h(this.c,x,x,x,x,A.aH(x,x,w?C.cU:C.cn,x,x,x,x,x,x,x,x,12,x,x,C.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.r,x,x,new A.P(v,x,x,u,x,x,C.y),x,x,x,C.dJ,x,x,x)}}
B.aGT.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s)
if(l!=null)k.push(C.cP[A.ey(l)-1]+", "+A.aw(l)+" "+C.bd[A.aq(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.p(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.a1(k," \xb7 ")
k=m.z
t=k.length===0?n:C.e.ga5(k)
k=m.y
if(k!=null)s=new A.W("Entrou \xe0s "+B.ddM(k),!0)
else if(t!=null){k=new A.W("Chegou \xe0s "+B.ddM(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bSd
else if(x)k=D.bRe
else k=m.f?D.bQI:D.bRO
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=y.p
x=A.a([A.h(m.b,n,n,n,n,C.aa,n,n)],k)
if(u.length!==0)x.push(new A.S(K.N2,A.h(u,n,n,n,n,C.L,n,n),n))
return new A.S(C.co,A.N(A.a([A.a5(A.w(x,C.G,C.h,C.l),1),C.ag,new B.aj9(o,q,n)],k),C.G,C.h,C.l,0,n),n)}}
B.abM.prototype={
P(){return new B.abN(new A.aa(Date.now(),0,!1),C.lC)}}
B.abN.prototype={
ac(){var x=this
x.ap()
$.aA.b3$.push(x)
x.km()
x.as=A.ro(C.hu,new B.bI9(x))},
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
return A.d(A.alC(),$async$km)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bI7(u,t))
s=t==null?null:t.b
if(s==null)s=C.jL
u.Q=A.de(s,u.gD7())
case 1:return A.l(v,w)}})
return A.m($async$km,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.gS().F($.bb(),y.D).b,l=o.w,k=l==null
if(k)x=n
else{x=l.c
x=x==null?n:C.f.C(x).length!==0}if(x===!0){x=l.c
x.toString
w=C.f.C(x)}else{x=m==null?n:m.b
w=x==null?"":x}x=o.y.cc(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.k.eF(C.j.aL(x,1000)/1000)
u=C.k.ah(C.j.aL(x,1000)/C.j.aL(o.z.a,1000),0,1)
x=A.X(16)
t=A.bE(C.fe,0.5)
s=A.X(16)
r=A.bE(C.fe,0.5)
k=!k
if(k)q=A.axc(C.t,A.kn("/q/"+l.a),C.ye,C.yf,C.Y,"C\xf3digo QR da conta",186)
else q=o.x?D.bXM:A.bY(A.w(A.a([C.Pl,C.aE,D.cfm,new A.al(A.cP(C.t4,n,n,o.gD7(),n,n),n)],y.p),C.u,C.h,C.I),n,n)
p=y.p
s=A.a([A.B(n,A.aG(q,186,186),C.r,n,n,new A.P(C.t,n,r,s,n,n,C.y),n,n,n,C.cM,n,n,214)],p)
if(k){k=A.X(2)
C.e.n(s,A.a([C.af,A.B(C.bi,A.arJ(C.J,A.B(n,n,C.r,n,n,new A.P(C.u6,n,n,A.X(2),n,n,C.y),n,n,n,n,n,n,n),n,u),C.r,n,n,new A.P(C.fe,n,n,k,n,n,C.y),n,4,n,n,n,n,214),C.aE,A.bh(n,n,n,A.h("Novo c\xf3digo em "+v+" s",n,n,n,n,C.L,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,C.a5,n)],p))}s.push(C.U)
k=w.length===0?"?":w
r=m==null?n:m.go
s.push(A.N(A.a([new A.cg(k,32,r,!1,!0,n),C.ag,new A.dg(1,C.be,A.w(A.a([A.h(w,n,n,n,n,C.aa,n,n),D.chf],p),C.G,C.h,C.l),n)],p),C.u,C.bS,C.l,0,n))
return A.B(n,A.w(s,C.u,C.h,C.l),C.r,n,n,new A.P(C.t,n,t,x,n,n,C.y),n,n,n,C.cM,n,n,n)}}
B.aTj.prototype={}
B.aTF.prototype={}
B.aTK.prototype={}
B.V3.prototype={
P(){return new B.agS(B.duE(D.aqj,D.brU),null,null)}}
B.agS.prototype={
gKq(){var x,w=this,v=w.e
if(v===$){x=A.cF(null,M.MS,null,null,w)
w.e!==$&&A.b_()
w.e=x
v=x}return v},
ac(){this.ap()
$.aA.b3$.push(this)},
bX(){var x,w,v=this
v.dI()
x=v.c
x.toString
if(A.aT(x,null,y.w).w.ax)v.gKq().cY(0)
else{x=v.gKq()
w=x.r
if(!(w!=null&&w.a!=null))x.aCA(0,!0)}},
nj(d){if(this.f)return
if(d===C.et)this.d.jY(0)
else if(d===C.mL)this.d.cY(0)},
m(){var x=this
$.aA.ic(x)
x.gKq().m()
x.d.m()
x.aPB()},
DJ(d){return this.b9_(d)},
b9_(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$DJ=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dMX(t)
if(p==null){s=u.c.O(y.q).f
s.XP()
s.a3(D.bZ6)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cY(0),$async$DJ)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ae(r).ag(m,null,y.X),$async$DJ)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jY(0),$async$DJ)
case 5:case 1:return A.l(v,w)}})
return A.m($async$DJ,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=x.d,s=y.p
s=A.a([A.hX(A.X(16),A.aG(new A.by(C.aw,w,C.e0,C.x,A.a([C.iF,new B.a5b(t,x.gb8Z(),new B.cqH(),w),A.bY(A.aG(new A.by(C.aw,w,C.aC,C.x,A.a([D.bPj,A.eX(x.gKq(),new B.cqI(x,u),w)],s),w),u,u),w,w),A.ca(16,A.bY(A.B(w,D.cfH,C.r,w,w,new A.P(C.t,w,w,A.X(999),w,w,C.y),w,w,w,C.dJ,w,w,w),w,w),w,w,0,0,w,w)],s),w),v,w),C.bh)],s)
if(x.a.d)s.push(new A.kf(t,new B.cqJ(x),w,w,y.n))
return A.w(s,C.E,C.h,C.l)}}
B.Xy.prototype={
t(d){return D.aoX}}
B.aFi.prototype={
aX(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aC(),m=A.bd()
m.r=C.t.gv(0)
m.b=C.bR
m.c=4
m.d=C.ip
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cM(n,C.aQ,o,o,A.a([],v))
u.ar(new A.f2(2,44))
u.ar(new A.cT(2,16))
u.Ak(D.bIZ,D.yg)
u.ar(new A.cT(44,2))
d.dX(u,m)
u=new A.cM(n,C.aQ,o,o,A.a([],v))
t=x-44
u.ar(new A.f2(t,2))
s=x-16
u.ar(new A.cT(s,2))
r=x-2
u.Ak(new A.K(r,16),D.yg)
u.ar(new A.cT(r,44))
d.dX(u,m)
u=new A.cM(n,C.aQ,o,o,A.a([],v))
q=w-44
u.ar(new A.f2(r,q))
p=w-16
u.ar(new A.cT(r,p))
r=w-2
u.Ak(new A.K(s,r),D.yg)
u.ar(new A.cT(t,r))
d.dX(u,m)
v=new A.cM(n,C.aQ,o,o,A.a([],v))
v.ar(new A.f2(44,r))
v.ar(new A.cT(16,r))
v.Ak(new A.K(2,p),D.yg)
v.ar(new A.cT(2,q))
d.dX(v,m)},
dN(d){return!1}}
B.aTO.prototype={}
B.akM.prototype={
m(){var x=this,w=x.bB$
if(w!=null)w.a2(0,x.gfI())
x.bB$=null
x.a7()},
bS(){this.cr()
this.cN()
this.fJ()}}
B.aq0.prototype={
I(){return"DetectionSpeed."+this.b}}
B.a5b.prototype={
P(){return new B.aJR()}}
B.aJR.prototype={
b7U(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.kf(x,new B.caD(this),null,null,y.n)},
XY(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$XY=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.he(t,A.u(t).i("he<1>")).Ya(s.d,!1,B.dMA())
x=2
return A.d(u.jY(0),$async$XY)
case 2:return A.l(null,w)}})
return A.m($async$XY,w)},
MH(){var x=0,w=A.n(y.H),v=this,u
var $async$MH=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aI(0)
x=2
return A.d(y.x.b(u)?u:A.e6(u,y.H),$async$MH)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cY(0),$async$MH)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$MH,w)},
ac(){var x,w=this
w.ap()
x=w.a.c
w.d!==$&&A.bu()
w.d=x
w.XY()},
m(){this.a7()
this.MH()},
nj(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.xJ}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jY(0)
break
case 2:w.cY(0)
break}}}
B.aTD.prototype={}
B.a5e.prototype={
biA(){var x=this
x.CW=$.I_().gavF().Ya(new B.biI(x),!1,new B.biJ(x))
x.cx=$.I_().gaD9().li(new B.biK(x))
x.cy=$.I_().gaEd().li(new B.biL(x))},
b8b(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aI(0)
w=x.cx
if(w!=null)w.aI(0)
w=x.cy
if(w!=null)w.aI(0)
x.cy=x.cx=x.CW=null
w=x.a
x.sv(0,w.br9(!1,w.r===C.jo?C.jo:C.abe))
return!0},
jY(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jY=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.xU(C.xI,A.xT(null,null,C.xI.geT(0))))
if(s.a.e){x=1
break}r=C.Bi
q=new B.bBX(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.biA()
x=7
return A.d($.I_().lt(0,q),$async$jY)
case 7:p=f
if(!s.db)s.sv(0,s.a.brv(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tz){o=m
if(!s.db)s.sv(0,s.a.brx(C.Bi,o,!0,!1,C.aR,C.jo,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jY,w)},
cY(d){var x=0,w=A.n(y.H),v=this
var $async$cY=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b8b()?2:3
break
case 2:x=4
return A.d($.I_().cY(0),$async$cY)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cY,w)},
tJ(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tJ=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.am(A.xU(C.a1i,A.xT(null,null,C.a1i.geT(0))))
if(u.db)A.am(A.xU(C.xI,A.xT(null,null,C.xI.geT(0))))
if(!t.e){x=1
break}if(t.r===C.jo){x=1
break}x=3
return A.d($.I_().tJ(),$async$tJ)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tJ,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.ha()
x=3
return A.d($.I_().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.xV.prototype={
Mg(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.xV(w,v,f,u,t,s,r,k==null?x.w:k)},
br9(d,e){var x=null
return this.Mg(x,x,x,x,d,x,e,x)},
brv(d,e,f,g,h,i){return this.Mg(d,e,null,f,g,h,i,null)},
brx(d,e,f,g,h,i,j){return this.Mg(null,d,e,f,g,h,i,j)},
bqU(d){var x=null
return this.Mg(x,x,x,x,x,x,x,d)},
bqP(d){var x=null
return this.Mg(x,x,x,x,x,x,d,x)}}
B.ayZ.prototype={
t(d){var x=null,w=A.a([D.bK8],y.p)
w.push(A.h(C.k6.geT(0),x,x,x,x,C.a9Y,x,x))
return A.kt(A.bY(A.w(w,C.u,C.h,C.I),x,x),C.ao,!0)}}
B.bBX.prototype={
ZR(){var x,w,v=this,u=A.F(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("ak<1,v>")
x=A.U(new A.ak(x,new B.bBY(),w),w.i("aX.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["D<~>()","D<~>({announce:C})","D<~>(mE)","Xy(M,tz,e?)","ch(M,xV,e?)","e(M,xV,e?)","~(L,c7)"])
B.cKO.prototype={
$1(d){return new H.Fx(I.y9,d,this.a)},
$S:1375}
B.cKL.prototype={
$1(d){return this.a.$0()},
$S:147}
B.cKM.prototype={
$1(d){return this.a.$0()},
$S:147}
B.cKN.prototype={
$1(d){return this.a.$0()},
$S:147}
B.b5x.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:118}
B.cb6.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aI(0)
x.w=A.de(C.eh,new B.cb5(x))},
$S:0}
B.cb5.prototype={
$0(){return this.a.D8(!0)},
$S:0}
B.cb0.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.cb3.prototype={
$0(){var x=this.a
return x.p(new B.cb2(x))},
$S:0}
B.cb2.prototype={
$0(){return this.a.d=!1},
$S:0}
B.cb4.prototype={
$0(){var x=this.a
return x.p(new B.cb1(x))},
$S:0}
B.cb1.prototype={
$0(){return this.a.d=!0},
$S:0}
B.cgF.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.cgG.prototype={
$0(){},
$S:0}
B.bW9.prototype={
$0(){return A.ap(this.a,!1).ji()},
$S:0}
B.bI9.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bI8())},
$S:57}
B.bI8.prototype={
$0(){},
$S:0}
B.bI7.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).ea(v)
u.z=v>3e7?x:C.lC}},
$S:0}
B.cqH.prototype={
$3(d,e,f){return D.clc},
$S:z+3}
B.cqI.prototype={
$2(d,e){var x=null,w=this.a.gKq().x
w===$&&A.b()
return A.ca(x,A.B(x,x,C.r,C.u6,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:214}
B.cqJ.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jo)return C.a6
x=t===C.abf
t=x?C.cL:C.dG
w=A.X(999)
v=x?"Ligada":"Desligada"
return new A.S(D.arM,A.bh(u,!0,u,A.f0(!1,u,!0,A.B(u,A.N(A.a([D.azT,A.B(u,A.h(v,u,u,u,u,A.aH(u,u,x?C.cU:C.cn,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.r,u,u,new A.P(t,u,u,w,u,u,C.y),u,u,u,C.dJ,u,u,u)],y.p),C.u,C.h,C.l,0,u),C.r,u,F.kq,D.afW,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbCO(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a5,u),u)},
$S:z+4}
B.caD.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.aoY}x=e.c
if(x!=null){w=new B.ayZ(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jp(new B.caC(this.a,e))},
$S:z+5}
B.caC.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b7U(u,e)
v.a.toString
x=u.f
v=A.ai(1/0,e.a,e.b)
u=A.ai(1/0,e.c,e.d)
w=A.uW(A.Gk(A.DV(C.J,A.aG($.I_().avK(),x.b,x.a),C.r,C.bx),new A.af(v,u)),C.x,null)
return w},
$S:109}
B.biI.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.B(0,d)},
$S:1376}
B.biJ.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xc(d)},
$S:70}
B.biK.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqP(d))},
$S:1377}
B.biL.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqU(d))},
$S:117}
B.bBY.prototype={
$1(d){return d.c},
$S:1378};(function aliases(){var x=B.akM.prototype
x.aPB=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.afm.prototype,"gD7",0,0,null,["$1$announce","$0"],["D8","km"],1,0,0)
var t
w(t=B.ag0.prototype,"gD7","km",0)
w(t,"gaTU","Qx",0)
w(B.abN.prototype,"gD7","km",0)
v(B.agS.prototype,"gb8Z","DJ",2)
u(B,"dMA","duH",6)
w(t=B.a5e.prototype,"gbCO","tJ",0)
w(t,"geG","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.L,[B.aw1,B.U5,B.xV,B.bBX])
v(A.bv,[B.cKO,B.cKL,B.cKM,B.cKN,B.b5x,B.bI9,B.cqH,B.cqJ,B.caD,B.biI,B.biJ,B.biK,B.biL,B.bBY])
u(B.Jp,A.ev)
v(A.G,[B.afl,B.ag_,B.V3,B.a5b])
v(A.Z,[B.aTF,B.aTK,B.aTO,B.aTD])
u(B.afm,B.aTF)
v(A.bN,[B.cb6,B.cb5,B.cb0,B.cb3,B.cb2,B.cb4,B.cb1,B.cgF,B.cgG,B.bW9,B.bI8,B.bI7])
u(B.ag0,B.aTK)
v(A.H,[B.adE,B.Pi,B.aey,B.acn,B.ahN,B.ajq,B.aj9,B.aGT,B.Xy,B.ayZ])
u(B.abM,A.dC)
u(B.aTj,A.dx)
u(B.abN,B.aTj)
u(B.akM,B.aTO)
u(B.agS,B.akM)
v(A.cL,[B.cqI,B.caC])
u(B.aFi,A.qq)
u(B.aq0,A.fk)
u(B.aJR,B.aTD)
u(B.a5e,A.cZ)
x(B.aTj,A.el)
x(B.aTF,A.el)
x(B.aTK,A.el)
x(B.aTO,A.el)
w(B.akM,A.hQ)
x(B.aTD,A.el)})()
A.bq(b.typeUniverse,JSON.parse('{"afl":{"G":[],"e":[],"f":[]},"ag_":{"G":[],"e":[],"f":[]},"abM":{"G":[],"e":[],"f":[]},"Jp":{"G":[],"e":[],"f":[]},"afm":{"Z":["afl"],"el":[]},"ag0":{"Z":["ag_"],"el":[]},"adE":{"H":[],"e":[],"f":[]},"Pi":{"H":[],"e":[],"f":[]},"aey":{"H":[],"e":[],"f":[]},"acn":{"H":[],"e":[],"f":[]},"ahN":{"H":[],"e":[],"f":[]},"ajq":{"H":[],"e":[],"f":[]},"aj9":{"H":[],"e":[],"f":[]},"aGT":{"H":[],"e":[],"f":[]},"abN":{"Z":["abM"],"el":[]},"V3":{"G":[],"e":[],"f":[]},"Xy":{"H":[],"e":[],"f":[]},"agS":{"Z":["V3"],"el":[]},"aFi":{"aW":[]},"a5b":{"G":[],"e":[],"f":[]},"aJR":{"Z":["a5b"],"el":[]},"a5e":{"cZ":["xV"],"aW":[]},"ayZ":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.A
return{D:x("cH"),x:x("D<~>"),k:x("r<kQ>"),G:x("r<U5>"),v:x("r<fN>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(v,c,c?,v?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dD"),Y:x("U5"),N:x("c"),n:x("kf<xV>"),J:x("ls<mE>"),q:x("dk"),z:x("@"),r:x("t<U5>?"),g:x("t<@>?"),X:x("L?"),t:x("aw1?"),E:x("rs?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.afa=new A.dQ(C.tF,C.ae,C.tF,C.ae)
D.afW=new A.P(null,null,D.afa,null,null,null,C.y)
D.cpw=new B.aj9("S\xf3 funciona na tua conta",!0,null)
D.ajb=new A.eY(C.J,null,null,D.cpw,null)
D.c52=new A.O(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cb6=new A.E("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c52,C.a3,null,null,null,null,null,null)
D.bKq=new A.S(C.i6,D.cb6,null)
D.ajf=new A.eY(C.J,null,null,D.bKq,null)
D.aoX=new A.ok(C.cn,!0,D.ajf,null)
D.aoY=new A.ok(C.ao,!0,null,null)
D.aqj=new B.aq0(0,0,"noDuplicates")
D.aqk=new B.aq0(1,1,"normal")
D.pT=new A.kz(0.5,0.5,null,null,C.fe,null)
D.arM=new A.a3(0,14,0,0)
D.cgB=new A.E("Lanterna",null,C.ce,null,null,null,null,null,null,null)
D.azT=new A.bI(1,C.au,D.cgB,null)
D.cmS=new B.aey("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bPW=new B.V3(420,!0,null,null)
D.bf5=x([D.cmS,C.U,D.bPW],y.p)
D.brU=x([C.tB],y.k)
D.cqc=x([],y.k)
D.byK=x([],y.G)
D.bIZ=new A.K(16,2)
D.aCl=new A.aZ(57911,"MaterialIcons",null,!1)
D.aCS=new A.ba(D.aCl,null,C.t,null,null,null)
D.bK8=new A.S(C.MZ,D.aCS,null)
D.cdd=new A.E("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.ce,null,null,null,null,null,null,null)
D.bKm=new A.S(C.q_,D.cdd,null)
D.chu=new A.E("Sem marca\xe7\xf5es para hoje.",null,C.ce,null,null,null,null,null,null,null)
D.bKM=new A.S(C.fZ,D.chu,null)
D.clS=new B.aFi(null)
D.apT=new A.t_(D.clS,null,C.aR,null,null)
D.bPj=new A.eV(0,0,0,0,null,null,D.apT,null)
D.yg=new A.b7(14,14)
D.bQI=new A.W("Bilhete",!1)
D.bRe=new A.W("Organizas",!1)
D.bRO=new A.W("Por entrar",!1)
D.bSd=new A.W("Sem bilhete pago",!1)
D.bXM=new A.k9(186,186,8,C.ff,0,null)
D.c9s=new A.E("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.bZ6=new A.bH(D.c9s,null,null,null,null,null,null,null,null,null,null,null,null,C.S,!1,null,null,null,C.x,null)
D.c8r=new A.E("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.ce,C.a3,null,null,null,null,null,null)
D.cbf=new A.E("Entrada",null,C.hT,null,null,null,null,null,null,null)
D.cfm=new A.E("Sem liga\xe7\xe3o",null,C.L,null,null,null,null,null,null,null)
D.cfH=new A.E("\xc0 procura de um QR\u2026",null,C.kj,null,null,null,null,null,null,null)
D.chf=new A.E("Um QR para todos os eventos",null,C.L,null,null,null,null,null,null,null)
D.cl3=new B.abM(null)
D.clc=new B.Xy(null)
D.clD=new B.acn("D\xc1 ENTRADA EM",null)
D.clE=new B.acn("HOJE",null)
D.cmT=new B.aey("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cnY=new B.afl(null)
D.cof=new B.ag_(null)})()};
(a=>{a["975ABbsXa/avtmrYeHEY3N3MyiE="]=a.current})($__dart_deferred_initializers__);