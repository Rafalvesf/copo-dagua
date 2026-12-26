((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dUS(d){var x,w,v=A.aV("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fw(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aOT(w,x)},
cPK(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cPK=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i0("partner_today",y.z),$async$cPK)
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
J.bd(r,new A.aPm([k,n,m,l]))}}p=A.aA(J.i(s,"charged_cents"))
p=p==null?null:C.l.G(p)
if(p==null)p=0
o=A.aA(J.i(s,"charged_count"))
o=o==null?null:C.l.G(o)
if(o==null)o=0
v=new B.axy(r,p,o)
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
return A.m($async$cPK,w)},
axy:function axy(d,e,f){this.a=d
this.b=e
this.c=f},
dCg(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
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
o.push(new A.aOG(A.de(A.p(m.h(n,"at"))).d2(),l))}}return new B.UU(h,g,x,w,v,u,r,s,q,p,o)},
cPI(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cPI=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i0("my_entries",y.z),$async$cPI)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ag(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bd(r,B.dCg(q))}v=r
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
return A.m($async$cPI,w)},
dUa(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbo().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cQV(w)
u=u.ch
u===$&&A.b()
return u.MR(0,"entries-"+w,C.yV).OK(new B.cQS(d),C.Hl,x.$1("user_id"),v,"event_checkins").OK(new B.cQT(d),C.Hl,x.$1("user_id"),v,"booking_arrivals").OK(new B.cQU(d),C.Hm,x.$1("buyer_id"),v,"event_tickets").Qy(0)},
UU:function UU(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cQV:function cQV(d){this.a=d},
cQS:function cQS(d){this.a=d},
cQT:function cQT(d){this.a=d},
cQU:function cQU(d){this.a=d},
dyP(){return new B.JW(null)},
dkJ(d){return C.f.aP(C.k.k(A.hb(d)),2,"0")+":"+C.f.aP(C.k.k(A.fX(d)),2,"0")},
JW:function JW(d){this.a=d},
b7x:function b7x(){},
agp:function agp(d){this.a=d},
agq:function agq(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
ce3:function ce3(d){this.a=d},
ce2:function ce2(d){this.a=d},
ce_:function ce_(d,e){this.a=d
this.b=e},
ce1:function ce1(d){this.a=d},
ce0:function ce0(d,e){this.a=d
this.b=e},
ah6:function ah6(d){this.a=d},
ah7:function ah7(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
ckb:function ckb(d,e){this.a=d
this.b=e},
ckc:function ckc(d){this.a=d},
aey:function aey(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bX8:function bX8(d){this.a=d},
afx:function afx(d,e){this.c=d
this.a=e},
aj_:function aj_(d,e){this.c=d
this.a=e},
akF:function akF(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
akn:function akn(d,e,f){this.c=d
this.d=e
this.a=f},
aIp:function aIp(d,e){this.c=d
this.a=e},
acG:function acG(d){this.a=d},
acH:function acH(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bJF:function bJF(d){this.a=d},
bJE:function bJE(){},
bJD:function bJD(d,e){this.a=d
this.b=e},
aV9:function aV9(){},
aVv:function aVv(){},
aVA:function aVA(){},
VT:function VT(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ai3:function ai3(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.ec$=e
_.bG$=f
_.c=_.a=null},
cvs:function cvs(){},
cvr:function cvr(d,e){this.a=d
this.b=e},
cvt:function cvt(d){this.a=d},
Yf:function Yf(d){this.a=d},
aGQ:function aGQ(d){this.a=d},
aVE:function aVE(){},
am1:function am1(){},
ars:function ars(d,e,f){this.c=d
this.a=e
this.b=f},
dC6(d,e){},
a5W:function a5W(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aLt:function aLt(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cdC:function cdC(d){this.a=d},
cdB:function cdB(d,e){this.a=d
this.b=e},
aVt:function aVt(){},
dC3(d,e){var x=null,w=d===D.ar5?250:0
return new B.a5Z(d,w,e,new A.lz(x,x,y.J),new B.ye(x,C.BM,x,!1,!1,C.aW,C.jC,1),$.ab())},
a5Z:function a5Z(d,e,f,g,h,i){var _=this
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
bkt:function bkt(d){this.a=d},
bku:function bku(d){this.a=d},
bkv:function bkv(d){this.a=d},
bkw:function bkw(d){this.a=d},
ye:function ye(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aAu:function aAu(d){this.a=d},
bDr:function bDr(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bDs:function bDs(){}},D,F,E,G,H,I,K,L,M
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
B.axy.prototype={}
B.UU.prototype={}
B.JW.prototype={
ba(d,e){var x=y.E
return e.F(A.cI($.ba(),new B.b7x(),y.D,x),x)===C.dq?D.crH:D.crs}}
B.agp.prototype={
P(){return new B.agq()}}
B.agq.prototype={
af(){var x=this
x.ar()
$.aC.b1$.push(x)
x.kk()
x.r=B.dUa(new B.ce3(x))},
m(){var x,w,v=this
$.aC.iw(v)
x=v.w
if(x!=null)x.aL(0)
x=v.r
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yj(x)}v.a8()},
ni(d){if(d===C.eJ)this.kk()},
DG(d){return this.b8L(d)},
kk(){return this.DG(!1)},
b8L(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$DG=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.H(y.N,y.Y)
o=u.e
o=J.ag(o==null?D.bA7:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cPI(),$async$DG)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.ce_(u,s))
if(!d||s==null){x=1
break}for(o=J.ag(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga6(t).b:null}if(q!=null){p=u.c.O(y.q).f
o=A.f(q,null,null,null,null,null,null,null)
p.a3(new A.bI(o,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$DG,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gDF(),n=q.d,m=n?1:0
if(n)n=D.bgj
else{n=y.p
x=A.a([D.cod,C.ju,D.aeV,C.ay],n)
w=p==null
if(w&&!q.f)x.push(L.a9x)
else if(w)x.push(new B.aj_(o,null))
else if(J.dF(p))x.push(D.bLB)
else{w=A.a([],n)
for(v=A.cZ(p,0,y.Y),u=J.ag(v.a),t=v.b,v=new A.b8(u,t,A.v(v).i("b8<1>"));v.q();){s=v.c
s=s>=0?new A.T(t+s,u.gD(u)):A.ai(A.bF())
r=A.a([],n)
if(s.a>0)r.push(D.vb)
r.push(new B.aIp(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.aey(o,D.by2,m,new B.ce1(q),n,null)}}
B.ah6.prototype={
P(){return new B.ah7()}}
B.ah7.prototype={
af(){this.ar()
$.aC.b1$.push(this)
this.kk()},
m(){$.aC.iw(this)
this.a8()},
ni(d){if(d===C.eJ)this.kk()},
kk(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cPK(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.ckb(u,t))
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
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gDF(),k=y.p,j=A.a([D.cqi,C.V,new B.VT(290,!1,l,n),C.ju,D.aeS,C.ay],k),i=m==null
if(i&&!o.e)j.push(G.a9u)
else if(i)j.push(new B.aj_(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bM3)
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
t=p}C.e.n(i,A.a([D.vb,new B.akF(s,r,t,q>0,n,n)],k))}i.push(D.vb)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.akF("Cobrado hoje",k,n,!1,F.cP5(m.b),n))
i.push(D.vb)
C.e.n(j,i)}return new B.aey(l,D.byD,0,new B.ckc(o),j,n)}}
B.aey.prototype={
t(d){var x=this,w=null,v=A.aO(d,C.aU,y.w).w
return A.cq(w,C.bs,A.bJ(!0,A.Bx(A.d6(A.a([new A.N(C.iw,new A.d8(C.b9,w,w,A.j0(C.fw,!1,new B.bX8(d),"Voltar"),w),w),D.bMc,C.ac,new A.ox(x.d,x.e,x.f,20,!1,w),C.bg,new A.N(C.bL,A.w(x.r,C.C,C.h,C.j),w)],y.p),w,new A.Z(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a3,!1),!0,w)}}
B.afx.prototype={
t(d){var x=null
return A.f(this.c,x,x,x,x,C.J,x,x)}}
B.aj_.prototype={
t(d){var x=null
return new A.N(C.qI,A.w(A.a([D.caZ,new A.ap(A.cW(C.tE,x,x,this.c,x,x),x)],y.p),C.t,C.h,C.j),x)}}
B.akF.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.f(x.c,w,w,w,w,C.a0,w,w)],v),t=x.d
if(t.length!==0)u.push(A.f(t,w,w,w,w,C.J,w,w))
v=A.a([A.V(A.w(u,C.G,C.h,C.j),1),C.af],v)
u=x.e
if(u!=null){t=x.f?$.aI:C.y
v.push(A.x(w,A.f(u,w,w,w,w,C.pu,w,w),C.p,t,w,w,w,w,w,C.dV,w,w,w))}u=x.r
if(u!=null)v.push(A.f(u,w,w,w,w,C.a0,w,w))
return new A.N(C.cg,A.F(v,C.t,C.h,C.j,0,w),w)}}
B.akn.prototype={
t(d){var x=null,w=this.d?$.aI:C.y
return A.x(x,A.f(this.c,x,x,x,x,C.pu,x,x),C.p,w,x,x,x,x,x,C.dV,x,x,x)}}
B.aIp.prototype={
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
if(k!=null)s=new A.T("Entrou \xe0s "+B.dkJ(k),!0)
else if(t!=null){k=new A.T("Chegou \xe0s "+B.dkJ(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bU2
else if(x)k=D.bSP
else k=m.f?D.bSj:D.bTB
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.x(C.H,j?D.aEv:A.w(A.a([A.f(""+A.aw(l),n,n,n,n,D.c5_,n,n),C.aB,A.f(C.aX[A.aj(l)-1].toUpperCase(),n,n,n,n,C.pB,n,n)],y.p),C.t,C.h,C.I),C.p,C.ah,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.f(m.b,n,n,n,n,C.a0,n,n)],x)
if(u.length!==0)w.push(new A.N(K.NZ,A.f(u,n,n,n,n,C.J,n,n),n))
return new A.N(C.cD,A.F(A.a([k,C.dl,A.V(A.w(w,C.G,C.h,C.j),1),C.af,new B.akn(o,q,n)],x),C.t,C.h,C.j,0,n),n)}}
B.acG.prototype={
P(){return new B.acH(new A.aa(Date.now(),0,!1),C.m4)}}
B.acH.prototype={
af(){var x=this
x.ar()
$.aC.b1$.push(x)
x.kk()
x.as=A.q8(C.hV,new B.bJF(x))},
m(){var x,w=this
$.aC.iw(w)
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
return A.d(A.aXA(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bJD(u,t))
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
t=C.l.ad(A.aO(d,C.dN,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.F(A.a([new A.cf(x,52,s,!1,!0,p),C.a6,A.V(A.w(A.a([A.f(w,1,C.N,p,p,C.bY,p,p),D.ckl],r),C.G,C.h,C.j),1)],r),C.t,C.h,C.j,0,p)
m=!m
if(m)x=A.bs3(C.u,A.kl("/q/"+n.a),C.yL,C.yM,C.a3,"C\xf3digo QR da conta",t)
else x=q.x?A.BR(0,t,0,t):A.c2(A.w(A.a([C.aEG,C.ay,D.cip,new A.ap(A.cW(C.tE,p,p,q.gDF(),p,p),p)],r),C.t,C.h,C.I),p,p)
x=A.a([s,C.bg,A.c2(A.aB(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.br,A.x(C.b9,A.ata(C.H,A.x(p,p,C.p,C.nN,p,p,p,p,p,p,p,p,p),p,u),C.p,C.bf,p,p,p,4,p,p,p,p,p),C.M,A.F(A.a([A.V(A.f("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c8s,p,p),1),D.ct0],r),C.t,C.h,C.j,0,p)],r))
return A.w(x,C.C,C.h,C.j)}}
B.aV9.prototype={}
B.aVv.prototype={}
B.aVA.prototype={}
B.VT.prototype={
P(){return new B.ai3(B.dC3(D.ar4,D.bt6),null,null)}}
B.ai3.prototype={
gLb(){var x,w=this,v=w.e
if(v===$){x=A.cx(null,M.NL,null,null,w)
w.e!==$&&A.b0()
w.e=x
v=x}return v},
af(){this.ar()
$.aC.b1$.push(this)},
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
$.aC.iw(x)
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
break}p=B.dUS(t)
if(p==null){s=u.c.O(y.q).f
s.YJ()
s.a3(D.c0g)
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
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a3(16),s=x.d,r=y.p,q=A.c2(A.aB(A.bu(C.an,A.a([D.bQM,A.eZ(x.gLb(),new B.cvr(x,u),w)],r),C.x,C.ax,w),u,u),w,w),p=A.a3(999)
r=A.a([A.hV(t,A.aB(A.bu(C.an,A.a([C.hj,new B.a5W(s,x.gbaH(),new B.cvs(),w),q,A.c9(16,A.c2(A.x(w,D.ciP,C.p,w,w,new A.R(C.u,w,A.aX(C.bf,1),p,w,w,C.z),w,w,w,C.dV,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.da,w),v,w))],r)
if(x.a.d)r.push(new A.jy(s,new B.cvt(x),w,w,y.n))
return A.w(r,C.C,C.h,C.j)}}
B.Yf.prototype={
t(d){return D.apC}}
B.aGQ.prototype={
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
u.AB(D.bKc,C.lk)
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
B.aVE.prototype={}
B.am1.prototype={
m(){var x=this,w=x.bG$
if(w!=null)w.a1(0,x.gh4())
x.bG$=null
x.a8()},
bU(){this.cw()
this.cS()
this.h5()}}
B.ars.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a5W.prototype={
P(){return new B.aLt()}}
B.aLt.prototype={
b9z(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.jy(x,new B.cdC(this),null,null,y.n)},
YT(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$YT=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hf(t,A.v(t).i("hf<1>")).Z6(s.d,!1,B.dUu())
x=2
return A.d(u.jC(0),$async$YT)
case 2:return A.l(null,w)}})
return A.m($async$YT,w)},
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
w.YT()},
m(){this.a8()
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
B.aVt.prototype={}
B.a5Z.prototype={
bkx(){var x=this
x.CW=$.Iv().gawP().Z6(new B.bkt(x),!1,new B.bku(x))
x.cx=$.Iv().gaEh().le(new B.bkv(x))
x.cy=$.Iv().gaFm().le(new B.bkw(x))},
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
x.su(0,w.btq(!1,w.r===C.jC?C.jC:C.ac5))
return!0},
jC(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jC=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.yd(C.yi,A.yc(null,null,C.yi.geu(0))))
if(s.a.e){x=1
break}r=C.BM
q=new B.bDr(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bkx()
x=7
return A.d($.Iv().ln(0,q),$async$jC)
case 7:p=f
if(!s.db)s.su(0,s.a.btM(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tK){o=m
if(!s.db)s.su(0,s.a.btO(C.BM,o,!0,!1,C.aW,C.jC,1))}else throw l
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
return A.d($.Iv().cZ(0),$async$cZ)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cZ,w)},
tQ(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tQ=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ai(A.yd(C.a24,A.yc(null,null,C.a24.geu(0))))
if(u.db)A.ai(A.yd(C.yi,A.yc(null,null,C.yi.geu(0))))
if(!t.e){x=1
break}if(t.r===C.jC){x=1
break}x=3
return A.d($.Iv().tQ(),$async$tQ)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tQ,w)},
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
B.ye.prototype={
N6(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.ye(w,v,f,u,t,s,r,k==null?x.w:k)},
btq(d,e){var x=null
return this.N6(x,x,x,x,d,x,e,x)},
btM(d,e,f,g,h,i){return this.N6(d,e,null,f,g,h,i,null)},
btO(d,e,f,g,h,i,j){return this.N6(null,d,e,f,g,h,i,j)},
bta(d){var x=null
return this.N6(x,x,x,x,x,x,x,d)},
bt4(d){var x=null
return this.N6(x,x,x,x,x,x,d,x)}}
B.aAu.prototype={
t(d){var x=null,w=A.a([D.bLj],y.p)
w.push(A.f(C.kc.geu(0),x,x,x,x,C.aaR,x,x))
return A.jH(A.c2(A.w(w,C.t,C.h,C.I),x,x),C.as,!0)}}
B.bDr.prototype={
a_I(){var x,w,v=this,u=A.H(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("an<1,u>")
x=A.W(new A.an(x,new B.bDs(),w),w.i("aQ.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:B})","E<~>(mQ)","Yf(K,tK,e?)","cp(K,ye,e?)","e(K,ye,e?)","~(O,cj)"])
B.cQV.prototype={
$1(d){return new H.G0(I.yG,d,this.a)},
$S:1439}
B.cQS.prototype={
$1(d){return this.a.$0()},
$S:157}
B.cQT.prototype={
$1(d){return this.a.$0()},
$S:157}
B.cQU.prototype={
$1(d){return this.a.$0()},
$S:157}
B.b7x.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:121}
B.ce3.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aL(0)
x.w=A.dj(C.e6,new B.ce2(x))},
$S:0}
B.ce2.prototype={
$0(){return this.a.DG(!0)},
$S:0}
B.ce_.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.ce1.prototype={
$1(d){var x=this.a
return x.p(new B.ce0(x,d))},
$S:11}
B.ce0.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.ckb.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.ckc.prototype={
$1(d){if(d===1)this.a.Rj()},
$S:11}
B.bX8.prototype={
$0(){return A.hQ(this.a,!1)},
$S:0}
B.bJF.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bJE())},
$S:55}
B.bJE.prototype={
$0(){},
$S:0}
B.bJD.prototype={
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
B.cvs.prototype={
$3(d,e,f){return D.cos},
$S:z+3}
B.cvr.prototype={
$2(d,e){var x=null,w=this.a.gLb().x
w===$&&A.b()
return A.c9(x,A.x(x,x,C.p,C.nN,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:220}
B.cvt.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jC)return C.a8
x=t===C.ac6
t=x?C.dR:C.eO
w=A.a3(999)
v=x?"Ligada":"Desligada"
return new A.N(D.asw,A.br(u,!0,u,A.fx(!1,u,!0,A.x(u,A.F(A.a([D.aAQ,A.x(u,A.f(v,u,u,u,u,A.aK(u,u,x?C.dT:C.c9,u,u,u,u,u,u,u,u,12,u,u,C.D,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.p,u,u,new A.R(t,u,u,w,u,u,C.z),u,u,u,C.dV,u,u,u)],y.p),C.t,C.h,C.j,0,u),C.p,u,C.iX,E.Lg,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbFh(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a9,u),u)},
$S:z+4}
B.cdC.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.apD}x=e.c
if(x!=null){w=new B.aAu(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jp(new B.cdB(this.a,e))},
$S:z+5}
B.cdB.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b9z(u,e)
v.a.toString
x=u.f
v=A.ak(1/0,e.a,e.b)
u=A.ak(1/0,e.c,e.d)
w=A.qD(A.GK(A.tm(C.H,A.aB($.Iv().awU(),x.b,x.a),C.p,C.bh),new A.ah(v,u)),C.x,null)
return w},
$S:101}
B.bkt.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1440}
B.bku.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xn(d)},
$S:76}
B.bkv.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bt4(d))},
$S:1441}
B.bkw.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bta(d))},
$S:78}
B.bDs.prototype={
$1(d){return d.c},
$S:1442};(function aliases(){var x=B.am1.prototype
x.aR4=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.agq.prototype,"gDF",0,0,null,["$1$announce","$0"],["DG","kk"],1,0,0)
w(B.ah7.prototype,"gDF","kk",0)
w(B.acH.prototype,"gDF","kk",0)
v(B.ai3.prototype,"gbaH","Ee",2)
u(B,"dUu","dC6",6)
var t
w(t=B.a5Z.prototype,"gbFh","tQ",0)
w(t,"geJ","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.O,[B.axy,B.UU,B.ye,B.bDr])
v(A.bz,[B.cQV,B.cQS,B.cQT,B.cQU,B.b7x,B.ce1,B.ckc,B.bJF,B.cvs,B.cvt,B.cdC,B.bkt,B.bku,B.bkv,B.bkw,B.bDs])
u(B.JW,A.eT)
v(A.I,[B.agp,B.ah6,B.VT,B.a5W])
v(A.Y,[B.aVv,B.aVA,B.aVE,B.aVt])
u(B.agq,B.aVv)
v(A.bQ,[B.ce3,B.ce2,B.ce_,B.ce0,B.ckb,B.bX8,B.bJE,B.bJD])
u(B.ah7,B.aVA)
v(A.G,[B.aey,B.afx,B.aj_,B.akF,B.akn,B.aIp,B.Yf,B.aAu])
u(B.acG,A.dI)
u(B.aV9,A.dA)
u(B.acH,B.aV9)
u(B.am1,B.aVE)
u(B.ai3,B.am1)
v(A.cy,[B.cvr,B.cdB])
u(B.aGQ,A.va)
u(B.ars,A.fn)
u(B.aLt,B.aVt)
u(B.a5Z,A.d7)
x(B.aV9,A.ew)
x(B.aVv,A.ew)
x(B.aVA,A.ew)
x(B.aVE,A.ew)
w(B.am1,A.i2)
x(B.aVt,A.ew)})()
A.bD(b.typeUniverse,JSON.parse('{"agp":{"I":[],"e":[],"h":[]},"ah6":{"I":[],"e":[],"h":[]},"acG":{"I":[],"e":[],"h":[]},"JW":{"I":[],"e":[],"h":[]},"agq":{"Y":["agp"],"ew":[]},"ah7":{"Y":["ah6"],"ew":[]},"aey":{"G":[],"e":[],"h":[]},"afx":{"G":[],"e":[],"h":[]},"aj_":{"G":[],"e":[],"h":[]},"akF":{"G":[],"e":[],"h":[]},"akn":{"G":[],"e":[],"h":[]},"aIp":{"G":[],"e":[],"h":[]},"acH":{"Y":["acG"],"ew":[]},"VT":{"I":[],"e":[],"h":[]},"Yf":{"G":[],"e":[],"h":[]},"ai3":{"Y":["VT"],"ew":[]},"aGQ":{"b_":[]},"a5W":{"I":[],"e":[],"h":[]},"aLt":{"Y":["a5W"],"ew":[]},"a5Z":{"d7":["ye"],"b_":[]},"aAu":{"G":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{D:x("cE"),r:x("E<~>"),k:x("r<kQ>"),x:x("r<eP>"),G:x("r<UU>"),v:x("r<fW>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(u,c,c?,u?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dK"),Y:x("UU"),N:x("c"),n:x("jy<ye>"),J:x("lz<mQ>"),q:x("di"),z:x("@"),t:x("t<UU>?"),g:x("t<@>?"),X:x("O?"),u:x("axy?"),E:x("rF?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aeS=new A.lN("Hoje",22,null)
D.aeV=new A.lN("D\xe1 entrada em",22,null)
D.c7u=new A.P(!0,C.u,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cdT=new A.C("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c7u,C.a4,null,null,null,null,null,null)
D.bLH=new A.N(C.iy,D.cdT,null)
D.ak7=new A.eq(C.H,null,null,D.bLH,null)
D.apC=new A.lQ(C.c9,!0,D.ak7,null)
D.apD=new A.lQ(C.as,!0,null,null)
D.ar4=new B.ars(0,0,"noDuplicates")
D.ar5=new B.ars(1,1,"normal")
D.vb=new A.k_(0.5,0.5,null,null,C.bf,null)
D.asw=new A.Z(0,14,0,0)
D.cjH=new A.C("Lanterna",null,C.bW,null,null,null,null,null,null,null)
D.aAQ=new A.bs(1,C.ak,D.cjH,null)
D.aEv=new A.aY(C.l2,22,C.y,null,null,null)
D.cqh=new B.afx("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bRo=new B.VT(420,!0,null,null)
D.bgj=x([D.cqh,C.V,D.bRo],y.p)
D.bt6=x([C.u9],y.k)
D.aJj=new A.eP("O meu QR",0)
D.QH=new A.eP("Scannear",0)
D.by2=x([D.aJj,D.QH],y.x)
D.aJg=new A.eP("Cobrar",0)
D.byD=x([D.QH,D.aJg],y.x)
D.ctK=x([],y.k)
D.bA7=x([],y.G)
D.bKc=new A.M(16,2)
D.aDd=new A.b5(57911,"MaterialIcons",null,!1)
D.aDC=new A.aY(D.aDd,null,C.u,null,null,null)
D.bLj=new A.N(C.NW,D.aDC,null)
D.cgc=new A.C("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bW,null,null,null,null,null,null,null)
D.bLB=new A.N(C.qI,D.cgc,null)
D.ckD=new A.C("Sem marca\xe7\xf5es para hoje.",null,C.bW,null,null,null,null,null,null,null)
D.bM3=new A.N(C.cD,D.ckD,null)
D.ce0=new A.C("Entrada",null,C.hN,null,null,null,null,null,null,null)
D.bMc=new A.N(E.Or,D.ce0,null)
D.cph=new B.aGQ(null)
D.aqE=new A.tc(D.cph,null,C.aW,null,null)
D.bQM=new A.eA(0,0,0,0,null,null,D.aqE,null)
D.bSj=new A.T("Bilhete",!1)
D.bSP=new A.T("Organizas",!1)
D.bTB=new A.T("Por entrar",!1)
D.bU2=new A.T("Sem bilhete pago",!1)
D.cc8=new A.C("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c0g=new A.bI(D.cc8,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)
D.c5_=new A.P(!0,C.y,null,null,null,null,20,C.D,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c8s=new A.P(!0,C.Z,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.cF,null,null)
D.caZ=new A.C("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bW,C.a4,null,null,null,null,null,null)
D.cip=new A.C("Sem liga\xe7\xe3o",null,C.J,null,null,null,null,null,null,null)
D.ciP=new A.C("\xc0 procura de um QR\u2026",null,C.ig,null,null,null,null,null,null,null)
D.ckl=new A.C("Um QR para todos os eventos",null,C.J,null,null,null,null,null,null,null)
D.cod=new B.acG(null)
D.cos=new B.Yf(null)
D.cqi=new B.afx("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.crs=new B.agp(null)
D.crH=new B.ah6(null)
D.ct0=new B.akn("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["6PcVYdUrRi7ZkMG48sAngQtJF74="]=a.current})($__dart_deferred_initializers__);