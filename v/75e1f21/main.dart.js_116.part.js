((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,B={
dNF(d){var x,w,v=A.aT("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fo(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aN7(w,x)},
cJV(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cJV=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
x=7
return A.d(p.hW("partner_today",y.z),$async$cJV)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.h(s,"bookings"))
o=J.al(o==null?C.ai:o)
while(o.q()){q=o.gD(o)
if(p.b(q)){n=J.h(q,"event")
n=A.p(n==null?"Evento":n)
m=A.x(J.h(q,"booking_number"))
l=A.aC(J.h(q,"people"))
l=l==null?null:C.l.F(l)
k=A.aC(J.h(q,"arrived"))
k=k==null?null:C.l.F(k)
if(k==null)k=0
J.bf(r,new A.aNz([k,n,m,l]))}}p=A.aC(J.h(s,"charged_cents"))
p=p==null?null:C.l.F(p)
if(p==null)p=0
o=A.aC(J.h(s,"charged_count"))
o=o==null?null:C.l.F(o)
if(o==null)o=0
v=new B.avV(r,p,o)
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
return A.m($async$cJV,w)},
avV:function avV(d,e,f){this.a=d
this.b=e
this.c=f},
dvm(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
g=A.p(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cM(A.p(x==null?"":x))
w=A.x(j.h(d,"location"))
v=J.o(j.h(d,"role"),"organizer")
u=J.o(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.x(J.h(i,"status")):k
if(s){s=A.aC(J.h(i,"quantity"))
s=s==null?k:C.l.F(s)
if(s==null)s=1}else s=1
q=A.aC(j.h(d,"table"))
q=q==null?k:C.l.F(q)
p=j.h(d,"checked_in_at")
p=A.cM(A.p(p==null?"":p))
p=p==null?k:p.cW()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.al(j==null?C.ai:j)
while(j.q()){n=j.gD(j)
if(t.b(n)&&A.cM(A.p(J.h(n,"at")))!=null){m=J.a6(n)
l=m.h(n,"partner")
l=A.p(l==null?"Parceiro":l)
o.push(new A.aMW(A.d9(A.p(m.h(n,"at"))).cW(),l))}}return new B.U9(h,g,x,w,v,u,r,s,q,p,o)},
cJT(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cJT=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
x=7
return A.d(p.hW("my_entries",y.z),$async$cJT)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.al(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bf(r,B.dvm(q))}v=r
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
return A.m($async$cJT,w)},
dMX(d){var x,w,v="public",u=$.P().b
u===$&&A.b()
x=u.gbq().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cL5(w)
u=u.ch
u===$&&A.b()
return u.LW(0,"entries-"+w,C.yu).NP(new B.cL2(d),C.GI,x.$1("user_id"),v,"event_checkins").NP(new B.cL3(d),C.GI,x.$1("user_id"),v,"booking_arrivals").NP(new B.cL4(d),C.GJ,x.$1("buyer_id"),v,"event_tickets").PD(0)},
U9:function U9(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cL5:function cL5(d){this.a=d},
cL2:function cL2(d){this.a=d},
cL3:function cL3(d){this.a=d},
cL4:function cL4(d){this.a=d},
drV(){return new B.Jt(null)},
de8(d){return C.f.aP(C.j.k(A.ho(d)),2,"0")+":"+C.f.aP(C.j.k(A.h9(d)),2,"0")},
Jt:function Jt(d){this.a=d},
b5r:function b5r(){},
afb:function afb(d){this.a=d},
afc:function afc(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
cba:function cba(d){this.a=d},
cb9:function cb9(d){this.a=d},
cb6:function cb6(d,e){this.a=d
this.b=e},
cb8:function cb8(d){this.a=d},
cb7:function cb7(d,e){this.a=d
this.b=e},
afO:function afO(d){this.a=d},
afP:function afP(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cgB:function cgB(d,e){this.a=d
this.b=e},
cgC:function cgC(d){this.a=d},
adr:function adr(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bVu:function bVu(d){this.a=d},
aem:function aem(d,e){this.c=d
this.a=e},
ahC:function ahC(d,e){this.c=d
this.a=e},
aji:function aji(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aj0:function aj0(d,e,f){this.c=d
this.d=e
this.a=f},
aGM:function aGM(d,e){this.c=d
this.a=e},
abG:function abG(d){this.a=d},
abH:function abH(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bHJ:function bHJ(d){this.a=d},
bHI:function bHI(){},
bHH:function bHH(d,e){this.a=d
this.b=e},
aTf:function aTf(){},
aTB:function aTB(){},
aTG:function aTG(){},
V6:function V6(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agG:function agG(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.eb$=e
_.bD$=f
_.c=_.a=null},
cqG:function cqG(){},
cqF:function cqF(d,e){this.a=d
this.b=e},
cqH:function cqH(d){this.a=d},
Xt:function Xt(d){this.a=d},
aFe:function aFe(d){this.a=d},
aTK:function aTK(){},
akE:function akE(){},
apR:function apR(d,e,f){this.c=d
this.a=e
this.b=f},
dvc(d,e){},
a4X:function a4X(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aJJ:function aJJ(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
caJ:function caJ(d){this.a=d},
caI:function caI(d,e){this.a=d
this.b=e},
aTz:function aTz(){},
dv9(d,e){var x=null,w=d===D.aq3?250:0
return new B.a5_(d,w,e,new A.lp(x,x,y.J),new B.xW(x,C.Bh,x,!1,!1,C.aV,C.jv,1),$.ab())},
a5_:function a5_(d,e,f,g,h,i){var _=this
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
biu:function biu(d){this.a=d},
biv:function biv(d){this.a=d},
biw:function biw(d){this.a=d},
bix:function bix(d){this.a=d},
xW:function xW(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
ayS:function ayS(d){this.a=d},
bBw:function bBw(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bBx:function bBx(){}},D,G,E,H,I,K,L,M,N,O
J=c[1]
A=c[0]
C=c[2]
F=c[272]
B=a.updateHolder(c[13],B)
D=c[269]
G=c[85]
E=c[275]
H=c[191]
I=c[271]
K=c[123]
L=c[231]
M=c[273]
N=c[270]
O=c[274]
B.avV.prototype={}
B.U9.prototype={}
B.Jt.prototype={
b8(d,e){var x=y.E
return e.G(A.cy($.bc(),new B.b5r(),y.D,x),x)===C.dm?D.cnQ:D.cnB}}
B.afb.prototype={
P(){return new B.afc()}}
B.afc.prototype={
af(){var x=this
x.au()
$.aA.b3$.push(x)
x.kf()
x.r=B.dMX(new B.cba(x))},
m(){var x,w,v=this
$.aA.iu(v)
x=v.w
if(x!=null)x.aJ(0)
x=v.r
if(x!=null){w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.y0(x)}v.a9()},
nc(d){if(d===C.ev)this.kf()},
D2(d){return this.b6T(d)},
kf(){return this.D2(!1)},
b6T(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$D2=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.E(y.N,y.Y)
o=u.e
o=J.al(o==null?D.byx:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cJT(),$async$D2)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.cb6(u,s))
if(!d||s==null){x=1
break}for(o=J.al(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga5(t).b:null}if(q!=null){p=u.c.O(y.q).f
o=A.i(q,null,null,null,null,null,null,null)
p.a3(new A.bK(o,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$D2,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gD1(),n=q.d,m=n?1:0
if(n)n=D.beU
else{n=y.p
x=A.a([D.ckK,C.jj,D.adV,C.aD],n)
w=p==null
if(w&&!q.f)x.push(N.a8w)
else if(w)x.push(new B.ahC(o,null))
else if(J.dE(p))x.push(D.bK7)
else{w=A.a([],n)
for(v=A.dc(p,0,y.Y),u=J.al(v.a),t=v.b,v=new A.bn(u,t,A.u(v).i("bn<1>"));v.q();){s=v.c
s=s>=0?new A.V(t+s,u.gD(u)):A.ah(A.bJ())
r=A.a([],n)
if(s.a>0)r.push(D.uK)
r.push(new B.aGM(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.adr(o,D.bwz,m,new B.cb8(q),n,null)}}
B.afO.prototype={
P(){return new B.afP()}}
B.afP.prototype={
af(){this.au()
$.aA.b3$.push(this)
this.kf()},
m(){$.aA.iu(this)
this.a9()},
nc(d){if(d===C.ev)this.kf()},
kf(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kf=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cJV(),$async$kf)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.cgB(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kf,w)},
Qp(){var x=0,w=A.n(y.H),v=this,u
var $async$Qp=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ae(u).ag("/cobrar",null,y.X),$async$Qp)
case 2:if(v.c!=null)v.kf()
return A.l(null,w)}})
return A.m($async$Qp,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gD1(),k=y.p,j=A.a([D.cmv,C.V,new B.V6(290,!1,l,n),C.jj,D.adT,C.aD],k),i=m==null
if(i&&!o.e)j.push(I.a8t)
else if(i)j.push(new B.ahC(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bKA)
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
t=p}C.e.n(i,A.a([D.uK,new B.aji(s,r,t,q>0,n,n)],k))}i.push(D.uK)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.aji("Cobrado hoje",k,n,!1,G.cJh(m.b),n))
i.push(D.uK)
C.e.n(j,i)}return new B.adr(l,D.bx8,0,new B.cgC(o),j,n)}}
B.adr.prototype={
t(d){var x=this,w=null,v=A.aR(d,C.b3,y.w).w
return A.cO(w,C.bv,A.bF(!0,A.FW(A.d6(A.a([new A.Q(C.i9,new A.dk(C.bj,w,w,A.kz(C.fh,!1,new B.bVu(d),"Voltar"),w),w),D.bKJ,C.ac,A.a4y(x.f,x.e,x.d),C.bn,new A.Q(C.bx,A.w(x.r,C.E,C.h,C.k),w)],y.p),w,new A.Z(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.Y,!1),!0,w)}}
B.aem.prototype={
t(d){var x=null
return A.i(this.c,x,x,x,x,C.L,x,x)}}
B.ahC.prototype={
t(d){var x=null
return new A.Q(C.q8,A.w(A.a([D.c8b,new A.an(A.cT(C.t7,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.k),x)}}
B.aji.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.i(x.c,w,w,w,w,C.a5,w,w)],v),t=x.d
if(t.length!==0)u.push(A.i(t,w,w,w,w,C.L,w,w))
v=A.a([A.a0(A.w(u,C.G,C.h,C.k),1),C.af],v)
u=x.e
if(u!=null){t=x.f?$.ay:C.y
v.push(A.y(w,A.i(u,w,w,w,w,C.zd,w,w),C.r,t,w,w,w,w,w,C.dN,w,w,w))}u=x.r
if(u!=null)v.push(A.i(u,w,w,w,w,C.a5,w,w))
return new A.Q(C.cr,A.K(v,C.u,C.h,C.k,0,w),w)}}
B.aj0.prototype={
t(d){var x=null,w=this.d?$.ay:C.y
return A.y(x,A.i(this.c,x,x,x,x,C.zd,x,x),C.r,w,x,x,x,x,x,C.dN,x,x,x)}}
B.aGM.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.ci[A.e3(l)-1])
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
if(k!=null)s=new A.V("Entrou \xe0s "+B.de8(k),!0)
else if(t!=null){k=new A.V("Chegou \xe0s "+B.de8(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bS4
else if(x)k=D.bR4
else k=m.f?D.bQC:D.bRI
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.y(C.H,j?D.aDm:A.w(A.a([A.i(""+A.aw(l),n,n,n,n,D.c2p,n,n),C.aK,A.i(C.bb[A.ap(l)-1].toUpperCase(),n,n,n,n,F.t5,n,n)],y.p),C.u,C.h,C.I),C.r,C.al,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.i(m.b,n,n,n,n,C.a5,n,n)],x)
if(u.length!==0)w.push(new A.Q(M.CI,A.i(u,n,n,n,n,C.L,n,n),n))
return new A.Q(C.eR,A.K(A.a([k,C.dx,A.a0(A.w(w,C.G,C.h,C.k),1),C.af,new B.aj0(o,q,n)],x),C.u,C.h,C.k,0,n),n)}}
B.abG.prototype={
P(){return new B.abH(new A.aa(Date.now(),0,!1),C.lG)}}
B.abH.prototype={
af(){var x=this
x.au()
$.aA.b3$.push(x)
x.kf()
x.as=A.rq(C.hE,new B.bHJ(x))},
m(){var x,w=this
$.aA.iu(w)
x=w.Q
if(x!=null)x.aJ(0)
x=w.as
if(x!=null)x.aJ(0)
w.a9()},
nc(d){var x
if(d===C.ev)this.kf()
else if(d===C.mU){x=this.Q
if(x!=null)x.aJ(0)}},
kf(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kf=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aJ(0)
x=3
return A.d(A.aVB(),$async$kf)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bHH(u,t))
s=t==null?null:t.b
if(s==null)s=C.kB
u.Q=A.df(s,u.gD1())
case 1:return A.l(v,w)}})
return A.m($async$kf,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gR().G($.bc(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.c6(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.l.eD(C.j.aK(x,1000)/1000)
u=C.l.ah(C.j.aK(x,1000)/C.j.aK(q.z.a,1000),0,1)
t=C.l.ah(A.aR(d,C.dp,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.K(A.a([new A.cj(x,52,s,!1,!0,p),C.ah,A.a0(A.w(A.a([A.i(w,1,C.S,p,p,C.ca,p,p),D.cgZ],r),C.G,C.h,C.k),1)],r),C.u,C.h,C.k,0,p)
m=!m
if(m)x=A.ax4(C.t,A.ki("/q/"+n.a),C.yl,C.ym,C.Y,"C\xf3digo QR da conta",t)
else x=q.x?A.Bo(0,t,0,t):A.bV(A.w(A.a([C.aDx,C.aD,D.cf8,new A.an(A.cT(C.t7,p,p,q.gD1(),p,p),p)],r),C.u,C.h,C.I),p,p)
x=A.a([s,C.bn,A.bV(A.aB(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.bS,A.y(C.bj,A.arB(C.H,A.y(p,p,C.r,C.uh,p,p,p,p,p,p,p,p,p),p,u),C.r,C.bg,p,p,p,4,p,p,p,p,p),C.M,A.K(A.a([A.a0(A.i("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c5H,p,p),1),D.cp3],r),C.u,C.h,C.k,0,p)],r))
return A.w(x,C.E,C.h,C.k)}}
B.aTf.prototype={}
B.aTB.prototype={}
B.aTG.prototype={}
B.V6.prototype={
P(){return new B.agG(B.dv9(D.aq2,D.brF),null,null)}}
B.agG.prototype={
gKj(){var x,w=this,v=w.e
if(v===$){x=A.cE(null,O.MP,null,null,w)
w.e!==$&&A.b1()
w.e=x
v=x}return v},
af(){this.au()
$.aA.b3$.push(this)},
bX(){var x,w,v=this
v.dF()
x=v.c
x.toString
if(A.aR(x,null,y.w).w.ax)v.gKj().cX(0)
else{x=v.gKj()
w=x.r
if(!(w!=null&&w.a!=null))x.aCh(0,!0)}},
nc(d){if(this.f)return
if(d===C.ev)this.d.jz(0)
else if(d===C.mU)this.d.cX(0)},
m(){var x=this
$.aA.iu(x)
x.gKj().m()
x.d.m()
x.aPo()},
DB(d){return this.b8P(d)},
b8P(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$DB=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dNF(t)
if(p==null){s=u.c.O(y.q).f
s.XN()
s.a3(D.bYY)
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
return A.d(A.ae(r).ag(m,null,y.X),$async$DB)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jz(0),$async$DB)
case 5:case 1:return A.l(v,w)}})
return A.m($async$DB,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a5(16),s=x.d,r=y.p,q=A.bV(A.aB(A.bH(C.au,A.a([D.bPe,A.eY(x.gKj(),new B.cqF(x,u),w)],r),C.x,C.ay,w),u,u),w,w),p=A.a5(999)
r=A.a([A.i5(t,A.aB(A.bH(C.au,A.a([C.iR,new B.a4X(s,x.gb8O(),new B.cqG(),w),q,A.ca(16,A.bV(A.y(w,D.cfu,C.r,w,w,new A.S(C.t,w,A.aY(C.bg,1),p,w,w,C.z),w,w,w,C.dN,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.dR,w),v,w))],r)
if(x.a.d)r.push(new A.kb(s,new B.cqH(x),w,w,y.n))
return A.w(r,C.E,C.h,C.k)}}
B.Xt.prototype={
t(d){return D.aoG}}
B.aFe.prototype={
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
u.aq(new A.f8(2,44))
u.aq(new A.cW(2,16))
u.Af(D.bII,C.kV)
u.aq(new A.cW(44,2))
d.e_(u,m)
u=new A.cP(n,C.aS,o,o,A.a([],v))
t=x-44
u.aq(new A.f8(t,2))
s=x-16
u.aq(new A.cW(s,2))
r=x-2
u.Af(new A.L(r,16),C.kV)
u.aq(new A.cW(r,44))
d.e_(u,m)
u=new A.cP(n,C.aS,o,o,A.a([],v))
q=w-44
u.aq(new A.f8(r,q))
p=w-16
u.aq(new A.cW(r,p))
r=w-2
u.Af(new A.L(s,r),C.kV)
u.aq(new A.cW(t,r))
d.e_(u,m)
v=new A.cP(n,C.aS,o,o,A.a([],v))
v.aq(new A.f8(44,r))
v.aq(new A.cW(16,r))
v.Af(new A.L(2,p),C.kV)
v.aq(new A.cW(2,q))
d.e_(v,m)},
dZ(d){return!1}}
B.aTK.prototype={}
B.akE.prototype={
m(){var x=this,w=x.bD$
if(w!=null)w.a1(0,x.gfZ())
x.bD$=null
x.a9()},
bT(){this.ct()
this.cO()
this.h_()}}
B.apR.prototype={
I(){return"DetectionSpeed."+this.b}}
B.a4X.prototype={
P(){return new B.aJJ()}}
B.aJJ.prototype={
b7H(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.kb(x,new B.caJ(this),null,null,y.n)},
XX(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$XX=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hd(t,A.u(t).i("hd<1>")).Y9(s.d,!1,B.dNh())
x=2
return A.d(u.jz(0),$async$XX)
case 2:return A.l(null,w)}})
return A.m($async$XX,w)},
MB(){var x=0,w=A.n(y.H),v=this,u
var $async$MB=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aJ(0)
x=2
return A.d(y.r.b(u)?u:A.e9(u,y.H),$async$MB)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cX(0),$async$MB)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$MB,w)},
af(){var x,w=this
w.au()
x=w.a.c
w.d!==$&&A.bB()
w.d=x
w.XX()},
m(){this.a9()
this.MB()},
nc(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.xQ}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jz(0)
break
case 2:w.cX(0)
break}}}
B.aTz.prototype={}
B.a5_.prototype={
biu(){var x=this
x.CW=$.I3().gavr().Y9(new B.biu(x),!1,new B.biv(x))
x.cx=$.I3().gaCR().lb(new B.biw(x))
x.cy=$.I3().gaDW().lb(new B.bix(x))},
b8_(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aJ(0)
w=x.cx
if(w!=null)w.aJ(0)
w=x.cy
if(w!=null)w.aJ(0)
x.cy=x.cx=x.CW=null
w=x.a
x.sv(0,w.br5(!1,w.r===C.jv?C.jv:C.ab9))
return!0},
jz(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jz=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.xV(C.xP,A.xU(null,null,C.xP.geR(0))))
if(s.a.e){x=1
break}r=C.Bh
q=new B.bBw(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.biu()
x=7
return A.d($.I3().ll(0,q),$async$jz)
case 7:p=f
if(!s.db)s.sv(0,s.a.brq(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tx){o=m
if(!s.db)s.sv(0,s.a.brs(C.Bh,o,!0,!1,C.aV,C.jv,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jz,w)},
cX(d){var x=0,w=A.n(y.H),v=this
var $async$cX=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b8_()?2:3
break
case 2:x=4
return A.d($.I3().cX(0),$async$cX)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cX,w)},
tI(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tI=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ah(A.xV(C.a1d,A.xU(null,null,C.a1d.geR(0))))
if(u.db)A.ah(A.xV(C.xP,A.xU(null,null,C.xP.geR(0))))
if(!t.e){x=1
break}if(t.r===C.jv){x=1
break}x=3
return A.d($.I3().tI(),$async$tI)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tI,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.ha()
x=3
return A.d($.I3().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.xW.prototype={
Mb(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.xW(w,v,f,u,t,s,r,k==null?x.w:k)},
br5(d,e){var x=null
return this.Mb(x,x,x,x,d,x,e,x)},
brq(d,e,f,g,h,i){return this.Mb(d,e,null,f,g,h,i,null)},
brs(d,e,f,g,h,i,j){return this.Mb(null,d,e,f,g,h,i,j)},
bqQ(d){var x=null
return this.Mb(x,x,x,x,x,x,x,d)},
bqL(d){var x=null
return this.Mb(x,x,x,x,x,x,d,x)}}
B.ayS.prototype={
t(d){var x=null,w=A.a([D.bJU],y.p)
w.push(A.i(C.k2.geR(0),x,x,x,x,C.a9P,x,x))
return A.jY(A.bV(A.w(w,C.u,C.h,C.I),x,x),C.ao,!0)}}
B.bBw.prototype={
ZQ(){var x,w,v=this,u=A.E(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("am<1,v>")
x=A.W(new A.am(x,new B.bBx(),w),w.i("aX.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["D<~>()","D<~>({announce:B})","D<~>(mG)","Xt(M,tx,e?)","cm(M,xW,e?)","e(M,xW,e?)","~(N,ce)"])
B.cL5.prototype={
$1(d){return new K.FE(L.yg,d,this.a)},
$S:1388}
B.cL2.prototype={
$1(d){return this.a.$0()},
$S:145}
B.cL3.prototype={
$1(d){return this.a.$0()},
$S:145}
B.cL4.prototype={
$1(d){return this.a.$0()},
$S:145}
B.b5r.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:133}
B.cba.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aJ(0)
x.w=A.df(C.em,new B.cb9(x))},
$S:0}
B.cb9.prototype={
$0(){return this.a.D2(!0)},
$S:0}
B.cb6.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.cb8.prototype={
$1(d){var x=this.a
return x.p(new B.cb7(x,d))},
$S:11}
B.cb7.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.cgB.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.cgC.prototype={
$1(d){if(d===1)this.a.Qp()},
$S:11}
B.bVu.prototype={
$0(){return A.i2(this.a,!1)},
$S:0}
B.bHJ.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bHI())},
$S:55}
B.bHI.prototype={
$0(){},
$S:0}
B.bHH.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).dK(v)
u.z=v>3e7?x:C.lG}},
$S:0}
B.cqG.prototype={
$3(d,e,f){return D.ckT},
$S:z+3}
B.cqF.prototype={
$2(d,e){var x=null,w=this.a.gKj().x
w===$&&A.b()
return A.ca(x,A.y(x,x,C.r,C.uh,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:218}
B.cqH.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jv)return C.a9
x=t===C.aba
t=x?C.dr:C.ey
w=A.a5(999)
v=x?"Ligada":"Desligada"
return new A.Q(D.art,A.bq(u,!0,u,A.fo(!1,u,!0,A.y(u,A.K(A.a([D.azF,A.y(u,A.i(v,u,u,u,u,A.aM(u,u,x?C.dK:C.cp,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.r,u,u,new A.S(t,u,u,w,u,u,C.z),u,u,u,C.dN,u,u,u)],y.p),C.u,C.h,C.k,0,u),C.r,u,H.lt,E.Kr,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbCP(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a6,u),u)},
$S:z+4}
B.caJ.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.aoH}x=e.c
if(x!=null){w=new B.ayS(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jn(new B.caI(this.a,e))},
$S:z+5}
B.caI.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b7H(u,e)
v.a.toString
x=u.f
v=A.ak(1/0,e.a,e.b)
u=A.ak(1/0,e.c,e.d)
w=A.qm(A.Gp(A.DY(C.H,A.aB($.I3().avw(),x.b,x.a),C.r,C.bm),new A.ag(v,u)),C.x,null)
return w},
$S:96}
B.biu.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1389}
B.biv.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.x7(d)},
$S:72}
B.biw.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqL(d))},
$S:1390}
B.bix.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqQ(d))},
$S:115}
B.bBx.prototype={
$1(d){return d.c},
$S:1391};(function aliases(){var x=B.akE.prototype
x.aPo=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.afc.prototype,"gD1",0,0,null,["$1$announce","$0"],["D2","kf"],1,0,0)
w(B.afP.prototype,"gD1","kf",0)
w(B.abH.prototype,"gD1","kf",0)
v(B.agG.prototype,"gb8O","DB",2)
u(B,"dNh","dvc",6)
var t
w(t=B.a5_.prototype,"gbCP","tI",0)
w(t,"geE","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.N,[B.avV,B.U9,B.xW,B.bBw])
v(A.bx,[B.cL5,B.cL2,B.cL3,B.cL4,B.b5r,B.cb8,B.cgC,B.bHJ,B.cqG,B.cqH,B.caJ,B.biu,B.biv,B.biw,B.bix,B.bBx])
u(B.Jt,A.eT)
v(A.I,[B.afb,B.afO,B.V6,B.a4X])
v(A.a2,[B.aTB,B.aTG,B.aTK,B.aTz])
u(B.afc,B.aTB)
v(A.bS,[B.cba,B.cb9,B.cb6,B.cb7,B.cgB,B.bVu,B.bHI,B.bHH])
u(B.afP,B.aTG)
v(A.G,[B.adr,B.aem,B.ahC,B.aji,B.aj0,B.aGM,B.Xt,B.ayS])
u(B.abG,A.dF)
u(B.aTf,A.dC)
u(B.abH,B.aTf)
u(B.akE,B.aTK)
u(B.agG,B.akE)
v(A.cI,[B.cqF,B.caI])
u(B.aFe,A.uU)
u(B.apR,A.fi)
u(B.aJJ,B.aTz)
u(B.a5_,A.d2)
x(B.aTf,A.ew)
x(B.aTB,A.ew)
x(B.aTG,A.ew)
x(B.aTK,A.ew)
w(B.akE,A.i_)
x(B.aTz,A.ew)})()
A.bG(b.typeUniverse,JSON.parse('{"afb":{"I":[],"e":[],"f":[]},"afO":{"I":[],"e":[],"f":[]},"abG":{"I":[],"e":[],"f":[]},"Jt":{"I":[],"e":[],"f":[]},"afc":{"a2":["afb"],"ew":[]},"afP":{"a2":["afO"],"ew":[]},"adr":{"G":[],"e":[],"f":[]},"aem":{"G":[],"e":[],"f":[]},"ahC":{"G":[],"e":[],"f":[]},"aji":{"G":[],"e":[],"f":[]},"aj0":{"G":[],"e":[],"f":[]},"aGM":{"G":[],"e":[],"f":[]},"abH":{"a2":["abG"],"ew":[]},"V6":{"I":[],"e":[],"f":[]},"Xt":{"G":[],"e":[],"f":[]},"agG":{"a2":["V6"],"ew":[]},"aFe":{"aW":[]},"a4X":{"I":[],"e":[],"f":[]},"aJJ":{"a2":["a4X"],"ew":[]},"a5_":{"d2":["xW"],"aW":[]},"ayS":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cH"),r:x("D<~>"),k:x("r<kJ>"),x:x("r<ip>"),G:x("r<U9>"),v:x("r<fX>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(v,c,c?,v?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dQ"),Y:x("U9"),N:x("c"),n:x("kb<xW>"),J:x("lp<mG>"),q:x("dh"),z:x("@"),t:x("t<U9>?"),g:x("t<@>?"),X:x("N?"),u:x("avV?"),E:x("u5?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.adT=new A.qi("Hoje",22,null)
D.adV=new A.qi("D\xe1 entrada em",22,null)
D.c4N=new A.O(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.caV=new A.F("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c4N,C.a4,null,null,null,null,null,null)
D.bKd=new A.Q(C.ic,D.caV,null)
D.aiR=new A.eI(C.H,null,null,D.bKd,null)
D.aoG=new A.nB(C.cp,!0,D.aiR,null)
D.aoH=new A.nB(C.ao,!0,null,null)
D.aq2=new B.apR(0,0,"noDuplicates")
D.aq3=new B.apR(1,1,"normal")
D.uK=new A.k_(0.5,0.5,null,null,C.bg,null)
D.art=new A.Z(0,14,0,0)
D.cgk=new A.F("Lanterna",null,C.bW,null,null,null,null,null,null,null)
D.azF=new A.bE(1,C.an,D.cgk,null)
D.aDm=new A.b2(C.kJ,22,C.y,null,null,null)
D.cmu=new B.aem("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bPR=new B.V6(420,!0,null,null)
D.beU=x([D.cmu,C.V,D.bPR],y.p)
D.brF=x([C.tG],y.k)
D.aI3=new A.ip("O meu QR",0)
D.PU=new A.ip("Scannear",0)
D.bwz=x([D.aI3,D.PU],y.x)
D.aI2=new A.ip("Cobrar",0)
D.bx8=x([D.PU,D.aI2],y.x)
D.cpK=x([],y.k)
D.byx=x([],y.G)
D.bII=new A.L(16,2)
D.aCc=new A.b3(57911,"MaterialIcons",null,!1)
D.aCB=new A.b2(D.aCc,null,C.t,null,null,null)
D.bJU=new A.Q(C.N_,D.aCB,null)
D.cd_=new A.F("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bW,null,null,null,null,null,null,null)
D.bK7=new A.Q(C.q8,D.cd_,null)
D.chd=new A.F("Sem marca\xe7\xf5es para hoje.",null,C.bW,null,null,null,null,null,null,null)
D.bKA=new A.Q(C.eR,D.chd,null)
D.cb1=new A.F("Entrada",null,C.hv,null,null,null,null,null,null,null)
D.bKJ=new A.Q(E.Nt,D.cb1,null)
D.clw=new B.aFe(null)
D.apD=new A.t0(D.clw,null,C.aV,null,null)
D.bPe=new A.eM(0,0,0,0,null,null,D.apD,null)
D.bQC=new A.V("Bilhete",!1)
D.bR4=new A.V("Organizas",!1)
D.bRI=new A.V("Por entrar",!1)
D.bS4=new A.V("Sem bilhete pago",!1)
D.c9c=new A.F("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.bYY=new A.bK(D.c9c,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)
D.c2p=new A.O(!0,C.y,null,null,null,null,20,C.F,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c5H=new A.O(!0,C.Z,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.fj,null,null)
D.c8b=new A.F("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bW,C.a4,null,null,null,null,null,null)
D.cf8=new A.F("Sem liga\xe7\xe3o",null,C.L,null,null,null,null,null,null,null)
D.cfu=new A.F("\xc0 procura de um QR\u2026",null,C.iA,null,null,null,null,null,null,null)
D.cgZ=new A.F("Um QR para todos os eventos",null,C.L,null,null,null,null,null,null,null)
D.ckK=new B.abG(null)
D.ckT=new B.Xt(null)
D.cmv=new B.aem("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cnB=new B.afb(null)
D.cnQ=new B.afO(null)
D.cp3=new B.aj0("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["DpbMXpThyhdl4flV9TbkG+HLGv4="]=a.current})($__dart_deferred_initializers__);