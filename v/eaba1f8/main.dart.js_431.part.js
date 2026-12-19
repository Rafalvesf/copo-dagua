((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,I,K,L,M,H,N,E,F,O,G,C={km:function km(d,e){this.a=d
this.b=e},
Qr(d){var x=0,w=A.n(y.T),v,u,t,s,r,q,p,o,n
var $async$Qr=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=3
return A.d(A.amf(null,d),$async$Qr)
case 3:u=$.Q().b
u===$&&A.b()
x=4
return A.d(u.S("bookings").ap(0,"status, total_amount, deposit_amount, payments(type, status)").W("proposal_id",d).cO(0,"created_at",!1).ha(1).ck(),$async$Qr)
case 4:t=f
if(t==null){v=null
x=1
break}u=J.a6(t)
s=A.y(u.h(t,"status"))
if(s==null)s=""
if(B.f.b3(s,"cancelled")||s==="expired"){v="cancelled"
x=1
break}r=y.O.a(u.h(t,"payments"))
q=new C.cMc(r==null?B.ai:r)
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
return A.m($async$Qr,w)},
cMc:function cMc(d){this.a=d},
cMd:function cMd(d,e){this.a=d
this.b=e},
b0U(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){return new C.jF(l,j,k,s,r,o,q,p,n,m,i,g,h,f,e,d)},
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
d6_(d,e,f,g,h){return new C.a1_(d,f,h,g,e,null)},
d1T(d){return B.cl[A.e2(d)-1]+" "+A.av(d)+" "+B.b7[A.ap(d)-1]},
a1_:function a1_(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.a=i},
acg:function acg(){var _=this
_.z=_.y=_.x=_.w=null
_.d=$
_.c=_.a=null},
bL2:function bL2(d,e,f){this.a=d
this.b=e
this.c=f},
bL3:function bL3(d){this.a=d},
bL4:function bL4(){},
bL5:function bL5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bL6:function bL6(d,e){this.a=d
this.b=e},
bL7:function bL7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bL8:function bL8(d){this.a=d},
dgw(d,e){var x
if(e==null)return""
if(d==="date"){x=A.cP(e)
if(x!=null)return B.cl[A.e2(x)-1]+" "+A.av(x)+" "+B.b7[A.ap(x)-1]}if(d==="people")return e+" pessoas"
return e},
RE:function RE(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aES:function aES(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
bOr:function bOr(d,e){this.a=d
this.b=e},
bOp:function bOp(d){this.a=d},
bOq:function bOq(d){this.a=d},
bOs:function bOs(d,e){this.a=d
this.b=e},
bOt:function bOt(d,e){this.a=d
this.b=e},
bOu:function bOu(d,e){this.a=d
this.b=e},
bOv:function bOv(d,e){this.a=d
this.b=e},
dgS(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.a5(22),k=y.p,j=A.a([],k)
for(x=J.a6(d),w=0;w<x.gA(d);++w){v=w===x.gA(d)-1?m:B.h4
u=new A.b6(12,12)
u=A.x(m,D.aDZ,B.q,m,m,new A.S(B.c8,m,m,new A.cz(u,u,u,u),m,m,B.z),m,44,m,m,m,m,44)
t=A.a([A.h(x.h(d,w).a,m,m,m,m,B.a3,m,m)],k)
if(x.h(d,w).b.length!==0)t.push(A.h(x.h(d,w).b,m,m,m,m,B.K,m,m))
t=A.w(t,B.G,B.h,B.k)
s=x.h(d,w)
r=new A.b6(999,999)
if(x.h(d,w).f==null)q=m
else{q=x.h(d,w).f
q.toString
p=new A.bb(q,1.5,B.ah,-1)
q=new A.dD(p,p,p,p)}o=x.h(d,w)
n=x.h(d,w)
j.push(A.d5(B.bE,A.x(m,A.G(A.a([u,B.ae,new A.bu(1,B.aj,t,m),B.aa,A.x(m,A.h(o.c,m,m,m,m,new A.O(!0,n.e,m,m,m,m,12,B.F,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m),B.q,m,m,new A.S(s.d,m,q,new A.cz(r,r,r,r),m,m,B.z),m,m,m,B.j_,m,m,m),B.b8,B.ir],k),B.u,B.h,B.k,0,m),B.q,m,B.iO,new A.S(m,m,v,m,m,m,B.z),m,m,m,B.eD,m,m,m),B.a2,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new C.cHC(e,d,w),m,m,m,m,m,m,!1,B.b4))}return A.x(m,A.w(j,B.u,B.h,B.k),B.q,m,m,new A.S(B.am,m,m,l,m,m,B.z),m,m,m,B.cJ,m,m,m)},
dKy(d,e,f){var x,w=null,v="Cancelado",u=B.f.cW(d,", "),t=u<0,s=t?d:B.f.ac(d,0,u),r=t?"":B.f.bB(d,u+2)
if(e!=null){t=A.y(J.i(e,"status"))
switch(t==null?"":t){case"confirmed":t=new C.kC(s,r,"Reservado",B.dB,B.dP,w,"")
break
case"completed":t=new C.kC(s,r,"Conclu\xeddo",B.ey,B.c8,w,"")
break
case"awaiting_deposit":t=new C.kC(s,r,"Aceite",B.t,B.y,B.dO,"")
break
default:t=new C.kC(s,r,v,B.ey,B.c8,w,"")
break}return t}t=f==null
x=A.y(t?w:J.i(f,"status"))
if(x==null)x=""
if((t?w:J.i(f,"cancelled_at"))!=null)return new C.kC(s,r,v,B.ey,B.c8,w,"")
A:{if("proposal_sent"===x){t=new C.kC(s,r,"Proposta",B.t,B.y,B.dO,"")
break A}if("pending"===x||"viewed"===x){t=new C.kC(s,r,"Pedido",B.t,B.y,B.dO,"")
break A}if("accepted"===x){t=new C.kC(s,r,"Aceite",B.dB,B.dP,w,"")
break A}t=new C.kC(s,r,"Sem resposta",B.ey,B.c8,w,"")
break A}return t},
alv(d,e,f){return C.dKz(d,e,f)},
dKz(a4,a5,a6){var x=0,w=A.n(y.o),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$alv=A.j(function(a7,a8){if(a7===1){t.push(a8)
x=u}for(;;)switch(x){case 0:if(a6.length===0){v=new A.ahm([0,B.ad,0,D.bA0])
x=1
break}s=B.ai
r=B.ai
u=4
q=$.Q().b
q===$&&A.b()
x=7
return A.d(q.S("bookings").ap(0,"id, wedding_id, status, total_amount").W("partner_id",a5).dS("wedding_id",a6),$async$alv)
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
return A.d(q.S("quote_requests").ap(0,"id, wedding_id, status, cancelled_at, created_at").W("partner_id",a5).dS("wedding_id",a6).cO(0,"created_at",!1),$async$alv)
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
n=A.F(q,o)
for(m=J.bg(s,o),l=A.u(m),m=new A.af(m,m.gA(m),l.i("af<U.E>")),l=l.i("U.E");m.q();){k=m.d
if(k==null)k=l.a(k)
j=J.a6(k)
i=A.Z(j.h(k,"wedding_id"))
h=A.y(j.h(k,"status"))
if(h==null)h=""
if(!n.aw(0,i)||h==="confirmed"||h==="completed")n.j(0,i,k)}g=A.F(q,o)
for(o=J.bg(r,o),m=A.u(o),o=new A.af(o,o.gA(o),m.i("af<U.E>")),m=m.i("U.E");o.q();){l=o.d
if(l==null)l=m.a(l)
g.bM(0,A.Z(J.i(l,"wedding_id")),new C.cHD(l))}o=n.$ti
q=A.eH(new A.bB(n,o.i("bB<1>")),q)
m=g.$ti
q.n(0,new A.bB(g,m.i("bB<1>")))
f=A.V(q,A.u(q).c)
q=A.a([],y.R)
for(l=f.length,e=0;e<f.length;f.length===l||(0,A.I)(f),++e){i=f[e]
k=a4.h(0,i)
if(k==null)k="Evento"
k=C.dKy(k,n.h(0,i),g.h(0,i))
q.push(new C.kC(k.a,k.b,k.c,k.d,k.e,k.f,i))}for(o=o.i("c4<2>"),l=new A.c4(n,n.r,n.e,o),k=y.s,d=0;l.q();){j=l.d
a0=J.a6(j)
if(B.e.u(A.a(["confirmed","completed","awaiting_deposit"],k),a0.h(j,"status"))){j=A.ay(a0.h(j,"total_amount"))
d+=j==null?0:j}}m=m.i("cp<2>")
a1=new A.a7(new A.cp(g,m),new C.cHE(),m.i("a7<z.E>")).gA(0)
k=A.a([],k)
for(o=new A.c4(n,n.r,n.e,o);o.q();)k.push(A.Z(J.i(o.d,"id")))
v=new A.ahm([d,k,a1,q])
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$alv,w)},
kC:function kC(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cHC:function cHC(d,e,f){this.a=d
this.b=e
this.c=f},
cHD:function cHD(d){this.a=d},
cHE:function cHE(){},
dJ1(d){var x,w,v=new A.aa(Date.now(),0,!1),u=B.j.aM(A.bp(A.aA(v),A.ap(v),A.av(v)).c3(A.bp(A.aA(d),A.ap(d),A.av(d))).a,864e8)
if(u===0)return"Hoje"
if(u===1)return"Ontem"
x=B.b7[A.ap(d)-1]
w=A.aA(d)===A.aA(v)?"":" "+A.aA(d)
return""+A.av(d)+" "+x+w},
dil(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=y.p,k=A.a([],l)
for(x=g!=null,w=0;w<f.length;++w){v=f[w]
u=v.r
t=u.cY()
s=w===0
r=s?m:f[w-1].r.cY()
if(r==null||A.aA(r)!==A.aA(t)||A.ap(r)!==A.ap(t)||A.av(r)!==A.av(t)){s=s?0:8
q=new A.b6(999,999)
k.push(new A.N(new A.X(0,s,0,12),new A.eB(B.H,m,m,A.x(m,A.h(C.dJ1(t),m,m,m,m,B.zp,m,m),B.q,m,m,new A.S(B.ey,m,m,new A.cz(q,q,q,q),m,m,B.z),m,m,m,N.NH,m,m,m),m),m))}p=e.$1(v)
s=p?B.e6:B.bk
k.push(new A.dn(s,m,m,d.$2(v,p),m))
o=!1
if(p){if(x){s=g.a
q=u.a
if(s>=q)u=s===q&&g.b<u.b
else u=!0
u=!u}else u=o
o=u}u=p?B.e6:B.bk
s=B.f.aP(B.j.k(A.hq(t)),2,"0")
q=B.f.aP(B.j.k(A.hc(t)),2,"0")
s=A.a([A.h(s+":"+q,m,m,m,m,D.c3I,m,m)],l)
if(p){q=o?"Vista":"Enviada"
n=o?D.aES:D.aEc
B.e.n(s,A.a([B.dE,new A.kw(new A.pS(m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,q,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.ab,m,m,m,m),!1,!1,m,!1,!1,n,m)],l))}k.push(new A.N(D.auz,new A.dn(u,m,m,A.G(s,B.u,B.h,B.I,0,m),m),m))}return k},
m6(d,e,f,g,h,i,j,k,l,m,n,o,p){return new C.aoL(g,o,n,k,e,d,f,h,l,j,m,p,null)},
ij:function ij(d,e,f){this.a=d
this.b=e
this.c=f},
aoL:function aoL(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
b0V:function b0V(){},
IN:function IN(d,e){this.a=d
this.b=e},
cVQ(d,e,f,g,h,i,j,k,l,m,n){var x=0,w=A.n(y.y),v
var $async$cVQ=A.j(function(o,p){if(o===1)return A.k(p,w)
for(;;)switch(x){case 0:x=3
return A.d(A.bO(null,new C.cVR(m,k,h,f,l,g,j,i,n,e),!1,d,!0,!0,null,y.y),$async$cVQ)
case 3:v=p===!0
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cVQ,w)},
cVK(d,e,f,g,h,i,j,k,l){var x=0,w=A.n(y.y),v
var $async$cVK=A.j(function(m,n){if(m===1)return A.k(n,w)
for(;;)switch(x){case 0:x=3
return A.d(A.bO(null,new C.cVL(e,j,k,g,l,h,i,f),!1,d,!0,!0,null,y.y),$async$cVK)
case 3:v=n===!0
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cVK,w)},
cVR:function cVR(d,e,f,g,h,i,j,k,l,m){var _=this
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
OK:function OK(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
aGY:function aGY(){var _=this
_.r=_.f=_.e=_.d=$
_.w=!1
_.c=_.a=null},
bVq:function bVq(d){this.a=d},
bVr:function bVr(d){this.a=d},
bVA:function bVA(d){this.a=d},
bVz:function bVz(d,e){this.a=d
this.b=e},
bVB:function bVB(d){this.a=d},
bVy:function bVy(d,e){this.a=d
this.b=e},
bVC:function bVC(d){this.a=d},
bVx:function bVx(d,e){this.a=d
this.b=e},
bVD:function bVD(d,e){this.a=d
this.b=e},
bVv:function bVv(d){this.a=d},
bVs:function bVs(d){this.a=d},
bVt:function bVt(d){this.a=d},
bVw:function bVw(d){this.a=d},
bVE:function bVE(d){this.a=d},
bVu:function bVu(d){this.a=d},
cVL:function cVL(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
OI:function OI(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aGX:function aGX(d){var _=this
_.d=d
_.w=_.r=_.f=_.e=$
_.x=!1
_.c=_.a=null},
bUV:function bUV(d,e,f){this.a=d
this.b=e
this.c=f},
bUU:function bUU(d,e){this.a=d
this.b=e},
bUW:function bUW(d){this.a=d},
bUX:function bUX(d,e){this.a=d
this.b=e},
bUY:function bUY(d){this.a=d},
bUZ:function bUZ(d){this.a=d},
bV4:function bV4(d,e){this.a=d
this.b=e},
bV3:function bV3(d,e){this.a=d
this.b=e},
bV5:function bV5(d){this.a=d},
bV2:function bV2(d,e){this.a=d
this.b=e},
bV6:function bV6(d){this.a=d},
bV1:function bV1(){},
bV7:function bV7(d){this.a=d},
bV0:function bV0(d){this.a=d},
bV8:function bV8(d,e){this.a=d
this.b=e},
bV_:function bV_(d,e){this.a=d
this.b=e},
bzC:function bzC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dbM(d,e,f,g,h,i,j){return new C.a8q(d,i,j,h,g,f,e,null)},
a8q:function a8q(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.y=j
_.a=k},
aOK:function aOK(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cv2:function cv2(d,e){this.a=d
this.b=e},
cv3:function cv3(d){this.a=d},
cv4:function cv4(d){this.a=d},
cv6:function cv6(d,e){this.a=d
this.b=e},
cv7:function cv7(d,e){this.a=d
this.b=e},
cv8:function cv8(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
cv5:function cv5(){},
cv9:function cv9(d,e){this.a=d
this.b=e},
cva:function cva(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
bkl:function bkl(){}},D,P
J=c[1]
A=c[0]
B=c[2]
I=c[208]
K=c[402]
L=c[228]
M=c[333]
H=c[302]
N=c[357]
E=c[116]
F=c[338]
O=c[117]
G=c[209]
C=a.updateHolder(c[77],C)
D=c[205]
P=c[192]
C.km.prototype={
axZ(d,e){var x=d==null?this.a:d
return new C.km(x,e==null?this.b:e)},
io(d){return this.axZ(d,null)},
t5(d){return this.axZ(null,d)}}
C.jF.prototype={}
C.a1_.prototype={
R(){return new C.acg()}}
C.acg.prototype={
ag(){this.av()
this.zm()},
zm(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j
var $async$zm=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r={}
q=$.Q()
p=q.b
p===$&&A.b()
x=6
return A.d(p.S("bookings").ap(0,"id, wedding_id, event_date, status, total_amount, deposit_amount, people, cancelled_at").W("id",t.a.d).ck(),$async$zm)
case 6:s=e
r.a=r.b=r.c=null
x=s!=null?7:8
break
case 7:v=10
j=r
x=13
return A.d(q.b.S("payments").ap(0,"id, amount, due_at, status").W("booking_id",t.a.d).BI("type","deposit").cO(0,"created_at",!1).ha(1).ck(),$async$zm)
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
return A.d(q.S("reviews").ap(0,"rating, comment").W("booking_id",t.a.d).ck(),$async$zm)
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
return A.d(q.S("events").ap(0,"event_type, ceremony_time, venue, location").W("id",A.Z(J.i(s,"wedding_id"))).ck(),$async$zm)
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
case 22:case 8:if(t.c!=null)t.p(new C.bL2(r,t,s))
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
return A.m($async$zm,w)},
TI(){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$TI=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m=null
u=4
x=7
return A.d(s.gP().a_(0,$.iO().gdB(),y.M),$async$TI)
case 7:r=e
m=A.eM(J.dY(r,new C.bL3(s)))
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
if(m==null)A.ac(p).ad("/bookings",null,o)
else{n=m
A.ac(p).ad("/bookings/detail",n,o)}case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$TI,w)},
t(b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8="Ver reserva",a9="estrelas",b0="Pagamento",b1="Resto da reserva",b2="Cancelaste",b3=a6.w
if(b3==null)return B.li
x=J.a6(b3)
w=x.h(b3,"event_date")
v=A.cP(A.p(w==null?"":w))
w=a6.z
u=A.xp(A.y(w==null?a7:J.i(w,"event_type"))).c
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
q=new A.a7(A.a([s,r],y.s),new C.bL4(),y.U).a0(0,", ")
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
m=w==null?a7:w.cY()
w=a6.x
l=J.o(w==null?a7:J.i(w,"status"),"paid")
k=a6.a.r
w=v==null
if(w)j=""
else{i=C.d1T(v)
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
if(!g)e.push(new C.ij("Como chegar",new C.bL5(b4,s,u,r),!1))
if(!a6.a.f)e.push(new C.ij(a8,a6.ga5v(),!0))
return C.m6(e,a7,i,"Amanh\xe3",B.eZ,a7,w,a7,G.it,x,f,h,D.eb)
case"review":x=a6.y
x=A.ay(x==null?a7:J.i(x,"rating"))
d=x==null?a7:B.l.G(x)
if(a6.a.f){x=d==null
if(x)i="\xc0 espera da avalia\xe7\xe3o"
else{i=d===1?"estrela":a9
i="Recebeste "+A.p(d)+" "+i}x=x?D.eb:D.kE
w=w?u:u+", "+C.d1T(v)
h=a6.a.w
g=a6.y
g=A.y(g==null?a7:J.i(g,"comment"))
if((g==null?a7:B.f.B(g).length!==0)===!0){g=a6.y
g.toString
g="\xab"+B.f.B(A.Z(J.i(g,"comment")))+"\xbb"}else g=a7
return C.m6(D.l_,a7,h,"Avalia\xe7\xe3o",B.f_,a7,g,a7,G.it,i,w,k,x)}a0=w?a7:v.dL(2592e9)
x=d==null
i=!x
if(i){h=d===1?"estrela":a9
h="Avaliaste com "+A.p(d)+" "+h}else h=a0==null?"Por avaliar":"Avalia at\xe9 "+A.av(a0)+" "+B.b7[A.ap(a0)-1]
i=i?D.kE:D.kD
w=w?u:u+", "+C.d1T(v)
g=a6.a.w
f=x?"A tua avalia\xe7\xe3o ajuda outros organizadores.":a7
return C.m6(x?A.a([new C.ij("Avaliar",a6.ga5v(),!0)],y.l):D.l_,a7,g,"Como correu?",B.f_,a7,f,a7,G.it,h,w,k,i)
case"final_due":a1=new A.aa(Date.now(),0,!1)
x=m==null
a2=x?a7:B.j.aM(A.bp(A.aA(m),A.ap(m),A.av(m)).c3(A.bp(A.aA(a1),A.ap(a1),A.av(a1))).a,864e8)
a3=x?"":", at\xe9 "+A.av(m)+" "+B.b7[A.ap(m)-1]
x=a6.a
if(x.f){w=l?"Resto recebido":"Resto por receber"
i=l?D.kF:D.eb
x=x.w
h=l?"Recebido":"A receber"
h=A.a([new A.T(h,A.aM(n,!1))],y.L)
g=l?a7:"Avisamos o organizador 6 dias antes e nos \xfaltimos 3."
return C.m6(D.l_,a7,x,b0,B.me,a7,g,a7,h,w,k+a3,b1,i)}if(l)w="Pago"
else if(a2==null)w="Por pagar"
else if(a2<=0)w="Termina hoje"
else{w=a2===1?"dia":"dias"
w="Faltam "+A.p(a2)+" "+w}if(l)i=D.kF
else i=(a2==null?99:a2)<=3?D.ajT:D.kD
x=x.w
h=l?"Pago":"A pagar"
h=A.a([new A.T(h,A.aM(n,!1))],y.L)
g=l?a7:"Sem o pagamento, a reserva \xe9 cancelada."
f=l||a6.x==null?D.l_:A.a([new C.ij("Pagar mais tarde",new C.bL6(b4,m),!1),new C.ij("Pagar",new C.bL7(a6,b4,k,n),!0)],y.l)
return C.m6(f,a7,x,b0,B.me,a7,g,a7,h,w,k+a3,b1,i)
case"menus":x=i.f
w=x?"Prontos":"Enviado ao parceiro"
h=p==null?"Menus escolhidos":"Menus de "+A.p(p)+" pessoas"
g=j.length===0?u:u+", "+j
i=i.w
f=x?"Ver tudo":a8
return C.m6(A.a([new C.ij(f,x?new C.bL8(b4):a6.ga5v(),!1)],y.l),a7,i,"Menus e alergias",B.qD,a7,a7,a7,G.it,w,g,h,D.kE)
default:a4=J.o(x.h(b3,"status"),"cancelled_by_partner")
x=x.h(b3,"cancelled_at")
x=A.cP(A.p(x==null?"":x))
a5=x==null?a7:x.cY()
x=a6.a
i=x.f
if(i)h=a4?b2:"Cancelada pelo organizador"
else h=a4?"Cancelada pelo parceiro":b2
if(i)w=w?a7:"O dia "+A.av(v)+" "+B.b7[A.ap(v)-1]+" ficou livre"
else w=a5==null?a7:"Cancelada a "+A.av(a5)+" "+B.b7[A.ap(a5)-1]
x=x.w
i=A.a([],y.L)
if(o>0&&!a6.a.f)i.push(new A.T("Total da reserva",A.aM(o,!1)))
return C.m6(D.l_,a7,x,"Reserva cancelada",I.kW,a7,a7,a7,i,h,w,k+", "+u,D.eb)}}}
C.RE.prototype={
R(){return new C.aES()}}
C.aES.prototype={
ag(){this.av()
this.zn()},
zn(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p
var $async$zn=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r=$.Q().b
r===$&&A.b()
x=6
return A.d(r.S("booking_change_requests").ap(0,"kind, from_value, to_value, message, status, booking_id, quote_request_id, new_price").W("id",t.a.c).ck(),$async$zn)
case 6:s=e
if(t.c!=null)t.p(new C.bOr(t,s))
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
return A.m($async$zn,w)},
zf(d,e,f){return this.aSB(d,e,f)},
aSB(d,e,f){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$zf=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.p(new C.bOp(r))
u=4
q=$.Q().b
q===$&&A.b()
x=7
return A.d(q.aF(d,e,y.z),$async$zf)
case 7:x=8
return A.d(r.zn(),$async$zf)
case 8:q=r.c
if(q!=null)q.O(y.q).f.a3(A.c0(null,null,null,null,null,B.x,null,A.h(f,null,null,null,null,null,null,null),null,B.T,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 4:u=3
o=t.pop()
q=r.c
if(q!=null)q.O(y.q).f.a3(D.a9m)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.bOq(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$zf,w)},
rs(d){return this.aZo(d)},
aZo(a7){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$rs=A.j(function(a8,a9){if(a8===1){t.push(a9)
x=u}for(;;)switch(x){case 0:a3=J.a6(a7)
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
return A.d(j.S("proposals").ap(0,"price").W("quote_request_id",q).W("status","sent").cO(0,"created_at",!1).ha(1).ck(),$async$rs)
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
return A.d(j.S("bookings").ap(0,"total_amount").W("id",p).ck(),$async$rs)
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
return A.d(C.cVK(j,d,r,i,a1,a3,a0,e,h),$async$rs)
case 18:x=a9?16:17
break
case 16:x=19
return A.d(s.zn(),$async$rs)
case 19:case 17:x=1
break
case 4:m=A.y(a3.h(a7,"booking_id"))
if(m==null){x=1
break}l=0
u=21
j=$.Q().b
j===$&&A.b()
x=24
return A.d(j.S("bookings").ap(0,"people").W("id",m).ck(),$async$rs)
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
e=A.e3(A.p(e==null?"":e),null)
if(e==null)e=l
d=s.a.c
a0=a3.h(a7,"to_value")
x=27
return A.d(E.a_U(j,m,e,new C.bzC(d,a4,A.p(a0==null?"":a0),A.y(a3.h(a7,"message"))),"A outra parte","Pedido de altera\xe7\xe3o"),$async$rs)
case 27:x=a9?25:26
break
case 25:x=28
return A.d(s.zn(),$async$rs)
case 28:case 26:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$rs,w)},
t(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1="to_value",a2="from_value",a3="Outro dia",a4="new_price",a5=d.d
if(a5==null)return B.li
x=J.a6(a5)
w=A.y(x.h(a5,"kind"))
if(w==null)w="other"
v=A.y(x.h(a5,"status"))
if(v==null)v="open"
u=C.dgw(w,A.y(x.h(a5,a1)))
t=C.dgw(w,A.y(x.h(a5,a2)))
switch(v){case"accepted":s=D.bRD
break
case"declined":s=D.bSn
break
case"cancelled":s=D.a6X
break
default:s=d.a.d
r=s?"Enviado, \xe0 espera":"Por responder"
r=new A.T(r,s?D.eb:D.kD)
s=r
break}q=a0
p=s.b
q=p
o=d.a.c
if(w==="people"){r=x.h(a5,a2)
n=A.e3(A.p(r==null?"":r),a0)
r=x.h(a5,a1)
m=A.e3(A.p(r==null?"":r),a0)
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
i=l?B.hk:M.qE
h=d.a
g=h.r
f=l?a3:"Pedido de altera\xe7\xe3o"
if(l)r=h.d?"O dia pedido j\xe1 est\xe1 ocupado":a0
else r=r!=null?r:a0
h=h.e
l=A.a([],y.L)
if(x.h(a5,a4)!=null)l.push(new A.T("Novo total",A.aM(A.dt(x.h(a5,a4)),!1)))
x=j==null||j.length===0?a0:"\xab"+j+"\xbb"
if(v!=="open"||d.e)e=D.l_
else{e=y.l
e=d.a.d?A.a([new C.ij("Cancelar",new C.bOs(d,o),!1),new C.ij("Editar",new C.bOt(d,a5),!1)],e):A.a([new C.ij("Recusar",new C.bOu(d,o),!1),new C.ij("Aceitar",new C.bOv(d,o),!0)],e)}return C.m6(e,a0,g,f,i,h,x,a0,l,s.a,r,k,q)}}
C.kC.prototype={}
C.ij.prototype={}
C.aoL.prototype={
t(a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null
switch(a7.ax.a){case 0:x=new A.Cv([B.dO,B.t,B.y,B.dO,A.b0(B.dO,1.5)])
break
case 1:x=new A.Cv([B.bQ,B.t,B.y,B.bQ,A.b0(B.bQ,1.5)])
break
case 2:x=D.bUE
break
case 3:x=D.bUF
break
case 4:x=D.bUG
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
n=new C.b0V()
x=B.l.ah(A.aP(a9,a8,y.w).w.a.a*0.78,260,320)
m=A.a5(22)
l=w==null?a8:A.b0(w,1.5)
k=y.p
j=A.a([A.G(A.a([A.x(B.H,A.b1(a7.y,B.c8,a8,a8,16),B.q,a8,a8,B.h5,a8,28,a8,a8,a8,a8,28),B.aa,A.Y(A.h(a7.c.toUpperCase(),a8,a8,a8,a8,B.aE,a8,a8),1)],k),B.u,B.h,B.k,0,a8)],k)
i=A.a5(999)
B.e.n(j,A.a([B.ac,new A.dn(B.bk,a8,a8,A.x(a8,A.G(A.a([A.x(a8,a8,B.q,a8,a8,new A.S(t,a8,a8,a8,a8,a8,B.aq),a8,7,a8,a8,a8,a8,7),B.b8,A.h(a7.at,a8,a8,a8,a8,A.aL(a8,a8,u,a8,a8,a8,a8,a8,a8,a8,a8,12,a8,a8,B.F,a8,a8,!0,a8,a8,a8,a8,a8,a8,a8,a8),a8,a8)],k),B.u,B.h,B.I,0,a8),B.q,a8,a8,new A.S(v,a8,s,i,a8,a8,B.z),a8,a8,a8,B.j_,a8,a8,a8),a8)],k))
j.push(B.ac)
j.push(A.h(a7.d,2,B.Q,a8,a8,B.a3,a8,a8))
i=a7.e
if(i!=null&&i.length!==0)j.push(new A.N(B.nN,A.h(i,a8,a8,a8,a8,B.K,a8,a8),a8))
i=a7.x
if(i!=null&&i.length!==0){h=A.a5(999)
j.push(new A.N(B.iZ,new A.dn(B.bk,a8,a8,A.x(a8,A.G(A.a([D.aEZ,B.b8,new A.cQ(1,B.aU,A.h(i,1,B.Q,a8,a8,B.zp,a8,a8),a8)],k),B.u,B.h,B.I,0,a8),B.q,a8,a8,new A.S(B.am,a8,a8,h,a8,a8,B.z),a8,a8,a8,B.j_,a8,a8,a8),a8),a8))}j.push(B.ac)
for(i=a7.z,h=i.length,g=0;g<i.length;i.length===h||(0,A.I)(i),++g){f=i[g]
j.push(n.$2(f.a,f.b))}i=a7.f
if(i!=null)j.push(n.$2("Total",A.aM(i,!1)))
i=a7.r
if(i!=null)j.push(n.$2("Sinal para confirmar",A.aM(i,!1)))
i=a7.Q
if(i!=null)B.e.n(j,A.a([B.aw,A.h(i,a8,a8,a8,a8,B.ta,a8,a8)],k))
i=a7.w
if(i.length!==0){h=A.a([],k)
for(e=0;e<i.length;++e){d=A.a([],k)
if(e>0)d.push(B.aa)
a0=i[e]
a1=a0.b
a2=a0.c
a3=a2&&a1!=null?B.W:B.t
a4=new A.b6(999,999)
if(a2&&a1!=null)a5=a8
else{a6=new A.bb(a1==null?B.be:B.y,1.5,B.ah,-1)
a5=new A.dD(a6,a6,a6,a6)}if(a1==null)a2=B.Z
else a2=a2?B.t:B.y
d.push(new A.bu(1,B.aj,new A.hf(A.x(B.H,A.h(a0.a,1,B.Q,a8,a8,new A.O(!0,a2,a8,a8,a8,a8,13,B.F,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8),a8,a8),B.q,a8,a8,new A.S(a3,a8,a5,new A.cz(a4,a4,a4,a4),a8,a8,B.z),a8,36,a8,B.m1,a8,a8,a8),a1,a8,a8),a8))
B.e.n(h,d)}B.e.n(j,A.a([B.V,A.G(h,B.u,B.h,B.k,0,a8)],k))}return A.aB(A.x(a8,A.w(j,B.E,B.h,B.k),B.q,a8,a8,new A.S(B.t,a8,l,m,a8,a8,B.z),a8,a8,a8,B.bs,a8,a8,a8),a8,x)}}
C.IN.prototype={
J(){return"ChatCardTone."+this.b}}
C.OK.prototype={
R(){return new C.aGY()}}
C.aGY.prototype={
gDi(){var x=this.d
if(x===$){x=this.a.r
x=this.d=x<1?1:x}return x},
gzu(){var x,w=this.e
if(w===$){x=this.a.x
if(x==null)x=""
w=this.e=new A.aJ(new A.bK(x,B.aH,B.aA),$.ab())}return w},
gRr(d){var x,w=this.f
if(w===$){x=this.a.z
if(x==null)x=""
w=this.f=new A.aJ(new A.bK(x,B.aH,B.aA),$.ab())}return w},
gRq(){var x,w=this.r
if(w===$){x=this.a.Q
if(x==null)x=""
w=this.r=new A.aJ(new A.bK(x,B.aH,B.aA),$.ab())}return w},
m(){var x=this,w=x.gzu(),v=w.Z$=$.ab()
w.X$=0
w=x.gRr(0)
w.Z$=v
w.X$=0
w=x.gRq()
w.Z$=v
w.X$=0
x.a9()},
kP(d,e){return this.bhW(d,e)},
bhW(d,e){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p
var $async$kP=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(s.w){x=1
break}s.p(new C.bVq(s))
u=4
x=7
return A.d(d.$0(),$async$kP)
case 7:r=s.c
if(r==null){x=1
break}r.O(y.q).f.a3(A.c0(null,null,null,null,null,B.x,null,A.h(e,null,null,null,null,null,null,null),null,B.T,null,null,null,null,null,null,null,null,null,null))
r=s.c
r.toString
A.an(r,!1).an(!0)
u=2
x=6
break
case 4:u=3
p=t.pop()
if(s.c==null){x=1
break}s.p(new C.bVr(s))
s.c.O(y.q).f.a3(A.c0(null,null,null,null,null,B.x,null,A.h("N\xe3o foi poss\xedvel guardar. V\xea se as horas est\xe3o como 14:00.",null,null,null,null,null,null,null),null,B.T,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$kP,w)},
t(d){var x,w,v,u,t,s,r=this,q=null,p=r.a
p=p.d
x=y.p
w=A.a([],x)
v=r.a
if(v.y)w.push(new E.Ol("J\xe1 tem uma proposta","Ao guardar, "+v.d+" \xe9 avisado e pode enviar uma proposta nova. A atual deixa de valer.",q))
v=A.a5(22)
u=A.a([A.h(r.a.e,q,q,q,q,B.a3,q,q)],x)
t=r.a.f
if(t.length!==0)u.push(A.h(t,q,q,q,q,B.K,q,q))
v=A.x(q,new A.e7(B.cQ,A.G(A.a([A.Y(A.w(u,B.G,B.h,B.I),1),A.x(q,H.vF,B.q,q,q,K.Bi,q,24,q,q,q,q,24)],x),B.u,B.h,B.k,0,q),q),B.q,q,q,new A.S(B.am,q,q,v,q,q,B.z),q,q,q,B.cJ,q,q,q)
w.push(A.w(A.a([A.h("PARA QUE EVENTO",q,q,q,q,B.aE,q,q),B.M,v],x),B.E,B.h,B.k))
v=r.gDi()
w.push(A.w(A.a([A.h("PESSOAS",q,q,q,q,B.aE,q,q),B.M,new E.ZR("",v,"",new C.bVA(r),q)],x),B.E,B.h,B.k))
v=$.d4R()
u=r.gRr(0).a.a
if(u.length===0)u=q
t=A.a(["Sem fim"],y.s)
B.e.n(t,v)
s=r.gRq().a.a
if(s.length===0)s="Sem fim"
w.push(new A.q0(A.a([new A.jz("COME\xc7A \xc0S",v,u,new C.bVB(r),"14:00"),new A.jz("ACABA \xc0S",t,s,new C.bVC(r),q)],y.I),q))
s=r.gzu()
w.push(A.w(A.a([A.h("O QUE PROCURAS",q,q,q,q,B.aE,q,q),B.M,new E.ud(s,"O que procuras",4,q,q)],x),B.E,B.h,B.k))
w.push(D.cci)
x=r.w
v=x?q:new C.bVD(r,d)
return E.aVK(d,w,new E.Ha("Cancelar pedido",v,"Guardar",x?q:new C.bVE(r),1,q),new E.Ho("Editar pedido","Pedido de or\xe7amento, "+p,q))}}
C.OI.prototype={
R(){return new C.aGX(D.bzD)}}
C.aGX.prototype={
aXe(d){return B.cl[A.e2(d)-1]+" "+A.av(d)+" "+B.b7[A.ap(d)-1]},
arL(d,e){return A.aA(d)===A.aA(e)&&A.ap(d)===A.ap(e)&&A.av(d)===A.av(e)},
ga2G(){var x=this.e
return x===$?this.e=this.a.r:x},
gTS(){var x=this.f
return x===$?this.f=this.a.x!=null:x},
gnJ(){var x,w,v=this,u=v.r
if(u===$){x=v.a.x
x=x==null?"":B.l.a5(x,0)
w=$.ab()
v.r!==$&&A.b_()
u=v.r=new A.aJ(new A.bK(x,B.aH,B.aA),w)}return u},
gzu(){var x,w=this.w
if(w===$){x=this.a.w
if(x==null)x=""
w=this.w=new A.aJ(new A.bK(x,B.aH,B.aA),$.ab())}return w},
ag(){this.av()
this.Tc()},
Tc(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$Tc=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:j=A.a([],y.g)
v=3
o=$.Q().b
o===$&&A.b()
n=o.gbr().e.a
n=n==null?null:n.r
s=n==null?null:n.a
o=o.S("bookings").ap(0,"event_date")
n=s
x=6
return A.d(o.W("partner_id",n==null?"":n).dS("status",["awaiting_deposit","confirmed"]),$async$Tc)
case 6:r=e
for(o=J.aj(r);o.q();){q=o.gD(o)
n=J.i(q,"event_date")
p=A.cP(A.p(n==null?"":n))
if(p!=null)J.bf(j,p)}v=1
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
k=A.V(new A.a7(A.a([new A.T(A.bp(A.aA(l),A.ap(l),A.av(l)-1),"Dia antes"),new A.T(A.bp(A.aA(l),A.ap(l),A.av(l)+1),"Dia a seguir"),new A.T(A.bp(A.aA(l),A.ap(l),A.av(l)+7),"Uma semana depois"),new A.T(A.bp(A.aA(l),A.ap(l),A.av(l)+14),"Duas semanas depois")],y.r),new C.bUV(t,new A.aa(o,0,!1),j),n),n.i("z.E"))
if(!B.e.bT(k,new C.bUW(t)))B.e.es(k,0,new A.T(t.a.r,"O dia que propuseste"))
if(t.c!=null)t.p(new C.bUX(t,k))
return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Tc,w)},
m(){var x=this.gnJ(),w=$.ab()
x.Z$=w
x.X$=0
x=this.gzu()
x.Z$=w
x.X$=0
this.a9()},
kP(d,e){return this.bhV(d,e)},
bhV(d,e){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p
var $async$kP=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(s.x){x=1
break}s.p(new C.bUY(s))
u=4
x=7
return A.d(d.$0(),$async$kP)
case 7:r=s.c
if(r==null){x=1
break}r.O(y.q).f.a3(A.c0(null,null,null,null,null,B.x,null,A.h(e,null,null,null,null,null,null,null),null,B.T,null,null,null,null,null,null,null,null,null,null))
r=s.c
r.toString
A.an(r,!1).an(!0)
u=2
x=6
break
case 4:u=3
p=t.pop()
if(s.c==null){x=1
break}s.p(new C.bUZ(s))
s.c.O(y.q).f.a3(A.c0(null,null,null,null,null,B.x,null,A.h("N\xe3o foi poss\xedvel guardar. Tenta novamente.",null,null,null,null,null,null,null),null,B.T,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$kP,w)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gnJ(),f=B.f.B(g.a.a)
f=A.aS(f," ","")
x=A.fA(A.aS(f,",","."))
w=B.e.gI(i.a.d.split(" "))
f=i.a
v=f.e
u=A.a5(22)
t=y.p
u=A.x(h,A.G(A.a([A.Y(A.w(A.a([F.abv,B.aJ,A.h(i.aXe(f.f),h,h,h,h,B.a3,h,h)],t),B.G,B.h,B.k),1),A.x(h,F.abw,B.q,h,h,new A.S(B.ey,h,h,A.a5(999),h,h,B.z),h,h,h,B.dR,h,h,h)],t),B.u,B.h,B.k,0,h),B.q,h,h,new A.S(B.am,h,h,u,h,h,B.z),h,h,h,B.j0,h,h,h)
f=A.a5(22)
s=A.a([],t)
for(r=0;q=i.d,p=q.length,r<p;++r){p=r===p-1?h:B.h4
q=q[r]
o=q.a
q=A.w(A.a([A.h(B.cl[A.e2(o)-1]+" "+A.av(o)+" "+B.b7[A.ap(o)-1],h,h,h,h,B.a3,h,h),A.h(q.b,h,h,h,h,B.K,h,h)],t),B.G,B.h,B.I)
o=i.d[r].a
n=i.e
if(n===$){n=i.e=i.a.r
m=n}else m=n
l=A.aA(o)===A.aA(n)&&A.ap(o)===A.ap(n)&&A.av(o)===A.av(n)?B.W:B.ar
if(A.aA(o)===A.aA(m)&&A.ap(o)===A.ap(m)&&A.av(o)===A.av(m))k=h
else{j=new A.bb(L.kI,1.5,B.ah,-1)
k=new A.dD(j,j,j,j)}o=A.aA(o)===A.aA(m)&&A.ap(o)===A.ap(m)&&A.av(o)===A.av(m)?H.vF:h
s.push(A.d5(B.bE,A.x(h,A.G(A.a([new A.bu(1,B.aj,q,h),A.x(h,o,B.q,h,h,new A.S(l,h,k,h,h,h,B.aq),h,24,h,h,h,h,24)],t),B.u,B.h,B.k,0,h),B.q,h,B.cQ,new A.S(h,h,p,h,h,h,B.z),h,h,h,h,h,h,h),B.a2,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.bV4(i,r),h,h,h,h,h,h,!1,B.b4))}f=A.x(h,A.w(s,B.u,B.h,B.k),B.q,h,h,new A.S(B.am,h,h,f,h,h,B.z),h,h,h,B.cJ,h,h,h)
f=A.w(A.a([A.h("DIAS LIVRES NA TUA AGENDA",h,h,h,h,B.aE,h,h),B.M,f],t),B.E,B.h,B.k)
s=i.a.y
s=A.a([s==null?"Mesmo pre\xe7o":"Mesmo pre\xe7o, "+A.aM(s,!1),"Outro pre\xe7o"],y.s)
q=i.gTS()?1:0
q=A.a([new E.Py(s,q,new C.bV5(i),h)],t)
if(i.gTS()){s=A.a5(26)
p=A.b0(B.y,1.5)
B.e.n(q,A.a([B.M,A.x(h,A.G(A.a([F.abd,B.ag,A.Y(A.cx(h,B.ad,!1,h,!0,B.x,h,A.cB(),g,h,h,h,h,h,2,F.Q_,B.a2,!0,h,!0,h,!1,h,B.aF,h,h,h,h,B.i2,h,h,h,1,h,h,!1,"\u2022",h,new C.bV6(i),h,h,h,!1,h,h,!1,h,!0,h,B.ap,h,h,h,h,h,h,h,h,h,h,h,B.bS,!0,B.az,h,B.b9,h,h,h,h),1),F.abp],t),B.u,B.h,B.k,0,h),B.q,h,h,new A.S(B.t,h,p,s,h,h,B.z),h,52,h,B.fk,h,h,h)],t))}g=A.w(q,B.E,B.h,B.k)
g=A.w(A.a([A.h("PRE\xc7O",h,h,h,h,B.aE,h,h),B.M,g],t),B.E,B.h,B.k)
s=i.gzu()
t=A.a([new E.Ol("Enviado, por responder","Enquanto "+w+" n\xe3o responder, podes mudar o dia ou cancelar.",h),u,f,g,A.w(A.a([A.h("MENSAGEM PARA "+w.toUpperCase(),h,h,h,h,B.aE,h,h),B.M,new E.ud(s,h,2,h,h)],t),B.E,B.h,B.k),A.h("Se "+w+" aceitar, o dia do pedido muda para este. O dia do evento n\xe3o muda sozinho.",h,h,h,h,B.bO,h,h)],t)
g=i.x
f=g?h:new C.bV7(i)
if(!g)if(i.gTS())g=x==null||x<=0
else g=!1
else g=!0
return E.aVK(d,t,new E.Ha("Cancelar",f,"Guardar",g?h:new C.bV8(i,x),1,h),new E.Ho("Editar outro dia",v,h))}}
C.bzC.prototype={}
C.a8q.prototype={
R(){return new C.aOK()}}
C.aOK.prototype={
ag(){this.av()
this.A6()},
A6(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p
var $async$A6=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r=$.Q().b
r===$&&A.b()
x=6
return A.d(r.S("quote_requests").ap(0,"id, status, people, message, event_date, location, cancelled_at, package_snapshot, start_time, end_time, created_at").W("wedding_id",t.a.c).W("partner_id",t.a.d).cO(0,"created_at",!1).ha(1).ck(),$async$A6)
case 6:s=e
if(t.c!=null)t.p(new C.cv2(t,s))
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
return A.m($async$A6,w)},
A9(d,e,f){return this.bhS(d,e,f)},
bhS(d,e,f){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$A9=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.p(new C.cv3(r))
u=4
q=$.Q().b
q===$&&A.b()
x=7
return A.d(q.aF(d,e,y.z),$async$A9)
case 7:x=8
return A.d(r.A6(),$async$A9)
case 8:q=r.c
if(q!=null)q.O(y.q).f.a3(A.c0(null,null,null,null,null,B.x,null,A.h(f,null,null,null,null,null,null,null),null,B.T,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 4:u=3
o=t.pop()
q=r.c
if(q!=null)q.O(y.q).f.a3(D.a9m)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.cv4(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$A9,w)},
b80(d){var x=J.a6(d),w=x.h(d,"event_date"),v=A.cP(A.p(w==null?"":w))
if(v!=null)return B.cl[A.e2(v)-1]+" "+A.av(v)+" "+B.b7[A.ap(v)-1]
x=A.y(x.h(d,"location"))
x=x==null?null:B.f.B(x)
return x==null?"":x},
UN(d){var x,w="location",v=J.a6(d),u=v.h(d,"event_date"),t=A.cP(A.p(u==null?"":u))
u=A.a([],y.s)
if(t!=null)u.push(B.cl[A.e2(t)-1]+" "+A.av(t)+" "+B.b7[A.ap(t)-1])
x=A.y(v.h(d,w))
x=x==null?null:B.f.B(x).length!==0
if(x===!0)u.push(B.f.B(A.Z(v.h(d,w))))
return B.e.a0(u,", ")},
t(b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8="package_snapshot",a9="Pedido de or\xe7amento",b0=a6.d
if(b0==null)return B.li
x=J.a6(b0)
w=A.Z(x.h(b0,"id"))
v=x.h(b0,"cancelled_at")==null
u=y.f
t=u.b(x.h(b0,a8))?u.a(x.h(b0,a8)):a7
u=t==null
s=!u
r=x.h(b0,"created_at")
q=A.cP(A.p(r==null?"":r))
p=A.y(x.h(b0,"status"))
if(p==null)p="pending"
if(s)r=(p==="pending"||p==="viewed")&&q!=null&&new A.aa(Date.now(),0,!1).fV(q.cY().dL(1728e8))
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
if(!v)e=D.a6X
else{switch(o){case"proposal_sent":x=a6.a.e?D.bRp:D.bRk
break
case"accepted":x=D.bRC
break
case"expired":x=new A.T(s?"Sem resposta em 48 h":"Expirado",D.eb)
break
case"declined":x=new A.T(a6.a.e?"Recusado":"Recusado pelo parceiro",D.eb)
break
default:if(a6.a.e)x=D.Hd
else{x=s?"\xc0 espera do parceiro, at\xe9 48 h":"Enviado, \xe0 espera da resposta"
x=new A.T(x,s?D.kD:D.eb)}break}e=x}d=e.a
a0=a7
a1=e.b
a0=a1
a2=d
a3=A.a([],y.l)
x=!a6.e
if(x&&a6.a.e&&m){a3.push(new C.ij("Recusar",new C.cv6(a6,w),!1))
if(s)a3.push(new C.ij("Aceitar",new C.cv7(a6,w),!0))
else a3.push(new C.ij("Enviar proposta",new C.cv8(a6,b1,w,b0,f,g,l,k),!0))}else if(x&&!a6.a.e&&n){if(s)a3.push(new C.ij("Cancelar pedido",new C.cv9(a6,w),!1))
a3.push(new C.ij("Editar pedido",new C.cva(a6,b1,w,b0,l,k,o,i,h),!1))}x=s?B.E8:B.oe
v=a6.a.y
u=s?"Pedido de reserva":a9
r=a6.UN(b0).length===0?a7:a6.UN(b0)
a4=A.a([],y.L)
if(l!=null)a4.push(new A.T("Pessoas",A.p(l)))
if(g!=null)a4.push(new A.T("Hora",g))
if(o==="expired"&&s)a5=a6.a.e?"N\xe3o respondeste em 48 h e o pedido ficou sem efeito.":"O parceiro n\xe3o respondeu em 48 h e o pedido ficou sem efeito. Se pagaste ao pedir, o valor \xe9 libertado no cart\xe3o."
else if(k==null||k.length===0)a5=s&&m&&!a6.a.e?"Se n\xe3o aceitar em 48 h, o pedido fica sem efeito e o sinal \xe9 libertado.":a7
else a5="\xab"+k+"\xbb"
return C.m6(a3,a7,v,u,x,a7,a5,a7,a4,a2,r,f,a0)}}
C.bkl.prototype={
$3$1(d,e,f,g){return O.dad(d,null,!1,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
var z=a.updateTypes(["E<~>()","OK(M)","OI(M)"])
C.cMc.prototype={
$2(d,e){return J.lA(this.a,new C.cMd(d,e))},
$S:404}
C.cMd.prototype={
$1(d){var x=J.a6(d)
return J.o(x.h(d,"type"),this.a)&&J.o(x.h(d,"status"),this.b)},
$S:62}
C.bL2.prototype={
$0(){var x,w=this.b
w.w=this.c
x=this.a
w.x=x.c
w.y=x.b
w.z=x.a},
$S:0}
C.bL3.prototype={
$1(d){return d.a===this.a.a.d},
$S:95}
C.bL4.prototype={
$1(d){return d.length!==0},
$S:6}
C.bL5.prototype={
$0(){var x=this,w=x.b
if(w.length===0)w=x.c
return A.QF(x.a,x.d,w,null,null)},
$S:0}
C.bL6.prototype={
$0(){var x=null,w=this.a.O(y.q).f,v=this.b
w.a3(A.c0(x,x,x,x,x,B.x,x,A.h(v==null?"Podes pagar mais tarde nas Reservas.":"Podes pagar at\xe9 "+A.av(v)+" "+B.b7[A.ap(v)-1]+", nas Reservas.",x,x,x,x,x,x,x),x,B.T,x,x,x,x,x,x,x,x,x,x))},
$S:0}
C.bL7.prototype={
$0(){var x=this,w=null,v=x.a.x
v.toString
v=A.Z(J.i(v,"id"))
A.ac(x.b).ad("/pay",new A.ou(v,x.c,"final_payment",x.d,w,w,w,!1,w,w,w,w,w,w,w),y.X)},
$S:0}
C.bL8.prototype={
$0(){return A.ac(this.a).ad("/partner-requests",null,y.X)},
$S:0}
C.bOr.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bOp.prototype={
$0(){return this.a.e=!0},
$S:0}
C.bOq.prototype={
$0(){return this.a.e=!1},
$S:0}
C.bOs.prototype={
$0(){return this.a.zf("cancel_booking_change",A.R(["p_id",this.b],y.N,y.z),"Cancelado.")},
$S:0}
C.bOt.prototype={
$0(){return this.a.rs(this.b)},
$S:0}
C.bOu.prototype={
$0(){return this.a.zf("respond_booking_change",A.R(["p_id",this.b,"p_accept",!1],y.N,y.z),"Recusaste.")},
$S:0}
C.bOv.prototype={
$0(){return this.a.zf("respond_booking_change",A.R(["p_id",this.b,"p_accept",!0],y.N,y.z),"Aceite.")},
$S:0}
C.cHC.prototype={
$0(){return this.a.$1(J.i(this.b,this.c))},
$S:0}
C.cHD.prototype={
$0(){return this.a},
$S:221}
C.cHE.prototype={
$1(d){var x=J.a6(d)
if(x.h(d,"cancelled_at")==null)x=J.o(x.h(d,"status"),"pending")||J.o(x.h(d,"status"),"viewed")
else x=!1
return x},
$S:39}
C.b0V.prototype={
$2(d,e){var x=null
return A.x(x,A.G(A.a([A.Y(A.h(d,x,x,x,x,B.K,x,x),1),A.h(e,x,x,x,x,B.bI,x,x)],y.p),B.u,B.h,B.k,0,x),B.q,x,x,P.pL,x,x,x,B.eD,x,x,x)},
$S:114}
C.cVR.prototype={
$1(d){var x=this
return new C.OK(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,null)},
$S:z+1}
C.bVq.prototype={
$0(){return this.a.w=!0},
$S:0}
C.bVr.prototype={
$0(){return this.a.w=!1},
$S:0}
C.bVA.prototype={
$1(d){var x=this.a
return x.p(new C.bVz(x,d))},
$S:11}
C.bVz.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bVB.prototype={
$1(d){var x=this.a
return x.p(new C.bVy(x,d))},
$S:3}
C.bVy.prototype={
$0(){var x=this.b
this.a.gRr(0).sbw(0,x)
return x},
$S:0}
C.bVC.prototype={
$1(d){var x=this.a
return x.p(new C.bVx(x,d))},
$S:3}
C.bVx.prototype={
$0(){var x=this.a.gRq(),w=this.b
if(w==="Sem fim")w=""
x.sbw(0,w)
return w},
$S:0}
C.bVD.prototype={
$0(){var x=0,w=A.n(y.H),v,u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.d(A.h2(!0,new C.bVv(t),u.b,y.y),$async$$0)
case 3:if(e!==!0||t.c==null){x=1
break}x=4
return A.d(t.kP(new C.bVw(t),"Pedido cancelado."),$async$$0)
case 4:case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
C.bVv.prototype={
$1(d){var x=null
return new A.eV(D.cg3,A.h(this.a.a.d+" \xe9 avisado. Se havia sinal cativo, \xe9 libertado.",x,x,x,x,x,x,x),A.a([new A.ao(A.cU(B.tl,x,x,new C.bVs(d),x,x),x),new A.ao(A.bA(D.cf3,new C.bVt(d),x),x)],y.p),x)},
$S:19}
C.bVs.prototype={
$0(){return A.an(this.a,!1).an(!1)},
$S:0}
C.bVt.prototype={
$0(){return A.an(this.a,!1).an(!0)},
$S:0}
C.bVw.prototype={
$0(){var x=$.Q().b
x===$&&A.b()
return x.aF("cancel_quote_request",A.R(["p_id",this.a.a.c],y.N,y.z),y.H)},
$S:124}
C.bVE.prototype={
$0(){var x=this.a
return x.kP(new C.bVu(x),"Pedido atualizado.")},
$S:0}
C.bVu.prototype={
$0(){var x,w,v,u,t,s=$.Q().b
s===$&&A.b()
x=this.a
w=x.a.c
v=x.gDi()
u=B.f.B(x.gzu().a.a)
if(u.length===0)u=null
t=B.f.B(x.gRr(0).a.a)
if(t.length===0)t=null
x=B.f.B(x.gRq().a.a)
return s.aF("update_quote_request",A.R(["p_id",w,"p_people",v,"p_message",u,"p_start",t,"p_end",x.length===0?null:x],y.N,y.z),y.H)},
$S:124}
C.cVL.prototype={
$1(d){var x=this
return new C.OI(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,null)},
$S:z+2}
C.bUV.prototype={
$1(d){return d.a.fV(this.b)&&!B.e.bT(this.c,new C.bUU(this.a,d))},
$S:251}
C.bUU.prototype={
$1(d){return this.a.arL(d,this.b.a)},
$S:113}
C.bUW.prototype={
$1(d){var x=this.a
return x.arL(d.a,x.a.r)},
$S:251}
C.bUX.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bUY.prototype={
$0(){return this.a.x=!0},
$S:0}
C.bUZ.prototype={
$0(){return this.a.x=!1},
$S:0}
C.bV4.prototype={
$0(){var x=this.a
return x.p(new C.bV3(x,this.b))},
$S:0}
C.bV3.prototype={
$0(){var x=this.a
return x.e=x.d[this.b].a},
$S:0}
C.bV5.prototype={
$1(d){var x=this.a
return x.p(new C.bV2(x,d))},
$S:11}
C.bV2.prototype={
$0(){return this.a.f=this.b===1},
$S:0}
C.bV6.prototype={
$1(d){return this.a.p(new C.bV1())},
$S:3}
C.bV1.prototype={
$0(){},
$S:0}
C.bV7.prototype={
$0(){var x=this.a
return x.kP(new C.bV0(x),"Cancelado.")},
$S:0}
C.bV0.prototype={
$0(){var x=$.Q().b
x===$&&A.b()
return x.aF("cancel_booking_change",A.R(["p_id",this.a.a.c],y.N,y.z),y.H)},
$S:124}
C.bV8.prototype={
$0(){var x=this.a
return x.kP(new C.bV_(x,this.b),"Outro dia atualizado.")},
$S:0}
C.bV_.prototype={
$0(){var x,w,v,u,t,s,r=$.Q().b
r===$&&A.b()
x=this.a
w=x.a.c
v=x.ga2G()
u=B.f.aP(B.j.k(A.ap(x.ga2G())),2,"0")
t=B.f.aP(B.j.k(A.av(x.ga2G())),2,"0")
s=B.f.B(x.gzu().a.a)
if(s.length===0)s=null
x=x.gTS()?this.b:0
return r.aF("update_booking_change",A.R(["p_id",w,"p_to",""+A.aA(v)+"-"+u+"-"+t,"p_message",s,"p_price",x],y.N,y.z),y.H)},
$S:124}
C.cv2.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cv3.prototype={
$0(){return this.a.e=!0},
$S:0}
C.cv4.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cv6.prototype={
$0(){return this.a.A9("decline_quote_request",A.R(["p_quote_request_id",this.b],y.N,y.z),"Pedido recusado.")},
$S:0}
C.cv7.prototype={
$0(){return this.a.A9("accept_package_request",A.R(["p_quote_request_id",this.b],y.N,y.z),"Pedido aceite.")},
$S:0}
C.cv8.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:r=v.a
q=r.a
p=q.c
q=q.f
u=v.d
t=r.b80(u)
u=A.a([r.UN(u)],y.s)
s=v.f
if(s!=null)u.push(s)
s=v.r
if(s!=null)u.push(A.p(s)+" pessoas")
x=4
return A.d(E.a_X(v.b,q,p,t,null,v.c,new A.a7(u,new C.cv5(),y.U).a0(0,", "),v.w,v.e),$async$$0)
case 4:x=e?2:3
break
case 2:x=5
return A.d(r.A6(),$async$$0)
case 5:case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
C.cv5.prototype={
$1(d){return d.length!==0},
$S:6}
C.cv9.prototype={
$0(){return this.a.A9("cancel_quote_request",A.R(["p_id",this.b],y.N,y.z),"Pedido cancelado.")},
$S:0}
C.cva.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=v.a
s=t.a
r=s.f
q=s.r
if(q==null)q="Evento"
s=s.w
if(s==null)s=t.UN(v.d)
u=v.e
if(u==null){t.a.toString
u=null}if(u==null)u=1
t.a.toString
x=4
return A.d(C.cVQ(v.b,v.x,s,null,q,v.r==="proposal_sent",v.f,r,u,v.c,v.w),$async$$0)
case 4:x=e?2:3
break
case 2:x=5
return A.d(t.A6(),$async$$0)
case 5:case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1};(function installTearOffs(){var x=a._instance_0u
x(C.acg.prototype,"ga5v","TI",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.P,[C.km,C.jF,C.kC,C.ij,C.bzC,C.bkl])
x(A.cS,[C.cMc,C.b0V])
x(A.bE,[C.cMd,C.bL3,C.bL4,C.cHE,C.cVR,C.bVA,C.bVB,C.bVC,C.bVv,C.cVL,C.bUV,C.bUU,C.bUW,C.bV5,C.bV6,C.cv5])
w(C.a1_,A.dJ)
w(C.acg,A.dE)
x(A.bY,[C.bL2,C.bL5,C.bL6,C.bL7,C.bL8,C.bOr,C.bOp,C.bOq,C.bOs,C.bOt,C.bOu,C.bOv,C.cHC,C.cHD,C.bVq,C.bVr,C.bVz,C.bVy,C.bVx,C.bVD,C.bVs,C.bVt,C.bVw,C.bVE,C.bVu,C.bUX,C.bUY,C.bUZ,C.bV4,C.bV3,C.bV2,C.bV1,C.bV7,C.bV0,C.bV8,C.bV_,C.cv2,C.cv3,C.cv4,C.cv6,C.cv7,C.cv8,C.cv9,C.cva])
x(A.J,[C.RE,C.OK,C.OI,C.a8q])
x(A.a2,[C.aES,C.aGY,C.aGX,C.aOK])
w(C.aoL,A.H)
w(C.IN,A.ft)})()
A.bI(b.typeUniverse,JSON.parse('{"a1_":{"J":[],"e":[],"f":[]},"acg":{"a2":["a1_"]},"RE":{"J":[],"e":[],"f":[]},"aES":{"a2":["RE"]},"aoL":{"H":[],"e":[],"f":[]},"OK":{"J":[],"e":[],"f":[]},"OI":{"J":[],"e":[],"f":[]},"aGY":{"a2":["OK"]},"aGX":{"a2":["OI"]},"a8q":{"J":[],"e":[],"f":[]},"aOK":{"a2":["a8q"]}}'))
var y=(function rtii(){var x=A.D
return{M:x("E<t<hW>>"),l:x("r<ij>"),g:x("r<aa>"),r:x("r<+(aa,c)>"),L:x("r<+(c,c)>"),s:x("r<c>"),I:x("r<jz>"),p:x("r<e>"),R:x("r<kC>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dL"),S:x("fz<@>"),o:x("+booked,bookingIds,pending,rows(W,t<c>,v,t<kC>)"),N:x("c"),_:x("a7<+(aa,c)>"),U:x("a7<c>"),q:x("dl"),y:x("B"),z:x("@"),O:x("t<@>?"),X:x("P?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.L7=new C.bkl()
D.kD=new C.IN(0,"pending")
D.ajT=new C.IN(1,"urgent")
D.kE=new C.IN(2,"done")
D.kF=new C.IN(3,"doneLine")
D.eb=new C.IN(4,"neutral")
D.bzP=x([],A.D("r<jF>"))
D.LB=new C.km(!1,D.bzP)
D.auz=new A.X(4,3,4,8)
D.aDZ=new A.aZ(B.hk,20,B.t,null,null,null)
D.aEc=new A.aZ(B.cz,14,B.Z,null,null,null)
D.aCW=new A.b3(57489,"HeroiconsSolid",null,!1)
D.aES=new A.aZ(D.aCW,16,B.W,null,null,null)
D.aEZ=new A.aZ(B.hk,12,B.c8,null,null,null)
D.l_=x([],y.l)
D.bA0=x([],y.R)
D.bzD=x([],y.r)
D.bRk=new A.T("Proposta recebida",D.kE)
D.bRp=new A.T("Proposta enviada",D.eb)
D.bRC=new A.T("Aceite",D.kE)
D.bRD=new A.T("Aceite",D.kF)
D.a6X=new A.T("Cancelado",D.eb)
D.Hd=new A.T("Por responder",D.kD)
D.bSn=new A.T("Recusado",D.eb)
D.bUE=new A.Cv([null,B.dB,B.dP,B.dP,null])
D.bUF=new A.Cv([B.W,B.dB,B.dP,B.dP,null])
D.bUG=new A.Cv([null,B.ey,B.c8,B.Z,null])
D.cg9=new A.C("Ainda n\xe3o h\xe1 uma reserva aceite nesta conversa.",null,null,null,null,null,null,null,null,null)
D.a9h=new A.bL(D.cg9,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c9D=new A.C("N\xe3o foi poss\xedvel concluir. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.a9m=new A.bL(D.c9D,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.cif=new A.C("N\xe3o foi poss\xedvel enviar o anexo. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.a9n=new A.bL(D.cif,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c3I=new A.O(!0,B.Z,null,null,null,null,12,B.b6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cci=new A.C("O dia e o local v\xeam do evento: mudam-se nas Defini\xe7\xf5es do evento.",null,B.bO,null,null,null,null,null,null,null)
D.cf3=new A.C("Cancelar pedido",null,null,null,null,null,null,null,null,null)
D.cg3=new A.C("Cancelar o pedido?",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["rbjUO6X9oPzDBcYd6TFjd53S184="]=a.current})($__dart_deferred_initializers__);