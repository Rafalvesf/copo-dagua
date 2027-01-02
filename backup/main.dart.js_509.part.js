((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,H,I,K,L,G,E,F,M,C={kR:function kR(d,e){this.a=d
this.b=e},
SD(d){var x=0,w=A.n(y.T),v,u,t,s,r,q,p,o,n
var $async$SD=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=3
return A.d(A.aqC(null,d),$async$SD)
case 3:u=$.O().b
u===$&&A.b()
x=4
return A.d(u.R("bookings").ak(0,"status, total_amount, deposit_amount, payments(type, status)").T("proposal_id",d).cr(0,"created_at",!1).h5(1).c5(),$async$SD)
case 4:t=f
if(t==null){v=null
x=1
break}u=J.a7(t)
s=A.y(u.h(t,"status"))
if(s==null)s=""
if(B.f.aM(s,"cancelled")||s==="expired"){v="cancelled"
x=1
break}r=y.O.a(u.h(t,"payments"))
q=new C.d36(r==null?B.al:r)
if(q.$2("final_payment","pending")){v="final_due"
x=1
break}if(q.$2("final_payment","paid")){v="paid"
x=1
break}if(s==="completed"){v="completed"
x=1
break}p=A.az(u.h(t,"total_amount"))
o=p==null?null:p
if(o==null)o=0
if(o>0){u=A.az(u.h(t,"deposit_amount"))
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
return A.m($async$SD,w)},
d36:function d36(d){this.a=d},
d37:function d37(d,e){this.a=d
this.b=e},
b70(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){return new C.k1(l,j,k,s,r,o,q,p,n,m,i,g,h,f,e,d)},
k1:function k1(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){var _=this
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
dq4(d,e,f,g,h){return new C.a3G(d,f,h,g,e,null)},
dlu(d){return B.c_[A.d7(d)-1]+" "+A.au(d)+" "+B.aJ[A.aj(d)-1]},
a3G:function a3G(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.a=i},
afs:function afs(){var _=this
_.z=_.y=_.x=_.w=null
_.d=$
_.c=_.a=null},
bTj:function bTj(d,e,f){this.a=d
this.b=e
this.c=f},
bTk:function bTk(d){this.a=d},
bTl:function bTl(){},
bTm:function bTm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bTn:function bTn(d,e){this.a=d
this.b=e},
bTo:function bTo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bTp:function bTp(d){this.a=d},
dB5(d,e){var x
if(e==null)return""
if(d==="date"){x=A.cq(e)
if(x!=null)return B.c_[A.d7(x)-1]+" "+A.au(x)+" "+B.aJ[A.aj(x)-1]}if(d==="people")return e+" pessoas"
return e},
TT:function TT(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aJV:function aJV(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
bWQ:function bWQ(d,e){this.a=d
this.b=e},
bWO:function bWO(d){this.a=d},
bWP:function bWP(d){this.a=d},
bWR:function bWR(d,e){this.a=d
this.b=e},
bWS:function bWS(d,e){this.a=d
this.b=e},
bWT:function bWT(d,e){this.a=d
this.b=e},
bWU:function bWU(d,e){this.a=d
this.b=e},
dBt(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.W(22),k=y.p,j=A.a([],k)
for(x=J.a7(d),w=0;w<x.gA(d);++w){v=w===x.gA(d)-1?m:B.h8
u=new A.b2(12,12)
u=A.v(m,B.RC,B.m,m,m,new A.L(B.cg,m,m,new A.cc(u,u,u,u),m,m,B.x),m,44,m,m,m,m,44)
t=A.a([A.f(x.h(d,w).a,m,m,m,m,m,B.Q,m,m)],k)
if(x.h(d,w).b.length!==0)t.push(A.f(x.h(d,w).b,m,m,m,m,m,B.G,m,m))
t=A.x(t,B.A,m,B.h,B.i)
s=x.h(d,w)
r=new A.b2(999,999)
if(x.h(d,w).f==null)q=m
else{q=x.h(d,w).f
q.toString
p=new A.be(q,1.5,B.K,-1)
q=new A.dA(p,p,p,p)}o=x.h(d,w)
n=x.h(d,w)
j.push(A.cZ(B.bA,A.v(m,A.z(A.a([u,B.a3,new A.b8(1,B.ad,t,m),B.a7,A.v(m,A.f(o.c,m,m,m,m,m,new A.R(!0,n.e,m,m,m,m,12,B.C,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m),B.m,m,m,new A.L(s.d,m,q,new A.cc(r,r,r,r),m,m,B.x),m,m,m,B.hL,m,m,m),B.b2,B.hT],k),B.r,m,B.h,B.i,0,m),B.m,m,B.iI,new A.L(m,m,v,m,m,m,B.x),m,m,m,B.eG,m,m,m),B.a2,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new C.cZf(e,d,w),m,m,m,m,m,m,!1,B.aS))}return A.v(m,A.x(j,B.r,m,B.h,B.i),B.m,m,m,new A.L(B.ab,m,m,l,m,m,B.x),m,m,m,B.d7,m,m,m)},
e5t(d,e,f){var x,w=null,v="Cancelado",u=B.f.d1(d,", "),t=u<0,s=t?d:B.f.ab(d,0,u),r=t?"":B.f.b6(d,u+2)
if(e!=null){t=A.y(J.i(e,"status"))
switch(t==null?"":t){case"confirmed":t=new C.l7(s,r,"Reservado",B.ec,B.ee,w,"")
break
case"completed":t=new C.l7(s,r,"Conclu\xeddo",B.f9,B.cg,w,"")
break
case"awaiting_deposit":t=new C.l7(s,r,"Aceite",B.u,B.z,B.ed,"")
break
default:t=new C.l7(s,r,v,B.f9,B.cg,w,"")
break}return t}t=f==null
x=A.y(t?w:J.i(f,"status"))
if(x==null)x=""
if((t?w:J.i(f,"cancelled_at"))!=null)return new C.l7(s,r,v,B.f9,B.cg,w,"")
A:{if("proposal_sent"===x){t=new C.l7(s,r,"Proposta",B.u,B.z,B.ed,"")
break A}if("pending"===x||"viewed"===x){t=new C.l7(s,r,"Pedido",B.u,B.z,B.ed,"")
break A}if("accepted"===x){t=new C.l7(s,r,"Aceite",B.ec,B.ee,w,"")
break A}t=new C.l7(s,r,"Sem resposta",B.f9,B.cg,w,"")
break A}return t},
apL(d,e,f){return C.e5u(d,e,f)},
e5u(a4,a5,a6){var x=0,w=A.n(y.o),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$apL=A.j(function(a7,a8){if(a7===1){t.push(a8)
x=u}for(;;)switch(x){case 0:if(a6.length===0){v=new A.alc([0,B.ae,0,D.bDA])
x=1
break}s=B.al
r=B.al
u=4
q=$.O().b
q===$&&A.b()
x=7
return A.d(q.R("bookings").ak(0,"id, wedding_id, status, total_amount").T("partner_id",a5).dF("wedding_id",a6),$async$apL)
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
q=$.O().b
q===$&&A.b()
x=12
return A.d(q.R("quote_requests").ak(0,"id, wedding_id, status, cancelled_at, created_at").T("partner_id",a5).dF("wedding_id",a6).cr(0,"created_at",!1),$async$apL)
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
n=A.J(q,o)
for(m=J.bc(s,o),l=A.w(m),m=new A.ad(m,m.gA(m),l.i("ad<Y.E>")),l=l.i("Y.E");m.p();){k=m.d
if(k==null)k=l.a(k)
j=J.a7(k)
i=A.a1(j.h(k,"wedding_id"))
h=A.y(j.h(k,"status"))
if(h==null)h=""
if(!n.aA(0,i)||h==="confirmed"||h==="completed")n.j(0,i,k)}g=A.J(q,o)
for(o=J.bc(r,o),m=A.w(o),o=new A.ad(o,o.gA(o),m.i("ad<Y.E>")),m=m.i("Y.E");o.p();){l=o.d
if(l==null)l=m.a(l)
g.bN(0,A.a1(J.i(l,"wedding_id")),new C.cZg(l))}o=n.$ti
q=A.eJ(new A.bz(n,o.i("bz<1>")),q)
m=g.$ti
q.n(0,new A.bz(g,m.i("bz<1>")))
f=A.X(q,A.w(q).c)
q=A.a([],y.R)
for(l=f.length,e=0;e<f.length;f.length===l||(0,A.G)(f),++e){i=f[e]
k=a4.h(0,i)
if(k==null)k="Evento"
k=C.e5t(k,n.h(0,i),g.h(0,i))
q.push(new C.l7(k.a,k.b,k.c,k.d,k.e,k.f,i))}for(o=o.i("c3<2>"),l=new A.c3(n,n.r,n.e,o),k=y.s,d=0;l.p();){j=l.d
a0=J.a7(j)
if(B.e.v(A.a(["confirmed","completed","awaiting_deposit"],k),a0.h(j,"status"))){j=A.az(a0.h(j,"total_amount"))
d+=j==null?0:j}}m=m.i("c7<2>")
a1=new A.a3(new A.c7(g,m),new C.cZh(),m.i("a3<D.E>")).gA(0)
k=A.a([],k)
for(o=new A.c3(n,n.r,n.e,o);o.p();)k.push(A.a1(J.i(o.d,"id")))
v=new A.alc([d,k,a1,q])
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$apL,w)},
l7:function l7(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cZf:function cZf(d,e,f){this.a=d
this.b=e
this.c=f},
cZg:function cZg(d){this.a=d},
cZh:function cZh(){},
e3U(d){var x,w,v=new A.a9(Date.now(),0,!1),u=B.k.aQ(A.bl(A.aB(v),A.aj(v),A.au(v),0,0).cn(A.bl(A.aB(d),A.aj(d),A.au(d),0,0)).a,864e8)
if(u===0)return"Hoje"
if(u===1)return"Ontem"
x=B.aJ[A.aj(d)-1]
w=A.aB(d)===A.aB(v)?"":" "+A.aB(d)
return""+A.au(d)+" "+x+w},
dD4(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=y.p,k=A.a([],l)
for(x=g!=null,w=0;w<f.length;++w){v=f[w]
u=v.r
t=u.c6()
s=w===0
r=s?m:f[w-1].r.c6()
if(r==null||A.aB(r)!==A.aB(t)||A.aj(r)!==A.aj(t)||A.au(r)!==A.au(t)){s=s?0:8
q=new A.b2(999,999)
k.push(new A.I(new A.Z(0,s,0,12),new A.eg(B.E,m,m,A.v(m,A.f(C.e3U(t),m,m,m,m,m,B.AP,m,m),B.m,m,m,new A.L(B.f9,m,m,new A.cc(q,q,q,q),m,m,B.x),m,m,m,L.PJ,m,m,m),m),m))}p=e.$1(v)
s=p?B.e8:B.bb
k.push(new A.cX(s,m,m,d.$2(v,p),m))
o=!1
if(p){if(x){s=g.a
q=u.a
if(s>=q)u=s===q&&g.b<u.b
else u=!0
u=!u}else u=o
o=u}u=p?B.e8:B.bb
s=B.f.aJ(B.k.k(A.f7(t)),2,"0")
q=B.f.aJ(B.k.k(A.f3(t)),2,"0")
s=A.a([A.f(s+":"+q,m,m,m,m,m,D.c8T,m,m)],l)
if(p){q=o?"Vista":"Enviada"
n=o?D.aHI:D.aGX
B.e.n(s,A.a([B.cc,new A.jR(new A.nP(m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,q,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.a9,m,m,m,m),!1,!1,m,!1,!1,n,m)],l))}k.push(new A.I(D.ax8,new A.cX(u,m,m,A.z(s,B.r,m,B.h,B.I,0,m),m),m))}return k},
mK(d,e,f,g,h,i,j,k,l,m,n,o,p){return new C.ath(g,o,n,k,e,d,f,h,l,j,m,p,null)},
iB:function iB(d,e,f){this.a=d
this.b=e
this.c=f},
ath:function ath(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
b71:function b71(){},
Ky:function Ky(d,e){this.a=d
this.b=e},
ddN(d,e,f,g,h,i,j,k,l,m,n){var x=0,w=A.n(y.y),v
var $async$ddN=A.j(function(o,p){if(o===1)return A.k(p,w)
for(;;)switch(x){case 0:x=3
return A.d(A.bA(null,new C.ddO(m,k,h,f,l,g,j,i,n,e),!1,d,!0,!0,null,y.y),$async$ddN)
case 3:v=p===!0
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$ddN,w)},
ddI(d,e,f,g,h,i,j,k,l){var x=0,w=A.n(y.y),v
var $async$ddI=A.j(function(m,n){if(m===1)return A.k(n,w)
for(;;)switch(x){case 0:x=3
return A.d(A.bA(null,new C.ddJ(e,j,k,g,l,h,i,f),!1,d,!0,!0,null,y.y),$async$ddI)
case 3:v=n===!0
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$ddI,w)},
ddO:function ddO(d,e,f,g,h,i,j,k,l,m){var _=this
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
QE:function QE(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
aM3:function aM3(){var _=this
_.r=_.f=_.e=_.d=$
_.w=!1
_.c=_.a=null},
c2X:function c2X(d){this.a=d},
c2Y:function c2Y(d){this.a=d},
c36:function c36(d){this.a=d},
c35:function c35(d,e){this.a=d
this.b=e},
c37:function c37(d){this.a=d},
c34:function c34(d,e){this.a=d
this.b=e},
c38:function c38(d){this.a=d},
c33:function c33(d,e){this.a=d
this.b=e},
c39:function c39(d,e){this.a=d
this.b=e},
c31:function c31(d){this.a=d},
c2Z:function c2Z(d){this.a=d},
c3_:function c3_(d){this.a=d},
c32:function c32(d){this.a=d},
c3a:function c3a(d){this.a=d},
c30:function c30(d){this.a=d},
ddJ:function ddJ(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
QD:function QD(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aM2:function aM2(d){var _=this
_.d=d
_.w=_.r=_.f=_.e=$
_.x=!1
_.c=_.a=null},
c2I:function c2I(d,e,f){this.a=d
this.b=e
this.c=f},
c2H:function c2H(d,e){this.a=d
this.b=e},
c2J:function c2J(d){this.a=d},
c2K:function c2K(d,e){this.a=d
this.b=e},
c2L:function c2L(d){this.a=d},
c2M:function c2M(d){this.a=d},
c2S:function c2S(d,e){this.a=d
this.b=e},
c2R:function c2R(d,e){this.a=d
this.b=e},
c2T:function c2T(d){this.a=d},
c2Q:function c2Q(d,e){this.a=d
this.b=e},
c2U:function c2U(d){this.a=d},
c2P:function c2P(){},
c2V:function c2V(d){this.a=d},
c2O:function c2O(d){this.a=d},
c2W:function c2W(d,e){this.a=d
this.b=e},
c2N:function c2N(d,e){this.a=d
this.b=e},
bH0:function bH0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dwa(d,e,f,g,h,i,j){return new C.abu(d,i,j,h,g,f,e,null)},
abu:function abu(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.y=j
_.a=k},
aUf:function aUf(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cIY:function cIY(d,e){this.a=d
this.b=e},
cIZ:function cIZ(d){this.a=d},
cJ_:function cJ_(d){this.a=d},
cJ1:function cJ1(d,e){this.a=d
this.b=e},
cJ2:function cJ2(d,e){this.a=d
this.b=e},
cJ3:function cJ3(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
cJ0:function cJ0(){},
cJ4:function cJ4(d,e){this.a=d
this.b=e},
cJ5:function cJ5(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
bs2:function bs2(){}},D,N
J=c[1]
A=c[0]
B=c[2]
H=c[273]
I=c[251]
K=c[391]
L=c[420]
G=c[252]
E=c[134]
F=c[396]
M=c[135]
C=a.updateHolder(c[89],C)
D=c[248]
N=c[234]
C.kR.prototype={
aCm(d,e){var x=d==null?this.a:d
return new C.kR(x,e==null?this.b:e)},
iy(d){return this.aCm(d,null)},
tH(d){return this.aCm(null,d)}}
C.k1.prototype={}
C.a3G.prototype={
P(){return new C.afs()}}
C.afs.prototype={
ac(){this.an()
this.A8()},
A8(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j
var $async$A8=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r={}
q=$.O()
p=q.b
p===$&&A.b()
x=6
return A.d(p.R("bookings").ak(0,"id, wedding_id, event_date, status, total_amount, deposit_amount, people, cancelled_at").T("id",t.a.d).c5(),$async$A8)
case 6:s=e
r.a=r.b=r.c=null
x=s!=null?7:8
break
case 7:v=10
j=r
x=13
return A.d(q.b.R("payments").ak(0,"id, amount, due_at, status").T("booking_id",t.a.d).CJ("type","deposit").cr(0,"created_at",!1).h5(1).c5(),$async$A8)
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
q=$.O().b
q===$&&A.b()
j=r
x=18
return A.d(q.R("reviews").ak(0,"rating, comment").T("booking_id",t.a.d).c5(),$async$A8)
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
q=$.O().b
q===$&&A.b()
j=r
x=23
return A.d(q.R("events").ak(0,"event_type, ceremony_time, venue, location").T("id",A.a1(J.i(s,"wedding_id"))).c5(),$async$A8)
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
case 22:case 8:if(t.c!=null)t.m(new C.bTj(r,t,s))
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
return A.m($async$A8,w)},
VQ(){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$VQ=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m=null
u=4
x=7
return A.d(s.gN().X(0,$.iN().gbS(),y.M),$async$VQ)
case 7:r=e
m=A.dC(J.dq(r,new C.bTk(s)))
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
if(m==null)A.ac(p).ah("/bookings",null,o)
else{n=m
A.ac(p).ah("/bookings/detail",n,o)}case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$VQ,w)},
t(b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8="Ver reserva",a9="estrelas",b0="Pagamento",b1="Resto da reserva",b2="Cancelaste",b3=a6.w
if(b3==null)return B.m0
x=J.a7(b3)
w=x.h(b3,"event_date")
v=A.cq(A.o(w==null?"":w))
w=a6.z
u=A.wi(A.y(w==null?a7:J.i(w,"event_type"))).c
w=a6.z
w=A.y(w==null?a7:J.i(w,"ceremony_time"))
t=w==null?a7:B.f.C(w)
w=a6.z
w=A.y(w==null?a7:J.i(w,"venue"))
s=w==null?a7:B.f.C(w)
if(s==null)s=""
w=a6.z
w=A.y(w==null?a7:J.i(w,"location"))
r=w==null?a7:B.f.C(w)
if(r==null)r=""
q=new A.a3(A.a([s,r],y.s),new C.bTl(),y.U).Z(0,", ")
w=A.az(x.h(b3,"people"))
p=w==null?a7:B.j.H(w)
o=A.az(x.h(b3,"total_amount"))
if(o==null)o=0
w=a6.x
n=A.az(w==null?a7:J.i(w,"amount"))
if(n==null)n=0
w=a6.x
w=w==null?a7:J.i(w,"due_at")
w=A.cq(A.o(w==null?"":w))
m=w==null?a7:w.c6()
w=a6.x
l=J.r(w==null?a7:J.i(w,"status"),"paid")
k=a6.a.r
w=v==null
if(w)j=""
else{i=C.dlu(v)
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
if(!g)e.push(new C.iB("Como chegar",new C.bTm(b4,s,u,r),!1))
if(!a6.a.f)e.push(new C.iB(a8,a6.ga8f(),!0))
return C.mK(e,a7,i,"Amanh\xe3",B.fz,a7,w,a7,G.hl,x,f,h,D.eD)
case"review":x=a6.y
x=A.az(x==null?a7:J.i(x,"rating"))
d=x==null?a7:B.j.H(x)
if(a6.a.f){x=d==null
if(x)i="\xc0 espera da avalia\xe7\xe3o"
else{i=d===1?"estrela":a9
i="Recebeste "+A.o(d)+" "+i}x=x?D.eD:D.l7
w=w?u:u+", "+C.dlu(v)
h=a6.a.w
g=a6.y
g=A.y(g==null?a7:J.i(g,"comment"))
if((g==null?a7:B.f.C(g).length!==0)===!0){g=a6.y
g.toString
g="\xab"+B.f.C(A.a1(J.i(g,"comment")))+"\xbb"}else g=a7
return C.mK(D.lJ,a7,h,"Avalia\xe7\xe3o",B.dX,a7,g,a7,G.hl,i,w,k,x)}a0=w?a7:v.cq(2592e9)
x=d==null
i=!x
if(i){h=d===1?"estrela":a9
h="Avaliaste com "+A.o(d)+" "+h}else h=a0==null?"Por avaliar":"Avalia at\xe9 "+A.au(a0)+" "+B.aJ[A.aj(a0)-1]
i=i?D.l7:D.l6
w=w?u:u+", "+C.dlu(v)
g=a6.a.w
f=x?"A tua avalia\xe7\xe3o ajuda outros organizadores.":a7
return C.mK(x?A.a([new C.iB("Avaliar",a6.ga8f(),!0)],y.l):D.lJ,a7,g,"Como correu?",B.dX,a7,f,a7,G.hl,h,w,k,i)
case"final_due":a1=new A.a9(Date.now(),0,!1)
x=m==null
a2=x?a7:B.k.aQ(A.bl(A.aB(m),A.aj(m),A.au(m),0,0).cn(A.bl(A.aB(a1),A.aj(a1),A.au(a1),0,0)).a,864e8)
a3=x?"":", at\xe9 "+A.au(m)+" "+B.aJ[A.aj(m)-1]
x=a6.a
if(x.f){w=l?"Resto recebido":"Resto por receber"
i=l?D.l8:D.eD
x=x.w
h=l?"Recebido":"A receber"
h=A.a([new A.S(h,A.at(n,!1))],y.L)
g=l?a7:"Avisamos o organizador 6 dias antes e nos \xfaltimos 3."
return C.mK(D.lJ,a7,x,b0,B.p0,a7,g,a7,h,w,k+a3,b1,i)}if(l)w="Pago"
else if(a2==null)w="Por pagar"
else if(a2<=0)w="Termina hoje"
else{w=a2===1?"dia":"dias"
w="Faltam "+A.o(a2)+" "+w}if(l)i=D.l8
else i=(a2==null?99:a2)<=3?D.amH:D.l6
x=x.w
h=l?"Pago":"A pagar"
h=A.a([new A.S(h,A.at(n,!1))],y.L)
g=l?a7:"Sem o pagamento, a reserva \xe9 cancelada."
f=l||a6.x==null?D.lJ:A.a([new C.iB("Pagar mais tarde",new C.bTn(b4,m),!1),new C.iB("Pagar",new C.bTo(a6,b4,k,n),!0)],y.l)
return C.mK(f,a7,x,b0,B.p0,a7,g,a7,h,w,k+a3,b1,i)
case"menus":x=i.f
w=x?"Prontos":"Enviado ao parceiro"
h=p==null?"Menus escolhidos":"Menus de "+A.o(p)+" pessoas"
g=j.length===0?u:u+", "+j
i=i.w
f=x?"Ver tudo":a8
return C.mK(A.a([new C.iB(f,x?new C.bTp(b4):a6.ga8f(),!1)],y.l),a7,i,"Menus e alergias",B.rR,a7,a7,a7,G.hl,w,g,h,D.l7)
default:a4=J.r(x.h(b3,"status"),"cancelled_by_partner")
x=x.h(b3,"cancelled_at")
x=A.cq(A.o(x==null?"":x))
a5=x==null?a7:x.c6()
x=a6.a
i=x.f
if(i)h=a4?b2:"Cancelada pelo organizador"
else h=a4?"Cancelada pelo parceiro":b2
if(i)w=w?a7:"O dia "+A.au(v)+" "+B.aJ[A.aj(v)-1]+" ficou livre"
else w=a5==null?a7:"Cancelada a "+A.au(a5)+" "+B.aJ[A.aj(a5)-1]
x=x.w
i=A.a([],y.L)
if(o>0&&!a6.a.f)i.push(new A.S("Total da reserva",A.at(o,!1)))
return C.mK(D.lJ,a7,x,"Reserva cancelada",I.lz,a7,a7,a7,i,h,w,k+", "+u,D.eD)}}}
C.TT.prototype={
P(){return new C.aJV()}}
C.aJV.prototype={
ac(){this.an()
this.Aa()},
Aa(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p
var $async$Aa=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r=$.O().b
r===$&&A.b()
x=6
return A.d(r.R("booking_change_requests").ak(0,"kind, from_value, to_value, message, status, booking_id, quote_request_id, new_price").T("id",t.a.c).c5(),$async$Aa)
case 6:s=e
if(t.c!=null)t.m(new C.bWQ(t,s))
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
A2(d,e,f){return this.aYa(d,e,f)},
aYa(d,e,f){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$A2=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.m(new C.bWO(r))
u=4
q=$.O().b
q===$&&A.b()
x=7
return A.d(q.aD(d,e,y.z),$async$A2)
case 7:x=8
return A.d(r.Aa(),$async$A2)
case 8:q=r.c
if(q!=null)q.S(y.q).f.a2(A.c4(null,null,null,null,null,B.y,null,A.f(f,null,null,null,null,null,null,null,null),null,B.W,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 4:u=3
o=t.pop()
q=r.c
if(q!=null)q.S(y.q).f.a2(D.abx)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.m(new C.bWP(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$A2,w)},
rZ(d){return this.b4s(d)},
b4s(a7){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$rZ=A.j(function(a8,a9){if(a8===1){t.push(a9)
x=u}for(;;)switch(x){case 0:a3=J.a7(a7)
a4=A.y(a3.h(a7,"kind"))
if(a4==null)a4="other"
x=a4==="date"?3:4
break
case 3:j=a3.h(a7,"from_value")
i=A.cq(A.o(j==null?"":j))
j=a3.h(a7,"to_value")
h=A.cq(A.o(j==null?"":j))
if(i==null||h==null){x=1
break}r=null
u=6
q=A.y(a3.h(a7,"quote_request_id"))
p=A.y(a3.h(a7,"booking_id"))
x=q!=null?9:11
break
case 9:j=$.O().b
j===$&&A.b()
x=12
return A.d(j.R("proposals").ak(0,"price").T("quote_request_id",q).T("status","sent").cr(0,"created_at",!1).h5(1).c5(),$async$rZ)
case 12:o=a9
j=o
g=A.az(j==null?null:J.i(j,"price"))
r=g==null?null:g
x=10
break
case 11:x=p!=null?13:14
break
case 13:j=$.O().b
j===$&&A.b()
x=15
return A.d(j.R("bookings").ak(0,"total_amount").T("id",p).c5(),$async$rZ)
case 15:n=a9
j=n
g=A.az(j==null?null:J.i(j,"total_amount"))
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
a3=A.az(a3.h(a7,"new_price"))
if(a3==null)a3=null
x=18
return A.d(C.ddI(j,d,r,i,a1,a3,a0,e,h),$async$rZ)
case 18:x=a9?16:17
break
case 16:x=19
return A.d(s.Aa(),$async$rZ)
case 19:case 17:x=1
break
case 4:m=A.y(a3.h(a7,"booking_id"))
if(m==null){x=1
break}l=0
u=21
j=$.O().b
j===$&&A.b()
x=24
return A.d(j.R("bookings").ak(0,"people").T("id",m).c5(),$async$rZ)
case 24:k=a9
j=k
j=A.az(j==null?null:J.i(j,"people"))
a2=j==null?null:B.j.H(j)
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
e=A.e3(A.o(e==null?"":e),null)
if(e==null)e=l
d=s.a.c
a0=a3.h(a7,"to_value")
x=27
return A.d(E.a2x(j,m,e,new C.bH0(d,a4,A.o(a0==null?"":a0),A.y(a3.h(a7,"message"))),"A outra parte","Pedido de altera\xe7\xe3o"),$async$rZ)
case 27:x=a9?25:26
break
case 25:x=28
return A.d(s.Aa(),$async$rZ)
case 28:case 26:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$rZ,w)},
t(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1="to_value",a2="from_value",a3="Outro dia",a4="new_price",a5=d.d
if(a5==null)return B.m0
x=J.a7(a5)
w=A.y(x.h(a5,"kind"))
if(w==null)w="other"
v=A.y(x.h(a5,"status"))
if(v==null)v="open"
u=C.dB5(w,A.y(x.h(a5,a1)))
t=C.dB5(w,A.y(x.h(a5,a2)))
switch(v){case"accepted":s=D.bVZ
break
case"declined":s=D.bWL
break
case"cancelled":s=D.a93
break
default:s=d.a.d
r=s?"Enviado, \xe0 espera":"Por responder"
r=new A.S(r,s?D.eD:D.l6)
s=r
break}q=a0
p=s.b
q=p
o=d.a.c
if(w==="people"){r=x.h(a5,a2)
n=A.e3(A.o(r==null?"":r),a0)
r=x.h(a5,a1)
m=A.e3(A.o(r==null?"":r),a0)
r=n!=null&&m!=null&&m<n?"Menos":"Mais"
l=x.h(a5,a2)
k=r+" pessoas: "+A.o(l==null?"?":l)+" \u2192 "+A.o(x.h(a5,a1))}else if(w==="time")k="Hora: "+u
else k=t.length===0?u:t+" \u2192 "+u
r=A.y(x.h(a5,"message"))
j=r==null?a0:B.f.C(r)
switch(w){case"date":r=a3
break
case"scope":r="O que inclui"
break
case"other":r="Outra coisa"
break
default:r=a0
break}l=w==="date"
i=l?B.hg:K.p4
h=d.a
g=h.r
f=l?a3:"Pedido de altera\xe7\xe3o"
if(l)r=h.d?"O dia pedido j\xe1 est\xe1 ocupado":a0
else r=r!=null?r:a0
h=h.e
l=A.a([],y.L)
if(x.h(a5,a4)!=null)l.push(new A.S("Novo total",A.at(A.dy(x.h(a5,a4)),!1)))
x=j==null||j.length===0?a0:"\xab"+j+"\xbb"
if(v!=="open"||d.e)e=D.lJ
else{e=y.l
e=d.a.d?A.a([new C.iB("Cancelar",new C.bWR(d,o),!1),new C.iB("Editar",new C.bWS(d,a5),!1)],e):A.a([new C.iB("Recusar",new C.bWT(d,o),!1),new C.iB("Aceitar",new C.bWU(d,o),!0)],e)}return C.mK(e,a0,g,f,i,h,x,a0,l,s.a,r,k,q)}}
C.l7.prototype={}
C.iB.prototype={}
C.ath.prototype={
t(a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null
switch(a7.ax.a){case 0:x=new A.E_([B.ed,B.u,B.z,B.ed,A.aX(B.ed,B.K,1.5)])
break
case 1:x=new A.E_([B.bL,B.u,B.z,B.bL,A.aX(B.bL,B.K,1.5)])
break
case 2:x=D.bZ7
break
case 3:x=D.bZ8
break
case 4:x=D.bZ9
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
n=new C.b71()
x=B.j.a6(A.aE(a9,a8,y.w).w.a.a*0.78,260,320)
m=A.W(22)
l=w==null?a8:A.aX(w,B.K,1.5)
k=y.p
j=A.a([A.z(A.a([A.v(B.E,A.b3(a7.y,B.cg,a8,a8,16),B.m,a8,a8,B.ek,a8,28,a8,a8,a8,a8,28),B.a7,A.T(A.f(a7.c.toUpperCase(),a8,a8,a8,a8,a8,B.aA,a8,a8),1)],k),B.r,a8,B.h,B.i,0,a8)],k)
i=A.W(999)
B.e.n(j,A.a([B.ag,new A.cX(B.bb,a8,a8,A.v(a8,A.z(A.a([A.v(a8,a8,B.m,a8,a8,new A.L(t,a8,a8,a8,a8,a8,B.as),a8,7,a8,a8,a8,a8,7),B.b2,A.f(a7.at,a8,a8,a8,a8,a8,A.aH(a8,a8,u,a8,a8,a8,a8,a8,a8,a8,a8,12,a8,a8,B.C,a8,a8,!0,a8,a8,a8,a8,a8,a8,a8,a8),a8,a8)],k),B.r,a8,B.h,B.I,0,a8),B.m,a8,a8,new A.L(v,a8,s,i,a8,a8,B.x),a8,a8,a8,B.hL,a8,a8,a8),a8)],k))
j.push(B.ag)
j.push(A.f(a7.d,a8,2,B.M,a8,a8,B.Q,a8,a8))
i=a7.e
if(i!=null&&i.length!==0)j.push(new A.I(B.jt,A.f(i,a8,a8,a8,a8,a8,B.G,a8,a8),a8))
i=a7.x
if(i!=null&&i.length!==0){h=A.W(999)
j.push(new A.I(B.kl,new A.cX(B.bb,a8,a8,A.v(a8,A.z(A.a([D.aHQ,B.b2,new A.cC(1,B.aQ,A.f(i,a8,1,B.M,a8,a8,B.AP,a8,a8),a8)],k),B.r,a8,B.h,B.I,0,a8),B.m,a8,a8,new A.L(B.ab,a8,a8,h,a8,a8,B.x),a8,a8,a8,B.hL,a8,a8,a8),a8),a8))}j.push(B.ag)
for(i=a7.z,h=i.length,g=0;g<i.length;i.length===h||(0,A.G)(i),++g){f=i[g]
j.push(n.$2(f.a,f.b))}i=a7.f
if(i!=null)j.push(n.$2("Total",A.at(i,!1)))
i=a7.r
if(i!=null)j.push(n.$2("Sinal para confirmar",A.at(i,!1)))
i=a7.Q
if(i!=null)B.e.n(j,A.a([B.ak,A.f(i,a8,a8,a8,a8,a8,B.un,a8,a8)],k))
i=a7.w
if(i.length!==0){h=A.a([],k)
for(e=0;e<i.length;++e){d=A.a([],k)
if(e>0)d.push(B.a7)
a0=i[e]
a1=a0.b
a2=a0.c
a3=a2&&a1!=null?B.P:B.u
a4=new A.b2(999,999)
if(a2&&a1!=null)a5=a8
else{a6=new A.be(a1==null?B.ba:B.z,1.5,B.K,-1)
a5=new A.dA(a6,a6,a6,a6)}if(a1==null)a2=B.a_
else a2=a2?B.u:B.z
d.push(new A.b8(1,B.ad,new A.eD(A.v(B.E,A.f(a0.a,a8,1,B.M,a8,a8,new A.R(!0,a2,a8,a8,a8,a8,13,B.C,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8),a8,a8),B.m,a8,a8,new A.L(a3,a8,a5,new A.cc(a4,a4,a4,a4),a8,a8,B.x),a8,36,a8,B.ll,a8,a8,a8),a1,a8,a8),a8))
B.e.n(h,d)}B.e.n(j,A.a([B.R,A.z(h,B.r,a8,B.h,B.i,0,a8)],k))}return A.aA(A.v(a8,A.x(j,B.B,a8,B.h,B.i),B.m,a8,a8,new A.L(B.u,a8,l,m,a8,a8,B.x),a8,a8,a8,B.bq,a8,a8,a8),a8,x)}}
C.Ky.prototype={
J(){return"ChatCardTone."+this.b}}
C.QE.prototype={
P(){return new C.aM3()}}
C.aM3.prototype={
gEn(){var x=this.d
if(x===$){x=this.a.r
x=this.d=x<1?1:x}return x},
gAj(){var x,w=this.e
if(w===$){x=this.a.x
if(x==null)x=""
w=this.e=new A.aO(new A.bQ(x,B.aL,B.aE),$.ae())}return w},
gTk(d){var x,w=this.f
if(w===$){x=this.a.z
if(x==null)x=""
w=this.f=new A.aO(new A.bQ(x,B.aL,B.aE),$.ae())}return w},
gTj(){var x,w=this.r
if(w===$){x=this.a.Q
if(x==null)x=""
w=this.r=new A.aO(new A.bQ(x,B.aL,B.aE),$.ae())}return w},
q(){var x=this,w=x.gAj(),v=w.a0$=$.ae()
w.W$=0
w=x.gTk(0)
w.a0$=v
w.W$=0
w=x.gTj()
w.a0$=v
w.W$=0
x.a8()},
l7(d,e){return this.bqa(d,e)},
bqa(d,e){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p
var $async$l7=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(s.w){x=1
break}s.m(new C.c2X(s))
u=4
x=7
return A.d(d.$0(),$async$l7)
case 7:r=s.c
if(r==null){x=1
break}r.S(y.q).f.a2(A.c4(null,null,null,null,null,B.y,null,A.f(e,null,null,null,null,null,null,null,null),null,B.W,null,null,null,null,null,null,null,null,null,null))
r=s.c
r.toString
A.ah(r,!1).ag(!0)
u=2
x=6
break
case 4:u=3
p=t.pop()
if(s.c==null){x=1
break}s.m(new C.c2Y(s))
s.c.S(y.q).f.a2(A.c4(null,null,null,null,null,B.y,null,A.f("N\xe3o foi poss\xedvel guardar. V\xea se as horas est\xe3o como 14:00.",null,null,null,null,null,null,null,null),null,B.W,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$l7,w)},
t(d){var x,w,v,u,t,s,r=this,q=null,p=r.a
p=p.d
x=y.p
w=A.a([],x)
v=r.a
if(v.y)w.push(new E.Qd("J\xe1 tem uma proposta","Ao guardar, "+v.d+" \xe9 avisado e pode enviar uma proposta nova. A atual deixa de valer.",q))
v=A.W(22)
u=A.a([A.f(r.a.e,q,q,q,q,q,B.Q,q,q)],x)
t=r.a.f
if(t.length!==0)u.push(A.f(t,q,q,q,q,q,B.G,q,q))
v=A.v(q,new A.e9(B.cq,A.z(A.a([A.T(A.x(u,B.A,q,B.h,B.I),1),A.v(q,B.mX,B.m,q,q,B.o3,q,24,q,q,q,q,24)],x),B.r,q,B.h,B.i,0,q),q),B.m,q,q,new A.L(B.ab,q,q,v,q,q,B.x),q,q,q,B.d7,q,q,q)
w.push(A.x(A.a([A.f("PARA QUE EVENTO",q,q,q,q,q,B.aA,q,q),B.O,v],x),B.B,q,B.h,B.i))
v=r.gEn()
w.push(A.x(A.a([A.f("PESSOAS",q,q,q,q,q,B.aA,q,q),B.O,new E.a1t("",v,"",new C.c36(r),q)],x),B.B,q,B.h,B.i))
v=$.doM()
u=r.gTk(0).a.a
if(u.length===0)u=q
t=A.a(["Sem fim"],y.s)
B.e.n(t,v)
s=r.gTj().a.a
if(s.length===0)s="Sem fim"
w.push(new A.pG(A.a([new A.je("COME\xc7A \xc0S",v,u,new C.c37(r),"14:00"),new A.je("ACABA \xc0S",t,s,new C.c38(r),q)],y.I),q))
s=r.gAj()
w.push(A.x(A.a([A.f("O QUE PROCURAS",q,q,q,q,q,B.aA,q,q),B.O,new E.vp(s,"O que procuras",4,q,q)],x),B.B,q,B.h,B.i))
w.push(D.ci7)
x=r.w
v=x?q:new C.c39(r,d)
return E.b0t(d,w,new E.IR("Cancelar pedido",v,"Guardar",x?q:new C.c3a(r),1,q),new E.J7("Editar pedido","Pedido de or\xe7amento, "+p,q))}}
C.QD.prototype={
P(){return new C.aM2(D.bDb)}}
C.aM2.prototype={
b20(d){return B.c_[A.d7(d)-1]+" "+A.au(d)+" "+B.aJ[A.aj(d)-1]},
anQ(d,e){return A.aB(d)===A.aB(e)&&A.aj(d)===A.aj(e)&&A.au(d)===A.au(e)},
ga5c(){var x=this.e
return x===$?this.e=this.a.r:x},
gW0(){var x=this.f
return x===$?this.f=this.a.x!=null:x},
go0(){var x,w,v=this,u=v.r
if(u===$){x=v.a.x
x=x==null?"":B.j.a7(x,0)
w=$.ae()
v.r!==$&&A.aZ()
u=v.r=new A.aO(new A.bQ(x,B.aL,B.aE),w)}return u},
gAj(){var x,w=this.w
if(w===$){x=this.a.w
if(x==null)x=""
w=this.w=new A.aO(new A.bQ(x,B.aL,B.aE),$.ae())}return w},
ac(){this.an()
this.Vg()},
Vg(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$Vg=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:j=A.a([],y.g)
v=3
o=$.O().b
o===$&&A.b()
n=o.gbh().e.a
n=n==null?null:n.r
s=n==null?null:n.a
o=o.R("bookings").ak(0,"event_date")
n=s
x=6
return A.d(o.T("partner_id",n==null?"":n).dF("status",["awaiting_deposit","confirmed"]),$async$Vg)
case 6:r=e
for(o=J.ab(r);o.p();){q=o.gB(o)
n=J.i(q,"event_date")
p=A.cq(A.o(n==null?"":n))
if(p!=null)J.b4(j,p)}v=1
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
k=A.X(new A.a3(A.a([new A.S(A.bl(A.aB(l),A.aj(l),A.au(l)-1,0,0),"Dia antes"),new A.S(A.bl(A.aB(l),A.aj(l),A.au(l)+1,0,0),"Dia a seguir"),new A.S(A.bl(A.aB(l),A.aj(l),A.au(l)+7,0,0),"Uma semana depois"),new A.S(A.bl(A.aB(l),A.aj(l),A.au(l)+14,0,0),"Duas semanas depois")],y.r),new C.c2I(t,new A.a9(o,0,!1),j),n),n.i("D.E"))
if(!B.e.bP(k,new C.c2J(t)))B.e.ex(k,0,new A.S(t.a.r,"O dia que propuseste"))
if(t.c!=null)t.m(new C.c2K(t,k))
return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Vg,w)},
q(){var x=this.go0(),w=$.ae()
x.a0$=w
x.W$=0
x=this.gAj()
x.a0$=w
x.W$=0
this.a8()},
l7(d,e){return this.bq9(d,e)},
bq9(d,e){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p
var $async$l7=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(s.x){x=1
break}s.m(new C.c2L(s))
u=4
x=7
return A.d(d.$0(),$async$l7)
case 7:r=s.c
if(r==null){x=1
break}r.S(y.q).f.a2(A.c4(null,null,null,null,null,B.y,null,A.f(e,null,null,null,null,null,null,null,null),null,B.W,null,null,null,null,null,null,null,null,null,null))
r=s.c
r.toString
A.ah(r,!1).ag(!0)
u=2
x=6
break
case 4:u=3
p=t.pop()
if(s.c==null){x=1
break}s.m(new C.c2M(s))
s.c.S(y.q).f.a2(A.c4(null,null,null,null,null,B.y,null,A.f("N\xe3o foi poss\xedvel guardar. Tenta novamente.",null,null,null,null,null,null,null,null),null,B.W,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$l7,w)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.go0(),f=B.f.C(g.a.a)
f=A.aN(f," ","")
x=A.fH(A.aN(f,",","."))
w=B.e.gI(i.a.d.split(" "))
f=i.a
v=f.e
u=A.W(22)
t=y.p
u=A.v(h,A.z(A.a([A.T(A.x(A.a([F.adE,B.an,A.f(i.b20(f.f),h,h,h,h,h,B.Q,h,h)],t),B.A,h,B.h,B.i),1),A.v(h,F.adF,B.m,h,h,new A.L(B.f9,h,h,A.W(999),h,h,B.x),h,h,h,B.eq,h,h,h)],t),B.r,h,B.h,B.i,0,h),B.m,h,h,new A.L(B.ab,h,h,u,h,h,B.x),h,h,h,B.ie,h,h,h)
f=A.W(22)
s=A.a([],t)
for(r=0;q=i.d,p=q.length,r<p;++r){p=r===p-1?h:B.h8
q=q[r]
o=q.a
q=A.x(A.a([A.f(B.c_[A.d7(o)-1]+" "+A.au(o)+" "+B.aJ[A.aj(o)-1],h,h,h,h,h,B.Q,h,h),A.f(q.b,h,h,h,h,h,B.G,h,h)],t),B.A,h,B.h,B.I)
o=i.d[r].a
n=i.e
if(n===$){n=i.e=i.a.r
m=n}else m=n
l=A.aB(o)===A.aB(n)&&A.aj(o)===A.aj(n)&&A.au(o)===A.au(n)?B.P:B.az
if(A.aB(o)===A.aB(m)&&A.aj(o)===A.aj(m)&&A.au(o)===A.au(m))k=h
else{j=new A.be(H.lb,1.5,B.K,-1)
k=new A.dA(j,j,j,j)}o=A.aB(o)===A.aB(m)&&A.aj(o)===A.aj(m)&&A.au(o)===A.au(m)?B.mX:h
s.push(A.cZ(B.bA,A.v(h,A.z(A.a([new A.b8(1,B.ad,q,h),A.v(h,o,B.m,h,h,new A.L(l,h,k,h,h,h,B.as),h,24,h,h,h,h,24)],t),B.r,h,B.h,B.i,0,h),B.m,h,B.cq,new A.L(h,h,p,h,h,h,B.x),h,h,h,h,h,h,h),B.a2,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.c2S(i,r),h,h,h,h,h,h,!1,B.aS))}f=A.v(h,A.x(s,B.r,h,B.h,B.i),B.m,h,h,new A.L(B.ab,h,h,f,h,h,B.x),h,h,h,B.d7,h,h,h)
f=A.x(A.a([A.f("DIAS LIVRES NA TUA AGENDA",h,h,h,h,h,B.aA,h,h),B.O,f],t),B.B,h,B.h,B.i)
s=i.a.y
s=A.a([s==null?"Mesmo pre\xe7o":"Mesmo pre\xe7o, "+A.at(s,!1),"Outro pre\xe7o"],y.s)
q=i.gW0()?1:0
q=A.a([new E.RE(s,q,new C.c2T(i),h)],t)
if(i.gW0()){s=A.W(26)
p=A.aX(B.z,B.K,1.5)
B.e.n(q,A.a([B.O,A.v(h,A.z(A.a([F.adn,B.af,A.T(A.cv(h,B.ae,!1,h,!0,B.y,h,A.cz(),g,h,h,h,h,h,2,F.S2,B.a2,!0,h,!0,h,!1,h,B.aF,h,h,h,h,B.fj,h,h,h,1,h,h,!1,"\u2022",h,new C.c2U(i),h,h,h,!1,h,h,!1,h,!0,h,B.ar,h,h,h,h,h,h,h,h,h,h,h,B.bY,!0,B.aC,h,B.b3,h,h,h,h),1),F.ady],t),B.r,h,B.h,B.i,0,h),B.m,h,h,new A.L(B.u,h,p,s,h,h,B.x),h,52,h,B.fd,h,h,h)],t))}g=A.x(q,B.B,h,B.h,B.i)
g=A.x(A.a([A.f("PRE\xc7O",h,h,h,h,h,B.aA,h,h),B.O,g],t),B.B,h,B.h,B.i)
s=i.gAj()
t=A.a([new E.Qd("Enviado, por responder","Enquanto "+w+" n\xe3o responder, podes mudar o dia ou cancelar.",h),u,f,g,A.x(A.a([A.f("MENSAGEM PARA "+w.toUpperCase(),h,h,h,h,h,B.aA,h,h),B.O,new E.vp(s,h,2,h,h)],t),B.B,h,B.h,B.i),A.f("Se "+w+" aceitar, o dia do pedido muda para este. O dia do evento n\xe3o muda sozinho.",h,h,h,h,h,B.c1,h,h)],t)
g=i.x
f=g?h:new C.c2V(i)
if(!g)if(i.gW0())g=x==null||x<=0
else g=!1
else g=!0
return E.b0t(d,t,new E.IR("Cancelar",f,"Guardar",g?h:new C.c2W(i,x),1,h),new E.J7("Editar outro dia",v,h))}}
C.bH0.prototype={}
C.abu.prototype={
P(){return new C.aUf()}}
C.aUf.prototype={
ac(){this.an()
this.AX()},
AX(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p
var $async$AX=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r=$.O().b
r===$&&A.b()
x=6
return A.d(r.R("quote_requests").ak(0,"id, status, people, message, event_date, location, cancelled_at, package_snapshot, start_time, end_time, created_at").T("wedding_id",t.a.c).T("partner_id",t.a.d).cr(0,"created_at",!1).h5(1).c5(),$async$AX)
case 6:s=e
if(t.c!=null)t.m(new C.cIY(t,s))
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
return A.m($async$AX,w)},
B0(d,e,f){return this.bq6(d,e,f)},
bq6(d,e,f){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$B0=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.m(new C.cIZ(r))
u=4
q=$.O().b
q===$&&A.b()
x=7
return A.d(q.aD(d,e,y.z),$async$B0)
case 7:x=8
return A.d(r.AX(),$async$B0)
case 8:q=r.c
if(q!=null)q.S(y.q).f.a2(A.c4(null,null,null,null,null,B.y,null,A.f(f,null,null,null,null,null,null,null,null),null,B.W,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 4:u=3
o=t.pop()
q=r.c
if(q!=null)q.S(y.q).f.a2(D.abx)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.m(new C.cJ_(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$B0,w)},
beN(d){var x=J.a7(d),w=x.h(d,"event_date"),v=A.cq(A.o(w==null?"":w))
if(v!=null)return B.c_[A.d7(v)-1]+" "+A.au(v)+" "+B.aJ[A.aj(v)-1]
x=A.y(x.h(d,"location"))
x=x==null?null:B.f.C(x)
return x==null?"":x},
X_(d){var x,w="location",v=J.a7(d),u=v.h(d,"event_date"),t=A.cq(A.o(u==null?"":u))
u=A.a([],y.s)
if(t!=null)u.push(B.c_[A.d7(t)-1]+" "+A.au(t)+" "+B.aJ[A.aj(t)-1])
x=A.y(v.h(d,w))
x=x==null?null:B.f.C(x).length!==0
if(x===!0)u.push(B.f.C(A.a1(v.h(d,w))))
return B.e.Z(u,", ")},
t(b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8="package_snapshot",a9="Pedido de or\xe7amento",b0=a6.d
if(b0==null)return B.m0
x=J.a7(b0)
w=A.a1(x.h(b0,"id"))
v=x.h(b0,"cancelled_at")==null
u=y.f
t=u.b(x.h(b0,a8))?u.a(x.h(b0,a8)):a7
u=t==null
s=!u
r=x.h(b0,"created_at")
q=A.cq(A.o(r==null?"":r))
p=A.y(x.h(b0,"status"))
if(p==null)p="pending"
if(s)r=(p==="pending"||p==="viewed")&&q!=null&&new A.a9(Date.now(),0,!1).fh(q.c6().cq(1728e8))
else r=!1
o=r?"expired":p
if(v)n=o==="pending"||o==="viewed"||o==="proposal_sent"
else n=!1
if(v)m=o==="pending"||o==="viewed"
else m=!1
r=A.az(x.h(b0,"people"))
l=r==null?a7:B.j.H(r)
r=A.y(x.h(b0,"message"))
k=r==null?a7:B.f.C(r)
r=A.y(u?a7:J.i(t,"name"))
j=r==null?a7:B.f.C(r)
if(j==null)j=""
u=A.y(x.h(b0,"start_time"))
i=u==null?a7:B.f.C(u)
x=A.y(x.h(b0,"end_time"))
h=x==null?a7:B.f.C(x)
if(i==null||i.length===0)g=a7
else g=h==null||h.length===0?i:i+" \u2013 "+h
f=j.length===0?a9:"Pacote "+j
if(!v)e=D.a93
else{switch(o){case"proposal_sent":x=a6.a.e?D.bVJ:D.bVE
break
case"accepted":x=D.bVY
break
case"expired":x=new A.S(s?"Sem resposta em 48 h":"Expirado",D.eD)
break
case"declined":x=new A.S(a6.a.e?"Recusado":"Recusado pelo parceiro",D.eD)
break
default:if(a6.a.e)x=D.IZ
else{x=s?"\xc0 espera do parceiro, at\xe9 48 h":"Enviado, \xe0 espera da resposta"
x=new A.S(x,s?D.l6:D.eD)}break}e=x}d=e.a
a0=a7
a1=e.b
a0=a1
a2=d
a3=A.a([],y.l)
x=!a6.e
if(x&&a6.a.e&&m){a3.push(new C.iB("Recusar",new C.cJ1(a6,w),!1))
if(s)a3.push(new C.iB("Aceitar",new C.cJ2(a6,w),!0))
else a3.push(new C.iB("Enviar proposta",new C.cJ3(a6,b1,w,b0,f,g,l,k),!0))}else if(x&&!a6.a.e&&n){if(s)a3.push(new C.iB("Cancelar pedido",new C.cJ4(a6,w),!1))
a3.push(new C.iB("Editar pedido",new C.cJ5(a6,b1,w,b0,l,k,o,i,h),!1))}x=s?B.FB:B.p1
v=a6.a.y
u=s?"Pedido de reserva":a9
r=a6.X_(b0).length===0?a7:a6.X_(b0)
a4=A.a([],y.L)
if(l!=null)a4.push(new A.S("Pessoas",A.o(l)))
if(g!=null)a4.push(new A.S("Hora",g))
if(o==="expired"&&s)a5=a6.a.e?"N\xe3o respondeste em 48 h e o pedido ficou sem efeito.":"O parceiro n\xe3o respondeu em 48 h e o pedido ficou sem efeito. Se pagaste ao pedir, o valor \xe9 libertado no cart\xe3o."
else if(k==null||k.length===0)a5=s&&m&&!a6.a.e?"Se n\xe3o aceitar em 48 h, o pedido fica sem efeito e o sinal \xe9 libertado.":a7
else a5="\xab"+k+"\xbb"
return C.mK(a3,a7,v,u,x,a7,a5,a7,a4,a2,r,f,a0)}}
C.bs2.prototype={
$3$1(d,e,f,g){return M.duD(d,null,!1,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
var z=a.updateTypes(["E<~>()","QE(N)","QD(N)"])
C.d36.prototype={
$2(d,e){return J.oO(this.a,new C.d37(d,e))},
$S:412}
C.d37.prototype={
$1(d){var x=J.a7(d)
return J.r(x.h(d,"type"),this.a)&&J.r(x.h(d,"status"),this.b)},
$S:59}
C.bTj.prototype={
$0(){var x,w=this.b
w.w=this.c
x=this.a
w.x=x.c
w.y=x.b
w.z=x.a},
$S:0}
C.bTk.prototype={
$1(d){return d.a===this.a.a.d},
$S:118}
C.bTl.prototype={
$1(d){return d.length!==0},
$S:6}
C.bTm.prototype={
$0(){var x=this,w=x.b
if(w.length===0)w=x.c
return A.SY(x.a,x.d,w,null,null)},
$S:0}
C.bTn.prototype={
$0(){var x=null,w=this.a.S(y.q).f,v=this.b
w.a2(A.c4(x,x,x,x,x,B.y,x,A.f(v==null?"Podes pagar mais tarde nas Reservas.":"Podes pagar at\xe9 "+A.au(v)+" "+B.aJ[A.aj(v)-1]+", nas Reservas.",x,x,x,x,x,x,x,x),x,B.W,x,x,x,x,x,x,x,x,x,x))},
$S:0}
C.bTo.prototype={
$0(){var x=this,w=null,v=x.a.x
v.toString
v=A.a1(J.i(v,"id"))
A.ac(x.b).ah("/pay",new A.pd(v,x.c,"final_payment",x.d,w,w,w,!1,w,w,w,w,w,w,w),y.X)},
$S:0}
C.bTp.prototype={
$0(){return A.ac(this.a).ah("/partner-requests",null,y.X)},
$S:0}
C.bWQ.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bWO.prototype={
$0(){return this.a.e=!0},
$S:0}
C.bWP.prototype={
$0(){return this.a.e=!1},
$S:0}
C.bWR.prototype={
$0(){return this.a.A2("cancel_booking_change",A.U(["p_id",this.b],y.N,y.z),"Cancelado.")},
$S:0}
C.bWS.prototype={
$0(){return this.a.rZ(this.b)},
$S:0}
C.bWT.prototype={
$0(){return this.a.A2("respond_booking_change",A.U(["p_id",this.b,"p_accept",!1],y.N,y.z),"Recusaste.")},
$S:0}
C.bWU.prototype={
$0(){return this.a.A2("respond_booking_change",A.U(["p_id",this.b,"p_accept",!0],y.N,y.z),"Aceite.")},
$S:0}
C.cZf.prototype={
$0(){return this.a.$1(J.i(this.b,this.c))},
$S:0}
C.cZg.prototype={
$0(){return this.a},
$S:228}
C.cZh.prototype={
$1(d){var x=J.a7(d)
if(x.h(d,"cancelled_at")==null)x=J.r(x.h(d,"status"),"pending")||J.r(x.h(d,"status"),"viewed")
else x=!1
return x},
$S:39}
C.b71.prototype={
$2(d,e){var x=null
return A.v(x,A.z(A.a([A.T(A.f(d,x,x,x,x,x,B.G,x,x),1),A.f(e,x,x,x,x,x,B.bp,x,x)],y.p),B.r,x,B.h,B.i,0,x),B.m,x,x,N.qU,x,x,x,B.eG,x,x,x)},
$S:121}
C.ddO.prototype={
$1(d){var x=this
return new C.QE(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,null)},
$S:z+1}
C.c2X.prototype={
$0(){return this.a.w=!0},
$S:0}
C.c2Y.prototype={
$0(){return this.a.w=!1},
$S:0}
C.c36.prototype={
$1(d){var x=this.a
return x.m(new C.c35(x,d))},
$S:8}
C.c35.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.c37.prototype={
$1(d){var x=this.a
return x.m(new C.c34(x,d))},
$S:3}
C.c34.prototype={
$0(){var x=this.b
this.a.gTk(0).sbu(0,x)
return x},
$S:0}
C.c38.prototype={
$1(d){var x=this.a
return x.m(new C.c33(x,d))},
$S:3}
C.c33.prototype={
$0(){var x=this.a.gTj(),w=this.b
if(w==="Sem fim")w=""
x.sbu(0,w)
return w},
$S:0}
C.c39.prototype={
$0(){var x=0,w=A.n(y.H),v,u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.d(A.hx(!0,new C.c31(t),u.b,y.y),$async$$0)
case 3:if(e!==!0||t.c==null){x=1
break}x=4
return A.d(t.l7(new C.c32(t),"Pedido cancelado."),$async$$0)
case 4:case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
C.c31.prototype={
$1(d){var x=null
return new A.fh(D.cmy,A.f(this.a.a.d+" \xe9 avisado. Se havia sinal cativo, \xe9 libertado.",x,x,x,x,x,x,x,x),A.a([new A.aq(A.d2(B.AR,x,x,new C.c2Z(d),x,x),x),new A.aq(A.bI(D.clp,new C.c3_(d),x),x)],y.p),x)},
$S:21}
C.c2Z.prototype={
$0(){return A.ah(this.a,!1).ag(!1)},
$S:0}
C.c3_.prototype={
$0(){return A.ah(this.a,!1).ag(!0)},
$S:0}
C.c32.prototype={
$0(){var x=$.O().b
x===$&&A.b()
return x.aD("cancel_quote_request",A.U(["p_id",this.a.a.c],y.N,y.z),y.H)},
$S:127}
C.c3a.prototype={
$0(){var x=this.a
return x.l7(new C.c30(x),"Pedido atualizado.")},
$S:0}
C.c30.prototype={
$0(){var x,w,v,u,t,s=$.O().b
s===$&&A.b()
x=this.a
w=x.a.c
v=x.gEn()
u=B.f.C(x.gAj().a.a)
if(u.length===0)u=null
t=B.f.C(x.gTk(0).a.a)
if(t.length===0)t=null
x=B.f.C(x.gTj().a.a)
return s.aD("update_quote_request",A.U(["p_id",w,"p_people",v,"p_message",u,"p_start",t,"p_end",x.length===0?null:x],y.N,y.z),y.H)},
$S:127}
C.ddJ.prototype={
$1(d){var x=this
return new C.QD(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,null)},
$S:z+2}
C.c2I.prototype={
$1(d){return d.a.fh(this.b)&&!B.e.bP(this.c,new C.c2H(this.a,d))},
$S:229}
C.c2H.prototype={
$1(d){return this.a.anQ(d,this.b.a)},
$S:94}
C.c2J.prototype={
$1(d){var x=this.a
return x.anQ(d.a,x.a.r)},
$S:229}
C.c2K.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.c2L.prototype={
$0(){return this.a.x=!0},
$S:0}
C.c2M.prototype={
$0(){return this.a.x=!1},
$S:0}
C.c2S.prototype={
$0(){var x=this.a
return x.m(new C.c2R(x,this.b))},
$S:0}
C.c2R.prototype={
$0(){var x=this.a
return x.e=x.d[this.b].a},
$S:0}
C.c2T.prototype={
$1(d){var x=this.a
return x.m(new C.c2Q(x,d))},
$S:8}
C.c2Q.prototype={
$0(){return this.a.f=this.b===1},
$S:0}
C.c2U.prototype={
$1(d){return this.a.m(new C.c2P())},
$S:3}
C.c2P.prototype={
$0(){},
$S:0}
C.c2V.prototype={
$0(){var x=this.a
return x.l7(new C.c2O(x),"Cancelado.")},
$S:0}
C.c2O.prototype={
$0(){var x=$.O().b
x===$&&A.b()
return x.aD("cancel_booking_change",A.U(["p_id",this.a.a.c],y.N,y.z),y.H)},
$S:127}
C.c2W.prototype={
$0(){var x=this.a
return x.l7(new C.c2N(x,this.b),"Outro dia atualizado.")},
$S:0}
C.c2N.prototype={
$0(){var x,w,v,u,t,s,r=$.O().b
r===$&&A.b()
x=this.a
w=x.a.c
v=x.ga5c()
u=B.f.aJ(B.k.k(A.aj(x.ga5c())),2,"0")
t=B.f.aJ(B.k.k(A.au(x.ga5c())),2,"0")
s=B.f.C(x.gAj().a.a)
if(s.length===0)s=null
x=x.gW0()?this.b:0
return r.aD("update_booking_change",A.U(["p_id",w,"p_to",""+A.aB(v)+"-"+u+"-"+t,"p_message",s,"p_price",x],y.N,y.z),y.H)},
$S:127}
C.cIY.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cIZ.prototype={
$0(){return this.a.e=!0},
$S:0}
C.cJ_.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cJ1.prototype={
$0(){return this.a.B0("decline_quote_request",A.U(["p_quote_request_id",this.b],y.N,y.z),"Pedido recusado.")},
$S:0}
C.cJ2.prototype={
$0(){return this.a.B0("accept_package_request",A.U(["p_quote_request_id",this.b],y.N,y.z),"Pedido aceite.")},
$S:0}
C.cJ3.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:r=v.a
q=r.a
p=q.c
q=q.f
u=v.d
t=r.beN(u)
u=A.a([r.X_(u)],y.s)
s=v.f
if(s!=null)u.push(s)
s=v.r
if(s!=null)u.push(A.o(s)+" pessoas")
x=4
return A.d(E.a2A(v.b,q,p,t,null,v.c,new A.a3(u,new C.cJ0(),y.U).Z(0,", "),v.w,v.e),$async$$0)
case 4:x=e?2:3
break
case 2:x=5
return A.d(r.AX(),$async$$0)
case 5:case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
C.cJ0.prototype={
$1(d){return d.length!==0},
$S:6}
C.cJ4.prototype={
$0(){return this.a.B0("cancel_quote_request",A.U(["p_id",this.b],y.N,y.z),"Pedido cancelado.")},
$S:0}
C.cJ5.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=v.a
s=t.a
r=s.f
q=s.r
if(q==null)q="Evento"
s=s.w
if(s==null)s=t.X_(v.d)
u=v.e
if(u==null){t.a.toString
u=null}if(u==null)u=1
t.a.toString
x=4
return A.d(C.ddN(v.b,v.x,s,null,q,v.r==="proposal_sent",v.f,r,u,v.c,v.w),$async$$0)
case 4:x=e?2:3
break
case 2:x=5
return A.d(t.AX(),$async$$0)
case 5:case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1};(function installTearOffs(){var x=a._instance_0u
x(C.afs.prototype,"ga8f","VQ",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.P,[C.kR,C.k1,C.l7,C.iB,C.bH0,C.bs2])
x(A.ck,[C.d36,C.b71])
x(A.bs,[C.d37,C.bTk,C.bTl,C.cZh,C.ddO,C.c36,C.c37,C.c38,C.c31,C.ddJ,C.c2I,C.c2H,C.c2J,C.c2T,C.c2U,C.cJ0])
w(C.a3G,A.dH)
w(C.afs,A.dB)
x(A.bO,[C.bTj,C.bTm,C.bTn,C.bTo,C.bTp,C.bWQ,C.bWO,C.bWP,C.bWR,C.bWS,C.bWT,C.bWU,C.cZf,C.cZg,C.c2X,C.c2Y,C.c35,C.c34,C.c33,C.c39,C.c2Z,C.c3_,C.c32,C.c3a,C.c30,C.c2K,C.c2L,C.c2M,C.c2S,C.c2R,C.c2Q,C.c2P,C.c2V,C.c2O,C.c2W,C.c2N,C.cIY,C.cIZ,C.cJ_,C.cJ1,C.cJ2,C.cJ3,C.cJ4,C.cJ5])
x(A.K,[C.TT,C.QE,C.QD,C.abu])
x(A.a0,[C.aJV,C.aM3,C.aM2,C.aUf])
w(C.ath,A.F)
w(C.Ky,A.ff)})()
A.bt(b.typeUniverse,JSON.parse('{"a3G":{"K":[],"e":[],"h":[]},"afs":{"a0":["a3G"]},"TT":{"K":[],"e":[],"h":[]},"aJV":{"a0":["TT"]},"ath":{"F":[],"e":[],"h":[]},"QE":{"K":[],"e":[],"h":[]},"QD":{"K":[],"e":[],"h":[]},"aM3":{"a0":["QE"]},"aM2":{"a0":["QD"]},"abu":{"K":[],"e":[],"h":[]},"aUf":{"a0":["abu"]}}'))
var y=(function rtii(){var x=A.B
return{M:x("E<q<i8>>"),l:x("p<iB>"),g:x("p<a9>"),r:x("p<+(a9,c)>"),L:x("p<+(c,c)>"),s:x("p<c>"),I:x("p<je>"),p:x("p<e>"),R:x("p<l7>"),P:x("a2<c,@>"),f:x("a2<@,@>"),w:x("dx"),S:x("fu<@>"),o:x("+booked,bookingIds,pending,rows(V,q<c>,u,q<l7>)"),N:x("c"),_:x("a3<+(a9,c)>"),U:x("a3<c>"),q:x("dh"),y:x("C"),z:x("@"),O:x("q<@>?"),X:x("P?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.N7=new C.bs2()
D.l6=new C.Ky(0,"pending")
D.amH=new C.Ky(1,"urgent")
D.l7=new C.Ky(2,"done")
D.l8=new C.Ky(3,"doneLine")
D.eD=new C.Ky(4,"neutral")
D.bDo=x([],A.B("p<k1>"))
D.ND=new C.kR(!1,D.bDo)
D.ax8=new A.Z(4,3,4,8)
D.aGX=new A.b0(B.cA,14,B.a_,null,null,null)
D.aFD=new A.b5(57489,"HeroiconsSolid",null,!1)
D.aHI=new A.b0(D.aFD,16,B.P,null,null,null)
D.aHQ=new A.b0(B.hg,12,B.cg,null,null,null)
D.lJ=x([],y.l)
D.bDA=x([],y.R)
D.bDb=x([],y.r)
D.bVE=new A.S("Proposta recebida",D.l7)
D.bVJ=new A.S("Proposta enviada",D.eD)
D.bVY=new A.S("Aceite",D.l7)
D.bVZ=new A.S("Aceite",D.l8)
D.a93=new A.S("Cancelado",D.eD)
D.IZ=new A.S("Por responder",D.l6)
D.bWL=new A.S("Recusado",D.eD)
D.bZ7=new A.E_([null,B.ec,B.ee,B.ee,null])
D.bZ8=new A.E_([B.P,B.ec,B.ee,B.ee,null])
D.bZ9=new A.E_([null,B.f9,B.cg,B.a_,null])
D.cmE=new A.A("Ainda n\xe3o h\xe1 uma reserva aceite nesta conversa.",null,null,null,null,null,null,null,null,null)
D.abq=new A.bM(D.cmE,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.y,null)
D.cf1=new A.A("N\xe3o foi poss\xedvel concluir. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.abx=new A.bM(D.cf1,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.y,null)
D.cp1=new A.A("N\xe3o foi poss\xedvel enviar o anexo. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.aby=new A.bM(D.cp1,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.y,null)
D.c8T=new A.R(!0,B.a_,null,null,null,null,12,B.bd,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ci7=new A.A("O dia e o local v\xeam do evento: mudam-se nas Defini\xe7\xf5es do evento.",null,B.c1,null,null,null,null,null,null,null)
D.clp=new A.A("Cancelar pedido",null,null,null,null,null,null,null,null,null)
D.cmy=new A.A("Cancelar o pedido?",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["G+Ze4UxtcS4qd7MbogSbYIJpheA="]=a.current})($__dart_deferred_initializers__);