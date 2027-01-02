((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,B={
dOE(d){var x,w,v=A.aT("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fo(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aNj(w,x)},
cKP(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cKP=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.hW("partner_today",y.z),$async$cKP)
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
J.bf(r,new A.aNL([k,n,m,l]))}}p=A.aC(J.i(s,"charged_cents"))
p=p==null?null:C.l.G(p)
if(p==null)p=0
o=A.aC(J.i(s,"charged_count"))
o=o==null?null:C.l.G(o)
if(o==null)o=0
v=new B.aw8(r,p,o)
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
return A.m($async$cKP,w)},
aw8:function aw8(d,e,f){this.a=d
this.b=e
this.c=f},
dwl(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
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
o.push(new A.aN7(A.da(A.p(m.h(n,"at"))).cW(),l))}}return new B.Ud(h,g,x,w,v,u,r,s,q,p,o)},
cKN(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cKN=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.hW("my_entries",y.z),$async$cKN)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ak(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bf(r,B.dwl(q))}v=r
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
return A.m($async$cKN,w)},
dNW(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbq().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cM_(w)
u=u.ch
u===$&&A.b()
return u.LV(0,"entries-"+w,C.yB).NO(new B.cLX(d),C.GR,x.$1("user_id"),v,"event_checkins").NO(new B.cLY(d),C.GR,x.$1("user_id"),v,"booking_arrivals").NO(new B.cLZ(d),C.GS,x.$1("buyer_id"),v,"event_tickets").PC(0)},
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
cM_:function cM_(d){this.a=d},
cLX:function cLX(d){this.a=d},
cLY:function cLY(d){this.a=d},
cLZ:function cLZ(d){this.a=d},
dsU(){return new B.Jx(null)},
df8(d){return C.f.aP(C.j.k(A.hn(d)),2,"0")+":"+C.f.aP(C.j.k(A.h8(d)),2,"0")},
Jx:function Jx(d){this.a=d},
b5E:function b5E(){},
afi:function afi(d){this.a=d},
afj:function afj(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
cbE:function cbE(d){this.a=d},
cbD:function cbD(d){this.a=d},
cbA:function cbA(d,e){this.a=d
this.b=e},
cbC:function cbC(d){this.a=d},
cbB:function cbB(d,e){this.a=d
this.b=e},
afW:function afW(d){this.a=d},
afX:function afX(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cho:function cho(d,e){this.a=d
this.b=e},
chp:function chp(d){this.a=d},
ady:function ady(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bVW:function bVW(d){this.a=d},
aet:function aet(d,e){this.c=d
this.a=e},
ahK:function ahK(d,e){this.c=d
this.a=e},
ajq:function ajq(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aj8:function aj8(d,e,f){this.c=d
this.d=e
this.a=f},
aGZ:function aGZ(d,e){this.c=d
this.a=e},
abO:function abO(d){this.a=d},
abP:function abP(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bIa:function bIa(d){this.a=d},
bI9:function bI9(){},
bI8:function bI8(d,e){this.a=d
this.b=e},
aTr:function aTr(){},
aTN:function aTN(){},
aTS:function aTS(){},
Vb:function Vb(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agO:function agO(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.eb$=e
_.bD$=f
_.c=_.a=null},
crt:function crt(){},
crs:function crs(d,e){this.a=d
this.b=e},
cru:function cru(d){this.a=d},
Xy:function Xy(d){this.a=d},
aFr:function aFr(d){this.a=d},
aTW:function aTW(){},
akM:function akM(){},
aq3:function aq3(d,e,f){this.c=d
this.a=e
this.b=f},
dwb(d,e){},
a53:function a53(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aJW:function aJW(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cbc:function cbc(d){this.a=d},
cbb:function cbb(d,e){this.a=d
this.b=e},
aTL:function aTL(){},
dw8(d,e){var x=null,w=d===D.aqe?250:0
return new B.a56(d,w,e,new A.lp(x,x,y.J),new B.xX(x,C.Bn,x,!1,!1,C.aV,C.jx,1),$.ab())},
a56:function a56(d,e,f,g,h,i){var _=this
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
biH:function biH(d){this.a=d},
biI:function biI(d){this.a=d},
biJ:function biJ(d){this.a=d},
biK:function biK(d){this.a=d},
xX:function xX(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
az5:function az5(d){this.a=d},
bBY:function bBY(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bBZ:function bBZ(){}},D,G,E,H,I,K,L,M,N,O
J=c[1]
A=c[0]
C=c[2]
F=c[274]
B=a.updateHolder(c[13],B)
D=c[271]
G=c[85]
E=c[277]
H=c[192]
I=c[273]
K=c[123]
L=c[232]
M=c[275]
N=c[272]
O=c[276]
B.aw8.prototype={}
B.Ud.prototype={}
B.Jx.prototype={
b8(d,e){var x=y.E
return e.F(A.cy($.bd(),new B.b5E(),y.D,x),x)===C.dm?D.coh:D.co2}}
B.afi.prototype={
R(){return new B.afj()}}
B.afj.prototype={
ag(){var x=this
x.aq()
$.az.b3$.push(x)
x.kg()
x.r=B.dNW(new B.cbE(x))},
m(){var x,w,v=this
$.az.iv(v)
x=v.w
if(x!=null)x.aJ(0)
x=v.r
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.y3(x)}v.a8()},
nc(d){if(d===C.ex)this.kg()},
D2(d){return this.b6U(d)},
kg(){return this.D2(!1)},
b6U(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$D2=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.E(y.N,y.Y)
o=u.e
o=J.ak(o==null?D.byK:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cKN(),$async$D2)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.cbA(u,s))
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
if(n)n=D.bf4
else{n=y.p
x=A.a([D.clb,C.jl,D.ae6,C.aD],n)
w=p==null
if(w&&!q.f)x.push(N.a8F)
else if(w)x.push(new B.ahK(o,null))
else if(J.dE(p))x.push(D.bKi)
else{w=A.a([],n)
for(v=A.db(p,0,y.Y),u=J.ak(v.a),t=v.b,v=new A.bh(u,t,A.u(v).i("bh<1>"));v.q();){s=v.c
s=s>=0?new A.V(t+s,u.gD(u)):A.ag(A.bI())
r=A.a([],n)
if(s.a>0)r.push(D.uQ)
r.push(new B.aGZ(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.ady(o,D.bwL,m,new B.cbC(q),n,null)}}
B.afW.prototype={
R(){return new B.afX()}}
B.afX.prototype={
ag(){this.aq()
$.az.b3$.push(this)
this.kg()},
m(){$.az.iv(this)
this.a8()},
nc(d){if(d===C.ex)this.kg()},
kg(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kg=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cKP(),$async$kg)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.cho(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kg,w)},
Qo(){var x=0,w=A.n(y.H),v=this,u
var $async$Qo=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ae(u).ad("/cobrar",null,y.X),$async$Qo)
case 2:if(v.c!=null)v.kg()
return A.l(null,w)}})
return A.m($async$Qo,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gD1(),k=y.p,j=A.a([D.cmX,C.V,new B.Vb(290,!1,l,n),C.jl,D.ae4,C.aD],k),i=m==null
if(i&&!o.e)j.push(I.a8C)
else if(i)j.push(new B.ahK(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bKL)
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
t=p}C.e.n(i,A.a([D.uQ,new B.ajq(s,r,t,q>0,n,n)],k))}i.push(D.uQ)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.ajq("Cobrado hoje",k,n,!1,G.cKb(m.b),n))
i.push(D.uQ)
C.e.n(j,i)}return new B.ady(l,D.bxl,0,new B.chp(o),j,n)}}
B.ady.prototype={
t(d){var x=this,w=null,v=A.aP(d,C.b2,y.w).w
return A.cO(w,C.bv,A.bF(!0,A.FY(A.d7(A.a([new A.O(C.ic,new A.dt(C.bl,w,w,A.kA(C.fk,!1,new B.bVW(d),"Voltar"),w),w),D.bKV,C.ad,A.a4F(x.f,x.e,x.d),C.bn,new A.O(C.bx,A.w(x.r,C.E,C.h,C.k),w)],y.p),w,new A.a_(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.Y,!1),!0,w)}}
B.aet.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.L,x,x)}}
B.ahK.prototype={
t(d){var x=null
return new A.O(C.qe,A.w(A.a([D.c8E,new A.an(A.cU(C.td,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.k),x)}}
B.ajq.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.h(x.c,w,w,w,w,C.a5,w,w)],v),t=x.d
if(t.length!==0)u.push(A.h(t,w,w,w,w,C.L,w,w))
v=A.a([A.Z(A.w(u,C.G,C.h,C.k),1),C.ae],v)
u=x.e
if(u!=null){t=x.f?$.ay:C.y
v.push(A.y(w,A.h(u,w,w,w,w,C.zk,w,w),C.r,t,w,w,w,w,w,C.dP,w,w,w))}u=x.r
if(u!=null)v.push(A.h(u,w,w,w,w,C.a5,w,w))
return new A.O(C.cr,A.J(v,C.u,C.h,C.k,0,w),w)}}
B.aj8.prototype={
t(d){var x=null,w=this.d?$.ay:C.y
return A.y(x,A.h(this.c,x,x,x,x,C.zk,x,x),C.r,w,x,x,x,x,x,C.dP,x,x,x)}}
B.aGZ.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.cj[A.e3(l)-1])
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
if(k!=null)s=new A.V("Entrou \xe0s "+B.df8(k),!0)
else if(t!=null){k=new A.V("Chegou \xe0s "+B.df8(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bSn
else if(x)k=D.bRl
else k=m.f?D.bQR:D.bS_
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.y(C.H,j?D.aDw:A.w(A.a([A.h(""+A.av(l),n,n,n,n,D.c2R,n,n),C.aN,A.h(C.b9[A.ap(l)-1].toUpperCase(),n,n,n,n,F.tb,n,n)],y.p),C.u,C.h,C.I),C.r,C.al,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.h(m.b,n,n,n,n,C.a5,n,n)],x)
if(u.length!==0)w.push(new A.O(M.CN,A.h(u,n,n,n,n,C.L,n,n),n))
return new A.O(C.eo,A.J(A.a([k,C.dz,A.Z(A.w(w,C.G,C.h,C.k),1),C.ae,new B.aj8(o,q,n)],x),C.u,C.h,C.k,0,n),n)}}
B.abO.prototype={
R(){return new B.abP(new A.aa(Date.now(),0,!1),C.lK)}}
B.abP.prototype={
ag(){var x=this
x.aq()
$.az.b3$.push(x)
x.kg()
x.as=A.rr(C.hF,new B.bIa(x))},
m(){var x,w=this
$.az.iv(w)
x=w.Q
if(x!=null)x.aJ(0)
x=w.as
if(x!=null)x.aJ(0)
w.a8()},
nc(d){var x
if(d===C.ex)this.kg()
else if(d===C.mV){x=this.Q
if(x!=null)x.aJ(0)}},
kg(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kg=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aJ(0)
x=3
return A.d(A.aVN(),$async$kg)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bI8(u,t))
s=t==null?null:t.b
if(s==null)s=C.kC
u.Q=A.di(s,u.gD1())
case 1:return A.l(v,w)}})
return A.m($async$kg,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gP().F($.bd(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.c1(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.l.eD(C.j.aK(x,1000)/1000)
u=C.l.ah(C.j.aK(x,1000)/C.j.aK(q.z.a,1000),0,1)
t=C.l.ah(A.aP(d,C.dp,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.J(A.a([new A.cg(x,52,s,!1,!0,p),C.af,A.Z(A.w(A.a([A.h(w,1,C.R,p,p,C.cc,p,p),D.chq],r),C.G,C.h,C.k),1)],r),C.u,C.h,C.k,0,p)
m=!m
if(m)x=A.axi(C.t,A.kj("/q/"+n.a),C.yr,C.ys,C.Y,"C\xf3digo QR da conta",t)
else x=q.x?A.Br(0,t,0,t):A.bW(A.w(A.a([C.aDH,C.aD,D.cfB,new A.an(A.cU(C.td,p,p,q.gD1(),p,p),p)],r),C.u,C.h,C.I),p,p)
x=A.a([s,C.bn,A.bW(A.aB(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.bS,A.y(C.bl,A.arO(C.H,A.y(p,p,C.r,C.un,p,p,p,p,p,p,p,p,p),p,u),C.r,C.bg,p,p,p,4,p,p,p,p,p),C.M,A.J(A.a([A.Z(A.h("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c69,p,p),1),D.cpv],r),C.u,C.h,C.k,0,p)],r))
return A.w(x,C.E,C.h,C.k)}}
B.aTr.prototype={}
B.aTN.prototype={}
B.aTS.prototype={}
B.Vb.prototype={
R(){return new B.agO(B.dw8(D.aqd,D.brQ),null,null)}}
B.agO.prototype={
gKi(){var x,w=this,v=w.e
if(v===$){x=A.cF(null,O.N0,null,null,w)
w.e!==$&&A.b2()
w.e=x
v=x}return v},
ag(){this.aq()
$.az.b3$.push(this)},
bX(){var x,w,v=this
v.dF()
x=v.c
x.toString
if(A.aP(x,null,y.w).w.ax)v.gKi().cX(0)
else{x=v.gKi()
w=x.r
if(!(w!=null&&w.a!=null))x.aCk(0,!0)}},
nc(d){if(this.f)return
if(d===C.ex)this.d.jz(0)
else if(d===C.mV)this.d.cX(0)},
m(){var x=this
$.az.iv(x)
x.gKi().m()
x.d.m()
x.aPr()},
DB(d){return this.b8R(d)},
b8R(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$DB=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dOE(t)
if(p==null){s=u.c.O(y.q).f
s.XN()
s.a3(D.bZm)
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
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a5(16),s=x.d,r=y.p,q=A.bW(A.aB(A.bG(C.as,A.a([D.bPq,A.eY(x.gKi(),new B.crs(x,u),w)],r),C.x,C.ay,w),u,u),w,w),p=A.a5(999)
r=A.a([A.i4(t,A.aB(A.bG(C.as,A.a([C.iT,new B.a53(s,x.gb8Q(),new B.crt(),w),q,A.c9(16,A.bW(A.y(w,D.cfX,C.r,w,w,new A.S(C.t,w,A.b_(C.bg,1),p,w,w,C.z),w,w,w,C.dP,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.dS,w),v,w))],r)
if(x.a.d)r.push(new A.jz(s,new B.cru(x),w,w,y.n))
return A.w(r,C.E,C.h,C.k)}}
B.Xy.prototype={
t(d){return D.aoS}}
B.aFr.prototype={
b2(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aE(),m=A.be()
m.r=C.t.gv(0)
m.b=C.bR
m.c=4
m.d=C.jq
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cP(n,C.aS,o,o,A.a([],v))
u.ar(new A.fa(2,44))
u.ar(new A.cW(2,16))
u.Ag(D.bIT,C.l_)
u.ar(new A.cW(44,2))
d.e_(u,m)
u=new A.cP(n,C.aS,o,o,A.a([],v))
t=x-44
u.ar(new A.fa(t,2))
s=x-16
u.ar(new A.cW(s,2))
r=x-2
u.Ag(new A.L(r,16),C.l_)
u.ar(new A.cW(r,44))
d.e_(u,m)
u=new A.cP(n,C.aS,o,o,A.a([],v))
q=w-44
u.ar(new A.fa(r,q))
p=w-16
u.ar(new A.cW(r,p))
r=w-2
u.Ag(new A.L(s,r),C.l_)
u.ar(new A.cW(t,r))
d.e_(u,m)
v=new A.cP(n,C.aS,o,o,A.a([],v))
v.ar(new A.fa(44,r))
v.ar(new A.cW(16,r))
v.Ag(new A.L(2,p),C.l_)
v.ar(new A.cW(2,q))
d.e_(v,m)},
dZ(d){return!1}}
B.aTW.prototype={}
B.akM.prototype={
m(){var x=this,w=x.bD$
if(w!=null)w.a1(0,x.gfY())
x.bD$=null
x.a8()},
bT(){this.ct()
this.cO()
this.fZ()}}
B.aq3.prototype={
I(){return"DetectionSpeed."+this.b}}
B.a53.prototype={
R(){return new B.aJW()}}
B.aJW.prototype={
b7I(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.jz(x,new B.cbc(this),null,null,y.n)},
XX(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$XX=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hc(t,A.u(t).i("hc<1>")).Y9(s.d,!1,B.dOg())
x=2
return A.d(u.jz(0),$async$XX)
case 2:return A.l(null,w)}})
return A.m($async$XX,w)},
Mz(){var x=0,w=A.n(y.H),v=this,u
var $async$Mz=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aJ(0)
x=2
return A.d(y.r.b(u)?u:A.ea(u,y.H),$async$Mz)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cX(0),$async$Mz)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$Mz,w)},
ag(){var x,w=this
w.aq()
x=w.a.c
w.d!==$&&A.bB()
w.d=x
w.XX()},
m(){this.a8()
this.Mz()},
nc(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.xW}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jz(0)
break
case 2:w.cX(0)
break}}}
B.aTL.prototype={}
B.a56.prototype={
biv(){var x=this
x.CW=$.I8().gavu().Y9(new B.biH(x),!1,new B.biI(x))
x.cx=$.I8().gaCU().lb(new B.biJ(x))
x.cy=$.I8().gaDZ().lb(new B.biK(x))},
b81(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aJ(0)
w=x.cx
if(w!=null)w.aJ(0)
w=x.cy
if(w!=null)w.aJ(0)
x.cy=x.cx=x.CW=null
w=x.a
x.sv(0,w.br6(!1,w.r===C.jx?C.jx:C.abl))
return!0},
jz(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jz=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.xW(C.xV,A.xV(null,null,C.xV.geR(0))))
if(s.a.e){x=1
break}r=C.Bn
q=new B.bBY(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.biv()
x=7
return A.d($.I8().ll(0,q),$async$jz)
case 7:p=f
if(!s.db)s.sv(0,s.a.brr(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tB){o=m
if(!s.db)s.sv(0,s.a.brt(C.Bn,o,!0,!1,C.aV,C.jx,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jz,w)},
cX(d){var x=0,w=A.n(y.H),v=this
var $async$cX=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b81()?2:3
break
case 2:x=4
return A.d($.I8().cX(0),$async$cX)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cX,w)},
tH(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tH=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ag(A.xW(C.a1m,A.xV(null,null,C.a1m.geR(0))))
if(u.db)A.ag(A.xW(C.xV,A.xV(null,null,C.xV.geR(0))))
if(!t.e){x=1
break}if(t.r===C.jx){x=1
break}x=3
return A.d($.I8().tH(),$async$tH)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tH,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.hb()
x=3
return A.d($.I8().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.xX.prototype={
Ma(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.xX(w,v,f,u,t,s,r,k==null?x.w:k)},
br6(d,e){var x=null
return this.Ma(x,x,x,x,d,x,e,x)},
brr(d,e,f,g,h,i){return this.Ma(d,e,null,f,g,h,i,null)},
brt(d,e,f,g,h,i,j){return this.Ma(null,d,e,f,g,h,i,j)},
bqR(d){var x=null
return this.Ma(x,x,x,x,x,x,x,d)},
bqM(d){var x=null
return this.Ma(x,x,x,x,x,x,d,x)}}
B.az5.prototype={
t(d){var x=null,w=A.a([D.bK4],y.p)
w.push(A.h(C.k5.geR(0),x,x,x,x,C.aa_,x,x))
return A.jZ(A.bW(A.w(w,C.u,C.h,C.I),x,x),C.ao,!0)}}
B.bBY.prototype={
ZP(){var x,w,v=this,u=A.E(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("am<1,v>")
x=A.W(new A.am(x,new B.bBZ(),w),w.i("aV.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["D<~>()","D<~>({announce:C})","D<~>(mH)","Xy(M,tB,e?)","cm(M,xX,e?)","e(M,xX,e?)","~(N,ce)"])
B.cM_.prototype={
$1(d){return new K.FG(L.ym,d,this.a)},
$S:1391}
B.cLX.prototype={
$1(d){return this.a.$0()},
$S:147}
B.cLY.prototype={
$1(d){return this.a.$0()},
$S:147}
B.cLZ.prototype={
$1(d){return this.a.$0()},
$S:147}
B.b5E.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:146}
B.cbE.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aJ(0)
x.w=A.di(C.en,new B.cbD(x))},
$S:0}
B.cbD.prototype={
$0(){return this.a.D2(!0)},
$S:0}
B.cbA.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.cbC.prototype={
$1(d){var x=this.a
return x.p(new B.cbB(x,d))},
$S:11}
B.cbB.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.cho.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.chp.prototype={
$1(d){if(d===1)this.a.Qo()},
$S:11}
B.bVW.prototype={
$0(){return A.i1(this.a,!1)},
$S:0}
B.bIa.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bI9())},
$S:60}
B.bI9.prototype={
$0(){},
$S:0}
B.bI8.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).dL(v)
u.z=v>3e7?x:C.lK}},
$S:0}
B.crt.prototype={
$3(d,e,f){return D.clk},
$S:z+3}
B.crs.prototype={
$2(d,e){var x=null,w=this.a.gKi().x
w===$&&A.b()
return A.c9(x,A.y(x,x,C.r,C.un,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:279}
B.cru.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jx)return C.a9
x=t===C.abm
t=x?C.dt:C.eA
w=A.a5(999)
v=x?"Ligada":"Desligada"
return new A.O(D.arD,A.bq(u,!0,u,A.fy(!1,u,!0,A.y(u,A.J(A.a([D.azO,A.y(u,A.h(v,u,u,u,u,A.aM(u,u,x?C.dM:C.cb,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.r,u,u,new A.S(t,u,u,w,u,u,C.z),u,u,u,C.dP,u,u,u)],y.p),C.u,C.h,C.k,0,u),C.r,u,H.lx,E.KB,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbCQ(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a6,u),u)},
$S:z+4}
B.cbc.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.aoT}x=e.c
if(x!=null){w=new B.az5(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jo(new B.cbb(this.a,e))},
$S:z+5}
B.cbb.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b7I(u,e)
v.a.toString
x=u.f
v=A.al(1/0,e.a,e.b)
u=A.al(1/0,e.c,e.d)
w=A.qn(A.Gq(A.E0(C.H,A.aB($.I8().avz(),x.b,x.a),C.r,C.bm),new A.ah(v,u)),C.x,null)
return w},
$S:103}
B.biH.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1392}
B.biI.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.x7(d)},
$S:69}
B.biJ.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqM(d))},
$S:1393}
B.biK.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqR(d))},
$S:108}
B.bBZ.prototype={
$1(d){return d.c},
$S:1394};(function aliases(){var x=B.akM.prototype
x.aPr=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.afj.prototype,"gD1",0,0,null,["$1$announce","$0"],["D2","kg"],1,0,0)
w(B.afX.prototype,"gD1","kg",0)
w(B.abP.prototype,"gD1","kg",0)
v(B.agO.prototype,"gb8Q","DB",2)
u(B,"dOg","dwb",6)
var t
w(t=B.a56.prototype,"gbCQ","tH",0)
w(t,"geE","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.N,[B.aw8,B.Ud,B.xX,B.bBY])
v(A.bx,[B.cM_,B.cLX,B.cLY,B.cLZ,B.b5E,B.cbC,B.chp,B.bIa,B.crt,B.cru,B.cbc,B.biH,B.biI,B.biJ,B.biK,B.bBZ])
u(B.Jx,A.eT)
v(A.I,[B.afi,B.afW,B.Vb,B.a53])
v(A.a2,[B.aTN,B.aTS,B.aTW,B.aTL])
u(B.afj,B.aTN)
v(A.bS,[B.cbE,B.cbD,B.cbA,B.cbB,B.cho,B.bVW,B.bI9,B.bI8])
u(B.afX,B.aTS)
v(A.G,[B.ady,B.aet,B.ahK,B.ajq,B.aj8,B.aGZ,B.Xy,B.az5])
u(B.abO,A.dF)
u(B.aTr,A.dC)
u(B.abP,B.aTr)
u(B.akM,B.aTW)
u(B.agO,B.akM)
v(A.cG,[B.crs,B.cbb])
u(B.aFr,A.uZ)
u(B.aq3,A.fj)
u(B.aJW,B.aTL)
u(B.a56,A.d3)
x(B.aTr,A.ew)
x(B.aTN,A.ew)
x(B.aTS,A.ew)
x(B.aTW,A.ew)
w(B.akM,A.i_)
x(B.aTL,A.ew)})()
A.bH(b.typeUniverse,JSON.parse('{"afi":{"I":[],"e":[],"f":[]},"afW":{"I":[],"e":[],"f":[]},"abO":{"I":[],"e":[],"f":[]},"Jx":{"I":[],"e":[],"f":[]},"afj":{"a2":["afi"],"ew":[]},"afX":{"a2":["afW"],"ew":[]},"ady":{"G":[],"e":[],"f":[]},"aet":{"G":[],"e":[],"f":[]},"ahK":{"G":[],"e":[],"f":[]},"ajq":{"G":[],"e":[],"f":[]},"aj8":{"G":[],"e":[],"f":[]},"aGZ":{"G":[],"e":[],"f":[]},"abP":{"a2":["abO"],"ew":[]},"Vb":{"I":[],"e":[],"f":[]},"Xy":{"G":[],"e":[],"f":[]},"agO":{"a2":["Vb"],"ew":[]},"aFr":{"aY":[]},"a53":{"I":[],"e":[],"f":[]},"aJW":{"a2":["a53"],"ew":[]},"a56":{"d3":["xX"],"aY":[]},"az5":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cI"),r:x("D<~>"),k:x("r<kK>"),x:x("r<ib>"),G:x("r<Ud>"),v:x("r<fW>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(v,c,c?,v?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dQ"),Y:x("Ud"),N:x("c"),n:x("jz<xX>"),J:x("lp<mH>"),q:x("dk"),z:x("@"),t:x("t<Ud>?"),g:x("t<@>?"),X:x("N?"),u:x("aw8?"),E:x("u9?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ae4=new A.rQ("Hoje",22,null)
D.ae6=new A.rQ("D\xe1 entrada em",22,null)
D.c5e=new A.P(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cbn=new A.F("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c5e,C.a4,null,null,null,null,null,null)
D.bKo=new A.O(C.ig,D.cbn,null)
D.aj4=new A.eK(C.H,null,null,D.bKo,null)
D.aoS=new A.nC(C.cb,!0,D.aj4,null)
D.aoT=new A.nC(C.ao,!0,null,null)
D.aqd=new B.aq3(0,0,"noDuplicates")
D.aqe=new B.aq3(1,1,"normal")
D.uQ=new A.k0(0.5,0.5,null,null,C.bg,null)
D.arD=new A.a_(0,14,0,0)
D.cgN=new A.F("Lanterna",null,C.bW,null,null,null,null,null,null,null)
D.azO=new A.bC(1,C.an,D.cgN,null)
D.aDw=new A.b0(C.kM,22,C.y,null,null,null)
D.cmW=new B.aet("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bQ2=new B.Vb(420,!0,null,null)
D.bf4=x([D.cmW,C.V,D.bQ2],y.p)
D.brQ=x([C.tM],y.k)
D.aIe=new A.ib("O meu QR",0)
D.Q1=new A.ib("Scannear",0)
D.bwL=x([D.aIe,D.Q1],y.x)
D.aId=new A.ib("Cobrar",0)
D.bxl=x([D.Q1,D.aId],y.x)
D.cqb=x([],y.k)
D.byK=x([],y.G)
D.bIT=new A.L(16,2)
D.aCk=new A.b3(57911,"MaterialIcons",null,!1)
D.aCJ=new A.b0(D.aCk,null,C.t,null,null,null)
D.bK4=new A.O(C.Nb,D.aCJ,null)
D.cdt=new A.F("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bW,null,null,null,null,null,null,null)
D.bKi=new A.O(C.qe,D.cdt,null)
D.chF=new A.F("Sem marca\xe7\xf5es para hoje.",null,C.bW,null,null,null,null,null,null,null)
D.bKL=new A.O(C.eo,D.chF,null)
D.cbu=new A.F("Entrada",null,C.hx,null,null,null,null,null,null,null)
D.bKV=new A.O(E.NG,D.cbu,null)
D.clY=new B.aFr(null)
D.apO=new A.t3(D.clY,null,C.aV,null,null)
D.bPq=new A.eH(0,0,0,0,null,null,D.apO,null)
D.bQR=new A.V("Bilhete",!1)
D.bRl=new A.V("Organizas",!1)
D.bS_=new A.V("Por entrar",!1)
D.bSn=new A.V("Sem bilhete pago",!1)
D.c9F=new A.F("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.bZm=new A.bK(D.c9F,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)
D.c2R=new A.P(!0,C.y,null,null,null,null,20,C.F,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c69=new A.P(!0,C.a_,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.eH,null,null)
D.c8E=new A.F("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bW,C.a4,null,null,null,null,null,null)
D.cfB=new A.F("Sem liga\xe7\xe3o",null,C.L,null,null,null,null,null,null,null)
D.cfX=new A.F("\xc0 procura de um QR\u2026",null,C.iD,null,null,null,null,null,null,null)
D.chq=new A.F("Um QR para todos os eventos",null,C.L,null,null,null,null,null,null,null)
D.clb=new B.abO(null)
D.clk=new B.Xy(null)
D.cmX=new B.aet("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.co2=new B.afi(null)
D.coh=new B.afW(null)
D.cpv=new B.aj8("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["5vpXsWJGDK1vwJ056AMTXwtdKZ4="]=a.current})($__dart_deferred_initializers__);