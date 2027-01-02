((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dVC(d){var x,w,v=A.aV("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fw(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aOX(w,x)},
cQo(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cQo=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.hY("partner_today",y.z),$async$cQo)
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
J.bd(r,new A.aPq([k,n,m,l]))}}p=A.aB(J.i(s,"charged_cents"))
p=p==null?null:C.l.G(p)
if(p==null)p=0
o=A.aB(J.i(s,"charged_count"))
o=o==null?null:C.l.G(o)
if(o==null)o=0
v=new B.axG(r,p,o)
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
return A.m($async$cQo,w)},
axG:function axG(d,e,f){this.a=d
this.b=e
this.c=f},
dD1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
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
o.push(new A.aOK(A.de(A.p(m.h(n,"at"))).d2(),l))}}return new B.UX(h,g,x,w,v,u,r,s,q,p,o)},
cQm(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cQm=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.hY("my_entries",y.z),$async$cQm)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ag(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bd(r,B.dD1(q))}v=r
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
return A.m($async$cQm,w)},
dUV(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbo().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cRz(w)
u=u.ch
u===$&&A.b()
return u.MQ(0,"entries-"+w,C.yU).OL(new B.cRw(d),C.Hu,x.$1("user_id"),v,"event_checkins").OL(new B.cRx(d),C.Hu,x.$1("user_id"),v,"booking_arrivals").OL(new B.cRy(d),C.Hv,x.$1("buyer_id"),v,"event_tickets").Qz(0)},
UX:function UX(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cRz:function cRz(d){this.a=d},
cRw:function cRw(d){this.a=d},
cRx:function cRx(d){this.a=d},
cRy:function cRy(d){this.a=d},
dzA(){return new B.K0(null)},
dlw(d){return C.f.aP(C.k.k(A.hc(d)),2,"0")+":"+C.f.aP(C.k.k(A.fW(d)),2,"0")},
K0:function K0(d){this.a=d},
b7F:function b7F(){},
agu:function agu(d){this.a=d},
agv:function agv(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
ceB:function ceB(d){this.a=d},
ceA:function ceA(d){this.a=d},
cex:function cex(d,e){this.a=d
this.b=e},
cez:function cez(d){this.a=d},
cey:function cey(d,e){this.a=d
this.b=e},
ahb:function ahb(d){this.a=d},
ahc:function ahc(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
ckN:function ckN(d,e){this.a=d
this.b=e},
ckO:function ckO(d){this.a=d},
aeB:function aeB(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bXc:function bXc(d){this.a=d},
afC:function afC(d,e){this.c=d
this.a=e},
aj6:function aj6(d,e){this.c=d
this.a=e},
akO:function akO(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
akw:function akw(d,e,f){this.c=d
this.d=e
this.a=f},
aIr:function aIr(d,e){this.c=d
this.a=e},
acJ:function acJ(d){this.a=d},
acK:function acK(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bJP:function bJP(d){this.a=d},
bJO:function bJO(){},
bJN:function bJN(d,e){this.a=d
this.b=e},
aVd:function aVd(){},
aVz:function aVz(){},
aVE:function aVE(){},
VY:function VY(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aia:function aia(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.ec$=e
_.bF$=f
_.c=_.a=null},
cw7:function cw7(){},
cw6:function cw6(d,e){this.a=d
this.b=e},
cw8:function cw8(d){this.a=d},
Yk:function Yk(d){this.a=d},
aGU:function aGU(d){this.a=d},
aVI:function aVI(){},
ama:function ama(){},
arB:function arB(d,e,f){this.c=d
this.a=e
this.b=f},
dCS(d,e){},
a5Z:function a5Z(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aLx:function aLx(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
ce9:function ce9(d){this.a=d},
ce8:function ce8(d,e){this.a=d
this.b=e},
aVx:function aVx(){},
dCP(d,e){var x=null,w=d===D.arA?250:0
return new B.a61(d,w,e,new A.ly(x,x,y.J),new B.yi(x,C.BO,x,!1,!1,C.aX,C.jB,1),$.ac())},
a61:function a61(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.X$=0
_.a0$=i
_.aG$=_.b7$=0},
bkC:function bkC(d){this.a=d},
bkD:function bkD(d){this.a=d},
bkE:function bkE(d){this.a=d},
bkF:function bkF(d){this.a=d},
yi:function yi(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aAy:function aAy(d){this.a=d},
bDB:function bDB(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bDC:function bDC(){}},D,F,E,G,H,I,K,L,M,N
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[13],B)
D=c[279]
F=c[85]
E=c[285]
G=c[281]
H=c[282]
I=c[123]
K=c[233]
L=c[283]
M=c[280]
N=c[284]
B.axG.prototype={}
B.UX.prototype={}
B.K0.prototype={
ba(d,e){var x=y.E
return e.F(A.cD($.b8(),new B.b7F(),y.D,x),x)===C.dt?D.csi:D.cs3}}
B.agu.prototype={
P(){return new B.agv()}}
B.agv.prototype={
af(){var x=this
x.au()
$.aC.b3$.push(x)
x.kj()
x.r=B.dUV(new B.ceB(x))},
n(){var x,w,v=this
$.aC.iw(v)
x=v.w
if(x!=null)x.aK(0)
x=v.r
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yh(x)}v.a8()},
ni(d){if(d===C.eL)this.kj()},
DF(d){return this.b8I(d)},
kj(){return this.DF(!1)},
b8I(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$DF=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.H(y.N,y.Y)
o=u.e
o=J.ag(o==null?D.bAB:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cQm(),$async$DF)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.cex(u,s))
if(!d||s==null){x=1
break}for(o=J.ag(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga6(t).b:null}if(q!=null){p=u.c.R(y.q).f
o=A.f(q,null,null,null,null,null,null,null)
p.a3(new A.bJ(o,null,null,null,null,null,null,null,null,null,null,null,null,C.V,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$DF,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gDE(),n=q.d,m=n?1:0
if(n)n=D.bgM
else{n=y.p
x=A.a([D.coM,C.js,D.afd,C.ax],n)
w=p==null
if(w&&!q.f)x.push(M.a9P)
else if(w)x.push(new B.aj6(o,null))
else if(J.dJ(p))x.push(D.bM5)
else{w=A.a([],n)
for(v=A.cZ(p,0,y.Y),u=J.ag(v.a),t=v.b,v=new A.b9(u,t,A.v(v).i("b9<1>"));v.q();){s=v.c
s=s>=0?new A.T(t+s,u.gD(u)):A.ai(A.bG())
r=A.a([],n)
if(s.a>0)r.push(D.ve)
r.push(new B.aIr(s.b,null))
C.e.m(w,r)}C.e.m(x,w)}n=x}return new B.aeB(o,D.bgs,m,new B.cez(q),n,null)}}
B.ahb.prototype={
P(){return new B.ahc()}}
B.ahc.prototype={
af(){this.au()
$.aC.b3$.push(this)
this.kj()},
n(){$.aC.iw(this)
this.a8()},
ni(d){if(d===C.eL)this.kj()},
kj(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kj=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cQo(),$async$kj)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.ckN(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kj,w)},
Rj(){var x=0,w=A.n(y.H),v=this,u
var $async$Rj=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ad(u).ag("/cobrar",null,y.X),$async$Rj)
case 2:if(v.c!=null)v.kj()
return A.l(null,w)}})
return A.m($async$Rj,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gDE(),k=y.p,j=A.a([D.cqU,C.U,new B.VY(290,!1,l,n),C.js,G.KW,C.ax],k),i=m==null
if(i&&!o.e)j.push(H.a9M)
else if(i)j.push(new B.aj6(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bMy)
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
t=p}C.e.m(i,A.a([D.ve,new B.akO(s,r,t,q>0,n,n)],k))}i.push(D.ve)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.akO("Cobrado hoje",k,n,!1,F.cPK(m.b),n))
i.push(D.ve)
C.e.m(j,i)}return new B.aeB(l,D.bEP,0,new B.ckO(o),j,n)}}
B.aeB.prototype={
t(d){var x=this,w=null,v=A.aO(d,C.aV,y.w).w
return A.cr(w,C.bs,A.bK(!0,A.Bz(A.db(A.a([new A.M(C.iw,new A.d8(C.b9,w,w,A.iM(C.fx,!1,new B.bXc(d),"Voltar"),w),w),D.bMH,C.ae,A.r1(!1,32,20,x.f,x.e,x.d),C.bd,new A.M(C.bL,A.w(x.r,C.B,C.h,C.i),w)],y.p),w,new A.Z(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a3,!1),!0,w)}}
B.afC.prototype={
t(d){var x=null
return A.f(this.c,x,x,x,x,C.J,x,x)}}
B.aj6.prototype={
t(d){var x=null
return new A.M(C.qN,A.w(A.a([D.cbw,new A.ap(A.cW(C.tK,x,x,this.c,x,x),x)],y.p),C.t,C.h,C.i),x)}}
B.akO.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.f(x.c,w,w,w,w,C.a0,w,w)],v),t=x.d
if(t.length!==0)u.push(A.f(t,w,w,w,w,C.J,w,w))
v=A.a([A.U(A.w(u,C.H,C.h,C.i),1),C.af],v)
u=x.e
if(u!=null){t=x.f?$.aI:C.y
v.push(A.x(w,A.f(u,w,w,w,w,C.pB,w,w),C.o,t,w,w,w,w,w,C.e_,w,w,w))}u=x.r
if(u!=null)v.push(A.f(u,w,w,w,w,C.a0,w,w))
return new A.M(C.cf,A.F(v,C.t,C.h,C.i,0,w),w)}}
B.akw.prototype={
t(d){var x=null,w=this.d?$.aI:C.y
return A.x(x,A.f(this.c,x,x,x,x,C.pB,x,x),C.o,w,x,x,x,x,x,C.e_,x,x,x)}}
B.aIr.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.c3[A.dB(l)-1])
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
if(k!=null)s=new A.T("Entrou \xe0s "+B.dlw(k),!0)
else if(t!=null){k=new A.T("Chegou \xe0s "+B.dlw(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bUx
else if(x)k=D.bTj
else k=m.f?D.bSP:D.bU5
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.x(C.F,j?D.aEX:A.w(A.a([A.f(""+A.av(l),n,n,n,n,D.c5w,n,n),C.aB,A.f(C.aT[A.aj(l)-1].toUpperCase(),n,n,n,n,C.pI,n,n)],y.p),C.t,C.h,C.I),C.o,C.ag,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.f(m.b,n,n,n,n,C.a0,n,n)],x)
if(u.length!==0)w.push(new A.M(L.Oa,A.f(u,n,n,n,n,C.J,n,n),n))
return new A.M(C.cF,A.F(A.a([k,C.dq,A.U(A.w(w,C.H,C.h,C.i),1),C.af,new B.akw(o,q,n)],x),C.t,C.h,C.i,0,n),n)}}
B.acJ.prototype={
P(){return new B.acK(new A.aa(Date.now(),0,!1),C.m9)}}
B.acK.prototype={
af(){var x=this
x.au()
$.aC.b3$.push(x)
x.kj()
x.as=A.q7(C.hV,new B.bJP(x))},
n(){var x,w=this
$.aC.iw(w)
x=w.Q
if(x!=null)x.aK(0)
x=w.as
if(x!=null)x.aK(0)
w.a8()},
ni(d){var x
if(d===C.eL)this.kj()
else if(d===C.nu){x=this.Q
if(x!=null)x.aK(0)}},
kj(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kj=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aK(0)
x=3
return A.d(A.aXE(),$async$kj)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bJN(u,t))
s=t==null?null:t.b
if(s==null)s=C.kS
u.Q=A.dj(s,u.gDE())
case 1:return A.l(v,w)}})
return A.m($async$kj,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gO().F($.b8(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.c9(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.l.eF(C.k.aN(x,1000)/1000)
u=C.l.ad(C.k.aN(x,1000)/C.k.aN(q.z.a,1000),0,1)
t=C.l.ad(A.aO(d,C.dQ,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.F(A.a([new A.cj(x,52,s,!1,!0,p),C.a6,A.U(A.w(A.a([A.f(w,1,C.N,p,p,C.bY,p,p),D.ckV],r),C.H,C.h,C.i),1)],r),C.t,C.h,C.i,0,p)
m=!m
if(m)x=A.bse(C.u,A.km("/q/"+n.a),C.yL,C.yM,C.a3,"C\xf3digo QR da conta",t)
else x=q.x?A.BR(0,t,0,t):A.c2(A.w(A.a([C.aF7,C.ax,D.ciY,new A.ap(A.cW(C.tK,p,p,q.gDE(),p,p),p)],r),C.t,C.h,C.I),p,p)
x=A.a([s,C.bd,A.c2(A.aA(x,t,t),p,p)],r)
if(m)C.e.m(x,A.a([C.br,A.x(C.b9,A.ba9(C.F,A.x(p,p,C.o,C.nT,p,p,p,p,p,p,p,p,p),u),C.o,C.bg,p,p,p,4,p,p,p,p,p),C.M,A.F(A.a([A.U(A.f("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c9_,p,p),1),D.ctC],r),C.t,C.h,C.i,0,p)],r))
return A.w(x,C.B,C.h,C.i)}}
B.aVd.prototype={}
B.aVz.prototype={}
B.aVE.prototype={}
B.VY.prototype={
P(){return new B.aia(B.dCP(D.arz,D.btA),null,null)}}
B.aia.prototype={
gL9(){var x,w=this,v=w.e
if(v===$){x=A.cw(null,N.NX,null,null,w)
w.e!==$&&A.b_()
w.e=x
v=x}return v},
af(){this.au()
$.aC.b3$.push(this)},
c2(){var x,w,v=this
v.dO()
x=v.c
x.toString
if(A.aO(x,null,y.w).w.ax)v.gL9().d3(0)
else{x=v.gL9()
w=x.r
if(!(w!=null&&w.a!=null))x.aDL(0,!0)}},
ni(d){if(this.f)return
if(d===C.eL)this.d.jB(0)
else if(d===C.nu)this.d.d3(0)},
n(){var x=this
$.aC.iw(x)
x.gL9().n()
x.d.n()
x.aR2()},
Ed(d){return this.baE(d)},
baE(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$Ed=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dVC(t)
if(p==null){s=u.c.R(y.q).f
s.YM()
s.a3(D.c0M)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.d3(0),$async$Ed)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ad(r).ag(m,null,y.X),$async$Ed)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jB(0),$async$Ed)
case 5:case 1:return A.l(v,w)}})
return A.m($async$Ed,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a1(16),s=x.d,r=y.p,q=A.c2(A.aA(A.bu(C.an,A.a([D.bRi,A.eW(x.gL9(),new B.cw6(x,u),w)],r),C.x,C.ay,w),u,u),w,w),p=A.a1(999)
r=A.a([A.h2(t,A.aA(A.bu(C.an,A.a([C.j1,new B.a5Z(s,x.gbaD(),new B.cw7(),w),q,A.ca(16,A.c2(A.x(w,D.cjo,C.o,w,w,new A.R(C.u,w,A.aX(C.bg,1),p,w,w,C.z),w,w,w,C.e_,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.db,w),v,w))],r)
if(x.a.d)r.push(new A.ii(s,new B.cw8(x),w,w,y.n))
return A.w(r,C.B,C.h,C.i)}}
B.Yk.prototype={
t(d){return D.aq5}}
B.aGU.prototype={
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
u.ap(new A.fc(2,44))
u.ap(new A.cV(2,16))
u.AB(D.bKG,C.lo)
u.ap(new A.cV(44,2))
d.dG(u,m)
u=new A.cM(n,C.aO,o,o,A.a([],v))
t=x-44
u.ap(new A.fc(t,2))
s=x-16
u.ap(new A.cV(s,2))
r=x-2
u.AB(new A.N(r,16),C.lo)
u.ap(new A.cV(r,44))
d.dG(u,m)
u=new A.cM(n,C.aO,o,o,A.a([],v))
q=w-44
u.ap(new A.fc(r,q))
p=w-16
u.ap(new A.cV(r,p))
r=w-2
u.AB(new A.N(s,r),C.lo)
u.ap(new A.cV(t,r))
d.dG(u,m)
v=new A.cM(n,C.aO,o,o,A.a([],v))
v.ap(new A.fc(44,r))
v.ap(new A.cV(16,r))
v.AB(new A.N(2,p),C.lo)
v.ap(new A.cV(2,q))
d.dG(v,m)},
e3(d){return!1}}
B.aVI.prototype={}
B.ama.prototype={
n(){var x=this,w=x.bF$
if(w!=null)w.a1(0,x.gh3())
x.bF$=null
x.a8()},
bT(){this.cv()
this.cS()
this.h4()}}
B.arB.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a5Z.prototype={
P(){return new B.aLx()}}
B.aLx.prototype={
b9v(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.ii(x,new B.ce9(this),null,null,y.n)},
YW(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$YW=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hg(t,A.v(t).i("hg<1>")).Z9(s.d,!1,B.dVe())
x=2
return A.d(u.jB(0),$async$YW)
case 2:return A.l(null,w)}})
return A.m($async$YW,w)},
Ns(){var x=0,w=A.n(y.H),v=this,u
var $async$Ns=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aK(0)
x=2
return A.d(y.r.b(u)?u:A.dX(u,y.H),$async$Ns)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.d3(0),$async$Ns)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$Ns,w)},
af(){var x,w=this
w.au()
x=w.a.c
w.d!==$&&A.bF()
w.d=x
w.YW()},
n(){this.a8()
this.Ns()},
ni(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.yl}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jB(0)
break
case 2:w.d3(0)
break}}}
B.aVx.prototype={}
B.a61.prototype={
bkt(){var x=this
x.CW=$.IC().gawS().Z9(new B.bkC(x),!1,new B.bkD(x))
x.cx=$.IC().gaEk().le(new B.bkE(x))
x.cy=$.IC().gaFo().le(new B.bkF(x))},
b9Q(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aK(0)
w=x.cx
if(w!=null)w.aK(0)
w=x.cy
if(w!=null)w.aK(0)
x.cy=x.cx=x.CW=null
w=x.a
x.su(0,w.btk(!1,w.r===C.jB?C.jB:C.acm))
return!0},
jB(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jB=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.yh(C.yk,A.yg(null,null,C.yk.gev(0))))
if(s.a.e){x=1
break}r=C.BO
q=new B.bDB(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bkt()
x=7
return A.d($.IC().ln(0,q),$async$jB)
case 7:p=f
if(!s.db)s.su(0,s.a.btG(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tL){o=m
if(!s.db)s.su(0,s.a.btI(C.BO,o,!0,!1,C.aX,C.jB,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jB,w)},
d3(d){var x=0,w=A.n(y.H),v=this
var $async$d3=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b9Q()?2:3
break
case 2:x=4
return A.d($.IC().d3(0),$async$d3)
case 4:case 3:return A.l(null,w)}})
return A.m($async$d3,w)},
tQ(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tQ=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ai(A.yh(C.a2k,A.yg(null,null,C.a2k.gev(0))))
if(u.db)A.ai(A.yh(C.yk,A.yg(null,null,C.yk.gev(0))))
if(!t.e){x=1
break}if(t.r===C.jB){x=1
break}x=3
return A.d($.IC().tQ(),$async$tQ)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tQ,w)},
n(){var x=0,w=A.n(y.H),v,u=this
var $async$n=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.hf()
x=3
return A.d($.IC().n(),$async$n)
case 3:case 1:return A.l(v,w)}})
return A.m($async$n,w)}}
B.yi.prototype={
N5(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.yi(w,v,f,u,t,s,r,k==null?x.w:k)},
btk(d,e){var x=null
return this.N5(x,x,x,x,d,x,e,x)},
btG(d,e,f,g,h,i){return this.N5(d,e,null,f,g,h,i,null)},
btI(d,e,f,g,h,i,j){return this.N5(null,d,e,f,g,h,i,j)},
bt4(d){var x=null
return this.N5(x,x,x,x,x,x,x,d)},
bsZ(d){var x=null
return this.N5(x,x,x,x,x,x,d,x)}}
B.aAy.prototype={
t(d){var x=null,w=A.a([D.bLN],y.p)
w.push(A.f(C.kc.gev(0),x,x,x,x,C.ab7,x,x))
return A.iU(A.c2(A.w(w,C.t,C.h,C.I),x,x),C.as,!0)}}
B.bDB.prototype={
a_L(){var x,w,v=this,u=A.H(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("ao<1,u>")
x=A.W(new A.ao(x,new B.bDC(),w),w.i("aR.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:B})","E<~>(mS)","Yk(K,tL,e?)","cp(K,yi,e?)","e(K,yi,e?)","~(O,ci)"])
B.cRz.prototype={
$1(d){return new I.G4(K.yI,d,this.a)},
$S:1437}
B.cRw.prototype={
$1(d){return this.a.$0()},
$S:161}
B.cRx.prototype={
$1(d){return this.a.$0()},
$S:161}
B.cRy.prototype={
$1(d){return this.a.$0()},
$S:161}
B.b7F.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:114}
B.ceB.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aK(0)
x.w=A.dj(C.e9,new B.ceA(x))},
$S:0}
B.ceA.prototype={
$0(){return this.a.DF(!0)},
$S:0}
B.cex.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.cez.prototype={
$1(d){var x=this.a
return x.p(new B.cey(x,d))},
$S:10}
B.cey.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.ckN.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.ckO.prototype={
$1(d){if(d===1)this.a.Rj()},
$S:10}
B.bXc.prototype={
$0(){return A.hR(this.a,!1)},
$S:0}
B.bJP.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bJO())},
$S:56}
B.bJO.prototype={
$0(){},
$S:0}
B.bJN.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).df(v)
u.z=v>3e7?x:C.m9}},
$S:0}
B.cw7.prototype={
$3(d,e,f){return D.cp0},
$S:z+3}
B.cw6.prototype={
$2(d,e){var x=null,w=this.a.gL9().x
w===$&&A.b()
return A.ca(x,A.x(x,x,C.o,C.nT,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:220}
B.cw8.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jB)return C.a9
x=t===C.acn
t=x?C.dU:C.eP
w=A.a1(999)
v=x?"Ligada":"Desligada"
return new A.M(D.at_,A.br(u,!0,u,A.fx(!1,u,!0,A.x(u,A.F(A.a([D.aBg,A.x(u,A.f(v,u,u,u,u,A.aK(u,u,x?C.dW:C.c7,u,u,u,u,u,u,u,u,12,u,u,C.D,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.o,u,u,new A.R(t,u,u,w,u,u,C.z),u,u,u,C.e_,u,u,u)],y.p),C.t,C.h,C.i,0,u),C.o,u,C.iW,E.Ls,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbFd(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.aa,u),u)},
$S:z+4}
B.ce9.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.aq6}x=e.c
if(x!=null){w=new B.aAy(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jP(new B.ce8(this.a,e))},
$S:z+5}
B.ce8.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b9v(u,e)
v.a.toString
x=u.f
v=A.an(1/0,e.a,e.b)
u=A.an(1/0,e.c,e.d)
w=A.t6(A.GP(A.tm(C.F,A.aA($.IC().awX(),x.b,x.a),C.o,C.bk),new A.ah(v,u)),C.x,null)
return w},
$S:121}
B.bkC.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1438}
B.bkD.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xl(d)},
$S:76}
B.bkE.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bsZ(d))},
$S:1439}
B.bkF.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bt4(d))},
$S:75}
B.bDC.prototype={
$1(d){return d.c},
$S:1440};(function aliases(){var x=B.ama.prototype
x.aR2=x.n})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.agv.prototype,"gDE",0,0,null,["$1$announce","$0"],["DF","kj"],1,0,0)
w(B.ahc.prototype,"gDE","kj",0)
w(B.acK.prototype,"gDE","kj",0)
v(B.aia.prototype,"gbaD","Ed",2)
u(B,"dVe","dCS",6)
var t
w(t=B.a61.prototype,"gbFd","tQ",0)
w(t,"geS","n",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.O,[B.axG,B.UX,B.yi,B.bDB])
v(A.bw,[B.cRz,B.cRw,B.cRx,B.cRy,B.b7F,B.cez,B.ckO,B.bJP,B.cw7,B.cw8,B.ce9,B.bkC,B.bkD,B.bkE,B.bkF,B.bDC])
u(B.K0,A.eE)
v(A.I,[B.agu,B.ahb,B.VY,B.a5Z])
v(A.Y,[B.aVz,B.aVE,B.aVI,B.aVx])
u(B.agv,B.aVz)
v(A.bP,[B.ceB,B.ceA,B.cex,B.cey,B.ckN,B.bXc,B.bJO,B.bJN])
u(B.ahc,B.aVE)
v(A.G,[B.aeB,B.afC,B.aj6,B.akO,B.akw,B.aIr,B.Yk,B.aAy])
u(B.acJ,A.dE)
u(B.aVd,A.dy)
u(B.acK,B.aVd)
u(B.ama,B.aVI)
u(B.aia,B.ama)
v(A.cq,[B.cw6,B.ce8])
u(B.aGU,A.vd)
u(B.arB,A.fo)
u(B.aLx,B.aVx)
u(B.a61,A.d_)
x(B.aVd,A.ey)
x(B.aVz,A.ey)
x(B.aVE,A.ey)
x(B.aVI,A.ey)
w(B.ama,A.i3)
x(B.aVx,A.ey)})()
A.bz(b.typeUniverse,JSON.parse('{"agu":{"I":[],"e":[],"h":[]},"ahb":{"I":[],"e":[],"h":[]},"acJ":{"I":[],"e":[],"h":[]},"K0":{"I":[],"e":[],"h":[]},"agv":{"Y":["agu"],"ey":[]},"ahc":{"Y":["ahb"],"ey":[]},"aeB":{"G":[],"e":[],"h":[]},"afC":{"G":[],"e":[],"h":[]},"aj6":{"G":[],"e":[],"h":[]},"akO":{"G":[],"e":[],"h":[]},"akw":{"G":[],"e":[],"h":[]},"aIr":{"G":[],"e":[],"h":[]},"acK":{"Y":["acJ"],"ey":[]},"VY":{"I":[],"e":[],"h":[]},"Yk":{"G":[],"e":[],"h":[]},"aia":{"Y":["VY"],"ey":[]},"aGU":{"b0":[]},"a5Z":{"I":[],"e":[],"h":[]},"aLx":{"Y":["a5Z"],"ey":[]},"a61":{"d_":["yi"],"b0":[]},"aAy":{"G":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.A
return{D:x("cF"),r:x("E<~>"),k:x("r<kS>"),x:x("r<ef>"),G:x("r<UX>"),v:x("r<fV>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(u,c,c?,u?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dN"),Y:x("UX"),N:x("c"),n:x("ii<yi>"),J:x("ly<mS>"),q:x("di"),z:x("@"),t:x("t<UX>?"),g:x("t<@>?"),X:x("O?"),u:x("axG?"),E:x("rF?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.afd=new A.mf("D\xe1 entrada em",null)
D.c81=new A.P(!0,C.u,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ceq=new A.D("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c81,C.a4,null,null,null,null,null,null)
D.bMb=new A.M(C.j7,D.ceq,null)
D.akB=new A.ed(C.F,null,null,D.bMb,null)
D.aq5=new A.mj(C.c7,!0,D.akB,null)
D.aq6=new A.mj(C.as,!0,null,null)
D.arz=new B.arB(0,0,"noDuplicates")
D.arA=new B.arB(1,1,"normal")
D.ve=new A.k0(0.5,0.5,null,null,C.bg,null)
D.at_=new A.Z(0,14,0,0)
D.ckg=new A.D("Lanterna",null,C.bV,null,null,null,null,null,null,null)
D.aBg=new A.bs(1,C.ak,D.ckg,null)
D.aEX=new A.aY(C.l6,22,C.y,null,null,null)
D.aJJ=new A.ef("O meu QR",0,!1,!1)
D.QV=new A.ef("Scannear",0,!1,!1)
D.bgs=x([D.aJJ,D.QV],y.x)
D.cqT=new B.afC("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bRU=new B.VY(420,!0,null,null)
D.bgM=x([D.cqT,C.U,D.bRU],y.p)
D.btA=x([C.ue],y.k)
D.cuk=x([],y.k)
D.bAB=x([],y.G)
D.aJK=new A.ef("Cobrar",0,!1,!1)
D.bEP=x([D.QV,D.aJK],y.x)
D.bKG=new A.N(16,2)
D.aDH=new A.b4(57911,"MaterialIcons",null,!1)
D.aE5=new A.aY(D.aDH,null,C.u,null,null,null)
D.bLN=new A.M(C.O7,D.aE5,null)
D.cgK=new A.D("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bV,null,null,null,null,null,null,null)
D.bM5=new A.M(C.qN,D.cgK,null)
D.clc=new A.D("Sem marca\xe7\xf5es para hoje.",null,C.bV,null,null,null,null,null,null,null)
D.bMy=new A.M(C.cF,D.clc,null)
D.cey=new A.D("Entrada",null,C.hN,null,null,null,null,null,null,null)
D.bMH=new A.M(E.OD,D.cey,null)
D.cpS=new B.aGU(null)
D.ar6=new A.tc(D.cpS,null,C.aX,null,null)
D.bRi=new A.eH(0,0,0,0,null,null,D.ar6,null)
D.bSP=new A.T("Bilhete",!1)
D.bTj=new A.T("Organizas",!1)
D.bU5=new A.T("Por entrar",!1)
D.bUx=new A.T("Sem bilhete pago",!1)
D.ccG=new A.D("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c0M=new A.bJ(D.ccG,null,null,null,null,null,null,null,null,null,null,null,null,C.V,!1,null,null,null,C.x,null)
D.c5w=new A.P(!0,C.y,null,null,null,null,20,C.D,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c9_=new A.P(!0,C.Z,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.cx,null,null)
D.cbw=new A.D("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bV,C.a4,null,null,null,null,null,null)
D.ciY=new A.D("Sem liga\xe7\xe3o",null,C.J,null,null,null,null,null,null,null)
D.cjo=new A.D("\xc0 procura de um QR\u2026",null,C.ii,null,null,null,null,null,null,null)
D.ckV=new A.D("Um QR para todos os eventos",null,C.J,null,null,null,null,null,null,null)
D.coM=new B.acJ(null)
D.cp0=new B.Yk(null)
D.cqU=new B.afC("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cs3=new B.agu(null)
D.csi=new B.ahb(null)
D.ctC=new B.akw("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["VEaYthYlSNBafpsIekk/Wksj7pg="]=a.current})($__dart_deferred_initializers__);