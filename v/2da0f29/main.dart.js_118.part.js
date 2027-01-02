((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,B={
dMQ(d){var x,w,v=A.aU("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fA(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aMT(w,x)},
cJc(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cJc=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
x=7
return A.d(p.hV("partner_today",y.z),$async$cJc)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.h(s,"bookings"))
o=J.al(o==null?C.ah:o)
while(o.q()){q=o.gD(o)
if(p.b(q)){n=J.h(q,"event")
n=A.p(n==null?"Evento":n)
m=A.w(J.h(q,"booking_number"))
l=A.aB(J.h(q,"people"))
l=l==null?null:C.k.F(l)
k=A.aB(J.h(q,"arrived"))
k=k==null?null:C.k.F(k)
if(k==null)k=0
J.bf(r,new A.aNk([k,n,m,l]))}}p=A.aB(J.h(s,"charged_cents"))
p=p==null?null:C.k.F(p)
if(p==null)p=0
o=A.aB(J.h(s,"charged_count"))
o=o==null?null:C.k.F(o)
if(o==null)o=0
v=new B.avJ(r,p,o)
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
return A.m($async$cJc,w)},
avJ:function avJ(d,e,f){this.a=d
this.b=e
this.c=f},
duA(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
g=A.p(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cM(A.p(x==null?"":x))
w=A.w(j.h(d,"location"))
v=J.o(j.h(d,"role"),"organizer")
u=J.o(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.w(J.h(i,"status")):k
if(s){s=A.aB(J.h(i,"quantity"))
s=s==null?k:C.k.F(s)
if(s==null)s=1}else s=1
q=A.aB(j.h(d,"table"))
q=q==null?k:C.k.F(q)
p=j.h(d,"checked_in_at")
p=A.cM(A.p(p==null?"":p))
p=p==null?k:p.cW()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.al(j==null?C.ah:j)
while(j.q()){n=j.gD(j)
if(t.b(n)&&A.cM(A.p(J.h(n,"at")))!=null){m=J.a6(n)
l=m.h(n,"partner")
l=A.p(l==null?"Parceiro":l)
o.push(new A.aMH(A.d8(A.p(m.h(n,"at"))).cW(),l))}}return new B.U2(h,g,x,w,v,u,r,s,q,p,o)},
cJa(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cJa=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
x=7
return A.d(p.hV("my_entries",y.z),$async$cJa)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.al(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bf(r,B.duA(q))}v=r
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
return A.m($async$cJa,w)},
dM7(d){var x,w,v="public",u=$.P().b
u===$&&A.b()
x=u.gbq().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cKn(w)
u=u.ch
u===$&&A.b()
return u.LU(0,"entries-"+w,C.yt).NN(new B.cKk(d),C.GG,x.$1("user_id"),v,"event_checkins").NN(new B.cKl(d),C.GG,x.$1("user_id"),v,"booking_arrivals").NN(new B.cKm(d),C.GH,x.$1("buyer_id"),v,"event_tickets").PC(0)},
U2:function U2(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cKn:function cKn(d){this.a=d},
cKk:function cKk(d){this.a=d},
cKl:function cKl(d){this.a=d},
cKm:function cKm(d){this.a=d},
dr8(){return new B.Jp(null)},
ddr(d){return C.f.aP(C.j.k(A.hK(d)),2,"0")+":"+C.f.aP(C.j.k(A.hw(d)),2,"0")},
Jp:function Jp(d){this.a=d},
b5b:function b5b(){},
af2:function af2(d){this.a=d},
af3:function af3(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
caE:function caE(d){this.a=d},
caD:function caD(d){this.a=d},
caA:function caA(d,e){this.a=d
this.b=e},
caC:function caC(d){this.a=d},
caB:function caB(d,e){this.a=d
this.b=e},
afE:function afE(d){this.a=d},
afF:function afF(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cfX:function cfX(d,e){this.a=d
this.b=e},
cfY:function cfY(d){this.a=d},
adk:function adk(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bVk:function bVk(d){this.a=d},
aee:function aee(d,e){this.c=d
this.a=e},
ahs:function ahs(d,e){this.c=d
this.a=e},
aj7:function aj7(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aiQ:function aiQ(d,e,f){this.c=d
this.d=e
this.a=f},
aGy:function aGy(d,e){this.c=d
this.a=e},
abz:function abz(d){this.a=d},
abA:function abA(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bHz:function bHz(d){this.a=d},
bHy:function bHy(){},
bHx:function bHx(d,e){this.a=d
this.b=e},
aT0:function aT0(){},
aTm:function aTm(){},
aTr:function aTr(){},
V_:function V_(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agw:function agw(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.ec$=e
_.bC$=f
_.c=_.a=null},
cq0:function cq0(){},
cq_:function cq_(d,e){this.a=d
this.b=e},
cq1:function cq1(d){this.a=d},
Xm:function Xm(d){this.a=d},
aF_:function aF_(d){this.a=d},
aTv:function aTv(){},
akt:function akt(){},
apF:function apF(d,e,f){this.c=d
this.a=e
this.b=f},
duq(d,e){},
a4S:function a4S(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aJu:function aJu(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cac:function cac(d){this.a=d},
cab:function cab(d,e){this.a=d
this.b=e},
aTk:function aTk(){},
dun(d,e){var x=null,w=d===D.apT?250:0
return new B.a4V(d,w,e,new A.ln(x,x,y.J),new B.xU(x,C.Bi,x,!1,!1,C.aV,C.jr,1),$.ab())},
a4V:function a4V(d,e,f,g,h,i){var _=this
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
bii:function bii(d){this.a=d},
bij:function bij(d){this.a=d},
bik:function bik(d){this.a=d},
bil:function bil(d){this.a=d},
xU:function xU(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
ayF:function ayF(d){this.a=d},
bBm:function bBm(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bBn:function bBn(){}},D,G,E,H,I,K,L,M,N,O
J=c[1]
A=c[0]
C=c[2]
F=c[271]
B=a.updateHolder(c[13],B)
D=c[268]
G=c[85]
E=c[274]
H=c[189]
I=c[270]
K=c[123]
L=c[229]
M=c[272]
N=c[269]
O=c[273]
B.avJ.prototype={}
B.U2.prototype={}
B.Jp.prototype={
b7(d,e){var x=y.E
return e.G(A.cx($.bc(),new B.b5b(),y.D,x),x)===C.dn?D.cnu:D.cnf}}
B.af2.prototype={
P(){return new B.af3()}}
B.af3.prototype={
ag(){var x=this
x.av()
$.aA.b3$.push(x)
x.kf()
x.r=B.dM7(new B.caE(x))},
m(){var x,w,v=this
$.aA.iu(v)
x=v.w
if(x!=null)x.aJ(0)
x=v.r
if(x!=null){w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.y_(x)}v.a9()},
nc(d){if(d===C.eu)this.kf()},
D1(d){return this.b6F(d)},
kf(){return this.D1(!1)},
b6F(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$D1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.E(y.N,y.Y)
o=u.e
o=J.al(o==null?D.byq:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cJa(),$async$D1)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.caA(u,s))
if(!d||s==null){x=1
break}for(o=J.al(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga5(t).b:null}if(q!=null){p=u.c.O(y.q).f
o=A.i(q,null,null,null,null,null,null,null)
p.a4(new A.bJ(o,null,null,null,null,null,null,null,null,null,null,null,null,C.S,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$D1,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gD0(),n=q.d,m=n?1:0
if(n)n=D.beN
else{n=y.p
x=A.a([D.cko,C.jg,D.adN,C.aC],n)
w=p==null
if(w&&!q.f)x.push(N.a8o)
else if(w)x.push(new B.ahs(o,null))
else if(J.dE(p))x.push(D.bJZ)
else{w=A.a([],n)
for(v=A.du(p,0,y.Y),u=J.al(v.a),t=v.b,v=new A.bq(u,t,A.u(v).i("bq<1>"));v.q();){s=v.c
s=s>=0?new A.W(t+s,u.gD(u)):A.ah(A.bK())
r=A.a([],n)
if(s.a>0)r.push(D.uI)
r.push(new B.aGy(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.adk(o,D.bws,m,new B.caC(q),n,null)}}
B.afE.prototype={
P(){return new B.afF()}}
B.afF.prototype={
ag(){this.av()
$.aA.b3$.push(this)
this.kf()},
m(){$.aA.iu(this)
this.a9()},
nc(d){if(d===C.eu)this.kf()},
kf(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kf=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cJc(),$async$kf)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.cfX(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kf,w)},
Qo(){var x=0,w=A.n(y.H),v=this,u
var $async$Qo=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ae(u).ad("/cobrar",null,y.X),$async$Qo)
case 2:if(v.c!=null)v.kf()
return A.l(null,w)}})
return A.m($async$Qo,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gD0(),k=y.p,j=A.a([D.cm9,C.U,new B.V_(290,!1,l,n),C.jg,D.adL,C.aC],k),i=m==null
if(i&&!o.e)j.push(I.a8l)
else if(i)j.push(new B.ahs(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bKr)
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
t=p}C.e.n(i,A.a([D.uI,new B.aj7(s,r,t,q>0,n,n)],k))}i.push(D.uI)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.aj7("Cobrado hoje",k,n,!1,G.cIA(m.b),n))
i.push(D.uI)
C.e.n(j,i)}return new B.adk(l,D.bx1,0,new B.cfY(o),j,n)}}
B.adk.prototype={
t(d){var x=this,w=null,v=A.aR(d,C.b3,y.w).w
return A.cO(w,C.bw,A.bE(!0,A.FP(A.d5(A.a([new A.Q(C.i6,new A.dn(C.bk,w,w,A.kz(C.fg,!1,new B.bVk(d),"Voltar"),w),w),D.bKA,C.ac,A.atJ(x.f,x.e,x.d),C.bp,new A.Q(C.bu,A.x(x.r,C.E,C.h,C.l),w)],y.p),w,new A.a_(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.Z,!1),!0,w)}}
B.aee.prototype={
t(d){var x=null
return A.i(this.c,x,x,x,x,C.L,x,x)}}
B.ahs.prototype={
t(d){var x=null
return new A.Q(C.q3,A.x(A.a([D.c7V,new A.an(A.cT(C.t6,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.l),x)}}
B.aj7.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.i(x.c,w,w,w,w,C.a5,w,w)],v),t=x.d
if(t.length!==0)u.push(A.i(t,w,w,w,w,C.L,w,w))
v=A.a([A.a1(A.x(u,C.G,C.h,C.l),1),C.ae],v)
u=x.e
if(u!=null){t=x.f?$.ay:C.y
v.push(A.y(w,A.i(u,w,w,w,w,C.zb,w,w),C.r,t,w,w,w,w,w,C.dN,w,w,w))}u=x.r
if(u!=null)v.push(A.i(u,w,w,w,w,C.a5,w,w))
return new A.Q(C.cv,A.K(v,C.u,C.h,C.l,0,w),w)}}
B.aiQ.prototype={
t(d){var x=null,w=this.d?$.ay:C.y
return A.y(x,A.i(this.c,x,x,x,x,C.zb,x,x),C.r,w,x,x,x,x,x,C.dN,x,x,x)}}
B.aGy.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.cn[A.eb(l)-1])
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
if(k!=null)s=new A.W("Entrou \xe0s "+B.ddr(k),!0)
else if(t!=null){k=new A.W("Chegou \xe0s "+B.ddr(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bRS
else if(x)k=D.bQU
else k=m.f?D.bQs:D.bRv
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.y(C.H,j?D.aDg:A.x(A.a([A.i(""+A.aw(l),n,n,n,n,D.c2a,n,n),C.aO,A.i(C.b8[A.ao(l)-1].toUpperCase(),n,n,n,n,F.t4,n,n)],y.p),C.u,C.h,C.J),C.r,C.am,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.i(m.b,n,n,n,n,C.a5,n,n)],x)
if(u.length!==0)w.push(new A.Q(M.CI,A.i(u,n,n,n,n,C.L,n,n),n))
return new A.Q(C.fy,A.K(A.a([k,C.dQ,A.a1(A.x(w,C.G,C.h,C.l),1),C.ae,new B.aiQ(o,q,n)],x),C.u,C.h,C.l,0,n),n)}}
B.abz.prototype={
P(){return new B.abA(new A.aa(Date.now(),0,!1),C.lC)}}
B.abA.prototype={
ag(){var x=this
x.av()
$.aA.b3$.push(x)
x.kf()
x.as=A.rk(C.hz,new B.bHz(x))},
m(){var x,w=this
$.aA.iu(w)
x=w.Q
if(x!=null)x.aJ(0)
x=w.as
if(x!=null)x.aJ(0)
w.a9()},
nc(d){var x
if(d===C.eu)this.kf()
else if(d===C.mR){x=this.Q
if(x!=null)x.aJ(0)}},
kf(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kf=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aJ(0)
x=3
return A.d(A.aVm(),$async$kf)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bHx(u,t))
s=t==null?null:t.b
if(s==null)s=C.kA
u.Q=A.dd(s,u.gD0())
case 1:return A.l(v,w)}})
return A.m($async$kf,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gS().G($.bc(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.cb(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.k.eD(C.j.aL(x,1000)/1000)
u=C.k.ah(C.j.aL(x,1000)/C.j.aL(q.z.a,1000),0,1)
t=C.k.ah(A.aR(d,C.dq,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.K(A.a([new A.cj(x,52,s,!1,!0,p),C.ai,A.a1(A.x(A.a([A.i(w,1,C.V,p,p,C.ca,p,p),D.cgE],r),C.G,C.h,C.l),1)],r),C.u,C.h,C.l,0,p)
m=!m
if(m)x=A.bqd(C.t,A.kE("/q/"+n.a),C.GJ,C.GK,C.Z,"C\xf3digo QR da conta",t)
else x=q.x?A.Bm(0,t,0,t):A.bY(A.x(A.a([C.aDt,C.aC,D.ceP,new A.an(A.cT(C.t6,p,p,q.gD0(),p,p),p)],r),C.u,C.h,C.J),p,p)
x=A.a([s,C.bp,A.bY(A.aG(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.bS,A.y(C.bk,A.aro(C.H,A.y(p,p,C.r,C.u8,p,p,p,p,p,p,p,p,p),p,u),C.r,C.bg,p,p,p,4,p,p,p,p,p),C.M,A.K(A.a([A.a1(A.i("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c5s,p,p),1),D.coI],r),C.u,C.h,C.l,0,p)],r))
return A.x(x,C.E,C.h,C.l)}}
B.aT0.prototype={}
B.aTm.prototype={}
B.aTr.prototype={}
B.V_.prototype={
P(){return new B.agw(B.dun(D.apS,D.brz),null,null)}}
B.agw.prototype={
gKh(){var x,w=this,v=w.e
if(v===$){x=A.cF(null,O.MM,null,null,w)
w.e!==$&&A.b1()
w.e=x
v=x}return v},
ag(){this.av()
$.aA.b3$.push(this)},
bW(){var x,w,v=this
v.dF()
x=v.c
x.toString
if(A.aR(x,null,y.w).w.ax)v.gKh().cX(0)
else{x=v.gKh()
w=x.r
if(!(w!=null&&w.a!=null))x.aC8(0,!0)}},
nc(d){if(this.f)return
if(d===C.eu)this.d.jz(0)
else if(d===C.mR)this.d.cX(0)},
m(){var x=this
$.aA.iu(x)
x.gKh().m()
x.d.m()
x.aPf()},
DA(d){return this.b8A(d)},
b8A(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$DA=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dMQ(t)
if(p==null){s=u.c.O(y.q).f
s.XG()
s.a4(D.bYL)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cX(0),$async$DA)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ae(r).ad(m,null,y.X),$async$DA)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jz(0),$async$DA)
case 5:case 1:return A.l(v,w)}})
return A.m($async$DA,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a5(16),s=x.d,r=y.p,q=A.bY(A.aG(A.bG(C.at,A.a([D.bP5,A.eY(x.gKh(),new B.cq_(x,u),w)],r),C.x,C.ay,w),u,u),w,w),p=A.a5(999)
r=A.a([A.i5(t,A.aG(A.bG(C.at,A.a([C.iM,new B.a4S(s,x.gb8z(),new B.cq0(),w),q,A.cc(16,A.bY(A.y(w,D.cf9,C.r,w,w,new A.R(C.t,w,A.aV(C.bg,1),p,w,w,C.z),w,w,w,C.dN,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.dR,w),v,w))],r)
if(x.a.d)r.push(new A.kb(s,new B.cq1(x),w,w,y.n))
return A.x(r,C.E,C.h,C.l)}}
B.Xm.prototype={
t(d){return D.aow}}
B.aF_.prototype={
b0(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aD(),m=A.be()
m.r=C.t.gv(0)
m.b=C.bP
m.c=4
m.d=C.jl
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cP(n,C.aS,o,o,A.a([],v))
u.ar(new A.f6(2,44))
u.ar(new A.cV(2,16))
u.Af(D.bIz,D.yk)
u.ar(new A.cV(44,2))
d.e_(u,m)
u=new A.cP(n,C.aS,o,o,A.a([],v))
t=x-44
u.ar(new A.f6(t,2))
s=x-16
u.ar(new A.cV(s,2))
r=x-2
u.Af(new A.L(r,16),D.yk)
u.ar(new A.cV(r,44))
d.e_(u,m)
u=new A.cP(n,C.aS,o,o,A.a([],v))
q=w-44
u.ar(new A.f6(r,q))
p=w-16
u.ar(new A.cV(r,p))
r=w-2
u.Af(new A.L(s,r),D.yk)
u.ar(new A.cV(t,r))
d.e_(u,m)
v=new A.cP(n,C.aS,o,o,A.a([],v))
v.ar(new A.f6(44,r))
v.ar(new A.cV(16,r))
v.Af(new A.L(2,p),D.yk)
v.ar(new A.cV(2,q))
d.e_(v,m)},
dZ(d){return!1}}
B.aTv.prototype={}
B.akt.prototype={
m(){var x=this,w=x.bC$
if(w!=null)w.a1(0,x.gfX())
x.bC$=null
x.a9()},
bT(){this.ct()
this.cO()
this.fY()}}
B.apF.prototype={
I(){return"DetectionSpeed."+this.b}}
B.a4S.prototype={
P(){return new B.aJu()}}
B.aJu.prototype={
b7t(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.kb(x,new B.cac(this),null,null,y.n)},
XQ(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$XQ=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hc(t,A.u(t).i("hc<1>")).Y2(s.d,!1,B.dMs())
x=2
return A.d(u.jz(0),$async$XQ)
case 2:return A.l(null,w)}})
return A.m($async$XQ,w)},
Mz(){var x=0,w=A.n(y.H),v=this,u
var $async$Mz=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aJ(0)
x=2
return A.d(y.r.b(u)?u:A.e8(u,y.H),$async$Mz)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cX(0),$async$Mz)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$Mz,w)},
ag(){var x,w=this
w.av()
x=w.a.c
w.d!==$&&A.bB()
w.d=x
w.XQ()},
m(){this.a9()
this.Mz()},
nc(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.xP}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jz(0)
break
case 2:w.cX(0)
break}}}
B.aTk.prototype={}
B.a4V.prototype={
bid(){var x=this
x.CW=$.I_().gavi().Y2(new B.bii(x),!1,new B.bij(x))
x.cx=$.I_().gaCI().lb(new B.bik(x))
x.cy=$.I_().gaDN().lb(new B.bil(x))},
b7M(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aJ(0)
w=x.cx
if(w!=null)w.aJ(0)
w=x.cy
if(w!=null)w.aJ(0)
x.cy=x.cx=x.CW=null
w=x.a
x.sv(0,w.bqN(!1,w.r===C.jr?C.jr:C.ab1))
return!0},
jz(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jz=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.xT(C.xO,A.xS(null,null,C.xO.geR(0))))
if(s.a.e){x=1
break}r=C.Bi
q=new B.bBm(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bid()
x=7
return A.d($.I_().ll(0,q),$async$jz)
case 7:p=f
if(!s.db)s.sv(0,s.a.br7(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tu){o=m
if(!s.db)s.sv(0,s.a.br9(C.Bi,o,!0,!1,C.aV,C.jr,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jz,w)},
cX(d){var x=0,w=A.n(y.H),v=this
var $async$cX=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b7M()?2:3
break
case 2:x=4
return A.d($.I_().cX(0),$async$cX)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cX,w)},
tJ(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tJ=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ah(A.xT(C.a15,A.xS(null,null,C.a15.geR(0))))
if(u.db)A.ah(A.xT(C.xO,A.xS(null,null,C.xO.geR(0))))
if(!t.e){x=1
break}if(t.r===C.jr){x=1
break}x=3
return A.d($.I_().tJ(),$async$tJ)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tJ,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.ha()
x=3
return A.d($.I_().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.xU.prototype={
M9(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.xU(w,v,f,u,t,s,r,k==null?x.w:k)},
bqN(d,e){var x=null
return this.M9(x,x,x,x,d,x,e,x)},
br7(d,e,f,g,h,i){return this.M9(d,e,null,f,g,h,i,null)},
br9(d,e,f,g,h,i,j){return this.M9(null,d,e,f,g,h,i,j)},
bqx(d){var x=null
return this.M9(x,x,x,x,x,x,x,d)},
bqs(d){var x=null
return this.M9(x,x,x,x,x,x,d,x)}}
B.ayF.prototype={
t(d){var x=null,w=A.a([D.bJL],y.p)
w.push(A.i(C.k1.geR(0),x,x,x,x,C.a9G,x,x))
return A.jW(A.bY(A.x(w,C.u,C.h,C.J),x,x),C.an,!0)}}
B.bBm.prototype={
ZI(){var x,w,v=this,u=A.E(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("am<1,v>")
x=A.V(new A.am(x,new B.bBn(),w),w.i("b_.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["D<~>()","D<~>({announce:B})","D<~>(mD)","Xm(N,tu,e?)","cm(N,xU,e?)","e(N,xU,e?)","~(M,ce)"])
B.cKn.prototype={
$1(d){return new K.Fx(L.yf,d,this.a)},
$S:1381}
B.cKk.prototype={
$1(d){return this.a.$0()},
$S:145}
B.cKl.prototype={
$1(d){return this.a.$0()},
$S:145}
B.cKm.prototype={
$1(d){return this.a.$0()},
$S:145}
B.b5b.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:148}
B.caE.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aJ(0)
x.w=A.dd(C.ek,new B.caD(x))},
$S:0}
B.caD.prototype={
$0(){return this.a.D1(!0)},
$S:0}
B.caA.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.caC.prototype={
$1(d){var x=this.a
return x.p(new B.caB(x,d))},
$S:12}
B.caB.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.cfX.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.cfY.prototype={
$1(d){if(d===1)this.a.Qo()},
$S:12}
B.bVk.prototype={
$0(){return A.i2(this.a,!1)},
$S:0}
B.bHz.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bHy())},
$S:57}
B.bHy.prototype={
$0(){},
$S:0}
B.bHx.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).dK(v)
u.z=v>3e7?x:C.lC}},
$S:0}
B.cq0.prototype={
$3(d,e,f){return D.ckx},
$S:z+3}
B.cq_.prototype={
$2(d,e){var x=null,w=this.a.gKh().x
w===$&&A.b()
return A.cc(x,A.y(x,x,C.r,C.u8,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:284}
B.cq1.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jr)return C.a9
x=t===C.ab2
t=x?C.ds:C.ex
w=A.a5(999)
v=x?"Ligada":"Desligada"
return new A.Q(D.ari,A.bo(u,!0,u,A.fp(!1,u,!0,A.y(u,A.K(A.a([D.azy,A.y(u,A.i(v,u,u,u,u,A.aM(u,u,x?C.du:C.cC,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.r,u,u,new A.R(t,u,u,w,u,u,C.z),u,u,u,C.dN,u,u,u)],y.p),C.u,C.h,C.l,0,u),C.r,u,H.lp,E.Ko,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbCu(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a6,u),u)},
$S:z+4}
B.cac.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.aox}x=e.c
if(x!=null){w=new B.ayF(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.k0(new B.cab(this.a,e))},
$S:z+5}
B.cab.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b7t(u,e)
v.a.toString
x=u.f
v=A.ak(1/0,e.a,e.b)
u=A.ak(1/0,e.c,e.d)
w=A.rR(A.Gi(A.DT(C.H,A.aG($.I_().avn(),x.b,x.a),C.r,C.bm),new A.ag(v,u)),C.x,null)
return w},
$S:122}
B.bii.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1382}
B.bij.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.x6(d)},
$S:72}
B.bik.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqs(d))},
$S:1383}
B.bil.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqx(d))},
$S:110}
B.bBn.prototype={
$1(d){return d.c},
$S:1384};(function aliases(){var x=B.akt.prototype
x.aPf=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.af3.prototype,"gD0",0,0,null,["$1$announce","$0"],["D1","kf"],1,0,0)
w(B.afF.prototype,"gD0","kf",0)
w(B.abA.prototype,"gD0","kf",0)
v(B.agw.prototype,"gb8z","DA",2)
u(B,"dMs","duq",6)
var t
w(t=B.a4V.prototype,"gbCu","tJ",0)
w(t,"geE","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.M,[B.avJ,B.U2,B.xU,B.bBm])
v(A.bx,[B.cKn,B.cKk,B.cKl,B.cKm,B.b5b,B.caC,B.cfY,B.bHz,B.cq0,B.cq1,B.cac,B.bii,B.bij,B.bik,B.bil,B.bBn])
u(B.Jp,A.eT)
v(A.I,[B.af2,B.afE,B.V_,B.a4S])
v(A.a2,[B.aTm,B.aTr,B.aTv,B.aTk])
u(B.af3,B.aTm)
v(A.bS,[B.caE,B.caD,B.caA,B.caB,B.cfX,B.bVk,B.bHy,B.bHx])
u(B.afF,B.aTr)
v(A.G,[B.adk,B.aee,B.ahs,B.aj7,B.aiQ,B.aGy,B.Xm,B.ayF])
u(B.abz,A.dF)
u(B.aT0,A.dB)
u(B.abA,B.aT0)
u(B.akt,B.aTv)
u(B.agw,B.akt)
v(A.cJ,[B.cq_,B.cab])
u(B.aF_,A.uS)
u(B.apF,A.fi)
u(B.aJu,B.aTk)
u(B.a4V,A.d1)
x(B.aT0,A.ev)
x(B.aTm,A.ev)
x(B.aTr,A.ev)
x(B.aTv,A.ev)
w(B.akt,A.i_)
x(B.aTk,A.ev)})()
A.bF(b.typeUniverse,JSON.parse('{"af2":{"I":[],"e":[],"f":[]},"afE":{"I":[],"e":[],"f":[]},"abz":{"I":[],"e":[],"f":[]},"Jp":{"I":[],"e":[],"f":[]},"af3":{"a2":["af2"],"ev":[]},"afF":{"a2":["afE"],"ev":[]},"adk":{"G":[],"e":[],"f":[]},"aee":{"G":[],"e":[],"f":[]},"ahs":{"G":[],"e":[],"f":[]},"aj7":{"G":[],"e":[],"f":[]},"aiQ":{"G":[],"e":[],"f":[]},"aGy":{"G":[],"e":[],"f":[]},"abA":{"a2":["abz"],"ev":[]},"V_":{"I":[],"e":[],"f":[]},"Xm":{"G":[],"e":[],"f":[]},"agw":{"a2":["V_"],"ev":[]},"aF_":{"aX":[]},"a4S":{"I":[],"e":[],"f":[]},"aJu":{"a2":["a4S"],"ev":[]},"a4V":{"d1":["xU"],"aX":[]},"ayF":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cH"),r:x("D<~>"),k:x("r<kJ>"),x:x("r<jI>"),G:x("r<U2>"),v:x("r<fU>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(v,c,c?,v?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dS"),Y:x("U2"),N:x("c"),n:x("kb<xU>"),J:x("ln<mD>"),q:x("df"),z:x("@"),t:x("t<U2>?"),g:x("t<@>?"),X:x("M?"),u:x("avJ?"),E:x("u3?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.adL=new A.rI("Hoje",22,null)
D.adN=new A.rI("D\xe1 entrada em",22,null)
D.c4z=new A.O(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.caA=new A.F("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c4z,C.a4,null,null,null,null,null,null)
D.bK4=new A.Q(C.i8,D.caA,null)
D.aiJ=new A.eR(C.H,null,null,D.bK4,null)
D.aow=new A.nz(C.cC,!0,D.aiJ,null)
D.aox=new A.nz(C.an,!0,null,null)
D.apS=new B.apF(0,0,"noDuplicates")
D.apT=new B.apF(1,1,"normal")
D.uI=new A.jY(0.5,0.5,null,null,C.bg,null)
D.ari=new A.a_(0,14,0,0)
D.cg0=new A.F("Lanterna",null,C.bW,null,null,null,null,null,null,null)
D.azy=new A.bH(1,C.ap,D.cg0,null)
D.aDg=new A.b2(C.kI,22,C.y,null,null,null)
D.cm8=new B.aee("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bPI=new B.V_(420,!0,null,null)
D.beN=x([D.cm8,C.U,D.bPI],y.p)
D.brz=x([C.tF],y.k)
D.aHX=new A.jI("O meu QR",0)
D.PN=new A.jI("Scannear",0)
D.bws=x([D.aHX,D.PN],y.x)
D.aHW=new A.jI("Cobrar",0)
D.bx1=x([D.PN,D.aHW],y.x)
D.cpo=x([],y.k)
D.byq=x([],y.G)
D.bIz=new A.L(16,2)
D.aC5=new A.b3(57911,"MaterialIcons",null,!1)
D.aCv=new A.b2(D.aC5,null,C.t,null,null,null)
D.bJL=new A.Q(C.MV,D.aCv,null)
D.ccF=new A.F("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bW,null,null,null,null,null,null,null)
D.bJZ=new A.Q(C.q3,D.ccF,null)
D.cgT=new A.F("Sem marca\xe7\xf5es para hoje.",null,C.bW,null,null,null,null,null,null,null)
D.bKr=new A.Q(C.fy,D.cgT,null)
D.caI=new A.F("Entrada",null,C.hr,null,null,null,null,null,null,null)
D.bKA=new A.Q(E.Nm,D.caI,null)
D.cla=new B.aF_(null)
D.aps=new A.rX(D.cla,null,C.aV,null,null)
D.bP5=new A.eK(0,0,0,0,null,null,D.aps,null)
D.yk=new A.b8(14,14)
D.bQs=new A.W("Bilhete",!1)
D.bQU=new A.W("Organizas",!1)
D.bRv=new A.W("Por entrar",!1)
D.bRS=new A.W("Sem bilhete pago",!1)
D.c8S=new A.F("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.bYL=new A.bJ(D.c8S,null,null,null,null,null,null,null,null,null,null,null,null,C.S,!1,null,null,null,C.x,null)
D.c2a=new A.O(!0,C.y,null,null,null,null,20,C.F,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c5s=new A.O(!0,C.Y,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.hG,null,null)
D.c7V=new A.F("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bW,C.a4,null,null,null,null,null,null)
D.ceP=new A.F("Sem liga\xe7\xe3o",null,C.L,null,null,null,null,null,null,null)
D.cf9=new A.F("\xc0 procura de um QR\u2026",null,C.iw,null,null,null,null,null,null,null)
D.cgE=new A.F("Um QR para todos os eventos",null,C.L,null,null,null,null,null,null,null)
D.cko=new B.abz(null)
D.ckx=new B.Xm(null)
D.cm9=new B.aee("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cnf=new B.af2(null)
D.cnu=new B.afE(null)
D.coI=new B.aiQ("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["lNZfQWFyOnbdB9RVBSpHSB++V6Y="]=a.current})($__dart_deferred_initializers__);