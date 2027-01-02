((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,B={
dRH(d){var x,w,v=A.aV("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fv(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aO0(w,x)},
cN3(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cN3=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i0("partner_today",y.z),$async$cN3)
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
J.bc(r,new A.aOs([k,n,m,l]))}}p=A.az(J.i(s,"charged_cents"))
p=p==null?null:C.l.G(p)
if(p==null)p=0
o=A.az(J.i(s,"charged_count"))
o=o==null?null:C.l.G(o)
if(o==null)o=0
v=new B.awM(r,p,o)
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
return A.m($async$cN3,w)},
awM:function awM(d,e,f){this.a=d
this.b=e
this.c=f},
dzg(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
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
o.push(new A.aNO(A.da(A.p(m.h(n,"at"))).cZ(),l))}}return new B.Us(h,g,x,w,v,u,r,s,q,p,o)},
cN1(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cN1=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i0("my_entries",y.z),$async$cN1)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ai(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bc(r,B.dzg(q))}v=r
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
return A.m($async$cN1,w)},
dQZ(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbr().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cOe(w)
u=u.ch
u===$&&A.b()
return u.MA(0,"entries-"+w,C.yE).Ot(new B.cOb(d),C.H9,x.$1("user_id"),v,"event_checkins").Ot(new B.cOc(d),C.H9,x.$1("user_id"),v,"booking_arrivals").Ot(new B.cOd(d),C.Ha,x.$1("buyer_id"),v,"event_tickets").Qh(0)},
Us:function Us(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cOe:function cOe(d){this.a=d},
cOb:function cOb(d){this.a=d},
cOc:function cOc(d){this.a=d},
cOd:function cOd(d){this.a=d},
dvP(){return new B.JE(null)},
dhN(d){return C.f.aP(C.j.k(A.hp(d)),2,"0")+":"+C.f.aP(C.j.k(A.hc(d)),2,"0")},
JE:function JE(d){this.a=d},
b6w:function b6w(){},
afO:function afO(d){this.a=d},
afP:function afP(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
ccQ:function ccQ(d){this.a=d},
ccP:function ccP(d){this.a=d},
ccM:function ccM(d,e){this.a=d
this.b=e},
ccO:function ccO(d){this.a=d},
ccN:function ccN(d,e){this.a=d
this.b=e},
agu:function agu(d){this.a=d},
agv:function agv(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
ciU:function ciU(d,e){this.a=d
this.b=e},
ciV:function ciV(d){this.a=d},
ae1:function ae1(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bWu:function bWu(d){this.a=d},
aeY:function aeY(d,e){this.c=d
this.a=e},
aih:function aih(d,e){this.c=d
this.a=e},
ajY:function ajY(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ajG:function ajG(d,e,f){this.c=d
this.d=e
this.a=f},
aHB:function aHB(d,e){this.c=d
this.a=e},
acg:function acg(d){this.a=d},
ach:function ach(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bJc:function bJc(d){this.a=d},
bJb:function bJb(){},
bJa:function bJa(d,e){this.a=d
this.b=e},
aUa:function aUa(){},
aUw:function aUw(){},
aUB:function aUB(){},
Vs:function Vs(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ahm:function ahm(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.eb$=e
_.bF$=f
_.c=_.a=null},
cto:function cto(){},
ctn:function ctn(d,e){this.a=d
this.b=e},
ctp:function ctp(d){this.a=d},
XP:function XP(d){this.a=d},
aG1:function aG1(d){this.a=d},
aUF:function aUF(){},
alj:function alj(){},
aqD:function aqD(d,e,f){this.c=d
this.a=e
this.b=f},
dz6(d,e){},
a5u:function a5u(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aKC:function aKC(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cco:function cco(d){this.a=d},
ccn:function ccn(d,e){this.a=d
this.b=e},
aUu:function aUu(){},
dz3(d,e){var x=null,w=d===D.ar3?250:0
return new B.a5x(d,w,e,new A.lt(x,x,y.J),new B.y_(x,C.BA,x,!1,!1,C.aW,C.jy,1),$.ab())},
a5x:function a5x(d,e,f,g,h,i){var _=this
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
bjt:function bjt(d){this.a=d},
bju:function bju(d){this.a=d},
bjv:function bjv(d){this.a=d},
bjw:function bjw(d){this.a=d},
y_:function y_(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
azI:function azI(d){this.a=d},
bD_:function bD_(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bD0:function bD0(){}},D,G,E,H,I,K,L,M,N
J=c[1]
A=c[0]
C=c[2]
F=c[269]
B=a.updateHolder(c[13],B)
D=c[266]
G=c[82]
E=c[272]
H=c[268]
I=c[120]
K=c[220]
L=c[270]
M=c[267]
N=c[271]
B.awM.prototype={}
B.Us.prototype={}
B.JE.prototype={
ba(d,e){var x=y.E
return e.F(A.cL($.bf(),new B.b6w(),y.D,x),x)===C.dj?D.cqq:D.cqb}}
B.afO.prototype={
P(){return new B.afP()}}
B.afP.prototype={
af(){var x=this
x.ar()
$.ay.b_$.push(x)
x.kk()
x.r=B.dQZ(new B.ccQ(x))},
m(){var x,w,v=this
$.ay.ix(v)
x=v.w
if(x!=null)x.aL(0)
x=v.r
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yh(x)}v.a9()},
nf(d){if(d===C.ex)this.kk()},
Dw(d){return this.b8l(d)},
kk(){return this.Dw(!1)},
b8l(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$Dw=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.F(y.N,y.Y)
o=u.e
o=J.ai(o==null?D.bzV:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cN1(),$async$Dw)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.ccM(u,s))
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
return A.m($async$Dw,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gDv(),n=q.d,m=n?1:0
if(n)n=D.bgb
else{n=y.p
x=A.a([D.cnh,C.jn,D.aeG,C.aC],n)
w=p==null
if(w&&!q.f)x.push(M.a9d)
else if(w)x.push(new B.aih(o,null))
else if(J.dC(p))x.push(D.bLr)
else{w=A.a([],n)
for(v=A.cZ(p,0,y.Y),u=J.ai(v.a),t=v.b,v=new A.b8(u,t,A.u(v).i("b8<1>"));v.q();){s=v.c
s=s>=0?new A.T(t+s,u.gD(u)):A.ah(A.bD())
r=A.a([],n)
if(s.a>0)r.push(D.uX)
r.push(new B.aHB(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.ae1(o,D.bxU,m,new B.ccO(q),n,null)}}
B.agu.prototype={
P(){return new B.agv()}}
B.agv.prototype={
af(){this.ar()
$.ay.b_$.push(this)
this.kk()},
m(){$.ay.ix(this)
this.a9()},
nf(d){if(d===C.ex)this.kk()},
kk(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cN3(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.ciU(u,t))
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
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gDv(),k=y.p,j=A.a([D.cp5,C.V,new B.Vs(290,!1,l,n),C.jn,D.aeE,C.aC],k),i=m==null
if(i&&!o.e)j.push(H.a9a)
else if(i)j.push(new B.aih(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bLT)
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
t=p}C.e.n(i,A.a([D.uX,new B.ajY(s,r,t,q>0,n,n)],k))}i.push(D.uX)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.ajY("Cobrado hoje",k,n,!1,G.cMo(m.b),n))
i.push(D.uX)
C.e.n(j,i)}return new B.ae1(l,D.byu,0,new B.ciV(o),j,n)}}
B.ae1.prototype={
t(d){var x=this,w=null,v=A.aP(d,C.b3,y.w).w
return A.cS(w,C.bv,A.bG(!0,A.FY(A.db(A.a([new A.N(C.im,new A.dh(C.bk,w,w,A.kc(C.fp,!1,new B.bWu(d),"Voltar"),w),w),D.bM1,C.ad,A.EM(!1,x.f,x.e,x.d),C.bo,new A.N(C.bF,A.w(x.r,C.E,C.h,C.k),w)],y.p),w,new A.X(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a0,!1),!0,w)}}
B.aeY.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.K,x,x)}}
B.aih.prototype={
t(d){var x=null
return new A.N(C.qw,A.w(A.a([D.can,new A.ao(A.cU(C.tq,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.k),x)}}
B.ajY.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.h(x.c,w,w,w,w,C.a3,w,w)],v),t=x.d
if(t.length!==0)u.push(A.h(t,w,w,w,w,C.K,w,w))
v=A.a([A.Z(A.w(u,C.G,C.h,C.k),1),C.ag],v)
u=x.e
if(u!=null){t=x.f?$.aC:C.y
v.push(A.y(w,A.h(u,w,w,w,w,C.zs,w,w),C.q,t,w,w,w,w,w,C.dS,w,w,w))}u=x.r
if(u!=null)v.push(A.h(u,w,w,w,w,C.a3,w,w))
return new A.N(C.ck,A.H(v,C.u,C.h,C.k,0,w),w)}}
B.ajG.prototype={
t(d){var x=null,w=this.d?$.aC:C.y
return A.y(x,A.h(this.c,x,x,x,x,C.zs,x,x),C.q,w,x,x,x,x,x,C.dS,x,x,x)}}
B.aHB.prototype={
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
if(k!=null)s=new A.T("Entrou \xe0s "+B.dhN(k),!0)
else if(t!=null){k=new A.T("Chegou \xe0s "+B.dhN(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bTP
else if(x)k=D.bSC
else k=m.f?D.bS6:D.bTn
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.y(C.H,j?D.aEv:A.w(A.a([A.h(""+A.aw(l),n,n,n,n,D.c4r,n,n),C.aJ,A.h(C.b8[A.ap(l)-1].toUpperCase(),n,n,n,n,F.tn,n,n)],y.p),C.u,C.h,C.I),C.q,C.ak,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.h(m.b,n,n,n,n,C.a3,n,n)],x)
if(u.length!==0)w.push(new A.N(L.NE,A.h(u,n,n,n,n,C.K,n,n),n))
return new A.N(C.eo,A.H(A.a([k,C.d3,A.Z(A.w(w,C.G,C.h,C.k),1),C.ag,new B.ajG(o,q,n)],x),C.u,C.h,C.k,0,n),n)}}
B.acg.prototype={
P(){return new B.ach(new A.aa(Date.now(),0,!1),C.lZ)}}
B.ach.prototype={
af(){var x=this
x.ar()
$.ay.b_$.push(x)
x.kk()
x.as=A.q4(C.hL,new B.bJc(x))},
m(){var x,w=this
$.ay.ix(w)
x=w.Q
if(x!=null)x.aL(0)
x=w.as
if(x!=null)x.aL(0)
w.a9()},
nf(d){var x
if(d===C.ex)this.kk()
else if(d===C.ng){x=this.Q
if(x!=null)x.aL(0)}},
kk(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aL(0)
x=3
return A.d(A.aWC(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bJa(u,t))
s=t==null?null:t.b
if(s==null)s=C.kL
u.Q=A.df(s,u.gDv())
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
s=A.H(A.a([new A.cf(x,52,s,!1,!0,p),C.ae,A.Z(A.w(A.a([A.h(w,1,C.P,p,p,C.c6,p,p),D.cjs],r),C.G,C.h,C.k),1)],r),C.u,C.h,C.k,0,p)
m=!m
if(m)x=A.axW(C.t,A.jV("/q/"+n.a),C.yu,C.yv,C.a0,"C\xf3digo QR da conta",t)
else x=q.x?A.BD(0,t,0,t):A.cc(A.w(A.a([C.aEG,C.aC,D.chz,new A.ao(A.cU(C.tq,p,p,q.gDv(),p,p),p)],r),C.u,C.h,C.I),p,p)
x=A.a([s,C.bo,A.cc(A.aA(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.bz,A.y(C.bk,A.asm(C.H,A.y(p,p,C.q,C.q8,p,p,p,p,p,p,p,p,p),p,u),C.q,C.be,p,p,p,4,p,p,p,p,p),C.M,A.H(A.a([A.Z(A.h("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c7R,p,p),1),D.crJ],r),C.u,C.h,C.k,0,p)],r))
return A.w(x,C.E,C.h,C.k)}}
B.aUa.prototype={}
B.aUw.prototype={}
B.aUB.prototype={}
B.Vs.prototype={
P(){return new B.ahm(B.dz3(D.ar2,D.bsZ),null,null)}}
B.ahm.prototype={
gKY(){var x,w=this,v=w.e
if(v===$){x=A.ct(null,N.Nq,null,null,w)
w.e!==$&&A.b0()
w.e=x
v=x}return v},
af(){this.ar()
$.ay.b_$.push(this)},
bZ(){var x,w,v=this
v.dL()
x=v.c
x.toString
if(A.aP(x,null,y.w).w.ax)v.gKY().d_(0)
else{x=v.gKY()
w=x.r
if(!(w!=null&&w.a!=null))x.aDq(0,!0)}},
nf(d){if(this.f)return
if(d===C.ex)this.d.jC(0)
else if(d===C.ng)this.d.d_(0)},
m(){var x=this
$.ay.ix(x)
x.gKY().m()
x.d.m()
x.aQI()},
E4(d){return this.bai(d)},
bai(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$E4=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dRH(t)
if(p==null){s=u.c.O(y.q).f
s.Yr()
s.a3(D.c_U)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.d_(0),$async$E4)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ac(r).ad(m,null,y.X),$async$E4)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jC(0),$async$E4)
case 5:case 1:return A.l(v,w)}})
return A.m($async$E4,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a5(16),s=x.d,r=y.p,q=A.cc(A.aA(A.bH(C.ar,A.a([D.bQB,A.eX(x.gKY(),new B.ctn(x,u),w)],r),C.x,C.ay,w),u,u),w,w),p=A.a5(999)
r=A.a([A.iz(t,A.aA(A.bH(C.ar,A.a([C.hc,new B.a5u(s,x.gbah(),new B.cto(),w),q,A.c9(16,A.cc(A.y(w,D.chX,C.q,w,w,new A.S(C.t,w,A.b_(C.be,1),p,w,w,C.z),w,w,w,C.dS,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.dh,w),v,w))],r)
if(x.a.d)r.push(new A.jz(s,new B.ctp(x),w,w,y.n))
return A.w(r,C.E,C.h,C.k)}}
B.XP.prototype={
t(d){return D.apD}}
B.aG1.prototype={
aZ(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aD(),m=A.ba()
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
u.Aw(D.bK0,C.ld)
u.ao(new A.cW(44,2))
d.dF(u,m)
u=new A.cI(n,C.aO,o,o,A.a([],v))
t=x-44
u.ao(new A.f9(t,2))
s=x-16
u.ao(new A.cW(s,2))
r=x-2
u.Aw(new A.L(r,16),C.ld)
u.ao(new A.cW(r,44))
d.dF(u,m)
u=new A.cI(n,C.aO,o,o,A.a([],v))
q=w-44
u.ao(new A.f9(r,q))
p=w-16
u.ao(new A.cW(r,p))
r=w-2
u.Aw(new A.L(s,r),C.ld)
u.ao(new A.cW(t,r))
d.dF(u,m)
v=new A.cI(n,C.aO,o,o,A.a([],v))
v.ao(new A.f9(44,r))
v.ao(new A.cW(16,r))
v.Aw(new A.L(2,p),C.ld)
v.ao(new A.cW(2,q))
d.dF(v,m)},
e2(d){return!1}}
B.aUF.prototype={}
B.alj.prototype={
m(){var x=this,w=x.bF$
if(w!=null)w.a1(0,x.gh3())
x.bF$=null
x.a9()},
bT(){this.cv()
this.cR()
this.h4()}}
B.aqD.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a5u.prototype={
P(){return new B.aKC()}}
B.aKC.prototype={
b99(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.jz(x,new B.cco(this),null,null,y.n)},
YB(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$YB=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hg(t,A.u(t).i("hg<1>")).YP(s.d,!1,B.dRj())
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
nf(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.y4}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jC(0)
break
case 2:w.d_(0)
break}}}
B.aUu.prototype={}
B.a5x.prototype={
bk1(){var x=this
x.CW=$.Ic().gawt().YP(new B.bjt(x),!1,new B.bju(x))
x.cx=$.Ic().gaE_().le(new B.bjv(x))
x.cy=$.Ic().gaF4().le(new B.bjw(x))},
b9u(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aL(0)
w=x.cx
if(w!=null)w.aL(0)
w=x.cy
if(w!=null)w.aL(0)
x.cy=x.cx=x.CW=null
w=x.a
x.sv(0,w.bsV(!1,w.r===C.jy?C.jy:C.abQ))
return!0},
jC(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jC=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.xZ(C.y3,A.xY(null,null,C.y3.geW(0))))
if(s.a.e){x=1
break}r=C.BA
q=new B.bD_(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bk1()
x=7
return A.d($.Ic().ln(0,q),$async$jC)
case 7:p=f
if(!s.db)s.sv(0,s.a.btg(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tE){o=m
if(!s.db)s.sv(0,s.a.bti(C.BA,o,!0,!1,C.aW,C.jy,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jC,w)},
d_(d){var x=0,w=A.n(y.H),v=this
var $async$d_=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b9u()?2:3
break
case 2:x=4
return A.d($.Ic().d_(0),$async$d_)
case 4:case 3:return A.l(null,w)}})
return A.m($async$d_,w)},
tO(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tO=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ah(A.xZ(C.a1N,A.xY(null,null,C.a1N.geW(0))))
if(u.db)A.ah(A.xZ(C.y3,A.xY(null,null,C.y3.geW(0))))
if(!t.e){x=1
break}if(t.r===C.jy){x=1
break}x=3
return A.d($.Ic().tO(),$async$tO)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tO,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.hg()
x=3
return A.d($.Ic().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.y_.prototype={
MQ(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.y_(w,v,f,u,t,s,r,k==null?x.w:k)},
bsV(d,e){var x=null
return this.MQ(x,x,x,x,d,x,e,x)},
btg(d,e,f,g,h,i){return this.MQ(d,e,null,f,g,h,i,null)},
bti(d,e,f,g,h,i,j){return this.MQ(null,d,e,f,g,h,i,j)},
bsF(d){var x=null
return this.MQ(x,x,x,x,x,x,x,d)},
bsz(d){var x=null
return this.MQ(x,x,x,x,x,x,d,x)}}
B.azI.prototype={
t(d){var x=null,w=A.a([D.bLc],y.p)
w.push(A.h(C.k6.geW(0),x,x,x,x,C.aay,x,x))
return A.jZ(A.cc(A.w(w,C.u,C.h,C.I),x,x),C.ao,!0)}}
B.bD_.prototype={
a_q(){var x,w,v=this,u=A.F(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("am<1,v>")
x=A.W(new A.am(x,new B.bD0(),w),w.i("aS.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:B})","E<~>(mK)","XP(M,tE,e?)","cr(M,y_,e?)","e(M,y_,e?)","~(P,cj)"])
B.cOe.prototype={
$1(d){return new I.FI(K.yp,d,this.a)},
$S:1431}
B.cOb.prototype={
$1(d){return this.a.$0()},
$S:146}
B.cOc.prototype={
$1(d){return this.a.$0()},
$S:146}
B.cOd.prototype={
$1(d){return this.a.$0()},
$S:146}
B.b6w.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:116}
B.ccQ.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aL(0)
x.w=A.df(C.e0,new B.ccP(x))},
$S:0}
B.ccP.prototype={
$0(){return this.a.Dw(!0)},
$S:0}
B.ccM.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.ccO.prototype={
$1(d){var x=this.a
return x.p(new B.ccN(x,d))},
$S:11}
B.ccN.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.ciU.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.ciV.prototype={
$1(d){if(d===1)this.a.R1()},
$S:11}
B.bWu.prototype={
$0(){return A.i5(this.a,!1)},
$S:0}
B.bJc.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bJb())},
$S:52}
B.bJb.prototype={
$0(){},
$S:0}
B.bJa.prototype={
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
B.cto.prototype={
$3(d,e,f){return D.cnt},
$S:z+3}
B.ctn.prototype={
$2(d,e){var x=null,w=this.a.gKY().x
w===$&&A.b()
return A.c9(x,A.y(x,x,C.q,C.q8,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:222}
B.ctp.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jy)return C.a9
x=t===C.abR
t=x?C.dE:C.eA
w=A.a5(999)
v=x?"Ligada":"Desligada"
return new A.N(D.asu,A.bq(u,!0,u,A.fy(!1,u,!0,A.y(u,A.H(A.a([D.aAN,A.y(u,A.h(v,u,u,u,u,A.aL(u,u,x?C.dQ:C.c8,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.q,u,u,new A.S(t,u,u,w,u,u,C.z),u,u,u,C.dS,u,u,u)],y.p),C.u,C.h,C.k,0,u),C.q,u,C.kx,E.KY,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbEL(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a8,u),u)},
$S:z+4}
B.cco.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.apE}x=e.c
if(x!=null){w=new B.azI(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jo(new B.ccn(this.a,e))},
$S:z+5}
B.ccn.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b99(u,e)
v.a.toString
x=u.f
v=A.aj(1/0,e.a,e.b)
u=A.aj(1/0,e.c,e.d)
w=A.qy(A.Gs(A.te(C.H,A.aA($.Ic().awy(),x.b,x.a),C.q,C.bj),new A.ag(v,u)),C.x,null)
return w},
$S:103}
B.bjt.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1432}
B.bju.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xm(d)},
$S:76}
B.bjv.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bsz(d))},
$S:1433}
B.bjw.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bsF(d))},
$S:75}
B.bD0.prototype={
$1(d){return d.c},
$S:1434};(function aliases(){var x=B.alj.prototype
x.aQI=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.afP.prototype,"gDv",0,0,null,["$1$announce","$0"],["Dw","kk"],1,0,0)
w(B.agv.prototype,"gDv","kk",0)
w(B.ach.prototype,"gDv","kk",0)
v(B.ahm.prototype,"gbah","E4",2)
u(B,"dRj","dz6",6)
var t
w(t=B.a5x.prototype,"gbEL","tO",0)
w(t,"geH","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.P,[B.awM,B.Us,B.y_,B.bD_])
v(A.bF,[B.cOe,B.cOb,B.cOc,B.cOd,B.b6w,B.ccO,B.ciV,B.bJc,B.cto,B.ctp,B.cco,B.bjt,B.bju,B.bjv,B.bjw,B.bD0])
u(B.JE,A.eT)
v(A.J,[B.afO,B.agu,B.Vs,B.a5u])
v(A.a1,[B.aUw,B.aUB,B.aUF,B.aUu])
u(B.afP,B.aUw)
v(A.bU,[B.ccQ,B.ccP,B.ccM,B.ccN,B.ciU,B.bWu,B.bJb,B.bJa])
u(B.agv,B.aUB)
v(A.G,[B.ae1,B.aeY,B.aih,B.ajY,B.ajG,B.aHB,B.XP,B.azI])
u(B.acg,A.dK)
u(B.aUa,A.dF)
u(B.ach,B.aUa)
u(B.alj,B.aUF)
u(B.ahm,B.alj)
v(A.cN,[B.ctn,B.ccn])
u(B.aG1,A.v1)
u(B.aqD,A.fu)
u(B.aKC,B.aUu)
u(B.a5x,A.d5)
x(B.aUa,A.ew)
x(B.aUw,A.ew)
x(B.aUB,A.ew)
x(B.aUF,A.ew)
w(B.alj,A.i1)
x(B.aUu,A.ew)})()
A.bI(b.typeUniverse,JSON.parse('{"afO":{"J":[],"e":[],"f":[]},"agu":{"J":[],"e":[],"f":[]},"acg":{"J":[],"e":[],"f":[]},"JE":{"J":[],"e":[],"f":[]},"afP":{"a1":["afO"],"ew":[]},"agv":{"a1":["agu"],"ew":[]},"ae1":{"G":[],"e":[],"f":[]},"aeY":{"G":[],"e":[],"f":[]},"aih":{"G":[],"e":[],"f":[]},"ajY":{"G":[],"e":[],"f":[]},"ajG":{"G":[],"e":[],"f":[]},"aHB":{"G":[],"e":[],"f":[]},"ach":{"a1":["acg"],"ew":[]},"Vs":{"J":[],"e":[],"f":[]},"XP":{"G":[],"e":[],"f":[]},"ahm":{"a1":["Vs"],"ew":[]},"aG1":{"aY":[]},"a5u":{"J":[],"e":[],"f":[]},"aKC":{"a1":["a5u"],"ew":[]},"a5x":{"d5":["y_"],"aY":[]},"azI":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cH"),r:x("E<~>"),k:x("r<kM>"),x:x("r<fz>"),G:x("r<Us>"),v:x("r<h0>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(v,c,c?,v?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dM"),Y:x("Us"),N:x("c"),n:x("jz<y_>"),J:x("lt<mK>"),q:x("dm"),z:x("@"),t:x("t<Us>?"),g:x("t<@>?"),X:x("P?"),u:x("awM?"),E:x("rA?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aeE=new A.qu("Hoje",22,null)
D.aeG=new A.qu("D\xe1 entrada em",22,null)
D.c6S=new A.O(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cd7=new A.D("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c6S,C.a4,null,null,null,null,null,null)
D.bLx=new A.N(C.io,D.cd7,null)
D.ajP=new A.eE(C.H,null,null,D.bLx,null)
D.apD=new A.mP(C.c8,!0,D.ajP,null)
D.apE=new A.mP(C.ao,!0,null,null)
D.ar2=new B.aqD(0,0,"noDuplicates")
D.ar3=new B.aqD(1,1,"normal")
D.uX=new A.k0(0.5,0.5,null,null,C.be,null)
D.asu=new A.X(0,14,0,0)
D.ciP=new A.D("Lanterna",null,C.bX,null,null,null,null,null,null,null)
D.aAN=new A.bx(1,C.al,D.ciP,null)
D.aEv=new A.aZ(C.kX,22,C.y,null,null,null)
D.cp4=new B.aeY("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bRf=new B.Vs(420,!0,null,null)
D.bgb=x([D.cp4,C.V,D.bRf],y.p)
D.bsZ=x([C.tW],y.k)
D.aJe=new A.fz("O meu QR",0)
D.Qp=new A.fz("Scannear",0)
D.bxU=x([D.aJe,D.Qp],y.x)
D.aJc=new A.fz("Cobrar",0)
D.byu=x([D.Qp,D.aJc],y.x)
D.csp=x([],y.k)
D.bzV=x([],y.G)
D.bK0=new A.L(16,2)
D.aDg=new A.b3(57911,"MaterialIcons",null,!1)
D.aDF=new A.aZ(D.aDg,null,C.t,null,null,null)
D.bLc=new A.N(C.NB,D.aDF,null)
D.cfl=new A.D("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bX,null,null,null,null,null,null,null)
D.bLr=new A.N(C.qw,D.cfl,null)
D.cjH=new A.D("Sem marca\xe7\xf5es para hoje.",null,C.bX,null,null,null,null,null,null,null)
D.bLT=new A.N(C.eo,D.cjH,null)
D.cde=new A.D("Entrada",null,C.h_,null,null,null,null,null,null,null)
D.bM1=new A.N(E.O7,D.cde,null)
D.co6=new B.aG1(null)
D.aqC=new A.t4(D.co6,null,C.aW,null,null)
D.bQB=new A.ez(0,0,0,0,null,null,D.aqC,null)
D.bS6=new A.T("Bilhete",!1)
D.bSC=new A.T("Organizas",!1)
D.bTn=new A.T("Por entrar",!1)
D.bTP=new A.T("Sem bilhete pago",!1)
D.cbp=new A.D("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c_U=new A.bL(D.cbp,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)
D.c4r=new A.O(!0,C.y,null,null,null,null,20,C.F,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c7R=new A.O(!0,C.a_,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.dt,null,null)
D.can=new A.D("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bX,C.a4,null,null,null,null,null,null)
D.chz=new A.D("Sem liga\xe7\xe3o",null,C.K,null,null,null,null,null,null,null)
D.chX=new A.D("\xc0 procura de um QR\u2026",null,C.i5,null,null,null,null,null,null,null)
D.cjs=new A.D("Um QR para todos os eventos",null,C.K,null,null,null,null,null,null,null)
D.cnh=new B.acg(null)
D.cnt=new B.XP(null)
D.cp5=new B.aeY("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cqb=new B.afO(null)
D.cqq=new B.agu(null)
D.crJ=new B.ajG("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["Rnf886WkKsf8trtduotUB02v840="]=a.current})($__dart_deferred_initializers__);