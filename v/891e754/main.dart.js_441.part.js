((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,H,I,K,L,M,E,F,N,G,C={kr:function kr(d,e){this.a=d
this.b=e},
QY(d){var x=0,w=A.n(y.T),v,u,t,s,r,q,p,o,n
var $async$QY=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=3
return A.d(A.ann(null,d),$async$QY)
case 3:u=$.Q().b
u===$&&A.b()
x=4
return A.d(u.S("bookings").aj(0,"status, total_amount, deposit_amount, payments(type, status)").U("proposal_id",d).cJ(0,"created_at",!1).ha(1).cg(),$async$QY)
case 4:t=f
if(t==null){v=null
x=1
break}u=J.a7(t)
s=A.y(u.h(t,"status"))
if(s==null)s=""
if(B.f.b0(s,"cancelled")||s==="expired"){v="cancelled"
x=1
break}r=y.O.a(u.h(t,"payments"))
q=new C.cQ1(r==null?B.aj:r)
if(q.$2("final_payment","pending")){v="final_due"
x=1
break}if(q.$2("final_payment","paid")){v="paid"
x=1
break}if(s==="completed"){v="completed"
x=1
break}p=A.ay(u.h(t,"total_amount"))
o=p==null?null:p
if(o==null)o=0
if(o>0){u=A.ay(u.h(t,"deposit_amount"))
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
return A.m($async$QY,w)},
cQ1:function cQ1(d){this.a=d},
cQ2:function cQ2(d,e){this.a=d
this.b=e},
b2q(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){return new C.jG(l,j,k,s,r,o,q,p,n,m,i,g,h,f,e,d)},
jG:function jG(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){var _=this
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
dam(d,e,f,g,h){return new C.a1D(d,f,h,g,e,null)},
d6b(d){return B.cd[A.dW(d)-1]+" "+A.aw(d)+" "+B.b_[A.ak(d)-1]},
a1D:function a1D(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.a=i},
acY:function acY(){var _=this
_.z=_.y=_.x=_.w=null
_.d=$
_.c=_.a=null},
bM6:function bM6(d,e,f){this.a=d
this.b=e
this.c=f},
bM7:function bM7(d){this.a=d},
bM8:function bM8(){},
bM9:function bM9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bMa:function bMa(d,e){this.a=d
this.b=e},
bMb:function bMb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bMc:function bMc(d){this.a=d},
dkP(d,e){var x
if(e==null)return""
if(d==="date"){x=A.cR(e)
if(x!=null)return B.cd[A.dW(x)-1]+" "+A.aw(x)+" "+B.b_[A.ak(x)-1]}if(d==="people")return e+" pessoas"
return e},
Sc:function Sc(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aG1:function aG1(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
bPz:function bPz(d,e){this.a=d
this.b=e},
bPx:function bPx(d){this.a=d},
bPy:function bPy(d){this.a=d},
bPA:function bPA(d,e){this.a=d
this.b=e},
bPB:function bPB(d,e){this.a=d
this.b=e},
bPC:function bPC(d,e){this.a=d
this.b=e},
bPD:function bPD(d,e){this.a=d
this.b=e},
dla(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.a2(22),k=y.p,j=A.a([],k)
for(x=J.a7(d),w=0;w<x.gA(d);++w){v=w===x.gA(d)-1?m:B.he
u=new A.b3(12,12)
u=A.x(m,D.aEk,B.p,m,m,new A.R(B.ca,m,m,new A.cq(u,u,u,u),m,m,B.z),m,44,m,m,m,m,44)
t=A.a([A.f(x.h(d,w).a,m,m,m,m,B.a2,m,m)],k)
if(x.h(d,w).b.length!==0)t.push(A.f(x.h(d,w).b,m,m,m,m,B.J,m,m))
t=A.w(t,B.F,B.h,B.j)
s=x.h(d,w)
r=new A.b3(999,999)
if(x.h(d,w).f==null)q=m
else{q=x.h(d,w).f
q.toString
p=new A.be(q,1.5,B.ai,-1)
q=new A.dN(p,p,p,p)}o=x.h(d,w)
n=x.h(d,w)
j.push(A.d_(B.bv,A.x(m,A.G(A.a([u,B.a6,new A.bt(1,B.ak,t,m),B.a9,A.x(m,A.f(o.c,m,m,m,m,new A.O(!0,n.e,m,m,m,m,12,B.D,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m),B.p,m,m,new A.R(s.d,m,q,new A.cq(r,r,r,r),m,m,B.z),m,m,m,B.iy,m,m,m),B.bd,B.i1],k),B.t,B.h,B.j,0,m),B.p,m,B.iY,new A.R(m,m,v,m,m,m,B.z),m,m,m,B.ez,m,m,m),B.a1,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new C.cLi(e,d,w),m,m,m,m,m,m,!1,B.aX))}return A.x(m,A.w(j,B.t,B.h,B.j),B.p,m,m,new A.R(B.ah,m,m,l,m,m,B.z),m,m,m,B.cW,m,m,m)},
dPh(d,e,f){var x,w=null,v="Cancelado",u=B.f.cY(d,", "),t=u<0,s=t?d:B.f.ac(d,0,u),r=t?"":B.f.bC(d,u+2)
if(e!=null){t=A.y(J.i(e,"status"))
switch(t==null?"":t){case"confirmed":t=new C.kI(s,r,"Reservado",B.dS,B.dU,w,"")
break
case"completed":t=new C.kI(s,r,"Conclu\xeddo",B.eO,B.ca,w,"")
break
case"awaiting_deposit":t=new C.kI(s,r,"Aceite",B.u,B.y,B.dT,"")
break
default:t=new C.kI(s,r,v,B.eO,B.ca,w,"")
break}return t}t=f==null
x=A.y(t?w:J.i(f,"status"))
if(x==null)x=""
if((t?w:J.i(f,"cancelled_at"))!=null)return new C.kI(s,r,v,B.eO,B.ca,w,"")
A:{if("proposal_sent"===x){t=new C.kI(s,r,"Proposta",B.u,B.y,B.dT,"")
break A}if("pending"===x||"viewed"===x){t=new C.kI(s,r,"Pedido",B.u,B.y,B.dT,"")
break A}if("accepted"===x){t=new C.kI(s,r,"Aceite",B.dS,B.dU,w,"")
break A}t=new C.kI(s,r,"Sem resposta",B.eO,B.ca,w,"")
break A}return t},
amx(d,e,f){return C.dPi(d,e,f)},
dPi(a4,a5,a6){var x=0,w=A.n(y.o),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$amx=A.j(function(a7,a8){if(a7===1){t.push(a8)
x=u}for(;;)switch(x){case 0:if(a6.length===0){v=new A.aim([0,B.a7,0,D.bAE])
x=1
break}s=B.aj
r=B.aj
u=4
q=$.Q().b
q===$&&A.b()
x=7
return A.d(q.S("bookings").aj(0,"id, wedding_id, status, total_amount").U("partner_id",a5).dO("wedding_id",a6),$async$amx)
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
q=$.Q().b
q===$&&A.b()
x=12
return A.d(q.S("quote_requests").aj(0,"id, wedding_id, status, cancelled_at, created_at").U("partner_id",a5).dO("wedding_id",a6).cJ(0,"created_at",!1),$async$amx)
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
n=A.H(q,o)
for(m=J.bf(s,o),l=A.v(m),m=new A.ab(m,m.gA(m),l.i("ab<X.E>")),l=l.i("X.E");m.q();){k=m.d
if(k==null)k=l.a(k)
j=J.a7(k)
i=A.a_(j.h(k,"wedding_id"))
h=A.y(j.h(k,"status"))
if(h==null)h=""
if(!n.aw(0,i)||h==="confirmed"||h==="completed")n.j(0,i,k)}g=A.H(q,o)
for(o=J.bf(r,o),m=A.v(o),o=new A.ab(o,o.gA(o),m.i("ab<X.E>")),m=m.i("X.E");o.q();){l=o.d
if(l==null)l=m.a(l)
g.bO(0,A.a_(J.i(l,"wedding_id")),new C.cLj(l))}o=n.$ti
q=A.eF(new A.bu(n,o.i("bu<1>")),q)
m=g.$ti
q.n(0,new A.bu(g,m.i("bu<1>")))
f=A.W(q,A.v(q).c)
q=A.a([],y.R)
for(l=f.length,e=0;e<f.length;f.length===l||(0,A.J)(f),++e){i=f[e]
k=a4.h(0,i)
if(k==null)k="Evento"
k=C.dPh(k,n.h(0,i),g.h(0,i))
q.push(new C.kI(k.a,k.b,k.c,k.d,k.e,k.f,i))}for(o=o.i("c7<2>"),l=new A.c7(n,n.r,n.e,o),k=y.s,d=0;l.q();){j=l.d
a0=J.a7(j)
if(B.e.v(A.a(["confirmed","completed","awaiting_deposit"],k),a0.h(j,"status"))){j=A.ay(a0.h(j,"total_amount"))
d+=j==null?0:j}}m=m.i("cl<2>")
a1=new A.a6(new A.cl(g,m),new C.cLk(),m.i("a6<z.E>")).gA(0)
k=A.a([],k)
for(o=new A.c7(n,n.r,n.e,o);o.q();)k.push(A.a_(J.i(o.d,"id")))
v=new A.aim([d,k,a1,q])
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$amx,w)},
kI:function kI(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cLi:function cLi(d,e,f){this.a=d
this.b=e
this.c=f},
cLj:function cLj(d){this.a=d},
cLk:function cLk(){},
dNH(d){var x,w,v=new A.aa(Date.now(),0,!1),u=B.k.aM(A.bo(A.aA(v),A.ak(v),A.aw(v)).cf(A.bo(A.aA(d),A.ak(d),A.aw(d))).a,864e8)
if(u===0)return"Hoje"
if(u===1)return"Ontem"
x=B.b_[A.ak(d)-1]
w=A.aA(d)===A.aA(v)?"":" "+A.aA(d)
return""+A.aw(d)+" "+x+w},
dmK(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=y.p,k=A.a([],l)
for(x=g!=null,w=0;w<f.length;++w){v=f[w]
u=v.r
t=u.cZ()
s=w===0
r=s?m:f[w-1].r.cZ()
if(r==null||A.aA(r)!==A.aA(t)||A.ak(r)!==A.ak(t)||A.aw(r)!==A.aw(t)){s=s?0:8
q=new A.b3(999,999)
k.push(new A.N(new A.Y(0,s,0,12),new A.eq(B.H,m,m,A.x(m,A.f(C.dNH(t),m,m,m,m,B.zS,m,m),B.p,m,m,new A.R(B.eO,m,m,new A.cq(q,q,q,q),m,m,B.z),m,m,m,M.O7,m,m,m),m),m))}p=e.$1(v)
s=p?B.eh:B.ba
k.push(new A.da(s,m,m,d.$2(v,p),m))
o=!1
if(p){if(x){s=g.a
q=u.a
if(s>=q)u=s===q&&g.b<u.b
else u=!0
u=!u}else u=o
o=u}u=p?B.eh:B.ba
s=B.f.aP(B.k.k(A.fZ(t)),2,"0")
q=B.f.aP(B.k.k(A.fH(t)),2,"0")
s=A.a([A.f(s+":"+q,m,m,m,m,D.c4P,m,m)],l)
if(p){q=o?"Vista":"Enviada"
n=o?D.aFe:D.aEA
B.e.n(s,A.a([B.d_,new A.ka(new A.oP(m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,q,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.ab,m,m,m,m),!1,!1,m,!1,!1,n,m)],l))}k.push(new A.N(D.auX,new A.da(u,m,m,A.G(s,B.t,B.h,B.I,0,m),m),m))}return k},
mg(d,e,f,g,h,i,j,k,l,m,n,o,p){return new C.apV(g,o,n,k,e,d,f,h,l,j,m,p,null)},
im:function im(d,e,f){this.a=d
this.b=e
this.c=f},
apV:function apV(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
b2r:function b2r(){},
Ja:function Ja(d,e){this.a=d
this.b=e},
cZY(d,e,f,g,h,i,j,k,l,m,n){var x=0,w=A.n(y.y),v
var $async$cZY=A.j(function(o,p){if(o===1)return A.k(p,w)
for(;;)switch(x){case 0:x=3
return A.d(A.bM(null,new C.cZZ(m,k,h,f,l,g,j,i,n,e),!1,d,!0,!0,null,y.y),$async$cZY)
case 3:v=p===!0
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cZY,w)},
cZS(d,e,f,g,h,i,j,k,l){var x=0,w=A.n(y.y),v
var $async$cZS=A.j(function(m,n){if(m===1)return A.k(n,w)
for(;;)switch(x){case 0:x=3
return A.d(A.bM(null,new C.cZT(e,j,k,g,l,h,i,f),!1,d,!0,!0,null,y.y),$async$cZS)
case 3:v=n===!0
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cZS,w)},
cZZ:function cZZ(d,e,f,g,h,i,j,k,l,m){var _=this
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
P4:function P4(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
aI9:function aI9(){var _=this
_.r=_.f=_.e=_.d=$
_.w=!1
_.c=_.a=null},
bWy:function bWy(d){this.a=d},
bWz:function bWz(d){this.a=d},
bWI:function bWI(d){this.a=d},
bWH:function bWH(d,e){this.a=d
this.b=e},
bWJ:function bWJ(d){this.a=d},
bWG:function bWG(d,e){this.a=d
this.b=e},
bWK:function bWK(d){this.a=d},
bWF:function bWF(d,e){this.a=d
this.b=e},
bWL:function bWL(d,e){this.a=d
this.b=e},
bWD:function bWD(d){this.a=d},
bWA:function bWA(d){this.a=d},
bWB:function bWB(d){this.a=d},
bWE:function bWE(d){this.a=d},
bWM:function bWM(d){this.a=d},
bWC:function bWC(d){this.a=d},
cZT:function cZT(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
P2:function P2(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aI8:function aI8(d){var _=this
_.d=d
_.w=_.r=_.f=_.e=$
_.x=!1
_.c=_.a=null},
bW3:function bW3(d,e,f){this.a=d
this.b=e
this.c=f},
bW2:function bW2(d,e){this.a=d
this.b=e},
bW4:function bW4(d){this.a=d},
bW5:function bW5(d,e){this.a=d
this.b=e},
bW6:function bW6(d){this.a=d},
bW7:function bW7(d){this.a=d},
bWd:function bWd(d,e){this.a=d
this.b=e},
bWc:function bWc(d,e){this.a=d
this.b=e},
bWe:function bWe(d){this.a=d},
bWb:function bWb(d,e){this.a=d
this.b=e},
bWf:function bWf(d){this.a=d},
bWa:function bWa(){},
bWg:function bWg(d){this.a=d},
bW9:function bW9(d){this.a=d},
bWh:function bWh(d,e){this.a=d
this.b=e},
bW8:function bW8(d,e){this.a=d
this.b=e},
bAE:function bAE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dg4(d,e,f,g,h,i,j){return new C.a98(d,i,j,h,g,f,e,null)},
a98:function a98(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.y=j
_.a=k},
aQ4:function aQ4(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cy3:function cy3(d,e){this.a=d
this.b=e},
cy4:function cy4(d){this.a=d},
cy5:function cy5(d){this.a=d},
cy7:function cy7(d,e){this.a=d
this.b=e},
cy8:function cy8(d,e){this.a=d
this.b=e},
cy9:function cy9(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
cy6:function cy6(){},
cya:function cya(d,e){this.a=d
this.b=e},
cyb:function cyb(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
blT:function blT(){}},D,O
J=c[1]
A=c[0]
B=c[2]
H=c[375]
I=c[216]
K=c[237]
L=c[338]
M=c[367]
E=c[117]
F=c[343]
N=c[118]
G=c[217]
C=a.updateHolder(c[79],C)
D=c[213]
O=c[200]
C.kr.prototype={
ayh(d,e){var x=d==null?this.a:d
return new C.kr(x,e==null?this.b:e)},
io(d){return this.ayh(d,null)},
t9(d){return this.ayh(null,d)}}
C.jG.prototype={}
C.a1D.prototype={
R(){return new C.acY()}}
C.acY.prototype={
af(){this.ar()
this.zp()},
zp(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j
var $async$zp=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r={}
q=$.Q()
p=q.b
p===$&&A.b()
x=6
return A.d(p.S("bookings").aj(0,"id, wedding_id, event_date, status, total_amount, deposit_amount, people, cancelled_at").U("id",t.a.d).cg(),$async$zp)
case 6:s=e
r.a=r.b=r.c=null
x=s!=null?7:8
break
case 7:v=10
j=r
x=13
return A.d(q.b.S("payments").aj(0,"id, amount, due_at, status").U("booking_id",t.a.d).BO("type","deposit").cJ(0,"created_at",!1).ha(1).cg(),$async$zp)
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
q=$.Q().b
q===$&&A.b()
j=r
x=18
return A.d(q.S("reviews").aj(0,"rating, comment").U("booking_id",t.a.d).cg(),$async$zp)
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
q=$.Q().b
q===$&&A.b()
j=r
x=23
return A.d(q.S("events").aj(0,"event_type, ceremony_time, venue, location").U("id",A.a_(J.i(s,"wedding_id"))).cg(),$async$zp)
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
case 22:case 8:if(t.c!=null)t.p(new C.bM6(r,t,s))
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
return A.m($async$zp,w)},
TX(){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$TX=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m=null
u=4
x=7
return A.d(s.gP().a_(0,$.iN().gd0(),y.M),$async$TX)
case 7:r=e
m=A.eL(J.dM(r,new C.bM7(s)))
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
if(m==null)A.ad(p).ag("/bookings",null,o)
else{n=m
A.ad(p).ag("/bookings/detail",n,o)}case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$TX,w)},
t(b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8="Ver reserva",a9="estrelas",b0="Pagamento",b1="Resto da reserva",b2="Cancelaste",b3=a6.w
if(b3==null)return B.lu
x=J.a7(b3)
w=x.h(b3,"event_date")
v=A.cR(A.o(w==null?"":w))
w=a6.z
u=A.vi(A.y(w==null?a7:J.i(w,"event_type"))).c
w=a6.z
w=A.y(w==null?a7:J.i(w,"ceremony_time"))
t=w==null?a7:B.f.B(w)
w=a6.z
w=A.y(w==null?a7:J.i(w,"venue"))
s=w==null?a7:B.f.B(w)
if(s==null)s=""
w=a6.z
w=A.y(w==null?a7:J.i(w,"location"))
r=w==null?a7:B.f.B(w)
if(r==null)r=""
q=new A.a6(A.a([s,r],y.s),new C.bM8(),y.U).Y(0,", ")
w=A.ay(x.h(b3,"people"))
p=w==null?a7:B.l.G(w)
o=A.ay(x.h(b3,"total_amount"))
if(o==null)o=0
w=a6.x
n=A.ay(w==null?a7:J.i(w,"amount"))
if(n==null)n=0
w=a6.x
w=w==null?a7:J.i(w,"due_at")
w=A.cR(A.o(w==null?"":w))
m=w==null?a7:w.cZ()
w=a6.x
l=J.p(w==null?a7:J.i(w,"status"),"paid")
k=a6.a.r
w=v==null
if(w)j=""
else{i=C.d6b(v)
j=i+(t==null||t.length===0?"":", "+t)}i=a6.a
switch(i.e){case"reminder":x=j.length===0?"Amanh\xe3":j
w=i.f
if(w)h=u+(p==null?"":", "+A.o(p)+" pessoas")
else h=k+", "+u
g=q.length===0
f=g?a7:q
i=i.w
w=!w&&l?"O resto j\xe1 est\xe1 pago.":a7
e=A.a([],y.l)
if(!g)e.push(new C.im("Como chegar",new C.bM9(b4,s,u,r),!1))
if(!a6.a.f)e.push(new C.im(a8,a6.ga5H(),!0))
return C.mg(e,a7,i,"Amanh\xe3",B.f9,a7,w,a7,G.iE,x,f,h,D.em)
case"review":x=a6.y
x=A.ay(x==null?a7:J.i(x,"rating"))
d=x==null?a7:B.l.G(x)
if(a6.a.f){x=d==null
if(x)i="\xc0 espera da avalia\xe7\xe3o"
else{i=d===1?"estrela":a9
i="Recebeste "+A.o(d)+" "+i}x=x?D.em:D.kI
w=w?u:u+", "+C.d6b(v)
h=a6.a.w
g=a6.y
g=A.y(g==null?a7:J.i(g,"comment"))
if((g==null?a7:B.f.B(g).length!==0)===!0){g=a6.y
g.toString
g="\xab"+B.f.B(A.a_(J.i(g,"comment")))+"\xbb"}else g=a7
return C.mg(D.l7,a7,h,"Avalia\xe7\xe3o",B.eD,a7,g,a7,G.iE,i,w,k,x)}a0=w?a7:v.dj(2592e9)
x=d==null
i=!x
if(i){h=d===1?"estrela":a9
h="Avaliaste com "+A.o(d)+" "+h}else h=a0==null?"Por avaliar":"Avalia at\xe9 "+A.aw(a0)+" "+B.b_[A.ak(a0)-1]
i=i?D.kI:D.kH
w=w?u:u+", "+C.d6b(v)
g=a6.a.w
f=x?"A tua avalia\xe7\xe3o ajuda outros organizadores.":a7
return C.mg(x?A.a([new C.im("Avaliar",a6.ga5H(),!0)],y.l):D.l7,a7,g,"Como correu?",B.eD,a7,f,a7,G.iE,h,w,k,i)
case"final_due":a1=new A.aa(Date.now(),0,!1)
x=m==null
a2=x?a7:B.k.aM(A.bo(A.aA(m),A.ak(m),A.aw(m)).cf(A.bo(A.aA(a1),A.ak(a1),A.aw(a1))).a,864e8)
a3=x?"":", at\xe9 "+A.aw(m)+" "+B.b_[A.ak(m)-1]
x=a6.a
if(x.f){w=l?"Resto recebido":"Resto por receber"
i=l?D.kJ:D.em
x=x.w
h=l?"Recebido":"A receber"
h=A.a([new A.T(h,A.aD(n,!1))],y.L)
g=l?a7:"Avisamos o organizador 6 dias antes e nos \xfaltimos 3."
return C.mg(D.l7,a7,x,b0,B.op,a7,g,a7,h,w,k+a3,b1,i)}if(l)w="Pago"
else if(a2==null)w="Por pagar"
else if(a2<=0)w="Termina hoje"
else{w=a2===1?"dia":"dias"
w="Faltam "+A.o(a2)+" "+w}if(l)i=D.kJ
else i=(a2==null?99:a2)<=3?D.aks:D.kH
x=x.w
h=l?"Pago":"A pagar"
h=A.a([new A.T(h,A.aD(n,!1))],y.L)
g=l?a7:"Sem o pagamento, a reserva \xe9 cancelada."
f=l||a6.x==null?D.l7:A.a([new C.im("Pagar mais tarde",new C.bMa(b4,m),!1),new C.im("Pagar",new C.bMb(a6,b4,k,n),!0)],y.l)
return C.mg(f,a7,x,b0,B.op,a7,g,a7,h,w,k+a3,b1,i)
case"menus":x=i.f
w=x?"Prontos":"Enviado ao parceiro"
h=p==null?"Menus escolhidos":"Menus de "+A.o(p)+" pessoas"
g=j.length===0?u:u+", "+j
i=i.w
f=x?"Ver tudo":a8
return C.mg(A.a([new C.im(f,x?new C.bMc(b4):a6.ga5H(),!1)],y.l),a7,i,"Menus e alergias",B.qU,a7,a7,a7,G.iE,w,g,h,D.kI)
default:a4=J.p(x.h(b3,"status"),"cancelled_by_partner")
x=x.h(b3,"cancelled_at")
x=A.cR(A.o(x==null?"":x))
a5=x==null?a7:x.cZ()
x=a6.a
i=x.f
if(i)h=a4?b2:"Cancelada pelo organizador"
else h=a4?"Cancelada pelo parceiro":b2
if(i)w=w?a7:"O dia "+A.aw(v)+" "+B.b_[A.ak(v)-1]+" ficou livre"
else w=a5==null?a7:"Cancelada a "+A.aw(a5)+" "+B.b_[A.ak(a5)-1]
x=x.w
i=A.a([],y.L)
if(o>0&&!a6.a.f)i.push(new A.T("Total da reserva",A.aD(o,!1)))
return C.mg(D.l7,a7,x,"Reserva cancelada",I.l4,a7,a7,a7,i,h,w,k+", "+u,D.em)}}}
C.Sc.prototype={
R(){return new C.aG1()}}
C.aG1.prototype={
af(){this.ar()
this.zq()},
zq(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p
var $async$zq=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r=$.Q().b
r===$&&A.b()
x=6
return A.d(r.S("booking_change_requests").aj(0,"kind, from_value, to_value, message, status, booking_id, quote_request_id, new_price").U("id",t.a.c).cg(),$async$zq)
case 6:s=e
if(t.c!=null)t.p(new C.bPz(t,s))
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
return A.m($async$zq,w)},
zi(d,e,f){return this.aT3(d,e,f)},
aT3(d,e,f){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$zi=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.p(new C.bPx(r))
u=4
q=$.Q().b
q===$&&A.b()
x=7
return A.d(q.aG(d,e,y.z),$async$zi)
case 7:x=8
return A.d(r.zq(),$async$zi)
case 8:q=r.c
if(q!=null)q.O(y.q).f.a3(A.c1(null,null,null,null,null,B.x,null,A.f(f,null,null,null,null,null,null,null),null,B.T,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 4:u=3
o=t.pop()
q=r.c
if(q!=null)q.O(y.q).f.a3(D.a9L)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.bPy(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$zi,w)},
rA(d){return this.aZS(d)},
aZS(a7){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$rA=A.j(function(a8,a9){if(a8===1){t.push(a9)
x=u}for(;;)switch(x){case 0:a3=J.a7(a7)
a4=A.y(a3.h(a7,"kind"))
if(a4==null)a4="other"
x=a4==="date"?3:4
break
case 3:j=a3.h(a7,"from_value")
i=A.cR(A.o(j==null?"":j))
j=a3.h(a7,"to_value")
h=A.cR(A.o(j==null?"":j))
if(i==null||h==null){x=1
break}r=null
u=6
q=A.y(a3.h(a7,"quote_request_id"))
p=A.y(a3.h(a7,"booking_id"))
x=q!=null?9:11
break
case 9:j=$.Q().b
j===$&&A.b()
x=12
return A.d(j.S("proposals").aj(0,"price").U("quote_request_id",q).U("status","sent").cJ(0,"created_at",!1).ha(1).cg(),$async$rA)
case 12:o=a9
j=o
g=A.ay(j==null?null:J.i(j,"price"))
r=g==null?null:g
x=10
break
case 11:x=p!=null?13:14
break
case 13:j=$.Q().b
j===$&&A.b()
x=15
return A.d(j.S("bookings").aj(0,"total_amount").U("id",p).cg(),$async$rA)
case 15:n=a9
j=n
g=A.ay(j==null?null:J.i(j,"total_amount"))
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
a1=A.y(a3.h(a7,"message"))
a3=A.ay(a3.h(a7,"new_price"))
if(a3==null)a3=null
x=18
return A.d(C.cZS(j,d,r,i,a1,a3,a0,e,h),$async$rA)
case 18:x=a9?16:17
break
case 16:x=19
return A.d(s.zq(),$async$rA)
case 19:case 17:x=1
break
case 4:m=A.y(a3.h(a7,"booking_id"))
if(m==null){x=1
break}l=0
u=21
j=$.Q().b
j===$&&A.b()
x=24
return A.d(j.S("bookings").aj(0,"people").U("id",m).cg(),$async$rA)
case 24:k=a9
j=k
j=A.ay(j==null?null:J.i(j,"people"))
a2=j==null?null:B.l.G(j)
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
e=A.e2(A.o(e==null?"":e),null)
if(e==null)e=l
d=s.a.c
a0=a3.h(a7,"to_value")
x=27
return A.d(E.a0w(j,m,e,new C.bAE(d,a4,A.o(a0==null?"":a0),A.y(a3.h(a7,"message"))),"A outra parte","Pedido de altera\xe7\xe3o"),$async$rA)
case 27:x=a9?25:26
break
case 25:x=28
return A.d(s.zq(),$async$rA)
case 28:case 26:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$rA,w)},
t(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1="to_value",a2="from_value",a3="Outro dia",a4="new_price",a5=d.d
if(a5==null)return B.lu
x=J.a7(a5)
w=A.y(x.h(a5,"kind"))
if(w==null)w="other"
v=A.y(x.h(a5,"status"))
if(v==null)v="open"
u=C.dkP(w,A.y(x.h(a5,a1)))
t=C.dkP(w,A.y(x.h(a5,a2)))
switch(v){case"accepted":s=D.bSk
break
case"declined":s=D.bT4
break
case"cancelled":s=D.a7j
break
default:s=d.a.d
r=s?"Enviado, \xe0 espera":"Por responder"
r=new A.T(r,s?D.em:D.kH)
s=r
break}q=a0
p=s.b
q=p
o=d.a.c
if(w==="people"){r=x.h(a5,a2)
n=A.e2(A.o(r==null?"":r),a0)
r=x.h(a5,a1)
m=A.e2(A.o(r==null?"":r),a0)
r=n!=null&&m!=null&&m<n?"Menos":"Mais"
l=x.h(a5,a2)
k=r+" pessoas: "+A.o(l==null?"?":l)+" \u2192 "+A.o(x.h(a5,a1))}else if(w==="time")k="Hora: "+u
else k=t.length===0?u:t+" \u2192 "+u
r=A.y(x.h(a5,"message"))
j=r==null?a0:B.f.B(r)
switch(w){case"date":r=a3
break
case"scope":r="O que inclui"
break
case"other":r="Outra coisa"
break
default:r=a0
break}l=w==="date"
i=l?B.hw:L.qV
h=d.a
g=h.r
f=l?a3:"Pedido de altera\xe7\xe3o"
if(l)r=h.d?"O dia pedido j\xe1 est\xe1 ocupado":a0
else r=r!=null?r:a0
h=h.e
l=A.a([],y.L)
if(x.h(a5,a4)!=null)l.push(new A.T("Novo total",A.aD(A.du(x.h(a5,a4)),!1)))
x=j==null||j.length===0?a0:"\xab"+j+"\xbb"
if(v!=="open"||d.e)e=D.l7
else{e=y.l
e=d.a.d?A.a([new C.im("Cancelar",new C.bPA(d,o),!1),new C.im("Editar",new C.bPB(d,a5),!1)],e):A.a([new C.im("Recusar",new C.bPC(d,o),!1),new C.im("Aceitar",new C.bPD(d,o),!0)],e)}return C.mg(e,a0,g,f,i,h,x,a0,l,s.a,r,k,q)}}
C.kI.prototype={}
C.im.prototype={}
C.apV.prototype={
t(a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null
switch(a7.ax.a){case 0:x=new A.CP([B.dT,B.u,B.y,B.dT,A.aX(B.dT,1.5)])
break
case 1:x=new A.CP([B.bP,B.u,B.y,B.bP,A.aX(B.bP,1.5)])
break
case 2:x=D.bVs
break
case 3:x=D.bVt
break
case 4:x=D.bVu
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
n=new C.b2r()
x=B.l.ad(A.aP(a9,a8,y.w).w.a.a*0.78,260,320)
m=A.a2(22)
l=w==null?a8:A.aX(w,1.5)
k=y.p
j=A.a([A.G(A.a([A.x(B.H,A.b2(a7.y,B.ca,a8,a8,16),B.p,a8,a8,B.hf,a8,28,a8,a8,a8,a8,28),B.a9,A.V(A.f(a7.c.toUpperCase(),a8,a8,a8,a8,B.aI,a8,a8),1)],k),B.t,B.h,B.j,0,a8)],k)
i=A.a2(999)
B.e.n(j,A.a([B.ae,new A.da(B.ba,a8,a8,A.x(a8,A.G(A.a([A.x(a8,a8,B.p,a8,a8,new A.R(t,a8,a8,a8,a8,a8,B.ar),a8,7,a8,a8,a8,a8,7),B.bd,A.f(a7.at,a8,a8,a8,a8,A.aK(a8,a8,u,a8,a8,a8,a8,a8,a8,a8,a8,12,a8,a8,B.D,a8,a8,!0,a8,a8,a8,a8,a8,a8,a8,a8),a8,a8)],k),B.t,B.h,B.I,0,a8),B.p,a8,a8,new A.R(v,a8,s,i,a8,a8,B.z),a8,a8,a8,B.iy,a8,a8,a8),a8)],k))
j.push(B.ae)
j.push(A.f(a7.d,2,B.N,a8,a8,B.a2,a8,a8))
i=a7.e
if(i!=null&&i.length!==0)j.push(new A.N(B.ma,A.f(i,a8,a8,a8,a8,B.J,a8,a8),a8))
i=a7.x
if(i!=null&&i.length!==0){h=A.a2(999)
j.push(new A.N(B.jW,new A.da(B.ba,a8,a8,A.x(a8,A.G(A.a([D.aFk,B.bd,new A.cX(1,B.b0,A.f(i,1,B.N,a8,a8,B.zS,a8,a8),a8)],k),B.t,B.h,B.I,0,a8),B.p,a8,a8,new A.R(B.ah,a8,a8,h,a8,a8,B.z),a8,a8,a8,B.iy,a8,a8,a8),a8),a8))}j.push(B.ae)
for(i=a7.z,h=i.length,g=0;g<i.length;i.length===h||(0,A.J)(i),++g){f=i[g]
j.push(n.$2(f.a,f.b))}i=a7.f
if(i!=null)j.push(n.$2("Total",A.aD(i,!1)))
i=a7.r
if(i!=null)j.push(n.$2("Sinal para confirmar",A.aD(i,!1)))
i=a7.Q
if(i!=null)B.e.n(j,A.a([B.ao,A.f(i,a8,a8,a8,a8,B.ts,a8,a8)],k))
i=a7.w
if(i.length!==0){h=A.a([],k)
for(e=0;e<i.length;++e){d=A.a([],k)
if(e>0)d.push(B.a9)
a0=i[e]
a1=a0.b
a2=a0.c
a3=a2&&a1!=null?B.R:B.u
a4=new A.b3(999,999)
if(a2&&a1!=null)a5=a8
else{a6=new A.be(a1==null?B.bg:B.y,1.5,B.ai,-1)
a5=new A.dN(a6,a6,a6,a6)}if(a1==null)a2=B.Z
else a2=a2?B.u:B.y
d.push(new A.bt(1,B.ak,new A.fF(A.x(B.H,A.f(a0.a,1,B.N,a8,a8,new A.O(!0,a2,a8,a8,a8,a8,13,B.D,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8),a8,a8),B.p,a8,a8,new A.R(a3,a8,a5,new A.cq(a4,a4,a4,a4),a8,a8,B.z),a8,36,a8,B.mb,a8,a8,a8),a1,a8,a8),a8))
B.e.n(h,d)}B.e.n(j,A.a([B.V,A.G(h,B.t,B.h,B.j,0,a8)],k))}return A.aB(A.x(a8,A.w(j,B.C,B.h,B.j),B.p,a8,a8,new A.R(B.u,a8,l,m,a8,a8,B.z),a8,a8,a8,B.bo,a8,a8,a8),a8,x)}}
C.Ja.prototype={
J(){return"ChatCardTone."+this.b}}
C.P4.prototype={
R(){return new C.aI9()}}
C.aI9.prototype={
gDt(){var x=this.d
if(x===$){x=this.a.r
x=this.d=x<1?1:x}return x},
gzx(){var x,w=this.e
if(w===$){x=this.a.x
if(x==null)x=""
w=this.e=new A.aJ(new A.bL(x,B.aG,B.aC),$.ac())}return w},
gRH(d){var x,w=this.f
if(w===$){x=this.a.z
if(x==null)x=""
w=this.f=new A.aJ(new A.bL(x,B.aG,B.aC),$.ac())}return w},
gRF(){var x,w=this.r
if(w===$){x=this.a.Q
if(x==null)x=""
w=this.r=new A.aJ(new A.bL(x,B.aG,B.aC),$.ac())}return w},
m(){var x=this,w=x.gzx(),v=w.a0$=$.ac()
w.X$=0
w=x.gRH(0)
w.a0$=v
w.X$=0
w=x.gRF()
w.a0$=v
w.X$=0
x.a8()},
kQ(d,e){return this.biw(d,e)},
biw(d,e){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p
var $async$kQ=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(s.w){x=1
break}s.p(new C.bWy(s))
u=4
x=7
return A.d(d.$0(),$async$kQ)
case 7:r=s.c
if(r==null){x=1
break}r.O(y.q).f.a3(A.c1(null,null,null,null,null,B.x,null,A.f(e,null,null,null,null,null,null,null),null,B.T,null,null,null,null,null,null,null,null,null,null))
r=s.c
r.toString
A.an(r,!1).an(!0)
u=2
x=6
break
case 4:u=3
p=t.pop()
if(s.c==null){x=1
break}s.p(new C.bWz(s))
s.c.O(y.q).f.a3(A.c1(null,null,null,null,null,B.x,null,A.f("N\xe3o foi poss\xedvel guardar. V\xea se as horas est\xe3o como 14:00.",null,null,null,null,null,null,null),null,B.T,null,null,null,null,null,null,null,null,null,null))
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
if(v.y)w.push(new E.OF("J\xe1 tem uma proposta","Ao guardar, "+v.d+" \xe9 avisado e pode enviar uma proposta nova. A atual deixa de valer.",q))
v=A.a2(22)
u=A.a([A.f(r.a.e,q,q,q,q,B.a2,q,q)],x)
t=r.a.f
if(t.length!==0)u.push(A.f(t,q,q,q,q,B.J,q,q))
v=A.x(q,new A.e9(B.d6,A.G(A.a([A.V(A.w(u,B.F,B.h,B.I),1),A.x(q,B.qY,B.p,q,q,H.uj,q,24,q,q,q,q,24)],x),B.t,B.h,B.j,0,q),q),B.p,q,q,new A.R(B.ah,q,q,v,q,q,B.z),q,q,q,B.cW,q,q,q)
w.push(A.w(A.a([A.f("PARA QUE EVENTO",q,q,q,q,B.aI,q,q),B.M,v],x),B.C,B.h,B.j))
v=r.gDt()
w.push(A.w(A.a([A.f("PESSOAS",q,q,q,q,B.aI,q,q),B.M,new E.a_u("",v,"",new C.bWI(r),q)],x),B.C,B.h,B.j))
v=$.d9b()
u=r.gRH(0).a.a
if(u.length===0)u=q
t=A.a(["Sem fim"],y.s)
B.e.n(t,v)
s=r.gRF().a.a
if(s.length===0)s="Sem fim"
w.push(new A.q8(A.a([new A.jz("COME\xc7A \xc0S",v,u,new C.bWJ(r),"14:00"),new A.jz("ACABA \xc0S",t,s,new C.bWK(r),q)],y.I),q))
s=r.gzx()
w.push(A.w(A.a([A.f("O QUE PROCURAS",q,q,q,q,B.aI,q,q),B.M,new E.up(s,"O que procuras",4,q,q)],x),B.C,B.h,B.j))
w.push(D.cdG)
x=r.w
v=x?q:new C.bWL(r,d)
return E.aX9(d,w,new E.HA("Cancelar pedido",v,"Guardar",x?q:new C.bWM(r),1,q),new E.HO("Editar pedido","Pedido de or\xe7amento, "+p,q))}}
C.P2.prototype={
R(){return new C.aI8(D.bAg)}}
C.aI8.prototype={
aXI(d){return B.cd[A.dW(d)-1]+" "+A.aw(d)+" "+B.b_[A.ak(d)-1]},
as4(d,e){return A.aA(d)===A.aA(e)&&A.ak(d)===A.ak(e)&&A.aw(d)===A.aw(e)},
ga2V(){var x=this.e
return x===$?this.e=this.a.r:x},
gU6(){var x=this.f
return x===$?this.f=this.a.x!=null:x},
gnO(){var x,w,v=this,u=v.r
if(u===$){x=v.a.x
x=x==null?"":B.l.a5(x,0)
w=$.ac()
v.r!==$&&A.b0()
u=v.r=new A.aJ(new A.bL(x,B.aG,B.aC),w)}return u},
gzx(){var x,w=this.w
if(w===$){x=this.a.w
if(x==null)x=""
w=this.w=new A.aJ(new A.bL(x,B.aG,B.aC),$.ac())}return w},
af(){this.ar()
this.Tr()},
Tr(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$Tr=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:j=A.a([],y.g)
v=3
o=$.Q().b
o===$&&A.b()
n=o.gbo().e.a
n=n==null?null:n.r
s=n==null?null:n.a
o=o.S("bookings").aj(0,"event_date")
n=s
x=6
return A.d(o.U("partner_id",n==null?"":n).dO("status",["awaiting_deposit","confirmed"]),$async$Tr)
case 6:r=e
for(o=J.ag(r);o.q();){q=o.gD(o)
n=J.i(q,"event_date")
p=A.cR(A.o(n==null?"":n))
if(p!=null)J.bc(j,p)}v=1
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
k=A.W(new A.a6(A.a([new A.T(A.bo(A.aA(l),A.ak(l),A.aw(l)-1),"Dia antes"),new A.T(A.bo(A.aA(l),A.ak(l),A.aw(l)+1),"Dia a seguir"),new A.T(A.bo(A.aA(l),A.ak(l),A.aw(l)+7),"Uma semana depois"),new A.T(A.bo(A.aA(l),A.ak(l),A.aw(l)+14),"Duas semanas depois")],y.r),new C.bW3(t,new A.aa(o,0,!1),j),n),n.i("z.E"))
if(!B.e.bR(k,new C.bW4(t)))B.e.ed(k,0,new A.T(t.a.r,"O dia que propuseste"))
if(t.c!=null)t.p(new C.bW5(t,k))
return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Tr,w)},
m(){var x=this.gnO(),w=$.ac()
x.a0$=w
x.X$=0
x=this.gzx()
x.a0$=w
x.X$=0
this.a8()},
kQ(d,e){return this.biv(d,e)},
biv(d,e){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p
var $async$kQ=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(s.x){x=1
break}s.p(new C.bW6(s))
u=4
x=7
return A.d(d.$0(),$async$kQ)
case 7:r=s.c
if(r==null){x=1
break}r.O(y.q).f.a3(A.c1(null,null,null,null,null,B.x,null,A.f(e,null,null,null,null,null,null,null),null,B.T,null,null,null,null,null,null,null,null,null,null))
r=s.c
r.toString
A.an(r,!1).an(!0)
u=2
x=6
break
case 4:u=3
p=t.pop()
if(s.c==null){x=1
break}s.p(new C.bW7(s))
s.c.O(y.q).f.a3(A.c1(null,null,null,null,null,B.x,null,A.f("N\xe3o foi poss\xedvel guardar. Tenta novamente.",null,null,null,null,null,null,null),null,B.T,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$kQ,w)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gnO(),f=B.f.B(g.a.a)
f=A.aQ(f," ","")
x=A.f5(A.aQ(f,",","."))
w=B.e.gI(i.a.d.split(" "))
f=i.a
v=f.e
u=A.a2(22)
t=y.p
u=A.x(h,A.G(A.a([A.V(A.w(A.a([F.abT,B.aB,A.f(i.aXI(f.f),h,h,h,h,B.a2,h,h)],t),B.F,B.h,B.j),1),A.x(h,F.abU,B.p,h,h,new A.R(B.eO,h,h,A.a2(999),h,h,B.z),h,h,h,B.dY,h,h,h)],t),B.t,B.h,B.j,0,h),B.p,h,h,new A.R(B.ah,h,h,u,h,h,B.z),h,h,h,B.j8,h,h,h)
f=A.a2(22)
s=A.a([],t)
for(r=0;q=i.d,p=q.length,r<p;++r){p=r===p-1?h:B.he
q=q[r]
o=q.a
q=A.w(A.a([A.f(B.cd[A.dW(o)-1]+" "+A.aw(o)+" "+B.b_[A.ak(o)-1],h,h,h,h,B.a2,h,h),A.f(q.b,h,h,h,h,B.J,h,h)],t),B.F,B.h,B.I)
o=i.d[r].a
n=i.e
if(n===$){n=i.e=i.a.r
m=n}else m=n
l=A.aA(o)===A.aA(n)&&A.ak(o)===A.ak(n)&&A.aw(o)===A.aw(n)?B.R:B.av
if(A.aA(o)===A.aA(m)&&A.ak(o)===A.ak(m)&&A.aw(o)===A.aw(m))k=h
else{j=new A.be(K.kM,1.5,B.ai,-1)
k=new A.dN(j,j,j,j)}o=A.aA(o)===A.aA(m)&&A.ak(o)===A.ak(m)&&A.aw(o)===A.aw(m)?B.qY:h
s.push(A.d_(B.bv,A.x(h,A.G(A.a([new A.bt(1,B.ak,q,h),A.x(h,o,B.p,h,h,new A.R(l,h,k,h,h,h,B.ar),h,24,h,h,h,h,24)],t),B.t,B.h,B.j,0,h),B.p,h,B.d6,new A.R(h,h,p,h,h,h,B.z),h,h,h,h,h,h,h),B.a1,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.bWd(i,r),h,h,h,h,h,h,!1,B.aX))}f=A.x(h,A.w(s,B.t,B.h,B.j),B.p,h,h,new A.R(B.ah,h,h,f,h,h,B.z),h,h,h,B.cW,h,h,h)
f=A.w(A.a([A.f("DIAS LIVRES NA TUA AGENDA",h,h,h,h,B.aI,h,h),B.M,f],t),B.C,B.h,B.j)
s=i.a.y
s=A.a([s==null?"Mesmo pre\xe7o":"Mesmo pre\xe7o, "+A.aD(s,!1),"Outro pre\xe7o"],y.s)
q=i.gU6()?1:0
q=A.a([new E.PY(s,q,new C.bWe(i),h)],t)
if(i.gU6()){s=A.a2(26)
p=A.aX(B.y,1.5)
B.e.n(q,A.a([B.M,A.x(h,A.G(A.a([F.abC,B.af,A.V(A.cx(h,B.a7,!1,h,!0,B.x,h,A.cB(),g,h,h,h,h,h,2,F.Qm,B.a1,!0,h,!0,h,!1,h,B.aF,h,h,h,h,B.h8,h,h,h,1,h,h,!1,"\u2022",h,new C.bWf(i),h,h,h,!1,h,h,!1,h,!0,h,B.aq,h,h,h,h,h,h,h,h,h,h,h,B.bT,!0,B.az,h,B.b8,h,h,h,h),1),F.abN],t),B.t,B.h,B.j,0,h),B.p,h,h,new A.R(B.u,h,p,s,h,h,B.z),h,52,h,B.fy,h,h,h)],t))}g=A.w(q,B.C,B.h,B.j)
g=A.w(A.a([A.f("PRE\xc7O",h,h,h,h,B.aI,h,h),B.M,g],t),B.C,B.h,B.j)
s=i.gzx()
t=A.a([new E.OF("Enviado, por responder","Enquanto "+w+" n\xe3o responder, podes mudar o dia ou cancelar.",h),u,f,g,A.w(A.a([A.f("MENSAGEM PARA "+w.toUpperCase(),h,h,h,h,B.aI,h,h),B.M,new E.up(s,h,2,h,h)],t),B.C,B.h,B.j),A.f("Se "+w+" aceitar, o dia do pedido muda para este. O dia do evento n\xe3o muda sozinho.",h,h,h,h,B.bV,h,h)],t)
g=i.x
f=g?h:new C.bWg(i)
if(!g)if(i.gU6())g=x==null||x<=0
else g=!1
else g=!0
return E.aX9(d,t,new E.HA("Cancelar",f,"Guardar",g?h:new C.bWh(i,x),1,h),new E.HO("Editar outro dia",v,h))}}
C.bAE.prototype={}
C.a98.prototype={
R(){return new C.aQ4()}}
C.aQ4.prototype={
af(){this.ar()
this.A9()},
A9(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p
var $async$A9=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r=$.Q().b
r===$&&A.b()
x=6
return A.d(r.S("quote_requests").aj(0,"id, status, people, message, event_date, location, cancelled_at, package_snapshot, start_time, end_time, created_at").U("wedding_id",t.a.c).U("partner_id",t.a.d).cJ(0,"created_at",!1).ha(1).cg(),$async$A9)
case 6:s=e
if(t.c!=null)t.p(new C.cy3(t,s))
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
return A.m($async$A9,w)},
Ac(d,e,f){return this.bis(d,e,f)},
bis(d,e,f){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$Ac=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.p(new C.cy4(r))
u=4
q=$.Q().b
q===$&&A.b()
x=7
return A.d(q.aG(d,e,y.z),$async$Ac)
case 7:x=8
return A.d(r.A9(),$async$Ac)
case 8:q=r.c
if(q!=null)q.O(y.q).f.a3(A.c1(null,null,null,null,null,B.x,null,A.f(f,null,null,null,null,null,null,null),null,B.T,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 4:u=3
o=t.pop()
q=r.c
if(q!=null)q.O(y.q).f.a3(D.a9L)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.cy5(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Ac,w)},
b8w(d){var x=J.a7(d),w=x.h(d,"event_date"),v=A.cR(A.o(w==null?"":w))
if(v!=null)return B.cd[A.dW(v)-1]+" "+A.aw(v)+" "+B.b_[A.ak(v)-1]
x=A.y(x.h(d,"location"))
x=x==null?null:B.f.B(x)
return x==null?"":x},
V0(d){var x,w="location",v=J.a7(d),u=v.h(d,"event_date"),t=A.cR(A.o(u==null?"":u))
u=A.a([],y.s)
if(t!=null)u.push(B.cd[A.dW(t)-1]+" "+A.aw(t)+" "+B.b_[A.ak(t)-1])
x=A.y(v.h(d,w))
x=x==null?null:B.f.B(x).length!==0
if(x===!0)u.push(B.f.B(A.a_(v.h(d,w))))
return B.e.Y(u,", ")},
t(b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8="package_snapshot",a9="Pedido de or\xe7amento",b0=a6.d
if(b0==null)return B.lu
x=J.a7(b0)
w=A.a_(x.h(b0,"id"))
v=x.h(b0,"cancelled_at")==null
u=y.f
t=u.b(x.h(b0,a8))?u.a(x.h(b0,a8)):a7
u=t==null
s=!u
r=x.h(b0,"created_at")
q=A.cR(A.o(r==null?"":r))
p=A.y(x.h(b0,"status"))
if(p==null)p="pending"
if(s)r=(p==="pending"||p==="viewed")&&q!=null&&new A.aa(Date.now(),0,!1).fW(q.cZ().dj(1728e8))
else r=!1
o=r?"expired":p
if(v)n=o==="pending"||o==="viewed"||o==="proposal_sent"
else n=!1
if(v)m=o==="pending"||o==="viewed"
else m=!1
r=A.ay(x.h(b0,"people"))
l=r==null?a7:B.l.G(r)
r=A.y(x.h(b0,"message"))
k=r==null?a7:B.f.B(r)
r=A.y(u?a7:J.i(t,"name"))
j=r==null?a7:B.f.B(r)
if(j==null)j=""
u=A.y(x.h(b0,"start_time"))
i=u==null?a7:B.f.B(u)
x=A.y(x.h(b0,"end_time"))
h=x==null?a7:B.f.B(x)
if(i==null||i.length===0)g=a7
else g=h==null||h.length===0?i:i+" \u2013 "+h
f=j.length===0?a9:"Pacote "+j
if(!v)e=D.a7j
else{switch(o){case"proposal_sent":x=a6.a.e?D.bS4:D.bS_
break
case"accepted":x=D.bSj
break
case"expired":x=new A.T(s?"Sem resposta em 48 h":"Expirado",D.em)
break
case"declined":x=new A.T(a6.a.e?"Recusado":"Recusado pelo parceiro",D.em)
break
default:if(a6.a.e)x=D.Hy
else{x=s?"\xc0 espera do parceiro, at\xe9 48 h":"Enviado, \xe0 espera da resposta"
x=new A.T(x,s?D.kH:D.em)}break}e=x}d=e.a
a0=a7
a1=e.b
a0=a1
a2=d
a3=A.a([],y.l)
x=!a6.e
if(x&&a6.a.e&&m){a3.push(new C.im("Recusar",new C.cy7(a6,w),!1))
if(s)a3.push(new C.im("Aceitar",new C.cy8(a6,w),!0))
else a3.push(new C.im("Enviar proposta",new C.cy9(a6,b1,w,b0,f,g,l,k),!0))}else if(x&&!a6.a.e&&n){if(s)a3.push(new C.im("Cancelar pedido",new C.cya(a6,w),!1))
a3.push(new C.im("Editar pedido",new C.cyb(a6,b1,w,b0,l,k,o,i,h),!1))}x=s?B.Ep:B.oq
v=a6.a.y
u=s?"Pedido de reserva":a9
r=a6.V0(b0).length===0?a7:a6.V0(b0)
a4=A.a([],y.L)
if(l!=null)a4.push(new A.T("Pessoas",A.o(l)))
if(g!=null)a4.push(new A.T("Hora",g))
if(o==="expired"&&s)a5=a6.a.e?"N\xe3o respondeste em 48 h e o pedido ficou sem efeito.":"O parceiro n\xe3o respondeu em 48 h e o pedido ficou sem efeito. Se pagaste ao pedir, o valor \xe9 libertado no cart\xe3o."
else if(k==null||k.length===0)a5=s&&m&&!a6.a.e?"Se n\xe3o aceitar em 48 h, o pedido fica sem efeito e o sinal \xe9 libertado.":a7
else a5="\xab"+k+"\xbb"
return C.mg(a3,a7,v,u,x,a7,a5,a7,a4,a2,r,f,a0)}}
C.blT.prototype={
$3$1(d,e,f,g){return N.dex(d,null,!1,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
var z=a.updateTypes(["E<~>()","P4(K)","P2(K)"])
C.cQ1.prototype={
$2(d,e){return J.md(this.a,new C.cQ2(d,e))},
$S:459}
C.cQ2.prototype={
$1(d){var x=J.a7(d)
return J.p(x.h(d,"type"),this.a)&&J.p(x.h(d,"status"),this.b)},
$S:61}
C.bM6.prototype={
$0(){var x,w=this.b
w.w=this.c
x=this.a
w.x=x.c
w.y=x.b
w.z=x.a},
$S:0}
C.bM7.prototype={
$1(d){return d.a===this.a.a.d},
$S:95}
C.bM8.prototype={
$1(d){return d.length!==0},
$S:6}
C.bM9.prototype={
$0(){var x=this,w=x.b
if(w.length===0)w=x.c
return A.Rd(x.a,x.d,w,null,null)},
$S:0}
C.bMa.prototype={
$0(){var x=null,w=this.a.O(y.q).f,v=this.b
w.a3(A.c1(x,x,x,x,x,B.x,x,A.f(v==null?"Podes pagar mais tarde nas Reservas.":"Podes pagar at\xe9 "+A.aw(v)+" "+B.b_[A.ak(v)-1]+", nas Reservas.",x,x,x,x,x,x,x),x,B.T,x,x,x,x,x,x,x,x,x,x))},
$S:0}
C.bMb.prototype={
$0(){var x=this,w=null,v=x.a.x
v.toString
v=A.a_(J.i(v,"id"))
A.ad(x.b).ag("/pay",new A.oB(v,x.c,"final_payment",x.d,w,w,w,!1,w,w,w,w,w,w,w),y.X)},
$S:0}
C.bMc.prototype={
$0(){return A.ad(this.a).ag("/partner-requests",null,y.X)},
$S:0}
C.bPz.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bPx.prototype={
$0(){return this.a.e=!0},
$S:0}
C.bPy.prototype={
$0(){return this.a.e=!1},
$S:0}
C.bPA.prototype={
$0(){return this.a.zi("cancel_booking_change",A.S(["p_id",this.b],y.N,y.z),"Cancelado.")},
$S:0}
C.bPB.prototype={
$0(){return this.a.rA(this.b)},
$S:0}
C.bPC.prototype={
$0(){return this.a.zi("respond_booking_change",A.S(["p_id",this.b,"p_accept",!1],y.N,y.z),"Recusaste.")},
$S:0}
C.bPD.prototype={
$0(){return this.a.zi("respond_booking_change",A.S(["p_id",this.b,"p_accept",!0],y.N,y.z),"Aceite.")},
$S:0}
C.cLi.prototype={
$0(){return this.a.$1(J.i(this.b,this.c))},
$S:0}
C.cLj.prototype={
$0(){return this.a},
$S:229}
C.cLk.prototype={
$1(d){var x=J.a7(d)
if(x.h(d,"cancelled_at")==null)x=J.p(x.h(d,"status"),"pending")||J.p(x.h(d,"status"),"viewed")
else x=!1
return x},
$S:41}
C.b2r.prototype={
$2(d,e){var x=null
return A.x(x,A.G(A.a([A.V(A.f(d,x,x,x,x,B.J,x,x),1),A.f(e,x,x,x,x,B.bz,x,x)],y.p),B.t,B.h,B.j,0,x),B.p,x,x,O.pZ,x,x,x,B.ez,x,x,x)},
$S:131}
C.cZZ.prototype={
$1(d){var x=this
return new C.P4(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,null)},
$S:z+1}
C.bWy.prototype={
$0(){return this.a.w=!0},
$S:0}
C.bWz.prototype={
$0(){return this.a.w=!1},
$S:0}
C.bWI.prototype={
$1(d){var x=this.a
return x.p(new C.bWH(x,d))},
$S:11}
C.bWH.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bWJ.prototype={
$1(d){var x=this.a
return x.p(new C.bWG(x,d))},
$S:3}
C.bWG.prototype={
$0(){var x=this.b
this.a.gRH(0).sbx(0,x)
return x},
$S:0}
C.bWK.prototype={
$1(d){var x=this.a
return x.p(new C.bWF(x,d))},
$S:3}
C.bWF.prototype={
$0(){var x=this.a.gRF(),w=this.b
if(w==="Sem fim")w=""
x.sbx(0,w)
return w},
$S:0}
C.bWL.prototype={
$0(){var x=0,w=A.n(y.H),v,u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.d(A.hh(!0,new C.bWD(t),u.b,y.y),$async$$0)
case 3:if(e!==!0||t.c==null){x=1
break}x=4
return A.d(t.kQ(new C.bWE(t),"Pedido cancelado."),$async$$0)
case 4:case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
C.bWD.prototype={
$1(d){var x=null
return new A.f3(D.chu,A.f(this.a.a.d+" \xe9 avisado. Se havia sinal cativo, \xe9 libertado.",x,x,x,x,x,x,x),A.a([new A.ap(A.cW(B.zV,x,x,new C.bWA(d),x,x),x),new A.ap(A.bH(D.cgx,new C.bWB(d),x),x)],y.p),x)},
$S:19}
C.bWA.prototype={
$0(){return A.an(this.a,!1).an(!1)},
$S:0}
C.bWB.prototype={
$0(){return A.an(this.a,!1).an(!0)},
$S:0}
C.bWE.prototype={
$0(){var x=$.Q().b
x===$&&A.b()
return x.aG("cancel_quote_request",A.S(["p_id",this.a.a.c],y.N,y.z),y.H)},
$S:132}
C.bWM.prototype={
$0(){var x=this.a
return x.kQ(new C.bWC(x),"Pedido atualizado.")},
$S:0}
C.bWC.prototype={
$0(){var x,w,v,u,t,s=$.Q().b
s===$&&A.b()
x=this.a
w=x.a.c
v=x.gDt()
u=B.f.B(x.gzx().a.a)
if(u.length===0)u=null
t=B.f.B(x.gRH(0).a.a)
if(t.length===0)t=null
x=B.f.B(x.gRF().a.a)
return s.aG("update_quote_request",A.S(["p_id",w,"p_people",v,"p_message",u,"p_start",t,"p_end",x.length===0?null:x],y.N,y.z),y.H)},
$S:132}
C.cZT.prototype={
$1(d){var x=this
return new C.P2(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,null)},
$S:z+2}
C.bW3.prototype={
$1(d){return d.a.fW(this.b)&&!B.e.bR(this.c,new C.bW2(this.a,d))},
$S:281}
C.bW2.prototype={
$1(d){return this.a.as4(d,this.b.a)},
$S:90}
C.bW4.prototype={
$1(d){var x=this.a
return x.as4(d.a,x.a.r)},
$S:281}
C.bW5.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bW6.prototype={
$0(){return this.a.x=!0},
$S:0}
C.bW7.prototype={
$0(){return this.a.x=!1},
$S:0}
C.bWd.prototype={
$0(){var x=this.a
return x.p(new C.bWc(x,this.b))},
$S:0}
C.bWc.prototype={
$0(){var x=this.a
return x.e=x.d[this.b].a},
$S:0}
C.bWe.prototype={
$1(d){var x=this.a
return x.p(new C.bWb(x,d))},
$S:11}
C.bWb.prototype={
$0(){return this.a.f=this.b===1},
$S:0}
C.bWf.prototype={
$1(d){return this.a.p(new C.bWa())},
$S:3}
C.bWa.prototype={
$0(){},
$S:0}
C.bWg.prototype={
$0(){var x=this.a
return x.kQ(new C.bW9(x),"Cancelado.")},
$S:0}
C.bW9.prototype={
$0(){var x=$.Q().b
x===$&&A.b()
return x.aG("cancel_booking_change",A.S(["p_id",this.a.a.c],y.N,y.z),y.H)},
$S:132}
C.bWh.prototype={
$0(){var x=this.a
return x.kQ(new C.bW8(x,this.b),"Outro dia atualizado.")},
$S:0}
C.bW8.prototype={
$0(){var x,w,v,u,t,s,r=$.Q().b
r===$&&A.b()
x=this.a
w=x.a.c
v=x.ga2V()
u=B.f.aP(B.k.k(A.ak(x.ga2V())),2,"0")
t=B.f.aP(B.k.k(A.aw(x.ga2V())),2,"0")
s=B.f.B(x.gzx().a.a)
if(s.length===0)s=null
x=x.gU6()?this.b:0
return r.aG("update_booking_change",A.S(["p_id",w,"p_to",""+A.aA(v)+"-"+u+"-"+t,"p_message",s,"p_price",x],y.N,y.z),y.H)},
$S:132}
C.cy3.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cy4.prototype={
$0(){return this.a.e=!0},
$S:0}
C.cy5.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cy7.prototype={
$0(){return this.a.Ac("decline_quote_request",A.S(["p_quote_request_id",this.b],y.N,y.z),"Pedido recusado.")},
$S:0}
C.cy8.prototype={
$0(){return this.a.Ac("accept_package_request",A.S(["p_quote_request_id",this.b],y.N,y.z),"Pedido aceite.")},
$S:0}
C.cy9.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:r=v.a
q=r.a
p=q.c
q=q.f
u=v.d
t=r.b8w(u)
u=A.a([r.V0(u)],y.s)
s=v.f
if(s!=null)u.push(s)
s=v.r
if(s!=null)u.push(A.o(s)+" pessoas")
x=4
return A.d(E.a0z(v.b,q,p,t,null,v.c,new A.a6(u,new C.cy6(),y.U).Y(0,", "),v.w,v.e),$async$$0)
case 4:x=e?2:3
break
case 2:x=5
return A.d(r.A9(),$async$$0)
case 5:case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
C.cy6.prototype={
$1(d){return d.length!==0},
$S:6}
C.cya.prototype={
$0(){return this.a.Ac("cancel_quote_request",A.S(["p_id",this.b],y.N,y.z),"Pedido cancelado.")},
$S:0}
C.cyb.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=v.a
s=t.a
r=s.f
q=s.r
if(q==null)q="Evento"
s=s.w
if(s==null)s=t.V0(v.d)
u=v.e
if(u==null){t.a.toString
u=null}if(u==null)u=1
t.a.toString
x=4
return A.d(C.cZY(v.b,v.x,s,null,q,v.r==="proposal_sent",v.f,r,u,v.c,v.w),$async$$0)
case 4:x=e?2:3
break
case 2:x=5
return A.d(t.A9(),$async$$0)
case 5:case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1};(function installTearOffs(){var x=a._instance_0u
x(C.acY.prototype,"ga5H","TX",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.P,[C.kr,C.jG,C.kI,C.im,C.bAE,C.blT])
x(A.cC,[C.cQ1,C.b2r])
x(A.bA,[C.cQ2,C.bM7,C.bM8,C.cLk,C.cZZ,C.bWI,C.bWJ,C.bWK,C.bWD,C.cZT,C.bW3,C.bW2,C.bW4,C.bWe,C.bWf,C.cy6])
w(C.a1D,A.dH)
w(C.acY,A.dB)
x(A.bQ,[C.bM6,C.bM9,C.bMa,C.bMb,C.bMc,C.bPz,C.bPx,C.bPy,C.bPA,C.bPB,C.bPC,C.bPD,C.cLi,C.cLj,C.bWy,C.bWz,C.bWH,C.bWG,C.bWF,C.bWL,C.bWA,C.bWB,C.bWE,C.bWM,C.bWC,C.bW5,C.bW6,C.bW7,C.bWd,C.bWc,C.bWb,C.bWa,C.bWg,C.bW9,C.bWh,C.bW8,C.cy3,C.cy4,C.cy5,C.cy7,C.cy8,C.cy9,C.cya,C.cyb])
x(A.I,[C.Sc,C.P4,C.P2,C.a98])
x(A.Z,[C.aG1,C.aI9,C.aI8,C.aQ4])
w(C.apV,A.F)
w(C.Ja,A.fs)})()
A.bD(b.typeUniverse,JSON.parse('{"a1D":{"I":[],"e":[],"h":[]},"acY":{"Z":["a1D"]},"Sc":{"I":[],"e":[],"h":[]},"aG1":{"Z":["Sc"]},"apV":{"F":[],"e":[],"h":[]},"P4":{"I":[],"e":[],"h":[]},"P2":{"I":[],"e":[],"h":[]},"aI9":{"Z":["P4"]},"aI8":{"Z":["P2"]},"a98":{"I":[],"e":[],"h":[]},"aQ4":{"Z":["a98"]}}'))
var y=(function rtii(){var x=A.D
return{M:x("E<t<hX>>"),l:x("r<im>"),g:x("r<aa>"),r:x("r<+(aa,c)>"),L:x("r<+(c,c)>"),s:x("r<c>"),I:x("r<jz>"),p:x("r<e>"),R:x("r<kI>"),P:x("a5<c,@>"),f:x("a5<@,@>"),w:x("dJ"),S:x("fh<@>"),o:x("+booked,bookingIds,pending,rows(U,t<c>,u,t<kI>)"),N:x("c"),_:x("a6<+(aa,c)>"),U:x("a6<c>"),q:x("di"),y:x("B"),z:x("@"),O:x("t<@>?"),X:x("P?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Lx=new C.blT()
D.kH=new C.Ja(0,"pending")
D.aks=new C.Ja(1,"urgent")
D.kI=new C.Ja(2,"done")
D.kJ=new C.Ja(3,"doneLine")
D.em=new C.Ja(4,"neutral")
D.bAs=x([],A.D("r<jG>"))
D.M1=new C.kr(!1,D.bAs)
D.auX=new A.Y(4,3,4,8)
D.aEk=new A.aY(B.hw,20,B.u,null,null,null)
D.aEA=new A.aY(B.cv,14,B.Z,null,null,null)
D.aDd=new A.b5(57489,"HeroiconsSolid",null,!1)
D.aFe=new A.aY(D.aDd,16,B.R,null,null,null)
D.aFk=new A.aY(B.hw,12,B.ca,null,null,null)
D.l7=x([],y.l)
D.bAE=x([],y.R)
D.bAg=x([],y.r)
D.bS_=new A.T("Proposta recebida",D.kI)
D.bS4=new A.T("Proposta enviada",D.em)
D.bSj=new A.T("Aceite",D.kI)
D.bSk=new A.T("Aceite",D.kJ)
D.a7j=new A.T("Cancelado",D.em)
D.Hy=new A.T("Por responder",D.kH)
D.bT4=new A.T("Recusado",D.em)
D.bVs=new A.CP([null,B.dS,B.dU,B.dU,null])
D.bVt=new A.CP([B.R,B.dS,B.dU,B.dU,null])
D.bVu=new A.CP([null,B.eO,B.ca,B.Z,null])
D.chA=new A.C("Ainda n\xe3o h\xe1 uma reserva aceite nesta conversa.",null,null,null,null,null,null,null,null,null)
D.a9G=new A.bJ(D.chA,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.caS=new A.C("N\xe3o foi poss\xedvel concluir. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.a9L=new A.bJ(D.caS,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.cjN=new A.C("N\xe3o foi poss\xedvel enviar o anexo. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.a9M=new A.bJ(D.cjN,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c4P=new A.O(!0,B.Z,null,null,null,null,12,B.b7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cdG=new A.C("O dia e o local v\xeam do evento: mudam-se nas Defini\xe7\xf5es do evento.",null,B.bV,null,null,null,null,null,null,null)
D.cgx=new A.C("Cancelar pedido",null,null,null,null,null,null,null,null,null)
D.chu=new A.C("Cancelar o pedido?",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["/vqrGeGY6xVYAgdqd2Xu0QAqt1c="]=a.current})($__dart_deferred_initializers__);