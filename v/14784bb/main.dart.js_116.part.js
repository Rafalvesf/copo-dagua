((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,B={
dO4(d){var x,w,v=A.aT("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fo(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aN9(w,x)},
cKh(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cKh=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.hW("partner_today",y.z),$async$cKh)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.ak(o==null?C.ai:o)
while(o.q()){q=o.gD(o)
if(p.b(q)){n=J.i(q,"event")
n=A.p(n==null?"Evento":n)
m=A.x(J.i(q,"booking_number"))
l=A.aC(J.i(q,"people"))
l=l==null?null:C.l.G(l)
k=A.aC(J.i(q,"arrived"))
k=k==null?null:C.l.G(k)
if(k==null)k=0
J.bf(r,new A.aNB([k,n,m,l]))}}p=A.aC(J.i(s,"charged_cents"))
p=p==null?null:C.l.G(p)
if(p==null)p=0
o=A.aC(J.i(s,"charged_count"))
o=o==null?null:C.l.G(o)
if(o==null)o=0
v=new B.avZ(r,p,o)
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
return A.m($async$cKh,w)},
avZ:function avZ(d,e,f){this.a=d
this.b=e
this.c=f},
dvN(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
g=A.p(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cM(A.p(x==null?"":x))
w=A.x(j.h(d,"location"))
v=J.o(j.h(d,"role"),"organizer")
u=J.o(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.x(J.i(i,"status")):k
if(s){s=A.aC(J.i(i,"quantity"))
s=s==null?k:C.l.G(s)
if(s==null)s=1}else s=1
q=A.aC(j.h(d,"table"))
q=q==null?k:C.l.G(q)
p=j.h(d,"checked_in_at")
p=A.cM(A.p(p==null?"":p))
p=p==null?k:p.cW()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.ak(j==null?C.ai:j)
while(j.q()){n=j.gD(j)
if(t.b(n)&&A.cM(A.p(J.i(n,"at")))!=null){m=J.a6(n)
l=m.h(n,"partner")
l=A.p(l==null?"Parceiro":l)
o.push(new A.aMY(A.d9(A.p(m.h(n,"at"))).cW(),l))}}return new B.Ud(h,g,x,w,v,u,r,s,q,p,o)},
cKf(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cKf=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.hW("my_entries",y.z),$async$cKf)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ak(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bf(r,B.dvN(q))}v=r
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
return A.m($async$cKf,w)},
dNm(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbq().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cLs(w)
u=u.ch
u===$&&A.b()
return u.LW(0,"entries-"+w,C.yw).NO(new B.cLp(d),C.GL,x.$1("user_id"),v,"event_checkins").NO(new B.cLq(d),C.GL,x.$1("user_id"),v,"booking_arrivals").NO(new B.cLr(d),C.GM,x.$1("buyer_id"),v,"event_tickets").PC(0)},
Ud:function Ud(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cLs:function cLs(d){this.a=d},
cLp:function cLp(d){this.a=d},
cLq:function cLq(d){this.a=d},
cLr:function cLr(d){this.a=d},
dsl(){return new B.Jv(null)},
dez(d){return C.f.aP(C.j.k(A.ho(d)),2,"0")+":"+C.f.aP(C.j.k(A.h8(d)),2,"0")},
Jv:function Jv(d){this.a=d},
b5u:function b5u(){},
aff:function aff(d){this.a=d},
afg:function afg(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
cbg:function cbg(d){this.a=d},
cbf:function cbf(d){this.a=d},
cbc:function cbc(d,e){this.a=d
this.b=e},
cbe:function cbe(d){this.a=d},
cbd:function cbd(d,e){this.a=d
this.b=e},
afT:function afT(d){this.a=d},
afU:function afU(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cgZ:function cgZ(d,e){this.a=d
this.b=e},
ch_:function ch_(d){this.a=d},
adv:function adv(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bVx:function bVx(d){this.a=d},
aeq:function aeq(d,e){this.c=d
this.a=e},
ahH:function ahH(d,e){this.c=d
this.a=e},
ajn:function ajn(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aj5:function aj5(d,e,f){this.c=d
this.d=e
this.a=f},
aGO:function aGO(d,e){this.c=d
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
bHM:function bHM(d){this.a=d},
bHL:function bHL(){},
bHK:function bHK(d,e){this.a=d
this.b=e},
aTh:function aTh(){},
aTD:function aTD(){},
aTI:function aTI(){},
Va:function Va(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agL:function agL(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.eb$=e
_.bD$=f
_.c=_.a=null},
cr3:function cr3(){},
cr2:function cr2(d,e){this.a=d
this.b=e},
cr4:function cr4(d){this.a=d},
Xy:function Xy(d){this.a=d},
aFg:function aFg(d){this.a=d},
aTM:function aTM(){},
akJ:function akJ(){},
apX:function apX(d,e,f){this.c=d
this.a=e
this.b=f},
dvD(d,e){},
a5_:function a5_(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aJL:function aJL(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
caP:function caP(d){this.a=d},
caO:function caO(d,e){this.a=d
this.b=e},
aTB:function aTB(){},
dvA(d,e){var x=null,w=d===D.aqb?250:0
return new B.a52(d,w,e,new A.lp(x,x,y.J),new B.xX(x,C.Bl,x,!1,!1,C.aV,C.jv,1),$.ab())},
a52:function a52(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.X$=0
_.a0$=i
_.aG$=_.bt$=0},
bix:function bix(d){this.a=d},
biy:function biy(d){this.a=d},
biz:function biz(d){this.a=d},
biA:function biA(d){this.a=d},
xX:function xX(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
ayW:function ayW(d){this.a=d},
bBz:function bBz(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bBA:function bBA(){}},D,G,E,H,I,K,L,M,N,O
J=c[1]
A=c[0]
C=c[2]
F=c[271]
B=a.updateHolder(c[13],B)
D=c[268]
G=c[85]
E=c[274]
H=c[191]
I=c[270]
K=c[123]
L=c[231]
M=c[272]
N=c[269]
O=c[273]
B.avZ.prototype={}
B.Ud.prototype={}
B.Jv.prototype={
b8(d,e){var x=y.E
return e.F(A.cy($.bc(),new B.b5u(),y.D,x),x)===C.dm?D.coa:D.cnW}}
B.aff.prototype={
R(){return new B.afg()}}
B.afg.prototype={
ag(){var x=this
x.aq()
$.az.b3$.push(x)
x.kf()
x.r=B.dNm(new B.cbg(x))},
m(){var x,w,v=this
$.az.iu(v)
x=v.w
if(x!=null)x.aK(0)
x=v.r
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.y3(x)}v.a8()},
nc(d){if(d===C.ev)this.kf()},
D2(d){return this.b6V(d)},
kf(){return this.D2(!1)},
b6V(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$D2=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.F(y.N,y.Y)
o=u.e
o=J.ak(o==null?D.byH:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cKf(),$async$D2)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.cbc(u,s))
if(!d||s==null){x=1
break}for(o=J.ak(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga5(t).b:null}if(q!=null){p=u.c.O(y.q).f
o=A.h(q,null,null,null,null,null,null,null)
p.a3(new A.bK(o,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$D2,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gD1(),n=q.d,m=n?1:0
if(n)n=D.bf1
else{n=y.p
x=A.a([D.cl4,C.jj,D.ae2,C.aD],n)
w=p==null
if(w&&!q.f)x.push(N.a8C)
else if(w)x.push(new B.ahH(o,null))
else if(J.dE(p))x.push(D.bKg)
else{w=A.a([],n)
for(v=A.dc(p,0,y.Y),u=J.ak(v.a),t=v.b,v=new A.bl(u,t,A.u(v).i("bl<1>"));v.q();){s=v.c
s=s>=0?new A.W(t+s,u.gD(u)):A.ag(A.bI())
r=A.a([],n)
if(s.a>0)r.push(D.uL)
r.push(new B.aGO(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.adv(o,D.bwI,m,new B.cbe(q),n,null)}}
B.afT.prototype={
R(){return new B.afU()}}
B.afU.prototype={
ag(){this.aq()
$.az.b3$.push(this)
this.kf()},
m(){$.az.iu(this)
this.a8()},
nc(d){if(d===C.ev)this.kf()},
kf(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kf=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cKh(),$async$kf)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.cgZ(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kf,w)},
Qo(){var x=0,w=A.n(y.H),v=this,u
var $async$Qo=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ae(u).ad("/cobrar",null,y.X),$async$Qo)
case 2:if(v.c!=null)v.kf()
return A.l(null,w)}})
return A.m($async$Qo,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gD1(),k=y.p,j=A.a([D.cmQ,C.V,new B.Va(290,!1,l,n),C.jj,D.ae0,C.aD],k),i=m==null
if(i&&!o.e)j.push(I.a8z)
else if(i)j.push(new B.ahH(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bKJ)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.H)(x),++u){t=x[u].a
s=t[1]
r=A.a([],v)
q=t[2]
if(q!=null)r.push(q)
q=t[3]
if(q!=null)r.push(q===1?"1 pessoa":A.p(q)+" pessoas")
r=C.e.a2(r,", ")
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
t=p}C.e.n(i,A.a([D.uL,new B.ajn(s,r,t,q>0,n,n)],k))}i.push(D.uL)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.ajn("Cobrado hoje",k,n,!1,G.cJE(m.b),n))
i.push(D.uL)
C.e.n(j,i)}return new B.adv(l,D.bxi,0,new B.ch_(o),j,n)}}
B.adv.prototype={
t(d){var x=this,w=null,v=A.aP(d,C.b2,y.w).w
return A.cO(w,C.bv,A.bF(!0,A.FY(A.d6(A.a([new A.P(C.i9,new A.dt(C.bl,w,w,A.kz(C.fj,!1,new B.bVx(d),"Voltar"),w),w),D.bKT,C.ad,A.a4B(x.f,x.e,x.d),C.bn,new A.P(C.bx,A.w(x.r,C.E,C.h,C.k),w)],y.p),w,new A.Z(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.Y,!1),!0,w)}}
B.aeq.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.L,x,x)}}
B.ahH.prototype={
t(d){var x=null
return new A.P(C.qa,A.w(A.a([D.c8v,new A.an(A.cT(C.t8,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.k),x)}}
B.ajn.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.h(x.c,w,w,w,w,C.a5,w,w)],v),t=x.d
if(t.length!==0)u.push(A.h(t,w,w,w,w,C.L,w,w))
v=A.a([A.a_(A.w(u,C.G,C.h,C.k),1),C.ae],v)
u=x.e
if(u!=null){t=x.f?$.ay:C.y
v.push(A.y(w,A.h(u,w,w,w,w,C.zh,w,w),C.r,t,w,w,w,w,w,C.dP,w,w,w))}u=x.r
if(u!=null)v.push(A.h(u,w,w,w,w,C.a5,w,w))
return new A.P(C.cv,A.J(v,C.u,C.h,C.k,0,w),w)}}
B.aj5.prototype={
t(d){var x=null,w=this.d?$.ay:C.y
return A.y(x,A.h(this.c,x,x,x,x,C.zh,x,x),C.r,w,x,x,x,x,x,C.dP,x,x,x)}}
B.aGO.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.ci[A.e2(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.p(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.a2(k,", ")
k=m.z
t=k.length===0?n:C.e.ga5(k)
k=m.y
if(k!=null)s=new A.W("Entrou \xe0s "+B.dez(k),!0)
else if(t!=null){k=new A.W("Chegou \xe0s "+B.dez(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bSj
else if(x)k=D.bRi
else k=m.f?D.bQP:D.bRX
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.y(C.H,j?D.aDu:A.w(A.a([A.h(""+A.aw(l),n,n,n,n,D.c2J,n,n),C.aL,A.h(C.bb[A.ap(l)-1].toUpperCase(),n,n,n,n,F.t6,n,n)],y.p),C.u,C.h,C.I),C.r,C.al,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.h(m.b,n,n,n,n,C.a5,n,n)],x)
if(u.length!==0)w.push(new A.P(M.CL,A.h(u,n,n,n,n,C.L,n,n),n))
return new A.P(C.eB,A.J(A.a([k,C.dz,A.a_(A.w(w,C.G,C.h,C.k),1),C.ae,new B.aj5(o,q,n)],x),C.u,C.h,C.k,0,n),n)}}
B.abK.prototype={
R(){return new B.abL(new A.aa(Date.now(),0,!1),C.lI)}}
B.abL.prototype={
ag(){var x=this
x.aq()
$.az.b3$.push(x)
x.kf()
x.as=A.rp(C.hE,new B.bHM(x))},
m(){var x,w=this
$.az.iu(w)
x=w.Q
if(x!=null)x.aK(0)
x=w.as
if(x!=null)x.aK(0)
w.a8()},
nc(d){var x
if(d===C.ev)this.kf()
else if(d===C.mV){x=this.Q
if(x!=null)x.aK(0)}},
kf(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kf=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aK(0)
x=3
return A.d(A.aVE(),$async$kf)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bHK(u,t))
s=t==null?null:t.b
if(s==null)s=C.kB
u.Q=A.dh(s,u.gD1())
case 1:return A.l(v,w)}})
return A.m($async$kf,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gP().F($.bc(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.c0(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.l.eD(C.j.aJ(x,1000)/1000)
u=C.l.ah(C.j.aJ(x,1000)/C.j.aJ(q.z.a,1000),0,1)
t=C.l.ah(A.aP(d,C.dp,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.J(A.a([new A.cj(x,52,s,!1,!0,p),C.ag,A.a_(A.w(A.a([A.h(w,1,C.R,p,p,C.cb,p,p),D.chj],r),C.G,C.h,C.k),1)],r),C.u,C.h,C.k,0,p)
m=!m
if(m)x=A.ax8(C.t,A.ki("/q/"+n.a),C.yn,C.yo,C.Y,"C\xf3digo QR da conta",t)
else x=q.x?A.Bq(0,t,0,t):A.bV(A.w(A.a([C.aDF,C.aD,D.cft,new A.an(A.cT(C.t8,p,p,q.gD1(),p,p),p)],r),C.u,C.h,C.I),p,p)
x=A.a([s,C.bn,A.bV(A.aB(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.bS,A.y(C.bl,A.arH(C.H,A.y(p,p,C.r,C.ui,p,p,p,p,p,p,p,p,p),p,u),C.r,C.bg,p,p,p,4,p,p,p,p,p),C.M,A.J(A.a([A.a_(A.h("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c60,p,p),1),D.cpo],r),C.u,C.h,C.k,0,p)],r))
return A.w(x,C.E,C.h,C.k)}}
B.aTh.prototype={}
B.aTD.prototype={}
B.aTI.prototype={}
B.Va.prototype={
R(){return new B.agL(B.dvA(D.aqa,D.brN),null,null)}}
B.agL.prototype={
gKj(){var x,w=this,v=w.e
if(v===$){x=A.cF(null,O.MU,null,null,w)
w.e!==$&&A.b2()
w.e=x
v=x}return v},
ag(){this.aq()
$.az.b3$.push(this)},
bX(){var x,w,v=this
v.dF()
x=v.c
x.toString
if(A.aP(x,null,y.w).w.ax)v.gKj().cX(0)
else{x=v.gKj()
w=x.r
if(!(w!=null&&w.a!=null))x.aCk(0,!0)}},
nc(d){if(this.f)return
if(d===C.ev)this.d.jz(0)
else if(d===C.mV)this.d.cX(0)},
m(){var x=this
$.az.iu(x)
x.gKj().m()
x.d.m()
x.aPr()},
DB(d){return this.b8S(d)},
b8S(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$DB=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dO4(t)
if(p==null){s=u.c.O(y.q).f
s.XN()
s.a3(D.bZf)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cX(0),$async$DB)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ae(r).ad(m,null,y.X),$async$DB)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jz(0),$async$DB)
case 5:case 1:return A.l(v,w)}})
return A.m($async$DB,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a5(16),s=x.d,r=y.p,q=A.bV(A.aB(A.bH(C.au,A.a([D.bPo,A.eX(x.gKj(),new B.cr2(x,u),w)],r),C.x,C.ay,w),u,u),w,w),p=A.a5(999)
r=A.a([A.i5(t,A.aB(A.bH(C.au,A.a([C.iQ,new B.a5_(s,x.gb8R(),new B.cr3(),w),q,A.c9(16,A.bV(A.y(w,D.cfP,C.r,w,w,new A.S(C.t,w,A.aY(C.bg,1),p,w,w,C.z),w,w,w,C.dP,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.dS,w),v,w))],r)
if(x.a.d)r.push(new A.jy(s,new B.cr4(x),w,w,y.n))
return A.w(r,C.E,C.h,C.k)}}
B.Xy.prototype={
t(d){return D.aoO}}
B.aFg.prototype={
b1(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aE(),m=A.be()
m.r=C.t.gv(0)
m.b=C.bR
m.c=4
m.d=C.jo
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cP(n,C.aS,o,o,A.a([],v))
u.ar(new A.f8(2,44))
u.ar(new A.cW(2,16))
u.Ag(D.bIR,C.kW)
u.ar(new A.cW(44,2))
d.e_(u,m)
u=new A.cP(n,C.aS,o,o,A.a([],v))
t=x-44
u.ar(new A.f8(t,2))
s=x-16
u.ar(new A.cW(s,2))
r=x-2
u.Ag(new A.L(r,16),C.kW)
u.ar(new A.cW(r,44))
d.e_(u,m)
u=new A.cP(n,C.aS,o,o,A.a([],v))
q=w-44
u.ar(new A.f8(r,q))
p=w-16
u.ar(new A.cW(r,p))
r=w-2
u.Ag(new A.L(s,r),C.kW)
u.ar(new A.cW(t,r))
d.e_(u,m)
v=new A.cP(n,C.aS,o,o,A.a([],v))
v.ar(new A.f8(44,r))
v.ar(new A.cW(16,r))
v.Ag(new A.L(2,p),C.kW)
v.ar(new A.cW(2,q))
d.e_(v,m)},
dZ(d){return!1}}
B.aTM.prototype={}
B.akJ.prototype={
m(){var x=this,w=x.bD$
if(w!=null)w.a1(0,x.gfY())
x.bD$=null
x.a8()},
bT(){this.ct()
this.cO()
this.fZ()}}
B.apX.prototype={
I(){return"DetectionSpeed."+this.b}}
B.a5_.prototype={
R(){return new B.aJL()}}
B.aJL.prototype={
b7J(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.jy(x,new B.caP(this),null,null,y.n)},
XX(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$XX=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hc(t,A.u(t).i("hc<1>")).Y9(s.d,!1,B.dNH())
x=2
return A.d(u.jz(0),$async$XX)
case 2:return A.l(null,w)}})
return A.m($async$XX,w)},
MA(){var x=0,w=A.n(y.H),v=this,u
var $async$MA=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aK(0)
x=2
return A.d(y.r.b(u)?u:A.ea(u,y.H),$async$MA)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cX(0),$async$MA)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$MA,w)},
ag(){var x,w=this
w.aq()
x=w.a.c
w.d!==$&&A.bB()
w.d=x
w.XX()},
m(){this.a8()
this.MA()},
nc(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.xS}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jz(0)
break
case 2:w.cX(0)
break}}}
B.aTB.prototype={}
B.a52.prototype={
biw(){var x=this
x.CW=$.I6().gavu().Y9(new B.bix(x),!1,new B.biy(x))
x.cx=$.I6().gaCU().lb(new B.biz(x))
x.cy=$.I6().gaDZ().lb(new B.biA(x))},
b82(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aK(0)
w=x.cx
if(w!=null)w.aK(0)
w=x.cy
if(w!=null)w.aK(0)
x.cy=x.cx=x.CW=null
w=x.a
x.sv(0,w.br7(!1,w.r===C.jv?C.jv:C.abh))
return!0},
jz(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jz=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.xW(C.xR,A.xV(null,null,C.xR.geR(0))))
if(s.a.e){x=1
break}r=C.Bl
q=new B.bBz(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.biw()
x=7
return A.d($.I6().ll(0,q),$async$jz)
case 7:p=f
if(!s.db)s.sv(0,s.a.brs(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tx){o=m
if(!s.db)s.sv(0,s.a.bru(C.Bl,o,!0,!1,C.aV,C.jv,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jz,w)},
cX(d){var x=0,w=A.n(y.H),v=this
var $async$cX=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b82()?2:3
break
case 2:x=4
return A.d($.I6().cX(0),$async$cX)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cX,w)},
tH(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tH=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ag(A.xW(C.a1j,A.xV(null,null,C.a1j.geR(0))))
if(u.db)A.ag(A.xW(C.xR,A.xV(null,null,C.xR.geR(0))))
if(!t.e){x=1
break}if(t.r===C.jv){x=1
break}x=3
return A.d($.I6().tH(),$async$tH)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tH,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.ha()
x=3
return A.d($.I6().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.xX.prototype={
Mb(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.xX(w,v,f,u,t,s,r,k==null?x.w:k)},
br7(d,e){var x=null
return this.Mb(x,x,x,x,d,x,e,x)},
brs(d,e,f,g,h,i){return this.Mb(d,e,null,f,g,h,i,null)},
bru(d,e,f,g,h,i,j){return this.Mb(null,d,e,f,g,h,i,j)},
bqS(d){var x=null
return this.Mb(x,x,x,x,x,x,x,d)},
bqN(d){var x=null
return this.Mb(x,x,x,x,x,x,d,x)}}
B.ayW.prototype={
t(d){var x=null,w=A.a([D.bK2],y.p)
w.push(A.h(C.k4.geR(0),x,x,x,x,C.a9W,x,x))
return A.jZ(A.bV(A.w(w,C.u,C.h,C.I),x,x),C.ao,!0)}}
B.bBz.prototype={
ZQ(){var x,w,v=this,u=A.F(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("am<1,v>")
x=A.V(new A.am(x,new B.bBA(),w),w.i("aV.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["D<~>()","D<~>({announce:B})","D<~>(mG)","Xy(M,tx,e?)","cm(M,xX,e?)","e(M,xX,e?)","~(N,ce)"])
B.cLs.prototype={
$1(d){return new K.FG(L.yi,d,this.a)},
$S:1387}
B.cLp.prototype={
$1(d){return this.a.$0()},
$S:145}
B.cLq.prototype={
$1(d){return this.a.$0()},
$S:145}
B.cLr.prototype={
$1(d){return this.a.$0()},
$S:145}
B.b5u.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:133}
B.cbg.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aK(0)
x.w=A.dh(C.em,new B.cbf(x))},
$S:0}
B.cbf.prototype={
$0(){return this.a.D2(!0)},
$S:0}
B.cbc.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.cbe.prototype={
$1(d){var x=this.a
return x.p(new B.cbd(x,d))},
$S:11}
B.cbd.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.cgZ.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.ch_.prototype={
$1(d){if(d===1)this.a.Qo()},
$S:11}
B.bVx.prototype={
$0(){return A.i2(this.a,!1)},
$S:0}
B.bHM.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bHL())},
$S:55}
B.bHL.prototype={
$0(){},
$S:0}
B.bHK.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).dK(v)
u.z=v>3e7?x:C.lI}},
$S:0}
B.cr3.prototype={
$3(d,e,f){return D.cld},
$S:z+3}
B.cr2.prototype={
$2(d,e){var x=null,w=this.a.gKj().x
w===$&&A.b()
return A.c9(x,A.y(x,x,C.r,C.ui,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:218}
B.cr4.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jv)return C.a9
x=t===C.abi
t=x?C.dt:C.ey
w=A.a5(999)
v=x?"Ligada":"Desligada"
return new A.P(D.arA,A.bq(u,!0,u,A.fy(!1,u,!0,A.y(u,A.J(A.a([D.azM,A.y(u,A.h(v,u,u,u,u,A.aM(u,u,x?C.dM:C.cl,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.r,u,u,new A.S(t,u,u,w,u,u,C.z),u,u,u,C.dP,u,u,u)],y.p),C.u,C.h,C.k,0,u),C.r,u,H.lu,E.Kv,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbCR(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a6,u),u)},
$S:z+4}
B.caP.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.aoP}x=e.c
if(x!=null){w=new B.ayW(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jn(new B.caO(this.a,e))},
$S:z+5}
B.caO.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b7J(u,e)
v.a.toString
x=u.f
v=A.al(1/0,e.a,e.b)
u=A.al(1/0,e.c,e.d)
w=A.ql(A.Gq(A.E_(C.H,A.aB($.I6().avz(),x.b,x.a),C.r,C.bm),new A.ah(v,u)),C.x,null)
return w},
$S:96}
B.bix.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1388}
B.biy.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.x8(d)},
$S:72}
B.biz.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqN(d))},
$S:1389}
B.biA.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqS(d))},
$S:115}
B.bBA.prototype={
$1(d){return d.c},
$S:1390};(function aliases(){var x=B.akJ.prototype
x.aPr=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.afg.prototype,"gD1",0,0,null,["$1$announce","$0"],["D2","kf"],1,0,0)
w(B.afU.prototype,"gD1","kf",0)
w(B.abL.prototype,"gD1","kf",0)
v(B.agL.prototype,"gb8R","DB",2)
u(B,"dNH","dvD",6)
var t
w(t=B.a52.prototype,"gbCR","tH",0)
w(t,"geE","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.N,[B.avZ,B.Ud,B.xX,B.bBz])
v(A.bx,[B.cLs,B.cLp,B.cLq,B.cLr,B.b5u,B.cbe,B.ch_,B.bHM,B.cr3,B.cr4,B.caP,B.bix,B.biy,B.biz,B.biA,B.bBA])
u(B.Jv,A.eT)
v(A.I,[B.aff,B.afT,B.Va,B.a5_])
v(A.a2,[B.aTD,B.aTI,B.aTM,B.aTB])
u(B.afg,B.aTD)
v(A.bS,[B.cbg,B.cbf,B.cbc,B.cbd,B.cgZ,B.bVx,B.bHL,B.bHK])
u(B.afU,B.aTI)
v(A.G,[B.adv,B.aeq,B.ahH,B.ajn,B.aj5,B.aGO,B.Xy,B.ayW])
u(B.abK,A.dF)
u(B.aTh,A.dC)
u(B.abL,B.aTh)
u(B.akJ,B.aTM)
u(B.agL,B.akJ)
v(A.cI,[B.cr2,B.caO])
u(B.aFg,A.uV)
u(B.apX,A.fi)
u(B.aJL,B.aTB)
u(B.a52,A.d2)
x(B.aTh,A.ew)
x(B.aTD,A.ew)
x(B.aTI,A.ew)
x(B.aTM,A.ew)
w(B.akJ,A.i0)
x(B.aTB,A.ew)})()
A.bG(b.typeUniverse,JSON.parse('{"aff":{"I":[],"e":[],"f":[]},"afT":{"I":[],"e":[],"f":[]},"abK":{"I":[],"e":[],"f":[]},"Jv":{"I":[],"e":[],"f":[]},"afg":{"a2":["aff"],"ew":[]},"afU":{"a2":["afT"],"ew":[]},"adv":{"G":[],"e":[],"f":[]},"aeq":{"G":[],"e":[],"f":[]},"ahH":{"G":[],"e":[],"f":[]},"ajn":{"G":[],"e":[],"f":[]},"aj5":{"G":[],"e":[],"f":[]},"aGO":{"G":[],"e":[],"f":[]},"abL":{"a2":["abK"],"ew":[]},"Va":{"I":[],"e":[],"f":[]},"Xy":{"G":[],"e":[],"f":[]},"agL":{"a2":["Va"],"ew":[]},"aFg":{"aX":[]},"a5_":{"I":[],"e":[],"f":[]},"aJL":{"a2":["a5_"],"ew":[]},"a52":{"d2":["xX"],"aX":[]},"ayW":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cH"),r:x("D<~>"),k:x("r<kJ>"),x:x("r<io>"),G:x("r<Ud>"),v:x("r<fW>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(v,c,c?,v?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dQ"),Y:x("Ud"),N:x("c"),n:x("jy<xX>"),J:x("lp<mG>"),q:x("dj"),z:x("@"),t:x("t<Ud>?"),g:x("t<@>?"),X:x("N?"),u:x("avZ?"),E:x("u6?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ae0=new A.rN("Hoje",22,null)
D.ae2=new A.rN("D\xe1 entrada em",22,null)
D.c56=new A.O(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cbe=new A.E("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c56,C.a4,null,null,null,null,null,null)
D.bKm=new A.P(C.ic,D.cbe,null)
D.aj_=new A.eJ(C.H,null,null,D.bKm,null)
D.aoO=new A.nB(C.cl,!0,D.aj_,null)
D.aoP=new A.nB(C.ao,!0,null,null)
D.aqa=new B.apX(0,0,"noDuplicates")
D.aqb=new B.apX(1,1,"normal")
D.uL=new A.k0(0.5,0.5,null,null,C.bg,null)
D.arA=new A.Z(0,14,0,0)
D.cgF=new A.E("Lanterna",null,C.bW,null,null,null,null,null,null,null)
D.azM=new A.bC(1,C.am,D.cgF,null)
D.aDu=new A.b0(C.kJ,22,C.y,null,null,null)
D.cmP=new B.aeq("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bQ0=new B.Va(420,!0,null,null)
D.bf1=x([D.cmP,C.V,D.bQ0],y.p)
D.brN=x([C.tH],y.k)
D.aIb=new A.io("O meu QR",0)
D.PZ=new A.io("Scannear",0)
D.bwI=x([D.aIb,D.PZ],y.x)
D.aIa=new A.io("Cobrar",0)
D.bxi=x([D.PZ,D.aIa],y.x)
D.cq4=x([],y.k)
D.byH=x([],y.G)
D.bIR=new A.L(16,2)
D.aCj=new A.b3(57911,"MaterialIcons",null,!1)
D.aCI=new A.b0(D.aCj,null,C.t,null,null,null)
D.bK2=new A.P(C.N4,D.aCI,null)
D.cdk=new A.E("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bW,null,null,null,null,null,null,null)
D.bKg=new A.P(C.qa,D.cdk,null)
D.chy=new A.E("Sem marca\xe7\xf5es para hoje.",null,C.bW,null,null,null,null,null,null,null)
D.bKJ=new A.P(C.eB,D.chy,null)
D.cbl=new A.E("Entrada",null,C.hw,null,null,null,null,null,null,null)
D.bKT=new A.P(E.Nz,D.cbl,null)
D.clR=new B.aFg(null)
D.apL=new A.t0(D.clR,null,C.aV,null,null)
D.bPo=new A.eM(0,0,0,0,null,null,D.apL,null)
D.bQP=new A.W("Bilhete",!1)
D.bRi=new A.W("Organizas",!1)
D.bRX=new A.W("Por entrar",!1)
D.bSj=new A.W("Sem bilhete pago",!1)
D.c9w=new A.E("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.bZf=new A.bK(D.c9w,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)
D.c2J=new A.O(!0,C.y,null,null,null,null,20,C.F,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c60=new A.O(!0,C.a_,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.f0,null,null)
D.c8v=new A.E("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bW,C.a4,null,null,null,null,null,null)
D.cft=new A.E("Sem liga\xe7\xe3o",null,C.L,null,null,null,null,null,null,null)
D.cfP=new A.E("\xc0 procura de um QR\u2026",null,C.iA,null,null,null,null,null,null,null)
D.chj=new A.E("Um QR para todos os eventos",null,C.L,null,null,null,null,null,null,null)
D.cl4=new B.abK(null)
D.cld=new B.Xy(null)
D.cmQ=new B.aeq("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cnW=new B.aff(null)
D.coa=new B.afT(null)
D.cpo=new B.aj5("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["fIQeRM7Uh93S8ba2P+KZVSr8z5U="]=a.current})($__dart_deferred_initializers__);