((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,B={
dQ6(d){var x,w,v=A.aU("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fv(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aNy(w,x)},
cLY(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cLY=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i0("partner_today",y.z),$async$cLY)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.aj(o==null?C.ai:o)
while(o.q()){q=o.gD(o)
if(p.b(q)){n=J.i(q,"event")
n=A.p(n==null?"Evento":n)
m=A.y(J.i(q,"booking_number"))
l=A.ay(J.i(q,"people"))
l=l==null?null:C.l.G(l)
k=A.ay(J.i(q,"arrived"))
k=k==null?null:C.l.G(k)
if(k==null)k=0
J.bf(r,new A.aO_([k,n,m,l]))}}p=A.ay(J.i(s,"charged_cents"))
p=p==null?null:C.l.G(p)
if(p==null)p=0
o=A.ay(J.i(s,"charged_count"))
o=o==null?null:C.l.G(o)
if(o==null)o=0
v=new B.awp(r,p,o)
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
return A.m($async$cLY,w)},
awp:function awp(d,e,f){this.a=d
this.b=e
this.c=f},
dxM(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
g=A.p(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cO(A.p(x==null?"":x))
w=A.y(j.h(d,"location"))
v=J.o(j.h(d,"role"),"organizer")
u=J.o(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.y(J.i(i,"status")):k
if(s){s=A.ay(J.i(i,"quantity"))
s=s==null?k:C.l.G(s)
if(s==null)s=1}else s=1
q=A.ay(j.h(d,"table"))
q=q==null?k:C.l.G(q)
p=j.h(d,"checked_in_at")
p=A.cO(A.p(p==null?"":p))
p=p==null?k:p.cY()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.aj(j==null?C.ai:j)
while(j.q()){n=j.gD(j)
if(t.b(n)&&A.cO(A.p(J.i(n,"at")))!=null){m=J.a6(n)
l=m.h(n,"partner")
l=A.p(l==null?"Parceiro":l)
o.push(new A.aNl(A.da(A.p(m.h(n,"at"))).cY(),l))}}return new B.Uo(h,g,x,w,v,u,r,s,q,p,o)},
cLW(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cLW=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i0("my_entries",y.z),$async$cLW)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.aj(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bf(r,B.dxM(q))}v=r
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
return A.m($async$cLW,w)},
dPo(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbt().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cN8(w)
u=u.ch
u===$&&A.b()
return u.My(0,"entries-"+w,C.yw).Os(new B.cN5(d),C.H6,x.$1("user_id"),v,"event_checkins").Os(new B.cN6(d),C.H6,x.$1("user_id"),v,"booking_arrivals").Os(new B.cN7(d),C.H7,x.$1("buyer_id"),v,"event_tickets").Qf(0)},
Uo:function Uo(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cN8:function cN8(d){this.a=d},
cN5:function cN5(d){this.a=d},
cN6:function cN6(d){this.a=d},
cN7:function cN7(d){this.a=d},
duk(){return new B.JC(null)},
dgu(d){return C.f.aP(C.j.k(A.hq(d)),2,"0")+":"+C.f.aP(C.j.k(A.hc(d)),2,"0")},
JC:function JC(d){this.a=d},
b6_:function b6_(){},
afu:function afu(d){this.a=d},
afv:function afv(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
cc1:function cc1(d){this.a=d},
cc0:function cc0(d){this.a=d},
cbY:function cbY(d,e){this.a=d
this.b=e},
cc_:function cc_(d){this.a=d},
cbZ:function cbZ(d,e){this.a=d
this.b=e},
aga:function aga(d){this.a=d},
agb:function agb(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
ci7:function ci7(d,e){this.a=d
this.b=e},
ci8:function ci8(d){this.a=d},
adK:function adK(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bVQ:function bVQ(d){this.a=d},
aeF:function aeF(d,e){this.c=d
this.a=e},
ahY:function ahY(d,e){this.c=d
this.a=e},
ajE:function ajE(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ajm:function ajm(d,e,f){this.c=d
this.d=e
this.a=f},
aH9:function aH9(d,e){this.c=d
this.a=e},
abZ:function abZ(d){this.a=d},
ac_:function ac_(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bID:function bID(d){this.a=d},
bIC:function bIC(){},
bIB:function bIB(d,e){this.a=d
this.b=e},
aTI:function aTI(){},
aU3:function aU3(){},
aU8:function aU8(){},
Vn:function Vn(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ah2:function ah2(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.ea$=e
_.bF$=f
_.c=_.a=null},
cso:function cso(){},
csn:function csn(d,e){this.a=d
this.b=e},
csp:function csp(d){this.a=d},
XJ:function XJ(d){this.a=d},
aFC:function aFC(d){this.a=d},
aUc:function aUc(){},
al_:function al_(){},
aqe:function aqe(d,e,f){this.c=d
this.a=e
this.b=f},
dxC(d,e){},
a5f:function a5f(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aK9:function aK9(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cbA:function cbA(d){this.a=d},
cbz:function cbz(d,e){this.a=d
this.b=e},
aU1:function aU1(){},
dxz(d,e){var x=null,w=d===D.aqM?250:0
return new B.a5i(d,w,e,new A.lq(x,x,y.J),new B.xW(x,C.Bt,x,!1,!1,C.aW,C.jw,1),$.ab())},
a5i:function a5i(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.X$=0
_.Z$=i
_.aE$=_.b7$=0},
biY:function biY(d){this.a=d},
biZ:function biZ(d){this.a=d},
bj_:function bj_(d){this.a=d},
bj0:function bj0(d){this.a=d},
xW:function xW(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
azl:function azl(d){this.a=d},
bCq:function bCq(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bCr:function bCr(){}},D,G,E,H,I,K,L,M,N
J=c[1]
A=c[0]
C=c[2]
F=c[264]
B=a.updateHolder(c[13],B)
D=c[261]
G=c[82]
E=c[267]
H=c[263]
I=c[118]
K=c[217]
L=c[265]
M=c[262]
N=c[266]
B.awp.prototype={}
B.Uo.prototype={}
B.JC.prototype={
ba(d,e){var x=y.E
return e.F(A.cN($.be(),new B.b6_(),y.D,x),x)===C.dy?D.cpP:D.cpA}}
B.afu.prototype={
R(){return new B.afv()}}
B.afv.prototype={
ag(){var x=this
x.av()
$.az.b_$.push(x)
x.kk()
x.r=B.dPo(new B.cc1(x))},
m(){var x,w,v=this
$.az.iw(v)
x=v.w
if(x!=null)x.aL(0)
x=v.r
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yg(x)}v.a9()},
ne(d){if(d===C.ew)this.kk()},
Dt(d){return this.b8f(d)},
kk(){return this.Dt(!1)},
b8f(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$Dt=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.F(y.N,y.Y)
o=u.e
o=J.aj(o==null?D.bzv:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cLW(),$async$Dt)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.cbY(u,s))
if(!d||s==null){x=1
break}for(o=J.aj(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga6(t).b:null}if(q!=null){p=u.c.O(y.q).f
o=A.h(q,null,null,null,null,null,null,null)
p.a3(new A.bK(o,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$Dt,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gDs(),n=q.d,m=n?1:0
if(n)n=D.bfP
else{n=y.p
x=A.a([D.cmG,C.jl,D.aev,C.aB],n)
w=p==null
if(w&&!q.f)x.push(M.a96)
else if(w)x.push(new B.ahY(o,null))
else if(J.dx(p))x.push(D.bL1)
else{w=A.a([],n)
for(v=A.cZ(p,0,y.Y),u=J.aj(v.a),t=v.b,v=new A.bc(u,t,A.u(v).i("bc<1>"));v.q();){s=v.c
s=s>=0?new A.T(t+s,u.gD(u)):A.ah(A.bF())
r=A.a([],n)
if(s.a>0)r.push(D.uU)
r.push(new B.aH9(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.adK(o,D.bxw,m,new B.cc_(q),n,null)}}
B.aga.prototype={
R(){return new B.agb()}}
B.agb.prototype={
ag(){this.av()
$.az.b_$.push(this)
this.kk()},
m(){$.az.iw(this)
this.a9()},
ne(d){if(d===C.ew)this.kk()},
kk(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cLY(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.ci7(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
R_(){var x=0,w=A.n(y.H),v=this,u
var $async$R_=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ac(u).ad("/cobrar",null,y.X),$async$R_)
case 2:if(v.c!=null)v.kk()
return A.l(null,w)}})
return A.m($async$R_,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gDs(),k=y.p,j=A.a([D.cou,C.V,new B.Vn(290,!1,l,n),C.jl,D.aet,C.aB],k),i=m==null
if(i&&!o.e)j.push(H.a93)
else if(i)j.push(new B.ahY(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bLt)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u].a
s=t[1]
r=A.a([],v)
q=t[2]
if(q!=null)r.push(q)
q=t[3]
if(q!=null)r.push(q===1?"1 pessoa":A.p(q)+" pessoas")
r=C.e.a0(r,", ")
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
t=p}C.e.n(i,A.a([D.uU,new B.ajE(s,r,t,q>0,n,n)],k))}i.push(D.uU)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.ajE("Cobrado hoje",k,n,!1,G.cLj(m.b),n))
i.push(D.uU)
C.e.n(j,i)}return new B.adK(l,D.by6,0,new B.ci8(o),j,n)}}
B.adK.prototype={
t(d){var x=this,w=null,v=A.aP(d,C.b2,y.w).w
return A.cT(w,C.bv,A.bG(!0,A.FU(A.db(A.a([new A.N(C.ik,new A.dn(C.bj,w,w,A.kb(C.fn,!1,new B.bVQ(d),"Voltar"),w),w),D.bLC,C.ac,A.EI(!1,x.f,x.e,x.d),C.bn,new A.N(C.bx,A.w(x.r,C.E,C.h,C.k),w)],y.p),w,new A.X(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.Z,!1),!0,w)}}
B.aeF.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.K,x,x)}}
B.ahY.prototype={
t(d){var x=null
return new A.N(C.qq,A.w(A.a([D.c9R,new A.ao(A.cU(C.tl,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.k),x)}}
B.ajE.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.h(x.c,w,w,w,w,C.a3,w,w)],v),t=x.d
if(t.length!==0)u.push(A.h(t,w,w,w,w,C.K,w,w))
v=A.a([A.Y(A.w(u,C.G,C.h,C.k),1),C.ag],v)
u=x.e
if(u!=null){t=x.f?$.aB:C.y
v.push(A.x(w,A.h(u,w,w,w,w,C.zk,w,w),C.q,t,w,w,w,w,w,C.dR,w,w,w))}u=x.r
if(u!=null)v.push(A.h(u,w,w,w,w,C.a3,w,w))
return new A.N(C.cd,A.G(v,C.u,C.h,C.k,0,w),w)}}
B.ajm.prototype={
t(d){var x=null,w=this.d?$.aB:C.y
return A.x(x,A.h(this.c,x,x,x,x,C.zk,x,x),C.q,w,x,x,x,x,x,C.dR,x,x,x)}}
B.aH9.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.cl[A.e2(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.p(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.a0(k,", ")
k=m.z
t=k.length===0?n:C.e.ga6(k)
k=m.y
if(k!=null)s=new A.T("Entrou \xe0s "+B.dgu(k),!0)
else if(t!=null){k=new A.T("Chegou \xe0s "+B.dgu(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bTm
else if(x)k=D.bS9
else k=m.f?D.bRD:D.bSV
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.x(C.H,j?D.aEa:A.w(A.a([A.h(""+A.av(l),n,n,n,n,D.c3X,n,n),C.aJ,A.h(C.b7[A.ap(l)-1].toUpperCase(),n,n,n,n,F.ti,n,n)],y.p),C.u,C.h,C.I),C.q,C.am,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.h(m.b,n,n,n,n,C.a3,n,n)],x)
if(u.length!==0)w.push(new A.N(L.Ny,A.h(u,n,n,n,n,C.K,n,n),n))
return new A.N(C.eD,A.G(A.a([k,C.de,A.Y(A.w(w,C.G,C.h,C.k),1),C.ag,new B.ajm(o,q,n)],x),C.u,C.h,C.k,0,n),n)}}
B.abZ.prototype={
R(){return new B.ac_(new A.aa(Date.now(),0,!1),C.lX)}}
B.ac_.prototype={
ag(){var x=this
x.av()
$.az.b_$.push(x)
x.kk()
x.as=A.ru(C.hJ,new B.bID(x))},
m(){var x,w=this
$.az.iw(w)
x=w.Q
if(x!=null)x.aL(0)
x=w.as
if(x!=null)x.aL(0)
w.a9()},
ne(d){var x
if(d===C.ew)this.kk()
else if(d===C.nc){x=this.Q
if(x!=null)x.aL(0)}},
kk(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aL(0)
x=3
return A.d(A.aW8(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bIB(u,t))
s=t==null?null:t.b
if(s==null)s=C.kJ
u.Q=A.df(s,u.gDs())
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gP().F($.be(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.c3(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.l.eC(C.j.aM(x,1000)/1000)
u=C.l.ah(C.j.aM(x,1000)/C.j.aM(q.z.a,1000),0,1)
t=C.l.ah(A.aP(d,C.dk,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.G(A.a([new A.cd(x,52,s,!1,!0,p),C.af,A.Y(A.w(A.a([A.h(w,1,C.Q,p,p,C.c6,p,p),D.ciS],r),C.G,C.h,C.k),1)],r),C.u,C.h,C.k,0,p)
m=!m
if(m)x=A.axz(C.t,A.jV("/q/"+n.a),C.ym,C.yn,C.Z,"C\xf3digo QR da conta",t)
else x=q.x?A.By(0,t,0,t):A.ca(A.w(A.a([C.aEm,C.aB,D.ch_,new A.ao(A.cU(C.tl,p,p,q.gDs(),p,p),p)],r),C.u,C.h,C.I),p,p)
x=A.a([s,C.bn,A.ca(A.aD(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.by,A.x(C.bj,A.arY(C.H,A.x(p,p,C.q,C.ur,p,p,p,p,p,p,p,p,p),p,u),C.q,C.be,p,p,p,4,p,p,p,p,p),C.M,A.G(A.a([A.Y(A.h("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c7k,p,p),1),D.cr7],r),C.u,C.h,C.k,0,p)],r))
return A.w(x,C.E,C.h,C.k)}}
B.aTI.prototype={}
B.aU3.prototype={}
B.aU8.prototype={}
B.Vn.prototype={
R(){return new B.ah2(B.dxz(D.aqL,D.bsC),null,null)}}
B.ah2.prototype={
gKW(){var x,w=this,v=w.e
if(v===$){x=A.cs(null,N.Nk,null,null,w)
w.e!==$&&A.aZ()
w.e=x
v=x}return v},
ag(){this.av()
$.az.b_$.push(this)},
bZ(){var x,w,v=this
v.dK()
x=v.c
x.toString
if(A.aP(x,null,y.w).w.ax)v.gKW().cZ(0)
else{x=v.gKW()
w=x.r
if(!(w!=null&&w.a!=null))x.aDm(0,!0)}},
ne(d){if(this.f)return
if(d===C.ew)this.d.jC(0)
else if(d===C.nc)this.d.cZ(0)},
m(){var x=this
$.az.iw(x)
x.gKW().m()
x.d.m()
x.aQC()},
E1(d){return this.bac(d)},
bac(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$E1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dQ6(t)
if(p==null){s=u.c.O(y.q).f
s.Yo()
s.a3(D.c_p)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cZ(0),$async$E1)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ac(r).ad(m,null,y.X),$async$E1)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jC(0),$async$E1)
case 5:case 1:return A.l(v,w)}})
return A.m($async$E1,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a5(16),s=x.d,r=y.p,q=A.ca(A.aD(A.bH(C.at,A.a([D.bQ9,A.eX(x.gKW(),new B.csn(x,u),w)],r),C.x,C.ay,w),u,u),w,w),p=A.a5(999)
r=A.a([A.ij(t,A.aD(A.bH(C.at,A.a([C.hb,new B.a5f(s,x.gbab(),new B.cso(),w),q,A.cb(16,A.ca(A.x(w,D.chm,C.q,w,w,new A.S(C.t,w,A.b_(C.be,1),p,w,w,C.z),w,w,w,C.dR,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.dE,w),v,w))],r)
if(x.a.d)r.push(new A.jx(s,new B.csp(x),w,w,y.n))
return A.w(r,C.E,C.h,C.k)}}
B.XJ.prototype={
t(d){return D.app}}
B.aFC.prototype={
aZ(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aC(),m=A.b9()
m.r=C.t.gv(0)
m.b=C.bL
m.c=4
m.d=C.jp
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cH(n,C.aO,o,o,A.a([],v))
u.ao(new A.f8(2,44))
u.ao(new A.cW(2,16))
u.Av(D.bJB,C.l8)
u.ao(new A.cW(44,2))
d.dF(u,m)
u=new A.cH(n,C.aO,o,o,A.a([],v))
t=x-44
u.ao(new A.f8(t,2))
s=x-16
u.ao(new A.cW(s,2))
r=x-2
u.Av(new A.L(r,16),C.l8)
u.ao(new A.cW(r,44))
d.dF(u,m)
u=new A.cH(n,C.aO,o,o,A.a([],v))
q=w-44
u.ao(new A.f8(r,q))
p=w-16
u.ao(new A.cW(r,p))
r=w-2
u.Av(new A.L(s,r),C.l8)
u.ao(new A.cW(t,r))
d.dF(u,m)
v=new A.cH(n,C.aO,o,o,A.a([],v))
v.ao(new A.f8(44,r))
v.ao(new A.cW(16,r))
v.Av(new A.L(2,p),C.l8)
v.ao(new A.cW(2,q))
d.dF(v,m)},
e2(d){return!1}}
B.aUc.prototype={}
B.al_.prototype={
m(){var x=this,w=x.bF$
if(w!=null)w.a1(0,x.gh4())
x.bF$=null
x.a9()},
bS(){this.cu()
this.cR()
this.h5()}}
B.aqe.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a5f.prototype={
R(){return new B.aK9()}}
B.aK9.prototype={
b93(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.jx(x,new B.cbA(this),null,null,y.n)},
Yy(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$Yy=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hh(t,A.u(t).i("hh<1>")).YM(s.d,!1,B.dPJ())
x=2
return A.d(u.jC(0),$async$Yy)
case 2:return A.l(null,w)}})
return A.m($async$Yy,w)},
Nb(){var x=0,w=A.n(y.H),v=this,u
var $async$Nb=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aL(0)
x=2
return A.d(y.r.b(u)?u:A.e6(u,y.H),$async$Nb)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cZ(0),$async$Nb)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$Nb,w)},
ag(){var x,w=this
w.av()
x=w.a.c
w.d!==$&&A.bC()
w.d=x
w.Yy()},
m(){this.a9()
this.Nb()},
ne(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.xW}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jC(0)
break
case 2:w.cZ(0)
break}}}
B.aU1.prototype={}
B.a5i.prototype={
bjU(){var x=this
x.CW=$.Ia().gawq().YM(new B.biY(x),!1,new B.biZ(x))
x.cx=$.Ia().gaDW().le(new B.bj_(x))
x.cy=$.Ia().gaF0().le(new B.bj0(x))},
b9o(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aL(0)
w=x.cx
if(w!=null)w.aL(0)
w=x.cy
if(w!=null)w.aL(0)
x.cy=x.cx=x.CW=null
w=x.a
x.sv(0,w.bsN(!1,w.r===C.jw?C.jw:C.abJ))
return!0},
jC(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jC=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.xV(C.xV,A.xU(null,null,C.xV.geX(0))))
if(s.a.e){x=1
break}r=C.Bt
q=new B.bCq(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bjU()
x=7
return A.d($.Ia().ln(0,q),$async$jC)
case 7:p=f
if(!s.db)s.sv(0,s.a.bt8(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tC){o=m
if(!s.db)s.sv(0,s.a.bta(C.Bt,o,!0,!1,C.aW,C.jw,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jC,w)},
cZ(d){var x=0,w=A.n(y.H),v=this
var $async$cZ=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b9o()?2:3
break
case 2:x=4
return A.d($.Ia().cZ(0),$async$cZ)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cZ,w)},
tM(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tM=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ah(A.xV(C.a1H,A.xU(null,null,C.a1H.geX(0))))
if(u.db)A.ah(A.xV(C.xV,A.xU(null,null,C.xV.geX(0))))
if(!t.e){x=1
break}if(t.r===C.jw){x=1
break}x=3
return A.d($.Ia().tM(),$async$tM)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tM,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.hg()
x=3
return A.d($.Ia().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.xW.prototype={
MO(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.xW(w,v,f,u,t,s,r,k==null?x.w:k)},
bsN(d,e){var x=null
return this.MO(x,x,x,x,d,x,e,x)},
bt8(d,e,f,g,h,i){return this.MO(d,e,null,f,g,h,i,null)},
bta(d,e,f,g,h,i,j){return this.MO(null,d,e,f,g,h,i,j)},
bsx(d){var x=null
return this.MO(x,x,x,x,x,x,x,d)},
bsr(d){var x=null
return this.MO(x,x,x,x,x,x,d,x)}}
B.azl.prototype={
t(d){var x=null,w=A.a([D.bKN],y.p)
w.push(A.h(C.k7.geX(0),x,x,x,x,C.aaq,x,x))
return A.kn(A.ca(A.w(w,C.u,C.h,C.I),x,x),C.ao,!0)}}
B.bCq.prototype={
a_n(){var x,w,v=this,u=A.F(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("am<1,v>")
x=A.V(new A.am(x,new B.bCr(),w),w.i("aV.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:B})","E<~>(mG)","XJ(M,tC,e?)","co(M,xW,e?)","e(M,xW,e?)","~(P,cj)"])
B.cN8.prototype={
$1(d){return new I.FE(K.yh,d,this.a)},
$S:1407}
B.cN5.prototype={
$1(d){return this.a.$0()},
$S:138}
B.cN6.prototype={
$1(d){return this.a.$0()},
$S:138}
B.cN7.prototype={
$1(d){return this.a.$0()},
$S:138}
B.b6_.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:141}
B.cc1.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aL(0)
x.w=A.df(C.ec,new B.cc0(x))},
$S:0}
B.cc0.prototype={
$0(){return this.a.Dt(!0)},
$S:0}
B.cbY.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.cc_.prototype={
$1(d){var x=this.a
return x.p(new B.cbZ(x,d))},
$S:11}
B.cbZ.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.ci7.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.ci8.prototype={
$1(d){if(d===1)this.a.R_()},
$S:11}
B.bVQ.prototype={
$0(){return A.i2(this.a,!1)},
$S:0}
B.bID.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bIC())},
$S:64}
B.bIC.prototype={
$0(){},
$S:0}
B.bIB.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).dL(v)
u.z=v>3e7?x:C.lX}},
$S:0}
B.cso.prototype={
$3(d,e,f){return D.cmS},
$S:z+3}
B.csn.prototype={
$2(d,e){var x=null,w=this.a.gKW().x
w===$&&A.b()
return A.cb(x,A.x(x,x,C.q,C.ur,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:221}
B.csp.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jw)return C.a7
x=t===C.abK
t=x?C.dB:C.ez
w=A.a5(999)
v=x?"Ligada":"Desligada"
return new A.N(D.asb,A.br(u,!0,u,A.fx(!1,u,!0,A.x(u,A.G(A.a([D.aAt,A.x(u,A.h(v,u,u,u,u,A.aL(u,u,x?C.dO:C.c8,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.q,u,u,new A.S(t,u,u,w,u,u,C.z),u,u,u,C.dR,u,u,u)],y.p),C.u,C.h,C.k,0,u),C.q,u,C.kx,E.KS,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbEE(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.ab,u),u)},
$S:z+4}
B.cbA.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.apq}x=e.c
if(x!=null){w=new B.azl(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jJ(new B.cbz(this.a,e))},
$S:z+5}
B.cbz.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b93(u,e)
v.a.toString
x=u.f
v=A.ai(1/0,e.a,e.b)
u=A.ai(1/0,e.c,e.d)
w=A.qu(A.Go(A.tc(C.H,A.aD($.Ia().awv(),x.b,x.a),C.q,C.bk),new A.ag(v,u)),C.x,null)
return w},
$S:98}
B.biY.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1408}
B.biZ.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xk(d)},
$S:75}
B.bj_.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bsr(d))},
$S:1409}
B.bj0.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bsx(d))},
$S:74}
B.bCr.prototype={
$1(d){return d.c},
$S:1410};(function aliases(){var x=B.al_.prototype
x.aQC=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.afv.prototype,"gDs",0,0,null,["$1$announce","$0"],["Dt","kk"],1,0,0)
w(B.agb.prototype,"gDs","kk",0)
w(B.ac_.prototype,"gDs","kk",0)
v(B.ah2.prototype,"gbab","E1",2)
u(B,"dPJ","dxC",6)
var t
w(t=B.a5i.prototype,"gbEE","tM",0)
w(t,"geH","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.P,[B.awp,B.Uo,B.xW,B.bCq])
v(A.bE,[B.cN8,B.cN5,B.cN6,B.cN7,B.b6_,B.cc_,B.ci8,B.bID,B.cso,B.csp,B.cbA,B.biY,B.biZ,B.bj_,B.bj0,B.bCr])
u(B.JC,A.eT)
v(A.J,[B.afu,B.aga,B.Vn,B.a5f])
v(A.a2,[B.aU3,B.aU8,B.aUc,B.aU1])
u(B.afv,B.aU3)
v(A.bY,[B.cc1,B.cc0,B.cbY,B.cbZ,B.ci7,B.bVQ,B.bIC,B.bIB])
u(B.agb,B.aU8)
v(A.H,[B.adK,B.aeF,B.ahY,B.ajE,B.ajm,B.aH9,B.XJ,B.azl])
u(B.abZ,A.dJ)
u(B.aTI,A.dE)
u(B.ac_,B.aTI)
u(B.al_,B.aUc)
u(B.ah2,B.al_)
v(A.cS,[B.csn,B.cbz])
u(B.aFC,A.v_)
u(B.aqe,A.ft)
u(B.aK9,B.aU1)
u(B.a5i,A.d4)
x(B.aTI,A.ew)
x(B.aU3,A.ew)
x(B.aU8,A.ew)
x(B.aUc,A.ew)
w(B.al_,A.i0)
x(B.aU1,A.ew)})()
A.bI(b.typeUniverse,JSON.parse('{"afu":{"J":[],"e":[],"f":[]},"aga":{"J":[],"e":[],"f":[]},"abZ":{"J":[],"e":[],"f":[]},"JC":{"J":[],"e":[],"f":[]},"afv":{"a2":["afu"],"ew":[]},"agb":{"a2":["aga"],"ew":[]},"adK":{"H":[],"e":[],"f":[]},"aeF":{"H":[],"e":[],"f":[]},"ahY":{"H":[],"e":[],"f":[]},"ajE":{"H":[],"e":[],"f":[]},"ajm":{"H":[],"e":[],"f":[]},"aH9":{"H":[],"e":[],"f":[]},"ac_":{"a2":["abZ"],"ew":[]},"Vn":{"J":[],"e":[],"f":[]},"XJ":{"H":[],"e":[],"f":[]},"ah2":{"a2":["Vn"],"ew":[]},"aFC":{"aY":[]},"a5f":{"J":[],"e":[],"f":[]},"aK9":{"a2":["a5f"],"ew":[]},"a5i":{"d4":["xW"],"aY":[]},"azl":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.D
return{D:x("cJ"),r:x("E<~>"),k:x("r<kK>"),x:x("r<fy>"),G:x("r<Uo>"),v:x("r<h_>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(v,c,c?,v?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dL"),Y:x("Uo"),N:x("c"),n:x("jx<xW>"),J:x("lq<mG>"),q:x("dl"),z:x("@"),t:x("t<Uo>?"),g:x("t<@>?"),X:x("P?"),u:x("awp?"),E:x("u8?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aet=new A.qq("Hoje",22,null)
D.aev=new A.qq("D\xe1 entrada em",22,null)
D.c6m=new A.O(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ccB=new A.C("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c6m,C.a5,null,null,null,null,null,null)
D.bL7=new A.N(C.im,D.ccB,null)
D.ajC=new A.eC(C.H,null,null,D.bL7,null)
D.app=new A.mL(C.c8,!0,D.ajC,null)
D.apq=new A.mL(C.ao,!0,null,null)
D.aqL=new B.aqe(0,0,"noDuplicates")
D.aqM=new B.aqe(1,1,"normal")
D.uU=new A.k_(0.5,0.5,null,null,C.be,null)
D.asb=new A.X(0,14,0,0)
D.cie=new A.C("Lanterna",null,C.bX,null,null,null,null,null,null,null)
D.aAt=new A.bu(1,C.aj,D.cie,null)
D.aEa=new A.b0(C.k_,22,C.y,null,null,null)
D.cot=new B.aeF("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bQM=new B.Vn(420,!0,null,null)
D.bfP=x([D.cot,C.V,D.bQM],y.p)
D.bsC=x([C.tS],y.k)
D.aIU=new A.fy("O meu QR",0)
D.Ql=new A.fy("Scannear",0)
D.bxw=x([D.aIU,D.Ql],y.x)
D.aIS=new A.fy("Cobrar",0)
D.by6=x([D.Ql,D.aIS],y.x)
D.crO=x([],y.k)
D.bzv=x([],y.G)
D.bJB=new A.L(16,2)
D.aCY=new A.b3(57911,"MaterialIcons",null,!1)
D.aDm=new A.b0(D.aCY,null,C.t,null,null,null)
D.bKN=new A.N(C.Nv,D.aDm,null)
D.ceN=new A.C("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bX,null,null,null,null,null,null,null)
D.bL1=new A.N(C.qq,D.ceN,null)
D.cj6=new A.C("Sem marca\xe7\xf5es para hoje.",null,C.bX,null,null,null,null,null,null,null)
D.bLt=new A.N(C.eD,D.cj6,null)
D.ccI=new A.C("Entrada",null,C.h_,null,null,null,null,null,null,null)
D.bLC=new A.N(E.O1,D.ccI,null)
D.cnv=new B.aFC(null)
D.aql=new A.t2(D.cnv,null,C.aW,null,null)
D.bQ9=new A.eI(0,0,0,0,null,null,D.aql,null)
D.bRD=new A.T("Bilhete",!1)
D.bS9=new A.T("Organizas",!1)
D.bSV=new A.T("Por entrar",!1)
D.bTm=new A.T("Sem bilhete pago",!1)
D.caT=new A.C("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c_p=new A.bK(D.caT,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)
D.c3X=new A.O(!0,C.y,null,null,null,null,20,C.F,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c7k=new A.O(!0,C.a0,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.dq,null,null)
D.c9R=new A.C("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bX,C.a5,null,null,null,null,null,null)
D.ch_=new A.C("Sem liga\xe7\xe3o",null,C.K,null,null,null,null,null,null,null)
D.chm=new A.C("\xc0 procura de um QR\u2026",null,C.iG,null,null,null,null,null,null,null)
D.ciS=new A.C("Um QR para todos os eventos",null,C.K,null,null,null,null,null,null,null)
D.cmG=new B.abZ(null)
D.cmS=new B.XJ(null)
D.cou=new B.aeF("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cpA=new B.afu(null)
D.cpP=new B.aga(null)
D.cr7=new B.ajm("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["Q9rgwD3osY5AOXlQ0uIwzr5wZrw="]=a.current})($__dart_deferred_initializers__);