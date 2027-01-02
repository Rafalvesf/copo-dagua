((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
e0I(d){var x,w,v=A.aX("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fH(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aQW(w,x)},
cVh(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cVh=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.R().b
p===$&&A.b()
x=7
return A.d(p.i4("partner_today",y.z),$async$cVh)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.ah(o==null?C.aj:o)
while(o.q()){q=o.gD(o)
if(p.b(q)){n=J.i(q,"event")
n=A.p(n==null?"Evento":n)
m=A.y(J.i(q,"booking_number"))
l=A.aB(J.i(q,"people"))
l=l==null?null:C.k.G(l)
k=A.aB(J.i(q,"arrived"))
k=k==null?null:C.k.G(k)
if(k==null)k=0
J.be(r,new A.aRq([k,n,m,l]))}}p=A.aB(J.i(s,"charged_cents"))
p=p==null?null:C.k.G(p)
if(p==null)p=0
o=A.aB(J.i(s,"charged_count"))
o=o==null?null:C.k.G(o)
if(o==null)o=0
v=new B.azs(r,p,o)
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
return A.m($async$cVh,w)},
azs:function azs(d,e,f){this.a=d
this.b=e
this.c=f},
dIO(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
g=A.p(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cV(A.p(x==null?"":x))
w=A.y(j.h(d,"location"))
v=J.o(j.h(d,"role"),"organizer")
u=J.o(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.y(J.i(i,"status")):k
if(s){s=A.aB(J.i(i,"quantity"))
s=s==null?k:C.k.G(s)
if(s==null)s=1}else s=1
q=A.aB(j.h(d,"table"))
q=q==null?k:C.k.G(q)
p=j.h(d,"checked_in_at")
p=A.cV(A.p(p==null?"":p))
p=p==null?k:p.d8()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.ah(j==null?C.aj:j)
while(j.q()){n=j.gD(j)
if(t.b(n)&&A.cV(A.p(J.i(n,"at")))!=null){m=J.a7(n)
l=m.h(n,"partner")
l=A.p(l==null?"Parceiro":l)
o.push(new A.aQI(A.dg(A.p(m.h(n,"at"))).d8(),l))}}return new B.VL(h,g,x,w,v,u,r,s,q,p,o)},
cVf(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cVf=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.R().b
p===$&&A.b()
x=7
return A.d(p.i4("my_entries",y.z),$async$cVf)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ah(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.be(r,B.dIO(q))}v=r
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
return A.m($async$cVf,w)},
e_Z(d){var x,w,v="public",u=$.R().b
u===$&&A.b()
x=u.gbr().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cWs(w)
u=u.ch
u===$&&A.b()
return u.Ns(0,"entries-"+w,C.zi).Po(new B.cWp(d),C.Ic,x.$1("user_id"),v,"event_checkins").Po(new B.cWq(d),C.Ic,x.$1("user_id"),v,"booking_arrivals").Po(new B.cWr(d),C.Id,x.$1("buyer_id"),v,"event_tickets").Rd(0)},
VL:function VL(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cWs:function cWs(d){this.a=d},
cWp:function cWp(d){this.a=d},
cWq:function cWq(d){this.a=d},
cWr:function cWr(d){this.a=d},
dFg(){return new B.KN(null)},
dqY(d){return C.f.aQ(C.l.k(A.fS(d)),2,"0")+":"+C.f.aQ(C.l.k(A.fM(d)),2,"0")},
KN:function KN(d){this.a=d},
b9S:function b9S(){},
ahS:function ahS(d){this.a=d},
ahT:function ahT(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
ciH:function ciH(d){this.a=d},
ciG:function ciG(d){this.a=d},
ciD:function ciD(d,e){this.a=d
this.b=e},
ciF:function ciF(d){this.a=d},
ciE:function ciE(d,e){this.a=d
this.b=e},
aiz:function aiz(d){this.a=d},
aiA:function aiA(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
coV:function coV(d,e){this.a=d
this.b=e},
coW:function coW(d){this.a=d},
afV:function afV(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
c09:function c09(d){this.a=d},
agY:function agY(d,e){this.c=d
this.a=e},
aku:function aku(d,e){this.c=d
this.a=e},
amg:function amg(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
alW:function alW(d,e,f){this.c=d
this.d=e
this.a=f},
aKk:function aKk(d,e){this.c=d
this.a=e},
adY:function adY(d){this.a=d},
adZ:function adZ(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bNM:function bNM(d){this.a=d},
bNL:function bNL(){},
bNK:function bNK(d,e){this.a=d
this.b=e},
aXg:function aXg(){},
aXC:function aXC(){},
aXI:function aXI(){},
WN:function WN(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ajy:function ajy(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.eo$=e
_.bH$=f
_.c=_.a=null},
cAw:function cAw(){},
cAv:function cAv(d,e){this.a=d
this.b=e},
cAx:function cAx(d){this.a=d},
Ze:function Ze(d){this.a=d},
aIN:function aIN(d){this.a=d},
aXM:function aXM(){},
anH:function anH(){},
at9:function at9(d,e,f){this.c=d
this.a=e
this.b=f},
dIE(d,e){},
a79:function a79(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aNt:function aNt(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cif:function cif(d){this.a=d},
cie:function cie(d,e){this.a=d
this.b=e},
aXA:function aXA(){},
dIB(d,e){var x=null,w=d===D.asd?250:0
return new B.a7c(d,w,e,new A.kU(x,x,y.J),new B.yT(x,C.Cg,x,!1,!1,C.aV,C.jG,1),$.ab())},
a7c:function a7c(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.X$=0
_.a0$=i
_.aF$=_.b9$=0},
bno:function bno(d){this.a=d},
bnp:function bnp(d){this.a=d},
bnq:function bnq(d){this.a=d},
bnr:function bnr(d){this.a=d},
yT:function yT(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aCo:function aCo(d){this.a=d},
bGR:function bGR(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bGS:function bGS(){}},D,F,E,G,H,I,K,L,M,N
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[13],B)
D=c[284]
F=c[86]
E=c[290]
G=c[286]
H=c[287]
I=c[125]
K=c[238]
L=c[288]
M=c[285]
N=c[289]
B.azs.prototype={}
B.VL.prototype={}
B.KN.prototype={
bb(d,e){var x=y.E
return e.F(A.cF($.b8(),new B.b9S(),y.D,x),x)===C.du?D.ctm:D.ct7}}
B.ahS.prototype={
O(){return new B.ahT()}}
B.ahT.prototype={
af(){var x=this
x.aq()
$.aC.b3$.push(x)
x.kA()
x.r=B.e_Z(new B.ciH(x))},
m(){var x,w,v=this
$.aC.iD(v)
x=v.w
if(x!=null)x.au(0)
x=v.r
if(x!=null){w=$.R().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yB(x)}v.a8()},
nr(d){if(d===C.eO)this.kA()},
E2(d){return this.bbz(d)},
kA(){return this.E2(!1)},
bbz(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$E2=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.H(y.N,y.Y)
o=u.e
o=J.ah(o==null?D.bBm:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cVf(),$async$E2)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.ciD(u,s))
if(!d||s==null){x=1
break}for(o=J.ah(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga6(t).b:null}if(q!=null){p=u.c.R(y.q).f
o=A.f(q,null,null,null,null,null,null,null)
p.a3(new A.bL(o,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$E2,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gE1(),n=q.d,m=n?1:0
if(n)n=D.bhv
else{n=y.p
x=A.a([D.cpP,C.jy,D.afO,C.ay],n)
w=p==null
if(w&&!q.f)x.push(M.aam)
else if(w)x.push(new B.aku(o,null))
else if(J.dM(p))x.push(D.bMY)
else{w=A.a([],n)
for(v=A.d1(p,0,y.Y),u=J.ah(v.a),t=v.b,v=new A.ba(u,t,A.v(v).i("ba<1>"));v.q();){s=v.c
s=s>=0?new A.T(t+s,u.gD(u)):A.ag(A.bI())
r=A.a([],n)
if(s.a>0)r.push(D.vy)
r.push(new B.aKk(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.afV(o,D.bhb,m,new B.ciF(q),n,null)}}
B.aiz.prototype={
O(){return new B.aiA()}}
B.aiA.prototype={
af(){this.aq()
$.aC.b3$.push(this)
this.kA()},
m(){$.aC.iD(this)
this.a8()},
nr(d){if(d===C.eO)this.kA()},
kA(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kA=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cVh(),$async$kA)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.coV(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kA,w)},
RX(){var x=0,w=A.n(y.H),v=this,u
var $async$RX=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ad(u).ah("/cobrar",null,y.X),$async$RX)
case 2:if(v.c!=null)v.kA()
return A.l(null,w)}})
return A.m($async$RX,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gE1(),k=y.p,j=A.a([D.crY,C.V,new B.WN(290,!1,l,n),C.jy,G.Lz,C.ay],k),i=m==null
if(i&&!o.e)j.push(H.aaj)
else if(i)j.push(new B.aku(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bNq)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.K)(x),++u){t=x[u].a
s=t[1]
r=A.a([],v)
q=t[2]
if(q!=null)r.push(q)
q=t[3]
if(q!=null)r.push(q===1?"1 pessoa":A.p(q)+" pessoas")
r=C.e.a_(r,", ")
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
t=p}C.e.n(i,A.a([D.vy,new B.amg(s,r,t,q>0,n,n)],k))}i.push(D.vy)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.amg("Cobrado hoje",k,n,!1,F.cUD(m.b),n))
i.push(D.vy)
C.e.n(j,i)}return new B.afV(l,D.bFB,0,new B.coW(o),j,n)}}
B.afV.prototype={
t(d){var x=this,w=null,v=A.aN(d,C.aT,y.w).w
return A.cv(w,C.bt,A.bK(!0,A.Cd(A.dc(A.a([new A.M(C.iz,new A.d9(C.ba,w,w,A.iU(C.fA,!1,new B.c09(d),"Voltar"),w),w),D.bNz,C.af,A.q4(!1,32,20,x.f,x.e,x.d),C.bd,new A.M(C.bL,A.w(x.r,C.B,C.h,C.i),w)],y.p),w,new A.Z(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a4,!1),!0,w)}}
B.agY.prototype={
t(d){var x=null
return A.f(this.c,x,x,x,x,C.K,x,x)}}
B.aku.prototype={
t(d){var x=null
return new A.M(C.r1,A.w(A.a([D.ccy,new A.ap(A.d_(C.tZ,x,x,this.c,x,x),x)],y.p),C.t,C.h,C.i),x)}}
B.amg.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.f(x.c,w,w,w,w,C.a1,w,w)],v),t=x.d
if(t.length!==0)u.push(A.f(t,w,w,w,w,C.K,w,w))
v=A.a([A.V(A.w(u,C.F,C.h,C.i),1),C.ag],v)
u=x.e
if(u!=null){t=x.f?$.aJ:C.y
v.push(A.x(w,A.f(u,w,w,w,w,C.pR,w,w),C.n,t,w,w,w,w,w,C.e0,w,w,w))}u=x.r
if(u!=null)v.push(A.f(u,w,w,w,w,C.a1,w,w))
return new A.M(C.cf,A.G(v,C.t,C.h,C.i,0,w),w)}}
B.alW.prototype={
t(d){var x=null,w=this.d?$.aJ:C.y
return A.x(x,A.f(this.c,x,x,x,x,C.pR,x,x),C.n,w,x,x,x,x,x,C.e0,x,x,x)}}
B.aKk.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.c3[A.ds(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.p(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.a_(k,", ")
k=m.z
t=k.length===0?n:C.e.ga6(k)
k=m.y
if(k!=null)s=new A.T("Entrou \xe0s "+B.dqY(k),!0)
else if(t!=null){k=new A.T("Chegou \xe0s "+B.dqY(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bVt
else if(x)k=D.bUf
else k=m.f?D.bTL:D.bV1
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.x(C.E,j?D.aFC:A.w(A.a([A.f(""+A.aw(l),n,n,n,n,D.c6x,n,n),C.aB,A.f(C.aU[A.aj(l)-1].toUpperCase(),n,n,n,n,C.pY,n,n)],y.p),C.t,C.h,C.I),C.n,C.ah,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.f(m.b,n,n,n,n,C.a1,n,n)],x)
if(u.length!==0)w.push(new A.M(L.OP,A.f(u,n,n,n,n,C.K,n,n),n))
return new A.M(C.cG,A.G(A.a([k,C.dr,A.V(A.w(w,C.F,C.h,C.i),1),C.ag,new B.alW(o,q,n)],x),C.t,C.h,C.i,0,n),n)}}
B.adY.prototype={
O(){return new B.adZ(new A.aa(Date.now(),0,!1),C.mh)}}
B.adZ.prototype={
af(){var x=this
x.aq()
$.aC.b3$.push(x)
x.kA()
x.as=A.qw(C.hn,new B.bNM(x))},
m(){var x,w=this
$.aC.iD(w)
x=w.Q
if(x!=null)x.au(0)
x=w.as
if(x!=null)x.au(0)
w.a8()},
nr(d){var x
if(d===C.eO)this.kA()
else if(d===C.nB){x=this.Q
if(x!=null)x.au(0)}},
kA(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kA=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.au(0)
x=3
return A.d(A.aZL(),$async$kA)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bNK(u,t))
s=t==null?null:t.b
if(s==null)s=C.kX
u.Q=A.de(s,u.gE1())
case 1:return A.l(v,w)}})
return A.m($async$kA,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gP().F($.b8(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.cc(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.k.ei(C.l.aO(x,1000)/1000)
u=C.k.aa(C.l.aO(x,1000)/C.l.aO(q.z.a,1000),0,1)
t=C.k.aa(A.aN(d,C.dF,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.G(A.a([new A.cn(x,52,s,!1,!0,p),C.a7,A.V(A.w(A.a([A.f(w,1,C.O,p,p,C.bZ,p,p),D.clX],r),C.F,C.h,C.i),1)],r),C.t,C.h,C.i,0,p)
m=!m
if(m)x=A.bvk(C.u,A.kz("/q/"+n.a),C.z9,C.za,C.a4,"C\xf3digo QR da conta",t)
else x=q.x?A.zn(0,t,0,t):A.c7(A.w(A.a([C.aFN,C.ay,D.ck_,new A.ap(A.d_(C.tZ,p,p,q.gE1(),p,p),p)],r),C.t,C.h,C.I),p,p)
x=A.a([s,C.bd,A.c7(A.az(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.br,A.x(C.ba,A.bcq(C.E,A.x(p,p,C.n,C.o0,p,p,p,p,p,p,p,p,p),u),C.n,C.bg,p,p,p,4,p,p,p,p,p),C.N,A.G(A.a([A.V(A.f("Novo c\xf3digo em "+v+" s",p,p,p,p,D.ca1,p,p),1),D.cuG],r),C.t,C.h,C.i,0,p)],r))
return A.w(x,C.B,C.h,C.i)}}
B.aXg.prototype={}
B.aXC.prototype={}
B.aXI.prototype={}
B.WN.prototype={
O(){return new B.ajy(B.dIB(D.asc,D.buj),null,null)}}
B.ajy.prototype={
gLL(){var x,w=this,v=w.e
if(v===$){x=A.ci(null,N.OA,null,null,w)
w.e!==$&&A.b0()
w.e=x
v=x}return v},
af(){this.aq()
$.aC.b3$.push(this)},
bZ(){var x,w,v=this
v.dM()
x=v.c
x.toString
if(A.aN(x,null,y.w).w.ax)v.gLL().cW(0)
else{x=v.gLL()
w=x.r
if(!(w!=null&&w.a!=null))x.aFF(0,!0)}},
nr(d){if(this.f)return
if(d===C.eO)this.d.jx(0)
else if(d===C.nB)this.d.cW(0)},
m(){var x=this
$.aC.iD(x)
x.gLL().m()
x.d.m()
x.aTo()},
EC(d){return this.bdE(d)},
bdE(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$EC=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.e0I(t)
if(p==null){s=u.c.R(y.q).f
s.Zr()
s.a3(D.c1K)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cW(0),$async$EC)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ad(r).ah(m,null,y.X),$async$EC)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jx(0),$async$EC)
case 5:case 1:return A.l(v,w)}})
return A.m($async$EC,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a0(16),s=x.d,r=y.p,q=A.c7(A.az(A.bu(C.al,A.a([D.bSb,A.eW(x.gLL(),new B.cAv(x,u),w)],r),C.x,C.av,w),u,u),w,w),p=A.a0(999)
r=A.a([A.fO(t,A.az(A.bu(C.al,A.a([C.j7,new B.a79(s,x.gbdD(),new B.cAw(),w),q,A.c4(16,A.c7(A.x(w,D.ckq,C.n,w,w,new A.Q(C.u,w,A.aY(C.bg,C.J,1),p,w,w,C.z),w,w,w,C.e0,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.dd,w),v,w))],r)
if(x.a.d)r.push(new A.is(s,new B.cAx(x),w,w,y.n))
return A.w(r,C.B,C.h,C.i)}}
B.Ze.prototype={
t(d){return D.aqJ}}
B.aIN.prototype={
aY(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aE(),m=A.b9()
m.r=C.u.gu(0)
m.b=C.bM
m.c=4
m.d=C.jA
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cI(n,C.aO,o,o,A.a([],v))
u.ar(new A.eU(2,44))
u.ar(new A.cS(2,16))
u.B0(D.bLx,C.lv)
u.ar(new A.cS(44,2))
d.dG(u,m)
u=new A.cI(n,C.aO,o,o,A.a([],v))
t=x-44
u.ar(new A.eU(t,2))
s=x-16
u.ar(new A.cS(s,2))
r=x-2
u.B0(new A.J(r,16),C.lv)
u.ar(new A.cS(r,44))
d.dG(u,m)
u=new A.cI(n,C.aO,o,o,A.a([],v))
q=w-44
u.ar(new A.eU(r,q))
p=w-16
u.ar(new A.cS(r,p))
r=w-2
u.B0(new A.J(s,r),C.lv)
u.ar(new A.cS(t,r))
d.dG(u,m)
v=new A.cI(n,C.aO,o,o,A.a([],v))
v.ar(new A.eU(44,r))
v.ar(new A.cS(16,r))
v.B0(new A.J(2,p),C.lv)
v.ar(new A.cS(2,q))
d.dG(v,m)},
e2(d){return!1}}
B.aXM.prototype={}
B.anH.prototype={
m(){var x=this,w=x.bH$
if(w!=null)w.Y(0,x.gh7())
x.bH$=null
x.a8()},
bU(){this.cp()
this.cJ()
this.h8()}}
B.at9.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a79.prototype={
O(){return new B.aNt()}}
B.aNt.prototype={
bcr(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.is(x,new B.cif(this),null,null,y.n)},
ZB(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$ZB=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.fG(t,A.v(t).i("fG<1>")).ZQ(s.d,!1,B.e0j())
x=2
return A.d(u.jx(0),$async$ZB)
case 2:return A.l(null,w)}})
return A.m($async$ZB,w)},
O6(){var x=0,w=A.n(y.H),v=this,u
var $async$O6=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.au(0)
x=2
return A.d(y.r.b(u)?u:A.e_(u,y.H),$async$O6)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cW(0),$async$O6)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$O6,w)},
af(){var x,w=this
w.aq()
x=w.a.c
w.d!==$&&A.bE()
w.d=x
w.ZB()},
m(){this.a8()
this.O6()},
nr(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.yK}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jx(0)
break
case 2:w.cW(0)
break}}}
B.aXA.prototype={}
B.a7c.prototype={
bo9(){var x=this
x.CW=$.Jl().gayA().ZQ(new B.bno(x),!1,new B.bnp(x))
x.cx=$.Jl().gaGj().hf(new B.bnq(x))
x.cy=$.Jl().gaHq().hf(new B.bnr(x))},
bcM(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.au(0)
w=x.cx
if(w!=null)w.au(0)
w=x.cy
if(w!=null)w.au(0)
x.cy=x.cx=x.CW=null
w=x.a
x.su(0,w.bxm(!1,w.r===C.jG?C.jG:C.acU))
return!0},
jx(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jx=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.yS(C.yJ,A.yR(null,null,C.yJ.geE(0))))
if(s.a.e){x=1
break}r=C.Cg
q=new B.bGR(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bo9()
x=7
return A.d($.Jl().ly(0,q),$async$jx)
case 7:p=f
if(!s.db)s.su(0,s.a.bxI(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.u7){o=m
if(!s.db)s.su(0,s.a.bxK(C.Cg,o,!0,!1,C.aV,C.jG,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jx,w)},
cW(d){var x=0,w=A.n(y.H),v=this
var $async$cW=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.bcM()?2:3
break
case 2:x=4
return A.d($.Jl().cW(0),$async$cW)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cW,w)},
ue(){var x=0,w=A.n(y.H),v,u=this,t
var $async$ue=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ag(A.yS(C.a31,A.yR(null,null,C.a31.geE(0))))
if(u.db)A.ag(A.yS(C.yJ,A.yR(null,null,C.yJ.geE(0))))
if(!t.e){x=1
break}if(t.r===C.jG){x=1
break}x=3
return A.d($.Jl().ue(),$async$ue)
case 3:case 1:return A.l(v,w)}})
return A.m($async$ue,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aK(0)
u.fM()
x=3
return A.d($.Jl().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.yT.prototype={
NI(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.yT(w,v,f,u,t,s,r,k==null?x.w:k)},
bxm(d,e){var x=null
return this.NI(x,x,x,x,d,x,e,x)},
bxI(d,e,f,g,h,i){return this.NI(d,e,null,f,g,h,i,null)},
bxK(d,e,f,g,h,i,j){return this.NI(null,d,e,f,g,h,i,j)},
bx6(d){var x=null
return this.NI(x,x,x,x,x,x,x,d)},
bx0(d){var x=null
return this.NI(x,x,x,x,x,x,d,x)}}
B.aCo.prototype={
t(d){var x=null,w=A.a([D.bMF],y.p)
w.push(A.f(C.kg.geE(0),x,x,x,x,C.abF,x,x))
return A.iL(A.c7(A.w(w,C.t,C.h,C.I),x,x),C.aq,!0)}}
B.bGR.prototype={
a0v(){var x,w,v=this,u=A.H(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("al<1,u>")
x=A.W(new A.al(x,new B.bGS(),w),w.i("aR.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["F<~>()","F<~>({announce:A})","F<~>(na)","Ze(L,u7,e?)","cr(L,yT,e?)","e(L,yT,e?)","~(O,ca)"])
B.cWs.prototype={
$1(d){return new I.GJ(K.z6,d,this.a)},
$S:1454}
B.cWp.prototype={
$1(d){return this.a.$0()},
$S:136}
B.cWq.prototype={
$1(d){return this.a.$0()},
$S:136}
B.cWr.prototype={
$1(d){return this.a.$0()},
$S:136}
B.b9S.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:131}
B.ciH.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.au(0)
x.w=A.de(C.ec,new B.ciG(x))},
$S:0}
B.ciG.prototype={
$0(){return this.a.E2(!0)},
$S:0}
B.ciD.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.ciF.prototype={
$1(d){var x=this.a
return x.p(new B.ciE(x,d))},
$S:10}
B.ciE.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.coV.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.coW.prototype={
$1(d){if(d===1)this.a.RX()},
$S:10}
B.c09.prototype={
$0(){return A.hW(this.a,!1)},
$S:0}
B.bNM.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bNL())},
$S:60}
B.bNL.prototype={
$0(){},
$S:0}
B.bNK.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).dj(v)
u.z=v>3e7?x:C.mh}},
$S:0}
B.cAw.prototype={
$3(d,e,f){return D.cq3},
$S:z+3}
B.cAv.prototype={
$2(d,e){var x=null,w=this.a.gLL().x
w===$&&A.b()
return A.c4(x,A.x(x,x,C.n,C.o0,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:226}
B.cAx.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jG)return C.aa
x=t===C.acV
t=x?C.dW:C.eS
w=A.a0(999)
v=x?"Ligada":"Desligada"
return new A.M(D.atC,A.bt(u,!0,u,A.fB(!1,u,!0,A.x(u,A.G(A.a([D.aBU,A.x(u,A.f(v,u,u,u,u,A.aK(u,u,x?C.dY:C.c9,u,u,u,u,u,u,u,u,12,u,u,C.D,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.n,u,u,new A.Q(t,u,u,w,u,u,C.z),u,u,u,C.e0,u,u,u)],y.p),C.t,C.h,C.i,0,u),C.n,u,C.j_,E.M5,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbJr(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.ac,u),u)},
$S:z+4}
B.cif.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.aqK}x=e.c
if(x!=null){w=new B.aCo(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jA(new B.cie(this.a,e))},
$S:z+5}
B.cie.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.bcr(u,e)
v.a.toString
x=u.f
v=A.ao(1/0,e.a,e.b)
u=A.ao(1/0,e.c,e.d)
w=A.r3(A.Hs(A.rh(C.E,A.az($.Jl().ayF(),x.b,x.a),C.n,C.bk),new A.ai(v,u)),C.x,null)
return w},
$S:115}
B.bno.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1455}
B.bnp.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.pl(d)},
$S:79}
B.bnq.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bx0(d))},
$S:1456}
B.bnr.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bx6(d))},
$S:78}
B.bGS.prototype={
$1(d){return d.c},
$S:1457};(function aliases(){var x=B.anH.prototype
x.aTo=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.ahT.prototype,"gE1",0,0,null,["$1$announce","$0"],["E2","kA"],1,0,0)
w(B.aiA.prototype,"gE1","kA",0)
w(B.adZ.prototype,"gE1","kA",0)
v(B.ajy.prototype,"gbdD","EC",2)
u(B,"e0j","dIE",6)
var t
w(t=B.a7c.prototype,"gbJr","ue",0)
w(t,"geO","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.O,[B.azs,B.VL,B.yT,B.bGR])
v(A.bA,[B.cWs,B.cWp,B.cWq,B.cWr,B.b9S,B.ciF,B.coW,B.bNM,B.cAw,B.cAx,B.cif,B.bno,B.bnp,B.bnq,B.bnr,B.bGS])
u(B.KN,A.eF)
v(A.I,[B.ahS,B.aiz,B.WN,B.a79])
v(A.Y,[B.aXC,B.aXI,B.aXM,B.aXA])
u(B.ahT,B.aXC)
v(A.bQ,[B.ciH,B.ciG,B.ciD,B.ciE,B.coV,B.c09,B.bNL,B.bNK])
u(B.aiA,B.aXI)
v(A.E,[B.afV,B.agY,B.aku,B.amg,B.alW,B.aKk,B.Ze,B.aCo])
u(B.adY,A.dD)
u(B.aXg,A.dx)
u(B.adZ,B.aXg)
u(B.anH,B.aXM)
u(B.ajy,B.anH)
v(A.cs,[B.cAv,B.cie])
u(B.aIN,A.tD)
u(B.at9,A.fi)
u(B.aNt,B.aXA)
u(B.a7c,A.cP)
x(B.aXg,A.eD)
x(B.aXC,A.eD)
x(B.aXI,A.eD)
x(B.aXM,A.eD)
w(B.anH,A.i9)
x(B.aXA,A.eD)})()
A.bz(b.typeUniverse,JSON.parse('{"ahS":{"I":[],"e":[],"h":[]},"aiz":{"I":[],"e":[],"h":[]},"adY":{"I":[],"e":[],"h":[]},"KN":{"I":[],"e":[],"h":[]},"ahT":{"Y":["ahS"],"eD":[]},"aiA":{"Y":["aiz"],"eD":[]},"afV":{"E":[],"e":[],"h":[]},"agY":{"E":[],"e":[],"h":[]},"aku":{"E":[],"e":[],"h":[]},"amg":{"E":[],"e":[],"h":[]},"alW":{"E":[],"e":[],"h":[]},"aKk":{"E":[],"e":[],"h":[]},"adZ":{"Y":["adY"],"eD":[]},"WN":{"I":[],"e":[],"h":[]},"Ze":{"E":[],"e":[],"h":[]},"ajy":{"Y":["WN"],"eD":[]},"aIN":{"aZ":[]},"a79":{"I":[],"e":[],"h":[]},"aNt":{"Y":["a79"],"eD":[]},"a7c":{"cP":["yT"],"aZ":[]},"aCo":{"E":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cH"),r:x("F<~>"),k:x("r<l2>"),x:x("r<eb>"),G:x("r<VL>"),v:x("r<fR>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(u,c,c?,u?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a3<@,@>"),w:x("dI"),Y:x("VL"),N:x("c"),n:x("is<yT>"),J:x("kU<na>"),q:x("dm"),z:x("@"),t:x("t<VL>?"),g:x("t<@>?"),X:x("O?"),u:x("azs?"),E:x("t7?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.afO=new A.mx("D\xe1 entrada em",null)
D.c93=new A.P(!0,C.u,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfs=new A.D("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c93,C.a5,null,null,null,null,null,null)
D.bN3=new A.M(C.jd,D.cfs,null)
D.ale=new A.ei(C.E,null,null,D.bN3,null)
D.aqJ=new A.mA(C.c9,!0,D.ale,null)
D.aqK=new A.mA(C.aq,!0,null,null)
D.asc=new B.at9(0,0,"noDuplicates")
D.asd=new B.at9(1,1,"normal")
D.vy=new A.kd(0.5,0.5,null,null,C.bg,null)
D.atC=new A.Z(0,14,0,0)
D.cli=new A.D("Lanterna",null,C.bX,null,null,null,null,null,null,null)
D.aBU=new A.bv(1,C.ak,D.cli,null)
D.aFC=new A.b_(C.lc,22,C.y,null,null,null)
D.aKr=new A.eb("O meu QR",0,!1,!1)
D.RA=new A.eb("Scannear",0,!1,!1)
D.bhb=x([D.aKr,D.RA],y.x)
D.crX=new B.agY("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bSN=new B.WN(420,!0,null,null)
D.bhv=x([D.crX,C.V,D.bSN],y.p)
D.buj=x([C.uv],y.k)
D.cvs=x([],y.k)
D.bBm=x([],y.G)
D.aKs=new A.eb("Cobrar",0,!1,!1)
D.bFB=x([D.RA,D.aKs],y.x)
D.bLx=new A.J(16,2)
D.aEk=new A.b3(57911,"MaterialIcons",null,!1)
D.aEL=new A.b_(D.aEk,null,C.u,null,null,null)
D.bMF=new A.M(C.OM,D.aEL,null)
D.chM=new A.D("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bX,null,null,null,null,null,null,null)
D.bMY=new A.M(C.r1,D.chM,null)
D.cme=new A.D("Sem marca\xe7\xf5es para hoje.",null,C.bX,null,null,null,null,null,null,null)
D.bNq=new A.M(C.cG,D.cme,null)
D.cfA=new A.D("Entrada",null,C.hP,null,null,null,null,null,null,null)
D.bNz=new A.M(E.Ph,D.cfA,null)
D.cqV=new B.aIN(null)
D.arK=new A.tC(D.cqV,null,C.aV,null,null)
D.bSb=new A.ep(0,0,0,0,null,null,D.arK,null)
D.bTL=new A.T("Bilhete",!1)
D.bUf=new A.T("Organizas",!1)
D.bV1=new A.T("Por entrar",!1)
D.bVt=new A.T("Sem bilhete pago",!1)
D.cdI=new A.D("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c1K=new A.bL(D.cdI,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.x,null)
D.c6x=new A.P(!0,C.y,null,null,null,null,20,C.D,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ca1=new A.P(!0,C.a_,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.cx,null,null)
D.ccy=new A.D("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bX,C.a5,null,null,null,null,null,null)
D.ck_=new A.D("Sem liga\xe7\xe3o",null,C.K,null,null,null,null,null,null,null)
D.ckq=new A.D("\xc0 procura de um QR\u2026",null,C.ik,null,null,null,null,null,null,null)
D.clX=new A.D("Um QR para todos os eventos",null,C.K,null,null,null,null,null,null,null)
D.cpP=new B.adY(null)
D.cq3=new B.Ze(null)
D.crY=new B.agY("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.ct7=new B.ahS(null)
D.ctm=new B.aiz(null)
D.cuG=new B.alW("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["gxNg8ngIhFYKHwDMUST/Z5Lwq64="]=a.current})($__dart_deferred_initializers__);