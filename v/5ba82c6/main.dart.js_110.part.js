((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dV0(d){var x,w,v=A.aV("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fw(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aOW(w,x)},
cPT(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cPT=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i0("partner_today",y.z),$async$cPT)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.ag(o==null?C.aj:o)
while(o.q()){q=o.gD(o)
if(p.b(q)){n=J.i(q,"event")
n=A.p(n==null?"Evento":n)
m=A.y(J.i(q,"booking_number"))
l=A.aA(J.i(q,"people"))
l=l==null?null:C.l.G(l)
k=A.aA(J.i(q,"arrived"))
k=k==null?null:C.l.G(k)
if(k==null)k=0
J.bd(r,new A.aPp([k,n,m,l]))}}p=A.aA(J.i(s,"charged_cents"))
p=p==null?null:C.l.G(p)
if(p==null)p=0
o=A.aA(J.i(s,"charged_count"))
o=o==null?null:C.l.G(o)
if(o==null)o=0
v=new B.axC(r,p,o)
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
return A.m($async$cPT,w)},
axC:function axC(d,e,f){this.a=d
this.b=e
this.c=f},
dCp(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
g=A.p(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cS(A.p(x==null?"":x))
w=A.y(j.h(d,"location"))
v=J.o(j.h(d,"role"),"organizer")
u=J.o(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.y(J.i(i,"status")):k
if(s){s=A.aA(J.i(i,"quantity"))
s=s==null?k:C.l.G(s)
if(s==null)s=1}else s=1
q=A.aA(j.h(d,"table"))
q=q==null?k:C.l.G(q)
p=j.h(d,"checked_in_at")
p=A.cS(A.p(p==null?"":p))
p=p==null?k:p.d2()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.ag(j==null?C.aj:j)
while(j.q()){n=j.gD(j)
if(t.b(n)&&A.cS(A.p(J.i(n,"at")))!=null){m=J.a7(n)
l=m.h(n,"partner")
l=A.p(l==null?"Parceiro":l)
o.push(new A.aOJ(A.de(A.p(m.h(n,"at"))).d2(),l))}}return new B.UV(h,g,x,w,v,u,r,s,q,p,o)},
cPR(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cPR=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i0("my_entries",y.z),$async$cPR)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ag(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bd(r,B.dCp(q))}v=r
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
return A.m($async$cPR,w)},
dUj(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbp().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cR3(w)
u=u.ch
u===$&&A.b()
return u.MR(0,"entries-"+w,C.yV).OK(new B.cR0(d),C.Hm,x.$1("user_id"),v,"event_checkins").OK(new B.cR1(d),C.Hm,x.$1("user_id"),v,"booking_arrivals").OK(new B.cR2(d),C.Hn,x.$1("buyer_id"),v,"event_tickets").Qy(0)},
UV:function UV(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cR3:function cR3(d){this.a=d},
cR0:function cR0(d){this.a=d},
cR1:function cR1(d){this.a=d},
cR2:function cR2(d){this.a=d},
dyY(){return new B.JW(null)},
dkS(d){return C.f.aP(C.k.k(A.hb(d)),2,"0")+":"+C.f.aP(C.k.k(A.fX(d)),2,"0")},
JW:function JW(d){this.a=d},
b7A:function b7A(){},
agr:function agr(d){this.a=d},
ags:function ags(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
ce6:function ce6(d){this.a=d},
ce5:function ce5(d){this.a=d},
ce2:function ce2(d,e){this.a=d
this.b=e},
ce4:function ce4(d){this.a=d},
ce3:function ce3(d,e){this.a=d
this.b=e},
ah8:function ah8(d){this.a=d},
ah9:function ah9(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
ckg:function ckg(d,e){this.a=d
this.b=e},
ckh:function ckh(d){this.a=d},
aeA:function aeA(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bXb:function bXb(d){this.a=d},
afz:function afz(d,e){this.c=d
this.a=e},
aj2:function aj2(d,e){this.c=d
this.a=e},
akI:function akI(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
akq:function akq(d,e,f){this.c=d
this.d=e
this.a=f},
aIs:function aIs(d,e){this.c=d
this.a=e},
acI:function acI(d){this.a=d},
acJ:function acJ(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bJI:function bJI(d){this.a=d},
bJH:function bJH(){},
bJG:function bJG(d,e){this.a=d
this.b=e},
aVc:function aVc(){},
aVy:function aVy(){},
aVD:function aVD(){},
VV:function VV(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ai6:function ai6(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.ec$=e
_.bG$=f
_.c=_.a=null},
cvA:function cvA(){},
cvz:function cvz(d,e){this.a=d
this.b=e},
cvB:function cvB(d){this.a=d},
Yh:function Yh(d){this.a=d},
aGT:function aGT(d){this.a=d},
aVH:function aVH(){},
am4:function am4(){},
arw:function arw(d,e,f){this.c=d
this.a=e
this.b=f},
dCf(d,e){},
a5Y:function a5Y(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aLw:function aLw(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cdF:function cdF(d){this.a=d},
cdE:function cdE(d,e){this.a=d
this.b=e},
aVw:function aVw(){},
dCc(d,e){var x=null,w=d===D.ar6?250:0
return new B.a60(d,w,e,new A.lz(x,x,y.J),new B.yg(x,C.BM,x,!1,!1,C.aW,C.jD,1),$.ab())},
a60:function a60(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.X$=0
_.a0$=i
_.aF$=_.b7$=0},
bkw:function bkw(d){this.a=d},
bkx:function bkx(d){this.a=d},
bky:function bky(d){this.a=d},
bkz:function bkz(d){this.a=d},
yg:function yg(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aAx:function aAx(d){this.a=d},
bDu:function bDu(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bDv:function bDv(){}},D,F,E,G,H,I,K,L,M
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[13],B)
D=c[274]
F=c[84]
E=c[279]
G=c[276]
H=c[121]
I=c[228]
K=c[277]
L=c[275]
M=c[278]
B.axC.prototype={}
B.UV.prototype={}
B.JW.prototype={
ba(d,e){var x=y.E
return e.F(A.cI($.ba(),new B.b7A(),y.D,x),x)===C.dq?D.crK:D.crv}}
B.agr.prototype={
O(){return new B.ags()}}
B.ags.prototype={
af(){var x=this
x.ar()
$.aB.b1$.push(x)
x.kk()
x.r=B.dUj(new B.ce6(x))},
m(){var x,w,v=this
$.aB.iw(v)
x=v.w
if(x!=null)x.aL(0)
x=v.r
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yj(x)}v.a8()},
ni(d){if(d===C.eJ)this.kk()},
DG(d){return this.b8M(d)},
kk(){return this.DG(!1)},
b8M(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$DG=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.H(y.N,y.Y)
o=u.e
o=J.ag(o==null?D.bA9:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cPR(),$async$DG)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.ce2(u,s))
if(!d||s==null){x=1
break}for(o=J.ag(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga6(t).b:null}if(q!=null){p=u.c.P(y.q).f
o=A.f(q,null,null,null,null,null,null,null)
p.a3(new A.bI(o,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$DG,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gDF(),n=q.d,m=n?1:0
if(n)n=D.bgk
else{n=y.p
x=A.a([D.cog,C.ju,D.aeV,C.ay],n)
w=p==null
if(w&&!q.f)x.push(L.a9x)
else if(w)x.push(new B.aj2(o,null))
else if(J.dF(p))x.push(D.bLD)
else{w=A.a([],n)
for(v=A.cZ(p,0,y.Y),u=J.ag(v.a),t=v.b,v=new A.b8(u,t,A.v(v).i("b8<1>"));v.q();){s=v.c
s=s>=0?new A.T(t+s,u.gD(u)):A.ai(A.bF())
r=A.a([],n)
if(s.a>0)r.push(D.ve)
r.push(new B.aIs(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.aeA(o,D.by5,m,new B.ce4(q),n,null)}}
B.ah8.prototype={
O(){return new B.ah9()}}
B.ah9.prototype={
af(){this.ar()
$.aB.b1$.push(this)
this.kk()},
m(){$.aB.iw(this)
this.a8()},
ni(d){if(d===C.eJ)this.kk()},
kk(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cPT(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.ckg(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
Rj(){var x=0,w=A.n(y.H),v=this,u
var $async$Rj=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.af(u).ai("/cobrar",null,y.X),$async$Rj)
case 2:if(v.c!=null)v.kk()
return A.l(null,w)}})
return A.m($async$Rj,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gDF(),k=y.p,j=A.a([D.cql,C.V,new B.VV(290,!1,l,n),C.ju,D.aeS,C.ay],k),i=m==null
if(i&&!o.e)j.push(G.a9u)
else if(i)j.push(new B.aj2(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bM5)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u].a
s=t[1]
r=A.a([],v)
q=t[2]
if(q!=null)r.push(q)
q=t[3]
if(q!=null)r.push(q===1?"1 pessoa":A.p(q)+" pessoas")
r=C.e.Z(r,", ")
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
t=p}C.e.n(i,A.a([D.ve,new B.akI(s,r,t,q>0,n,n)],k))}i.push(D.ve)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.akI("Cobrado hoje",k,n,!1,F.cPe(m.b),n))
i.push(D.ve)
C.e.n(j,i)}return new B.aeA(l,D.byG,0,new B.ckh(o),j,n)}}
B.aeA.prototype={
t(d){var x=this,w=null,v=A.aO(d,C.aU,y.w).w
return A.cq(w,C.bs,A.bJ(!0,A.Bz(A.d6(A.a([new A.N(C.iw,new A.d8(C.b9,w,w,A.j0(C.fw,!1,new B.bXb(d),"Voltar"),w),w),D.bMe,C.ac,new A.ox(x.d,x.e,x.f,20,!1,w),C.bc,new A.N(C.bL,A.w(x.r,C.C,C.h,C.j),w)],y.p),w,new A.Z(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a3,!1),!0,w)}}
B.afz.prototype={
t(d){var x=null
return A.f(this.c,x,x,x,x,C.J,x,x)}}
B.aj2.prototype={
t(d){var x=null
return new A.N(C.qJ,A.w(A.a([D.cb0,new A.ap(A.cW(C.tH,x,x,this.c,x,x),x)],y.p),C.t,C.h,C.j),x)}}
B.akI.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.f(x.c,w,w,w,w,C.a0,w,w)],v),t=x.d
if(t.length!==0)u.push(A.f(t,w,w,w,w,C.J,w,w))
v=A.a([A.V(A.w(u,C.G,C.h,C.j),1),C.af],v)
u=x.e
if(u!=null){t=x.f?$.aI:C.y
v.push(A.x(w,A.f(u,w,w,w,w,C.pv,w,w),C.p,t,w,w,w,w,w,C.dV,w,w,w))}u=x.r
if(u!=null)v.push(A.f(u,w,w,w,w,C.a0,w,w))
return new A.N(C.cg,A.F(v,C.t,C.h,C.j,0,w),w)}}
B.akq.prototype={
t(d){var x=null,w=this.d?$.aI:C.y
return A.x(x,A.f(this.c,x,x,x,x,C.pv,x,x),C.p,w,x,x,x,x,x,C.dV,x,x,x)}}
B.aIs.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.cd[A.dT(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.p(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.Z(k,", ")
k=m.z
t=k.length===0?n:C.e.ga6(k)
k=m.y
if(k!=null)s=new A.T("Entrou \xe0s "+B.dkS(k),!0)
else if(t!=null){k=new A.T("Chegou \xe0s "+B.dkS(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bU4
else if(x)k=D.bSR
else k=m.f?D.bSl:D.bTD
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.x(C.H,j?D.aEx:A.w(A.a([A.f(""+A.aw(l),n,n,n,n,D.c51,n,n),C.aB,A.f(C.aX[A.aj(l)-1].toUpperCase(),n,n,n,n,C.pC,n,n)],y.p),C.t,C.h,C.I),C.p,C.ah,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.f(m.b,n,n,n,n,C.a0,n,n)],x)
if(u.length!==0)w.push(new A.N(K.O_,A.f(u,n,n,n,n,C.J,n,n),n))
return new A.N(C.cD,A.F(A.a([k,C.dl,A.V(A.w(w,C.G,C.h,C.j),1),C.af,new B.akq(o,q,n)],x),C.t,C.h,C.j,0,n),n)}}
B.acI.prototype={
O(){return new B.acJ(new A.aa(Date.now(),0,!1),C.m4)}}
B.acJ.prototype={
af(){var x=this
x.ar()
$.aB.b1$.push(x)
x.kk()
x.as=A.q8(C.hV,new B.bJI(x))},
m(){var x,w=this
$.aB.iw(w)
x=w.Q
if(x!=null)x.aL(0)
x=w.as
if(x!=null)x.aL(0)
w.a8()},
ni(d){var x
if(d===C.eJ)this.kk()
else if(d===C.no){x=this.Q
if(x!=null)x.aL(0)}},
kk(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aL(0)
x=3
return A.d(A.aXD(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bJG(u,t))
s=t==null?null:t.b
if(s==null)s=C.kQ
u.Q=A.dj(s,u.gDF())
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gR().F($.ba(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.ce(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.l.eE(C.k.aO(x,1000)/1000)
u=C.l.ad(C.k.aO(x,1000)/C.k.aO(q.z.a,1000),0,1)
t=C.l.ad(A.aO(d,C.dN,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.F(A.a([new A.cf(x,52,s,!1,!0,p),C.a6,A.V(A.w(A.a([A.f(w,1,C.N,p,p,C.bY,p,p),D.cko],r),C.G,C.h,C.j),1)],r),C.t,C.h,C.j,0,p)
m=!m
if(m)x=A.bs6(C.u,A.kl("/q/"+n.a),C.yL,C.yM,C.a3,"C\xf3digo QR da conta",t)
else x=q.x?A.BS(0,t,0,t):A.c2(A.w(A.a([C.aEI,C.ay,D.cir,new A.ap(A.cW(C.tH,p,p,q.gDF(),p,p),p)],r),C.t,C.h,C.I),p,p)
x=A.a([s,C.bc,A.c2(A.aC(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.br,A.x(C.b9,A.ate(C.H,A.x(p,p,C.p,C.nN,p,p,p,p,p,p,p,p,p),p,u),C.p,C.bg,p,p,p,4,p,p,p,p,p),C.M,A.F(A.a([A.V(A.f("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c8u,p,p),1),D.ct3],r),C.t,C.h,C.j,0,p)],r))
return A.w(x,C.C,C.h,C.j)}}
B.aVc.prototype={}
B.aVy.prototype={}
B.aVD.prototype={}
B.VV.prototype={
O(){return new B.ai6(B.dCc(D.ar5,D.bt7),null,null)}}
B.ai6.prototype={
gLb(){var x,w=this,v=w.e
if(v===$){x=A.cx(null,M.NM,null,null,w)
w.e!==$&&A.b0()
w.e=x
v=x}return v},
af(){this.ar()
$.aB.b1$.push(this)},
c_(){var x,w,v=this
v.dL()
x=v.c
x.toString
if(A.aO(x,null,y.w).w.ax)v.gLb().cZ(0)
else{x=v.gLb()
w=x.r
if(!(w!=null&&w.a!=null))x.aDJ(0,!0)}},
ni(d){if(this.f)return
if(d===C.eJ)this.d.jC(0)
else if(d===C.no)this.d.cZ(0)},
m(){var x=this
$.aB.iw(x)
x.gLb().m()
x.d.m()
x.aR5()},
Ee(d){return this.baJ(d)},
baJ(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$Ee=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dV0(t)
if(p==null){s=u.c.P(y.q).f
s.YK()
s.a3(D.c0i)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cZ(0),$async$Ee)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.af(r).ai(m,null,y.X),$async$Ee)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jC(0),$async$Ee)
case 5:case 1:return A.l(v,w)}})
return A.m($async$Ee,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a3(16),s=x.d,r=y.p,q=A.c2(A.aC(A.bu(C.an,A.a([D.bQO,A.eV(x.gLb(),new B.cvz(x,u),w)],r),C.x,C.ax,w),u,u),w,w),p=A.a3(999)
r=A.a([A.hV(t,A.aC(A.bu(C.an,A.a([C.hj,new B.a5Y(s,x.gbaI(),new B.cvA(),w),q,A.c9(16,A.c2(A.x(w,D.ciS,C.p,w,w,new A.R(C.u,w,A.aX(C.bg,1),p,w,w,C.z),w,w,w,C.dV,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.da,w),v,w))],r)
if(x.a.d)r.push(new A.jz(s,new B.cvB(x),w,w,y.n))
return A.w(r,C.C,C.h,C.j)}}
B.Yh.prototype={
t(d){return D.apD}}
B.aGT.prototype={
b_(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aE(),m=A.bb()
m.r=C.u.gu(0)
m.b=C.bM
m.c=4
m.d=C.jw
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cM(n,C.aO,o,o,A.a([],v))
u.ap(new A.fa(2,44))
u.ap(new A.cV(2,16))
u.AB(D.bKe,C.lk)
u.ap(new A.cV(44,2))
d.dG(u,m)
u=new A.cM(n,C.aO,o,o,A.a([],v))
t=x-44
u.ap(new A.fa(t,2))
s=x-16
u.ap(new A.cV(s,2))
r=x-2
u.AB(new A.M(r,16),C.lk)
u.ap(new A.cV(r,44))
d.dG(u,m)
u=new A.cM(n,C.aO,o,o,A.a([],v))
q=w-44
u.ap(new A.fa(r,q))
p=w-16
u.ap(new A.cV(r,p))
r=w-2
u.AB(new A.M(s,r),C.lk)
u.ap(new A.cV(t,r))
d.dG(u,m)
v=new A.cM(n,C.aO,o,o,A.a([],v))
v.ap(new A.fa(44,r))
v.ap(new A.cV(16,r))
v.AB(new A.M(2,p),C.lk)
v.ap(new A.cV(2,q))
d.dG(v,m)},
e3(d){return!1}}
B.aVH.prototype={}
B.am4.prototype={
m(){var x=this,w=x.bG$
if(w!=null)w.a1(0,x.gh4())
x.bG$=null
x.a8()},
bU(){this.cw()
this.cS()
this.h5()}}
B.arw.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a5Y.prototype={
O(){return new B.aLw()}}
B.aLw.prototype={
b9A(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.jz(x,new B.cdF(this),null,null,y.n)},
YU(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$YU=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hf(t,A.v(t).i("hf<1>")).Z7(s.d,!1,B.dUD())
x=2
return A.d(u.jC(0),$async$YU)
case 2:return A.l(null,w)}})
return A.m($async$YU,w)},
Nu(){var x=0,w=A.n(y.H),v=this,u
var $async$Nu=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aL(0)
x=2
return A.d(y.r.b(u)?u:A.dX(u,y.H),$async$Nu)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cZ(0),$async$Nu)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$Nu,w)},
af(){var x,w=this
w.ar()
x=w.a.c
w.d!==$&&A.bE()
w.d=x
w.YU()},
m(){this.a8()
this.Nu()},
ni(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.yl}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jC(0)
break
case 2:w.cZ(0)
break}}}
B.aVw.prototype={}
B.a60.prototype={
bkz(){var x=this
x.CW=$.Iv().gawQ().Z7(new B.bkw(x),!1,new B.bkx(x))
x.cx=$.Iv().gaEi().le(new B.bky(x))
x.cy=$.Iv().gaFn().le(new B.bkz(x))},
b9V(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aL(0)
w=x.cx
if(w!=null)w.aL(0)
w=x.cy
if(w!=null)w.aL(0)
x.cy=x.cx=x.CW=null
w=x.a
x.su(0,w.bts(!1,w.r===C.jD?C.jD:C.ac5))
return!0},
jC(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jC=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.yf(C.yk,A.ye(null,null,C.yk.geu(0))))
if(s.a.e){x=1
break}r=C.BM
q=new B.bDu(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bkz()
x=7
return A.d($.Iv().ln(0,q),$async$jC)
case 7:p=f
if(!s.db)s.su(0,s.a.btO(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tK){o=m
if(!s.db)s.su(0,s.a.btQ(C.BM,o,!0,!1,C.aW,C.jD,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jC,w)},
cZ(d){var x=0,w=A.n(y.H),v=this
var $async$cZ=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b9V()?2:3
break
case 2:x=4
return A.d($.Iv().cZ(0),$async$cZ)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cZ,w)},
tR(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tR=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ai(A.yf(C.a24,A.ye(null,null,C.a24.geu(0))))
if(u.db)A.ai(A.yf(C.yk,A.ye(null,null,C.yk.geu(0))))
if(!t.e){x=1
break}if(t.r===C.jD){x=1
break}x=3
return A.d($.Iv().tR(),$async$tR)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tR,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.hg()
x=3
return A.d($.Iv().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.yg.prototype={
N6(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.yg(w,v,f,u,t,s,r,k==null?x.w:k)},
bts(d,e){var x=null
return this.N6(x,x,x,x,d,x,e,x)},
btO(d,e,f,g,h,i){return this.N6(d,e,null,f,g,h,i,null)},
btQ(d,e,f,g,h,i,j){return this.N6(null,d,e,f,g,h,i,j)},
btc(d){var x=null
return this.N6(x,x,x,x,x,x,x,d)},
bt6(d){var x=null
return this.N6(x,x,x,x,x,x,d,x)}}
B.aAx.prototype={
t(d){var x=null,w=A.a([D.bLl],y.p)
w.push(A.f(C.kd.geu(0),x,x,x,x,C.aaR,x,x))
return A.jk(A.c2(A.w(w,C.t,C.h,C.I),x,x),C.as,!0)}}
B.bDu.prototype={
a_J(){var x,w,v=this,u=A.H(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("ao<1,u>")
x=A.W(new A.ao(x,new B.bDv(),w),w.i("aQ.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:B})","E<~>(mQ)","Yh(K,tK,e?)","cp(K,yg,e?)","e(K,yg,e?)","~(O,cj)"])
B.cR3.prototype={
$1(d){return new H.G1(I.yI,d,this.a)},
$S:1439}
B.cR0.prototype={
$1(d){return this.a.$0()},
$S:157}
B.cR1.prototype={
$1(d){return this.a.$0()},
$S:157}
B.cR2.prototype={
$1(d){return this.a.$0()},
$S:157}
B.b7A.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:126}
B.ce6.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aL(0)
x.w=A.dj(C.e6,new B.ce5(x))},
$S:0}
B.ce5.prototype={
$0(){return this.a.DG(!0)},
$S:0}
B.ce2.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.ce4.prototype={
$1(d){var x=this.a
return x.p(new B.ce3(x,d))},
$S:11}
B.ce3.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.ckg.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.ckh.prototype={
$1(d){if(d===1)this.a.Rj()},
$S:11}
B.bXb.prototype={
$0(){return A.hQ(this.a,!1)},
$S:0}
B.bJI.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bJH())},
$S:55}
B.bJH.prototype={
$0(){},
$S:0}
B.bJG.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).dv(v)
u.z=v>3e7?x:C.m4}},
$S:0}
B.cvA.prototype={
$3(d,e,f){return D.cov},
$S:z+3}
B.cvz.prototype={
$2(d,e){var x=null,w=this.a.gLb().x
w===$&&A.b()
return A.c9(x,A.x(x,x,C.p,C.nN,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:220}
B.cvB.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jD)return C.a8
x=t===C.ac6
t=x?C.dR:C.eO
w=A.a3(999)
v=x?"Ligada":"Desligada"
return new A.N(D.asx,A.br(u,!0,u,A.fx(!1,u,!0,A.x(u,A.F(A.a([D.aAS,A.x(u,A.f(v,u,u,u,u,A.aK(u,u,x?C.dT:C.c9,u,u,u,u,u,u,u,u,12,u,u,C.D,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.p,u,u,new A.R(t,u,u,w,u,u,C.z),u,u,u,C.dV,u,u,u)],y.p),C.t,C.h,C.j,0,u),C.p,u,C.iX,E.Lh,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbFj(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a9,u),u)},
$S:z+4}
B.cdF.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.apE}x=e.c
if(x!=null){w=new B.aAx(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jq(new B.cdE(this.a,e))},
$S:z+5}
B.cdE.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b9A(u,e)
v.a.toString
x=u.f
v=A.ak(1/0,e.a,e.b)
u=A.ak(1/0,e.c,e.d)
w=A.qD(A.GK(A.tm(C.H,A.aC($.Iv().awV(),x.b,x.a),C.p,C.bh),new A.ah(v,u)),C.x,null)
return w},
$S:104}
B.bkw.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1440}
B.bkx.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xn(d)},
$S:77}
B.bky.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bt6(d))},
$S:1441}
B.bkz.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.btc(d))},
$S:76}
B.bDv.prototype={
$1(d){return d.c},
$S:1442};(function aliases(){var x=B.am4.prototype
x.aR5=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.ags.prototype,"gDF",0,0,null,["$1$announce","$0"],["DG","kk"],1,0,0)
w(B.ah9.prototype,"gDF","kk",0)
w(B.acJ.prototype,"gDF","kk",0)
v(B.ai6.prototype,"gbaI","Ee",2)
u(B,"dUD","dCf",6)
var t
w(t=B.a60.prototype,"gbFj","tR",0)
w(t,"geJ","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.O,[B.axC,B.UV,B.yg,B.bDu])
v(A.bz,[B.cR3,B.cR0,B.cR1,B.cR2,B.b7A,B.ce4,B.ckh,B.bJI,B.cvA,B.cvB,B.cdF,B.bkw,B.bkx,B.bky,B.bkz,B.bDv])
u(B.JW,A.eT)
v(A.I,[B.agr,B.ah8,B.VV,B.a5Y])
v(A.Y,[B.aVy,B.aVD,B.aVH,B.aVw])
u(B.ags,B.aVy)
v(A.bQ,[B.ce6,B.ce5,B.ce2,B.ce3,B.ckg,B.bXb,B.bJH,B.bJG])
u(B.ah9,B.aVD)
v(A.G,[B.aeA,B.afz,B.aj2,B.akI,B.akq,B.aIs,B.Yh,B.aAx])
u(B.acI,A.dI)
u(B.aVc,A.dA)
u(B.acJ,B.aVc)
u(B.am4,B.aVH)
u(B.ai6,B.am4)
v(A.cy,[B.cvz,B.cdE])
u(B.aGT,A.vb)
u(B.arw,A.fn)
u(B.aLw,B.aVw)
u(B.a60,A.d7)
x(B.aVc,A.ew)
x(B.aVy,A.ew)
x(B.aVD,A.ew)
x(B.aVH,A.ew)
w(B.am4,A.i2)
x(B.aVw,A.ew)})()
A.bD(b.typeUniverse,JSON.parse('{"agr":{"I":[],"e":[],"h":[]},"ah8":{"I":[],"e":[],"h":[]},"acI":{"I":[],"e":[],"h":[]},"JW":{"I":[],"e":[],"h":[]},"ags":{"Y":["agr"],"ew":[]},"ah9":{"Y":["ah8"],"ew":[]},"aeA":{"G":[],"e":[],"h":[]},"afz":{"G":[],"e":[],"h":[]},"aj2":{"G":[],"e":[],"h":[]},"akI":{"G":[],"e":[],"h":[]},"akq":{"G":[],"e":[],"h":[]},"aIs":{"G":[],"e":[],"h":[]},"acJ":{"Y":["acI"],"ew":[]},"VV":{"I":[],"e":[],"h":[]},"Yh":{"G":[],"e":[],"h":[]},"ai6":{"Y":["VV"],"ew":[]},"aGT":{"b_":[]},"a5Y":{"I":[],"e":[],"h":[]},"aLw":{"Y":["a5Y"],"ew":[]},"a60":{"d7":["yg"],"b_":[]},"aAx":{"G":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{D:x("cE"),r:x("E<~>"),k:x("r<kQ>"),x:x("r<eP>"),G:x("r<UV>"),v:x("r<fW>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(u,c,c?,u?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dK"),Y:x("UV"),N:x("c"),n:x("jz<yg>"),J:x("lz<mQ>"),q:x("di"),z:x("@"),t:x("t<UV>?"),g:x("t<@>?"),X:x("O?"),u:x("axC?"),E:x("rF?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aeS=new A.lN("Hoje",22,null)
D.aeV=new A.lN("D\xe1 entrada em",22,null)
D.c7w=new A.P(!0,C.u,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cdV=new A.C("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c7w,C.a4,null,null,null,null,null,null)
D.bLJ=new A.N(C.iy,D.cdV,null)
D.ak8=new A.em(C.H,null,null,D.bLJ,null)
D.apD=new A.lQ(C.c9,!0,D.ak8,null)
D.apE=new A.lQ(C.as,!0,null,null)
D.ar5=new B.arw(0,0,"noDuplicates")
D.ar6=new B.arw(1,1,"normal")
D.ve=new A.k_(0.5,0.5,null,null,C.bg,null)
D.asx=new A.Z(0,14,0,0)
D.cjK=new A.C("Lanterna",null,C.bW,null,null,null,null,null,null,null)
D.aAS=new A.bs(1,C.ak,D.cjK,null)
D.aEx=new A.aY(C.l3,22,C.y,null,null,null)
D.cqk=new B.afz("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bRq=new B.VV(420,!0,null,null)
D.bgk=x([D.cqk,C.V,D.bRq],y.p)
D.bt7=x([C.uc],y.k)
D.aJl=new A.eP("O meu QR",0)
D.QH=new A.eP("Scannear",0)
D.by5=x([D.aJl,D.QH],y.x)
D.aJi=new A.eP("Cobrar",0)
D.byG=x([D.QH,D.aJi],y.x)
D.ctN=x([],y.k)
D.bA9=x([],y.G)
D.bKe=new A.M(16,2)
D.aDf=new A.b5(57911,"MaterialIcons",null,!1)
D.aDE=new A.aY(D.aDf,null,C.u,null,null,null)
D.bLl=new A.N(C.NX,D.aDE,null)
D.cge=new A.C("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bW,null,null,null,null,null,null,null)
D.bLD=new A.N(C.qJ,D.cge,null)
D.ckG=new A.C("Sem marca\xe7\xf5es para hoje.",null,C.bW,null,null,null,null,null,null,null)
D.bM5=new A.N(C.cD,D.ckG,null)
D.ce2=new A.C("Entrada",null,C.hN,null,null,null,null,null,null,null)
D.bMe=new A.N(E.Os,D.ce2,null)
D.cpk=new B.aGT(null)
D.aqF=new A.tc(D.cpk,null,C.aW,null,null)
D.bQO=new A.eA(0,0,0,0,null,null,D.aqF,null)
D.bSl=new A.T("Bilhete",!1)
D.bSR=new A.T("Organizas",!1)
D.bTD=new A.T("Por entrar",!1)
D.bU4=new A.T("Sem bilhete pago",!1)
D.cca=new A.C("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c0i=new A.bI(D.cca,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.x,null)
D.c51=new A.P(!0,C.y,null,null,null,null,20,C.D,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c8u=new A.P(!0,C.Z,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.cF,null,null)
D.cb0=new A.C("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bW,C.a4,null,null,null,null,null,null)
D.cir=new A.C("Sem liga\xe7\xe3o",null,C.J,null,null,null,null,null,null,null)
D.ciS=new A.C("\xc0 procura de um QR\u2026",null,C.ig,null,null,null,null,null,null,null)
D.cko=new A.C("Um QR para todos os eventos",null,C.J,null,null,null,null,null,null,null)
D.cog=new B.acI(null)
D.cov=new B.Yh(null)
D.cql=new B.afz("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.crv=new B.agr(null)
D.crK=new B.ah8(null)
D.ct3=new B.akq("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["n3Yh6bxeE/pehPtQGEXLvXeDUVM="]=a.current})($__dart_deferred_initializers__);