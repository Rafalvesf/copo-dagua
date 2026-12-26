((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,H,I,K,L,M,E,F,N,G,C={ks:function ks(d,e){this.a=d
this.b=e},
QY(d){var x=0,w=A.n(y.T),v,u,t,s,r,q,p,o,n
var $async$QY=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=3
return A.d(A.anp(null,d),$async$QY)
case 3:u=$.Q().b
u===$&&A.b()
x=4
return A.d(u.S("bookings").ak(0,"status, total_amount, deposit_amount, payments(type, status)").U("proposal_id",d).cJ(0,"created_at",!1).ha(1).cg(),$async$QY)
case 4:t=f
if(t==null){v=null
x=1
break}u=J.a7(t)
s=A.y(u.h(t,"status"))
if(s==null)s=""
if(B.f.b0(s,"cancelled")||s==="expired"){v="cancelled"
x=1
break}r=y.O.a(u.h(t,"payments"))
q=new C.cPN(r==null?B.aj:r)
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
cPN:function cPN(d){this.a=d},
cPO:function cPO(d,e){this.a=d
this.b=e},
b2m(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){return new C.jH(l,j,k,s,r,o,q,p,n,m,i,g,h,f,e,d)},
jH:function jH(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){var _=this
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
dab(d,e,f,g,h){return new C.a1F(d,f,h,g,e,null)},
d6_(d){return B.cd[A.dT(d)-1]+" "+A.aw(d)+" "+B.aX[A.aj(d)-1]},
a1F:function a1F(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.a=i},
acZ:function acZ(){var _=this
_.z=_.y=_.x=_.w=null
_.d=$
_.c=_.a=null},
bM3:function bM3(d,e,f){this.a=d
this.b=e
this.c=f},
bM4:function bM4(d){this.a=d},
bM5:function bM5(){},
bM6:function bM6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bM7:function bM7(d,e){this.a=d
this.b=e},
bM8:function bM8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bM9:function bM9(d){this.a=d},
dkE(d,e){var x
if(e==null)return""
if(d==="date"){x=A.cP(e)
if(x!=null)return B.cd[A.dT(x)-1]+" "+A.aw(x)+" "+B.aX[A.aj(x)-1]}if(d==="people")return e+" pessoas"
return e},
Sc:function Sc(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aG4:function aG4(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
bPw:function bPw(d,e){this.a=d
this.b=e},
bPu:function bPu(d){this.a=d},
bPv:function bPv(d){this.a=d},
bPx:function bPx(d,e){this.a=d
this.b=e},
bPy:function bPy(d,e){this.a=d
this.b=e},
bPz:function bPz(d,e){this.a=d
this.b=e},
bPA:function bPA(d,e){this.a=d
this.b=e},
dl_(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.a2(22),k=y.p,j=A.a([],k)
for(x=J.a7(d),w=0;w<x.gA(d);++w){v=w===x.gA(d)-1?m:B.hb
u=new A.b3(12,12)
u=A.x(m,D.aEh,B.p,m,m,new A.R(B.c9,m,m,new A.cq(u,u,u,u),m,m,B.z),m,44,m,m,m,m,44)
t=A.a([A.f(x.h(d,w).a,m,m,m,m,B.a0,m,m)],k)
if(x.h(d,w).b.length!==0)t.push(A.f(x.h(d,w).b,m,m,m,m,B.J,m,m))
t=A.w(t,B.G,B.h,B.j)
s=x.h(d,w)
r=new A.b3(999,999)
if(x.h(d,w).f==null)q=m
else{q=x.h(d,w).f
q.toString
p=new A.be(q,1.5,B.ai,-1)
q=new A.dN(p,p,p,p)}o=x.h(d,w)
n=x.h(d,w)
j.push(A.d_(B.bv,A.x(m,A.F(A.a([u,B.a7,new A.bs(1,B.ak,t,m),B.a9,A.x(m,A.f(o.c,m,m,m,m,new A.P(!0,n.e,m,m,m,m,12,B.D,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m),B.p,m,m,new A.R(s.d,m,q,new A.cq(r,r,r,r),m,m,B.z),m,m,m,B.iw,m,m,m),B.b9,B.hz],k),B.t,B.h,B.j,0,m),B.p,m,B.iX,new A.R(m,m,v,m,m,m,B.z),m,m,m,B.ey,m,m,m),B.a2,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new C.cL6(e,d,w),m,m,m,m,m,m,!1,B.b_))}return A.x(m,A.w(j,B.t,B.h,B.j),B.p,m,m,new A.R(B.ah,m,m,l,m,m,B.z),m,m,m,B.cX,m,m,m)},
dP5(d,e,f){var x,w=null,v="Cancelado",u=B.f.cY(d,", "),t=u<0,s=t?d:B.f.ac(d,0,u),r=t?"":B.f.bC(d,u+2)
if(e!=null){t=A.y(J.i(e,"status"))
switch(t==null?"":t){case"confirmed":t=new C.kI(s,r,"Reservado",B.dR,B.dT,w,"")
break
case"completed":t=new C.kI(s,r,"Conclu\xeddo",B.eO,B.c9,w,"")
break
case"awaiting_deposit":t=new C.kI(s,r,"Aceite",B.u,B.y,B.dS,"")
break
default:t=new C.kI(s,r,v,B.eO,B.c9,w,"")
break}return t}t=f==null
x=A.y(t?w:J.i(f,"status"))
if(x==null)x=""
if((t?w:J.i(f,"cancelled_at"))!=null)return new C.kI(s,r,v,B.eO,B.c9,w,"")
A:{if("proposal_sent"===x){t=new C.kI(s,r,"Proposta",B.u,B.y,B.dS,"")
break A}if("pending"===x||"viewed"===x){t=new C.kI(s,r,"Pedido",B.u,B.y,B.dS,"")
break A}if("accepted"===x){t=new C.kI(s,r,"Aceite",B.dR,B.dT,w,"")
break A}t=new C.kI(s,r,"Sem resposta",B.eO,B.c9,w,"")
break A}return t},
amz(d,e,f){return C.dP6(d,e,f)},
dP6(a4,a5,a6){var x=0,w=A.n(y.o),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$amz=A.j(function(a7,a8){if(a7===1){t.push(a8)
x=u}for(;;)switch(x){case 0:if(a6.length===0){v=new A.aio([0,B.a6,0,D.bAC])
x=1
break}s=B.aj
r=B.aj
u=4
q=$.Q().b
q===$&&A.b()
x=7
return A.d(q.S("bookings").ak(0,"id, wedding_id, status, total_amount").U("partner_id",a5).dT("wedding_id",a6),$async$amz)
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
return A.d(q.S("quote_requests").ak(0,"id, wedding_id, status, cancelled_at, created_at").U("partner_id",a5).dT("wedding_id",a6).cJ(0,"created_at",!1),$async$amz)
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
for(m=J.bg(s,o),l=A.v(m),m=new A.ac(m,m.gA(m),l.i("ac<X.E>")),l=l.i("X.E");m.q();){k=m.d
if(k==null)k=l.a(k)
j=J.a7(k)
i=A.a_(j.h(k,"wedding_id"))
h=A.y(j.h(k,"status"))
if(h==null)h=""
if(!n.aw(0,i)||h==="confirmed"||h==="completed")n.j(0,i,k)}g=A.H(q,o)
for(o=J.bg(r,o),m=A.v(o),o=new A.ac(o,o.gA(o),m.i("ac<X.E>")),m=m.i("X.E");o.q();){l=o.d
if(l==null)l=m.a(l)
g.bO(0,A.a_(J.i(l,"wedding_id")),new C.cL7(l))}o=n.$ti
q=A.eE(new A.bt(n,o.i("bt<1>")),q)
m=g.$ti
q.m(0,new A.bt(g,m.i("bt<1>")))
f=A.W(q,A.v(q).c)
q=A.a([],y.R)
for(l=f.length,e=0;e<f.length;f.length===l||(0,A.J)(f),++e){i=f[e]
k=a4.h(0,i)
if(k==null)k="Evento"
k=C.dP5(k,n.h(0,i),g.h(0,i))
q.push(new C.kI(k.a,k.b,k.c,k.d,k.e,k.f,i))}for(o=o.i("c7<2>"),l=new A.c7(n,n.r,n.e,o),k=y.s,d=0;l.q();){j=l.d
a0=J.a7(j)
if(B.e.v(A.a(["confirmed","completed","awaiting_deposit"],k),a0.h(j,"status"))){j=A.ay(a0.h(j,"total_amount"))
d+=j==null?0:j}}m=m.i("cl<2>")
a1=new A.a6(new A.cl(g,m),new C.cL8(),m.i("a6<z.E>")).gA(0)
k=A.a([],k)
for(o=new A.c7(n,n.r,n.e,o);o.q();)k.push(A.a_(J.i(o.d,"id")))
v=new A.aio([d,k,a1,q])
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$amz,w)},
kI:function kI(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cL6:function cL6(d,e,f){this.a=d
this.b=e
this.c=f},
cL7:function cL7(d){this.a=d},
cL8:function cL8(){},
dNw(d){var x,w,v=new A.aa(Date.now(),0,!1),u=B.k.aO(A.bo(A.aA(v),A.aj(v),A.aw(v)).ce(A.bo(A.aA(d),A.aj(d),A.aw(d))).a,864e8)
if(u===0)return"Hoje"
if(u===1)return"Ontem"
x=B.aX[A.aj(d)-1]
w=A.aA(d)===A.aA(v)?"":" "+A.aA(d)
return""+A.aw(d)+" "+x+w},
dmy(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=y.p,k=A.a([],l)
for(x=g!=null,w=0;w<f.length;++w){v=f[w]
u=v.r
t=u.cX()
s=w===0
r=s?m:f[w-1].r.cX()
if(r==null||A.aA(r)!==A.aA(t)||A.aj(r)!==A.aj(t)||A.aw(r)!==A.aw(t)){s=s?0:8
q=new A.b3(999,999)
k.push(new A.N(new A.Y(0,s,0,12),new A.eq(B.H,m,m,A.x(m,A.f(C.dNw(t),m,m,m,m,B.zS,m,m),B.p,m,m,new A.R(B.eO,m,m,new A.cq(q,q,q,q),m,m,B.z),m,m,m,M.O8,m,m,m),m),m))}p=e.$1(v)
s=p?B.ee:B.ba
k.push(new A.d8(s,m,m,d.$2(v,p),m))
o=!1
if(p){if(x){s=g.a
q=u.a
if(s>=q)u=s===q&&g.b<u.b
else u=!0
u=!u}else u=o
o=u}u=p?B.ee:B.ba
s=B.f.aP(B.k.k(A.hb(t)),2,"0")
q=B.f.aP(B.k.k(A.fZ(t)),2,"0")
s=A.a([A.f(s+":"+q,m,m,m,m,D.c4L,m,m)],l)
if(p){q=o?"Vista":"Enviada"
n=o?D.aFb:D.aEx
B.e.m(s,A.a([B.d9,new A.kc(new A.oQ(m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,q,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.ab,m,m,m,m),!1,!1,m,!1,!1,n,m)],l))}k.push(new A.N(D.auU,new A.d8(u,m,m,A.F(s,B.t,B.h,B.I,0,m),m),m))}return k},
mg(d,e,f,g,h,i,j,k,l,m,n,o,p){return new C.apY(g,o,n,k,e,d,f,h,l,j,m,p,null)},
im:function im(d,e,f){this.a=d
this.b=e
this.c=f},
apY:function apY(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
b2n:function b2n(){},
J8:function J8(d,e){this.a=d
this.b=e},
cZM(d,e,f,g,h,i,j,k,l,m,n){var x=0,w=A.n(y.y),v
var $async$cZM=A.j(function(o,p){if(o===1)return A.k(p,w)
for(;;)switch(x){case 0:x=3
return A.d(A.bM(null,new C.cZN(m,k,h,f,l,g,j,i,n,e),!1,d,!0,!0,null,y.y),$async$cZM)
case 3:v=p===!0
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cZM,w)},
cZG(d,e,f,g,h,i,j,k,l){var x=0,w=A.n(y.y),v
var $async$cZG=A.j(function(m,n){if(m===1)return A.k(n,w)
for(;;)switch(x){case 0:x=3
return A.d(A.bM(null,new C.cZH(e,j,k,g,l,h,i,f),!1,d,!0,!0,null,y.y),$async$cZG)
case 3:v=n===!0
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cZG,w)},
cZN:function cZN(d,e,f,g,h,i,j,k,l,m){var _=this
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
P3:function P3(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
aId:function aId(){var _=this
_.r=_.f=_.e=_.d=$
_.w=!1
_.c=_.a=null},
bWF:function bWF(d){this.a=d},
bWG:function bWG(d){this.a=d},
bWP:function bWP(d){this.a=d},
bWO:function bWO(d,e){this.a=d
this.b=e},
bWQ:function bWQ(d){this.a=d},
bWN:function bWN(d,e){this.a=d
this.b=e},
bWR:function bWR(d){this.a=d},
bWM:function bWM(d,e){this.a=d
this.b=e},
bWS:function bWS(d,e){this.a=d
this.b=e},
bWK:function bWK(d){this.a=d},
bWH:function bWH(d){this.a=d},
bWI:function bWI(d){this.a=d},
bWL:function bWL(d){this.a=d},
bWT:function bWT(d){this.a=d},
bWJ:function bWJ(d){this.a=d},
cZH:function cZH(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
P1:function P1(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aIc:function aIc(d){var _=this
_.d=d
_.w=_.r=_.f=_.e=$
_.x=!1
_.c=_.a=null},
bWa:function bWa(d,e,f){this.a=d
this.b=e
this.c=f},
bW9:function bW9(d,e){this.a=d
this.b=e},
bWb:function bWb(d){this.a=d},
bWc:function bWc(d,e){this.a=d
this.b=e},
bWd:function bWd(d){this.a=d},
bWe:function bWe(d){this.a=d},
bWk:function bWk(d,e){this.a=d
this.b=e},
bWj:function bWj(d,e){this.a=d
this.b=e},
bWl:function bWl(d){this.a=d},
bWi:function bWi(d,e){this.a=d
this.b=e},
bWm:function bWm(d){this.a=d},
bWh:function bWh(){},
bWn:function bWn(d){this.a=d},
bWg:function bWg(d){this.a=d},
bWo:function bWo(d,e){this.a=d
this.b=e},
bWf:function bWf(d,e){this.a=d
this.b=e},
bAB:function bAB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dfV(d,e,f,g,h,i,j){return new C.a99(d,i,j,h,g,f,e,null)},
a99:function a99(d,e,f,g,h,i,j,k){var _=this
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
cxT:function cxT(d,e){this.a=d
this.b=e},
cxU:function cxU(d){this.a=d},
cxV:function cxV(d){this.a=d},
cxX:function cxX(d,e){this.a=d
this.b=e},
cxY:function cxY(d,e){this.a=d
this.b=e},
cxZ:function cxZ(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
cxW:function cxW(){},
cy_:function cy_(d,e){this.a=d
this.b=e},
cy0:function cy0(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
blO:function blO(){}},D,O
J=c[1]
A=c[0]
B=c[2]
H=c[376]
I=c[238]
K=c[217]
L=c[339]
M=c[368]
E=c[118]
F=c[344]
N=c[119]
G=c[218]
C=a.updateHolder(c[79],C)
D=c[214]
O=c[201]
C.ks.prototype={
ayj(d,e){var x=d==null?this.a:d
return new C.ks(x,e==null?this.b:e)},
io(d){return this.ayj(d,null)},
t9(d){return this.ayj(null,d)}}
C.jH.prototype={}
C.a1F.prototype={
P(){return new C.acZ()}}
C.acZ.prototype={
af(){this.ar()
this.zq()},
zq(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j
var $async$zq=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r={}
q=$.Q()
p=q.b
p===$&&A.b()
x=6
return A.d(p.S("bookings").ak(0,"id, wedding_id, event_date, status, total_amount, deposit_amount, people, cancelled_at").U("id",t.a.d).cg(),$async$zq)
case 6:s=e
r.a=r.b=r.c=null
x=s!=null?7:8
break
case 7:v=10
j=r
x=13
return A.d(q.b.S("payments").ak(0,"id, amount, due_at, status").U("booking_id",t.a.d).BQ("type","deposit").cJ(0,"created_at",!1).ha(1).cg(),$async$zq)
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
return A.d(q.S("reviews").ak(0,"rating, comment").U("booking_id",t.a.d).cg(),$async$zq)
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
return A.d(q.S("events").ak(0,"event_type, ceremony_time, venue, location").U("id",A.a_(J.i(s,"wedding_id"))).cg(),$async$zq)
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
case 22:case 8:if(t.c!=null)t.p(new C.bM3(r,t,s))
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
return A.m($async$zq,w)},
TY(){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$TY=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m=null
u=4
x=7
return A.d(s.gR().a_(0,$.iN().gd0(),y.M),$async$TY)
case 7:r=e
m=A.eK(J.dG(r,new C.bM4(s)))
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
if(m==null)A.af(p).ai("/bookings",null,o)
else{n=m
A.af(p).ai("/bookings/detail",n,o)}case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$TY,w)},
t(b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8="Ver reserva",a9="estrelas",b0="Pagamento",b1="Resto da reserva",b2="Cancelaste",b3=a6.w
if(b3==null)return B.lv
x=J.a7(b3)
w=x.h(b3,"event_date")
v=A.cP(A.p(w==null?"":w))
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
q=new A.a6(A.a([s,r],y.s),new C.bM5(),y.U).Y(0,", ")
w=A.ay(x.h(b3,"people"))
p=w==null?a7:B.l.G(w)
o=A.ay(x.h(b3,"total_amount"))
if(o==null)o=0
w=a6.x
n=A.ay(w==null?a7:J.i(w,"amount"))
if(n==null)n=0
w=a6.x
w=w==null?a7:J.i(w,"due_at")
w=A.cP(A.p(w==null?"":w))
m=w==null?a7:w.cX()
w=a6.x
l=J.o(w==null?a7:J.i(w,"status"),"paid")
k=a6.a.r
w=v==null
if(w)j=""
else{i=C.d6_(v)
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
if(!g)e.push(new C.im("Como chegar",new C.bM6(b4,s,u,r),!1))
if(!a6.a.f)e.push(new C.im(a8,a6.ga5I(),!0))
return C.mg(e,a7,i,"Amanh\xe3",B.f9,a7,w,a7,G.iC,x,f,h,D.ej)
case"review":x=a6.y
x=A.ay(x==null?a7:J.i(x,"rating"))
d=x==null?a7:B.l.G(x)
if(a6.a.f){x=d==null
if(x)i="\xc0 espera da avalia\xe7\xe3o"
else{i=d===1?"estrela":a9
i="Recebeste "+A.p(d)+" "+i}x=x?D.ej:D.kK
w=w?u:u+", "+C.d6_(v)
h=a6.a.w
g=a6.y
g=A.y(g==null?a7:J.i(g,"comment"))
if((g==null?a7:B.f.B(g).length!==0)===!0){g=a6.y
g.toString
g="\xab"+B.f.B(A.a_(J.i(g,"comment")))+"\xbb"}else g=a7
return C.mg(D.l8,a7,h,"Avalia\xe7\xe3o",B.eB,a7,g,a7,G.iC,i,w,k,x)}a0=w?a7:v.dv(2592e9)
x=d==null
i=!x
if(i){h=d===1?"estrela":a9
h="Avaliaste com "+A.p(d)+" "+h}else h=a0==null?"Por avaliar":"Avalia at\xe9 "+A.aw(a0)+" "+B.aX[A.aj(a0)-1]
i=i?D.kK:D.kJ
w=w?u:u+", "+C.d6_(v)
g=a6.a.w
f=x?"A tua avalia\xe7\xe3o ajuda outros organizadores.":a7
return C.mg(x?A.a([new C.im("Avaliar",a6.ga5I(),!0)],y.l):D.l8,a7,g,"Como correu?",B.eB,a7,f,a7,G.iC,h,w,k,i)
case"final_due":a1=new A.aa(Date.now(),0,!1)
x=m==null
a2=x?a7:B.k.aO(A.bo(A.aA(m),A.aj(m),A.aw(m)).ce(A.bo(A.aA(a1),A.aj(a1),A.aw(a1))).a,864e8)
a3=x?"":", at\xe9 "+A.aw(m)+" "+B.aX[A.aj(m)-1]
x=a6.a
if(x.f){w=l?"Resto recebido":"Resto por receber"
i=l?D.kL:D.ej
x=x.w
h=l?"Recebido":"A receber"
h=A.a([new A.T(h,A.aD(n,!1))],y.L)
g=l?a7:"Avisamos o organizador 6 dias antes e nos \xfaltimos 3."
return C.mg(D.l8,a7,x,b0,B.op,a7,g,a7,h,w,k+a3,b1,i)}if(l)w="Pago"
else if(a2==null)w="Por pagar"
else if(a2<=0)w="Termina hoje"
else{w=a2===1?"dia":"dias"
w="Faltam "+A.p(a2)+" "+w}if(l)i=D.kL
else i=(a2==null?99:a2)<=3?D.akp:D.kJ
x=x.w
h=l?"Pago":"A pagar"
h=A.a([new A.T(h,A.aD(n,!1))],y.L)
g=l?a7:"Sem o pagamento, a reserva \xe9 cancelada."
f=l||a6.x==null?D.l8:A.a([new C.im("Pagar mais tarde",new C.bM7(b4,m),!1),new C.im("Pagar",new C.bM8(a6,b4,k,n),!0)],y.l)
return C.mg(f,a7,x,b0,B.op,a7,g,a7,h,w,k+a3,b1,i)
case"menus":x=i.f
w=x?"Prontos":"Enviado ao parceiro"
h=p==null?"Menus escolhidos":"Menus de "+A.p(p)+" pessoas"
g=j.length===0?u:u+", "+j
i=i.w
f=x?"Ver tudo":a8
return C.mg(A.a([new C.im(f,x?new C.bM9(b4):a6.ga5I(),!1)],y.l),a7,i,"Menus e alergias",B.qW,a7,a7,a7,G.iC,w,g,h,D.kK)
default:a4=J.o(x.h(b3,"status"),"cancelled_by_partner")
x=x.h(b3,"cancelled_at")
x=A.cP(A.p(x==null?"":x))
a5=x==null?a7:x.cX()
x=a6.a
i=x.f
if(i)h=a4?b2:"Cancelada pelo organizador"
else h=a4?"Cancelada pelo parceiro":b2
if(i)w=w?a7:"O dia "+A.aw(v)+" "+B.aX[A.aj(v)-1]+" ficou livre"
else w=a5==null?a7:"Cancelada a "+A.aw(a5)+" "+B.aX[A.aj(a5)-1]
x=x.w
i=A.a([],y.L)
if(o>0&&!a6.a.f)i.push(new A.T("Total da reserva",A.aD(o,!1)))
return C.mg(D.l8,a7,x,"Reserva cancelada",K.l4,a7,a7,a7,i,h,w,k+", "+u,D.ej)}}}
C.Sc.prototype={
P(){return new C.aG4()}}
C.aG4.prototype={
af(){this.ar()
this.zr()},
zr(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p
var $async$zr=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r=$.Q().b
r===$&&A.b()
x=6
return A.d(r.S("booking_change_requests").ak(0,"kind, from_value, to_value, message, status, booking_id, quote_request_id, new_price").U("id",t.a.c).cg(),$async$zr)
case 6:s=e
if(t.c!=null)t.p(new C.bPw(t,s))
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
return A.m($async$zr,w)},
zj(d,e,f){return this.aT5(d,e,f)},
aT5(d,e,f){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$zj=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.p(new C.bPu(r))
u=4
q=$.Q().b
q===$&&A.b()
x=7
return A.d(q.aG(d,e,y.z),$async$zj)
case 7:x=8
return A.d(r.zr(),$async$zj)
case 8:q=r.c
if(q!=null)q.O(y.q).f.a3(A.c0(null,null,null,null,null,B.x,null,A.f(f,null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 4:u=3
o=t.pop()
q=r.c
if(q!=null)q.O(y.q).f.a3(D.a9M)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.bPv(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$zj,w)},
rA(d){return this.aZU(d)},
aZU(a7){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$rA=A.j(function(a8,a9){if(a8===1){t.push(a9)
x=u}for(;;)switch(x){case 0:a3=J.a7(a7)
a4=A.y(a3.h(a7,"kind"))
if(a4==null)a4="other"
x=a4==="date"?3:4
break
case 3:j=a3.h(a7,"from_value")
i=A.cP(A.p(j==null?"":j))
j=a3.h(a7,"to_value")
h=A.cP(A.p(j==null?"":j))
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
return A.d(j.S("proposals").ak(0,"price").U("quote_request_id",q).U("status","sent").cJ(0,"created_at",!1).ha(1).cg(),$async$rA)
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
return A.d(j.S("bookings").ak(0,"total_amount").U("id",p).cg(),$async$rA)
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
return A.d(C.cZG(j,d,r,i,a1,a3,a0,e,h),$async$rA)
case 18:x=a9?16:17
break
case 16:x=19
return A.d(s.zr(),$async$rA)
case 19:case 17:x=1
break
case 4:m=A.y(a3.h(a7,"booking_id"))
if(m==null){x=1
break}l=0
u=21
j=$.Q().b
j===$&&A.b()
x=24
return A.d(j.S("bookings").ak(0,"people").U("id",m).cg(),$async$rA)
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
e=A.e2(A.p(e==null?"":e),null)
if(e==null)e=l
d=s.a.c
a0=a3.h(a7,"to_value")
x=27
return A.d(E.a0y(j,m,e,new C.bAB(d,a4,A.p(a0==null?"":a0),A.y(a3.h(a7,"message"))),"A outra parte","Pedido de altera\xe7\xe3o"),$async$rA)
case 27:x=a9?25:26
break
case 25:x=28
return A.d(s.zr(),$async$rA)
case 28:case 26:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$rA,w)},
t(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1="to_value",a2="from_value",a3="Outro dia",a4="new_price",a5=d.d
if(a5==null)return B.lv
x=J.a7(a5)
w=A.y(x.h(a5,"kind"))
if(w==null)w="other"
v=A.y(x.h(a5,"status"))
if(v==null)v="open"
u=C.dkE(w,A.y(x.h(a5,a1)))
t=C.dkE(w,A.y(x.h(a5,a2)))
switch(v){case"accepted":s=D.bSk
break
case"declined":s=D.bT4
break
case"cancelled":s=D.a7k
break
default:s=d.a.d
r=s?"Enviado, \xe0 espera":"Por responder"
r=new A.T(r,s?D.ej:D.kJ)
s=r
break}q=a0
p=s.b
q=p
o=d.a.c
if(w==="people"){r=x.h(a5,a2)
n=A.e2(A.p(r==null?"":r),a0)
r=x.h(a5,a1)
m=A.e2(A.p(r==null?"":r),a0)
r=n!=null&&m!=null&&m<n?"Menos":"Mais"
l=x.h(a5,a2)
k=r+" pessoas: "+A.p(l==null?"?":l)+" \u2192 "+A.p(x.h(a5,a1))}else if(w==="time")k="Hora: "+u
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
i=l?B.hu:L.qX
h=d.a
g=h.r
f=l?a3:"Pedido de altera\xe7\xe3o"
if(l)r=h.d?"O dia pedido j\xe1 est\xe1 ocupado":a0
else r=r!=null?r:a0
h=h.e
l=A.a([],y.L)
if(x.h(a5,a4)!=null)l.push(new A.T("Novo total",A.aD(A.du(x.h(a5,a4)),!1)))
x=j==null||j.length===0?a0:"\xab"+j+"\xbb"
if(v!=="open"||d.e)e=D.l8
else{e=y.l
e=d.a.d?A.a([new C.im("Cancelar",new C.bPx(d,o),!1),new C.im("Editar",new C.bPy(d,a5),!1)],e):A.a([new C.im("Recusar",new C.bPz(d,o),!1),new C.im("Aceitar",new C.bPA(d,o),!0)],e)}return C.mg(e,a0,g,f,i,h,x,a0,l,s.a,r,k,q)}}
C.kI.prototype={}
C.im.prototype={}
C.apY.prototype={
t(a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null
switch(a7.ax.a){case 0:x=new A.CQ([B.dS,B.u,B.y,B.dS,A.aX(B.dS,1.5)])
break
case 1:x=new A.CQ([B.bP,B.u,B.y,B.bP,A.aX(B.bP,1.5)])
break
case 2:x=D.bVo
break
case 3:x=D.bVp
break
case 4:x=D.bVq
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
n=new C.b2n()
x=B.l.ad(A.aO(a9,a8,y.w).w.a.a*0.78,260,320)
m=A.a2(22)
l=w==null?a8:A.aX(w,1.5)
k=y.p
j=A.a([A.F(A.a([A.x(B.H,A.b2(a7.y,B.c9,a8,a8,16),B.p,a8,a8,B.hc,a8,28,a8,a8,a8,a8,28),B.a9,A.V(A.f(a7.c.toUpperCase(),a8,a8,a8,a8,B.aI,a8,a8),1)],k),B.t,B.h,B.j,0,a8)],k)
i=A.a2(999)
B.e.m(j,A.a([B.ac,new A.d8(B.ba,a8,a8,A.x(a8,A.F(A.a([A.x(a8,a8,B.p,a8,a8,new A.R(t,a8,a8,a8,a8,a8,B.ar),a8,7,a8,a8,a8,a8,7),B.b9,A.f(a7.at,a8,a8,a8,a8,A.aJ(a8,a8,u,a8,a8,a8,a8,a8,a8,a8,a8,12,a8,a8,B.D,a8,a8,!0,a8,a8,a8,a8,a8,a8,a8,a8),a8,a8)],k),B.t,B.h,B.I,0,a8),B.p,a8,a8,new A.R(v,a8,s,i,a8,a8,B.z),a8,a8,a8,B.iw,a8,a8,a8),a8)],k))
j.push(B.ac)
j.push(A.f(a7.d,2,B.N,a8,a8,B.a0,a8,a8))
i=a7.e
if(i!=null&&i.length!==0)j.push(new A.N(B.m9,A.f(i,a8,a8,a8,a8,B.J,a8,a8),a8))
i=a7.x
if(i!=null&&i.length!==0){h=A.a2(999)
j.push(new A.N(B.jW,new A.d8(B.ba,a8,a8,A.x(a8,A.F(A.a([D.aFh,B.b9,new A.cX(1,B.b0,A.f(i,1,B.N,a8,a8,B.zS,a8,a8),a8)],k),B.t,B.h,B.I,0,a8),B.p,a8,a8,new A.R(B.ah,a8,a8,h,a8,a8,B.z),a8,a8,a8,B.iw,a8,a8,a8),a8),a8))}j.push(B.ac)
for(i=a7.z,h=i.length,g=0;g<i.length;i.length===h||(0,A.J)(i),++g){f=i[g]
j.push(n.$2(f.a,f.b))}i=a7.f
if(i!=null)j.push(n.$2("Total",A.aD(i,!1)))
i=a7.r
if(i!=null)j.push(n.$2("Sinal para confirmar",A.aD(i,!1)))
i=a7.Q
if(i!=null)B.e.m(j,A.a([B.ao,A.f(i,a8,a8,a8,a8,B.tt,a8,a8)],k))
i=a7.w
if(i.length!==0){h=A.a([],k)
for(e=0;e<i.length;++e){d=A.a([],k)
if(e>0)d.push(B.a9)
a0=i[e]
a1=a0.b
a2=a0.c
a3=a2&&a1!=null?B.S:B.u
a4=new A.b3(999,999)
if(a2&&a1!=null)a5=a8
else{a6=new A.be(a1==null?B.bf:B.y,1.5,B.ai,-1)
a5=new A.dN(a6,a6,a6,a6)}if(a1==null)a2=B.Z
else a2=a2?B.u:B.y
d.push(new A.bs(1,B.ak,new A.fF(A.x(B.H,A.f(a0.a,1,B.N,a8,a8,new A.P(!0,a2,a8,a8,a8,a8,13,B.D,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8),a8,a8),B.p,a8,a8,new A.R(a3,a8,a5,new A.cq(a4,a4,a4,a4),a8,a8,B.z),a8,36,a8,B.ma,a8,a8,a8),a1,a8,a8),a8))
B.e.m(h,d)}B.e.m(j,A.a([B.T,A.F(h,B.t,B.h,B.j,0,a8)],k))}return A.aB(A.x(a8,A.w(j,B.C,B.h,B.j),B.p,a8,a8,new A.R(B.u,a8,l,m,a8,a8,B.z),a8,a8,a8,B.bo,a8,a8,a8),a8,x)}}
C.J8.prototype={
J(){return"ChatCardTone."+this.b}}
C.P3.prototype={
P(){return new C.aId()}}
C.aId.prototype={
gDu(){var x=this.d
if(x===$){x=this.a.r
x=this.d=x<1?1:x}return x},
gzy(){var x,w=this.e
if(w===$){x=this.a.x
if(x==null)x=""
w=this.e=new A.aK(new A.bL(x,B.aG,B.aC),$.ab())}return w},
gRI(d){var x,w=this.f
if(w===$){x=this.a.z
if(x==null)x=""
w=this.f=new A.aK(new A.bL(x,B.aG,B.aC),$.ab())}return w},
gRH(){var x,w=this.r
if(w===$){x=this.a.Q
if(x==null)x=""
w=this.r=new A.aK(new A.bL(x,B.aG,B.aC),$.ab())}return w},
n(){var x=this,w=x.gzy(),v=w.a0$=$.ab()
w.X$=0
w=x.gRI(0)
w.a0$=v
w.X$=0
w=x.gRH()
w.a0$=v
w.X$=0
x.a8()},
kQ(d,e){return this.biy(d,e)},
biy(d,e){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p
var $async$kQ=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(s.w){x=1
break}s.p(new C.bWF(s))
u=4
x=7
return A.d(d.$0(),$async$kQ)
case 7:r=s.c
if(r==null){x=1
break}r.O(y.q).f.a3(A.c0(null,null,null,null,null,B.x,null,A.f(e,null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))
r=s.c
r.toString
A.al(r,!1).an(!0)
u=2
x=6
break
case 4:u=3
p=t.pop()
if(s.c==null){x=1
break}s.p(new C.bWG(s))
s.c.O(y.q).f.a3(A.c0(null,null,null,null,null,B.x,null,A.f("N\xe3o foi poss\xedvel guardar. V\xea se as horas est\xe3o como 14:00.",null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))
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
if(v.y)w.push(new E.OE("J\xe1 tem uma proposta","Ao guardar, "+v.d+" \xe9 avisado e pode enviar uma proposta nova. A atual deixa de valer.",q))
v=A.a2(22)
u=A.a([A.f(r.a.e,q,q,q,q,B.a0,q,q)],x)
t=r.a.f
if(t.length!==0)u.push(A.f(t,q,q,q,q,B.J,q,q))
v=A.x(q,new A.e9(B.d5,A.F(A.a([A.V(A.w(u,B.G,B.h,B.I),1),A.x(q,B.r_,B.p,q,q,H.uk,q,24,q,q,q,q,24)],x),B.t,B.h,B.j,0,q),q),B.p,q,q,new A.R(B.ah,q,q,v,q,q,B.z),q,q,q,B.cX,q,q,q)
w.push(A.w(A.a([A.f("PARA QUE EVENTO",q,q,q,q,B.aI,q,q),B.M,v],x),B.C,B.h,B.j))
v=r.gDu()
w.push(A.w(A.a([A.f("PESSOAS",q,q,q,q,B.aI,q,q),B.M,new E.a_w("",v,"",new C.bWP(r),q)],x),B.C,B.h,B.j))
v=$.d9_()
u=r.gRI(0).a.a
if(u.length===0)u=q
t=A.a(["Sem fim"],y.s)
B.e.m(t,v)
s=r.gRH().a.a
if(s.length===0)s="Sem fim"
w.push(new A.q7(A.a([new A.jA("COME\xc7A \xc0S",v,u,new C.bWQ(r),"14:00"),new A.jA("ACABA \xc0S",t,s,new C.bWR(r),q)],y.I),q))
s=r.gzy()
w.push(A.w(A.a([A.f("O QUE PROCURAS",q,q,q,q,B.aI,q,q),B.M,new E.up(s,"O que procuras",4,q,q)],x),B.C,B.h,B.j))
w.push(D.cdC)
x=r.w
v=x?q:new C.bWS(r,d)
return E.aX8(d,w,new E.Hz("Cancelar pedido",v,"Guardar",x?q:new C.bWT(r),1,q),new E.HN("Editar pedido","Pedido de or\xe7amento, "+p,q))}}
C.P1.prototype={
P(){return new C.aIc(D.bAe)}}
C.aIc.prototype={
aXK(d){return B.cd[A.dT(d)-1]+" "+A.aw(d)+" "+B.aX[A.aj(d)-1]},
akt(d,e){return A.aA(d)===A.aA(e)&&A.aj(d)===A.aj(e)&&A.aw(d)===A.aw(e)},
ga2W(){var x=this.e
return x===$?this.e=this.a.r:x},
gU7(){var x=this.f
return x===$?this.f=this.a.x!=null:x},
gnN(){var x,w,v=this,u=v.r
if(u===$){x=v.a.x
x=x==null?"":B.l.a5(x,0)
w=$.ab()
v.r!==$&&A.b0()
u=v.r=new A.aK(new A.bL(x,B.aG,B.aC),w)}return u},
gzy(){var x,w=this.w
if(w===$){x=this.a.w
if(x==null)x=""
w=this.w=new A.aK(new A.bL(x,B.aG,B.aC),$.ab())}return w},
af(){this.ar()
this.Ts()},
Ts(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$Ts=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:j=A.a([],y.g)
v=3
o=$.Q().b
o===$&&A.b()
n=o.gbo().e.a
n=n==null?null:n.r
s=n==null?null:n.a
o=o.S("bookings").ak(0,"event_date")
n=s
x=6
return A.d(o.U("partner_id",n==null?"":n).dT("status",["awaiting_deposit","confirmed"]),$async$Ts)
case 6:r=e
for(o=J.ag(r);o.q();){q=o.gD(o)
n=J.i(q,"event_date")
p=A.cP(A.p(n==null?"":n))
if(p!=null)J.bd(j,p)}v=1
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
k=A.W(new A.a6(A.a([new A.T(A.bo(A.aA(l),A.aj(l),A.aw(l)-1),"Dia antes"),new A.T(A.bo(A.aA(l),A.aj(l),A.aw(l)+1),"Dia a seguir"),new A.T(A.bo(A.aA(l),A.aj(l),A.aw(l)+7),"Uma semana depois"),new A.T(A.bo(A.aA(l),A.aj(l),A.aw(l)+14),"Duas semanas depois")],y.r),new C.bWa(t,new A.aa(o,0,!1),j),n),n.i("z.E"))
if(!B.e.bQ(k,new C.bWb(t)))B.e.ed(k,0,new A.T(t.a.r,"O dia que propuseste"))
if(t.c!=null)t.p(new C.bWc(t,k))
return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Ts,w)},
n(){var x=this.gnN(),w=$.ab()
x.a0$=w
x.X$=0
x=this.gzy()
x.a0$=w
x.X$=0
this.a8()},
kQ(d,e){return this.bix(d,e)},
bix(d,e){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p
var $async$kQ=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(s.x){x=1
break}s.p(new C.bWd(s))
u=4
x=7
return A.d(d.$0(),$async$kQ)
case 7:r=s.c
if(r==null){x=1
break}r.O(y.q).f.a3(A.c0(null,null,null,null,null,B.x,null,A.f(e,null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))
r=s.c
r.toString
A.al(r,!1).an(!0)
u=2
x=6
break
case 4:u=3
p=t.pop()
if(s.c==null){x=1
break}s.p(new C.bWe(s))
s.c.O(y.q).f.a3(A.c0(null,null,null,null,null,B.x,null,A.f("N\xe3o foi poss\xedvel guardar. Tenta novamente.",null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$kQ,w)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gnN(),f=B.f.B(g.a.a)
f=A.aR(f," ","")
x=A.f6(A.aR(f,",","."))
w=B.e.gI(i.a.d.split(" "))
f=i.a
v=f.e
u=A.a2(22)
t=y.p
u=A.x(h,A.F(A.a([A.V(A.w(A.a([F.abT,B.aB,A.f(i.aXK(f.f),h,h,h,h,B.a0,h,h)],t),B.G,B.h,B.j),1),A.x(h,F.abU,B.p,h,h,new A.R(B.eO,h,h,A.a2(999),h,h,B.z),h,h,h,B.dV,h,h,h)],t),B.t,B.h,B.j,0,h),B.p,h,h,new A.R(B.ah,h,h,u,h,h,B.z),h,h,h,B.j6,h,h,h)
f=A.a2(22)
s=A.a([],t)
for(r=0;q=i.d,p=q.length,r<p;++r){p=r===p-1?h:B.hb
q=q[r]
o=q.a
q=A.w(A.a([A.f(B.cd[A.dT(o)-1]+" "+A.aw(o)+" "+B.aX[A.aj(o)-1],h,h,h,h,B.a0,h,h),A.f(q.b,h,h,h,h,B.J,h,h)],t),B.G,B.h,B.I)
o=i.d[r].a
n=i.e
if(n===$){n=i.e=i.a.r
m=n}else m=n
l=A.aA(o)===A.aA(n)&&A.aj(o)===A.aj(n)&&A.aw(o)===A.aw(n)?B.S:B.av
if(A.aA(o)===A.aA(m)&&A.aj(o)===A.aj(m)&&A.aw(o)===A.aw(m))k=h
else{j=new A.be(I.kO,1.5,B.ai,-1)
k=new A.dN(j,j,j,j)}o=A.aA(o)===A.aA(m)&&A.aj(o)===A.aj(m)&&A.aw(o)===A.aw(m)?B.r_:h
s.push(A.d_(B.bv,A.x(h,A.F(A.a([new A.bs(1,B.ak,q,h),A.x(h,o,B.p,h,h,new A.R(l,h,k,h,h,h,B.ar),h,24,h,h,h,h,24)],t),B.t,B.h,B.j,0,h),B.p,h,B.d5,new A.R(h,h,p,h,h,h,B.z),h,h,h,h,h,h,h),B.a2,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.bWk(i,r),h,h,h,h,h,h,!1,B.b_))}f=A.x(h,A.w(s,B.t,B.h,B.j),B.p,h,h,new A.R(B.ah,h,h,f,h,h,B.z),h,h,h,B.cX,h,h,h)
f=A.w(A.a([A.f("DIAS LIVRES NA TUA AGENDA",h,h,h,h,B.aI,h,h),B.M,f],t),B.C,B.h,B.j)
s=i.a.y
s=A.a([s==null?"Mesmo pre\xe7o":"Mesmo pre\xe7o, "+A.aD(s,!1),"Outro pre\xe7o"],y.s)
q=i.gU7()?1:0
q=A.a([new E.PX(s,q,new C.bWl(i),h)],t)
if(i.gU7()){s=A.a2(26)
p=A.aX(B.y,1.5)
B.e.m(q,A.a([B.M,A.x(h,A.F(A.a([F.abB,B.af,A.V(A.cw(h,B.a6,!1,h,!0,B.x,h,A.cC(),g,h,h,h,h,h,2,F.Ql,B.a2,!0,h,!0,h,!1,h,B.aF,h,h,h,h,B.h4,h,h,h,1,h,h,!1,"\u2022",h,new C.bWm(i),h,h,h,!1,h,h,!1,h,!0,h,B.aq,h,h,h,h,h,h,h,h,h,h,h,B.bT,!0,B.az,h,B.b8,h,h,h,h),1),F.abM],t),B.t,B.h,B.j,0,h),B.p,h,h,new A.R(B.u,h,p,s,h,h,B.z),h,52,h,B.fu,h,h,h)],t))}g=A.w(q,B.C,B.h,B.j)
g=A.w(A.a([A.f("PRE\xc7O",h,h,h,h,B.aI,h,h),B.M,g],t),B.C,B.h,B.j)
s=i.gzy()
t=A.a([new E.OE("Enviado, por responder","Enquanto "+w+" n\xe3o responder, podes mudar o dia ou cancelar.",h),u,f,g,A.w(A.a([A.f("MENSAGEM PARA "+w.toUpperCase(),h,h,h,h,B.aI,h,h),B.M,new E.up(s,h,2,h,h)],t),B.C,B.h,B.j),A.f("Se "+w+" aceitar, o dia do pedido muda para este. O dia do evento n\xe3o muda sozinho.",h,h,h,h,B.bU,h,h)],t)
g=i.x
f=g?h:new C.bWn(i)
if(!g)if(i.gU7())g=x==null||x<=0
else g=!1
else g=!0
return E.aX8(d,t,new E.Hz("Cancelar",f,"Guardar",g?h:new C.bWo(i,x),1,h),new E.HN("Editar outro dia",v,h))}}
C.bAB.prototype={}
C.a99.prototype={
P(){return new C.aQ4()}}
C.aQ4.prototype={
af(){this.ar()
this.Ab()},
Ab(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p
var $async$Ab=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r=$.Q().b
r===$&&A.b()
x=6
return A.d(r.S("quote_requests").ak(0,"id, status, people, message, event_date, location, cancelled_at, package_snapshot, start_time, end_time, created_at").U("wedding_id",t.a.c).U("partner_id",t.a.d).cJ(0,"created_at",!1).ha(1).cg(),$async$Ab)
case 6:s=e
if(t.c!=null)t.p(new C.cxT(t,s))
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
return A.m($async$Ab,w)},
Ae(d,e,f){return this.biu(d,e,f)},
biu(d,e,f){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$Ae=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.p(new C.cxU(r))
u=4
q=$.Q().b
q===$&&A.b()
x=7
return A.d(q.aG(d,e,y.z),$async$Ae)
case 7:x=8
return A.d(r.Ab(),$async$Ae)
case 8:q=r.c
if(q!=null)q.O(y.q).f.a3(A.c0(null,null,null,null,null,B.x,null,A.f(f,null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 4:u=3
o=t.pop()
q=r.c
if(q!=null)q.O(y.q).f.a3(D.a9M)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.cxV(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Ae,w)},
b8y(d){var x=J.a7(d),w=x.h(d,"event_date"),v=A.cP(A.p(w==null?"":w))
if(v!=null)return B.cd[A.dT(v)-1]+" "+A.aw(v)+" "+B.aX[A.aj(v)-1]
x=A.y(x.h(d,"location"))
x=x==null?null:B.f.B(x)
return x==null?"":x},
V1(d){var x,w="location",v=J.a7(d),u=v.h(d,"event_date"),t=A.cP(A.p(u==null?"":u))
u=A.a([],y.s)
if(t!=null)u.push(B.cd[A.dT(t)-1]+" "+A.aw(t)+" "+B.aX[A.aj(t)-1])
x=A.y(v.h(d,w))
x=x==null?null:B.f.B(x).length!==0
if(x===!0)u.push(B.f.B(A.a_(v.h(d,w))))
return B.e.Y(u,", ")},
t(b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8="package_snapshot",a9="Pedido de or\xe7amento",b0=a6.d
if(b0==null)return B.lv
x=J.a7(b0)
w=A.a_(x.h(b0,"id"))
v=x.h(b0,"cancelled_at")==null
u=y.f
t=u.b(x.h(b0,a8))?u.a(x.h(b0,a8)):a7
u=t==null
s=!u
r=x.h(b0,"created_at")
q=A.cP(A.p(r==null?"":r))
p=A.y(x.h(b0,"status"))
if(p==null)p="pending"
if(s)r=(p==="pending"||p==="viewed")&&q!=null&&new A.aa(Date.now(),0,!1).fK(q.cX().dv(1728e8))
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
if(!v)e=D.a7k
else{switch(o){case"proposal_sent":x=a6.a.e?D.bS4:D.bS_
break
case"accepted":x=D.bSj
break
case"expired":x=new A.T(s?"Sem resposta em 48 h":"Expirado",D.ej)
break
case"declined":x=new A.T(a6.a.e?"Recusado":"Recusado pelo parceiro",D.ej)
break
default:if(a6.a.e)x=D.HA
else{x=s?"\xc0 espera do parceiro, at\xe9 48 h":"Enviado, \xe0 espera da resposta"
x=new A.T(x,s?D.kJ:D.ej)}break}e=x}d=e.a
a0=a7
a1=e.b
a0=a1
a2=d
a3=A.a([],y.l)
x=!a6.e
if(x&&a6.a.e&&m){a3.push(new C.im("Recusar",new C.cxX(a6,w),!1))
if(s)a3.push(new C.im("Aceitar",new C.cxY(a6,w),!0))
else a3.push(new C.im("Enviar proposta",new C.cxZ(a6,b1,w,b0,f,g,l,k),!0))}else if(x&&!a6.a.e&&n){if(s)a3.push(new C.im("Cancelar pedido",new C.cy_(a6,w),!1))
a3.push(new C.im("Editar pedido",new C.cy0(a6,b1,w,b0,l,k,o,i,h),!1))}x=s?B.Eu:B.oq
v=a6.a.y
u=s?"Pedido de reserva":a9
r=a6.V1(b0).length===0?a7:a6.V1(b0)
a4=A.a([],y.L)
if(l!=null)a4.push(new A.T("Pessoas",A.p(l)))
if(g!=null)a4.push(new A.T("Hora",g))
if(o==="expired"&&s)a5=a6.a.e?"N\xe3o respondeste em 48 h e o pedido ficou sem efeito.":"O parceiro n\xe3o respondeu em 48 h e o pedido ficou sem efeito. Se pagaste ao pedir, o valor \xe9 libertado no cart\xe3o."
else if(k==null||k.length===0)a5=s&&m&&!a6.a.e?"Se n\xe3o aceitar em 48 h, o pedido fica sem efeito e o sinal \xe9 libertado.":a7
else a5="\xab"+k+"\xbb"
return C.mg(a3,a7,v,u,x,a7,a5,a7,a4,a2,r,f,a0)}}
C.blO.prototype={
$3$1(d,e,f,g){return N.dem(d,null,!1,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
var z=a.updateTypes(["E<~>()","P3(K)","P1(K)"])
C.cPN.prototype={
$2(d,e){return J.md(this.a,new C.cPO(d,e))},
$S:364}
C.cPO.prototype={
$1(d){var x=J.a7(d)
return J.o(x.h(d,"type"),this.a)&&J.o(x.h(d,"status"),this.b)},
$S:63}
C.bM3.prototype={
$0(){var x,w=this.b
w.w=this.c
x=this.a
w.x=x.c
w.y=x.b
w.z=x.a},
$S:0}
C.bM4.prototype={
$1(d){return d.a===this.a.a.d},
$S:92}
C.bM5.prototype={
$1(d){return d.length!==0},
$S:6}
C.bM6.prototype={
$0(){var x=this,w=x.b
if(w.length===0)w=x.c
return A.Rd(x.a,x.d,w,null,null)},
$S:0}
C.bM7.prototype={
$0(){var x=null,w=this.a.O(y.q).f,v=this.b
w.a3(A.c0(x,x,x,x,x,B.x,x,A.f(v==null?"Podes pagar mais tarde nas Reservas.":"Podes pagar at\xe9 "+A.aw(v)+" "+B.aX[A.aj(v)-1]+", nas Reservas.",x,x,x,x,x,x,x),x,B.U,x,x,x,x,x,x,x,x,x,x))},
$S:0}
C.bM8.prototype={
$0(){var x=this,w=null,v=x.a.x
v.toString
v=A.a_(J.i(v,"id"))
A.af(x.b).ai("/pay",new A.oC(v,x.c,"final_payment",x.d,w,w,w,!1,w,w,w,w,w,w,w),y.X)},
$S:0}
C.bM9.prototype={
$0(){return A.af(this.a).ai("/partner-requests",null,y.X)},
$S:0}
C.bPw.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bPu.prototype={
$0(){return this.a.e=!0},
$S:0}
C.bPv.prototype={
$0(){return this.a.e=!1},
$S:0}
C.bPx.prototype={
$0(){return this.a.zj("cancel_booking_change",A.S(["p_id",this.b],y.N,y.z),"Cancelado.")},
$S:0}
C.bPy.prototype={
$0(){return this.a.rA(this.b)},
$S:0}
C.bPz.prototype={
$0(){return this.a.zj("respond_booking_change",A.S(["p_id",this.b,"p_accept",!1],y.N,y.z),"Recusaste.")},
$S:0}
C.bPA.prototype={
$0(){return this.a.zj("respond_booking_change",A.S(["p_id",this.b,"p_accept",!0],y.N,y.z),"Aceite.")},
$S:0}
C.cL6.prototype={
$0(){return this.a.$1(J.i(this.b,this.c))},
$S:0}
C.cL7.prototype={
$0(){return this.a},
$S:210}
C.cL8.prototype={
$1(d){var x=J.a7(d)
if(x.h(d,"cancelled_at")==null)x=J.o(x.h(d,"status"),"pending")||J.o(x.h(d,"status"),"viewed")
else x=!1
return x},
$S:42}
C.b2n.prototype={
$2(d,e){var x=null
return A.x(x,A.F(A.a([A.V(A.f(d,x,x,x,x,B.J,x,x),1),A.f(e,x,x,x,x,B.bH,x,x)],y.p),B.t,B.h,B.j,0,x),B.p,x,x,O.q0,x,x,x,B.ey,x,x,x)},
$S:125}
C.cZN.prototype={
$1(d){var x=this
return new C.P3(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,null)},
$S:z+1}
C.bWF.prototype={
$0(){return this.a.w=!0},
$S:0}
C.bWG.prototype={
$0(){return this.a.w=!1},
$S:0}
C.bWP.prototype={
$1(d){var x=this.a
return x.p(new C.bWO(x,d))},
$S:11}
C.bWO.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bWQ.prototype={
$1(d){var x=this.a
return x.p(new C.bWN(x,d))},
$S:3}
C.bWN.prototype={
$0(){var x=this.b
this.a.gRI(0).sbx(0,x)
return x},
$S:0}
C.bWR.prototype={
$1(d){var x=this.a
return x.p(new C.bWM(x,d))},
$S:3}
C.bWM.prototype={
$0(){var x=this.a.gRH(),w=this.b
if(w==="Sem fim")w=""
x.sbx(0,w)
return w},
$S:0}
C.bWS.prototype={
$0(){var x=0,w=A.n(y.H),v,u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.d(A.hh(!0,new C.bWK(t),u.b,y.y),$async$$0)
case 3:if(e!==!0||t.c==null){x=1
break}x=4
return A.d(t.kQ(new C.bWL(t),"Pedido cancelado."),$async$$0)
case 4:case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
C.bWK.prototype={
$1(d){var x=null
return new A.f4(D.chs,A.f(this.a.a.d+" \xe9 avisado. Se havia sinal cativo, \xe9 libertado.",x,x,x,x,x,x,x),A.a([new A.ap(A.cW(B.zV,x,x,new C.bWH(d),x,x),x),new A.ap(A.bH(D.cgu,new C.bWI(d),x),x)],y.p),x)},
$S:19}
C.bWH.prototype={
$0(){return A.al(this.a,!1).an(!1)},
$S:0}
C.bWI.prototype={
$0(){return A.al(this.a,!1).an(!0)},
$S:0}
C.bWL.prototype={
$0(){var x=$.Q().b
x===$&&A.b()
return x.aG("cancel_quote_request",A.S(["p_id",this.a.a.c],y.N,y.z),y.H)},
$S:129}
C.bWT.prototype={
$0(){var x=this.a
return x.kQ(new C.bWJ(x),"Pedido atualizado.")},
$S:0}
C.bWJ.prototype={
$0(){var x,w,v,u,t,s=$.Q().b
s===$&&A.b()
x=this.a
w=x.a.c
v=x.gDu()
u=B.f.B(x.gzy().a.a)
if(u.length===0)u=null
t=B.f.B(x.gRI(0).a.a)
if(t.length===0)t=null
x=B.f.B(x.gRH().a.a)
return s.aG("update_quote_request",A.S(["p_id",w,"p_people",v,"p_message",u,"p_start",t,"p_end",x.length===0?null:x],y.N,y.z),y.H)},
$S:129}
C.cZH.prototype={
$1(d){var x=this
return new C.P1(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,null)},
$S:z+2}
C.bWa.prototype={
$1(d){return d.a.fK(this.b)&&!B.e.bQ(this.c,new C.bW9(this.a,d))},
$S:245}
C.bW9.prototype={
$1(d){return this.a.akt(d,this.b.a)},
$S:109}
C.bWb.prototype={
$1(d){var x=this.a
return x.akt(d.a,x.a.r)},
$S:245}
C.bWc.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bWd.prototype={
$0(){return this.a.x=!0},
$S:0}
C.bWe.prototype={
$0(){return this.a.x=!1},
$S:0}
C.bWk.prototype={
$0(){var x=this.a
return x.p(new C.bWj(x,this.b))},
$S:0}
C.bWj.prototype={
$0(){var x=this.a
return x.e=x.d[this.b].a},
$S:0}
C.bWl.prototype={
$1(d){var x=this.a
return x.p(new C.bWi(x,d))},
$S:11}
C.bWi.prototype={
$0(){return this.a.f=this.b===1},
$S:0}
C.bWm.prototype={
$1(d){return this.a.p(new C.bWh())},
$S:3}
C.bWh.prototype={
$0(){},
$S:0}
C.bWn.prototype={
$0(){var x=this.a
return x.kQ(new C.bWg(x),"Cancelado.")},
$S:0}
C.bWg.prototype={
$0(){var x=$.Q().b
x===$&&A.b()
return x.aG("cancel_booking_change",A.S(["p_id",this.a.a.c],y.N,y.z),y.H)},
$S:129}
C.bWo.prototype={
$0(){var x=this.a
return x.kQ(new C.bWf(x,this.b),"Outro dia atualizado.")},
$S:0}
C.bWf.prototype={
$0(){var x,w,v,u,t,s,r=$.Q().b
r===$&&A.b()
x=this.a
w=x.a.c
v=x.ga2W()
u=B.f.aP(B.k.k(A.aj(x.ga2W())),2,"0")
t=B.f.aP(B.k.k(A.aw(x.ga2W())),2,"0")
s=B.f.B(x.gzy().a.a)
if(s.length===0)s=null
x=x.gU7()?this.b:0
return r.aG("update_booking_change",A.S(["p_id",w,"p_to",""+A.aA(v)+"-"+u+"-"+t,"p_message",s,"p_price",x],y.N,y.z),y.H)},
$S:129}
C.cxT.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cxU.prototype={
$0(){return this.a.e=!0},
$S:0}
C.cxV.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cxX.prototype={
$0(){return this.a.Ae("decline_quote_request",A.S(["p_quote_request_id",this.b],y.N,y.z),"Pedido recusado.")},
$S:0}
C.cxY.prototype={
$0(){return this.a.Ae("accept_package_request",A.S(["p_quote_request_id",this.b],y.N,y.z),"Pedido aceite.")},
$S:0}
C.cxZ.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:r=v.a
q=r.a
p=q.c
q=q.f
u=v.d
t=r.b8y(u)
u=A.a([r.V1(u)],y.s)
s=v.f
if(s!=null)u.push(s)
s=v.r
if(s!=null)u.push(A.p(s)+" pessoas")
x=4
return A.d(E.a0B(v.b,q,p,t,null,v.c,new A.a6(u,new C.cxW(),y.U).Y(0,", "),v.w,v.e),$async$$0)
case 4:x=e?2:3
break
case 2:x=5
return A.d(r.Ab(),$async$$0)
case 5:case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
C.cxW.prototype={
$1(d){return d.length!==0},
$S:6}
C.cy_.prototype={
$0(){return this.a.Ae("cancel_quote_request",A.S(["p_id",this.b],y.N,y.z),"Pedido cancelado.")},
$S:0}
C.cy0.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=v.a
s=t.a
r=s.f
q=s.r
if(q==null)q="Evento"
s=s.w
if(s==null)s=t.V1(v.d)
u=v.e
if(u==null){t.a.toString
u=null}if(u==null)u=1
t.a.toString
x=4
return A.d(C.cZM(v.b,v.x,s,null,q,v.r==="proposal_sent",v.f,r,u,v.c,v.w),$async$$0)
case 4:x=e?2:3
break
case 2:x=5
return A.d(t.Ab(),$async$$0)
case 5:case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1};(function installTearOffs(){var x=a._instance_0u
x(C.acZ.prototype,"ga5I","TY",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.O,[C.ks,C.jH,C.kI,C.im,C.bAB,C.blO])
x(A.cy,[C.cPN,C.b2n])
x(A.bz,[C.cPO,C.bM4,C.bM5,C.cL8,C.cZN,C.bWP,C.bWQ,C.bWR,C.bWK,C.cZH,C.bWa,C.bW9,C.bWb,C.bWl,C.bWm,C.cxW])
w(C.a1F,A.dI)
w(C.acZ,A.dB)
x(A.bQ,[C.bM3,C.bM6,C.bM7,C.bM8,C.bM9,C.bPw,C.bPu,C.bPv,C.bPx,C.bPy,C.bPz,C.bPA,C.cL6,C.cL7,C.bWF,C.bWG,C.bWO,C.bWN,C.bWM,C.bWS,C.bWH,C.bWI,C.bWL,C.bWT,C.bWJ,C.bWc,C.bWd,C.bWe,C.bWk,C.bWj,C.bWi,C.bWh,C.bWn,C.bWg,C.bWo,C.bWf,C.cxT,C.cxU,C.cxV,C.cxX,C.cxY,C.cxZ,C.cy_,C.cy0])
x(A.I,[C.Sc,C.P3,C.P1,C.a99])
x(A.Z,[C.aG4,C.aId,C.aIc,C.aQ4])
w(C.apY,A.G)
w(C.J8,A.fn)})()
A.bD(b.typeUniverse,JSON.parse('{"a1F":{"I":[],"e":[],"h":[]},"acZ":{"Z":["a1F"]},"Sc":{"I":[],"e":[],"h":[]},"aG4":{"Z":["Sc"]},"apY":{"G":[],"e":[],"h":[]},"P3":{"I":[],"e":[],"h":[]},"P1":{"I":[],"e":[],"h":[]},"aId":{"Z":["P3"]},"aIc":{"Z":["P1"]},"a99":{"I":[],"e":[],"h":[]},"aQ4":{"Z":["a99"]}}'))
var y=(function rtii(){var x=A.D
return{M:x("E<t<hX>>"),l:x("r<im>"),g:x("r<aa>"),r:x("r<+(aa,c)>"),L:x("r<+(c,c)>"),s:x("r<c>"),I:x("r<jA>"),p:x("r<e>"),R:x("r<kI>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dK"),S:x("fh<@>"),o:x("+booked,bookingIds,pending,rows(U,t<c>,u,t<kI>)"),N:x("c"),_:x("a6<+(aa,c)>"),U:x("a6<c>"),q:x("di"),y:x("B"),z:x("@"),O:x("t<@>?"),X:x("O?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Lz=new C.blO()
D.kJ=new C.J8(0,"pending")
D.akp=new C.J8(1,"urgent")
D.kK=new C.J8(2,"done")
D.kL=new C.J8(3,"doneLine")
D.ej=new C.J8(4,"neutral")
D.bAq=x([],A.D("r<jH>"))
D.M3=new C.ks(!1,D.bAq)
D.auU=new A.Y(4,3,4,8)
D.aEh=new A.aY(B.hu,20,B.u,null,null,null)
D.aEx=new A.aY(B.cv,14,B.Z,null,null,null)
D.aDb=new A.b5(57489,"HeroiconsSolid",null,!1)
D.aFb=new A.aY(D.aDb,16,B.S,null,null,null)
D.aFh=new A.aY(B.hu,12,B.c9,null,null,null)
D.l8=x([],y.l)
D.bAC=x([],y.R)
D.bAe=x([],y.r)
D.bS_=new A.T("Proposta recebida",D.kK)
D.bS4=new A.T("Proposta enviada",D.ej)
D.bSj=new A.T("Aceite",D.kK)
D.bSk=new A.T("Aceite",D.kL)
D.a7k=new A.T("Cancelado",D.ej)
D.HA=new A.T("Por responder",D.kJ)
D.bT4=new A.T("Recusado",D.ej)
D.bVo=new A.CQ([null,B.dR,B.dT,B.dT,null])
D.bVp=new A.CQ([B.S,B.dR,B.dT,B.dT,null])
D.bVq=new A.CQ([null,B.eO,B.c9,B.Z,null])
D.chy=new A.C("Ainda n\xe3o h\xe1 uma reserva aceite nesta conversa.",null,null,null,null,null,null,null,null,null)
D.a9H=new A.bI(D.chy,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.caN=new A.C("N\xe3o foi poss\xedvel concluir. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.a9M=new A.bI(D.caN,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.cjI=new A.C("N\xe3o foi poss\xedvel enviar o anexo. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.a9N=new A.bI(D.cjI,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.c4L=new A.P(!0,B.Z,null,null,null,null,12,B.b7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cdC=new A.C("O dia e o local v\xeam do evento: mudam-se nas Defini\xe7\xf5es do evento.",null,B.bU,null,null,null,null,null,null,null)
D.cgu=new A.C("Cancelar pedido",null,null,null,null,null,null,null,null,null)
D.chs=new A.C("Cancelar o pedido?",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["nCg/jqhoYP0/2ASXGWDk90Eprrk="]=a.current})($__dart_deferred_initializers__);