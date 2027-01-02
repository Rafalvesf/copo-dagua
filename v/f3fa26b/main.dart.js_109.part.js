((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dVF(d){var x,w,v=A.aV("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fw(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aP1(w,x)},
cQs(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cQs=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i0("partner_today",y.z),$async$cQs)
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
l=A.aB(J.i(q,"people"))
l=l==null?null:C.l.G(l)
k=A.aB(J.i(q,"arrived"))
k=k==null?null:C.l.G(k)
if(k==null)k=0
J.bd(r,new A.aPv([k,n,m,l]))}}p=A.aB(J.i(s,"charged_cents"))
p=p==null?null:C.l.G(p)
if(p==null)p=0
o=A.aB(J.i(s,"charged_count"))
o=o==null?null:C.l.G(o)
if(o==null)o=0
v=new B.axK(r,p,o)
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
return A.m($async$cQs,w)},
axK:function axK(d,e,f){this.a=d
this.b=e
this.c=f},
dD3(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
g=A.p(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cS(A.p(x==null?"":x))
w=A.y(j.h(d,"location"))
v=J.o(j.h(d,"role"),"organizer")
u=J.o(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.y(J.i(i,"status")):k
if(s){s=A.aB(J.i(i,"quantity"))
s=s==null?k:C.l.G(s)
if(s==null)s=1}else s=1
q=A.aB(j.h(d,"table"))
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
o.push(new A.aOP(A.de(A.p(m.h(n,"at"))).d2(),l))}}return new B.UY(h,g,x,w,v,u,r,s,q,p,o)},
cQq(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cQq=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i0("my_entries",y.z),$async$cQq)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ag(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bd(r,B.dD3(q))}v=r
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
return A.m($async$cQq,w)},
dUY(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbp().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cRD(w)
u=u.ch
u===$&&A.b()
return u.MS(0,"entries-"+w,C.yV).OL(new B.cRA(d),C.Hs,x.$1("user_id"),v,"event_checkins").OL(new B.cRB(d),C.Hs,x.$1("user_id"),v,"booking_arrivals").OL(new B.cRC(d),C.Ht,x.$1("buyer_id"),v,"event_tickets").Qz(0)},
UY:function UY(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cRD:function cRD(d){this.a=d},
cRA:function cRA(d){this.a=d},
cRB:function cRB(d){this.a=d},
cRC:function cRC(d){this.a=d},
dzC(){return new B.K_(null)},
dlw(d){return C.f.aP(C.k.k(A.hc(d)),2,"0")+":"+C.f.aP(C.k.k(A.fX(d)),2,"0")},
K_:function K_(d){this.a=d},
b7K:function b7K(){},
agy:function agy(d){this.a=d},
agz:function agz(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
ceG:function ceG(d){this.a=d},
ceF:function ceF(d){this.a=d},
ceC:function ceC(d,e){this.a=d
this.b=e},
ceE:function ceE(d){this.a=d},
ceD:function ceD(d,e){this.a=d
this.b=e},
ahf:function ahf(d){this.a=d},
ahg:function ahg(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
ckS:function ckS(d,e){this.a=d
this.b=e},
ckT:function ckT(d){this.a=d},
aeG:function aeG(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bXm:function bXm(d){this.a=d},
afG:function afG(d,e){this.c=d
this.a=e},
aj9:function aj9(d,e){this.c=d
this.a=e},
akR:function akR(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
akz:function akz(d,e,f){this.c=d
this.d=e
this.a=f},
aIx:function aIx(d,e){this.c=d
this.a=e},
acO:function acO(d){this.a=d},
acP:function acP(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bJT:function bJT(d){this.a=d},
bJS:function bJS(){},
bJR:function bJR(d,e){this.a=d
this.b=e},
aVh:function aVh(){},
aVD:function aVD(){},
aVI:function aVI(){},
VY:function VY(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aid:function aid(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.ec$=e
_.bG$=f
_.c=_.a=null},
cwb:function cwb(){},
cwa:function cwa(d,e){this.a=d
this.b=e},
cwc:function cwc(d){this.a=d},
Yk:function Yk(d){this.a=d},
aGY:function aGY(d){this.a=d},
aVM:function aVM(){},
amd:function amd(){},
arF:function arF(d,e,f){this.c=d
this.a=e
this.b=f},
dCU(d,e){},
a61:function a61(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aLC:function aLC(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cee:function cee(d){this.a=d},
ced:function ced(d,e){this.a=d
this.b=e},
aVB:function aVB(){},
dCR(d,e){var x=null,w=d===D.arz?250:0
return new B.a64(d,w,e,new A.ly(x,x,y.J),new B.yi(x,C.BN,x,!1,!1,C.aX,C.jB,1),$.ab())},
a64:function a64(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.X$=0
_.a_$=i
_.aF$=_.b7$=0},
bkG:function bkG(d){this.a=d},
bkH:function bkH(d){this.a=d},
bkI:function bkI(d){this.a=d},
bkJ:function bkJ(d){this.a=d},
yi:function yi(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aAC:function aAC(d){this.a=d},
bDF:function bDF(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bDG:function bDG(){}},D,F,E,G,H,I,K,L,M,N
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[13],B)
D=c[275]
F=c[84]
E=c[281]
G=c[277]
H=c[278]
I=c[121]
K=c[229]
L=c[279]
M=c[276]
N=c[280]
B.axK.prototype={}
B.UY.prototype={}
B.K_.prototype={
ba(d,e){var x=y.E
return e.F(A.cD($.b9(),new B.b7K(),y.D,x),x)===C.ds?D.csh:D.cs2}}
B.agy.prototype={
O(){return new B.agz()}}
B.agz.prototype={
af(){var x=this
x.ar()
$.aA.b1$.push(x)
x.kk()
x.r=B.dUY(new B.ceG(x))},
m(){var x,w,v=this
$.aA.iw(v)
x=v.w
if(x!=null)x.aL(0)
x=v.r
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yi(x)}v.a9()},
ni(d){if(d===C.eM)this.kk()},
DH(d){return this.b8T(d)},
kk(){return this.DH(!1)},
b8T(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$DH=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.H(y.N,y.Y)
o=u.e
o=J.ag(o==null?D.bAC:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cQq(),$async$DH)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.ceC(u,s))
if(!d||s==null){x=1
break}for(o=J.ag(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga6(t).b:null}if(q!=null){p=u.c.P(y.q).f
o=A.f(q,null,null,null,null,null,null,null)
p.a3(new A.bK(o,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$DH,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gDG(),n=q.d,m=n?1:0
if(n)n=D.bgN
else{n=y.p
x=A.a([D.coO,C.js,D.afd,C.ax],n)
w=p==null
if(w&&!q.f)x.push(M.a9O)
else if(w)x.push(new B.aj9(o,null))
else if(J.dH(p))x.push(D.bM7)
else{w=A.a([],n)
for(v=A.d_(p,0,y.Y),u=J.ag(v.a),t=v.b,v=new A.b8(u,t,A.v(v).i("b8<1>"));v.q();){s=v.c
s=s>=0?new A.T(t+s,u.gD(u)):A.ah(A.bE())
r=A.a([],n)
if(s.a>0)r.push(D.ve)
r.push(new B.aIx(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.aeG(o,D.bgt,m,new B.ceE(q),n,null)}}
B.ahf.prototype={
O(){return new B.ahg()}}
B.ahg.prototype={
af(){this.ar()
$.aA.b1$.push(this)
this.kk()},
m(){$.aA.iw(this)
this.a9()},
ni(d){if(d===C.eM)this.kk()},
kk(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cQs(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.ckS(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
Rk(){var x=0,w=A.n(y.H),v=this,u
var $async$Rk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.af(u).ai("/cobrar",null,y.X),$async$Rk)
case 2:if(v.c!=null)v.kk()
return A.l(null,w)}})
return A.m($async$Rk,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gDG(),k=y.p,j=A.a([D.cqT,C.V,new B.VY(290,!1,l,n),C.js,G.KT,C.ax],k),i=m==null
if(i&&!o.e)j.push(H.a9L)
else if(i)j.push(new B.aj9(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bMA)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u].a
s=t[1]
r=A.a([],v)
q=t[2]
if(q!=null)r.push(q)
q=t[3]
if(q!=null)r.push(q===1?"1 pessoa":A.p(q)+" pessoas")
r=C.e.Y(r,", ")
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
t=p}C.e.n(i,A.a([D.ve,new B.akR(s,r,t,q>0,n,n)],k))}i.push(D.ve)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.akR("Cobrado hoje",k,n,!1,F.cPO(m.b),n))
i.push(D.ve)
C.e.n(j,i)}return new B.aeG(l,D.bER,0,new B.ckT(o),j,n)}}
B.aeG.prototype={
t(d){var x=this,w=null,v=A.aO(d,C.aU,y.w).w
return A.cq(w,C.bs,A.bJ(!0,A.By(A.d7(A.a([new A.M(C.iw,new A.d8(C.b9,w,w,A.j2(C.fx,!1,new B.bXm(d),"Voltar"),w),w),D.bMJ,C.ac,A.tE(!1,32,20,x.f,x.e,x.d),C.bd,new A.M(C.bM,A.w(x.r,C.B,C.h,C.j),w)],y.p),w,new A.Z(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a3,!1),!0,w)}}
B.afG.prototype={
t(d){var x=null
return A.f(this.c,x,x,x,x,C.J,x,x)}}
B.aj9.prototype={
t(d){var x=null
return new A.M(C.qK,A.w(A.a([D.cby,new A.ap(A.cX(C.tH,x,x,this.c,x,x),x)],y.p),C.t,C.h,C.j),x)}}
B.akR.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.f(x.c,w,w,w,w,C.a0,w,w)],v),t=x.d
if(t.length!==0)u.push(A.f(t,w,w,w,w,C.J,w,w))
v=A.a([A.U(A.w(u,C.H,C.h,C.j),1),C.af],v)
u=x.e
if(u!=null){t=x.f?$.aI:C.y
v.push(A.x(w,A.f(u,w,w,w,w,C.py,w,w),C.o,t,w,w,w,w,w,C.dZ,w,w,w))}u=x.r
if(u!=null)v.push(A.f(u,w,w,w,w,C.a0,w,w))
return new A.M(C.cf,A.F(v,C.t,C.h,C.j,0,w),w)}}
B.akz.prototype={
t(d){var x=null,w=this.d?$.aI:C.y
return A.x(x,A.f(this.c,x,x,x,x,C.py,x,x),C.o,w,x,x,x,x,x,C.dZ,x,x,x)}}
B.aIx.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.c8[A.dG(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.p(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.Y(k,", ")
k=m.z
t=k.length===0?n:C.e.ga6(k)
k=m.y
if(k!=null)s=new A.T("Entrou \xe0s "+B.dlw(k),!0)
else if(t!=null){k=new A.T("Chegou \xe0s "+B.dlw(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bUz
else if(x)k=D.bTl
else k=m.f?D.bSQ:D.bU7
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.x(C.F,j?D.aEZ:A.w(A.a([A.f(""+A.aw(l),n,n,n,n,D.c5y,n,n),C.aB,A.f(C.aV[A.aj(l)-1].toUpperCase(),n,n,n,n,C.pF,n,n)],y.p),C.t,C.h,C.I),C.o,C.ag,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.f(m.b,n,n,n,n,C.a0,n,n)],x)
if(u.length!==0)w.push(new A.M(L.O9,A.f(u,n,n,n,n,C.J,n,n),n))
return new A.M(C.cF,A.F(A.a([k,C.dp,A.U(A.w(w,C.H,C.h,C.j),1),C.af,new B.akz(o,q,n)],x),C.t,C.h,C.j,0,n),n)}}
B.acO.prototype={
O(){return new B.acP(new A.aa(Date.now(),0,!1),C.m8)}}
B.acP.prototype={
af(){var x=this
x.ar()
$.aA.b1$.push(x)
x.kk()
x.as=A.q9(C.hV,new B.bJT(x))},
m(){var x,w=this
$.aA.iw(w)
x=w.Q
if(x!=null)x.aL(0)
x=w.as
if(x!=null)x.aL(0)
w.a9()},
ni(d){var x
if(d===C.eM)this.kk()
else if(d===C.nt){x=this.Q
if(x!=null)x.aL(0)}},
kk(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aL(0)
x=3
return A.d(A.aXI(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bJR(u,t))
s=t==null?null:t.b
if(s==null)s=C.kQ
u.Q=A.dj(s,u.gDG())
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gR().F($.b9(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.ce(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.l.eE(C.k.aO(x,1000)/1000)
u=C.l.ad(C.k.aO(x,1000)/C.k.aO(q.z.a,1000),0,1)
t=C.l.ad(A.aO(d,C.dP,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.F(A.a([new A.ch(x,52,s,!1,!0,p),C.a6,A.U(A.w(A.a([A.f(w,1,C.N,p,p,C.bY,p,p),D.ckX],r),C.H,C.h,C.j),1)],r),C.t,C.h,C.j,0,p)
m=!m
if(m)x=A.bsi(C.u,A.km("/q/"+n.a),C.yM,C.yN,C.a3,"C\xf3digo QR da conta",t)
else x=q.x?A.BR(0,t,0,t):A.c1(A.w(A.a([C.aF9,C.ax,D.cj_,new A.ap(A.cX(C.tH,p,p,q.gDG(),p,p),p)],r),C.t,C.h,C.I),p,p)
x=A.a([s,C.bd,A.c1(A.az(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.br,A.x(C.b9,A.atn(C.F,A.x(p,p,C.o,C.nS,p,p,p,p,p,p,p,p,p),p,u),C.o,C.bg,p,p,p,4,p,p,p,p,p),C.M,A.F(A.a([A.U(A.f("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c91,p,p),1),D.ctB],r),C.t,C.h,C.j,0,p)],r))
return A.w(x,C.B,C.h,C.j)}}
B.aVh.prototype={}
B.aVD.prototype={}
B.aVI.prototype={}
B.VY.prototype={
O(){return new B.aid(B.dCR(D.ary,D.btB),null,null)}}
B.aid.prototype={
gLc(){var x,w=this,v=w.e
if(v===$){x=A.cv(null,N.NW,null,null,w)
w.e!==$&&A.b0()
w.e=x
v=x}return v},
af(){this.ar()
$.aA.b1$.push(this)},
c_(){var x,w,v=this
v.dL()
x=v.c
x.toString
if(A.aO(x,null,y.w).w.ax)v.gLc().cZ(0)
else{x=v.gLc()
w=x.r
if(!(w!=null&&w.a!=null))x.aDQ(0,!0)}},
ni(d){if(this.f)return
if(d===C.eM)this.d.jD(0)
else if(d===C.nt)this.d.cZ(0)},
m(){var x=this
$.aA.iw(x)
x.gLc().m()
x.d.m()
x.aRc()},
Ef(d){return this.baP(d)},
baP(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$Ef=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dVF(t)
if(p==null){s=u.c.P(y.q).f
s.YN()
s.a3(D.c0O)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cZ(0),$async$Ef)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.af(r).ai(m,null,y.X),$async$Ef)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jD(0),$async$Ef)
case 5:case 1:return A.l(v,w)}})
return A.m($async$Ef,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a1(16),s=x.d,r=y.p,q=A.c1(A.az(A.bu(C.an,A.a([D.bRj,A.eW(x.gLc(),new B.cwa(x,u),w)],r),C.x,C.ay,w),u,u),w,w),p=A.a1(999)
r=A.a([A.hl(t,A.az(A.bu(C.an,A.a([C.jR,new B.a61(s,x.gbaO(),new B.cwb(),w),q,A.c9(16,A.c1(A.x(w,D.cjq,C.o,w,w,new A.R(C.u,w,A.aX(C.bg,1),p,w,w,C.z),w,w,w,C.dZ,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.db,w),v,w))],r)
if(x.a.d)r.push(new A.hQ(s,new B.cwc(x),w,w,y.n))
return A.w(r,C.B,C.h,C.j)}}
B.Yk.prototype={
t(d){return D.aq4}}
B.aGY.prototype={
b_(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aE(),m=A.bb()
m.r=C.u.gu(0)
m.b=C.bN
m.c=4
m.d=C.ju
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cM(n,C.aO,o,o,A.a([],v))
u.ap(new A.fb(2,44))
u.ap(new A.cW(2,16))
u.AC(D.bKI,C.ln)
u.ap(new A.cW(44,2))
d.dG(u,m)
u=new A.cM(n,C.aO,o,o,A.a([],v))
t=x-44
u.ap(new A.fb(t,2))
s=x-16
u.ap(new A.cW(s,2))
r=x-2
u.AC(new A.N(r,16),C.ln)
u.ap(new A.cW(r,44))
d.dG(u,m)
u=new A.cM(n,C.aO,o,o,A.a([],v))
q=w-44
u.ap(new A.fb(r,q))
p=w-16
u.ap(new A.cW(r,p))
r=w-2
u.AC(new A.N(s,r),C.ln)
u.ap(new A.cW(t,r))
d.dG(u,m)
v=new A.cM(n,C.aO,o,o,A.a([],v))
v.ap(new A.fb(44,r))
v.ap(new A.cW(16,r))
v.AC(new A.N(2,p),C.ln)
v.ap(new A.cW(2,q))
d.dG(v,m)},
e3(d){return!1}}
B.aVM.prototype={}
B.amd.prototype={
m(){var x=this,w=x.bG$
if(w!=null)w.a1(0,x.gh4())
x.bG$=null
x.a9()},
bU(){this.cv()
this.cS()
this.h5()}}
B.arF.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a61.prototype={
O(){return new B.aLC()}}
B.aLC.prototype={
b9G(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.hQ(x,new B.cee(this),null,null,y.n)},
YX(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$YX=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hg(t,A.v(t).i("hg<1>")).Za(s.d,!1,B.dVh())
x=2
return A.d(u.jD(0),$async$YX)
case 2:return A.l(null,w)}})
return A.m($async$YX,w)},
Nv(){var x=0,w=A.n(y.H),v=this,u
var $async$Nv=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aL(0)
x=2
return A.d(y.r.b(u)?u:A.dX(u,y.H),$async$Nv)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cZ(0),$async$Nv)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$Nv,w)},
af(){var x,w=this
w.ar()
x=w.a.c
w.d!==$&&A.bF()
w.d=x
w.YX()},
m(){this.a9()
this.Nv()},
ni(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.ym}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jD(0)
break
case 2:w.cZ(0)
break}}}
B.aVB.prototype={}
B.a64.prototype={
bkF(){var x=this
x.CW=$.Iz().gawX().Za(new B.bkG(x),!1,new B.bkH(x))
x.cx=$.Iz().gaEp().le(new B.bkI(x))
x.cy=$.Iz().gaFu().le(new B.bkJ(x))},
ba0(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aL(0)
w=x.cx
if(w!=null)w.aL(0)
w=x.cy
if(w!=null)w.aL(0)
x.cy=x.cx=x.CW=null
w=x.a
x.su(0,w.bty(!1,w.r===C.jB?C.jB:C.acm))
return!0},
jD(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jD=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.yh(C.yl,A.yg(null,null,C.yl.geu(0))))
if(s.a.e){x=1
break}r=C.BN
q=new B.bDF(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bkF()
x=7
return A.d($.Iz().ln(0,q),$async$jD)
case 7:p=f
if(!s.db)s.su(0,s.a.btU(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tL){o=m
if(!s.db)s.su(0,s.a.btW(C.BN,o,!0,!1,C.aX,C.jB,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jD,w)},
cZ(d){var x=0,w=A.n(y.H),v=this
var $async$cZ=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.ba0()?2:3
break
case 2:x=4
return A.d($.Iz().cZ(0),$async$cZ)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cZ,w)},
tS(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tS=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ah(A.yh(C.a2i,A.yg(null,null,C.a2i.geu(0))))
if(u.db)A.ah(A.yh(C.yl,A.yg(null,null,C.yl.geu(0))))
if(!t.e){x=1
break}if(t.r===C.jB){x=1
break}x=3
return A.d($.Iz().tS(),$async$tS)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tS,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.hg()
x=3
return A.d($.Iz().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.yi.prototype={
N7(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.yi(w,v,f,u,t,s,r,k==null?x.w:k)},
bty(d,e){var x=null
return this.N7(x,x,x,x,d,x,e,x)},
btU(d,e,f,g,h,i){return this.N7(d,e,null,f,g,h,i,null)},
btW(d,e,f,g,h,i,j){return this.N7(null,d,e,f,g,h,i,j)},
bti(d){var x=null
return this.N7(x,x,x,x,x,x,x,d)},
btc(d){var x=null
return this.N7(x,x,x,x,x,x,d,x)}}
B.aAC.prototype={
t(d){var x=null,w=A.a([D.bLP],y.p)
w.push(A.f(C.kc.geu(0),x,x,x,x,C.ab7,x,x))
return A.iT(A.c1(A.w(w,C.t,C.h,C.I),x,x),C.as,!0)}}
B.bDF.prototype={
a_M(){var x,w,v=this,u=A.H(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("ao<1,u>")
x=A.W(new A.ao(x,new B.bDG(),w),w.i("aQ.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:B})","E<~>(mR)","Yk(K,tL,e?)","cp(K,yi,e?)","e(K,yi,e?)","~(P,ck)"])
B.cRD.prototype={
$1(d){return new I.G2(K.yJ,d,this.a)},
$S:1441}
B.cRA.prototype={
$1(d){return this.a.$0()},
$S:152}
B.cRB.prototype={
$1(d){return this.a.$0()},
$S:152}
B.cRC.prototype={
$1(d){return this.a.$0()},
$S:152}
B.b7K.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:132}
B.ceG.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aL(0)
x.w=A.dj(C.e9,new B.ceF(x))},
$S:0}
B.ceF.prototype={
$0(){return this.a.DH(!0)},
$S:0}
B.ceC.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.ceE.prototype={
$1(d){var x=this.a
return x.p(new B.ceD(x,d))},
$S:10}
B.ceD.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.ckS.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.ckT.prototype={
$1(d){if(d===1)this.a.Rk()},
$S:10}
B.bXm.prototype={
$0(){return A.hS(this.a,!1)},
$S:0}
B.bJT.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bJS())},
$S:55}
B.bJS.prototype={
$0(){},
$S:0}
B.bJR.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).df(v)
u.z=v>3e7?x:C.m8}},
$S:0}
B.cwb.prototype={
$3(d,e,f){return D.cp2},
$S:z+3}
B.cwa.prototype={
$2(d,e){var x=null,w=this.a.gLc().x
w===$&&A.b()
return A.c9(x,A.x(x,x,C.o,C.nS,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:221}
B.cwc.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jB)return C.a9
x=t===C.acn
t=x?C.dT:C.eQ
w=A.a1(999)
v=x?"Ligada":"Desligada"
return new A.M(D.at_,A.br(u,!0,u,A.fx(!1,u,!0,A.x(u,A.F(A.a([D.aBi,A.x(u,A.f(v,u,u,u,u,A.aK(u,u,x?C.dV:C.cb,u,u,u,u,u,u,u,u,12,u,u,C.D,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.o,u,u,new A.R(t,u,u,w,u,u,C.z),u,u,u,C.dZ,u,u,u)],y.p),C.t,C.h,C.j,0,u),C.o,u,C.iX,E.Lr,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbFr(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.aa,u),u)},
$S:z+4}
B.cee.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.aq5}x=e.c
if(x!=null){w=new B.aAC(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.js(new B.ced(this.a,e))},
$S:z+5}
B.ced.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b9G(u,e)
v.a.toString
x=u.f
v=A.al(1/0,e.a,e.b)
u=A.al(1/0,e.c,e.d)
w=A.t5(A.GM(A.tm(C.F,A.az($.Iz().ax1(),x.b,x.a),C.o,C.bk),new A.ai(v,u)),C.x,null)
return w},
$S:106}
B.bkG.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1442}
B.bkH.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xm(d)},
$S:77}
B.bkI.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.btc(d))},
$S:1443}
B.bkJ.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bti(d))},
$S:74}
B.bDG.prototype={
$1(d){return d.c},
$S:1444};(function aliases(){var x=B.amd.prototype
x.aRc=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.agz.prototype,"gDG",0,0,null,["$1$announce","$0"],["DH","kk"],1,0,0)
w(B.ahg.prototype,"gDG","kk",0)
w(B.acP.prototype,"gDG","kk",0)
v(B.aid.prototype,"gbaO","Ef",2)
u(B,"dVh","dCU",6)
var t
w(t=B.a64.prototype,"gbFr","tS",0)
w(t,"geJ","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.P,[B.axK,B.UY,B.yi,B.bDF])
v(A.bz,[B.cRD,B.cRA,B.cRB,B.cRC,B.b7K,B.ceE,B.ckT,B.bJT,B.cwb,B.cwc,B.cee,B.bkG,B.bkH,B.bkI,B.bkJ,B.bDG])
u(B.K_,A.eQ)
v(A.I,[B.agy,B.ahf,B.VY,B.a61])
v(A.Y,[B.aVD,B.aVI,B.aVM,B.aVB])
u(B.agz,B.aVD)
v(A.bQ,[B.ceG,B.ceF,B.ceC,B.ceD,B.ckS,B.bXm,B.bJS,B.bJR])
u(B.ahg,B.aVI)
v(A.G,[B.aeG,B.afG,B.aj9,B.akR,B.akz,B.aIx,B.Yk,B.aAC])
u(B.acO,A.dK)
u(B.aVh,A.dB)
u(B.acP,B.aVh)
u(B.amd,B.aVM)
u(B.aid,B.amd)
v(A.cx,[B.cwa,B.ced])
u(B.aGY,A.vc)
u(B.arF,A.fo)
u(B.aLC,B.aVB)
u(B.a64,A.cU)
x(B.aVh,A.ex)
x(B.aVD,A.ex)
x(B.aVI,A.ex)
x(B.aVM,A.ex)
w(B.amd,A.i3)
x(B.aVB,A.ex)})()
A.bC(b.typeUniverse,JSON.parse('{"agy":{"I":[],"e":[],"h":[]},"ahf":{"I":[],"e":[],"h":[]},"acO":{"I":[],"e":[],"h":[]},"K_":{"I":[],"e":[],"h":[]},"agz":{"Y":["agy"],"ex":[]},"ahg":{"Y":["ahf"],"ex":[]},"aeG":{"G":[],"e":[],"h":[]},"afG":{"G":[],"e":[],"h":[]},"aj9":{"G":[],"e":[],"h":[]},"akR":{"G":[],"e":[],"h":[]},"akz":{"G":[],"e":[],"h":[]},"aIx":{"G":[],"e":[],"h":[]},"acP":{"Y":["acO"],"ex":[]},"VY":{"I":[],"e":[],"h":[]},"Yk":{"G":[],"e":[],"h":[]},"aid":{"Y":["VY"],"ex":[]},"aGY":{"b_":[]},"a61":{"I":[],"e":[],"h":[]},"aLC":{"Y":["a61"],"ex":[]},"a64":{"cU":["yi"],"b_":[]},"aAC":{"G":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{D:x("cF"),r:x("E<~>"),k:x("r<kR>"),x:x("r<et>"),G:x("r<UY>"),v:x("r<fW>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(u,c,c?,u?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dM"),Y:x("UY"),N:x("c"),n:x("hQ<yi>"),J:x("ly<mR>"),q:x("di"),z:x("@"),t:x("t<UY>?"),g:x("t<@>?"),X:x("P?"),u:x("axK?"),E:x("rE?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.afd=new A.md("D\xe1 entrada em",null)
D.c83=new A.O(!0,C.u,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ces=new A.C("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c83,C.a4,null,null,null,null,null,null)
D.bMd=new A.M(C.iy,D.ces,null)
D.akA=new A.ed(C.F,null,null,D.bMd,null)
D.aq4=new A.mh(C.cb,!0,D.akA,null)
D.aq5=new A.mh(C.as,!0,null,null)
D.ary=new B.arF(0,0,"noDuplicates")
D.arz=new B.arF(1,1,"normal")
D.ve=new A.k0(0.5,0.5,null,null,C.bg,null)
D.at_=new A.Z(0,14,0,0)
D.cki=new A.C("Lanterna",null,C.bW,null,null,null,null,null,null,null)
D.aBi=new A.bs(1,C.ak,D.cki,null)
D.aEZ=new A.aY(C.l5,22,C.y,null,null,null)
D.aJK=new A.et("O meu QR",0,!1,!1)
D.QT=new A.et("Scannear",0,!1,!1)
D.bgt=x([D.aJK,D.QT],y.x)
D.cqS=new B.afG("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bRV=new B.VY(420,!0,null,null)
D.bgN=x([D.cqS,C.V,D.bRV],y.p)
D.btB=x([C.uc],y.k)
D.cuj=x([],y.k)
D.bAC=x([],y.G)
D.aJL=new A.et("Cobrar",0,!1,!1)
D.bER=x([D.QT,D.aJL],y.x)
D.bKI=new A.N(16,2)
D.aDJ=new A.b4(57911,"MaterialIcons",null,!1)
D.aE7=new A.aY(D.aDJ,null,C.u,null,null,null)
D.bLP=new A.M(C.O6,D.aE7,null)
D.cgM=new A.C("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bW,null,null,null,null,null,null,null)
D.bM7=new A.M(C.qK,D.cgM,null)
D.cle=new A.C("Sem marca\xe7\xf5es para hoje.",null,C.bW,null,null,null,null,null,null,null)
D.bMA=new A.M(C.cF,D.cle,null)
D.ceA=new A.C("Entrada",null,C.hN,null,null,null,null,null,null,null)
D.bMJ=new A.M(E.OB,D.ceA,null)
D.cpS=new B.aGY(null)
D.ar5=new A.tc(D.cpS,null,C.aX,null,null)
D.bRj=new A.eG(0,0,0,0,null,null,D.ar5,null)
D.bSQ=new A.T("Bilhete",!1)
D.bTl=new A.T("Organizas",!1)
D.bU7=new A.T("Por entrar",!1)
D.bUz=new A.T("Sem bilhete pago",!1)
D.ccI=new A.C("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c0O=new A.bK(D.ccI,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.x,null)
D.c5y=new A.O(!0,C.y,null,null,null,null,20,C.D,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c91=new A.O(!0,C.Z,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.cx,null,null)
D.cby=new A.C("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bW,C.a4,null,null,null,null,null,null)
D.cj_=new A.C("Sem liga\xe7\xe3o",null,C.J,null,null,null,null,null,null,null)
D.cjq=new A.C("\xc0 procura de um QR\u2026",null,C.ii,null,null,null,null,null,null,null)
D.ckX=new A.C("Um QR para todos os eventos",null,C.J,null,null,null,null,null,null,null)
D.coO=new B.acO(null)
D.cp2=new B.Yk(null)
D.cqT=new B.afG("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cs2=new B.agy(null)
D.csh=new B.ahf(null)
D.ctB=new B.akz("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["H23IgABuCaJq/Kvmoby/hwmeF54="]=a.current})($__dart_deferred_initializers__);