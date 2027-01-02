((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
e9V(d){var x,w,v=A.aV("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fe(C.f.C(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aSO(w,x)},
d1W(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$d1W=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
x=7
return A.d(p.i6("partner_today",y.z),$async$d1W)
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
l=A.az(J.i(q,"people"))
l=l==null?null:C.j.H(l)
k=A.az(J.i(q,"arrived"))
k=k==null?null:C.j.H(k)
if(k==null)k=0
J.b6(r,new A.aTk([k,n,m,l]))}}p=A.az(J.i(s,"charged_cents"))
p=p==null?null:C.j.H(p)
if(p==null)p=0
o=A.az(J.i(s,"charged_count"))
o=o==null?null:C.j.H(o)
if(o==null)o=0
v=new B.aB1(r,p,o)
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
return A.m($async$d1W,w)},
aB1:function aB1(d,e,f){this.a=d
this.b=e
this.c=f},
dRT(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d),i=j.h(d,"ticket"),h=A.o(j.h(d,"event_id")),g=j.h(d,"event")
g=A.o(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cq(A.o(x==null?"":x))
w=A.y(j.h(d,"location"))
v=J.q(j.h(d,"role"),"organizer")
u=J.q(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.y(J.i(i,"status")):k
if(s){s=A.az(J.i(i,"quantity"))
s=s==null?k:C.j.H(s)
if(s==null)s=1}else s=1
q=A.az(j.h(d,"table"))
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
o.push(new A.aSA(A.dm(A.o(m.h(n,"at"))).c6(),l))}}return new B.Wz(h,g,x,w,v,u,r,s,q,p,o)},
d1U(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$d1U=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
x=7
return A.d(p.i6("my_entries",y.z),$async$d1U)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ab(s),o=y.f;p.p();){q=p.gB(p)
if(o.b(q))J.b6(r,B.dRT(q))}v=r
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
return A.m($async$d1U,w)},
e98(d){var x,w,v="public",u=$.P().b
u===$&&A.b()
x=u.gbk().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.d39(w)
u=u.ch
u===$&&A.b()
return u.Oe(0,"entries-"+w,C.zM).Qd(new B.d36(d),C.IL,x.$1("user_id"),v,"event_checkins").Qd(new B.d37(d),C.IL,x.$1("user_id"),v,"booking_arrivals").Qd(new B.d38(d),C.IM,x.$1("buyer_id"),v,"event_tickets").S2(0)},
Wz:function Wz(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
d39:function d39(d){this.a=d},
d36:function d36(d){this.a=d},
d37:function d37(d){this.a=d},
d38:function d38(d){this.a=d},
dOg(){return new B.Ll(null)},
dzJ(d){return C.f.aI(C.k.k(A.f4(d)),2,"0")+":"+C.f.aI(C.k.k(A.f0(d)),2,"0")},
Ll:function Ll(d){this.a=d},
bch:function bch(){},
aj0:function aj0(d){this.a=d},
aj1:function aj1(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
cnm:function cnm(d){this.a=d},
cnl:function cnl(d){this.a=d},
cni:function cni(d,e){this.a=d
this.b=e},
cnk:function cnk(d){this.a=d},
cnj:function cnj(d,e){this.a=d
this.b=e},
ajJ:function ajJ(d){this.a=d},
ajK:function ajK(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cub:function cub(d,e){this.a=d
this.b=e},
cuc:function cuc(d){this.a=d},
agY:function agY(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
c36:function c36(d){this.a=d},
ai0:function ai0(d,e){this.c=d
this.a=e},
alF:function alF(d,e){this.c=d
this.a=e},
anx:function anx(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
anc:function anc(d,e,f){this.c=d
this.d=e
this.a=f},
aM2:function aM2(d,e){this.c=d
this.a=e},
af2:function af2(d){this.a=d},
af3:function af3(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bQJ:function bQJ(d){this.a=d},
bQI:function bQI(){},
bQH:function bQH(d,e){this.a=d
this.b=e},
aZe:function aZe(){},
aZA:function aZA(){},
aZG:function aZG(){},
XC:function XC(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
akH:function akH(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.en$=e
_.bD$=f
_.c=_.a=null},
cFC:function cFC(){},
cFB:function cFB(d,e){this.a=d
this.b=e},
cFD:function cFD(d){this.a=d},
a_4:function a_4(d){this.a=d},
aKs:function aKs(d){this.a=d},
aZK:function aZK(){},
ap0:function ap0(){},
auE:function auE(d,e,f){this.c=d
this.a=e
this.b=f},
dRJ(d,e){},
a89:function a89(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aPg:function aPg(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cmV:function cmV(d){this.a=d},
cmU:function cmU(d,e){this.a=d
this.b=e},
aZy:function aZy(){},
dRG(d,e){var x=null,w=d===D.atg?250:0
return new B.a8c(d,w,e,new A.l5(x,x,y.J),new B.zj(x,C.CK,x,!1,!1,C.aX,C.jW,1),$.ad())},
a8c:function a8c(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.X$=0
_.a_$=i
_.aG$=_.ba$=0},
bqf:function bqf(d){this.a=d},
bqg:function bqg(d){this.a=d},
bqh:function bqh(d){this.a=d},
bqi:function bqi(d){this.a=d},
zj:function zj(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aE_:function aE_(d){this.a=d},
bJJ:function bJJ(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bJK:function bJK(){}},D,E,F,G,H,I,K,L,M,N,O,P
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[13],B)
D=c[308]
E=c[93]
F=c[315]
G=c[299]
H=c[314]
I=c[310]
K=c[311]
L=c[134]
M=c[259]
N=c[312]
O=c[309]
P=c[313]
B.aB1.prototype={}
B.Wz.prototype={}
B.Ll.prototype={
b8(d,e){var x=y.E
return e.E(A.cH($.bc(),new B.bch(),y.D,x),x)===C.dG?D.cx6:D.cwS}}
B.aj0.prototype={
R(){return new B.aj1()}}
B.aj1.prototype={
ad(){var x=this
x.ap()
$.aD.b3$.push(x)
x.kF()
x.r=B.e98(new B.cnm(x))},
q(){var x,w,v=this
$.aD.iG(v)
x=v.w
if(x!=null)x.av(0)
x=v.r
if(x!=null){w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yY(x)}v.a7()},
nw(d){if(d===C.f1)this.kF()},
Ev(d){return this.bev(d)},
kF(){return this.Ev(!1)},
bev(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$Ev=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.J(y.N,y.Y)
o=u.e
o=J.ab(o==null?D.bCZ:o)
while(o.p()){t=o.gB(o)
p.j(0,t.a,t)}x=3
return A.d(B.d1U(),$async$Ev)
case 3:s=f
if(u.c==null){x=1
break}u.m(new B.cni(u,s))
if(!d||s==null){x=1
break}for(o=J.ab(s);o.p();){t=o.gB(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga4(t).b:null}if(q!=null){p=u.c.S(y.q).f
o=A.f(q,null,null,null,null,null,null,null)
p.a2(new A.bL(o,null,null,null,null,null,null,null,null,null,null,null,null,C.X,!1,null,null,null,C.y,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$Ev,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gEu(),n=q.d,m=n?1:0
if(n)n=D.biY
else{n=y.p
x=A.a([D.ctC,C.jL,D.agM,C.av],n)
w=p==null
if(w&&!q.f)x.push(O.ab9)
else if(w)x.push(new B.alF(o,null))
else if(J.dz(p))x.push(D.bOT)
else{w=A.a([],n)
for(v=A.cm(p,0,y.Y),u=J.ab(v.a),t=v.b,v=new A.aS(u,t,A.w(v).i("aS<1>"));v.p();){s=v.c
s=s>=0?new A.S(t+s,u.gB(u)):A.af(A.bo())
r=A.a([],n)
if(s.a>0)r.push(D.w5)
r.push(new B.aM2(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.agY(o,D.biE,m,new B.cnk(q),n,null)}}
B.ajJ.prototype={
R(){return new B.ajK()}}
B.ajK.prototype={
ad(){this.ap()
$.aD.b3$.push(this)
this.kF()},
q(){$.aD.iG(this)
this.a7()},
nw(d){if(d===C.f1)this.kF()},
kF(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kF=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.d1W(),$async$kF)
case 3:t=e
if(u.c==null){x=1
break}u.m(new B.cub(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kF,w)},
SL(){var x=0,w=A.n(y.H),v=this,u
var $async$SL=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ac(u).ag("/cobrar",null,y.X),$async$SL)
case 2:if(v.c!=null)v.kF()
return A.l(null,w)}})
return A.m($async$SL,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gEu(),k=y.p,j=A.a([D.cvH,C.R,new B.XC(290,!1,l,n),C.jL,I.Mb,C.av],k),i=m==null
if(i&&!o.e)j.push(K.ab6)
else if(i)j.push(new B.alF(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bPu)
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
t=p}C.e.n(i,A.a([D.w5,new B.anx(s,r,t,q>0,n,n)],k))}i.push(D.w5)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.anx("Cobrado hoje",k,n,!1,E.d1h(m.b),n))
i.push(D.w5)
C.e.n(j,i)}return new B.agY(l,D.bHe,0,new B.cuc(o),j,n)}}
B.agY.prototype={
t(d){var x=this,w=null,v=A.aL(d,C.aI,y.w).w
return A.cw(w,C.bs,A.bM(!0,A.CG(A.d5(A.a([new A.I(C.iS,new A.d0(C.b6,w,w,A.iZ(C.fW,!1,new B.c36(d),"Voltar"),w),w),D.bPE,C.ag,A.nG(!1,32,20,x.f,x.e,x.d),C.bc,new A.I(C.bt,A.x(x.r,C.C,C.h,C.i),w)],y.p),w,new A.a_(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a4,!1),!0,w)}}
B.ai0.prototype={
t(d){var x=null
return A.f(this.c,x,x,x,x,C.H,x,x)}}
B.alF.prototype={
t(d){var x=null
return new A.I(C.rw,A.x(A.a([D.cfn,new A.aq(A.d2(C.uv,x,x,this.c,x,x),x)],y.p),C.r,C.h,C.i),x)}}
B.anx.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.f(x.c,w,w,w,w,C.Q,w,w)],v),t=x.d
if(t.length!==0)u.push(A.f(t,w,w,w,w,C.H,w,w))
v=A.a([A.T(A.x(u,C.A,C.h,C.i),1),C.af],v)
u=x.e
if(u!=null){t=x.f?$.aK:C.z
v.push(A.v(w,A.f(u,w,w,w,w,C.nE,w,w),C.m,t,w,w,w,w,w,C.ee,w,w,w))}u=x.r
if(u!=null)v.push(A.f(u,w,w,w,w,C.Q,w,w))
return new A.I(C.bZ,A.z(v,C.r,C.h,C.i,0,w),w)}}
B.anc.prototype={
t(d){var x=null,w=this.d?$.aK:C.z
return A.v(x,A.f(this.c,x,x,x,x,C.nE,x,x),C.m,w,x,x,x,x,x,C.ee,x,x,x)}}
B.aM2.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.c_[A.d6(l)-1])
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
if(k!=null)s=new A.S("Entrou \xe0s "+B.dzJ(k),!0)
else if(t!=null){k=new A.S("Chegou \xe0s "+B.dzJ(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bXL
else if(x)k=D.bWv
else k=m.f?D.bW_:D.bXi
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.v(C.E,j?D.aGV:A.x(A.a([A.f(""+A.as(l),n,n,n,n,D.c99,n,n),C.an,A.f(C.aJ[A.ag(l)-1].toUpperCase(),n,n,n,n,C.qs,n,n)],y.p),C.r,C.h,C.J),C.m,C.ab,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.f(m.b,n,n,n,n,C.Q,n,n)],x)
if(u.length!==0)w.push(new A.I(N.Ee,A.f(u,n,n,n,n,C.H,n,n),n))
return new A.I(C.bX,A.z(A.a([k,C.dE,A.T(A.x(w,C.A,C.h,C.i),1),C.af,new B.anc(o,q,n)],x),C.r,C.h,C.i,0,n),n)}}
B.af2.prototype={
R(){return new B.af3(new A.a9(Date.now(),0,!1),C.mw)}}
B.af3.prototype={
ad(){var x=this
x.ap()
$.aD.b3$.push(x)
x.kF()
x.as=A.qO(C.hG,new B.bQJ(x))},
q(){var x,w=this
$.aD.iG(w)
x=w.Q
if(x!=null)x.av(0)
x=w.as
if(x!=null)x.av(0)
w.a7()},
nw(d){var x
if(d===C.f1)this.kF()
else if(d===C.nV){x=this.Q
if(x!=null)x.av(0)}},
kF(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kF=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.av(0)
x=3
return A.d(A.b0L(),$async$kF)
case 3:t=e
if(u.c==null){x=1
break}u.m(new B.bQH(u,t))
s=t==null?null:t.b
if(s==null)s=C.le
u.Q=A.di(s,u.gEu())
case 1:return A.l(v,w)}})
return A.m($async$kF,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gN().E($.bc(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.C(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.C(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.ca(new A.a9(Date.now(),0,!1)).a
v=x<0?0:C.j.el(C.k.aQ(x,1000)/1000)
u=C.j.a9(C.k.aQ(x,1000)/C.k.aQ(q.z.a,1000),0,1)
t=C.j.a9(A.aL(d,C.dR,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.z(A.a([new A.cp(x,52,s,!1,!0,p),C.a3,A.T(A.x(A.a([A.f(w,1,C.O,p,p,C.c0,p,p),D.cpF],r),C.A,C.h,C.i),1)],r),C.r,C.h,C.i,0,p)
m=!m
if(m)x=A.byd(C.u,A.kI("/q/"+n.a),C.zC,C.zD,C.a4,"C\xf3digo QR da conta",t)
else x=q.x?A.zO(0,t,0,t):A.c0(A.x(A.a([C.aH5,C.av,D.cnA,new A.aq(A.d2(C.uv,p,p,q.gEu(),p,p),p)],r),C.r,C.h,C.J),p,p)
x=A.a([s,C.bc,A.c0(A.aB(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.bu,A.v(C.b6,A.awn(C.E,A.v(p,p,C.m,C.om,p,p,p,p,p,p,p,p,p),u),C.m,C.bf,p,p,p,4,p,p,p,p,p),C.N,A.z(A.a([A.T(A.f("Novo c\xf3digo em "+v+" s",p,p,p,p,D.ccL,p,p),1),D.cyr],r),C.r,C.h,C.i,0,p)],r))
return A.x(x,C.C,C.h,C.i)}}
B.aZe.prototype={}
B.aZA.prototype={}
B.aZG.prototype={}
B.XC.prototype={
R(){return new B.akH(B.dRG(D.atf,D.bvK),null,null)}}
B.akH.prototype={
gMu(){var x,w=this,v=w.e
if(v===$){x=A.ci(null,P.Pd,null,null,w)
w.e!==$&&A.b_()
w.e=x
v=x}return v},
ad(){this.ap()
$.aD.b3$.push(this)},
c0(){var x,w,v=this
v.dO()
x=v.c
x.toString
if(A.aL(x,null,y.w).w.ax)v.gMu().cW(0)
else{x=v.gMu()
w=x.r
if(!(w!=null&&w.a!=null))x.aHH(0,!0)}},
nw(d){if(this.f)return
if(d===C.f1)this.d.jz(0)
else if(d===C.nV)this.d.cW(0)},
q(){var x=this
$.aD.iG(x)
x.gMu().q()
x.d.q()
x.aVL()},
F8(d){return this.bgL(d)},
bgL(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$F8=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.e9V(t)
if(p==null){s=u.c.S(y.q).f
s.a_D()
s.a2(D.c4a)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cW(0),$async$F8)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ac(r).ag(m,null,y.X),$async$F8)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jz(0),$async$F8)
case 5:case 1:return A.l(v,w)}})
return A.m($async$F8,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.X(16),s=x.d,r=y.p,q=A.c0(A.aB(A.bp(C.ak,A.a([D.bUo,A.eR(x.gMu(),new B.cFB(x,u),w)],r),C.y,C.at,w),u,u),w,w),p=A.X(999)
r=A.a([A.fe(t,A.aB(A.bp(C.ak,A.a([C.jn,new B.a89(s,x.gbgK(),new B.cFC(),w),q,A.bS(16,A.c0(A.v(w,D.co0,C.m,w,w,new A.L(C.u,w,A.aX(C.bf,C.K,1),p,w,w,C.x),w,w,w,C.ee,w,w,w),w,w),w,w,0,0,w,w)],r),C.y,C.dk,w),v,w))],r)
if(x.a.d)r.push(new A.ix(s,new B.cFD(x),w,w,y.n))
return A.x(r,C.C,C.h,C.i)}}
B.a_4.prototype={
t(d){return D.arE}}
B.aKs.prototype={
b_(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aE(),m=A.bd()
m.r=C.u.gu(0)
m.b=C.bN
m.c=4
m.d=C.jN
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cK(n,C.aR,o,o,A.a([],v))
u.au(new A.eZ(2,44))
u.au(new A.cW(2,16))
u.Bp(D.bNn,C.lO)
u.au(new A.cW(44,2))
d.dF(u,m)
u=new A.cK(n,C.aR,o,o,A.a([],v))
t=x-44
u.au(new A.eZ(t,2))
s=x-16
u.au(new A.cW(s,2))
r=x-2
u.Bp(new A.M(r,16),C.lO)
u.au(new A.cW(r,44))
d.dF(u,m)
u=new A.cK(n,C.aR,o,o,A.a([],v))
q=w-44
u.au(new A.eZ(r,q))
p=w-16
u.au(new A.cW(r,p))
r=w-2
u.Bp(new A.M(s,r),C.lO)
u.au(new A.cW(t,r))
d.dF(u,m)
v=new A.cK(n,C.aR,o,o,A.a([],v))
v.au(new A.eZ(44,r))
v.au(new A.cW(16,r))
v.Bp(new A.M(2,p),C.lO)
v.au(new A.cW(2,q))
d.dF(v,m)},
e5(d){return!1}}
B.aZK.prototype={}
B.ap0.prototype={
q(){var x=this,w=x.bD$
if(w!=null)w.a0(0,x.gh_())
x.bD$=null
x.a7()},
bU(){this.cq()
this.cD()
this.h0()}}
B.auE.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a89.prototype={
R(){return new B.aPg()}}
B.aPg.prototype={
bfp(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.ix(x,new B.cmV(this),null,null,y.n)},
a_O(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$a_O=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.fR(t,A.w(t).i("fR<1>")).a02(s.d,!1,B.e9t())
x=2
return A.d(u.jz(0),$async$a_O)
case 2:return A.l(null,w)}})
return A.m($async$a_O,w)},
OU(){var x=0,w=A.n(y.H),v=this,u
var $async$OU=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.av(0)
x=2
return A.d(y.r.b(u)?u:A.dT(u,y.H),$async$OU)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cW(0),$async$OU)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$OU,w)},
ad(){var x,w=this
w.ap()
x=w.a.c
w.d!==$&&A.bJ()
w.d=x
w.a_O()},
q(){this.a7()
this.OU()},
nw(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.zc}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jz(0)
break
case 2:w.cW(0)
break}}}
B.aZy.prototype={}
B.a8c.prototype={
brw(){var x=this
x.CW=$.JQ().gaAx().a02(new B.bqf(x),!1,new B.bqg(x))
x.cx=$.JQ().gaIl().hg(new B.bqh(x))
x.cy=$.JQ().gaJs().hg(new B.bqi(x))},
bfO(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.av(0)
w=x.cx
if(w!=null)w.av(0)
w=x.cy
if(w!=null)w.av(0)
x.cy=x.cx=x.CW=null
w=x.a
x.su(0,w.bB0(!1,w.r===C.jW?C.jW:C.adM))
return!0},
jz(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jz=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.t(A.zi(C.zb,A.zh(null,null,C.zb.geI(0))))
if(s.a.e){x=1
break}r=C.CK
q=new B.bJJ(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.brw()
x=7
return A.d($.JQ().lH(0,q),$async$jz)
case 7:p=f
if(!s.db)s.su(0,s.a.bBm(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.aa(l)
if(m instanceof A.uA){o=m
if(!s.db)s.su(0,s.a.bBo(C.CK,o,!0,!1,C.aX,C.jW,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jz,w)},
cW(d){var x=0,w=A.n(y.H),v=this
var $async$cW=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.bfO()?2:3
break
case 2:x=4
return A.d($.JQ().cW(0),$async$cW)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cW,w)},
um(){var x=0,w=A.n(y.H),v,u=this,t
var $async$um=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.af(A.zi(C.a3N,A.zh(null,null,C.a3N.geI(0))))
if(u.db)A.af(A.zi(C.zb,A.zh(null,null,C.zb.geI(0))))
if(!t.e){x=1
break}if(t.r===C.jW){x=1
break}x=3
return A.d($.JQ().um(),$async$um)
case 3:case 1:return A.l(v,w)}})
return A.m($async$um,w)},
q(){var x=0,w=A.n(y.H),v,u=this
var $async$q=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aL(0)
u.fN()
x=3
return A.d($.JQ().q(),$async$q)
case 3:case 1:return A.l(v,w)}})
return A.m($async$q,w)}}
B.zj.prototype={
Ou(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.zj(w,v,f,u,t,s,r,k==null?x.w:k)},
bB0(d,e){var x=null
return this.Ou(x,x,x,x,d,x,e,x)},
bBm(d,e,f,g,h,i){return this.Ou(d,e,null,f,g,h,i,null)},
bBo(d,e,f,g,h,i,j){return this.Ou(null,d,e,f,g,h,i,j)},
bAK(d){var x=null
return this.Ou(x,x,x,x,x,x,x,d)},
bAE(d){var x=null
return this.Ou(x,x,x,x,x,x,d,x)}}
B.aE_.prototype={
t(d){var x=null,w=A.a([D.bOv],y.p)
w.push(A.f(C.kx.geI(0),x,x,x,x,C.acp,x,x))
return A.iC(A.c0(A.x(w,C.r,C.h,C.J),x,x),C.as,!0)}}
B.bJJ.prototype={
a1G(){var x,w,v=this,u=A.J(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("am<1,u>")
x=A.W(new A.am(x,new B.bJK(),w),w.i("aT.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:C})","E<~>(nm)","a_4(N,uA,e?)","cx(N,zj,e?)","e(N,zj,e?)","~(O,cd)"])
B.d39.prototype={
$1(d){return new L.He(M.zz,d,this.a)},
$S:1468}
B.d36.prototype={
$1(d){return this.a.$0()},
$S:154}
B.d37.prototype={
$1(d){return this.a.$0()},
$S:154}
B.d38.prototype={
$1(d){return this.a.$0()},
$S:154}
B.bch.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:125}
B.cnm.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.av(0)
x.w=A.di(C.ep,new B.cnl(x))},
$S:0}
B.cnl.prototype={
$0(){return this.a.Ev(!0)},
$S:0}
B.cni.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.cnk.prototype={
$1(d){var x=this.a
return x.m(new B.cnj(x,d))},
$S:8}
B.cnj.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.cub.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.cuc.prototype={
$1(d){if(d===1)this.a.SL()},
$S:8}
B.c36.prototype={
$0(){return A.i2(this.a,!1)},
$S:0}
B.bQJ.prototype={
$1(d){var x=this.a
if(x.c!=null)x.m(new B.bQI())},
$S:56}
B.bQI.prototype={
$0(){},
$S:0}
B.bQH.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.a9(w,0,!1).cm(v)
u.z=v>3e7?x:C.mw}},
$S:0}
B.cFC.prototype={
$3(d,e,f){return D.ctP},
$S:z+3}
B.cFB.prototype={
$2(d,e){var x=null,w=this.a.gMu().x
w===$&&A.b()
return A.bS(x,A.v(x,x,C.m,C.om,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:267}
B.cFD.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jW)return C.ae
x=t===C.adN
t=x?C.e9:C.f6
w=A.X(999)
v=x?"Ligada":"Desligada"
return new A.I(G.Pp,A.bk(u,!0,u,A.fM(!1,u,!0,A.v(u,A.z(A.a([D.aD9,A.v(u,A.f(v,u,u,u,u,A.aJ(u,u,x?C.eb:C.cd,u,u,u,u,u,u,u,u,12,u,u,C.B,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.m,u,u,new A.L(t,u,u,w,u,u,C.x),u,u,u,C.ee,u,u,u)],y.p),C.r,C.h,C.i,0,u),C.m,u,C.iI,H.va,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbNd(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.aa,u),u)},
$S:z+4}
B.cmV.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.arF}x=e.c
if(x!=null){w=new B.aE_(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jG(new B.cmU(this.a,e))},
$S:z+5}
B.cmU.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.bfp(u,e)
v.a.toString
x=u.f
v=A.ap(1/0,e.a,e.b)
u=A.ap(1/0,e.c,e.d)
w=A.rn(A.HY(A.rA(C.E,A.aB($.JQ().aAC(),x.b,x.a),C.m,C.ba),new A.ak(v,u)),C.y,null)
return w},
$S:128}
B.bqf.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.D(0,d)},
$S:1469}
B.bqg.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.ps(d)},
$S:74}
B.bqh.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bAE(d))},
$S:1470}
B.bqi.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bAK(d))},
$S:73}
B.bJK.prototype={
$1(d){return d.c},
$S:1471};(function aliases(){var x=B.ap0.prototype
x.aVL=x.q})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.aj1.prototype,"gEu",0,0,null,["$1$announce","$0"],["Ev","kF"],1,0,0)
w(B.ajK.prototype,"gEu","kF",0)
w(B.af3.prototype,"gEu","kF",0)
v(B.akH.prototype,"gbgK","F8",2)
u(B,"e9t","dRJ",6)
var t
w(t=B.a8c.prototype,"gbNd","um",0)
w(t,"geR","q",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.O,[B.aB1,B.Wz,B.zj,B.bJJ])
v(A.bu,[B.d39,B.d36,B.d37,B.d38,B.bch,B.cnk,B.cuc,B.bQJ,B.cFC,B.cFD,B.cmV,B.bqf,B.bqg,B.bqh,B.bqi,B.bJK])
u(B.Ll,A.ev)
v(A.K,[B.aj0,B.ajJ,B.XC,B.a89])
v(A.a0,[B.aZA,B.aZG,B.aZK,B.aZy])
u(B.aj1,B.aZA)
v(A.bN,[B.cnm,B.cnl,B.cni,B.cnj,B.cub,B.c36,B.bQI,B.bQH])
u(B.ajK,B.aZG)
v(A.F,[B.agY,B.ai0,B.alF,B.anx,B.anc,B.aM2,B.a_4,B.aE_])
u(B.af2,A.dF)
u(B.aZe,A.dB)
u(B.af3,B.aZe)
u(B.ap0,B.aZK)
u(B.akH,B.ap0)
v(A.cj,[B.cFB,B.cmU])
u(B.aKs,A.u6)
u(B.auE,A.fd)
u(B.aPg,B.aZy)
u(B.a8c,A.cT)
x(B.aZe,A.eH)
x(B.aZA,A.eH)
x(B.aZG,A.eH)
x(B.aZK,A.eH)
w(B.ap0,A.i_)
x(B.aZy,A.eH)})()
A.bw(b.typeUniverse,JSON.parse('{"aj0":{"K":[],"e":[],"h":[]},"ajJ":{"K":[],"e":[],"h":[]},"af2":{"K":[],"e":[],"h":[]},"Ll":{"K":[],"e":[],"h":[]},"aj1":{"a0":["aj0"],"eH":[]},"ajK":{"a0":["ajJ"],"eH":[]},"agY":{"F":[],"e":[],"h":[]},"ai0":{"F":[],"e":[],"h":[]},"alF":{"F":[],"e":[],"h":[]},"anx":{"F":[],"e":[],"h":[]},"anc":{"F":[],"e":[],"h":[]},"aM2":{"F":[],"e":[],"h":[]},"af3":{"a0":["af2"],"eH":[]},"XC":{"K":[],"e":[],"h":[]},"a_4":{"F":[],"e":[],"h":[]},"akH":{"a0":["XC"],"eH":[]},"aKs":{"b1":[]},"a89":{"K":[],"e":[],"h":[]},"aPg":{"a0":["a89"],"eH":[]},"a8c":{"cT":["zj"],"b1":[]},"aE_":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cJ"),r:x("E<~>"),k:x("p<lc>"),x:x("p<e6>"),G:x("p<Wz>"),v:x("p<h2>"),S:x("p<+at,partner(a9,c)>"),I:x("p<+arrived,event,number,people(u,c,c?,u?)>"),s:x("p<c>"),p:x("p<e>"),j:x("r<@>"),f:x("a2<@,@>"),w:x("dx"),Y:x("Wz"),N:x("c"),n:x("ix<zj>"),J:x("l5<nm>"),q:x("dk"),z:x("@"),t:x("r<Wz>?"),g:x("r<@>?"),X:x("O?"),u:x("aB1?"),E:x("tx?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.agM=new A.lD("D\xe1 entrada em",null)
D.cbM=new A.Q(!0,C.u,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ciw=new A.A("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.cbM,C.a6,null,null,null,null,null,null)
D.bP1=new A.I(C.jr,D.ciw,null)
D.ami=new A.ek(C.E,null,null,D.bP1,null)
D.arE=new A.mK(C.cd,!0,D.ami,null)
D.arF=new A.mK(C.as,!0,null,null)
D.atf=new B.auE(0,0,"noDuplicates")
D.atg=new B.auE(1,1,"normal")
D.w5=new A.km(0.5,0.5,null,null,C.bf,null)
D.coY=new A.A("Lanterna",null,C.c2,null,null,null,null,null,null,null)
D.aD9=new A.b8(1,C.ac,D.coY,null)
D.aGV=new A.b0(C.lu,22,C.z,null,null,null)
D.aLS=new A.e6("O meu QR",0,!1,!1)
D.Sf=new A.e6("Scannear",0,!1,!1)
D.biE=x([D.aLS,D.Sf],y.x)
D.cvG=new B.ai0("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bUY=new B.XC(420,!0,null,null)
D.biY=x([D.cvG,C.R,D.bUY],y.p)
D.bvK=x([C.v2],y.k)
D.czd=x([],y.k)
D.bCZ=x([],y.G)
D.aLT=new A.e6("Cobrar",0,!1,!1)
D.bHe=x([D.Sf,D.aLT],y.x)
D.bNn=new A.M(16,2)
D.aFC=new A.b7(57911,"MaterialIcons",null,!1)
D.aG2=new A.b0(D.aFC,null,C.u,null,null,null)
D.bOv=new A.I(C.Pn,D.aG2,null)
D.cl7=new A.A("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.c2,null,null,null,null,null,null,null)
D.bOT=new A.I(C.rw,D.cl7,null)
D.cpY=new A.A("Sem marca\xe7\xf5es para hoje.",null,C.c2,null,null,null,null,null,null,null)
D.bPu=new A.I(C.bX,D.cpY,null)
D.ciE=new A.A("Entrada",null,C.fL,null,null,null,null,null,null,null)
D.bPE=new A.I(F.PT,D.ciE,null)
D.cuG=new B.aKs(null)
D.asM=new A.u5(D.cuG,null,C.aX,null,null)
D.bUo=new A.er(0,0,0,0,null,null,D.asM,null)
D.bW_=new A.S("Bilhete",!1)
D.bWv=new A.S("Organizas",!1)
D.bXi=new A.S("Por entrar",!1)
D.bXL=new A.S("Sem bilhete pago",!1)
D.cgF=new A.A("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c4a=new A.bL(D.cgF,null,null,null,null,null,null,null,null,null,null,null,null,C.X,!1,null,null,null,C.y,null)
D.c99=new A.Q(!0,C.z,null,null,null,null,20,C.B,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ccL=new A.Q(!0,C.a_,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.cp,null,null)
D.cfn=new A.A("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.c2,C.a6,null,null,null,null,null,null)
D.cnA=new A.A("Sem liga\xe7\xe3o",null,C.H,null,null,null,null,null,null,null)
D.co0=new A.A("\xc0 procura de um QR\u2026",null,C.hu,null,null,null,null,null,null,null)
D.cpF=new A.A("Um QR para todos os eventos",null,C.H,null,null,null,null,null,null,null)
D.ctC=new B.af2(null)
D.ctP=new B.a_4(null)
D.cvH=new B.ai0("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cwS=new B.aj0(null)
D.cx6=new B.ajJ(null)
D.cyr=new B.anc("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["h0veyOCIgWePly+HfpxtHkjWCSo="]=a.current})($__dart_deferred_initializers__);