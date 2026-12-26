((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,B={
dRx(d){var x,w,v=A.aV("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fv(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aNZ(w,x)},
cMY(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cMY=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i0("partner_today",y.z),$async$cMY)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.ai(o==null?C.ai:o)
while(o.q()){q=o.gD(o)
if(p.b(q)){n=J.i(q,"event")
n=A.p(n==null?"Evento":n)
m=A.x(J.i(q,"booking_number"))
l=A.az(J.i(q,"people"))
l=l==null?null:C.l.G(l)
k=A.az(J.i(q,"arrived"))
k=k==null?null:C.l.G(k)
if(k==null)k=0
J.bd(r,new A.aOq([k,n,m,l]))}}p=A.az(J.i(s,"charged_cents"))
p=p==null?null:C.l.G(p)
if(p==null)p=0
o=A.az(J.i(s,"charged_count"))
o=o==null?null:C.l.G(o)
if(o==null)o=0
v=new B.awK(r,p,o)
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
return A.m($async$cMY,w)},
awK:function awK(d,e,f){this.a=d
this.b=e
this.c=f},
dz6(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
g=A.p(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cQ(A.p(x==null?"":x))
w=A.x(j.h(d,"location"))
v=J.o(j.h(d,"role"),"organizer")
u=J.o(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.x(J.i(i,"status")):k
if(s){s=A.az(J.i(i,"quantity"))
s=s==null?k:C.l.G(s)
if(s==null)s=1}else s=1
q=A.az(j.h(d,"table"))
q=q==null?k:C.l.G(q)
p=j.h(d,"checked_in_at")
p=A.cQ(A.p(p==null?"":p))
p=p==null?k:p.cZ()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.ai(j==null?C.ai:j)
while(j.q()){n=j.gD(j)
if(t.b(n)&&A.cQ(A.p(J.i(n,"at")))!=null){m=J.a7(n)
l=m.h(n,"partner")
l=A.p(l==null?"Parceiro":l)
o.push(new A.aNM(A.da(A.p(m.h(n,"at"))).cZ(),l))}}return new B.Uq(h,g,x,w,v,u,r,s,q,p,o)},
cMW(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cMW=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i0("my_entries",y.z),$async$cMW)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ai(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bd(r,B.dz6(q))}v=r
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
return A.m($async$cMW,w)},
dQP(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbr().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cO8(w)
u=u.ch
u===$&&A.b()
return u.MA(0,"entries-"+w,C.yG).Ot(new B.cO5(d),C.Hb,x.$1("user_id"),v,"event_checkins").Ot(new B.cO6(d),C.Hb,x.$1("user_id"),v,"booking_arrivals").Ot(new B.cO7(d),C.Hc,x.$1("buyer_id"),v,"event_tickets").Qh(0)},
Uq:function Uq(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cO8:function cO8(d){this.a=d},
cO5:function cO5(d){this.a=d},
cO6:function cO6(d){this.a=d},
cO7:function cO7(d){this.a=d},
dvF(){return new B.JD(null)},
dhF(d){return C.f.aP(C.j.k(A.hp(d)),2,"0")+":"+C.f.aP(C.j.k(A.hd(d)),2,"0")},
JD:function JD(d){this.a=d},
b6t:function b6t(){},
afK:function afK(d){this.a=d},
afL:function afL(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
ccM:function ccM(d){this.a=d},
ccL:function ccL(d){this.a=d},
ccI:function ccI(d,e){this.a=d
this.b=e},
ccK:function ccK(d){this.a=d},
ccJ:function ccJ(d,e){this.a=d
this.b=e},
agq:function agq(d){this.a=d},
agr:function agr(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
ciQ:function ciQ(d,e){this.a=d
this.b=e},
ciR:function ciR(d){this.a=d},
adY:function adY(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bWq:function bWq(d){this.a=d},
aeU:function aeU(d,e){this.c=d
this.a=e},
aid:function aid(d,e){this.c=d
this.a=e},
ajU:function ajU(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ajC:function ajC(d,e,f){this.c=d
this.d=e
this.a=f},
aHz:function aHz(d,e){this.c=d
this.a=e},
acc:function acc(d){this.a=d},
acd:function acd(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bJ9:function bJ9(d){this.a=d},
bJ8:function bJ8(){},
bJ7:function bJ7(d,e){this.a=d
this.b=e},
aU8:function aU8(){},
aUu:function aUu(){},
aUz:function aUz(){},
Vp:function Vp(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ahi:function ahi(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.eb$=e
_.bF$=f
_.c=_.a=null},
ctj:function ctj(){},
cti:function cti(d,e){this.a=d
this.b=e},
ctk:function ctk(d){this.a=d},
XM:function XM(d){this.a=d},
aG_:function aG_(d){this.a=d},
aUD:function aUD(){},
alf:function alf(){},
aqz:function aqz(d,e,f){this.c=d
this.a=e
this.b=f},
dyX(d,e){},
a5q:function a5q(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aKA:function aKA(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cck:function cck(d){this.a=d},
ccj:function ccj(d,e){this.a=d
this.b=e},
aUs:function aUs(){},
dyU(d,e){var x=null,w=d===D.ar4?250:0
return new B.a5t(d,w,e,new A.lt(x,x,y.J),new B.y_(x,C.BC,x,!1,!1,C.aW,C.jy,1),$.ab())},
a5t:function a5t(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.X$=0
_.Z$=i
_.aF$=_.b7$=0},
bjq:function bjq(d){this.a=d},
bjr:function bjr(d){this.a=d},
bjs:function bjs(d){this.a=d},
bjt:function bjt(d){this.a=d},
y_:function y_(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
azG:function azG(d){this.a=d},
bCX:function bCX(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bCY:function bCY(){}},D,G,E,H,I,K,L,M,N
J=c[1]
A=c[0]
C=c[2]
F=c[268]
B=a.updateHolder(c[13],B)
D=c[265]
G=c[82]
E=c[271]
H=c[267]
I=c[119]
K=c[219]
L=c[269]
M=c[266]
N=c[270]
B.awK.prototype={}
B.Uq.prototype={}
B.JD.prototype={
ba(d,e){var x=y.E
return e.F(A.cL($.bf(),new B.b6t(),y.D,x),x)===C.dj?D.cqo:D.cq9}}
B.afK.prototype={
P(){return new B.afL()}}
B.afL.prototype={
af(){var x=this
x.ar()
$.ay.b_$.push(x)
x.kk()
x.r=B.dQP(new B.ccM(x))},
m(){var x,w,v=this
$.ay.ix(v)
x=v.w
if(x!=null)x.aL(0)
x=v.r
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yg(x)}v.a9()},
ne(d){if(d===C.ex)this.kk()},
Dv(d){return this.b8k(d)},
kk(){return this.Dv(!1)},
b8k(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$Dv=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.F(y.N,y.Y)
o=u.e
o=J.ai(o==null?D.bzV:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cMW(),$async$Dv)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.ccI(u,s))
if(!d||s==null){x=1
break}for(o=J.ai(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga6(t).b:null}if(q!=null){p=u.c.O(y.q).f
o=A.h(q,null,null,null,null,null,null,null)
p.a3(new A.bL(o,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$Dv,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gDu(),n=q.d,m=n?1:0
if(n)n=D.bgc
else{n=y.p
x=A.a([D.cnf,C.jn,D.aeH,C.aC],n)
w=p==null
if(w&&!q.f)x.push(M.a9e)
else if(w)x.push(new B.aid(o,null))
else if(J.dC(p))x.push(D.bLq)
else{w=A.a([],n)
for(v=A.d_(p,0,y.Y),u=J.ai(v.a),t=v.b,v=new A.bb(u,t,A.u(v).i("bb<1>"));v.q();){s=v.c
s=s>=0?new A.T(t+s,u.gD(u)):A.ah(A.bF())
r=A.a([],n)
if(s.a>0)r.push(D.uZ)
r.push(new B.aHz(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.adY(o,D.bxT,m,new B.ccK(q),n,null)}}
B.agq.prototype={
P(){return new B.agr()}}
B.agr.prototype={
af(){this.ar()
$.ay.b_$.push(this)
this.kk()},
m(){$.ay.ix(this)
this.a9()},
ne(d){if(d===C.ex)this.kk()},
kk(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cMY(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.ciQ(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
R1(){var x=0,w=A.n(y.H),v=this,u
var $async$R1=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ac(u).ad("/cobrar",null,y.X),$async$R1)
case 2:if(v.c!=null)v.kk()
return A.l(null,w)}})
return A.m($async$R1,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gDu(),k=y.p,j=A.a([D.cp3,C.V,new B.Vp(290,!1,l,n),C.jn,D.aeF,C.aC],k),i=m==null
if(i&&!o.e)j.push(H.a9b)
else if(i)j.push(new B.aid(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bLS)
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
t=p}C.e.n(i,A.a([D.uZ,new B.ajU(s,r,t,q>0,n,n)],k))}i.push(D.uZ)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.ajU("Cobrado hoje",k,n,!1,G.cMj(m.b),n))
i.push(D.uZ)
C.e.n(j,i)}return new B.adY(l,D.byt,0,new B.ciR(o),j,n)}}
B.adY.prototype={
t(d){var x=this,w=null,v=A.aP(d,C.b3,y.w).w
return A.cS(w,C.bu,A.bG(!0,A.FX(A.db(A.a([new A.N(C.im,new A.dn(C.bk,w,w,A.kb(C.fp,!1,new B.bWq(d),"Voltar"),w),w),D.bM0,C.ad,A.EL(!1,x.f,x.e,x.d),C.bo,new A.N(C.bF,A.w(x.r,C.E,C.h,C.k),w)],y.p),w,new A.X(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a0,!1),!0,w)}}
B.aeU.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.K,x,x)}}
B.aid.prototype={
t(d){var x=null
return new A.N(C.qx,A.w(A.a([D.cal,new A.ao(A.cU(C.tr,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.k),x)}}
B.ajU.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.h(x.c,w,w,w,w,C.a3,w,w)],v),t=x.d
if(t.length!==0)u.push(A.h(t,w,w,w,w,C.K,w,w))
v=A.a([A.Z(A.w(u,C.G,C.h,C.k),1),C.ag],v)
u=x.e
if(u!=null){t=x.f?$.aC:C.y
v.push(A.y(w,A.h(u,w,w,w,w,C.zu,w,w),C.q,t,w,w,w,w,w,C.dT,w,w,w))}u=x.r
if(u!=null)v.push(A.h(u,w,w,w,w,C.a3,w,w))
return new A.N(C.ck,A.H(v,C.u,C.h,C.k,0,w),w)}}
B.ajC.prototype={
t(d){var x=null,w=this.d?$.aC:C.y
return A.y(x,A.h(this.c,x,x,x,x,C.zu,x,x),C.q,w,x,x,x,x,x,C.dT,x,x,x)}}
B.aHz.prototype={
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
if(k!=null)s=new A.T("Entrou \xe0s "+B.dhF(k),!0)
else if(t!=null){k=new A.T("Chegou \xe0s "+B.dhF(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bTO
else if(x)k=D.bSB
else k=m.f?D.bS5:D.bTm
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.y(C.H,j?D.aEw:A.w(A.a([A.h(""+A.aw(l),n,n,n,n,D.c4p,n,n),C.aJ,A.h(C.b8[A.ap(l)-1].toUpperCase(),n,n,n,n,F.to,n,n)],y.p),C.u,C.h,C.I),C.q,C.ak,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.h(m.b,n,n,n,n,C.a3,n,n)],x)
if(u.length!==0)w.push(new A.N(L.NF,A.h(u,n,n,n,n,C.K,n,n),n))
return new A.N(C.eo,A.H(A.a([k,C.d3,A.Z(A.w(w,C.G,C.h,C.k),1),C.ag,new B.ajC(o,q,n)],x),C.u,C.h,C.k,0,n),n)}}
B.acc.prototype={
P(){return new B.acd(new A.aa(Date.now(),0,!1),C.lZ)}}
B.acd.prototype={
af(){var x=this
x.ar()
$.ay.b_$.push(x)
x.kk()
x.as=A.q4(C.hL,new B.bJ9(x))},
m(){var x,w=this
$.ay.ix(w)
x=w.Q
if(x!=null)x.aL(0)
x=w.as
if(x!=null)x.aL(0)
w.a9()},
ne(d){var x
if(d===C.ex)this.kk()
else if(d===C.ng){x=this.Q
if(x!=null)x.aL(0)}},
kk(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aL(0)
x=3
return A.d(A.aWA(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bJ7(u,t))
s=t==null?null:t.b
if(s==null)s=C.kM
u.Q=A.df(s,u.gDu())
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gR().F($.bf(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.c9(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.l.eC(C.j.aM(x,1000)/1000)
u=C.l.ag(C.j.aM(x,1000)/C.j.aM(q.z.a,1000),0,1)
t=C.l.ag(A.aP(d,C.dn,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.H(A.a([new A.ce(x,52,s,!1,!0,p),C.ae,A.Z(A.w(A.a([A.h(w,1,C.P,p,p,C.c6,p,p),D.cjq],r),C.G,C.h,C.k),1)],r),C.u,C.h,C.k,0,p)
m=!m
if(m)x=A.axU(C.t,A.jV("/q/"+n.a),C.yw,C.yx,C.a0,"C\xf3digo QR da conta",t)
else x=q.x?A.BD(0,t,0,t):A.c9(A.w(A.a([C.aEH,C.aC,D.chx,new A.ao(A.cU(C.tr,p,p,q.gDu(),p,p),p)],r),C.u,C.h,C.I),p,p)
x=A.a([s,C.bo,A.c9(A.aA(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.bz,A.y(C.bk,A.asi(C.H,A.y(p,p,C.q,C.q9,p,p,p,p,p,p,p,p,p),p,u),C.q,C.be,p,p,p,4,p,p,p,p,p),C.M,A.H(A.a([A.Z(A.h("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c7P,p,p),1),D.crH],r),C.u,C.h,C.k,0,p)],r))
return A.w(x,C.E,C.h,C.k)}}
B.aU8.prototype={}
B.aUu.prototype={}
B.aUz.prototype={}
B.Vp.prototype={
P(){return new B.ahi(B.dyU(D.ar3,D.bt_),null,null)}}
B.ahi.prototype={
gKY(){var x,w=this,v=w.e
if(v===$){x=A.ct(null,N.Nr,null,null,w)
w.e!==$&&A.b0()
w.e=x
v=x}return v},
af(){this.ar()
$.ay.b_$.push(this)},
bZ(){var x,w,v=this
v.dK()
x=v.c
x.toString
if(A.aP(x,null,y.w).w.ax)v.gKY().d_(0)
else{x=v.gKY()
w=x.r
if(!(w!=null&&w.a!=null))x.aDq(0,!0)}},
ne(d){if(this.f)return
if(d===C.ex)this.d.jC(0)
else if(d===C.ng)this.d.d_(0)},
m(){var x=this
$.ay.ix(x)
x.gKY().m()
x.d.m()
x.aQH()},
E3(d){return this.bah(d)},
bah(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$E3=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dRx(t)
if(p==null){s=u.c.O(y.q).f
s.Yr()
s.a3(D.c_S)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.d_(0),$async$E3)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ac(r).ad(m,null,y.X),$async$E3)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jC(0),$async$E3)
case 5:case 1:return A.l(v,w)}})
return A.m($async$E3,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a5(16),s=x.d,r=y.p,q=A.c9(A.aA(A.bH(C.ar,A.a([D.bQA,A.eX(x.gKY(),new B.cti(x,u),w)],r),C.x,C.ay,w),u,u),w,w),p=A.a5(999)
r=A.a([A.iz(t,A.aA(A.bH(C.ar,A.a([C.hc,new B.a5q(s,x.gbag(),new B.ctj(),w),q,A.ca(16,A.c9(A.y(w,D.chV,C.q,w,w,new A.S(C.t,w,A.b_(C.be,1),p,w,w,C.z),w,w,w,C.dT,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.dh,w),v,w))],r)
if(x.a.d)r.push(new A.jy(s,new B.ctk(x),w,w,y.n))
return A.w(r,C.E,C.h,C.k)}}
B.XM.prototype={
t(d){return D.apE}}
B.aG_.prototype={
aZ(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aD(),m=A.b9()
m.r=C.t.gv(0)
m.b=C.bL
m.c=4
m.d=C.jr
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cI(n,C.aO,o,o,A.a([],v))
u.ao(new A.f9(2,44))
u.ao(new A.cW(2,16))
u.Aw(D.bK_,C.le)
u.ao(new A.cW(44,2))
d.dF(u,m)
u=new A.cI(n,C.aO,o,o,A.a([],v))
t=x-44
u.ao(new A.f9(t,2))
s=x-16
u.ao(new A.cW(s,2))
r=x-2
u.Aw(new A.M(r,16),C.le)
u.ao(new A.cW(r,44))
d.dF(u,m)
u=new A.cI(n,C.aO,o,o,A.a([],v))
q=w-44
u.ao(new A.f9(r,q))
p=w-16
u.ao(new A.cW(r,p))
r=w-2
u.Aw(new A.M(s,r),C.le)
u.ao(new A.cW(t,r))
d.dF(u,m)
v=new A.cI(n,C.aO,o,o,A.a([],v))
v.ao(new A.f9(44,r))
v.ao(new A.cW(16,r))
v.Aw(new A.M(2,p),C.le)
v.ao(new A.cW(2,q))
d.dF(v,m)},
e2(d){return!1}}
B.aUD.prototype={}
B.alf.prototype={
m(){var x=this,w=x.bF$
if(w!=null)w.a1(0,x.gh3())
x.bF$=null
x.a9()},
bT(){this.cv()
this.cR()
this.h4()}}
B.aqz.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a5q.prototype={
P(){return new B.aKA()}}
B.aKA.prototype={
b98(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.jy(x,new B.cck(this),null,null,y.n)},
YB(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$YB=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hh(t,A.u(t).i("hh<1>")).YP(s.d,!1,B.dR9())
x=2
return A.d(u.jC(0),$async$YB)
case 2:return A.l(null,w)}})
return A.m($async$YB,w)},
Nd(){var x=0,w=A.n(y.H),v=this,u
var $async$Nd=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aL(0)
x=2
return A.d(y.r.b(u)?u:A.e6(u,y.H),$async$Nd)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.d_(0),$async$Nd)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$Nd,w)},
af(){var x,w=this
w.ar()
x=w.a.c
w.d!==$&&A.bC()
w.d=x
w.YB()},
m(){this.a9()
this.Nd()},
ne(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.y6}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jC(0)
break
case 2:w.d_(0)
break}}}
B.aUs.prototype={}
B.a5t.prototype={
bk0(){var x=this
x.CW=$.Ib().gawt().YP(new B.bjq(x),!1,new B.bjr(x))
x.cx=$.Ib().gaE_().le(new B.bjs(x))
x.cy=$.Ib().gaF4().le(new B.bjt(x))},
b9t(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aL(0)
w=x.cx
if(w!=null)w.aL(0)
w=x.cy
if(w!=null)w.aL(0)
x.cy=x.cx=x.CW=null
w=x.a
x.sv(0,w.bsU(!1,w.r===C.jy?C.jy:C.abR))
return!0},
jC(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jC=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.xZ(C.y5,A.xY(null,null,C.y5.geW(0))))
if(s.a.e){x=1
break}r=C.BC
q=new B.bCX(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bk0()
x=7
return A.d($.Ib().ln(0,q),$async$jC)
case 7:p=f
if(!s.db)s.sv(0,s.a.btf(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tE){o=m
if(!s.db)s.sv(0,s.a.bth(C.BC,o,!0,!1,C.aW,C.jy,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jC,w)},
d_(d){var x=0,w=A.n(y.H),v=this
var $async$d_=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b9t()?2:3
break
case 2:x=4
return A.d($.Ib().d_(0),$async$d_)
case 4:case 3:return A.l(null,w)}})
return A.m($async$d_,w)},
tO(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tO=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ah(A.xZ(C.a1O,A.xY(null,null,C.a1O.geW(0))))
if(u.db)A.ah(A.xZ(C.y5,A.xY(null,null,C.y5.geW(0))))
if(!t.e){x=1
break}if(t.r===C.jy){x=1
break}x=3
return A.d($.Ib().tO(),$async$tO)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tO,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.hg()
x=3
return A.d($.Ib().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.y_.prototype={
MQ(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.y_(w,v,f,u,t,s,r,k==null?x.w:k)},
bsU(d,e){var x=null
return this.MQ(x,x,x,x,d,x,e,x)},
btf(d,e,f,g,h,i){return this.MQ(d,e,null,f,g,h,i,null)},
bth(d,e,f,g,h,i,j){return this.MQ(null,d,e,f,g,h,i,j)},
bsE(d){var x=null
return this.MQ(x,x,x,x,x,x,x,d)},
bsy(d){var x=null
return this.MQ(x,x,x,x,x,x,d,x)}}
B.azG.prototype={
t(d){var x=null,w=A.a([D.bLb],y.p)
w.push(A.h(C.k7.geW(0),x,x,x,x,C.aaz,x,x))
return A.kn(A.c9(A.w(w,C.u,C.h,C.I),x,x),C.ao,!0)}}
B.bCX.prototype={
a_q(){var x,w,v=this,u=A.F(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("am<1,v>")
x=A.W(new A.am(x,new B.bCY(),w),w.i("aS.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:B})","E<~>(mK)","XM(L,tE,e?)","cq(L,y_,e?)","e(L,y_,e?)","~(P,cj)"])
B.cO8.prototype={
$1(d){return new I.FH(K.yr,d,this.a)},
$S:1428}
B.cO5.prototype={
$1(d){return this.a.$0()},
$S:138}
B.cO6.prototype={
$1(d){return this.a.$0()},
$S:138}
B.cO7.prototype={
$1(d){return this.a.$0()},
$S:138}
B.b6t.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:116}
B.ccM.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aL(0)
x.w=A.df(C.e1,new B.ccL(x))},
$S:0}
B.ccL.prototype={
$0(){return this.a.Dv(!0)},
$S:0}
B.ccI.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.ccK.prototype={
$1(d){var x=this.a
return x.p(new B.ccJ(x,d))},
$S:11}
B.ccJ.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.ciQ.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.ciR.prototype={
$1(d){if(d===1)this.a.R1()},
$S:11}
B.bWq.prototype={
$0(){return A.i5(this.a,!1)},
$S:0}
B.bJ9.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bJ8())},
$S:54}
B.bJ8.prototype={
$0(){},
$S:0}
B.bJ7.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).dO(v)
u.z=v>3e7?x:C.lZ}},
$S:0}
B.ctj.prototype={
$3(d,e,f){return D.cnr},
$S:z+3}
B.cti.prototype={
$2(d,e){var x=null,w=this.a.gKY().x
w===$&&A.b()
return A.ca(x,A.y(x,x,C.q,C.q9,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:221}
B.ctk.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jy)return C.a7
x=t===C.abS
t=x?C.dF:C.eA
w=A.a5(999)
v=x?"Ligada":"Desligada"
return new A.N(D.asv,A.bq(u,!0,u,A.fy(!1,u,!0,A.y(u,A.H(A.a([D.aAO,A.y(u,A.h(v,u,u,u,u,A.aL(u,u,x?C.dR:C.c8,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.q,u,u,new A.S(t,u,u,w,u,u,C.z),u,u,u,C.dT,u,u,u)],y.p),C.u,C.h,C.k,0,u),C.q,u,C.ky,E.L_,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbEK(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a8,u),u)},
$S:z+4}
B.cck.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.apF}x=e.c
if(x!=null){w=new B.azG(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jo(new B.ccj(this.a,e))},
$S:z+5}
B.ccj.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b98(u,e)
v.a.toString
x=u.f
v=A.aj(1/0,e.a,e.b)
u=A.aj(1/0,e.c,e.d)
w=A.qy(A.Gr(A.te(C.H,A.aA($.Ib().awy(),x.b,x.a),C.q,C.bj),new A.ag(v,u)),C.x,null)
return w},
$S:98}
B.bjq.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1429}
B.bjr.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xl(d)},
$S:75}
B.bjs.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bsy(d))},
$S:1430}
B.bjt.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bsE(d))},
$S:74}
B.bCY.prototype={
$1(d){return d.c},
$S:1431};(function aliases(){var x=B.alf.prototype
x.aQH=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.afL.prototype,"gDu",0,0,null,["$1$announce","$0"],["Dv","kk"],1,0,0)
w(B.agr.prototype,"gDu","kk",0)
w(B.acd.prototype,"gDu","kk",0)
v(B.ahi.prototype,"gbag","E3",2)
u(B,"dR9","dyX",6)
var t
w(t=B.a5t.prototype,"gbEK","tO",0)
w(t,"geH","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.P,[B.awK,B.Uq,B.y_,B.bCX])
v(A.bE,[B.cO8,B.cO5,B.cO6,B.cO7,B.b6t,B.ccK,B.ciR,B.bJ9,B.ctj,B.ctk,B.cck,B.bjq,B.bjr,B.bjs,B.bjt,B.bCY])
u(B.JD,A.eT)
v(A.J,[B.afK,B.agq,B.Vp,B.a5q])
v(A.a1,[B.aUu,B.aUz,B.aUD,B.aUs])
u(B.afL,B.aUu)
v(A.bU,[B.ccM,B.ccL,B.ccI,B.ccJ,B.ciQ,B.bWq,B.bJ8,B.bJ7])
u(B.agr,B.aUz)
v(A.G,[B.adY,B.aeU,B.aid,B.ajU,B.ajC,B.aHz,B.XM,B.azG])
u(B.acc,A.dK)
u(B.aU8,A.dF)
u(B.acd,B.aU8)
u(B.alf,B.aUD)
u(B.ahi,B.alf)
v(A.cN,[B.cti,B.ccj])
u(B.aG_,A.v1)
u(B.aqz,A.fu)
u(B.aKA,B.aUs)
u(B.a5t,A.d5)
x(B.aU8,A.ew)
x(B.aUu,A.ew)
x(B.aUz,A.ew)
x(B.aUD,A.ew)
w(B.alf,A.i1)
x(B.aUs,A.ew)})()
A.bI(b.typeUniverse,JSON.parse('{"afK":{"J":[],"e":[],"f":[]},"agq":{"J":[],"e":[],"f":[]},"acc":{"J":[],"e":[],"f":[]},"JD":{"J":[],"e":[],"f":[]},"afL":{"a1":["afK"],"ew":[]},"agr":{"a1":["agq"],"ew":[]},"adY":{"G":[],"e":[],"f":[]},"aeU":{"G":[],"e":[],"f":[]},"aid":{"G":[],"e":[],"f":[]},"ajU":{"G":[],"e":[],"f":[]},"ajC":{"G":[],"e":[],"f":[]},"aHz":{"G":[],"e":[],"f":[]},"acd":{"a1":["acc"],"ew":[]},"Vp":{"J":[],"e":[],"f":[]},"XM":{"G":[],"e":[],"f":[]},"ahi":{"a1":["Vp"],"ew":[]},"aG_":{"aY":[]},"a5q":{"J":[],"e":[],"f":[]},"aKA":{"a1":["a5q"],"ew":[]},"a5t":{"d5":["y_"],"aY":[]},"azG":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cH"),r:x("E<~>"),k:x("r<kM>"),x:x("r<fz>"),G:x("r<Uq>"),v:x("r<h1>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(v,c,c?,v?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dM"),Y:x("Uq"),N:x("c"),n:x("jy<y_>"),J:x("lt<mK>"),q:x("dl"),z:x("@"),t:x("t<Uq>?"),g:x("t<@>?"),X:x("P?"),u:x("awK?"),E:x("rA?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aeF=new A.qu("Hoje",22,null)
D.aeH=new A.qu("D\xe1 entrada em",22,null)
D.c6Q=new A.O(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cd5=new A.D("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c6Q,C.a4,null,null,null,null,null,null)
D.bLw=new A.N(C.io,D.cd5,null)
D.ajQ=new A.eC(C.H,null,null,D.bLw,null)
D.apE=new A.mP(C.c8,!0,D.ajQ,null)
D.apF=new A.mP(C.ao,!0,null,null)
D.ar3=new B.aqz(0,0,"noDuplicates")
D.ar4=new B.aqz(1,1,"normal")
D.uZ=new A.k_(0.5,0.5,null,null,C.be,null)
D.asv=new A.X(0,14,0,0)
D.ciN=new A.D("Lanterna",null,C.bX,null,null,null,null,null,null,null)
D.aAO=new A.bx(1,C.al,D.ciN,null)
D.aEw=new A.aZ(C.kY,22,C.y,null,null,null)
D.cp2=new B.aeU("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bRe=new B.Vp(420,!0,null,null)
D.bgc=x([D.cp2,C.V,D.bRe],y.p)
D.bt_=x([C.tX],y.k)
D.aJf=new A.fz("O meu QR",0)
D.Qq=new A.fz("Scannear",0)
D.bxT=x([D.aJf,D.Qq],y.x)
D.aJd=new A.fz("Cobrar",0)
D.byt=x([D.Qq,D.aJd],y.x)
D.csn=x([],y.k)
D.bzV=x([],y.G)
D.bK_=new A.M(16,2)
D.aDh=new A.b3(57911,"MaterialIcons",null,!1)
D.aDG=new A.aZ(D.aDh,null,C.t,null,null,null)
D.bLb=new A.N(C.NC,D.aDG,null)
D.cfj=new A.D("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bX,null,null,null,null,null,null,null)
D.bLq=new A.N(C.qx,D.cfj,null)
D.cjF=new A.D("Sem marca\xe7\xf5es para hoje.",null,C.bX,null,null,null,null,null,null,null)
D.bLS=new A.N(C.eo,D.cjF,null)
D.cdc=new A.D("Entrada",null,C.h_,null,null,null,null,null,null,null)
D.bM0=new A.N(E.O8,D.cdc,null)
D.co4=new B.aG_(null)
D.aqD=new A.t4(D.co4,null,C.aW,null,null)
D.bQA=new A.ez(0,0,0,0,null,null,D.aqD,null)
D.bS5=new A.T("Bilhete",!1)
D.bSB=new A.T("Organizas",!1)
D.bTm=new A.T("Por entrar",!1)
D.bTO=new A.T("Sem bilhete pago",!1)
D.cbn=new A.D("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c_S=new A.bL(D.cbn,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)
D.c4p=new A.O(!0,C.y,null,null,null,null,20,C.F,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c7P=new A.O(!0,C.a_,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.dt,null,null)
D.cal=new A.D("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bX,C.a4,null,null,null,null,null,null)
D.chx=new A.D("Sem liga\xe7\xe3o",null,C.K,null,null,null,null,null,null,null)
D.chV=new A.D("\xc0 procura de um QR\u2026",null,C.i5,null,null,null,null,null,null,null)
D.cjq=new A.D("Um QR para todos os eventos",null,C.K,null,null,null,null,null,null,null)
D.cnf=new B.acc(null)
D.cnr=new B.XM(null)
D.cp3=new B.aeU("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cq9=new B.afK(null)
D.cqo=new B.agq(null)
D.crH=new B.ajC("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["WOhliCcPa1MWM5Qz3fgw2aRBdWo="]=a.current})($__dart_deferred_initializers__);