((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
e1A(d){var x,w,v=A.b5("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).kB(C.f.C(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aPQ(w,x)},
cXd(){var x=0,w=A.m(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cXd=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.M().b
p===$&&A.b()
x=7
return A.d(p.hF("partner_today",y.z),$async$cXd)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.h(s,"bookings"))
o=J.a9(o==null?C.al:o)
while(o.q()){q=o.gB(o)
if(p.b(q)){n=J.h(q,"event")
n=A.n(n==null?"Evento":n)
m=A.x(J.h(q,"booking_number"))
l=A.az(J.h(q,"people"))
l=l==null?null:C.j.G(l)
k=A.az(J.h(q,"arrived"))
k=k==null?null:C.j.G(k)
if(k==null)k=0
J.b4(r,new A.aQm([k,n,m,l]))}}p=A.az(J.h(s,"charged_cents"))
p=p==null?null:C.j.G(p)
if(p==null)p=0
o=A.az(J.h(s,"charged_count"))
o=o==null?null:C.j.G(o)
if(o==null)o=0
v=new B.ayw(r,p,o)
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
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$cXd,w)},
ayw:function ayw(d,e,f){this.a=d
this.b=e
this.c=f},
dKf(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d),i=j.h(d,"ticket"),h=A.n(j.h(d,"event_id")),g=j.h(d,"event")
g=A.n(g==null?"Evento":g)
x=j.h(d,"date")
x=A.co(A.n(x==null?"":x))
w=A.x(j.h(d,"location"))
v=J.p(j.h(d,"role"),"organizer")
u=J.p(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.x(J.h(i,"status")):k
if(s){s=A.az(J.h(i,"quantity"))
s=s==null?k:C.j.G(s)
if(s==null)s=1}else s=1
q=A.az(j.h(d,"table"))
q=q==null?k:C.j.G(q)
p=j.h(d,"checked_in_at")
p=A.co(A.n(p==null?"":p))
p=p==null?k:p.c1()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.a9(j==null?C.al:j)
while(j.q()){n=j.gB(j)
if(t.b(n)&&A.co(A.n(J.h(n,"at")))!=null){m=J.a6(n)
l=m.h(n,"partner")
l=A.n(l==null?"Parceiro":l)
o.push(new A.aPC(A.dm(A.n(m.h(n,"at"))).c1(),l))}}return new B.Vk(h,g,x,w,v,u,r,s,q,p,o)},
cXb(){var x=0,w=A.m(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cXb=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.M().b
p===$&&A.b()
x=7
return A.d(p.hF("my_entries",y.z),$async$cXb)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.a9(s),o=y.f;p.q();){q=p.gB(p)
if(o.b(q))J.b4(r,B.dKf(q))}v=r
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
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$cXb,w)},
e0P(d){var x,w,v="public",u=$.M().b
u===$&&A.b()
x=u.gbe().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cYq(w)
u=u.ch
u===$&&A.b()
return u.Nh(0,"entries-"+w,C.zv).Pg(new B.cYn(d),C.In,x.$1("user_id"),v,"event_checkins").Pg(new B.cYo(d),C.In,x.$1("user_id"),v,"booking_arrivals").Pg(new B.cYp(d),C.Io,x.$1("buyer_id"),v,"event_tickets").R1(0)},
Vk:function Vk(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cYq:function cYq(d){this.a=d},
cYn:function cYn(d){this.a=d},
cYo:function cYo(d){this.a=d},
cYp:function cYp(d){this.a=d},
dGW(){return new B.Kt(null)},
dt2(d){return C.f.aF(C.l.j(A.f1(d)),2,"0")+":"+C.f.aF(C.l.j(A.eX(d)),2,"0")},
Kt:function Kt(d){this.a=d},
b8L:function b8L(){},
ahi:function ahi(d){this.a=d},
ahj:function ahj(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
cho:function cho(d){this.a=d},
chn:function chn(d){this.a=d},
chk:function chk(d,e){this.a=d
this.b=e},
chm:function chm(d){this.a=d},
chl:function chl(d,e){this.a=d
this.b=e},
ai1:function ai1(d){this.a=d},
ai2:function ai2(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
col:function col(d,e){this.a=d
this.b=e},
com:function com(d){this.a=d},
afg:function afg(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bXS:function bXS(d){this.a=d},
agh:function agh(d,e){this.c=d
this.a=e},
ajY:function ajY(d,e){this.c=d
this.a=e},
alN:function alN(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
alt:function alt(d,e,f){this.c=d
this.d=e
this.a=f},
aJ7:function aJ7(d,e){this.c=d
this.a=e},
adn:function adn(d){this.a=d},
ado:function ado(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bKo:function bKo(d){this.a=d},
bKn:function bKn(){},
bKm:function bKm(d,e){this.a=d
this.b=e},
aWc:function aWc(){},
aWy:function aWy(){},
aWE:function aWE(){},
Wj:function Wj(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aj_:function aj_(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.e9$=e
_.bx$=f
_.c=_.a=null},
czI:function czI(){},
czH:function czH(d,e){this.a=d
this.b=e},
czJ:function czJ(d){this.a=d},
YC:function YC(d){this.a=d},
aHz:function aHz(d){this.a=d},
aWI:function aWI(){},
ank:function ank(){},
asP:function asP(d,e,f){this.c=d
this.a=e
this.b=f},
dK5(d,e){},
a6H:function a6H(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aMl:function aMl(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cgW:function cgW(d){this.a=d},
cgV:function cgV(d,e){this.a=d
this.b=e},
aWw:function aWw(){},
dK2(d,e){var x=null,w=d===D.asx?250:0
return new B.a6K(d,w,e,new A.kR(x,x,y.J),new B.yL(x,C.Cq,x,!1,!1,C.aW,C.jR,1),$.ac())},
a6K:function a6K(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.X$=0
_.U$=i
_.bb$=_.b_$=0},
bm_:function bm_(d){this.a=d},
bm0:function bm0(d){this.a=d},
bm1:function bm1(d){this.a=d},
bm2:function bm2(d){this.a=d},
yL:function yL(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aBo:function aBo(d){this.a=d},
bDS:function bDS(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bDT:function bDT(){}},D,E,F,G,H,I,K,L,M,N,O,P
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
B.ayw.prototype={}
B.Vk.prototype={}
B.Kt.prototype={
b3(d,e){var x=y.E
return e.E(A.cA($.b8(),new B.b8L(),y.D,x),x)===C.dy?D.cwb:D.cvX}}
B.ahi.prototype={
R(){return new B.ahj()}}
B.ahj.prototype={
aa(){var x=this
x.am()
$.aC.d7$.push(x)
x.kp()
x.r=B.e0P(new B.cho(x))},
p(){var x,w,v=this
$.aC.iO(v)
x=v.w
if(x!=null)x.aA(0)
x=v.r
if(x!=null){w=$.M().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yq(x)}v.a8()},
nT(d){if(d===C.fj)this.kp()},
DT(d){return this.bbL(d)},
kp(){return this.DT(!1)},
bbL(d){var x=0,w=A.m(y.H),v,u=this,t,s,r,q,p,o
var $async$DT=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:p=A.P(y.N,y.Y)
o=u.e
o=J.a9(o==null?D.bCc:o)
while(o.q()){t=o.gB(o)
p.k(0,t.a,t)}x=3
return A.d(B.cXb(),$async$DT)
case 3:s=f
if(u.c==null){x=1
break}u.m(new B.chk(u,s))
if(!d||s==null){x=1
break}for(o=J.a9(s);o.q();){t=o.gB(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga7(t).b:null}if(q!=null){p=u.c.T(y.q).f
o=A.f(q,null,null,null,null,null,null,null,null)
p.a2(new A.bK(o,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.x,null))
break}}case 1:return A.k(v,w)}})
return A.l($async$DT,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gDS(),n=q.d,m=n?1:0
if(n)n=D.bi9
else{n=y.p
x=A.a([D.csK,C.jH,D.agd,C.av],n)
w=p==null
if(w&&!q.f)x.push(O.aaC)
else if(w)x.push(new B.ajY(o,null))
else if(J.df(p))x.push(D.bO_)
else{w=A.a([],n)
for(v=A.ch(p,0,y.Y),u=J.a9(v.a),t=v.b,v=new A.aN(u,t,A.v(v).i("aN<1>"));v.q();){s=v.c
s=s>=0?new A.Q(t+s,u.gB(u)):A.ad(A.bk())
r=A.a([],n)
if(s.a>0)r.push(D.vS)
r.push(new B.aJ7(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.afg(o,D.bhQ,m,new B.chm(q),n,null)}}
B.ai1.prototype={
R(){return new B.ai2()}}
B.ai2.prototype={
aa(){this.am()
$.aC.d7$.push(this)
this.kp()},
p(){$.aC.iO(this)
this.a8()},
nT(d){if(d===C.fj)this.kp()},
kp(){var x=0,w=A.m(y.H),v,u=this,t
var $async$kp=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cXd(),$async$kp)
case 3:t=e
if(u.c==null){x=1
break}u.m(new B.col(u,t))
case 1:return A.k(v,w)}})
return A.l($async$kp,w)},
RN(){var x=0,w=A.m(y.H),v=this,u
var $async$RN=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.aa(u).ae("/cobrar",null,y.X),$async$RN)
case 2:if(v.c!=null)v.kp()
return A.k(null,w)}})
return A.l($async$RN,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gDS(),k=y.p,j=A.a([D.cuO,C.R,new B.Wj(290,!1,l,n),C.jH,I.LM,C.av],k),i=m==null
if(i&&!o.e)j.push(K.aaz)
else if(i)j.push(new B.ajY(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bOB)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.G)(x),++u){t=x[u].a
s=t[1]
r=A.a([],v)
q=t[2]
if(q!=null)r.push(q)
q=t[3]
if(q!=null)r.push(q===1?"1 pessoa":A.n(q)+" pessoas")
r=C.e.a_(r,", ")
q=t[3]
if(q!=null){t=t[0]
q=A.n(q)
q=t>0?""+t+" de "+q+" chegaram":"0 de "+q
p=q
q=t
t=p}else{t=t[0]
q=t===1?"1 chegou":""+t+" chegaram"
p=q
q=t
t=p}C.e.n(i,A.a([D.vS,new B.alN(s,r,t,q>0,n,n)],k))}i.push(D.vS)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.alN("Cobrado hoje",k,n,!1,E.cWx(m.b),n))
i.push(D.vS)
C.e.n(j,i)}return new B.afg(l,D.bGu,0,new B.com(o),j,n)}}
B.afg.prototype={
t(d){var x=this,w=null,v=A.aE(d,C.aI,y.w).w
return A.cu(w,C.bu,A.bL(!0,A.C9(A.d3(A.a([new A.H(C.iM,new A.cT(C.bb,w,w,A.iM(C.dR,!1,new B.bXS(d),"Voltar"),w),w),D.bOL,C.ag,A.m6(!1,32,20,x.f,x.e,x.d),C.bd,new A.H(C.bs,A.u(x.r,C.B,w,C.h,C.i),w)],y.p),w,new A.Y(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a5,!1),!0,w)}}
B.agh.prototype={
t(d){var x=null
return A.f(this.c,x,x,x,x,x,C.G,x,x)}}
B.ajY.prototype={
t(d){var x=null
return new A.H(C.rh,A.u(A.a([D.cep,new A.ao(A.cY(C.uj,x,x,this.c,x,x),x)],y.p),C.r,x,C.h,C.i),x)}}
B.alN.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.f(x.c,w,w,w,w,w,C.Q,w,w)],v),t=x.d
if(t.length!==0)u.push(A.f(t,w,w,w,w,w,C.G,w,w))
v=A.a([A.S(A.u(u,C.A,w,C.h,C.i),1),C.af],v)
u=x.e
if(u!=null){t=x.f?$.aJ:C.z
v.push(A.t(w,A.f(u,w,w,w,w,w,C.qa,w,w),C.m,t,w,w,w,w,w,C.em,w,w,w))}u=x.r
if(u!=null)v.push(A.f(u,w,w,w,w,w,C.Q,w,w))
return new A.H(C.bX,A.y(v,C.r,w,C.h,C.i,0,w),w)}}
B.alt.prototype={
t(d){var x=null,w=this.d?$.aJ:C.z
return A.t(x,A.f(this.c,x,x,x,x,x,C.qa,x,x),C.m,w,x,x,x,x,x,C.em,x,x,x)}}
B.aJ7.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.bY[A.d5(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.n(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.a_(k,", ")
k=m.z
t=k.length===0?n:C.e.ga7(k)
k=m.y
if(k!=null)s=new A.Q("Entrou \xe0s "+B.dt2(k),!0)
else if(t!=null){k=new A.Q("Chegou \xe0s "+B.dt2(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bWQ
else if(x)k=D.bVA
else k=m.f?D.bV4:D.bWn
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.t(C.E,j?D.aG4:A.u(A.a([A.f(""+A.as(l),n,n,n,n,n,D.c8f,n,n),C.an,A.f(C.aJ[A.ah(l)-1].toUpperCase(),n,n,n,n,n,C.qi,n,n)],y.p),C.r,n,C.h,C.I),C.m,C.ab,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.f(m.b,n,n,n,n,n,C.Q,n,n)],x)
if(u.length!==0)w.push(new A.H(N.DQ,A.f(u,n,n,n,n,n,C.G,n,n),n))
return new A.H(C.bM,A.y(A.a([k,C.dv,A.S(A.u(w,C.A,n,C.h,C.i),1),C.af,new B.alt(o,q,n)],x),C.r,n,C.h,C.i,0,n),n)}}
B.adn.prototype={
R(){return new B.ado(new A.a8(Date.now(),0,!1),C.ol)}}
B.ado.prototype={
aa(){var x=this
x.am()
$.aC.d7$.push(x)
x.kp()
x.as=A.qt(C.hC,new B.bKo(x))},
p(){var x,w=this
$.aC.iO(w)
x=w.Q
if(x!=null)x.aA(0)
x=w.as
if(x!=null)x.aA(0)
w.a8()},
nT(d){var x
if(d===C.fj)this.kp()
else if(d===C.nM){x=this.Q
if(x!=null)x.aA(0)}},
kp(){var x=0,w=A.m(y.H),v,u=this,t,s
var $async$kp=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aA(0)
x=3
return A.d(A.aYI(),$async$kp)
case 3:t=e
if(u.c==null){x=1
break}u.m(new B.bKm(u,t))
s=t==null?null:t.b
if(s==null)s=C.mo
u.Q=A.dA(s,u.gDS())
case 1:return A.k(v,w)}})
return A.l($async$kp,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gO().E($.b8(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.C(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.C(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.cp(new A.a8(Date.now(),0,!1)).a
v=x<0?0:C.j.es(C.l.aM(x,1000)/1000)
u=C.j.a5(C.l.aM(x,1000)/C.l.aM(q.z.a,1000),0,1)
t=C.j.a5(A.aE(d,C.dB,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.y(A.a([new A.cm(x,52,s,!1,!0,p),C.a0,A.S(A.u(A.a([A.f(w,p,1,C.M,p,p,C.bZ,p,p),D.coV],r),C.A,p,C.h,C.i),1)],r),C.r,p,C.h,C.i,0,p)
m=!m
if(m)x=A.azC(C.u,A.jp("/q/"+n.a),C.tF,C.tG,C.a5,"C\xf3digo QR da conta",t)
else x=q.x?A.zc(0,t,0,t):A.bX(A.u(A.a([C.aGf,C.av,D.cmN,new A.ao(A.cY(C.uj,p,p,q.gDS(),p,p),p)],r),C.r,p,C.h,C.I),p,p)
x=A.a([s,C.bd,A.bX(A.ay(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.bp,A.t(C.bb,A.aum(C.E,A.t(p,p,C.m,C.od,p,p,p,p,p,p,p,p,p),u),C.m,C.b9,p,p,p,4,p,p,p,p,p),C.O,A.y(A.a([A.S(A.f("Novo c\xf3digo em "+v+" s",p,p,p,p,p,D.cbM,p,p),1),D.cxw],r),C.r,p,C.h,C.i,0,p)],r))
return A.u(x,C.B,p,C.h,C.i)}}
B.aWc.prototype={}
B.aWy.prototype={}
B.aWE.prototype={}
B.Wj.prototype={
R(){return new B.aj_(B.dK2(D.asw,D.buW),null,null)}}
B.aj_.prototype={
gLB(){var x,w=this,v=w.e
if(v===$){x=A.ce(null,P.OL,null,null,w)
w.e!==$&&A.aQ()
w.e=x
v=x}return v},
aa(){this.am()
$.aC.d7$.push(this)},
bX(){var x,w,v=this
v.dL()
x=v.c
x.toString
if(A.aE(x,null,y.w).w.ax)v.gLB().cN(0)
else{x=v.gLB()
w=x.r
if(!(w!=null&&w.a!=null))x.aFK(0,!0)}},
nT(d){if(this.f)return
if(d===C.fj)this.d.jA(0)
else if(d===C.nM)this.d.cN(0)},
p(){var x=this
$.aC.iO(x)
x.gLB().p()
x.d.p()
x.aTk()},
Ev(d){return this.be2(d)},
be2(d){var x=0,w=A.m(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$Ev=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.e1A(t)
if(p==null){s=u.c.T(y.q).f
s.ZD()
s.a2(D.c3d)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cN(0),$async$Ev)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.aa(r).ae(m,null,y.X),$async$Ev)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jA(0),$async$Ev)
case 5:case 1:return A.k(v,w)}})
return A.l($async$Ev,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.V(16),s=x.d,r=y.p,q=A.bX(A.ay(A.bb(C.aj,A.a([D.bTt,A.eh(x.gLB(),new B.czH(x,u),w)],r),C.x,C.ao,w),u,u),w,w),p=A.V(999)
r=A.a([A.eN(t,A.ay(A.bb(C.aj,A.a([C.k4,new B.a6H(s,x.gbe1(),new B.czI(),w),q,A.bu(16,A.bX(A.t(w,D.cne,C.m,w,w,new A.J(C.u,w,A.aO(C.b9,C.K,1),p,w,w,C.y),w,w,w,C.em,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.d7,w),v,w))],r)
if(x.a.d)r.push(new A.ii(s,new B.czJ(x),w,w,y.n))
return A.u(r,C.B,w,C.h,C.i)}}
B.YC.prototype={
t(d){return D.aqW}}
B.aHz.prototype={
aY(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aD(),m=A.bd()
m.r=C.u.gu(0)
m.b=C.bP
m.c=4
m.d=C.jJ
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cP(n,C.aU,o,o,A.a([],v))
u.ar(new A.eV(2,44))
u.ar(new A.cQ(2,16))
u.AR(D.bMx,C.lG)
u.ar(new A.cQ(44,2))
d.dE(u,m)
u=new A.cP(n,C.aU,o,o,A.a([],v))
t=x-44
u.ar(new A.eV(t,2))
s=x-16
u.ar(new A.cQ(s,2))
r=x-2
u.AR(new A.K(r,16),C.lG)
u.ar(new A.cQ(r,44))
d.dE(u,m)
u=new A.cP(n,C.aU,o,o,A.a([],v))
q=w-44
u.ar(new A.eV(r,q))
p=w-16
u.ar(new A.cQ(r,p))
r=w-2
u.AR(new A.K(s,r),C.lG)
u.ar(new A.cQ(t,r))
d.dE(u,m)
v=new A.cP(n,C.aU,o,o,A.a([],v))
v.ar(new A.eV(44,r))
v.ar(new A.cQ(16,r))
v.AR(new A.K(2,p),C.lG)
v.ar(new A.cQ(2,q))
d.dE(v,m)},
ed(d){return!1}}
B.aWI.prototype={}
B.ank.prototype={
p(){var x=this,w=x.bx$
if(w!=null)w.a0(0,x.gfv())
x.bx$=null
x.a8()},
bL(){this.c5()
this.co()
this.fw()}}
B.asP.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a6H.prototype={
R(){return new B.aMl()}}
B.aMl.prototype={
bcF(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.ii(x,new B.cgW(this),null,null,y.n)},
ZN(){var x=0,w=A.m(y.H),v=this,u,t,s
var $async$ZN=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.fM(t,A.v(t).i("fM<1>")).a_0(s.d,!1,B.e18())
x=2
return A.d(u.jA(0),$async$ZN)
case 2:return A.k(null,w)}})
return A.l($async$ZN,w)},
NV(){var x=0,w=A.m(y.H),v=this,u
var $async$NV=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aA(0)
x=2
return A.d(y.r.b(u)?u:A.eM(u,y.H),$async$NV)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cN(0),$async$NV)
case 3:v.a.toString
return A.k(null,w)}})
return A.l($async$NV,w)},
aa(){var x,w=this
w.am()
x=w.a.c
w.d!==$&&A.bI()
w.d=x
w.ZN()},
p(){this.a8()
this.NV()},
nT(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.yZ}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jA(0)
break
case 2:w.cN(0)
break}}}
B.aWw.prototype={}
B.a6K.prototype={
boz(){var x=this
x.CW=$.IZ().gayC().a_0(new B.bm_(x),!1,new B.bm0(x))
x.cx=$.IZ().gaGj().iv(new B.bm1(x))
x.cy=$.IZ().gaHo().iv(new B.bm2(x))},
bd6(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aA(0)
w=x.cx
if(w!=null)w.aA(0)
w=x.cy
if(w!=null)w.aA(0)
x.cy=x.cx=x.CW=null
w=x.a
x.su(0,w.bxA(!1,w.r===C.jR?C.jR:C.adc))
return!0},
jA(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jA=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.yK(C.yY,A.yJ(null,null,C.yY.geA(0))))
if(s.a.e){x=1
break}r=C.Cq
q=new B.bDS(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.boz()
x=7
return A.d($.IZ().lo(0,q),$async$jA)
case 7:p=f
if(!s.db)s.su(0,s.a.bxW(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.af(l)
if(m instanceof A.ud){o=m
if(!s.db)s.su(0,s.a.bxY(C.Cq,o,!0,!1,C.aW,C.jR,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$jA,w)},
cN(d){var x=0,w=A.m(y.H),v=this
var $async$cN=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:x=v.bd6()?2:3
break
case 2:x=4
return A.d($.IZ().cN(0),$async$cN)
case 4:case 3:return A.k(null,w)}})
return A.l($async$cN,w)},
tE(){var x=0,w=A.m(y.H),v,u=this,t
var $async$tE=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ad(A.yK(C.a3l,A.yJ(null,null,C.a3l.geA(0))))
if(u.db)A.ad(A.yK(C.yY,A.yJ(null,null,C.yY.geA(0))))
if(!t.e){x=1
break}if(t.r===C.jR){x=1
break}x=3
return A.d($.IZ().tE(),$async$tE)
case 3:case 1:return A.k(v,w)}})
return A.l($async$tE,w)},
p(){var x=0,w=A.m(y.H),v,u=this
var $async$p=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.b0(0)
u.fF()
x=3
return A.d($.IZ().p(),$async$p)
case 3:case 1:return A.k(v,w)}})
return A.l($async$p,w)}}
B.yL.prototype={
Nx(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.yL(w,v,f,u,t,s,r,k==null?x.w:k)},
bxW(d,e,f,g,h,i){return this.Nx(d,e,null,f,g,h,i,null)},
bxY(d,e,f,g,h,i,j){return this.Nx(null,d,e,f,g,h,i,j)},
bxj(d){var x=null
return this.Nx(x,x,x,x,x,x,x,d)},
bxd(d){var x=null
return this.Nx(x,x,x,x,x,x,d,x)},
bxA(d,e){var x=null
return this.Nx(x,x,x,x,d,x,e,x)}}
B.aBo.prototype={
t(d){var x=null,w=A.a([D.bND],y.p)
w.push(A.f(C.kt.geA(0),x,x,x,x,x,C.abS,x,x))
return A.hn(A.bX(A.u(w,C.r,x,C.h,C.I),x,x),C.at,!0)}}
B.bDS.prototype={
a0y(){var x,w,v=this,u=A.P(y.N,y.X)
u.k(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a7(x).i("av<1,w>")
x=A.Z(new A.av(x,new B.bDT(),w),w.i("aS.E"))
u.k(0,"formats",x)}u.k(0,"returnImage",!1)
u.k(0,"speed",v.c.c)
u.k(0,"timeout",v.d)
u.k(0,"torch",!1)
u.k(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["F<~>()","F<~>({announce:B})","F<~>(mZ)","YC(L,ud,e?)","cv(L,yL,e?)","e(L,yL,e?)","~(R,cl)"])
B.cYq.prototype={
$1(d){return new L.GA(M.zk,d,this.a)},
$S:1398}
B.cYn.prototype={
$1(d){return this.a.$0()},
$S:164}
B.cYo.prototype={
$1(d){return this.a.$0()},
$S:164}
B.cYp.prototype={
$1(d){return this.a.$0()},
$S:164}
B.b8L.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:129}
B.cho.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aA(0)
x.w=A.dA(C.el,new B.chn(x))},
$S:0}
B.chn.prototype={
$0(){return this.a.DT(!0)},
$S:0}
B.chk.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.chm.prototype={
$1(d){var x=this.a
return x.m(new B.chl(x,d))},
$S:8}
B.chl.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.col.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.com.prototype={
$1(d){if(d===1)this.a.RN()},
$S:8}
B.bXS.prototype={
$0(){return A.hT(this.a,!1)},
$S:0}
B.bKo.prototype={
$1(d){var x=this.a
if(x.c!=null)x.m(new B.bKn())},
$S:57}
B.bKn.prototype={
$0(){},
$S:0}
B.bKm.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.a8(w,0,!1).cr(v)
u.z=v>3e7?x:C.ol}},
$S:0}
B.czI.prototype={
$3(d,e,f){return D.csX},
$S:z+3}
B.czH.prototype={
$2(d,e){var x=null,w=this.a.gLB().x
w===$&&A.b()
return A.bu(x,A.t(x,x,C.m,C.od,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:266}
B.czJ.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jR)return C.ac
x=t===C.add
t=x?C.e5:C.f3
w=A.V(999)
v=x?"Ligada":"Desligada"
return new A.H(G.OY,A.bf(u,!0,u,A.fH(!1,u,!0,A.t(u,A.y(A.a([D.aCo,A.t(u,A.f(v,u,u,u,u,u,A.aF(u,u,x?C.e7:C.ce,u,u,u,u,u,u,u,u,12,u,u,C.C,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.m,u,u,new A.J(t,u,u,w,u,u,C.y),u,u,u,C.em,u,u,u)],y.p),C.r,u,C.h,C.i,0,u),C.m,u,C.iA,H.uZ,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbJw(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a9,u),u)},
$S:z+4}
B.cgW.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.aqX}x=e.c
if(x!=null){w=new B.aBo(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.ja(new B.cgV(this.a,e))},
$S:z+5}
B.cgV.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.bcF(u,e)
v.a.toString
x=u.f
v=A.an(1/0,e.a,e.b)
u=A.an(1/0,e.c,e.d)
w=A.pJ(A.Hf(A.rf(C.E,A.ay($.IZ().ayI(),x.b,x.a),C.m,C.b5),new A.ai(v,u)),C.x,null)
return w},
$S:126}
B.bm_.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.D(0,d)},
$S:1399}
B.bm0.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.oV(d)},
$S:76}
B.bm1.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bxd(d))},
$S:1400}
B.bm2.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bxj(d))},
$S:68}
B.bDT.prototype={
$1(d){return d.c},
$S:1401};(function aliases(){var x=B.ank.prototype
x.aTk=x.p})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.ahj.prototype,"gDS",0,0,null,["$1$announce","$0"],["DT","kp"],1,0,0)
w(B.ai2.prototype,"gDS","kp",0)
w(B.ado.prototype,"gDS","kp",0)
v(B.aj_.prototype,"gbe1","Ev",2)
u(B,"e18","dK5",6)
var t
w(t=B.a6K.prototype,"gbJw","tE",0)
w(t,"geG","p",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.R,[B.ayw,B.Vk,B.yL,B.bDS])
v(A.bo,[B.cYq,B.cYn,B.cYo,B.cYp,B.b8L,B.chm,B.com,B.bKo,B.czI,B.czJ,B.cgW,B.bm_,B.bm0,B.bm1,B.bm2,B.bDT])
u(B.Kt,A.eq)
v(A.I,[B.ahi,B.ai1,B.Wj,B.a6H])
v(A.a_,[B.aWy,B.aWE,B.aWI,B.aWw])
u(B.ahj,B.aWy)
v(A.bN,[B.cho,B.chn,B.chk,B.chl,B.col,B.bXS,B.bKn,B.bKm])
u(B.ai2,B.aWE)
v(A.C,[B.afg,B.agh,B.ajY,B.alN,B.alt,B.aJ7,B.YC,B.aBo])
u(B.adn,A.dC)
u(B.aWc,A.dx)
u(B.ado,B.aWc)
u(B.ank,B.aWI)
u(B.aj_,B.ank)
v(A.cf,[B.czH,B.cgV])
u(B.aHz,A.tK)
u(B.asP,A.f9)
u(B.aMl,B.aWw)
u(B.a6K,A.cM)
x(B.aWc,A.eL)
x(B.aWy,A.eL)
x(B.aWE,A.eL)
x(B.aWI,A.eL)
w(B.ank,A.hu)
x(B.aWw,A.eL)})()
A.bp(b.typeUniverse,JSON.parse('{"ahi":{"I":[],"e":[]},"ai1":{"I":[],"e":[]},"adn":{"I":[],"e":[]},"Kt":{"I":[],"e":[]},"ahj":{"a_":["ahi"],"eL":[]},"ai2":{"a_":["ai1"],"eL":[]},"afg":{"C":[],"e":[]},"agh":{"C":[],"e":[]},"ajY":{"C":[],"e":[]},"alN":{"C":[],"e":[]},"alt":{"C":[],"e":[]},"aJ7":{"C":[],"e":[]},"ado":{"a_":["adn"],"eL":[]},"Wj":{"I":[],"e":[]},"YC":{"C":[],"e":[]},"aj_":{"a_":["Wj"],"eL":[]},"aHz":{"aX":[]},"a6H":{"I":[],"e":[]},"aMl":{"a_":["a6H"],"eL":[]},"a6K":{"cM":["yL"],"aX":[]},"aBo":{"C":[],"e":[]}}'))
var y=(function rtii(){var x=A.A
return{D:x("cG"),r:x("F<~>"),k:x("o<l0>"),x:x("o<dV>"),G:x("o<Vk>"),v:x("o<h0>"),S:x("o<+at,partner(a8,c)>"),I:x("o<+arrived,event,number,people(w,c,c?,w?)>"),s:x("o<c>"),p:x("o<e>"),j:x("r<@>"),f:x("a4<@,@>"),w:x("dr"),Y:x("Vk"),N:x("c"),n:x("ii<yL>"),J:x("kR<mZ>"),q:x("de"),z:x("@"),t:x("r<Vk>?"),g:x("r<@>?"),X:x("R?"),u:x("ayw?"),E:x("ta?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.agd=new A.lq("D\xe1 entrada em",null)
D.caP=new A.N(!0,C.u,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.chy=new A.z("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.caP,C.a4,null,null,null,null,null,null)
D.bO7=new A.H(C.jo,D.chy,null)
D.alE=new A.e6(C.E,null,null,D.bO7,null)
D.aqW=new A.kF(C.ce,!0,D.alE,null)
D.aqX=new A.kF(C.at,!0,null,null)
D.asw=new B.asP(0,0,"noDuplicates")
D.asx=new B.asP(1,1,"normal")
D.vS=new A.k9(0.5,0.5,null,null,C.b9,null)
D.cod=new A.z("Lanterna",null,C.c0,null,null,null,null,null,null,null)
D.aCo=new A.b3(1,C.ad,D.cod,null)
D.aG4=new A.aU(C.ln,22,C.z,null,null,null)
D.aL5=new A.dV("O meu QR",0,!1,!1)
D.RP=new A.dV("Scannear",0,!1,!1)
D.bhQ=x([D.aL5,D.RP],y.x)
D.cuN=new B.agh("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bU2=new B.Wj(420,!0,null,null)
D.bi9=x([D.cuN,C.R,D.bU2],y.p)
D.buW=x([C.uQ],y.k)
D.cyg=x([],y.k)
D.bCc=x([],y.G)
D.aL6=new A.dV("Cobrar",0,!1,!1)
D.bGu=x([D.RP,D.aL6],y.x)
D.bMx=new A.K(16,2)
D.aER=new A.b1(57911,"MaterialIcons",null,!1)
D.aFe=new A.aU(D.aER,null,C.u,null,null,null)
D.bND=new A.H(C.OW,D.aFe,null)
D.ckf=new A.z("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.c0,null,null,null,null,null,null,null)
D.bO_=new A.H(C.rh,D.ckf,null)
D.cpd=new A.z("Sem marca\xe7\xf5es para hoje.",null,C.c0,null,null,null,null,null,null,null)
D.bOB=new A.H(C.bM,D.cpd,null)
D.chG=new A.z("Entrada",null,C.fJ,null,null,null,null,null,null,null)
D.bOL=new A.H(F.Pr,D.chG,null)
D.ctO=new B.aHz(null)
D.as4=new A.tJ(D.ctO,null,C.aW,null,null)
D.bTt=new A.ee(0,0,0,0,null,null,D.as4,null)
D.bV4=new A.Q("Bilhete",!1)
D.bVA=new A.Q("Organizas",!1)
D.bWn=new A.Q("Por entrar",!1)
D.bWQ=new A.Q("Sem bilhete pago",!1)
D.cfG=new A.z("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c3d=new A.bK(D.cfG,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.x,null)
D.c8f=new A.N(!0,C.z,null,null,null,null,20,C.C,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cbM=new A.N(!0,C.a_,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.cp,null,null)
D.cep=new A.z("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.c0,C.a4,null,null,null,null,null,null)
D.cmN=new A.z("Sem liga\xe7\xe3o",null,C.G,null,null,null,null,null,null,null)
D.cne=new A.z("\xc0 procura de um QR\u2026",null,C.hs,null,null,null,null,null,null,null)
D.coV=new A.z("Um QR para todos os eventos",null,C.G,null,null,null,null,null,null,null)
D.csK=new B.adn(null)
D.csX=new B.YC(null)
D.cuO=new B.agh("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cvX=new B.ahi(null)
D.cwb=new B.ai1(null)
D.cxw=new B.alt("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["MRvk4WzWd5G3bXK4Lvkz8HuDdqo="]=a.current})($__dart_deferred_initializers__);