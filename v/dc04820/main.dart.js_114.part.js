((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,B={
dRb(d){var x,w,v=A.aV("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fv(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aNQ(w,x)},
cMO(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cMO=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i0("partner_today",y.z),$async$cMO)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.ai(o==null?C.ai:o)
while(o.q()){q=o.gD(o)
if(p.b(q)){n=J.i(q,"event")
n=A.p(n==null?"Evento":n)
m=A.x(J.i(q,"booking_number"))
l=A.ay(J.i(q,"people"))
l=l==null?null:C.l.G(l)
k=A.ay(J.i(q,"arrived"))
k=k==null?null:C.l.G(k)
if(k==null)k=0
J.bf(r,new A.aOh([k,n,m,l]))}}p=A.ay(J.i(s,"charged_cents"))
p=p==null?null:C.l.G(p)
if(p==null)p=0
o=A.ay(J.i(s,"charged_count"))
o=o==null?null:C.l.G(o)
if(o==null)o=0
v=new B.awD(r,p,o)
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
return A.m($async$cMO,w)},
awD:function awD(d,e,f){this.a=d
this.b=e
this.c=f},
dyO(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
g=A.p(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cQ(A.p(x==null?"":x))
w=A.x(j.h(d,"location"))
v=J.o(j.h(d,"role"),"organizer")
u=J.o(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.x(J.i(i,"status")):k
if(s){s=A.ay(J.i(i,"quantity"))
s=s==null?k:C.l.G(s)
if(s==null)s=1}else s=1
q=A.ay(j.h(d,"table"))
q=q==null?k:C.l.G(q)
p=j.h(d,"checked_in_at")
p=A.cQ(A.p(p==null?"":p))
p=p==null?k:p.cY()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.ai(j==null?C.ai:j)
while(j.q()){n=j.gD(j)
if(t.b(n)&&A.cQ(A.p(J.i(n,"at")))!=null){m=J.a7(n)
l=m.h(n,"partner")
l=A.p(l==null?"Parceiro":l)
o.push(new A.aND(A.da(A.p(m.h(n,"at"))).cY(),l))}}return new B.Un(h,g,x,w,v,u,r,s,q,p,o)},
cMM(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cMM=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i0("my_entries",y.z),$async$cMM)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ai(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bf(r,B.dyO(q))}v=r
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
return A.m($async$cMM,w)},
dQt(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbr().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cNZ(w)
u=u.ch
u===$&&A.b()
return u.MA(0,"entries-"+w,C.yF).Ot(new B.cNW(d),C.Hb,x.$1("user_id"),v,"event_checkins").Ot(new B.cNX(d),C.Hb,x.$1("user_id"),v,"booking_arrivals").Ot(new B.cNY(d),C.Hc,x.$1("buyer_id"),v,"event_tickets").Qh(0)},
Un:function Un(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cNZ:function cNZ(d){this.a=d},
cNW:function cNW(d){this.a=d},
cNX:function cNX(d){this.a=d},
cNY:function cNY(d){this.a=d},
dvm(){return new B.JA(null)},
dhp(d){return C.f.aP(C.j.k(A.hp(d)),2,"0")+":"+C.f.aP(C.j.k(A.hc(d)),2,"0")},
JA:function JA(d){this.a=d},
b6k:function b6k(){},
afE:function afE(d){this.a=d},
afF:function afF(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
ccC:function ccC(d){this.a=d},
ccB:function ccB(d){this.a=d},
ccy:function ccy(d,e){this.a=d
this.b=e},
ccA:function ccA(d){this.a=d},
ccz:function ccz(d,e){this.a=d
this.b=e},
agk:function agk(d){this.a=d},
agl:function agl(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
ciG:function ciG(d,e){this.a=d
this.b=e},
ciH:function ciH(d){this.a=d},
adS:function adS(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bWg:function bWg(d){this.a=d},
aeO:function aeO(d,e){this.c=d
this.a=e},
ai7:function ai7(d,e){this.c=d
this.a=e},
ajO:function ajO(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ajw:function ajw(d,e,f){this.c=d
this.d=e
this.a=f},
aHq:function aHq(d,e){this.c=d
this.a=e},
ac6:function ac6(d){this.a=d},
ac7:function ac7(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bJ0:function bJ0(d){this.a=d},
bJ_:function bJ_(){},
bIZ:function bIZ(d,e){this.a=d
this.b=e},
aU_:function aU_(){},
aUl:function aUl(){},
aUq:function aUq(){},
Vm:function Vm(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ahc:function ahc(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.eb$=e
_.bF$=f
_.c=_.a=null},
ct9:function ct9(){},
ct8:function ct8(d,e){this.a=d
this.b=e},
cta:function cta(d){this.a=d},
XJ:function XJ(d){this.a=d},
aFT:function aFT(d){this.a=d},
aUu:function aUu(){},
al9:function al9(){},
aqs:function aqs(d,e,f){this.c=d
this.a=e
this.b=f},
dyE(d,e){},
a5k:function a5k(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aKr:function aKr(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cca:function cca(d){this.a=d},
cc9:function cc9(d,e){this.a=d
this.b=e},
aUj:function aUj(){},
dyB(d,e){var x=null,w=d===D.ar0?250:0
return new B.a5n(d,w,e,new A.ls(x,x,y.J),new B.xZ(x,C.BB,x,!1,!1,C.aW,C.jy,1),$.ab())},
a5n:function a5n(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.X$=0
_.Z$=i
_.aE$=_.b7$=0},
bjh:function bjh(d){this.a=d},
bji:function bji(d){this.a=d},
bjj:function bjj(d){this.a=d},
bjk:function bjk(d){this.a=d},
xZ:function xZ(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
azz:function azz(d){this.a=d},
bCO:function bCO(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bCP:function bCP(){}},D,G,E,H,I,K,L,M,N
J=c[1]
A=c[0]
C=c[2]
F=c[267]
B=a.updateHolder(c[13],B)
D=c[264]
G=c[82]
E=c[270]
H=c[266]
I=c[119]
K=c[219]
L=c[268]
M=c[265]
N=c[269]
B.awD.prototype={}
B.Un.prototype={}
B.JA.prototype={
ba(d,e){var x=y.E
return e.F(A.cK($.be(),new B.b6k(),y.D,x),x)===C.di?D.cqj:D.cq4}}
B.afE.prototype={
P(){return new B.afF()}}
B.afF.prototype={
ah(){var x=this
x.av()
$.az.b_$.push(x)
x.kk()
x.r=B.dQt(new B.ccC(x))},
m(){var x,w,v=this
$.az.iw(v)
x=v.w
if(x!=null)x.aL(0)
x=v.r
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yg(x)}v.a9()},
ne(d){if(d===C.ex)this.kk()},
Dv(d){return this.b8k(d)},
kk(){return this.Dv(!1)},
b8k(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$Dv=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.F(y.N,y.Y)
o=u.e
o=J.ai(o==null?D.bzR:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cMM(),$async$Dv)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.ccy(u,s))
if(!d||s==null){x=1
break}for(o=J.ai(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga6(t).b:null}if(q!=null){p=u.c.O(y.q).f
o=A.h(q,null,null,null,null,null,null,null)
p.a3(new A.bL(o,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$Dv,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gDu(),n=q.d,m=n?1:0
if(n)n=D.bg8
else{n=y.p
x=A.a([D.cna,C.jn,D.aeG,C.aC],n)
w=p==null
if(w&&!q.f)x.push(M.a9e)
else if(w)x.push(new B.ai7(o,null))
else if(J.dC(p))x.push(D.bLm)
else{w=A.a([],n)
for(v=A.d_(p,0,y.Y),u=J.ai(v.a),t=v.b,v=new A.bb(u,t,A.u(v).i("bb<1>"));v.q();){s=v.c
s=s>=0?new A.T(t+s,u.gD(u)):A.ah(A.bF())
r=A.a([],n)
if(s.a>0)r.push(D.uX)
r.push(new B.aHq(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.adS(o,D.bxP,m,new B.ccA(q),n,null)}}
B.agk.prototype={
P(){return new B.agl()}}
B.agl.prototype={
ah(){this.av()
$.az.b_$.push(this)
this.kk()},
m(){$.az.iw(this)
this.a9()},
ne(d){if(d===C.ex)this.kk()},
kk(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cMO(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.ciG(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
R1(){var x=0,w=A.n(y.H),v=this,u
var $async$R1=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ac(u).ad("/cobrar",null,y.X),$async$R1)
case 2:if(v.c!=null)v.kk()
return A.l(null,w)}})
return A.m($async$R1,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gDu(),k=y.p,j=A.a([D.coZ,C.V,new B.Vm(290,!1,l,n),C.jn,D.aeE,C.aC],k),i=m==null
if(i&&!o.e)j.push(H.a9b)
else if(i)j.push(new B.ai7(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bLO)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u].a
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
t=p}C.e.n(i,A.a([D.uX,new B.ajO(s,r,t,q>0,n,n)],k))}i.push(D.uX)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.ajO("Cobrado hoje",k,n,!1,G.cM9(m.b),n))
i.push(D.uX)
C.e.n(j,i)}return new B.adS(l,D.byp,0,new B.ciH(o),j,n)}}
B.adS.prototype={
t(d){var x=this,w=null,v=A.aP(d,C.b2,y.w).w
return A.cS(w,C.bu,A.bG(!0,A.FU(A.db(A.a([new A.N(C.im,new A.dn(C.bk,w,w,A.kb(C.fp,!1,new B.bWg(d),"Voltar"),w),w),D.bLX,C.ad,A.EI(!1,x.f,x.e,x.d),C.bn,new A.N(C.bE,A.w(x.r,C.E,C.h,C.k),w)],y.p),w,new A.Y(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a0,!1),!0,w)}}
B.aeO.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.K,x,x)}}
B.ai7.prototype={
t(d){var x=null
return new A.N(C.qw,A.w(A.a([D.cag,new A.ao(A.cU(C.tp,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.k),x)}}
B.ajO.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.h(x.c,w,w,w,w,C.a3,w,w)],v),t=x.d
if(t.length!==0)u.push(A.h(t,w,w,w,w,C.K,w,w))
v=A.a([A.Z(A.w(u,C.G,C.h,C.k),1),C.ag],v)
u=x.e
if(u!=null){t=x.f?$.aC:C.y
v.push(A.y(w,A.h(u,w,w,w,w,C.zt,w,w),C.q,t,w,w,w,w,w,C.dT,w,w,w))}u=x.r
if(u!=null)v.push(A.h(u,w,w,w,w,C.a3,w,w))
return new A.N(C.ck,A.H(v,C.u,C.h,C.k,0,w),w)}}
B.ajw.prototype={
t(d){var x=null,w=this.d?$.aC:C.y
return A.y(x,A.h(this.c,x,x,x,x,C.zt,x,x),C.q,w,x,x,x,x,x,C.dT,x,x,x)}}
B.aHq.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.cl[A.e2(l)-1])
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
if(k!=null)s=new A.T("Entrou \xe0s "+B.dhp(k),!0)
else if(t!=null){k=new A.T("Chegou \xe0s "+B.dhp(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bTI
else if(x)k=D.bSv
else k=m.f?D.bS_:D.bTg
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.y(C.H,j?D.aEs:A.w(A.a([A.h(""+A.aw(l),n,n,n,n,D.c4k,n,n),C.aJ,A.h(C.b8[A.ap(l)-1].toUpperCase(),n,n,n,n,F.tm,n,n)],y.p),C.u,C.h,C.I),C.q,C.ak,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.h(m.b,n,n,n,n,C.a3,n,n)],x)
if(u.length!==0)w.push(new A.N(L.NF,A.h(u,n,n,n,n,C.K,n,n),n))
return new A.N(C.eo,A.H(A.a([k,C.d3,A.Z(A.w(w,C.G,C.h,C.k),1),C.ag,new B.ajw(o,q,n)],x),C.u,C.h,C.k,0,n),n)}}
B.ac6.prototype={
P(){return new B.ac7(new A.aa(Date.now(),0,!1),C.lY)}}
B.ac7.prototype={
ah(){var x=this
x.av()
$.az.b_$.push(x)
x.kk()
x.as=A.rv(C.hK,new B.bJ0(x))},
m(){var x,w=this
$.az.iw(w)
x=w.Q
if(x!=null)x.aL(0)
x=w.as
if(x!=null)x.aL(0)
w.a9()},
ne(d){var x
if(d===C.ex)this.kk()
else if(d===C.ng){x=this.Q
if(x!=null)x.aL(0)}},
kk(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aL(0)
x=3
return A.d(A.aWr(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bIZ(u,t))
s=t==null?null:t.b
if(s==null)s=C.kL
u.Q=A.df(s,u.gDu())
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gR().F($.be(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.c9(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.l.eC(C.j.aM(x,1000)/1000)
u=C.l.af(C.j.aM(x,1000)/C.j.aM(q.z.a,1000),0,1)
t=C.l.af(A.aP(d,C.dm,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.H(A.a([new A.ce(x,52,s,!1,!0,p),C.ae,A.Z(A.w(A.a([A.h(w,1,C.P,p,p,C.c6,p,p),D.cjl],r),C.G,C.h,C.k),1)],r),C.u,C.h,C.k,0,p)
m=!m
if(m)x=A.axN(C.t,A.jV("/q/"+n.a),C.yv,C.yw,C.a0,"C\xf3digo QR da conta",t)
else x=q.x?A.BB(0,t,0,t):A.c9(A.w(A.a([C.aED,C.aC,D.chs,new A.ao(A.cU(C.tp,p,p,q.gDu(),p,p),p)],r),C.u,C.h,C.I),p,p)
x=A.a([s,C.bn,A.c9(A.aA(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.by,A.y(C.bk,A.asb(C.H,A.y(p,p,C.q,C.uu,p,p,p,p,p,p,p,p,p),p,u),C.q,C.be,p,p,p,4,p,p,p,p,p),C.M,A.H(A.a([A.Z(A.h("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c7K,p,p),1),D.crC],r),C.u,C.h,C.k,0,p)],r))
return A.w(x,C.E,C.h,C.k)}}
B.aU_.prototype={}
B.aUl.prototype={}
B.aUq.prototype={}
B.Vm.prototype={
P(){return new B.ahc(B.dyB(D.ar_,D.bsW),null,null)}}
B.ahc.prototype={
gKY(){var x,w=this,v=w.e
if(v===$){x=A.cs(null,N.Nr,null,null,w)
w.e!==$&&A.b_()
w.e=x
v=x}return v},
ah(){this.av()
$.az.b_$.push(this)},
bZ(){var x,w,v=this
v.dK()
x=v.c
x.toString
if(A.aP(x,null,y.w).w.ax)v.gKY().cZ(0)
else{x=v.gKY()
w=x.r
if(!(w!=null&&w.a!=null))x.aDq(0,!0)}},
ne(d){if(this.f)return
if(d===C.ex)this.d.jC(0)
else if(d===C.ng)this.d.cZ(0)},
m(){var x=this
$.az.iw(x)
x.gKY().m()
x.d.m()
x.aQH()},
E3(d){return this.bah(d)},
bah(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$E3=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dRb(t)
if(p==null){s=u.c.O(y.q).f
s.Yr()
s.a3(D.c_M)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cZ(0),$async$E3)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ac(r).ad(m,null,y.X),$async$E3)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jC(0),$async$E3)
case 5:case 1:return A.l(v,w)}})
return A.m($async$E3,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a5(16),s=x.d,r=y.p,q=A.c9(A.aA(A.bH(C.ar,A.a([D.bQu,A.eX(x.gKY(),new B.ct8(x,u),w)],r),C.x,C.ay,w),u,u),w,w),p=A.a5(999)
r=A.a([A.iz(t,A.aA(A.bH(C.ar,A.a([C.hc,new B.a5k(s,x.gbag(),new B.ct9(),w),q,A.ca(16,A.c9(A.y(w,D.chQ,C.q,w,w,new A.S(C.t,w,A.b0(C.be,1),p,w,w,C.z),w,w,w,C.dT,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.dg,w),v,w))],r)
if(x.a.d)r.push(new A.jy(s,new B.cta(x),w,w,y.n))
return A.w(r,C.E,C.h,C.k)}}
B.XJ.prototype={
t(d){return D.apD}}
B.aFT.prototype={
aZ(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aD(),m=A.b9()
m.r=C.t.gv(0)
m.b=C.bL
m.c=4
m.d=C.jr
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cI(n,C.aO,o,o,A.a([],v))
u.ao(new A.f9(2,44))
u.ao(new A.cW(2,16))
u.Aw(D.bJW,C.lc)
u.ao(new A.cW(44,2))
d.dF(u,m)
u=new A.cI(n,C.aO,o,o,A.a([],v))
t=x-44
u.ao(new A.f9(t,2))
s=x-16
u.ao(new A.cW(s,2))
r=x-2
u.Aw(new A.M(r,16),C.lc)
u.ao(new A.cW(r,44))
d.dF(u,m)
u=new A.cI(n,C.aO,o,o,A.a([],v))
q=w-44
u.ao(new A.f9(r,q))
p=w-16
u.ao(new A.cW(r,p))
r=w-2
u.Aw(new A.M(s,r),C.lc)
u.ao(new A.cW(t,r))
d.dF(u,m)
v=new A.cI(n,C.aO,o,o,A.a([],v))
v.ao(new A.f9(44,r))
v.ao(new A.cW(16,r))
v.Aw(new A.M(2,p),C.lc)
v.ao(new A.cW(2,q))
d.dF(v,m)},
e2(d){return!1}}
B.aUu.prototype={}
B.al9.prototype={
m(){var x=this,w=x.bF$
if(w!=null)w.a1(0,x.gh3())
x.bF$=null
x.a9()},
bT(){this.cv()
this.cR()
this.h4()}}
B.aqs.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a5k.prototype={
P(){return new B.aKr()}}
B.aKr.prototype={
b98(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.jy(x,new B.cca(this),null,null,y.n)},
YB(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$YB=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hg(t,A.u(t).i("hg<1>")).YP(s.d,!1,B.dQO())
x=2
return A.d(u.jC(0),$async$YB)
case 2:return A.l(null,w)}})
return A.m($async$YB,w)},
Nd(){var x=0,w=A.n(y.H),v=this,u
var $async$Nd=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aL(0)
x=2
return A.d(y.r.b(u)?u:A.e6(u,y.H),$async$Nd)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cZ(0),$async$Nd)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$Nd,w)},
ah(){var x,w=this
w.av()
x=w.a.c
w.d!==$&&A.bC()
w.d=x
w.YB()},
m(){this.a9()
this.Nd()},
ne(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.y5}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jC(0)
break
case 2:w.cZ(0)
break}}}
B.aUj.prototype={}
B.a5n.prototype={
bk0(){var x=this
x.CW=$.I8().gawt().YP(new B.bjh(x),!1,new B.bji(x))
x.cx=$.I8().gaE_().le(new B.bjj(x))
x.cy=$.I8().gaF4().le(new B.bjk(x))},
b9t(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aL(0)
w=x.cx
if(w!=null)w.aL(0)
w=x.cy
if(w!=null)w.aL(0)
x.cy=x.cx=x.CW=null
w=x.a
x.sv(0,w.bsU(!1,w.r===C.jy?C.jy:C.abQ))
return!0},
jC(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jC=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.xY(C.y4,A.xX(null,null,C.y4.geW(0))))
if(s.a.e){x=1
break}r=C.BB
q=new B.bCO(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bk0()
x=7
return A.d($.I8().ln(0,q),$async$jC)
case 7:p=f
if(!s.db)s.sv(0,s.a.btf(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tD){o=m
if(!s.db)s.sv(0,s.a.bth(C.BB,o,!0,!1,C.aW,C.jy,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jC,w)},
cZ(d){var x=0,w=A.n(y.H),v=this
var $async$cZ=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b9t()?2:3
break
case 2:x=4
return A.d($.I8().cZ(0),$async$cZ)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cZ,w)},
tO(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tO=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ah(A.xY(C.a1O,A.xX(null,null,C.a1O.geW(0))))
if(u.db)A.ah(A.xY(C.y4,A.xX(null,null,C.y4.geW(0))))
if(!t.e){x=1
break}if(t.r===C.jy){x=1
break}x=3
return A.d($.I8().tO(),$async$tO)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tO,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.hg()
x=3
return A.d($.I8().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.xZ.prototype={
MQ(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.xZ(w,v,f,u,t,s,r,k==null?x.w:k)},
bsU(d,e){var x=null
return this.MQ(x,x,x,x,d,x,e,x)},
btf(d,e,f,g,h,i){return this.MQ(d,e,null,f,g,h,i,null)},
bth(d,e,f,g,h,i,j){return this.MQ(null,d,e,f,g,h,i,j)},
bsE(d){var x=null
return this.MQ(x,x,x,x,x,x,x,d)},
bsy(d){var x=null
return this.MQ(x,x,x,x,x,x,d,x)}}
B.azz.prototype={
t(d){var x=null,w=A.a([D.bL7],y.p)
w.push(A.h(C.k7.geW(0),x,x,x,x,C.aay,x,x))
return A.kn(A.c9(A.w(w,C.u,C.h,C.I),x,x),C.ao,!0)}}
B.bCO.prototype={
a_q(){var x,w,v=this,u=A.F(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("am<1,v>")
x=A.W(new A.am(x,new B.bCP(),w),w.i("aS.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:B})","E<~>(mI)","XJ(L,tD,e?)","co(L,xZ,e?)","e(L,xZ,e?)","~(P,cj)"])
B.cNZ.prototype={
$1(d){return new I.FE(K.yq,d,this.a)},
$S:1408}
B.cNW.prototype={
$1(d){return this.a.$0()},
$S:157}
B.cNX.prototype={
$1(d){return this.a.$0()},
$S:157}
B.cNY.prototype={
$1(d){return this.a.$0()},
$S:157}
B.b6k.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:124}
B.ccC.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aL(0)
x.w=A.df(C.e1,new B.ccB(x))},
$S:0}
B.ccB.prototype={
$0(){return this.a.Dv(!0)},
$S:0}
B.ccy.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.ccA.prototype={
$1(d){var x=this.a
return x.p(new B.ccz(x,d))},
$S:11}
B.ccz.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.ciG.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.ciH.prototype={
$1(d){if(d===1)this.a.R1()},
$S:11}
B.bWg.prototype={
$0(){return A.i4(this.a,!1)},
$S:0}
B.bJ0.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bJ_())},
$S:58}
B.bJ_.prototype={
$0(){},
$S:0}
B.bIZ.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).dO(v)
u.z=v>3e7?x:C.lY}},
$S:0}
B.ct9.prototype={
$3(d,e,f){return D.cnm},
$S:z+3}
B.ct8.prototype={
$2(d,e){var x=null,w=this.a.gKY().x
w===$&&A.b()
return A.ca(x,A.y(x,x,C.q,C.uu,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:247}
B.cta.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jy)return C.a8
x=t===C.abR
t=x?C.dF:C.eA
w=A.a5(999)
v=x?"Ligada":"Desligada"
return new A.N(D.asr,A.bq(u,!0,u,A.fx(!1,u,!0,A.y(u,A.H(A.a([D.aAK,A.y(u,A.h(v,u,u,u,u,A.aL(u,u,x?C.dR:C.c8,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.q,u,u,new A.S(t,u,u,w,u,u,C.z),u,u,u,C.dT,u,u,u)],y.p),C.u,C.h,C.k,0,u),C.q,u,C.ky,E.L_,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbEK(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a7,u),u)},
$S:z+4}
B.cca.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.apE}x=e.c
if(x!=null){w=new B.azz(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jo(new B.cc9(this.a,e))},
$S:z+5}
B.cc9.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b98(u,e)
v.a.toString
x=u.f
v=A.aj(1/0,e.a,e.b)
u=A.aj(1/0,e.c,e.d)
w=A.qw(A.Go(A.td(C.H,A.aA($.I8().awy(),x.b,x.a),C.q,C.bj),new A.ag(v,u)),C.x,null)
return w},
$S:99}
B.bjh.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1409}
B.bji.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xl(d)},
$S:70}
B.bjj.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bsy(d))},
$S:1410}
B.bjk.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bsE(d))},
$S:74}
B.bCP.prototype={
$1(d){return d.c},
$S:1411};(function aliases(){var x=B.al9.prototype
x.aQH=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.afF.prototype,"gDu",0,0,null,["$1$announce","$0"],["Dv","kk"],1,0,0)
w(B.agl.prototype,"gDu","kk",0)
w(B.ac7.prototype,"gDu","kk",0)
v(B.ahc.prototype,"gbag","E3",2)
u(B,"dQO","dyE",6)
var t
w(t=B.a5n.prototype,"gbEK","tO",0)
w(t,"geH","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.P,[B.awD,B.Un,B.xZ,B.bCO])
v(A.bE,[B.cNZ,B.cNW,B.cNX,B.cNY,B.b6k,B.ccA,B.ciH,B.bJ0,B.ct9,B.cta,B.cca,B.bjh,B.bji,B.bjj,B.bjk,B.bCP])
u(B.JA,A.eT)
v(A.J,[B.afE,B.agk,B.Vm,B.a5k])
v(A.a1,[B.aUl,B.aUq,B.aUu,B.aUj])
u(B.afF,B.aUl)
v(A.bU,[B.ccC,B.ccB,B.ccy,B.ccz,B.ciG,B.bWg,B.bJ_,B.bIZ])
u(B.agl,B.aUq)
v(A.G,[B.adS,B.aeO,B.ai7,B.ajO,B.ajw,B.aHq,B.XJ,B.azz])
u(B.ac6,A.dK)
u(B.aU_,A.dF)
u(B.ac7,B.aU_)
u(B.al9,B.aUu)
u(B.ahc,B.al9)
v(A.cN,[B.ct8,B.cc9])
u(B.aFT,A.v0)
u(B.aqs,A.ft)
u(B.aKr,B.aUj)
u(B.a5n,A.d4)
x(B.aU_,A.ew)
x(B.aUl,A.ew)
x(B.aUq,A.ew)
x(B.aUu,A.ew)
w(B.al9,A.i1)
x(B.aUj,A.ew)})()
A.bI(b.typeUniverse,JSON.parse('{"afE":{"J":[],"e":[],"f":[]},"agk":{"J":[],"e":[],"f":[]},"ac6":{"J":[],"e":[],"f":[]},"JA":{"J":[],"e":[],"f":[]},"afF":{"a1":["afE"],"ew":[]},"agl":{"a1":["agk"],"ew":[]},"adS":{"G":[],"e":[],"f":[]},"aeO":{"G":[],"e":[],"f":[]},"ai7":{"G":[],"e":[],"f":[]},"ajO":{"G":[],"e":[],"f":[]},"ajw":{"G":[],"e":[],"f":[]},"aHq":{"G":[],"e":[],"f":[]},"ac7":{"a1":["ac6"],"ew":[]},"Vm":{"J":[],"e":[],"f":[]},"XJ":{"G":[],"e":[],"f":[]},"ahc":{"a1":["Vm"],"ew":[]},"aFT":{"aY":[]},"a5k":{"J":[],"e":[],"f":[]},"aKr":{"a1":["a5k"],"ew":[]},"a5n":{"d4":["xZ"],"aY":[]},"azz":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cH"),r:x("E<~>"),k:x("r<kL>"),x:x("r<fy>"),G:x("r<Un>"),v:x("r<h_>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(v,c,c?,v?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dM"),Y:x("Un"),N:x("c"),n:x("jy<xZ>"),J:x("ls<mI>"),q:x("dl"),z:x("@"),t:x("t<Un>?"),g:x("t<@>?"),X:x("P?"),u:x("awD?"),E:x("rz?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aeE=new A.qs("Hoje",22,null)
D.aeG=new A.qs("D\xe1 entrada em",22,null)
D.c6L=new A.O(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cd0=new A.D("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c6L,C.a5,null,null,null,null,null,null)
D.bLs=new A.N(C.io,D.cd0,null)
D.ajP=new A.eC(C.H,null,null,D.bLs,null)
D.apD=new A.mN(C.c8,!0,D.ajP,null)
D.apE=new A.mN(C.ao,!0,null,null)
D.ar_=new B.aqs(0,0,"noDuplicates")
D.ar0=new B.aqs(1,1,"normal")
D.uX=new A.k_(0.5,0.5,null,null,C.be,null)
D.asr=new A.Y(0,14,0,0)
D.ciI=new A.D("Lanterna",null,C.bX,null,null,null,null,null,null,null)
D.aAK=new A.bw(1,C.al,D.ciI,null)
D.aEs=new A.aZ(C.kX,22,C.y,null,null,null)
D.coY=new B.aeO("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bR8=new B.Vm(420,!0,null,null)
D.bg8=x([D.coY,C.V,D.bR8],y.p)
D.bsW=x([C.tV],y.k)
D.aJb=new A.fy("O meu QR",0)
D.Qq=new A.fy("Scannear",0)
D.bxP=x([D.aJb,D.Qq],y.x)
D.aJ9=new A.fy("Cobrar",0)
D.byp=x([D.Qq,D.aJ9],y.x)
D.csi=x([],y.k)
D.bzR=x([],y.G)
D.bJW=new A.M(16,2)
D.aDd=new A.b3(57911,"MaterialIcons",null,!1)
D.aDC=new A.aZ(D.aDd,null,C.t,null,null,null)
D.bL7=new A.N(C.NC,D.aDC,null)
D.cfe=new A.D("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bX,null,null,null,null,null,null,null)
D.bLm=new A.N(C.qw,D.cfe,null)
D.cjA=new A.D("Sem marca\xe7\xf5es para hoje.",null,C.bX,null,null,null,null,null,null,null)
D.bLO=new A.N(C.eo,D.cjA,null)
D.cd7=new A.D("Entrada",null,C.h_,null,null,null,null,null,null,null)
D.bLX=new A.N(E.O8,D.cd7,null)
D.co_=new B.aFT(null)
D.aqz=new A.t3(D.co_,null,C.aW,null,null)
D.bQu=new A.ez(0,0,0,0,null,null,D.aqz,null)
D.bS_=new A.T("Bilhete",!1)
D.bSv=new A.T("Organizas",!1)
D.bTg=new A.T("Por entrar",!1)
D.bTI=new A.T("Sem bilhete pago",!1)
D.cbi=new A.D("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c_M=new A.bL(D.cbi,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)
D.c4k=new A.O(!0,C.y,null,null,null,null,20,C.F,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c7K=new A.O(!0,C.a_,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.dt,null,null)
D.cag=new A.D("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bX,C.a5,null,null,null,null,null,null)
D.chs=new A.D("Sem liga\xe7\xe3o",null,C.K,null,null,null,null,null,null,null)
D.chQ=new A.D("\xc0 procura de um QR\u2026",null,C.i5,null,null,null,null,null,null,null)
D.cjl=new A.D("Um QR para todos os eventos",null,C.K,null,null,null,null,null,null,null)
D.cna=new B.ac6(null)
D.cnm=new B.XJ(null)
D.coZ=new B.aeO("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cq4=new B.afE(null)
D.cqj=new B.agk(null)
D.crC=new B.ajw("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["IpENJEm22l4x4kSmX+/GdTRQPY4="]=a.current})($__dart_deferred_initializers__);