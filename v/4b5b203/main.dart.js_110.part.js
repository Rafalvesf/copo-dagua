((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
ebJ(d){var x,w,v=A.aW("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fn(C.f.C(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aT6(w,x)},
d3c(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$d3c=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&A.b()
x=7
return A.d(p.hN("partner_today",y.z),$async$d3c)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.ab(o==null?C.al:o)
while(o.p()){q=o.gB(o)
if(p.b(q)){n=J.i(q,"event")
n=A.o(n==null?"Evento":n)
m=A.y(J.i(q,"booking_number"))
l=A.aA(J.i(q,"people"))
l=l==null?null:C.j.H(l)
k=A.aA(J.i(q,"arrived"))
k=k==null?null:C.j.H(k)
if(k==null)k=0
J.b4(r,new A.aTD([k,n,m,l]))}}p=A.aA(J.i(s,"charged_cents"))
p=p==null?null:C.j.H(p)
if(p==null)p=0
o=A.aA(J.i(s,"charged_count"))
o=o==null?null:C.j.H(o)
if(o==null)o=0
v=new B.aBj(r,p,o)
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
return A.m($async$d3c,w)},
aBj:function aBj(d,e,f){this.a=d
this.b=e
this.c=f},
dTD(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d),i=j.h(d,"ticket"),h=A.o(j.h(d,"event_id")),g=j.h(d,"event")
g=A.o(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cq(A.o(x==null?"":x))
w=A.y(j.h(d,"location"))
v=J.r(j.h(d,"role"),"organizer")
u=J.r(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.y(J.i(i,"status")):k
if(s){s=A.aA(J.i(i,"quantity"))
s=s==null?k:C.j.H(s)
if(s==null)s=1}else s=1
q=A.aA(j.h(d,"table"))
q=q==null?k:C.j.H(q)
p=j.h(d,"checked_in_at")
p=A.cq(A.o(p==null?"":p))
p=p==null?k:p.c6()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.ab(j==null?C.al:j)
while(j.p()){n=j.gB(j)
if(t.b(n)&&A.cq(A.o(J.i(n,"at")))!=null){m=J.a7(n)
l=m.h(n,"partner")
l=A.o(l==null?"Parceiro":l)
o.push(new A.aST(A.ds(A.o(m.h(n,"at"))).c6(),l))}}return new B.WG(h,g,x,w,v,u,r,s,q,p,o)},
d3a(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$d3a=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&A.b()
x=7
return A.d(p.hN("my_entries",y.z),$async$d3a)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ab(s),o=y.f;p.p();){q=p.gB(p)
if(o.b(q))J.b4(r,B.dTD(q))}v=r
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
return A.m($async$d3a,w)},
eaX(d){var x,w,v="public",u=$.O().b
u===$&&A.b()
x=u.gbh().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.d4q(w)
u=u.ch
u===$&&A.b()
return u.Oj(0,"entries-"+w,C.zS).Qh(new B.d4n(d),C.IS,x.$1("user_id"),v,"event_checkins").Qh(new B.d4o(d),C.IS,x.$1("user_id"),v,"booking_arrivals").Qh(new B.d4p(d),C.IT,x.$1("buyer_id"),v,"event_tickets").S7(0)},
WG:function WG(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
d4q:function d4q(d){this.a=d},
d4n:function d4n(d){this.a=d},
d4o:function d4o(d){this.a=d},
d4p:function d4p(d){this.a=d},
dQ0(){return new B.Lu(null)},
dBo(d){return C.f.aJ(C.k.k(A.f7(d)),2,"0")+":"+C.f.aJ(C.k.k(A.f3(d)),2,"0")},
Lu:function Lu(d){this.a=d},
bcE:function bcE(){},
ajd:function ajd(d){this.a=d},
aje:function aje(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
cof:function cof(d){this.a=d},
coe:function coe(d){this.a=d},
cob:function cob(d,e){this.a=d
this.b=e},
cod:function cod(d){this.a=d},
coc:function coc(d,e){this.a=d
this.b=e},
ajX:function ajX(d){this.a=d},
ajY:function ajY(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cvd:function cvd(d,e){this.a=d
this.b=e},
cve:function cve(d){this.a=d},
ahb:function ahb(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
c3B:function c3B(d){this.a=d},
aic:function aic(d,e){this.c=d
this.a=e},
alT:function alT(d,e){this.c=d
this.a=e},
anL:function anL(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
anr:function anr(d,e,f){this.c=d
this.d=e
this.a=f},
aMn:function aMn(d,e){this.c=d
this.a=e},
afd:function afd(d){this.a=d},
afe:function afe(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bR3:function bR3(d){this.a=d},
bR2:function bR2(){},
bR1:function bR1(d,e){this.a=d
this.b=e},
aZx:function aZx(){},
aZT:function aZT(){},
aZZ:function aZZ(){},
XI:function XI(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
akV:function akV(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.ee$=e
_.bC$=f
_.c=_.a=null},
cGA:function cGA(){},
cGz:function cGz(d,e){this.a=d
this.b=e},
cGB:function cGB(d){this.a=d},
a_a:function a_a(d){this.a=d},
aKP:function aKP(d){this.a=d},
b_2:function b_2(){},
aph:function aph(){},
auX:function auX(d,e,f){this.c=d
this.a=e
this.b=f},
dTt(d,e){},
a8i:function a8i(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aPC:function aPC(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cnN:function cnN(d){this.a=d},
cnM:function cnM(d,e){this.a=d
this.b=e},
aZR:function aZR(){},
dTq(d,e){var x=null,w=d===D.atr?250:0
return new B.a8l(d,w,e,new A.l6(x,x,y.J),new B.zk(x,C.CN,x,!1,!1,C.aX,C.jZ,1),$.ae())},
a8l:function a8l(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.W$=0
_.a0$=i
_.aH$=_.ba$=0},
bqB:function bqB(d){this.a=d},
bqC:function bqC(d){this.a=d},
bqD:function bqD(d){this.a=d},
bqE:function bqE(d){this.a=d},
zk:function zk(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aEi:function aEi(d){this.a=d},
bK3:function bK3(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bK4:function bK4(){}},D,E,F,G,H,I,K,L,M,N,O,P
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[13],B)
D=c[309]
E=c[94]
F=c[316]
G=c[300]
H=c[315]
I=c[311]
K=c[312]
L=c[137]
M=c[262]
N=c[313]
O=c[310]
P=c[314]
B.aBj.prototype={}
B.WG.prototype={}
B.Lu.prototype={
b8(d,e){var x=y.E
return e.E(A.cE($.bb(),new B.bcE(),y.D,x),x)===C.dE?D.cxo:D.cx9}}
B.ajd.prototype={
P(){return new B.aje()}}
B.aje.prototype={
ac(){var x=this
x.an()
$.aD.b3$.push(x)
x.kF()
x.r=B.eaX(new B.cof(x))},
q(){var x,w,v=this
$.aD.iJ(v)
x=v.w
if(x!=null)x.av(0)
x=v.r
if(x!=null){w=$.O().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yZ(x)}v.a8()},
nw(d){if(d===C.f4)this.kF()},
EA(d){return this.bf_(d)},
kF(){return this.EA(!1)},
bf_(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$EA=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.J(y.N,y.Y)
o=u.e
o=J.ab(o==null?D.bDc:o)
while(o.p()){t=o.gB(o)
p.j(0,t.a,t)}x=3
return A.d(B.d3a(),$async$EA)
case 3:s=f
if(u.c==null){x=1
break}u.m(new B.cob(u,s))
if(!d||s==null){x=1
break}for(o=J.ab(s);o.p();){t=o.gB(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga4(t).b:null}if(q!=null){p=u.c.S(y.q).f
o=A.f(q,null,null,null,null,null,null,null,null)
p.a2(new A.bM(o,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$EA,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gEz(),n=q.d,m=n?1:0
if(n)n=D.bj7
else{n=y.p
x=A.a([D.ctV,C.jP,D.ah0,C.av],n)
w=p==null
if(w&&!q.f)x.push(O.abm)
else if(w)x.push(new B.alT(o,null))
else if(J.dj(p))x.push(D.bP4)
else{w=A.a([],n)
for(v=A.cm(p,0,y.Y),u=J.ab(v.a),t=v.b,v=new A.aQ(u,t,A.x(v).i("aQ<1>"));v.p();){s=v.c
s=s>=0?new A.S(t+s,u.gB(u)):A.af(A.bp())
r=A.a([],n)
if(s.a>0)r.push(D.wd)
r.push(new B.aMn(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.ahb(o,D.biO,m,new B.cod(q),n,null)}}
B.ajX.prototype={
P(){return new B.ajY()}}
B.ajY.prototype={
ac(){this.an()
$.aD.b3$.push(this)
this.kF()},
q(){$.aD.iJ(this)
this.a8()},
nw(d){if(d===C.f4)this.kF()},
kF(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kF=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.d3c(),$async$kF)
case 3:t=e
if(u.c==null){x=1
break}u.m(new B.cvd(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kF,w)},
SR(){var x=0,w=A.n(y.H),v=this,u
var $async$SR=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ac(u).ah("/cobrar",null,y.X),$async$SR)
case 2:if(v.c!=null)v.kF()
return A.l(null,w)}})
return A.m($async$SR,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gEz(),k=y.p,j=A.a([D.cvZ,C.R,new B.XI(290,!1,l,n),C.jP,I.Mj,C.av],k),i=m==null
if(i&&!o.e)j.push(K.abj)
else if(i)j.push(new B.alT(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bPG)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.G)(x),++u){t=x[u].a
s=t[1]
r=A.a([],v)
q=t[2]
if(q!=null)r.push(q)
q=t[3]
if(q!=null)r.push(q===1?"1 pessoa":A.o(q)+" pessoas")
r=C.e.Z(r,", ")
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
t=p}C.e.n(i,A.a([D.wd,new B.anL(s,r,t,q>0,n,n)],k))}i.push(D.wd)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.anL("Cobrado hoje",k,n,!1,E.d2w(m.b),n))
i.push(D.wd)
C.e.n(j,i)}return new B.ahb(l,D.bHs,0,new B.cve(o),j,n)}}
B.ahb.prototype={
t(d){var x=this,w=null,v=A.aF(d,C.aI,y.w).w
return A.cx(w,C.bv,A.bN(!0,A.CL(A.d5(A.a([new A.I(C.iT,new A.cX(C.bc,w,w,A.j0(C.dW,!1,new B.c3B(d),"Voltar"),w),w),D.bPQ,C.ag,A.mq(!1,32,20,x.f,x.e,x.d),C.be,new A.I(C.bt,A.w(x.r,C.B,w,C.h,C.i),w)],y.p),w,new A.Z(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a5,!1),!0,w)}}
B.aic.prototype={
t(d){var x=null
return A.f(this.c,x,x,x,x,x,C.G,x,x)}}
B.alT.prototype={
t(d){var x=null
return new A.I(C.rx,A.w(A.a([D.cfv,new A.aq(A.d2(C.uz,x,x,this.c,x,x),x)],y.p),C.r,x,C.h,C.i),x)}}
B.anL.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.f(x.c,w,w,w,w,w,C.Q,w,w)],v),t=x.d
if(t.length!==0)u.push(A.f(t,w,w,w,w,w,C.G,w,w))
v=A.a([A.T(A.w(u,C.A,w,C.h,C.i),1),C.af],v)
u=x.e
if(u!=null){t=x.f?$.aL:C.z
v.push(A.v(w,A.f(u,w,w,w,w,w,C.qn,w,w),C.m,t,w,w,w,w,w,C.eq,w,w,w))}u=x.r
if(u!=null)v.push(A.f(u,w,w,w,w,w,C.Q,w,w))
return new A.I(C.bZ,A.z(v,C.r,w,C.h,C.i,0,w),w)}}
B.anr.prototype={
t(d){var x=null,w=this.d?$.aL:C.z
return A.v(x,A.f(this.c,x,x,x,x,x,C.qn,x,x),C.m,w,x,x,x,x,x,C.eq,x,x,x)}}
B.aMn.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.c_[A.d8(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.o(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.Z(k,", ")
k=m.z
t=k.length===0?n:C.e.ga4(k)
k=m.y
if(k!=null)s=new A.S("Entrou \xe0s "+B.dBo(k),!0)
else if(t!=null){k=new A.S("Chegou \xe0s "+B.dBo(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bXV
else if(x)k=D.bWF
else k=m.f?D.bW9:D.bXs
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.v(C.E,j?D.aH2:A.w(A.a([A.f(""+A.au(l),n,n,n,n,n,D.c9l,n,n),C.an,A.f(C.aJ[A.aj(l)-1].toUpperCase(),n,n,n,n,n,C.qv,n,n)],y.p),C.r,n,C.h,C.I),C.m,C.ab,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.f(m.b,n,n,n,n,n,C.Q,n,n)],x)
if(u.length!==0)w.push(new A.I(N.Ei,A.f(u,n,n,n,n,n,C.G,n,n),n))
return new A.I(C.bQ,A.z(A.a([k,C.dB,A.T(A.w(w,C.A,n,C.h,C.i),1),C.af,new B.anr(o,q,n)],x),C.r,n,C.h,C.i,0,n),n)}}
B.afd.prototype={
P(){return new B.afe(new A.a9(Date.now(),0,!1),C.mB)}}
B.afe.prototype={
ac(){var x=this
x.an()
$.aD.b3$.push(x)
x.kF()
x.as=A.qV(C.hJ,new B.bR3(x))},
q(){var x,w=this
$.aD.iJ(w)
x=w.Q
if(x!=null)x.av(0)
x=w.as
if(x!=null)x.av(0)
w.a8()},
nw(d){var x
if(d===C.f4)this.kF()
else if(d===C.nX){x=this.Q
if(x!=null)x.av(0)}},
kF(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kF=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.av(0)
x=3
return A.d(A.b13(),$async$kF)
case 3:t=e
if(u.c==null){x=1
break}u.m(new B.bR1(u,t))
s=t==null?null:t.b
if(s==null)s=C.lg
u.Q=A.dp(s,u.gEz())
case 1:return A.l(v,w)}})
return A.m($async$kF,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gN().E($.bb(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.C(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.C(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.cn(new A.a9(Date.now(),0,!1)).a
v=x<0?0:C.j.eo(C.k.aQ(x,1000)/1000)
u=C.j.a6(C.k.aQ(x,1000)/C.k.aQ(q.z.a,1000),0,1)
t=C.j.a6(A.aF(d,C.dH,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.z(A.a([new A.co(x,52,s,!1,!0,p),C.a0,A.T(A.w(A.a([A.f(w,p,1,C.M,p,p,C.c0,p,p),D.cq_],r),C.A,p,C.h,C.i),1)],r),C.r,p,C.h,C.i,0,p)
m=!m
if(m)x=A.aCu(C.u,A.jC("/q/"+n.a),C.tV,C.tW,C.a5,"C\xf3digo QR da conta",t)
else x=q.x?A.zP(0,t,0,t):A.bY(A.w(A.a([C.aHd,C.av,D.cnS,new A.aq(A.d2(C.uz,p,p,q.gEz(),p,p),p)],r),C.r,p,C.h,C.I),p,p)
x=A.a([s,C.be,A.bY(A.az(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.br,A.v(C.bc,A.awG(C.E,A.v(p,p,C.m,C.op,p,p,p,p,p,p,p,p,p),u),C.m,C.ba,p,p,p,4,p,p,p,p,p),C.O,A.z(A.a([A.T(A.f("Novo c\xf3digo em "+v+" s",p,p,p,p,p,D.ccS,p,p),1),D.cyJ],r),C.r,p,C.h,C.i,0,p)],r))
return A.w(x,C.B,p,C.h,C.i)}}
B.aZx.prototype={}
B.aZT.prototype={}
B.aZZ.prototype={}
B.XI.prototype={
P(){return new B.akV(B.dTq(D.atq,D.bvU),null,null)}}
B.akV.prototype={
gMA(){var x,w=this,v=w.e
if(v===$){x=A.ch(null,P.Pm,null,null,w)
w.e!==$&&A.aZ()
w.e=x
v=x}return v},
ac(){this.an()
$.aD.b3$.push(this)},
c0(){var x,w,v=this
v.dP()
x=v.c
x.toString
if(A.aF(x,null,y.w).w.ax)v.gMA().cX(0)
else{x=v.gMA()
w=x.r
if(!(w!=null&&w.a!=null))x.aHZ(0,!0)}},
nw(d){if(this.f)return
if(d===C.f4)this.d.jA(0)
else if(d===C.nX)this.d.cX(0)},
q(){var x=this
$.aD.iJ(x)
x.gMA().q()
x.d.q()
x.aW8()},
Fc(d){return this.bhq(d)},
bhq(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$Fc=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.ebJ(t)
if(p==null){s=u.c.S(y.q).f
s.a_O()
s.a2(D.c4j)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cX(0),$async$Fc)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ac(r).ah(m,null,y.X),$async$Fc)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jA(0),$async$Fc)
case 5:case 1:return A.l(v,w)}})
return A.m($async$Fc,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.W(16),s=x.d,r=y.p,q=A.bY(A.az(A.bf(C.aj,A.a([D.bUy,A.ep(x.gMA(),new B.cGz(x,u),w)],r),C.x,C.ao,w),u,u),w,w),p=A.W(999)
r=A.a([A.eV(t,A.az(A.bf(C.aj,A.a([C.kd,new B.a8i(s,x.gbhp(),new B.cGA(),w),q,A.bx(16,A.bY(A.v(w,D.coj,C.m,w,w,new A.L(C.u,w,A.aX(C.ba,C.K,1),p,w,w,C.y),w,w,w,C.eq,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.db,w),v,w))],r)
if(x.a.d)r.push(new A.iy(s,new B.cGB(x),w,w,y.n))
return A.w(r,C.B,w,C.h,C.i)}}
B.a_a.prototype={
t(d){return D.arP}}
B.aKP.prototype={
b0(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aE(),m=A.bh()
m.r=C.u.gu(0)
m.b=C.bR
m.c=4
m.d=C.jR
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cV(n,C.aU,o,o,A.a([],v))
u.aw(new A.f1(2,44))
u.aw(new A.cW(2,16))
u.Bt(D.bNA,C.lR)
u.aw(new A.cW(44,2))
d.dM(u,m)
u=new A.cV(n,C.aU,o,o,A.a([],v))
t=x-44
u.aw(new A.f1(t,2))
s=x-16
u.aw(new A.cW(s,2))
r=x-2
u.Bt(new A.M(r,16),C.lR)
u.aw(new A.cW(r,44))
d.dM(u,m)
u=new A.cV(n,C.aU,o,o,A.a([],v))
q=w-44
u.aw(new A.f1(r,q))
p=w-16
u.aw(new A.cW(r,p))
r=w-2
u.Bt(new A.M(s,r),C.lR)
u.aw(new A.cW(t,r))
d.dM(u,m)
v=new A.cV(n,C.aU,o,o,A.a([],v))
v.aw(new A.f1(44,r))
v.aw(new A.cW(16,r))
v.Bt(new A.M(2,p),C.lR)
v.aw(new A.cW(2,q))
d.dM(v,m)},
ej(d){return!1}}
B.b_2.prototype={}
B.aph.prototype={
q(){var x=this,w=x.bC$
if(w!=null)w.a_(0,x.gfI())
x.bC$=null
x.a8()},
bR(){this.cb()
this.cw()
this.fJ()}}
B.auX.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a8i.prototype={
P(){return new B.aPC()}}
B.aPC.prototype={
bfV(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.iy(x,new B.cnN(this),null,null,y.n)},
a_Z(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$a_Z=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.fV(t,A.x(t).i("fV<1>")).a0d(s.d,!1,B.ebh())
x=2
return A.d(u.jA(0),$async$a_Z)
case 2:return A.l(null,w)}})
return A.m($async$a_Z,w)},
OZ(){var x=0,w=A.n(y.H),v=this,u
var $async$OZ=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.av(0)
x=2
return A.d(y.r.b(u)?u:A.dW(u,y.H),$async$OZ)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cX(0),$async$OZ)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$OZ,w)},
ac(){var x,w=this
w.an()
x=w.a.c
w.d!==$&&A.bK()
w.d=x
w.a_Z()},
q(){this.a8()
this.OZ()},
nw(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.zk}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jA(0)
break
case 2:w.cX(0)
break}}}
B.aZR.prototype={}
B.a8l.prototype={
bsa(){var x=this
x.CW=$.JW().gaAR().a0d(new B.bqB(x),!1,new B.bqC(x))
x.cx=$.JW().gaID().hg(new B.bqD(x))
x.cy=$.JW().gaJK().hg(new B.bqE(x))},
bgq(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.av(0)
w=x.cx
if(w!=null)w.av(0)
w=x.cy
if(w!=null)w.av(0)
x.cy=x.cx=x.CW=null
w=x.a
x.su(0,w.bBG(!1,w.r===C.jZ?C.jZ:C.adX))
return!0},
jA(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jA=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.t(A.zj(C.zj,A.zi(null,null,C.zj.geI(0))))
if(s.a.e){x=1
break}r=C.CN
q=new B.bK3(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bsa()
x=7
return A.d($.JW().lH(0,q),$async$jA)
case 7:p=f
if(!s.db)s.su(0,s.a.bC1(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.aa(l)
if(m instanceof A.uE){o=m
if(!s.db)s.su(0,s.a.bC3(C.CN,o,!0,!1,C.aX,C.jZ,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jA,w)},
cX(d){var x=0,w=A.n(y.H),v=this
var $async$cX=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.bgq()?2:3
break
case 2:x=4
return A.d($.JW().cX(0),$async$cX)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cX,w)},
um(){var x=0,w=A.n(y.H),v,u=this,t
var $async$um=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.af(A.zj(C.a4_,A.zi(null,null,C.a4_.geI(0))))
if(u.db)A.af(A.zj(C.zj,A.zi(null,null,C.zj.geI(0))))
if(!t.e){x=1
break}if(t.r===C.jZ){x=1
break}x=3
return A.d($.JW().um(),$async$um)
case 3:case 1:return A.l(v,w)}})
return A.m($async$um,w)},
q(){var x=0,w=A.n(y.H),v,u=this
var $async$q=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aN(0)
u.fQ()
x=3
return A.d($.JW().q(),$async$q)
case 3:case 1:return A.l(v,w)}})
return A.m($async$q,w)}}
B.zk.prototype={
Oz(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.zk(w,v,f,u,t,s,r,k==null?x.w:k)},
bBG(d,e){var x=null
return this.Oz(x,x,x,x,d,x,e,x)},
bC1(d,e,f,g,h,i){return this.Oz(d,e,null,f,g,h,i,null)},
bC3(d,e,f,g,h,i,j){return this.Oz(null,d,e,f,g,h,i,j)},
bBp(d){var x=null
return this.Oz(x,x,x,x,x,x,x,d)},
bBj(d){var x=null
return this.Oz(x,x,x,x,x,x,d,x)}}
B.aEi.prototype={
t(d){var x=null,w=A.a([D.bOI],y.p)
w.push(A.f(C.kC.geI(0),x,x,x,x,x,C.acC,x,x))
return A.hA(A.bY(A.w(w,C.r,x,C.h,C.I),x,x),C.at,!0)}}
B.bK3.prototype={
a1R(){var x,w,v=this,u=A.J(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("am<1,u>")
x=A.X(new A.am(x,new B.bK4(),w),w.i("aR.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:C})","E<~>(nn)","a_a(N,uE,e?)","cy(N,zk,e?)","e(N,zk,e?)","~(P,cf)"])
B.d4q.prototype={
$1(d){return new L.Hm(M.zH,d,this.a)},
$S:1473}
B.d4n.prototype={
$1(d){return this.a.$0()},
$S:165}
B.d4o.prototype={
$1(d){return this.a.$0()},
$S:165}
B.d4p.prototype={
$1(d){return this.a.$0()},
$S:165}
B.bcE.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:123}
B.cof.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.av(0)
x.w=A.dp(C.ep,new B.coe(x))},
$S:0}
B.coe.prototype={
$0(){return this.a.EA(!0)},
$S:0}
B.cob.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.cod.prototype={
$1(d){var x=this.a
return x.m(new B.coc(x,d))},
$S:8}
B.coc.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.cvd.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.cve.prototype={
$1(d){if(d===1)this.a.SR()},
$S:8}
B.c3B.prototype={
$0(){return A.i3(this.a,!1)},
$S:0}
B.bR3.prototype={
$1(d){var x=this.a
if(x.c!=null)x.m(new B.bR2())},
$S:57}
B.bR2.prototype={
$0(){},
$S:0}
B.bR1.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.a9(w,0,!1).cq(v)
u.z=v>3e7?x:C.mB}},
$S:0}
B.cGA.prototype={
$3(d,e,f){return D.cu7},
$S:z+3}
B.cGz.prototype={
$2(d,e){var x=null,w=this.a.gMA().x
w===$&&A.b()
return A.bx(x,A.v(x,x,C.m,C.op,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:290}
B.cGB.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jZ)return C.ac
x=t===C.adY
t=x?C.eb:C.f9
w=A.W(999)
v=x?"Ligada":"Desligada"
return new A.I(G.Py,A.bk(u,!0,u,A.fP(!1,u,!0,A.v(u,A.z(A.a([D.aDl,A.v(u,A.f(v,u,u,u,u,u,A.aH(u,u,x?C.ed:C.cg,u,u,u,u,u,u,u,u,12,u,u,C.C,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.m,u,u,new A.L(t,u,u,w,u,u,C.y),u,u,u,C.eq,u,u,u)],y.p),C.r,u,C.h,C.i,0,u),C.m,u,C.iI,H.ve,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbNT(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a9,u),u)},
$S:z+4}
B.cnN.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.arQ}x=e.c
if(x!=null){w=new B.aEi(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jo(new B.cnM(this.a,e))},
$S:z+5}
B.cnM.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.bfV(u,e)
v.a.toString
x=u.f
v=A.ap(1/0,e.a,e.b)
u=A.ap(1/0,e.c,e.d)
w=A.q9(A.I5(A.rH(C.E,A.az($.JW().aAW(),x.b,x.a),C.m,C.b6),new A.ak(v,u)),C.x,null)
return w},
$S:121}
B.bqB.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.D(0,d)},
$S:1474}
B.bqC.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.ps(d)},
$S:80}
B.bqD.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bBj(d))},
$S:1475}
B.bqE.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bBp(d))},
$S:70}
B.bK4.prototype={
$1(d){return d.c},
$S:1476};(function aliases(){var x=B.aph.prototype
x.aW8=x.q})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.aje.prototype,"gEz",0,0,null,["$1$announce","$0"],["EA","kF"],1,0,0)
w(B.ajY.prototype,"gEz","kF",0)
w(B.afe.prototype,"gEz","kF",0)
v(B.akV.prototype,"gbhp","Fc",2)
u(B,"ebh","dTt",6)
var t
w(t=B.a8l.prototype,"gbNT","um",0)
w(t,"geQ","q",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.P,[B.aBj,B.WG,B.zk,B.bK3])
v(A.bt,[B.d4q,B.d4n,B.d4o,B.d4p,B.bcE,B.cod,B.cve,B.bR3,B.cGA,B.cGB,B.cnN,B.bqB,B.bqC,B.bqD,B.bqE,B.bK4])
u(B.Lu,A.ey)
v(A.K,[B.ajd,B.ajX,B.XI,B.a8i])
v(A.a0,[B.aZT,B.aZZ,B.b_2,B.aZR])
u(B.aje,B.aZT)
v(A.bO,[B.cof,B.coe,B.cob,B.coc,B.cvd,B.c3B,B.bR2,B.bR1])
u(B.ajY,B.aZZ)
v(A.F,[B.ahb,B.aic,B.alT,B.anL,B.anr,B.aMn,B.a_a,B.aEi])
u(B.afd,A.dH)
u(B.aZx,A.dB)
u(B.afe,B.aZx)
u(B.aph,B.b_2)
u(B.akV,B.aph)
v(A.ck,[B.cGz,B.cnM])
u(B.aKP,A.ub)
u(B.auX,A.ff)
u(B.aPC,B.aZR)
u(B.a8l,A.cM)
x(B.aZx,A.eL)
x(B.aZT,A.eL)
x(B.aZZ,A.eL)
x(B.b_2,A.eL)
w(B.aph,A.hH)
x(B.aZR,A.eL)})()
A.bu(b.typeUniverse,JSON.parse('{"ajd":{"K":[],"e":[],"h":[]},"ajX":{"K":[],"e":[],"h":[]},"afd":{"K":[],"e":[],"h":[]},"Lu":{"K":[],"e":[],"h":[]},"aje":{"a0":["ajd"],"eL":[]},"ajY":{"a0":["ajX"],"eL":[]},"ahb":{"F":[],"e":[],"h":[]},"aic":{"F":[],"e":[],"h":[]},"alT":{"F":[],"e":[],"h":[]},"anL":{"F":[],"e":[],"h":[]},"anr":{"F":[],"e":[],"h":[]},"aMn":{"F":[],"e":[],"h":[]},"afe":{"a0":["afd"],"eL":[]},"XI":{"K":[],"e":[],"h":[]},"a_a":{"F":[],"e":[],"h":[]},"akV":{"a0":["XI"],"eL":[]},"aKP":{"b1":[]},"a8i":{"K":[],"e":[],"h":[]},"aPC":{"a0":["a8i"],"eL":[]},"a8l":{"cM":["zk"],"b1":[]},"aEi":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cK"),r:x("E<~>"),k:x("p<ld>"),x:x("p<e7>"),G:x("p<WG>"),v:x("p<h6>"),S:x("p<+at,partner(a9,c)>"),I:x("p<+arrived,event,number,people(u,c,c?,u?)>"),s:x("p<c>"),p:x("p<e>"),j:x("q<@>"),f:x("a2<@,@>"),w:x("dx"),Y:x("WG"),N:x("c"),n:x("iy<zk>"),J:x("l6<nn>"),q:x("di"),z:x("@"),t:x("q<WG>?"),g:x("q<@>?"),X:x("P?"),u:x("aBj?"),E:x("tB?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ah0=new A.lD("D\xe1 entrada em",null)
D.cbV=new A.Q(!0,C.u,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ciD=new A.A("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.cbV,C.a4,null,null,null,null,null,null)
D.bPc=new A.I(C.jv,D.ciD,null)
D.amx=new A.eg(C.E,null,null,D.bPc,null)
D.arP=new A.kT(C.cg,!0,D.amx,null)
D.arQ=new A.kT(C.at,!0,null,null)
D.atq=new B.auX(0,0,"noDuplicates")
D.atr=new B.auX(1,1,"normal")
D.wd=new A.km(0.5,0.5,null,null,C.ba,null)
D.cpi=new A.A("Lanterna",null,C.c2,null,null,null,null,null,null,null)
D.aDl=new A.b8(1,C.ad,D.cpi,null)
D.aH2=new A.b0(C.ly,22,C.z,null,null,null)
D.aM3=new A.e7("O meu QR",0,!1,!1)
D.Sr=new A.e7("Scannear",0,!1,!1)
D.biO=x([D.aM3,D.Sr],y.x)
D.cvY=new B.aic("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bV7=new B.XI(420,!0,null,null)
D.bj7=x([D.cvY,C.R,D.bV7],y.p)
D.bvU=x([C.v5],y.k)
D.czu=x([],y.k)
D.bDc=x([],y.G)
D.aM4=new A.e7("Cobrar",0,!1,!1)
D.bHs=x([D.Sr,D.aM4],y.x)
D.bNA=new A.M(16,2)
D.aFP=new A.b5(57911,"MaterialIcons",null,!1)
D.aGc=new A.b0(D.aFP,null,C.u,null,null,null)
D.bOI=new A.I(C.Pw,D.aGc,null)
D.clk=new A.A("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.c2,null,null,null,null,null,null,null)
D.bP4=new A.I(C.rx,D.clk,null)
D.cqi=new A.A("Sem marca\xe7\xf5es para hoje.",null,C.c2,null,null,null,null,null,null,null)
D.bPG=new A.I(C.bQ,D.cqi,null)
D.ciL=new A.A("Entrada",null,C.fP,null,null,null,null,null,null,null)
D.bPQ=new A.I(F.Q0,D.ciL,null)
D.cuZ=new B.aKP(null)
D.asY=new A.ua(D.cuZ,null,C.aX,null,null)
D.bUy=new A.em(0,0,0,0,null,null,D.asY,null)
D.bW9=new A.S("Bilhete",!1)
D.bWF=new A.S("Organizas",!1)
D.bXs=new A.S("Por entrar",!1)
D.bXV=new A.S("Sem bilhete pago",!1)
D.cgM=new A.A("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c4j=new A.bM(D.cgM,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.x,null)
D.c9l=new A.Q(!0,C.z,null,null,null,null,20,C.C,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ccS=new A.Q(!0,C.a_,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.cr,null,null)
D.cfv=new A.A("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.c2,C.a4,null,null,null,null,null,null)
D.cnS=new A.A("Sem liga\xe7\xe3o",null,C.G,null,null,null,null,null,null,null)
D.coj=new A.A("\xc0 procura de um QR\u2026",null,C.hy,null,null,null,null,null,null,null)
D.cq_=new A.A("Um QR para todos os eventos",null,C.G,null,null,null,null,null,null,null)
D.ctV=new B.afd(null)
D.cu7=new B.a_a(null)
D.cvZ=new B.aic("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cx9=new B.ajd(null)
D.cxo=new B.ajX(null)
D.cyJ=new B.anr("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["bQdzhEzlo09yjyk1I3lKQNxJQz8="]=a.current})($__dart_deferred_initializers__);