((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dVb(d){var x,w,v=A.aV("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fw(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aOV(w,x)},
cQ_(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cQ_=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.hI("partner_today",y.z),$async$cQ_)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.ag(o==null?C.aj:o)
while(o.q()){q=o.gD(o)
if(p.b(q)){n=J.i(q,"event")
n=A.o(n==null?"Evento":n)
m=A.y(J.i(q,"booking_number"))
l=A.ay(J.i(q,"people"))
l=l==null?null:C.l.G(l)
k=A.ay(J.i(q,"arrived"))
k=k==null?null:C.l.G(k)
if(k==null)k=0
J.bc(r,new A.aPo([k,n,m,l]))}}p=A.ay(J.i(s,"charged_cents"))
p=p==null?null:C.l.G(p)
if(p==null)p=0
o=A.ay(J.i(s,"charged_count"))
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
return A.m($async$cQ_,w)},
axy:function axy(d,e,f){this.a=d
this.b=e
this.c=f},
dCz(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d),i=j.h(d,"ticket"),h=A.o(j.h(d,"event_id")),g=j.h(d,"event")
g=A.o(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cR(A.o(x==null?"":x))
w=A.y(j.h(d,"location"))
v=J.p(j.h(d,"role"),"organizer")
u=J.p(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.y(J.i(i,"status")):k
if(s){s=A.ay(J.i(i,"quantity"))
s=s==null?k:C.l.G(s)
if(s==null)s=1}else s=1
q=A.ay(j.h(d,"table"))
q=q==null?k:C.l.G(q)
p=j.h(d,"checked_in_at")
p=A.cR(A.o(p==null?"":p))
p=p==null?k:p.cZ()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.ag(j==null?C.aj:j)
while(j.q()){n=j.gD(j)
if(t.b(n)&&A.cR(A.o(J.i(n,"at")))!=null){m=J.a7(n)
l=m.h(n,"partner")
l=A.o(l==null?"Parceiro":l)
o.push(new A.aOI(A.d6(A.o(m.h(n,"at"))).cZ(),l))}}return new B.UY(h,g,x,w,v,u,r,s,q,p,o)},
cPY(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cPY=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.hI("my_entries",y.z),$async$cPY)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ag(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bc(r,B.dCz(q))}v=r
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
return A.m($async$cPY,w)},
dUu(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbo().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cRa(w)
u=u.ch
u===$&&A.b()
return u.MP(0,"entries-"+w,C.yX).OI(new B.cR7(d),C.Hn,x.$1("user_id"),v,"event_checkins").OI(new B.cR8(d),C.Hn,x.$1("user_id"),v,"booking_arrivals").OI(new B.cR9(d),C.Ho,x.$1("buyer_id"),v,"event_tickets").Qw(0)},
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
cRa:function cRa(d){this.a=d},
cR7:function cR7(d){this.a=d},
cR8:function cR8(d){this.a=d},
cR9:function cR9(d){this.a=d},
dz7(){return new B.K_(null)},
dl_(d){return C.f.aP(C.k.k(A.fZ(d)),2,"0")+":"+C.f.aP(C.k.k(A.fH(d)),2,"0")},
K_:function K_(d){this.a=d},
b7D:function b7D(){},
agp:function agp(d){this.a=d},
agq:function agq(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
cdW:function cdW(d){this.a=d},
cdV:function cdV(d){this.a=d},
cdS:function cdS(d,e){this.a=d
this.b=e},
cdU:function cdU(d){this.a=d},
cdT:function cdT(d,e){this.a=d
this.b=e},
ah6:function ah6(d){this.a=d},
ah7:function ah7(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
ckh:function ckh(d,e){this.a=d
this.b=e},
cki:function cki(d){this.a=d},
aey:function aey(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bX6:function bX6(d){this.a=d},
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
aIo:function aIo(d,e){this.c=d
this.a=e},
acH:function acH(d){this.a=d},
acI:function acI(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bJN:function bJN(d){this.a=d},
bJM:function bJM(){},
bJL:function bJL(d,e){this.a=d
this.b=e},
aVc:function aVc(){},
aVy:function aVy(){},
aVD:function aVD(){},
VX:function VX(d,e,f,g){var _=this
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
cvC:function cvC(){},
cvB:function cvB(d,e){this.a=d
this.b=e},
cvD:function cvD(d){this.a=d},
Yi:function Yi(d){this.a=d},
aGQ:function aGQ(d){this.a=d},
aVH:function aVH(){},
am1:function am1(){},
arr:function arr(d,e,f){this.c=d
this.a=e
this.b=f},
dCp(d,e){},
a5X:function a5X(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aLs:function aLs(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cdu:function cdu(d){this.a=d},
cdt:function cdt(d,e){this.a=d
this.b=e},
aVw:function aVw(){},
dCm(d,e){var x=null,w=d===D.ara?250:0
return new B.a6_(d,w,e,new A.lA(x,x,y.J),new B.yf(x,C.BM,x,!1,!1,C.aW,C.jD,1),$.ac())},
a6_:function a6_(d,e,f,g,h,i){var _=this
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
bkA:function bkA(d){this.a=d},
bkB:function bkB(d){this.a=d},
bkC:function bkC(d){this.a=d},
bkD:function bkD(d){this.a=d},
yf:function yf(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aAu:function aAu(d){this.a=d},
bDz:function bDz(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bDA:function bDA(){}},D,F,E,G,H,I,K,L,M
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[13],B)
D=c[271]
F=c[84]
E=c[276]
G=c[273]
H=c[120]
I=c[226]
K=c[274]
L=c[272]
M=c[275]
B.axy.prototype={}
B.UY.prototype={}
B.K_.prototype={
b8(d,e){var x=y.E
return e.F(A.cD($.b8(),new B.b7D(),y.D,x),x)===C.dp?D.crU:D.crE}}
B.agp.prototype={
R(){return new B.agq()}}
B.agq.prototype={
af(){var x=this
x.ar()
$.aC.b1$.push(x)
x.kk()
x.r=B.dUu(new B.cdW(x))},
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
nj(d){if(d===C.eK)this.kk()},
DF(d){return this.b8M(d)},
kk(){return this.DF(!1)},
b8M(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$DF=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.H(y.N,y.Y)
o=u.e
o=J.ag(o==null?D.bAc:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cPY(),$async$DF)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.cdS(u,s))
if(!d||s==null){x=1
break}for(o=J.ag(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga6(t).b:null}if(q!=null){p=u.c.O(y.q).f
o=A.f(q,null,null,null,null,null,null,null)
p.a3(new A.bJ(o,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$DF,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gDE(),n=q.d,m=n?1:0
if(n)n=D.bgo
else{n=y.p
x=A.a([D.cop,C.jv,D.aeY,C.ay],n)
w=p==null
if(w&&!q.f)x.push(L.a9w)
else if(w)x.push(new B.aj_(o,null))
else if(J.dw(p))x.push(D.bLG)
else{w=A.a([],n)
for(v=A.cZ(p,0,y.Y),u=J.ag(v.a),t=v.b,v=new A.b9(u,t,A.v(v).i("b9<1>"));v.q();){s=v.c
s=s>=0?new A.T(t+s,u.gD(u)):A.ai(A.bF())
r=A.a([],n)
if(s.a>0)r.push(D.vc)
r.push(new B.aIo(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.aey(o,D.by7,m,new B.cdU(q),n,null)}}
B.ah6.prototype={
R(){return new B.ah7()}}
B.ah7.prototype={
af(){this.ar()
$.aC.b1$.push(this)
this.kk()},
m(){$.aC.iw(this)
this.a8()},
nj(d){if(d===C.eK)this.kk()},
kk(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cQ_(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.ckh(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
Rh(){var x=0,w=A.n(y.H),v=this,u
var $async$Rh=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ad(u).ag("/cobrar",null,y.X),$async$Rh)
case 2:if(v.c!=null)v.kk()
return A.l(null,w)}})
return A.m($async$Rh,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gDE(),k=y.p,j=A.a([D.cqu,C.V,new B.VX(290,!1,l,n),C.jv,D.aeV,C.ay],k),i=m==null
if(i&&!o.e)j.push(G.a9t)
else if(i)j.push(new B.aj_(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bM7)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u].a
s=t[1]
r=A.a([],v)
q=t[2]
if(q!=null)r.push(q)
q=t[3]
if(q!=null)r.push(q===1?"1 pessoa":A.o(q)+" pessoas")
r=C.e.Y(r,", ")
q=t[3]
if(q!=null){t=t[0]
q=A.o(q)
q=t>0?""+t+" de "+q+" chegaram":"0 de "+q
p=q
q=t
t=p}else{t=t[0]
q=t===1?"1 chegou":""+t+" chegaram"
p=q
q=t
t=p}C.e.n(i,A.a([D.vc,new B.akF(s,r,t,q>0,n,n)],k))}i.push(D.vc)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.akF("Cobrado hoje",k,n,!1,F.cPl(m.b),n))
i.push(D.vc)
C.e.n(j,i)}return new B.aey(l,D.byI,0,new B.cki(o),j,n)}}
B.aey.prototype={
t(d){var x=this,w=null,v=A.aP(d,C.aU,y.w).w
return A.cs(w,C.bs,A.bK(!0,A.By(A.d7(A.a([new A.N(C.ix,new A.da(C.ba,w,w,A.j0(C.fA,!1,new B.bX6(d),"Voltar"),w),w),D.bMg,C.ae,new A.nW(x.d,x.e,x.f,20,!1,w),C.b9,new A.N(C.bL,A.w(x.r,C.C,C.h,C.j),w)],y.p),w,new A.Y(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a3,!1),!0,w)}}
B.afx.prototype={
t(d){var x=null
return A.f(this.c,x,x,x,x,C.J,x,x)}}
B.aj_.prototype={
t(d){var x=null
return new A.N(C.qH,A.w(A.a([D.cb9,new A.ap(A.cW(C.tD,x,x,this.c,x,x),x)],y.p),C.t,C.h,C.j),x)}}
B.akF.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.f(x.c,w,w,w,w,C.a2,w,w)],v),t=x.d
if(t.length!==0)u.push(A.f(t,w,w,w,w,C.J,w,w))
v=A.a([A.V(A.w(u,C.F,C.h,C.j),1),C.af],v)
u=x.e
if(u!=null){t=x.f?$.aI:C.y
v.push(A.x(w,A.f(u,w,w,w,w,C.pt,w,w),C.p,t,w,w,w,w,w,C.dY,w,w,w))}u=x.r
if(u!=null)v.push(A.f(u,w,w,w,w,C.a2,w,w))
return new A.N(C.cm,A.G(v,C.t,C.h,C.j,0,w),w)}}
B.akn.prototype={
t(d){var x=null,w=this.d?$.aI:C.y
return A.x(x,A.f(this.c,x,x,x,x,C.pt,x,x),C.p,w,x,x,x,x,x,C.dY,x,x,x)}}
B.aIo.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.cd[A.dW(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.o(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.Y(k,", ")
k=m.z
t=k.length===0?n:C.e.ga6(k)
k=m.y
if(k!=null)s=new A.T("Entrou \xe0s "+B.dl_(k),!0)
else if(t!=null){k=new A.T("Chegou \xe0s "+B.dl_(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bU7
else if(x)k=D.bSU
else k=m.f?D.bSo:D.bTG
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.x(C.H,j?D.aEB:A.w(A.a([A.f(""+A.aw(l),n,n,n,n,D.c59,n,n),C.aB,A.f(C.b_[A.ak(l)-1].toUpperCase(),n,n,n,n,C.pA,n,n)],y.p),C.t,C.h,C.I),C.p,C.ah,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.f(m.b,n,n,n,n,C.a2,n,n)],x)
if(u.length!==0)w.push(new A.N(K.NZ,A.f(u,n,n,n,n,C.J,n,n),n))
return new A.N(C.cC,A.G(A.a([k,C.dl,A.V(A.w(w,C.F,C.h,C.j),1),C.af,new B.akn(o,q,n)],x),C.t,C.h,C.j,0,n),n)}}
B.acH.prototype={
R(){return new B.acI(new A.aa(Date.now(),0,!1),C.m5)}}
B.acI.prototype={
af(){var x=this
x.ar()
$.aC.b1$.push(x)
x.kk()
x.as=A.q9(C.hV,new B.bJN(x))},
m(){var x,w=this
$.aC.iw(w)
x=w.Q
if(x!=null)x.aL(0)
x=w.as
if(x!=null)x.aL(0)
w.a8()},
nj(d){var x
if(d===C.eK)this.kk()
else if(d===C.nn){x=this.Q
if(x!=null)x.aL(0)}},
kk(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aL(0)
x=3
return A.d(A.aXD(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bJL(u,t))
s=t==null?null:t.b
if(s==null)s=C.kP
u.Q=A.dj(s,u.gDE())
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gP().F($.b8(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.cf(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.l.eE(C.k.aM(x,1000)/1000)
u=C.l.ad(C.k.aM(x,1000)/C.k.aM(q.z.a,1000),0,1)
t=C.l.ad(A.aP(d,C.dO,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.G(A.a([new A.ce(x,52,s,!1,!0,p),C.a6,A.V(A.w(A.a([A.f(w,1,C.N,p,p,C.bY,p,p),D.ckx],r),C.F,C.h,C.j),1)],r),C.t,C.h,C.j,0,p)
m=!m
if(m)x=A.bsb(C.u,A.jV("/q/"+n.a),C.yN,C.yO,C.a3,"C\xf3digo QR da conta",t)
else x=q.x?A.BS(0,t,0,t):A.c2(A.w(A.a([C.aEM,C.ay,D.ciz,new A.ap(A.cW(C.tD,p,p,q.gDE(),p,p),p)],r),C.t,C.h,C.I),p,p)
x=A.a([s,C.b9,A.c2(A.aB(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.br,A.x(C.ba,A.at9(C.H,A.x(p,p,C.p,C.nM,p,p,p,p,p,p,p,p,p),p,u),C.p,C.bg,p,p,p,4,p,p,p,p,p),C.M,A.G(A.a([A.V(A.f("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c8C,p,p),1),D.cte],r),C.t,C.h,C.j,0,p)],r))
return A.w(x,C.C,C.h,C.j)}}
B.aVc.prototype={}
B.aVy.prototype={}
B.aVD.prototype={}
B.VX.prototype={
R(){return new B.ai3(B.dCm(D.ar9,D.btb),null,null)}}
B.ai3.prototype={
gL9(){var x,w=this,v=w.e
if(v===$){x=A.cy(null,M.NL,null,null,w)
w.e!==$&&A.b0()
w.e=x
v=x}return v},
af(){this.ar()
$.aC.b1$.push(this)},
c_(){var x,w,v=this
v.dL()
x=v.c
x.toString
if(A.aP(x,null,y.w).w.ax)v.gL9().d_(0)
else{x=v.gL9()
w=x.r
if(!(w!=null&&w.a!=null))x.aDG(0,!0)}},
nj(d){if(this.f)return
if(d===C.eK)this.d.jC(0)
else if(d===C.nn)this.d.d_(0)},
m(){var x=this
$.aC.iw(x)
x.gL9().m()
x.d.m()
x.aR5()},
Ed(d){return this.baJ(d)},
baJ(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$Ed=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dVb(t)
if(p==null){s=u.c.O(y.q).f
s.YG()
s.a3(D.c0q)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.d_(0),$async$Ed)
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
return A.d(s.jC(0),$async$Ed)
case 5:case 1:return A.l(v,w)}})
return A.m($async$Ed,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a2(16),s=x.d,r=y.p,q=A.c2(A.aB(A.bv(C.an,A.a([D.bQR,A.f_(x.gL9(),new B.cvB(x,u),w)],r),C.x,C.ax,w),u,u),w,w),p=A.a2(999)
r=A.a([A.hV(t,A.aB(A.bv(C.an,A.a([C.hl,new B.a5X(s,x.gbaI(),new B.cvC(),w),q,A.c9(16,A.c2(A.x(w,D.ciZ,C.p,w,w,new A.R(C.u,w,A.aX(C.bg,1),p,w,w,C.z),w,w,w,C.dY,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.da,w),v,w))],r)
if(x.a.d)r.push(new A.jy(s,new B.cvD(x),w,w,y.n))
return A.w(r,C.C,C.h,C.j)}}
B.Yi.prototype={
t(d){return D.apH}}
B.aGQ.prototype={
b_(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aE(),m=A.bb()
m.r=C.u.gu(0)
m.b=C.bM
m.c=4
m.d=C.jx
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cN(n,C.aO,o,o,A.a([],v))
u.ap(new A.fb(2,44))
u.ap(new A.cV(2,16))
u.AA(D.bKh,C.lk)
u.ap(new A.cV(44,2))
d.dG(u,m)
u=new A.cN(n,C.aO,o,o,A.a([],v))
t=x-44
u.ap(new A.fb(t,2))
s=x-16
u.ap(new A.cV(s,2))
r=x-2
u.AA(new A.M(r,16),C.lk)
u.ap(new A.cV(r,44))
d.dG(u,m)
u=new A.cN(n,C.aO,o,o,A.a([],v))
q=w-44
u.ap(new A.fb(r,q))
p=w-16
u.ap(new A.cV(r,p))
r=w-2
u.AA(new A.M(s,r),C.lk)
u.ap(new A.cV(t,r))
d.dG(u,m)
v=new A.cN(n,C.aO,o,o,A.a([],v))
v.ap(new A.fb(44,r))
v.ap(new A.cV(16,r))
v.AA(new A.M(2,p),C.lk)
v.ap(new A.cV(2,q))
d.dG(v,m)},
e3(d){return!1}}
B.aVH.prototype={}
B.am1.prototype={
m(){var x=this,w=x.bG$
if(w!=null)w.a1(0,x.gh4())
x.bG$=null
x.a8()},
bU(){this.cw()
this.cS()
this.h5()}}
B.arr.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a5X.prototype={
R(){return new B.aLs()}}
B.aLs.prototype={
b9A(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.jy(x,new B.cdu(this),null,null,y.n)},
YQ(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$YQ=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hf(t,A.v(t).i("hf<1>")).Z3(s.d,!1,B.dUO())
x=2
return A.d(u.jC(0),$async$YQ)
case 2:return A.l(null,w)}})
return A.m($async$YQ,w)},
Ns(){var x=0,w=A.n(y.H),v=this,u
var $async$Ns=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aL(0)
x=2
return A.d(y.r.b(u)?u:A.dX(u,y.H),$async$Ns)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.d_(0),$async$Ns)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$Ns,w)},
af(){var x,w=this
w.ar()
x=w.a.c
w.d!==$&&A.bE()
w.d=x
w.YQ()},
m(){this.a8()
this.Ns()},
nj(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.yl}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jC(0)
break
case 2:w.d_(0)
break}}}
B.aVw.prototype={}
B.a6_.prototype={
bky(){var x=this
x.CW=$.Iz().gawL().Z3(new B.bkA(x),!1,new B.bkB(x))
x.cx=$.Iz().gaEf().le(new B.bkC(x))
x.cy=$.Iz().gaFl().le(new B.bkD(x))},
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
x.su(0,w.btr(!1,w.r===C.jD?C.jD:C.ac7))
return!0},
jC(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jC=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.ye(C.yk,A.yd(null,null,C.yk.gev(0))))
if(s.a.e){x=1
break}r=C.BM
q=new B.bDz(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bky()
x=7
return A.d($.Iz().ln(0,q),$async$jC)
case 7:p=f
if(!s.db)s.su(0,s.a.btN(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tK){o=m
if(!s.db)s.su(0,s.a.btP(C.BM,o,!0,!1,C.aW,C.jD,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jC,w)},
d_(d){var x=0,w=A.n(y.H),v=this
var $async$d_=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b9V()?2:3
break
case 2:x=4
return A.d($.Iz().d_(0),$async$d_)
case 4:case 3:return A.l(null,w)}})
return A.m($async$d_,w)},
tQ(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tQ=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ai(A.ye(C.a23,A.yd(null,null,C.a23.gev(0))))
if(u.db)A.ai(A.ye(C.yk,A.yd(null,null,C.yk.gev(0))))
if(!t.e){x=1
break}if(t.r===C.jD){x=1
break}x=3
return A.d($.Iz().tQ(),$async$tQ)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tQ,w)},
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
B.yf.prototype={
N4(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.yf(w,v,f,u,t,s,r,k==null?x.w:k)},
btr(d,e){var x=null
return this.N4(x,x,x,x,d,x,e,x)},
btN(d,e,f,g,h,i){return this.N4(d,e,null,f,g,h,i,null)},
btP(d,e,f,g,h,i,j){return this.N4(null,d,e,f,g,h,i,j)},
btb(d){var x=null
return this.N4(x,x,x,x,x,x,x,d)},
bt5(d){var x=null
return this.N4(x,x,x,x,x,x,d,x)}}
B.aAu.prototype={
t(d){var x=null,w=A.a([D.bLo],y.p)
w.push(A.f(C.kc.gev(0),x,x,x,x,C.aaR,x,x))
return A.jH(A.c2(A.w(w,C.t,C.h,C.I),x,x),C.as,!0)}}
B.bDz.prototype={
a_G(){var x,w,v=this,u=A.H(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("am<1,u>")
x=A.W(new A.am(x,new B.bDA(),w),w.i("aO.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:B})","E<~>(mQ)","Yi(K,tK,e?)","cp(K,yf,e?)","e(K,yf,e?)","~(P,cj)"])
B.cRa.prototype={
$1(d){return new H.G3(I.yI,d,this.a)},
$S:1449}
B.cR7.prototype={
$1(d){return this.a.$0()},
$S:146}
B.cR8.prototype={
$1(d){return this.a.$0()},
$S:146}
B.cR9.prototype={
$1(d){return this.a.$0()},
$S:146}
B.b7D.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:120}
B.cdW.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aL(0)
x.w=A.dj(C.e9,new B.cdV(x))},
$S:0}
B.cdV.prototype={
$0(){return this.a.DF(!0)},
$S:0}
B.cdS.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.cdU.prototype={
$1(d){var x=this.a
return x.p(new B.cdT(x,d))},
$S:11}
B.cdT.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.ckh.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.cki.prototype={
$1(d){if(d===1)this.a.Rh()},
$S:11}
B.bX6.prototype={
$0(){return A.hQ(this.a,!1)},
$S:0}
B.bJN.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bJM())},
$S:55}
B.bJM.prototype={
$0(){},
$S:0}
B.bJL.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).dj(v)
u.z=v>3e7?x:C.m5}},
$S:0}
B.cvC.prototype={
$3(d,e,f){return D.coE},
$S:z+3}
B.cvB.prototype={
$2(d,e){var x=null,w=this.a.gL9().x
w===$&&A.b()
return A.c9(x,A.x(x,x,C.p,C.nM,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:224}
B.cvD.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jD)return C.a8
x=t===C.ac8
t=x?C.dS:C.eO
w=A.a2(999)
v=x?"Ligada":"Desligada"
return new A.N(D.asB,A.bs(u,!0,u,A.fx(!1,u,!0,A.x(u,A.G(A.a([D.aAV,A.x(u,A.f(v,u,u,u,u,A.aK(u,u,x?C.dU:C.ca,u,u,u,u,u,u,u,u,12,u,u,C.D,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.p,u,u,new A.R(t,u,u,w,u,u,C.z),u,u,u,C.dY,u,u,u)],y.p),C.t,C.h,C.j,0,u),C.p,u,C.iX,E.Lg,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbFi(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.ab,u),u)},
$S:z+4}
B.cdu.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.apI}x=e.c
if(x!=null){w=new B.aAu(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jp(new B.cdt(this.a,e))},
$S:z+5}
B.cdt.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b9A(u,e)
v.a.toString
x=u.f
v=A.aj(1/0,e.a,e.b)
u=A.aj(1/0,e.c,e.d)
w=A.qE(A.GM(A.tm(C.H,A.aB($.Iz().awQ(),x.b,x.a),C.p,C.bh),new A.ah(v,u)),C.x,null)
return w},
$S:103}
B.bkA.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1450}
B.bkB.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xn(d)},
$S:72}
B.bkC.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bt5(d))},
$S:1451}
B.bkD.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.btb(d))},
$S:74}
B.bDA.prototype={
$1(d){return d.c},
$S:1452};(function aliases(){var x=B.am1.prototype
x.aR5=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.agq.prototype,"gDE",0,0,null,["$1$announce","$0"],["DF","kk"],1,0,0)
w(B.ah7.prototype,"gDE","kk",0)
w(B.acI.prototype,"gDE","kk",0)
v(B.ai3.prototype,"gbaI","Ed",2)
u(B,"dUO","dCp",6)
var t
w(t=B.a6_.prototype,"gbFi","tQ",0)
w(t,"geK","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.P,[B.axy,B.UY,B.yf,B.bDz])
v(A.bA,[B.cRa,B.cR7,B.cR8,B.cR9,B.b7D,B.cdU,B.cki,B.bJN,B.cvC,B.cvD,B.cdu,B.bkA,B.bkB,B.bkC,B.bkD,B.bDA])
u(B.K_,A.eT)
v(A.I,[B.agp,B.ah6,B.VX,B.a5X])
v(A.Z,[B.aVy,B.aVD,B.aVH,B.aVw])
u(B.agq,B.aVy)
v(A.bQ,[B.cdW,B.cdV,B.cdS,B.cdT,B.ckh,B.bX6,B.bJM,B.bJL])
u(B.ah7,B.aVD)
v(A.F,[B.aey,B.afx,B.aj_,B.akF,B.akn,B.aIo,B.Yi,B.aAu])
u(B.acH,A.dH)
u(B.aVc,A.dB)
u(B.acI,B.aVc)
u(B.am1,B.aVH)
u(B.ai3,B.am1)
v(A.cC,[B.cvB,B.cdt])
u(B.aGQ,A.va)
u(B.arr,A.fs)
u(B.aLs,B.aVw)
u(B.a6_,A.d8)
x(B.aVc,A.ew)
x(B.aVy,A.ew)
x(B.aVD,A.ew)
x(B.aVH,A.ew)
w(B.am1,A.i2)
x(B.aVw,A.ew)})()
A.bD(b.typeUniverse,JSON.parse('{"agp":{"I":[],"e":[],"h":[]},"ah6":{"I":[],"e":[],"h":[]},"acH":{"I":[],"e":[],"h":[]},"K_":{"I":[],"e":[],"h":[]},"agq":{"Z":["agp"],"ew":[]},"ah7":{"Z":["ah6"],"ew":[]},"aey":{"F":[],"e":[],"h":[]},"afx":{"F":[],"e":[],"h":[]},"aj_":{"F":[],"e":[],"h":[]},"akF":{"F":[],"e":[],"h":[]},"akn":{"F":[],"e":[],"h":[]},"aIo":{"F":[],"e":[],"h":[]},"acI":{"Z":["acH"],"ew":[]},"VX":{"I":[],"e":[],"h":[]},"Yi":{"F":[],"e":[],"h":[]},"ai3":{"Z":["VX"],"ew":[]},"aGQ":{"b_":[]},"a5X":{"I":[],"e":[],"h":[]},"aLs":{"Z":["a5X"],"ew":[]},"a6_":{"d8":["yf"],"b_":[]},"aAu":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{D:x("cM"),r:x("E<~>"),k:x("r<kQ>"),x:x("r<ey>"),G:x("r<UY>"),v:x("r<fY>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(u,c,c?,u?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a5<@,@>"),w:x("dJ"),Y:x("UY"),N:x("c"),n:x("jy<yf>"),J:x("lA<mQ>"),q:x("di"),z:x("@"),t:x("t<UY>?"),g:x("t<@>?"),X:x("P?"),u:x("axy?"),E:x("rG?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aeV=new A.li("Hoje",22,null)
D.aeY=new A.li("D\xe1 entrada em",22,null)
D.c7D=new A.O(!0,C.u,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ce2=new A.C("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c7D,C.a4,null,null,null,null,null,null)
D.bLM=new A.N(C.iz,D.ce2,null)
D.akc=new A.eq(C.H,null,null,D.bLM,null)
D.apH=new A.lQ(C.ca,!0,D.akc,null)
D.apI=new A.lQ(C.as,!0,null,null)
D.ar9=new B.arr(0,0,"noDuplicates")
D.ara=new B.arr(1,1,"normal")
D.vc=new A.k_(0.5,0.5,null,null,C.bg,null)
D.asB=new A.Y(0,14,0,0)
D.cjT=new A.C("Lanterna",null,C.bW,null,null,null,null,null,null,null)
D.aAV=new A.bt(1,C.ak,D.cjT,null)
D.aEB=new A.aY(C.l3,22,C.y,null,null,null)
D.cqt=new B.afx("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bRt=new B.VX(420,!0,null,null)
D.bgo=x([D.cqt,C.V,D.bRt],y.p)
D.btb=x([C.u9],y.k)
D.aJo=new A.ey("O meu QR",0)
D.QH=new A.ey("Scannear",0)
D.by7=x([D.aJo,D.QH],y.x)
D.aJl=new A.ey("Cobrar",0)
D.byI=x([D.QH,D.aJl],y.x)
D.ctY=x([],y.k)
D.bAc=x([],y.G)
D.bKh=new A.M(16,2)
D.aDi=new A.b5(57911,"MaterialIcons",null,!1)
D.aDH=new A.aY(D.aDi,null,C.u,null,null,null)
D.bLo=new A.N(C.NW,D.aDH,null)
D.cgm=new A.C("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bW,null,null,null,null,null,null,null)
D.bLG=new A.N(C.qH,D.cgm,null)
D.ckP=new A.C("Sem marca\xe7\xf5es para hoje.",null,C.bW,null,null,null,null,null,null,null)
D.bM7=new A.N(C.cC,D.ckP,null)
D.cea=new A.C("Entrada",null,C.hO,null,null,null,null,null,null,null)
D.bMg=new A.N(E.Or,D.cea,null)
D.cpt=new B.aGQ(null)
D.aqJ=new A.tc(D.cpt,null,C.aW,null,null)
D.bQR=new A.eB(0,0,0,0,null,null,D.aqJ,null)
D.bSo=new A.T("Bilhete",!1)
D.bSU=new A.T("Organizas",!1)
D.bTG=new A.T("Por entrar",!1)
D.bU7=new A.T("Sem bilhete pago",!1)
D.cci=new A.C("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c0q=new A.bJ(D.cci,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)
D.c59=new A.O(!0,C.y,null,null,null,null,20,C.D,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c8C=new A.O(!0,C.Z,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.cE,null,null)
D.cb9=new A.C("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bW,C.a4,null,null,null,null,null,null)
D.ciz=new A.C("Sem liga\xe7\xe3o",null,C.J,null,null,null,null,null,null,null)
D.ciZ=new A.C("\xc0 procura de um QR\u2026",null,C.ih,null,null,null,null,null,null,null)
D.ckx=new A.C("Um QR para todos os eventos",null,C.J,null,null,null,null,null,null,null)
D.cop=new B.acH(null)
D.coE=new B.Yi(null)
D.cqu=new B.afx("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.crE=new B.agp(null)
D.crU=new B.ah6(null)
D.cte=new B.akn("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["VnPKTLVz2EwIsFDTsX+Yi1PX0u8="]=a.current})($__dart_deferred_initializers__);