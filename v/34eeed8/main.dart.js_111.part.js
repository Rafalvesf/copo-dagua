((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
eb7(d){var x,w,v=A.aW("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fe(C.f.C(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aT1(w,x)},
d2P(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$d2P=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&A.b()
x=7
return A.d(p.hL("partner_today",y.z),$async$d2P)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.ab(o==null?C.al:o)
while(o.p()){q=o.gB(o)
if(p.b(q)){n=J.i(q,"event")
n=A.o(n==null?"Evento":n)
m=A.y(J.i(q,"booking_number"))
l=A.az(J.i(q,"people"))
l=l==null?null:C.j.H(l)
k=A.az(J.i(q,"arrived"))
k=k==null?null:C.j.H(k)
if(k==null)k=0
J.b4(r,new A.aTy([k,n,m,l]))}}p=A.az(J.i(s,"charged_cents"))
p=p==null?null:C.j.H(p)
if(p==null)p=0
o=A.az(J.i(s,"charged_count"))
o=o==null?null:C.j.H(o)
if(o==null)o=0
v=new B.aBf(r,p,o)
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
return A.m($async$d2P,w)},
aBf:function aBf(d,e,f){this.a=d
this.b=e
this.c=f},
dT3(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d),i=j.h(d,"ticket"),h=A.o(j.h(d,"event_id")),g=j.h(d,"event")
g=A.o(g==null?"Evento":g)
x=j.h(d,"date")
x=A.co(A.o(x==null?"":x))
w=A.y(j.h(d,"location"))
v=J.q(j.h(d,"role"),"organizer")
u=J.q(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.y(J.i(i,"status")):k
if(s){s=A.az(J.i(i,"quantity"))
s=s==null?k:C.j.H(s)
if(s==null)s=1}else s=1
q=A.az(j.h(d,"table"))
q=q==null?k:C.j.H(q)
p=j.h(d,"checked_in_at")
p=A.co(A.o(p==null?"":p))
p=p==null?k:p.c6()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.ab(j==null?C.al:j)
while(j.p()){n=j.gB(j)
if(t.b(n)&&A.co(A.o(J.i(n,"at")))!=null){m=J.a7(n)
l=m.h(n,"partner")
l=A.o(l==null?"Parceiro":l)
o.push(new A.aSO(A.dm(A.o(m.h(n,"at"))).c6(),l))}}return new B.WD(h,g,x,w,v,u,r,s,q,p,o)},
d2N(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$d2N=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&A.b()
x=7
return A.d(p.hL("my_entries",y.z),$async$d2N)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ab(s),o=y.f;p.p();){q=p.gB(p)
if(o.b(q))J.b4(r,B.dT3(q))}v=r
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
return A.m($async$d2N,w)},
eal(d){var x,w,v="public",u=$.O().b
u===$&&A.b()
x=u.gbh().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.d42(w)
u=u.ch
u===$&&A.b()
return u.Ol(0,"entries-"+w,C.zP).Qk(new B.d4_(d),C.IN,x.$1("user_id"),v,"event_checkins").Qk(new B.d40(d),C.IN,x.$1("user_id"),v,"booking_arrivals").Qk(new B.d41(d),C.IO,x.$1("buyer_id"),v,"event_tickets").S9(0)},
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
d42:function d42(d){this.a=d},
d4_:function d4_(d){this.a=d},
d40:function d40(d){this.a=d},
d41:function d41(d){this.a=d},
dPr(){return new B.Lp(null)},
dAU(d){return C.f.aI(C.k.k(A.f4(d)),2,"0")+":"+C.f.aI(C.k.k(A.f0(d)),2,"0")},
Lp:function Lp(d){this.a=d},
bcy:function bcy(){},
ajc:function ajc(d){this.a=d},
ajd:function ajd(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
co4:function co4(d){this.a=d},
co3:function co3(d){this.a=d},
co0:function co0(d,e){this.a=d
this.b=e},
co2:function co2(d){this.a=d},
co1:function co1(d,e){this.a=d
this.b=e},
ajV:function ajV(d){this.a=d},
ajW:function ajW(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cuU:function cuU(d,e){this.a=d
this.b=e},
cuV:function cuV(d){this.a=d},
ah7:function ah7(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
c3n:function c3n(d){this.a=d},
aib:function aib(d,e){this.c=d
this.a=e},
alR:function alR(d,e){this.c=d
this.a=e},
anK:function anK(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
anp:function anp(d,e,f){this.c=d
this.d=e
this.a=f},
aMg:function aMg(d,e){this.c=d
this.a=e},
afb:function afb(d){this.a=d},
afc:function afc(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bQZ:function bQZ(d){this.a=d},
bQY:function bQY(){},
bQX:function bQX(d,e){this.a=d
this.b=e},
aZu:function aZu(){},
aZQ:function aZQ(){},
aZW:function aZW(){},
XG:function XG(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
akT:function akT(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.en$=e
_.bD$=f
_.c=_.a=null},
cGk:function cGk(){},
cGj:function cGj(d,e){this.a=d
this.b=e},
cGl:function cGl(d){this.a=d},
a_8:function a_8(d){this.a=d},
aKG:function aKG(d){this.a=d},
b__:function b__(){},
apd:function apd(){},
auT:function auT(d,e,f){this.c=d
this.a=e
this.b=f},
dSU(d,e){},
a8f:function a8f(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aPu:function aPu(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cnD:function cnD(d){this.a=d},
cnC:function cnC(d,e){this.a=d
this.b=e},
aZO:function aZO(){},
dSR(d,e){var x=null,w=d===D.atm?250:0
return new B.a8i(d,w,e,new A.l5(x,x,y.J),new B.zk(x,C.CN,x,!1,!1,C.aX,C.jY,1),$.ae())},
a8i:function a8i(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.X$=0
_.a_$=i
_.aG$=_.ba$=0},
bqw:function bqw(d){this.a=d},
bqx:function bqx(d){this.a=d},
bqy:function bqy(d){this.a=d},
bqz:function bqz(d){this.a=d},
zk:function zk(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aEd:function aEd(d){this.a=d},
bJZ:function bJZ(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bK_:function bK_(){}},D,E,F,G,H,I,K,L,M,N,O,P
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[13],B)
D=c[311]
E=c[94]
F=c[318]
G=c[302]
H=c[317]
I=c[313]
K=c[314]
L=c[137]
M=c[262]
N=c[315]
O=c[312]
P=c[316]
B.aBf.prototype={}
B.WD.prototype={}
B.Lp.prototype={
b8(d,e){var x=y.E
return e.E(A.cI($.bc(),new B.bcy(),y.D,x),x)===C.dH?D.cxr:D.cxc}}
B.ajc.prototype={
P(){return new B.ajd()}}
B.ajd.prototype={
ac(){var x=this
x.an()
$.aD.b3$.push(x)
x.kF()
x.r=B.eal(new B.co4(x))},
q(){var x,w,v=this
$.aD.iH(v)
x=v.w
if(x!=null)x.aw(0)
x=v.r
if(x!=null){w=$.O().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yZ(x)}v.a7()},
nw(d){if(d===C.f4)this.kF()},
Ez(d){return this.beR(d)},
kF(){return this.Ez(!1)},
beR(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$Ez=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.J(y.N,y.Y)
o=u.e
o=J.ab(o==null?D.bD4:o)
while(o.p()){t=o.gB(o)
p.j(0,t.a,t)}x=3
return A.d(B.d2N(),$async$Ez)
case 3:s=f
if(u.c==null){x=1
break}u.m(new B.co0(u,s))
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
return A.m($async$Ez,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gEy(),n=q.d,m=n?1:0
if(n)n=D.bj2
else{n=y.p
x=A.a([D.ctX,C.jO,D.agT,C.au],n)
w=p==null
if(w&&!q.f)x.push(O.abg)
else if(w)x.push(new B.alR(o,null))
else if(J.dq(p))x.push(D.bP_)
else{w=A.a([],n)
for(v=A.cp(p,0,y.Y),u=J.ab(v.a),t=v.b,v=new A.aS(u,t,A.w(v).i("aS<1>"));v.p();){s=v.c
s=s>=0?new A.S(t+s,u.gB(u)):A.af(A.bp())
r=A.a([],n)
if(s.a>0)r.push(D.w8)
r.push(new B.aMg(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.ah7(o,D.biJ,m,new B.co2(q),n,null)}}
B.ajV.prototype={
P(){return new B.ajW()}}
B.ajW.prototype={
ac(){this.an()
$.aD.b3$.push(this)
this.kF()},
q(){$.aD.iH(this)
this.a7()},
nw(d){if(d===C.f4)this.kF()},
kF(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kF=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.d2P(),$async$kF)
case 3:t=e
if(u.c==null){x=1
break}u.m(new B.cuU(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kF,w)},
SS(){var x=0,w=A.n(y.H),v=this,u
var $async$SS=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ac(u).ag("/cobrar",null,y.X),$async$SS)
case 2:if(v.c!=null)v.kF()
return A.l(null,w)}})
return A.m($async$SS,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gEy(),k=y.p,j=A.a([D.cw1,C.R,new B.XG(290,!1,l,n),C.jO,I.Me,C.au],k),i=m==null
if(i&&!o.e)j.push(K.abd)
else if(i)j.push(new B.alR(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bPC)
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
t=p}C.e.n(i,A.a([D.w8,new B.anK(s,r,t,q>0,n,n)],k))}i.push(D.w8)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.anK("Cobrado hoje",k,n,!1,E.d28(m.b),n))
i.push(D.w8)
C.e.n(j,i)}return new B.ah7(l,D.bHl,0,new B.cuV(o),j,n)}}
B.ah7.prototype={
t(d){var x=this,w=null,v=A.aK(d,C.aI,y.w).w
return A.cx(w,C.bt,A.bM(!0,A.CJ(A.d6(A.a([new A.I(C.iT,new A.d0(C.b7,w,w,A.j_(C.fY,!1,new B.c3n(d),"Voltar"),w),w),D.bPM,C.ag,A.nH(!1,32,20,x.f,x.e,x.d),C.bd,new A.I(C.bu,A.x(x.r,C.C,C.h,C.i),w)],y.p),w,new A.Z(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a4,!1),!0,w)}}
B.aib.prototype={
t(d){var x=null
return A.f(this.c,x,x,x,x,C.G,x,x)}}
B.alR.prototype={
t(d){var x=null
return new A.I(C.rx,A.x(A.a([D.cfv,new A.aq(A.d2(C.uy,x,x,this.c,x,x),x)],y.p),C.r,C.h,C.i),x)}}
B.anK.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.f(x.c,w,w,w,w,C.Q,w,w)],v),t=x.d
if(t.length!==0)u.push(A.f(t,w,w,w,w,C.G,w,w))
v=A.a([A.T(A.x(u,C.A,C.h,C.i),1),C.af],v)
u=x.e
if(u!=null){t=x.f?$.aL:C.z
v.push(A.v(w,A.f(u,w,w,w,w,C.nI,w,w),C.m,t,w,w,w,w,w,C.ee,w,w,w))}u=x.r
if(u!=null)v.push(A.f(u,w,w,w,w,C.Q,w,w))
return new A.I(C.c_,A.z(v,C.r,C.h,C.i,0,w),w)}}
B.anp.prototype={
t(d){var x=null,w=this.d?$.aL:C.z
return A.v(x,A.f(this.c,x,x,x,x,C.nI,x,x),C.m,w,x,x,x,x,x,C.ee,x,x,x)}}
B.aMg.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.bY[A.d5(l)-1])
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
if(k!=null)s=new A.S("Entrou \xe0s "+B.dAU(k),!0)
else if(t!=null){k=new A.S("Chegou \xe0s "+B.dAU(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bXT
else if(x)k=D.bWD
else k=m.f?D.bW7:D.bXq
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.v(C.E,j?D.aGZ:A.x(A.a([A.f(""+A.at(l),n,n,n,n,D.c9i,n,n),C.an,A.f(C.aJ[A.ag(l)-1].toUpperCase(),n,n,n,n,C.qu,n,n)],y.p),C.r,C.h,C.I),C.m,C.ab,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.f(m.b,n,n,n,n,C.Q,n,n)],x)
if(u.length!==0)w.push(new A.I(N.Eh,A.f(u,n,n,n,n,C.G,n,n),n))
return new A.I(C.bU,A.z(A.a([k,C.dE,A.T(A.x(w,C.A,C.h,C.i),1),C.af,new B.anp(o,q,n)],x),C.r,C.h,C.i,0,n),n)}}
B.afb.prototype={
P(){return new B.afc(new A.a9(Date.now(),0,!1),C.mz)}}
B.afc.prototype={
ac(){var x=this
x.an()
$.aD.b3$.push(x)
x.kF()
x.as=A.qQ(C.hK,new B.bQZ(x))},
q(){var x,w=this
$.aD.iH(w)
x=w.Q
if(x!=null)x.aw(0)
x=w.as
if(x!=null)x.aw(0)
w.a7()},
nw(d){var x
if(d===C.f4)this.kF()
else if(d===C.nY){x=this.Q
if(x!=null)x.aw(0)}},
kF(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kF=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aw(0)
x=3
return A.d(A.b10(),$async$kF)
case 3:t=e
if(u.c==null){x=1
break}u.m(new B.bQX(u,t))
s=t==null?null:t.b
if(s==null)s=C.lf
u.Q=A.dk(s,u.gEy())
case 1:return A.l(v,w)}})
return A.m($async$kF,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gN().E($.bc(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.C(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.C(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.ca(new A.a9(Date.now(),0,!1)).a
v=x<0?0:C.j.el(C.k.aO(x,1000)/1000)
u=C.j.a8(C.k.aO(x,1000)/C.k.aO(q.z.a,1000),0,1)
t=C.j.a8(A.aK(d,C.dS,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.z(A.a([new A.cm(x,52,s,!1,!0,p),C.a3,A.T(A.x(A.a([A.f(w,1,C.O,p,p,C.c0,p,p),D.cq_],r),C.A,C.h,C.i),1)],r),C.r,C.h,C.i,0,p)
m=!m
if(m)x=A.aCq(C.u,A.jz("/q/"+n.a),C.tU,C.tV,C.a4,"C\xf3digo QR da conta",t)
else x=q.x?A.zP(0,t,0,t):A.bY(A.x(A.a([C.aH9,C.au,D.cnR,new A.aq(A.d2(C.uy,p,p,q.gEy(),p,p),p)],r),C.r,C.h,C.I),p,p)
x=A.a([s,C.bd,A.bY(A.aB(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.bs,A.v(C.b7,A.awC(C.E,A.v(p,p,C.m,C.op,p,p,p,p,p,p,p,p,p),u),C.m,C.bf,p,p,p,4,p,p,p,p,p),C.N,A.z(A.a([A.T(A.f("Novo c\xf3digo em "+v+" s",p,p,p,p,D.ccT,p,p),1),D.cyM],r),C.r,C.h,C.i,0,p)],r))
return A.x(x,C.C,C.h,C.i)}}
B.aZu.prototype={}
B.aZQ.prototype={}
B.aZW.prototype={}
B.XG.prototype={
P(){return new B.akT(B.dSR(D.atl,D.bvP),null,null)}}
B.akT.prototype={
gMB(){var x,w=this,v=w.e
if(v===$){x=A.cj(null,P.Ph,null,null,w)
w.e!==$&&A.b_()
w.e=x
v=x}return v},
ac(){this.an()
$.aD.b3$.push(this)},
c0(){var x,w,v=this
v.dO()
x=v.c
x.toString
if(A.aK(x,null,y.w).w.ax)v.gMB().cW(0)
else{x=v.gMB()
w=x.r
if(!(w!=null&&w.a!=null))x.aHX(0,!0)}},
nw(d){if(this.f)return
if(d===C.f4)this.d.jz(0)
else if(d===C.nY)this.d.cW(0)},
q(){var x=this
$.aD.iH(x)
x.gMB().q()
x.d.q()
x.aW2()},
Fc(d){return this.bhc(d)},
bhc(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$Fc=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.eb7(t)
if(p==null){s=u.c.S(y.q).f
s.a_O()
s.a2(D.c4h)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cW(0),$async$Fc)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ac(r).ag(m,null,y.X),$async$Fc)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jz(0),$async$Fc)
case 5:case 1:return A.l(v,w)}})
return A.m($async$Fc,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.W(16),s=x.d,r=y.p,q=A.bY(A.aB(A.bn(C.ak,A.a([D.bUw,A.eR(x.gMB(),new B.cGj(x,u),w)],r),C.y,C.as,w),u,u),w,w),p=A.W(999)
r=A.a([A.fe(t,A.aB(A.bn(C.ak,A.a([C.jp,new B.a8f(s,x.gbhb(),new B.cGk(),w),q,A.bR(16,A.bY(A.v(w,D.coi,C.m,w,w,new A.L(C.u,w,A.aX(C.bf,C.K,1),p,w,w,C.x),w,w,w,C.ee,w,w,w),w,w),w,w,0,0,w,w)],r),C.y,C.dk,w),v,w))],r)
if(x.a.d)r.push(new A.ix(s,new B.cGl(x),w,w,y.n))
return A.x(r,C.C,C.h,C.i)}}
B.a_8.prototype={
t(d){return D.arK}}
B.aKG.prototype={
b_(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aE(),m=A.be()
m.r=C.u.gu(0)
m.b=C.bN
m.c=4
m.d=C.jQ
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cM(n,C.aS,o,o,A.a([],v))
u.av(new A.eZ(2,44))
u.av(new A.cW(2,16))
u.Bs(D.bNu,C.lQ)
u.av(new A.cW(44,2))
d.dF(u,m)
u=new A.cM(n,C.aS,o,o,A.a([],v))
t=x-44
u.av(new A.eZ(t,2))
s=x-16
u.av(new A.cW(s,2))
r=x-2
u.Bs(new A.M(r,16),C.lQ)
u.av(new A.cW(r,44))
d.dF(u,m)
u=new A.cM(n,C.aS,o,o,A.a([],v))
q=w-44
u.av(new A.eZ(r,q))
p=w-16
u.av(new A.cW(r,p))
r=w-2
u.Bs(new A.M(s,r),C.lQ)
u.av(new A.cW(t,r))
d.dF(u,m)
v=new A.cM(n,C.aS,o,o,A.a([],v))
v.av(new A.eZ(44,r))
v.av(new A.cW(16,r))
v.Bs(new A.M(2,p),C.lQ)
v.av(new A.cW(2,q))
d.dF(v,m)},
e5(d){return!1}}
B.b__.prototype={}
B.apd.prototype={
q(){var x=this,w=x.bD$
if(w!=null)w.a0(0,x.gh_())
x.bD$=null
x.a7()},
bU(){this.cq()
this.cD()
this.h0()}}
B.auT.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a8f.prototype={
P(){return new B.aPu()}}
B.aPu.prototype={
bfL(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.ix(x,new B.cnD(this),null,null,y.n)},
a_Z(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$a_Z=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.fS(t,A.w(t).i("fS<1>")).a0d(s.d,!1,B.eaG())
x=2
return A.d(u.jz(0),$async$a_Z)
case 2:return A.l(null,w)}})
return A.m($async$a_Z,w)},
P0(){var x=0,w=A.n(y.H),v=this,u
var $async$P0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aw(0)
x=2
return A.d(y.r.b(u)?u:A.dT(u,y.H),$async$P0)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cW(0),$async$P0)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$P0,w)},
ac(){var x,w=this
w.an()
x=w.a.c
w.d!==$&&A.bJ()
w.d=x
w.a_Z()},
q(){this.a7()
this.P0()},
nw(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.zh}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jz(0)
break
case 2:w.cW(0)
break}}}
B.aZO.prototype={}
B.a8i.prototype={
brY(){var x=this
x.CW=$.JT().gaAN().a0d(new B.bqw(x),!1,new B.bqx(x))
x.cx=$.JT().gaIB().hg(new B.bqy(x))
x.cy=$.JT().gaJI().hg(new B.bqz(x))},
bgf(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aw(0)
w=x.cx
if(w!=null)w.aw(0)
w=x.cy
if(w!=null)w.aw(0)
x.cy=x.cx=x.CW=null
w=x.a
x.su(0,w.bBs(!1,w.r===C.jY?C.jY:C.adT))
return!0},
jz(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jz=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.t(A.zj(C.zg,A.zi(null,null,C.zg.geI(0))))
if(s.a.e){x=1
break}r=C.CN
q=new B.bJZ(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.brY()
x=7
return A.d($.JT().lH(0,q),$async$jz)
case 7:p=f
if(!s.db)s.su(0,s.a.bBO(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.aa(l)
if(m instanceof A.uC){o=m
if(!s.db)s.su(0,s.a.bBQ(C.CN,o,!0,!1,C.aX,C.jY,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jz,w)},
cW(d){var x=0,w=A.n(y.H),v=this
var $async$cW=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.bgf()?2:3
break
case 2:x=4
return A.d($.JT().cW(0),$async$cW)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cW,w)},
um(){var x=0,w=A.n(y.H),v,u=this,t
var $async$um=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.af(A.zj(C.a3T,A.zi(null,null,C.a3T.geI(0))))
if(u.db)A.af(A.zj(C.zg,A.zi(null,null,C.zg.geI(0))))
if(!t.e){x=1
break}if(t.r===C.jY){x=1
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
B.zk.prototype={
OB(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.zk(w,v,f,u,t,s,r,k==null?x.w:k)},
bBs(d,e){var x=null
return this.OB(x,x,x,x,d,x,e,x)},
bBO(d,e,f,g,h,i){return this.OB(d,e,null,f,g,h,i,null)},
bBQ(d,e,f,g,h,i,j){return this.OB(null,d,e,f,g,h,i,j)},
bBb(d){var x=null
return this.OB(x,x,x,x,x,x,x,d)},
bB5(d){var x=null
return this.OB(x,x,x,x,x,x,d,x)}}
B.aEd.prototype={
t(d){var x=null,w=A.a([D.bOC],y.p)
w.push(A.f(C.kx.geI(0),x,x,x,x,C.acw,x,x))
return A.iC(A.bY(A.x(w,C.r,C.h,C.I),x,x),C.at,!0)}}
B.bJZ.prototype={
a1R(){var x,w,v=this,u=A.J(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("am<1,u>")
x=A.X(new A.am(x,new B.bK_(),w),w.i("aT.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:C})","E<~>(nn)","a_8(N,uC,e?)","cz(N,zk,e?)","e(N,zk,e?)","~(P,cd)"])
B.d42.prototype={
$1(d){return new L.Hh(M.zE,d,this.a)},
$S:1469}
B.d4_.prototype={
$1(d){return this.a.$0()},
$S:164}
B.d40.prototype={
$1(d){return this.a.$0()},
$S:164}
B.d41.prototype={
$1(d){return this.a.$0()},
$S:164}
B.bcy.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:129}
B.co4.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aw(0)
x.w=A.dk(C.er,new B.co3(x))},
$S:0}
B.co3.prototype={
$0(){return this.a.Ez(!0)},
$S:0}
B.co0.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.co2.prototype={
$1(d){var x=this.a
return x.m(new B.co1(x,d))},
$S:8}
B.co1.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.cuU.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.cuV.prototype={
$1(d){if(d===1)this.a.SS()},
$S:8}
B.c3n.prototype={
$0(){return A.i2(this.a,!1)},
$S:0}
B.bQZ.prototype={
$1(d){var x=this.a
if(x.c!=null)x.m(new B.bQY())},
$S:58}
B.bQY.prototype={
$0(){},
$S:0}
B.bQX.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.a9(w,0,!1).cm(v)
u.z=v>3e7?x:C.mz}},
$S:0}
B.cGk.prototype={
$3(d,e,f){return D.cu9},
$S:z+3}
B.cGj.prototype={
$2(d,e){var x=null,w=this.a.gMB().x
w===$&&A.b()
return A.bR(x,A.v(x,x,C.m,C.op,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:253}
B.cGl.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jY)return C.ae
x=t===C.adU
t=x?C.e9:C.f8
w=A.W(999)
v=x?"Ligada":"Desligada"
return new A.I(G.Pt,A.bk(u,!0,u,A.fN(!1,u,!0,A.v(u,A.z(A.a([D.aDe,A.v(u,A.f(v,u,u,u,u,A.aG(u,u,x?C.eb:C.cf,u,u,u,u,u,u,u,u,12,u,u,C.B,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.m,u,u,new A.L(t,u,u,w,u,u,C.x),u,u,u,C.ee,u,u,u)],y.p),C.r,C.h,C.i,0,u),C.m,u,C.iK,H.vd,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbNF(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.aa,u),u)},
$S:z+4}
B.cnD.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.arL}x=e.c
if(x!=null){w=new B.aEd(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jn(new B.cnC(this.a,e))},
$S:z+5}
B.cnC.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.bfL(u,e)
v.a.toString
x=u.f
v=A.ap(1/0,e.a,e.b)
u=A.ap(1/0,e.c,e.d)
w=A.rp(A.I0(A.rC(C.E,A.aB($.JT().aAS(),x.b,x.a),C.m,C.ba),new A.ak(v,u)),C.y,null)
return w},
$S:121}
B.bqw.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.D(0,d)},
$S:1470}
B.bqx.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.ps(d)},
$S:80}
B.bqy.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bB5(d))},
$S:1471}
B.bqz.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bBb(d))},
$S:79}
B.bK_.prototype={
$1(d){return d.c},
$S:1472};(function aliases(){var x=B.apd.prototype
x.aW2=x.q})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.ajd.prototype,"gEy",0,0,null,["$1$announce","$0"],["Ez","kF"],1,0,0)
w(B.ajW.prototype,"gEy","kF",0)
w(B.afc.prototype,"gEy","kF",0)
v(B.akT.prototype,"gbhb","Fc",2)
u(B,"eaG","dSU",6)
var t
w(t=B.a8i.prototype,"gbNF","um",0)
w(t,"geR","q",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.P,[B.aBf,B.WD,B.zk,B.bJZ])
v(A.bs,[B.d42,B.d4_,B.d40,B.d41,B.bcy,B.co2,B.cuV,B.bQZ,B.cGk,B.cGl,B.cnD,B.bqw,B.bqx,B.bqy,B.bqz,B.bK_])
u(B.Lp,A.ev)
v(A.K,[B.ajc,B.ajV,B.XG,B.a8f])
v(A.a0,[B.aZQ,B.aZW,B.b__,B.aZO])
u(B.ajd,B.aZQ)
v(A.bN,[B.co4,B.co3,B.co0,B.co1,B.cuU,B.c3n,B.bQY,B.bQX])
u(B.ajW,B.aZW)
v(A.F,[B.ah7,B.aib,B.alR,B.anK,B.anp,B.aMg,B.a_8,B.aEd])
u(B.afb,A.dF)
u(B.aZu,A.dB)
u(B.afc,B.aZu)
u(B.apd,B.b__)
u(B.akT,B.apd)
v(A.ci,[B.cGj,B.cnC])
u(B.aKG,A.u8)
u(B.auT,A.fd)
u(B.aPu,B.aZO)
u(B.a8i,A.cT)
x(B.aZu,A.eI)
x(B.aZQ,A.eI)
x(B.aZW,A.eI)
x(B.b__,A.eI)
w(B.apd,A.i0)
x(B.aZO,A.eI)})()
A.bt(b.typeUniverse,JSON.parse('{"ajc":{"K":[],"e":[],"h":[]},"ajV":{"K":[],"e":[],"h":[]},"afb":{"K":[],"e":[],"h":[]},"Lp":{"K":[],"e":[],"h":[]},"ajd":{"a0":["ajc"],"eI":[]},"ajW":{"a0":["ajV"],"eI":[]},"ah7":{"F":[],"e":[],"h":[]},"aib":{"F":[],"e":[],"h":[]},"alR":{"F":[],"e":[],"h":[]},"anK":{"F":[],"e":[],"h":[]},"anp":{"F":[],"e":[],"h":[]},"aMg":{"F":[],"e":[],"h":[]},"afc":{"a0":["afb"],"eI":[]},"XG":{"K":[],"e":[],"h":[]},"a_8":{"F":[],"e":[],"h":[]},"akT":{"a0":["XG"],"eI":[]},"aKG":{"b1":[]},"a8f":{"K":[],"e":[],"h":[]},"aPu":{"a0":["a8f"],"eI":[]},"a8i":{"cT":["zk"],"b1":[]},"aEd":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cJ"),r:x("E<~>"),k:x("p<lc>"),x:x("p<e6>"),G:x("p<WD>"),v:x("p<h2>"),S:x("p<+at,partner(a9,c)>"),I:x("p<+arrived,event,number,people(u,c,c?,u?)>"),s:x("p<c>"),p:x("p<e>"),j:x("r<@>"),f:x("a2<@,@>"),w:x("dv"),Y:x("WD"),N:x("c"),n:x("ix<zk>"),J:x("l5<nn>"),q:x("dh"),z:x("@"),t:x("r<WD>?"),g:x("r<@>?"),X:x("P?"),u:x("aBf?"),E:x("tz?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.agT=new A.lD("D\xe1 entrada em",null)
D.cbV=new A.Q(!0,C.u,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ciG=new A.A("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.cbV,C.a5,null,null,null,null,null,null)
D.bP8=new A.I(C.ju,D.ciG,null)
D.amo=new A.ek(C.E,null,null,D.bP8,null)
D.arK=new A.mL(C.cf,!0,D.amo,null)
D.arL=new A.mL(C.at,!0,null,null)
D.atl=new B.auT(0,0,"noDuplicates")
D.atm=new B.auT(1,1,"normal")
D.w8=new A.kn(0.5,0.5,null,null,C.bf,null)
D.cph=new A.A("Lanterna",null,C.c2,null,null,null,null,null,null,null)
D.aDe=new A.b7(1,C.ac,D.cph,null)
D.aGZ=new A.b0(C.lw,22,C.z,null,null,null)
D.aLX=new A.e6("O meu QR",0,!1,!1)
D.Sl=new A.e6("Scannear",0,!1,!1)
D.biJ=x([D.aLX,D.Sl],y.x)
D.cw0=new B.aib("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bV5=new B.XG(420,!0,null,null)
D.bj2=x([D.cw0,C.R,D.bV5],y.p)
D.bvP=x([C.v5],y.k)
D.czy=x([],y.k)
D.bD4=x([],y.G)
D.aLY=new A.e6("Cobrar",0,!1,!1)
D.bHl=x([D.Sl,D.aLY],y.x)
D.bNu=new A.M(16,2)
D.aFH=new A.b8(57911,"MaterialIcons",null,!1)
D.aG6=new A.b0(D.aFH,null,C.u,null,null,null)
D.bOC=new A.I(C.Pr,D.aG6,null)
D.cll=new A.A("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.c2,null,null,null,null,null,null,null)
D.bP_=new A.I(C.rx,D.cll,null)
D.cqi=new A.A("Sem marca\xe7\xf5es para hoje.",null,C.c2,null,null,null,null,null,null,null)
D.bPC=new A.I(C.bU,D.cqi,null)
D.ciO=new A.A("Entrada",null,C.fN,null,null,null,null,null,null,null)
D.bPM=new A.I(F.PY,D.ciO,null)
D.cv0=new B.aKG(null)
D.asS=new A.u7(D.cv0,null,C.aX,null,null)
D.bUw=new A.es(0,0,0,0,null,null,D.asS,null)
D.bW7=new A.S("Bilhete",!1)
D.bWD=new A.S("Organizas",!1)
D.bXq=new A.S("Por entrar",!1)
D.bXT=new A.S("Sem bilhete pago",!1)
D.cgO=new A.A("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c4h=new A.bL(D.cgO,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.y,null)
D.c9i=new A.Q(!0,C.z,null,null,null,null,20,C.B,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ccT=new A.Q(!0,C.a_,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.cq,null,null)
D.cfv=new A.A("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.c2,C.a5,null,null,null,null,null,null)
D.cnR=new A.A("Sem liga\xe7\xe3o",null,C.G,null,null,null,null,null,null,null)
D.coi=new A.A("\xc0 procura de um QR\u2026",null,C.hz,null,null,null,null,null,null,null)
D.cq_=new A.A("Um QR para todos os eventos",null,C.G,null,null,null,null,null,null,null)
D.ctX=new B.afb(null)
D.cu9=new B.a_8(null)
D.cw1=new B.aib("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cxc=new B.ajc(null)
D.cxr=new B.ajV(null)
D.cyM=new B.anp("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["tKTpz21pq9pkTZuuTMQ7aD3PJ7Q="]=a.current})($__dart_deferred_initializers__);