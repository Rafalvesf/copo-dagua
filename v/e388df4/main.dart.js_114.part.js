((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,B={
dQL(d){var x,w,v=A.aV("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fv(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aNL(w,x)},
cMr(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cMr=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i0("partner_today",y.z),$async$cMr)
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
l=A.ay(J.i(q,"people"))
l=l==null?null:C.l.G(l)
k=A.ay(J.i(q,"arrived"))
k=k==null?null:C.l.G(k)
if(k==null)k=0
J.bf(r,new A.aOc([k,n,m,l]))}}p=A.ay(J.i(s,"charged_cents"))
p=p==null?null:C.l.G(p)
if(p==null)p=0
o=A.ay(J.i(s,"charged_count"))
o=o==null?null:C.l.G(o)
if(o==null)o=0
v=new B.awz(r,p,o)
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
return A.m($async$cMr,w)},
awz:function awz(d,e,f){this.a=d
this.b=e
this.c=f},
dyn(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
g=A.p(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cQ(A.p(x==null?"":x))
w=A.x(j.h(d,"location"))
v=J.o(j.h(d,"role"),"organizer")
u=J.o(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.x(J.i(i,"status")):k
if(s){s=A.ay(J.i(i,"quantity"))
s=s==null?k:C.l.G(s)
if(s==null)s=1}else s=1
q=A.ay(j.h(d,"table"))
q=q==null?k:C.l.G(q)
p=j.h(d,"checked_in_at")
p=A.cQ(A.p(p==null?"":p))
p=p==null?k:p.cY()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.ai(j==null?C.ai:j)
while(j.q()){n=j.gD(j)
if(t.b(n)&&A.cQ(A.p(J.i(n,"at")))!=null){m=J.a7(n)
l=m.h(n,"partner")
l=A.p(l==null?"Parceiro":l)
o.push(new A.aNy(A.da(A.p(m.h(n,"at"))).cY(),l))}}return new B.Ul(h,g,x,w,v,u,r,s,q,p,o)},
cMp(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cMp=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i0("my_entries",y.z),$async$cMp)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ai(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bf(r,B.dyn(q))}v=r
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
return A.m($async$cMp,w)},
dQ2(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbr().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cNC(w)
u=u.ch
u===$&&A.b()
return u.Mz(0,"entries-"+w,C.yC).Ot(new B.cNz(d),C.H8,x.$1("user_id"),v,"event_checkins").Ot(new B.cNA(d),C.H8,x.$1("user_id"),v,"booking_arrivals").Ot(new B.cNB(d),C.H9,x.$1("buyer_id"),v,"event_tickets").Qh(0)},
Ul:function Ul(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cNC:function cNC(d){this.a=d},
cNz:function cNz(d){this.a=d},
cNA:function cNA(d){this.a=d},
cNB:function cNB(d){this.a=d},
duW(){return new B.JA(null)},
dh_(d){return C.f.aP(C.j.k(A.hp(d)),2,"0")+":"+C.f.aP(C.j.k(A.hc(d)),2,"0")},
JA:function JA(d){this.a=d},
b6d:function b6d(){},
afz:function afz(d){this.a=d},
afA:function afA(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
ccm:function ccm(d){this.a=d},
ccl:function ccl(d){this.a=d},
cci:function cci(d,e){this.a=d
this.b=e},
cck:function cck(d){this.a=d},
ccj:function ccj(d,e){this.a=d
this.b=e},
agf:function agf(d){this.a=d},
agg:function agg(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
ciq:function ciq(d,e){this.a=d
this.b=e},
cir:function cir(d){this.a=d},
adN:function adN(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bW7:function bW7(d){this.a=d},
aeJ:function aeJ(d,e){this.c=d
this.a=e},
ai2:function ai2(d,e){this.c=d
this.a=e},
ajJ:function ajJ(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ajr:function ajr(d,e,f){this.c=d
this.d=e
this.a=f},
aHl:function aHl(d,e){this.c=d
this.a=e},
ac1:function ac1(d){this.a=d},
ac2:function ac2(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bIS:function bIS(d){this.a=d},
bIR:function bIR(){},
bIQ:function bIQ(d,e){this.a=d
this.b=e},
aTV:function aTV(){},
aUg:function aUg(){},
aUl:function aUl(){},
Vj:function Vj(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ah7:function ah7(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.eb$=e
_.bF$=f
_.c=_.a=null},
csP:function csP(){},
csO:function csO(d,e){this.a=d
this.b=e},
csQ:function csQ(d){this.a=d},
XG:function XG(d){this.a=d},
aFO:function aFO(d){this.a=d},
aUp:function aUp(){},
al4:function al4(){},
aqn:function aqn(d,e,f){this.c=d
this.a=e
this.b=f},
dyd(d,e){},
a5h:function a5h(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aKm:function aKm(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cbV:function cbV(d){this.a=d},
cbU:function cbU(d,e){this.a=d
this.b=e},
aUe:function aUe(){},
dya(d,e){var x=null,w=d===D.ar_?250:0
return new B.a5k(d,w,e,new A.lr(x,x,y.J),new B.xZ(x,C.By,x,!1,!1,C.aW,C.jx,1),$.ab())},
a5k:function a5k(d,e,f,g,h,i){var _=this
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
bja:function bja(d){this.a=d},
bjb:function bjb(d){this.a=d},
bjc:function bjc(d){this.a=d},
bjd:function bjd(d){this.a=d},
xZ:function xZ(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
azv:function azv(d){this.a=d},
bCF:function bCF(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bCG:function bCG(){}},D,G,E,H,I,K,L,M,N
J=c[1]
A=c[0]
C=c[2]
F=c[267]
B=a.updateHolder(c[13],B)
D=c[264]
G=c[82]
E=c[270]
H=c[266]
I=c[119]
K=c[219]
L=c[268]
M=c[265]
N=c[269]
B.awz.prototype={}
B.Ul.prototype={}
B.JA.prototype={
ba(d,e){var x=y.E
return e.F(A.cK($.be(),new B.b6d(),y.D,x),x)===C.di?D.cqg:D.cq1}}
B.afz.prototype={
P(){return new B.afA()}}
B.afA.prototype={
ah(){var x=this
x.av()
$.az.b_$.push(x)
x.kk()
x.r=B.dQ2(new B.ccm(x))},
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
Du(d){return this.b8j(d)},
kk(){return this.Du(!1)},
b8j(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$Du=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.F(y.N,y.Y)
o=u.e
o=J.ai(o==null?D.bzQ:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cMp(),$async$Du)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.cci(u,s))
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
return A.m($async$Du,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gDt(),n=q.d,m=n?1:0
if(n)n=D.bg7
else{n=y.p
x=A.a([D.cn7,C.jm,D.aeF,C.aC],n)
w=p==null
if(w&&!q.f)x.push(M.a9d)
else if(w)x.push(new B.ai2(o,null))
else if(J.dB(p))x.push(D.bLk)
else{w=A.a([],n)
for(v=A.cZ(p,0,y.Y),u=J.ai(v.a),t=v.b,v=new A.bb(u,t,A.u(v).i("bb<1>"));v.q();){s=v.c
s=s>=0?new A.T(t+s,u.gD(u)):A.ah(A.bF())
r=A.a([],n)
if(s.a>0)r.push(D.uX)
r.push(new B.aHl(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.adN(o,D.bxO,m,new B.cck(q),n,null)}}
B.agf.prototype={
P(){return new B.agg()}}
B.agg.prototype={
ah(){this.av()
$.az.b_$.push(this)
this.kk()},
m(){$.az.iw(this)
this.a9()},
ne(d){if(d===C.ew)this.kk()},
kk(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cMr(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.ciq(u,t))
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
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gDt(),k=y.p,j=A.a([D.coW,C.V,new B.Vj(290,!1,l,n),C.jm,D.aeD,C.aC],k),i=m==null
if(i&&!o.e)j.push(H.a9a)
else if(i)j.push(new B.ai2(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bLM)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u].a
s=t[1]
r=A.a([],v)
q=t[2]
if(q!=null)r.push(q)
q=t[3]
if(q!=null)r.push(q===1?"1 pessoa":A.p(q)+" pessoas")
r=C.e.a_(r,", ")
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
t=p}C.e.n(i,A.a([D.uX,new B.ajJ(s,r,t,q>0,n,n)],k))}i.push(D.uX)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.ajJ("Cobrado hoje",k,n,!1,G.cLN(m.b),n))
i.push(D.uX)
C.e.n(j,i)}return new B.adN(l,D.byp,0,new B.cir(o),j,n)}}
B.adN.prototype={
t(d){var x=this,w=null,v=A.aP(d,C.b2,y.w).w
return A.cT(w,C.bw,A.bG(!0,A.FT(A.db(A.a([new A.P(C.im,new A.dn(C.bk,w,w,A.kb(C.fo,!1,new B.bW7(d),"Voltar"),w),w),D.bLV,C.ad,A.EH(!1,x.f,x.e,x.d),C.bn,new A.P(C.bD,A.w(x.r,C.E,C.h,C.k),w)],y.p),w,new A.a_(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a_,!1),!0,w)}}
B.aeJ.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.K,x,x)}}
B.ai2.prototype={
t(d){var x=null
return new A.P(C.qu,A.w(A.a([D.cae,new A.ao(A.cU(C.tp,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.k),x)}}
B.ajJ.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.h(x.c,w,w,w,w,C.a3,w,w)],v),t=x.d
if(t.length!==0)u.push(A.h(t,w,w,w,w,C.K,w,w))
v=A.a([A.Y(A.w(u,C.G,C.h,C.k),1),C.ag],v)
u=x.e
if(u!=null){t=x.f?$.aC:C.y
v.push(A.y(w,A.h(u,w,w,w,w,C.zq,w,w),C.q,t,w,w,w,w,w,C.dS,w,w,w))}u=x.r
if(u!=null)v.push(A.h(u,w,w,w,w,C.a3,w,w))
return new A.P(C.ck,A.H(v,C.u,C.h,C.k,0,w),w)}}
B.ajr.prototype={
t(d){var x=null,w=this.d?$.aC:C.y
return A.y(x,A.h(this.c,x,x,x,x,C.zq,x,x),C.q,w,x,x,x,x,x,C.dS,x,x,x)}}
B.aHl.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.cl[A.e2(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.p(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.a_(k,", ")
k=m.z
t=k.length===0?n:C.e.ga6(k)
k=m.y
if(k!=null)s=new A.T("Entrou \xe0s "+B.dh_(k),!0)
else if(t!=null){k=new A.T("Chegou \xe0s "+B.dh_(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bTG
else if(x)k=D.bSt
else k=m.f?D.bRY:D.bTe
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.y(C.H,j?D.aEr:A.w(A.a([A.h(""+A.aw(l),n,n,n,n,D.c4i,n,n),C.aJ,A.h(C.b8[A.ap(l)-1].toUpperCase(),n,n,n,n,F.tm,n,n)],y.p),C.u,C.h,C.I),C.q,C.am,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.h(m.b,n,n,n,n,C.a3,n,n)],x)
if(u.length!==0)w.push(new A.P(L.NC,A.h(u,n,n,n,n,C.K,n,n),n))
return new A.P(C.eo,A.H(A.a([k,C.d3,A.Y(A.w(w,C.G,C.h,C.k),1),C.ag,new B.ajr(o,q,n)],x),C.u,C.h,C.k,0,n),n)}}
B.ac1.prototype={
P(){return new B.ac2(new A.aa(Date.now(),0,!1),C.lX)}}
B.ac2.prototype={
ah(){var x=this
x.av()
$.az.b_$.push(x)
x.kk()
x.as=A.rv(C.hK,new B.bIS(x))},
m(){var x,w=this
$.az.iw(w)
x=w.Q
if(x!=null)x.aL(0)
x=w.as
if(x!=null)x.aL(0)
w.a9()},
ne(d){var x
if(d===C.ew)this.kk()
else if(d===C.ne){x=this.Q
if(x!=null)x.aL(0)}},
kk(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aL(0)
x=3
return A.d(A.aWm(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bIQ(u,t))
s=t==null?null:t.b
if(s==null)s=C.kK
u.Q=A.df(s,u.gDt())
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gR().F($.be(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.c9(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.l.eC(C.j.aM(x,1000)/1000)
u=C.l.af(C.j.aM(x,1000)/C.j.aM(q.z.a,1000),0,1)
t=C.l.af(A.aP(d,C.dm,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.H(A.a([new A.cd(x,52,s,!1,!0,p),C.ae,A.Y(A.w(A.a([A.h(w,1,C.P,p,p,C.c6,p,p),D.cji],r),C.G,C.h,C.k),1)],r),C.u,C.h,C.k,0,p)
m=!m
if(m)x=A.axJ(C.t,A.jV("/q/"+n.a),C.ys,C.yt,C.a_,"C\xf3digo QR da conta",t)
else x=q.x?A.BA(0,t,0,t):A.c9(A.w(A.a([C.aEC,C.aC,D.chp,new A.ao(A.cU(C.tp,p,p,q.gDt(),p,p),p)],r),C.u,C.h,C.I),p,p)
x=A.a([s,C.bn,A.c9(A.aA(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.by,A.y(C.bk,A.as6(C.H,A.y(p,p,C.q,C.uu,p,p,p,p,p,p,p,p,p),p,u),C.q,C.be,p,p,p,4,p,p,p,p,p),C.M,A.H(A.a([A.Y(A.h("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c7I,p,p),1),D.crz],r),C.u,C.h,C.k,0,p)],r))
return A.w(x,C.E,C.h,C.k)}}
B.aTV.prototype={}
B.aUg.prototype={}
B.aUl.prototype={}
B.Vj.prototype={
P(){return new B.ah7(B.dya(D.aqZ,D.bsV),null,null)}}
B.ah7.prototype={
gKX(){var x,w=this,v=w.e
if(v===$){x=A.cs(null,N.No,null,null,w)
w.e!==$&&A.b_()
w.e=x
v=x}return v},
ah(){this.av()
$.az.b_$.push(this)},
bZ(){var x,w,v=this
v.dK()
x=v.c
x.toString
if(A.aP(x,null,y.w).w.ax)v.gKX().cZ(0)
else{x=v.gKX()
w=x.r
if(!(w!=null&&w.a!=null))x.aDp(0,!0)}},
ne(d){if(this.f)return
if(d===C.ew)this.d.jC(0)
else if(d===C.ne)this.d.cZ(0)},
m(){var x=this
$.az.iw(x)
x.gKX().m()
x.d.m()
x.aQG()},
E2(d){return this.bag(d)},
bag(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$E2=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dQL(t)
if(p==null){s=u.c.O(y.q).f
s.Yr()
s.a3(D.c_K)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cZ(0),$async$E2)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ac(r).ad(m,null,y.X),$async$E2)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jC(0),$async$E2)
case 5:case 1:return A.l(v,w)}})
return A.m($async$E2,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a5(16),s=x.d,r=y.p,q=A.c9(A.aA(A.bH(C.ar,A.a([D.bQs,A.eX(x.gKX(),new B.csO(x,u),w)],r),C.x,C.ay,w),u,u),w,w),p=A.a5(999)
r=A.a([A.iz(t,A.aA(A.bH(C.ar,A.a([C.ha,new B.a5h(s,x.gbaf(),new B.csP(),w),q,A.ca(16,A.c9(A.y(w,D.chN,C.q,w,w,new A.S(C.t,w,A.b0(C.be,1),p,w,w,C.z),w,w,w,C.dS,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.dg,w),v,w))],r)
if(x.a.d)r.push(new A.jy(s,new B.csQ(x),w,w,y.n))
return A.w(r,C.E,C.h,C.k)}}
B.XG.prototype={
t(d){return D.apC}}
B.aFO.prototype={
aZ(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aD(),m=A.b9()
m.r=C.t.gv(0)
m.b=C.bL
m.c=4
m.d=C.jq
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cI(n,C.aO,o,o,A.a([],v))
u.ao(new A.f9(2,44))
u.ao(new A.cW(2,16))
u.Aw(D.bJU,C.lb)
u.ao(new A.cW(44,2))
d.dF(u,m)
u=new A.cI(n,C.aO,o,o,A.a([],v))
t=x-44
u.ao(new A.f9(t,2))
s=x-16
u.ao(new A.cW(s,2))
r=x-2
u.Aw(new A.L(r,16),C.lb)
u.ao(new A.cW(r,44))
d.dF(u,m)
u=new A.cI(n,C.aO,o,o,A.a([],v))
q=w-44
u.ao(new A.f9(r,q))
p=w-16
u.ao(new A.cW(r,p))
r=w-2
u.Aw(new A.L(s,r),C.lb)
u.ao(new A.cW(t,r))
d.dF(u,m)
v=new A.cI(n,C.aO,o,o,A.a([],v))
v.ao(new A.f9(44,r))
v.ao(new A.cW(16,r))
v.Aw(new A.L(2,p),C.lb)
v.ao(new A.cW(2,q))
d.dF(v,m)},
e2(d){return!1}}
B.aUp.prototype={}
B.al4.prototype={
m(){var x=this,w=x.bF$
if(w!=null)w.a1(0,x.gh3())
x.bF$=null
x.a9()},
bT(){this.cv()
this.cR()
this.h4()}}
B.aqn.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a5h.prototype={
P(){return new B.aKm()}}
B.aKm.prototype={
b97(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.jy(x,new B.cbV(this),null,null,y.n)},
YB(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$YB=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hg(t,A.u(t).i("hg<1>")).YP(s.d,!1,B.dQn())
x=2
return A.d(u.jC(0),$async$YB)
case 2:return A.l(null,w)}})
return A.m($async$YB,w)},
Nc(){var x=0,w=A.n(y.H),v=this,u
var $async$Nc=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aL(0)
x=2
return A.d(y.r.b(u)?u:A.e6(u,y.H),$async$Nc)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cZ(0),$async$Nc)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$Nc,w)},
ah(){var x,w=this
w.av()
x=w.a.c
w.d!==$&&A.bC()
w.d=x
w.YB()},
m(){this.a9()
this.Nc()},
ne(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.y2}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jC(0)
break
case 2:w.cZ(0)
break}}}
B.aUe.prototype={}
B.a5k.prototype={
bk_(){var x=this
x.CW=$.I7().gaws().YP(new B.bja(x),!1,new B.bjb(x))
x.cx=$.I7().gaDZ().le(new B.bjc(x))
x.cy=$.I7().gaF3().le(new B.bjd(x))},
b9s(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aL(0)
w=x.cx
if(w!=null)w.aL(0)
w=x.cy
if(w!=null)w.aL(0)
x.cy=x.cx=x.CW=null
w=x.a
x.sv(0,w.bsT(!1,w.r===C.jx?C.jx:C.abP))
return!0},
jC(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jC=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.xY(C.y1,A.xX(null,null,C.y1.geW(0))))
if(s.a.e){x=1
break}r=C.By
q=new B.bCF(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bk_()
x=7
return A.d($.I7().ln(0,q),$async$jC)
case 7:p=f
if(!s.db)s.sv(0,s.a.bte(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tD){o=m
if(!s.db)s.sv(0,s.a.btg(C.By,o,!0,!1,C.aW,C.jx,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jC,w)},
cZ(d){var x=0,w=A.n(y.H),v=this
var $async$cZ=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b9s()?2:3
break
case 2:x=4
return A.d($.I7().cZ(0),$async$cZ)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cZ,w)},
tO(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tO=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ah(A.xY(C.a1N,A.xX(null,null,C.a1N.geW(0))))
if(u.db)A.ah(A.xY(C.y1,A.xX(null,null,C.y1.geW(0))))
if(!t.e){x=1
break}if(t.r===C.jx){x=1
break}x=3
return A.d($.I7().tO(),$async$tO)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tO,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.hg()
x=3
return A.d($.I7().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.xZ.prototype={
MP(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.xZ(w,v,f,u,t,s,r,k==null?x.w:k)},
bsT(d,e){var x=null
return this.MP(x,x,x,x,d,x,e,x)},
bte(d,e,f,g,h,i){return this.MP(d,e,null,f,g,h,i,null)},
btg(d,e,f,g,h,i,j){return this.MP(null,d,e,f,g,h,i,j)},
bsD(d){var x=null
return this.MP(x,x,x,x,x,x,x,d)},
bsx(d){var x=null
return this.MP(x,x,x,x,x,x,d,x)}}
B.azv.prototype={
t(d){var x=null,w=A.a([D.bL5],y.p)
w.push(A.h(C.k6.geW(0),x,x,x,x,C.aax,x,x))
return A.kn(A.c9(A.w(w,C.u,C.h,C.I),x,x),C.ao,!0)}}
B.bCF.prototype={
a_q(){var x,w,v=this,u=A.F(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("am<1,v>")
x=A.V(new A.am(x,new B.bCG(),w),w.i("aR.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:B})","E<~>(mH)","XG(M,tD,e?)","co(M,xZ,e?)","e(M,xZ,e?)","~(O,cj)"])
B.cNC.prototype={
$1(d){return new I.FD(K.yn,d,this.a)},
$S:1406}
B.cNz.prototype={
$1(d){return this.a.$0()},
$S:157}
B.cNA.prototype={
$1(d){return this.a.$0()},
$S:157}
B.cNB.prototype={
$1(d){return this.a.$0()},
$S:157}
B.b6d.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:122}
B.ccm.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aL(0)
x.w=A.df(C.ec,new B.ccl(x))},
$S:0}
B.ccl.prototype={
$0(){return this.a.Du(!0)},
$S:0}
B.cci.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.cck.prototype={
$1(d){var x=this.a
return x.p(new B.ccj(x,d))},
$S:11}
B.ccj.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.ciq.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.cir.prototype={
$1(d){if(d===1)this.a.R1()},
$S:11}
B.bW7.prototype={
$0(){return A.i4(this.a,!1)},
$S:0}
B.bIS.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bIR())},
$S:61}
B.bIR.prototype={
$0(){},
$S:0}
B.bIQ.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).dO(v)
u.z=v>3e7?x:C.lX}},
$S:0}
B.csP.prototype={
$3(d,e,f){return D.cnj},
$S:z+3}
B.csO.prototype={
$2(d,e){var x=null,w=this.a.gKX().x
w===$&&A.b()
return A.ca(x,A.y(x,x,C.q,C.uu,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:271}
B.csQ.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jx)return C.a7
x=t===C.abQ
t=x?C.dE:C.ez
w=A.a5(999)
v=x?"Ligada":"Desligada"
return new A.P(D.asq,A.bq(u,!0,u,A.fx(!1,u,!0,A.y(u,A.H(A.a([D.aAJ,A.y(u,A.h(v,u,u,u,u,A.aL(u,u,x?C.dQ:C.c8,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.q,u,u,new A.S(t,u,u,w,u,u,C.z),u,u,u,C.dS,u,u,u)],y.p),C.u,C.h,C.k,0,u),C.q,u,C.kx,E.KX,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbEK(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a8,u),u)},
$S:z+4}
B.cbV.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.apD}x=e.c
if(x!=null){w=new B.azv(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jo(new B.cbU(this.a,e))},
$S:z+5}
B.cbU.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b97(u,e)
v.a.toString
x=u.f
v=A.aj(1/0,e.a,e.b)
u=A.aj(1/0,e.c,e.d)
w=A.qw(A.Gn(A.td(C.H,A.aA($.I7().awx(),x.b,x.a),C.q,C.bj),new A.ag(v,u)),C.x,null)
return w},
$S:99}
B.bja.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1407}
B.bjb.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xl(d)},
$S:76}
B.bjc.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bsx(d))},
$S:1408}
B.bjd.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bsD(d))},
$S:74}
B.bCG.prototype={
$1(d){return d.c},
$S:1409};(function aliases(){var x=B.al4.prototype
x.aQG=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.afA.prototype,"gDt",0,0,null,["$1$announce","$0"],["Du","kk"],1,0,0)
w(B.agg.prototype,"gDt","kk",0)
w(B.ac2.prototype,"gDt","kk",0)
v(B.ah7.prototype,"gbaf","E2",2)
u(B,"dQn","dyd",6)
var t
w(t=B.a5k.prototype,"gbEK","tO",0)
w(t,"geH","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.O,[B.awz,B.Ul,B.xZ,B.bCF])
v(A.bE,[B.cNC,B.cNz,B.cNA,B.cNB,B.b6d,B.cck,B.cir,B.bIS,B.csP,B.csQ,B.cbV,B.bja,B.bjb,B.bjc,B.bjd,B.bCG])
u(B.JA,A.eT)
v(A.J,[B.afz,B.agf,B.Vj,B.a5h])
v(A.a1,[B.aUg,B.aUl,B.aUp,B.aUe])
u(B.afA,B.aUg)
v(A.bU,[B.ccm,B.ccl,B.cci,B.ccj,B.ciq,B.bW7,B.bIR,B.bIQ])
u(B.agg,B.aUl)
v(A.G,[B.adN,B.aeJ,B.ai2,B.ajJ,B.ajr,B.aHl,B.XG,B.azv])
u(B.ac1,A.dJ)
u(B.aTV,A.dE)
u(B.ac2,B.aTV)
u(B.al4,B.aUp)
u(B.ah7,B.al4)
v(A.cN,[B.csO,B.cbU])
u(B.aFO,A.v0)
u(B.aqn,A.ft)
u(B.aKm,B.aUe)
u(B.a5k,A.d4)
x(B.aTV,A.ew)
x(B.aUg,A.ew)
x(B.aUl,A.ew)
x(B.aUp,A.ew)
w(B.al4,A.i1)
x(B.aUe,A.ew)})()
A.bI(b.typeUniverse,JSON.parse('{"afz":{"J":[],"e":[],"f":[]},"agf":{"J":[],"e":[],"f":[]},"ac1":{"J":[],"e":[],"f":[]},"JA":{"J":[],"e":[],"f":[]},"afA":{"a1":["afz"],"ew":[]},"agg":{"a1":["agf"],"ew":[]},"adN":{"G":[],"e":[],"f":[]},"aeJ":{"G":[],"e":[],"f":[]},"ai2":{"G":[],"e":[],"f":[]},"ajJ":{"G":[],"e":[],"f":[]},"ajr":{"G":[],"e":[],"f":[]},"aHl":{"G":[],"e":[],"f":[]},"ac2":{"a1":["ac1"],"ew":[]},"Vj":{"J":[],"e":[],"f":[]},"XG":{"G":[],"e":[],"f":[]},"ah7":{"a1":["Vj"],"ew":[]},"aFO":{"aY":[]},"a5h":{"J":[],"e":[],"f":[]},"aKm":{"a1":["a5h"],"ew":[]},"a5k":{"d4":["xZ"],"aY":[]},"azv":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cH"),r:x("E<~>"),k:x("r<kL>"),x:x("r<fy>"),G:x("r<Ul>"),v:x("r<h_>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(v,c,c?,v?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dL"),Y:x("Ul"),N:x("c"),n:x("jy<xZ>"),J:x("lr<mH>"),q:x("dl"),z:x("@"),t:x("t<Ul>?"),g:x("t<@>?"),X:x("O?"),u:x("awz?"),E:x("rz?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aeD=new A.qs("Hoje",22,null)
D.aeF=new A.qs("D\xe1 entrada em",22,null)
D.c6J=new A.N(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ccZ=new A.D("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c6J,C.a5,null,null,null,null,null,null)
D.bLq=new A.P(C.io,D.ccZ,null)
D.ajO=new A.eC(C.H,null,null,D.bLq,null)
D.apC=new A.mM(C.c8,!0,D.ajO,null)
D.apD=new A.mM(C.ao,!0,null,null)
D.aqZ=new B.aqn(0,0,"noDuplicates")
D.ar_=new B.aqn(1,1,"normal")
D.uX=new A.k_(0.5,0.5,null,null,C.be,null)
D.asq=new A.a_(0,14,0,0)
D.ciF=new A.D("Lanterna",null,C.bX,null,null,null,null,null,null,null)
D.aAJ=new A.bw(1,C.ak,D.ciF,null)
D.aEr=new A.aZ(C.kW,22,C.y,null,null,null)
D.coV=new B.aeJ("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bR6=new B.Vj(420,!0,null,null)
D.bg7=x([D.coV,C.V,D.bR6],y.p)
D.bsV=x([C.tV],y.k)
D.aJa=new A.fy("O meu QR",0)
D.Qp=new A.fy("Scannear",0)
D.bxO=x([D.aJa,D.Qp],y.x)
D.aJ8=new A.fy("Cobrar",0)
D.byp=x([D.Qp,D.aJ8],y.x)
D.csf=x([],y.k)
D.bzQ=x([],y.G)
D.bJU=new A.L(16,2)
D.aDd=new A.b3(57911,"MaterialIcons",null,!1)
D.aDC=new A.aZ(D.aDd,null,C.t,null,null,null)
D.bL5=new A.P(C.Nz,D.aDC,null)
D.cfb=new A.D("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bX,null,null,null,null,null,null,null)
D.bLk=new A.P(C.qu,D.cfb,null)
D.cjx=new A.D("Sem marca\xe7\xf5es para hoje.",null,C.bX,null,null,null,null,null,null,null)
D.bLM=new A.P(C.eo,D.cjx,null)
D.cd5=new A.D("Entrada",null,C.fY,null,null,null,null,null,null,null)
D.bLV=new A.P(E.O5,D.cd5,null)
D.cnX=new B.aFO(null)
D.aqy=new A.t3(D.cnX,null,C.aW,null,null)
D.bQs=new A.ez(0,0,0,0,null,null,D.aqy,null)
D.bRY=new A.T("Bilhete",!1)
D.bSt=new A.T("Organizas",!1)
D.bTe=new A.T("Por entrar",!1)
D.bTG=new A.T("Sem bilhete pago",!1)
D.cbg=new A.D("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c_K=new A.bL(D.cbg,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)
D.c4i=new A.N(!0,C.y,null,null,null,null,20,C.F,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c7I=new A.N(!0,C.Z,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.ds,null,null)
D.cae=new A.D("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bX,C.a5,null,null,null,null,null,null)
D.chp=new A.D("Sem liga\xe7\xe3o",null,C.K,null,null,null,null,null,null,null)
D.chN=new A.D("\xc0 procura de um QR\u2026",null,C.i5,null,null,null,null,null,null,null)
D.cji=new A.D("Um QR para todos os eventos",null,C.K,null,null,null,null,null,null,null)
D.cn7=new B.ac1(null)
D.cnj=new B.XG(null)
D.coW=new B.aeJ("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cq1=new B.afz(null)
D.cqg=new B.agf(null)
D.crz=new B.ajr("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["rbIQVg4sNL/iN2/3zhtQQ0++aOE="]=a.current})($__dart_deferred_initializers__);