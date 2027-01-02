((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
eb2(d){var x,w,v=A.aW("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fn(C.f.C(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aSU(w,x)},
d2E(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$d2E=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&A.b()
x=7
return A.d(p.hL("partner_today",y.z),$async$d2E)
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
J.b4(r,new A.aTq([k,n,m,l]))}}p=A.az(J.i(s,"charged_cents"))
p=p==null?null:C.j.H(p)
if(p==null)p=0
o=A.az(J.i(s,"charged_count"))
o=o==null?null:C.j.H(o)
if(o==null)o=0
v=new B.aBa(r,p,o)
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
return A.m($async$d2E,w)},
aBa:function aBa(d,e,f){this.a=d
this.b=e
this.c=f},
dSY(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d),i=j.h(d,"ticket"),h=A.o(j.h(d,"event_id")),g=j.h(d,"event")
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
o.push(new A.aSG(A.dp(A.o(m.h(n,"at"))).c6(),l))}}return new B.WE(h,g,x,w,v,u,r,s,q,p,o)},
d2C(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$d2C=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&A.b()
x=7
return A.d(p.hL("my_entries",y.z),$async$d2C)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ab(s),o=y.f;p.p();){q=p.gB(p)
if(o.b(q))J.b4(r,B.dSY(q))}v=r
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
return A.m($async$d2C,w)},
eag(d){var x,w,v="public",u=$.O().b
u===$&&A.b()
x=u.gbh().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.d3S(w)
u=u.ch
u===$&&A.b()
return u.Og(0,"entries-"+w,C.zM).Qf(new B.d3P(d),C.IM,x.$1("user_id"),v,"event_checkins").Qf(new B.d3Q(d),C.IM,x.$1("user_id"),v,"booking_arrivals").Qf(new B.d3R(d),C.IN,x.$1("buyer_id"),v,"event_tickets").S4(0)},
WE:function WE(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
d3S:function d3S(d){this.a=d},
d3P:function d3P(d){this.a=d},
d3Q:function d3Q(d){this.a=d},
d3R:function d3R(d){this.a=d},
dPl(){return new B.Lq(null)},
dAJ(d){return C.f.aJ(C.k.k(A.f7(d)),2,"0")+":"+C.f.aJ(C.k.k(A.f2(d)),2,"0")},
Lq:function Lq(d){this.a=d},
bcq:function bcq(){},
aj8:function aj8(d){this.a=d},
aj9:function aj9(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
cnU:function cnU(d){this.a=d},
cnT:function cnT(d){this.a=d},
cnQ:function cnQ(d,e){this.a=d
this.b=e},
cnS:function cnS(d){this.a=d},
cnR:function cnR(d,e){this.a=d
this.b=e},
ajS:function ajS(d){this.a=d},
ajT:function ajT(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cuP:function cuP(d,e){this.a=d
this.b=e},
cuQ:function cuQ(d){this.a=d},
ah6:function ah6(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
c3f:function c3f(d){this.a=d},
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
aMb:function aMb(d,e){this.c=d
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
bQR:function bQR(d){this.a=d},
bQQ:function bQQ(){},
bQP:function bQP(d,e){this.a=d
this.b=e},
aZl:function aZl(){},
aZH:function aZH(){},
aZN:function aZN(){},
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
cGb:function cGb(){},
cGa:function cGa(d,e){this.a=d
this.b=e},
cGc:function cGc(d){this.a=d},
a_8:function a_8(d){this.a=d},
aKD:function aKD(d){this.a=d},
aZR:function aZR(){},
ap8:function ap8(){},
auO:function auO(d,e,f){this.c=d
this.a=e
this.b=f},
dSO(d,e){},
a8e:function a8e(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aPp:function aPp(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cnr:function cnr(d){this.a=d},
cnq:function cnq(d,e){this.a=d
this.b=e},
aZF:function aZF(){},
dSL(d,e){var x=null,w=d===D.ate?250:0
return new B.a8h(d,w,e,new A.l5(x,x,y.J),new B.zj(x,C.CJ,x,!1,!1,C.aY,C.jV,1),$.ae())},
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
bqn:function bqn(d){this.a=d},
bqo:function bqo(d){this.a=d},
bqp:function bqp(d){this.a=d},
bqq:function bqq(d){this.a=d},
zj:function zj(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aE8:function aE8(d){this.a=d},
bJR:function bJR(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bJS:function bJS(){}},D,E,F,G,H,I,K,L,M,N,O,P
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
B.aBa.prototype={}
B.WE.prototype={}
B.Lq.prototype={
b8(d,e){var x=y.E
return e.E(A.cE($.bb(),new B.bcq(),y.D,x),x)===C.dE?D.cx_:D.cwL}}
B.aj8.prototype={
P(){return new B.aj9()}}
B.aj9.prototype={
ac(){var x=this
x.an()
$.aD.b3$.push(x)
x.kF()
x.r=B.eag(new B.cnU(x))},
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
nw(d){if(d===C.f4)this.kF()},
Ex(d){return this.beQ(d)},
kF(){return this.Ex(!1)},
beQ(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$Ex=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.J(y.N,y.Y)
o=u.e
o=J.ab(o==null?D.bCP:o)
while(o.p()){t=o.gB(o)
p.j(0,t.a,t)}x=3
return A.d(B.d2C(),$async$Ex)
case 3:s=f
if(u.c==null){x=1
break}u.m(new B.cnQ(u,s))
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
if(n)n=D.biO
else{n=y.p
x=A.a([D.ctw,C.jL,D.agP,C.av],n)
w=p==null
if(w&&!q.f)x.push(O.abe)
else if(w)x.push(new B.alO(o,null))
else if(J.ds(p))x.push(D.bOI)
else{w=A.a([],n)
for(v=A.cq(p,0,y.Y),u=J.ab(v.a),t=v.b,v=new A.aS(u,t,A.w(v).i("aS<1>"));v.p();){s=v.c
s=s>=0?new A.S(t+s,u.gB(u)):A.af(A.bp())
r=A.a([],n)
if(s.a>0)r.push(D.w8)
r.push(new B.aMb(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.ah6(o,D.biu,m,new B.cnS(q),n,null)}}
B.ajS.prototype={
P(){return new B.ajT()}}
B.ajT.prototype={
ac(){this.an()
$.aD.b3$.push(this)
this.kF()},
q(){$.aD.iI(this)
this.a8()},
nw(d){if(d===C.f4)this.kF()},
kF(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kF=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.d2E(),$async$kF)
case 3:t=e
if(u.c==null){x=1
break}u.m(new B.cuP(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kF,w)},
SN(){var x=0,w=A.n(y.H),v=this,u
var $async$SN=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ac(u).ag("/cobrar",null,y.X),$async$SN)
case 2:if(v.c!=null)v.kF()
return A.l(null,w)}})
return A.m($async$SN,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gEw(),k=y.p,j=A.a([D.cvA,C.R,new B.XG(290,!1,l,n),C.jL,I.Md,C.av],k),i=m==null
if(i&&!o.e)j.push(K.abb)
else if(i)j.push(new B.alO(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bPk)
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
t=p}C.e.n(i,A.a([D.w8,new B.anF(s,r,t,q>0,n,n)],k))}i.push(D.w8)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.anF("Cobrado hoje",k,n,!1,E.d1Y(m.b),n))
i.push(D.w8)
C.e.n(j,i)}return new B.ah6(l,D.bH4,0,new B.cuQ(o),j,n)}}
B.ah6.prototype={
t(d){var x=this,w=null,v=A.aJ(d,C.aH,y.w).w
return A.cx(w,C.bu,A.bN(!0,A.CJ(A.d6(A.a([new A.I(C.iQ,new A.cX(C.b9,w,w,A.j_(C.ee,!1,new B.c3f(d),"Voltar"),w),w),D.bPu,C.ag,A.mQ(!1,32,20,x.f,x.e,x.d),C.bd,new A.I(C.bt,A.x(x.r,C.C,w,C.h,C.i),w)],y.p),w,new A.Z(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a4,!1),!0,w)}}
B.ai7.prototype={
t(d){var x=null
return A.f(this.c,x,x,x,x,C.G,x,x)}}
B.alO.prototype={
t(d){var x=null
return new A.I(C.rv,A.x(A.a([D.cf7,new A.aq(A.d2(C.ux,x,x,this.c,x,x),x)],y.p),C.r,x,C.h,C.i),x)}}
B.anF.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.f(x.c,w,w,w,w,C.Q,w,w)],v),t=x.d
if(t.length!==0)u.push(A.f(t,w,w,w,w,C.G,w,w))
v=A.a([A.T(A.x(u,C.A,w,C.h,C.i),1),C.af],v)
u=x.e
if(u!=null){t=x.f?$.aL:C.z
v.push(A.v(w,A.f(u,w,w,w,w,C.qm,w,w),C.m,t,w,w,w,w,w,C.ep,w,w,w))}u=x.r
if(u!=null)v.push(A.f(u,w,w,w,w,C.Q,w,w))
return new A.I(C.bZ,A.z(v,C.r,w,C.h,C.i,0,w),w)}}
B.anl.prototype={
t(d){var x=null,w=this.d?$.aL:C.z
return A.v(x,A.f(this.c,x,x,x,x,C.qm,x,x),C.m,w,x,x,x,x,x,C.ep,x,x,x)}}
B.aMb.prototype={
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
if(k!=null)s=new A.S("Entrou \xe0s "+B.dAJ(k),!0)
else if(t!=null){k=new A.S("Chegou \xe0s "+B.dAJ(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bXB
else if(x)k=D.bWl
else k=m.f?D.bVQ:D.bX8
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.v(C.E,j?D.aGL:A.x(A.a([A.f(""+A.au(l),n,n,n,n,D.c8Y,n,n),C.an,A.f(C.aJ[A.aj(l)-1].toUpperCase(),n,n,n,n,C.qu,n,n)],y.p),C.r,n,C.h,C.I),C.m,C.ab,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.f(m.b,n,n,n,n,C.Q,n,n)],x)
if(u.length!==0)w.push(new A.I(N.Ee,A.f(u,n,n,n,n,C.G,n,n),n))
return new A.I(C.bP,A.z(A.a([k,C.dB,A.T(A.x(w,C.A,n,C.h,C.i),1),C.af,new B.anl(o,q,n)],x),C.r,n,C.h,C.i,0,n),n)}}
B.afa.prototype={
P(){return new B.afb(new A.a9(Date.now(),0,!1),C.mz)}}
B.afb.prototype={
ac(){var x=this
x.an()
$.aD.b3$.push(x)
x.kF()
x.as=A.qS(C.hI,new B.bQR(x))},
q(){var x,w=this
$.aD.iI(w)
x=w.Q
if(x!=null)x.av(0)
x=w.as
if(x!=null)x.av(0)
w.a8()},
nw(d){var x
if(d===C.f4)this.kF()
else if(d===C.nV){x=this.Q
if(x!=null)x.av(0)}},
kF(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kF=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.av(0)
x=3
return A.d(A.b0S(),$async$kF)
case 3:t=e
if(u.c==null){x=1
break}u.m(new B.bQP(u,t))
s=t==null?null:t.b
if(s==null)s=C.lf
u.Q=A.dl(s,u.gEw())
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
t=C.j.a7(A.aJ(d,C.dP,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.z(A.a([new A.cn(x,52,s,!1,!0,p),C.a3,A.T(A.x(A.a([A.f(w,1,C.N,p,p,C.c0,p,p),D.cpA],r),C.A,p,C.h,C.i),1)],r),C.r,p,C.h,C.i,0,p)
m=!m
if(m)x=A.aCl(C.u,A.jA("/q/"+n.a),C.tU,C.tV,C.a4,"C\xf3digo QR da conta",t)
else x=q.x?A.zO(0,t,0,t):A.bY(A.x(A.a([C.aGW,C.av,D.cnt,new A.aq(A.d2(C.ux,p,p,q.gEw(),p,p),p)],r),C.r,p,C.h,C.I),p,p)
x=A.a([s,C.bd,A.bY(A.aA(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.bs,A.v(C.b9,A.awx(C.E,A.v(p,p,C.m,C.on,p,p,p,p,p,p,p,p,p),u),C.m,C.bf,p,p,p,4,p,p,p,p,p),C.O,A.z(A.a([A.T(A.f("Novo c\xf3digo em "+v+" s",p,p,p,p,D.ccv,p,p),1),D.cyk],r),C.r,p,C.h,C.i,0,p)],r))
return A.x(x,C.C,p,C.h,C.i)}}
B.aZl.prototype={}
B.aZH.prototype={}
B.aZN.prototype={}
B.XG.prototype={
P(){return new B.akQ(B.dSL(D.atd,D.bvA),null,null)}}
B.akQ.prototype={
gMy(){var x,w=this,v=w.e
if(v===$){x=A.ck(null,P.Pe,null,null,w)
w.e!==$&&A.b_()
w.e=x
v=x}return v},
ac(){this.an()
$.aD.b3$.push(this)},
c0(){var x,w,v=this
v.dP()
x=v.c
x.toString
if(A.aJ(x,null,y.w).w.ax)v.gMy().cX(0)
else{x=v.gMy()
w=x.r
if(!(w!=null&&w.a!=null))x.aHU(0,!0)}},
nw(d){if(this.f)return
if(d===C.f4)this.d.jz(0)
else if(d===C.nV)this.d.cX(0)},
q(){var x=this
$.aD.iI(x)
x.gMy().q()
x.d.q()
x.aW0()},
F9(d){return this.bhc(d)},
bhc(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$F9=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.eb2(t)
if(p==null){s=u.c.S(y.q).f
s.a_I()
s.a2(D.c3X)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cX(0),$async$F9)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ac(r).ag(m,null,y.X),$async$F9)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jz(0),$async$F9)
case 5:case 1:return A.l(v,w)}})
return A.m($async$F9,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.X(16),s=x.d,r=y.p,q=A.bY(A.aA(A.bn(C.aj,A.a([D.bUe,A.ev(x.gMy(),new B.cGa(x,u),w)],r),C.y,C.aq,w),u,u),w,w),p=A.X(999)
r=A.a([A.f_(t,A.aA(A.bn(C.aj,A.a([C.ka,new B.a8e(s,x.gbhb(),new B.cGb(),w),q,A.bO(16,A.bY(A.v(w,D.cnV,C.m,w,w,new A.L(C.u,w,A.aX(C.bf,C.K,1),p,w,w,C.x),w,w,w,C.ep,w,w,w),w,w),w,w,0,0,w,w)],r),C.y,C.dr,w),v,w))],r)
if(x.a.d)r.push(new A.iy(s,new B.cGc(x),w,w,y.n))
return A.x(r,C.C,w,C.h,C.i)}}
B.a_8.prototype={
t(d){return D.arD}}
B.aKD.prototype={
b0(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aE(),m=A.bf()
m.r=C.u.gu(0)
m.b=C.bQ
m.c=4
m.d=C.jN
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cV(n,C.aU,o,o,A.a([],v))
u.aw(new A.f0(2,44))
u.aw(new A.cW(2,16))
u.Bs(D.bNc,C.lP)
u.aw(new A.cW(44,2))
d.dM(u,m)
u=new A.cV(n,C.aU,o,o,A.a([],v))
t=x-44
u.aw(new A.f0(t,2))
s=x-16
u.aw(new A.cW(s,2))
r=x-2
u.Bs(new A.M(r,16),C.lP)
u.aw(new A.cW(r,44))
d.dM(u,m)
u=new A.cV(n,C.aU,o,o,A.a([],v))
q=w-44
u.aw(new A.f0(r,q))
p=w-16
u.aw(new A.cW(r,p))
r=w-2
u.Bs(new A.M(s,r),C.lP)
u.aw(new A.cW(t,r))
d.dM(u,m)
v=new A.cV(n,C.aU,o,o,A.a([],v))
v.aw(new A.f0(44,r))
v.aw(new A.cW(16,r))
v.Bs(new A.M(2,p),C.lP)
v.aw(new A.cW(2,q))
d.dM(v,m)},
eg(d){return!1}}
B.aZR.prototype={}
B.ap8.prototype={
q(){var x=this,w=x.bD$
if(w!=null)w.a0(0,x.gh_())
x.bD$=null
x.a8()},
bU(){this.cp()
this.cD()
this.h0()}}
B.auO.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a8e.prototype={
P(){return new B.aPp()}}
B.aPp.prototype={
bfK(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.iy(x,new B.cnr(this),null,null,y.n)},
a_T(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$a_T=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.fT(t,A.w(t).i("fT<1>")).a07(s.d,!1,B.eaB())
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
return A.d(u.cX(0),$async$OW)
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
x=(x==null?null:x.a)!==C.ze}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jz(0)
break
case 2:w.cX(0)
break}}}
B.aZF.prototype={}
B.a8h.prototype={
brU(){var x=this
x.CW=$.JU().gaAM().a07(new B.bqn(x),!1,new B.bqo(x))
x.cx=$.JU().gaIy().hg(new B.bqp(x))
x.cy=$.JU().gaJF().hg(new B.bqq(x))},
bge(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.av(0)
w=x.cx
if(w!=null)w.av(0)
w=x.cy
if(w!=null)w.av(0)
x.cy=x.cx=x.CW=null
w=x.a
x.su(0,w.bBp(!1,w.r===C.jV?C.jV:C.adO))
return!0},
jz(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jz=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.t(A.zi(C.zd,A.zh(null,null,C.zd.geI(0))))
if(s.a.e){x=1
break}r=C.CJ
q=new B.bJR(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.brU()
x=7
return A.d($.JU().lH(0,q),$async$jz)
case 7:p=f
if(!s.db)s.su(0,s.a.bBL(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.aa(l)
if(m instanceof A.uD){o=m
if(!s.db)s.su(0,s.a.bBN(C.CJ,o,!0,!1,C.aY,C.jV,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jz,w)},
cX(d){var x=0,w=A.n(y.H),v=this
var $async$cX=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.bge()?2:3
break
case 2:x=4
return A.d($.JU().cX(0),$async$cX)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cX,w)},
um(){var x=0,w=A.n(y.H),v,u=this,t
var $async$um=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.af(A.zi(C.a3S,A.zh(null,null,C.a3S.geI(0))))
if(u.db)A.af(A.zi(C.zd,A.zh(null,null,C.zd.geI(0))))
if(!t.e){x=1
break}if(t.r===C.jV){x=1
break}x=3
return A.d($.JU().um(),$async$um)
case 3:case 1:return A.l(v,w)}})
return A.m($async$um,w)},
q(){var x=0,w=A.n(y.H),v,u=this
var $async$q=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aN(0)
u.fN()
x=3
return A.d($.JU().q(),$async$q)
case 3:case 1:return A.l(v,w)}})
return A.m($async$q,w)}}
B.zj.prototype={
Ow(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.zj(w,v,f,u,t,s,r,k==null?x.w:k)},
bBp(d,e){var x=null
return this.Ow(x,x,x,x,d,x,e,x)},
bBL(d,e,f,g,h,i){return this.Ow(d,e,null,f,g,h,i,null)},
bBN(d,e,f,g,h,i,j){return this.Ow(null,d,e,f,g,h,i,j)},
bB8(d){var x=null
return this.Ow(x,x,x,x,x,x,x,d)},
bB2(d){var x=null
return this.Ow(x,x,x,x,x,x,d,x)}}
B.aE8.prototype={
t(d){var x=null,w=A.a([D.bOk],y.p)
w.push(A.f(C.kz.geI(0),x,x,x,x,C.acu,x,x))
return A.hS(A.bY(A.x(w,C.r,x,C.h,C.I),x,x),C.at,!0)}}
B.bJR.prototype={
a1L(){var x,w,v=this,u=A.J(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("am<1,u>")
x=A.W(new A.am(x,new B.bJS(),w),w.i("aT.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:C})","E<~>(nm)","a_8(N,uD,e?)","cy(N,zj,e?)","e(N,zj,e?)","~(P,cf)"])
B.d3S.prototype={
$1(d){return new L.Hj(M.zB,d,this.a)},
$S:1471}
B.d3P.prototype={
$1(d){return this.a.$0()},
$S:164}
B.d3Q.prototype={
$1(d){return this.a.$0()},
$S:164}
B.d3R.prototype={
$1(d){return this.a.$0()},
$S:164}
B.bcq.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:132}
B.cnU.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.av(0)
x.w=A.dl(C.eo,new B.cnT(x))},
$S:0}
B.cnT.prototype={
$0(){return this.a.Ex(!0)},
$S:0}
B.cnQ.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.cnS.prototype={
$1(d){var x=this.a
return x.m(new B.cnR(x,d))},
$S:8}
B.cnR.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.cuP.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.cuQ.prototype={
$1(d){if(d===1)this.a.SN()},
$S:8}
B.c3f.prototype={
$0(){return A.i2(this.a,!1)},
$S:0}
B.bQR.prototype={
$1(d){var x=this.a
if(x.c!=null)x.m(new B.bQQ())},
$S:61}
B.bQQ.prototype={
$0(){},
$S:0}
B.bQP.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.a9(w,0,!1).cq(v)
u.z=v>3e7?x:C.mz}},
$S:0}
B.cGb.prototype={
$3(d,e,f){return D.ctJ},
$S:z+3}
B.cGa.prototype={
$2(d,e){var x=null,w=this.a.gMy().x
w===$&&A.b()
return A.bO(x,A.v(x,x,C.m,C.on,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:255}
B.cGc.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jV)return C.ac
x=t===C.adP
t=x?C.ea:C.f8
w=A.X(999)
v=x?"Ligada":"Desligada"
return new A.I(G.Pq,A.bk(u,!0,u,A.fO(!1,u,!0,A.v(u,A.z(A.a([D.aD4,A.v(u,A.f(v,u,u,u,u,A.aG(u,u,x?C.ec:C.cg,u,u,u,u,u,u,u,u,12,u,u,C.B,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.m,u,u,new A.L(t,u,u,w,u,u,C.x),u,u,u,C.ep,u,u,u)],y.p),C.r,u,C.h,C.i,0,u),C.m,u,C.iF,H.vd,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbNB(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a9,u),u)},
$S:z+4}
B.cnr.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.arE}x=e.c
if(x!=null){w=new B.aE8(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jm(new B.cnq(this.a,e))},
$S:z+5}
B.cnq.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.bfK(u,e)
v.a.toString
x=u.f
v=A.ap(1/0,e.a,e.b)
u=A.ap(1/0,e.c,e.d)
w=A.rq(A.I2(A.rD(C.E,A.aA($.JU().aAR(),x.b,x.a),C.m,C.ba),new A.ak(v,u)),C.y,null)
return w},
$S:121}
B.bqn.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.D(0,d)},
$S:1472}
B.bqo.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.ps(d)},
$S:81}
B.bqp.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bB2(d))},
$S:1473}
B.bqq.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bB8(d))},
$S:79}
B.bJS.prototype={
$1(d){return d.c},
$S:1474};(function aliases(){var x=B.ap8.prototype
x.aW0=x.q})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.aj9.prototype,"gEw",0,0,null,["$1$announce","$0"],["Ex","kF"],1,0,0)
w(B.ajT.prototype,"gEw","kF",0)
w(B.afb.prototype,"gEw","kF",0)
v(B.akQ.prototype,"gbhb","F9",2)
u(B,"eaB","dSO",6)
var t
w(t=B.a8h.prototype,"gbNB","um",0)
w(t,"geQ","q",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.P,[B.aBa,B.WE,B.zj,B.bJR])
v(A.bs,[B.d3S,B.d3P,B.d3Q,B.d3R,B.bcq,B.cnS,B.cuQ,B.bQR,B.cGb,B.cGc,B.cnr,B.bqn,B.bqo,B.bqp,B.bqq,B.bJS])
u(B.Lq,A.ex)
v(A.K,[B.aj8,B.ajS,B.XG,B.a8e])
v(A.a1,[B.aZH,B.aZN,B.aZR,B.aZF])
u(B.aj9,B.aZH)
v(A.bM,[B.cnU,B.cnT,B.cnQ,B.cnR,B.cuP,B.c3f,B.bQQ,B.bQP])
u(B.ajT,B.aZN)
v(A.F,[B.ah6,B.ai7,B.alO,B.anF,B.anl,B.aMb,B.a_8,B.aE8])
u(B.afa,A.dG)
u(B.aZl,A.dA)
u(B.afb,B.aZl)
u(B.ap8,B.aZR)
u(B.akQ,B.ap8)
v(A.cj,[B.cGa,B.cnq])
u(B.aKD,A.ua)
u(B.auO,A.ff)
u(B.aPp,B.aZF)
u(B.a8h,A.cM)
x(B.aZl,A.eK)
x(B.aZH,A.eK)
x(B.aZN,A.eK)
x(B.aZR,A.eK)
w(B.ap8,A.i0)
x(B.aZF,A.eK)})()
A.bt(b.typeUniverse,JSON.parse('{"aj8":{"K":[],"e":[],"h":[]},"ajS":{"K":[],"e":[],"h":[]},"afa":{"K":[],"e":[],"h":[]},"Lq":{"K":[],"e":[],"h":[]},"aj9":{"a1":["aj8"],"eK":[]},"ajT":{"a1":["ajS"],"eK":[]},"ah6":{"F":[],"e":[],"h":[]},"ai7":{"F":[],"e":[],"h":[]},"alO":{"F":[],"e":[],"h":[]},"anF":{"F":[],"e":[],"h":[]},"anl":{"F":[],"e":[],"h":[]},"aMb":{"F":[],"e":[],"h":[]},"afb":{"a1":["afa"],"eK":[]},"XG":{"K":[],"e":[],"h":[]},"a_8":{"F":[],"e":[],"h":[]},"akQ":{"a1":["XG"],"eK":[]},"aKD":{"b1":[]},"a8e":{"K":[],"e":[],"h":[]},"aPp":{"a1":["a8e"],"eK":[]},"a8h":{"cM":["zj"],"b1":[]},"aE8":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cI"),r:x("E<~>"),k:x("p<lc>"),x:x("p<e6>"),G:x("p<WE>"),v:x("p<h2>"),S:x("p<+at,partner(a9,c)>"),I:x("p<+arrived,event,number,people(u,c,c?,u?)>"),s:x("p<c>"),p:x("p<e>"),j:x("q<@>"),f:x("a2<@,@>"),w:x("dw"),Y:x("WE"),N:x("c"),n:x("iy<zj>"),J:x("l5<nm>"),q:x("dh"),z:x("@"),t:x("q<WE>?"),g:x("q<@>?"),X:x("P?"),u:x("aBa?"),E:x("ty?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.agP=new A.lC("D\xe1 entrada em",null)
D.cby=new A.R(!0,C.u,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cif=new A.A("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.cby,C.a5,null,null,null,null,null,null)
D.bOR=new A.I(C.js,D.cif,null)
D.amk=new A.ej(C.E,null,null,D.bOR,null)
D.arD=new A.mc(C.cg,!0,D.amk,null)
D.arE=new A.mc(C.at,!0,null,null)
D.atd=new B.auO(0,0,"noDuplicates")
D.ate=new B.auO(1,1,"normal")
D.w8=new A.kl(0.5,0.5,null,null,C.bf,null)
D.coU=new A.A("Lanterna",null,C.c2,null,null,null,null,null,null,null)
D.aD4=new A.b7(1,C.ad,D.coU,null)
D.aGL=new A.b0(C.lw,22,C.z,null,null,null)
D.aLK=new A.e6("O meu QR",0,!1,!1)
D.Sj=new A.e6("Scannear",0,!1,!1)
D.biu=x([D.aLK,D.Sj],y.x)
D.cvz=new B.ai7("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bUO=new B.XG(420,!0,null,null)
D.biO=x([D.cvz,C.R,D.bUO],y.p)
D.bvA=x([C.v5],y.k)
D.cz5=x([],y.k)
D.bCP=x([],y.G)
D.aLL=new A.e6("Cobrar",0,!1,!1)
D.bH4=x([D.Sj,D.aLL],y.x)
D.bNc=new A.M(16,2)
D.aFx=new A.b8(57911,"MaterialIcons",null,!1)
D.aFV=new A.b0(D.aFx,null,C.u,null,null,null)
D.bOk=new A.I(C.Po,D.aFV,null)
D.ckX=new A.A("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.c2,null,null,null,null,null,null,null)
D.bOI=new A.I(C.rv,D.ckX,null)
D.cpT=new A.A("Sem marca\xe7\xf5es para hoje.",null,C.c2,null,null,null,null,null,null,null)
D.bPk=new A.I(C.bP,D.cpT,null)
D.cin=new A.A("Entrada",null,C.fO,null,null,null,null,null,null,null)
D.bPu=new A.I(F.PU,D.cin,null)
D.cuA=new B.aKD(null)
D.asK=new A.u9(D.cuA,null,C.aY,null,null)
D.bUe=new A.et(0,0,0,0,null,null,D.asK,null)
D.bVQ=new A.S("Bilhete",!1)
D.bWl=new A.S("Organizas",!1)
D.bX8=new A.S("Por entrar",!1)
D.bXB=new A.S("Sem bilhete pago",!1)
D.cgp=new A.A("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c3X=new A.bL(D.cgp,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.y,null)
D.c8Y=new A.R(!0,C.z,null,null,null,null,20,C.B,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ccv=new A.R(!0,C.a1,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.cr,null,null)
D.cf7=new A.A("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.c2,C.a5,null,null,null,null,null,null)
D.cnt=new A.A("Sem liga\xe7\xe3o",null,C.G,null,null,null,null,null,null,null)
D.cnV=new A.A("\xc0 procura de um QR\u2026",null,C.hx,null,null,null,null,null,null,null)
D.cpA=new A.A("Um QR para todos os eventos",null,C.G,null,null,null,null,null,null,null)
D.ctw=new B.afa(null)
D.ctJ=new B.a_8(null)
D.cvA=new B.ai7("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cwL=new B.aj8(null)
D.cx_=new B.ajS(null)
D.cyk=new B.anl("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["RzweNQQ66VaA+dASGJAX3XfVDGc="]=a.current})($__dart_deferred_initializers__);