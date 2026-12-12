((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,K,L,M,I,N,H,E,F,O,G,C={kp:function kp(d,e){this.a=d
this.b=e},
Qo(d){var x=0,w=A.n(y.T),v,u,t,s,r,q,p,o,n
var $async$Qo=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=3
return A.d(A.alX(null,d),$async$Qo)
case 3:u=$.P().b
u===$&&A.b()
x=4
return A.d(u.R("bookings").al(0,"status, total_amount, deposit_amount, payments(type, status)").V("proposal_id",d).cK(0,"created_at",!1).hh(1).c8(),$async$Qo)
case 4:t=f
if(t==null){v=null
x=1
break}u=J.a6(t)
s=A.x(u.h(t,"status"))
if(s==null)s=""
if(B.f.b1(s,"cancelled")||s==="expired"){v="cancelled"
x=1
break}r=y.O.a(u.h(t,"payments"))
q=new C.cJR(r==null?B.ai:r)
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
return A.m($async$Qo,w)},
cJR:function cJR(d){this.a=d},
cJS:function cJS(d,e){this.a=d
this.b=e},
b0n(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){return new C.jE(l,j,k,s,r,o,q,p,n,m,i,g,h,f,e,d)},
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
d3d(d,e,f,g,h){return new C.a0R(d,f,h,g,e,null)},
d_7(d){return B.cr[A.ej(d)-1]+" "+A.aw(d)+" "+B.be[A.ao(d)-1]},
a0R:function a0R(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.a=i},
ac4:function ac4(){var _=this
_.z=_.y=_.x=_.w=null
_.d=$
_.c=_.a=null},
bKE:function bKE(d,e,f){this.a=d
this.b=e
this.c=f},
bKF:function bKF(d){this.a=d},
bKG:function bKG(){},
bKH:function bKH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bKI:function bKI(d,e){this.a=d
this.b=e},
bKJ:function bKJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bKK:function bKK(d){this.a=d},
ddS(d,e){var x
if(e==null)return""
if(d==="date"){x=A.cV(e)
if(x!=null)return B.cr[A.ej(x)-1]+" "+A.aw(x)+" "+B.be[A.ao(x)-1]}if(d==="people")return e+" pessoas"
return e},
Rw:function Rw(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aEw:function aEw(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
bOp:function bOp(d,e){this.a=d
this.b=e},
bOn:function bOn(d){this.a=d},
bOo:function bOo(d){this.a=d},
bOq:function bOq(d,e){this.a=d
this.b=e},
bOr:function bOr(d,e){this.a=d
this.b=e},
bOs:function bOs(d,e){this.a=d
this.b=e},
bOt:function bOt(d,e){this.a=d
this.b=e},
ded(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.a5(22),k=y.p,j=A.a([],k)
for(x=J.a6(d),w=0;w<x.gA(d);++w){v=w===x.gA(d)-1?m:B.fV
u=new A.b8(12,12)
u=A.z(m,D.aDz,B.r,m,m,new A.R(B.cE,m,m,new A.cI(u,u,u,u),m,m,B.z),m,44,m,m,m,m,44)
t=A.a([A.h(x.h(d,w).a,m,m,m,m,B.a6,m,m)],k)
if(x.h(d,w).b.length!==0)t.push(A.h(x.h(d,w).b,m,m,m,m,B.L,m,m))
t=A.w(t,B.G,B.h,B.l)
s=x.h(d,w)
r=new A.b8(999,999)
if(x.h(d,w).f==null)q=m
else{q=x.h(d,w).f
q.toString
p=new A.ba(q,1.5,B.af,-1)
q=new A.dA(p,p,p,p)}o=x.h(d,w)
n=x.h(d,w)
j.push(A.d4(B.bA,A.z(m,A.L(A.a([u,B.aj,new A.bJ(1,B.at,t,m),B.ab,A.z(m,A.h(o.c,m,m,m,m,new A.O(!0,n.e,m,m,m,m,12,B.F,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m),B.r,m,m,new A.R(s.d,m,q,new A.cI(r,r,r,r),m,m,B.z),m,m,m,B.ia,m,m,m),B.bg,B.ij],k),B.u,B.h,B.l,0,m),B.r,m,B.jC,new A.R(m,m,v,m,m,m,B.z),m,m,m,B.ej,m,m,m),B.a1,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new C.cFk(e,d,w),m,m,m,m,m,m,!1,B.b_))}return A.z(m,A.w(j,B.u,B.h,B.l),B.r,m,m,new A.R(B.an,m,m,l,m,m,B.z),m,m,m,B.cM,m,m,m)},
dHG(d,e,f){var x,w=null,v="Cancelado",u=B.f.cF(d,", "),t=u<0,s=t?d:B.f.ab(d,0,u),r=t?"":B.f.bC(d,u+2)
if(e!=null){t=A.x(J.i(e,"status"))
switch(t==null?"":t){case"confirmed":t=new C.kE(s,r,"Reservado",B.dp,B.dq,w,"")
break
case"completed":t=new C.kE(s,r,"Conclu\xeddo",B.ew,B.cE,w,"")
break
case"awaiting_deposit":t=new C.kE(s,r,"Aceite",B.t,B.y,B.dH,"")
break
default:t=new C.kE(s,r,v,B.ew,B.cE,w,"")
break}return t}t=f==null
x=A.x(t?w:J.i(f,"status"))
if(x==null)x=""
if((t?w:J.i(f,"cancelled_at"))!=null)return new C.kE(s,r,v,B.ew,B.cE,w,"")
A:{if("proposal_sent"===x){t=new C.kE(s,r,"Proposta",B.t,B.y,B.dH,"")
break A}if("pending"===x||"viewed"===x){t=new C.kE(s,r,"Pedido",B.t,B.y,B.dH,"")
break A}if("accepted"===x){t=new C.kE(s,r,"Aceite",B.dp,B.dq,w,"")
break A}t=new C.kE(s,r,"Sem resposta",B.ew,B.cE,w,"")
break A}return t},
alf(d,e,f){return C.dHH(d,e,f)},
dHH(a4,a5,a6){var x=0,w=A.n(y.o),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$alf=A.j(function(a7,a8){if(a7===1){t.push(a8)
x=u}for(;;)switch(x){case 0:if(a6.length===0){v=new A.aha([0,B.a9,0,D.bzp])
x=1
break}s=B.ai
r=B.ai
u=4
q=$.P().b
q===$&&A.b()
x=7
return A.d(q.R("bookings").al(0,"id, wedding_id, status, total_amount").V("partner_id",a5).dE("wedding_id",a6),$async$alf)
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
return A.d(q.R("quote_requests").al(0,"id, wedding_id, status, cancelled_at, created_at").V("partner_id",a5).dE("wedding_id",a6).cK(0,"created_at",!1),$async$alf)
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
h=A.x(j.h(k,"status"))
if(h==null)h=""
if(!n.av(0,i)||h==="confirmed"||h==="completed")n.j(0,i,k)}g=A.E(q,o)
for(o=J.bi(r,o),m=A.u(o),o=new A.ah(o,o.gA(o),m.i("ah<U.E>")),m=m.i("U.E");o.q();){l=o.d
if(l==null)l=m.a(l)
g.bL(0,A.a_(J.i(l,"wedding_id")),new C.cFl(l))}o=n.$ti
q=A.eL(new A.bB(n,o.i("bB<1>")),q)
m=g.$ti
q.n(0,new A.bB(g,m.i("bB<1>")))
f=A.V(q,A.u(q).c)
q=A.a([],y.R)
for(l=f.length,e=0;e<f.length;f.length===l||(0,A.I)(f),++e){i=f[e]
k=a4.h(0,i)
if(k==null)k="Evento"
k=C.dHG(k,n.h(0,i),g.h(0,i))
q.push(new C.kE(k.a,k.b,k.c,k.d,k.e,k.f,i))}for(o=o.i("c5<2>"),l=new A.c5(n,n.r,n.e,o),k=y.s,d=0;l.q();){j=l.d
a0=J.a6(j)
if(B.e.u(A.a(["confirmed","completed","awaiting_deposit"],k),a0.h(j,"status"))){j=A.aF(a0.h(j,"total_amount"))
d+=j==null?0:j}}m=m.i("cr<2>")
a1=new A.a7(new A.cr(g,m),new C.cFm(),m.i("a7<A.E>")).gA(0)
k=A.a([],k)
for(o=new A.c5(n,n.r,n.e,o);o.q();)k.push(A.a_(J.i(o.d,"id")))
v=new A.aha([d,k,a1,q])
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$alf,w)},
kE:function kE(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cFk:function cFk(d,e,f){this.a=d
this.b=e
this.c=f},
cFl:function cFl(d){this.a=d},
cFm:function cFm(){},
dG8(d){var x,w,v=new A.aa(Date.now(),0,!1),u=B.j.aL(A.bq(A.az(v),A.ao(v),A.aw(v),0,0).cd(A.bq(A.az(d),A.ao(d),A.aw(d),0,0)).a,864e8)
if(u===0)return"Hoje"
if(u===1)return"Ontem"
x=B.be[A.ao(d)-1]
w=A.az(d)===A.az(v)?"":" "+A.az(d)
return""+A.aw(d)+" "+x+w},
dfF(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=y.p,k=A.a([],l)
for(x=g!=null,w=0;w<f.length;++w){v=f[w]
u=v.r
t=u.dH()
s=w===0
r=s?m:f[w-1].r.dH()
if(r==null||A.az(r)!==A.az(t)||A.ao(r)!==A.ao(t)||A.aw(r)!==A.aw(t)){s=s?0:8
q=new A.b8(999,999)
k.push(new A.Q(new A.a1(0,s,0,12),new A.eU(B.H,m,m,A.z(m,A.h(C.dG8(t),m,m,m,m,B.ze,m,m),B.r,m,m,new A.R(B.ew,m,m,new A.cI(q,q,q,q),m,m,B.z),m,m,m,N.Ni,m,m,m),m),m))}p=e.$1(v)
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
s=A.a([A.h(s+":"+q,m,m,m,m,D.c2d,m,m)],l)
if(p){q=o?"Vista":"Enviada"
n=o?D.aDP:D.aDM
B.e.n(s,A.a([B.dN,new A.k7(new A.oH(m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,q,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.a5,m,m,m,m),!1,!1,m,!1,!1,n,m)],l))}k.push(new A.Q(D.au8,new A.dc(u,m,m,A.L(s,B.u,B.h,B.J,0,m),m),m))}return k},
m6(d,e,f,g,h,i,j,k,l,m,n,o,p){return new C.aot(g,o,n,k,e,d,f,h,l,j,m,p,null)},
il:function il(d,e,f){this.a=d
this.b=e
this.c=f},
aot:function aot(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
b0o:function b0o(){},
IG:function IG(d,e){this.a=d
this.b=e},
cTa(d,e,f,g,h,i,j,k,l,m,n){var x=0,w=A.n(y.y),v
var $async$cTa=A.j(function(o,p){if(o===1)return A.k(p,w)
for(;;)switch(x){case 0:x=3
return A.d(A.bP(null,new C.cTb(m,k,h,f,l,g,j,i,n,e),!1,d,!0,!0,null,y.y),$async$cTa)
case 3:v=p===!0
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cTa,w)},
cT4(d,e,f,g,h,i,j,k,l){var x=0,w=A.n(y.y),v
var $async$cT4=A.j(function(m,n){if(m===1)return A.k(n,w)
for(;;)switch(x){case 0:x=3
return A.d(A.bP(null,new C.cT5(e,j,k,g,l,h,i,f),!1,d,!0,!0,null,y.y),$async$cT4)
case 3:v=n===!0
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cT4,w)},
cTb:function cTb(d,e,f,g,h,i,j,k,l,m){var _=this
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
aGE:function aGE(){var _=this
_.r=_.f=_.e=_.d=$
_.w=!1
_.c=_.a=null},
bVA:function bVA(d){this.a=d},
bVB:function bVB(d){this.a=d},
bVK:function bVK(d){this.a=d},
bVJ:function bVJ(d,e){this.a=d
this.b=e},
bVL:function bVL(d){this.a=d},
bVI:function bVI(d,e){this.a=d
this.b=e},
bVM:function bVM(d){this.a=d},
bVH:function bVH(d,e){this.a=d
this.b=e},
bVN:function bVN(d,e){this.a=d
this.b=e},
bVF:function bVF(d){this.a=d},
bVC:function bVC(d){this.a=d},
bVD:function bVD(d){this.a=d},
bVG:function bVG(d){this.a=d},
bVO:function bVO(d){this.a=d},
bVE:function bVE(d){this.a=d},
cT5:function cT5(d,e,f,g,h,i,j,k){var _=this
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
aGD:function aGD(d){var _=this
_.d=d
_.w=_.r=_.f=_.e=$
_.x=!1
_.c=_.a=null},
bV6:function bV6(d,e,f){this.a=d
this.b=e
this.c=f},
bV5:function bV5(d,e){this.a=d
this.b=e},
bV7:function bV7(d){this.a=d},
bV8:function bV8(d,e){this.a=d
this.b=e},
bV9:function bV9(d){this.a=d},
bVa:function bVa(d){this.a=d},
bVg:function bVg(d,e){this.a=d
this.b=e},
bVf:function bVf(d,e){this.a=d
this.b=e},
bVh:function bVh(d){this.a=d},
bVe:function bVe(d,e){this.a=d
this.b=e},
bVi:function bVi(d){this.a=d},
bVd:function bVd(){},
bVj:function bVj(d){this.a=d},
bVc:function bVc(d){this.a=d},
bVk:function bVk(d,e){this.a=d
this.b=e},
bVb:function bVb(d,e){this.a=d
this.b=e},
bz4:function bz4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d96(d,e,f,g,h,i,j){return new C.a8h(d,i,j,h,g,f,e,null)},
a8h:function a8h(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.y=j
_.a=k},
aOm:function aOm(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
ct5:function ct5(d,e){this.a=d
this.b=e},
ct6:function ct6(d){this.a=d},
ct7:function ct7(d){this.a=d},
ct9:function ct9(d,e){this.a=d
this.b=e},
cta:function cta(d,e){this.a=d
this.b=e},
ctb:function ctb(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
ct8:function ct8(){},
ctc:function ctc(d,e){this.a=d
this.b=e},
ctd:function ctd(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
bk1:function bk1(){}},D,P
J=c[1]
A=c[0]
B=c[2]
K=c[231]
L=c[215]
M=c[355]
I=c[323]
N=c[379]
H=c[210]
E=c[122]
F=c[361]
O=c[123]
G=c[232]
C=a.updateHolder(c[81],C)
D=c[228]
P=c[407]
C.kp.prototype={
ax2(d,e){var x=d==null?this.a:d
return new C.kp(x,e==null?this.b:e)},
il(d){return this.ax2(d,null)},
t6(d){return this.ax2(null,d)}}
C.jE.prototype={}
C.a0R.prototype={
P(){return new C.ac4()}}
C.ac4.prototype={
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
case 22:case 8:if(t.c!=null)t.p(new C.bKE(r,t,s))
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
m=A.f9(J.dP(r,new C.bKF(s)))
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
if(b3==null)return B.l_
x=J.a6(b3)
w=x.h(b3,"event_date")
v=A.cV(A.p(w==null?"":w))
w=a6.z
u=A.xk(A.x(w==null?a7:J.i(w,"event_type"))).c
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
q=new A.a7(A.a([s,r],y.s),new C.bKG(),y.U).a2(0,", ")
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
else{i=C.d_7(v)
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
if(!g)e.push(new C.il("Como chegar",new C.bKH(b4,s,u,r),!1))
if(!a6.a.f)e.push(new C.il(a8,a6.ga4T(),!0))
return C.m6(e,a7,i,"Amanh\xe3",B.eC,a7,w,a7,G.il,x,f,h,D.eh)
case"review":x=a6.y
x=A.aF(x==null?a7:J.i(x,"rating"))
d=x==null?a7:B.k.F(x)
if(a6.a.f){x=d==null
if(x)i="\xc0 espera da avalia\xe7\xe3o"
else{i=d===1?"estrela":a9
i="Recebeste "+A.p(d)+" "+i}x=x?D.eh:D.kv
w=w?u:u+", "+C.d_7(v)
h=a6.a.w
g=a6.y
g=A.x(g==null?a7:J.i(g,"comment"))
if((g==null?a7:B.f.B(g).length!==0)===!0){g=a6.y
g.toString
g="\xab"+B.f.B(A.a_(J.i(g,"comment")))+"\xbb"}else g=a7
return C.m6(D.kK,a7,h,"Avalia\xe7\xe3o",B.eW,a7,g,a7,G.il,i,w,k,x)}a0=w?a7:v.e8(2592e9)
x=d==null
i=!x
if(i){h=d===1?"estrela":a9
h="Avaliaste com "+A.p(d)+" "+h}else h=a0==null?"Por avaliar":"Avalia at\xe9 "+A.aw(a0)+" "+B.be[A.ao(a0)-1]
i=i?D.kv:D.ku
w=w?u:u+", "+C.d_7(v)
g=a6.a.w
f=x?"A tua avalia\xe7\xe3o ajuda outros organizadores.":a7
return C.m6(x?A.a([new C.il("Avaliar",a6.ga4T(),!0)],y.l):D.kK,a7,g,"Como correu?",B.eW,a7,f,a7,G.il,h,w,k,i)
case"final_due":a1=new A.aa(Date.now(),0,!1)
x=m==null
a2=x?a7:B.j.aL(A.bq(A.az(m),A.ao(m),A.aw(m),0,0).cd(A.bq(A.az(a1),A.ao(a1),A.aw(a1),0,0)).a,864e8)
a3=x?"":", at\xe9 "+A.aw(m)+" "+B.be[A.ao(m)-1]
x=a6.a
if(x.f){w=l?"Resto recebido":"Resto por receber"
i=l?D.kw:D.eh
x=x.w
h=l?"Recebido":"A receber"
h=A.a([new A.Y(h,A.aL(n,!1))],y.L)
g=l?a7:"Avisamos o organizador 6 dias antes e nos \xfaltimos 3."
return C.m6(D.kK,a7,x,b0,B.lS,a7,g,a7,h,w,k+a3,b1,i)}if(l)w="Pago"
else if(a2==null)w="Por pagar"
else if(a2<=0)w="Termina hoje"
else{w=a2===1?"dia":"dias"
w="Faltam "+A.p(a2)+" "+w}if(l)i=D.kw
else i=(a2==null?99:a2)<=3?D.ajA:D.ku
x=x.w
h=l?"Pago":"A pagar"
h=A.a([new A.Y(h,A.aL(n,!1))],y.L)
g=l?a7:"Sem o pagamento, a reserva \xe9 cancelada."
f=l||a6.x==null?D.kK:A.a([new C.il("Pagar mais tarde",new C.bKI(b4,m),!1),new C.il("Pagar",new C.bKJ(a6,b4,k,n),!0)],y.l)
return C.m6(f,a7,x,b0,B.lS,a7,g,a7,h,w,k+a3,b1,i)
case"menus":x=i.f
w=x?"Prontos":"Enviado ao parceiro"
h=p==null?"Menus escolhidos":"Menus de "+A.p(p)+" pessoas"
g=j.length===0?u:u+", "+j
i=i.w
f=x?"Ver tudo":a8
return C.m6(A.a([new C.il(f,x?new C.bKK(b4):a6.ga4T(),!1)],y.l),a7,i,"Menus e alergias",B.qj,a7,a7,a7,G.il,w,g,h,D.kv)
default:a4=J.o(x.h(b3,"status"),"cancelled_by_partner")
x=x.h(b3,"cancelled_at")
x=A.cV(A.p(x==null?"":x))
a5=x==null?a7:x.dH()
x=a6.a
i=x.f
if(i)h=a4?b2:"Cancelada pelo organizador"
else h=a4?"Cancelada pelo parceiro":b2
if(i)w=w?a7:"O dia "+A.aw(v)+" "+B.be[A.ao(v)-1]+" ficou livre"
else w=a5==null?a7:"Cancelada a "+A.aw(a5)+" "+B.be[A.ao(a5)-1]
x=x.w
i=A.a([],y.L)
if(o>0&&!a6.a.f)i.push(new A.Y("Total da reserva",A.aL(o,!1)))
return C.m6(D.kK,a7,x,"Reserva cancelada",K.kI,a7,a7,a7,i,h,w,k+", "+u,D.eh)}}}
C.Rw.prototype={
P(){return new C.aEw()}}
C.aEw.prototype={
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
if(t.c!=null)t.p(new C.bOp(t,s))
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
break}r.p(new C.bOn(r))
u=4
q=$.P().b
q===$&&A.b()
x=7
return A.d(q.aF(d,e,y.z),$async$z0)
case 7:x=8
return A.d(r.z9(),$async$z0)
case 8:q=r.c
if(q!=null)q.O(y.q).f.a4(A.c7(null,null,null,null,null,B.x,null,A.h(f,null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 4:u=3
o=t.pop()
q=r.c
if(q!=null)q.O(y.q).f.a4(D.a8U)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.bOo(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$z0,w)},
rt(d){return this.aYd(d)},
aYd(a7){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$rt=A.j(function(a8,a9){if(a8===1){t.push(a9)
x=u}for(;;)switch(x){case 0:a3=J.a6(a7)
a4=A.x(a3.h(a7,"kind"))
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
q=A.x(a3.h(a7,"quote_request_id"))
p=A.x(a3.h(a7,"booking_id"))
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
a1=A.x(a3.h(a7,"message"))
a3=A.aF(a3.h(a7,"new_price"))
if(a3==null)a3=null
x=18
return A.d(C.cT4(j,d,r,i,a1,a3,a0,e,h),$async$rt)
case 18:x=a9?16:17
break
case 16:x=19
return A.d(s.z9(),$async$rt)
case 19:case 17:x=1
break
case 4:m=A.x(a3.h(a7,"booking_id"))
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
e=A.e4(A.p(e==null?"":e),null)
if(e==null)e=l
d=s.a.c
a0=a3.h(a7,"to_value")
x=27
return A.d(E.a_N(j,m,e,new C.bz4(d,a4,A.p(a0==null?"":a0),A.x(a3.h(a7,"message"))),"A outra parte","Pedido de altera\xe7\xe3o"),$async$rt)
case 27:x=a9?25:26
break
case 25:x=28
return A.d(s.z9(),$async$rt)
case 28:case 26:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$rt,w)},
t(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1="to_value",a2="from_value",a3="Outro dia",a4="new_price",a5=d.d
if(a5==null)return B.l_
x=J.a6(a5)
w=A.x(x.h(a5,"kind"))
if(w==null)w="other"
v=A.x(x.h(a5,"status"))
if(v==null)v="open"
u=C.ddS(w,A.x(x.h(a5,a1)))
t=C.ddS(w,A.x(x.h(a5,a2)))
switch(v){case"accepted":s=D.bQV
break
case"declined":s=D.bRw
break
case"cancelled":s=D.a6z
break
default:s=d.a.d
r=s?"Enviado, \xe0 espera":"Por responder"
r=new A.Y(r,s?D.eh:D.ku)
s=r
break}q=a0
p=s.b
q=p
o=d.a.c
if(w==="people"){r=x.h(a5,a2)
n=A.e4(A.p(r==null?"":r),a0)
r=x.h(a5,a1)
m=A.e4(A.p(r==null?"":r),a0)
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
i=l?H.ha:M.vt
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
e=d.a.d?A.a([new C.il("Cancelar",new C.bOq(d,o),!1),new C.il("Editar",new C.bOr(d,a5),!1)],e):A.a([new C.il("Recusar",new C.bOs(d,o),!1),new C.il("Aceitar",new C.bOt(d,o),!0)],e)}return C.m6(e,a0,g,f,i,h,x,a0,l,s.a,r,k,q)}}
C.kE.prototype={}
C.il.prototype={}
C.aot.prototype={
t(a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null
switch(a7.ax.a){case 0:x=new A.Cj([B.dH,B.t,B.y,B.dH,A.aV(B.dH,1.5)])
break
case 1:x=new A.Cj([B.bV,B.t,B.y,B.bV,A.aV(B.bV,1.5)])
break
case 2:x=D.bTv
break
case 3:x=D.bTw
break
case 4:x=D.bTx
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
n=new C.b0o()
x=B.k.ah(A.aS(a9,a8,y.w).w.a.a*0.78,260,320)
m=A.a5(22)
l=w==null?a8:A.aV(w,1.5)
k=y.p
j=A.a([A.L(A.a([A.z(B.H,A.aZ(a7.y,B.cE,a8,a8,16),B.r,a8,a8,B.pq,a8,28,a8,a8,a8,a8,28),B.ab,A.a2(A.h(a7.c.toUpperCase(),a8,a8,a8,a8,B.aH,a8,a8),1)],k),B.u,B.h,B.l,0,a8)],k)
i=A.a5(999)
B.e.n(j,A.a([B.ad,new A.dc(B.bl,a8,a8,A.z(a8,A.L(A.a([A.z(a8,a8,B.r,a8,a8,new A.R(t,a8,a8,a8,a8,a8,B.ar),a8,7,a8,a8,a8,a8,7),B.bg,A.h(a7.at,a8,a8,a8,a8,A.aH(a8,a8,u,a8,a8,a8,a8,a8,a8,a8,a8,12,a8,a8,B.F,a8,a8,!0,a8,a8,a8,a8,a8,a8,a8,a8),a8,a8)],k),B.u,B.h,B.J,0,a8),B.r,a8,a8,new A.R(v,a8,s,i,a8,a8,B.z),a8,a8,a8,B.ia,a8,a8,a8),a8)],k))
j.push(B.ad)
j.push(A.h(a7.d,2,B.Y,a8,a8,B.a6,a8,a8))
i=a7.e
if(i!=null&&i.length!==0)j.push(new A.Q(B.nv,A.h(i,a8,a8,a8,a8,B.L,a8,a8),a8))
i=a7.x
if(i!=null&&i.length!==0){h=A.a5(999)
j.push(new A.Q(B.jN,new A.dc(B.bl,a8,a8,A.z(a8,A.L(A.a([D.aEr,B.bg,new A.da(1,B.b7,A.h(i,1,B.Y,a8,a8,B.ze,a8,a8),a8)],k),B.u,B.h,B.J,0,a8),B.r,a8,a8,new A.R(B.an,a8,a8,h,a8,a8,B.z),a8,a8,a8,B.ia,a8,a8,a8),a8),a8))}j.push(B.ad)
for(i=a7.z,h=i.length,g=0;g<i.length;i.length===h||(0,A.I)(i),++g){f=i[g]
j.push(n.$2(f.a,f.b))}i=a7.f
if(i!=null)j.push(n.$2("Total",A.aL(i,!1)))
i=a7.r
if(i!=null)j.push(n.$2("Sinal para confirmar",A.aL(i,!1)))
i=a7.Q
if(i!=null)B.e.n(j,A.a([B.av,A.h(i,a8,a8,a8,a8,B.t0,a8,a8)],k))
i=a7.w
if(i.length!==0){h=A.a([],k)
for(e=0;e<i.length;++e){d=A.a([],k)
if(e>0)d.push(B.ab)
a0=i[e]
a1=a0.b
a2=a0.c
a3=a2&&a1!=null?B.a4:B.t
a4=new A.b8(999,999)
if(a2&&a1!=null)a5=a8
else{a6=new A.ba(a1==null?B.bf:B.y,1.5,B.af,-1)
a5=new A.dA(a6,a6,a6,a6)}if(a1==null)a2=B.X
else a2=a2?B.t:B.y
d.push(new A.bJ(1,B.at,new A.id(A.z(B.H,A.h(a0.a,1,B.Y,a8,a8,new A.O(!0,a2,a8,a8,a8,a8,13,B.F,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8),a8,a8),B.r,a8,a8,new A.R(a3,a8,a5,new A.cI(a4,a4,a4,a4),a8,a8,B.z),a8,36,a8,B.lD,a8,a8,a8),a1,a8,a8),a8))
B.e.n(h,d)}B.e.n(j,A.a([B.T,A.L(h,B.u,B.h,B.l,0,a8)],k))}return A.aG(A.z(a8,A.w(j,B.E,B.h,B.l),B.r,a8,a8,new A.R(B.t,a8,l,m,a8,a8,B.z),a8,a8,a8,B.bw,a8,a8,a8),a8,x)}}
C.IG.prototype={
I(){return"ChatCardTone."+this.b}}
C.OE.prototype={
P(){return new C.aGE()}}
C.aGE.prototype={
gCU(){var x=this.d
if(x===$){x=this.a.r
x=this.d=x<1?1:x}return x},
gzg(){var x,w=this.e
if(w===$){x=this.a.x
if(x==null)x=""
w=this.e=new A.aI(new A.bG(x,B.aG,B.az),$.ab())}return w},
gQV(d){var x,w=this.f
if(w===$){x=this.a.z
if(x==null)x=""
w=this.f=new A.aI(new A.bG(x,B.aG,B.az),$.ab())}return w},
gQU(){var x,w=this.r
if(w===$){x=this.a.Q
if(x==null)x=""
w=this.r=new A.aI(new A.bG(x,B.aG,B.az),$.ab())}return w},
m(){var x=this,w=x.gzg(),v=w.a_$=$.ab()
w.X$=0
w=x.gQV(0)
w.a_$=v
w.X$=0
w=x.gQU()
w.a_$=v
w.X$=0
x.a7()},
kQ(d,e){return this.bgt(d,e)},
bgt(d,e){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p
var $async$kQ=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(s.w){x=1
break}s.p(new C.bVA(s))
u=4
x=7
return A.d(d.$0(),$async$kQ)
case 7:r=s.c
if(r==null){x=1
break}r.O(y.q).f.a4(A.c7(null,null,null,null,null,B.x,null,A.h(e,null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))
r=s.c
r.toString
A.ap(r,!1).ao(!0)
u=2
x=6
break
case 4:u=3
p=t.pop()
if(s.c==null){x=1
break}s.p(new C.bVB(s))
s.c.O(y.q).f.a4(A.c7(null,null,null,null,null,B.x,null,A.h("N\xe3o foi poss\xedvel guardar. V\xea se as horas est\xe3o como 14:00.",null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))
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
u=A.a([A.h(r.a.e,q,q,q,q,B.a6,q,q)],x)
t=r.a.f
if(t.length!==0)u.push(A.h(t,q,q,q,q,B.L,q,q))
v=A.z(q,new A.dZ(B.cK,A.L(A.a([A.a2(A.w(u,B.G,B.h,B.J),1),A.z(q,I.vA,B.r,q,q,B.tT,q,24,q,q,q,q,24)],x),B.u,B.h,B.l,0,q),q),B.r,q,q,new A.R(B.an,q,q,v,q,q,B.z),q,q,q,B.cM,q,q,q)
w.push(A.w(A.a([A.h("PARA QUE EVENTO",q,q,q,q,B.aH,q,q),B.M,v],x),B.E,B.h,B.l))
v=r.gCU()
w.push(A.w(A.a([A.h("PESSOAS",q,q,q,q,B.aH,q,q),B.M,new E.ZN("",v,"",new C.bVK(r),q)],x),B.E,B.h,B.l))
v=$.d24()
u=r.gQV(0).a.a
if(u.length===0)u=q
t=A.a(["Sem fim"],y.s)
B.e.n(t,v)
s=r.gQU().a.a
if(s.length===0)s="Sem fim"
w.push(new A.pX(A.a([new A.jy("COME\xc7A \xc0S",v,u,new C.bVL(r),"14:00"),new A.jy("ACABA \xc0S",t,s,new C.bVM(r),q)],y.I),q))
s=r.gzg()
w.push(A.w(A.a([A.h("O QUE PROCURAS",q,q,q,q,B.aH,q,q),B.M,new E.uh(s,"O que procuras",4,q,q)],x),B.E,B.h,B.l))
w.push(D.caE)
x=r.w
v=x?q:new C.bVN(r,d)
return E.aVi(d,w,new E.H5("Cancelar pedido",v,"Guardar",x?q:new C.bVO(r),1,q),new E.Hj("Editar pedido","Pedido de or\xe7amento, "+p,q))}}
C.OC.prototype={
P(){return new C.aGD(D.bz_)}}
C.aGD.prototype={
aW_(d){return B.cr[A.ej(d)-1]+" "+A.aw(d)+" "+B.be[A.ao(d)-1]},
aqW(d,e){return A.az(d)===A.az(e)&&A.ao(d)===A.ao(e)&&A.aw(d)===A.aw(e)},
ga25(){var x=this.e
return x===$?this.e=this.a.r:x},
gTh(){var x=this.f
return x===$?this.f=this.a.x!=null:x},
gnO(){var x,w,v=this,u=v.r
if(u===$){x=v.a.x
x=x==null?"":B.k.a9(x,0)
w=$.ab()
v.r!==$&&A.b1()
u=v.r=new A.aI(new A.bG(x,B.aG,B.az),w)}return u},
gzg(){var x,w=this.w
if(w===$){x=this.a.w
if(x==null)x=""
w=this.w=new A.aI(new A.bG(x,B.aG,B.az),$.ab())}return w},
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
k=A.V(new A.a7(A.a([new A.Y(A.bq(A.az(l),A.ao(l),A.aw(l)-1,0,0),"Dia antes"),new A.Y(A.bq(A.az(l),A.ao(l),A.aw(l)+1,0,0),"Dia a seguir"),new A.Y(A.bq(A.az(l),A.ao(l),A.aw(l)+7,0,0),"Uma semana depois"),new A.Y(A.bq(A.az(l),A.ao(l),A.aw(l)+14,0,0),"Duas semanas depois")],y.r),new C.bV6(t,new A.aa(o,0,!1),j),n),n.i("A.E"))
if(!B.e.c9(k,new C.bV7(t)))B.e.er(k,0,new A.Y(t.a.r,"O dia que propuseste"))
if(t.c!=null)t.p(new C.bV8(t,k))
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
kQ(d,e){return this.bgs(d,e)},
bgs(d,e){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p
var $async$kQ=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(s.x){x=1
break}s.p(new C.bV9(s))
u=4
x=7
return A.d(d.$0(),$async$kQ)
case 7:r=s.c
if(r==null){x=1
break}r.O(y.q).f.a4(A.c7(null,null,null,null,null,B.x,null,A.h(e,null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))
r=s.c
r.toString
A.ap(r,!1).ao(!0)
u=2
x=6
break
case 4:u=3
p=t.pop()
if(s.c==null){x=1
break}s.p(new C.bVa(s))
s.c.O(y.q).f.a4(A.c7(null,null,null,null,null,B.x,null,A.h("N\xe3o foi poss\xedvel guardar. Tenta novamente.",null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$kQ,w)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gnO(),f=B.f.B(g.a.a)
f=A.aY(f," ","")
x=A.f3(A.aY(f,",","."))
w=B.e.gJ(i.a.d.split(" "))
f=i.a
v=f.e
u=A.a5(22)
t=y.p
u=A.z(h,A.L(A.a([A.a2(A.w(A.a([F.ab0,B.aQ,A.h(i.aW_(f.f),h,h,h,h,B.a6,h,h)],t),B.G,B.h,B.l),1),A.z(h,F.ab1,B.r,h,h,new A.R(B.ew,h,h,A.a5(999),h,h,B.z),h,h,h,B.dJ,h,h,h)],t),B.u,B.h,B.l,0,h),B.r,h,h,new A.R(B.an,h,h,u,h,h,B.z),h,h,h,B.ib,h,h,h)
f=A.a5(22)
s=A.a([],t)
for(r=0;q=i.d,p=q.length,r<p;++r){p=r===p-1?h:B.fV
q=q[r]
o=q.a
q=A.w(A.a([A.h(B.cr[A.ej(o)-1]+" "+A.aw(o)+" "+B.be[A.ao(o)-1],h,h,h,h,B.a6,h,h),A.h(q.b,h,h,h,h,B.L,h,h)],t),B.G,B.h,B.J)
o=i.d[r].a
n=i.e
if(n===$){n=i.e=i.a.r
m=n}else m=n
l=A.az(o)===A.az(n)&&A.ao(o)===A.ao(n)&&A.aw(o)===A.aw(n)?B.a4:B.as
if(A.az(o)===A.az(m)&&A.ao(o)===A.ao(m)&&A.aw(o)===A.aw(m))k=h
else{j=new A.ba(L.kz,1.5,B.af,-1)
k=new A.dA(j,j,j,j)}o=A.az(o)===A.az(m)&&A.ao(o)===A.ao(m)&&A.aw(o)===A.aw(m)?I.vA:h
s.push(A.d4(B.bA,A.z(h,A.L(A.a([new A.bJ(1,B.at,q,h),A.z(h,o,B.r,h,h,new A.R(l,h,k,h,h,h,B.ar),h,24,h,h,h,h,24)],t),B.u,B.h,B.l,0,h),B.r,h,B.cK,new A.R(h,h,p,h,h,h,B.z),h,h,h,h,h,h,h),B.a1,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.bVg(i,r),h,h,h,h,h,h,!1,B.b_))}f=A.z(h,A.w(s,B.u,B.h,B.l),B.r,h,h,new A.R(B.an,h,h,f,h,h,B.z),h,h,h,B.cM,h,h,h)
f=A.w(A.a([A.h("DIAS LIVRES NA TUA AGENDA",h,h,h,h,B.aH,h,h),B.M,f],t),B.E,B.h,B.l)
s=i.a.y
s=A.a([s==null?"Mesmo pre\xe7o":"Mesmo pre\xe7o, "+A.aL(s,!1),"Outro pre\xe7o"],y.s)
q=i.gTh()?1:0
q=A.a([new E.Ps(s,q,new C.bVh(i),h)],t)
if(i.gTh()){s=A.a5(26)
p=A.aV(B.y,1.5)
B.e.n(q,A.a([B.M,A.z(h,A.L(A.a([F.aaJ,B.ag,A.a2(A.cs(h,B.a9,!1,h,!0,B.x,h,A.cv(),g,h,h,h,h,h,2,F.PE,B.a1,!0,h,!0,h,!1,h,B.aD,h,h,h,h,B.hq,h,h,h,1,h,h,!1,"\u2022",h,new C.bVi(i),h,h,h,!1,h,h,!1,h,!0,h,B.al,h,h,h,h,h,h,h,h,h,h,h,B.bS,!0,B.ay,h,B.b3,h,h,h,h),1),F.aaV],t),B.u,B.h,B.l,0,h),B.r,h,h,new A.R(B.t,h,p,s,h,h,B.z),h,52,h,B.fe,h,h,h)],t))}g=A.w(q,B.E,B.h,B.l)
g=A.w(A.a([A.h("PRE\xc7O",h,h,h,h,B.aH,h,h),B.M,g],t),B.E,B.h,B.l)
s=i.gzg()
t=A.a([new E.Oe("Enviado, por responder","Enquanto "+w+" n\xe3o responder, podes mudar o dia ou cancelar.",h),u,f,g,A.w(A.a([A.h("MENSAGEM PARA "+w.toUpperCase(),h,h,h,h,B.aH,h,h),B.M,new E.uh(s,h,2,h,h)],t),B.E,B.h,B.l),A.h("Se "+w+" aceitar, o dia do pedido muda para este. O dia do evento n\xe3o muda sozinho.",h,h,h,h,B.bO,h,h)],t)
g=i.x
f=g?h:new C.bVj(i)
if(!g)if(i.gTh())g=x==null||x<=0
else g=!1
else g=!0
return E.aVi(d,t,new E.H5("Cancelar",f,"Guardar",g?h:new C.bVk(i,x),1,h),new E.Hj("Editar outro dia",v,h))}}
C.bz4.prototype={}
C.a8h.prototype={
P(){return new C.aOm()}}
C.aOm.prototype={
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
if(t.c!=null)t.p(new C.ct5(t,s))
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
zW(d,e,f){return this.bgp(d,e,f)},
bgp(d,e,f){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$zW=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.p(new C.ct6(r))
u=4
q=$.P().b
q===$&&A.b()
x=7
return A.d(q.aF(d,e,y.z),$async$zW)
case 7:x=8
return A.d(r.zT(),$async$zW)
case 8:q=r.c
if(q!=null)q.O(y.q).f.a4(A.c7(null,null,null,null,null,B.x,null,A.h(f,null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 4:u=3
o=t.pop()
q=r.c
if(q!=null)q.O(y.q).f.a4(D.a8U)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.ct7(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$zW,w)},
b6H(d){var x=J.a6(d),w=x.h(d,"event_date"),v=A.cV(A.p(w==null?"":w))
if(v!=null)return B.cr[A.ej(v)-1]+" "+A.aw(v)+" "+B.be[A.ao(v)-1]
x=A.x(x.h(d,"location"))
x=x==null?null:B.f.B(x)
return x==null?"":x},
Ub(d){var x,w="location",v=J.a6(d),u=v.h(d,"event_date"),t=A.cV(A.p(u==null?"":u))
u=A.a([],y.s)
if(t!=null)u.push(B.cr[A.ej(t)-1]+" "+A.aw(t)+" "+B.be[A.ao(t)-1])
x=A.x(v.h(d,w))
x=x==null?null:B.f.B(x).length!==0
if(x===!0)u.push(B.f.B(A.a_(v.h(d,w))))
return B.e.a2(u,", ")},
t(a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6="package_snapshot",a7="Pedido de or\xe7amento",a8=a4.d
if(a8==null)return B.l_
x=J.a6(a8)
w=A.a_(x.h(a8,"id"))
v=A.x(x.h(a8,"status"))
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
o=A.x(x.h(a8,"message"))
m=o==null?a5:B.f.B(o)
o=A.x(t?a5:J.i(s,"name"))
l=o==null?a5:B.f.B(o)
if(l==null)l=""
t=A.x(x.h(a8,"start_time"))
k=t==null?a5:B.f.B(t)
x=A.x(x.h(a8,"end_time"))
j=x==null?a5:B.f.B(x)
if(k==null||k.length===0)i=a5
else i=j==null||j.length===0?k:k+" \u2013 "+j
h=l.length===0?a7:"Pacote "+l
if(!u)g=D.a6z
else{A:{if("proposal_sent"===v){x=a4.a.e?D.bQL:D.bQI
break A}if("accepted"===v){x=D.bQU
break A}if("declined"===v||"expired"===v){x=new A.Y(a4.a.e?"Recusado":"Sem resposta ou recusado",D.eh)
break A}if(a4.a.e)x=D.H1
else{x=r?"\xc0 espera do parceiro, at\xe9 48 h":"Enviado, \xe0 espera da resposta"
x=new A.Y(x,r?D.ku:D.eh)}break A}g=x}f=g.a
e=a5
d=g.b
e=d
a0=f
a1=A.a([],y.l)
x=!a4.e
if(x&&a4.a.e&&p){a1.push(new C.il("Recusar",new C.ct9(a4,w),!1))
if(r)a1.push(new C.il("Aceitar",new C.cta(a4,w),!0))
else a1.push(new C.il("Enviar proposta",new C.ctb(a4,a9,w,a8,h,i,n,m),!0))}else if(x&&!a4.a.e&&q){if(r)a1.push(new C.il("Cancelar pedido",new C.ctc(a4,w),!1))
a1.push(new C.il("Editar pedido",new C.ctd(a4,a9,w,a8,n,m,v,k,j),!1))}x=r?B.OH:B.qk
u=a4.a.y
t=r?"Pedido de reserva":a7
o=a4.Ub(a8).length===0?a5:a4.Ub(a8)
a2=A.a([],y.L)
if(n!=null)a2.push(new A.Y("Pessoas",A.p(n)))
if(i!=null)a2.push(new A.Y("Hora",i))
if(m==null||m.length===0)a3=r&&p&&!a4.a.e?"Se n\xe3o aceitar em 48 h, o sinal \xe9 libertado.":a5
else a3="\xab"+m+"\xbb"
return C.m6(a1,a5,u,t,x,a5,a3,a5,a2,a0,o,h,e)}}
C.bk1.prototype={
$3$1(d,e,f,g){return O.d7A(d,null,!1,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
var z=a.updateTypes(["D<~>()","OE(N)","OC(N)"])
C.cJR.prototype={
$2(d,e){return J.mC(this.a,new C.cJS(d,e))},
$S:391}
C.cJS.prototype={
$1(d){var x=J.a6(d)
return J.o(x.h(d,"type"),this.a)&&J.o(x.h(d,"status"),this.b)},
$S:58}
C.bKE.prototype={
$0(){var x,w=this.b
w.w=this.c
x=this.a
w.x=x.c
w.y=x.b
w.z=x.a},
$S:0}
C.bKF.prototype={
$1(d){return d.a===this.a.a.d},
$S:51}
C.bKG.prototype={
$1(d){return d.length!==0},
$S:7}
C.bKH.prototype={
$0(){var x=this,w=x.b
if(w.length===0)w=x.c
return A.QD(x.a,x.d,w,null,null)},
$S:0}
C.bKI.prototype={
$0(){var x=null,w=this.a.O(y.q).f,v=this.b
w.a4(A.c7(x,x,x,x,x,B.x,x,A.h(v==null?"Podes pagar mais tarde nas Reservas.":"Podes pagar at\xe9 "+A.aw(v)+" "+B.be[A.ao(v)-1]+", nas Reservas.",x,x,x,x,x,x,x),x,B.U,x,x,x,x,x,x,x,x,x,x))},
$S:0}
C.bKJ.prototype={
$0(){var x=this,w=null,v=x.a.x
v.toString
v=A.a_(J.i(v,"id"))
A.ae(x.b).ag("/pay",new A.nS(v,x.c,"final_payment",x.d,w,w,w,!1,w,w,w,w,w,w,w),y.X)},
$S:0}
C.bKK.prototype={
$0(){return A.ae(this.a).ag("/partner-requests",null,y.X)},
$S:0}
C.bOp.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bOn.prototype={
$0(){return this.a.e=!0},
$S:0}
C.bOo.prototype={
$0(){return this.a.e=!1},
$S:0}
C.bOq.prototype={
$0(){return this.a.z0("cancel_booking_change",A.S(["p_id",this.b],y.N,y.z),"Cancelado.")},
$S:0}
C.bOr.prototype={
$0(){return this.a.rt(this.b)},
$S:0}
C.bOs.prototype={
$0(){return this.a.z0("respond_booking_change",A.S(["p_id",this.b,"p_accept",!1],y.N,y.z),"Recusaste.")},
$S:0}
C.bOt.prototype={
$0(){return this.a.z0("respond_booking_change",A.S(["p_id",this.b,"p_accept",!0],y.N,y.z),"Aceite.")},
$S:0}
C.cFk.prototype={
$0(){return this.a.$1(J.i(this.b,this.c))},
$S:0}
C.cFl.prototype={
$0(){return this.a},
$S:273}
C.cFm.prototype={
$1(d){var x=J.a6(d)
if(x.h(d,"cancelled_at")==null)x=J.o(x.h(d,"status"),"pending")||J.o(x.h(d,"status"),"viewed")
else x=!1
return x},
$S:40}
C.b0o.prototype={
$2(d,e){var x=null
return A.z(x,A.L(A.a([A.a2(A.h(d,x,x,x,x,B.L,x,x),1),A.h(e,x,x,x,x,B.bB,x,x)],y.p),B.u,B.h,B.l,0,x),B.r,x,x,P.Kx,x,x,x,B.ej,x,x,x)},
$S:191}
C.cTb.prototype={
$1(d){var x=this
return new C.OE(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,null)},
$S:z+1}
C.bVA.prototype={
$0(){return this.a.w=!0},
$S:0}
C.bVB.prototype={
$0(){return this.a.w=!1},
$S:0}
C.bVK.prototype={
$1(d){var x=this.a
return x.p(new C.bVJ(x,d))},
$S:13}
C.bVJ.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bVL.prototype={
$1(d){var x=this.a
return x.p(new C.bVI(x,d))},
$S:3}
C.bVI.prototype={
$0(){var x=this.b
this.a.gQV(0).sbu(0,x)
return x},
$S:0}
C.bVM.prototype={
$1(d){var x=this.a
return x.p(new C.bVH(x,d))},
$S:3}
C.bVH.prototype={
$0(){var x=this.a.gQU(),w=this.b
if(w==="Sem fim")w=""
x.sbu(0,w)
return w},
$S:0}
C.bVN.prototype={
$0(){var x=0,w=A.n(y.H),v,u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.d(A.hf(!0,new C.bVF(t),u.b,y.y),$async$$0)
case 3:if(e!==!0||t.c==null){x=1
break}x=4
return A.d(t.kQ(new C.bVG(t),"Pedido cancelado."),$async$$0)
case 4:case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
C.bVF.prototype={
$1(d){var x=null
return new A.f1(D.cef,A.h(this.a.a.d+" \xe9 avisado. Se havia sinal cativo, \xe9 libertado.",x,x,x,x,x,x,x),A.a([new A.am(A.cR(B.ta,x,x,new C.bVC(d),x,x),x),new A.am(A.bE(D.cdk,new C.bVD(d),x),x)],y.p),x)},
$S:19}
C.bVC.prototype={
$0(){return A.ap(this.a,!1).ao(!1)},
$S:0}
C.bVD.prototype={
$0(){return A.ap(this.a,!1).ao(!0)},
$S:0}
C.bVG.prototype={
$0(){var x=$.P().b
x===$&&A.b()
return x.aF("cancel_quote_request",A.S(["p_id",this.a.a.c],y.N,y.z),y.H)},
$S:114}
C.bVO.prototype={
$0(){var x=this.a
return x.kQ(new C.bVE(x),"Pedido atualizado.")},
$S:0}
C.bVE.prototype={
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
C.cT5.prototype={
$1(d){var x=this
return new C.OC(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,null)},
$S:z+2}
C.bV6.prototype={
$1(d){return d.a.h1(this.b)&&!B.e.c9(this.c,new C.bV5(this.a,d))},
$S:240}
C.bV5.prototype={
$1(d){return this.a.aqW(d,this.b.a)},
$S:120}
C.bV7.prototype={
$1(d){var x=this.a
return x.aqW(d.a,x.a.r)},
$S:240}
C.bV8.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bV9.prototype={
$0(){return this.a.x=!0},
$S:0}
C.bVa.prototype={
$0(){return this.a.x=!1},
$S:0}
C.bVg.prototype={
$0(){var x=this.a
return x.p(new C.bVf(x,this.b))},
$S:0}
C.bVf.prototype={
$0(){var x=this.a
return x.e=x.d[this.b].a},
$S:0}
C.bVh.prototype={
$1(d){var x=this.a
return x.p(new C.bVe(x,d))},
$S:13}
C.bVe.prototype={
$0(){return this.a.f=this.b===1},
$S:0}
C.bVi.prototype={
$1(d){return this.a.p(new C.bVd())},
$S:3}
C.bVd.prototype={
$0(){},
$S:0}
C.bVj.prototype={
$0(){var x=this.a
return x.kQ(new C.bVc(x),"Cancelado.")},
$S:0}
C.bVc.prototype={
$0(){var x=$.P().b
x===$&&A.b()
return x.aF("cancel_booking_change",A.S(["p_id",this.a.a.c],y.N,y.z),y.H)},
$S:114}
C.bVk.prototype={
$0(){var x=this.a
return x.kQ(new C.bVb(x,this.b),"Outro dia atualizado.")},
$S:0}
C.bVb.prototype={
$0(){var x,w,v,u,t,s,r=$.P().b
r===$&&A.b()
x=this.a
w=x.a.c
v=x.ga25()
u=B.f.aO(B.j.k(A.ao(x.ga25())),2,"0")
t=B.f.aO(B.j.k(A.aw(x.ga25())),2,"0")
s=B.f.B(x.gzg().a.a)
if(s.length===0)s=null
x=x.gTh()?this.b:0
return r.aF("update_booking_change",A.S(["p_id",w,"p_to",""+A.az(v)+"-"+u+"-"+t,"p_message",s,"p_price",x],y.N,y.z),y.H)},
$S:114}
C.ct5.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.ct6.prototype={
$0(){return this.a.e=!0},
$S:0}
C.ct7.prototype={
$0(){return this.a.e=!1},
$S:0}
C.ct9.prototype={
$0(){return this.a.zW("decline_quote_request",A.S(["p_quote_request_id",this.b],y.N,y.z),"Pedido recusado.")},
$S:0}
C.cta.prototype={
$0(){return this.a.zW("accept_package_request",A.S(["p_quote_request_id",this.b],y.N,y.z),"Pedido aceite.")},
$S:0}
C.ctb.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:r=v.a
q=r.a
p=q.c
q=q.f
u=v.d
t=r.b6H(u)
u=A.a([r.Ub(u)],y.s)
s=v.f
if(s!=null)u.push(s)
s=v.r
if(s!=null)u.push(A.p(s)+" pessoas")
x=4
return A.d(E.a_P(v.b,q,p,t,null,v.c,new A.a7(u,new C.ct8(),y.U).a2(0,", "),v.w,v.e),$async$$0)
case 4:x=e?2:3
break
case 2:x=5
return A.d(r.zT(),$async$$0)
case 5:case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
C.ct8.prototype={
$1(d){return d.length!==0},
$S:7}
C.ctc.prototype={
$0(){return this.a.zW("cancel_quote_request",A.S(["p_id",this.b],y.N,y.z),"Pedido cancelado.")},
$S:0}
C.ctd.prototype={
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
return A.d(C.cTa(v.b,v.x,s,null,q,v.r==="proposal_sent",v.f,r,u,v.c,v.w),$async$$0)
case 4:x=e?2:3
break
case 2:x=5
return A.d(t.zT(),$async$$0)
case 5:case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1};(function installTearOffs(){var x=a._instance_0u
x(C.ac4.prototype,"ga4T","T8",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.M,[C.kp,C.jE,C.kE,C.il,C.bz4,C.bk1])
x(A.cL,[C.cJR,C.b0o])
x(A.bv,[C.cJS,C.bKF,C.bKG,C.cFm,C.cTb,C.bVK,C.bVL,C.bVM,C.bVF,C.cT5,C.bV6,C.bV5,C.bV7,C.bVh,C.bVi,C.ct8])
w(C.a0R,A.dN)
w(C.ac4,A.dF)
x(A.bQ,[C.bKE,C.bKH,C.bKI,C.bKJ,C.bKK,C.bOp,C.bOn,C.bOo,C.bOq,C.bOr,C.bOs,C.bOt,C.cFk,C.cFl,C.bVA,C.bVB,C.bVJ,C.bVI,C.bVH,C.bVN,C.bVC,C.bVD,C.bVG,C.bVO,C.bVE,C.bV8,C.bV9,C.bVa,C.bVg,C.bVf,C.bVe,C.bVd,C.bVj,C.bVc,C.bVk,C.bVb,C.ct5,C.ct6,C.ct7,C.ct9,C.cta,C.ctb,C.ctc,C.ctd])
x(A.H,[C.Rw,C.OE,C.OC,C.a8h])
x(A.Z,[C.aEw,C.aGE,C.aGD,C.aOm])
w(C.aot,A.G)
w(C.IG,A.fm)})()
A.bC(b.typeUniverse,JSON.parse('{"a0R":{"H":[],"e":[],"f":[]},"ac4":{"Z":["a0R"]},"Rw":{"H":[],"e":[],"f":[]},"aEw":{"Z":["Rw"]},"aot":{"G":[],"e":[],"f":[]},"OE":{"H":[],"e":[],"f":[]},"OC":{"H":[],"e":[],"f":[]},"aGE":{"Z":["OE"]},"aGD":{"Z":["OC"]},"a8h":{"H":[],"e":[],"f":[]},"aOm":{"Z":["a8h"]}}'))
var y=(function rtii(){var x=A.B
return{M:x("D<t<fK>>"),l:x("r<il>"),g:x("r<aa>"),r:x("r<+(aa,c)>"),L:x("r<+(c,c)>"),s:x("r<c>"),I:x("r<jy>"),p:x("r<e>"),R:x("r<kE>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dS"),S:x("ft<@>"),o:x("+booked,bookingIds,pending,rows(T,t<c>,v,t<kE>)"),N:x("c"),_:x("a7<+(aa,c)>"),U:x("a7<c>"),q:x("dr"),y:x("C"),z:x("@"),O:x("t<@>?"),X:x("M?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.KQ=new C.bk1()
D.ku=new C.IG(0,"pending")
D.ajA=new C.IG(1,"urgent")
D.kv=new C.IG(2,"done")
D.kw=new C.IG(3,"doneLine")
D.eh=new C.IG(4,"neutral")
D.bzd=x([],A.B("r<jE>"))
D.Lg=new C.kp(!1,D.bzd)
D.au8=new A.a1(4,3,4,8)
D.aDz=new A.b3(H.ha,20,B.t,null,null,null)
D.aDM=new A.b3(B.cN,14,B.X,null,null,null)
D.aCv=new A.b2(57489,"HeroiconsSolid",null,!1)
D.aDP=new A.b3(D.aCv,16,B.a4,null,null,null)
D.aEr=new A.b3(H.ha,12,B.cE,null,null,null)
D.kK=x([],y.l)
D.bzp=x([],y.R)
D.bz_=x([],y.r)
D.bQI=new A.Y("Proposta recebida",D.kv)
D.bQL=new A.Y("Proposta enviada",D.eh)
D.bQU=new A.Y("Aceite",D.kv)
D.bQV=new A.Y("Aceite",D.kw)
D.a6z=new A.Y("Cancelado",D.eh)
D.H1=new A.Y("Por responder",D.ku)
D.bRw=new A.Y("Recusado",D.eh)
D.bTv=new A.Cj([null,B.dp,B.dq,B.dq,null])
D.bTw=new A.Cj([B.a4,B.dp,B.dq,B.dq,null])
D.bTx=new A.Cj([null,B.ew,B.cE,B.X,null])
D.cel=new A.F("Ainda n\xe3o h\xe1 uma reserva aceite nesta conversa.",null,null,null,null,null,null,null,null,null)
D.a8P=new A.bI(D.cel,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.c82=new A.F("N\xe3o foi poss\xedvel concluir. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.a8U=new A.bI(D.c82,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.cgo=new A.F("N\xe3o foi poss\xedvel enviar o anexo. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.a8V=new A.bI(D.cgo,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.c2d=new A.O(!0,B.X,null,null,null,null,12,B.b2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.caE=new A.F("O dia e o local v\xeam do evento: mudam-se nas Defini\xe7\xf5es do evento.",null,B.bO,null,null,null,null,null,null,null)
D.cdk=new A.F("Cancelar pedido",null,null,null,null,null,null,null,null,null)
D.cef=new A.F("Cancelar o pedido?",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["+kotHyY81WOe7qnBDpAPlOOg22Y="]=a.current})($__dart_deferred_initializers__);