((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,B={
dNb(d){var x,w,v=A.aT("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fo(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aMZ(w,x)},
cJx(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cJx=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&A.b()
x=7
return A.d(p.hW("partner_today",y.z),$async$cJx)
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
m=A.w(J.h(q,"booking_number"))
l=A.aB(J.h(q,"people"))
l=l==null?null:C.l.F(l)
k=A.aB(J.h(q,"arrived"))
k=k==null?null:C.l.F(k)
if(k==null)k=0
J.bf(r,new A.aNq([k,n,m,l]))}}p=A.aB(J.h(s,"charged_cents"))
p=p==null?null:C.l.F(p)
if(p==null)p=0
o=A.aB(J.h(s,"charged_count"))
o=o==null?null:C.l.F(o)
if(o==null)o=0
v=new B.avP(r,p,o)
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
return A.m($async$cJx,w)},
avP:function avP(d,e,f){this.a=d
this.b=e
this.c=f},
duV(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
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
s=s==null?k:C.l.F(s)
if(s==null)s=1}else s=1
q=A.aB(j.h(d,"table"))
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
o.push(new A.aMN(A.d8(A.p(m.h(n,"at"))).cW(),l))}}return new B.U4(h,g,x,w,v,u,r,s,q,p,o)},
cJv(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cJv=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&A.b()
x=7
return A.d(p.hW("my_entries",y.z),$async$cJv)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.al(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bf(r,B.duV(q))}v=r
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
return A.m($async$cJv,w)},
dMt(d){var x,w,v="public",u=$.O().b
u===$&&A.b()
x=u.gbq().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cKI(w)
u=u.ch
u===$&&A.b()
return u.LU(0,"entries-"+w,C.yw).NN(new B.cKF(d),C.GE,x.$1("user_id"),v,"event_checkins").NN(new B.cKG(d),C.GE,x.$1("user_id"),v,"booking_arrivals").NN(new B.cKH(d),C.GF,x.$1("buyer_id"),v,"event_tickets").PC(0)},
U4:function U4(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cKI:function cKI(d){this.a=d},
cKF:function cKF(d){this.a=d},
cKG:function cKG(d){this.a=d},
cKH:function cKH(d){this.a=d},
drt(){return new B.Js(null)},
ddK(d){return C.f.aP(C.j.k(A.hm(d)),2,"0")+":"+C.f.aP(C.j.k(A.h8(d)),2,"0")},
Js:function Js(d){this.a=d},
b5h:function b5h(){},
af7:function af7(d){this.a=d},
af8:function af8(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
caN:function caN(d){this.a=d},
caM:function caM(d){this.a=d},
caJ:function caJ(d,e){this.a=d
this.b=e},
caL:function caL(d){this.a=d},
caK:function caK(d,e){this.a=d
this.b=e},
afK:function afK(d){this.a=d},
afL:function afL(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cgd:function cgd(d,e){this.a=d
this.b=e},
cge:function cge(d){this.a=d},
ado:function ado(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bVl:function bVl(d){this.a=d},
aej:function aej(d,e){this.c=d
this.a=e},
ahy:function ahy(d,e){this.c=d
this.a=e},
ajd:function ajd(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aiW:function aiW(d,e,f){this.c=d
this.d=e
this.a=f},
aGD:function aGD(d,e){this.c=d
this.a=e},
abD:function abD(d){this.a=d},
abE:function abE(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bHA:function bHA(d){this.a=d},
bHz:function bHz(){},
bHy:function bHy(d,e){this.a=d
this.b=e},
aT6:function aT6(){},
aTs:function aTs(){},
aTx:function aTx(){},
V1:function V1(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agC:function agC(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.eb$=e
_.bD$=f
_.c=_.a=null},
cqi:function cqi(){},
cqh:function cqh(d,e){this.a=d
this.b=e},
cqj:function cqj(d){this.a=d},
Xo:function Xo(d){this.a=d},
aF5:function aF5(d){this.a=d},
aTB:function aTB(){},
akz:function akz(){},
apM:function apM(d,e,f){this.c=d
this.a=e
this.b=f},
duL(d,e){},
a4V:function a4V(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aJA:function aJA(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cal:function cal(d){this.a=d},
cak:function cak(d,e){this.a=d
this.b=e},
aTq:function aTq(){},
duI(d,e){var x=null,w=d===D.apT?250:0
return new B.a4Y(d,w,e,new A.lo(x,x,y.J),new B.xV(x,C.Bk,x,!1,!1,C.aV,C.jt,1),$.ab())},
a4Y:function a4Y(d,e,f,g,h,i){var _=this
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
bik:function bik(d){this.a=d},
bil:function bil(d){this.a=d},
bim:function bim(d){this.a=d},
bin:function bin(d){this.a=d},
xV:function xV(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
ayM:function ayM(d){this.a=d},
bBn:function bBn(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bBo:function bBo(){}},D,G,E,H,I,K,L,M,N,O
J=c[1]
A=c[0]
C=c[2]
F=c[273]
B=a.updateHolder(c[13],B)
D=c[270]
G=c[85]
E=c[276]
H=c[190]
I=c[272]
K=c[123]
L=c[230]
M=c[274]
N=c[271]
O=c[275]
B.avP.prototype={}
B.U4.prototype={}
B.Js.prototype={
b8(d,e){var x=y.E
return e.G(A.cy($.bc(),new B.b5h(),y.D,x),x)===C.dl?D.cnv:D.cng}}
B.af7.prototype={
P(){return new B.af8()}}
B.af8.prototype={
ag(){var x=this
x.au()
$.aA.b3$.push(x)
x.kf()
x.r=B.dMt(new B.caN(x))},
m(){var x,w,v=this
$.aA.iu(v)
x=v.w
if(x!=null)x.aJ(0)
x=v.r
if(x!=null){w=$.O().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.y0(x)}v.a9()},
nc(d){if(d===C.ev)this.kf()},
D1(d){return this.b6K(d)},
kf(){return this.D1(!1)},
b6K(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$D1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.E(y.N,y.Y)
o=u.e
o=J.al(o==null?D.byq:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cJv(),$async$D1)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.caJ(u,s))
if(!d||s==null){x=1
break}for(o=J.al(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga5(t).b:null}if(q!=null){p=u.c.O(y.q).f
o=A.i(q,null,null,null,null,null,null,null)
p.a4(new A.bK(o,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$D1,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gD0(),n=q.d,m=n?1:0
if(n)n=D.beN
else{n=y.p
x=A.a([D.ckp,C.ji,D.adN,C.aC],n)
w=p==null
if(w&&!q.f)x.push(N.a8o)
else if(w)x.push(new B.ahy(o,null))
else if(J.dE(p))x.push(D.bJZ)
else{w=A.a([],n)
for(v=A.dk(p,0,y.Y),u=J.al(v.a),t=v.b,v=new A.bn(u,t,A.u(v).i("bn<1>"));v.q();){s=v.c
s=s>=0?new A.W(t+s,u.gD(u)):A.ah(A.bJ())
r=A.a([],n)
if(s.a>0)r.push(D.uK)
r.push(new B.aGD(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.ado(o,D.bws,m,new B.caL(q),n,null)}}
B.afK.prototype={
P(){return new B.afL()}}
B.afL.prototype={
ag(){this.au()
$.aA.b3$.push(this)
this.kf()},
m(){$.aA.iu(this)
this.a9()},
nc(d){if(d===C.ev)this.kf()},
kf(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kf=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cJx(),$async$kf)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.cgd(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kf,w)},
Qo(){var x=0,w=A.n(y.H),v=this,u
var $async$Qo=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ad(u).ac("/cobrar",null,y.X),$async$Qo)
case 2:if(v.c!=null)v.kf()
return A.l(null,w)}})
return A.m($async$Qo,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gD0(),k=y.p,j=A.a([D.cma,C.V,new B.V1(290,!1,l,n),C.ji,D.adL,C.aC],k),i=m==null
if(i&&!o.e)j.push(I.a8l)
else if(i)j.push(new B.ahy(l,n))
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
t=p}C.e.n(i,A.a([D.uK,new B.ajd(s,r,t,q>0,n,n)],k))}i.push(D.uK)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.ajd("Cobrado hoje",k,n,!1,G.cIV(m.b),n))
i.push(D.uK)
C.e.n(j,i)}return new B.ado(l,D.bx1,0,new B.cge(o),j,n)}}
B.ado.prototype={
t(d){var x=this,w=null,v=A.aR(d,C.b3,y.w).w
return A.cO(w,C.bv,A.bE(!0,A.FS(A.d5(A.a([new A.Q(C.i9,new A.di(C.bj,w,w,A.kx(C.fg,!1,new B.bVl(d),"Voltar"),w),w),D.bKA,C.ac,A.a4w(x.f,x.e,x.d),C.bp,new A.Q(C.bx,A.x(x.r,C.E,C.h,C.k),w)],y.p),w,new A.Z(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.Y,!1),!0,w)}}
B.aej.prototype={
t(d){var x=null
return A.i(this.c,x,x,x,x,C.L,x,x)}}
B.ahy.prototype={
t(d){var x=null
return new A.Q(C.q3,A.x(A.a([D.c7S,new A.an(A.cT(C.t7,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.k),x)}}
B.ajd.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.i(x.c,w,w,w,w,C.a5,w,w)],v),t=x.d
if(t.length!==0)u.push(A.i(t,w,w,w,w,C.L,w,w))
v=A.a([A.a1(A.x(u,C.G,C.h,C.k),1),C.ae],v)
u=x.e
if(u!=null){t=x.f?$.ay:C.y
v.push(A.y(w,A.i(u,w,w,w,w,C.zf,w,w),C.r,t,w,w,w,w,w,C.dM,w,w,w))}u=x.r
if(u!=null)v.push(A.i(u,w,w,w,w,C.a5,w,w))
return new A.Q(C.cq,A.K(v,C.u,C.h,C.k,0,w),w)}}
B.aiW.prototype={
t(d){var x=null,w=this.d?$.ay:C.y
return A.y(x,A.i(this.c,x,x,x,x,C.zf,x,x),C.r,w,x,x,x,x,x,C.dM,x,x,x)}}
B.aGD.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.ci[A.e6(l)-1])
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
if(k!=null)s=new A.W("Entrou \xe0s "+B.ddK(k),!0)
else if(t!=null){k=new A.W("Chegou \xe0s "+B.ddK(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bRS
else if(x)k=D.bQU
else k=m.f?D.bQs:D.bRv
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.y(C.H,j?D.aDf:A.x(A.a([A.i(""+A.av(l),n,n,n,n,D.c28,n,n),C.aL,A.i(C.ba[A.ao(l)-1].toUpperCase(),n,n,n,n,F.t5,n,n)],y.p),C.u,C.h,C.J),C.r,C.al,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.i(m.b,n,n,n,n,C.a5,n,n)],x)
if(u.length!==0)w.push(new A.Q(M.CI,A.i(u,n,n,n,n,C.L,n,n),n))
return new A.Q(C.eQ,A.K(A.a([k,C.dQ,A.a1(A.x(w,C.G,C.h,C.k),1),C.ae,new B.aiW(o,q,n)],x),C.u,C.h,C.k,0,n),n)}}
B.abD.prototype={
P(){return new B.abE(new A.aa(Date.now(),0,!1),C.lE)}}
B.abE.prototype={
ag(){var x=this
x.au()
$.aA.b3$.push(x)
x.kf()
x.as=A.rm(C.hC,new B.bHA(x))},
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
return A.d(A.aVs(),$async$kf)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bHy(u,t))
s=t==null?null:t.b
if(s==null)s=C.kz
u.Q=A.dd(s,u.gD0())
case 1:return A.l(v,w)}})
return A.m($async$kf,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gR().G($.bc(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.cb(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.l.eD(C.j.aL(x,1000)/1000)
u=C.l.ah(C.j.aL(x,1000)/C.j.aL(q.z.a,1000),0,1)
t=C.l.ah(A.aR(d,C.dn,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.K(A.a([new A.cn(x,52,s,!1,!0,p),C.ah,A.a1(A.x(A.a([A.i(w,1,C.S,p,p,C.ca,p,p),D.cgE],r),C.G,C.h,C.k),1)],r),C.u,C.h,C.k,0,p)
m=!m
if(m)x=A.awZ(C.t,A.kD("/q/"+n.a),C.yl,C.ym,C.Y,"C\xf3digo QR da conta",t)
else x=q.x?A.Bn(0,t,0,t):A.bY(A.x(A.a([C.aDs,C.aC,D.ceP,new A.an(A.cT(C.t7,p,p,q.gD0(),p,p),p)],r),C.u,C.h,C.J),p,p)
x=A.a([s,C.bp,A.bY(A.aD(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.bT,A.y(C.bj,A.arw(C.H,A.y(p,p,C.r,C.ua,p,p,p,p,p,p,p,p,p),p,u),C.r,C.bg,p,p,p,4,p,p,p,p,p),C.M,A.K(A.a([A.a1(A.i("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c5p,p,p),1),D.coJ],r),C.u,C.h,C.k,0,p)],r))
return A.x(x,C.E,C.h,C.k)}}
B.aT6.prototype={}
B.aTs.prototype={}
B.aTx.prototype={}
B.V1.prototype={
P(){return new B.agC(B.duI(D.apS,D.brz),null,null)}}
B.agC.prototype={
gKh(){var x,w=this,v=w.e
if(v===$){x=A.cE(null,O.MJ,null,null,w)
w.e!==$&&A.b1()
w.e=x
v=x}return v},
ag(){this.au()
$.aA.b3$.push(this)},
bW(){var x,w,v=this
v.dF()
x=v.c
x.toString
if(A.aR(x,null,y.w).w.ax)v.gKh().cX(0)
else{x=v.gKh()
w=x.r
if(!(w!=null&&w.a!=null))x.aCb(0,!0)}},
nc(d){if(this.f)return
if(d===C.ev)this.d.jz(0)
else if(d===C.mU)this.d.cX(0)},
m(){var x=this
$.aA.iu(x)
x.gKh().m()
x.d.m()
x.aPi()},
DA(d){return this.b8F(d)},
b8F(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$DA=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dNb(t)
if(p==null){s=u.c.O(y.q).f
s.XH()
s.a4(D.bYK)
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
return A.d(A.ad(r).ac(m,null,y.X),$async$DA)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jz(0),$async$DA)
case 5:case 1:return A.l(v,w)}})
return A.m($async$DA,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a5(16),s=x.d,r=y.p,q=A.bY(A.aD(A.bH(C.au,A.a([D.bP5,A.eY(x.gKh(),new B.cqh(x,u),w)],r),C.x,C.ay,w),u,u),w,w),p=A.a5(999)
r=A.a([A.ij(t,A.aD(A.bH(C.au,A.a([C.iQ,new B.a4V(s,x.gb8E(),new B.cqi(),w),q,A.cc(16,A.bY(A.y(w,D.cf9,C.r,w,w,new A.R(C.t,w,A.aV(C.bg,1),p,w,w,C.z),w,w,w,C.dM,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.dR,w),v,w))],r)
if(x.a.d)r.push(new A.ka(s,new B.cqj(x),w,w,y.n))
return A.x(r,C.E,C.h,C.k)}}
B.Xo.prototype={
t(d){return D.aow}}
B.aF5.prototype={
b0(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aE(),m=A.be()
m.r=C.t.gv(0)
m.b=C.bP
m.c=4
m.d=C.jn
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cP(n,C.aS,o,o,A.a([],v))
u.aq(new A.f6(2,44))
u.aq(new A.cV(2,16))
u.Af(D.bIz,D.yn)
u.aq(new A.cV(44,2))
d.e_(u,m)
u=new A.cP(n,C.aS,o,o,A.a([],v))
t=x-44
u.aq(new A.f6(t,2))
s=x-16
u.aq(new A.cV(s,2))
r=x-2
u.Af(new A.L(r,16),D.yn)
u.aq(new A.cV(r,44))
d.e_(u,m)
u=new A.cP(n,C.aS,o,o,A.a([],v))
q=w-44
u.aq(new A.f6(r,q))
p=w-16
u.aq(new A.cV(r,p))
r=w-2
u.Af(new A.L(s,r),D.yn)
u.aq(new A.cV(t,r))
d.e_(u,m)
v=new A.cP(n,C.aS,o,o,A.a([],v))
v.aq(new A.f6(44,r))
v.aq(new A.cV(16,r))
v.Af(new A.L(2,p),D.yn)
v.aq(new A.cV(2,q))
d.e_(v,m)},
dZ(d){return!1}}
B.aTB.prototype={}
B.akz.prototype={
m(){var x=this,w=x.bD$
if(w!=null)w.a1(0,x.gfY())
x.bD$=null
x.a9()},
bT(){this.ct()
this.cO()
this.fZ()}}
B.apM.prototype={
I(){return"DetectionSpeed."+this.b}}
B.a4V.prototype={
P(){return new B.aJA()}}
B.aJA.prototype={
b7y(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.ka(x,new B.cal(this),null,null,y.n)},
XR(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$XR=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hc(t,A.u(t).i("hc<1>")).Y3(s.d,!1,B.dMO())
x=2
return A.d(u.jz(0),$async$XR)
case 2:return A.l(null,w)}})
return A.m($async$XR,w)},
Mz(){var x=0,w=A.n(y.H),v=this,u
var $async$Mz=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aJ(0)
x=2
return A.d(y.r.b(u)?u:A.e9(u,y.H),$async$Mz)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cX(0),$async$Mz)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$Mz,w)},
ag(){var x,w=this
w.au()
x=w.a.c
w.d!==$&&A.bB()
w.d=x
w.XR()},
m(){this.a9()
this.Mz()},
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
B.aTq.prototype={}
B.a4Y.prototype={
bij(){var x=this
x.CW=$.I0().gavl().Y3(new B.bik(x),!1,new B.bil(x))
x.cx=$.I0().gaCL().lb(new B.bim(x))
x.cy=$.I0().gaDQ().lb(new B.bin(x))},
b7R(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aJ(0)
w=x.cx
if(w!=null)w.aJ(0)
w=x.cy
if(w!=null)w.aJ(0)
x.cy=x.cx=x.CW=null
w=x.a
x.sv(0,w.bqV(!1,w.r===C.jt?C.jt:C.ab1))
return!0},
jz(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jz=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.xU(C.xP,A.xT(null,null,C.xP.geR(0))))
if(s.a.e){x=1
break}r=C.Bk
q=new B.bBn(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bij()
x=7
return A.d($.I0().ll(0,q),$async$jz)
case 7:p=f
if(!s.db)s.sv(0,s.a.brf(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tu){o=m
if(!s.db)s.sv(0,s.a.brh(C.Bk,o,!0,!1,C.aV,C.jt,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jz,w)},
cX(d){var x=0,w=A.n(y.H),v=this
var $async$cX=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b7R()?2:3
break
case 2:x=4
return A.d($.I0().cX(0),$async$cX)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cX,w)},
tI(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tI=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ah(A.xU(C.a15,A.xT(null,null,C.a15.geR(0))))
if(u.db)A.ah(A.xU(C.xP,A.xT(null,null,C.xP.geR(0))))
if(!t.e){x=1
break}if(t.r===C.jt){x=1
break}x=3
return A.d($.I0().tI(),$async$tI)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tI,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.ha()
x=3
return A.d($.I0().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.xV.prototype={
M9(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.xV(w,v,f,u,t,s,r,k==null?x.w:k)},
bqV(d,e){var x=null
return this.M9(x,x,x,x,d,x,e,x)},
brf(d,e,f,g,h,i){return this.M9(d,e,null,f,g,h,i,null)},
brh(d,e,f,g,h,i,j){return this.M9(null,d,e,f,g,h,i,j)},
bqF(d){var x=null
return this.M9(x,x,x,x,x,x,x,d)},
bqA(d){var x=null
return this.M9(x,x,x,x,x,x,d,x)}}
B.ayM.prototype={
t(d){var x=null,w=A.a([D.bJL],y.p)
w.push(A.i(C.k0.geR(0),x,x,x,x,C.a9G,x,x))
return A.jX(A.bY(A.x(w,C.u,C.h,C.J),x,x),C.an,!0)}}
B.bBn.prototype={
ZJ(){var x,w,v=this,u=A.E(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("am<1,v>")
x=A.V(new A.am(x,new B.bBo(),w),w.i("aY.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["D<~>()","D<~>({announce:C})","D<~>(mE)","Xo(N,tu,e?)","cl(N,xV,e?)","e(N,xV,e?)","~(M,ce)"])
B.cKI.prototype={
$1(d){return new K.FA(L.yg,d,this.a)},
$S:1382}
B.cKF.prototype={
$1(d){return this.a.$0()},
$S:127}
B.cKG.prototype={
$1(d){return this.a.$0()},
$S:127}
B.cKH.prototype={
$1(d){return this.a.$0()},
$S:127}
B.b5h.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:133}
B.caN.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aJ(0)
x.w=A.dd(C.em,new B.caM(x))},
$S:0}
B.caM.prototype={
$0(){return this.a.D1(!0)},
$S:0}
B.caJ.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.caL.prototype={
$1(d){var x=this.a
return x.p(new B.caK(x,d))},
$S:11}
B.caK.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.cgd.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.cge.prototype={
$1(d){if(d===1)this.a.Qo()},
$S:11}
B.bVl.prototype={
$0(){return A.i2(this.a,!1)},
$S:0}
B.bHA.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bHz())},
$S:57}
B.bHz.prototype={
$0(){},
$S:0}
B.bHy.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).dK(v)
u.z=v>3e7?x:C.lE}},
$S:0}
B.cqi.prototype={
$3(d,e,f){return D.cky},
$S:z+3}
B.cqh.prototype={
$2(d,e){var x=null,w=this.a.gKh().x
w===$&&A.b()
return A.cc(x,A.y(x,x,C.r,C.ua,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:218}
B.cqj.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jt)return C.a9
x=t===C.ab2
t=x?C.dq:C.ey
w=A.a5(999)
v=x?"Ligada":"Desligada"
return new A.Q(D.ari,A.bp(u,!0,u,A.fo(!1,u,!0,A.y(u,A.K(A.a([D.azx,A.y(u,A.i(v,u,u,u,u,A.aM(u,u,x?C.ds:C.cp,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.r,u,u,new A.R(t,u,u,w,u,u,C.z),u,u,u,C.dM,u,u,u)],y.p),C.u,C.h,C.k,0,u),C.r,u,H.lq,E.Kl,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbCD(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a6,u),u)},
$S:z+4}
B.cal.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.aox}x=e.c
if(x!=null){w=new B.ayM(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jn(new B.cak(this.a,e))},
$S:z+5}
B.cak.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b7y(u,e)
v.a.toString
x=u.f
v=A.ak(1/0,e.a,e.b)
u=A.ak(1/0,e.c,e.d)
w=A.qk(A.Gl(A.DW(C.H,A.aD($.I0().avq(),x.b,x.a),C.r,C.bm),new A.ag(v,u)),C.x,null)
return w},
$S:96}
B.bik.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1383}
B.bil.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.x7(d)},
$S:71}
B.bim.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqA(d))},
$S:1384}
B.bin.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqF(d))},
$S:115}
B.bBo.prototype={
$1(d){return d.c},
$S:1385};(function aliases(){var x=B.akz.prototype
x.aPi=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.af8.prototype,"gD0",0,0,null,["$1$announce","$0"],["D1","kf"],1,0,0)
w(B.afL.prototype,"gD0","kf",0)
w(B.abE.prototype,"gD0","kf",0)
v(B.agC.prototype,"gb8E","DA",2)
u(B,"dMO","duL",6)
var t
w(t=B.a4Y.prototype,"gbCD","tI",0)
w(t,"geE","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.M,[B.avP,B.U4,B.xV,B.bBn])
v(A.bx,[B.cKI,B.cKF,B.cKG,B.cKH,B.b5h,B.caL,B.cge,B.bHA,B.cqi,B.cqj,B.cal,B.bik,B.bil,B.bim,B.bin,B.bBo])
u(B.Js,A.eS)
v(A.I,[B.af7,B.afK,B.V1,B.a4V])
v(A.a2,[B.aTs,B.aTx,B.aTB,B.aTq])
u(B.af8,B.aTs)
v(A.bS,[B.caN,B.caM,B.caJ,B.caK,B.cgd,B.bVl,B.bHz,B.bHy])
u(B.afL,B.aTx)
v(A.G,[B.ado,B.aej,B.ahy,B.ajd,B.aiW,B.aGD,B.Xo,B.ayM])
u(B.abD,A.dF)
u(B.aT6,A.dB)
u(B.abE,B.aT6)
u(B.akz,B.aTB)
u(B.agC,B.akz)
v(A.cI,[B.cqh,B.cak])
u(B.aF5,A.uT)
u(B.apM,A.fh)
u(B.aJA,B.aTq)
u(B.a4Y,A.d1)
x(B.aT6,A.ev)
x(B.aTs,A.ev)
x(B.aTx,A.ev)
x(B.aTB,A.ev)
w(B.akz,A.i_)
x(B.aTq,A.ev)})()
A.bG(b.typeUniverse,JSON.parse('{"af7":{"I":[],"e":[],"f":[]},"afK":{"I":[],"e":[],"f":[]},"abD":{"I":[],"e":[],"f":[]},"Js":{"I":[],"e":[],"f":[]},"af8":{"a2":["af7"],"ev":[]},"afL":{"a2":["afK"],"ev":[]},"ado":{"G":[],"e":[],"f":[]},"aej":{"G":[],"e":[],"f":[]},"ahy":{"G":[],"e":[],"f":[]},"ajd":{"G":[],"e":[],"f":[]},"aiW":{"G":[],"e":[],"f":[]},"aGD":{"G":[],"e":[],"f":[]},"abE":{"a2":["abD"],"ev":[]},"V1":{"I":[],"e":[],"f":[]},"Xo":{"G":[],"e":[],"f":[]},"agC":{"a2":["V1"],"ev":[]},"aF5":{"aX":[]},"a4V":{"I":[],"e":[],"f":[]},"aJA":{"a2":["a4V"],"ev":[]},"a4Y":{"d1":["xV"],"aX":[]},"ayM":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cG"),r:x("D<~>"),k:x("r<kI>"),x:x("r<ip>"),G:x("r<U4>"),v:x("r<fW>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(v,c,c?,v?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dP"),Y:x("U4"),N:x("c"),n:x("ka<xV>"),J:x("lo<mE>"),q:x("df"),z:x("@"),t:x("t<U4>?"),g:x("t<@>?"),X:x("M?"),u:x("avP?"),E:x("u3?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.adL=new A.qg("Hoje",22,null)
D.adN=new A.qg("D\xe1 entrada em",22,null)
D.c4w=new A.P(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.caz=new A.F("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c4w,C.a4,null,null,null,null,null,null)
D.bK4=new A.Q(C.ib,D.caz,null)
D.aiJ=new A.eO(C.H,null,null,D.bK4,null)
D.aow=new A.nA(C.cp,!0,D.aiJ,null)
D.aox=new A.nA(C.an,!0,null,null)
D.apS=new B.apM(0,0,"noDuplicates")
D.apT=new B.apM(1,1,"normal")
D.uK=new A.jZ(0.5,0.5,null,null,C.bg,null)
D.ari=new A.Z(0,14,0,0)
D.cg0=new A.F("Lanterna",null,C.bW,null,null,null,null,null,null,null)
D.azx=new A.bF(1,C.ao,D.cg0,null)
D.aDf=new A.b2(C.kI,22,C.y,null,null,null)
D.cm9=new B.aej("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bPI=new B.V1(420,!0,null,null)
D.beN=x([D.cm9,C.V,D.bPI],y.p)
D.brz=x([C.tG],y.k)
D.aHX=new A.ip("O meu QR",0)
D.PN=new A.ip("Scannear",0)
D.bws=x([D.aHX,D.PN],y.x)
D.aHW=new A.ip("Cobrar",0)
D.bx1=x([D.PN,D.aHW],y.x)
D.cpp=x([],y.k)
D.byq=x([],y.G)
D.bIz=new A.L(16,2)
D.aC4=new A.b3(57911,"MaterialIcons",null,!1)
D.aCu=new A.b2(D.aC4,null,C.t,null,null,null)
D.bJL=new A.Q(C.MU,D.aCu,null)
D.ccF=new A.F("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bW,null,null,null,null,null,null,null)
D.bJZ=new A.Q(C.q3,D.ccF,null)
D.cgT=new A.F("Sem marca\xe7\xf5es para hoje.",null,C.bW,null,null,null,null,null,null,null)
D.bKr=new A.Q(C.eQ,D.cgT,null)
D.caH=new A.F("Entrada",null,C.hu,null,null,null,null,null,null,null)
D.bKA=new A.Q(E.Nm,D.caH,null)
D.clb=new B.aF5(null)
D.aps=new A.rX(D.clb,null,C.aV,null,null)
D.bP5=new A.eK(0,0,0,0,null,null,D.aps,null)
D.yn=new A.b8(14,14)
D.bQs=new A.W("Bilhete",!1)
D.bQU=new A.W("Organizas",!1)
D.bRv=new A.W("Por entrar",!1)
D.bRS=new A.W("Sem bilhete pago",!1)
D.c8R=new A.F("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.bYK=new A.bK(D.c8R,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)
D.c28=new A.P(!0,C.y,null,null,null,null,20,C.F,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c5p=new A.P(!0,C.Z,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.hK,null,null)
D.c7S=new A.F("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bW,C.a4,null,null,null,null,null,null)
D.ceP=new A.F("Sem liga\xe7\xe3o",null,C.L,null,null,null,null,null,null,null)
D.cf9=new A.F("\xc0 procura de um QR\u2026",null,C.iz,null,null,null,null,null,null,null)
D.cgE=new A.F("Um QR para todos os eventos",null,C.L,null,null,null,null,null,null,null)
D.ckp=new B.abD(null)
D.cky=new B.Xo(null)
D.cma=new B.aej("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cng=new B.af7(null)
D.cnv=new B.afK(null)
D.coJ=new B.aiW("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["06vgwCnHPoJUcz9O8OfAxkXKniA="]=a.current})($__dart_deferred_initializers__);