((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,H,I,K,L,M,E,F,N,G,C={kI:function kI(d,e){this.a=d
this.b=e},
RL(d){var x=0,w=A.n(y.T),v,u,t,s,r,q,p,o,n
var $async$RL=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=3
return A.d(A.ap9(null,d),$async$RL)
case 3:u=$.R().b
u===$&&A.b()
x=4
return A.d(u.S("bookings").al(0,"status, total_amount, deposit_amount, payments(type, status)").U("proposal_id",d).cP(0,"created_at",!1).he(1).cj(),$async$RL)
case 4:t=f
if(t==null){v=null
x=1
break}u=J.a7(t)
s=A.y(u.h(t,"status"))
if(s==null)s=""
if(B.f.aZ(s,"cancelled")||s==="expired"){v="cancelled"
x=1
break}r=y.O.a(u.h(t,"payments"))
q=new C.cVE(r==null?B.aj:r)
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
return A.m($async$RL,w)},
cVE:function cVE(d){this.a=d},
cVF:function cVF(d,e){this.a=d
this.b=e},
b4E(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){return new C.jS(l,j,k,s,r,o,q,p,n,m,i,g,h,f,e,d)},
jS:function jS(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){var _=this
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
dgu(d,e,f,g,h){return new C.a2G(d,f,h,g,e,null)},
dc7(d){return B.c3[A.ds(d)-1]+" "+A.aw(d)+" "+B.aU[A.aj(d)-1]},
a2G:function a2G(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.a=i},
aeg:function aeg(){var _=this
_.z=_.y=_.x=_.w=null
_.d=$
_.c=_.a=null},
bQc:function bQc(d,e,f){this.a=d
this.b=e
this.c=f},
bQd:function bQd(d){this.a=d},
bQe:function bQe(){},
bQf:function bQf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bQg:function bQg(d,e){this.a=d
this.b=e},
bQh:function bQh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bQi:function bQi(d){this.a=d},
drb(d,e){var x
if(e==null)return""
if(d==="date"){x=A.cV(e)
if(x!=null)return B.c3[A.ds(x)-1]+" "+A.aw(x)+" "+B.aU[A.aj(x)-1]}if(d==="people")return e+" pessoas"
return e},
SX:function SX(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aI6:function aI6(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
bTF:function bTF(d,e){this.a=d
this.b=e},
bTD:function bTD(d){this.a=d},
bTE:function bTE(d){this.a=d},
bTG:function bTG(d,e){this.a=d
this.b=e},
bTH:function bTH(d,e){this.a=d
this.b=e},
bTI:function bTI(d,e){this.a=d
this.b=e},
bTJ:function bTJ(d,e){this.a=d
this.b=e},
drx(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.Z(22),k=y.p,j=A.a([],k)
for(x=J.a7(d),w=0;w<x.gA(d);++w){v=w===x.gA(d)-1?m:B.hh
u=new A.b5(12,12)
u=A.x(m,B.QQ,B.n,m,m,new A.Q(B.c9,m,m,new A.cA(u,u,u,u),m,m,B.z),m,44,m,m,m,m,44)
t=A.a([A.f(x.h(d,w).a,m,m,m,m,B.a1,m,m)],k)
if(x.h(d,w).b.length!==0)t.push(A.f(x.h(d,w).b,m,m,m,m,B.K,m,m))
t=A.w(t,B.F,B.h,B.i)
s=x.h(d,w)
r=new A.b5(999,999)
if(x.h(d,w).f==null)q=m
else{q=x.h(d,w).f
q.toString
p=new A.bg(q,1.5,B.J,-1)
q=new A.dR(p,p,p,p)}o=x.h(d,w)
n=x.h(d,w)
j.push(A.d0(B.bw,A.x(m,A.G(A.a([u,B.a7,new A.bv(1,B.ak,t,m),B.a8,A.x(m,A.f(o.c,m,m,m,m,new A.P(!0,n.e,m,m,m,m,12,B.D,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m),B.n,m,m,new A.Q(s.d,m,q,new A.cA(r,r,r,r),m,m,B.z),m,m,m,B.iz,m,m,m),B.b8,B.hB],k),B.t,B.h,B.i,0,m),B.n,m,B.ir,new A.Q(m,m,v,m,m,m,B.z),m,m,m,B.eD,m,m,m),B.a2,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new C.cQV(e,d,w),m,m,m,m,m,m,!1,B.aV))}return A.x(m,A.w(j,B.t,B.h,B.i),B.n,m,m,new A.Q(B.ah,m,m,l,m,m,B.z),m,m,m,B.d0,m,m,m)},
dW0(d,e,f){var x,w=null,v="Cancelado",u=B.f.d_(d,", "),t=u<0,s=t?d:B.f.a9(d,0,u),r=t?"":B.f.bz(d,u+2)
if(e!=null){t=A.y(J.i(e,"status"))
switch(t==null?"":t){case"confirmed":t=new C.kV(s,r,"Reservado",B.dW,B.dY,w,"")
break
case"completed":t=new C.kV(s,r,"Conclu\xeddo",B.eT,B.c9,w,"")
break
case"awaiting_deposit":t=new C.kV(s,r,"Aceite",B.u,B.y,B.dX,"")
break
default:t=new C.kV(s,r,v,B.eT,B.c9,w,"")
break}return t}t=f==null
x=A.y(t?w:J.i(f,"status"))
if(x==null)x=""
if((t?w:J.i(f,"cancelled_at"))!=null)return new C.kV(s,r,v,B.eT,B.c9,w,"")
A:{if("proposal_sent"===x){t=new C.kV(s,r,"Proposta",B.u,B.y,B.dX,"")
break A}if("pending"===x||"viewed"===x){t=new C.kV(s,r,"Pedido",B.u,B.y,B.dX,"")
break A}if("accepted"===x){t=new C.kV(s,r,"Aceite",B.dW,B.dY,w,"")
break A}t=new C.kV(s,r,"Sem resposta",B.eT,B.c9,w,"")
break A}return t},
aoi(d,e,f){return C.dW1(d,e,f)},
dW1(a4,a5,a6){var x=0,w=A.n(y.o),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$aoi=A.j(function(a7,a8){if(a7===1){t.push(a8)
x=u}for(;;)switch(x){case 0:if(a6.length===0){v=new A.ajV([0,B.a9,0,D.bBO])
x=1
break}s=B.aj
r=B.aj
u=4
q=$.R().b
q===$&&A.b()
x=7
return A.d(q.S("bookings").al(0,"id, wedding_id, status, total_amount").U("partner_id",a5).dW("wedding_id",a6),$async$aoi)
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
q=$.R().b
q===$&&A.b()
x=12
return A.d(q.S("quote_requests").al(0,"id, wedding_id, status, cancelled_at, created_at").U("partner_id",a5).dW("wedding_id",a6).cP(0,"created_at",!1),$async$aoi)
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
for(m=J.bh(s,o),l=A.v(m),m=new A.ac(m,m.gA(m),l.i("ac<X.E>")),l=l.i("X.E");m.q();){k=m.d
if(k==null)k=l.a(k)
j=J.a7(k)
i=A.a1(j.h(k,"wedding_id"))
h=A.y(j.h(k,"status"))
if(h==null)h=""
if(!n.aC(0,i)||h==="confirmed"||h==="completed")n.j(0,i,k)}g=A.H(q,o)
for(o=J.bh(r,o),m=A.v(o),o=new A.ac(o,o.gA(o),m.i("ac<X.E>")),m=m.i("X.E");o.q();){l=o.d
if(l==null)l=m.a(l)
g.bN(0,A.a1(J.i(l,"wedding_id")),new C.cQW(l))}o=n.$ti
q=A.eM(new A.bw(n,o.i("bw<1>")),q)
m=g.$ti
q.n(0,new A.bw(g,m.i("bw<1>")))
f=A.W(q,A.v(q).c)
q=A.a([],y.R)
for(l=f.length,e=0;e<f.length;f.length===l||(0,A.K)(f),++e){i=f[e]
k=a4.h(0,i)
if(k==null)k="Evento"
k=C.dW0(k,n.h(0,i),g.h(0,i))
q.push(new C.kV(k.a,k.b,k.c,k.d,k.e,k.f,i))}for(o=o.i("c1<2>"),l=new A.c1(n,n.r,n.e,o),k=y.s,d=0;l.q();){j=l.d
a0=J.a7(j)
if(B.e.v(A.a(["confirmed","completed","awaiting_deposit"],k),a0.h(j,"status"))){j=A.aB(a0.h(j,"total_amount"))
d+=j==null?0:j}}m=m.i("cg<2>")
a1=new A.a5(new A.cg(g,m),new C.cQX(),m.i("a5<z.E>")).gA(0)
k=A.a([],k)
for(o=new A.c1(n,n.r,n.e,o);o.q();)k.push(A.a1(J.i(o.d,"id")))
v=new A.ajV([d,k,a1,q])
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aoi,w)},
kV:function kV(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cQV:function cQV(d,e,f){this.a=d
this.b=e
this.c=f},
cQW:function cQW(d){this.a=d},
cQX:function cQX(){},
dUr(d){var x,w,v=new A.aa(Date.now(),0,!1),u=B.l.aO(A.bk(A.aA(v),A.aj(v),A.aw(v)).cc(A.bk(A.aA(d),A.aj(d),A.aw(d))).a,864e8)
if(u===0)return"Hoje"
if(u===1)return"Ontem"
x=B.aU[A.aj(d)-1]
w=A.aA(d)===A.aA(v)?"":" "+A.aA(d)
return""+A.aw(d)+" "+x+w},
dt6(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=y.p,k=A.a([],l)
for(x=g!=null,w=0;w<f.length;++w){v=f[w]
u=v.r
t=u.d8()
s=w===0
r=s?m:f[w-1].r.d8()
if(r==null||A.aA(r)!==A.aA(t)||A.aj(r)!==A.aj(t)||A.aw(r)!==A.aw(t)){s=s?0:8
q=new A.b5(999,999)
k.push(new A.M(new A.a0(0,s,0,12),new A.ei(B.E,m,m,A.x(m,A.f(C.dUr(t),m,m,m,m,B.Ah,m,m),B.n,m,m,new A.Q(B.eT,m,m,new A.cA(q,q,q,q),m,m,B.z),m,m,m,M.OY,m,m,m),m),m))}p=e.$1(v)
s=p?B.ew:B.ba
k.push(new A.d5(s,m,m,d.$2(v,p),m))
o=!1
if(p){if(x){s=g.a
q=u.a
if(s>=q)u=s===q&&g.b<u.b
else u=!0
u=!u}else u=o
o=u}u=p?B.ew:B.ba
s=B.f.aQ(B.l.k(A.fS(t)),2,"0")
q=B.f.aQ(B.l.k(A.fN(t)),2,"0")
s=A.a([A.f(s+":"+q,m,m,m,m,D.c6c,m,m)],l)
if(p){q=o?"Vista":"Enviada"
n=o?D.aGg:D.aFA
B.e.n(s,A.a([B.cC,new A.kp(new A.p6(m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,q,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.ac,m,m,m,m),!1,!1,m,!1,!1,n,m)],l))}k.push(new A.M(D.avU,new A.d5(u,m,m,A.G(s,B.t,B.h,B.I,0,m),m),m))}return k},
my(d,e,f,g,h,i,j,k,l,m,n,o,p){return new C.arH(g,o,n,k,e,d,f,h,l,j,m,p,null)},
iw:function iw(d,e,f){this.a=d
this.b=e
this.c=f},
arH:function arH(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
b4F:function b4F(){},
JZ:function JZ(d,e){this.a=d
this.b=e},
d4G(d,e,f,g,h,i,j,k,l,m,n){var x=0,w=A.n(y.y),v
var $async$d4G=A.j(function(o,p){if(o===1)return A.k(p,w)
for(;;)switch(x){case 0:x=3
return A.d(A.bN(null,new C.d4H(m,k,h,f,l,g,j,i,n,e),!1,d,!0,!0,null,y.y),$async$d4G)
case 3:v=p===!0
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$d4G,w)},
d4A(d,e,f,g,h,i,j,k,l){var x=0,w=A.n(y.y),v
var $async$d4A=A.j(function(m,n){if(m===1)return A.k(n,w)
for(;;)switch(x){case 0:x=3
return A.d(A.bN(null,new C.d4B(e,j,k,g,l,h,i,f),!1,d,!0,!0,null,y.y),$async$d4A)
case 3:v=n===!0
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$d4A,w)},
d4H:function d4H(d,e,f,g,h,i,j,k,l,m){var _=this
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
PS:function PS(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
aKd:function aKd(){var _=this
_.r=_.f=_.e=_.d=$
_.w=!1
_.c=_.a=null},
c_I:function c_I(d){this.a=d},
c_J:function c_J(d){this.a=d},
c_S:function c_S(d){this.a=d},
c_R:function c_R(d,e){this.a=d
this.b=e},
c_T:function c_T(d){this.a=d},
c_Q:function c_Q(d,e){this.a=d
this.b=e},
c_U:function c_U(d){this.a=d},
c_P:function c_P(d,e){this.a=d
this.b=e},
c_V:function c_V(d,e){this.a=d
this.b=e},
c_N:function c_N(d){this.a=d},
c_K:function c_K(d){this.a=d},
c_L:function c_L(d){this.a=d},
c_O:function c_O(d){this.a=d},
c_W:function c_W(d){this.a=d},
c_M:function c_M(d){this.a=d},
d4B:function d4B(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
PQ:function PQ(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aKc:function aKc(d){var _=this
_.d=d
_.w=_.r=_.f=_.e=$
_.x=!1
_.c=_.a=null},
c_d:function c_d(d,e,f){this.a=d
this.b=e
this.c=f},
c_c:function c_c(d,e){this.a=d
this.b=e},
c_e:function c_e(d){this.a=d},
c_f:function c_f(d,e){this.a=d
this.b=e},
c_g:function c_g(d){this.a=d},
c_h:function c_h(d){this.a=d},
c_n:function c_n(d,e){this.a=d
this.b=e},
c_m:function c_m(d,e){this.a=d
this.b=e},
c_o:function c_o(d){this.a=d},
c_l:function c_l(d,e){this.a=d
this.b=e},
c_p:function c_p(d){this.a=d},
c_k:function c_k(){},
c_q:function c_q(d){this.a=d},
c_j:function c_j(d){this.a=d},
c_r:function c_r(d,e){this.a=d
this.b=e},
c_i:function c_i(d,e){this.a=d
this.b=e},
bE1:function bE1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dml(d,e,f,g,h,i,j){return new C.aao(d,i,j,h,g,f,e,null)},
aao:function aao(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.y=j
_.a=k},
aSg:function aSg(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cDh:function cDh(d,e){this.a=d
this.b=e},
cDi:function cDi(d){this.a=d},
cDj:function cDj(d){this.a=d},
cDl:function cDl(d,e){this.a=d
this.b=e},
cDm:function cDm(d,e){this.a=d
this.b=e},
cDn:function cDn(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
cDk:function cDk(){},
cDo:function cDo(d,e){this.a=d
this.b=e},
cDp:function cDp(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
bp1:function bp1(){}},D,O
J=c[1]
A=c[0]
B=c[2]
H=c[391]
I=c[247]
K=c[225]
L=c[355]
M=c[383]
E=c[120]
F=c[360]
N=c[121]
G=c[226]
C=a.updateHolder(c[81],C)
D=c[222]
O=c[209]
C.kI.prototype={
aA7(d,e){var x=d==null?this.a:d
return new C.kI(x,e==null?this.b:e)},
iu(d){return this.aA7(d,null)},
tz(d){return this.aA7(null,d)}}
C.jS.prototype={}
C.a2G.prototype={
O(){return new C.aeg()}}
C.aeg.prototype={
ad(){this.aq()
this.zK()},
zK(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j
var $async$zK=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r={}
q=$.R()
p=q.b
p===$&&A.b()
x=6
return A.d(p.S("bookings").al(0,"id, wedding_id, event_date, status, total_amount, deposit_amount, people, cancelled_at").U("id",t.a.d).cj(),$async$zK)
case 6:s=e
r.a=r.b=r.c=null
x=s!=null?7:8
break
case 7:v=10
j=r
x=13
return A.d(q.b.S("payments").al(0,"id, amount, due_at, status").U("booking_id",t.a.d).Ch("type","deposit").cP(0,"created_at",!1).he(1).cj(),$async$zK)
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
q=$.R().b
q===$&&A.b()
j=r
x=18
return A.d(q.S("reviews").al(0,"rating, comment").U("booking_id",t.a.d).cj(),$async$zK)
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
q=$.R().b
q===$&&A.b()
j=r
x=23
return A.d(q.S("events").al(0,"event_type, ceremony_time, venue, location").U("id",A.a1(J.i(s,"wedding_id"))).cj(),$async$zK)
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
case 22:case 8:if(t.c!=null)t.p(new C.bQc(r,t,s))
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
return A.m($async$zK,w)},
UE(){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$UE=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m=null
u=4
x=7
return A.d(s.gP().a1(0,$.iJ().gd5(),y.M),$async$UE)
case 7:r=e
m=A.et(J.dw(r,new C.bQd(s)))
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
if(m==null)A.ad(p).ah("/bookings",null,o)
else{n=m
A.ad(p).ah("/bookings/detail",n,o)}case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$UE,w)},
t(b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8="Ver reserva",a9="estrelas",b0="Pagamento",b1="Resto da reserva",b2="Cancelaste",b3=a6.w
if(b3==null)return B.kr
x=J.a7(b3)
w=x.h(b3,"event_date")
v=A.cV(A.p(w==null?"":w))
w=a6.z
u=A.vP(A.y(w==null?a7:J.i(w,"event_type"))).c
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
q=new A.a5(A.a([s,r],y.s),new C.bQe(),y.U).a_(0,", ")
w=A.aB(x.h(b3,"people"))
p=w==null?a7:B.k.G(w)
o=A.aB(x.h(b3,"total_amount"))
if(o==null)o=0
w=a6.x
n=A.aB(w==null?a7:J.i(w,"amount"))
if(n==null)n=0
w=a6.x
w=w==null?a7:J.i(w,"due_at")
w=A.cV(A.p(w==null?"":w))
m=w==null?a7:w.d8()
w=a6.x
l=J.o(w==null?a7:J.i(w,"status"),"paid")
k=a6.a.r
w=v==null
if(w)j=""
else{i=C.dc7(v)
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
if(!g)e.push(new C.iw("Como chegar",new C.bQf(b4,s,u,r),!1))
if(!a6.a.f)e.push(new C.iw(a8,a6.ga6P(),!0))
return C.my(e,a7,i,"Amanh\xe3",B.fh,a7,w,a7,G.iE,x,f,h,D.eo)
case"review":x=a6.y
x=A.aB(x==null?a7:J.i(x,"rating"))
d=x==null?a7:B.k.G(x)
if(a6.a.f){x=d==null
if(x)i="\xc0 espera da avalia\xe7\xe3o"
else{i=d===1?"estrela":a9
i="Recebeste "+A.p(d)+" "+i}x=x?D.eo:D.kP
w=w?u:u+", "+C.dc7(v)
h=a6.a.w
g=a6.y
g=A.y(g==null?a7:J.i(g,"comment"))
if((g==null?a7:B.f.B(g).length!==0)===!0){g=a6.y
g.toString
g="\xab"+B.f.B(A.a1(J.i(g,"comment")))+"\xbb"}else g=a7
return C.my(D.ll,a7,h,"Avalia\xe7\xe3o",B.eg,a7,g,a7,G.iE,i,w,k,x)}a0=w?a7:v.dj(2592e9)
x=d==null
i=!x
if(i){h=d===1?"estrela":a9
h="Avaliaste com "+A.p(d)+" "+h}else h=a0==null?"Por avaliar":"Avalia at\xe9 "+A.aw(a0)+" "+B.aU[A.aj(a0)-1]
i=i?D.kP:D.kO
w=w?u:u+", "+C.dc7(v)
g=a6.a.w
f=x?"A tua avalia\xe7\xe3o ajuda outros organizadores.":a7
return C.my(x?A.a([new C.iw("Avaliar",a6.ga6P(),!0)],y.l):D.ll,a7,g,"Como correu?",B.eg,a7,f,a7,G.iE,h,w,k,i)
case"final_due":a1=new A.aa(Date.now(),0,!1)
x=m==null
a2=x?a7:B.l.aO(A.bk(A.aA(m),A.aj(m),A.aw(m)).cc(A.bk(A.aA(a1),A.aj(a1),A.aw(a1))).a,864e8)
a3=x?"":", at\xe9 "+A.aw(m)+" "+B.aU[A.aj(m)-1]
x=a6.a
if(x.f){w=l?"Resto recebido":"Resto por receber"
i=l?D.kQ:D.eo
x=x.w
h=l?"Recebido":"A receber"
h=A.a([new A.T(h,A.aD(n,!1))],y.L)
g=l?a7:"Avisamos o organizador 6 dias antes e nos \xfaltimos 3."
return C.my(D.ll,a7,x,b0,B.oJ,a7,g,a7,h,w,k+a3,b1,i)}if(l)w="Pago"
else if(a2==null)w="Por pagar"
else if(a2<=0)w="Termina hoje"
else{w=a2===1?"dia":"dias"
w="Faltam "+A.p(a2)+" "+w}if(l)i=D.kQ
else i=(a2==null?99:a2)<=3?D.alt:D.kO
x=x.w
h=l?"Pago":"A pagar"
h=A.a([new A.T(h,A.aD(n,!1))],y.L)
g=l?a7:"Sem o pagamento, a reserva \xe9 cancelada."
f=l||a6.x==null?D.ll:A.a([new C.iw("Pagar mais tarde",new C.bQg(b4,m),!1),new C.iw("Pagar",new C.bQh(a6,b4,k,n),!0)],y.l)
return C.my(f,a7,x,b0,B.oJ,a7,g,a7,h,w,k+a3,b1,i)
case"menus":x=i.f
w=x?"Prontos":"Enviado ao parceiro"
h=p==null?"Menus escolhidos":"Menus de "+A.p(p)+" pessoas"
g=j.length===0?u:u+", "+j
i=i.w
f=x?"Ver tudo":a8
return C.my(A.a([new C.iw(f,x?new C.bQi(b4):a6.ga6P(),!1)],y.l),a7,i,"Menus e alergias",B.rh,a7,a7,a7,G.iE,w,g,h,D.kP)
default:a4=J.o(x.h(b3,"status"),"cancelled_by_partner")
x=x.h(b3,"cancelled_at")
x=A.cV(A.p(x==null?"":x))
a5=x==null?a7:x.d8()
x=a6.a
i=x.f
if(i)h=a4?b2:"Cancelada pelo organizador"
else h=a4?"Cancelada pelo parceiro":b2
if(i)w=w?a7:"O dia "+A.aw(v)+" "+B.aU[A.aj(v)-1]+" ficou livre"
else w=a5==null?a7:"Cancelada a "+A.aw(a5)+" "+B.aU[A.aj(a5)-1]
x=x.w
i=A.a([],y.L)
if(o>0&&!a6.a.f)i.push(new A.T("Total da reserva",A.aD(o,!1)))
return C.my(D.ll,a7,x,"Reserva cancelada",K.le,a7,a7,a7,i,h,w,k+", "+u,D.eo)}}}
C.SX.prototype={
O(){return new C.aI6()}}
C.aI6.prototype={
ad(){this.aq()
this.zM()},
zM(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p
var $async$zM=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r=$.R().b
r===$&&A.b()
x=6
return A.d(r.S("booking_change_requests").al(0,"kind, from_value, to_value, message, status, booking_id, quote_request_id, new_price").U("id",t.a.c).cj(),$async$zM)
case 6:s=e
if(t.c!=null)t.p(new C.bTF(t,s))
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
return A.m($async$zM,w)},
zE(d,e,f){return this.aVs(d,e,f)},
aVs(d,e,f){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$zE=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.p(new C.bTD(r))
u=4
q=$.R().b
q===$&&A.b()
x=7
return A.d(q.aI(d,e,y.z),$async$zE)
case 7:x=8
return A.d(r.zM(),$async$zE)
case 8:q=r.c
if(q!=null)q.R(y.q).f.a3(A.c5(null,null,null,null,null,B.x,null,A.f(f,null,null,null,null,null,null,null),null,B.W,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 4:u=3
o=t.pop()
q=r.c
if(q!=null)q.R(y.q).f.a3(D.aaA)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.bTE(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$zE,w)},
rV(d){return this.b1q(d)},
b1q(a7){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$rV=A.j(function(a8,a9){if(a8===1){t.push(a9)
x=u}for(;;)switch(x){case 0:a3=J.a7(a7)
a4=A.y(a3.h(a7,"kind"))
if(a4==null)a4="other"
x=a4==="date"?3:4
break
case 3:j=a3.h(a7,"from_value")
i=A.cV(A.p(j==null?"":j))
j=a3.h(a7,"to_value")
h=A.cV(A.p(j==null?"":j))
if(i==null||h==null){x=1
break}r=null
u=6
q=A.y(a3.h(a7,"quote_request_id"))
p=A.y(a3.h(a7,"booking_id"))
x=q!=null?9:11
break
case 9:j=$.R().b
j===$&&A.b()
x=12
return A.d(j.S("proposals").al(0,"price").U("quote_request_id",q).U("status","sent").cP(0,"created_at",!1).he(1).cj(),$async$rV)
case 12:o=a9
j=o
g=A.aB(j==null?null:J.i(j,"price"))
r=g==null?null:g
x=10
break
case 11:x=p!=null?13:14
break
case 13:j=$.R().b
j===$&&A.b()
x=15
return A.d(j.S("bookings").al(0,"total_amount").U("id",p).cj(),$async$rV)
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
return A.d(C.d4A(j,d,r,i,a1,a3,a0,e,h),$async$rV)
case 18:x=a9?16:17
break
case 16:x=19
return A.d(s.zM(),$async$rV)
case 19:case 17:x=1
break
case 4:m=A.y(a3.h(a7,"booking_id"))
if(m==null){x=1
break}l=0
u=21
j=$.R().b
j===$&&A.b()
x=24
return A.d(j.S("bookings").al(0,"people").U("id",m).cj(),$async$rV)
case 24:k=a9
j=k
j=A.aB(j==null?null:J.i(j,"people"))
a2=j==null?null:B.k.G(j)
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
e=A.e6(A.p(e==null?"":e),null)
if(e==null)e=l
d=s.a.c
a0=a3.h(a7,"to_value")
x=27
return A.d(E.a1w(j,m,e,new C.bE1(d,a4,A.p(a0==null?"":a0),A.y(a3.h(a7,"message"))),"A outra parte","Pedido de altera\xe7\xe3o"),$async$rV)
case 27:x=a9?25:26
break
case 25:x=28
return A.d(s.zM(),$async$rV)
case 28:case 26:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$rV,w)},
t(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1="to_value",a2="from_value",a3="Outro dia",a4="new_price",a5=d.d
if(a5==null)return B.kr
x=J.a7(a5)
w=A.y(x.h(a5,"kind"))
if(w==null)w="other"
v=A.y(x.h(a5,"status"))
if(v==null)v="open"
u=C.drb(w,A.y(x.h(a5,a1)))
t=C.drb(w,A.y(x.h(a5,a2)))
switch(v){case"accepted":s=D.bTH
break
case"declined":s=D.bUq
break
case"cancelled":s=D.a87
break
default:s=d.a.d
r=s?"Enviado, \xe0 espera":"Por responder"
r=new A.T(r,s?D.eo:D.kO)
s=r
break}q=a0
p=s.b
q=p
o=d.a.c
if(w==="people"){r=x.h(a5,a2)
n=A.e6(A.p(r==null?"":r),a0)
r=x.h(a5,a1)
m=A.e6(A.p(r==null?"":r),a0)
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
i=l?B.hw:L.ri
h=d.a
g=h.r
f=l?a3:"Pedido de altera\xe7\xe3o"
if(l)r=h.d?"O dia pedido j\xe1 est\xe1 ocupado":a0
else r=r!=null?r:a0
h=h.e
l=A.a([],y.L)
if(x.h(a5,a4)!=null)l.push(new A.T("Novo total",A.aD(A.dA(x.h(a5,a4)),!1)))
x=j==null||j.length===0?a0:"\xab"+j+"\xbb"
if(v!=="open"||d.e)e=D.ll
else{e=y.l
e=d.a.d?A.a([new C.iw("Cancelar",new C.bTG(d,o),!1),new C.iw("Editar",new C.bTH(d,a5),!1)],e):A.a([new C.iw("Recusar",new C.bTI(d,o),!1),new C.iw("Aceitar",new C.bTJ(d,o),!0)],e)}return C.my(e,a0,g,f,i,h,x,a0,l,s.a,r,k,q)}}
C.kV.prototype={}
C.iw.prototype={}
C.arH.prototype={
t(a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null
switch(a7.ax.a){case 0:x=new A.Ds([B.dX,B.u,B.y,B.dX,A.aY(B.dX,B.J,1.5)])
break
case 1:x=new A.Ds([B.bJ,B.u,B.y,B.bJ,A.aY(B.bJ,B.J,1.5)])
break
case 2:x=D.bWK
break
case 3:x=D.bWL
break
case 4:x=D.bWM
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
n=new C.b4F()
x=B.k.aa(A.aN(a9,a8,y.w).w.a.a*0.78,260,320)
m=A.Z(22)
l=w==null?a8:A.aY(w,B.J,1.5)
k=y.p
j=A.a([A.G(A.a([A.x(B.E,A.b1(a7.y,B.c9,a8,a8,16),B.n,a8,a8,B.fN,a8,28,a8,a8,a8,a8,28),B.a8,A.V(A.f(a7.c.toUpperCase(),a8,a8,a8,a8,B.aG,a8,a8),1)],k),B.t,B.h,B.i,0,a8)],k)
i=A.Z(999)
B.e.n(j,A.a([B.af,new A.d5(B.ba,a8,a8,A.x(a8,A.G(A.a([A.x(a8,a8,B.n,a8,a8,new A.Q(t,a8,a8,a8,a8,a8,B.aq),a8,7,a8,a8,a8,a8,7),B.b8,A.f(a7.at,a8,a8,a8,a8,A.aK(a8,a8,u,a8,a8,a8,a8,a8,a8,a8,a8,12,a8,a8,B.D,a8,a8,!0,a8,a8,a8,a8,a8,a8,a8,a8),a8,a8)],k),B.t,B.h,B.I,0,a8),B.n,a8,a8,new A.Q(v,a8,s,i,a8,a8,B.z),a8,a8,a8,B.iz,a8,a8,a8),a8)],k))
j.push(B.af)
j.push(A.f(a7.d,2,B.O,a8,a8,B.a1,a8,a8))
i=a7.e
if(i!=null&&i.length!==0)j.push(new A.M(B.mp,A.f(i,a8,a8,a8,a8,B.K,a8,a8),a8))
i=a7.x
if(i!=null&&i.length!==0){h=A.Z(999)
j.push(new A.M(B.k2,new A.d5(B.ba,a8,a8,A.x(a8,A.G(A.a([D.aGm,B.b8,new A.cY(1,B.b_,A.f(i,1,B.O,a8,a8,B.Ah,a8,a8),a8)],k),B.t,B.h,B.I,0,a8),B.n,a8,a8,new A.Q(B.ah,a8,a8,h,a8,a8,B.z),a8,a8,a8,B.iz,a8,a8,a8),a8),a8))}j.push(B.af)
for(i=a7.z,h=i.length,g=0;g<i.length;i.length===h||(0,A.K)(i),++g){f=i[g]
j.push(n.$2(f.a,f.b))}i=a7.f
if(i!=null)j.push(n.$2("Total",A.aD(i,!1)))
i=a7.r
if(i!=null)j.push(n.$2("Sinal para confirmar",A.aD(i,!1)))
i=a7.Q
if(i!=null)B.e.n(j,A.a([B.ao,A.f(i,a8,a8,a8,a8,B.tQ,a8,a8)],k))
i=a7.w
if(i.length!==0){h=A.a([],k)
for(e=0;e<i.length;++e){d=A.a([],k)
if(e>0)d.push(B.a8)
a0=i[e]
a1=a0.b
a2=a0.c
a3=a2&&a1!=null?B.P:B.u
a4=new A.b5(999,999)
if(a2&&a1!=null)a5=a8
else{a6=new A.bg(a1==null?B.bd:B.y,1.5,B.J,-1)
a5=new A.dR(a6,a6,a6,a6)}if(a1==null)a2=B.a_
else a2=a2?B.u:B.y
d.push(new A.bv(1,B.ak,new A.fE(A.x(B.E,A.f(a0.a,1,B.O,a8,a8,new A.P(!0,a2,a8,a8,a8,a8,13,B.D,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8),a8,a8),B.n,a8,a8,new A.Q(a3,a8,a5,new A.cA(a4,a4,a4,a4),a8,a8,B.z),a8,36,a8,B.l3,a8,a8,a8),a1,a8,a8),a8))
B.e.n(h,d)}B.e.n(j,A.a([B.V,A.G(h,B.t,B.h,B.i,0,a8)],k))}return A.az(A.x(a8,A.w(j,B.B,B.h,B.i),B.n,a8,a8,new A.Q(B.u,a8,l,m,a8,a8,B.z),a8,a8,a8,B.bo,a8,a8,a8),a8,x)}}
C.JZ.prototype={
J(){return"ChatCardTone."+this.b}}
C.PS.prototype={
O(){return new C.aKd()}}
C.aKd.prototype={
gDT(){var x=this.d
if(x===$){x=this.a.r
x=this.d=x<1?1:x}return x},
gzU(){var x,w=this.e
if(w===$){x=this.a.x
if(x==null)x=""
w=this.e=new A.aL(new A.bM(x,B.aH,B.aC),$.ab())}return w},
gSo(d){var x,w=this.f
if(w===$){x=this.a.z
if(x==null)x=""
w=this.f=new A.aL(new A.bM(x,B.aH,B.aC),$.ab())}return w},
gSn(){var x,w=this.r
if(w===$){x=this.a.Q
if(x==null)x=""
w=this.r=new A.aL(new A.bM(x,B.aH,B.aC),$.ab())}return w},
m(){var x=this,w=x.gzU(),v=w.a0$=$.ab()
w.X$=0
w=x.gSo(0)
w.a0$=v
w.X$=0
w=x.gSn()
w.a0$=v
w.X$=0
x.a8()},
l2(d,e){return this.bmc(d,e)},
bmc(d,e){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p
var $async$l2=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(s.w){x=1
break}s.p(new C.c_I(s))
u=4
x=7
return A.d(d.$0(),$async$l2)
case 7:r=s.c
if(r==null){x=1
break}r.R(y.q).f.a3(A.c5(null,null,null,null,null,B.x,null,A.f(e,null,null,null,null,null,null,null),null,B.W,null,null,null,null,null,null,null,null,null,null))
r=s.c
r.toString
A.ak(r,!1).am(!0)
u=2
x=6
break
case 4:u=3
p=t.pop()
if(s.c==null){x=1
break}s.p(new C.c_J(s))
s.c.R(y.q).f.a3(A.c5(null,null,null,null,null,B.x,null,A.f("N\xe3o foi poss\xedvel guardar. V\xea se as horas est\xe3o como 14:00.",null,null,null,null,null,null,null),null,B.W,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$l2,w)},
t(d){var x,w,v,u,t,s,r=this,q=null,p=r.a
p=p.d
x=y.p
w=A.a([],x)
v=r.a
if(v.y)w.push(new E.Ps("J\xe1 tem uma proposta","Ao guardar, "+v.d+" \xe9 avisado e pode enviar uma proposta nova. A atual deixa de valer.",q))
v=A.Z(22)
u=A.a([A.f(r.a.e,q,q,q,q,B.a1,q,q)],x)
t=r.a.f
if(t.length!==0)u.push(A.f(t,q,q,q,q,B.K,q,q))
v=A.x(q,new A.e9(B.cY,A.G(A.a([A.V(A.w(u,B.F,B.h,B.I),1),A.x(q,B.rl,B.n,q,q,H.uD,q,24,q,q,q,q,24)],x),B.t,B.h,B.i,0,q),q),B.n,q,q,new A.Q(B.ah,q,q,v,q,q,B.z),q,q,q,B.d0,q,q,q)
w.push(A.w(A.a([A.f("PARA QUE EVENTO",q,q,q,q,B.aG,q,q),B.N,v],x),B.B,B.h,B.i))
v=r.gDT()
w.push(A.w(A.a([A.f("PESSOAS",q,q,q,q,B.aG,q,q),B.N,new E.a0v("",v,"",new C.c_S(r),q)],x),B.B,B.h,B.i))
v=$.dff()
u=r.gSo(0).a.a
if(u.length===0)u=q
t=A.a(["Sem fim"],y.s)
B.e.n(t,v)
s=r.gSn().a.a
if(s.length===0)s="Sem fim"
w.push(new A.qw(A.a([new A.jJ("COME\xc7A \xc0S",v,u,new C.c_T(r),"14:00"),new A.jJ("ACABA \xc0S",t,s,new C.c_U(r),q)],y.I),q))
s=r.gzU()
w.push(A.w(A.a([A.f("O QUE PROCURAS",q,q,q,q,B.aG,q,q),B.N,new E.uT(s,"O que procuras",4,q,q)],x),B.B,B.h,B.i))
w.push(D.cf6)
x=r.w
v=x?q:new C.c_V(r,d)
return E.aZn(d,w,new E.Ig("Cancelar pedido",v,"Guardar",x?q:new C.c_W(r),1,q),new E.Iw("Editar pedido","Pedido de or\xe7amento, "+p,q))}}
C.PQ.prototype={
O(){return new C.aKc(D.bBq)}}
C.aKc.prototype={
b_a(d){return B.c3[A.ds(d)-1]+" "+A.aw(d)+" "+B.aU[A.aj(d)-1]},
alS(d,e){return A.aA(d)===A.aA(e)&&A.aj(d)===A.aj(e)&&A.aw(d)===A.aw(e)},
ga3T(){var x=this.e
return x===$?this.e=this.a.r:x},
gUO(){var x=this.f
return x===$?this.f=this.a.x!=null:x},
gnW(){var x,w,v=this,u=v.r
if(u===$){x=v.a.x
x=x==null?"":B.k.a5(x,0)
w=$.ab()
v.r!==$&&A.b0()
u=v.r=new A.aL(new A.bM(x,B.aH,B.aC),w)}return u},
gzU(){var x,w=this.w
if(w===$){x=this.a.w
if(x==null)x=""
w=this.w=new A.aL(new A.bM(x,B.aH,B.aC),$.ab())}return w},
ad(){this.aq()
this.Ub()},
Ub(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$Ub=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:j=A.a([],y.g)
v=3
o=$.R().b
o===$&&A.b()
n=o.gbr().e.a
n=n==null?null:n.r
s=n==null?null:n.a
o=o.S("bookings").al(0,"event_date")
n=s
x=6
return A.d(o.U("partner_id",n==null?"":n).dW("status",["awaiting_deposit","confirmed"]),$async$Ub)
case 6:r=e
for(o=J.ah(r);o.q();){q=o.gD(o)
n=J.i(q,"event_date")
p=A.cV(A.p(n==null?"":n))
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
k=A.W(new A.a5(A.a([new A.T(A.bk(A.aA(l),A.aj(l),A.aw(l)-1),"Dia antes"),new A.T(A.bk(A.aA(l),A.aj(l),A.aw(l)+1),"Dia a seguir"),new A.T(A.bk(A.aA(l),A.aj(l),A.aw(l)+7),"Uma semana depois"),new A.T(A.bk(A.aA(l),A.aj(l),A.aw(l)+14),"Duas semanas depois")],y.r),new C.c_d(t,new A.aa(o,0,!1),j),n),n.i("z.E"))
if(!B.e.bP(k,new C.c_e(t)))B.e.ep(k,0,new A.T(t.a.r,"O dia que propuseste"))
if(t.c!=null)t.p(new C.c_f(t,k))
return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Ub,w)},
m(){var x=this.gnW(),w=$.ab()
x.a0$=w
x.X$=0
x=this.gzU()
x.a0$=w
x.X$=0
this.a8()},
l2(d,e){return this.bmb(d,e)},
bmb(d,e){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p
var $async$l2=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(s.x){x=1
break}s.p(new C.c_g(s))
u=4
x=7
return A.d(d.$0(),$async$l2)
case 7:r=s.c
if(r==null){x=1
break}r.R(y.q).f.a3(A.c5(null,null,null,null,null,B.x,null,A.f(e,null,null,null,null,null,null,null),null,B.W,null,null,null,null,null,null,null,null,null,null))
r=s.c
r.toString
A.ak(r,!1).am(!0)
u=2
x=6
break
case 4:u=3
p=t.pop()
if(s.c==null){x=1
break}s.p(new C.c_h(s))
s.c.R(y.q).f.a3(A.c5(null,null,null,null,null,B.x,null,A.f("N\xe3o foi poss\xedvel guardar. Tenta novamente.",null,null,null,null,null,null,null),null,B.W,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$l2,w)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gnW(),f=B.f.B(g.a.a)
f=A.aP(f," ","")
x=A.fc(A.aP(f,",","."))
w=B.e.gI(i.a.d.split(" "))
f=i.a
v=f.e
u=A.Z(22)
t=y.p
u=A.x(h,A.G(A.a([A.V(A.w(A.a([F.acD,B.aB,A.f(i.b_a(f.f),h,h,h,h,B.a1,h,h)],t),B.F,B.h,B.i),1),A.x(h,F.acE,B.n,h,h,new A.Q(B.eT,h,h,A.Z(999),h,h,B.z),h,h,h,B.e1,h,h,h)],t),B.t,B.h,B.i,0,h),B.n,h,h,new A.Q(B.ah,h,h,u,h,h,B.z),h,h,h,B.je,h,h,h)
f=A.Z(22)
s=A.a([],t)
for(r=0;q=i.d,p=q.length,r<p;++r){p=r===p-1?h:B.hh
q=q[r]
o=q.a
q=A.w(A.a([A.f(B.c3[A.ds(o)-1]+" "+A.aw(o)+" "+B.aU[A.aj(o)-1],h,h,h,h,B.a1,h,h),A.f(q.b,h,h,h,h,B.K,h,h)],t),B.F,B.h,B.I)
o=i.d[r].a
n=i.e
if(n===$){n=i.e=i.a.r
m=n}else m=n
l=A.aA(o)===A.aA(n)&&A.aj(o)===A.aj(n)&&A.aw(o)===A.aw(n)?B.P:B.aw
if(A.aA(o)===A.aA(m)&&A.aj(o)===A.aj(m)&&A.aw(o)===A.aw(m))k=h
else{j=new A.bg(I.kT,1.5,B.J,-1)
k=new A.dR(j,j,j,j)}o=A.aA(o)===A.aA(m)&&A.aj(o)===A.aj(m)&&A.aw(o)===A.aw(m)?B.rl:h
s.push(A.d0(B.bw,A.x(h,A.G(A.a([new A.bv(1,B.ak,q,h),A.x(h,o,B.n,h,h,new A.Q(l,h,k,h,h,h,B.aq),h,24,h,h,h,h,24)],t),B.t,B.h,B.i,0,h),B.n,h,B.cY,new A.Q(h,h,p,h,h,h,B.z),h,h,h,h,h,h,h),B.a2,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.c_n(i,r),h,h,h,h,h,h,!1,B.aV))}f=A.x(h,A.w(s,B.t,B.h,B.i),B.n,h,h,new A.Q(B.ah,h,h,f,h,h,B.z),h,h,h,B.d0,h,h,h)
f=A.w(A.a([A.f("DIAS LIVRES NA TUA AGENDA",h,h,h,h,B.aG,h,h),B.N,f],t),B.B,B.h,B.i)
s=i.a.y
s=A.a([s==null?"Mesmo pre\xe7o":"Mesmo pre\xe7o, "+A.aD(s,!1),"Outro pre\xe7o"],y.s)
q=i.gUO()?1:0
q=A.a([new E.QO(s,q,new C.c_o(i),h)],t)
if(i.gUO()){s=A.Z(26)
p=A.aY(B.y,B.J,1.5)
B.e.n(q,A.a([B.N,A.x(h,A.G(A.a([F.acn,B.ag,A.V(A.cy(h,B.a9,!1,h,!0,B.x,h,A.cE(),g,h,h,h,h,h,2,F.Rf,B.a2,!0,h,!0,h,!1,h,B.aF,h,h,h,h,B.ha,h,h,h,1,h,h,!1,"\u2022",h,new C.c_p(i),h,h,h,!1,h,h,!1,h,!0,h,B.as,h,h,h,h,h,h,h,h,h,h,h,B.bU,!0,B.az,h,B.b9,h,h,h,h),1),F.acx],t),B.t,B.h,B.i,0,h),B.n,h,h,new A.Q(B.u,h,p,s,h,h,B.z),h,52,h,B.ff,h,h,h)],t))}g=A.w(q,B.B,B.h,B.i)
g=A.w(A.a([A.f("PRE\xc7O",h,h,h,h,B.aG,h,h),B.N,g],t),B.B,B.h,B.i)
s=i.gzU()
t=A.a([new E.Ps("Enviado, por responder","Enquanto "+w+" n\xe3o responder, podes mudar o dia ou cancelar.",h),u,f,g,A.w(A.a([A.f("MENSAGEM PARA "+w.toUpperCase(),h,h,h,h,B.aG,h,h),B.N,new E.uT(s,h,2,h,h)],t),B.B,B.h,B.i),A.f("Se "+w+" aceitar, o dia do pedido muda para este. O dia do evento n\xe3o muda sozinho.",h,h,h,h,B.bW,h,h)],t)
g=i.x
f=g?h:new C.c_q(i)
if(!g)if(i.gUO())g=x==null||x<=0
else g=!1
else g=!0
return E.aZn(d,t,new E.Ig("Cancelar",f,"Guardar",g?h:new C.c_r(i,x),1,h),new E.Iw("Editar outro dia",v,h))}}
C.bE1.prototype={}
C.aao.prototype={
O(){return new C.aSg()}}
C.aSg.prototype={
ad(){this.aq()
this.Ay()},
Ay(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p
var $async$Ay=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r=$.R().b
r===$&&A.b()
x=6
return A.d(r.S("quote_requests").al(0,"id, status, people, message, event_date, location, cancelled_at, package_snapshot, start_time, end_time, created_at").U("wedding_id",t.a.c).U("partner_id",t.a.d).cP(0,"created_at",!1).he(1).cj(),$async$Ay)
case 6:s=e
if(t.c!=null)t.p(new C.cDh(t,s))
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
return A.m($async$Ay,w)},
AC(d,e,f){return this.bm8(d,e,f)},
bm8(d,e,f){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$AC=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.p(new C.cDi(r))
u=4
q=$.R().b
q===$&&A.b()
x=7
return A.d(q.aI(d,e,y.z),$async$AC)
case 7:x=8
return A.d(r.Ay(),$async$AC)
case 8:q=r.c
if(q!=null)q.R(y.q).f.a3(A.c5(null,null,null,null,null,B.x,null,A.f(f,null,null,null,null,null,null,null),null,B.W,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 4:u=3
o=t.pop()
q=r.c
if(q!=null)q.R(y.q).f.a3(D.aaA)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.cDj(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$AC,w)},
bbo(d){var x=J.a7(d),w=x.h(d,"event_date"),v=A.cV(A.p(w==null?"":w))
if(v!=null)return B.c3[A.ds(v)-1]+" "+A.aw(v)+" "+B.aU[A.aj(v)-1]
x=A.y(x.h(d,"location"))
x=x==null?null:B.f.B(x)
return x==null?"":x},
VK(d){var x,w="location",v=J.a7(d),u=v.h(d,"event_date"),t=A.cV(A.p(u==null?"":u))
u=A.a([],y.s)
if(t!=null)u.push(B.c3[A.ds(t)-1]+" "+A.aw(t)+" "+B.aU[A.aj(t)-1])
x=A.y(v.h(d,w))
x=x==null?null:B.f.B(x).length!==0
if(x===!0)u.push(B.f.B(A.a1(v.h(d,w))))
return B.e.a_(u,", ")},
t(b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8="package_snapshot",a9="Pedido de or\xe7amento",b0=a6.d
if(b0==null)return B.kr
x=J.a7(b0)
w=A.a1(x.h(b0,"id"))
v=x.h(b0,"cancelled_at")==null
u=y.f
t=u.b(x.h(b0,a8))?u.a(x.h(b0,a8)):a7
u=t==null
s=!u
r=x.h(b0,"created_at")
q=A.cV(A.p(r==null?"":r))
p=A.y(x.h(b0,"status"))
if(p==null)p="pending"
if(s)r=(p==="pending"||p==="viewed")&&q!=null&&new A.aa(Date.now(),0,!1).fJ(q.d8().dj(1728e8))
else r=!1
o=r?"expired":p
if(v)n=o==="pending"||o==="viewed"||o==="proposal_sent"
else n=!1
if(v)m=o==="pending"||o==="viewed"
else m=!1
r=A.aB(x.h(b0,"people"))
l=r==null?a7:B.k.G(r)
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
if(!v)e=D.a87
else{switch(o){case"proposal_sent":x=a6.a.e?D.bTr:D.bTm
break
case"accepted":x=D.bTG
break
case"expired":x=new A.T(s?"Sem resposta em 48 h":"Expirado",D.eo)
break
case"declined":x=new A.T(a6.a.e?"Recusado":"Recusado pelo parceiro",D.eo)
break
default:if(a6.a.e)x=D.Il
else{x=s?"\xc0 espera do parceiro, at\xe9 48 h":"Enviado, \xe0 espera da resposta"
x=new A.T(x,s?D.kO:D.eo)}break}e=x}d=e.a
a0=a7
a1=e.b
a0=a1
a2=d
a3=A.a([],y.l)
x=!a6.e
if(x&&a6.a.e&&m){a3.push(new C.iw("Recusar",new C.cDl(a6,w),!1))
if(s)a3.push(new C.iw("Aceitar",new C.cDm(a6,w),!0))
else a3.push(new C.iw("Enviar proposta",new C.cDn(a6,b1,w,b0,f,g,l,k),!0))}else if(x&&!a6.a.e&&n){if(s)a3.push(new C.iw("Cancelar pedido",new C.cDo(a6,w),!1))
a3.push(new C.iw("Editar pedido",new C.cDp(a6,b1,w,b0,l,k,o,i,h),!1))}x=s?B.F_:B.oK
v=a6.a.y
u=s?"Pedido de reserva":a9
r=a6.VK(b0).length===0?a7:a6.VK(b0)
a4=A.a([],y.L)
if(l!=null)a4.push(new A.T("Pessoas",A.p(l)))
if(g!=null)a4.push(new A.T("Hora",g))
if(o==="expired"&&s)a5=a6.a.e?"N\xe3o respondeste em 48 h e o pedido ficou sem efeito.":"O parceiro n\xe3o respondeu em 48 h e o pedido ficou sem efeito. Se pagaste ao pedir, o valor \xe9 libertado no cart\xe3o."
else if(k==null||k.length===0)a5=s&&m&&!a6.a.e?"Se n\xe3o aceitar em 48 h, o pedido fica sem efeito e o sinal \xe9 libertado.":a7
else a5="\xab"+k+"\xbb"
return C.my(a3,a7,v,u,x,a7,a5,a7,a4,a2,r,f,a0)}}
C.bp1.prototype={
$3$1(d,e,f,g){return N.dkO(d,null,!1,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
var z=a.updateTypes(["F<~>()","PS(L)","PQ(L)"])
C.cVE.prototype={
$2(d,e){return J.mv(this.a,new C.cVF(d,e))},
$S:462}
C.cVF.prototype={
$1(d){var x=J.a7(d)
return J.o(x.h(d,"type"),this.a)&&J.o(x.h(d,"status"),this.b)},
$S:58}
C.bQc.prototype={
$0(){var x,w=this.b
w.w=this.c
x=this.a
w.x=x.c
w.y=x.b
w.z=x.a},
$S:0}
C.bQd.prototype={
$1(d){return d.a===this.a.a.d},
$S:96}
C.bQe.prototype={
$1(d){return d.length!==0},
$S:6}
C.bQf.prototype={
$0(){var x=this,w=x.b
if(w.length===0)w=x.c
return A.S2(x.a,x.d,w,null,null)},
$S:0}
C.bQg.prototype={
$0(){var x=null,w=this.a.R(y.q).f,v=this.b
w.a3(A.c5(x,x,x,x,x,B.x,x,A.f(v==null?"Podes pagar mais tarde nas Reservas.":"Podes pagar at\xe9 "+A.aw(v)+" "+B.aU[A.aj(v)-1]+", nas Reservas.",x,x,x,x,x,x,x),x,B.W,x,x,x,x,x,x,x,x,x,x))},
$S:0}
C.bQh.prototype={
$0(){var x=this,w=null,v=x.a.x
v.toString
v=A.a1(J.i(v,"id"))
A.ad(x.b).ah("/pay",new A.oR(v,x.c,"final_payment",x.d,w,w,w,!1,w,w,w,w,w,w,w),y.X)},
$S:0}
C.bQi.prototype={
$0(){return A.ad(this.a).ah("/partner-requests",null,y.X)},
$S:0}
C.bTF.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bTD.prototype={
$0(){return this.a.e=!0},
$S:0}
C.bTE.prototype={
$0(){return this.a.e=!1},
$S:0}
C.bTG.prototype={
$0(){return this.a.zE("cancel_booking_change",A.S(["p_id",this.b],y.N,y.z),"Cancelado.")},
$S:0}
C.bTH.prototype={
$0(){return this.a.rV(this.b)},
$S:0}
C.bTI.prototype={
$0(){return this.a.zE("respond_booking_change",A.S(["p_id",this.b,"p_accept",!1],y.N,y.z),"Recusaste.")},
$S:0}
C.bTJ.prototype={
$0(){return this.a.zE("respond_booking_change",A.S(["p_id",this.b,"p_accept",!0],y.N,y.z),"Aceite.")},
$S:0}
C.cQV.prototype={
$0(){return this.a.$1(J.i(this.b,this.c))},
$S:0}
C.cQW.prototype={
$0(){return this.a},
$S:254}
C.cQX.prototype={
$1(d){var x=J.a7(d)
if(x.h(d,"cancelled_at")==null)x=J.o(x.h(d,"status"),"pending")||J.o(x.h(d,"status"),"viewed")
else x=!1
return x},
$S:40}
C.b4F.prototype={
$2(d,e){var x=null
return A.x(x,A.G(A.a([A.V(A.f(d,x,x,x,x,B.K,x,x),1),A.f(e,x,x,x,x,B.bI,x,x)],y.p),B.t,B.h,B.i,0,x),B.n,x,x,O.qo,x,x,x,B.eD,x,x,x)},
$S:131}
C.d4H.prototype={
$1(d){var x=this
return new C.PS(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,null)},
$S:z+1}
C.c_I.prototype={
$0(){return this.a.w=!0},
$S:0}
C.c_J.prototype={
$0(){return this.a.w=!1},
$S:0}
C.c_S.prototype={
$1(d){var x=this.a
return x.p(new C.c_R(x,d))},
$S:10}
C.c_R.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.c_T.prototype={
$1(d){var x=this.a
return x.p(new C.c_Q(x,d))},
$S:3}
C.c_Q.prototype={
$0(){var x=this.b
this.a.gSo(0).sbA(0,x)
return x},
$S:0}
C.c_U.prototype={
$1(d){var x=this.a
return x.p(new C.c_P(x,d))},
$S:3}
C.c_P.prototype={
$0(){var x=this.a.gSn(),w=this.b
if(w==="Sem fim")w=""
x.sbA(0,w)
return w},
$S:0}
C.c_V.prototype={
$0(){var x=0,w=A.n(y.H),v,u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.d(A.hn(!0,new C.c_N(t),u.b,y.y),$async$$0)
case 3:if(e!==!0||t.c==null){x=1
break}x=4
return A.d(t.l2(new C.c_O(t),"Pedido cancelado."),$async$$0)
case 4:case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
C.c_N.prototype={
$1(d){var x=null
return new A.fa(D.ciX,A.f(this.a.a.d+" \xe9 avisado. Se havia sinal cativo, \xe9 libertado.",x,x,x,x,x,x,x),A.a([new A.ap(A.d_(B.Aj,x,x,new C.c_K(d),x,x),x),new A.ap(A.bG(D.chZ,new C.c_L(d),x),x)],y.p),x)},
$S:22}
C.c_K.prototype={
$0(){return A.ak(this.a,!1).am(!1)},
$S:0}
C.c_L.prototype={
$0(){return A.ak(this.a,!1).am(!0)},
$S:0}
C.c_O.prototype={
$0(){var x=$.R().b
x===$&&A.b()
return x.aI("cancel_quote_request",A.S(["p_id",this.a.a.c],y.N,y.z),y.H)},
$S:132}
C.c_W.prototype={
$0(){var x=this.a
return x.l2(new C.c_M(x),"Pedido atualizado.")},
$S:0}
C.c_M.prototype={
$0(){var x,w,v,u,t,s=$.R().b
s===$&&A.b()
x=this.a
w=x.a.c
v=x.gDT()
u=B.f.B(x.gzU().a.a)
if(u.length===0)u=null
t=B.f.B(x.gSo(0).a.a)
if(t.length===0)t=null
x=B.f.B(x.gSn().a.a)
return s.aI("update_quote_request",A.S(["p_id",w,"p_people",v,"p_message",u,"p_start",t,"p_end",x.length===0?null:x],y.N,y.z),y.H)},
$S:132}
C.d4B.prototype={
$1(d){var x=this
return new C.PQ(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,null)},
$S:z+2}
C.c_d.prototype={
$1(d){return d.a.fJ(this.b)&&!B.e.bP(this.c,new C.c_c(this.a,d))},
$S:288}
C.c_c.prototype={
$1(d){return this.a.alS(d,this.b.a)},
$S:114}
C.c_e.prototype={
$1(d){var x=this.a
return x.alS(d.a,x.a.r)},
$S:288}
C.c_f.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.c_g.prototype={
$0(){return this.a.x=!0},
$S:0}
C.c_h.prototype={
$0(){return this.a.x=!1},
$S:0}
C.c_n.prototype={
$0(){var x=this.a
return x.p(new C.c_m(x,this.b))},
$S:0}
C.c_m.prototype={
$0(){var x=this.a
return x.e=x.d[this.b].a},
$S:0}
C.c_o.prototype={
$1(d){var x=this.a
return x.p(new C.c_l(x,d))},
$S:10}
C.c_l.prototype={
$0(){return this.a.f=this.b===1},
$S:0}
C.c_p.prototype={
$1(d){return this.a.p(new C.c_k())},
$S:3}
C.c_k.prototype={
$0(){},
$S:0}
C.c_q.prototype={
$0(){var x=this.a
return x.l2(new C.c_j(x),"Cancelado.")},
$S:0}
C.c_j.prototype={
$0(){var x=$.R().b
x===$&&A.b()
return x.aI("cancel_booking_change",A.S(["p_id",this.a.a.c],y.N,y.z),y.H)},
$S:132}
C.c_r.prototype={
$0(){var x=this.a
return x.l2(new C.c_i(x,this.b),"Outro dia atualizado.")},
$S:0}
C.c_i.prototype={
$0(){var x,w,v,u,t,s,r=$.R().b
r===$&&A.b()
x=this.a
w=x.a.c
v=x.ga3T()
u=B.f.aQ(B.l.k(A.aj(x.ga3T())),2,"0")
t=B.f.aQ(B.l.k(A.aw(x.ga3T())),2,"0")
s=B.f.B(x.gzU().a.a)
if(s.length===0)s=null
x=x.gUO()?this.b:0
return r.aI("update_booking_change",A.S(["p_id",w,"p_to",""+A.aA(v)+"-"+u+"-"+t,"p_message",s,"p_price",x],y.N,y.z),y.H)},
$S:132}
C.cDh.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cDi.prototype={
$0(){return this.a.e=!0},
$S:0}
C.cDj.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cDl.prototype={
$0(){return this.a.AC("decline_quote_request",A.S(["p_quote_request_id",this.b],y.N,y.z),"Pedido recusado.")},
$S:0}
C.cDm.prototype={
$0(){return this.a.AC("accept_package_request",A.S(["p_quote_request_id",this.b],y.N,y.z),"Pedido aceite.")},
$S:0}
C.cDn.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:r=v.a
q=r.a
p=q.c
q=q.f
u=v.d
t=r.bbo(u)
u=A.a([r.VK(u)],y.s)
s=v.f
if(s!=null)u.push(s)
s=v.r
if(s!=null)u.push(A.p(s)+" pessoas")
x=4
return A.d(E.a1z(v.b,q,p,t,null,v.c,new A.a5(u,new C.cDk(),y.U).a_(0,", "),v.w,v.e),$async$$0)
case 4:x=e?2:3
break
case 2:x=5
return A.d(r.Ay(),$async$$0)
case 5:case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
C.cDk.prototype={
$1(d){return d.length!==0},
$S:6}
C.cDo.prototype={
$0(){return this.a.AC("cancel_quote_request",A.S(["p_id",this.b],y.N,y.z),"Pedido cancelado.")},
$S:0}
C.cDp.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=v.a
s=t.a
r=s.f
q=s.r
if(q==null)q="Evento"
s=s.w
if(s==null)s=t.VK(v.d)
u=v.e
if(u==null){t.a.toString
u=null}if(u==null)u=1
t.a.toString
x=4
return A.d(C.d4G(v.b,v.x,s,null,q,v.r==="proposal_sent",v.f,r,u,v.c,v.w),$async$$0)
case 4:x=e?2:3
break
case 2:x=5
return A.d(t.Ay(),$async$$0)
case 5:case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1};(function installTearOffs(){var x=a._instance_0u
x(C.aeg.prototype,"ga6P","UE",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.O,[C.kI,C.jS,C.kV,C.iw,C.bE1,C.bp1])
x(A.cs,[C.cVE,C.b4F])
x(A.bz,[C.cVF,C.bQd,C.bQe,C.cQX,C.d4H,C.c_S,C.c_T,C.c_U,C.c_N,C.d4B,C.c_d,C.c_c,C.c_e,C.c_o,C.c_p,C.cDk])
w(C.a2G,A.dD)
w(C.aeg,A.dx)
x(A.bQ,[C.bQc,C.bQf,C.bQg,C.bQh,C.bQi,C.bTF,C.bTD,C.bTE,C.bTG,C.bTH,C.bTI,C.bTJ,C.cQV,C.cQW,C.c_I,C.c_J,C.c_R,C.c_Q,C.c_P,C.c_V,C.c_K,C.c_L,C.c_O,C.c_W,C.c_M,C.c_f,C.c_g,C.c_h,C.c_n,C.c_m,C.c_l,C.c_k,C.c_q,C.c_j,C.c_r,C.c_i,C.cDh,C.cDi,C.cDj,C.cDl,C.cDm,C.cDn,C.cDo,C.cDp])
x(A.I,[C.SX,C.PS,C.PQ,C.aao])
x(A.Y,[C.aI6,C.aKd,C.aKc,C.aSg])
w(C.arH,A.E)
w(C.JZ,A.fi)})()
A.bB(b.typeUniverse,JSON.parse('{"a2G":{"I":[],"e":[],"h":[]},"aeg":{"Y":["a2G"]},"SX":{"I":[],"e":[],"h":[]},"aI6":{"Y":["SX"]},"arH":{"E":[],"e":[],"h":[]},"PS":{"I":[],"e":[],"h":[]},"PQ":{"I":[],"e":[],"h":[]},"aKd":{"Y":["PS"]},"aKc":{"Y":["PQ"]},"aao":{"I":[],"e":[],"h":[]},"aSg":{"Y":["aao"]}}'))
var y=(function rtii(){var x=A.B
return{M:x("F<t<i1>>"),l:x("r<iw>"),g:x("r<aa>"),r:x("r<+(aa,c)>"),L:x("r<+(c,c)>"),s:x("r<c>"),I:x("r<jJ>"),p:x("r<e>"),R:x("r<kV>"),P:x("a3<c,@>"),f:x("a3<@,@>"),w:x("dJ"),S:x("fo<@>"),o:x("+booked,bookingIds,pending,rows(U,t<c>,u,t<kV>)"),N:x("c"),_:x("a5<+(aa,c)>"),U:x("a5<c>"),q:x("dm"),y:x("A"),z:x("@"),O:x("t<@>?"),X:x("O?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Mn=new C.bp1()
D.kO=new C.JZ(0,"pending")
D.alt=new C.JZ(1,"urgent")
D.kP=new C.JZ(2,"done")
D.kQ=new C.JZ(3,"doneLine")
D.eo=new C.JZ(4,"neutral")
D.bBC=x([],A.B("r<jS>"))
D.MS=new C.kI(!1,D.bBC)
D.avU=new A.a0(4,3,4,8)
D.aFA=new A.b_(B.cx,14,B.a_,null,null,null)
D.aEd=new A.b4(57489,"HeroiconsSolid",null,!1)
D.aGg=new A.b_(D.aEd,16,B.P,null,null,null)
D.aGm=new A.b_(B.hw,12,B.c9,null,null,null)
D.ll=x([],y.l)
D.bBO=x([],y.R)
D.bBq=x([],y.r)
D.bTm=new A.T("Proposta recebida",D.kP)
D.bTr=new A.T("Proposta enviada",D.eo)
D.bTG=new A.T("Aceite",D.kP)
D.bTH=new A.T("Aceite",D.kQ)
D.a87=new A.T("Cancelado",D.eo)
D.Il=new A.T("Por responder",D.kO)
D.bUq=new A.T("Recusado",D.eo)
D.bWK=new A.Ds([null,B.dW,B.dY,B.dY,null])
D.bWL=new A.Ds([B.P,B.dW,B.dY,B.dY,null])
D.bWM=new A.Ds([null,B.eT,B.c9,B.a_,null])
D.cj2=new A.D("Ainda n\xe3o h\xe1 uma reserva aceite nesta conversa.",null,null,null,null,null,null,null,null,null)
D.aav=new A.bL(D.cj2,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.x,null)
D.cch=new A.D("N\xe3o foi poss\xedvel concluir. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.aaA=new A.bL(D.cch,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.x,null)
D.cld=new A.D("N\xe3o foi poss\xedvel enviar o anexo. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.aaB=new A.bL(D.cld,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.x,null)
D.c6c=new A.P(!0,B.a_,null,null,null,null,12,B.b6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cf6=new A.D("O dia e o local v\xeam do evento: mudam-se nas Defini\xe7\xf5es do evento.",null,B.bW,null,null,null,null,null,null,null)
D.chZ=new A.D("Cancelar pedido",null,null,null,null,null,null,null,null,null)
D.ciX=new A.D("Cancelar o pedido?",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["2xmcjvXcr8cWPuBD1zYCOtpcZc0="]=a.current})($__dart_deferred_initializers__);