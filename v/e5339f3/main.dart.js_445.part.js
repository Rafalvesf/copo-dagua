((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,K,L,M,I,N,H,E,F,O,G,C={kp:function kp(d,e){this.a=d
this.b=e},
Qp(d){var x=0,w=A.n(y.T),v,u,t,s,r,q,p,o,n
var $async$Qp=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=3
return A.d(A.alZ(null,d),$async$Qp)
case 3:u=$.P().b
u===$&&A.b()
x=4
return A.d(u.R("bookings").al(0,"status, total_amount, deposit_amount, payments(type, status)").V("proposal_id",d).cK(0,"created_at",!1).hh(1).c8(),$async$Qp)
case 4:t=f
if(t==null){v=null
x=1
break}u=J.a6(t)
s=A.w(u.h(t,"status"))
if(s==null)s=""
if(B.f.b1(s,"cancelled")||s==="expired"){v="cancelled"
x=1
break}r=y.O.a(u.h(t,"payments"))
q=new C.cJV(r==null?B.ah:r)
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
return A.m($async$Qp,w)},
cJV:function cJV(d){this.a=d},
cJW:function cJW(d,e){this.a=d
this.b=e},
b0p(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){return new C.jE(l,j,k,s,r,o,q,p,n,m,i,g,h,f,e,d)},
jE:function jE(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){var _=this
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
d3h(d,e,f,g,h){return new C.a0S(d,f,h,g,e,null)},
d_b(d){return B.cs[A.ej(d)-1]+" "+A.aw(d)+" "+B.be[A.ap(d)-1]},
a0S:function a0S(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.a=i},
ac5:function ac5(){var _=this
_.z=_.y=_.x=_.w=null
_.d=$
_.c=_.a=null},
bKG:function bKG(d,e,f){this.a=d
this.b=e
this.c=f},
bKH:function bKH(d){this.a=d},
bKI:function bKI(){},
bKJ:function bKJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bKK:function bKK(d,e){this.a=d
this.b=e},
bKL:function bKL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bKM:function bKM(d){this.a=d},
ddV(d,e){var x
if(e==null)return""
if(d==="date"){x=A.cV(e)
if(x!=null)return B.cs[A.ej(x)-1]+" "+A.aw(x)+" "+B.be[A.ap(x)-1]}if(d==="people")return e+" pessoas"
return e},
Rx:function Rx(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aEy:function aEy(){var _=this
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
deg(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.a5(22),k=y.p,j=A.a([],k)
for(x=J.a6(d),w=0;w<x.gA(d);++w){v=w===x.gA(d)-1?m:B.fV
u=new A.b8(12,12)
u=A.y(m,D.aDv,B.r,m,m,new A.R(B.cr,m,m,new A.cI(u,u,u,u),m,m,B.z),m,44,m,m,m,m,44)
t=A.a([A.h(x.h(d,w).a,m,m,m,m,B.a5,m,m)],k)
if(x.h(d,w).b.length!==0)t.push(A.h(x.h(d,w).b,m,m,m,m,B.L,m,m))
t=A.x(t,B.G,B.h,B.l)
s=x.h(d,w)
r=new A.b8(999,999)
if(x.h(d,w).f==null)q=m
else{q=x.h(d,w).f
q.toString
p=new A.ba(q,1.5,B.ae,-1)
q=new A.dA(p,p,p,p)}o=x.h(d,w)
n=x.h(d,w)
j.push(A.d4(B.bz,A.y(m,A.L(A.a([u,B.aj,new A.bI(1,B.at,t,m),B.ab,A.y(m,A.h(o.c,m,m,m,m,new A.O(!0,n.e,m,m,m,m,12,B.F,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m),B.r,m,m,new A.R(s.d,m,q,new A.cI(r,r,r,r),m,m,B.z),m,m,m,B.i9,m,m,m),B.bf,B.ii],k),B.u,B.h,B.l,0,m),B.r,m,B.jB,new A.R(m,m,v,m,m,m,B.z),m,m,m,B.ek,m,m,m),B.a1,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new C.cFo(e,d,w),m,m,m,m,m,m,!1,B.aZ))}return A.y(m,A.x(j,B.u,B.h,B.l),B.r,m,m,new A.R(B.an,m,m,l,m,m,B.z),m,m,m,B.cN,m,m,m)},
dHJ(d,e,f){var x,w=null,v="Cancelado",u=B.f.cF(d,", "),t=u<0,s=t?d:B.f.ab(d,0,u),r=t?"":B.f.bC(d,u+2)
if(e!=null){t=A.w(J.i(e,"status"))
switch(t==null?"":t){case"confirmed":t=new C.kF(s,r,"Reservado",B.d4,B.d5,w,"")
break
case"completed":t=new C.kF(s,r,"Conclu\xeddo",B.e5,B.cr,w,"")
break
case"awaiting_deposit":t=new C.kF(s,r,"Aceite",B.t,B.x,B.dG,"")
break
default:t=new C.kF(s,r,v,B.e5,B.cr,w,"")
break}return t}t=f==null
x=A.w(t?w:J.i(f,"status"))
if(x==null)x=""
if((t?w:J.i(f,"cancelled_at"))!=null)return new C.kF(s,r,v,B.e5,B.cr,w,"")
A:{if("proposal_sent"===x){t=new C.kF(s,r,"Proposta",B.t,B.x,B.dG,"")
break A}if("pending"===x||"viewed"===x){t=new C.kF(s,r,"Pedido",B.t,B.x,B.dG,"")
break A}if("accepted"===x){t=new C.kF(s,r,"Aceite",B.d4,B.d5,w,"")
break A}t=new C.kF(s,r,"Sem resposta",B.e5,B.cr,w,"")
break A}return t},
alh(d,e,f){return C.dHK(d,e,f)},
dHK(a4,a5,a6){var x=0,w=A.n(y.o),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$alh=A.j(function(a7,a8){if(a7===1){t.push(a8)
x=u}for(;;)switch(x){case 0:if(a6.length===0){v=new A.ahc([0,B.a8,0,D.bzh])
x=1
break}s=B.ah
r=B.ah
u=4
q=$.P().b
q===$&&A.b()
x=7
return A.d(q.R("bookings").al(0,"id, wedding_id, status, total_amount").V("partner_id",a5).dE("wedding_id",a6),$async$alh)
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
return A.d(q.R("quote_requests").al(0,"id, wedding_id, status, cancelled_at, created_at").V("partner_id",a5).dE("wedding_id",a6).cK(0,"created_at",!1),$async$alh)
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
for(m=J.bi(s,o),l=A.u(m),m=new A.ah(m,m.gA(m),l.i("ah<U.E>")),l=l.i("U.E");m.q();){k=m.d
if(k==null)k=l.a(k)
j=J.a6(k)
i=A.a_(j.h(k,"wedding_id"))
h=A.w(j.h(k,"status"))
if(h==null)h=""
if(!n.av(0,i)||h==="confirmed"||h==="completed")n.j(0,i,k)}g=A.E(q,o)
for(o=J.bi(r,o),m=A.u(o),o=new A.ah(o,o.gA(o),m.i("ah<U.E>")),m=m.i("U.E");o.q();){l=o.d
if(l==null)l=m.a(l)
g.bL(0,A.a_(J.i(l,"wedding_id")),new C.cFp(l))}o=n.$ti
q=A.eL(new A.bB(n,o.i("bB<1>")),q)
m=g.$ti
q.n(0,new A.bB(g,m.i("bB<1>")))
f=A.V(q,A.u(q).c)
q=A.a([],y.R)
for(l=f.length,e=0;e<f.length;f.length===l||(0,A.I)(f),++e){i=f[e]
k=a4.h(0,i)
if(k==null)k="Evento"
k=C.dHJ(k,n.h(0,i),g.h(0,i))
q.push(new C.kF(k.a,k.b,k.c,k.d,k.e,k.f,i))}for(o=o.i("c5<2>"),l=new A.c5(n,n.r,n.e,o),k=y.s,d=0;l.q();){j=l.d
a0=J.a6(j)
if(B.e.u(A.a(["confirmed","completed","awaiting_deposit"],k),a0.h(j,"status"))){j=A.aF(a0.h(j,"total_amount"))
d+=j==null?0:j}}m=m.i("cr<2>")
a1=new A.a7(new A.cr(g,m),new C.cFq(),m.i("a7<A.E>")).gA(0)
k=A.a([],k)
for(o=new A.c5(n,n.r,n.e,o);o.q();)k.push(A.a_(J.i(o.d,"id")))
v=new A.ahc([d,k,a1,q])
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$alh,w)},
kF:function kF(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cFo:function cFo(d,e,f){this.a=d
this.b=e
this.c=f},
cFp:function cFp(d){this.a=d},
cFq:function cFq(){},
dGb(d){var x,w,v=new A.aa(Date.now(),0,!1),u=B.j.aL(A.bq(A.az(v),A.ap(v),A.aw(v),0,0).cd(A.bq(A.az(d),A.ap(d),A.aw(d),0,0)).a,864e8)
if(u===0)return"Hoje"
if(u===1)return"Ontem"
x=B.be[A.ap(d)-1]
w=A.az(d)===A.az(v)?"":" "+A.az(d)
return""+A.aw(d)+" "+x+w},
dfI(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=y.p,k=A.a([],l)
for(x=g!=null,w=0;w<f.length;++w){v=f[w]
u=v.r
t=u.dH()
s=w===0
r=s?m:f[w-1].r.dH()
if(r==null||A.az(r)!==A.az(t)||A.ap(r)!==A.ap(t)||A.aw(r)!==A.aw(t)){s=s?0:8
q=new A.b8(999,999)
k.push(new A.Q(new A.a1(0,s,0,12),new A.eP(B.H,m,m,A.y(m,A.h(C.dGb(t),m,m,m,m,B.ze,m,m),B.r,m,m,new A.R(B.e5,m,m,new A.cI(q,q,q,q),m,m,B.z),m,m,m,N.Nj,m,m,m),m),m))}p=e.$1(v)
s=p?B.dT:B.bl
k.push(new A.dc(s,m,m,d.$2(v,p),m))
o=!1
if(p){if(x){s=g.a
q=u.a
if(s>=q)u=s===q&&g.b<u.b
else u=!0
u=!u}else u=o
o=u}u=p?B.dT:B.bl
s=B.f.aO(B.j.k(A.hZ(t)),2,"0")
q=B.f.aO(B.j.k(A.hN(t)),2,"0")
s=A.a([A.h(s+":"+q,m,m,m,m,D.c25,m,m)],l)
if(p){q=o?"Vista":"Enviada"
n=o?D.aDK:D.aDI
B.e.n(s,A.a([B.dM,new A.k7(new A.oH(m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,q,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.a4,m,m,m,m),!1,!1,m,!1,!1,n,m)],l))}k.push(new A.Q(D.au5,new A.dc(u,m,m,A.L(s,B.u,B.h,B.J,0,m),m),m))}return k},
m6(d,e,f,g,h,i,j,k,l,m,n,o,p){return new C.aov(g,o,n,k,e,d,f,h,l,j,m,p,null)},
il:function il(d,e,f){this.a=d
this.b=e
this.c=f},
aov:function aov(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
b0q:function b0q(){},
IG:function IG(d,e){this.a=d
this.b=e},
cTe(d,e,f,g,h,i,j,k,l,m,n){var x=0,w=A.n(y.y),v
var $async$cTe=A.j(function(o,p){if(o===1)return A.k(p,w)
for(;;)switch(x){case 0:x=3
return A.d(A.bP(null,new C.cTf(m,k,h,f,l,g,j,i,n,e),!1,d,!0,!0,null,y.y),$async$cTe)
case 3:v=p===!0
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cTe,w)},
cT8(d,e,f,g,h,i,j,k,l){var x=0,w=A.n(y.y),v
var $async$cT8=A.j(function(m,n){if(m===1)return A.k(n,w)
for(;;)switch(x){case 0:x=3
return A.d(A.bP(null,new C.cT9(e,j,k,g,l,h,i,f),!1,d,!0,!0,null,y.y),$async$cT8)
case 3:v=n===!0
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cT8,w)},
cTf:function cTf(d,e,f,g,h,i,j,k,l,m){var _=this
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
OE:function OE(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
aGG:function aGG(){var _=this
_.r=_.f=_.e=_.d=$
_.w=!1
_.c=_.a=null},
bVC:function bVC(d){this.a=d},
bVD:function bVD(d){this.a=d},
bVM:function bVM(d){this.a=d},
bVL:function bVL(d,e){this.a=d
this.b=e},
bVN:function bVN(d){this.a=d},
bVK:function bVK(d,e){this.a=d
this.b=e},
bVO:function bVO(d){this.a=d},
bVJ:function bVJ(d,e){this.a=d
this.b=e},
bVP:function bVP(d,e){this.a=d
this.b=e},
bVH:function bVH(d){this.a=d},
bVE:function bVE(d){this.a=d},
bVF:function bVF(d){this.a=d},
bVI:function bVI(d){this.a=d},
bVQ:function bVQ(d){this.a=d},
bVG:function bVG(d){this.a=d},
cT9:function cT9(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
OC:function OC(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aGF:function aGF(d){var _=this
_.d=d
_.w=_.r=_.f=_.e=$
_.x=!1
_.c=_.a=null},
bV8:function bV8(d,e,f){this.a=d
this.b=e
this.c=f},
bV7:function bV7(d,e){this.a=d
this.b=e},
bV9:function bV9(d){this.a=d},
bVa:function bVa(d,e){this.a=d
this.b=e},
bVb:function bVb(d){this.a=d},
bVc:function bVc(d){this.a=d},
bVi:function bVi(d,e){this.a=d
this.b=e},
bVh:function bVh(d,e){this.a=d
this.b=e},
bVj:function bVj(d){this.a=d},
bVg:function bVg(d,e){this.a=d
this.b=e},
bVk:function bVk(d){this.a=d},
bVf:function bVf(){},
bVl:function bVl(d){this.a=d},
bVe:function bVe(d){this.a=d},
bVm:function bVm(d,e){this.a=d
this.b=e},
bVd:function bVd(d,e){this.a=d
this.b=e},
bz6:function bz6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d99(d,e,f,g,h,i,j){return new C.a8i(d,i,j,h,g,f,e,null)},
a8i:function a8i(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.y=j
_.a=k},
aOo:function aOo(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
ct9:function ct9(d,e){this.a=d
this.b=e},
cta:function cta(d){this.a=d},
ctb:function ctb(d){this.a=d},
ctd:function ctd(d,e){this.a=d
this.b=e},
cte:function cte(d,e){this.a=d
this.b=e},
ctf:function ctf(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
ctc:function ctc(){},
ctg:function ctg(d,e){this.a=d
this.b=e},
cth:function cth(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
bk3:function bk3(){}},D,P
J=c[1]
A=c[0]
B=c[2]
K=c[230]
L=c[214]
M=c[351]
I=c[319]
N=c[375]
H=c[209]
E=c[122]
F=c[357]
O=c[123]
G=c[231]
C=a.updateHolder(c[82],C)
D=c[227]
P=c[403]
C.kp.prototype={
ax2(d,e){var x=d==null?this.a:d
return new C.kp(x,e==null?this.b:e)},
il(d){return this.ax2(d,null)},
t6(d){return this.ax2(null,d)}}
C.jE.prototype={}
C.a0S.prototype={
P(){return new C.ac5()}}
C.ac5.prototype={
ae(){this.ar()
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
return A.d(q.b.R("payments").al(0,"id, amount, due_at, status").V("booking_id",t.a.d).Bp("type","deposit").cK(0,"created_at",!1).hh(1).c8(),$async$z7)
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
case 22:case 8:if(t.c!=null)t.p(new C.bKG(r,t,s))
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
T8(){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$T8=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m=null
u=4
x=7
return A.d(s.gS().a0(0,$.iA().gdO(),y.M),$async$T8)
case 7:r=e
m=A.f9(J.dP(r,new C.bKH(s)))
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
return A.m($async$T8,w)},
t(b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8="Ver reserva",a9="estrelas",b0="Pagamento",b1="Resto da reserva",b2="Cancelaste",b3=a6.w
if(b3==null)return B.l0
x=J.a6(b3)
w=x.h(b3,"event_date")
v=A.cV(A.p(w==null?"":w))
w=a6.z
u=A.xj(A.w(w==null?a7:J.i(w,"event_type"))).c
w=a6.z
w=A.w(w==null?a7:J.i(w,"ceremony_time"))
t=w==null?a7:B.f.B(w)
w=a6.z
w=A.w(w==null?a7:J.i(w,"venue"))
s=w==null?a7:B.f.B(w)
if(s==null)s=""
w=a6.z
w=A.w(w==null?a7:J.i(w,"location"))
r=w==null?a7:B.f.B(w)
if(r==null)r=""
q=new A.a7(A.a([s,r],y.s),new C.bKI(),y.U).a2(0,", ")
w=A.aF(x.h(b3,"people"))
p=w==null?a7:B.k.F(w)
o=A.aF(x.h(b3,"total_amount"))
if(o==null)o=0
w=a6.x
n=A.aF(w==null?a7:J.i(w,"amount"))
if(n==null)n=0
w=a6.x
w=w==null?a7:J.i(w,"due_at")
w=A.cV(A.p(w==null?"":w))
m=w==null?a7:w.dH()
w=a6.x
l=J.o(w==null?a7:J.i(w,"status"),"paid")
k=a6.a.r
w=v==null
if(w)j=""
else{i=C.d_b(v)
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
if(!g)e.push(new C.il("Como chegar",new C.bKJ(b4,s,u,r),!1))
if(!a6.a.f)e.push(new C.il(a8,a6.ga4T(),!0))
return C.m6(e,a7,i,"Amanh\xe3",B.eC,a7,w,a7,G.ij,x,f,h,D.ei)
case"review":x=a6.y
x=A.aF(x==null?a7:J.i(x,"rating"))
d=x==null?a7:B.k.F(x)
if(a6.a.f){x=d==null
if(x)i="\xc0 espera da avalia\xe7\xe3o"
else{i=d===1?"estrela":a9
i="Recebeste "+A.p(d)+" "+i}x=x?D.ei:D.ku
w=w?u:u+", "+C.d_b(v)
h=a6.a.w
g=a6.y
g=A.w(g==null?a7:J.i(g,"comment"))
if((g==null?a7:B.f.B(g).length!==0)===!0){g=a6.y
g.toString
g="\xab"+B.f.B(A.a_(J.i(g,"comment")))+"\xbb"}else g=a7
return C.m6(D.kK,a7,h,"Avalia\xe7\xe3o",B.eW,a7,g,a7,G.ij,i,w,k,x)}a0=w?a7:v.e8(2592e9)
x=d==null
i=!x
if(i){h=d===1?"estrela":a9
h="Avaliaste com "+A.p(d)+" "+h}else h=a0==null?"Por avaliar":"Avalia at\xe9 "+A.aw(a0)+" "+B.be[A.ap(a0)-1]
i=i?D.ku:D.kt
w=w?u:u+", "+C.d_b(v)
g=a6.a.w
f=x?"A tua avalia\xe7\xe3o ajuda outros organizadores.":a7
return C.m6(x?A.a([new C.il("Avaliar",a6.ga4T(),!0)],y.l):D.kK,a7,g,"Como correu?",B.eW,a7,f,a7,G.ij,h,w,k,i)
case"final_due":a1=new A.aa(Date.now(),0,!1)
x=m==null
a2=x?a7:B.j.aL(A.bq(A.az(m),A.ap(m),A.aw(m),0,0).cd(A.bq(A.az(a1),A.ap(a1),A.aw(a1),0,0)).a,864e8)
a3=x?"":", at\xe9 "+A.aw(m)+" "+B.be[A.ap(m)-1]
x=a6.a
if(x.f){w=l?"Resto recebido":"Resto por receber"
i=l?D.kv:D.ei
x=x.w
h=l?"Recebido":"A receber"
h=A.a([new A.Y(h,A.aL(n,!1))],y.L)
g=l?a7:"Avisamos o organizador 6 dias antes e nos \xfaltimos 3."
return C.m6(D.kK,a7,x,b0,B.kH,a7,g,a7,h,w,k+a3,b1,i)}if(l)w="Pago"
else if(a2==null)w="Por pagar"
else if(a2<=0)w="Termina hoje"
else{w=a2===1?"dia":"dias"
w="Faltam "+A.p(a2)+" "+w}if(l)i=D.kv
else i=(a2==null?99:a2)<=3?D.ajw:D.kt
x=x.w
h=l?"Pago":"A pagar"
h=A.a([new A.Y(h,A.aL(n,!1))],y.L)
g=l?a7:"Sem o pagamento, a reserva \xe9 cancelada."
f=l||a6.x==null?D.kK:A.a([new C.il("Pagar mais tarde",new C.bKK(b4,m),!1),new C.il("Pagar",new C.bKL(a6,b4,k,n),!0)],y.l)
return C.m6(f,a7,x,b0,B.kH,a7,g,a7,h,w,k+a3,b1,i)
case"menus":x=i.f
w=x?"Prontos":"Enviado ao parceiro"
h=p==null?"Menus escolhidos":"Menus de "+A.p(p)+" pessoas"
g=j.length===0?u:u+", "+j
i=i.w
f=x?"Ver tudo":a8
return C.m6(A.a([new C.il(f,x?new C.bKM(b4):a6.ga4T(),!1)],y.l),a7,i,"Menus e alergias",B.ql,a7,a7,a7,G.ij,w,g,h,D.ku)
default:a4=J.o(x.h(b3,"status"),"cancelled_by_partner")
x=x.h(b3,"cancelled_at")
x=A.cV(A.p(x==null?"":x))
a5=x==null?a7:x.dH()
x=a6.a
i=x.f
if(i)h=a4?b2:"Cancelada pelo organizador"
else h=a4?"Cancelada pelo parceiro":b2
if(i)w=w?a7:"O dia "+A.aw(v)+" "+B.be[A.ap(v)-1]+" ficou livre"
else w=a5==null?a7:"Cancelada a "+A.aw(a5)+" "+B.be[A.ap(a5)-1]
x=x.w
i=A.a([],y.L)
if(o>0&&!a6.a.f)i.push(new A.Y("Total da reserva",A.aL(o,!1)))
return C.m6(D.kK,a7,x,"Reserva cancelada",K.kI,a7,a7,a7,i,h,w,k+", "+u,D.ei)}}}
C.Rx.prototype={
P(){return new C.aEy()}}
C.aEy.prototype={
ae(){this.ar()
this.z9()},
z9(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p
var $async$z9=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r=$.P().b
r===$&&A.b()
x=6
return A.d(r.R("booking_change_requests").al(0,"kind, from_value, to_value, message, status, booking_id, quote_request_id, new_price").V("id",t.a.c).c8(),$async$z9)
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
return A.m($async$z9,w)},
z0(d,e,f){return this.aRm(d,e,f)},
aRm(d,e,f){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$z0=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.p(new C.bOp(r))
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
if(q!=null)q.O(y.q).f.a4(D.a8Q)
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
return A.m($async$z0,w)},
rt(d){return this.aYe(d)},
aYe(a7){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$rt=A.j(function(a8,a9){if(a8===1){t.push(a9)
x=u}for(;;)switch(x){case 0:a3=J.a6(a7)
a4=A.w(a3.h(a7,"kind"))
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
q=A.w(a3.h(a7,"quote_request_id"))
p=A.w(a3.h(a7,"booking_id"))
x=q!=null?9:11
break
case 9:j=$.P().b
j===$&&A.b()
x=12
return A.d(j.R("proposals").al(0,"price").V("quote_request_id",q).V("status","sent").cK(0,"created_at",!1).hh(1).c8(),$async$rt)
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
return A.d(j.R("bookings").al(0,"total_amount").V("id",p).c8(),$async$rt)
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
return A.d(C.cT8(j,d,r,i,a1,a3,a0,e,h),$async$rt)
case 18:x=a9?16:17
break
case 16:x=19
return A.d(s.z9(),$async$rt)
case 19:case 17:x=1
break
case 4:m=A.w(a3.h(a7,"booking_id"))
if(m==null){x=1
break}l=0
u=21
j=$.P().b
j===$&&A.b()
x=24
return A.d(j.R("bookings").al(0,"people").V("id",m).c8(),$async$rt)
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
e=A.e3(A.p(e==null?"":e),null)
if(e==null)e=l
d=s.a.c
a0=a3.h(a7,"to_value")
x=27
return A.d(E.a_O(j,m,e,new C.bz6(d,a4,A.p(a0==null?"":a0),A.w(a3.h(a7,"message"))),"A outra parte","Pedido de altera\xe7\xe3o"),$async$rt)
case 27:x=a9?25:26
break
case 25:x=28
return A.d(s.z9(),$async$rt)
case 28:case 26:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$rt,w)},
t(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1="to_value",a2="from_value",a3="Outro dia",a4="new_price",a5=d.d
if(a5==null)return B.l0
x=J.a6(a5)
w=A.w(x.h(a5,"kind"))
if(w==null)w="other"
v=A.w(x.h(a5,"status"))
if(v==null)v="open"
u=C.ddV(w,A.w(x.h(a5,a1)))
t=C.ddV(w,A.w(x.h(a5,a2)))
switch(v){case"accepted":s=D.bQM
break
case"declined":s=D.bRn
break
case"cancelled":s=D.a6w
break
default:s=d.a.d
r=s?"Enviado, \xe0 espera":"Por responder"
r=new A.Y(r,s?D.ei:D.kt)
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
r=A.w(x.h(a5,"message"))
j=r==null?a0:B.f.B(r)
switch(w){case"date":r=a3
break
case"scope":r="O que inclui"
break
case"other":r="Outra coisa"
break
default:r=a0
break}l=w==="date"
i=l?H.ha:M.vu
h=d.a
g=h.r
f=l?a3:"Pedido de altera\xe7\xe3o"
if(l)r=h.d?"O dia pedido j\xe1 est\xe1 ocupado":a0
else r=r!=null?r:a0
h=h.e
l=A.a([],y.L)
if(x.h(a5,a4)!=null)l.push(new A.Y("Novo total",A.aL(A.ds(x.h(a5,a4)),!1)))
x=j==null||j.length===0?a0:"\xab"+j+"\xbb"
if(v!=="open"||d.e)e=D.kK
else{e=y.l
e=d.a.d?A.a([new C.il("Cancelar",new C.bOs(d,o),!1),new C.il("Editar",new C.bOt(d,a5),!1)],e):A.a([new C.il("Recusar",new C.bOu(d,o),!1),new C.il("Aceitar",new C.bOv(d,o),!0)],e)}return C.m6(e,a0,g,f,i,h,x,a0,l,s.a,r,k,q)}}
C.kF.prototype={}
C.il.prototype={}
C.aov.prototype={
t(a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null
switch(a7.ax.a){case 0:x=new A.Cg([B.dG,B.t,B.x,B.dG,A.aV(B.dG,1.5)])
break
case 1:x=new A.Cg([B.bW,B.t,B.x,B.bW,A.aV(B.bW,1.5)])
break
case 2:x=D.bTm
break
case 3:x=D.bTn
break
case 4:x=D.bTo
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
n=new C.b0q()
x=B.k.ah(A.aS(a9,a8,y.w).w.a.a*0.78,260,320)
m=A.a5(22)
l=w==null?a8:A.aV(w,1.5)
k=y.p
j=A.a([A.L(A.a([A.y(B.H,A.aY(a7.y,B.cr,a8,a8,16),B.r,a8,a8,B.pr,a8,28,a8,a8,a8,a8,28),B.ab,A.a3(A.h(a7.c.toUpperCase(),a8,a8,a8,a8,B.aG,a8,a8),1)],k),B.u,B.h,B.l,0,a8)],k)
i=A.a5(999)
B.e.n(j,A.a([B.ac,new A.dc(B.bl,a8,a8,A.y(a8,A.L(A.a([A.y(a8,a8,B.r,a8,a8,new A.R(t,a8,a8,a8,a8,a8,B.aq),a8,7,a8,a8,a8,a8,7),B.bf,A.h(a7.at,a8,a8,a8,a8,A.aH(a8,a8,u,a8,a8,a8,a8,a8,a8,a8,a8,12,a8,a8,B.F,a8,a8,!0,a8,a8,a8,a8,a8,a8,a8,a8),a8,a8)],k),B.u,B.h,B.J,0,a8),B.r,a8,a8,new A.R(v,a8,s,i,a8,a8,B.z),a8,a8,a8,B.i9,a8,a8,a8),a8)],k))
j.push(B.ac)
j.push(A.h(a7.d,2,B.Y,a8,a8,B.a5,a8,a8))
i=a7.e
if(i!=null&&i.length!==0)j.push(new A.Q(B.nv,A.h(i,a8,a8,a8,a8,B.L,a8,a8),a8))
i=a7.x
if(i!=null&&i.length!==0){h=A.a5(999)
j.push(new A.Q(B.jM,new A.dc(B.bl,a8,a8,A.y(a8,A.L(A.a([D.aEn,B.bf,new A.d6(1,B.b4,A.h(i,1,B.Y,a8,a8,B.ze,a8,a8),a8)],k),B.u,B.h,B.J,0,a8),B.r,a8,a8,new A.R(B.an,a8,a8,h,a8,a8,B.z),a8,a8,a8,B.i9,a8,a8,a8),a8),a8))}j.push(B.ac)
for(i=a7.z,h=i.length,g=0;g<i.length;i.length===h||(0,A.I)(i),++g){f=i[g]
j.push(n.$2(f.a,f.b))}i=a7.f
if(i!=null)j.push(n.$2("Total",A.aL(i,!1)))
i=a7.r
if(i!=null)j.push(n.$2("Sinal para confirmar",A.aL(i,!1)))
i=a7.Q
if(i!=null)B.e.n(j,A.a([B.ar,A.h(i,a8,a8,a8,a8,B.t3,a8,a8)],k))
i=a7.w
if(i.length!==0){h=A.a([],k)
for(e=0;e<i.length;++e){d=A.a([],k)
if(e>0)d.push(B.ab)
a0=i[e]
a1=a0.b
a2=a0.c
a3=a2&&a1!=null?B.x:B.t
a4=new A.b8(999,999)
if(a2&&a1!=null)a5=a8
else{a6=new A.ba(a1==null?B.bc:B.x,1.5,B.ae,-1)
a5=new A.dA(a6,a6,a6,a6)}if(a1==null)a2=B.X
else a2=a2?B.t:B.x
d.push(new A.bI(1,B.at,new A.ic(A.y(B.H,A.h(a0.a,1,B.Y,a8,a8,new A.O(!0,a2,a8,a8,a8,a8,13,B.F,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8),a8,a8),B.r,a8,a8,new A.R(a3,a8,a5,new A.cI(a4,a4,a4,a4),a8,a8,B.z),a8,36,a8,B.lE,a8,a8,a8),a1,a8,a8),a8))
B.e.n(h,d)}B.e.n(j,A.a([B.S,A.L(h,B.u,B.h,B.l,0,a8)],k))}return A.aG(A.y(a8,A.x(j,B.E,B.h,B.l),B.r,a8,a8,new A.R(B.t,a8,l,m,a8,a8,B.z),a8,a8,a8,B.bv,a8,a8,a8),a8,x)}}
C.IG.prototype={
I(){return"ChatCardTone."+this.b}}
C.OE.prototype={
P(){return new C.aGG()}}
C.aGG.prototype={
gCU(){var x=this.d
if(x===$){x=this.a.r
x=this.d=x<1?1:x}return x},
gzg(){var x,w=this.e
if(w===$){x=this.a.x
if(x==null)x=""
w=this.e=new A.aI(new A.bG(x,B.aF,B.ay),$.ab())}return w},
gQV(d){var x,w=this.f
if(w===$){x=this.a.z
if(x==null)x=""
w=this.f=new A.aI(new A.bG(x,B.aF,B.ay),$.ab())}return w},
gQU(){var x,w=this.r
if(w===$){x=this.a.Q
if(x==null)x=""
w=this.r=new A.aI(new A.bG(x,B.aF,B.ay),$.ab())}return w},
m(){var x=this,w=x.gzg(),v=w.a_$=$.ab()
w.X$=0
w=x.gQV(0)
w.a_$=v
w.X$=0
w=x.gQU()
w.a_$=v
w.X$=0
x.a7()},
kQ(d,e){return this.bgu(d,e)},
bgu(d,e){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p
var $async$kQ=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(s.w){x=1
break}s.p(new C.bVC(s))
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
break}s.p(new C.bVD(s))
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
if(v.y)w.push(new E.Oe("J\xe1 tem uma proposta","Ao guardar, "+v.d+" \xe9 avisado e pode enviar uma proposta nova. A atual deixa de valer.",q))
v=A.a5(22)
u=A.a([A.h(r.a.e,q,q,q,q,B.a5,q,q)],x)
t=r.a.f
if(t.length!==0)u.push(A.h(t,q,q,q,q,B.L,q,q))
v=A.y(q,new A.dZ(B.cK,A.L(A.a([A.a3(A.x(u,B.G,B.h,B.J),1),A.y(q,I.vB,B.r,q,q,B.tV,q,24,q,q,q,q,24)],x),B.u,B.h,B.l,0,q),q),B.r,q,q,new A.R(B.an,q,q,v,q,q,B.z),q,q,q,B.cN,q,q,q)
w.push(A.x(A.a([A.h("PARA QUE EVENTO",q,q,q,q,B.aG,q,q),B.M,v],x),B.E,B.h,B.l))
v=r.gCU()
w.push(A.x(A.a([A.h("PESSOAS",q,q,q,q,B.aG,q,q),B.M,new E.ZO("",v,"",new C.bVM(r),q)],x),B.E,B.h,B.l))
v=$.d28()
u=r.gQV(0).a.a
if(u.length===0)u=q
t=A.a(["Sem fim"],y.s)
B.e.n(t,v)
s=r.gQU().a.a
if(s.length===0)s="Sem fim"
w.push(new A.pX(A.a([new A.jy("COME\xc7A \xc0S",v,u,new C.bVN(r),"14:00"),new A.jy("ACABA \xc0S",t,s,new C.bVO(r),q)],y.I),q))
s=r.gzg()
w.push(A.x(A.a([A.h("O QUE PROCURAS",q,q,q,q,B.aG,q,q),B.M,new E.ug(s,"O que procuras",4,q,q)],x),B.E,B.h,B.l))
w.push(D.cau)
x=r.w
v=x?q:new C.bVP(r,d)
return E.aVk(d,w,new E.H4("Cancelar pedido",v,"Guardar",x?q:new C.bVQ(r),1,q),new E.Hi("Editar pedido","Pedido de or\xe7amento, "+p,q))}}
C.OC.prototype={
P(){return new C.aGF(D.byS)}}
C.aGF.prototype={
aW0(d){return B.cs[A.ej(d)-1]+" "+A.aw(d)+" "+B.be[A.ap(d)-1]},
aqW(d,e){return A.az(d)===A.az(e)&&A.ap(d)===A.ap(e)&&A.aw(d)===A.aw(e)},
ga25(){var x=this.e
return x===$?this.e=this.a.r:x},
gTh(){var x=this.f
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
ae(){this.ar()
this.SF()},
SF(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$SF=A.j(function(d,e){if(d===1){u.push(e)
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
return A.d(o.V("partner_id",n==null?"":n).dE("status",["awaiting_deposit","confirmed"]),$async$SF)
case 6:r=e
for(o=J.an(r);o.q();){q=o.gD(o)
n=J.i(q,"event_date")
p=A.cV(A.p(n==null?"":n))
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
k=A.V(new A.a7(A.a([new A.Y(A.bq(A.az(l),A.ap(l),A.aw(l)-1,0,0),"Dia antes"),new A.Y(A.bq(A.az(l),A.ap(l),A.aw(l)+1,0,0),"Dia a seguir"),new A.Y(A.bq(A.az(l),A.ap(l),A.aw(l)+7,0,0),"Uma semana depois"),new A.Y(A.bq(A.az(l),A.ap(l),A.aw(l)+14,0,0),"Duas semanas depois")],y.r),new C.bV8(t,new A.aa(o,0,!1),j),n),n.i("A.E"))
if(!B.e.c9(k,new C.bV9(t)))B.e.er(k,0,new A.Y(t.a.r,"O dia que propuseste"))
if(t.c!=null)t.p(new C.bVa(t,k))
return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$SF,w)},
m(){var x=this.gnO(),w=$.ab()
x.a_$=w
x.X$=0
x=this.gzg()
x.a_$=w
x.X$=0
this.a7()},
kQ(d,e){return this.bgt(d,e)},
bgt(d,e){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p
var $async$kQ=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(s.x){x=1
break}s.p(new C.bVb(s))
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
break}s.p(new C.bVc(s))
s.c.O(y.q).f.a4(A.c7(null,null,null,null,null,B.y,null,A.h("N\xe3o foi poss\xedvel guardar. Tenta novamente.",null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$kQ,w)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gnO(),f=B.f.B(g.a.a)
f=A.aZ(f," ","")
x=A.f4(A.aZ(f,",","."))
w=B.e.gJ(i.a.d.split(" "))
f=i.a
v=f.e
u=A.a5(22)
t=y.p
u=A.y(h,A.L(A.a([A.a3(A.x(A.a([F.aaY,B.aS,A.h(i.aW0(f.f),h,h,h,h,B.a5,h,h)],t),B.G,B.h,B.l),1),A.y(h,F.aaZ,B.r,h,h,new A.R(B.e5,h,h,A.a5(999),h,h,B.z),h,h,h,B.dI,h,h,h)],t),B.u,B.h,B.l,0,h),B.r,h,h,new A.R(B.an,h,h,u,h,h,B.z),h,h,h,B.ia,h,h,h)
f=A.a5(22)
s=A.a([],t)
for(r=0;q=i.d,p=q.length,r<p;++r){p=r===p-1?h:B.fV
q=q[r]
o=q.a
q=A.x(A.a([A.h(B.cs[A.ej(o)-1]+" "+A.aw(o)+" "+B.be[A.ap(o)-1],h,h,h,h,B.a5,h,h),A.h(q.b,h,h,h,h,B.L,h,h)],t),B.G,B.h,B.J)
o=i.d[r].a
n=i.e
if(n===$){n=i.e=i.a.r
m=n}else m=n
l=A.az(o)===A.az(n)&&A.ap(o)===A.ap(n)&&A.aw(o)===A.aw(n)?B.bE:B.as
if(A.az(o)===A.az(m)&&A.ap(o)===A.ap(m)&&A.aw(o)===A.aw(m))k=h
else{j=new A.ba(L.ky,1.5,B.ae,-1)
k=new A.dA(j,j,j,j)}o=A.az(o)===A.az(m)&&A.ap(o)===A.ap(m)&&A.aw(o)===A.aw(m)?I.vB:h
s.push(A.d4(B.bz,A.y(h,A.L(A.a([new A.bI(1,B.at,q,h),A.y(h,o,B.r,h,h,new A.R(l,h,k,h,h,h,B.aq),h,24,h,h,h,h,24)],t),B.u,B.h,B.l,0,h),B.r,h,B.cK,new A.R(h,h,p,h,h,h,B.z),h,h,h,h,h,h,h),B.a1,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.bVi(i,r),h,h,h,h,h,h,!1,B.aZ))}f=A.y(h,A.x(s,B.u,B.h,B.l),B.r,h,h,new A.R(B.an,h,h,f,h,h,B.z),h,h,h,B.cN,h,h,h)
f=A.x(A.a([A.h("DIAS LIVRES NA TUA AGENDA",h,h,h,h,B.aG,h,h),B.M,f],t),B.E,B.h,B.l)
s=i.a.y
s=A.a([s==null?"Mesmo pre\xe7o":"Mesmo pre\xe7o, "+A.aL(s,!1),"Outro pre\xe7o"],y.s)
q=i.gTh()?1:0
q=A.a([new E.Pt(s,q,new C.bVj(i),h)],t)
if(i.gTh()){s=A.a5(26)
p=A.aV(B.x,1.5)
B.e.n(q,A.a([B.M,A.y(h,A.L(A.a([F.aaG,B.af,A.a3(A.cs(h,B.a8,!1,h,!0,B.y,h,A.cv(),g,h,h,h,h,h,2,F.PC,B.a1,!0,h,!0,h,!1,h,B.aC,h,h,h,h,B.hq,h,h,h,1,h,h,!1,"\u2022",h,new C.bVk(i),h,h,h,!1,h,h,!1,h,!0,h,B.ak,h,h,h,h,h,h,h,h,h,h,h,B.bT,!0,B.ax,h,B.b2,h,h,h,h),1),F.aaS],t),B.u,B.h,B.l,0,h),B.r,h,h,new A.R(B.t,h,p,s,h,h,B.z),h,52,h,B.fe,h,h,h)],t))}g=A.x(q,B.E,B.h,B.l)
g=A.x(A.a([A.h("PRE\xc7O",h,h,h,h,B.aG,h,h),B.M,g],t),B.E,B.h,B.l)
s=i.gzg()
t=A.a([new E.Oe("Enviado, por responder","Enquanto "+w+" n\xe3o responder, podes mudar o dia ou cancelar.",h),u,f,g,A.x(A.a([A.h("MENSAGEM PARA "+w.toUpperCase(),h,h,h,h,B.aG,h,h),B.M,new E.ug(s,h,2,h,h)],t),B.E,B.h,B.l),A.h("Se "+w+" aceitar, o dia do pedido muda para este. O dia do evento n\xe3o muda sozinho.",h,h,h,h,B.bO,h,h)],t)
g=i.x
f=g?h:new C.bVl(i)
if(!g)if(i.gTh())g=x==null||x<=0
else g=!1
else g=!0
return E.aVk(d,t,new E.H4("Cancelar",f,"Guardar",g?h:new C.bVm(i,x),1,h),new E.Hi("Editar outro dia",v,h))}}
C.bz6.prototype={}
C.a8i.prototype={
P(){return new C.aOo()}}
C.aOo.prototype={
ae(){this.ar()
this.zT()},
zT(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p
var $async$zT=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r=$.P().b
r===$&&A.b()
x=6
return A.d(r.R("quote_requests").al(0,"id, status, people, message, event_date, location, cancelled_at, package_snapshot, start_time, end_time").V("wedding_id",t.a.c).V("partner_id",t.a.d).cK(0,"created_at",!1).hh(1).c8(),$async$zT)
case 6:s=e
if(t.c!=null)t.p(new C.ct9(t,s))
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
return A.m($async$zT,w)},
zW(d,e,f){return this.bgq(d,e,f)},
bgq(d,e,f){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$zW=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.p(new C.cta(r))
u=4
q=$.P().b
q===$&&A.b()
x=7
return A.d(q.aF(d,e,y.z),$async$zW)
case 7:x=8
return A.d(r.zT(),$async$zW)
case 8:q=r.c
if(q!=null)q.O(y.q).f.a4(A.c7(null,null,null,null,null,B.y,null,A.h(f,null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 4:u=3
o=t.pop()
q=r.c
if(q!=null)q.O(y.q).f.a4(D.a8Q)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.ctb(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$zW,w)},
b6I(d){var x=J.a6(d),w=x.h(d,"event_date"),v=A.cV(A.p(w==null?"":w))
if(v!=null)return B.cs[A.ej(v)-1]+" "+A.aw(v)+" "+B.be[A.ap(v)-1]
x=A.w(x.h(d,"location"))
x=x==null?null:B.f.B(x)
return x==null?"":x},
Ub(d){var x,w="location",v=J.a6(d),u=v.h(d,"event_date"),t=A.cV(A.p(u==null?"":u))
u=A.a([],y.s)
if(t!=null)u.push(B.cs[A.ej(t)-1]+" "+A.aw(t)+" "+B.be[A.ap(t)-1])
x=A.w(v.h(d,w))
x=x==null?null:B.f.B(x).length!==0
if(x===!0)u.push(B.f.B(A.a_(v.h(d,w))))
return B.e.a2(u,", ")},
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
m=o==null?a5:B.f.B(o)
o=A.w(t?a5:J.i(s,"name"))
l=o==null?a5:B.f.B(o)
if(l==null)l=""
t=A.w(x.h(a8,"start_time"))
k=t==null?a5:B.f.B(t)
x=A.w(x.h(a8,"end_time"))
j=x==null?a5:B.f.B(x)
if(k==null||k.length===0)i=a5
else i=j==null||j.length===0?k:k+" \u2013 "+j
h=l.length===0?a7:"Pacote "+l
if(!u)g=D.a6w
else{A:{if("proposal_sent"===v){x=a4.a.e?D.bQC:D.bQz
break A}if("accepted"===v){x=D.bQL
break A}if("declined"===v||"expired"===v){x=new A.Y(a4.a.e?"Recusado":"Sem resposta ou recusado",D.ei)
break A}if(a4.a.e)x=D.H2
else{x=r?"\xc0 espera do parceiro, at\xe9 48 h":"Enviado, \xe0 espera da resposta"
x=new A.Y(x,r?D.kt:D.ei)}break A}g=x}f=g.a
e=a5
d=g.b
e=d
a0=f
a1=A.a([],y.l)
x=!a4.e
if(x&&a4.a.e&&p){a1.push(new C.il("Recusar",new C.ctd(a4,w),!1))
if(r)a1.push(new C.il("Aceitar",new C.cte(a4,w),!0))
else a1.push(new C.il("Enviar proposta",new C.ctf(a4,a9,w,a8,h,i,n,m),!0))}else if(x&&!a4.a.e&&q){if(r)a1.push(new C.il("Cancelar pedido",new C.ctg(a4,w),!1))
a1.push(new C.il("Editar pedido",new C.cth(a4,a9,w,a8,n,m,v,k,j),!1))}x=r?B.OG:B.qm
u=a4.a.y
t=r?"Pedido de reserva":a7
o=a4.Ub(a8).length===0?a5:a4.Ub(a8)
a2=A.a([],y.L)
if(n!=null)a2.push(new A.Y("Pessoas",A.p(n)))
if(i!=null)a2.push(new A.Y("Hora",i))
if(m==null||m.length===0)a3=r&&p&&!a4.a.e?"Se n\xe3o aceitar em 48 h, o sinal \xe9 libertado.":a5
else a3="\xab"+m+"\xbb"
return C.m6(a1,a5,u,t,x,a5,a3,a5,a2,a0,o,h,e)}}
C.bk3.prototype={
$3$1(d,e,f,g){return O.d7D(d,null,!1,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
var z=a.updateTypes(["D<~>()","OE(N)","OC(N)"])
C.cJV.prototype={
$2(d,e){return J.mC(this.a,new C.cJW(d,e))},
$S:391}
C.cJW.prototype={
$1(d){var x=J.a6(d)
return J.o(x.h(d,"type"),this.a)&&J.o(x.h(d,"status"),this.b)},
$S:58}
C.bKG.prototype={
$0(){var x,w=this.b
w.w=this.c
x=this.a
w.x=x.c
w.y=x.b
w.z=x.a},
$S:0}
C.bKH.prototype={
$1(d){return d.a===this.a.a.d},
$S:51}
C.bKI.prototype={
$1(d){return d.length!==0},
$S:7}
C.bKJ.prototype={
$0(){var x=this,w=x.b
if(w.length===0)w=x.c
return A.QE(x.a,x.d,w,null,null)},
$S:0}
C.bKK.prototype={
$0(){var x=null,w=this.a.O(y.q).f,v=this.b
w.a4(A.c7(x,x,x,x,x,B.y,x,A.h(v==null?"Podes pagar mais tarde nas Reservas.":"Podes pagar at\xe9 "+A.aw(v)+" "+B.be[A.ap(v)-1]+", nas Reservas.",x,x,x,x,x,x,x),x,B.U,x,x,x,x,x,x,x,x,x,x))},
$S:0}
C.bKL.prototype={
$0(){var x=this,w=null,v=x.a.x
v.toString
v=A.a_(J.i(v,"id"))
A.ae(x.b).ag("/pay",new A.nS(v,x.c,"final_payment",x.d,w,w,w,!1,w,w,w,w,w,w,w),y.X)},
$S:0}
C.bKM.prototype={
$0(){return A.ae(this.a).ag("/partner-requests",null,y.X)},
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
$0(){return this.a.z0("cancel_booking_change",A.S(["p_id",this.b],y.N,y.z),"Cancelado.")},
$S:0}
C.bOt.prototype={
$0(){return this.a.rt(this.b)},
$S:0}
C.bOu.prototype={
$0(){return this.a.z0("respond_booking_change",A.S(["p_id",this.b,"p_accept",!1],y.N,y.z),"Recusaste.")},
$S:0}
C.bOv.prototype={
$0(){return this.a.z0("respond_booking_change",A.S(["p_id",this.b,"p_accept",!0],y.N,y.z),"Aceite.")},
$S:0}
C.cFo.prototype={
$0(){return this.a.$1(J.i(this.b,this.c))},
$S:0}
C.cFp.prototype={
$0(){return this.a},
$S:273}
C.cFq.prototype={
$1(d){var x=J.a6(d)
if(x.h(d,"cancelled_at")==null)x=J.o(x.h(d,"status"),"pending")||J.o(x.h(d,"status"),"viewed")
else x=!1
return x},
$S:40}
C.b0q.prototype={
$2(d,e){var x=null
return A.y(x,A.L(A.a([A.a3(A.h(d,x,x,x,x,B.L,x,x),1),A.h(e,x,x,x,x,B.bA,x,x)],y.p),B.u,B.h,B.l,0,x),B.r,x,x,P.Ky,x,x,x,B.ek,x,x,x)},
$S:191}
C.cTf.prototype={
$1(d){var x=this
return new C.OE(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,null)},
$S:z+1}
C.bVC.prototype={
$0(){return this.a.w=!0},
$S:0}
C.bVD.prototype={
$0(){return this.a.w=!1},
$S:0}
C.bVM.prototype={
$1(d){var x=this.a
return x.p(new C.bVL(x,d))},
$S:13}
C.bVL.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bVN.prototype={
$1(d){var x=this.a
return x.p(new C.bVK(x,d))},
$S:3}
C.bVK.prototype={
$0(){var x=this.b
this.a.gQV(0).sbu(0,x)
return x},
$S:0}
C.bVO.prototype={
$1(d){var x=this.a
return x.p(new C.bVJ(x,d))},
$S:3}
C.bVJ.prototype={
$0(){var x=this.a.gQU(),w=this.b
if(w==="Sem fim")w=""
x.sbu(0,w)
return w},
$S:0}
C.bVP.prototype={
$0(){var x=0,w=A.n(y.H),v,u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.d(A.hf(!0,new C.bVH(t),u.b,y.y),$async$$0)
case 3:if(e!==!0||t.c==null){x=1
break}x=4
return A.d(t.kQ(new C.bVI(t),"Pedido cancelado."),$async$$0)
case 4:case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
C.bVH.prototype={
$1(d){var x=null
return new A.f2(D.ce5,A.h(this.a.a.d+" \xe9 avisado. Se havia sinal cativo, \xe9 libertado.",x,x,x,x,x,x,x),A.a([new A.am(A.cR(B.tc,x,x,new C.bVE(d),x,x),x),new A.am(A.bE(D.cda,new C.bVF(d),x),x)],y.p),x)},
$S:19}
C.bVE.prototype={
$0(){return A.ao(this.a,!1).ao(!1)},
$S:0}
C.bVF.prototype={
$0(){return A.ao(this.a,!1).ao(!0)},
$S:0}
C.bVI.prototype={
$0(){var x=$.P().b
x===$&&A.b()
return x.aF("cancel_quote_request",A.S(["p_id",this.a.a.c],y.N,y.z),y.H)},
$S:114}
C.bVQ.prototype={
$0(){var x=this.a
return x.kQ(new C.bVG(x),"Pedido atualizado.")},
$S:0}
C.bVG.prototype={
$0(){var x,w,v,u,t,s=$.P().b
s===$&&A.b()
x=this.a
w=x.a.c
v=x.gCU()
u=B.f.B(x.gzg().a.a)
if(u.length===0)u=null
t=B.f.B(x.gQV(0).a.a)
if(t.length===0)t=null
x=B.f.B(x.gQU().a.a)
return s.aF("update_quote_request",A.S(["p_id",w,"p_people",v,"p_message",u,"p_start",t,"p_end",x.length===0?null:x],y.N,y.z),y.H)},
$S:114}
C.cT9.prototype={
$1(d){var x=this
return new C.OC(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,null)},
$S:z+2}
C.bV8.prototype={
$1(d){return d.a.h1(this.b)&&!B.e.c9(this.c,new C.bV7(this.a,d))},
$S:240}
C.bV7.prototype={
$1(d){return this.a.aqW(d,this.b.a)},
$S:120}
C.bV9.prototype={
$1(d){var x=this.a
return x.aqW(d.a,x.a.r)},
$S:240}
C.bVa.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bVb.prototype={
$0(){return this.a.x=!0},
$S:0}
C.bVc.prototype={
$0(){return this.a.x=!1},
$S:0}
C.bVi.prototype={
$0(){var x=this.a
return x.p(new C.bVh(x,this.b))},
$S:0}
C.bVh.prototype={
$0(){var x=this.a
return x.e=x.d[this.b].a},
$S:0}
C.bVj.prototype={
$1(d){var x=this.a
return x.p(new C.bVg(x,d))},
$S:13}
C.bVg.prototype={
$0(){return this.a.f=this.b===1},
$S:0}
C.bVk.prototype={
$1(d){return this.a.p(new C.bVf())},
$S:3}
C.bVf.prototype={
$0(){},
$S:0}
C.bVl.prototype={
$0(){var x=this.a
return x.kQ(new C.bVe(x),"Cancelado.")},
$S:0}
C.bVe.prototype={
$0(){var x=$.P().b
x===$&&A.b()
return x.aF("cancel_booking_change",A.S(["p_id",this.a.a.c],y.N,y.z),y.H)},
$S:114}
C.bVm.prototype={
$0(){var x=this.a
return x.kQ(new C.bVd(x,this.b),"Outro dia atualizado.")},
$S:0}
C.bVd.prototype={
$0(){var x,w,v,u,t,s,r=$.P().b
r===$&&A.b()
x=this.a
w=x.a.c
v=x.ga25()
u=B.f.aO(B.j.k(A.ap(x.ga25())),2,"0")
t=B.f.aO(B.j.k(A.aw(x.ga25())),2,"0")
s=B.f.B(x.gzg().a.a)
if(s.length===0)s=null
x=x.gTh()?this.b:0
return r.aF("update_booking_change",A.S(["p_id",w,"p_to",""+A.az(v)+"-"+u+"-"+t,"p_message",s,"p_price",x],y.N,y.z),y.H)},
$S:114}
C.ct9.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cta.prototype={
$0(){return this.a.e=!0},
$S:0}
C.ctb.prototype={
$0(){return this.a.e=!1},
$S:0}
C.ctd.prototype={
$0(){return this.a.zW("decline_quote_request",A.S(["p_quote_request_id",this.b],y.N,y.z),"Pedido recusado.")},
$S:0}
C.cte.prototype={
$0(){return this.a.zW("accept_package_request",A.S(["p_quote_request_id",this.b],y.N,y.z),"Pedido aceite.")},
$S:0}
C.ctf.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:r=v.a
q=r.a
p=q.c
q=q.f
u=v.d
t=r.b6I(u)
u=A.a([r.Ub(u)],y.s)
s=v.f
if(s!=null)u.push(s)
s=v.r
if(s!=null)u.push(A.p(s)+" pessoas")
x=4
return A.d(E.a_Q(v.b,q,p,t,null,v.c,new A.a7(u,new C.ctc(),y.U).a2(0,", "),v.w,v.e),$async$$0)
case 4:x=e?2:3
break
case 2:x=5
return A.d(r.zT(),$async$$0)
case 5:case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
C.ctc.prototype={
$1(d){return d.length!==0},
$S:7}
C.ctg.prototype={
$0(){return this.a.zW("cancel_quote_request",A.S(["p_id",this.b],y.N,y.z),"Pedido cancelado.")},
$S:0}
C.cth.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=v.a
s=t.a
r=s.f
q=s.r
if(q==null)q="Evento"
s=s.w
if(s==null)s=t.Ub(v.d)
u=v.e
if(u==null){t.a.toString
u=null}if(u==null)u=1
t.a.toString
x=4
return A.d(C.cTe(v.b,v.x,s,null,q,v.r==="proposal_sent",v.f,r,u,v.c,v.w),$async$$0)
case 4:x=e?2:3
break
case 2:x=5
return A.d(t.zT(),$async$$0)
case 5:case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1};(function installTearOffs(){var x=a._instance_0u
x(C.ac5.prototype,"ga4T","T8",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.M,[C.kp,C.jE,C.kF,C.il,C.bz6,C.bk3])
x(A.cL,[C.cJV,C.b0q])
x(A.bv,[C.cJW,C.bKH,C.bKI,C.cFq,C.cTf,C.bVM,C.bVN,C.bVO,C.bVH,C.cT9,C.bV8,C.bV7,C.bV9,C.bVj,C.bVk,C.ctc])
w(C.a0S,A.dN)
w(C.ac5,A.dD)
x(A.bU,[C.bKG,C.bKJ,C.bKK,C.bKL,C.bKM,C.bOr,C.bOp,C.bOq,C.bOs,C.bOt,C.bOu,C.bOv,C.cFo,C.cFp,C.bVC,C.bVD,C.bVL,C.bVK,C.bVJ,C.bVP,C.bVE,C.bVF,C.bVI,C.bVQ,C.bVG,C.bVa,C.bVb,C.bVc,C.bVi,C.bVh,C.bVg,C.bVf,C.bVl,C.bVe,C.bVm,C.bVd,C.ct9,C.cta,C.ctb,C.ctd,C.cte,C.ctf,C.ctg,C.cth])
x(A.H,[C.Rx,C.OE,C.OC,C.a8i])
x(A.Z,[C.aEy,C.aGG,C.aGF,C.aOo])
w(C.aov,A.G)
w(C.IG,A.fm)})()
A.bD(b.typeUniverse,JSON.parse('{"a0S":{"H":[],"e":[],"f":[]},"ac5":{"Z":["a0S"]},"Rx":{"H":[],"e":[],"f":[]},"aEy":{"Z":["Rx"]},"aov":{"G":[],"e":[],"f":[]},"OE":{"H":[],"e":[],"f":[]},"OC":{"H":[],"e":[],"f":[]},"aGG":{"Z":["OE"]},"aGF":{"Z":["OC"]},"a8i":{"H":[],"e":[],"f":[]},"aOo":{"Z":["a8i"]}}'))
var y=(function rtii(){var x=A.B
return{M:x("D<t<fK>>"),l:x("r<il>"),g:x("r<aa>"),r:x("r<+(aa,c)>"),L:x("r<+(c,c)>"),s:x("r<c>"),I:x("r<jy>"),p:x("r<e>"),R:x("r<kF>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dS"),S:x("ft<@>"),o:x("+booked,bookingIds,pending,rows(T,t<c>,v,t<kF>)"),N:x("c"),_:x("a7<+(aa,c)>"),U:x("a7<c>"),q:x("dr"),y:x("C"),z:x("@"),O:x("t<@>?"),X:x("M?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.KR=new C.bk3()
D.kt=new C.IG(0,"pending")
D.ajw=new C.IG(1,"urgent")
D.ku=new C.IG(2,"done")
D.kv=new C.IG(3,"doneLine")
D.ei=new C.IG(4,"neutral")
D.bz5=x([],A.B("r<jE>"))
D.Lh=new C.kp(!1,D.bz5)
D.au5=new A.a1(4,3,4,8)
D.aDv=new A.b3(H.ha,20,B.t,null,null,null)
D.aDI=new A.b3(B.cO,14,B.X,null,null,null)
D.aCs=new A.b2(57489,"HeroiconsSolid",null,!1)
D.aDK=new A.b3(D.aCs,16,B.bE,null,null,null)
D.aEn=new A.b3(H.ha,12,B.cr,null,null,null)
D.kK=x([],y.l)
D.bzh=x([],y.R)
D.byS=x([],y.r)
D.bQz=new A.Y("Proposta recebida",D.ku)
D.bQC=new A.Y("Proposta enviada",D.ei)
D.bQL=new A.Y("Aceite",D.ku)
D.bQM=new A.Y("Aceite",D.kv)
D.a6w=new A.Y("Cancelado",D.ei)
D.H2=new A.Y("Por responder",D.kt)
D.bRn=new A.Y("Recusado",D.ei)
D.bTm=new A.Cg([null,B.d4,B.d5,B.d5,null])
D.bTn=new A.Cg([B.bE,B.d4,B.d5,B.d5,null])
D.bTo=new A.Cg([null,B.e5,B.cr,B.X,null])
D.ceb=new A.F("Ainda n\xe3o h\xe1 uma reserva aceite nesta conversa.",null,null,null,null,null,null,null,null,null)
D.a8L=new A.bH(D.ceb,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.c7T=new A.F("N\xe3o foi poss\xedvel concluir. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.a8Q=new A.bH(D.c7T,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.cge=new A.F("N\xe3o foi poss\xedvel enviar o anexo. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.a8R=new A.bH(D.cge,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.c25=new A.O(!0,B.X,null,null,null,null,12,B.b1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cau=new A.F("O dia e o local v\xeam do evento: mudam-se nas Defini\xe7\xf5es do evento.",null,B.bO,null,null,null,null,null,null,null)
D.cda=new A.F("Cancelar pedido",null,null,null,null,null,null,null,null,null)
D.ce5=new A.F("Cancelar o pedido?",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["LGvMX2tC1OAkw8IjuoXsi9lkM+s="]=a.current})($__dart_deferred_initializers__);