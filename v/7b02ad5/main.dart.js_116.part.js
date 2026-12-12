((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dMS(d){var x,w,v=A.aU("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fB(C.f.C(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aNd(w,x)},
cJD(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cJD=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.ie("partner_today",y.z),$async$cJD)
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
J.bn(r,new A.aNE([k,n,m,l]))}}p=A.aF(J.i(s,"charged_cents"))
p=p==null?null:C.k.F(p)
if(p==null)p=0
o=A.aF(J.i(s,"charged_count"))
o=o==null?null:C.k.F(o)
if(o==null)o=0
v=new B.aw0(r,p,o)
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
return A.m($async$cJD,w)},
aw0:function aw0(d,e,f){this.a=d
this.b=e
this.c=f},
duM(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
g=A.p(g==null?"Evento":g)
x=j.h(d,"date")
x=A.d_(A.p(x==null?"":x))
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
p=A.d_(A.p(p==null?"":p))
p=p==null?k:p.dH()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.an(j==null?C.ai:j)
while(j.q()){n=j.gE(j)
if(t.b(n)&&A.d_(A.p(J.i(n,"at")))!=null){m=J.a6(n)
l=m.h(n,"partner")
l=A.p(l==null?"Parceiro":l)
o.push(new A.aN0(A.d9(A.p(m.h(n,"at"))).dH(),l))}}return new B.U5(h,g,x,w,v,u,r,s,q,p,o)},
cJB(){var x=0,w=A.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cJB=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.ie("my_entries",y.z),$async$cJB)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.an(s),o=y.f;p.q();){q=p.gE(p)
if(o.b(q))J.bn(r,B.duM(q))}v=r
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
return A.m($async$cJB,w)},
dMb(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbs().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cKJ(w)
u=u.ch
u===$&&A.b()
return u.M0(0,"entries-"+w,C.yo).NU(new B.cKG(d),C.GQ,x.$1("user_id"),v,"event_checkins").NU(new B.cKH(d),C.GQ,x.$1("user_id"),v,"booking_arrivals").NU(new B.cKI(d),C.GR,x.$1("buyer_id"),v,"event_tickets").PK(0)},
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
cKJ:function cKJ(d){this.a=d},
cKG:function cKG(d){this.a=d},
cKH:function cKH(d){this.a=d},
cKI:function cKI(d){this.a=d},
drk(){return new B.Jp(null)},
ddG(d){return C.f.aO(C.j.k(A.i0(d)),2,"0")+":"+C.f.aO(C.j.k(A.hN(d)),2,"0")},
Jp:function Jp(d){this.a=d},
b5w:function b5w(){},
afm:function afm(d){this.a=d},
afn:function afn(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
cb1:function cb1(d){this.a=d},
cb0:function cb0(d){this.a=d},
caW:function caW(d,e){this.a=d
this.b=e},
caZ:function caZ(d){this.a=d},
caY:function caY(d){this.a=d},
cb_:function cb_(d){this.a=d},
caX:function caX(d){this.a=d},
ag0:function ag0(d){this.a=d},
ag1:function ag1(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cgA:function cgA(d,e){this.a=d
this.b=e},
cgB:function cgB(){},
adF:function adF(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bW4:function bW4(d){this.a=d},
Pi:function Pi(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aez:function aez(d,e){this.c=d
this.a=e},
aco:function aco(d,e){this.c=d
this.a=e},
ahO:function ahO(d,e){this.c=d
this.a=e},
ajr:function ajr(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aja:function aja(d,e,f){this.c=d
this.d=e
this.a=f},
aGS:function aGS(d,e){this.c=d
this.a=e},
abN:function abN(d){this.a=d},
abO:function abO(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bI3:function bI3(d){this.a=d},
bI2:function bI2(){},
bI1:function bI1(d,e){this.a=d
this.b=e},
aTi:function aTi(){},
aTE:function aTE(){},
aTJ:function aTJ(){},
V3:function V3(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agT:function agT(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.e7$=e
_.bB$=f
_.c=_.a=null},
cqC:function cqC(){},
cqD:function cqD(d,e){this.a=d
this.b=e},
cqE:function cqE(d){this.a=d},
Xy:function Xy(d){this.a=d},
aFh:function aFh(d){this.a=d},
aTN:function aTN(){},
akN:function akN(){},
aq0:function aq0(d,e,f){this.c=d
this.a=e
this.b=f},
duC(d,e){},
a5c:function a5c(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aJQ:function aJQ(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cay:function cay(d){this.a=d},
cax:function cax(d,e){this.a=d
this.b=e},
aTC:function aTC(){},
duz(d,e){var x=null,w=d===D.aqj?250:0
return new B.a5f(d,w,e,new A.ls(x,x,y.J),new B.xU(x,C.Bi,x,!1,!1,C.aQ,C.jo,1),$.ab())},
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
biC:function biC(d){this.a=d},
biD:function biD(d){this.a=d},
biE:function biE(d){this.a=d},
biF:function biF(d){this.a=d},
xU:function xU(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
ayY:function ayY(d){this.a=d},
bBR:function bBR(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bBS:function bBS(){}},D,E,F,G,H,I,K,L,M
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
B.aw0.prototype={}
B.U5.prototype={}
B.Jp.prototype={
b8(d,e){var x=y.E
return e.G(A.cA($.bb(),new B.b5w(),y.D,x),x)===C.d4?D.cob:D.cnU}}
B.afm.prototype={
P(){return new B.afn()}}
B.afn.prototype={
ac(){var x=this
x.ap()
$.aA.b3$.push(x)
x.km()
x.r=B.dMb(new B.cb1(x))},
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
D8(d){return this.b73(d)},
km(){return this.D8(!1)},
b73(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$D8=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.F(y.N,y.Y)
o=u.e
o=J.an(o==null?D.byI:o)
while(o.q()){t=o.gE(o)
p.j(0,t.a,t)}x=3
return A.d(B.cJB(),$async$D8)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.caW(u,s))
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
return A.m($async$D8,w)},
t(d){var x,w,v,u=this,t=null,s=u.e,r=u.gD7(),q=u.d,p=y.p
q=A.a([new B.Pi("QR code",C.vl,!q,new B.caZ(u),t),new B.Pi("Scannear",C.vq,q,new B.cb_(u),t)],p)
if(u.d)p=D.bf3
else{x=A.a([D.cl_,C.T,D.aja,C.bO,D.clz,C.ao],p)
w=s==null
if(w&&!u.f)x.push(L.a8E)
else if(w)x.push(new B.ahO(r,t))
else{w=J.a6(s)
if(w.gY(s))x.push(D.bKl)
else{v=A.a([],p)
for(w=w.gW(s);w.q();)C.e.n(v,A.a([D.pS,new B.aGS(w.gE(w),t)],p))
v.push(D.pS)
C.e.n(x,v)}}p=x}return new B.adF(r,q,p,t)}}
B.ag0.prototype={
P(){return new B.ag1()}}
B.ag1.prototype={
ac(){this.ap()
$.aA.b3$.push(this)
this.km()},
m(){$.aA.ic(this)
this.a7()},
nj(d){if(d===C.et)this.km()},
km(){var x=0,w=A.n(y.H),v,u=this,t
var $async$km=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cJD(),$async$km)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.cgA(u,t))
case 1:return A.l(v,w)}})
return A.m($async$km,w)},
Qw(){var x=0,w=A.n(y.H),v=this,u
var $async$Qw=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ae(u).ag("/cobrar",null,y.X),$async$Qw)
case 2:if(v.c!=null)v.km()
return A.l(null,w)}})
return A.m($async$Qw,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gD7(),k=y.p,j=A.a([new B.Pi("Scannear",C.vq,!0,new B.cgB(),n),new B.Pi("Cobrar",C.lR,!1,o.gaTS(),n)],k),i=A.a([D.cmP,C.T,new B.V3(290,!1,l,n),C.bO,D.clA,C.ao],k),h=m==null
if(h&&!o.e)i.push(G.a8B)
else if(h)i.push(new B.ahO(l,n))
else{h=A.a([],k)
x=m.a
if(x.length===0)h.push(D.bKL)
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
t=p}C.e.n(h,A.a([D.pS,new B.ajr(s,r,t,q>0,n,n)],k))}h.push(D.pS)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
h.push(new B.ajr("Cobrado hoje",k,n,!1,E.cIY(m.b),n))
h.push(D.pS)
C.e.n(i,h)}return new B.adF(l,j,i,n)}}
B.adF.prototype={
t(d){var x=null,w=C.CZ.B(0,new A.a3(0,A.aT(d,C.b4,y.w).w.r.b,0,0)),v=A.a([new A.dd(C.bh,x,x,A.pY(C.lP,new B.bW4(d),"Voltar"),x),C.T,D.cbe,C.aA,A.em(C.bk,this.d,C.r,C.bp,8,8),C.aA],y.p)
C.e.n(v,this.e)
return A.cO(x,C.bA,A.bF(!0,A.B5(A.d3(v,x,w,x,x,!1,!1),x,this.c),x,C.Y,!1),!0,x)}}
B.Pi.prototype={
t(d){var x=this,w=null,v=x.e,u=v?C.t:C.x,t=v?$.ay:C.t
return A.bh(w,!0,w,A.hj(!1,C.aM,!0,w,A.f_(!1,w,!0,A.aG(new A.S(C.bZ,A.N(A.a([A.b4(x.d,u,w,w,16),C.bf,A.h(x.c,w,w,w,w,A.aH(w,w,u,w,w,w,w,w,w,w,w,14,w,w,C.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],y.p),C.u,C.h,C.I,0,w),w),38,w),C.ab,!0,w,w,w,w,w,w,w,w,x.f,w,w,w,w,w,w,w),C.r,t,0,w,w,C.ab,w,w,C.cX),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,v,w,w,w,w,w,w,C.a4,w)}}
B.aez.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.L,x,x)}}
B.aco.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.aG,x,x)}}
B.ahO.prototype={
t(d){var x=null
return new A.S(C.pZ,A.x(A.a([D.c8q,new A.am(A.cR(C.t3,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.l),x)}}
B.ajr.prototype={
t(d){var x,w,v=this,u=null,t=y.p,s=A.a([A.h(v.c,u,u,u,u,C.a9,u,u)],t),r=v.d
if(r.length!==0)s.push(A.h(r,u,u,u,u,C.L,u,u))
t=A.a([A.a5(A.x(s,C.G,C.h,C.l),1),C.af],t)
s=v.e
if(s!=null){r=v.f
x=r?C.cL:C.dG
w=A.X(999)
t.push(A.B(u,A.h(s,u,u,u,u,A.aH(u,u,r?C.cU:C.cn,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.r,u,u,new A.P(x,u,u,w,u,u,C.z),u,u,u,C.dJ,u,u,u))}s=v.r
if(s!=null)t.push(A.h(s,u,u,u,u,C.a9,u,u))
return new A.S(C.co,A.N(t,C.u,C.h,C.l,0,u),u)}}
B.aja.prototype={
t(d){var x=null,w=this.d,v=w?C.cL:C.dG,u=A.X(999)
return A.B(x,A.h(this.c,x,x,x,x,A.aH(x,x,w?C.cU:C.cn,x,x,x,x,x,x,x,x,12,x,x,C.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.r,x,x,new A.P(v,x,x,u,x,x,C.z),x,x,x,C.dJ,x,x,x)}}
B.aGS.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s)
if(l!=null)k.push(C.cP[A.ey(l)-1]+", "+A.aw(l)+" "+C.bc[A.aq(l)-1])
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
if(k!=null)s=new A.W("Entrou \xe0s "+B.ddG(k),!0)
else if(t!=null){k=new A.W("Chegou \xe0s "+B.ddG(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bSc
else if(x)k=D.bRd
else k=m.f?D.bQH:D.bRN
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=y.p
x=A.a([A.h(m.b,n,n,n,n,C.a9,n,n)],k)
if(u.length!==0)x.push(new A.S(K.N2,A.h(u,n,n,n,n,C.L,n,n),n))
return new A.S(C.co,A.N(A.a([A.a5(A.x(x,C.G,C.h,C.l),1),C.af,new B.aja(o,q,n)],k),C.G,C.h,C.l,0,n),n)}}
B.abN.prototype={
P(){return new B.abO(new A.aa(Date.now(),0,!1),C.lD)}}
B.abO.prototype={
ac(){var x=this
x.ap()
$.aA.b3$.push(x)
x.km()
x.as=A.ro(C.hu,new B.bI3(x))},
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
break}u.p(new B.bI1(u,t))
s=t==null?null:t.b
if(s==null)s=C.jL
u.Q=A.de(s,u.gD7())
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
t=A.bE(C.fe,0.5)
s=A.X(16)
r=A.bE(C.fe,0.5)
k=!k
if(k)q=A.axb(C.t,A.kn("/q/"+l.a),C.ye,C.yf,C.Y,"C\xf3digo QR da conta",186)
else q=o.x?D.bXM:A.bY(A.x(A.a([C.Pl,C.aD,D.cfj,new A.am(A.cR(C.t3,n,n,o.gD7(),n,n),n)],y.p),C.u,C.h,C.I),n,n)
p=y.p
s=A.a([A.B(n,A.aG(q,186,186),C.r,n,n,new A.P(C.t,n,r,s,n,n,C.z),n,n,n,C.cM,n,n,214)],p)
if(k){k=A.X(2)
C.e.n(s,A.a([C.ae,A.B(C.bh,A.arJ(C.J,A.B(n,n,C.r,n,n,new A.P(C.u6,n,n,A.X(2),n,n,C.z),n,n,n,n,n,n,n),n,u),C.r,n,n,new A.P(C.fe,n,n,k,n,n,C.z),n,4,n,n,n,n,214),C.aD,A.bh(n,n,n,A.h("Novo c\xf3digo em "+v+" s",n,n,n,n,C.L,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,C.a4,n)],p))}s.push(C.T)
k=w.length===0?"?":w
r=m==null?n:m.go
s.push(A.N(A.a([new A.cg(k,32,r,!1,!0,n),C.af,new A.dg(1,C.bd,A.x(A.a([A.h(w,n,n,n,n,C.a9,n,n),D.chc],p),C.G,C.h,C.l),n)],p),C.u,C.bS,C.l,0,n))
return A.B(n,A.x(s,C.u,C.h,C.l),C.r,n,n,new A.P(C.t,n,t,x,n,n,C.z),n,n,n,C.cM,n,n,n)}}
B.aTi.prototype={}
B.aTE.prototype={}
B.aTJ.prototype={}
B.V3.prototype={
P(){return new B.agT(B.duz(D.aqi,D.brS),null,null)}}
B.agT.prototype={
gKp(){var x,w=this,v=w.e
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
if(A.aT(x,null,y.w).w.ax)v.gKp().cY(0)
else{x=v.gKp()
w=x.r
if(!(w!=null&&w.a!=null))x.aCy(0,!0)}},
nj(d){if(this.f)return
if(d===C.et)this.d.jY(0)
else if(d===C.mL)this.d.cY(0)},
m(){var x=this
$.aA.ic(x)
x.gKp().m()
x.d.m()
x.aPz()},
DI(d){return this.b8X(d)},
b8X(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$DI=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dMS(t)
if(p==null){s=u.c.O(y.q).f
s.XO()
s.a4(D.bZ6)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cY(0),$async$DI)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ae(r).ag(m,null,y.X),$async$DI)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jY(0),$async$DI)
case 5:case 1:return A.l(v,w)}})
return A.m($async$DI,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=x.d,s=y.p
s=A.a([A.hX(A.X(16),A.aG(new A.by(C.av,w,C.e0,C.y,A.a([C.iF,new B.a5c(t,x.gb8W(),new B.cqC(),w),A.bY(A.aG(new A.by(C.av,w,C.aB,C.y,A.a([D.bPi,A.eW(x.gKp(),new B.cqD(x,u),w)],s),w),u,u),w,w),A.ca(16,A.bY(A.B(w,D.cfE,C.r,w,w,new A.P(C.t,w,w,A.X(999),w,w,C.z),w,w,w,C.dJ,w,w,w),w,w),w,w,0,0,w,w)],s),w),v,w),C.bg)],s)
if(x.a.d)s.push(new A.kf(t,new B.cqE(x),w,w,y.n))
return A.x(s,C.E,C.h,C.l)}}
B.Xy.prototype={
t(d){return D.aoW}}
B.aFh.prototype={
aX(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aC(),m=A.bd()
m.r=C.t.gv(0)
m.b=C.bR
m.c=4
m.d=C.ip
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cM(n,C.aP,o,o,A.a([],v))
u.aq(new A.f2(2,44))
u.aq(new A.cT(2,16))
u.Ak(D.bIY,D.yg)
u.aq(new A.cT(44,2))
d.dX(u,m)
u=new A.cM(n,C.aP,o,o,A.a([],v))
t=x-44
u.aq(new A.f2(t,2))
s=x-16
u.aq(new A.cT(s,2))
r=x-2
u.Ak(new A.K(r,16),D.yg)
u.aq(new A.cT(r,44))
d.dX(u,m)
u=new A.cM(n,C.aP,o,o,A.a([],v))
q=w-44
u.aq(new A.f2(r,q))
p=w-16
u.aq(new A.cT(r,p))
r=w-2
u.Ak(new A.K(s,r),D.yg)
u.aq(new A.cT(t,r))
d.dX(u,m)
v=new A.cM(n,C.aP,o,o,A.a([],v))
v.aq(new A.f2(44,r))
v.aq(new A.cT(16,r))
v.Ak(new A.K(2,p),D.yg)
v.aq(new A.cT(2,q))
d.dX(v,m)},
dN(d){return!1}}
B.aTN.prototype={}
B.akN.prototype={
m(){var x=this,w=x.bB$
if(w!=null)w.a2(0,x.gfI())
x.bB$=null
x.a7()},
bS(){this.cr()
this.cN()
this.fJ()}}
B.aq0.prototype={
I(){return"DetectionSpeed."+this.b}}
B.a5c.prototype={
P(){return new B.aJQ()}}
B.aJQ.prototype={
b7R(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.kf(x,new B.cay(this),null,null,y.n)},
XX(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$XX=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hd(t,A.u(t).i("hd<1>")).Y9(s.d,!1,B.dMv())
x=2
return A.d(u.jY(0),$async$XX)
case 2:return A.l(null,w)}})
return A.m($async$XX,w)},
MG(){var x=0,w=A.n(y.H),v=this,u
var $async$MG=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aI(0)
x=2
return A.d(y.x.b(u)?u:A.e6(u,y.H),$async$MG)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cY(0),$async$MG)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$MG,w)},
ac(){var x,w=this
w.ap()
x=w.a.c
w.d!==$&&A.bu()
w.d=x
w.XX()},
m(){this.a7()
this.MG()},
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
B.aTC.prototype={}
B.a5f.prototype={
bix(){var x=this
x.CW=$.I_().gavD().Y9(new B.biC(x),!1,new B.biD(x))
x.cx=$.I_().gaD7().li(new B.biE(x))
x.cy=$.I_().gaEb().li(new B.biF(x))},
b88(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aI(0)
w=x.cx
if(w!=null)w.aI(0)
w=x.cy
if(w!=null)w.aI(0)
x.cy=x.cx=x.CW=null
w=x.a
x.sv(0,w.br6(!1,w.r===C.jo?C.jo:C.abd))
return!0},
jY(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jY=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.xT(C.xI,A.xS(null,null,C.xI.geT(0))))
if(s.a.e){x=1
break}r=C.Bi
q=new B.bBR(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bix()
x=7
return A.d($.I_().lt(0,q),$async$jY)
case 7:p=f
if(!s.db)s.sv(0,s.a.brs(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tz){o=m
if(!s.db)s.sv(0,s.a.bru(C.Bi,o,!0,!1,C.aQ,C.jo,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jY,w)},
cY(d){var x=0,w=A.n(y.H),v=this
var $async$cY=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b88()?2:3
break
case 2:x=4
return A.d($.I_().cY(0),$async$cY)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cY,w)},
tJ(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tJ=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.al(A.xT(C.a1i,A.xS(null,null,C.a1i.geT(0))))
if(u.db)A.al(A.xT(C.xI,A.xS(null,null,C.xI.geT(0))))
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
B.xU.prototype={
Mf(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.xU(w,v,f,u,t,s,r,k==null?x.w:k)},
br6(d,e){var x=null
return this.Mf(x,x,x,x,d,x,e,x)},
brs(d,e,f,g,h,i){return this.Mf(d,e,null,f,g,h,i,null)},
bru(d,e,f,g,h,i,j){return this.Mf(null,d,e,f,g,h,i,j)},
bqR(d){var x=null
return this.Mf(x,x,x,x,x,x,x,d)},
bqM(d){var x=null
return this.Mf(x,x,x,x,x,x,d,x)}}
B.ayY.prototype={
t(d){var x=null,w=A.a([D.bK7],y.p)
w.push(A.h(C.k5.geT(0),x,x,x,x,C.a9X,x,x))
return A.kt(A.bY(A.x(w,C.u,C.h,C.I),x,x),C.an,!0)}}
B.bBR.prototype={
ZO(){var x,w,v=this,u=A.F(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("ak<1,v>")
x=A.U(new A.ak(x,new B.bBS(),w),w.i("aX.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["D<~>()","D<~>({announce:C})","D<~>(mE)","Xy(M,tz,e?)","ch(M,xU,e?)","e(M,xU,e?)","~(L,c6)"])
B.cKJ.prototype={
$1(d){return new H.Fx(I.y9,d,this.a)},
$S:1375}
B.cKG.prototype={
$1(d){return this.a.$0()},
$S:147}
B.cKH.prototype={
$1(d){return this.a.$0()},
$S:147}
B.cKI.prototype={
$1(d){return this.a.$0()},
$S:147}
B.b5w.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:117}
B.cb1.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aI(0)
x.w=A.de(C.eh,new B.cb0(x))},
$S:0}
B.cb0.prototype={
$0(){return this.a.D8(!0)},
$S:0}
B.caW.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.caZ.prototype={
$0(){var x=this.a
return x.p(new B.caY(x))},
$S:0}
B.caY.prototype={
$0(){return this.a.d=!1},
$S:0}
B.cb_.prototype={
$0(){var x=this.a
return x.p(new B.caX(x))},
$S:0}
B.caX.prototype={
$0(){return this.a.d=!0},
$S:0}
B.cgA.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.cgB.prototype={
$0(){},
$S:0}
B.bW4.prototype={
$0(){return A.ap(this.a,!1).ji()},
$S:0}
B.bI3.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bI2())},
$S:58}
B.bI2.prototype={
$0(){},
$S:0}
B.bI1.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).ea(v)
u.z=v>3e7?x:C.lD}},
$S:0}
B.cqC.prototype={
$3(d,e,f){return D.cl8},
$S:z+3}
B.cqD.prototype={
$2(d,e){var x=null,w=this.a.gKp().x
w===$&&A.b()
return A.ca(x,A.B(x,x,C.r,C.u6,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:214}
B.cqE.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jo)return C.a8
x=t===C.abe
t=x?C.cL:C.dG
w=A.X(999)
v=x?"Ligada":"Desligada"
return new A.S(D.arL,A.bh(u,!0,u,A.f_(!1,u,!0,A.B(u,A.N(A.a([D.azS,A.B(u,A.h(v,u,u,u,u,A.aH(u,u,x?C.cU:C.cn,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.r,u,u,new A.P(t,u,u,w,u,u,C.z),u,u,u,C.dJ,u,u,u)],y.p),C.u,C.h,C.l,0,u),C.r,u,F.ko,D.afV,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbCM(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a4,u),u)},
$S:z+4}
B.cay.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.aoX}x=e.c
if(x!=null){w=new B.ayY(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jp(new B.cax(this.a,e))},
$S:z+5}
B.cax.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b7R(u,e)
v.a.toString
x=u.f
v=A.ai(1/0,e.a,e.b)
u=A.ai(1/0,e.c,e.d)
w=A.uW(A.Gk(A.DV(C.J,A.aG($.I_().avI(),x.b,x.a),C.r,C.bx),new A.af(v,u)),C.y,null)
return w},
$S:112}
B.biC.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.B(0,d)},
$S:1376}
B.biD.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xc(d)},
$S:67}
B.biE.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqM(d))},
$S:1377}
B.biF.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqR(d))},
$S:116}
B.bBS.prototype={
$1(d){return d.c},
$S:1378};(function aliases(){var x=B.akN.prototype
x.aPz=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.afn.prototype,"gD7",0,0,null,["$1$announce","$0"],["D8","km"],1,0,0)
var t
w(t=B.ag1.prototype,"gD7","km",0)
w(t,"gaTS","Qw",0)
w(B.abO.prototype,"gD7","km",0)
v(B.agT.prototype,"gb8W","DI",2)
u(B,"dMv","duC",6)
w(t=B.a5f.prototype,"gbCM","tJ",0)
w(t,"geG","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.L,[B.aw0,B.U5,B.xU,B.bBR])
v(A.bv,[B.cKJ,B.cKG,B.cKH,B.cKI,B.b5w,B.bI3,B.cqC,B.cqE,B.cay,B.biC,B.biD,B.biE,B.biF,B.bBS])
u(B.Jp,A.ev)
v(A.G,[B.afm,B.ag0,B.V3,B.a5c])
v(A.Z,[B.aTE,B.aTJ,B.aTN,B.aTC])
u(B.afn,B.aTE)
v(A.bN,[B.cb1,B.cb0,B.caW,B.caZ,B.caY,B.cb_,B.caX,B.cgA,B.cgB,B.bW4,B.bI2,B.bI1])
u(B.ag1,B.aTJ)
v(A.H,[B.adF,B.Pi,B.aez,B.aco,B.ahO,B.ajr,B.aja,B.aGS,B.Xy,B.ayY])
u(B.abN,A.dB)
u(B.aTi,A.dx)
u(B.abO,B.aTi)
u(B.akN,B.aTN)
u(B.agT,B.akN)
v(A.cL,[B.cqD,B.cax])
u(B.aFh,A.qq)
u(B.aq0,A.fj)
u(B.aJQ,B.aTC)
u(B.a5f,A.cZ)
x(B.aTi,A.el)
x(B.aTE,A.el)
x(B.aTJ,A.el)
x(B.aTN,A.el)
w(B.akN,A.hQ)
x(B.aTC,A.el)})()
A.bq(b.typeUniverse,JSON.parse('{"afm":{"G":[],"e":[],"f":[]},"ag0":{"G":[],"e":[],"f":[]},"abN":{"G":[],"e":[],"f":[]},"Jp":{"G":[],"e":[],"f":[]},"afn":{"Z":["afm"],"el":[]},"ag1":{"Z":["ag0"],"el":[]},"adF":{"H":[],"e":[],"f":[]},"Pi":{"H":[],"e":[],"f":[]},"aez":{"H":[],"e":[],"f":[]},"aco":{"H":[],"e":[],"f":[]},"ahO":{"H":[],"e":[],"f":[]},"ajr":{"H":[],"e":[],"f":[]},"aja":{"H":[],"e":[],"f":[]},"aGS":{"H":[],"e":[],"f":[]},"abO":{"Z":["abN"],"el":[]},"V3":{"G":[],"e":[],"f":[]},"Xy":{"H":[],"e":[],"f":[]},"agT":{"Z":["V3"],"el":[]},"aFh":{"aW":[]},"a5c":{"G":[],"e":[],"f":[]},"aJQ":{"Z":["a5c"],"el":[]},"a5f":{"cZ":["xU"],"aW":[]},"ayY":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.A
return{D:x("cH"),x:x("D<~>"),k:x("r<kQ>"),G:x("r<U5>"),v:x("r<fN>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(v,c,c?,v?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dC"),Y:x("U5"),N:x("c"),n:x("kf<xU>"),J:x("ls<mE>"),q:x("dk"),z:x("@"),r:x("t<U5>?"),g:x("t<@>?"),X:x("L?"),t:x("aw0?"),E:x("rs?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.af9=new A.dQ(C.tF,C.ad,C.tF,C.ad)
D.afV=new A.P(null,null,D.af9,null,null,null,C.z)
D.cps=new B.aja("S\xf3 funciona na tua conta",!0,null)
D.aja=new A.eX(C.J,null,null,D.cps,null)
D.c51=new A.O(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cb5=new A.E("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c51,C.a3,null,null,null,null,null,null)
D.bKp=new A.S(C.i6,D.cb5,null)
D.aje=new A.eX(C.J,null,null,D.bKp,null)
D.aoW=new A.ok(C.cn,!0,D.aje,null)
D.aoX=new A.ok(C.an,!0,null,null)
D.aqi=new B.aq0(0,0,"noDuplicates")
D.aqj=new B.aq0(1,1,"normal")
D.pS=new A.kz(0.5,0.5,null,null,C.fe,null)
D.arL=new A.a3(0,14,0,0)
D.cgy=new A.E("Lanterna",null,C.ce,null,null,null,null,null,null,null)
D.azS=new A.bJ(1,C.at,D.cgy,null)
D.cmO=new B.aez("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bPV=new B.V3(420,!0,null,null)
D.bf3=x([D.cmO,C.T,D.bPV],y.p)
D.brS=x([C.tB],y.k)
D.cq8=x([],y.k)
D.byI=x([],y.G)
D.bIY=new A.K(16,2)
D.aCk=new A.aZ(57911,"MaterialIcons",null,!1)
D.aCR=new A.ba(D.aCk,null,C.t,null,null,null)
D.bK7=new A.S(C.MZ,D.aCR,null)
D.cdc=new A.E("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.ce,null,null,null,null,null,null,null)
D.bKl=new A.S(C.pZ,D.cdc,null)
D.chr=new A.E("Sem marca\xe7\xf5es para hoje.",null,C.ce,null,null,null,null,null,null,null)
D.bKL=new A.S(C.fZ,D.chr,null)
D.clO=new B.aFh(null)
D.apS=new A.t_(D.clO,null,C.aQ,null,null)
D.bPi=new A.eU(0,0,0,0,null,null,D.apS,null)
D.yg=new A.b7(14,14)
D.bQH=new A.W("Bilhete",!1)
D.bRd=new A.W("Organizas",!1)
D.bRN=new A.W("Por entrar",!1)
D.bSc=new A.W("Sem bilhete pago",!1)
D.bXM=new A.k9(186,186,8,C.ff,0,null)
D.c9r=new A.E("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.bZ6=new A.bH(D.c9r,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.y,null)
D.c8q=new A.E("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.ce,C.a3,null,null,null,null,null,null)
D.cbe=new A.E("Entrada",null,C.hT,null,null,null,null,null,null,null)
D.cfj=new A.E("Sem liga\xe7\xe3o",null,C.L,null,null,null,null,null,null,null)
D.cfE=new A.E("\xc0 procura de um QR\u2026",null,C.kh,null,null,null,null,null,null,null)
D.chc=new A.E("Um QR para todos os eventos",null,C.L,null,null,null,null,null,null,null)
D.cl_=new B.abN(null)
D.cl8=new B.Xy(null)
D.clz=new B.aco("D\xc1 ENTRADA EM",null)
D.clA=new B.aco("HOJE",null)
D.cmP=new B.aez("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cnU=new B.afm(null)
D.cob=new B.ag0(null)})()};
(a=>{a["UVmXzZUwCVVK1z8/sgJJh4VwY6Q="]=a.current})($__dart_deferred_initializers__);