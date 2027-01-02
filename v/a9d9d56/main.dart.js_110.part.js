((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
eaT(d){var x,w,v=A.aW("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fn(C.f.C(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aST(w,x)},
d2t(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$d2t=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&A.b()
x=7
return A.d(p.hL("partner_today",y.z),$async$d2t)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.ab(o==null?C.ak:o)
while(o.p()){q=o.gB(o)
if(p.b(q)){n=J.i(q,"event")
n=A.o(n==null?"Evento":n)
m=A.y(J.i(q,"booking_number"))
l=A.az(J.i(q,"people"))
l=l==null?null:C.j.H(l)
k=A.az(J.i(q,"arrived"))
k=k==null?null:C.j.H(k)
if(k==null)k=0
J.b4(r,new A.aTp([k,n,m,l]))}}p=A.az(J.i(s,"charged_cents"))
p=p==null?null:C.j.H(p)
if(p==null)p=0
o=A.az(J.i(s,"charged_count"))
o=o==null?null:C.j.H(o)
if(o==null)o=0
v=new B.aB9(r,p,o)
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
return A.m($async$d2t,w)},
aB9:function aB9(d,e,f){this.a=d
this.b=e
this.c=f},
dSO(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d),i=j.h(d,"ticket"),h=A.o(j.h(d,"event_id")),g=j.h(d,"event")
g=A.o(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cp(A.o(x==null?"":x))
w=A.y(j.h(d,"location"))
v=J.r(j.h(d,"role"),"organizer")
u=J.r(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.y(J.i(i,"status")):k
if(s){s=A.az(J.i(i,"quantity"))
s=s==null?k:C.j.H(s)
if(s==null)s=1}else s=1
q=A.az(j.h(d,"table"))
q=q==null?k:C.j.H(q)
p=j.h(d,"checked_in_at")
p=A.cp(A.o(p==null?"":p))
p=p==null?k:p.c6()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.ab(j==null?C.ak:j)
while(j.p()){n=j.gB(j)
if(t.b(n)&&A.cp(A.o(J.i(n,"at")))!=null){m=J.a7(n)
l=m.h(n,"partner")
l=A.o(l==null?"Parceiro":l)
o.push(new A.aSF(A.dn(A.o(m.h(n,"at"))).c6(),l))}}return new B.WD(h,g,x,w,v,u,r,s,q,p,o)},
d2r(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$d2r=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&A.b()
x=7
return A.d(p.hL("my_entries",y.z),$async$d2r)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ab(s),o=y.f;p.p();){q=p.gB(p)
if(o.b(q))J.b4(r,B.dSO(q))}v=r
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
return A.m($async$d2r,w)},
ea6(d){var x,w,v="public",u=$.O().b
u===$&&A.b()
x=u.gbh().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.d3H(w)
u=u.ch
u===$&&A.b()
return u.Og(0,"entries-"+w,C.zN).Qf(new B.d3E(d),C.IO,x.$1("user_id"),v,"event_checkins").Qf(new B.d3F(d),C.IO,x.$1("user_id"),v,"booking_arrivals").Qf(new B.d3G(d),C.IP,x.$1("buyer_id"),v,"event_tickets").S4(0)},
WD:function WD(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
d3H:function d3H(d){this.a=d},
d3E:function d3E(d){this.a=d},
d3F:function d3F(d){this.a=d},
d3G:function d3G(d){this.a=d},
dPb(){return new B.Lp(null)},
dAz(d){return C.f.aJ(C.k.k(A.f6(d)),2,"0")+":"+C.f.aJ(C.k.k(A.f2(d)),2,"0")},
Lp:function Lp(d){this.a=d},
bco:function bco(){},
aj8:function aj8(d){this.a=d},
aj9:function aj9(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
cnQ:function cnQ(d){this.a=d},
cnP:function cnP(d){this.a=d},
cnM:function cnM(d,e){this.a=d
this.b=e},
cnO:function cnO(d){this.a=d},
cnN:function cnN(d,e){this.a=d
this.b=e},
ajS:function ajS(d){this.a=d},
ajT:function ajT(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cuH:function cuH(d,e){this.a=d
this.b=e},
cuI:function cuI(d){this.a=d},
ah6:function ah6(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
c3b:function c3b(d){this.a=d},
ai7:function ai7(d,e){this.c=d
this.a=e},
alO:function alO(d,e){this.c=d
this.a=e},
anF:function anF(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
anl:function anl(d,e,f){this.c=d
this.d=e
this.a=f},
aMa:function aMa(d,e){this.c=d
this.a=e},
afa:function afa(d){this.a=d},
afb:function afb(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bQN:function bQN(d){this.a=d},
bQM:function bQM(){},
bQL:function bQL(d,e){this.a=d
this.b=e},
aZk:function aZk(){},
aZG:function aZG(){},
aZM:function aZM(){},
XG:function XG(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
akQ:function akQ(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.eo$=e
_.bD$=f
_.c=_.a=null},
cG0:function cG0(){},
cG_:function cG_(d,e){this.a=d
this.b=e},
cG1:function cG1(d){this.a=d},
a_8:function a_8(d){this.a=d},
aKC:function aKC(d){this.a=d},
aZQ:function aZQ(){},
ap8:function ap8(){},
auN:function auN(d,e,f){this.c=d
this.a=e
this.b=f},
dSE(d,e){},
a8e:function a8e(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aPo:function aPo(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cnn:function cnn(d){this.a=d},
cnm:function cnm(d,e){this.a=d
this.b=e},
aZE:function aZE(){},
dSB(d,e){var x=null,w=d===D.atc?250:0
return new B.a8h(d,w,e,new A.l5(x,x,y.J),new B.zj(x,C.CK,x,!1,!1,C.aY,C.jU,1),$.ae())},
a8h:function a8h(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.W$=0
_.a_$=i
_.aG$=_.ba$=0},
bqk:function bqk(d){this.a=d},
bql:function bql(d){this.a=d},
bqm:function bqm(d){this.a=d},
bqn:function bqn(d){this.a=d},
zj:function zj(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aE7:function aE7(d){this.a=d},
bJN:function bJN(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bJO:function bJO(){}},D,E,F,G,H,I,K,L,M,N,O,P
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[13],B)
D=c[309]
E=c[94]
F=c[316]
G=c[300]
H=c[315]
I=c[311]
K=c[312]
L=c[137]
M=c[262]
N=c[313]
O=c[310]
P=c[314]
B.aB9.prototype={}
B.WD.prototype={}
B.Lp.prototype={
b8(d,e){var x=y.E
return e.E(A.cG($.bb(),new B.bco(),y.D,x),x)===C.dE?D.cx4:D.cwQ}}
B.aj8.prototype={
P(){return new B.aj9()}}
B.aj9.prototype={
ac(){var x=this
x.an()
$.aD.b3$.push(x)
x.kF()
x.r=B.ea6(new B.cnQ(x))},
q(){var x,w,v=this
$.aD.iI(v)
x=v.w
if(x!=null)x.av(0)
x=v.r
if(x!=null){w=$.O().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yZ(x)}v.a8()},
nw(d){if(d===C.f3)this.kF()},
Ex(d){return this.beK(d)},
kF(){return this.Ex(!1)},
beK(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$Ex=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.J(y.N,y.Y)
o=u.e
o=J.ab(o==null?D.bCS:o)
while(o.p()){t=o.gB(o)
p.j(0,t.a,t)}x=3
return A.d(B.d2r(),$async$Ex)
case 3:s=f
if(u.c==null){x=1
break}u.m(new B.cnM(u,s))
if(!d||s==null){x=1
break}for(o=J.ab(s);o.p();){t=o.gB(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga4(t).b:null}if(q!=null){p=u.c.S(y.q).f
o=A.f(q,null,null,null,null,null,null,null)
p.a2(new A.bL(o,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.y,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$Ex,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gEw(),n=q.d,m=n?1:0
if(n)n=D.biR
else{n=y.p
x=A.a([D.ctB,C.jK,D.agN,C.av],n)
w=p==null
if(w&&!q.f)x.push(O.abc)
else if(w)x.push(new B.alO(o,null))
else if(J.dr(p))x.push(D.bOL)
else{w=A.a([],n)
for(v=A.cq(p,0,y.Y),u=J.ab(v.a),t=v.b,v=new A.aS(u,t,A.w(v).i("aS<1>"));v.p();){s=v.c
s=s>=0?new A.S(t+s,u.gB(u)):A.af(A.bp())
r=A.a([],n)
if(s.a>0)r.push(D.w9)
r.push(new B.aMa(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.ah6(o,D.bix,m,new B.cnO(q),n,null)}}
B.ajS.prototype={
P(){return new B.ajT()}}
B.ajT.prototype={
ac(){this.an()
$.aD.b3$.push(this)
this.kF()},
q(){$.aD.iI(this)
this.a8()},
nw(d){if(d===C.f3)this.kF()},
kF(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kF=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.d2t(),$async$kF)
case 3:t=e
if(u.c==null){x=1
break}u.m(new B.cuH(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kF,w)},
SN(){var x=0,w=A.n(y.H),v=this,u
var $async$SN=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ac(u).af("/cobrar",null,y.X),$async$SN)
case 2:if(v.c!=null)v.kF()
return A.l(null,w)}})
return A.m($async$SN,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gEw(),k=y.p,j=A.a([D.cvF,C.R,new B.XG(290,!1,l,n),C.jK,I.Me,C.av],k),i=m==null
if(i&&!o.e)j.push(K.ab9)
else if(i)j.push(new B.alO(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bPn)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.G)(x),++u){t=x[u].a
s=t[1]
r=A.a([],v)
q=t[2]
if(q!=null)r.push(q)
q=t[3]
if(q!=null)r.push(q===1?"1 pessoa":A.o(q)+" pessoas")
r=C.e.Z(r,", ")
q=t[3]
if(q!=null){t=t[0]
q=A.o(q)
q=t>0?""+t+" de "+q+" chegaram":"0 de "+q
p=q
q=t
t=p}else{t=t[0]
q=t===1?"1 chegou":""+t+" chegaram"
p=q
q=t
t=p}C.e.n(i,A.a([D.w9,new B.anF(s,r,t,q>0,n,n)],k))}i.push(D.w9)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.anF("Cobrado hoje",k,n,!1,E.d1N(m.b),n))
i.push(D.w9)
C.e.n(j,i)}return new B.ah6(l,D.bH7,0,new B.cuI(o),j,n)}}
B.ah6.prototype={
t(d){var x=this,w=null,v=A.aK(d,C.aJ,y.w).w
return A.cx(w,C.bu,A.bN(!0,A.CJ(A.d6(A.a([new A.I(C.iQ,new A.cX(C.b8,w,w,A.j_(C.fX,!1,new B.c3b(d),"Voltar"),w),w),D.bPx,C.ag,A.mQ(!1,32,20,x.f,x.e,x.d),C.bd,new A.I(C.bt,A.x(x.r,C.C,C.h,C.i),w)],y.p),w,new A.Z(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a4,!1),!0,w)}}
B.ai7.prototype={
t(d){var x=null
return A.f(this.c,x,x,x,x,C.G,x,x)}}
B.alO.prototype={
t(d){var x=null
return new A.I(C.rw,A.x(A.a([D.cfc,new A.aq(A.d2(C.uy,x,x,this.c,x,x),x)],y.p),C.r,C.h,C.i),x)}}
B.anF.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.f(x.c,w,w,w,w,C.Q,w,w)],v),t=x.d
if(t.length!==0)u.push(A.f(t,w,w,w,w,C.G,w,w))
v=A.a([A.T(A.x(u,C.A,C.h,C.i),1),C.af],v)
u=x.e
if(u!=null){t=x.f?$.aL:C.z
v.push(A.v(w,A.f(u,w,w,w,w,C.qn,w,w),C.m,t,w,w,w,w,w,C.eo,w,w,w))}u=x.r
if(u!=null)v.push(A.f(u,w,w,w,w,C.Q,w,w))
return new A.I(C.bZ,A.z(v,C.r,C.h,C.i,0,w),w)}}
B.anl.prototype={
t(d){var x=null,w=this.d?$.aL:C.z
return A.v(x,A.f(this.c,x,x,x,x,C.qn,x,x),C.m,w,x,x,x,x,x,C.eo,x,x,x)}}
B.aMa.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.c_[A.d7(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.o(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.Z(k,", ")
k=m.z
t=k.length===0?n:C.e.ga4(k)
k=m.y
if(k!=null)s=new A.S("Entrou \xe0s "+B.dAz(k),!0)
else if(t!=null){k=new A.S("Chegou \xe0s "+B.dAz(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bXE
else if(x)k=D.bWo
else k=m.f?D.bVT:D.bXb
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.v(C.E,j?D.aGO:A.x(A.a([A.f(""+A.au(l),n,n,n,n,D.c91,n,n),C.an,A.f(C.aI[A.aj(l)-1].toUpperCase(),n,n,n,n,C.qv,n,n)],y.p),C.r,C.h,C.I),C.m,C.ab,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.f(m.b,n,n,n,n,C.Q,n,n)],x)
if(u.length!==0)w.push(new A.I(N.Ef,A.f(u,n,n,n,n,C.G,n,n),n))
return new A.I(C.bP,A.z(A.a([k,C.dB,A.T(A.x(w,C.A,C.h,C.i),1),C.af,new B.anl(o,q,n)],x),C.r,C.h,C.i,0,n),n)}}
B.afa.prototype={
P(){return new B.afb(new A.a9(Date.now(),0,!1),C.mA)}}
B.afb.prototype={
ac(){var x=this
x.an()
$.aD.b3$.push(x)
x.kF()
x.as=A.qR(C.hI,new B.bQN(x))},
q(){var x,w=this
$.aD.iI(w)
x=w.Q
if(x!=null)x.av(0)
x=w.as
if(x!=null)x.av(0)
w.a8()},
nw(d){var x
if(d===C.f3)this.kF()
else if(d===C.nW){x=this.Q
if(x!=null)x.av(0)}},
kF(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kF=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.av(0)
x=3
return A.d(A.b0R(),$async$kF)
case 3:t=e
if(u.c==null){x=1
break}u.m(new B.bQL(u,t))
s=t==null?null:t.b
if(s==null)s=C.lf
u.Q=A.dk(s,u.gEw())
case 1:return A.l(v,w)}})
return A.m($async$kF,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gN().E($.bb(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.C(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.C(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.cm(new A.a9(Date.now(),0,!1)).a
v=x<0?0:C.j.el(C.k.aQ(x,1000)/1000)
u=C.j.a7(C.k.aQ(x,1000)/C.k.aQ(q.z.a,1000),0,1)
t=C.j.a7(A.aK(d,C.dP,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.z(A.a([new A.cn(x,52,s,!1,!0,p),C.a3,A.T(A.x(A.a([A.f(w,1,C.N,p,p,C.c0,p,p),D.cpF],r),C.A,C.h,C.i),1)],r),C.r,C.h,C.i,0,p)
m=!m
if(m)x=A.aCk(C.u,A.jz("/q/"+n.a),C.tV,C.tW,C.a4,"C\xf3digo QR da conta",t)
else x=q.x?A.zO(0,t,0,t):A.bY(A.x(A.a([C.aGZ,C.av,D.cny,new A.aq(A.d2(C.uy,p,p,q.gEw(),p,p),p)],r),C.r,C.h,C.I),p,p)
x=A.a([s,C.bd,A.bY(A.aA(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.bs,A.v(C.b8,A.aww(C.E,A.v(p,p,C.m,C.oo,p,p,p,p,p,p,p,p,p),u),C.m,C.bf,p,p,p,4,p,p,p,p,p),C.O,A.z(A.a([A.T(A.f("Novo c\xf3digo em "+v+" s",p,p,p,p,D.ccA,p,p),1),D.cyp],r),C.r,C.h,C.i,0,p)],r))
return A.x(x,C.C,C.h,C.i)}}
B.aZk.prototype={}
B.aZG.prototype={}
B.aZM.prototype={}
B.XG.prototype={
P(){return new B.akQ(B.dSB(D.atb,D.bvD),null,null)}}
B.akQ.prototype={
gMy(){var x,w=this,v=w.e
if(v===$){x=A.cj(null,P.Pf,null,null,w)
w.e!==$&&A.b_()
w.e=x
v=x}return v},
ac(){this.an()
$.aD.b3$.push(this)},
c0(){var x,w,v=this
v.dO()
x=v.c
x.toString
if(A.aK(x,null,y.w).w.ax)v.gMy().cW(0)
else{x=v.gMy()
w=x.r
if(!(w!=null&&w.a!=null))x.aHQ(0,!0)}},
nw(d){if(this.f)return
if(d===C.f3)this.d.jz(0)
else if(d===C.nW)this.d.cW(0)},
q(){var x=this
$.aD.iI(x)
x.gMy().q()
x.d.q()
x.aVX()},
F9(d){return this.bh5(d)},
bh5(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$F9=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.eaT(t)
if(p==null){s=u.c.S(y.q).f
s.a_I()
s.a2(D.c40)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cW(0),$async$F9)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ac(r).af(m,null,y.X),$async$F9)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jz(0),$async$F9)
case 5:case 1:return A.l(v,w)}})
return A.m($async$F9,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.X(16),s=x.d,r=y.p,q=A.bY(A.aA(A.bn(C.aj,A.a([D.bUh,A.eR(x.gMy(),new B.cG_(x,u),w)],r),C.y,C.aq,w),u,u),w,w),p=A.X(999)
r=A.a([A.eZ(t,A.aA(A.bn(C.aj,A.a([C.k9,new B.a8e(s,x.gbh4(),new B.cG0(),w),q,A.bQ(16,A.bY(A.v(w,D.co_,C.m,w,w,new A.L(C.u,w,A.aX(C.bf,C.K,1),p,w,w,C.x),w,w,w,C.eo,w,w,w),w,w),w,w,0,0,w,w)],r),C.y,C.dr,w),v,w))],r)
if(x.a.d)r.push(new A.iy(s,new B.cG1(x),w,w,y.n))
return A.x(r,C.C,C.h,C.i)}}
B.a_8.prototype={
t(d){return D.arB}}
B.aKC.prototype={
b0(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aE(),m=A.bf()
m.r=C.u.gu(0)
m.b=C.bQ
m.c=4
m.d=C.jM
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cV(n,C.aU,o,o,A.a([],v))
u.aw(new A.f0(2,44))
u.aw(new A.cW(2,16))
u.Bs(D.bNf,C.lQ)
u.aw(new A.cW(44,2))
d.dM(u,m)
u=new A.cV(n,C.aU,o,o,A.a([],v))
t=x-44
u.aw(new A.f0(t,2))
s=x-16
u.aw(new A.cW(s,2))
r=x-2
u.Bs(new A.M(r,16),C.lQ)
u.aw(new A.cW(r,44))
d.dM(u,m)
u=new A.cV(n,C.aU,o,o,A.a([],v))
q=w-44
u.aw(new A.f0(r,q))
p=w-16
u.aw(new A.cW(r,p))
r=w-2
u.Bs(new A.M(s,r),C.lQ)
u.aw(new A.cW(t,r))
d.dM(u,m)
v=new A.cV(n,C.aU,o,o,A.a([],v))
v.aw(new A.f0(44,r))
v.aw(new A.cW(16,r))
v.Bs(new A.M(2,p),C.lQ)
v.aw(new A.cW(2,q))
d.dM(v,m)},
eg(d){return!1}}
B.aZQ.prototype={}
B.ap8.prototype={
q(){var x=this,w=x.bD$
if(w!=null)w.a0(0,x.gh_())
x.bD$=null
x.a8()},
bU(){this.cp()
this.cD()
this.h0()}}
B.auN.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a8e.prototype={
P(){return new B.aPo()}}
B.aPo.prototype={
bfE(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.iy(x,new B.cnn(this),null,null,y.n)},
a_T(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$a_T=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.fS(t,A.w(t).i("fS<1>")).a07(s.d,!1,B.ear())
x=2
return A.d(u.jz(0),$async$a_T)
case 2:return A.l(null,w)}})
return A.m($async$a_T,w)},
OW(){var x=0,w=A.n(y.H),v=this,u
var $async$OW=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.av(0)
x=2
return A.d(y.r.b(u)?u:A.dT(u,y.H),$async$OW)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cW(0),$async$OW)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$OW,w)},
ac(){var x,w=this
w.an()
x=w.a.c
w.d!==$&&A.bJ()
w.d=x
w.a_T()},
q(){this.a8()
this.OW()},
nw(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.zf}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jz(0)
break
case 2:w.cW(0)
break}}}
B.aZE.prototype={}
B.a8h.prototype={
brN(){var x=this
x.CW=$.JT().gaAI().a07(new B.bqk(x),!1,new B.bql(x))
x.cx=$.JT().gaIu().hg(new B.bqm(x))
x.cy=$.JT().gaJB().hg(new B.bqn(x))},
bg8(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.av(0)
w=x.cx
if(w!=null)w.av(0)
w=x.cy
if(w!=null)w.av(0)
x.cy=x.cx=x.CW=null
w=x.a
x.su(0,w.bBi(!1,w.r===C.jU?C.jU:C.adM))
return!0},
jz(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jz=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.t(A.zi(C.ze,A.zh(null,null,C.ze.geI(0))))
if(s.a.e){x=1
break}r=C.CK
q=new B.bJN(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.brN()
x=7
return A.d($.JT().lH(0,q),$async$jz)
case 7:p=f
if(!s.db)s.su(0,s.a.bBE(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.aa(l)
if(m instanceof A.uD){o=m
if(!s.db)s.su(0,s.a.bBG(C.CK,o,!0,!1,C.aY,C.jU,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jz,w)},
cW(d){var x=0,w=A.n(y.H),v=this
var $async$cW=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.bg8()?2:3
break
case 2:x=4
return A.d($.JT().cW(0),$async$cW)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cW,w)},
um(){var x=0,w=A.n(y.H),v,u=this,t
var $async$um=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.af(A.zi(C.a3Q,A.zh(null,null,C.a3Q.geI(0))))
if(u.db)A.af(A.zi(C.ze,A.zh(null,null,C.ze.geI(0))))
if(!t.e){x=1
break}if(t.r===C.jU){x=1
break}x=3
return A.d($.JT().um(),$async$um)
case 3:case 1:return A.l(v,w)}})
return A.m($async$um,w)},
q(){var x=0,w=A.n(y.H),v,u=this
var $async$q=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aM(0)
u.fN()
x=3
return A.d($.JT().q(),$async$q)
case 3:case 1:return A.l(v,w)}})
return A.m($async$q,w)}}
B.zj.prototype={
Ow(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.zj(w,v,f,u,t,s,r,k==null?x.w:k)},
bBi(d,e){var x=null
return this.Ow(x,x,x,x,d,x,e,x)},
bBE(d,e,f,g,h,i){return this.Ow(d,e,null,f,g,h,i,null)},
bBG(d,e,f,g,h,i,j){return this.Ow(null,d,e,f,g,h,i,j)},
bB1(d){var x=null
return this.Ow(x,x,x,x,x,x,x,d)},
bAW(d){var x=null
return this.Ow(x,x,x,x,x,x,d,x)}}
B.aE7.prototype={
t(d){var x=null,w=A.a([D.bOn],y.p)
w.push(A.f(C.kz.geI(0),x,x,x,x,C.acs,x,x))
return A.hS(A.bY(A.x(w,C.r,C.h,C.I),x,x),C.at,!0)}}
B.bJN.prototype={
a1L(){var x,w,v=this,u=A.J(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("am<1,u>")
x=A.W(new A.am(x,new B.bJO(),w),w.i("aT.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:C})","E<~>(nm)","a_8(N,uD,e?)","cy(N,zj,e?)","e(N,zj,e?)","~(P,ce)"])
B.d3H.prototype={
$1(d){return new L.Hj(M.zC,d,this.a)},
$S:1470}
B.d3E.prototype={
$1(d){return this.a.$0()},
$S:164}
B.d3F.prototype={
$1(d){return this.a.$0()},
$S:164}
B.d3G.prototype={
$1(d){return this.a.$0()},
$S:164}
B.bco.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:124}
B.cnQ.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.av(0)
x.w=A.dk(C.en,new B.cnP(x))},
$S:0}
B.cnP.prototype={
$0(){return this.a.Ex(!0)},
$S:0}
B.cnM.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.cnO.prototype={
$1(d){var x=this.a
return x.m(new B.cnN(x,d))},
$S:8}
B.cnN.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.cuH.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.cuI.prototype={
$1(d){if(d===1)this.a.SN()},
$S:8}
B.c3b.prototype={
$0(){return A.i2(this.a,!1)},
$S:0}
B.bQN.prototype={
$1(d){var x=this.a
if(x.c!=null)x.m(new B.bQM())},
$S:59}
B.bQM.prototype={
$0(){},
$S:0}
B.bQL.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.a9(w,0,!1).cq(v)
u.z=v>3e7?x:C.mA}},
$S:0}
B.cG0.prototype={
$3(d,e,f){return D.ctO},
$S:z+3}
B.cG_.prototype={
$2(d,e){var x=null,w=this.a.gMy().x
w===$&&A.b()
return A.bQ(x,A.v(x,x,C.m,C.oo,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:254}
B.cG1.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jU)return C.ad
x=t===C.adN
t=x?C.ea:C.f7
w=A.X(999)
v=x?"Ligada":"Desligada"
return new A.I(G.Pr,A.bk(u,!0,u,A.fN(!1,u,!0,A.v(u,A.z(A.a([D.aD3,A.v(u,A.f(v,u,u,u,u,A.aI(u,u,x?C.ec:C.cg,u,u,u,u,u,u,u,u,12,u,u,C.B,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.m,u,u,new A.L(t,u,u,w,u,u,C.x),u,u,u,C.eo,u,u,u)],y.p),C.r,C.h,C.i,0,u),C.m,u,C.iG,H.ve,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbNu(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a9,u),u)},
$S:z+4}
B.cnn.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.arC}x=e.c
if(x!=null){w=new B.aE7(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jl(new B.cnm(this.a,e))},
$S:z+5}
B.cnm.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.bfE(u,e)
v.a.toString
x=u.f
v=A.ap(1/0,e.a,e.b)
u=A.ap(1/0,e.c,e.d)
w=A.rp(A.I2(A.rC(C.E,A.aA($.JT().aAN(),x.b,x.a),C.m,C.ba),new A.ak(v,u)),C.y,null)
return w},
$S:134}
B.bqk.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.D(0,d)},
$S:1471}
B.bql.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.ps(d)},
$S:77}
B.bqm.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bAW(d))},
$S:1472}
B.bqn.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bB1(d))},
$S:75}
B.bJO.prototype={
$1(d){return d.c},
$S:1473};(function aliases(){var x=B.ap8.prototype
x.aVX=x.q})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.aj9.prototype,"gEw",0,0,null,["$1$announce","$0"],["Ex","kF"],1,0,0)
w(B.ajT.prototype,"gEw","kF",0)
w(B.afb.prototype,"gEw","kF",0)
v(B.akQ.prototype,"gbh4","F9",2)
u(B,"ear","dSE",6)
var t
w(t=B.a8h.prototype,"gbNu","um",0)
w(t,"geQ","q",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.P,[B.aB9,B.WD,B.zj,B.bJN])
v(A.bs,[B.d3H,B.d3E,B.d3F,B.d3G,B.bco,B.cnO,B.cuI,B.bQN,B.cG0,B.cG1,B.cnn,B.bqk,B.bql,B.bqm,B.bqn,B.bJO])
u(B.Lp,A.ev)
v(A.K,[B.aj8,B.ajS,B.XG,B.a8e])
v(A.a1,[B.aZG,B.aZM,B.aZQ,B.aZE])
u(B.aj9,B.aZG)
v(A.bM,[B.cnQ,B.cnP,B.cnM,B.cnN,B.cuH,B.c3b,B.bQM,B.bQL])
u(B.ajT,B.aZM)
v(A.F,[B.ah6,B.ai7,B.alO,B.anF,B.anl,B.aMa,B.a_8,B.aE7])
u(B.afa,A.dG)
u(B.aZk,A.dA)
u(B.afb,B.aZk)
u(B.ap8,B.aZQ)
u(B.akQ,B.ap8)
v(A.ci,[B.cG_,B.cnm])
u(B.aKC,A.u9)
u(B.auN,A.fe)
u(B.aPo,B.aZE)
u(B.a8h,A.cS)
x(B.aZk,A.eJ)
x(B.aZG,A.eJ)
x(B.aZM,A.eJ)
x(B.aZQ,A.eJ)
w(B.ap8,A.i0)
x(B.aZE,A.eJ)})()
A.bt(b.typeUniverse,JSON.parse('{"aj8":{"K":[],"e":[],"h":[]},"ajS":{"K":[],"e":[],"h":[]},"afa":{"K":[],"e":[],"h":[]},"Lp":{"K":[],"e":[],"h":[]},"aj9":{"a1":["aj8"],"eJ":[]},"ajT":{"a1":["ajS"],"eJ":[]},"ah6":{"F":[],"e":[],"h":[]},"ai7":{"F":[],"e":[],"h":[]},"alO":{"F":[],"e":[],"h":[]},"anF":{"F":[],"e":[],"h":[]},"anl":{"F":[],"e":[],"h":[]},"aMa":{"F":[],"e":[],"h":[]},"afb":{"a1":["afa"],"eJ":[]},"XG":{"K":[],"e":[],"h":[]},"a_8":{"F":[],"e":[],"h":[]},"akQ":{"a1":["XG"],"eJ":[]},"aKC":{"b1":[]},"a8e":{"K":[],"e":[],"h":[]},"aPo":{"a1":["a8e"],"eJ":[]},"a8h":{"cS":["zj"],"b1":[]},"aE7":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cI"),r:x("E<~>"),k:x("p<lc>"),x:x("p<e6>"),G:x("p<WD>"),v:x("p<h2>"),S:x("p<+at,partner(a9,c)>"),I:x("p<+arrived,event,number,people(u,c,c?,u?)>"),s:x("p<c>"),p:x("p<e>"),j:x("q<@>"),f:x("a2<@,@>"),w:x("dw"),Y:x("WD"),N:x("c"),n:x("iy<zj>"),J:x("l5<nm>"),q:x("dh"),z:x("@"),t:x("q<WD>?"),g:x("q<@>?"),X:x("P?"),u:x("aB9?"),E:x("ty?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.agN=new A.lC("D\xe1 entrada em",null)
D.cbD=new A.Q(!0,C.u,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cik=new A.A("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.cbD,C.a5,null,null,null,null,null,null)
D.bOU=new A.I(C.jr,D.cik,null)
D.ami=new A.ei(C.E,null,null,D.bOU,null)
D.arB=new A.mc(C.cg,!0,D.ami,null)
D.arC=new A.mc(C.at,!0,null,null)
D.atb=new B.auN(0,0,"noDuplicates")
D.atc=new B.auN(1,1,"normal")
D.w9=new A.kl(0.5,0.5,null,null,C.bf,null)
D.coZ=new A.A("Lanterna",null,C.c2,null,null,null,null,null,null,null)
D.aD3=new A.b7(1,C.ac,D.coZ,null)
D.aGO=new A.b0(C.lx,22,C.z,null,null,null)
D.aLN=new A.e6("O meu QR",0,!1,!1)
D.Sh=new A.e6("Scannear",0,!1,!1)
D.bix=x([D.aLN,D.Sh],y.x)
D.cvE=new B.ai7("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bUR=new B.XG(420,!0,null,null)
D.biR=x([D.cvE,C.R,D.bUR],y.p)
D.bvD=x([C.v6],y.k)
D.cza=x([],y.k)
D.bCS=x([],y.G)
D.aLO=new A.e6("Cobrar",0,!1,!1)
D.bH7=x([D.Sh,D.aLO],y.x)
D.bNf=new A.M(16,2)
D.aFw=new A.b8(57911,"MaterialIcons",null,!1)
D.aFW=new A.b0(D.aFw,null,C.u,null,null,null)
D.bOn=new A.I(C.Pp,D.aFW,null)
D.cl1=new A.A("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.c2,null,null,null,null,null,null,null)
D.bOL=new A.I(C.rw,D.cl1,null)
D.cpY=new A.A("Sem marca\xe7\xf5es para hoje.",null,C.c2,null,null,null,null,null,null,null)
D.bPn=new A.I(C.bP,D.cpY,null)
D.cis=new A.A("Entrada",null,C.fN,null,null,null,null,null,null,null)
D.bPx=new A.I(F.PV,D.cis,null)
D.cuF=new B.aKC(null)
D.asI=new A.u8(D.cuF,null,C.aY,null,null)
D.bUh=new A.es(0,0,0,0,null,null,D.asI,null)
D.bVT=new A.S("Bilhete",!1)
D.bWo=new A.S("Organizas",!1)
D.bXb=new A.S("Por entrar",!1)
D.bXE=new A.S("Sem bilhete pago",!1)
D.cgu=new A.A("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c40=new A.bL(D.cgu,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.y,null)
D.c91=new A.Q(!0,C.z,null,null,null,null,20,C.B,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ccA=new A.Q(!0,C.a1,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.cr,null,null)
D.cfc=new A.A("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.c2,C.a5,null,null,null,null,null,null)
D.cny=new A.A("Sem liga\xe7\xe3o",null,C.G,null,null,null,null,null,null,null)
D.co_=new A.A("\xc0 procura de um QR\u2026",null,C.hw,null,null,null,null,null,null,null)
D.cpF=new A.A("Um QR para todos os eventos",null,C.G,null,null,null,null,null,null,null)
D.ctB=new B.afa(null)
D.ctO=new B.a_8(null)
D.cvF=new B.ai7("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cwQ=new B.aj8(null)
D.cx4=new B.ajS(null)
D.cyp=new B.anl("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["IxOo18Npq/PuDHwPqxks5F/kYXU="]=a.current})($__dart_deferred_initializers__);