((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,H,I,K,L,M,E,F,N,G,C={ku:function ku(d,e){this.a=d
this.b=e},
QY(d){var x=0,w=A.n(y.T),v,u,t,s,r,q,p,o,n
var $async$QY=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=3
return A.d(A.anx(null,d),$async$QY)
case 3:u=$.Q().b
u===$&&A.b()
x=4
return A.d(u.S("bookings").ak(0,"status, total_amount, deposit_amount, payments(type, status)").U("proposal_id",d).cJ(0,"created_at",!1).h9(1).cg(),$async$QY)
case 4:t=f
if(t==null){v=null
x=1
break}u=J.a7(t)
s=A.y(u.h(t,"status"))
if(s==null)s=""
if(B.f.b0(s,"cancelled")||s==="expired"){v="cancelled"
x=1
break}r=y.O.a(u.h(t,"payments"))
q=new C.cQq(r==null?B.aj:r)
if(q.$2("final_payment","pending")){v="final_due"
x=1
break}if(q.$2("final_payment","paid")){v="paid"
x=1
break}if(s==="completed"){v="completed"
x=1
break}p=A.aB(u.h(t,"total_amount"))
o=p==null?null:p
if(o==null)o=0
if(o>0){u=A.aB(u.h(t,"deposit_amount"))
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
cQq:function cQq(d){this.a=d},
cQr:function cQr(d,e){this.a=d
this.b=e},
b2p(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){return new C.jI(l,j,k,s,r,o,q,p,n,m,i,g,h,f,e,d)},
jI:function jI(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){var _=this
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
daS(d,e,f,g,h){return new C.a1F(d,f,h,g,e,null)},
d6D(d){return B.c3[A.dB(d)-1]+" "+A.av(d)+" "+B.aT[A.aj(d)-1]},
a1F:function a1F(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.a=i},
ad_:function ad_(){var _=this
_.z=_.y=_.x=_.w=null
_.d=$
_.c=_.a=null},
bM8:function bM8(d,e,f){this.a=d
this.b=e
this.c=f},
bM9:function bM9(d){this.a=d},
bMa:function bMa(){},
bMb:function bMb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bMc:function bMc(d,e){this.a=d
this.b=e},
bMd:function bMd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bMe:function bMe(d){this.a=d},
dll(d,e){var x
if(e==null)return""
if(d==="date"){x=A.cS(e)
if(x!=null)return B.c3[A.dB(x)-1]+" "+A.av(x)+" "+B.aT[A.aj(x)-1]}if(d==="people")return e+" pessoas"
return e},
Sd:function Sd(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aG5:function aG5(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
bPB:function bPB(d,e){this.a=d
this.b=e},
bPz:function bPz(d){this.a=d},
bPA:function bPA(d){this.a=d},
bPC:function bPC(d,e){this.a=d
this.b=e},
bPD:function bPD(d,e){this.a=d
this.b=e},
bPE:function bPE(d,e){this.a=d
this.b=e},
bPF:function bPF(d,e){this.a=d
this.b=e},
dlH(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.a1(22),k=y.p,j=A.a([],k)
for(x=J.a7(d),w=0;w<x.gA(d);++w){v=w===x.gA(d)-1?m:B.hd
u=new A.b3(12,12)
u=A.x(m,B.Qb,B.o,m,m,new A.R(B.c7,m,m,new A.cx(u,u,u,u),m,m,B.z),m,44,m,m,m,m,44)
t=A.a([A.f(x.h(d,w).a,m,m,m,m,B.a0,m,m)],k)
if(x.h(d,w).b.length!==0)t.push(A.f(x.h(d,w).b,m,m,m,m,B.J,m,m))
t=A.w(t,B.H,B.h,B.i)
s=x.h(d,w)
r=new A.b3(999,999)
if(x.h(d,w).f==null)q=m
else{q=x.h(d,w).f
q.toString
p=new A.be(q,1.5,B.ai,-1)
q=new A.dP(p,p,p,p)}o=x.h(d,w)
n=x.h(d,w)
j.push(A.d0(B.bv,A.x(m,A.F(A.a([u,B.a6,new A.bs(1,B.ak,t,m),B.a7,A.x(m,A.f(o.c,m,m,m,m,new A.P(!0,n.e,m,m,m,m,12,B.D,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m),B.o,m,m,new A.R(s.d,m,q,new A.cx(r,r,r,r),m,m,B.z),m,m,m,B.ix,m,m,m),B.ba,B.hz],k),B.t,B.h,B.i,0,m),B.o,m,B.ip,new A.R(m,m,v,m,m,m,B.z),m,m,m,B.ey,m,m,m),B.a2,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new C.cLJ(e,d,w),m,m,m,m,m,m,!1,B.b0))}return A.x(m,A.w(j,B.t,B.h,B.i),B.o,m,m,new A.R(B.ag,m,m,l,m,m,B.z),m,m,m,B.cY,m,m,m)},
dPI(d,e,f){var x,w=null,v="Cancelado",u=B.f.cY(d,", "),t=u<0,s=t?d:B.f.ab(d,0,u),r=t?"":B.f.bA(d,u+2)
if(e!=null){t=A.y(J.i(e,"status"))
switch(t==null?"":t){case"confirmed":t=new C.kK(s,r,"Reservado",B.dU,B.dW,w,"")
break
case"completed":t=new C.kK(s,r,"Conclu\xeddo",B.eP,B.c7,w,"")
break
case"awaiting_deposit":t=new C.kK(s,r,"Aceite",B.u,B.y,B.dV,"")
break
default:t=new C.kK(s,r,v,B.eP,B.c7,w,"")
break}return t}t=f==null
x=A.y(t?w:J.i(f,"status"))
if(x==null)x=""
if((t?w:J.i(f,"cancelled_at"))!=null)return new C.kK(s,r,v,B.eP,B.c7,w,"")
A:{if("proposal_sent"===x){t=new C.kK(s,r,"Proposta",B.u,B.y,B.dV,"")
break A}if("pending"===x||"viewed"===x){t=new C.kK(s,r,"Pedido",B.u,B.y,B.dV,"")
break A}if("accepted"===x){t=new C.kK(s,r,"Aceite",B.dU,B.dW,w,"")
break A}t=new C.kK(s,r,"Sem resposta",B.eP,B.c7,w,"")
break A}return t},
amG(d,e,f){return C.dPJ(d,e,f)},
dPJ(a4,a5,a6){var x=0,w=A.n(y.o),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$amG=A.j(function(a7,a8){if(a7===1){t.push(a8)
x=u}for(;;)switch(x){case 0:if(a6.length===0){v=new A.ait([0,B.a8,0,D.bB2])
x=1
break}s=B.aj
r=B.aj
u=4
q=$.Q().b
q===$&&A.b()
x=7
return A.d(q.S("bookings").ak(0,"id, wedding_id, status, total_amount").U("partner_id",a5).dT("wedding_id",a6),$async$amG)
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
return A.d(q.S("quote_requests").ak(0,"id, wedding_id, status, cancelled_at, created_at").U("partner_id",a5).dT("wedding_id",a6).cJ(0,"created_at",!1),$async$amG)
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
for(m=J.bg(s,o),l=A.v(m),m=new A.ab(m,m.gA(m),l.i("ab<X.E>")),l=l.i("X.E");m.q();){k=m.d
if(k==null)k=l.a(k)
j=J.a7(k)
i=A.a_(j.h(k,"wedding_id"))
h=A.y(j.h(k,"status"))
if(h==null)h=""
if(!n.aw(0,i)||h==="confirmed"||h==="completed")n.j(0,i,k)}g=A.H(q,o)
for(o=J.bg(r,o),m=A.v(o),o=new A.ab(o,o.gA(o),m.i("ab<X.E>")),m=m.i("X.E");o.q();){l=o.d
if(l==null)l=m.a(l)
g.bN(0,A.a_(J.i(l,"wedding_id")),new C.cLK(l))}o=n.$ti
q=A.eG(new A.bt(n,o.i("bt<1>")),q)
m=g.$ti
q.m(0,new A.bt(g,m.i("bt<1>")))
f=A.W(q,A.v(q).c)
q=A.a([],y.R)
for(l=f.length,e=0;e<f.length;f.length===l||(0,A.J)(f),++e){i=f[e]
k=a4.h(0,i)
if(k==null)k="Evento"
k=C.dPI(k,n.h(0,i),g.h(0,i))
q.push(new C.kK(k.a,k.b,k.c,k.d,k.e,k.f,i))}for(o=o.i("c7<2>"),l=new A.c7(n,n.r,n.e,o),k=y.s,d=0;l.q();){j=l.d
a0=J.a7(j)
if(B.e.v(A.a(["confirmed","completed","awaiting_deposit"],k),a0.h(j,"status"))){j=A.aB(a0.h(j,"total_amount"))
d+=j==null?0:j}}m=m.i("cl<2>")
a1=new A.a6(new A.cl(g,m),new C.cLL(),m.i("a6<z.E>")).gA(0)
k=A.a([],k)
for(o=new A.c7(n,n.r,n.e,o);o.q();)k.push(A.a_(J.i(o.d,"id")))
v=new A.ait([d,k,a1,q])
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$amG,w)},
kK:function kK(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cLJ:function cLJ(d,e,f){this.a=d
this.b=e
this.c=f},
cLK:function cLK(d){this.a=d},
cLL:function cLL(){},
dO8(d){var x,w,v=new A.aa(Date.now(),0,!1),u=B.k.aN(A.bi(A.az(v),A.aj(v),A.av(v)).c9(A.bi(A.az(d),A.aj(d),A.av(d))).a,864e8)
if(u===0)return"Hoje"
if(u===1)return"Ontem"
x=B.aT[A.aj(d)-1]
w=A.az(d)===A.az(v)?"":" "+A.az(d)
return""+A.av(d)+" "+x+w},
dnf(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=y.p,k=A.a([],l)
for(x=g!=null,w=0;w<f.length;++w){v=f[w]
u=v.r
t=u.d2()
s=w===0
r=s?m:f[w-1].r.d2()
if(r==null||A.az(r)!==A.az(t)||A.aj(r)!==A.aj(t)||A.av(r)!==A.av(t)){s=s?0:8
q=new A.b3(999,999)
k.push(new A.M(new A.Z(0,s,0,12),new A.ed(B.F,m,m,A.x(m,A.f(C.dO8(t),m,m,m,m,B.zP,m,m),B.o,m,m,new A.R(B.eP,m,m,new A.cx(q,q,q,q),m,m,B.z),m,m,m,M.Oj,m,m,m),m),m))}p=e.$1(v)
s=p?B.et:B.b9
k.push(new A.d8(s,m,m,d.$2(v,p),m))
o=!1
if(p){if(x){s=g.a
q=u.a
if(s>=q)u=s===q&&g.b<u.b
else u=!0
u=!u}else u=o
o=u}u=p?B.et:B.b9
s=B.f.aP(B.k.k(A.hc(t)),2,"0")
q=B.f.aP(B.k.k(A.fW(t)),2,"0")
s=A.a([A.f(s+":"+q,m,m,m,m,D.c5b,m,m)],l)
if(p){q=o?"Vista":"Enviada"
n=o?D.aFA:D.aEW
B.e.m(s,A.a([B.cO,new A.kb(new A.oO(m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,q,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.aa,m,m,m,m),!1,!1,m,!1,!1,n,m)],l))}k.push(new A.M(D.avh,new A.d8(u,m,m,A.F(s,B.t,B.h,B.I,0,m),m),m))}return k},
mh(d,e,f,g,h,i,j,k,l,m,n,o,p){return new C.aq4(g,o,n,k,e,d,f,h,l,j,m,p,null)},
io:function io(d,e,f){this.a=d
this.b=e
this.c=f},
aq4:function aq4(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
b2q:function b2q(){},
Jb:function Jb(d,e){this.a=d
this.b=e},
d_o(d,e,f,g,h,i,j,k,l,m,n){var x=0,w=A.n(y.y),v
var $async$d_o=A.j(function(o,p){if(o===1)return A.k(p,w)
for(;;)switch(x){case 0:x=3
return A.d(A.bM(null,new C.d_p(m,k,h,f,l,g,j,i,n,e),!1,d,!0,!0,null,y.y),$async$d_o)
case 3:v=p===!0
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$d_o,w)},
d_i(d,e,f,g,h,i,j,k,l){var x=0,w=A.n(y.y),v
var $async$d_i=A.j(function(m,n){if(m===1)return A.k(n,w)
for(;;)switch(x){case 0:x=3
return A.d(A.bM(null,new C.d_j(e,j,k,g,l,h,i,f),!1,d,!0,!0,null,y.y),$async$d_i)
case 3:v=n===!0
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$d_i,w)},
d_p:function d_p(d,e,f,g,h,i,j,k,l,m){var _=this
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
aIc:function aIc(){var _=this
_.r=_.f=_.e=_.d=$
_.w=!1
_.c=_.a=null},
bWE:function bWE(d){this.a=d},
bWF:function bWF(d){this.a=d},
bWO:function bWO(d){this.a=d},
bWN:function bWN(d,e){this.a=d
this.b=e},
bWP:function bWP(d){this.a=d},
bWM:function bWM(d,e){this.a=d
this.b=e},
bWQ:function bWQ(d){this.a=d},
bWL:function bWL(d,e){this.a=d
this.b=e},
bWR:function bWR(d,e){this.a=d
this.b=e},
bWJ:function bWJ(d){this.a=d},
bWG:function bWG(d){this.a=d},
bWH:function bWH(d){this.a=d},
bWK:function bWK(d){this.a=d},
bWS:function bWS(d){this.a=d},
bWI:function bWI(d){this.a=d},
d_j:function d_j(d,e,f,g,h,i,j,k){var _=this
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
aIb:function aIb(d){var _=this
_.d=d
_.w=_.r=_.f=_.e=$
_.x=!1
_.c=_.a=null},
bW9:function bW9(d,e,f){this.a=d
this.b=e
this.c=f},
bW8:function bW8(d,e){this.a=d
this.b=e},
bWa:function bWa(d){this.a=d},
bWb:function bWb(d,e){this.a=d
this.b=e},
bWc:function bWc(d){this.a=d},
bWd:function bWd(d){this.a=d},
bWj:function bWj(d,e){this.a=d
this.b=e},
bWi:function bWi(d,e){this.a=d
this.b=e},
bWk:function bWk(d){this.a=d},
bWh:function bWh(d,e){this.a=d
this.b=e},
bWl:function bWl(d){this.a=d},
bWg:function bWg(){},
bWm:function bWm(d){this.a=d},
bWf:function bWf(d){this.a=d},
bWn:function bWn(d,e){this.a=d
this.b=e},
bWe:function bWe(d,e){this.a=d
this.b=e},
bAG:function bAG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dgC(d,e,f,g,h,i,j){return new C.a9a(d,i,j,h,g,f,e,null)},
a9a:function a9a(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.y=j
_.a=k},
aQ6:function aQ6(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cyz:function cyz(d,e){this.a=d
this.b=e},
cyA:function cyA(d){this.a=d},
cyB:function cyB(d){this.a=d},
cyD:function cyD(d,e){this.a=d
this.b=e},
cyE:function cyE(d,e){this.a=d
this.b=e},
cyF:function cyF(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
cyC:function cyC(){},
cyG:function cyG(d,e){this.a=d
this.b=e},
cyH:function cyH(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
blW:function blW(){}},D,O
J=c[1]
A=c[0]
B=c[2]
H=c[386]
I=c[244]
K=c[222]
L=c[350]
M=c[378]
E=c[120]
F=c[355]
N=c[121]
G=c[223]
C=a.updateHolder(c[80],C)
D=c[219]
O=c[206]
C.ku.prototype={
ayl(d,e){var x=d==null?this.a:d
return new C.ku(x,e==null?this.b:e)},
io(d){return this.ayl(d,null)},
t8(d){return this.ayl(null,d)}}
C.jI.prototype={}
C.a1F.prototype={
P(){return new C.ad_()}}
C.ad_.prototype={
af(){this.au()
this.zm()},
zm(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j
var $async$zm=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r={}
q=$.Q()
p=q.b
p===$&&A.b()
x=6
return A.d(p.S("bookings").ak(0,"id, wedding_id, event_date, status, total_amount, deposit_amount, people, cancelled_at").U("id",t.a.d).cg(),$async$zm)
case 6:s=e
r.a=r.b=r.c=null
x=s!=null?7:8
break
case 7:v=10
j=r
x=13
return A.d(q.b.S("payments").ak(0,"id, amount, due_at, status").U("booking_id",t.a.d).BP("type","deposit").cJ(0,"created_at",!1).h9(1).cg(),$async$zm)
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
return A.d(q.S("reviews").ak(0,"rating, comment").U("booking_id",t.a.d).cg(),$async$zm)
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
return A.d(q.S("events").ak(0,"event_type, ceremony_time, venue, location").U("id",A.a_(J.i(s,"wedding_id"))).cg(),$async$zm)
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
case 22:case 8:if(t.c!=null)t.p(new C.bM8(r,t,s))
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
TZ(){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$TZ=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m=null
u=4
x=7
return A.d(s.gO().a_(0,$.iA().gd_(),y.M),$async$TZ)
case 7:r=e
m=A.ew(J.ds(r,new C.bM9(s)))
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
return A.m($async$TZ,w)},
t(b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8="Ver reserva",a9="estrelas",b0="Pagamento",b1="Resto da reserva",b2="Cancelaste",b3=a6.w
if(b3==null)return B.kn
x=J.a7(b3)
w=x.h(b3,"event_date")
v=A.cS(A.p(w==null?"":w))
w=a6.z
u=A.vl(A.y(w==null?a7:J.i(w,"event_type"))).c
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
q=new A.a6(A.a([s,r],y.s),new C.bMa(),y.U).Z(0,", ")
w=A.aB(x.h(b3,"people"))
p=w==null?a7:B.l.G(w)
o=A.aB(x.h(b3,"total_amount"))
if(o==null)o=0
w=a6.x
n=A.aB(w==null?a7:J.i(w,"amount"))
if(n==null)n=0
w=a6.x
w=w==null?a7:J.i(w,"due_at")
w=A.cS(A.p(w==null?"":w))
m=w==null?a7:w.d2()
w=a6.x
l=J.o(w==null?a7:J.i(w,"status"),"paid")
k=a6.a.r
w=v==null
if(w)j=""
else{i=C.d6D(v)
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
if(!g)e.push(new C.io("Como chegar",new C.bMb(b4,s,u,r),!1))
if(!a6.a.f)e.push(new C.io(a8,a6.ga5N(),!0))
return C.mh(e,a7,i,"Amanh\xe3",B.fb,a7,w,a7,G.iB,x,f,h,D.ej)
case"review":x=a6.y
x=A.aB(x==null?a7:J.i(x,"rating"))
d=x==null?a7:B.l.G(x)
if(a6.a.f){x=d==null
if(x)i="\xc0 espera da avalia\xe7\xe3o"
else{i=d===1?"estrela":a9
i="Recebeste "+A.p(d)+" "+i}x=x?D.ej:D.kK
w=w?u:u+", "+C.d6D(v)
h=a6.a.w
g=a6.y
g=A.y(g==null?a7:J.i(g,"comment"))
if((g==null?a7:B.f.B(g).length!==0)===!0){g=a6.y
g.toString
g="\xab"+B.f.B(A.a_(J.i(g,"comment")))+"\xbb"}else g=a7
return C.mh(D.ld,a7,h,"Avalia\xe7\xe3o",B.eD,a7,g,a7,G.iB,i,w,k,x)}a0=w?a7:v.df(2592e9)
x=d==null
i=!x
if(i){h=d===1?"estrela":a9
h="Avaliaste com "+A.p(d)+" "+h}else h=a0==null?"Por avaliar":"Avalia at\xe9 "+A.av(a0)+" "+B.aT[A.aj(a0)-1]
i=i?D.kK:D.kJ
w=w?u:u+", "+C.d6D(v)
g=a6.a.w
f=x?"A tua avalia\xe7\xe3o ajuda outros organizadores.":a7
return C.mh(x?A.a([new C.io("Avaliar",a6.ga5N(),!0)],y.l):D.ld,a7,g,"Como correu?",B.eD,a7,f,a7,G.iB,h,w,k,i)
case"final_due":a1=new A.aa(Date.now(),0,!1)
x=m==null
a2=x?a7:B.k.aN(A.bi(A.az(m),A.aj(m),A.av(m)).c9(A.bi(A.az(a1),A.aj(a1),A.av(a1))).a,864e8)
a3=x?"":", at\xe9 "+A.av(m)+" "+B.aT[A.aj(m)-1]
x=a6.a
if(x.f){w=l?"Resto recebido":"Resto por receber"
i=l?D.kL:D.ej
x=x.w
h=l?"Recebido":"A receber"
h=A.a([new A.T(h,A.aD(n,!1))],y.L)
g=l?a7:"Avisamos o organizador 6 dias antes e nos \xfaltimos 3."
return C.mh(D.ld,a7,x,b0,B.ov,a7,g,a7,h,w,k+a3,b1,i)}if(l)w="Pago"
else if(a2==null)w="Por pagar"
else if(a2<=0)w="Termina hoje"
else{w=a2===1?"dia":"dias"
w="Faltam "+A.p(a2)+" "+w}if(l)i=D.kL
else i=(a2==null?99:a2)<=3?D.akR:D.kJ
x=x.w
h=l?"Pago":"A pagar"
h=A.a([new A.T(h,A.aD(n,!1))],y.L)
g=l?a7:"Sem o pagamento, a reserva \xe9 cancelada."
f=l||a6.x==null?D.ld:A.a([new C.io("Pagar mais tarde",new C.bMc(b4,m),!1),new C.io("Pagar",new C.bMd(a6,b4,k,n),!0)],y.l)
return C.mh(f,a7,x,b0,B.ov,a7,g,a7,h,w,k+a3,b1,i)
case"menus":x=i.f
w=x?"Prontos":"Enviado ao parceiro"
h=p==null?"Menus escolhidos":"Menus de "+A.p(p)+" pessoas"
g=j.length===0?u:u+", "+j
i=i.w
f=x?"Ver tudo":a8
return C.mh(A.a([new C.io(f,x?new C.bMe(b4):a6.ga5N(),!1)],y.l),a7,i,"Menus e alergias",B.r0,a7,a7,a7,G.iB,w,g,h,D.kK)
default:a4=J.o(x.h(b3,"status"),"cancelled_by_partner")
x=x.h(b3,"cancelled_at")
x=A.cS(A.p(x==null?"":x))
a5=x==null?a7:x.d2()
x=a6.a
i=x.f
if(i)h=a4?b2:"Cancelada pelo organizador"
else h=a4?"Cancelada pelo parceiro":b2
if(i)w=w?a7:"O dia "+A.av(v)+" "+B.aT[A.aj(v)-1]+" ficou livre"
else w=a5==null?a7:"Cancelada a "+A.av(a5)+" "+B.aT[A.aj(a5)-1]
x=x.w
i=A.a([],y.L)
if(o>0&&!a6.a.f)i.push(new A.T("Total da reserva",A.aD(o,!1)))
return C.mh(D.ld,a7,x,"Reserva cancelada",K.l7,a7,a7,a7,i,h,w,k+", "+u,D.ej)}}}
C.Sd.prototype={
P(){return new C.aG5()}}
C.aG5.prototype={
af(){this.au()
this.zo()},
zo(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p
var $async$zo=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r=$.Q().b
r===$&&A.b()
x=6
return A.d(r.S("booking_change_requests").ak(0,"kind, from_value, to_value, message, status, booking_id, quote_request_id, new_price").U("id",t.a.c).cg(),$async$zo)
case 6:s=e
if(t.c!=null)t.p(new C.bPB(t,s))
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
return A.m($async$zo,w)},
zf(d,e,f){return this.aT0(d,e,f)},
aT0(d,e,f){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$zf=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.p(new C.bPz(r))
u=4
q=$.Q().b
q===$&&A.b()
x=7
return A.d(q.aF(d,e,y.z),$async$zf)
case 7:x=8
return A.d(r.zo(),$async$zf)
case 8:q=r.c
if(q!=null)q.R(y.q).f.a3(A.c1(null,null,null,null,null,B.x,null,A.f(f,null,null,null,null,null,null,null),null,B.V,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 4:u=3
o=t.pop()
q=r.c
if(q!=null)q.R(y.q).f.a3(D.aa2)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.bPA(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$zf,w)},
rv(d){return this.aZP(d)},
aZP(a7){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$rv=A.j(function(a8,a9){if(a8===1){t.push(a9)
x=u}for(;;)switch(x){case 0:a3=J.a7(a7)
a4=A.y(a3.h(a7,"kind"))
if(a4==null)a4="other"
x=a4==="date"?3:4
break
case 3:j=a3.h(a7,"from_value")
i=A.cS(A.p(j==null?"":j))
j=a3.h(a7,"to_value")
h=A.cS(A.p(j==null?"":j))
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
return A.d(j.S("proposals").ak(0,"price").U("quote_request_id",q).U("status","sent").cJ(0,"created_at",!1).h9(1).cg(),$async$rv)
case 12:o=a9
j=o
g=A.aB(j==null?null:J.i(j,"price"))
r=g==null?null:g
x=10
break
case 11:x=p!=null?13:14
break
case 13:j=$.Q().b
j===$&&A.b()
x=15
return A.d(j.S("bookings").ak(0,"total_amount").U("id",p).cg(),$async$rv)
case 15:n=a9
j=n
g=A.aB(j==null?null:J.i(j,"total_amount"))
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
a3=A.aB(a3.h(a7,"new_price"))
if(a3==null)a3=null
x=18
return A.d(C.d_i(j,d,r,i,a1,a3,a0,e,h),$async$rv)
case 18:x=a9?16:17
break
case 16:x=19
return A.d(s.zo(),$async$rv)
case 19:case 17:x=1
break
case 4:m=A.y(a3.h(a7,"booking_id"))
if(m==null){x=1
break}l=0
u=21
j=$.Q().b
j===$&&A.b()
x=24
return A.d(j.S("bookings").ak(0,"people").U("id",m).cg(),$async$rv)
case 24:k=a9
j=k
j=A.aB(j==null?null:J.i(j,"people"))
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
return A.d(E.a0y(j,m,e,new C.bAG(d,a4,A.p(a0==null?"":a0),A.y(a3.h(a7,"message"))),"A outra parte","Pedido de altera\xe7\xe3o"),$async$rv)
case 27:x=a9?25:26
break
case 25:x=28
return A.d(s.zo(),$async$rv)
case 28:case 26:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$rv,w)},
t(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1="to_value",a2="from_value",a3="Outro dia",a4="new_price",a5=d.d
if(a5==null)return B.kn
x=J.a7(a5)
w=A.y(x.h(a5,"kind"))
if(w==null)w="other"
v=A.y(x.h(a5,"status"))
if(v==null)v="open"
u=C.dll(w,A.y(x.h(a5,a1)))
t=C.dll(w,A.y(x.h(a5,a2)))
switch(v){case"accepted":s=D.bSL
break
case"declined":s=D.bTu
break
case"cancelled":s=D.a7C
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
i=l?B.hu:L.r1
h=d.a
g=h.r
f=l?a3:"Pedido de altera\xe7\xe3o"
if(l)r=h.d?"O dia pedido j\xe1 est\xe1 ocupado":a0
else r=r!=null?r:a0
h=h.e
l=A.a([],y.L)
if(x.h(a5,a4)!=null)l.push(new A.T("Novo total",A.aD(A.dv(x.h(a5,a4)),!1)))
x=j==null||j.length===0?a0:"\xab"+j+"\xbb"
if(v!=="open"||d.e)e=D.ld
else{e=y.l
e=d.a.d?A.a([new C.io("Cancelar",new C.bPC(d,o),!1),new C.io("Editar",new C.bPD(d,a5),!1)],e):A.a([new C.io("Recusar",new C.bPE(d,o),!1),new C.io("Aceitar",new C.bPF(d,o),!0)],e)}return C.mh(e,a0,g,f,i,h,x,a0,l,s.a,r,k,q)}}
C.kK.prototype={}
C.io.prototype={}
C.aq4.prototype={
t(a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null
switch(a7.ax.a){case 0:x=new A.CO([B.dV,B.u,B.y,B.dV,A.aX(B.dV,1.5)])
break
case 1:x=new A.CO([B.bJ,B.u,B.y,B.bJ,A.aX(B.bJ,1.5)])
break
case 2:x=D.bVO
break
case 3:x=D.bVP
break
case 4:x=D.bVQ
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
n=new C.b2q()
x=B.l.ad(A.aO(a9,a8,y.w).w.a.a*0.78,260,320)
m=A.a1(22)
l=w==null?a8:A.aX(w,1.5)
k=y.p
j=A.a([A.F(A.a([A.x(B.F,A.b2(a7.y,B.c7,a8,a8,16),B.o,a8,a8,B.fJ,a8,28,a8,a8,a8,a8,28),B.a7,A.U(A.f(a7.c.toUpperCase(),a8,a8,a8,a8,B.aG,a8,a8),1)],k),B.t,B.h,B.i,0,a8)],k)
i=A.a1(999)
B.e.m(j,A.a([B.ae,new A.d8(B.b9,a8,a8,A.x(a8,A.F(A.a([A.x(a8,a8,B.o,a8,a8,new A.R(t,a8,a8,a8,a8,a8,B.ap),a8,7,a8,a8,a8,a8,7),B.ba,A.f(a7.at,a8,a8,a8,a8,A.aK(a8,a8,u,a8,a8,a8,a8,a8,a8,a8,a8,12,a8,a8,B.D,a8,a8,!0,a8,a8,a8,a8,a8,a8,a8,a8),a8,a8)],k),B.t,B.h,B.I,0,a8),B.o,a8,a8,new A.R(v,a8,s,i,a8,a8,B.z),a8,a8,a8,B.ix,a8,a8,a8),a8)],k))
j.push(B.ae)
j.push(A.f(a7.d,2,B.N,a8,a8,B.a0,a8,a8))
i=a7.e
if(i!=null&&i.length!==0)j.push(new A.M(B.me,A.f(i,a8,a8,a8,a8,B.J,a8,a8),a8))
i=a7.x
if(i!=null&&i.length!==0){h=A.a1(999)
j.push(new A.M(B.jY,new A.d8(B.b9,a8,a8,A.x(a8,A.F(A.a([D.aFG,B.ba,new A.cX(1,B.b1,A.f(i,1,B.N,a8,a8,B.zP,a8,a8),a8)],k),B.t,B.h,B.I,0,a8),B.o,a8,a8,new A.R(B.ag,a8,a8,h,a8,a8,B.z),a8,a8,a8,B.ix,a8,a8,a8),a8),a8))}j.push(B.ae)
for(i=a7.z,h=i.length,g=0;g<i.length;i.length===h||(0,A.J)(i),++g){f=i[g]
j.push(n.$2(f.a,f.b))}i=a7.f
if(i!=null)j.push(n.$2("Total",A.aD(i,!1)))
i=a7.r
if(i!=null)j.push(n.$2("Sinal para confirmar",A.aD(i,!1)))
i=a7.Q
if(i!=null)B.e.m(j,A.a([B.ao,A.f(i,a8,a8,a8,a8,B.tA,a8,a8)],k))
i=a7.w
if(i.length!==0){h=A.a([],k)
for(e=0;e<i.length;++e){d=A.a([],k)
if(e>0)d.push(B.a7)
a0=i[e]
a1=a0.b
a2=a0.c
a3=a2&&a1!=null?B.R:B.u
a4=new A.b3(999,999)
if(a2&&a1!=null)a5=a8
else{a6=new A.be(a1==null?B.bg:B.y,1.5,B.ai,-1)
a5=new A.dP(a6,a6,a6,a6)}if(a1==null)a2=B.Z
else a2=a2?B.u:B.y
d.push(new A.bs(1,B.ak,new A.fA(A.x(B.F,A.f(a0.a,1,B.N,a8,a8,new A.P(!0,a2,a8,a8,a8,a8,13,B.D,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8),a8,a8),B.o,a8,a8,new A.R(a3,a8,a5,new A.cx(a4,a4,a4,a4),a8,a8,B.z),a8,36,a8,B.kY,a8,a8,a8),a1,a8,a8),a8))
B.e.m(h,d)}B.e.m(j,A.a([B.U,A.F(h,B.t,B.h,B.i,0,a8)],k))}return A.aA(A.x(a8,A.w(j,B.B,B.h,B.i),B.o,a8,a8,new A.R(B.u,a8,l,m,a8,a8,B.z),a8,a8,a8,B.bo,a8,a8,a8),a8,x)}}
C.Jb.prototype={
J(){return"ChatCardTone."+this.b}}
C.P4.prototype={
P(){return new C.aIc()}}
C.aIc.prototype={
gDt(){var x=this.d
if(x===$){x=this.a.r
x=this.d=x<1?1:x}return x},
gzv(){var x,w=this.e
if(w===$){x=this.a.x
if(x==null)x=""
w=this.e=new A.aJ(new A.bL(x,B.aH,B.aC),$.ac())}return w},
gRJ(d){var x,w=this.f
if(w===$){x=this.a.z
if(x==null)x=""
w=this.f=new A.aJ(new A.bL(x,B.aH,B.aC),$.ac())}return w},
gRI(){var x,w=this.r
if(w===$){x=this.a.Q
if(x==null)x=""
w=this.r=new A.aJ(new A.bL(x,B.aH,B.aC),$.ac())}return w},
n(){var x=this,w=x.gzv(),v=w.a0$=$.ac()
w.X$=0
w=x.gRJ(0)
w.a0$=v
w.X$=0
w=x.gRI()
w.a0$=v
w.X$=0
x.a8()},
kP(d,e){return this.bir(d,e)},
bir(d,e){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p
var $async$kP=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(s.w){x=1
break}s.p(new C.bWE(s))
u=4
x=7
return A.d(d.$0(),$async$kP)
case 7:r=s.c
if(r==null){x=1
break}r.R(y.q).f.a3(A.c1(null,null,null,null,null,B.x,null,A.f(e,null,null,null,null,null,null,null),null,B.V,null,null,null,null,null,null,null,null,null,null))
r=s.c
r.toString
A.ak(r,!1).al(!0)
u=2
x=6
break
case 4:u=3
p=t.pop()
if(s.c==null){x=1
break}s.p(new C.bWF(s))
s.c.R(y.q).f.a3(A.c1(null,null,null,null,null,B.x,null,A.f("N\xe3o foi poss\xedvel guardar. V\xea se as horas est\xe3o como 14:00.",null,null,null,null,null,null,null),null,B.V,null,null,null,null,null,null,null,null,null,null))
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
if(v.y)w.push(new E.OG("J\xe1 tem uma proposta","Ao guardar, "+v.d+" \xe9 avisado e pode enviar uma proposta nova. A atual deixa de valer.",q))
v=A.a1(22)
u=A.a([A.f(r.a.e,q,q,q,q,B.a0,q,q)],x)
t=r.a.f
if(t.length!==0)u.push(A.f(t,q,q,q,q,B.J,q,q))
v=A.x(q,new A.e6(B.d6,A.F(A.a([A.U(A.w(u,B.H,B.h,B.I),1),A.x(q,B.r4,B.o,q,q,H.ul,q,24,q,q,q,q,24)],x),B.t,B.h,B.i,0,q),q),B.o,q,q,new A.R(B.ag,q,q,v,q,q,B.z),q,q,q,B.cY,q,q,q)
w.push(A.w(A.a([A.f("PARA QUE EVENTO",q,q,q,q,B.aG,q,q),B.M,v],x),B.B,B.h,B.i))
v=r.gDt()
w.push(A.w(A.a([A.f("PESSOAS",q,q,q,q,B.aG,q,q),B.M,new E.a_w("",v,"",new C.bWO(r),q)],x),B.B,B.h,B.i))
v=$.d9F()
u=r.gRJ(0).a.a
if(u.length===0)u=q
t=A.a(["Sem fim"],y.s)
B.e.m(t,v)
s=r.gRI().a.a
if(s.length===0)s="Sem fim"
w.push(new A.q6(A.a([new A.jA("COME\xc7A \xc0S",v,u,new C.bWP(r),"14:00"),new A.jA("ACABA \xc0S",t,s,new C.bWQ(r),q)],y.I),q))
s=r.gzv()
w.push(A.w(A.a([A.f("O QUE PROCURAS",q,q,q,q,B.aG,q,q),B.M,new E.ur(s,"O que procuras",4,q,q)],x),B.B,B.h,B.i))
w.push(D.ce3)
x=r.w
v=x?q:new C.bWR(r,d)
return E.aXa(d,w,new E.HD("Cancelar pedido",v,"Guardar",x?q:new C.bWS(r),1,q),new E.HR("Editar pedido","Pedido de or\xe7amento, "+p,q))}}
C.P2.prototype={
P(){return new C.aIb(D.bAF)}}
C.aIb.prototype={
aXF(d){return B.c3[A.dB(d)-1]+" "+A.av(d)+" "+B.aT[A.aj(d)-1]},
aku(d,e){return A.az(d)===A.az(e)&&A.aj(d)===A.aj(e)&&A.av(d)===A.av(e)},
ga30(){var x=this.e
return x===$?this.e=this.a.r:x},
gU8(){var x=this.f
return x===$?this.f=this.a.x!=null:x},
gnN(){var x,w,v=this,u=v.r
if(u===$){x=v.a.x
x=x==null?"":B.l.a5(x,0)
w=$.ac()
v.r!==$&&A.b_()
u=v.r=new A.aJ(new A.bL(x,B.aH,B.aC),w)}return u},
gzv(){var x,w=this.w
if(w===$){x=this.a.w
if(x==null)x=""
w=this.w=new A.aJ(new A.bL(x,B.aH,B.aC),$.ac())}return w},
af(){this.au()
this.Tu()},
Tu(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$Tu=A.j(function(d,e){if(d===1){u.push(e)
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
return A.d(o.U("partner_id",n==null?"":n).dT("status",["awaiting_deposit","confirmed"]),$async$Tu)
case 6:r=e
for(o=J.ag(r);o.q();){q=o.gD(o)
n=J.i(q,"event_date")
p=A.cS(A.p(n==null?"":n))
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
k=A.W(new A.a6(A.a([new A.T(A.bi(A.az(l),A.aj(l),A.av(l)-1),"Dia antes"),new A.T(A.bi(A.az(l),A.aj(l),A.av(l)+1),"Dia a seguir"),new A.T(A.bi(A.az(l),A.aj(l),A.av(l)+7),"Uma semana depois"),new A.T(A.bi(A.az(l),A.aj(l),A.av(l)+14),"Duas semanas depois")],y.r),new C.bW9(t,new A.aa(o,0,!1),j),n),n.i("z.E"))
if(!B.e.bO(k,new C.bWa(t)))B.e.ed(k,0,new A.T(t.a.r,"O dia que propuseste"))
if(t.c!=null)t.p(new C.bWb(t,k))
return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Tu,w)},
n(){var x=this.gnN(),w=$.ac()
x.a0$=w
x.X$=0
x=this.gzv()
x.a0$=w
x.X$=0
this.a8()},
kP(d,e){return this.biq(d,e)},
biq(d,e){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p
var $async$kP=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(s.x){x=1
break}s.p(new C.bWc(s))
u=4
x=7
return A.d(d.$0(),$async$kP)
case 7:r=s.c
if(r==null){x=1
break}r.R(y.q).f.a3(A.c1(null,null,null,null,null,B.x,null,A.f(e,null,null,null,null,null,null,null),null,B.V,null,null,null,null,null,null,null,null,null,null))
r=s.c
r.toString
A.ak(r,!1).al(!0)
u=2
x=6
break
case 4:u=3
p=t.pop()
if(s.c==null){x=1
break}s.p(new C.bWd(s))
s.c.R(y.q).f.a3(A.c1(null,null,null,null,null,B.x,null,A.f("N\xe3o foi poss\xedvel guardar. Tenta novamente.",null,null,null,null,null,null,null),null,B.V,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$kP,w)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gnN(),f=B.f.B(g.a.a)
f=A.aQ(f," ","")
x=A.f6(A.aQ(f,",","."))
w=B.e.gI(i.a.d.split(" "))
f=i.a
v=f.e
u=A.a1(22)
t=y.p
u=A.x(h,A.F(A.a([A.U(A.w(A.a([F.ac6,B.aB,A.f(i.aXF(f.f),h,h,h,h,B.a0,h,h)],t),B.H,B.h,B.i),1),A.x(h,F.ac7,B.o,h,h,new A.R(B.eP,h,h,A.a1(999),h,h,B.z),h,h,h,B.e_,h,h,h)],t),B.t,B.h,B.i,0,h),B.o,h,h,new A.R(B.ag,h,h,u,h,h,B.z),h,h,h,B.j6,h,h,h)
f=A.a1(22)
s=A.a([],t)
for(r=0;q=i.d,p=q.length,r<p;++r){p=r===p-1?h:B.hd
q=q[r]
o=q.a
q=A.w(A.a([A.f(B.c3[A.dB(o)-1]+" "+A.av(o)+" "+B.aT[A.aj(o)-1],h,h,h,h,B.a0,h,h),A.f(q.b,h,h,h,h,B.J,h,h)],t),B.H,B.h,B.I)
o=i.d[r].a
n=i.e
if(n===$){n=i.e=i.a.r
m=n}else m=n
l=A.az(o)===A.az(n)&&A.aj(o)===A.aj(n)&&A.av(o)===A.av(n)?B.R:B.av
if(A.az(o)===A.az(m)&&A.aj(o)===A.aj(m)&&A.av(o)===A.av(m))k=h
else{j=new A.be(I.kO,1.5,B.ai,-1)
k=new A.dP(j,j,j,j)}o=A.az(o)===A.az(m)&&A.aj(o)===A.aj(m)&&A.av(o)===A.av(m)?B.r4:h
s.push(A.d0(B.bv,A.x(h,A.F(A.a([new A.bs(1,B.ak,q,h),A.x(h,o,B.o,h,h,new A.R(l,h,k,h,h,h,B.ap),h,24,h,h,h,h,24)],t),B.t,B.h,B.i,0,h),B.o,h,B.d6,new A.R(h,h,p,h,h,h,B.z),h,h,h,h,h,h,h),B.a2,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.bWj(i,r),h,h,h,h,h,h,!1,B.b0))}f=A.x(h,A.w(s,B.t,B.h,B.i),B.o,h,h,new A.R(B.ag,h,h,f,h,h,B.z),h,h,h,B.cY,h,h,h)
f=A.w(A.a([A.f("DIAS LIVRES NA TUA AGENDA",h,h,h,h,B.aG,h,h),B.M,f],t),B.B,B.h,B.i)
s=i.a.y
s=A.a([s==null?"Mesmo pre\xe7o":"Mesmo pre\xe7o, "+A.aD(s,!1),"Outro pre\xe7o"],y.s)
q=i.gU8()?1:0
q=A.a([new E.PZ(s,q,new C.bWk(i),h)],t)
if(i.gU8()){s=A.a1(26)
p=A.aX(B.y,1.5)
B.e.m(q,A.a([B.M,A.x(h,A.F(A.a([F.abR,B.af,A.U(A.cv(h,B.a8,!1,h,!0,B.x,h,A.cB(),g,h,h,h,h,h,2,F.QA,B.a2,!0,h,!0,h,!1,h,B.aF,h,h,h,h,B.h6,h,h,h,1,h,h,!1,"\u2022",h,new C.bWl(i),h,h,h,!1,h,h,!1,h,!0,h,B.ar,h,h,h,h,h,h,h,h,h,h,h,B.bT,!0,B.az,h,B.b8,h,h,h,h),1),F.ac0],t),B.t,B.h,B.i,0,h),B.o,h,h,new A.R(B.u,h,p,s,h,h,B.z),h,52,h,B.fv,h,h,h)],t))}g=A.w(q,B.B,B.h,B.i)
g=A.w(A.a([A.f("PRE\xc7O",h,h,h,h,B.aG,h,h),B.M,g],t),B.B,B.h,B.i)
s=i.gzv()
t=A.a([new E.OG("Enviado, por responder","Enquanto "+w+" n\xe3o responder, podes mudar o dia ou cancelar.",h),u,f,g,A.w(A.a([A.f("MENSAGEM PARA "+w.toUpperCase(),h,h,h,h,B.aG,h,h),B.M,new E.ur(s,h,2,h,h)],t),B.B,B.h,B.i),A.f("Se "+w+" aceitar, o dia do pedido muda para este. O dia do evento n\xe3o muda sozinho.",h,h,h,h,B.bU,h,h)],t)
g=i.x
f=g?h:new C.bWm(i)
if(!g)if(i.gU8())g=x==null||x<=0
else g=!1
else g=!0
return E.aXa(d,t,new E.HD("Cancelar",f,"Guardar",g?h:new C.bWn(i,x),1,h),new E.HR("Editar outro dia",v,h))}}
C.bAG.prototype={}
C.a9a.prototype={
P(){return new C.aQ6()}}
C.aQ6.prototype={
af(){this.au()
this.Aa()},
Aa(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p
var $async$Aa=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r=$.Q().b
r===$&&A.b()
x=6
return A.d(r.S("quote_requests").ak(0,"id, status, people, message, event_date, location, cancelled_at, package_snapshot, start_time, end_time, created_at").U("wedding_id",t.a.c).U("partner_id",t.a.d).cJ(0,"created_at",!1).h9(1).cg(),$async$Aa)
case 6:s=e
if(t.c!=null)t.p(new C.cyz(t,s))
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
return A.m($async$Aa,w)},
Ad(d,e,f){return this.bin(d,e,f)},
bin(d,e,f){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$Ad=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.p(new C.cyA(r))
u=4
q=$.Q().b
q===$&&A.b()
x=7
return A.d(q.aF(d,e,y.z),$async$Ad)
case 7:x=8
return A.d(r.Aa(),$async$Ad)
case 8:q=r.c
if(q!=null)q.R(y.q).f.a3(A.c1(null,null,null,null,null,B.x,null,A.f(f,null,null,null,null,null,null,null),null,B.V,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 4:u=3
o=t.pop()
q=r.c
if(q!=null)q.R(y.q).f.a3(D.aa2)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.cyB(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Ad,w)},
b8s(d){var x=J.a7(d),w=x.h(d,"event_date"),v=A.cS(A.p(w==null?"":w))
if(v!=null)return B.c3[A.dB(v)-1]+" "+A.av(v)+" "+B.aT[A.aj(v)-1]
x=A.y(x.h(d,"location"))
x=x==null?null:B.f.B(x)
return x==null?"":x},
V3(d){var x,w="location",v=J.a7(d),u=v.h(d,"event_date"),t=A.cS(A.p(u==null?"":u))
u=A.a([],y.s)
if(t!=null)u.push(B.c3[A.dB(t)-1]+" "+A.av(t)+" "+B.aT[A.aj(t)-1])
x=A.y(v.h(d,w))
x=x==null?null:B.f.B(x).length!==0
if(x===!0)u.push(B.f.B(A.a_(v.h(d,w))))
return B.e.Z(u,", ")},
t(b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8="package_snapshot",a9="Pedido de or\xe7amento",b0=a6.d
if(b0==null)return B.kn
x=J.a7(b0)
w=A.a_(x.h(b0,"id"))
v=x.h(b0,"cancelled_at")==null
u=y.f
t=u.b(x.h(b0,a8))?u.a(x.h(b0,a8)):a7
u=t==null
s=!u
r=x.h(b0,"created_at")
q=A.cS(A.p(r==null?"":r))
p=A.y(x.h(b0,"status"))
if(p==null)p="pending"
if(s)r=(p==="pending"||p==="viewed")&&q!=null&&new A.aa(Date.now(),0,!1).fK(q.d2().df(1728e8))
else r=!1
o=r?"expired":p
if(v)n=o==="pending"||o==="viewed"||o==="proposal_sent"
else n=!1
if(v)m=o==="pending"||o==="viewed"
else m=!1
r=A.aB(x.h(b0,"people"))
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
if(!v)e=D.a7C
else{switch(o){case"proposal_sent":x=a6.a.e?D.bSv:D.bSq
break
case"accepted":x=D.bSK
break
case"expired":x=new A.T(s?"Sem resposta em 48 h":"Expirado",D.ej)
break
case"declined":x=new A.T(a6.a.e?"Recusado":"Recusado pelo parceiro",D.ej)
break
default:if(a6.a.e)x=D.HF
else{x=s?"\xc0 espera do parceiro, at\xe9 48 h":"Enviado, \xe0 espera da resposta"
x=new A.T(x,s?D.kJ:D.ej)}break}e=x}d=e.a
a0=a7
a1=e.b
a0=a1
a2=d
a3=A.a([],y.l)
x=!a6.e
if(x&&a6.a.e&&m){a3.push(new C.io("Recusar",new C.cyD(a6,w),!1))
if(s)a3.push(new C.io("Aceitar",new C.cyE(a6,w),!0))
else a3.push(new C.io("Enviar proposta",new C.cyF(a6,b1,w,b0,f,g,l,k),!0))}else if(x&&!a6.a.e&&n){if(s)a3.push(new C.io("Cancelar pedido",new C.cyG(a6,w),!1))
a3.push(new C.io("Editar pedido",new C.cyH(a6,b1,w,b0,l,k,o,i,h),!1))}x=s?B.Ex:B.ow
v=a6.a.y
u=s?"Pedido de reserva":a9
r=a6.V3(b0).length===0?a7:a6.V3(b0)
a4=A.a([],y.L)
if(l!=null)a4.push(new A.T("Pessoas",A.p(l)))
if(g!=null)a4.push(new A.T("Hora",g))
if(o==="expired"&&s)a5=a6.a.e?"N\xe3o respondeste em 48 h e o pedido ficou sem efeito.":"O parceiro n\xe3o respondeu em 48 h e o pedido ficou sem efeito. Se pagaste ao pedir, o valor \xe9 libertado no cart\xe3o."
else if(k==null||k.length===0)a5=s&&m&&!a6.a.e?"Se n\xe3o aceitar em 48 h, o pedido fica sem efeito e o sinal \xe9 libertado.":a7
else a5="\xab"+k+"\xbb"
return C.mh(a3,a7,v,u,x,a7,a5,a7,a4,a2,r,f,a0)}}
C.blW.prototype={
$3$1(d,e,f,g){return N.df5(d,null,!1,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
var z=a.updateTypes(["E<~>()","P4(K)","P2(K)"])
C.cQq.prototype={
$2(d,e){return J.md(this.a,new C.cQr(d,e))},
$S:455}
C.cQr.prototype={
$1(d){var x=J.a7(d)
return J.o(x.h(d,"type"),this.a)&&J.o(x.h(d,"status"),this.b)},
$S:62}
C.bM8.prototype={
$0(){var x,w=this.b
w.w=this.c
x=this.a
w.x=x.c
w.y=x.b
w.z=x.a},
$S:0}
C.bM9.prototype={
$1(d){return d.a===this.a.a.d},
$S:89}
C.bMa.prototype={
$1(d){return d.length!==0},
$S:6}
C.bMb.prototype={
$0(){var x=this,w=x.b
if(w.length===0)w=x.c
return A.Rd(x.a,x.d,w,null,null)},
$S:0}
C.bMc.prototype={
$0(){var x=null,w=this.a.R(y.q).f,v=this.b
w.a3(A.c1(x,x,x,x,x,B.x,x,A.f(v==null?"Podes pagar mais tarde nas Reservas.":"Podes pagar at\xe9 "+A.av(v)+" "+B.aT[A.aj(v)-1]+", nas Reservas.",x,x,x,x,x,x,x),x,B.V,x,x,x,x,x,x,x,x,x,x))},
$S:0}
C.bMd.prototype={
$0(){var x=this,w=null,v=x.a.x
v.toString
v=A.a_(J.i(v,"id"))
A.ad(x.b).ag("/pay",new A.oz(v,x.c,"final_payment",x.d,w,w,w,!1,w,w,w,w,w,w,w),y.X)},
$S:0}
C.bMe.prototype={
$0(){return A.ad(this.a).ag("/partner-requests",null,y.X)},
$S:0}
C.bPB.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bPz.prototype={
$0(){return this.a.e=!0},
$S:0}
C.bPA.prototype={
$0(){return this.a.e=!1},
$S:0}
C.bPC.prototype={
$0(){return this.a.zf("cancel_booking_change",A.S(["p_id",this.b],y.N,y.z),"Cancelado.")},
$S:0}
C.bPD.prototype={
$0(){return this.a.rv(this.b)},
$S:0}
C.bPE.prototype={
$0(){return this.a.zf("respond_booking_change",A.S(["p_id",this.b,"p_accept",!1],y.N,y.z),"Recusaste.")},
$S:0}
C.bPF.prototype={
$0(){return this.a.zf("respond_booking_change",A.S(["p_id",this.b,"p_accept",!0],y.N,y.z),"Aceite.")},
$S:0}
C.cLJ.prototype={
$0(){return this.a.$1(J.i(this.b,this.c))},
$S:0}
C.cLK.prototype={
$0(){return this.a},
$S:214}
C.cLL.prototype={
$1(d){var x=J.a7(d)
if(x.h(d,"cancelled_at")==null)x=J.o(x.h(d,"status"),"pending")||J.o(x.h(d,"status"),"viewed")
else x=!1
return x},
$S:40}
C.b2q.prototype={
$2(d,e){var x=null
return A.x(x,A.F(A.a([A.U(A.f(d,x,x,x,x,B.J,x,x),1),A.f(e,x,x,x,x,B.bI,x,x)],y.p),B.t,B.h,B.i,0,x),B.o,x,x,O.q5,x,x,x,B.ey,x,x,x)},
$S:127}
C.d_p.prototype={
$1(d){var x=this
return new C.P4(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,null)},
$S:z+1}
C.bWE.prototype={
$0(){return this.a.w=!0},
$S:0}
C.bWF.prototype={
$0(){return this.a.w=!1},
$S:0}
C.bWO.prototype={
$1(d){var x=this.a
return x.p(new C.bWN(x,d))},
$S:10}
C.bWN.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bWP.prototype={
$1(d){var x=this.a
return x.p(new C.bWM(x,d))},
$S:3}
C.bWM.prototype={
$0(){var x=this.b
this.a.gRJ(0).sbx(0,x)
return x},
$S:0}
C.bWQ.prototype={
$1(d){var x=this.a
return x.p(new C.bWL(x,d))},
$S:3}
C.bWL.prototype={
$0(){var x=this.a.gRI(),w=this.b
if(w==="Sem fim")w=""
x.sbx(0,w)
return w},
$S:0}
C.bWR.prototype={
$0(){var x=0,w=A.n(y.H),v,u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.d(A.hi(!0,new C.bWJ(t),u.b,y.y),$async$$0)
case 3:if(e!==!0||t.c==null){x=1
break}x=4
return A.d(t.kP(new C.bWK(t),"Pedido cancelado."),$async$$0)
case 4:case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
C.bWJ.prototype={
$1(d){var x=null
return new A.f4(D.chU,A.f(this.a.a.d+" \xe9 avisado. Se havia sinal cativo, \xe9 libertado.",x,x,x,x,x,x,x),A.a([new A.ap(A.cW(B.zS,x,x,new C.bWG(d),x,x),x),new A.ap(A.bE(D.cgW,new C.bWH(d),x),x)],y.p),x)},
$S:20}
C.bWG.prototype={
$0(){return A.ak(this.a,!1).al(!1)},
$S:0}
C.bWH.prototype={
$0(){return A.ak(this.a,!1).al(!0)},
$S:0}
C.bWK.prototype={
$0(){var x=$.Q().b
x===$&&A.b()
return x.aF("cancel_quote_request",A.S(["p_id",this.a.a.c],y.N,y.z),y.H)},
$S:129}
C.bWS.prototype={
$0(){var x=this.a
return x.kP(new C.bWI(x),"Pedido atualizado.")},
$S:0}
C.bWI.prototype={
$0(){var x,w,v,u,t,s=$.Q().b
s===$&&A.b()
x=this.a
w=x.a.c
v=x.gDt()
u=B.f.B(x.gzv().a.a)
if(u.length===0)u=null
t=B.f.B(x.gRJ(0).a.a)
if(t.length===0)t=null
x=B.f.B(x.gRI().a.a)
return s.aF("update_quote_request",A.S(["p_id",w,"p_people",v,"p_message",u,"p_start",t,"p_end",x.length===0?null:x],y.N,y.z),y.H)},
$S:129}
C.d_j.prototype={
$1(d){var x=this
return new C.P2(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,null)},
$S:z+2}
C.bW9.prototype={
$1(d){return d.a.fK(this.b)&&!B.e.bO(this.c,new C.bW8(this.a,d))},
$S:277}
C.bW8.prototype={
$1(d){return this.a.aku(d,this.b.a)},
$S:99}
C.bWa.prototype={
$1(d){var x=this.a
return x.aku(d.a,x.a.r)},
$S:277}
C.bWb.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bWc.prototype={
$0(){return this.a.x=!0},
$S:0}
C.bWd.prototype={
$0(){return this.a.x=!1},
$S:0}
C.bWj.prototype={
$0(){var x=this.a
return x.p(new C.bWi(x,this.b))},
$S:0}
C.bWi.prototype={
$0(){var x=this.a
return x.e=x.d[this.b].a},
$S:0}
C.bWk.prototype={
$1(d){var x=this.a
return x.p(new C.bWh(x,d))},
$S:10}
C.bWh.prototype={
$0(){return this.a.f=this.b===1},
$S:0}
C.bWl.prototype={
$1(d){return this.a.p(new C.bWg())},
$S:3}
C.bWg.prototype={
$0(){},
$S:0}
C.bWm.prototype={
$0(){var x=this.a
return x.kP(new C.bWf(x),"Cancelado.")},
$S:0}
C.bWf.prototype={
$0(){var x=$.Q().b
x===$&&A.b()
return x.aF("cancel_booking_change",A.S(["p_id",this.a.a.c],y.N,y.z),y.H)},
$S:129}
C.bWn.prototype={
$0(){var x=this.a
return x.kP(new C.bWe(x,this.b),"Outro dia atualizado.")},
$S:0}
C.bWe.prototype={
$0(){var x,w,v,u,t,s,r=$.Q().b
r===$&&A.b()
x=this.a
w=x.a.c
v=x.ga30()
u=B.f.aP(B.k.k(A.aj(x.ga30())),2,"0")
t=B.f.aP(B.k.k(A.av(x.ga30())),2,"0")
s=B.f.B(x.gzv().a.a)
if(s.length===0)s=null
x=x.gU8()?this.b:0
return r.aF("update_booking_change",A.S(["p_id",w,"p_to",""+A.az(v)+"-"+u+"-"+t,"p_message",s,"p_price",x],y.N,y.z),y.H)},
$S:129}
C.cyz.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cyA.prototype={
$0(){return this.a.e=!0},
$S:0}
C.cyB.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cyD.prototype={
$0(){return this.a.Ad("decline_quote_request",A.S(["p_quote_request_id",this.b],y.N,y.z),"Pedido recusado.")},
$S:0}
C.cyE.prototype={
$0(){return this.a.Ad("accept_package_request",A.S(["p_quote_request_id",this.b],y.N,y.z),"Pedido aceite.")},
$S:0}
C.cyF.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:r=v.a
q=r.a
p=q.c
q=q.f
u=v.d
t=r.b8s(u)
u=A.a([r.V3(u)],y.s)
s=v.f
if(s!=null)u.push(s)
s=v.r
if(s!=null)u.push(A.p(s)+" pessoas")
x=4
return A.d(E.a0B(v.b,q,p,t,null,v.c,new A.a6(u,new C.cyC(),y.U).Z(0,", "),v.w,v.e),$async$$0)
case 4:x=e?2:3
break
case 2:x=5
return A.d(r.Aa(),$async$$0)
case 5:case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
C.cyC.prototype={
$1(d){return d.length!==0},
$S:6}
C.cyG.prototype={
$0(){return this.a.Ad("cancel_quote_request",A.S(["p_id",this.b],y.N,y.z),"Pedido cancelado.")},
$S:0}
C.cyH.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=v.a
s=t.a
r=s.f
q=s.r
if(q==null)q="Evento"
s=s.w
if(s==null)s=t.V3(v.d)
u=v.e
if(u==null){t.a.toString
u=null}if(u==null)u=1
t.a.toString
x=4
return A.d(C.d_o(v.b,v.x,s,null,q,v.r==="proposal_sent",v.f,r,u,v.c,v.w),$async$$0)
case 4:x=e?2:3
break
case 2:x=5
return A.d(t.Aa(),$async$$0)
case 5:case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1};(function installTearOffs(){var x=a._instance_0u
x(C.ad_.prototype,"ga5N","TZ",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.O,[C.ku,C.jI,C.kK,C.io,C.bAG,C.blW])
x(A.cq,[C.cQq,C.b2q])
x(A.bw,[C.cQr,C.bM9,C.bMa,C.cLL,C.d_p,C.bWO,C.bWP,C.bWQ,C.bWJ,C.d_j,C.bW9,C.bW8,C.bWa,C.bWk,C.bWl,C.cyC])
w(C.a1F,A.dE)
w(C.ad_,A.dy)
x(A.bP,[C.bM8,C.bMb,C.bMc,C.bMd,C.bMe,C.bPB,C.bPz,C.bPA,C.bPC,C.bPD,C.bPE,C.bPF,C.cLJ,C.cLK,C.bWE,C.bWF,C.bWN,C.bWM,C.bWL,C.bWR,C.bWG,C.bWH,C.bWK,C.bWS,C.bWI,C.bWb,C.bWc,C.bWd,C.bWj,C.bWi,C.bWh,C.bWg,C.bWm,C.bWf,C.bWn,C.bWe,C.cyz,C.cyA,C.cyB,C.cyD,C.cyE,C.cyF,C.cyG,C.cyH])
x(A.I,[C.Sd,C.P4,C.P2,C.a9a])
x(A.Y,[C.aG5,C.aIc,C.aIb,C.aQ6])
w(C.aq4,A.G)
w(C.Jb,A.fo)})()
A.bz(b.typeUniverse,JSON.parse('{"a1F":{"I":[],"e":[],"h":[]},"ad_":{"Y":["a1F"]},"Sd":{"I":[],"e":[],"h":[]},"aG5":{"Y":["Sd"]},"aq4":{"G":[],"e":[],"h":[]},"P4":{"I":[],"e":[],"h":[]},"P2":{"I":[],"e":[],"h":[]},"aIc":{"Y":["P4"]},"aIb":{"Y":["P2"]},"a9a":{"I":[],"e":[],"h":[]},"aQ6":{"Y":["a9a"]}}'))
var y=(function rtii(){var x=A.A
return{M:x("E<t<hX>>"),l:x("r<io>"),g:x("r<aa>"),r:x("r<+(aa,c)>"),L:x("r<+(c,c)>"),s:x("r<c>"),I:x("r<jA>"),p:x("r<e>"),R:x("r<kK>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dN"),S:x("fj<@>"),o:x("+booked,bookingIds,pending,rows(V,t<c>,u,t<kK>)"),N:x("c"),_:x("a6<+(aa,c)>"),U:x("a6<c>"),q:x("di"),y:x("B"),z:x("@"),O:x("t<@>?"),X:x("O?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.LJ=new C.blW()
D.kJ=new C.Jb(0,"pending")
D.akR=new C.Jb(1,"urgent")
D.kK=new C.Jb(2,"done")
D.kL=new C.Jb(3,"doneLine")
D.ej=new C.Jb(4,"neutral")
D.bAR=x([],A.A("r<jI>"))
D.Md=new C.ku(!1,D.bAR)
D.avh=new A.Z(4,3,4,8)
D.aEW=new A.aY(B.cw,14,B.Z,null,null,null)
D.aDB=new A.b4(57489,"HeroiconsSolid",null,!1)
D.aFA=new A.aY(D.aDB,16,B.R,null,null,null)
D.aFG=new A.aY(B.hu,12,B.c7,null,null,null)
D.ld=x([],y.l)
D.bB2=x([],y.R)
D.bAF=x([],y.r)
D.bSq=new A.T("Proposta recebida",D.kK)
D.bSv=new A.T("Proposta enviada",D.ej)
D.bSK=new A.T("Aceite",D.kK)
D.bSL=new A.T("Aceite",D.kL)
D.a7C=new A.T("Cancelado",D.ej)
D.HF=new A.T("Por responder",D.kJ)
D.bTu=new A.T("Recusado",D.ej)
D.bVO=new A.CO([null,B.dU,B.dW,B.dW,null])
D.bVP=new A.CO([B.R,B.dU,B.dW,B.dW,null])
D.bVQ=new A.CO([null,B.eP,B.c7,B.Z,null])
D.ci_=new A.D("Ainda n\xe3o h\xe1 uma reserva aceite nesta conversa.",null,null,null,null,null,null,null,null,null)
D.a9Y=new A.bJ(D.ci_,null,null,null,null,null,null,null,null,null,null,null,null,B.V,!1,null,null,null,B.x,null)
D.cbe=new A.D("N\xe3o foi poss\xedvel concluir. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.aa2=new A.bJ(D.cbe,null,null,null,null,null,null,null,null,null,null,null,null,B.V,!1,null,null,null,B.x,null)
D.cka=new A.D("N\xe3o foi poss\xedvel enviar o anexo. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.aa3=new A.bJ(D.cka,null,null,null,null,null,null,null,null,null,null,null,null,B.V,!1,null,null,null,B.x,null)
D.c5b=new A.P(!0,B.Z,null,null,null,null,12,B.b6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ce3=new A.D("O dia e o local v\xeam do evento: mudam-se nas Defini\xe7\xf5es do evento.",null,B.bU,null,null,null,null,null,null,null)
D.cgW=new A.D("Cancelar pedido",null,null,null,null,null,null,null,null,null)
D.chU=new A.D("Cancelar o pedido?",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["XkyFDsgShiuroV91C4yMuwKEFDQ="]=a.current})($__dart_deferred_initializers__);