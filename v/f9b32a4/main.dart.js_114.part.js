((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,B={
dR7(d){var x,w,v=A.aV("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fv(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aNP(w,x)},
cML(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cML=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i0("partner_today",y.z),$async$cML)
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
J.bf(r,new A.aOg([k,n,m,l]))}}p=A.ay(J.i(s,"charged_cents"))
p=p==null?null:C.l.G(p)
if(p==null)p=0
o=A.ay(J.i(s,"charged_count"))
o=o==null?null:C.l.G(o)
if(o==null)o=0
v=new B.awC(r,p,o)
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
return A.m($async$cML,w)},
awC:function awC(d,e,f){this.a=d
this.b=e
this.c=f},
dyK(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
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
o.push(new A.aNC(A.da(A.p(m.h(n,"at"))).cY(),l))}}return new B.Um(h,g,x,w,v,u,r,s,q,p,o)},
cMJ(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cMJ=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i0("my_entries",y.z),$async$cMJ)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ai(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bf(r,B.dyK(q))}v=r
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
return A.m($async$cMJ,w)},
dQp(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbr().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cNW(w)
u=u.ch
u===$&&A.b()
return u.MA(0,"entries-"+w,C.yC).Ot(new B.cNT(d),C.H8,x.$1("user_id"),v,"event_checkins").Ot(new B.cNU(d),C.H8,x.$1("user_id"),v,"booking_arrivals").Ot(new B.cNV(d),C.H9,x.$1("buyer_id"),v,"event_tickets").Qh(0)},
Um:function Um(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cNW:function cNW(d){this.a=d},
cNT:function cNT(d){this.a=d},
cNU:function cNU(d){this.a=d},
cNV:function cNV(d){this.a=d},
dvi(){return new B.JA(null)},
dhl(d){return C.f.aP(C.j.k(A.hp(d)),2,"0")+":"+C.f.aP(C.j.k(A.hc(d)),2,"0")},
JA:function JA(d){this.a=d},
b6h:function b6h(){},
afD:function afD(d){this.a=d},
afE:function afE(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
ccz:function ccz(d){this.a=d},
ccy:function ccy(d){this.a=d},
ccv:function ccv(d,e){this.a=d
this.b=e},
ccx:function ccx(d){this.a=d},
ccw:function ccw(d,e){this.a=d
this.b=e},
agj:function agj(d){this.a=d},
agk:function agk(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
ciD:function ciD(d,e){this.a=d
this.b=e},
ciE:function ciE(d){this.a=d},
adR:function adR(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bWd:function bWd(d){this.a=d},
aeN:function aeN(d,e){this.c=d
this.a=e},
ai6:function ai6(d,e){this.c=d
this.a=e},
ajN:function ajN(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ajv:function ajv(d,e,f){this.c=d
this.d=e
this.a=f},
aHp:function aHp(d,e){this.c=d
this.a=e},
ac5:function ac5(d){this.a=d},
ac6:function ac6(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bIY:function bIY(d){this.a=d},
bIX:function bIX(){},
bIW:function bIW(d,e){this.a=d
this.b=e},
aTZ:function aTZ(){},
aUk:function aUk(){},
aUp:function aUp(){},
Vl:function Vl(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ahb:function ahb(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.eb$=e
_.bF$=f
_.c=_.a=null},
ct6:function ct6(){},
ct5:function ct5(d,e){this.a=d
this.b=e},
ct7:function ct7(d){this.a=d},
XI:function XI(d){this.a=d},
aFS:function aFS(d){this.a=d},
aUt:function aUt(){},
al8:function al8(){},
aqr:function aqr(d,e,f){this.c=d
this.a=e
this.b=f},
dyA(d,e){},
a5j:function a5j(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aKq:function aKq(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cc7:function cc7(d){this.a=d},
cc6:function cc6(d,e){this.a=d
this.b=e},
aUi:function aUi(){},
dyx(d,e){var x=null,w=d===D.ar0?250:0
return new B.a5m(d,w,e,new A.lr(x,x,y.J),new B.xZ(x,C.By,x,!1,!1,C.aW,C.jx,1),$.ab())},
a5m:function a5m(d,e,f,g,h,i){var _=this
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
bje:function bje(d){this.a=d},
bjf:function bjf(d){this.a=d},
bjg:function bjg(d){this.a=d},
bjh:function bjh(d){this.a=d},
xZ:function xZ(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
azy:function azy(d){this.a=d},
bCL:function bCL(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bCM:function bCM(){}},D,G,E,H,I,K,L,M,N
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
B.awC.prototype={}
B.Um.prototype={}
B.JA.prototype={
ba(d,e){var x=y.E
return e.F(A.cK($.be(),new B.b6h(),y.D,x),x)===C.di?D.cqi:D.cq3}}
B.afD.prototype={
P(){return new B.afE()}}
B.afE.prototype={
ah(){var x=this
x.av()
$.az.b_$.push(x)
x.kk()
x.r=B.dQp(new B.ccz(x))},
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
ne(d){if(d===C.ew)this.kk()},
Dv(d){return this.b8k(d)},
kk(){return this.Dv(!1)},
b8k(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$Dv=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.F(y.N,y.Y)
o=u.e
o=J.ai(o==null?D.bzR:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cMJ(),$async$Dv)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.ccv(u,s))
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
x=A.a([D.cn9,C.jm,D.aeG,C.aC],n)
w=p==null
if(w&&!q.f)x.push(M.a9e)
else if(w)x.push(new B.ai6(o,null))
else if(J.dC(p))x.push(D.bLl)
else{w=A.a([],n)
for(v=A.d_(p,0,y.Y),u=J.ai(v.a),t=v.b,v=new A.bb(u,t,A.u(v).i("bb<1>"));v.q();){s=v.c
s=s>=0?new A.T(t+s,u.gD(u)):A.ah(A.bF())
r=A.a([],n)
if(s.a>0)r.push(D.uX)
r.push(new B.aHp(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.adR(o,D.bxP,m,new B.ccx(q),n,null)}}
B.agj.prototype={
P(){return new B.agk()}}
B.agk.prototype={
ah(){this.av()
$.az.b_$.push(this)
this.kk()},
m(){$.az.iw(this)
this.a9()},
ne(d){if(d===C.ew)this.kk()},
kk(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cML(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.ciD(u,t))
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
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gDu(),k=y.p,j=A.a([D.coY,C.V,new B.Vl(290,!1,l,n),C.jm,D.aeE,C.aC],k),i=m==null
if(i&&!o.e)j.push(H.a9b)
else if(i)j.push(new B.ai6(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bLN)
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
t=p}C.e.n(i,A.a([D.uX,new B.ajN(s,r,t,q>0,n,n)],k))}i.push(D.uX)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.ajN("Cobrado hoje",k,n,!1,G.cM6(m.b),n))
i.push(D.uX)
C.e.n(j,i)}return new B.adR(l,D.byq,0,new B.ciE(o),j,n)}}
B.adR.prototype={
t(d){var x=this,w=null,v=A.aP(d,C.b2,y.w).w
return A.cS(w,C.bu,A.bG(!0,A.FT(A.db(A.a([new A.N(C.im,new A.dn(C.bk,w,w,A.kb(C.fp,!1,new B.bWd(d),"Voltar"),w),w),D.bLW,C.ad,A.EH(!1,x.f,x.e,x.d),C.bn,new A.N(C.bE,A.w(x.r,C.E,C.h,C.k),w)],y.p),w,new A.Y(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a0,!1),!0,w)}}
B.aeN.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.K,x,x)}}
B.ai6.prototype={
t(d){var x=null
return new A.N(C.qu,A.w(A.a([D.caf,new A.ao(A.cU(C.tp,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.k),x)}}
B.ajN.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.h(x.c,w,w,w,w,C.a3,w,w)],v),t=x.d
if(t.length!==0)u.push(A.h(t,w,w,w,w,C.K,w,w))
v=A.a([A.Z(A.w(u,C.G,C.h,C.k),1),C.ag],v)
u=x.e
if(u!=null){t=x.f?$.aC:C.y
v.push(A.y(w,A.h(u,w,w,w,w,C.zq,w,w),C.q,t,w,w,w,w,w,C.dS,w,w,w))}u=x.r
if(u!=null)v.push(A.h(u,w,w,w,w,C.a3,w,w))
return new A.N(C.ck,A.H(v,C.u,C.h,C.k,0,w),w)}}
B.ajv.prototype={
t(d){var x=null,w=this.d?$.aC:C.y
return A.y(x,A.h(this.c,x,x,x,x,C.zq,x,x),C.q,w,x,x,x,x,x,C.dS,x,x,x)}}
B.aHp.prototype={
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
if(k!=null)s=new A.T("Entrou \xe0s "+B.dhl(k),!0)
else if(t!=null){k=new A.T("Chegou \xe0s "+B.dhl(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bTH
else if(x)k=D.bSu
else k=m.f?D.bRZ:D.bTf
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.y(C.H,j?D.aEs:A.w(A.a([A.h(""+A.aw(l),n,n,n,n,D.c4j,n,n),C.aJ,A.h(C.b8[A.ap(l)-1].toUpperCase(),n,n,n,n,F.tm,n,n)],y.p),C.u,C.h,C.I),C.q,C.ak,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.h(m.b,n,n,n,n,C.a3,n,n)],x)
if(u.length!==0)w.push(new A.N(L.NC,A.h(u,n,n,n,n,C.K,n,n),n))
return new A.N(C.eo,A.H(A.a([k,C.d3,A.Z(A.w(w,C.G,C.h,C.k),1),C.ag,new B.ajv(o,q,n)],x),C.u,C.h,C.k,0,n),n)}}
B.ac5.prototype={
P(){return new B.ac6(new A.aa(Date.now(),0,!1),C.lX)}}
B.ac6.prototype={
ah(){var x=this
x.av()
$.az.b_$.push(x)
x.kk()
x.as=A.rv(C.hK,new B.bIY(x))},
m(){var x,w=this
$.az.iw(w)
x=w.Q
if(x!=null)x.aL(0)
x=w.as
if(x!=null)x.aL(0)
w.a9()},
ne(d){var x
if(d===C.ew)this.kk()
else if(d===C.nf){x=this.Q
if(x!=null)x.aL(0)}},
kk(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aL(0)
x=3
return A.d(A.aWq(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bIW(u,t))
s=t==null?null:t.b
if(s==null)s=C.kK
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
s=A.H(A.a([new A.ce(x,52,s,!1,!0,p),C.ae,A.Z(A.w(A.a([A.h(w,1,C.P,p,p,C.c6,p,p),D.cjk],r),C.G,C.h,C.k),1)],r),C.u,C.h,C.k,0,p)
m=!m
if(m)x=A.axM(C.t,A.jV("/q/"+n.a),C.ys,C.yt,C.a0,"C\xf3digo QR da conta",t)
else x=q.x?A.BB(0,t,0,t):A.c9(A.w(A.a([C.aED,C.aC,D.chr,new A.ao(A.cU(C.tp,p,p,q.gDu(),p,p),p)],r),C.u,C.h,C.I),p,p)
x=A.a([s,C.bn,A.c9(A.aA(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.by,A.y(C.bk,A.asa(C.H,A.y(p,p,C.q,C.uu,p,p,p,p,p,p,p,p,p),p,u),C.q,C.be,p,p,p,4,p,p,p,p,p),C.M,A.H(A.a([A.Z(A.h("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c7J,p,p),1),D.crB],r),C.u,C.h,C.k,0,p)],r))
return A.w(x,C.E,C.h,C.k)}}
B.aTZ.prototype={}
B.aUk.prototype={}
B.aUp.prototype={}
B.Vl.prototype={
P(){return new B.ahb(B.dyx(D.ar_,D.bsW),null,null)}}
B.ahb.prototype={
gKY(){var x,w=this,v=w.e
if(v===$){x=A.cs(null,N.No,null,null,w)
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
if(d===C.ew)this.d.jC(0)
else if(d===C.nf)this.d.cZ(0)},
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
break}p=B.dR7(t)
if(p==null){s=u.c.O(y.q).f
s.Yr()
s.a3(D.c_L)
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
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a5(16),s=x.d,r=y.p,q=A.c9(A.aA(A.bH(C.ar,A.a([D.bQt,A.eX(x.gKY(),new B.ct5(x,u),w)],r),C.x,C.ay,w),u,u),w,w),p=A.a5(999)
r=A.a([A.iz(t,A.aA(A.bH(C.ar,A.a([C.hb,new B.a5j(s,x.gbag(),new B.ct6(),w),q,A.ca(16,A.c9(A.y(w,D.chP,C.q,w,w,new A.S(C.t,w,A.b0(C.be,1),p,w,w,C.z),w,w,w,C.dS,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.dg,w),v,w))],r)
if(x.a.d)r.push(new A.jy(s,new B.ct7(x),w,w,y.n))
return A.w(r,C.E,C.h,C.k)}}
B.XI.prototype={
t(d){return D.apD}}
B.aFS.prototype={
aZ(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aD(),m=A.b9()
m.r=C.t.gv(0)
m.b=C.bL
m.c=4
m.d=C.jq
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cI(n,C.aO,o,o,A.a([],v))
u.ao(new A.f9(2,44))
u.ao(new A.cW(2,16))
u.Aw(D.bJV,C.lb)
u.ao(new A.cW(44,2))
d.dF(u,m)
u=new A.cI(n,C.aO,o,o,A.a([],v))
t=x-44
u.ao(new A.f9(t,2))
s=x-16
u.ao(new A.cW(s,2))
r=x-2
u.Aw(new A.M(r,16),C.lb)
u.ao(new A.cW(r,44))
d.dF(u,m)
u=new A.cI(n,C.aO,o,o,A.a([],v))
q=w-44
u.ao(new A.f9(r,q))
p=w-16
u.ao(new A.cW(r,p))
r=w-2
u.Aw(new A.M(s,r),C.lb)
u.ao(new A.cW(t,r))
d.dF(u,m)
v=new A.cI(n,C.aO,o,o,A.a([],v))
v.ao(new A.f9(44,r))
v.ao(new A.cW(16,r))
v.Aw(new A.M(2,p),C.lb)
v.ao(new A.cW(2,q))
d.dF(v,m)},
e2(d){return!1}}
B.aUt.prototype={}
B.al8.prototype={
m(){var x=this,w=x.bF$
if(w!=null)w.a1(0,x.gh3())
x.bF$=null
x.a9()},
bT(){this.cv()
this.cR()
this.h4()}}
B.aqr.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a5j.prototype={
P(){return new B.aKq()}}
B.aKq.prototype={
b98(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.jy(x,new B.cc7(this),null,null,y.n)},
YB(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$YB=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hg(t,A.u(t).i("hg<1>")).YP(s.d,!1,B.dQK())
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
x=(x==null?null:x.a)!==C.y2}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jC(0)
break
case 2:w.cZ(0)
break}}}
B.aUi.prototype={}
B.a5m.prototype={
bk0(){var x=this
x.CW=$.I7().gaws().YP(new B.bje(x),!1,new B.bjf(x))
x.cx=$.I7().gaE_().le(new B.bjg(x))
x.cy=$.I7().gaF4().le(new B.bjh(x))},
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
x.sv(0,w.bsU(!1,w.r===C.jx?C.jx:C.abQ))
return!0},
jC(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jC=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.xY(C.y1,A.xX(null,null,C.y1.geW(0))))
if(s.a.e){x=1
break}r=C.By
q=new B.bCL(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bk0()
x=7
return A.d($.I7().ln(0,q),$async$jC)
case 7:p=f
if(!s.db)s.sv(0,s.a.btf(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tD){o=m
if(!s.db)s.sv(0,s.a.bth(C.By,o,!0,!1,C.aW,C.jx,1))}else throw l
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
return A.d($.I7().cZ(0),$async$cZ)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cZ,w)},
tO(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tO=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ah(A.xY(C.a1O,A.xX(null,null,C.a1O.geW(0))))
if(u.db)A.ah(A.xY(C.y1,A.xX(null,null,C.y1.geW(0))))
if(!t.e){x=1
break}if(t.r===C.jx){x=1
break}x=3
return A.d($.I7().tO(),$async$tO)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tO,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.hg()
x=3
return A.d($.I7().m(),$async$m)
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
B.azy.prototype={
t(d){var x=null,w=A.a([D.bL6],y.p)
w.push(A.h(C.k6.geW(0),x,x,x,x,C.aay,x,x))
return A.kn(A.c9(A.w(w,C.u,C.h,C.I),x,x),C.ao,!0)}}
B.bCL.prototype={
a_q(){var x,w,v=this,u=A.F(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("am<1,v>")
x=A.W(new A.am(x,new B.bCM(),w),w.i("aS.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:B})","E<~>(mH)","XI(L,tD,e?)","co(L,xZ,e?)","e(L,xZ,e?)","~(P,cj)"])
B.cNW.prototype={
$1(d){return new I.FD(K.yn,d,this.a)},
$S:1407}
B.cNT.prototype={
$1(d){return this.a.$0()},
$S:138}
B.cNU.prototype={
$1(d){return this.a.$0()},
$S:138}
B.cNV.prototype={
$1(d){return this.a.$0()},
$S:138}
B.b6h.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:126}
B.ccz.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aL(0)
x.w=A.df(C.e1,new B.ccy(x))},
$S:0}
B.ccy.prototype={
$0(){return this.a.Dv(!0)},
$S:0}
B.ccv.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.ccx.prototype={
$1(d){var x=this.a
return x.p(new B.ccw(x,d))},
$S:11}
B.ccw.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.ciD.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.ciE.prototype={
$1(d){if(d===1)this.a.R1()},
$S:11}
B.bWd.prototype={
$0(){return A.i4(this.a,!1)},
$S:0}
B.bIY.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bIX())},
$S:59}
B.bIX.prototype={
$0(){},
$S:0}
B.bIW.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).dO(v)
u.z=v>3e7?x:C.lX}},
$S:0}
B.ct6.prototype={
$3(d,e,f){return D.cnl},
$S:z+3}
B.ct5.prototype={
$2(d,e){var x=null,w=this.a.gKY().x
w===$&&A.b()
return A.ca(x,A.y(x,x,C.q,C.uu,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:272}
B.ct7.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jx)return C.a8
x=t===C.abR
t=x?C.dE:C.ez
w=A.a5(999)
v=x?"Ligada":"Desligada"
return new A.N(D.asr,A.bq(u,!0,u,A.fx(!1,u,!0,A.y(u,A.H(A.a([D.aAK,A.y(u,A.h(v,u,u,u,u,A.aL(u,u,x?C.dQ:C.c8,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.q,u,u,new A.S(t,u,u,w,u,u,C.z),u,u,u,C.dS,u,u,u)],y.p),C.u,C.h,C.k,0,u),C.q,u,C.kx,E.KX,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbEK(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a7,u),u)},
$S:z+4}
B.cc7.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.apE}x=e.c
if(x!=null){w=new B.azy(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jo(new B.cc6(this.a,e))},
$S:z+5}
B.cc6.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b98(u,e)
v.a.toString
x=u.f
v=A.aj(1/0,e.a,e.b)
u=A.aj(1/0,e.c,e.d)
w=A.qw(A.Gn(A.td(C.H,A.aA($.I7().awx(),x.b,x.a),C.q,C.bj),new A.ag(v,u)),C.x,null)
return w},
$S:104}
B.bje.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1408}
B.bjf.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xl(d)},
$S:75}
B.bjg.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bsy(d))},
$S:1409}
B.bjh.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bsE(d))},
$S:73}
B.bCM.prototype={
$1(d){return d.c},
$S:1410};(function aliases(){var x=B.al8.prototype
x.aQH=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.afE.prototype,"gDu",0,0,null,["$1$announce","$0"],["Dv","kk"],1,0,0)
w(B.agk.prototype,"gDu","kk",0)
w(B.ac6.prototype,"gDu","kk",0)
v(B.ahb.prototype,"gbag","E3",2)
u(B,"dQK","dyA",6)
var t
w(t=B.a5m.prototype,"gbEK","tO",0)
w(t,"geH","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.P,[B.awC,B.Um,B.xZ,B.bCL])
v(A.bE,[B.cNW,B.cNT,B.cNU,B.cNV,B.b6h,B.ccx,B.ciE,B.bIY,B.ct6,B.ct7,B.cc7,B.bje,B.bjf,B.bjg,B.bjh,B.bCM])
u(B.JA,A.eT)
v(A.J,[B.afD,B.agj,B.Vl,B.a5j])
v(A.a1,[B.aUk,B.aUp,B.aUt,B.aUi])
u(B.afE,B.aUk)
v(A.bU,[B.ccz,B.ccy,B.ccv,B.ccw,B.ciD,B.bWd,B.bIX,B.bIW])
u(B.agk,B.aUp)
v(A.G,[B.adR,B.aeN,B.ai6,B.ajN,B.ajv,B.aHp,B.XI,B.azy])
u(B.ac5,A.dK)
u(B.aTZ,A.dF)
u(B.ac6,B.aTZ)
u(B.al8,B.aUt)
u(B.ahb,B.al8)
v(A.cN,[B.ct5,B.cc6])
u(B.aFS,A.v0)
u(B.aqr,A.ft)
u(B.aKq,B.aUi)
u(B.a5m,A.d4)
x(B.aTZ,A.ew)
x(B.aUk,A.ew)
x(B.aUp,A.ew)
x(B.aUt,A.ew)
w(B.al8,A.i1)
x(B.aUi,A.ew)})()
A.bI(b.typeUniverse,JSON.parse('{"afD":{"J":[],"e":[],"f":[]},"agj":{"J":[],"e":[],"f":[]},"ac5":{"J":[],"e":[],"f":[]},"JA":{"J":[],"e":[],"f":[]},"afE":{"a1":["afD"],"ew":[]},"agk":{"a1":["agj"],"ew":[]},"adR":{"G":[],"e":[],"f":[]},"aeN":{"G":[],"e":[],"f":[]},"ai6":{"G":[],"e":[],"f":[]},"ajN":{"G":[],"e":[],"f":[]},"ajv":{"G":[],"e":[],"f":[]},"aHp":{"G":[],"e":[],"f":[]},"ac6":{"a1":["ac5"],"ew":[]},"Vl":{"J":[],"e":[],"f":[]},"XI":{"G":[],"e":[],"f":[]},"ahb":{"a1":["Vl"],"ew":[]},"aFS":{"aY":[]},"a5j":{"J":[],"e":[],"f":[]},"aKq":{"a1":["a5j"],"ew":[]},"a5m":{"d4":["xZ"],"aY":[]},"azy":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cH"),r:x("E<~>"),k:x("r<kL>"),x:x("r<fy>"),G:x("r<Um>"),v:x("r<h_>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(v,c,c?,v?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dM"),Y:x("Um"),N:x("c"),n:x("jy<xZ>"),J:x("lr<mH>"),q:x("dl"),z:x("@"),t:x("t<Um>?"),g:x("t<@>?"),X:x("P?"),u:x("awC?"),E:x("rz?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aeE=new A.qs("Hoje",22,null)
D.aeG=new A.qs("D\xe1 entrada em",22,null)
D.c6K=new A.O(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cd_=new A.D("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c6K,C.a5,null,null,null,null,null,null)
D.bLr=new A.N(C.io,D.cd_,null)
D.ajP=new A.eC(C.H,null,null,D.bLr,null)
D.apD=new A.mM(C.c8,!0,D.ajP,null)
D.apE=new A.mM(C.ao,!0,null,null)
D.ar_=new B.aqr(0,0,"noDuplicates")
D.ar0=new B.aqr(1,1,"normal")
D.uX=new A.k_(0.5,0.5,null,null,C.be,null)
D.asr=new A.Y(0,14,0,0)
D.ciH=new A.D("Lanterna",null,C.bX,null,null,null,null,null,null,null)
D.aAK=new A.bw(1,C.al,D.ciH,null)
D.aEs=new A.aZ(C.kW,22,C.y,null,null,null)
D.coX=new B.aeN("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bR7=new B.Vl(420,!0,null,null)
D.bg8=x([D.coX,C.V,D.bR7],y.p)
D.bsW=x([C.tV],y.k)
D.aJb=new A.fy("O meu QR",0)
D.Qq=new A.fy("Scannear",0)
D.bxP=x([D.aJb,D.Qq],y.x)
D.aJ9=new A.fy("Cobrar",0)
D.byq=x([D.Qq,D.aJ9],y.x)
D.csh=x([],y.k)
D.bzR=x([],y.G)
D.bJV=new A.M(16,2)
D.aDd=new A.b3(57911,"MaterialIcons",null,!1)
D.aDC=new A.aZ(D.aDd,null,C.t,null,null,null)
D.bL6=new A.N(C.Nz,D.aDC,null)
D.cfd=new A.D("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bX,null,null,null,null,null,null,null)
D.bLl=new A.N(C.qu,D.cfd,null)
D.cjz=new A.D("Sem marca\xe7\xf5es para hoje.",null,C.bX,null,null,null,null,null,null,null)
D.bLN=new A.N(C.eo,D.cjz,null)
D.cd6=new A.D("Entrada",null,C.fZ,null,null,null,null,null,null,null)
D.bLW=new A.N(E.O5,D.cd6,null)
D.cnZ=new B.aFS(null)
D.aqz=new A.t3(D.cnZ,null,C.aW,null,null)
D.bQt=new A.ez(0,0,0,0,null,null,D.aqz,null)
D.bRZ=new A.T("Bilhete",!1)
D.bSu=new A.T("Organizas",!1)
D.bTf=new A.T("Por entrar",!1)
D.bTH=new A.T("Sem bilhete pago",!1)
D.cbh=new A.D("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c_L=new A.bL(D.cbh,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)
D.c4j=new A.O(!0,C.y,null,null,null,null,20,C.F,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c7J=new A.O(!0,C.a_,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.ds,null,null)
D.caf=new A.D("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bX,C.a5,null,null,null,null,null,null)
D.chr=new A.D("Sem liga\xe7\xe3o",null,C.K,null,null,null,null,null,null,null)
D.chP=new A.D("\xc0 procura de um QR\u2026",null,C.i5,null,null,null,null,null,null,null)
D.cjk=new A.D("Um QR para todos os eventos",null,C.K,null,null,null,null,null,null,null)
D.cn9=new B.ac5(null)
D.cnl=new B.XI(null)
D.coY=new B.aeN("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cq3=new B.afD(null)
D.cqi=new B.agj(null)
D.crB=new B.ajv("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["U3JVougIfUPKsDW3oFEeKryP2Eg="]=a.current})($__dart_deferred_initializers__);