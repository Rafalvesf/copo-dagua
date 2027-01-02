((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
e13(d){var x,w,v=A.aX("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fI(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aR3(w,x)},
cVA(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cVA=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.R().b
p===$&&A.b()
x=7
return A.d(p.i5("partner_today",y.z),$async$cVA)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.ah(o==null?C.aj:o)
while(o.q()){q=o.gD(o)
if(p.b(q)){n=J.i(q,"event")
n=A.p(n==null?"Evento":n)
m=A.y(J.i(q,"booking_number"))
l=A.aB(J.i(q,"people"))
l=l==null?null:C.k.G(l)
k=A.aB(J.i(q,"arrived"))
k=k==null?null:C.k.G(k)
if(k==null)k=0
J.bf(r,new A.aRy([k,n,m,l]))}}p=A.aB(J.i(s,"charged_cents"))
p=p==null?null:C.k.G(p)
if(p==null)p=0
o=A.aB(J.i(s,"charged_count"))
o=o==null?null:C.k.G(o)
if(o==null)o=0
v=new B.azz(r,p,o)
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
return A.m($async$cVA,w)},
azz:function azz(d,e,f){this.a=d
this.b=e
this.c=f},
dJ9(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
g=A.p(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cV(A.p(x==null?"":x))
w=A.y(j.h(d,"location"))
v=J.o(j.h(d,"role"),"organizer")
u=J.o(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.y(J.i(i,"status")):k
if(s){s=A.aB(J.i(i,"quantity"))
s=s==null?k:C.k.G(s)
if(s==null)s=1}else s=1
q=A.aB(j.h(d,"table"))
q=q==null?k:C.k.G(q)
p=j.h(d,"checked_in_at")
p=A.cV(A.p(p==null?"":p))
p=p==null?k:p.d8()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.ah(j==null?C.aj:j)
while(j.q()){n=j.gD(j)
if(t.b(n)&&A.cV(A.p(J.i(n,"at")))!=null){m=J.a7(n)
l=m.h(n,"partner")
l=A.p(l==null?"Parceiro":l)
o.push(new A.aQQ(A.dg(A.p(m.h(n,"at"))).d8(),l))}}return new B.VM(h,g,x,w,v,u,r,s,q,p,o)},
cVy(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cVy=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.R().b
p===$&&A.b()
x=7
return A.d(p.i5("my_entries",y.z),$async$cVy)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ah(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bf(r,B.dJ9(q))}v=r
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
return A.m($async$cVy,w)},
e0k(d){var x,w,v="public",u=$.R().b
u===$&&A.b()
x=u.gbr().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cWL(w)
u=u.ch
u===$&&A.b()
return u.Nu(0,"entries-"+w,C.zi).Pq(new B.cWI(d),C.Ic,x.$1("user_id"),v,"event_checkins").Pq(new B.cWJ(d),C.Ic,x.$1("user_id"),v,"booking_arrivals").Pq(new B.cWK(d),C.Id,x.$1("buyer_id"),v,"event_tickets").Rf(0)},
VM:function VM(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cWL:function cWL(d){this.a=d},
cWI:function cWI(d){this.a=d},
cWJ:function cWJ(d){this.a=d},
cWK:function cWK(d){this.a=d},
dFC(){return new B.KO(null)},
drj(d){return C.f.aQ(C.l.k(A.fS(d)),2,"0")+":"+C.f.aQ(C.l.k(A.fN(d)),2,"0")},
KO:function KO(d){this.a=d},
b9Z:function b9Z(){},
ahV:function ahV(d){this.a=d},
ahW:function ahW(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
ciQ:function ciQ(d){this.a=d},
ciP:function ciP(d){this.a=d},
ciM:function ciM(d,e){this.a=d
this.b=e},
ciO:function ciO(d){this.a=d},
ciN:function ciN(d,e){this.a=d
this.b=e},
aiD:function aiD(d){this.a=d},
aiE:function aiE(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cpa:function cpa(d,e){this.a=d
this.b=e},
cpb:function cpb(d){this.a=d},
afX:function afX(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
c0f:function c0f(d){this.a=d},
ah_:function ah_(d,e){this.c=d
this.a=e},
aky:function aky(d,e){this.c=d
this.a=e},
amk:function amk(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
am_:function am_(d,e,f){this.c=d
this.d=e
this.a=f},
aKr:function aKr(d,e){this.c=d
this.a=e},
ae_:function ae_(d){this.a=d},
ae0:function ae0(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bNS:function bNS(d){this.a=d},
bNR:function bNR(){},
bNQ:function bNQ(d,e){this.a=d
this.b=e},
aXo:function aXo(){},
aXK:function aXK(){},
aXQ:function aXQ(){},
WP:function WP(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ajC:function ajC(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.eo$=e
_.bH$=f
_.c=_.a=null},
cAP:function cAP(){},
cAO:function cAO(d,e){this.a=d
this.b=e},
cAQ:function cAQ(d){this.a=d},
Zg:function Zg(d){this.a=d},
aIU:function aIU(d){this.a=d},
aXU:function aXU(){},
anM:function anM(){},
ate:function ate(d,e,f){this.c=d
this.a=e
this.b=f},
dJ_(d,e){},
a7b:function a7b(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aNB:function aNB(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cio:function cio(d){this.a=d},
cin:function cin(d,e){this.a=d
this.b=e},
aXI:function aXI(){},
dIX(d,e){var x=null,w=d===D.asc?250:0
return new B.a7e(d,w,e,new A.kU(x,x,y.J),new B.yW(x,C.Cg,x,!1,!1,C.aW,C.jI,1),$.ab())},
a7e:function a7e(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.X$=0
_.a0$=i
_.aF$=_.b9$=0},
bnv:function bnv(d){this.a=d},
bnw:function bnw(d){this.a=d},
bnx:function bnx(d){this.a=d},
bny:function bny(d){this.a=d},
yW:function yW(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aCv:function aCv(d){this.a=d},
bGX:function bGX(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bGY:function bGY(){}},D,F,E,G,H,I,K,L,M,N
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[13],B)
D=c[282]
F=c[86]
E=c[288]
G=c[284]
H=c[285]
I=c[123]
K=c[236]
L=c[286]
M=c[283]
N=c[287]
B.azz.prototype={}
B.VM.prototype={}
B.KO.prototype={
bb(d,e){var x=y.E
return e.F(A.cF($.b8(),new B.b9Z(),y.D,x),x)===C.dv?D.ctm:D.ct7}}
B.ahV.prototype={
O(){return new B.ahW()}}
B.ahW.prototype={
ad(){var x=this
x.aq()
$.aC.b3$.push(x)
x.kA()
x.r=B.e0k(new B.ciQ(x))},
m(){var x,w,v=this
$.aC.iD(v)
x=v.w
if(x!=null)x.au(0)
x=v.r
if(x!=null){w=$.R().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yC(x)}v.a8()},
nr(d){if(d===C.eP)this.kA()},
E4(d){return this.bbE(d)},
kA(){return this.E4(!1)},
bbE(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$E4=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.H(y.N,y.Y)
o=u.e
o=J.ah(o==null?D.bBl:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cVy(),$async$E4)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.ciM(u,s))
if(!d||s==null){x=1
break}for(o=J.ah(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga6(t).b:null}if(q!=null){p=u.c.R(y.q).f
o=A.f(q,null,null,null,null,null,null,null)
p.a3(new A.bL(o,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$E4,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gE3(),n=q.d,m=n?1:0
if(n)n=D.bhu
else{n=y.p
x=A.a([D.cpP,C.jA,D.afN,C.ay],n)
w=p==null
if(w&&!q.f)x.push(M.aam)
else if(w)x.push(new B.aky(o,null))
else if(J.dN(p))x.push(D.bMX)
else{w=A.a([],n)
for(v=A.d2(p,0,y.Y),u=J.ah(v.a),t=v.b,v=new A.ba(u,t,A.v(v).i("ba<1>"));v.q();){s=v.c
s=s>=0?new A.T(t+s,u.gD(u)):A.ag(A.bI())
r=A.a([],n)
if(s.a>0)r.push(D.vz)
r.push(new B.aKr(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.afX(o,D.bha,m,new B.ciO(q),n,null)}}
B.aiD.prototype={
O(){return new B.aiE()}}
B.aiE.prototype={
ad(){this.aq()
$.aC.b3$.push(this)
this.kA()},
m(){$.aC.iD(this)
this.a8()},
nr(d){if(d===C.eP)this.kA()},
kA(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kA=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cVA(),$async$kA)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.cpa(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kA,w)},
RZ(){var x=0,w=A.n(y.H),v=this,u
var $async$RZ=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ad(u).ah("/cobrar",null,y.X),$async$RZ)
case 2:if(v.c!=null)v.kA()
return A.l(null,w)}})
return A.m($async$RZ,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gE3(),k=y.p,j=A.a([D.crY,C.V,new B.WP(290,!1,l,n),C.jA,G.Lz,C.ay],k),i=m==null
if(i&&!o.e)j.push(H.aaj)
else if(i)j.push(new B.aky(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bNp)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.K)(x),++u){t=x[u].a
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
t=p}C.e.n(i,A.a([D.vz,new B.amk(s,r,t,q>0,n,n)],k))}i.push(D.vz)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.amk("Cobrado hoje",k,n,!1,F.cUW(m.b),n))
i.push(D.vz)
C.e.n(j,i)}return new B.afX(l,D.bFA,0,new B.cpb(o),j,n)}}
B.afX.prototype={
t(d){var x=this,w=null,v=A.aN(d,C.aT,y.w).w
return A.cv(w,C.bt,A.bK(!0,A.Ce(A.dc(A.a([new A.M(C.iy,new A.d5(C.ba,w,w,A.iU(C.fB,!1,new B.c0f(d),"Voltar"),w),w),D.bNy,C.af,A.q5(!1,32,20,x.f,x.e,x.d),C.be,new A.M(C.bL,A.w(x.r,C.B,C.h,C.i),w)],y.p),w,new A.a0(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a4,!1),!0,w)}}
B.ah_.prototype={
t(d){var x=null
return A.f(this.c,x,x,x,x,C.K,x,x)}}
B.aky.prototype={
t(d){var x=null
return new A.M(C.r2,A.w(A.a([D.ccy,new A.ap(A.d_(C.u_,x,x,this.c,x,x),x)],y.p),C.t,C.h,C.i),x)}}
B.amk.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.f(x.c,w,w,w,w,C.a1,w,w)],v),t=x.d
if(t.length!==0)u.push(A.f(t,w,w,w,w,C.K,w,w))
v=A.a([A.V(A.w(u,C.F,C.h,C.i),1),C.ag],v)
u=x.e
if(u!=null){t=x.f?$.aJ:C.y
v.push(A.x(w,A.f(u,w,w,w,w,C.pT,w,w),C.n,t,w,w,w,w,w,C.e1,w,w,w))}u=x.r
if(u!=null)v.push(A.f(u,w,w,w,w,C.a1,w,w))
return new A.M(C.cf,A.G(v,C.t,C.h,C.i,0,w),w)}}
B.am_.prototype={
t(d){var x=null,w=this.d?$.aJ:C.y
return A.x(x,A.f(this.c,x,x,x,x,C.pT,x,x),C.n,w,x,x,x,x,x,C.e1,x,x,x)}}
B.aKr.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.c3[A.ds(l)-1])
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
if(k!=null)s=new A.T("Entrou \xe0s "+B.drj(k),!0)
else if(t!=null){k=new A.T("Chegou \xe0s "+B.drj(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bVs
else if(x)k=D.bUe
else k=m.f?D.bTK:D.bV0
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.x(C.E,j?D.aFB:A.w(A.a([A.f(""+A.aw(l),n,n,n,n,D.c6w,n,n),C.aB,A.f(C.aU[A.aj(l)-1].toUpperCase(),n,n,n,n,C.q_,n,n)],y.p),C.t,C.h,C.I),C.n,C.ah,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.f(m.b,n,n,n,n,C.a1,n,n)],x)
if(u.length!==0)w.push(new A.M(L.OP,A.f(u,n,n,n,n,C.K,n,n),n))
return new A.M(C.cG,A.G(A.a([k,C.ds,A.V(A.w(w,C.F,C.h,C.i),1),C.ag,new B.am_(o,q,n)],x),C.t,C.h,C.i,0,n),n)}}
B.ae_.prototype={
O(){return new B.ae0(new A.aa(Date.now(),0,!1),C.mj)}}
B.ae0.prototype={
ad(){var x=this
x.aq()
$.aC.b3$.push(x)
x.kA()
x.as=A.qw(C.ho,new B.bNS(x))},
m(){var x,w=this
$.aC.iD(w)
x=w.Q
if(x!=null)x.au(0)
x=w.as
if(x!=null)x.au(0)
w.a8()},
nr(d){var x
if(d===C.eP)this.kA()
else if(d===C.nC){x=this.Q
if(x!=null)x.au(0)}},
kA(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kA=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.au(0)
x=3
return A.d(A.aZT(),$async$kA)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bNQ(u,t))
s=t==null?null:t.b
if(s==null)s=C.kY
u.Q=A.de(s,u.gE3())
case 1:return A.l(v,w)}})
return A.m($async$kA,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gP().F($.b8(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.cc(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.k.ei(C.l.aO(x,1000)/1000)
u=C.k.aa(C.l.aO(x,1000)/C.l.aO(q.z.a,1000),0,1)
t=C.k.aa(A.aN(d,C.dG,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.G(A.a([new A.co(x,52,s,!1,!0,p),C.a7,A.V(A.w(A.a([A.f(w,1,C.O,p,p,C.bZ,p,p),D.clX],r),C.F,C.h,C.i),1)],r),C.t,C.h,C.i,0,p)
m=!m
if(m)x=A.bvq(C.u,A.kz("/q/"+n.a),C.z9,C.za,C.a4,"C\xf3digo QR da conta",t)
else x=q.x?A.zp(0,t,0,t):A.c7(A.w(A.a([C.aFM,C.ay,D.ck_,new A.ap(A.d_(C.u_,p,p,q.gE3(),p,p),p)],r),C.t,C.h,C.I),p,p)
x=A.a([s,C.be,A.c7(A.az(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.br,A.x(C.ba,A.bcx(C.E,A.x(p,p,C.n,C.o1,p,p,p,p,p,p,p,p,p),u),C.n,C.bd,p,p,p,4,p,p,p,p,p),C.N,A.G(A.a([A.V(A.f("Novo c\xf3digo em "+v+" s",p,p,p,p,D.ca1,p,p),1),D.cuG],r),C.t,C.h,C.i,0,p)],r))
return A.w(x,C.B,C.h,C.i)}}
B.aXo.prototype={}
B.aXK.prototype={}
B.aXQ.prototype={}
B.WP.prototype={
O(){return new B.ajC(B.dIX(D.asb,D.bui),null,null)}}
B.ajC.prototype={
gLN(){var x,w=this,v=w.e
if(v===$){x=A.ci(null,N.OB,null,null,w)
w.e!==$&&A.b_()
w.e=x
v=x}return v},
ad(){this.aq()
$.aC.b3$.push(this)},
bZ(){var x,w,v=this
v.dM()
x=v.c
x.toString
if(A.aN(x,null,y.w).w.ax)v.gLN().cR(0)
else{x=v.gLN()
w=x.r
if(!(w!=null&&w.a!=null))x.aFH(0,!0)}},
nr(d){if(this.f)return
if(d===C.eP)this.d.jx(0)
else if(d===C.nC)this.d.cR(0)},
m(){var x=this
$.aC.iD(x)
x.gLN().m()
x.d.m()
x.aTr()},
EE(d){return this.bdJ(d)},
bdJ(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$EE=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.e13(t)
if(p==null){s=u.c.R(y.q).f
s.Zt()
s.a3(D.c1J)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cR(0),$async$EE)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ad(r).ah(m,null,y.X),$async$EE)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jx(0),$async$EE)
case 5:case 1:return A.l(v,w)}})
return A.m($async$EE,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.Z(16),s=x.d,r=y.p,q=A.c7(A.az(A.bs(C.al,A.a([D.bSa,A.eU(x.gLN(),new B.cAO(x,u),w)],r),C.x,C.au,w),u,u),w,w),p=A.Z(999)
r=A.a([A.fK(t,A.az(A.bs(C.al,A.a([C.j8,new B.a7b(s,x.gbdI(),new B.cAP(),w),q,A.c_(16,A.c7(A.x(w,D.ckq,C.n,w,w,new A.Q(C.u,w,A.aY(C.bd,C.J,1),p,w,w,C.z),w,w,w,C.e1,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.df,w),v,w))],r)
if(x.a.d)r.push(new A.is(s,new B.cAQ(x),w,w,y.n))
return A.w(r,C.B,C.h,C.i)}}
B.Zg.prototype={
t(d){return D.aqI}}
B.aIU.prototype={
aY(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aE(),m=A.b9()
m.r=C.u.gu(0)
m.b=C.bM
m.c=4
m.d=C.jC
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cI(n,C.aO,o,o,A.a([],v))
u.ar(new A.eV(2,44))
u.ar(new A.cS(2,16))
u.B2(D.bLw,C.lx)
u.ar(new A.cS(44,2))
d.dG(u,m)
u=new A.cI(n,C.aO,o,o,A.a([],v))
t=x-44
u.ar(new A.eV(t,2))
s=x-16
u.ar(new A.cS(s,2))
r=x-2
u.B2(new A.J(r,16),C.lx)
u.ar(new A.cS(r,44))
d.dG(u,m)
u=new A.cI(n,C.aO,o,o,A.a([],v))
q=w-44
u.ar(new A.eV(r,q))
p=w-16
u.ar(new A.cS(r,p))
r=w-2
u.B2(new A.J(s,r),C.lx)
u.ar(new A.cS(t,r))
d.dG(u,m)
v=new A.cI(n,C.aO,o,o,A.a([],v))
v.ar(new A.eV(44,r))
v.ar(new A.cS(16,r))
v.B2(new A.J(2,p),C.lx)
v.ar(new A.cS(2,q))
d.dG(v,m)},
e2(d){return!1}}
B.aXU.prototype={}
B.anM.prototype={
m(){var x=this,w=x.bH$
if(w!=null)w.Y(0,x.gh7())
x.bH$=null
x.a8()},
bT(){this.cn()
this.cB()
this.h8()}}
B.ate.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a7b.prototype={
O(){return new B.aNB()}}
B.aNB.prototype={
bcw(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.is(x,new B.cio(this),null,null,y.n)},
ZD(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$ZD=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.fG(t,A.v(t).i("fG<1>")).ZS(s.d,!1,B.e0F())
x=2
return A.d(u.jx(0),$async$ZD)
case 2:return A.l(null,w)}})
return A.m($async$ZD,w)},
O8(){var x=0,w=A.n(y.H),v=this,u
var $async$O8=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.au(0)
x=2
return A.d(y.r.b(u)?u:A.e_(u,y.H),$async$O8)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cR(0),$async$O8)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$O8,w)},
ad(){var x,w=this
w.aq()
x=w.a.c
w.d!==$&&A.bF()
w.d=x
w.ZD()},
m(){this.a8()
this.O8()},
nr(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.yK}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jx(0)
break
case 2:w.cR(0)
break}}}
B.aXI.prototype={}
B.a7e.prototype={
boe(){var x=this
x.CW=$.Jm().gayC().ZS(new B.bnv(x),!1,new B.bnw(x))
x.cx=$.Jm().gaGl().hf(new B.bnx(x))
x.cy=$.Jm().gaHs().hf(new B.bny(x))},
bcR(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.au(0)
w=x.cx
if(w!=null)w.au(0)
w=x.cy
if(w!=null)w.au(0)
x.cy=x.cx=x.CW=null
w=x.a
x.su(0,w.bxs(!1,w.r===C.jI?C.jI:C.acT))
return!0},
jx(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jx=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.yV(C.yJ,A.yU(null,null,C.yJ.geE(0))))
if(s.a.e){x=1
break}r=C.Cg
q=new B.bGX(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.boe()
x=7
return A.d($.Jm().lz(0,q),$async$jx)
case 7:p=f
if(!s.db)s.su(0,s.a.bxO(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.u7){o=m
if(!s.db)s.su(0,s.a.bxQ(C.Cg,o,!0,!1,C.aW,C.jI,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jx,w)},
cR(d){var x=0,w=A.n(y.H),v=this
var $async$cR=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.bcR()?2:3
break
case 2:x=4
return A.d($.Jm().cR(0),$async$cR)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cR,w)},
uf(){var x=0,w=A.n(y.H),v,u=this,t
var $async$uf=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ag(A.yV(C.a31,A.yU(null,null,C.a31.geE(0))))
if(u.db)A.ag(A.yV(C.yJ,A.yU(null,null,C.yJ.geE(0))))
if(!t.e){x=1
break}if(t.r===C.jI){x=1
break}x=3
return A.d($.Jm().uf(),$async$uf)
case 3:case 1:return A.l(v,w)}})
return A.m($async$uf,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aK(0)
u.fN()
x=3
return A.d($.Jm().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.yW.prototype={
NK(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.yW(w,v,f,u,t,s,r,k==null?x.w:k)},
bxs(d,e){var x=null
return this.NK(x,x,x,x,d,x,e,x)},
bxO(d,e,f,g,h,i){return this.NK(d,e,null,f,g,h,i,null)},
bxQ(d,e,f,g,h,i,j){return this.NK(null,d,e,f,g,h,i,j)},
bxc(d){var x=null
return this.NK(x,x,x,x,x,x,x,d)},
bx6(d){var x=null
return this.NK(x,x,x,x,x,x,d,x)}}
B.aCv.prototype={
t(d){var x=null,w=A.a([D.bME],y.p)
w.push(A.f(C.kg.geE(0),x,x,x,x,C.abE,x,x))
return A.ix(A.c7(A.w(w,C.t,C.h,C.I),x,x),C.ap,!0)}}
B.bGX.prototype={
a0x(){var x,w,v=this,u=A.H(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("al<1,u>")
x=A.W(new A.al(x,new B.bGY(),w),w.i("aR.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["F<~>()","F<~>({announce:A})","F<~>(na)","Zg(L,u7,e?)","cr(L,yW,e?)","e(L,yW,e?)","~(O,ca)"])
B.cWL.prototype={
$1(d){return new I.GK(K.z6,d,this.a)},
$S:1454}
B.cWI.prototype={
$1(d){return this.a.$0()},
$S:157}
B.cWJ.prototype={
$1(d){return this.a.$0()},
$S:157}
B.cWK.prototype={
$1(d){return this.a.$0()},
$S:157}
B.b9Z.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:120}
B.ciQ.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.au(0)
x.w=A.de(C.ed,new B.ciP(x))},
$S:0}
B.ciP.prototype={
$0(){return this.a.E4(!0)},
$S:0}
B.ciM.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.ciO.prototype={
$1(d){var x=this.a
return x.p(new B.ciN(x,d))},
$S:10}
B.ciN.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.cpa.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.cpb.prototype={
$1(d){if(d===1)this.a.RZ()},
$S:10}
B.c0f.prototype={
$0(){return A.hW(this.a,!1)},
$S:0}
B.bNS.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bNR())},
$S:56}
B.bNR.prototype={
$0(){},
$S:0}
B.bNQ.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).dj(v)
u.z=v>3e7?x:C.mj}},
$S:0}
B.cAP.prototype={
$3(d,e,f){return D.cq3},
$S:z+3}
B.cAO.prototype={
$2(d,e){var x=null,w=this.a.gLN().x
w===$&&A.b()
return A.c_(x,A.x(x,x,C.n,C.o1,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:228}
B.cAQ.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jI)return C.aa
x=t===C.acU
t=x?C.dW:C.eT
w=A.Z(999)
v=x?"Ligada":"Desligada"
return new A.M(D.atC,A.bu(u,!0,u,A.fB(!1,u,!0,A.x(u,A.G(A.a([D.aBT,A.x(u,A.f(v,u,u,u,u,A.aK(u,u,x?C.dY:C.c9,u,u,u,u,u,u,u,u,12,u,u,C.D,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.n,u,u,new A.Q(t,u,u,w,u,u,C.z),u,u,u,C.e1,u,u,u)],y.p),C.t,C.h,C.i,0,u),C.n,u,C.j_,E.M5,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbJx(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.ac,u),u)},
$S:z+4}
B.cio.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.aqJ}x=e.c
if(x!=null){w=new B.aCv(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jA(new B.cin(this.a,e))},
$S:z+5}
B.cin.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.bcw(u,e)
v.a.toString
x=u.f
v=A.ao(1/0,e.a,e.b)
u=A.ao(1/0,e.c,e.d)
w=A.r3(A.Ht(A.rh(C.E,A.az($.Jm().ayH(),x.b,x.a),C.n,C.bk),new A.ai(v,u)),C.x,null)
return w},
$S:116}
B.bnv.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1455}
B.bnw.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.pl(d)},
$S:74}
B.bnx.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bx6(d))},
$S:1456}
B.bny.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bxc(d))},
$S:79}
B.bGY.prototype={
$1(d){return d.c},
$S:1457};(function aliases(){var x=B.anM.prototype
x.aTr=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.ahW.prototype,"gE3",0,0,null,["$1$announce","$0"],["E4","kA"],1,0,0)
w(B.aiE.prototype,"gE3","kA",0)
w(B.ae0.prototype,"gE3","kA",0)
v(B.ajC.prototype,"gbdI","EE",2)
u(B,"e0F","dJ_",6)
var t
w(t=B.a7e.prototype,"gbJx","uf",0)
w(t,"geO","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.O,[B.azz,B.VM,B.yW,B.bGX])
v(A.bz,[B.cWL,B.cWI,B.cWJ,B.cWK,B.b9Z,B.ciO,B.cpb,B.bNS,B.cAP,B.cAQ,B.cio,B.bnv,B.bnw,B.bnx,B.bny,B.bGY])
u(B.KO,A.eF)
v(A.I,[B.ahV,B.aiD,B.WP,B.a7b])
v(A.Y,[B.aXK,B.aXQ,B.aXU,B.aXI])
u(B.ahW,B.aXK)
v(A.bQ,[B.ciQ,B.ciP,B.ciM,B.ciN,B.cpa,B.c0f,B.bNR,B.bNQ])
u(B.aiE,B.aXQ)
v(A.E,[B.afX,B.ah_,B.aky,B.amk,B.am_,B.aKr,B.Zg,B.aCv])
u(B.ae_,A.dD)
u(B.aXo,A.dx)
u(B.ae0,B.aXo)
u(B.anM,B.aXU)
u(B.ajC,B.anM)
v(A.cs,[B.cAO,B.cin])
u(B.aIU,A.tE)
u(B.ate,A.fi)
u(B.aNB,B.aXI)
u(B.a7e,A.cP)
x(B.aXo,A.eD)
x(B.aXK,A.eD)
x(B.aXQ,A.eD)
x(B.aXU,A.eD)
w(B.anM,A.i9)
x(B.aXI,A.eD)})()
A.bB(b.typeUniverse,JSON.parse('{"ahV":{"I":[],"e":[],"h":[]},"aiD":{"I":[],"e":[],"h":[]},"ae_":{"I":[],"e":[],"h":[]},"KO":{"I":[],"e":[],"h":[]},"ahW":{"Y":["ahV"],"eD":[]},"aiE":{"Y":["aiD"],"eD":[]},"afX":{"E":[],"e":[],"h":[]},"ah_":{"E":[],"e":[],"h":[]},"aky":{"E":[],"e":[],"h":[]},"amk":{"E":[],"e":[],"h":[]},"am_":{"E":[],"e":[],"h":[]},"aKr":{"E":[],"e":[],"h":[]},"ae0":{"Y":["ae_"],"eD":[]},"WP":{"I":[],"e":[],"h":[]},"Zg":{"E":[],"e":[],"h":[]},"ajC":{"Y":["WP"],"eD":[]},"aIU":{"aZ":[]},"a7b":{"I":[],"e":[],"h":[]},"aNB":{"Y":["a7b"],"eD":[]},"a7e":{"cP":["yW"],"aZ":[]},"aCv":{"E":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cH"),r:x("F<~>"),k:x("r<l2>"),x:x("r<eb>"),G:x("r<VM>"),v:x("r<fR>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(u,c,c?,u?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a3<@,@>"),w:x("dJ"),Y:x("VM"),N:x("c"),n:x("is<yW>"),J:x("kU<na>"),q:x("dm"),z:x("@"),t:x("t<VM>?"),g:x("t<@>?"),X:x("O?"),u:x("azz?"),E:x("t8?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.afN=new A.mx("D\xe1 entrada em",null)
D.c93=new A.P(!0,C.u,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfs=new A.D("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c93,C.a5,null,null,null,null,null,null)
D.bN2=new A.M(C.jf,D.cfs,null)
D.ald=new A.ei(C.E,null,null,D.bN2,null)
D.aqI=new A.mA(C.c9,!0,D.ald,null)
D.aqJ=new A.mA(C.ap,!0,null,null)
D.asb=new B.ate(0,0,"noDuplicates")
D.asc=new B.ate(1,1,"normal")
D.vz=new A.kd(0.5,0.5,null,null,C.bd,null)
D.atC=new A.a0(0,14,0,0)
D.cli=new A.D("Lanterna",null,C.bX,null,null,null,null,null,null,null)
D.aBT=new A.bv(1,C.ak,D.cli,null)
D.aFB=new A.b0(C.ld,22,C.y,null,null,null)
D.aKq=new A.eb("O meu QR",0,!1,!1)
D.RA=new A.eb("Scannear",0,!1,!1)
D.bha=x([D.aKq,D.RA],y.x)
D.crX=new B.ah_("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bSM=new B.WP(420,!0,null,null)
D.bhu=x([D.crX,C.V,D.bSM],y.p)
D.bui=x([C.uw],y.k)
D.cvs=x([],y.k)
D.bBl=x([],y.G)
D.aKr=new A.eb("Cobrar",0,!1,!1)
D.bFA=x([D.RA,D.aKr],y.x)
D.bLw=new A.J(16,2)
D.aEj=new A.b3(57911,"MaterialIcons",null,!1)
D.aEK=new A.b0(D.aEj,null,C.u,null,null,null)
D.bME=new A.M(C.OM,D.aEK,null)
D.chM=new A.D("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bX,null,null,null,null,null,null,null)
D.bMX=new A.M(C.r2,D.chM,null)
D.cme=new A.D("Sem marca\xe7\xf5es para hoje.",null,C.bX,null,null,null,null,null,null,null)
D.bNp=new A.M(C.cG,D.cme,null)
D.cfA=new A.D("Entrada",null,C.hP,null,null,null,null,null,null,null)
D.bNy=new A.M(E.Ph,D.cfA,null)
D.cqV=new B.aIU(null)
D.arJ=new A.tD(D.cqV,null,C.aW,null,null)
D.bSa=new A.ep(0,0,0,0,null,null,D.arJ,null)
D.bTK=new A.T("Bilhete",!1)
D.bUe=new A.T("Organizas",!1)
D.bV0=new A.T("Por entrar",!1)
D.bVs=new A.T("Sem bilhete pago",!1)
D.cdI=new A.D("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c1J=new A.bL(D.cdI,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.x,null)
D.c6w=new A.P(!0,C.y,null,null,null,null,20,C.D,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ca1=new A.P(!0,C.a_,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.cy,null,null)
D.ccy=new A.D("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bX,C.a5,null,null,null,null,null,null)
D.ck_=new A.D("Sem liga\xe7\xe3o",null,C.K,null,null,null,null,null,null,null)
D.ckq=new A.D("\xc0 procura de um QR\u2026",null,C.ik,null,null,null,null,null,null,null)
D.clX=new A.D("Um QR para todos os eventos",null,C.K,null,null,null,null,null,null,null)
D.cpP=new B.ae_(null)
D.cq3=new B.Zg(null)
D.crY=new B.ah_("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.ct7=new B.ahV(null)
D.ctm=new B.aiD(null)
D.cuG=new B.am_("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["UQcFURWiPoj+ED6wcibEBqU2RaY="]=a.current})($__dart_deferred_initializers__);