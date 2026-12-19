((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,B={
dMQ(d){var x,w,v=A.aU("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fz(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aMU(w,x)},
cJb(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cJb=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
x=7
return A.d(p.hV("partner_today",y.z),$async$cJb)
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
J.bf(r,new A.aNl([k,n,m,l]))}}p=A.aB(J.h(s,"charged_cents"))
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
return A.m($async$cJb,w)},
avJ:function avJ(d,e,f){this.a=d
this.b=e
this.c=f},
duz(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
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
o.push(new A.aMI(A.d8(A.p(m.h(n,"at"))).cW(),l))}}return new B.U3(h,g,x,w,v,u,r,s,q,p,o)},
cJ9(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cJ9=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
x=7
return A.d(p.hV("my_entries",y.z),$async$cJ9)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.al(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bf(r,B.duz(q))}v=r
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
return A.m($async$cJ9,w)},
dM7(d){var x,w,v="public",u=$.P().b
u===$&&A.b()
x=u.gbq().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cKm(w)
u=u.ch
u===$&&A.b()
return u.LT(0,"entries-"+w,C.ys).NM(new B.cKj(d),C.GG,x.$1("user_id"),v,"event_checkins").NM(new B.cKk(d),C.GG,x.$1("user_id"),v,"booking_arrivals").NM(new B.cKl(d),C.GH,x.$1("buyer_id"),v,"event_tickets").PB(0)},
U3:function U3(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cKm:function cKm(d){this.a=d},
cKj:function cKj(d){this.a=d},
cKk:function cKk(d){this.a=d},
cKl:function cKl(d){this.a=d},
dr7(){return new B.Jq(null)},
ddq(d){return C.f.aP(C.j.k(A.hJ(d)),2,"0")+":"+C.f.aP(C.j.k(A.hv(d)),2,"0")},
Jq:function Jq(d){this.a=d},
b5c:function b5c(){},
af2:function af2(d){this.a=d},
af3:function af3(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
caD:function caD(d){this.a=d},
caC:function caC(d){this.a=d},
caz:function caz(d,e){this.a=d
this.b=e},
caB:function caB(d){this.a=d},
caA:function caA(d,e){this.a=d
this.b=e},
afE:function afE(d){this.a=d},
afF:function afF(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cfW:function cfW(d,e){this.a=d
this.b=e},
cfX:function cfX(d){this.a=d},
adl:function adl(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bVl:function bVl(d){this.a=d},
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
abA:function abA(d){this.a=d},
abB:function abB(d,e){var _=this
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
aT1:function aT1(){},
aTn:function aTn(){},
aTs:function aTs(){},
V0:function V0(d,e,f,g){var _=this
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
cq_:function cq_(){},
cpZ:function cpZ(d,e){this.a=d
this.b=e},
cq0:function cq0(d){this.a=d},
Xn:function Xn(d){this.a=d},
aF_:function aF_(d){this.a=d},
aTw:function aTw(){},
akt:function akt(){},
apF:function apF(d,e,f){this.c=d
this.a=e
this.b=f},
dup(d,e){},
a4T:function a4T(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aJv:function aJv(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cab:function cab(d){this.a=d},
caa:function caa(d,e){this.a=d
this.b=e},
aTl:function aTl(){},
dum(d,e){var x=null,w=d===D.apH?250:0
return new B.a4W(d,w,e,new A.ln(x,x,y.J),new B.xU(x,C.Bh,x,!1,!1,C.aV,C.jr,1),$.ab())},
a4W:function a4W(d,e,f,g,h,i){var _=this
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
bij:function bij(d){this.a=d},
bik:function bik(d){this.a=d},
bil:function bil(d){this.a=d},
bim:function bim(d){this.a=d},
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
B.U3.prototype={}
B.Jq.prototype={
b7(d,e){var x=y.E
return e.G(A.cx($.bc(),new B.b5c(),y.D,x),x)===C.dn?D.cnk:D.cn5}}
B.af2.prototype={
P(){return new B.af3()}}
B.af3.prototype={
ag(){var x=this
x.av()
$.aA.b3$.push(x)
x.kf()
x.r=B.dM7(new B.caD(x))},
m(){var x,w,v=this
$.aA.iu(v)
x=v.w
if(x!=null)x.aJ(0)
x=v.r
if(x!=null){w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.xX(x)}v.a9()},
nc(d){if(d===C.eu)this.kf()},
D_(d){return this.b6C(d)},
kf(){return this.D_(!1)},
b6C(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$D_=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.E(y.N,y.Y)
o=u.e
o=J.al(o==null?D.bye:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cJ9(),$async$D_)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.caz(u,s))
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
return A.m($async$D_,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gCZ(),n=q.d,m=n?1:0
if(n)n=D.beB
else{n=y.p
x=A.a([D.ckc,C.jg,D.adC,C.aC],n)
w=p==null
if(w&&!q.f)x.push(N.a8p)
else if(w)x.push(new B.ahs(o,null))
else if(J.dE(p))x.push(D.bJN)
else{w=A.a([],n)
for(v=A.du(p,0,y.Y),u=J.al(v.a),t=v.b,v=new A.bq(u,t,A.u(v).i("bq<1>"));v.q();){s=v.c
s=s>=0?new A.W(t+s,u.gD(u)):A.ah(A.bK())
r=A.a([],n)
if(s.a>0)r.push(D.uJ)
r.push(new B.aGy(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.adl(o,D.bwg,m,new B.caB(q),n,null)}}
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
return A.d(B.cJb(),$async$kf)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.cfW(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kf,w)},
Qn(){var x=0,w=A.n(y.H),v=this,u
var $async$Qn=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ae(u).ad("/cobrar",null,y.X),$async$Qn)
case 2:if(v.c!=null)v.kf()
return A.l(null,w)}})
return A.m($async$Qn,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gCZ(),k=y.p,j=A.a([D.cm_,C.U,new B.V0(290,!1,l,n),C.jg,D.adA,C.aC],k),i=m==null
if(i&&!o.e)j.push(I.a8m)
else if(i)j.push(new B.ahs(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bKf)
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
t=p}C.e.n(i,A.a([D.uJ,new B.aj7(s,r,t,q>0,n,n)],k))}i.push(D.uJ)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.aj7("Cobrado hoje",k,n,!1,G.cIz(m.b),n))
i.push(D.uJ)
C.e.n(j,i)}return new B.adl(l,D.bwQ,0,new B.cfX(o),j,n)}}
B.adl.prototype={
t(d){var x=this,w=null,v=A.aR(d,C.b3,y.w).w
return A.cO(w,C.bw,A.bE(!0,A.FQ(A.d5(A.a([new A.Q(C.i6,new A.dn(C.bk,w,w,A.ky(C.fg,!1,new B.bVl(d),"Voltar"),w),w),D.bKo,C.ac,A.atJ(x.f,x.e,x.d),C.bp,new A.Q(C.bu,A.x(x.r,C.E,C.h,C.l),w)],y.p),w,new A.a_(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.Z,!1),!0,w)}}
B.aee.prototype={
t(d){var x=null
return A.i(this.c,x,x,x,x,C.L,x,x)}}
B.ahs.prototype={
t(d){var x=null
return new A.Q(C.q3,A.x(A.a([D.c7J,new A.an(A.cT(C.t7,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.l),x)}}
B.aj7.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.i(x.c,w,w,w,w,C.a5,w,w)],v),t=x.d
if(t.length!==0)u.push(A.i(t,w,w,w,w,C.L,w,w))
v=A.a([A.a1(A.x(u,C.G,C.h,C.l),1),C.ae],v)
u=x.e
if(u!=null){t=x.f?$.ay:C.y
v.push(A.y(w,A.i(u,w,w,w,w,C.za,w,w),C.r,t,w,w,w,w,w,C.dN,w,w,w))}u=x.r
if(u!=null)v.push(A.i(u,w,w,w,w,C.a5,w,w))
return new A.Q(C.cv,A.K(v,C.u,C.h,C.l,0,w),w)}}
B.aiQ.prototype={
t(d){var x=null,w=this.d?$.ay:C.y
return A.y(x,A.i(this.c,x,x,x,x,C.za,x,x),C.r,w,x,x,x,x,x,C.dN,x,x,x)}}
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
if(k!=null)s=new A.W("Entrou \xe0s "+B.ddq(k),!0)
else if(t!=null){k=new A.W("Chegou \xe0s "+B.ddq(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bRG
else if(x)k=D.bQI
else k=m.f?D.bQg:D.bRj
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.y(C.H,j?D.aD4:A.x(A.a([A.i(""+A.aw(l),n,n,n,n,D.c1Z,n,n),C.aO,A.i(C.b8[A.ao(l)-1].toUpperCase(),n,n,n,n,F.t5,n,n)],y.p),C.u,C.h,C.J),C.r,C.am,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.i(m.b,n,n,n,n,C.a5,n,n)],x)
if(u.length!==0)w.push(new A.Q(M.CH,A.i(u,n,n,n,n,C.L,n,n),n))
return new A.Q(C.fy,A.K(A.a([k,C.dQ,A.a1(A.x(w,C.G,C.h,C.l),1),C.ae,new B.aiQ(o,q,n)],x),C.u,C.h,C.l,0,n),n)}}
B.abA.prototype={
P(){return new B.abB(new A.aa(Date.now(),0,!1),C.lB)}}
B.abB.prototype={
ag(){var x=this
x.av()
$.aA.b3$.push(x)
x.kf()
x.as=A.rk(C.hz,new B.bHA(x))},
m(){var x,w=this
$.aA.iu(w)
x=w.Q
if(x!=null)x.aJ(0)
x=w.as
if(x!=null)x.aJ(0)
w.a9()},
nc(d){var x
if(d===C.eu)this.kf()
else if(d===C.mQ){x=this.Q
if(x!=null)x.aJ(0)}},
kf(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kf=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aJ(0)
x=3
return A.d(A.aVn(),$async$kf)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bHy(u,t))
s=t==null?null:t.b
if(s==null)s=C.kA
u.Q=A.dd(s,u.gCZ())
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
s=A.K(A.a([new A.cj(x,52,s,!1,!0,p),C.ai,A.a1(A.x(A.a([A.i(w,1,C.V,p,p,C.ca,p,p),D.cgs],r),C.G,C.h,C.l),1)],r),C.u,C.h,C.l,0,p)
m=!m
if(m)x=A.bqe(C.t,A.kD("/q/"+n.a),C.GJ,C.GK,C.Z,"C\xf3digo QR da conta",t)
else x=q.x?A.Bm(0,t,0,t):A.bY(A.x(A.a([C.aDh,C.aC,D.ceD,new A.an(A.cT(C.t7,p,p,q.gCZ(),p,p),p)],r),C.u,C.h,C.J),p,p)
x=A.a([s,C.bp,A.bY(A.aG(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.bS,A.y(C.bk,A.aro(C.H,A.y(p,p,C.r,C.u9,p,p,p,p,p,p,p,p,p),p,u),C.r,C.bg,p,p,p,4,p,p,p,p,p),C.M,A.K(A.a([A.a1(A.i("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c5g,p,p),1),D.coy],r),C.u,C.h,C.l,0,p)],r))
return A.x(x,C.E,C.h,C.l)}}
B.aT1.prototype={}
B.aTn.prototype={}
B.aTs.prototype={}
B.V0.prototype={
P(){return new B.agw(B.dum(D.apG,D.brn),null,null)}}
B.agw.prototype={
gKg(){var x,w=this,v=w.e
if(v===$){x=A.cF(null,O.MN,null,null,w)
w.e!==$&&A.b1()
w.e=x
v=x}return v},
ag(){this.av()
$.aA.b3$.push(this)},
bW(){var x,w,v=this
v.dF()
x=v.c
x.toString
if(A.aR(x,null,y.w).w.ax)v.gKg().cX(0)
else{x=v.gKg()
w=x.r
if(!(w!=null&&w.a!=null))x.aC7(0,!0)}},
nc(d){if(this.f)return
if(d===C.eu)this.d.jV(0)
else if(d===C.mQ)this.d.cX(0)},
m(){var x=this
$.aA.iu(x)
x.gKg().m()
x.d.m()
x.aPe()},
Dz(d){return this.b8x(d)},
b8x(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$Dz=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dMQ(t)
if(p==null){s=u.c.O(y.q).f
s.XF()
s.a4(D.bYz)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cX(0),$async$Dz)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ae(r).ad(m,null,y.X),$async$Dz)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jV(0),$async$Dz)
case 5:case 1:return A.l(v,w)}})
return A.m($async$Dz,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a5(16),s=x.d,r=y.p,q=A.bY(A.aG(A.bH(C.au,A.a([D.bOU,A.eY(x.gKg(),new B.cpZ(x,u),w)],r),C.x,C.az,w),u,u),w,w),p=A.a5(999)
r=A.a([A.i4(t,A.aG(A.bH(C.au,A.a([C.iM,new B.a4T(s,x.gb8w(),new B.cq_(),w),q,A.cc(16,A.bY(A.y(w,D.ceY,C.r,w,w,new A.R(C.t,w,A.aV(C.bg,1),p,w,w,C.z),w,w,w,C.dN,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.dR,w),v,w))],r)
if(x.a.d)r.push(new A.kb(s,new B.cq0(x),w,w,y.n))
return A.x(r,C.E,C.h,C.l)}}
B.Xn.prototype={
t(d){return D.aok}}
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
u.Ac(D.bIn,D.yj)
u.ar(new A.cV(44,2))
d.e_(u,m)
u=new A.cP(n,C.aS,o,o,A.a([],v))
t=x-44
u.ar(new A.f6(t,2))
s=x-16
u.ar(new A.cV(s,2))
r=x-2
u.Ac(new A.L(r,16),D.yj)
u.ar(new A.cV(r,44))
d.e_(u,m)
u=new A.cP(n,C.aS,o,o,A.a([],v))
q=w-44
u.ar(new A.f6(r,q))
p=w-16
u.ar(new A.cV(r,p))
r=w-2
u.Ac(new A.L(s,r),D.yj)
u.ar(new A.cV(t,r))
d.e_(u,m)
v=new A.cP(n,C.aS,o,o,A.a([],v))
v.ar(new A.f6(44,r))
v.ar(new A.cV(16,r))
v.Ac(new A.L(2,p),D.yj)
v.ar(new A.cV(2,q))
d.e_(v,m)},
dZ(d){return!1}}
B.aTw.prototype={}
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
B.a4T.prototype={
P(){return new B.aJv()}}
B.aJv.prototype={
b7q(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.kb(x,new B.cab(this),null,null,y.n)},
XP(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$XP=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hb(t,A.u(t).i("hb<1>")).Y1(s.d,!1,B.dMs())
x=2
return A.d(u.jV(0),$async$XP)
case 2:return A.l(null,w)}})
return A.m($async$XP,w)},
My(){var x=0,w=A.n(y.H),v=this,u
var $async$My=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aJ(0)
x=2
return A.d(y.r.b(u)?u:A.e8(u,y.H),$async$My)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cX(0),$async$My)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$My,w)},
ag(){var x,w=this
w.av()
x=w.a.c
w.d!==$&&A.bB()
w.d=x
w.XP()},
m(){this.a9()
this.My()},
nc(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.xO}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jV(0)
break
case 2:w.cX(0)
break}}}
B.aTl.prototype={}
B.a4W.prototype={
bi9(){var x=this
x.CW=$.I0().gavg().Y1(new B.bij(x),!1,new B.bik(x))
x.cx=$.I0().gaCH().lb(new B.bil(x))
x.cy=$.I0().gaDM().lb(new B.bim(x))},
b7J(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aJ(0)
w=x.cx
if(w!=null)w.aJ(0)
w=x.cy
if(w!=null)w.aJ(0)
x.cy=x.cx=x.CW=null
w=x.a
x.sv(0,w.bqJ(!1,w.r===C.jr?C.jr:C.ab2))
return!0},
jV(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jV=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.xT(C.xN,A.xS(null,null,C.xN.geR(0))))
if(s.a.e){x=1
break}r=C.Bh
q=new B.bBn(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bi9()
x=7
return A.d($.I0().ll(0,q),$async$jV)
case 7:p=f
if(!s.db)s.sv(0,s.a.br3(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tu){o=m
if(!s.db)s.sv(0,s.a.br5(C.Bh,o,!0,!1,C.aV,C.jr,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jV,w)},
cX(d){var x=0,w=A.n(y.H),v=this
var $async$cX=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b7J()?2:3
break
case 2:x=4
return A.d($.I0().cX(0),$async$cX)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cX,w)},
tJ(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tJ=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ah(A.xT(C.a16,A.xS(null,null,C.a16.geR(0))))
if(u.db)A.ah(A.xT(C.xN,A.xS(null,null,C.xN.geR(0))))
if(!t.e){x=1
break}if(t.r===C.jr){x=1
break}x=3
return A.d($.I0().tJ(),$async$tJ)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tJ,w)},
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
B.xU.prototype={
M8(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.xU(w,v,f,u,t,s,r,k==null?x.w:k)},
bqJ(d,e){var x=null
return this.M8(x,x,x,x,d,x,e,x)},
br3(d,e,f,g,h,i){return this.M8(d,e,null,f,g,h,i,null)},
br5(d,e,f,g,h,i,j){return this.M8(null,d,e,f,g,h,i,j)},
bqt(d){var x=null
return this.M8(x,x,x,x,x,x,x,d)},
bqo(d){var x=null
return this.M8(x,x,x,x,x,x,d,x)}}
B.ayF.prototype={
t(d){var x=null,w=A.a([D.bJz],y.p)
w.push(A.i(C.k1.geR(0),x,x,x,x,C.a9H,x,x))
return A.jW(A.bY(A.x(w,C.u,C.h,C.J),x,x),C.an,!0)}}
B.bBn.prototype={
ZH(){var x,w,v=this,u=A.E(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("am<1,v>")
x=A.V(new A.am(x,new B.bBo(),w),w.i("b_.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["D<~>()","D<~>({announce:B})","D<~>(mC)","Xn(N,tu,e?)","cm(N,xU,e?)","e(N,xU,e?)","~(M,ce)"])
B.cKm.prototype={
$1(d){return new K.Fy(L.ye,d,this.a)},
$S:1381}
B.cKj.prototype={
$1(d){return this.a.$0()},
$S:142}
B.cKk.prototype={
$1(d){return this.a.$0()},
$S:142}
B.cKl.prototype={
$1(d){return this.a.$0()},
$S:142}
B.b5c.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:135}
B.caD.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aJ(0)
x.w=A.dd(C.ej,new B.caC(x))},
$S:0}
B.caC.prototype={
$0(){return this.a.D_(!0)},
$S:0}
B.caz.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.caB.prototype={
$1(d){var x=this.a
return x.p(new B.caA(x,d))},
$S:11}
B.caA.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.cfW.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.cfX.prototype={
$1(d){if(d===1)this.a.Qn()},
$S:11}
B.bVl.prototype={
$0(){return A.i1(this.a,!1)},
$S:0}
B.bHA.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bHz())},
$S:59}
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
u.z=v>3e7?x:C.lB}},
$S:0}
B.cq_.prototype={
$3(d,e,f){return D.ckl},
$S:z+3}
B.cpZ.prototype={
$2(d,e){var x=null,w=this.a.gKg().x
w===$&&A.b()
return A.cc(x,A.y(x,x,C.r,C.u9,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:234}
B.cq0.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jr)return C.a9
x=t===C.ab3
t=x?C.ds:C.ex
w=A.a5(999)
v=x?"Ligada":"Desligada"
return new A.Q(D.ar6,A.bo(u,!0,u,A.fp(!1,u,!0,A.y(u,A.K(A.a([D.azl,A.y(u,A.i(v,u,u,u,u,A.aM(u,u,x?C.du:C.cC,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.r,u,u,new A.R(t,u,u,w,u,u,C.z),u,u,u,C.dN,u,u,u)],y.p),C.u,C.h,C.l,0,u),C.r,u,H.lp,E.Ko,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbCq(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a6,u),u)},
$S:z+4}
B.cab.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.aol}x=e.c
if(x!=null){w=new B.ayF(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.k_(new B.caa(this.a,e))},
$S:z+5}
B.caa.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b7q(u,e)
v.a.toString
x=u.f
v=A.ak(1/0,e.a,e.b)
u=A.ak(1/0,e.c,e.d)
w=A.rR(A.Gj(A.DT(C.H,A.aG($.I0().avl(),x.b,x.a),C.r,C.bm),new A.ag(v,u)),C.x,null)
return w},
$S:111}
B.bij.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1382}
B.bik.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.x5(d)},
$S:71}
B.bil.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqo(d))},
$S:1383}
B.bim.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqt(d))},
$S:116}
B.bBo.prototype={
$1(d){return d.c},
$S:1384};(function aliases(){var x=B.akt.prototype
x.aPe=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.af3.prototype,"gCZ",0,0,null,["$1$announce","$0"],["D_","kf"],1,0,0)
w(B.afF.prototype,"gCZ","kf",0)
w(B.abB.prototype,"gCZ","kf",0)
v(B.agw.prototype,"gb8w","Dz",2)
u(B,"dMs","dup",6)
var t
w(t=B.a4W.prototype,"gbCq","tJ",0)
w(t,"geE","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.M,[B.avJ,B.U3,B.xU,B.bBn])
v(A.bx,[B.cKm,B.cKj,B.cKk,B.cKl,B.b5c,B.caB,B.cfX,B.bHA,B.cq_,B.cq0,B.cab,B.bij,B.bik,B.bil,B.bim,B.bBo])
u(B.Jq,A.eT)
v(A.I,[B.af2,B.afE,B.V0,B.a4T])
v(A.a2,[B.aTn,B.aTs,B.aTw,B.aTl])
u(B.af3,B.aTn)
v(A.bS,[B.caD,B.caC,B.caz,B.caA,B.cfW,B.bVl,B.bHz,B.bHy])
u(B.afF,B.aTs)
v(A.G,[B.adl,B.aee,B.ahs,B.aj7,B.aiQ,B.aGy,B.Xn,B.ayF])
u(B.abA,A.dF)
u(B.aT1,A.dB)
u(B.abB,B.aT1)
u(B.akt,B.aTw)
u(B.agw,B.akt)
v(A.cJ,[B.cpZ,B.caa])
u(B.aF_,A.uS)
u(B.apF,A.fi)
u(B.aJv,B.aTl)
u(B.a4W,A.d1)
x(B.aT1,A.ev)
x(B.aTn,A.ev)
x(B.aTs,A.ev)
x(B.aTw,A.ev)
w(B.akt,A.hZ)
x(B.aTl,A.ev)})()
A.bF(b.typeUniverse,JSON.parse('{"af2":{"I":[],"e":[],"f":[]},"afE":{"I":[],"e":[],"f":[]},"abA":{"I":[],"e":[],"f":[]},"Jq":{"I":[],"e":[],"f":[]},"af3":{"a2":["af2"],"ev":[]},"afF":{"a2":["afE"],"ev":[]},"adl":{"G":[],"e":[],"f":[]},"aee":{"G":[],"e":[],"f":[]},"ahs":{"G":[],"e":[],"f":[]},"aj7":{"G":[],"e":[],"f":[]},"aiQ":{"G":[],"e":[],"f":[]},"aGy":{"G":[],"e":[],"f":[]},"abB":{"a2":["abA"],"ev":[]},"V0":{"I":[],"e":[],"f":[]},"Xn":{"G":[],"e":[],"f":[]},"agw":{"a2":["V0"],"ev":[]},"aF_":{"aX":[]},"a4T":{"I":[],"e":[],"f":[]},"aJv":{"a2":["a4T"],"ev":[]},"a4W":{"d1":["xU"],"aX":[]},"ayF":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cH"),r:x("D<~>"),k:x("r<kI>"),x:x("r<jI>"),G:x("r<U3>"),v:x("r<fT>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(v,c,c?,v?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dS"),Y:x("U3"),N:x("c"),n:x("kb<xU>"),J:x("ln<mC>"),q:x("df"),z:x("@"),t:x("t<U3>?"),g:x("t<@>?"),X:x("M?"),u:x("avJ?"),E:x("u3?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.adA=new A.rI("Hoje",22,null)
D.adC=new A.rI("D\xe1 entrada em",22,null)
D.c4n=new A.O(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cao=new A.F("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c4n,C.a3,null,null,null,null,null,null)
D.bJT=new A.Q(C.i8,D.cao,null)
D.aiy=new A.eR(C.H,null,null,D.bJT,null)
D.aok=new A.nz(C.cC,!0,D.aiy,null)
D.aol=new A.nz(C.an,!0,null,null)
D.apG=new B.apF(0,0,"noDuplicates")
D.apH=new B.apF(1,1,"normal")
D.uJ=new A.jY(0.5,0.5,null,null,C.bg,null)
D.ar6=new A.a_(0,14,0,0)
D.cfP=new A.F("Lanterna",null,C.bW,null,null,null,null,null,null,null)
D.azl=new A.bG(1,C.ap,D.cfP,null)
D.aD4=new A.b2(C.kI,22,C.y,null,null,null)
D.clZ=new B.aee("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bPw=new B.V0(420,!0,null,null)
D.beB=x([D.clZ,C.U,D.bPw],y.p)
D.brn=x([C.tG],y.k)
D.aHL=new A.jI("O meu QR",0)
D.PO=new A.jI("Scannear",0)
D.bwg=x([D.aHL,D.PO],y.x)
D.aHK=new A.jI("Cobrar",0)
D.bwQ=x([D.PO,D.aHK],y.x)
D.cpe=x([],y.k)
D.bye=x([],y.G)
D.bIn=new A.L(16,2)
D.aBU=new A.b3(57911,"MaterialIcons",null,!1)
D.aCj=new A.b2(D.aBU,null,C.t,null,null,null)
D.bJz=new A.Q(C.MW,D.aCj,null)
D.cct=new A.F("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bW,null,null,null,null,null,null,null)
D.bJN=new A.Q(C.q3,D.cct,null)
D.cgH=new A.F("Sem marca\xe7\xf5es para hoje.",null,C.bW,null,null,null,null,null,null,null)
D.bKf=new A.Q(C.fy,D.cgH,null)
D.caw=new A.F("Entrada",null,C.hr,null,null,null,null,null,null,null)
D.bKo=new A.Q(E.Nn,D.caw,null)
D.ckZ=new B.aF_(null)
D.apg=new A.rX(D.ckZ,null,C.aV,null,null)
D.bOU=new A.eK(0,0,0,0,null,null,D.apg,null)
D.yj=new A.b8(14,14)
D.bQg=new A.W("Bilhete",!1)
D.bQI=new A.W("Organizas",!1)
D.bRj=new A.W("Por entrar",!1)
D.bRG=new A.W("Sem bilhete pago",!1)
D.c8G=new A.F("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.bYz=new A.bJ(D.c8G,null,null,null,null,null,null,null,null,null,null,null,null,C.S,!1,null,null,null,C.x,null)
D.c1Z=new A.O(!0,C.y,null,null,null,null,20,C.F,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c5g=new A.O(!0,C.Y,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.hG,null,null)
D.c7J=new A.F("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bW,C.a3,null,null,null,null,null,null)
D.ceD=new A.F("Sem liga\xe7\xe3o",null,C.L,null,null,null,null,null,null,null)
D.ceY=new A.F("\xc0 procura de um QR\u2026",null,C.iw,null,null,null,null,null,null,null)
D.cgs=new A.F("Um QR para todos os eventos",null,C.L,null,null,null,null,null,null,null)
D.ckc=new B.abA(null)
D.ckl=new B.Xn(null)
D.cm_=new B.aee("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cn5=new B.af2(null)
D.cnk=new B.afE(null)
D.coy=new B.aiQ("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["n9VNoqddk5sfDYOLzj/jK3eHhIQ="]=a.current})($__dart_deferred_initializers__);