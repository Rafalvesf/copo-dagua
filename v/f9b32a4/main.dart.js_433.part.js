((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,I,K,L,M,H,N,E,F,O,G,C={km:function km(d,e){this.a=d
this.b=e},
Qq(d){var x=0,w=A.n(y.T),v,u,t,s,r,q,p,o,n
var $async$Qq=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=3
return A.d(A.amo(null,d),$async$Qq)
case 3:u=$.Q().b
u===$&&A.b()
x=4
return A.d(u.S("bookings").ap(0,"status, total_amount, deposit_amount, payments(type, status)").W("proposal_id",d).cH(0,"created_at",!1).ha(1).ck(),$async$Qq)
case 4:t=f
if(t==null){v=null
x=1
break}u=J.a7(t)
s=A.x(u.h(t,"status"))
if(s==null)s=""
if(B.f.b3(s,"cancelled")||s==="expired"){v="cancelled"
x=1
break}r=y.O.a(u.h(t,"payments"))
q=new C.cMN(r==null?B.ai:r)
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
return A.m($async$Qq,w)},
cMN:function cMN(d){this.a=d},
cMO:function cMO(d,e){this.a=d
this.b=e},
b16(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){return new C.jF(l,j,k,s,r,o,q,p,n,m,i,g,h,f,e,d)},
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
d6G(d,e,f,g,h){return new C.a12(d,f,h,g,e,null)},
d2z(d){return B.cl[A.e2(d)-1]+" "+A.aw(d)+" "+B.b8[A.ap(d)-1]},
a12:function a12(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.a=i},
acm:function acm(){var _=this
_.z=_.y=_.x=_.w=null
_.d=$
_.c=_.a=null},
bLh:function bLh(d,e,f){this.a=d
this.b=e
this.c=f},
bLi:function bLi(d){this.a=d},
bLj:function bLj(){},
bLk:function bLk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bLl:function bLl(d,e){this.a=d
this.b=e},
bLm:function bLm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bLn:function bLn(d){this.a=d},
dha(d,e){var x
if(e==null)return""
if(d==="date"){x=A.cQ(e)
if(x!=null)return B.cl[A.e2(x)-1]+" "+A.aw(x)+" "+B.b8[A.ap(x)-1]}if(d==="people")return e+" pessoas"
return e},
RD:function RD(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aF4:function aF4(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
bOG:function bOG(d,e){this.a=d
this.b=e},
bOE:function bOE(d){this.a=d},
bOF:function bOF(d){this.a=d},
bOH:function bOH(d,e){this.a=d
this.b=e},
bOI:function bOI(d,e){this.a=d
this.b=e},
bOJ:function bOJ(d,e){this.a=d
this.b=e},
bOK:function bOK(d,e){this.a=d
this.b=e},
dhw(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.a5(22),k=y.p,j=A.a([],k)
for(x=J.a7(d),w=0;w<x.gA(d);++w){v=w===x.gA(d)-1?m:B.h3
u=new A.b6(12,12)
u=A.y(m,D.aEc,B.q,m,m,new A.S(B.c8,m,m,new A.cy(u,u,u,u),m,m,B.z),m,44,m,m,m,m,44)
t=A.a([A.h(x.h(d,w).a,m,m,m,m,B.a3,m,m)],k)
if(x.h(d,w).b.length!==0)t.push(A.h(x.h(d,w).b,m,m,m,m,B.K,m,m))
t=A.w(t,B.G,B.h,B.k)
s=x.h(d,w)
r=new A.b6(999,999)
if(x.h(d,w).f==null)q=m
else{q=x.h(d,w).f
q.toString
p=new A.bc(q,1.5,B.ah,-1)
q=new A.dE(p,p,p,p)}o=x.h(d,w)
n=x.h(d,w)
j.push(A.d5(B.bF,A.y(m,A.H(A.a([u,B.ae,new A.bw(1,B.al,t,m),B.a9,A.y(m,A.h(o.c,m,m,m,m,new A.O(!0,n.e,m,m,m,m,12,B.F,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m),B.q,m,m,new A.S(s.d,m,q,new A.cy(r,r,r,r),m,m,B.z),m,m,m,B.j_,m,m,m),B.b7,B.is],k),B.u,B.h,B.k,0,m),B.q,m,B.iO,new A.S(m,m,v,m,m,m,B.z),m,m,m,B.eE,m,m,m),B.a2,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new C.cIc(e,d,w),m,m,m,m,m,m,!1,B.b4))}return A.y(m,A.w(j,B.u,B.h,B.k),B.q,m,m,new A.S(B.ak,m,m,l,m,m,B.z),m,m,m,B.cJ,m,m,m)},
dLk(d,e,f){var x,w=null,v="Cancelado",u=B.f.cW(d,", "),t=u<0,s=t?d:B.f.ac(d,0,u),r=t?"":B.f.bE(d,u+2)
if(e!=null){t=A.x(J.i(e,"status"))
switch(t==null?"":t){case"confirmed":t=new C.kD(s,r,"Reservado",B.dE,B.dQ,w,"")
break
case"completed":t=new C.kD(s,r,"Conclu\xeddo",B.ez,B.c8,w,"")
break
case"awaiting_deposit":t=new C.kD(s,r,"Aceite",B.t,B.y,B.dP,"")
break
default:t=new C.kD(s,r,v,B.ez,B.c8,w,"")
break}return t}t=f==null
x=A.x(t?w:J.i(f,"status"))
if(x==null)x=""
if((t?w:J.i(f,"cancelled_at"))!=null)return new C.kD(s,r,v,B.ez,B.c8,w,"")
A:{if("proposal_sent"===x){t=new C.kD(s,r,"Proposta",B.t,B.y,B.dP,"")
break A}if("pending"===x||"viewed"===x){t=new C.kD(s,r,"Pedido",B.t,B.y,B.dP,"")
break A}if("accepted"===x){t=new C.kD(s,r,"Aceite",B.dE,B.dQ,w,"")
break A}t=new C.kD(s,r,"Sem resposta",B.ez,B.c8,w,"")
break A}return t},
alC(d,e,f){return C.dLl(d,e,f)},
dLl(a4,a5,a6){var x=0,w=A.n(y.o),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$alC=A.j(function(a7,a8){if(a7===1){t.push(a8)
x=u}for(;;)switch(x){case 0:if(a6.length===0){v=new A.aht([0,B.ac,0,D.bAi])
x=1
break}s=B.ai
r=B.ai
u=4
q=$.Q().b
q===$&&A.b()
x=7
return A.d(q.S("bookings").ap(0,"id, wedding_id, status, total_amount").W("partner_id",a5).dS("wedding_id",a6),$async$alC)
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
return A.d(q.S("quote_requests").ap(0,"id, wedding_id, status, cancelled_at, created_at").W("partner_id",a5).dS("wedding_id",a6).cH(0,"created_at",!1),$async$alC)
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
j=J.a7(k)
i=A.X(j.h(k,"wedding_id"))
h=A.x(j.h(k,"status"))
if(h==null)h=""
if(!n.aw(0,i)||h==="confirmed"||h==="completed")n.j(0,i,k)}g=A.F(q,o)
for(o=J.bg(r,o),m=A.u(o),o=new A.af(o,o.gA(o),m.i("af<U.E>")),m=m.i("U.E");o.q();){l=o.d
if(l==null)l=m.a(l)
g.bM(0,A.X(J.i(l,"wedding_id")),new C.cId(l))}o=n.$ti
q=A.eI(new A.bB(n,o.i("bB<1>")),q)
m=g.$ti
q.n(0,new A.bB(g,m.i("bB<1>")))
f=A.W(q,A.u(q).c)
q=A.a([],y.R)
for(l=f.length,e=0;e<f.length;f.length===l||(0,A.I)(f),++e){i=f[e]
k=a4.h(0,i)
if(k==null)k="Evento"
k=C.dLk(k,n.h(0,i),g.h(0,i))
q.push(new C.kD(k.a,k.b,k.c,k.d,k.e,k.f,i))}for(o=o.i("c5<2>"),l=new A.c5(n,n.r,n.e,o),k=y.s,d=0;l.q();){j=l.d
a0=J.a7(j)
if(B.e.u(A.a(["confirmed","completed","awaiting_deposit"],k),a0.h(j,"status"))){j=A.ay(a0.h(j,"total_amount"))
d+=j==null?0:j}}m=m.i("cp<2>")
a1=new A.a6(new A.cp(g,m),new C.cIe(),m.i("a6<z.E>")).gA(0)
k=A.a([],k)
for(o=new A.c5(n,n.r,n.e,o);o.q();)k.push(A.X(J.i(o.d,"id")))
v=new A.aht([d,k,a1,q])
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$alC,w)},
kD:function kD(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cIc:function cIc(d,e,f){this.a=d
this.b=e
this.c=f},
cId:function cId(d){this.a=d},
cIe:function cIe(){},
dJN(d){var x,w,v=new A.aa(Date.now(),0,!1),u=B.j.aM(A.br(A.aB(v),A.ap(v),A.aw(v)).c9(A.br(A.aB(d),A.ap(d),A.aw(d))).a,864e8)
if(u===0)return"Hoje"
if(u===1)return"Ontem"
x=B.b8[A.ap(d)-1]
w=A.aB(d)===A.aB(v)?"":" "+A.aB(d)
return""+A.aw(d)+" "+x+w},
dj2(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=y.p,k=A.a([],l)
for(x=g!=null,w=0;w<f.length;++w){v=f[w]
u=v.r
t=u.cY()
s=w===0
r=s?m:f[w-1].r.cY()
if(r==null||A.aB(r)!==A.aB(t)||A.ap(r)!==A.ap(t)||A.aw(r)!==A.aw(t)){s=s?0:8
q=new A.b6(999,999)
k.push(new A.N(new A.Y(0,s,0,12),new A.eC(B.H,m,m,A.y(m,A.h(C.dJN(t),m,m,m,m,B.zw,m,m),B.q,m,m,new A.S(B.ez,m,m,new A.cy(q,q,q,q),m,m,B.z),m,m,m,N.NM,m,m,m),m),m))}p=e.$1(v)
s=p?B.e7:B.bk
k.push(new A.dn(s,m,m,d.$2(v,p),m))
o=!1
if(p){if(x){s=g.a
q=u.a
if(s>=q)u=s===q&&g.b<u.b
else u=!0
u=!u}else u=o
o=u}u=p?B.e7:B.bk
s=B.f.aP(B.j.k(A.hp(t)),2,"0")
q=B.f.aP(B.j.k(A.hc(t)),2,"0")
s=A.a([A.h(s+":"+q,m,m,m,m,D.c4_,m,m)],l)
if(p){q=o?"Vista":"Enviada"
n=o?D.aF5:D.aEr
B.e.n(s,A.a([B.dH,new A.kx(new A.pU(m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,q,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.a7,m,m,m,m),!1,!1,m,!1,!1,n,m)],l))}k.push(new A.N(D.auN,new A.dn(u,m,m,A.H(s,B.u,B.h,B.I,0,m),m),m))}return k},
m5(d,e,f,g,h,i,j,k,l,m,n,o,p){return new C.aoU(g,o,n,k,e,d,f,h,l,j,m,p,null)},
ik:function ik(d,e,f){this.a=d
this.b=e
this.c=f},
aoU:function aoU(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
b17:function b17(){},
IL:function IL(d,e){this.a=d
this.b=e},
cWu(d,e,f,g,h,i,j,k,l,m,n){var x=0,w=A.n(y.y),v
var $async$cWu=A.j(function(o,p){if(o===1)return A.k(p,w)
for(;;)switch(x){case 0:x=3
return A.d(A.bO(null,new C.cWv(m,k,h,f,l,g,j,i,n,e),!1,d,!0,!0,null,y.y),$async$cWu)
case 3:v=p===!0
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cWu,w)},
cWo(d,e,f,g,h,i,j,k,l){var x=0,w=A.n(y.y),v
var $async$cWo=A.j(function(m,n){if(m===1)return A.k(n,w)
for(;;)switch(x){case 0:x=3
return A.d(A.bO(null,new C.cWp(e,j,k,g,l,h,i,f),!1,d,!0,!0,null,y.y),$async$cWo)
case 3:v=n===!0
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cWo,w)},
cWv:function cWv(d,e,f,g,h,i,j,k,l,m){var _=this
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
OH:function OH(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
aHa:function aHa(){var _=this
_.r=_.f=_.e=_.d=$
_.w=!1
_.c=_.a=null},
bVF:function bVF(d){this.a=d},
bVG:function bVG(d){this.a=d},
bVP:function bVP(d){this.a=d},
bVO:function bVO(d,e){this.a=d
this.b=e},
bVQ:function bVQ(d){this.a=d},
bVN:function bVN(d,e){this.a=d
this.b=e},
bVR:function bVR(d){this.a=d},
bVM:function bVM(d,e){this.a=d
this.b=e},
bVS:function bVS(d,e){this.a=d
this.b=e},
bVK:function bVK(d){this.a=d},
bVH:function bVH(d){this.a=d},
bVI:function bVI(d){this.a=d},
bVL:function bVL(d){this.a=d},
bVT:function bVT(d){this.a=d},
bVJ:function bVJ(d){this.a=d},
cWp:function cWp(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
OF:function OF(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aH9:function aH9(d){var _=this
_.d=d
_.w=_.r=_.f=_.e=$
_.x=!1
_.c=_.a=null},
bV9:function bV9(d,e,f){this.a=d
this.b=e
this.c=f},
bV8:function bV8(d,e){this.a=d
this.b=e},
bVa:function bVa(d){this.a=d},
bVb:function bVb(d,e){this.a=d
this.b=e},
bVc:function bVc(d){this.a=d},
bVd:function bVd(d){this.a=d},
bVj:function bVj(d,e){this.a=d
this.b=e},
bVi:function bVi(d,e){this.a=d
this.b=e},
bVk:function bVk(d){this.a=d},
bVh:function bVh(d,e){this.a=d
this.b=e},
bVl:function bVl(d){this.a=d},
bVg:function bVg(){},
bVm:function bVm(d){this.a=d},
bVf:function bVf(d){this.a=d},
bVn:function bVn(d,e){this.a=d
this.b=e},
bVe:function bVe(d,e){this.a=d
this.b=e},
bzQ:function bzQ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dcr(d,e,f,g,h,i,j){return new C.a8v(d,i,j,h,g,f,e,null)},
a8v:function a8v(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.y=j
_.a=k},
aOX:function aOX(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cvy:function cvy(d,e){this.a=d
this.b=e},
cvz:function cvz(d){this.a=d},
cvA:function cvA(d){this.a=d},
cvC:function cvC(d,e){this.a=d
this.b=e},
cvD:function cvD(d,e){this.a=d
this.b=e},
cvE:function cvE(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
cvB:function cvB(){},
cvF:function cvF(d,e){this.a=d
this.b=e},
cvG:function cvG(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
bkx:function bkx(){}},D,P
J=c[1]
A=c[0]
B=c[2]
I=c[209]
K=c[405]
L=c[230]
M=c[335]
H=c[304]
N=c[359]
E=c[116]
F=c[340]
O=c[117]
G=c[210]
C=a.updateHolder(c[77],C)
D=c[206]
P=c[193]
C.km.prototype={
ay_(d,e){var x=d==null?this.a:d
return new C.km(x,e==null?this.b:e)},
io(d){return this.ay_(d,null)},
t6(d){return this.ay_(null,d)}}
C.jF.prototype={}
C.a12.prototype={
P(){return new C.acm()}}
C.acm.prototype={
ah(){this.av()
this.zl()},
zl(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j
var $async$zl=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r={}
q=$.Q()
p=q.b
p===$&&A.b()
x=6
return A.d(p.S("bookings").ap(0,"id, wedding_id, event_date, status, total_amount, deposit_amount, people, cancelled_at").W("id",t.a.d).ck(),$async$zl)
case 6:s=e
r.a=r.b=r.c=null
x=s!=null?7:8
break
case 7:v=10
j=r
x=13
return A.d(q.b.S("payments").ap(0,"id, amount, due_at, status").W("booking_id",t.a.d).BK("type","deposit").cH(0,"created_at",!1).ha(1).ck(),$async$zl)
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
return A.d(q.S("reviews").ap(0,"rating, comment").W("booking_id",t.a.d).ck(),$async$zl)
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
return A.d(q.S("events").ap(0,"event_type, ceremony_time, venue, location").W("id",A.X(J.i(s,"wedding_id"))).ck(),$async$zl)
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
case 22:case 8:if(t.c!=null)t.p(new C.bLh(r,t,s))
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
return A.m($async$zl,w)},
TI(){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$TI=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m=null
u=4
x=7
return A.d(s.gR().a0(0,$.iO().gdB(),y.M),$async$TI)
case 7:r=e
m=A.eM(J.dW(r,new C.bLi(s)))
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
if(b3==null)return B.lk
x=J.a7(b3)
w=x.h(b3,"event_date")
v=A.cQ(A.p(w==null?"":w))
w=a6.z
u=A.xr(A.x(w==null?a7:J.i(w,"event_type"))).c
w=a6.z
w=A.x(w==null?a7:J.i(w,"ceremony_time"))
t=w==null?a7:B.f.B(w)
w=a6.z
w=A.x(w==null?a7:J.i(w,"venue"))
s=w==null?a7:B.f.B(w)
if(s==null)s=""
w=a6.z
w=A.x(w==null?a7:J.i(w,"location"))
r=w==null?a7:B.f.B(w)
if(r==null)r=""
q=new A.a6(A.a([s,r],y.s),new C.bLj(),y.U).a_(0,", ")
w=A.ay(x.h(b3,"people"))
p=w==null?a7:B.l.G(w)
o=A.ay(x.h(b3,"total_amount"))
if(o==null)o=0
w=a6.x
n=A.ay(w==null?a7:J.i(w,"amount"))
if(n==null)n=0
w=a6.x
w=w==null?a7:J.i(w,"due_at")
w=A.cQ(A.p(w==null?"":w))
m=w==null?a7:w.cY()
w=a6.x
l=J.o(w==null?a7:J.i(w,"status"),"paid")
k=a6.a.r
w=v==null
if(w)j=""
else{i=C.d2z(v)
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
if(!g)e.push(new C.ik("Como chegar",new C.bLk(b4,s,u,r),!1))
if(!a6.a.f)e.push(new C.ik(a8,a6.ga5v(),!0))
return C.m5(e,a7,i,"Amanh\xe3",B.f_,a7,w,a7,G.iu,x,f,h,D.ec)
case"review":x=a6.y
x=A.ay(x==null?a7:J.i(x,"rating"))
d=x==null?a7:B.l.G(x)
if(a6.a.f){x=d==null
if(x)i="\xc0 espera da avalia\xe7\xe3o"
else{i=d===1?"estrela":a9
i="Recebeste "+A.p(d)+" "+i}x=x?D.ec:D.kE
w=w?u:u+", "+C.d2z(v)
h=a6.a.w
g=a6.y
g=A.x(g==null?a7:J.i(g,"comment"))
if((g==null?a7:B.f.B(g).length!==0)===!0){g=a6.y
g.toString
g="\xab"+B.f.B(A.X(J.i(g,"comment")))+"\xbb"}else g=a7
return C.m5(D.l0,a7,h,"Avalia\xe7\xe3o",B.f0,a7,g,a7,G.iu,i,w,k,x)}a0=w?a7:v.dO(2592e9)
x=d==null
i=!x
if(i){h=d===1?"estrela":a9
h="Avaliaste com "+A.p(d)+" "+h}else h=a0==null?"Por avaliar":"Avalia at\xe9 "+A.aw(a0)+" "+B.b8[A.ap(a0)-1]
i=i?D.kE:D.kD
w=w?u:u+", "+C.d2z(v)
g=a6.a.w
f=x?"A tua avalia\xe7\xe3o ajuda outros organizadores.":a7
return C.m5(x?A.a([new C.ik("Avaliar",a6.ga5v(),!0)],y.l):D.l0,a7,g,"Como correu?",B.f0,a7,f,a7,G.iu,h,w,k,i)
case"final_due":a1=new A.aa(Date.now(),0,!1)
x=m==null
a2=x?a7:B.j.aM(A.br(A.aB(m),A.ap(m),A.aw(m)).c9(A.br(A.aB(a1),A.ap(a1),A.aw(a1))).a,864e8)
a3=x?"":", at\xe9 "+A.aw(m)+" "+B.b8[A.ap(m)-1]
x=a6.a
if(x.f){w=l?"Resto recebido":"Resto por receber"
i=l?D.kF:D.ec
x=x.w
h=l?"Recebido":"A receber"
h=A.a([new A.T(h,A.aM(n,!1))],y.L)
g=l?a7:"Avisamos o organizador 6 dias antes e nos \xfaltimos 3."
return C.m5(D.l0,a7,x,b0,B.mg,a7,g,a7,h,w,k+a3,b1,i)}if(l)w="Pago"
else if(a2==null)w="Por pagar"
else if(a2<=0)w="Termina hoje"
else{w=a2===1?"dia":"dias"
w="Faltam "+A.p(a2)+" "+w}if(l)i=D.kF
else i=(a2==null?99:a2)<=3?D.ak3:D.kD
x=x.w
h=l?"Pago":"A pagar"
h=A.a([new A.T(h,A.aM(n,!1))],y.L)
g=l?a7:"Sem o pagamento, a reserva \xe9 cancelada."
f=l||a6.x==null?D.l0:A.a([new C.ik("Pagar mais tarde",new C.bLl(b4,m),!1),new C.ik("Pagar",new C.bLm(a6,b4,k,n),!0)],y.l)
return C.m5(f,a7,x,b0,B.mg,a7,g,a7,h,w,k+a3,b1,i)
case"menus":x=i.f
w=x?"Prontos":"Enviado ao parceiro"
h=p==null?"Menus escolhidos":"Menus de "+A.p(p)+" pessoas"
g=j.length===0?u:u+", "+j
i=i.w
f=x?"Ver tudo":a8
return C.m5(A.a([new C.ik(f,x?new C.bLn(b4):a6.ga5v(),!1)],y.l),a7,i,"Menus e alergias",B.qG,a7,a7,a7,G.iu,w,g,h,D.kE)
default:a4=J.o(x.h(b3,"status"),"cancelled_by_partner")
x=x.h(b3,"cancelled_at")
x=A.cQ(A.p(x==null?"":x))
a5=x==null?a7:x.cY()
x=a6.a
i=x.f
if(i)h=a4?b2:"Cancelada pelo organizador"
else h=a4?"Cancelada pelo parceiro":b2
if(i)w=w?a7:"O dia "+A.aw(v)+" "+B.b8[A.ap(v)-1]+" ficou livre"
else w=a5==null?a7:"Cancelada a "+A.aw(a5)+" "+B.b8[A.ap(a5)-1]
x=x.w
i=A.a([],y.L)
if(o>0&&!a6.a.f)i.push(new A.T("Total da reserva",A.aM(o,!1)))
return C.m5(D.l0,a7,x,"Reserva cancelada",I.kX,a7,a7,a7,i,h,w,k+", "+u,D.ec)}}}
C.RD.prototype={
P(){return new C.aF4()}}
C.aF4.prototype={
ah(){this.av()
this.zm()},
zm(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p
var $async$zm=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r=$.Q().b
r===$&&A.b()
x=6
return A.d(r.S("booking_change_requests").ap(0,"kind, from_value, to_value, message, status, booking_id, quote_request_id, new_price").W("id",t.a.c).ck(),$async$zm)
case 6:s=e
if(t.c!=null)t.p(new C.bOG(t,s))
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
return A.m($async$zm,w)},
ze(d,e,f){return this.aSF(d,e,f)},
aSF(d,e,f){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$ze=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.p(new C.bOE(r))
u=4
q=$.Q().b
q===$&&A.b()
x=7
return A.d(q.aF(d,e,y.z),$async$ze)
case 7:x=8
return A.d(r.zm(),$async$ze)
case 8:q=r.c
if(q!=null)q.O(y.q).f.a3(A.c0(null,null,null,null,null,B.x,null,A.h(f,null,null,null,null,null,null,null),null,B.T,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 4:u=3
o=t.pop()
q=r.c
if(q!=null)q.O(y.q).f.a3(D.a9t)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.bOF(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$ze,w)},
rt(d){return this.aZs(d)},
aZs(a7){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$rt=A.j(function(a8,a9){if(a8===1){t.push(a9)
x=u}for(;;)switch(x){case 0:a3=J.a7(a7)
a4=A.x(a3.h(a7,"kind"))
if(a4==null)a4="other"
x=a4==="date"?3:4
break
case 3:j=a3.h(a7,"from_value")
i=A.cQ(A.p(j==null?"":j))
j=a3.h(a7,"to_value")
h=A.cQ(A.p(j==null?"":j))
if(i==null||h==null){x=1
break}r=null
u=6
q=A.x(a3.h(a7,"quote_request_id"))
p=A.x(a3.h(a7,"booking_id"))
x=q!=null?9:11
break
case 9:j=$.Q().b
j===$&&A.b()
x=12
return A.d(j.S("proposals").ap(0,"price").W("quote_request_id",q).W("status","sent").cH(0,"created_at",!1).ha(1).ck(),$async$rt)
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
return A.d(j.S("bookings").ap(0,"total_amount").W("id",p).ck(),$async$rt)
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
a1=A.x(a3.h(a7,"message"))
a3=A.ay(a3.h(a7,"new_price"))
if(a3==null)a3=null
x=18
return A.d(C.cWo(j,d,r,i,a1,a3,a0,e,h),$async$rt)
case 18:x=a9?16:17
break
case 16:x=19
return A.d(s.zm(),$async$rt)
case 19:case 17:x=1
break
case 4:m=A.x(a3.h(a7,"booking_id"))
if(m==null){x=1
break}l=0
u=21
j=$.Q().b
j===$&&A.b()
x=24
return A.d(j.S("bookings").ap(0,"people").W("id",m).ck(),$async$rt)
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
return A.d(E.a_X(j,m,e,new C.bzQ(d,a4,A.p(a0==null?"":a0),A.x(a3.h(a7,"message"))),"A outra parte","Pedido de altera\xe7\xe3o"),$async$rt)
case 27:x=a9?25:26
break
case 25:x=28
return A.d(s.zm(),$async$rt)
case 28:case 26:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$rt,w)},
t(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1="to_value",a2="from_value",a3="Outro dia",a4="new_price",a5=d.d
if(a5==null)return B.lk
x=J.a7(a5)
w=A.x(x.h(a5,"kind"))
if(w==null)w="other"
v=A.x(x.h(a5,"status"))
if(v==null)v="open"
u=C.dha(w,A.x(x.h(a5,a1)))
t=C.dha(w,A.x(x.h(a5,a2)))
switch(v){case"accepted":s=D.bRV
break
case"declined":s=D.bSF
break
case"cancelled":s=D.a73
break
default:s=d.a.d
r=s?"Enviado, \xe0 espera":"Por responder"
r=new A.T(r,s?D.ec:D.kD)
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
r=A.x(x.h(a5,"message"))
j=r==null?a0:B.f.B(r)
switch(w){case"date":r=a3
break
case"scope":r="O que inclui"
break
case"other":r="Outra coisa"
break
default:r=a0
break}l=w==="date"
i=l?B.hm:M.qH
h=d.a
g=h.r
f=l?a3:"Pedido de altera\xe7\xe3o"
if(l)r=h.d?"O dia pedido j\xe1 est\xe1 ocupado":a0
else r=r!=null?r:a0
h=h.e
l=A.a([],y.L)
if(x.h(a5,a4)!=null)l.push(new A.T("Novo total",A.aM(A.dt(x.h(a5,a4)),!1)))
x=j==null||j.length===0?a0:"\xab"+j+"\xbb"
if(v!=="open"||d.e)e=D.l0
else{e=y.l
e=d.a.d?A.a([new C.ik("Cancelar",new C.bOH(d,o),!1),new C.ik("Editar",new C.bOI(d,a5),!1)],e):A.a([new C.ik("Recusar",new C.bOJ(d,o),!1),new C.ik("Aceitar",new C.bOK(d,o),!0)],e)}return C.m5(e,a0,g,f,i,h,x,a0,l,s.a,r,k,q)}}
C.kD.prototype={}
C.ik.prototype={}
C.aoU.prototype={
t(a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null
switch(a7.ax.a){case 0:x=new A.Cx([B.dP,B.t,B.y,B.dP,A.b0(B.dP,1.5)])
break
case 1:x=new A.Cx([B.bQ,B.t,B.y,B.bQ,A.b0(B.bQ,1.5)])
break
case 2:x=D.bUW
break
case 3:x=D.bUX
break
case 4:x=D.bUY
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
n=new C.b17()
x=B.l.af(A.aP(a9,a8,y.w).w.a.a*0.78,260,320)
m=A.a5(22)
l=w==null?a8:A.b0(w,1.5)
k=y.p
j=A.a([A.H(A.a([A.y(B.H,A.b1(a7.y,B.c8,a8,a8,16),B.q,a8,a8,B.h4,a8,28,a8,a8,a8,a8,28),B.a9,A.Z(A.h(a7.c.toUpperCase(),a8,a8,a8,a8,B.aF,a8,a8),1)],k),B.u,B.h,B.k,0,a8)],k)
i=A.a5(999)
B.e.n(j,A.a([B.ad,new A.dn(B.bk,a8,a8,A.y(a8,A.H(A.a([A.y(a8,a8,B.q,a8,a8,new A.S(t,a8,a8,a8,a8,a8,B.aq),a8,7,a8,a8,a8,a8,7),B.b7,A.h(a7.at,a8,a8,a8,a8,A.aL(a8,a8,u,a8,a8,a8,a8,a8,a8,a8,a8,12,a8,a8,B.F,a8,a8,!0,a8,a8,a8,a8,a8,a8,a8,a8),a8,a8)],k),B.u,B.h,B.I,0,a8),B.q,a8,a8,new A.S(v,a8,s,i,a8,a8,B.z),a8,a8,a8,B.j_,a8,a8,a8),a8)],k))
j.push(B.ad)
j.push(A.h(a7.d,2,B.P,a8,a8,B.a3,a8,a8))
i=a7.e
if(i!=null&&i.length!==0)j.push(new A.N(B.nQ,A.h(i,a8,a8,a8,a8,B.K,a8,a8),a8))
i=a7.x
if(i!=null&&i.length!==0){h=A.a5(999)
j.push(new A.N(B.iZ,new A.dn(B.bk,a8,a8,A.y(a8,A.H(A.a([D.aFc,B.b7,new A.cR(1,B.aU,A.h(i,1,B.P,a8,a8,B.zw,a8,a8),a8)],k),B.u,B.h,B.I,0,a8),B.q,a8,a8,new A.S(B.ak,a8,a8,h,a8,a8,B.z),a8,a8,a8,B.j_,a8,a8,a8),a8),a8))}j.push(B.ad)
for(i=a7.z,h=i.length,g=0;g<i.length;i.length===h||(0,A.I)(i),++g){f=i[g]
j.push(n.$2(f.a,f.b))}i=a7.f
if(i!=null)j.push(n.$2("Total",A.aM(i,!1)))
i=a7.r
if(i!=null)j.push(n.$2("Sinal para confirmar",A.aM(i,!1)))
i=a7.Q
if(i!=null)B.e.n(j,A.a([B.aw,A.h(i,a8,a8,a8,a8,B.td,a8,a8)],k))
i=a7.w
if(i.length!==0){h=A.a([],k)
for(e=0;e<i.length;++e){d=A.a([],k)
if(e>0)d.push(B.a9)
a0=i[e]
a1=a0.b
a2=a0.c
a3=a2&&a1!=null?B.W:B.t
a4=new A.b6(999,999)
if(a2&&a1!=null)a5=a8
else{a6=new A.bc(a1==null?B.be:B.y,1.5,B.ah,-1)
a5=new A.dE(a6,a6,a6,a6)}if(a1==null)a2=B.a_
else a2=a2?B.t:B.y
d.push(new A.bw(1,B.al,new A.hs(A.y(B.H,A.h(a0.a,1,B.P,a8,a8,new A.O(!0,a2,a8,a8,a8,a8,13,B.F,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8),a8,a8),B.q,a8,a8,new A.S(a3,a8,a5,new A.cy(a4,a4,a4,a4),a8,a8,B.z),a8,36,a8,B.m3,a8,a8,a8),a1,a8,a8),a8))
B.e.n(h,d)}B.e.n(j,A.a([B.V,A.H(h,B.u,B.h,B.k,0,a8)],k))}return A.aA(A.y(a8,A.w(j,B.E,B.h,B.k),B.q,a8,a8,new A.S(B.t,a8,l,m,a8,a8,B.z),a8,a8,a8,B.bs,a8,a8,a8),a8,x)}}
C.IL.prototype={
J(){return"ChatCardTone."+this.b}}
C.OH.prototype={
P(){return new C.aHa()}}
C.aHa.prototype={
gDk(){var x=this.d
if(x===$){x=this.a.r
x=this.d=x<1?1:x}return x},
gzt(){var x,w=this.e
if(w===$){x=this.a.x
if(x==null)x=""
w=this.e=new A.aJ(new A.bJ(x,B.aH,B.aA),$.ab())}return w},
gRr(d){var x,w=this.f
if(w===$){x=this.a.z
if(x==null)x=""
w=this.f=new A.aJ(new A.bJ(x,B.aH,B.aA),$.ab())}return w},
gRq(){var x,w=this.r
if(w===$){x=this.a.Q
if(x==null)x=""
w=this.r=new A.aJ(new A.bJ(x,B.aH,B.aA),$.ab())}return w},
m(){var x=this,w=x.gzt(),v=w.Z$=$.ab()
w.X$=0
w=x.gRr(0)
w.Z$=v
w.X$=0
w=x.gRq()
w.Z$=v
w.X$=0
x.a9()},
kQ(d,e){return this.bi_(d,e)},
bi_(d,e){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p
var $async$kQ=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(s.w){x=1
break}s.p(new C.bVF(s))
u=4
x=7
return A.d(d.$0(),$async$kQ)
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
break}s.p(new C.bVG(s))
s.c.O(y.q).f.a3(A.c0(null,null,null,null,null,B.x,null,A.h("N\xe3o foi poss\xedvel guardar. V\xea se as horas est\xe3o como 14:00.",null,null,null,null,null,null,null),null,B.T,null,null,null,null,null,null,null,null,null,null))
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
if(v.y)w.push(new E.Oi("J\xe1 tem uma proposta","Ao guardar, "+v.d+" \xe9 avisado e pode enviar uma proposta nova. A atual deixa de valer.",q))
v=A.a5(22)
u=A.a([A.h(r.a.e,q,q,q,q,B.a3,q,q)],x)
t=r.a.f
if(t.length!==0)u.push(A.h(t,q,q,q,q,B.K,q,q))
v=A.y(q,new A.e7(B.cQ,A.H(A.a([A.Z(A.w(u,B.G,B.h,B.I),1),A.y(q,H.vK,B.q,q,q,K.Bp,q,24,q,q,q,q,24)],x),B.u,B.h,B.k,0,q),q),B.q,q,q,new A.S(B.ak,q,q,v,q,q,B.z),q,q,q,B.cJ,q,q,q)
w.push(A.w(A.a([A.h("PARA QUE EVENTO",q,q,q,q,B.aF,q,q),B.M,v],x),B.E,B.h,B.k))
v=r.gDk()
w.push(A.w(A.a([A.h("PESSOAS",q,q,q,q,B.aF,q,q),B.M,new E.ZS("",v,"",new C.bVP(r),q)],x),B.E,B.h,B.k))
v=$.d5w()
u=r.gRr(0).a.a
if(u.length===0)u=q
t=A.a(["Sem fim"],y.s)
B.e.n(t,v)
s=r.gRq().a.a
if(s.length===0)s="Sem fim"
w.push(new A.q2(A.a([new A.jz("COME\xc7A \xc0S",v,u,new C.bVQ(r),"14:00"),new A.jz("ACABA \xc0S",t,s,new C.bVR(r),q)],y.I),q))
s=r.gzt()
w.push(A.w(A.a([A.h("O QUE PROCURAS",q,q,q,q,B.aF,q,q),B.M,new E.ue(s,"O que procuras",4,q,q)],x),B.E,B.h,B.k))
w.push(D.ccC)
x=r.w
v=x?q:new C.bVS(r,d)
return E.aVX(d,w,new E.H9("Cancelar pedido",v,"Guardar",x?q:new C.bVT(r),1,q),new E.Hn("Editar pedido","Pedido de or\xe7amento, "+p,q))}}
C.OF.prototype={
P(){return new C.aH9(D.bzV)}}
C.aH9.prototype={
aXi(d){return B.cl[A.e2(d)-1]+" "+A.aw(d)+" "+B.b8[A.ap(d)-1]},
arM(d,e){return A.aB(d)===A.aB(e)&&A.ap(d)===A.ap(e)&&A.aw(d)===A.aw(e)},
ga2G(){var x=this.e
return x===$?this.e=this.a.r:x},
gTS(){var x=this.f
return x===$?this.f=this.a.x!=null:x},
gnJ(){var x,w,v=this,u=v.r
if(u===$){x=v.a.x
x=x==null?"":B.l.a5(x,0)
w=$.ab()
v.r!==$&&A.b_()
u=v.r=new A.aJ(new A.bJ(x,B.aH,B.aA),w)}return u},
gzt(){var x,w=this.w
if(w===$){x=this.a.w
if(x==null)x=""
w=this.w=new A.aJ(new A.bJ(x,B.aH,B.aA),$.ab())}return w},
ah(){this.av()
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
for(o=J.ai(r);o.q();){q=o.gD(o)
n=J.i(q,"event_date")
p=A.cQ(A.p(n==null?"":n))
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
k=A.W(new A.a6(A.a([new A.T(A.br(A.aB(l),A.ap(l),A.aw(l)-1),"Dia antes"),new A.T(A.br(A.aB(l),A.ap(l),A.aw(l)+1),"Dia a seguir"),new A.T(A.br(A.aB(l),A.ap(l),A.aw(l)+7),"Uma semana depois"),new A.T(A.br(A.aB(l),A.ap(l),A.aw(l)+14),"Duas semanas depois")],y.r),new C.bV9(t,new A.aa(o,0,!1),j),n),n.i("z.E"))
if(!B.e.bS(k,new C.bVa(t)))B.e.ec(k,0,new A.T(t.a.r,"O dia que propuseste"))
if(t.c!=null)t.p(new C.bVb(t,k))
return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Tc,w)},
m(){var x=this.gnJ(),w=$.ab()
x.Z$=w
x.X$=0
x=this.gzt()
x.Z$=w
x.X$=0
this.a9()},
kQ(d,e){return this.bhZ(d,e)},
bhZ(d,e){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p
var $async$kQ=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(s.x){x=1
break}s.p(new C.bVc(s))
u=4
x=7
return A.d(d.$0(),$async$kQ)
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
break}s.p(new C.bVd(s))
s.c.O(y.q).f.a3(A.c0(null,null,null,null,null,B.x,null,A.h("N\xe3o foi poss\xedvel guardar. Tenta novamente.",null,null,null,null,null,null,null),null,B.T,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$kQ,w)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gnJ(),f=B.f.B(g.a.a)
f=A.aU(f," ","")
x=A.fA(A.aU(f,",","."))
w=B.e.gI(i.a.d.split(" "))
f=i.a
v=f.e
u=A.a5(22)
t=y.p
u=A.y(h,A.H(A.a([A.Z(A.w(A.a([F.abB,B.aJ,A.h(i.aXi(f.f),h,h,h,h,B.a3,h,h)],t),B.G,B.h,B.k),1),A.y(h,F.abC,B.q,h,h,new A.S(B.ez,h,h,A.a5(999),h,h,B.z),h,h,h,B.dS,h,h,h)],t),B.u,B.h,B.k,0,h),B.q,h,h,new A.S(B.ak,h,h,u,h,h,B.z),h,h,h,B.j0,h,h,h)
f=A.a5(22)
s=A.a([],t)
for(r=0;q=i.d,p=q.length,r<p;++r){p=r===p-1?h:B.h3
q=q[r]
o=q.a
q=A.w(A.a([A.h(B.cl[A.e2(o)-1]+" "+A.aw(o)+" "+B.b8[A.ap(o)-1],h,h,h,h,B.a3,h,h),A.h(q.b,h,h,h,h,B.K,h,h)],t),B.G,B.h,B.I)
o=i.d[r].a
n=i.e
if(n===$){n=i.e=i.a.r
m=n}else m=n
l=A.aB(o)===A.aB(n)&&A.ap(o)===A.ap(n)&&A.aw(o)===A.aw(n)?B.W:B.as
if(A.aB(o)===A.aB(m)&&A.ap(o)===A.ap(m)&&A.aw(o)===A.aw(m))k=h
else{j=new A.bc(L.kI,1.5,B.ah,-1)
k=new A.dE(j,j,j,j)}o=A.aB(o)===A.aB(m)&&A.ap(o)===A.ap(m)&&A.aw(o)===A.aw(m)?H.vK:h
s.push(A.d5(B.bF,A.y(h,A.H(A.a([new A.bw(1,B.al,q,h),A.y(h,o,B.q,h,h,new A.S(l,h,k,h,h,h,B.aq),h,24,h,h,h,h,24)],t),B.u,B.h,B.k,0,h),B.q,h,B.cQ,new A.S(h,h,p,h,h,h,B.z),h,h,h,h,h,h,h),B.a2,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.bVj(i,r),h,h,h,h,h,h,!1,B.b4))}f=A.y(h,A.w(s,B.u,B.h,B.k),B.q,h,h,new A.S(B.ak,h,h,f,h,h,B.z),h,h,h,B.cJ,h,h,h)
f=A.w(A.a([A.h("DIAS LIVRES NA TUA AGENDA",h,h,h,h,B.aF,h,h),B.M,f],t),B.E,B.h,B.k)
s=i.a.y
s=A.a([s==null?"Mesmo pre\xe7o":"Mesmo pre\xe7o, "+A.aM(s,!1),"Outro pre\xe7o"],y.s)
q=i.gTS()?1:0
q=A.a([new E.Pv(s,q,new C.bVk(i),h)],t)
if(i.gTS()){s=A.a5(26)
p=A.b0(B.y,1.5)
B.e.n(q,A.a([B.M,A.y(h,A.H(A.a([F.abj,B.ag,A.Z(A.cx(h,B.ac,!1,h,!0,B.x,h,A.cA(),g,h,h,h,h,h,2,F.Q4,B.a2,!0,h,!0,h,!1,h,B.aE,h,h,h,h,B.i2,h,h,h,1,h,h,!1,"\u2022",h,new C.bVl(i),h,h,h,!1,h,h,!1,h,!0,h,B.ap,h,h,h,h,h,h,h,h,h,h,h,B.bU,!0,B.az,h,B.b9,h,h,h,h),1),F.abv],t),B.u,B.h,B.k,0,h),B.q,h,h,new A.S(B.t,h,p,s,h,h,B.z),h,52,h,B.fn,h,h,h)],t))}g=A.w(q,B.E,B.h,B.k)
g=A.w(A.a([A.h("PRE\xc7O",h,h,h,h,B.aF,h,h),B.M,g],t),B.E,B.h,B.k)
s=i.gzt()
t=A.a([new E.Oi("Enviado, por responder","Enquanto "+w+" n\xe3o responder, podes mudar o dia ou cancelar.",h),u,f,g,A.w(A.a([A.h("MENSAGEM PARA "+w.toUpperCase(),h,h,h,h,B.aF,h,h),B.M,new E.ue(s,h,2,h,h)],t),B.E,B.h,B.k),A.h("Se "+w+" aceitar, o dia do pedido muda para este. O dia do evento n\xe3o muda sozinho.",h,h,h,h,B.bO,h,h)],t)
g=i.x
f=g?h:new C.bVm(i)
if(!g)if(i.gTS())g=x==null||x<=0
else g=!1
else g=!0
return E.aVX(d,t,new E.H9("Cancelar",f,"Guardar",g?h:new C.bVn(i,x),1,h),new E.Hn("Editar outro dia",v,h))}}
C.bzQ.prototype={}
C.a8v.prototype={
P(){return new C.aOX()}}
C.aOX.prototype={
ah(){this.av()
this.A5()},
A5(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p
var $async$A5=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r=$.Q().b
r===$&&A.b()
x=6
return A.d(r.S("quote_requests").ap(0,"id, status, people, message, event_date, location, cancelled_at, package_snapshot, start_time, end_time, created_at").W("wedding_id",t.a.c).W("partner_id",t.a.d).cH(0,"created_at",!1).ha(1).ck(),$async$A5)
case 6:s=e
if(t.c!=null)t.p(new C.cvy(t,s))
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
return A.m($async$A5,w)},
A8(d,e,f){return this.bhW(d,e,f)},
bhW(d,e,f){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$A8=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.p(new C.cvz(r))
u=4
q=$.Q().b
q===$&&A.b()
x=7
return A.d(q.aF(d,e,y.z),$async$A8)
case 7:x=8
return A.d(r.A5(),$async$A8)
case 8:q=r.c
if(q!=null)q.O(y.q).f.a3(A.c0(null,null,null,null,null,B.x,null,A.h(f,null,null,null,null,null,null,null),null,B.T,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 4:u=3
o=t.pop()
q=r.c
if(q!=null)q.O(y.q).f.a3(D.a9t)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.cvA(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$A8,w)},
b84(d){var x=J.a7(d),w=x.h(d,"event_date"),v=A.cQ(A.p(w==null?"":w))
if(v!=null)return B.cl[A.e2(v)-1]+" "+A.aw(v)+" "+B.b8[A.ap(v)-1]
x=A.x(x.h(d,"location"))
x=x==null?null:B.f.B(x)
return x==null?"":x},
UN(d){var x,w="location",v=J.a7(d),u=v.h(d,"event_date"),t=A.cQ(A.p(u==null?"":u))
u=A.a([],y.s)
if(t!=null)u.push(B.cl[A.e2(t)-1]+" "+A.aw(t)+" "+B.b8[A.ap(t)-1])
x=A.x(v.h(d,w))
x=x==null?null:B.f.B(x).length!==0
if(x===!0)u.push(B.f.B(A.X(v.h(d,w))))
return B.e.a_(u,", ")},
t(b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8="package_snapshot",a9="Pedido de or\xe7amento",b0=a6.d
if(b0==null)return B.lk
x=J.a7(b0)
w=A.X(x.h(b0,"id"))
v=x.h(b0,"cancelled_at")==null
u=y.f
t=u.b(x.h(b0,a8))?u.a(x.h(b0,a8)):a7
u=t==null
s=!u
r=x.h(b0,"created_at")
q=A.cQ(A.p(r==null?"":r))
p=A.x(x.h(b0,"status"))
if(p==null)p="pending"
if(s)r=(p==="pending"||p==="viewed")&&q!=null&&new A.aa(Date.now(),0,!1).h9(q.cY().dO(1728e8))
else r=!1
o=r?"expired":p
if(v)n=o==="pending"||o==="viewed"||o==="proposal_sent"
else n=!1
if(v)m=o==="pending"||o==="viewed"
else m=!1
r=A.ay(x.h(b0,"people"))
l=r==null?a7:B.l.G(r)
r=A.x(x.h(b0,"message"))
k=r==null?a7:B.f.B(r)
r=A.x(u?a7:J.i(t,"name"))
j=r==null?a7:B.f.B(r)
if(j==null)j=""
u=A.x(x.h(b0,"start_time"))
i=u==null?a7:B.f.B(u)
x=A.x(x.h(b0,"end_time"))
h=x==null?a7:B.f.B(x)
if(i==null||i.length===0)g=a7
else g=h==null||h.length===0?i:i+" \u2013 "+h
f=j.length===0?a9:"Pacote "+j
if(!v)e=D.a73
else{switch(o){case"proposal_sent":x=a6.a.e?D.bRH:D.bRC
break
case"accepted":x=D.bRU
break
case"expired":x=new A.T(s?"Sem resposta em 48 h":"Expirado",D.ec)
break
case"declined":x=new A.T(a6.a.e?"Recusado":"Recusado pelo parceiro",D.ec)
break
default:if(a6.a.e)x=D.Hh
else{x=s?"\xc0 espera do parceiro, at\xe9 48 h":"Enviado, \xe0 espera da resposta"
x=new A.T(x,s?D.kD:D.ec)}break}e=x}d=e.a
a0=a7
a1=e.b
a0=a1
a2=d
a3=A.a([],y.l)
x=!a6.e
if(x&&a6.a.e&&m){a3.push(new C.ik("Recusar",new C.cvC(a6,w),!1))
if(s)a3.push(new C.ik("Aceitar",new C.cvD(a6,w),!0))
else a3.push(new C.ik("Enviar proposta",new C.cvE(a6,b1,w,b0,f,g,l,k),!0))}else if(x&&!a6.a.e&&n){if(s)a3.push(new C.ik("Cancelar pedido",new C.cvF(a6,w),!1))
a3.push(new C.ik("Editar pedido",new C.cvG(a6,b1,w,b0,l,k,o,i,h),!1))}x=s?B.Ec:B.og
v=a6.a.y
u=s?"Pedido de reserva":a9
r=a6.UN(b0).length===0?a7:a6.UN(b0)
a4=A.a([],y.L)
if(l!=null)a4.push(new A.T("Pessoas",A.p(l)))
if(g!=null)a4.push(new A.T("Hora",g))
if(o==="expired"&&s)a5=a6.a.e?"N\xe3o respondeste em 48 h e o pedido ficou sem efeito.":"O parceiro n\xe3o respondeu em 48 h e o pedido ficou sem efeito. Se pagaste ao pedir, o valor \xe9 libertado no cart\xe3o."
else if(k==null||k.length===0)a5=s&&m&&!a6.a.e?"Se n\xe3o aceitar em 48 h, o pedido fica sem efeito e o sinal \xe9 libertado.":a7
else a5="\xab"+k+"\xbb"
return C.m5(a3,a7,v,u,x,a7,a5,a7,a4,a2,r,f,a0)}}
C.bkx.prototype={
$3$1(d,e,f,g){return O.daT(d,null,!1,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
var z=a.updateTypes(["E<~>()","OH(L)","OF(L)"])
C.cMN.prototype={
$2(d,e){return J.lB(this.a,new C.cMO(d,e))},
$S:358}
C.cMO.prototype={
$1(d){var x=J.a7(d)
return J.o(x.h(d,"type"),this.a)&&J.o(x.h(d,"status"),this.b)},
$S:64}
C.bLh.prototype={
$0(){var x,w=this.b
w.w=this.c
x=this.a
w.x=x.c
w.y=x.b
w.z=x.a},
$S:0}
C.bLi.prototype={
$1(d){return d.a===this.a.a.d},
$S:84}
C.bLj.prototype={
$1(d){return d.length!==0},
$S:6}
C.bLk.prototype={
$0(){var x=this,w=x.b
if(w.length===0)w=x.c
return A.QE(x.a,x.d,w,null,null)},
$S:0}
C.bLl.prototype={
$0(){var x=null,w=this.a.O(y.q).f,v=this.b
w.a3(A.c0(x,x,x,x,x,B.x,x,A.h(v==null?"Podes pagar mais tarde nas Reservas.":"Podes pagar at\xe9 "+A.aw(v)+" "+B.b8[A.ap(v)-1]+", nas Reservas.",x,x,x,x,x,x,x),x,B.T,x,x,x,x,x,x,x,x,x,x))},
$S:0}
C.bLm.prototype={
$0(){var x=this,w=null,v=x.a.x
v.toString
v=A.X(J.i(v,"id"))
A.ac(x.b).ad("/pay",new A.ou(v,x.c,"final_payment",x.d,w,w,w,!1,w,w,w,w,w,w,w),y.X)},
$S:0}
C.bLn.prototype={
$0(){return A.ac(this.a).ad("/partner-requests",null,y.X)},
$S:0}
C.bOG.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bOE.prototype={
$0(){return this.a.e=!0},
$S:0}
C.bOF.prototype={
$0(){return this.a.e=!1},
$S:0}
C.bOH.prototype={
$0(){return this.a.ze("cancel_booking_change",A.R(["p_id",this.b],y.N,y.z),"Cancelado.")},
$S:0}
C.bOI.prototype={
$0(){return this.a.rt(this.b)},
$S:0}
C.bOJ.prototype={
$0(){return this.a.ze("respond_booking_change",A.R(["p_id",this.b,"p_accept",!1],y.N,y.z),"Recusaste.")},
$S:0}
C.bOK.prototype={
$0(){return this.a.ze("respond_booking_change",A.R(["p_id",this.b,"p_accept",!0],y.N,y.z),"Aceite.")},
$S:0}
C.cIc.prototype={
$0(){return this.a.$1(J.i(this.b,this.c))},
$S:0}
C.cId.prototype={
$0(){return this.a},
$S:205}
C.cIe.prototype={
$1(d){var x=J.a7(d)
if(x.h(d,"cancelled_at")==null)x=J.o(x.h(d,"status"),"pending")||J.o(x.h(d,"status"),"viewed")
else x=!1
return x},
$S:40}
C.b17.prototype={
$2(d,e){var x=null
return A.y(x,A.H(A.a([A.Z(A.h(d,x,x,x,x,B.K,x,x),1),A.h(e,x,x,x,x,B.bz,x,x)],y.p),B.u,B.h,B.k,0,x),B.q,x,x,P.pN,x,x,x,B.eE,x,x,x)},
$S:129}
C.cWv.prototype={
$1(d){var x=this
return new C.OH(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,null)},
$S:z+1}
C.bVF.prototype={
$0(){return this.a.w=!0},
$S:0}
C.bVG.prototype={
$0(){return this.a.w=!1},
$S:0}
C.bVP.prototype={
$1(d){var x=this.a
return x.p(new C.bVO(x,d))},
$S:11}
C.bVO.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bVQ.prototype={
$1(d){var x=this.a
return x.p(new C.bVN(x,d))},
$S:3}
C.bVN.prototype={
$0(){var x=this.b
this.a.gRr(0).sbw(0,x)
return x},
$S:0}
C.bVR.prototype={
$1(d){var x=this.a
return x.p(new C.bVM(x,d))},
$S:3}
C.bVM.prototype={
$0(){var x=this.a.gRq(),w=this.b
if(w==="Sem fim")w=""
x.sbw(0,w)
return w},
$S:0}
C.bVS.prototype={
$0(){var x=0,w=A.n(y.H),v,u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.d(A.h2(!0,new C.bVK(t),u.b,y.y),$async$$0)
case 3:if(e!==!0||t.c==null){x=1
break}x=4
return A.d(t.kQ(new C.bVL(t),"Pedido cancelado."),$async$$0)
case 4:case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
C.bVK.prototype={
$1(d){var x=null
return new A.eV(D.cgp,A.h(this.a.a.d+" \xe9 avisado. Se havia sinal cativo, \xe9 libertado.",x,x,x,x,x,x,x),A.a([new A.ao(A.cU(B.to,x,x,new C.bVH(d),x,x),x),new A.ao(A.bA(D.cfp,new C.bVI(d),x),x)],y.p),x)},
$S:19}
C.bVH.prototype={
$0(){return A.an(this.a,!1).an(!1)},
$S:0}
C.bVI.prototype={
$0(){return A.an(this.a,!1).an(!0)},
$S:0}
C.bVL.prototype={
$0(){var x=$.Q().b
x===$&&A.b()
return x.aF("cancel_quote_request",A.R(["p_id",this.a.a.c],y.N,y.z),y.H)},
$S:120}
C.bVT.prototype={
$0(){var x=this.a
return x.kQ(new C.bVJ(x),"Pedido atualizado.")},
$S:0}
C.bVJ.prototype={
$0(){var x,w,v,u,t,s=$.Q().b
s===$&&A.b()
x=this.a
w=x.a.c
v=x.gDk()
u=B.f.B(x.gzt().a.a)
if(u.length===0)u=null
t=B.f.B(x.gRr(0).a.a)
if(t.length===0)t=null
x=B.f.B(x.gRq().a.a)
return s.aF("update_quote_request",A.R(["p_id",w,"p_people",v,"p_message",u,"p_start",t,"p_end",x.length===0?null:x],y.N,y.z),y.H)},
$S:120}
C.cWp.prototype={
$1(d){var x=this
return new C.OF(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,null)},
$S:z+2}
C.bV9.prototype={
$1(d){return d.a.h9(this.b)&&!B.e.bS(this.c,new C.bV8(this.a,d))},
$S:243}
C.bV8.prototype={
$1(d){return this.a.arM(d,this.b.a)},
$S:116}
C.bVa.prototype={
$1(d){var x=this.a
return x.arM(d.a,x.a.r)},
$S:243}
C.bVb.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bVc.prototype={
$0(){return this.a.x=!0},
$S:0}
C.bVd.prototype={
$0(){return this.a.x=!1},
$S:0}
C.bVj.prototype={
$0(){var x=this.a
return x.p(new C.bVi(x,this.b))},
$S:0}
C.bVi.prototype={
$0(){var x=this.a
return x.e=x.d[this.b].a},
$S:0}
C.bVk.prototype={
$1(d){var x=this.a
return x.p(new C.bVh(x,d))},
$S:11}
C.bVh.prototype={
$0(){return this.a.f=this.b===1},
$S:0}
C.bVl.prototype={
$1(d){return this.a.p(new C.bVg())},
$S:3}
C.bVg.prototype={
$0(){},
$S:0}
C.bVm.prototype={
$0(){var x=this.a
return x.kQ(new C.bVf(x),"Cancelado.")},
$S:0}
C.bVf.prototype={
$0(){var x=$.Q().b
x===$&&A.b()
return x.aF("cancel_booking_change",A.R(["p_id",this.a.a.c],y.N,y.z),y.H)},
$S:120}
C.bVn.prototype={
$0(){var x=this.a
return x.kQ(new C.bVe(x,this.b),"Outro dia atualizado.")},
$S:0}
C.bVe.prototype={
$0(){var x,w,v,u,t,s,r=$.Q().b
r===$&&A.b()
x=this.a
w=x.a.c
v=x.ga2G()
u=B.f.aP(B.j.k(A.ap(x.ga2G())),2,"0")
t=B.f.aP(B.j.k(A.aw(x.ga2G())),2,"0")
s=B.f.B(x.gzt().a.a)
if(s.length===0)s=null
x=x.gTS()?this.b:0
return r.aF("update_booking_change",A.R(["p_id",w,"p_to",""+A.aB(v)+"-"+u+"-"+t,"p_message",s,"p_price",x],y.N,y.z),y.H)},
$S:120}
C.cvy.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cvz.prototype={
$0(){return this.a.e=!0},
$S:0}
C.cvA.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cvC.prototype={
$0(){return this.a.A8("decline_quote_request",A.R(["p_quote_request_id",this.b],y.N,y.z),"Pedido recusado.")},
$S:0}
C.cvD.prototype={
$0(){return this.a.A8("accept_package_request",A.R(["p_quote_request_id",this.b],y.N,y.z),"Pedido aceite.")},
$S:0}
C.cvE.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:r=v.a
q=r.a
p=q.c
q=q.f
u=v.d
t=r.b84(u)
u=A.a([r.UN(u)],y.s)
s=v.f
if(s!=null)u.push(s)
s=v.r
if(s!=null)u.push(A.p(s)+" pessoas")
x=4
return A.d(E.a0_(v.b,q,p,t,null,v.c,new A.a6(u,new C.cvB(),y.U).a_(0,", "),v.w,v.e),$async$$0)
case 4:x=e?2:3
break
case 2:x=5
return A.d(r.A5(),$async$$0)
case 5:case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
C.cvB.prototype={
$1(d){return d.length!==0},
$S:6}
C.cvF.prototype={
$0(){return this.a.A8("cancel_quote_request",A.R(["p_id",this.b],y.N,y.z),"Pedido cancelado.")},
$S:0}
C.cvG.prototype={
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
return A.d(C.cWu(v.b,v.x,s,null,q,v.r==="proposal_sent",v.f,r,u,v.c,v.w),$async$$0)
case 4:x=e?2:3
break
case 2:x=5
return A.d(t.A5(),$async$$0)
case 5:case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1};(function installTearOffs(){var x=a._instance_0u
x(C.acm.prototype,"ga5v","TI",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.P,[C.km,C.jF,C.kD,C.ik,C.bzQ,C.bkx])
x(A.cN,[C.cMN,C.b17])
x(A.bE,[C.cMO,C.bLi,C.bLj,C.cIe,C.cWv,C.bVP,C.bVQ,C.bVR,C.bVK,C.cWp,C.bV9,C.bV8,C.bVa,C.bVk,C.bVl,C.cvB])
w(C.a12,A.dK)
w(C.acm,A.dF)
x(A.bU,[C.bLh,C.bLk,C.bLl,C.bLm,C.bLn,C.bOG,C.bOE,C.bOF,C.bOH,C.bOI,C.bOJ,C.bOK,C.cIc,C.cId,C.bVF,C.bVG,C.bVO,C.bVN,C.bVM,C.bVS,C.bVH,C.bVI,C.bVL,C.bVT,C.bVJ,C.bVb,C.bVc,C.bVd,C.bVj,C.bVi,C.bVh,C.bVg,C.bVm,C.bVf,C.bVn,C.bVe,C.cvy,C.cvz,C.cvA,C.cvC,C.cvD,C.cvE,C.cvF,C.cvG])
x(A.J,[C.RD,C.OH,C.OF,C.a8v])
x(A.a1,[C.aF4,C.aHa,C.aH9,C.aOX])
w(C.aoU,A.G)
w(C.IL,A.ft)})()
A.bI(b.typeUniverse,JSON.parse('{"a12":{"J":[],"e":[],"f":[]},"acm":{"a1":["a12"]},"RD":{"J":[],"e":[],"f":[]},"aF4":{"a1":["RD"]},"aoU":{"G":[],"e":[],"f":[]},"OH":{"J":[],"e":[],"f":[]},"OF":{"J":[],"e":[],"f":[]},"aHa":{"a1":["OH"]},"aH9":{"a1":["OF"]},"a8v":{"J":[],"e":[],"f":[]},"aOX":{"a1":["a8v"]}}'))
var y=(function rtii(){var x=A.C
return{M:x("E<t<hW>>"),l:x("r<ik>"),g:x("r<aa>"),r:x("r<+(aa,c)>"),L:x("r<+(c,c)>"),s:x("r<c>"),I:x("r<jz>"),p:x("r<e>"),R:x("r<kD>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dM"),S:x("fz<@>"),o:x("+booked,bookingIds,pending,rows(V,t<c>,v,t<kD>)"),N:x("c"),_:x("a6<+(aa,c)>"),U:x("a6<c>"),q:x("dl"),y:x("B"),z:x("@"),O:x("t<@>?"),X:x("P?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Ld=new C.bkx()
D.kD=new C.IL(0,"pending")
D.ak3=new C.IL(1,"urgent")
D.kE=new C.IL(2,"done")
D.kF=new C.IL(3,"doneLine")
D.ec=new C.IL(4,"neutral")
D.bA6=x([],A.C("r<jF>"))
D.LH=new C.km(!1,D.bA6)
D.auN=new A.Y(4,3,4,8)
D.aEc=new A.aZ(B.hm,20,B.t,null,null,null)
D.aEr=new A.aZ(B.cB,14,B.a_,null,null,null)
D.aD8=new A.b3(57489,"HeroiconsSolid",null,!1)
D.aF5=new A.aZ(D.aD8,16,B.W,null,null,null)
D.aFc=new A.aZ(B.hm,12,B.c8,null,null,null)
D.l0=x([],y.l)
D.bAi=x([],y.R)
D.bzV=x([],y.r)
D.bRC=new A.T("Proposta recebida",D.kE)
D.bRH=new A.T("Proposta enviada",D.ec)
D.bRU=new A.T("Aceite",D.kE)
D.bRV=new A.T("Aceite",D.kF)
D.a73=new A.T("Cancelado",D.ec)
D.Hh=new A.T("Por responder",D.kD)
D.bSF=new A.T("Recusado",D.ec)
D.bUW=new A.Cx([null,B.dE,B.dQ,B.dQ,null])
D.bUX=new A.Cx([B.W,B.dE,B.dQ,B.dQ,null])
D.bUY=new A.Cx([null,B.ez,B.c8,B.a_,null])
D.cgv=new A.D("Ainda n\xe3o h\xe1 uma reserva aceite nesta conversa.",null,null,null,null,null,null,null,null,null)
D.a9o=new A.bL(D.cgv,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c9X=new A.D("N\xe3o foi poss\xedvel concluir. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.a9t=new A.bL(D.c9X,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.ciB=new A.D("N\xe3o foi poss\xedvel enviar o anexo. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.a9u=new A.bL(D.ciB,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c4_=new A.O(!0,B.a_,null,null,null,null,12,B.b6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ccC=new A.D("O dia e o local v\xeam do evento: mudam-se nas Defini\xe7\xf5es do evento.",null,B.bO,null,null,null,null,null,null,null)
D.cfp=new A.D("Cancelar pedido",null,null,null,null,null,null,null,null,null)
D.cgp=new A.D("Cancelar o pedido?",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["4I2/fSs8mJG+9jpiLZJm7V3ojBQ="]=a.current})($__dart_deferred_initializers__);