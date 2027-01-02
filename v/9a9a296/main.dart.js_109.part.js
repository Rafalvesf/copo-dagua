((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dV8(d){var x,w,v=A.aV("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fw(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aOW(w,x)},
cPZ(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cPZ=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i0("partner_today",y.z),$async$cPZ)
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
J.bd(r,new A.aPp([k,n,m,l]))}}p=A.aB(J.i(s,"charged_cents"))
p=p==null?null:C.l.G(p)
if(p==null)p=0
o=A.aB(J.i(s,"charged_count"))
o=o==null?null:C.l.G(o)
if(o==null)o=0
v=new B.axE(r,p,o)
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
return A.m($async$cPZ,w)},
axE:function axE(d,e,f){this.a=d
this.b=e
this.c=f},
dCx(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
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
o.push(new A.aOJ(A.de(A.p(m.h(n,"at"))).d2(),l))}}return new B.UW(h,g,x,w,v,u,r,s,q,p,o)},
cPX(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cPX=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i0("my_entries",y.z),$async$cPX)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ag(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bd(r,B.dCx(q))}v=r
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
return A.m($async$cPX,w)},
dUr(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbp().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cR9(w)
u=u.ch
u===$&&A.b()
return u.MR(0,"entries-"+w,C.yT).OK(new B.cR6(d),C.Hn,x.$1("user_id"),v,"event_checkins").OK(new B.cR7(d),C.Hn,x.$1("user_id"),v,"booking_arrivals").OK(new B.cR8(d),C.Ho,x.$1("buyer_id"),v,"event_tickets").Qy(0)},
UW:function UW(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cR9:function cR9(d){this.a=d},
cR6:function cR6(d){this.a=d},
cR7:function cR7(d){this.a=d},
cR8:function cR8(d){this.a=d},
dz5(){return new B.JX(null)},
dl_(d){return C.f.aP(C.k.k(A.hb(d)),2,"0")+":"+C.f.aP(C.k.k(A.fX(d)),2,"0")},
JX:function JX(d){this.a=d},
b7E:function b7E(){},
agt:function agt(d){this.a=d},
agu:function agu(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
cea:function cea(d){this.a=d},
ce9:function ce9(d){this.a=d},
ce6:function ce6(d,e){this.a=d
this.b=e},
ce8:function ce8(d){this.a=d},
ce7:function ce7(d,e){this.a=d
this.b=e},
aha:function aha(d){this.a=d},
ahb:function ahb(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
ckm:function ckm(d,e){this.a=d
this.b=e},
ckn:function ckn(d){this.a=d},
aeC:function aeC(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bXe:function bXe(d){this.a=d},
afB:function afB(d,e){this.c=d
this.a=e},
aj4:function aj4(d,e){this.c=d
this.a=e},
akK:function akK(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aks:function aks(d,e,f){this.c=d
this.d=e
this.a=f},
aIs:function aIs(d,e){this.c=d
this.a=e},
acK:function acK(d){this.a=d},
acL:function acL(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bJL:function bJL(d){this.a=d},
bJK:function bJK(){},
bJJ:function bJJ(d,e){this.a=d
this.b=e},
aVc:function aVc(){},
aVy:function aVy(){},
aVD:function aVD(){},
VX:function VX(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ai8:function ai8(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.ec$=e
_.bG$=f
_.c=_.a=null},
cvG:function cvG(){},
cvF:function cvF(d,e){this.a=d
this.b=e},
cvH:function cvH(d){this.a=d},
Yj:function Yj(d){this.a=d},
aGT:function aGT(d){this.a=d},
aVH:function aVH(){},
am6:function am6(){},
ary:function ary(d,e,f){this.c=d
this.a=e
this.b=f},
dCn(d,e){},
a6_:function a6_(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aLw:function aLw(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cdJ:function cdJ(d){this.a=d},
cdI:function cdI(d,e){this.a=d
this.b=e},
aVw:function aVw(){},
dCk(d,e){var x=null,w=d===D.ara?250:0
return new B.a62(d,w,e,new A.ly(x,x,y.J),new B.yg(x,C.BK,x,!1,!1,C.aW,C.jB,1),$.ab())},
a62:function a62(d,e,f,g,h,i){var _=this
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
bkA:function bkA(d){this.a=d},
bkB:function bkB(d){this.a=d},
bkC:function bkC(d){this.a=d},
bkD:function bkD(d){this.a=d},
yg:function yg(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aAy:function aAy(d){this.a=d},
bDx:function bDx(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bDy:function bDy(){}},D,F,E,G,H,I,K,L,M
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
B.axE.prototype={}
B.UW.prototype={}
B.JX.prototype={
ba(d,e){var x=y.E
return e.F(A.cI($.ba(),new B.b7E(),y.D,x),x)===C.dq?D.crT:D.crE}}
B.agt.prototype={
O(){return new B.agu()}}
B.agu.prototype={
af(){var x=this
x.ar()
$.aA.b1$.push(x)
x.kk()
x.r=B.dUr(new B.cea(x))},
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
ni(d){if(d===C.eJ)this.kk()},
DG(d){return this.b8L(d)},
kk(){return this.DG(!1)},
b8L(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$DG=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.H(y.N,y.Y)
o=u.e
o=J.ag(o==null?D.bAe:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cPX(),$async$DG)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.ce6(u,s))
if(!d||s==null){x=1
break}for(o=J.ag(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga6(t).b:null}if(q!=null){p=u.c.P(y.q).f
o=A.f(q,null,null,null,null,null,null,null)
p.a3(new A.bJ(o,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$DG,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gDF(),n=q.d,m=n?1:0
if(n)n=D.bgp
else{n=y.p
x=A.a([D.cop,C.js,D.aeW,C.ax],n)
w=p==null
if(w&&!q.f)x.push(L.a9y)
else if(w)x.push(new B.aj4(o,null))
else if(J.dF(p))x.push(D.bLI)
else{w=A.a([],n)
for(v=A.d_(p,0,y.Y),u=J.ag(v.a),t=v.b,v=new A.b8(u,t,A.v(v).i("b8<1>"));v.q();){s=v.c
s=s>=0?new A.T(t+s,u.gD(u)):A.ai(A.bF())
r=A.a([],n)
if(s.a>0)r.push(D.vc)
r.push(new B.aIs(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.aeC(o,D.by9,m,new B.ce8(q),n,null)}}
B.aha.prototype={
O(){return new B.ahb()}}
B.ahb.prototype={
af(){this.ar()
$.aA.b1$.push(this)
this.kk()},
m(){$.aA.iw(this)
this.a9()},
ni(d){if(d===C.eJ)this.kk()},
kk(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cPZ(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.ckm(u,t))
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
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gDF(),k=y.p,j=A.a([D.cqu,C.V,new B.VX(290,!1,l,n),C.js,D.aeT,C.ax],k),i=m==null
if(i&&!o.e)j.push(G.a9v)
else if(i)j.push(new B.aj4(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bMa)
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
t=p}C.e.n(i,A.a([D.vc,new B.akK(s,r,t,q>0,n,n)],k))}i.push(D.vc)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.akK("Cobrado hoje",k,n,!1,F.cPk(m.b),n))
i.push(D.vc)
C.e.n(j,i)}return new B.aeC(l,D.byK,0,new B.ckn(o),j,n)}}
B.aeC.prototype={
t(d){var x=this,w=null,v=A.aO(d,C.aU,y.w).w
return A.cq(w,C.bs,A.bK(!0,A.By(A.d7(A.a([new A.N(C.iw,new A.d8(C.b9,w,w,A.j1(C.fw,!1,new B.bXe(d),"Voltar"),w),w),D.bMj,C.ac,new A.nX(x.d,x.e,x.f,20,!1,w),C.bd,new A.N(C.bL,A.w(x.r,C.C,C.h,C.j),w)],y.p),w,new A.Z(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a3,!1),!0,w)}}
B.afB.prototype={
t(d){var x=null
return A.f(this.c,x,x,x,x,C.J,x,x)}}
B.aj4.prototype={
t(d){var x=null
return new A.N(C.qJ,A.w(A.a([D.cb9,new A.ap(A.cX(C.tG,x,x,this.c,x,x),x)],y.p),C.t,C.h,C.j),x)}}
B.akK.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.f(x.c,w,w,w,w,C.a0,w,w)],v),t=x.d
if(t.length!==0)u.push(A.f(t,w,w,w,w,C.J,w,w))
v=A.a([A.V(A.w(u,C.G,C.h,C.j),1),C.af],v)
u=x.e
if(u!=null){t=x.f?$.aI:C.y
v.push(A.x(w,A.f(u,w,w,w,w,C.pw,w,w),C.p,t,w,w,w,w,w,C.dX,w,w,w))}u=x.r
if(u!=null)v.push(A.f(u,w,w,w,w,C.a0,w,w))
return new A.N(C.cg,A.F(v,C.t,C.h,C.j,0,w),w)}}
B.aks.prototype={
t(d){var x=null,w=this.d?$.aI:C.y
return A.x(x,A.f(this.c,x,x,x,x,C.pw,x,x),C.p,w,x,x,x,x,x,C.dX,x,x,x)}}
B.aIs.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.cd[A.dP(l)-1])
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
if(k!=null)s=new A.T("Entrou \xe0s "+B.dl_(k),!0)
else if(t!=null){k=new A.T("Chegou \xe0s "+B.dl_(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bU9
else if(x)k=D.bSW
else k=m.f?D.bSq:D.bTI
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.x(C.H,j?D.aEA:A.w(A.a([A.f(""+A.aw(l),n,n,n,n,D.c59,n,n),C.aB,A.f(C.aX[A.aj(l)-1].toUpperCase(),n,n,n,n,C.pD,n,n)],y.p),C.t,C.h,C.I),C.p,C.ah,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.f(m.b,n,n,n,n,C.a0,n,n)],x)
if(u.length!==0)w.push(new A.N(K.O0,A.f(u,n,n,n,n,C.J,n,n),n))
return new A.N(C.cE,A.F(A.a([k,C.dm,A.V(A.w(w,C.G,C.h,C.j),1),C.af,new B.aks(o,q,n)],x),C.t,C.h,C.j,0,n),n)}}
B.acK.prototype={
O(){return new B.acL(new A.aa(Date.now(),0,!1),C.m7)}}
B.acL.prototype={
af(){var x=this
x.ar()
$.aA.b1$.push(x)
x.kk()
x.as=A.q9(C.hU,new B.bJL(x))},
m(){var x,w=this
$.aA.iw(w)
x=w.Q
if(x!=null)x.aL(0)
x=w.as
if(x!=null)x.aL(0)
w.a9()},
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
break}u.p(new B.bJJ(u,t))
s=t==null?null:t.b
if(s==null)s=C.kP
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
t=C.l.ad(A.aO(d,C.dP,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.F(A.a([new A.ch(x,52,s,!1,!0,p),C.a6,A.V(A.w(A.a([A.f(w,1,C.N,p,p,C.bY,p,p),D.ckx],r),C.G,C.h,C.j),1)],r),C.t,C.h,C.j,0,p)
m=!m
if(m)x=A.bsa(C.u,A.km("/q/"+n.a),C.yJ,C.yK,C.a3,"C\xf3digo QR da conta",t)
else x=q.x?A.BR(0,t,0,t):A.c2(A.w(A.a([C.aEL,C.ax,D.ciA,new A.ap(A.cX(C.tG,p,p,q.gDF(),p,p),p)],r),C.t,C.h,C.I),p,p)
x=A.a([s,C.bd,A.c2(A.aC(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.br,A.x(C.b9,A.atg(C.H,A.x(p,p,C.p,C.nO,p,p,p,p,p,p,p,p,p),p,u),C.p,C.bg,p,p,p,4,p,p,p,p,p),C.M,A.F(A.a([A.V(A.f("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c8D,p,p),1),D.ctc],r),C.t,C.h,C.j,0,p)],r))
return A.w(x,C.C,C.h,C.j)}}
B.aVc.prototype={}
B.aVy.prototype={}
B.aVD.prototype={}
B.VX.prototype={
O(){return new B.ai8(B.dCk(D.ar9,D.btc),null,null)}}
B.ai8.prototype={
gLb(){var x,w=this,v=w.e
if(v===$){x=A.cx(null,M.NN,null,null,w)
w.e!==$&&A.b0()
w.e=x
v=x}return v},
af(){this.ar()
$.aA.b1$.push(this)},
c_(){var x,w,v=this
v.dL()
x=v.c
x.toString
if(A.aO(x,null,y.w).w.ax)v.gLb().cZ(0)
else{x=v.gLb()
w=x.r
if(!(w!=null&&w.a!=null))x.aDI(0,!0)}},
ni(d){if(this.f)return
if(d===C.eJ)this.d.jC(0)
else if(d===C.no)this.d.cZ(0)},
m(){var x=this
$.aA.iw(x)
x.gLb().m()
x.d.m()
x.aR4()},
Ee(d){return this.baI(d)},
baI(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$Ee=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dV8(t)
if(p==null){s=u.c.P(y.q).f
s.YK()
s.a3(D.c0p)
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
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a2(16),s=x.d,r=y.p,q=A.c2(A.aC(A.bu(C.an,A.a([D.bQU,A.eV(x.gLb(),new B.cvF(x,u),w)],r),C.x,C.ay,w),u,u),w,w),p=A.a2(999)
r=A.a([A.hW(t,A.aC(A.bu(C.an,A.a([C.jQ,new B.a6_(s,x.gbaH(),new B.cvG(),w),q,A.c9(16,A.c2(A.x(w,D.cj0,C.p,w,w,new A.R(C.u,w,A.aX(C.bg,1),p,w,w,C.z),w,w,w,C.dX,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.da,w),v,w))],r)
if(x.a.d)r.push(new A.hP(s,new B.cvH(x),w,w,y.n))
return A.w(r,C.C,C.h,C.j)}}
B.Yj.prototype={
t(d){return D.apH}}
B.aGT.prototype={
b_(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aE(),m=A.bb()
m.r=C.u.gu(0)
m.b=C.bM
m.c=4
m.d=C.ju
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cM(n,C.aO,o,o,A.a([],v))
u.ap(new A.fa(2,44))
u.ap(new A.cW(2,16))
u.AB(D.bKj,C.ln)
u.ap(new A.cW(44,2))
d.dG(u,m)
u=new A.cM(n,C.aO,o,o,A.a([],v))
t=x-44
u.ap(new A.fa(t,2))
s=x-16
u.ap(new A.cW(s,2))
r=x-2
u.AB(new A.M(r,16),C.ln)
u.ap(new A.cW(r,44))
d.dG(u,m)
u=new A.cM(n,C.aO,o,o,A.a([],v))
q=w-44
u.ap(new A.fa(r,q))
p=w-16
u.ap(new A.cW(r,p))
r=w-2
u.AB(new A.M(s,r),C.ln)
u.ap(new A.cW(t,r))
d.dG(u,m)
v=new A.cM(n,C.aO,o,o,A.a([],v))
v.ap(new A.fa(44,r))
v.ap(new A.cW(16,r))
v.AB(new A.M(2,p),C.ln)
v.ap(new A.cW(2,q))
d.dG(v,m)},
e3(d){return!1}}
B.aVH.prototype={}
B.am6.prototype={
m(){var x=this,w=x.bG$
if(w!=null)w.a1(0,x.gh4())
x.bG$=null
x.a9()},
bU(){this.cv()
this.cS()
this.h5()}}
B.ary.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a6_.prototype={
O(){return new B.aLw()}}
B.aLw.prototype={
b9z(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.hP(x,new B.cdJ(this),null,null,y.n)},
YU(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$YU=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hf(t,A.v(t).i("hf<1>")).Z7(s.d,!1,B.dUL())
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
m(){this.a9()
this.Nu()},
ni(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.yj}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jC(0)
break
case 2:w.cZ(0)
break}}}
B.aVw.prototype={}
B.a62.prototype={
bky(){var x=this
x.CW=$.Iw().gawQ().Z7(new B.bkA(x),!1,new B.bkB(x))
x.cx=$.Iw().gaEh().le(new B.bkC(x))
x.cy=$.Iw().gaFm().le(new B.bkD(x))},
b9U(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aL(0)
w=x.cx
if(w!=null)w.aL(0)
w=x.cy
if(w!=null)w.aL(0)
x.cy=x.cx=x.CW=null
w=x.a
x.su(0,w.btr(!1,w.r===C.jB?C.jB:C.ac6))
return!0},
jC(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jC=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.yf(C.yi,A.ye(null,null,C.yi.geu(0))))
if(s.a.e){x=1
break}r=C.BK
q=new B.bDx(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bky()
x=7
return A.d($.Iw().ln(0,q),$async$jC)
case 7:p=f
if(!s.db)s.su(0,s.a.btN(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tK){o=m
if(!s.db)s.su(0,s.a.btP(C.BK,o,!0,!1,C.aW,C.jB,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jC,w)},
cZ(d){var x=0,w=A.n(y.H),v=this
var $async$cZ=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b9U()?2:3
break
case 2:x=4
return A.d($.Iw().cZ(0),$async$cZ)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cZ,w)},
tR(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tR=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ai(A.yf(C.a25,A.ye(null,null,C.a25.geu(0))))
if(u.db)A.ai(A.yf(C.yi,A.ye(null,null,C.yi.geu(0))))
if(!t.e){x=1
break}if(t.r===C.jB){x=1
break}x=3
return A.d($.Iw().tR(),$async$tR)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tR,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.hg()
x=3
return A.d($.Iw().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.yg.prototype={
N6(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.yg(w,v,f,u,t,s,r,k==null?x.w:k)},
btr(d,e){var x=null
return this.N6(x,x,x,x,d,x,e,x)},
btN(d,e,f,g,h,i){return this.N6(d,e,null,f,g,h,i,null)},
btP(d,e,f,g,h,i,j){return this.N6(null,d,e,f,g,h,i,j)},
btb(d){var x=null
return this.N6(x,x,x,x,x,x,x,d)},
bt5(d){var x=null
return this.N6(x,x,x,x,x,x,d,x)}}
B.aAy.prototype={
t(d){var x=null,w=A.a([D.bLq],y.p)
w.push(A.f(C.kc.geu(0),x,x,x,x,C.aaS,x,x))
return A.iS(A.c2(A.w(w,C.t,C.h,C.I),x,x),C.as,!0)}}
B.bDx.prototype={
a_J(){var x,w,v=this,u=A.H(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("ao<1,u>")
x=A.W(new A.ao(x,new B.bDy(),w),w.i("aQ.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:B})","E<~>(mR)","Yj(K,tK,e?)","cp(K,yg,e?)","e(K,yg,e?)","~(P,ck)"])
B.cR9.prototype={
$1(d){return new H.G2(I.yG,d,this.a)},
$S:1442}
B.cR6.prototype={
$1(d){return this.a.$0()},
$S:152}
B.cR7.prototype={
$1(d){return this.a.$0()},
$S:152}
B.cR8.prototype={
$1(d){return this.a.$0()},
$S:152}
B.b7E.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:132}
B.cea.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aL(0)
x.w=A.dj(C.e7,new B.ce9(x))},
$S:0}
B.ce9.prototype={
$0(){return this.a.DG(!0)},
$S:0}
B.ce6.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.ce8.prototype={
$1(d){var x=this.a
return x.p(new B.ce7(x,d))},
$S:10}
B.ce7.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.ckm.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.ckn.prototype={
$1(d){if(d===1)this.a.Rj()},
$S:10}
B.bXe.prototype={
$0(){return A.hR(this.a,!1)},
$S:0}
B.bJL.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bJK())},
$S:55}
B.bJK.prototype={
$0(){},
$S:0}
B.bJJ.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).dv(v)
u.z=v>3e7?x:C.m7}},
$S:0}
B.cvG.prototype={
$3(d,e,f){return D.coE},
$S:z+3}
B.cvF.prototype={
$2(d,e){var x=null,w=this.a.gLb().x
w===$&&A.b()
return A.c9(x,A.x(x,x,C.p,C.nO,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:221}
B.cvH.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jB)return C.a8
x=t===C.ac7
t=x?C.dT:C.eO
w=A.a2(999)
v=x?"Ligada":"Desligada"
return new A.N(D.asB,A.br(u,!0,u,A.fx(!1,u,!0,A.x(u,A.F(A.a([D.aAW,A.x(u,A.f(v,u,u,u,u,A.aK(u,u,x?C.dV:C.c9,u,u,u,u,u,u,u,u,12,u,u,C.D,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.p,u,u,new A.R(t,u,u,w,u,u,C.z),u,u,u,C.dX,u,u,u)],y.p),C.t,C.h,C.j,0,u),C.p,u,C.iW,E.Lj,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbFk(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a9,u),u)},
$S:z+4}
B.cdJ.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.apI}x=e.c
if(x!=null){w=new B.aAy(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.js(new B.cdI(this.a,e))},
$S:z+5}
B.cdI.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b9z(u,e)
v.a.toString
x=u.f
v=A.ak(1/0,e.a,e.b)
u=A.ak(1/0,e.c,e.d)
w=A.qE(A.GL(A.tm(C.H,A.aC($.Iw().awV(),x.b,x.a),C.p,C.bk),new A.ah(v,u)),C.x,null)
return w},
$S:106}
B.bkA.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1443}
B.bkB.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xm(d)},
$S:77}
B.bkC.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bt5(d))},
$S:1444}
B.bkD.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.btb(d))},
$S:74}
B.bDy.prototype={
$1(d){return d.c},
$S:1445};(function aliases(){var x=B.am6.prototype
x.aR4=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.agu.prototype,"gDF",0,0,null,["$1$announce","$0"],["DG","kk"],1,0,0)
w(B.ahb.prototype,"gDF","kk",0)
w(B.acL.prototype,"gDF","kk",0)
v(B.ai8.prototype,"gbaH","Ee",2)
u(B,"dUL","dCn",6)
var t
w(t=B.a62.prototype,"gbFk","tR",0)
w(t,"geJ","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.P,[B.axE,B.UW,B.yg,B.bDx])
v(A.bz,[B.cR9,B.cR6,B.cR7,B.cR8,B.b7E,B.ce8,B.ckn,B.bJL,B.cvG,B.cvH,B.cdJ,B.bkA,B.bkB,B.bkC,B.bkD,B.bDy])
u(B.JX,A.eT)
v(A.I,[B.agt,B.aha,B.VX,B.a6_])
v(A.Y,[B.aVy,B.aVD,B.aVH,B.aVw])
u(B.agu,B.aVy)
v(A.bQ,[B.cea,B.ce9,B.ce6,B.ce7,B.ckm,B.bXe,B.bJK,B.bJJ])
u(B.ahb,B.aVD)
v(A.G,[B.aeC,B.afB,B.aj4,B.akK,B.aks,B.aIs,B.Yj,B.aAy])
u(B.acK,A.dJ)
u(B.aVc,A.dA)
u(B.acL,B.aVc)
u(B.am6,B.aVH)
u(B.ai8,B.am6)
v(A.cy,[B.cvF,B.cdI])
u(B.aGT,A.vb)
u(B.ary,A.fo)
u(B.aLw,B.aVw)
u(B.a62,A.cU)
x(B.aVc,A.ex)
x(B.aVy,A.ex)
x(B.aVD,A.ex)
x(B.aVH,A.ex)
w(B.am6,A.i3)
x(B.aVw,A.ex)})()
A.bD(b.typeUniverse,JSON.parse('{"agt":{"I":[],"e":[],"h":[]},"aha":{"I":[],"e":[],"h":[]},"acK":{"I":[],"e":[],"h":[]},"JX":{"I":[],"e":[],"h":[]},"agu":{"Y":["agt"],"ex":[]},"ahb":{"Y":["aha"],"ex":[]},"aeC":{"G":[],"e":[],"h":[]},"afB":{"G":[],"e":[],"h":[]},"aj4":{"G":[],"e":[],"h":[]},"akK":{"G":[],"e":[],"h":[]},"aks":{"G":[],"e":[],"h":[]},"aIs":{"G":[],"e":[],"h":[]},"acL":{"Y":["acK"],"ex":[]},"VX":{"I":[],"e":[],"h":[]},"Yj":{"G":[],"e":[],"h":[]},"ai8":{"Y":["VX"],"ex":[]},"aGT":{"b_":[]},"a6_":{"I":[],"e":[],"h":[]},"aLw":{"Y":["a6_"],"ex":[]},"a62":{"cU":["yg"],"b_":[]},"aAy":{"G":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{D:x("cE"),r:x("E<~>"),k:x("r<kQ>"),x:x("r<ev>"),G:x("r<UW>"),v:x("r<fW>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(u,c,c?,u?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dL"),Y:x("UW"),N:x("c"),n:x("hP<yg>"),J:x("ly<mR>"),q:x("di"),z:x("@"),t:x("t<UW>?"),g:x("t<@>?"),X:x("P?"),u:x("axE?"),E:x("rF?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aeT=new A.lM("Hoje",22,null)
D.aeW=new A.lM("D\xe1 entrada em",22,null)
D.c7F=new A.O(!0,C.u,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ce3=new A.C("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c7F,C.a4,null,null,null,null,null,null)
D.bLO=new A.N(C.iy,D.ce3,null)
D.aka=new A.em(C.H,null,null,D.bLO,null)
D.apH=new A.mg(C.c9,!0,D.aka,null)
D.apI=new A.mg(C.as,!0,null,null)
D.ar9=new B.ary(0,0,"noDuplicates")
D.ara=new B.ary(1,1,"normal")
D.vc=new A.k_(0.5,0.5,null,null,C.bg,null)
D.asB=new A.Z(0,14,0,0)
D.cjT=new A.C("Lanterna",null,C.bW,null,null,null,null,null,null,null)
D.aAW=new A.bs(1,C.ak,D.cjT,null)
D.aEA=new A.aY(C.l4,22,C.y,null,null,null)
D.cqt=new B.afB("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bRv=new B.VX(420,!0,null,null)
D.bgp=x([D.cqt,C.V,D.bRv],y.p)
D.btc=x([C.ub],y.k)
D.aJp=new A.ev("O meu QR",0)
D.QI=new A.ev("Scannear",0)
D.by9=x([D.aJp,D.QI],y.x)
D.aJm=new A.ev("Cobrar",0)
D.byK=x([D.QI,D.aJm],y.x)
D.ctX=x([],y.k)
D.bAe=x([],y.G)
D.bKj=new A.M(16,2)
D.aDj=new A.b6(57911,"MaterialIcons",null,!1)
D.aDI=new A.aY(D.aDj,null,C.u,null,null,null)
D.bLq=new A.N(C.NY,D.aDI,null)
D.cgn=new A.C("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bW,null,null,null,null,null,null,null)
D.bLI=new A.N(C.qJ,D.cgn,null)
D.ckP=new A.C("Sem marca\xe7\xf5es para hoje.",null,C.bW,null,null,null,null,null,null,null)
D.bMa=new A.N(C.cE,D.ckP,null)
D.ceb=new A.C("Entrada",null,C.hM,null,null,null,null,null,null,null)
D.bMj=new A.N(E.Os,D.ceb,null)
D.cpt=new B.aGT(null)
D.aqI=new A.tc(D.cpt,null,C.aW,null,null)
D.bQU=new A.eG(0,0,0,0,null,null,D.aqI,null)
D.bSq=new A.T("Bilhete",!1)
D.bSW=new A.T("Organizas",!1)
D.bTI=new A.T("Por entrar",!1)
D.bU9=new A.T("Sem bilhete pago",!1)
D.ccj=new A.C("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c0p=new A.bJ(D.ccj,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.x,null)
D.c59=new A.O(!0,C.y,null,null,null,null,20,C.D,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c8D=new A.O(!0,C.Z,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.cw,null,null)
D.cb9=new A.C("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bW,C.a4,null,null,null,null,null,null)
D.ciA=new A.C("Sem liga\xe7\xe3o",null,C.J,null,null,null,null,null,null,null)
D.cj0=new A.C("\xc0 procura de um QR\u2026",null,C.ih,null,null,null,null,null,null,null)
D.ckx=new A.C("Um QR para todos os eventos",null,C.J,null,null,null,null,null,null,null)
D.cop=new B.acK(null)
D.coE=new B.Yj(null)
D.cqu=new B.afB("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.crE=new B.agt(null)
D.crT=new B.aha(null)
D.ctc=new B.aks("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["oR2bF5HIG9aX+YN7yxbi7q8EEQ4="]=a.current})($__dart_deferred_initializers__);