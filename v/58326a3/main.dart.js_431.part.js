((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,M,N,O,I,P,K,L,Q,E,F,H,R,G,C={ks:function ks(d,e){this.a=d
this.b=e},
Qj(d){var x=0,w=A.n(y.T),v,u,t,s,r,q,p,o,n
var $async$Qj=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=3
return A.d(A.alW(null,d),$async$Qj)
case 3:u=$.P().b
u===$&&A.b()
x=4
return A.d(u.R("bookings").al(0,"status, total_amount, deposit_amount, payments(type, status)").V("proposal_id",d).cL(0,"created_at",!1).hg(1).c8(),$async$Qj)
case 4:t=f
if(t==null){v=null
x=1
break}u=J.a6(t)
s=A.w(u.h(t,"status"))
if(s==null)s=""
if(B.f.b2(s,"cancelled")||s==="expired"){v="cancelled"
x=1
break}r=y.O.a(u.h(t,"payments"))
q=new C.cJA(r==null?B.ah:r)
if(q.$2("final_payment","pending")){v="final_due"
x=1
break}if(q.$2("final_payment","paid")){v="paid"
x=1
break}if(s==="completed"){v="completed"
x=1
break}p=A.aF(u.h(t,"total_amount"))
o=p==null?null:p
if(o==null)o=0
if(o>0){u=A.aF(u.h(t,"deposit_amount"))
if(u==null)u=null
n=(u==null?0:u)>=o}else n=!1
if(n&&q.$2("deposit","paid")){v="paid"
x=1
break}if(q.$2("deposit","paid")||s==="confirmed"){v="deposit_paid"
x=1
break}v="deposit_due"
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Qj,w)},
cJA:function cJA(d){this.a=d},
cJB:function cJB(d,e){this.a=d
this.b=e},
b0e(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){return new C.jF(l,j,k,s,r,o,q,p,n,m,i,g,h,f,e,d)},
jF:function jF(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.as=n
_.at=o
_.ax=p
_.ay=q
_.ch=r
_.CW=s},
d2Q(d,e,f,g,h){return new C.a0O(d,f,h,g,e,null)},
cZK(d){return B.cG[A.es(d)-1]+", "+A.aw(d)+" "+B.bc[A.aq(d)-1]},
a0O:function a0O(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.a=i},
ac0:function ac0(){var _=this
_.z=_.y=_.x=_.w=null
_.d=$
_.c=_.a=null},
bKA:function bKA(d,e,f){this.a=d
this.b=e
this.c=f},
bKB:function bKB(d){this.a=d},
bKC:function bKC(){},
bKD:function bKD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bKE:function bKE(d,e){this.a=d
this.b=e},
bKF:function bKF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bKG:function bKG(d){this.a=d},
ddr(d,e){var x
if(e==null)return""
if(d==="date"){x=A.cW(e)
if(x!=null)return B.cG[A.es(x)-1]+", "+A.aw(x)+" "+B.bc[A.aq(x)-1]}if(d==="people")return e+" pessoas"
return e},
Rs:function Rs(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aEs:function aEs(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
bOl:function bOl(d,e){this.a=d
this.b=e},
bOj:function bOj(d){this.a=d},
bOk:function bOk(d){this.a=d},
bOm:function bOm(d,e){this.a=d
this.b=e},
bOn:function bOn(d,e){this.a=d
this.b=e},
bOo:function bOo(d,e){this.a=d
this.b=e},
bOp:function bOp(d,e){this.a=d
this.b=e},
ddN(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.a2(22),k=y.p,j=A.a([],k)
for(x=J.a6(d),w=0;w<x.gA(d);++w){v=w===x.gA(d)-1?m:B.fT
u=new A.b9(12,12)
u=A.B(m,D.aDn,B.r,m,m,new A.Q(B.cx,m,m,new A.cI(u,u,u,u),m,m,B.z),m,44,m,m,m,m,44)
t=A.a([A.h(x.h(d,w).a,m,m,m,m,B.aa,m,m)],k)
if(x.h(d,w).b.length!==0)t.push(A.h(x.h(d,w).b,m,m,m,m,B.L,m,m))
t=A.x(t,B.G,B.h,B.l)
s=x.h(d,w)
r=new A.b9(999,999)
if(x.h(d,w).f==null)q=m
else{q=x.h(d,w).f
q.toString
p=new A.b8(q,1.5,B.ae,-1)
q=new A.dN(p,p,p,p)}o=x.h(d,w)
n=x.h(d,w)
j.push(A.d5(B.bz,A.B(m,A.N(A.a([u,B.aj,new A.bJ(1,B.at,t,m),B.a9,A.B(m,A.h(o.c,m,m,m,m,new A.O(!0,n.e,m,m,m,m,12,B.F,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m),B.r,m,m,new A.Q(s.d,m,q,new A.cI(r,r,r,r),m,m,B.z),m,m,m,B.i4,m,m,m),B.bg,B.lS],k),B.u,B.h,B.l,0,m),B.r,m,B.jB,new A.Q(m,m,v,m,m,m,B.z),m,m,m,B.ei,m,m,m),B.a0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new C.cF1(e,d,w),m,m,m,m,m,m,!1,B.b_))}return A.B(m,A.x(j,B.u,B.h,B.l),B.r,m,m,new A.Q(B.aq,m,m,l,m,m,B.z),m,m,m,B.cO,m,m,m)},
dHc(d,e,f){var x,w=null,v="Cancelado",u=B.f.cK(d,", "),t=u<0,s=t?d:B.f.ac(d,0,u),r=t?"":B.f.bC(d,u+2)
if(e!=null){t=A.w(J.i(e,"status"))
switch(t==null?"":t){case"confirmed":t=new C.kJ(s,r,"Reservado",B.cZ,B.d8,w,"")
break
case"completed":t=new C.kJ(s,r,"Conclu\xeddo",B.e5,B.cx,w,"")
break
case"awaiting_deposit":t=new C.kJ(s,r,"Aceite",B.t,B.x,B.dT,"")
break
default:t=new C.kJ(s,r,v,B.e5,B.cx,w,"")
break}return t}t=f==null
x=A.w(t?w:J.i(f,"status"))
if(x==null)x=""
if((t?w:J.i(f,"cancelled_at"))!=null)return new C.kJ(s,r,v,B.e5,B.cx,w,"")
A:{if("proposal_sent"===x){t=new C.kJ(s,r,"Proposta",B.t,B.x,B.dT,"")
break A}if("pending"===x||"viewed"===x){t=new C.kJ(s,r,"Pedido",B.t,B.x,B.dT,"")
break A}if("accepted"===x){t=new C.kJ(s,r,"Aceite",B.cZ,B.d8,w,"")
break A}t=new C.kJ(s,r,"Sem resposta",B.e5,B.cx,w,"")
break A}return t},
alc(d,e,f){return C.dHd(d,e,f)},
dHd(a4,a5,a6){var x=0,w=A.n(y.o),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$alc=A.j(function(a7,a8){if(a7===1){t.push(a8)
x=u}for(;;)switch(x){case 0:if(a6.length===0){v=new A.ah8([0,B.a7,0,D.bze])
x=1
break}s=B.ah
r=B.ah
u=4
q=$.P().b
q===$&&A.b()
x=7
return A.d(q.R("bookings").al(0,"id, wedding_id, status, total_amount").V("partner_id",a5).dE("wedding_id",a6),$async$alc)
case 7:s=a8
u=2
x=6
break
case 4:u=3
a2=t.pop()
x=6
break
case 3:x=2
break
case 6:u=9
q=$.P().b
q===$&&A.b()
x=12
return A.d(q.R("quote_requests").al(0,"id, wedding_id, status, cancelled_at, created_at").V("partner_id",a5).dE("wedding_id",a6).cL(0,"created_at",!1),$async$alc)
case 12:r=a8
u=2
x=11
break
case 9:u=8
a3=t.pop()
x=11
break
case 8:x=2
break
case 11:q=y.N
o=y.P
n=A.E(q,o)
for(m=J.bj(s,o),l=A.u(m),m=new A.aj(m,m.gA(m),l.i("aj<V.E>")),l=l.i("V.E");m.q();){k=m.d
if(k==null)k=l.a(k)
j=J.a6(k)
i=A.a_(j.h(k,"wedding_id"))
h=A.w(j.h(k,"status"))
if(h==null)h=""
if(!n.av(0,i)||h==="confirmed"||h==="completed")n.j(0,i,k)}g=A.E(q,o)
for(o=J.bj(r,o),m=A.u(o),o=new A.aj(o,o.gA(o),m.i("aj<V.E>")),m=m.i("V.E");o.q();){l=o.d
if(l==null)l=m.a(l)
g.bK(0,A.a_(J.i(l,"wedding_id")),new C.cF2(l))}o=n.$ti
q=A.eM(new A.bB(n,o.i("bB<1>")),q)
m=g.$ti
q.n(0,new A.bB(g,m.i("bB<1>")))
f=A.U(q,A.u(q).c)
q=A.a([],y.R)
for(l=f.length,e=0;e<f.length;f.length===l||(0,A.I)(f),++e){i=f[e]
k=a4.h(0,i)
if(k==null)k="Evento"
k=C.dHc(k,n.h(0,i),g.h(0,i))
q.push(new C.kJ(k.a,k.b,k.c,k.d,k.e,k.f,i))}for(o=o.i("c5<2>"),l=new A.c5(n,n.r,n.e,o),k=y.s,d=0;l.q();){j=l.d
a0=J.a6(j)
if(B.e.u(A.a(["confirmed","completed","awaiting_deposit"],k),a0.h(j,"status"))){j=A.aF(a0.h(j,"total_amount"))
d+=j==null?0:j}}m=m.i("cq<2>")
a1=new A.a7(new A.cq(g,m),new C.cF3(),m.i("a7<y.E>")).gA(0)
k=A.a([],k)
for(o=new A.c5(n,n.r,n.e,o);o.q();)k.push(A.a_(J.i(o.d,"id")))
v=new A.ah8([d,k,a1,q])
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$alc,w)},
kJ:function kJ(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cF1:function cF1(d,e,f){this.a=d
this.b=e
this.c=f},
cF2:function cF2(d){this.a=d},
cF3:function cF3(){},
dFG(d){var x,w,v=new A.aa(Date.now(),0,!1),u=B.j.aL(A.bx(A.aD(v),A.aq(v),A.aw(v),0,0).cd(A.bx(A.aD(d),A.aq(d),A.aw(d),0,0)).a,864e8)
if(u===0)return"Hoje"
if(u===1)return"Ontem"
x=B.bc[A.aq(d)-1]
w=A.aD(d)===A.aD(v)?"":" "+A.aD(d)
return""+A.aw(d)+" "+x+w},
dfd(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=y.p,k=A.a([],l)
for(x=g!=null,w=0;w<f.length;++w){v=f[w]
u=v.r
t=u.dH()
s=w===0
r=s?m:f[w-1].r.dH()
if(r==null||A.aD(r)!==A.aD(t)||A.aq(r)!==A.aq(t)||A.aw(r)!==A.aw(t)){s=s?0:8
q=new A.b9(999,999)
k.push(new A.S(new A.a3(0,s,0,12),new A.eS(B.J,m,m,A.B(m,A.h(C.dFG(t),m,m,m,m,B.z7,m,m),B.r,m,m,new A.Q(B.e5,m,m,new A.cI(q,q,q,q),m,m,B.z),m,m,m,Q.Nd,m,m,m),m),m))}p=e.$1(v)
s=p?B.dQ:B.bj
k.push(new A.db(s,m,m,d.$2(v,p),m))
o=!1
if(p){if(x){s=g.a
q=u.a
if(s>=q)u=s===q&&g.b<u.b
else u=!0
u=!u}else u=o
o=u}u=p?B.dQ:B.bj
s=B.f.aO(B.j.k(A.hZ(t)),2,"0")
q=B.f.aO(B.j.k(A.hN(t)),2,"0")
s=A.a([A.h(s+":"+q,m,m,m,m,D.c2d,m,m)],l)
if(p){q=o?"Vista":"Enviada"
n=o?D.aId:D.aI5
B.e.n(s,A.a([B.dM,new A.k8(new A.oM(m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,q,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.a4,m,m,m,m),!1,!1,m,!1,!1,n,m)],l))}k.push(new A.S(D.au0,new A.db(u,m,m,A.N(s,B.u,B.h,B.I,0,m),m),m))}return k},
m8(d,e,f,g,h,i,j,k,l,m,n,o,p){return new C.aor(g,o,n,k,e,d,f,h,l,j,m,p,null)},
ij:function ij(d,e,f){this.a=d
this.b=e
this.c=f},
aor:function aor(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.at=n
_.ax=o
_.a=p},
b0f:function b0f(){},
IF:function IF(d,e){this.a=d
this.b=e},
cSR(d,e,f,g,h,i,j,k,l,m,n){var x=0,w=A.n(y.y),v
var $async$cSR=A.j(function(o,p){if(o===1)return A.k(p,w)
for(;;)switch(x){case 0:x=3
return A.d(A.bQ(null,new C.cSS(m,k,h,f,l,g,j,i,n,e),!1,d,!0,!0,null,y.y),$async$cSR)
case 3:v=p===!0
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cSR,w)},
cSL(d,e,f,g,h,i,j,k,l){var x=0,w=A.n(y.y),v
var $async$cSL=A.j(function(m,n){if(m===1)return A.k(n,w)
for(;;)switch(x){case 0:x=3
return A.d(A.bQ(null,new C.cSM(e,j,k,g,l,h,i,f),!1,d,!0,!0,null,y.y),$async$cSL)
case 3:v=n===!0
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cSL,w)},
cSS:function cSS(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m},
Ow:function Ow(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.a=n},
aGA:function aGA(){var _=this
_.r=_.f=_.e=_.d=$
_.w=!1
_.c=_.a=null},
bVu:function bVu(d){this.a=d},
bVv:function bVv(d){this.a=d},
bVE:function bVE(d){this.a=d},
bVD:function bVD(d,e){this.a=d
this.b=e},
bVF:function bVF(d){this.a=d},
bVC:function bVC(d,e){this.a=d
this.b=e},
bVG:function bVG(d){this.a=d},
bVB:function bVB(d,e){this.a=d
this.b=e},
bVH:function bVH(d,e){this.a=d
this.b=e},
bVz:function bVz(d){this.a=d},
bVw:function bVw(d){this.a=d},
bVx:function bVx(d){this.a=d},
bVA:function bVA(d){this.a=d},
bVI:function bVI(d){this.a=d},
bVy:function bVy(d){this.a=d},
cSM:function cSM(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
Ou:function Ou(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aGz:function aGz(d){var _=this
_.d=d
_.w=_.r=_.f=_.e=$
_.x=!1
_.c=_.a=null},
bV0:function bV0(d,e,f){this.a=d
this.b=e
this.c=f},
bV_:function bV_(d,e){this.a=d
this.b=e},
bV1:function bV1(d){this.a=d},
bV2:function bV2(d,e){this.a=d
this.b=e},
bV3:function bV3(d){this.a=d},
bV4:function bV4(d){this.a=d},
bVa:function bVa(d,e){this.a=d
this.b=e},
bV9:function bV9(d,e){this.a=d
this.b=e},
bVb:function bVb(d){this.a=d},
bV8:function bV8(d,e){this.a=d
this.b=e},
bVc:function bVc(d){this.a=d},
bV7:function bV7(){},
bVd:function bVd(d){this.a=d},
bV6:function bV6(d){this.a=d},
bVe:function bVe(d,e){this.a=d
this.b=e},
bV5:function bV5(d,e){this.a=d
this.b=e},
bz1:function bz1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d8I(d,e,f,g,h,i,j){return new C.a8f(d,i,j,h,g,f,e,null)},
a8f:function a8f(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.y=j
_.a=k},
aOj:function aOj(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
csZ:function csZ(d,e){this.a=d
this.b=e},
ct_:function ct_(d){this.a=d},
ct0:function ct0(d){this.a=d},
ct2:function ct2(d,e){this.a=d
this.b=e},
ct3:function ct3(d,e){this.a=d
this.b=e},
ct4:function ct4(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
ct1:function ct1(){},
ct5:function ct5(d,e){this.a=d
this.b=e},
ct6:function ct6(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
bk_:function bk_(){}},D,S
J=c[1]
A=c[0]
B=c[2]
M=c[233]
N=c[283]
O=c[214]
I=c[312]
P=c[347]
K=c[229]
L=c[186]
Q=c[370]
E=c[122]
F=c[352]
H=c[208]
R=c[123]
G=c[234]
C=a.updateHolder(c[81],C)
D=c[230]
S=c[401]
C.ks.prototype={
ax_(d,e){var x=d==null?this.a:d
return new C.ks(x,e==null?this.b:e)},
im(d){return this.ax_(d,null)},
t6(d){return this.ax_(null,d)}}
C.jF.prototype={}
C.a0O.prototype={
P(){return new C.ac0()}}
C.ac0.prototype={
ad(){this.aq()
this.z7()},
z7(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j
var $async$z7=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r={}
q=$.P()
p=q.b
p===$&&A.b()
x=6
return A.d(p.R("bookings").al(0,"id, wedding_id, event_date, status, total_amount, deposit_amount, people, cancelled_at").V("id",t.a.d).c8(),$async$z7)
case 6:s=e
r.a=r.b=r.c=null
x=s!=null?7:8
break
case 7:v=10
j=r
x=13
return A.d(q.b.R("payments").al(0,"id, amount, due_at, status").V("booking_id",t.a.d).Bq("type","deposit").cL(0,"created_at",!1).hg(1).c8(),$async$z7)
case 13:j.c=e
v=3
x=12
break
case 10:v=9
n=u.pop()
x=12
break
case 9:x=3
break
case 12:v=15
q=$.P().b
q===$&&A.b()
j=r
x=18
return A.d(q.R("reviews").al(0,"rating, comment").V("booking_id",t.a.d).c8(),$async$z7)
case 18:j.b=e
v=3
x=17
break
case 15:v=14
m=u.pop()
x=17
break
case 14:x=3
break
case 17:v=20
q=$.P().b
q===$&&A.b()
j=r
x=23
return A.d(q.R("events").al(0,"event_type, ceremony_time, venue, location").V("id",A.a_(J.i(s,"wedding_id"))).c8(),$async$z7)
case 23:j.a=e
v=3
x=22
break
case 20:v=19
l=u.pop()
x=22
break
case 19:x=3
break
case 22:case 8:if(t.c!=null)t.p(new C.bKA(r,t,s))
v=1
x=5
break
case 3:v=2
k=u.pop()
x=5
break
case 2:x=1
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$z7,w)},
T5(){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$T5=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m=null
u=4
x=7
return A.d(s.gS().a0(0,$.iy().gdO(),y.M),$async$T5)
case 7:r=e
m=A.f9(J.dQ(r,new C.bKB(s)))
u=2
x=6
break
case 4:u=3
l=t.pop()
x=6
break
case 3:x=2
break
case 6:p=s.c
if(p==null){x=1
break}o=y.X
if(m==null)A.ae(p).ag("/bookings",null,o)
else{n=m
A.ae(p).ag("/bookings/detail",n,o)}case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$T5,w)},
t(b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8="Ver reserva",a9="estrelas",b0="Pagamento",b1="Resto da reserva",b2="Cancelaste",b3=a6.w
if(b3==null)return B.l0
x=J.a6(b3)
w=x.h(b3,"event_date")
v=A.cW(A.p(w==null?"":w))
w=a6.z
u=A.zR(A.w(w==null?a7:J.i(w,"event_type"))).c
w=a6.z
w=A.w(w==null?a7:J.i(w,"ceremony_time"))
t=w==null?a7:B.f.C(w)
w=a6.z
w=A.w(w==null?a7:J.i(w,"venue"))
s=w==null?a7:B.f.C(w)
if(s==null)s=""
w=a6.z
w=A.w(w==null?a7:J.i(w,"location"))
r=w==null?a7:B.f.C(w)
if(r==null)r=""
q=new A.a7(A.a([s,r],y.s),new C.bKC(),y.U).a1(0,", ")
w=A.aF(x.h(b3,"people"))
p=w==null?a7:B.k.F(w)
o=A.aF(x.h(b3,"total_amount"))
if(o==null)o=0
w=a6.x
n=A.aF(w==null?a7:J.i(w,"amount"))
if(n==null)n=0
w=a6.x
w=w==null?a7:J.i(w,"due_at")
w=A.cW(A.p(w==null?"":w))
m=w==null?a7:w.dH()
w=a6.x
l=J.o(w==null?a7:J.i(w,"status"),"paid")
k=a6.a.r
w=v==null
if(w)j=""
else{i=C.cZK(v)
j=i+(t==null||t.length===0?"":", "+t)}i=a6.a
switch(i.e){case"reminder":x=j.length===0?"Amanh\xe3":j
w=i.f
if(w)h=u+(p==null?"":", "+A.p(p)+" pessoas")
else h=k+", "+u
g=q.length===0
f=g?a7:q
i=i.w
w=!w&&l?"O resto j\xe1 est\xe1 pago.":a7
e=A.a([],y.l)
if(!g)e.push(new C.ij("Como chegar",new C.bKD(b4,s,u,r),!1))
if(!a6.a.f)e.push(new C.ij(a8,a6.ga4R(),!0))
return C.m8(e,a7,i,"Amanh\xe3",B.fz,a7,w,a7,G.ie,x,f,h,D.eg)
case"review":x=a6.y
x=A.aF(x==null?a7:J.i(x,"rating"))
d=x==null?a7:B.k.F(x)
if(a6.a.f){x=d==null
if(x)i="\xc0 espera da avalia\xe7\xe3o"
else{i=d===1?"estrela":a9
i="Recebeste "+A.p(d)+" "+i}x=x?D.eg:D.ku
w=w?u:u+", "+C.cZK(v)
h=a6.a.w
g=a6.y
g=A.w(g==null?a7:J.i(g,"comment"))
if((g==null?a7:B.f.C(g).length!==0)===!0){g=a6.y
g.toString
g="\xab"+B.f.C(A.a_(J.i(g,"comment")))+"\xbb"}else g=a7
return C.m8(D.kL,a7,h,"Avalia\xe7\xe3o",B.fA,a7,g,a7,G.ie,i,w,k,x)}a0=w?a7:v.e9(2592e9)
x=d==null
i=!x
if(i){h=d===1?"estrela":a9
h="Avaliaste com "+A.p(d)+" "+h}else h=a0==null?"Por avaliar":"Avalia at\xe9 "+A.aw(a0)+" "+B.bc[A.aq(a0)-1]
i=i?D.ku:D.kt
w=w?u:u+", "+C.cZK(v)
g=a6.a.w
f=x?"A tua avalia\xe7\xe3o ajuda outros organizadores.":a7
return C.m8(x?A.a([new C.ij("Avaliar",a6.ga4R(),!0)],y.l):D.kL,a7,g,"Como correu?",B.fA,a7,f,a7,G.ie,h,w,k,i)
case"final_due":a1=new A.aa(Date.now(),0,!1)
x=m==null
a2=x?a7:B.j.aL(A.bx(A.aD(m),A.aq(m),A.aw(m),0,0).cd(A.bx(A.aD(a1),A.aq(a1),A.aw(a1),0,0)).a,864e8)
a3=x?"":", at\xe9 "+A.aw(m)+" "+B.bc[A.aq(m)-1]
x=a6.a
if(x.f){w=l?"Resto recebido":"Resto por receber"
i=l?D.kv:D.eg
x=x.w
h=l?"Recebido":"A receber"
h=A.a([new A.W(h,A.aL(n,!1))],y.L)
g=l?a7:"Avisamos o organizador 6 dias antes e nos \xfaltimos 3."
return C.m8(D.kL,a7,x,b0,B.lP,a7,g,a7,h,w,k+a3,b1,i)}if(l)w="Pago"
else if(a2==null)w="Por pagar"
else if(a2<=0)w="Termina hoje"
else{w=a2===1?"dia":"dias"
w="Faltam "+A.p(a2)+" "+w}if(l)i=D.kv
else i=(a2==null?99:a2)<=3?D.ajv:D.kt
x=x.w
h=l?"Pago":"A pagar"
h=A.a([new A.W(h,A.aL(n,!1))],y.L)
g=l?a7:"Sem o pagamento, a reserva \xe9 cancelada."
f=l||a6.x==null?D.kL:A.a([new C.ij("Pagar mais tarde",new C.bKE(b4,m),!1),new C.ij("Pagar",new C.bKF(a6,b4,k,n),!0)],y.l)
return C.m8(f,a7,x,b0,B.lP,a7,g,a7,h,w,k+a3,b1,i)
case"menus":x=i.f
w=x?"Prontos":"Enviado ao parceiro"
h=p==null?"Menus escolhidos":"Menus de "+A.p(p)+" pessoas"
g=j.length===0?u:u+", "+j
i=i.w
f=x?"Ver tudo":a8
return C.m8(A.a([new C.ij(f,x?new C.bKG(b4):a6.ga4R(),!1)],y.l),a7,i,"Menus e alergias",B.qd,a7,a7,a7,G.ie,w,g,h,D.ku)
default:a4=J.o(x.h(b3,"status"),"cancelled_by_partner")
x=x.h(b3,"cancelled_at")
x=A.cW(A.p(x==null?"":x))
a5=x==null?a7:x.dH()
x=a6.a
i=x.f
if(i)h=a4?b2:"Cancelada pelo organizador"
else h=a4?"Cancelada pelo parceiro":b2
if(i)w=w?a7:"O dia "+A.aw(v)+" "+B.bc[A.aq(v)-1]+" ficou livre"
else w=a5==null?a7:"Cancelada a "+A.aw(a5)+" "+B.bc[A.aq(a5)-1]
x=x.w
i=A.a([],y.L)
if(o>0&&!a6.a.f)i.push(new A.W("Total da reserva",A.aL(o,!1)))
return C.m8(D.kL,a7,x,"Reserva cancelada",M.kJ,a7,a7,a7,i,h,w,k+", "+u,D.eg)}}}
C.Rs.prototype={
P(){return new C.aEs()}}
C.aEs.prototype={
ad(){this.aq()
this.z9()},
z9(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p
var $async$z9=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r=$.P().b
r===$&&A.b()
x=6
return A.d(r.R("booking_change_requests").al(0,"kind, from_value, to_value, message, status, booking_id, quote_request_id, new_price").V("id",t.a.c).c8(),$async$z9)
case 6:s=e
if(t.c!=null)t.p(new C.bOl(t,s))
v=1
x=5
break
case 3:v=2
p=u.pop()
x=5
break
case 2:x=1
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$z9,w)},
z0(d,e,f){return this.aRk(d,e,f)},
aRk(d,e,f){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$z0=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.p(new C.bOj(r))
u=4
q=$.P().b
q===$&&A.b()
x=7
return A.d(q.aF(d,e,y.z),$async$z0)
case 7:x=8
return A.d(r.z9(),$async$z0)
case 8:q=r.c
if(q!=null)q.O(y.q).f.a4(A.c7(null,null,null,null,null,B.y,null,A.h(f,null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 4:u=3
o=t.pop()
q=r.c
if(q!=null)q.O(y.q).f.a4(D.a8V)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.bOk(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$z0,w)},
ru(d){return this.aYc(d)},
aYc(a7){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$ru=A.j(function(a8,a9){if(a8===1){t.push(a9)
x=u}for(;;)switch(x){case 0:a3=J.a6(a7)
a4=A.w(a3.h(a7,"kind"))
if(a4==null)a4="other"
x=a4==="date"?3:4
break
case 3:j=a3.h(a7,"from_value")
i=A.cW(A.p(j==null?"":j))
j=a3.h(a7,"to_value")
h=A.cW(A.p(j==null?"":j))
if(i==null||h==null){x=1
break}r=null
u=6
q=A.w(a3.h(a7,"quote_request_id"))
p=A.w(a3.h(a7,"booking_id"))
x=q!=null?9:11
break
case 9:j=$.P().b
j===$&&A.b()
x=12
return A.d(j.R("proposals").al(0,"price").V("quote_request_id",q).V("status","sent").cL(0,"created_at",!1).hg(1).c8(),$async$ru)
case 12:o=a9
j=o
g=A.aF(j==null?null:J.i(j,"price"))
r=g==null?null:g
x=10
break
case 11:x=p!=null?13:14
break
case 13:j=$.P().b
j===$&&A.b()
x=15
return A.d(j.R("bookings").al(0,"total_amount").V("id",p).c8(),$async$ru)
case 15:n=a9
j=n
g=A.aF(j==null?null:J.i(j,"total_amount"))
r=g==null?null:g
case 14:case 10:u=2
x=8
break
case 6:u=5
a5=t.pop()
x=8
break
case 5:x=2
break
case 8:j=s.c
if(j==null){x=1
break}e=s.a
d=e.c
a0=e.f
if(a0==null)a0="o cliente"
e=e.r
if(e==null)e="Proposta de outro dia"
a1=A.w(a3.h(a7,"message"))
a3=A.aF(a3.h(a7,"new_price"))
if(a3==null)a3=null
x=18
return A.d(C.cSL(j,d,r,i,a1,a3,a0,e,h),$async$ru)
case 18:x=a9?16:17
break
case 16:x=19
return A.d(s.z9(),$async$ru)
case 19:case 17:x=1
break
case 4:m=A.w(a3.h(a7,"booking_id"))
if(m==null){x=1
break}l=0
u=21
j=$.P().b
j===$&&A.b()
x=24
return A.d(j.R("bookings").al(0,"people").V("id",m).c8(),$async$ru)
case 24:k=a9
j=k
j=A.aF(j==null?null:J.i(j,"people"))
a2=j==null?null:B.k.F(j)
l=a2==null?0:a2
u=2
x=23
break
case 21:u=20
a6=t.pop()
x=23
break
case 20:x=2
break
case 23:j=s.c
if(j==null){x=1
break}e=a3.h(a7,"from_value")
e=A.e1(A.p(e==null?"":e),null)
if(e==null)e=l
d=s.a.c
a0=a3.h(a7,"to_value")
x=27
return A.d(E.a_J(j,m,e,new C.bz1(d,a4,A.p(a0==null?"":a0),A.w(a3.h(a7,"message"))),"A outra parte","Pedido de altera\xe7\xe3o"),$async$ru)
case 27:x=a9?25:26
break
case 25:x=28
return A.d(s.z9(),$async$ru)
case 28:case 26:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$ru,w)},
t(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1="to_value",a2="from_value",a3="Outro dia",a4="new_price",a5=d.d
if(a5==null)return B.l0
x=J.a6(a5)
w=A.w(x.h(a5,"kind"))
if(w==null)w="other"
v=A.w(x.h(a5,"status"))
if(v==null)v="open"
u=C.ddr(w,A.w(x.h(a5,a1)))
t=C.ddr(w,A.w(x.h(a5,a2)))
switch(v){case"accepted":s=D.bQI
break
case"declined":s=D.bRo
break
case"cancelled":s=D.a6B
break
default:s=d.a.d
r=s?"Enviado, \xe0 espera":"Por responder"
r=new A.W(r,s?D.eg:D.kt)
s=r
break}q=a0
p=s.b
q=p
o=d.a.c
if(w==="people"){r=x.h(a5,a2)
n=A.e1(A.p(r==null?"":r),a0)
r=x.h(a5,a1)
m=A.e1(A.p(r==null?"":r),a0)
r=n!=null&&m!=null&&m<n?"Menos":"Mais"
l=x.h(a5,a2)
k=r+" pessoas: "+A.p(l==null?"?":l)+" \u2192 "+A.p(x.h(a5,a1))}else if(w==="time")k="Hora: "+u
else k=t.length===0?u:t+" \u2192 "+u
r=A.w(x.h(a5,"message"))
j=r==null?a0:B.f.C(r)
switch(w){case"date":r=a3
break
case"scope":r="O que inclui"
break
case"other":r="Outra coisa"
break
default:r=a0
break}l=w==="date"
i=l?H.jU:P.vj
h=d.a
g=h.r
f=l?a3:"Pedido de altera\xe7\xe3o"
if(l)r=h.d?"O dia pedido j\xe1 est\xe1 ocupado":a0
else r=r!=null?r:a0
h=h.e
l=A.a([],y.L)
if(x.h(a5,a4)!=null)l.push(new A.W("Novo total",A.aL(A.ds(x.h(a5,a4)),!1)))
x=j==null||j.length===0?a0:"\xab"+j+"\xbb"
if(v!=="open"||d.e)e=D.kL
else{e=y.l
e=d.a.d?A.a([new C.ij("Cancelar",new C.bOm(d,o),!1),new C.ij("Editar",new C.bOn(d,a5),!1)],e):A.a([new C.ij("Recusar",new C.bOo(d,o),!1),new C.ij("Aceitar",new C.bOp(d,o),!0)],e)}return C.m8(e,a0,g,f,i,h,x,a0,l,s.a,r,k,q)}}
C.kJ.prototype={}
C.ij.prototype={}
C.aor.prototype={
t(a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null
switch(a7.ax.a){case 0:x=new A.Cg([B.dT,B.t,B.x,B.dT,A.aW(B.dT,1.5)])
break
case 1:x=new A.Cg([B.bW,B.t,B.x,B.bW,A.aW(B.bW,1.5)])
break
case 2:x=D.bTA
break
case 3:x=D.bTB
break
case 4:x=D.bTC
break
default:x=a8}x=x.a
w=x[0]
v=a8
u=a8
t=a8
s=a8
r=x[1]
q=x[2]
p=x[3]
o=x[4]
s=o
t=p
u=q
v=r
n=new C.b0f()
x=B.k.ah(A.aT(a9,a8,y.w).w.a.a*0.78,260,320)
m=A.a2(22)
l=w==null?a8:A.aW(w,1.5)
k=y.p
j=A.a([A.N(A.a([A.B(B.J,A.b5(a7.y,B.cx,a8,a8,16),B.r,a8,a8,B.pn,a8,28,a8,a8,a8,a8,28),B.a9,A.a4(A.h(a7.c.toUpperCase(),a8,a8,a8,a8,B.aG,a8,a8),1)],k),B.u,B.h,B.l,0,a8)],k)
i=A.a2(999)
B.e.n(j,A.a([B.ad,new A.db(B.bj,a8,a8,A.B(a8,A.N(A.a([A.B(a8,a8,B.r,a8,a8,new A.Q(t,a8,a8,a8,a8,a8,B.ap),a8,7,a8,a8,a8,a8,7),B.bg,A.h(a7.at,a8,a8,a8,a8,A.aH(a8,a8,u,a8,a8,a8,a8,a8,a8,a8,a8,12,a8,a8,B.F,a8,a8,!0,a8,a8,a8,a8,a8,a8,a8,a8),a8,a8)],k),B.u,B.h,B.I,0,a8),B.r,a8,a8,new A.Q(v,a8,s,i,a8,a8,B.z),a8,a8,a8,B.i4,a8,a8,a8),a8)],k))
j.push(B.ad)
j.push(A.h(a7.d,2,B.a1,a8,a8,B.aa,a8,a8))
i=a7.e
if(i!=null&&i.length!==0)j.push(new A.S(N.uO,A.h(i,a8,a8,a8,a8,B.L,a8,a8),a8))
i=a7.x
if(i!=null&&i.length!==0){h=A.a2(999)
j.push(new A.S(B.jN,new A.db(B.bj,a8,a8,A.B(a8,A.N(A.a([D.aE9,B.bg,new A.df(1,B.be,A.h(i,1,B.a1,a8,a8,B.z7,a8,a8),a8)],k),B.u,B.h,B.I,0,a8),B.r,a8,a8,new A.Q(B.aq,a8,a8,h,a8,a8,B.z),a8,a8,a8,B.i4,a8,a8,a8),a8),a8))}j.push(B.ad)
for(i=a7.z,h=i.length,g=0;g<i.length;i.length===h||(0,A.I)(i),++g){f=i[g]
j.push(n.$2(f.a,f.b))}i=a7.f
if(i!=null)j.push(n.$2("Total",A.aL(i,!1)))
i=a7.r
if(i!=null)j.push(n.$2("Sinal para confirmar",A.aL(i,!1)))
i=a7.Q
if(i!=null)B.e.n(j,A.a([B.an,A.h(i,a8,a8,a8,a8,B.rV,a8,a8)],k))
i=a7.w
if(i.length!==0){h=A.a([],k)
for(e=0;e<i.length;++e){d=A.a([],k)
if(e>0)d.push(B.a9)
a0=i[e]
a1=a0.b
a2=a0.c
a3=a2&&a1!=null?B.x:B.t
a4=new A.b9(999,999)
if(a2&&a1!=null)a5=a8
else{a6=new A.b8(a1==null?B.bb:B.x,1.5,B.ae,-1)
a5=new A.dN(a6,a6,a6,a6)}if(a1==null)a2=B.V
else a2=a2?B.t:B.x
d.push(new A.bJ(1,B.at,new A.iF(A.B(B.J,A.h(a0.a,1,B.a1,a8,a8,new A.O(!0,a2,a8,a8,a8,a8,13,B.F,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8),a8,a8),B.r,a8,a8,new A.Q(a3,a8,a5,new A.cI(a4,a4,a4,a4),a8,a8,B.z),a8,36,a8,B.iO,a8,a8,a8),a1,a8,a8),a8))
B.e.n(h,d)}B.e.n(j,A.a([B.T,A.N(h,B.u,B.h,B.l,0,a8)],k))}return A.aG(A.B(a8,A.x(j,B.E,B.h,B.l),B.r,a8,a8,new A.Q(B.t,a8,l,m,a8,a8,B.z),a8,a8,a8,B.bu,a8,a8,a8),a8,x)}}
C.IF.prototype={
I(){return"ChatCardTone."+this.b}}
C.Ow.prototype={
P(){return new C.aGA()}}
C.aGA.prototype={
gCV(){var x=this.d
if(x===$){x=this.a.r
x=this.d=x<1?1:x}return x},
gzg(){var x,w=this.e
if(w===$){x=this.a.x
if(x==null)x=""
w=this.e=new A.aI(new A.bG(x,B.aF,B.ay),$.ab())}return w},
gQT(d){var x,w=this.f
if(w===$){x=this.a.z
if(x==null)x=""
w=this.f=new A.aI(new A.bG(x,B.aF,B.ay),$.ab())}return w},
gQS(){var x,w=this.r
if(w===$){x=this.a.Q
if(x==null)x=""
w=this.r=new A.aI(new A.bG(x,B.aF,B.ay),$.ab())}return w},
m(){var x=this,w=x.gzg(),v=w.a_$=$.ab()
w.X$=0
w=x.gQT(0)
w.a_$=v
w.X$=0
w=x.gQS()
w.a_$=v
w.X$=0
x.a7()},
kQ(d,e){return this.bgs(d,e)},
bgs(d,e){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p
var $async$kQ=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(s.w){x=1
break}s.p(new C.bVu(s))
u=4
x=7
return A.d(d.$0(),$async$kQ)
case 7:r=s.c
if(r==null){x=1
break}r.O(y.q).f.a4(A.c7(null,null,null,null,null,B.y,null,A.h(e,null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))
r=s.c
r.toString
A.ao(r,!1).ao(!0)
u=2
x=6
break
case 4:u=3
p=t.pop()
if(s.c==null){x=1
break}s.p(new C.bVv(s))
s.c.O(y.q).f.a4(A.c7(null,null,null,null,null,B.y,null,A.h("N\xe3o foi poss\xedvel guardar. V\xea se as horas est\xe3o como 14:00.",null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$kQ,w)},
t(d){var x,w,v,u,t,s,r=this,q=null,p=r.a
p=p.d
x=y.p
w=A.a([],x)
v=r.a
if(v.y)w.push(new E.O6("J\xe1 tem uma proposta","Ao guardar, "+v.d+" \xe9 avisado e pode enviar uma proposta nova. A atual deixa de valer.",q))
v=A.a2(22)
u=A.a([A.h(r.a.e,q,q,q,q,B.aa,q,q)],x)
t=r.a.f
if(t.length!==0)u.push(A.h(t,q,q,q,q,B.L,q,q))
v=A.B(q,new A.e7(B.cL,A.N(A.a([A.a4(A.x(u,B.G,B.h,B.I),1),A.B(q,I.vr,B.r,q,q,B.tL,q,24,q,q,q,q,24)],x),B.u,B.h,B.l,0,q),q),B.r,q,q,new A.Q(B.aq,q,q,v,q,q,B.z),q,q,q,B.cO,q,q,q)
w.push(A.x(A.a([A.h("PARA QUE EVENTO",q,q,q,q,B.aG,q,q),B.M,v],x),B.E,B.h,B.l))
v=r.gCV()
w.push(A.x(A.a([A.h("PESSOAS",q,q,q,q,B.aG,q,q),B.M,new E.ZL("",v,"",new C.bVE(r),q)],x),B.E,B.h,B.l))
v=$.d1H()
u=r.gQT(0).a.a
if(u.length===0)u=q
t=A.a(["Sem fim"],y.s)
B.e.n(t,v)
s=r.gQS().a.a
if(s.length===0)s="Sem fim"
w.push(new A.pW(A.a([new A.jz("COME\xc7A \xc0S",v,u,new C.bVF(r),"14:00"),new A.jz("ACABA \xc0S",t,s,new C.bVG(r),q)],y.I),q))
s=r.gzg()
w.push(A.x(A.a([A.h("O QUE PROCURAS",q,q,q,q,B.aG,q,q),B.M,new E.uj(s,"O que procuras",4,q,q)],x),B.E,B.h,B.l))
w.push(D.caK)
x=r.w
v=x?q:new C.bVH(r,d)
return E.aV9(d,w,new E.H6("Cancelar pedido",v,"Guardar",x?q:new C.bVI(r),1,q),new E.Hk("Editar pedido","Pedido de or\xe7amento, "+p,q))}}
C.Ou.prototype={
P(){return new C.aGz(D.byO)}}
C.aGz.prototype={
aVZ(d){return B.cG[A.es(d)-1]+", "+A.aw(d)+" "+B.bc[A.aq(d)-1]},
aqU(d,e){return A.aD(d)===A.aD(e)&&A.aq(d)===A.aq(e)&&A.aw(d)===A.aw(e)},
ga23(){var x=this.e
return x===$?this.e=this.a.r:x},
gTd(){var x=this.f
return x===$?this.f=this.a.x!=null:x},
gnO(){var x,w,v=this,u=v.r
if(u===$){x=v.a.x
x=x==null?"":B.k.a9(x,0)
w=$.ab()
v.r!==$&&A.b1()
u=v.r=new A.aI(new A.bG(x,B.aF,B.ay),w)}return u},
gzg(){var x,w=this.w
if(w===$){x=this.a.w
if(x==null)x=""
w=this.w=new A.aI(new A.bG(x,B.aF,B.ay),$.ab())}return w},
ad(){this.aq()
this.SC()},
SC(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$SC=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:j=A.a([],y.g)
v=3
o=$.P().b
o===$&&A.b()
n=o.gbs().e.a
n=n==null?null:n.r
s=n==null?null:n.a
o=o.R("bookings").al(0,"event_date")
n=s
x=6
return A.d(o.V("partner_id",n==null?"":n).dE("status",["awaiting_deposit","confirmed"]),$async$SC)
case 6:r=e
for(o=J.an(r);o.q();){q=o.gE(o)
n=J.i(q,"event_date")
p=A.cW(A.p(n==null?"":n))
if(p!=null)J.bo(j,p)}v=1
x=5
break
case 3:v=2
i=u.pop()
x=5
break
case 2:x=1
break
case 5:l=t.a.f
o=Date.now()
n=y._
k=A.U(new A.a7(A.a([new A.W(A.bx(A.aD(l),A.aq(l),A.aw(l)-1,0,0),"Dia antes"),new A.W(A.bx(A.aD(l),A.aq(l),A.aw(l)+1,0,0),"Dia a seguir"),new A.W(A.bx(A.aD(l),A.aq(l),A.aw(l)+7,0,0),"Uma semana depois"),new A.W(A.bx(A.aD(l),A.aq(l),A.aw(l)+14,0,0),"Duas semanas depois")],y.r),new C.bV0(t,new A.aa(o,0,!1),j),n),n.i("y.E"))
if(!B.e.c9(k,new C.bV1(t)))B.e.es(k,0,new A.W(t.a.r,"O dia que propuseste"))
if(t.c!=null)t.p(new C.bV2(t,k))
return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$SC,w)},
m(){var x=this.gnO(),w=$.ab()
x.a_$=w
x.X$=0
x=this.gzg()
x.a_$=w
x.X$=0
this.a7()},
kQ(d,e){return this.bgr(d,e)},
bgr(d,e){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p
var $async$kQ=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(s.x){x=1
break}s.p(new C.bV3(s))
u=4
x=7
return A.d(d.$0(),$async$kQ)
case 7:r=s.c
if(r==null){x=1
break}r.O(y.q).f.a4(A.c7(null,null,null,null,null,B.y,null,A.h(e,null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))
r=s.c
r.toString
A.ao(r,!1).ao(!0)
u=2
x=6
break
case 4:u=3
p=t.pop()
if(s.c==null){x=1
break}s.p(new C.bV4(s))
s.c.O(y.q).f.a4(A.c7(null,null,null,null,null,B.y,null,A.h("N\xe3o foi poss\xedvel guardar. Tenta novamente.",null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$kQ,w)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gnO(),f=B.f.C(g.a.a)
f=A.aZ(f," ","")
x=A.f2(A.aZ(f,",","."))
w=B.e.gJ(i.a.d.split(" "))
f=i.a
v=f.e
u=A.a2(22)
t=y.p
u=A.B(h,A.N(A.a([A.a4(A.x(A.a([F.ab1,B.aR,A.h(i.aVZ(f.f),h,h,h,h,B.aa,h,h)],t),B.G,B.h,B.l),1),A.B(h,F.ab2,B.r,h,h,new A.Q(B.e5,h,h,A.a2(999),h,h,B.z),h,h,h,B.dJ,h,h,h)],t),B.u,B.h,B.l,0,h),B.r,h,h,new A.Q(B.aq,h,h,u,h,h,B.z),h,h,h,B.iN,h,h,h)
f=A.a2(22)
s=A.a([],t)
for(r=0;q=i.d,p=q.length,r<p;++r){p=r===p-1?h:B.fT
q=q[r]
o=q.a
q=A.x(A.a([A.h(B.cG[A.es(o)-1]+", "+A.aw(o)+" "+B.bc[A.aq(o)-1],h,h,h,h,B.aa,h,h),A.h(q.b,h,h,h,h,B.L,h,h)],t),B.G,B.h,B.I)
o=i.d[r].a
n=i.e
if(n===$){n=i.e=i.a.r
m=n}else m=n
l=A.aD(o)===A.aD(n)&&A.aq(o)===A.aq(n)&&A.aw(o)===A.aw(n)?B.bt:B.as
if(A.aD(o)===A.aD(m)&&A.aq(o)===A.aq(m)&&A.aw(o)===A.aw(m))k=h
else{j=new A.b8(O.ky,1.5,B.ae,-1)
k=new A.dN(j,j,j,j)}o=A.aD(o)===A.aD(m)&&A.aq(o)===A.aq(m)&&A.aw(o)===A.aw(m)?I.vr:h
s.push(A.d5(B.bz,A.B(h,A.N(A.a([new A.bJ(1,B.at,q,h),A.B(h,o,B.r,h,h,new A.Q(l,h,k,h,h,h,B.ap),h,24,h,h,h,h,24)],t),B.u,B.h,B.l,0,h),B.r,h,B.cL,new A.Q(h,h,p,h,h,h,B.z),h,h,h,h,h,h,h),B.a0,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.bVa(i,r),h,h,h,h,h,h,!1,B.b_))}f=A.B(h,A.x(s,B.u,B.h,B.l),B.r,h,h,new A.Q(B.aq,h,h,f,h,h,B.z),h,h,h,B.cO,h,h,h)
f=A.x(A.a([A.h("DIAS LIVRES NA TUA AGENDA",h,h,h,h,B.aG,h,h),B.M,f],t),B.E,B.h,B.l)
s=i.a.y
s=A.a([s==null?"Mesmo pre\xe7o":"Mesmo pre\xe7o, "+A.aL(s,!1),"Outro pre\xe7o"],y.s)
q=i.gTd()?1:0
q=A.a([new E.Pm(s,q,new C.bVb(i),h)],t)
if(i.gTd()){s=A.a2(26)
p=A.aW(B.x,1.5)
B.e.n(q,A.a([B.M,A.B(h,A.N(A.a([F.aaK,B.af,A.a4(A.cr(h,B.a7,!1,h,!0,B.y,h,A.ct(),g,h,h,h,h,h,2,F.PH,B.a0,!0,h,!0,h,!1,h,B.aB,h,h,h,h,B.hi,h,h,h,1,h,h,!1,"\u2022",h,new C.bVc(i),h,h,h,!1,h,h,!1,h,!0,h,B.ak,h,h,h,h,h,h,h,h,h,h,h,B.bT,!0,B.ax,h,B.b1,h,h,h,h),1),F.aaW],t),B.u,B.h,B.l,0,h),B.r,h,h,new A.Q(B.t,h,p,s,h,h,B.z),h,52,h,B.ff,h,h,h)],t))}g=A.x(q,B.E,B.h,B.l)
g=A.x(A.a([A.h("PRE\xc7O",h,h,h,h,B.aG,h,h),B.M,g],t),B.E,B.h,B.l)
s=i.gzg()
t=A.a([new E.O6("Enviado, por responder","Enquanto "+w+" n\xe3o responder, podes mudar o dia ou cancelar.",h),u,f,g,A.x(A.a([A.h("MENSAGEM PARA "+w.toUpperCase(),h,h,h,h,B.aG,h,h),B.M,new E.uj(s,h,2,h,h)],t),B.E,B.h,B.l),A.h("Se "+w+" aceitar, o dia do pedido muda para este. O dia do evento n\xe3o muda sozinho.",h,h,h,h,B.bP,h,h)],t)
g=i.x
f=g?h:new C.bVd(i)
if(!g)if(i.gTd())g=x==null||x<=0
else g=!1
else g=!0
return E.aV9(d,t,new E.H6("Cancelar",f,"Guardar",g?h:new C.bVe(i,x),1,h),new E.Hk("Editar outro dia",v,h))}}
C.bz1.prototype={}
C.a8f.prototype={
P(){return new C.aOj()}}
C.aOj.prototype={
ad(){this.aq()
this.zU()},
zU(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p
var $async$zU=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r=$.P().b
r===$&&A.b()
x=6
return A.d(r.R("quote_requests").al(0,"id, status, people, message, event_date, location, cancelled_at, package_snapshot, start_time, end_time").V("wedding_id",t.a.c).V("partner_id",t.a.d).cL(0,"created_at",!1).hg(1).c8(),$async$zU)
case 6:s=e
if(t.c!=null)t.p(new C.csZ(t,s))
v=1
x=5
break
case 3:v=2
p=u.pop()
x=5
break
case 2:x=1
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$zU,w)},
zX(d,e,f){return this.bgo(d,e,f)},
bgo(d,e,f){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$zX=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.p(new C.ct_(r))
u=4
q=$.P().b
q===$&&A.b()
x=7
return A.d(q.aF(d,e,y.z),$async$zX)
case 7:x=8
return A.d(r.zU(),$async$zX)
case 8:q=r.c
if(q!=null)q.O(y.q).f.a4(A.c7(null,null,null,null,null,B.y,null,A.h(f,null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 4:u=3
o=t.pop()
q=r.c
if(q!=null)q.O(y.q).f.a4(D.a8V)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.ct0(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$zX,w)},
b6G(d){var x=J.a6(d),w=x.h(d,"event_date"),v=A.cW(A.p(w==null?"":w))
if(v!=null)return B.cG[A.es(v)-1]+", "+A.aw(v)+" "+B.bc[A.aq(v)-1]
x=A.w(x.h(d,"location"))
x=x==null?null:B.f.C(x)
return x==null?"":x},
U8(d){var x,w="location",v=J.a6(d),u=v.h(d,"event_date"),t=A.cW(A.p(u==null?"":u))
u=A.a([],y.s)
if(t!=null)u.push(B.cG[A.es(t)-1]+", "+A.aw(t)+" "+B.bc[A.aq(t)-1])
x=A.w(v.h(d,w))
x=x==null?null:B.f.C(x).length!==0
if(x===!0)u.push(B.f.C(A.a_(v.h(d,w))))
return B.e.a1(u,", ")},
t(a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6="package_snapshot",a7="Pedido de or\xe7amento",a8=a4.d
if(a8==null)return B.l0
x=J.a6(a8)
w=A.a_(x.h(a8,"id"))
v=A.w(x.h(a8,"status"))
if(v==null)v="pending"
u=x.h(a8,"cancelled_at")==null
t=y.f
s=t.b(x.h(a8,a6))?t.a(x.h(a8,a6)):a5
t=s==null
r=!t
if(u)q=v==="pending"||v==="viewed"||v==="proposal_sent"
else q=!1
if(u)p=v==="pending"||v==="viewed"
else p=!1
o=A.aF(x.h(a8,"people"))
n=o==null?a5:B.k.F(o)
o=A.w(x.h(a8,"message"))
m=o==null?a5:B.f.C(o)
o=A.w(t?a5:J.i(s,"name"))
l=o==null?a5:B.f.C(o)
if(l==null)l=""
t=A.w(x.h(a8,"start_time"))
k=t==null?a5:B.f.C(t)
x=A.w(x.h(a8,"end_time"))
j=x==null?a5:B.f.C(x)
if(k==null||k.length===0)i=a5
else i=j==null||j.length===0?k:k+" \u2013 "+j
h=l.length===0?a7:"Pacote "+l
if(!u)g=D.a6B
else{A:{if("proposal_sent"===v){x=a4.a.e?D.bQx:D.bQu
break A}if("accepted"===v){x=D.bQH
break A}if("declined"===v||"expired"===v){x=new A.W(a4.a.e?"Recusado":"Sem resposta ou recusado",D.eg)
break A}if(a4.a.e)x=D.GY
else{x=r?"\xc0 espera do parceiro, at\xe9 48 h":"Enviado, \xe0 espera da resposta"
x=new A.W(x,r?D.kt:D.eg)}break A}g=x}f=g.a
e=a5
d=g.b
e=d
a0=f
a1=A.a([],y.l)
x=!a4.e
if(x&&a4.a.e&&p){a1.push(new C.ij("Recusar",new C.ct2(a4,w),!1))
if(r)a1.push(new C.ij("Aceitar",new C.ct3(a4,w),!0))
else a1.push(new C.ij("Enviar proposta",new C.ct4(a4,a9,w,a8,h,i,n,m),!0))}else if(x&&!a4.a.e&&q){if(r)a1.push(new C.ij("Cancelar pedido",new C.ct5(a4,w),!1))
a1.push(new C.ij("Editar pedido",new C.ct6(a4,a9,w,a8,n,m,v,k,j),!1))}x=r?B.OI:B.qe
u=a4.a.y
t=r?"Pedido de reserva":a7
o=a4.U8(a8).length===0?a5:a4.U8(a8)
a2=A.a([],y.L)
if(n!=null)a2.push(new A.W("Pessoas",A.p(n)))
if(i!=null)a2.push(new A.W("Hora",i))
if(m==null||m.length===0)a3=r&&p&&!a4.a.e?"Se n\xe3o aceitar em 48 h, o sinal \xe9 libertado.":a5
else a3="\xab"+m+"\xbb"
return C.m8(a1,a5,u,t,x,a5,a3,a5,a2,a0,o,h,e)}}
C.bk_.prototype={
$3$1(d,e,f,g){return R.d7e(d,null,!1,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
var z=a.updateTypes(["D<~>()","Ow(M)","Ou(M)"])
C.cJA.prototype={
$2(d,e){return J.mD(this.a,new C.cJB(d,e))},
$S:396}
C.cJB.prototype={
$1(d){var x=J.a6(d)
return J.o(x.h(d,"type"),this.a)&&J.o(x.h(d,"status"),this.b)},
$S:57}
C.bKA.prototype={
$0(){var x,w=this.b
w.w=this.c
x=this.a
w.x=x.c
w.y=x.b
w.z=x.a},
$S:0}
C.bKB.prototype={
$1(d){return d.a===this.a.a.d},
$S:49}
C.bKC.prototype={
$1(d){return d.length!==0},
$S:7}
C.bKD.prototype={
$0(){var x=this,w=x.b
if(w.length===0)w=x.c
return A.Qz(x.a,x.d,w,null,null)},
$S:0}
C.bKE.prototype={
$0(){var x=null,w=this.a.O(y.q).f,v=this.b
w.a4(A.c7(x,x,x,x,x,B.y,x,A.h(v==null?"Podes pagar mais tarde nas Reservas.":"Podes pagar at\xe9 "+A.aw(v)+" "+B.bc[A.aq(v)-1]+", nas Reservas.",x,x,x,x,x,x,x),x,B.U,x,x,x,x,x,x,x,x,x,x))},
$S:0}
C.bKF.prototype={
$0(){var x=this,w=null,v=x.a.x
v.toString
v=A.a_(J.i(v,"id"))
A.ae(x.b).ag("/pay",new A.nU(v,x.c,"final_payment",x.d,w,w,w,!1,w,w,w,w,w,w,w),y.X)},
$S:0}
C.bKG.prototype={
$0(){return A.ae(this.a).ag("/partner-requests",null,y.X)},
$S:0}
C.bOl.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bOj.prototype={
$0(){return this.a.e=!0},
$S:0}
C.bOk.prototype={
$0(){return this.a.e=!1},
$S:0}
C.bOm.prototype={
$0(){return this.a.z0("cancel_booking_change",A.R(["p_id",this.b],y.N,y.z),"Cancelado.")},
$S:0}
C.bOn.prototype={
$0(){return this.a.ru(this.b)},
$S:0}
C.bOo.prototype={
$0(){return this.a.z0("respond_booking_change",A.R(["p_id",this.b,"p_accept",!1],y.N,y.z),"Recusaste.")},
$S:0}
C.bOp.prototype={
$0(){return this.a.z0("respond_booking_change",A.R(["p_id",this.b,"p_accept",!0],y.N,y.z),"Aceite.")},
$S:0}
C.cF1.prototype={
$0(){return this.a.$1(J.i(this.b,this.c))},
$S:0}
C.cF2.prototype={
$0(){return this.a},
$S:275}
C.cF3.prototype={
$1(d){var x=J.a6(d)
if(x.h(d,"cancelled_at")==null)x=J.o(x.h(d,"status"),"pending")||J.o(x.h(d,"status"),"viewed")
else x=!1
return x},
$S:41}
C.b0f.prototype={
$2(d,e){var x=null
return A.B(x,A.N(A.a([A.a4(A.h(d,x,x,x,x,B.L,x,x),1),A.h(e,x,x,x,x,B.bJ,x,x)],y.p),B.u,B.h,B.l,0,x),B.r,x,x,S.Kt,x,x,x,B.ei,x,x,x)},
$S:174}
C.cSS.prototype={
$1(d){var x=this
return new C.Ow(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,null)},
$S:z+1}
C.bVu.prototype={
$0(){return this.a.w=!0},
$S:0}
C.bVv.prototype={
$0(){return this.a.w=!1},
$S:0}
C.bVE.prototype={
$1(d){var x=this.a
return x.p(new C.bVD(x,d))},
$S:14}
C.bVD.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bVF.prototype={
$1(d){var x=this.a
return x.p(new C.bVC(x,d))},
$S:3}
C.bVC.prototype={
$0(){var x=this.b
this.a.gQT(0).sbu(0,x)
return x},
$S:0}
C.bVG.prototype={
$1(d){var x=this.a
return x.p(new C.bVB(x,d))},
$S:3}
C.bVB.prototype={
$0(){var x=this.a.gQS(),w=this.b
if(w==="Sem fim")w=""
x.sbu(0,w)
return w},
$S:0}
C.bVH.prototype={
$0(){var x=0,w=A.n(y.H),v,u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.d(A.hf(!0,new C.bVz(t),u.b,y.y),$async$$0)
case 3:if(e!==!0||t.c==null){x=1
break}x=4
return A.d(t.kQ(new C.bVA(t),"Pedido cancelado."),$async$$0)
case 4:case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
C.bVz.prototype={
$1(d){var x=null
return new A.f_(D.ceh,A.h(this.a.a.d+" \xe9 avisado. Se havia sinal cativo, \xe9 libertado.",x,x,x,x,x,x,x),A.a([new A.am(A.cR(B.t3,x,x,new C.bVw(d),x,x),x),new A.am(A.bE(D.cdo,new C.bVx(d),x),x)],y.p),x)},
$S:19}
C.bVw.prototype={
$0(){return A.ao(this.a,!1).ao(!1)},
$S:0}
C.bVx.prototype={
$0(){return A.ao(this.a,!1).ao(!0)},
$S:0}
C.bVA.prototype={
$0(){var x=$.P().b
x===$&&A.b()
return x.aF("cancel_quote_request",A.R(["p_id",this.a.a.c],y.N,y.z),y.H)},
$S:116}
C.bVI.prototype={
$0(){var x=this.a
return x.kQ(new C.bVy(x),"Pedido atualizado.")},
$S:0}
C.bVy.prototype={
$0(){var x,w,v,u,t,s=$.P().b
s===$&&A.b()
x=this.a
w=x.a.c
v=x.gCV()
u=B.f.C(x.gzg().a.a)
if(u.length===0)u=null
t=B.f.C(x.gQT(0).a.a)
if(t.length===0)t=null
x=B.f.C(x.gQS().a.a)
return s.aF("update_quote_request",A.R(["p_id",w,"p_people",v,"p_message",u,"p_start",t,"p_end",x.length===0?null:x],y.N,y.z),y.H)},
$S:116}
C.cSM.prototype={
$1(d){var x=this
return new C.Ou(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,null)},
$S:z+2}
C.bV0.prototype={
$1(d){return d.a.h0(this.b)&&!B.e.c9(this.c,new C.bV_(this.a,d))},
$S:277}
C.bV_.prototype={
$1(d){return this.a.aqU(d,this.b.a)},
$S:115}
C.bV1.prototype={
$1(d){var x=this.a
return x.aqU(d.a,x.a.r)},
$S:277}
C.bV2.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bV3.prototype={
$0(){return this.a.x=!0},
$S:0}
C.bV4.prototype={
$0(){return this.a.x=!1},
$S:0}
C.bVa.prototype={
$0(){var x=this.a
return x.p(new C.bV9(x,this.b))},
$S:0}
C.bV9.prototype={
$0(){var x=this.a
return x.e=x.d[this.b].a},
$S:0}
C.bVb.prototype={
$1(d){var x=this.a
return x.p(new C.bV8(x,d))},
$S:14}
C.bV8.prototype={
$0(){return this.a.f=this.b===1},
$S:0}
C.bVc.prototype={
$1(d){return this.a.p(new C.bV7())},
$S:3}
C.bV7.prototype={
$0(){},
$S:0}
C.bVd.prototype={
$0(){var x=this.a
return x.kQ(new C.bV6(x),"Cancelado.")},
$S:0}
C.bV6.prototype={
$0(){var x=$.P().b
x===$&&A.b()
return x.aF("cancel_booking_change",A.R(["p_id",this.a.a.c],y.N,y.z),y.H)},
$S:116}
C.bVe.prototype={
$0(){var x=this.a
return x.kQ(new C.bV5(x,this.b),"Outro dia atualizado.")},
$S:0}
C.bV5.prototype={
$0(){var x,w,v,u,t,s,r=$.P().b
r===$&&A.b()
x=this.a
w=x.a.c
v=x.ga23()
u=B.f.aO(B.j.k(A.aq(x.ga23())),2,"0")
t=B.f.aO(B.j.k(A.aw(x.ga23())),2,"0")
s=B.f.C(x.gzg().a.a)
if(s.length===0)s=null
x=x.gTd()?this.b:0
return r.aF("update_booking_change",A.R(["p_id",w,"p_to",""+A.aD(v)+"-"+u+"-"+t,"p_message",s,"p_price",x],y.N,y.z),y.H)},
$S:116}
C.csZ.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.ct_.prototype={
$0(){return this.a.e=!0},
$S:0}
C.ct0.prototype={
$0(){return this.a.e=!1},
$S:0}
C.ct2.prototype={
$0(){return this.a.zX("decline_quote_request",A.R(["p_quote_request_id",this.b],y.N,y.z),"Pedido recusado.")},
$S:0}
C.ct3.prototype={
$0(){return this.a.zX("accept_package_request",A.R(["p_quote_request_id",this.b],y.N,y.z),"Pedido aceite.")},
$S:0}
C.ct4.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:r=v.a
q=r.a
p=q.c
q=q.f
u=v.d
t=r.b6G(u)
u=A.a([r.U8(u)],y.s)
s=v.f
if(s!=null)u.push(s)
s=v.r
if(s!=null)u.push(A.p(s)+" pessoas")
x=4
return A.d(E.a_L(v.b,q,p,t,null,v.c,new A.a7(u,new C.ct1(),y.U).a1(0,", "),v.w,v.e),$async$$0)
case 4:x=e?2:3
break
case 2:x=5
return A.d(r.zU(),$async$$0)
case 5:case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
C.ct1.prototype={
$1(d){return d.length!==0},
$S:7}
C.ct5.prototype={
$0(){return this.a.zX("cancel_quote_request",A.R(["p_id",this.b],y.N,y.z),"Pedido cancelado.")},
$S:0}
C.ct6.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=v.a
s=t.a
r=s.f
q=s.r
if(q==null)q="Evento"
s=s.w
if(s==null)s=t.U8(v.d)
u=v.e
if(u==null){t.a.toString
u=null}if(u==null)u=1
t.a.toString
x=4
return A.d(C.cSR(v.b,v.x,s,null,q,v.r==="proposal_sent",v.f,r,u,v.c,v.w),$async$$0)
case 4:x=e?2:3
break
case 2:x=5
return A.d(t.zU(),$async$$0)
case 5:case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1};(function installTearOffs(){var x=a._instance_0u
x(C.ac0.prototype,"ga4R","T5",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.L,[C.ks,C.jF,C.kJ,C.ij,C.bz1,C.bk_])
x(A.cL,[C.cJA,C.b0f])
x(A.bw,[C.cJB,C.bKB,C.bKC,C.cF3,C.cSS,C.bVE,C.bVF,C.bVG,C.bVz,C.cSM,C.bV0,C.bV_,C.bV1,C.bVb,C.bVc,C.ct1])
w(C.a0O,A.dB)
w(C.ac0,A.dx)
x(A.bN,[C.bKA,C.bKD,C.bKE,C.bKF,C.bKG,C.bOl,C.bOj,C.bOk,C.bOm,C.bOn,C.bOo,C.bOp,C.cF1,C.cF2,C.bVu,C.bVv,C.bVD,C.bVC,C.bVB,C.bVH,C.bVw,C.bVx,C.bVA,C.bVI,C.bVy,C.bV2,C.bV3,C.bV4,C.bVa,C.bV9,C.bV8,C.bV7,C.bVd,C.bV6,C.bVe,C.bV5,C.csZ,C.ct_,C.ct0,C.ct2,C.ct3,C.ct4,C.ct5,C.ct6])
x(A.G,[C.Rs,C.Ow,C.Ou,C.a8f])
x(A.Z,[C.aEs,C.aGA,C.aGz,C.aOj])
w(C.aor,A.H)
w(C.IF,A.fj)})()
A.br(b.typeUniverse,JSON.parse('{"a0O":{"G":[],"e":[],"f":[]},"ac0":{"Z":["a0O"]},"Rs":{"G":[],"e":[],"f":[]},"aEs":{"Z":["Rs"]},"aor":{"H":[],"e":[],"f":[]},"Ow":{"G":[],"e":[],"f":[]},"Ou":{"G":[],"e":[],"f":[]},"aGA":{"Z":["Ow"]},"aGz":{"Z":["Ou"]},"a8f":{"G":[],"e":[],"f":[]},"aOj":{"Z":["a8f"]}}'))
var y=(function rtii(){var x=A.A
return{M:x("D<t<fJ>>"),l:x("r<ij>"),g:x("r<aa>"),r:x("r<+(aa,c)>"),L:x("r<+(c,c)>"),s:x("r<c>"),I:x("r<jz>"),p:x("r<e>"),R:x("r<kJ>"),P:x("a5<c,@>"),f:x("a5<@,@>"),w:x("dC"),S:x("fq<@>"),o:x("+booked,bookingIds,pending,rows(T,t<c>,v,t<kJ>)"),N:x("c"),_:x("a7<+(aa,c)>"),U:x("a7<c>"),q:x("dj"),y:x("C"),z:x("@"),O:x("t<@>?"),X:x("L?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.KM=new C.bk_()
D.kt=new C.IF(0,"pending")
D.ajv=new C.IF(1,"urgent")
D.ku=new C.IF(2,"done")
D.kv=new C.IF(3,"doneLine")
D.eg=new C.IF(4,"neutral")
D.bz2=x([],A.A("r<jF>"))
D.Ld=new C.ks(!1,D.bz2)
D.au0=new A.a3(4,3,4,8)
D.aDn=new A.bb(H.jU,20,B.t,null,null,null)
D.aE9=new A.bb(H.jU,12,B.cx,null,null,null)
D.aI5=new L.n2("M5 12.5l4.5 4.5L19 7.5",14,B.V,2.4,!1,K.cQ,null)
D.aId=new L.n2("M2 12.5l4.5 4.5L16 7.5M11 15.5l1.5 1.5L22 7.5",16,B.bt,2.4,!1,K.cQ,null)
D.kL=x([],y.l)
D.bze=x([],y.R)
D.byO=x([],y.r)
D.bQu=new A.W("Proposta recebida",D.ku)
D.bQx=new A.W("Proposta enviada",D.eg)
D.bQH=new A.W("Aceite",D.ku)
D.bQI=new A.W("Aceite",D.kv)
D.a6B=new A.W("Cancelado",D.eg)
D.GY=new A.W("Por responder",D.kt)
D.bRo=new A.W("Recusado",D.eg)
D.bTA=new A.Cg([null,B.cZ,B.d8,B.d8,null])
D.bTB=new A.Cg([B.bt,B.cZ,B.d8,B.d8,null])
D.bTC=new A.Cg([null,B.e5,B.cx,B.V,null])
D.cen=new A.F("Ainda n\xe3o h\xe1 uma reserva aceite nesta conversa.",null,null,null,null,null,null,null,null,null)
D.a8Q=new A.bH(D.cen,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.c88=new A.F("N\xe3o foi poss\xedvel concluir. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.a8V=new A.bH(D.c88,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.cgs=new A.F("N\xe3o foi poss\xedvel enviar o anexo. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.a8W=new A.bH(D.cgs,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.c2d=new A.O(!0,B.V,null,null,null,null,12,B.b0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.caK=new A.F("O dia e o local v\xeam do evento: mudam-se nas Defini\xe7\xf5es do evento.",null,B.bP,null,null,null,null,null,null,null)
D.cdo=new A.F("Cancelar pedido",null,null,null,null,null,null,null,null,null)
D.ceh=new A.F("Cancelar o pedido?",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["kTNtdSV7TF07y9TDOMkltj69Tg0="]=a.current})($__dart_deferred_initializers__);