((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,H,I,K,L,M,E,F,N,G,C={ks:function ks(d,e){this.a=d
this.b=e},
QI(d){var x=0,w=A.n(y.T),v,u,t,s,r,q,p,o,n
var $async$QI=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=3
return A.d(A.amQ(null,d),$async$QI)
case 3:u=$.Q().b
u===$&&A.b()
x=4
return A.d(u.S("bookings").ak(0,"status, total_amount, deposit_amount, payments(type, status)").U("proposal_id",d).cI(0,"created_at",!1).ha(1).cj(),$async$QI)
case 4:t=f
if(t==null){v=null
x=1
break}u=J.a7(t)
s=A.y(u.h(t,"status"))
if(s==null)s=""
if(B.f.b_(s,"cancelled")||s==="expired"){v="cancelled"
x=1
break}r=y.O.a(u.h(t,"payments"))
q=new C.cOI(r==null?B.aj:r)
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
return A.m($async$QI,w)},
cOI:function cOI(d){this.a=d},
cOJ:function cOJ(d,e){this.a=d
this.b=e},
b1Q(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){return new C.jF(l,j,k,s,r,o,q,p,n,m,i,g,h,f,e,d)},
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
d8L(d,e,f,g,h){return new C.a1k(d,f,h,g,e,null)},
d4C(d){return B.cd[A.dV(d)-1]+" "+A.aw(d)+" "+B.b5[A.an(d)-1]},
a1k:function a1k(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.a=i},
acE:function acE(){var _=this
_.z=_.y=_.x=_.w=null
_.d=$
_.c=_.a=null},
bLx:function bLx(d,e,f){this.a=d
this.b=e
this.c=f},
bLy:function bLy(d){this.a=d},
bLz:function bLz(){},
bLA:function bLA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bLB:function bLB(d,e){this.a=d
this.b=e},
bLC:function bLC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bLD:function bLD(d){this.a=d},
djh(d,e){var x
if(e==null)return""
if(d==="date"){x=A.cQ(e)
if(x!=null)return B.cd[A.dV(x)-1]+" "+A.aw(x)+" "+B.b5[A.an(x)-1]}if(d==="people")return e+" pessoas"
return e},
RX:function RX(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aFv:function aFv(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
bOX:function bOX(d,e){this.a=d
this.b=e},
bOV:function bOV(d){this.a=d},
bOW:function bOW(d){this.a=d},
bOY:function bOY(d,e){this.a=d
this.b=e},
bOZ:function bOZ(d,e){this.a=d
this.b=e},
bP_:function bP_(d,e){this.a=d
this.b=e},
bP0:function bP0(d,e){this.a=d
this.b=e},
djD(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.a5(22),k=y.p,j=A.a([],k)
for(x=J.a7(d),w=0;w<x.gA(d);++w){v=w===x.gA(d)-1?m:B.h9
u=new A.b3(12,12)
u=A.x(m,D.aEt,B.q,m,m,new A.R(B.ca,m,m,new A.cr(u,u,u,u),m,m,B.z),m,44,m,m,m,m,44)
t=A.a([A.h(x.h(d,w).a,m,m,m,m,B.a3,m,m)],k)
if(x.h(d,w).b.length!==0)t.push(A.h(x.h(d,w).b,m,m,m,m,B.J,m,m))
t=A.w(t,B.G,B.h,B.j)
s=x.h(d,w)
r=new A.b3(999,999)
if(x.h(d,w).f==null)q=m
else{q=x.h(d,w).f
q.toString
p=new A.be(q,1.5,B.ah,-1)
q=new A.dF(p,p,p,p)}o=x.h(d,w)
n=x.h(d,w)
j.push(A.d0(B.bv,A.x(m,A.H(A.a([u,B.a7,new A.bu(1,B.ak,t,m),B.ab,A.x(m,A.h(o.c,m,m,m,m,new A.P(!0,n.e,m,m,m,m,12,B.F,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m),B.q,m,m,new A.R(s.d,m,q,new A.cr(r,r,r,r),m,m,B.z),m,m,m,B.jS,m,m,m),B.bc,B.iy],k),B.u,B.h,B.j,0,m),B.q,m,B.iT,new A.R(m,m,v,m,m,m,B.z),m,m,m,B.f0,m,m,m),B.a2,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new C.cJY(e,d,w),m,m,m,m,m,m,!1,B.aZ))}return A.x(m,A.w(j,B.u,B.h,B.j),B.q,m,m,new A.R(B.ai,m,m,l,m,m,B.z),m,m,m,B.cL,m,m,m)},
dNB(d,e,f){var x,w=null,v="Cancelado",u=B.f.cZ(d,", "),t=u<0,s=t?d:B.f.ac(d,0,u),r=t?"":B.f.bC(d,u+2)
if(e!=null){t=A.y(J.i(e,"status"))
switch(t==null?"":t){case"confirmed":t=new C.kH(s,r,"Reservado",B.dQ,B.dS,w,"")
break
case"completed":t=new C.kH(s,r,"Conclu\xeddo",B.eY,B.ca,w,"")
break
case"awaiting_deposit":t=new C.kH(s,r,"Aceite",B.t,B.y,B.dR,"")
break
default:t=new C.kH(s,r,v,B.eY,B.ca,w,"")
break}return t}t=f==null
x=A.y(t?w:J.i(f,"status"))
if(x==null)x=""
if((t?w:J.i(f,"cancelled_at"))!=null)return new C.kH(s,r,v,B.eY,B.ca,w,"")
A:{if("proposal_sent"===x){t=new C.kH(s,r,"Proposta",B.t,B.y,B.dR,"")
break A}if("pending"===x||"viewed"===x){t=new C.kH(s,r,"Pedido",B.t,B.y,B.dR,"")
break A}if("accepted"===x){t=new C.kH(s,r,"Aceite",B.dQ,B.dS,w,"")
break A}t=new C.kH(s,r,"Sem resposta",B.eY,B.ca,w,"")
break A}return t},
am2(d,e,f){return C.dNC(d,e,f)},
dNC(a4,a5,a6){var x=0,w=A.n(y.o),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$am2=A.j(function(a7,a8){if(a7===1){t.push(a8)
x=u}for(;;)switch(x){case 0:if(a6.length===0){v=new A.ahT([0,B.a9,0,D.bAF])
x=1
break}s=B.aj
r=B.aj
u=4
q=$.Q().b
q===$&&A.b()
x=7
return A.d(q.S("bookings").ak(0,"id, wedding_id, status, total_amount").U("partner_id",a5).dO("wedding_id",a6),$async$am2)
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
return A.d(q.S("quote_requests").ak(0,"id, wedding_id, status, cancelled_at, created_at").U("partner_id",a5).dO("wedding_id",a6).cI(0,"created_at",!1),$async$am2)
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
n=A.G(q,o)
for(m=J.bg(s,o),l=A.v(m),m=new A.ab(m,m.gA(m),l.i("ab<W.E>")),l=l.i("W.E");m.q();){k=m.d
if(k==null)k=l.a(k)
j=J.a7(k)
i=A.a0(j.h(k,"wedding_id"))
h=A.y(j.h(k,"status"))
if(h==null)h=""
if(!n.aw(0,i)||h==="confirmed"||h==="completed")n.j(0,i,k)}g=A.G(q,o)
for(o=J.bg(r,o),m=A.v(o),o=new A.ab(o,o.gA(o),m.i("ab<W.E>")),m=m.i("W.E");o.q();){l=o.d
if(l==null)l=m.a(l)
g.bM(0,A.a0(J.i(l,"wedding_id")),new C.cJZ(l))}o=n.$ti
q=A.eD(new A.bt(n,o.i("bt<1>")),q)
m=g.$ti
q.n(0,new A.bt(g,m.i("bt<1>")))
f=A.V(q,A.v(q).c)
q=A.a([],y.R)
for(l=f.length,e=0;e<f.length;f.length===l||(0,A.J)(f),++e){i=f[e]
k=a4.h(0,i)
if(k==null)k="Evento"
k=C.dNB(k,n.h(0,i),g.h(0,i))
q.push(new C.kH(k.a,k.b,k.c,k.d,k.e,k.f,i))}for(o=o.i("c5<2>"),l=new A.c5(n,n.r,n.e,o),k=y.s,d=0;l.q();){j=l.d
a0=J.a7(j)
if(B.e.u(A.a(["confirmed","completed","awaiting_deposit"],k),a0.h(j,"status"))){j=A.az(a0.h(j,"total_amount"))
d+=j==null?0:j}}m=m.i("cp<2>")
a1=new A.a6(new A.cp(g,m),new C.cK_(),m.i("a6<z.E>")).gA(0)
k=A.a([],k)
for(o=new A.c5(n,n.r,n.e,o);o.q();)k.push(A.a0(J.i(o.d,"id")))
v=new A.ahT([d,k,a1,q])
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$am2,w)},
kH:function kH(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cJY:function cJY(d,e,f){this.a=d
this.b=e
this.c=f},
cJZ:function cJZ(d){this.a=d},
cK_:function cK_(){},
dM1(d){var x,w,v=new A.aa(Date.now(),0,!1),u=B.k.aJ(A.bm(A.aB(v),A.an(v),A.aw(v)).c4(A.bm(A.aB(d),A.an(d),A.aw(d))).a,864e8)
if(u===0)return"Hoje"
if(u===1)return"Ontem"
x=B.b5[A.an(d)-1]
w=A.aB(d)===A.aB(v)?"":" "+A.aB(d)
return""+A.aw(d)+" "+x+w},
dlc(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=y.p,k=A.a([],l)
for(x=g!=null,w=0;w<f.length;++w){v=f[w]
u=v.r
t=u.cY()
s=w===0
r=s?m:f[w-1].r.cY()
if(r==null||A.aB(r)!==A.aB(t)||A.an(r)!==A.an(t)||A.aw(r)!==A.aw(t)){s=s?0:8
q=new A.b3(999,999)
k.push(new A.N(new A.Y(0,s,0,12),new A.eE(B.H,m,m,A.x(m,A.h(C.dM1(t),m,m,m,m,B.zD,m,m),B.q,m,m,new A.R(B.eY,m,m,new A.cr(q,q,q,q),m,m,B.z),m,m,m,M.NT,m,m,m),m),m))}p=e.$1(v)
s=p?B.eb:B.bi
k.push(new A.dj(s,m,m,d.$2(v,p),m))
o=!1
if(p){if(x){s=g.a
q=u.a
if(s>=q)u=s===q&&g.b<u.b
else u=!0
u=!u}else u=o
o=u}u=p?B.eb:B.bi
s=B.f.aP(B.k.k(A.h_(t)),2,"0")
q=B.f.aP(B.k.k(A.fK(t)),2,"0")
s=A.a([A.h(s+":"+q,m,m,m,m,D.c4E,m,m)],l)
if(p){q=o?"Vista":"Enviada"
n=o?D.aFl:D.aEI
B.e.n(s,A.a([B.d6,new A.kc(new A.oO(m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,q,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.aa,m,m,m,m),!1,!1,m,!1,!1,n,m)],l))}k.push(new A.N(D.av5,new A.dj(u,m,m,A.H(s,B.u,B.h,B.I,0,m),m),m))}return k},
mf(d,e,f,g,h,i,j,k,l,m,n,o,p){return new C.apl(g,o,n,k,e,d,f,h,l,j,m,p,null)},
ip:function ip(d,e,f){this.a=d
this.b=e
this.c=f},
apl:function apl(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
b1R:function b1R(){},
IW:function IW(d,e){this.a=d
this.b=e},
cYs(d,e,f,g,h,i,j,k,l,m,n){var x=0,w=A.n(y.y),v
var $async$cYs=A.j(function(o,p){if(o===1)return A.k(p,w)
for(;;)switch(x){case 0:x=3
return A.d(A.bN(null,new C.cYt(m,k,h,f,l,g,j,i,n,e),!1,d,!0,!0,null,y.y),$async$cYs)
case 3:v=p===!0
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cYs,w)},
cYm(d,e,f,g,h,i,j,k,l){var x=0,w=A.n(y.y),v
var $async$cYm=A.j(function(m,n){if(m===1)return A.k(n,w)
for(;;)switch(x){case 0:x=3
return A.d(A.bN(null,new C.cYn(e,j,k,g,l,h,i,f),!1,d,!0,!0,null,y.y),$async$cYm)
case 3:v=n===!0
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cYm,w)},
cYt:function cYt(d,e,f,g,h,i,j,k,l,m){var _=this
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
OW:function OW(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
aHD:function aHD(){var _=this
_.r=_.f=_.e=_.d=$
_.w=!1
_.c=_.a=null},
bW7:function bW7(d){this.a=d},
bW8:function bW8(d){this.a=d},
bWh:function bWh(d){this.a=d},
bWg:function bWg(d,e){this.a=d
this.b=e},
bWi:function bWi(d){this.a=d},
bWf:function bWf(d,e){this.a=d
this.b=e},
bWj:function bWj(d){this.a=d},
bWe:function bWe(d,e){this.a=d
this.b=e},
bWk:function bWk(d,e){this.a=d
this.b=e},
bWc:function bWc(d){this.a=d},
bW9:function bW9(d){this.a=d},
bWa:function bWa(d){this.a=d},
bWd:function bWd(d){this.a=d},
bWl:function bWl(d){this.a=d},
bWb:function bWb(d){this.a=d},
cYn:function cYn(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
OU:function OU(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aHC:function aHC(d){var _=this
_.d=d
_.w=_.r=_.f=_.e=$
_.x=!1
_.c=_.a=null},
bVC:function bVC(d,e,f){this.a=d
this.b=e
this.c=f},
bVB:function bVB(d,e){this.a=d
this.b=e},
bVD:function bVD(d){this.a=d},
bVE:function bVE(d,e){this.a=d
this.b=e},
bVF:function bVF(d){this.a=d},
bVG:function bVG(d){this.a=d},
bVM:function bVM(d,e){this.a=d
this.b=e},
bVL:function bVL(d,e){this.a=d
this.b=e},
bVN:function bVN(d){this.a=d},
bVK:function bVK(d,e){this.a=d
this.b=e},
bVO:function bVO(d){this.a=d},
bVJ:function bVJ(){},
bVP:function bVP(d){this.a=d},
bVI:function bVI(d){this.a=d},
bVQ:function bVQ(d,e){this.a=d
this.b=e},
bVH:function bVH(d,e){this.a=d
this.b=e},
bA4:function bA4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dex(d,e,f,g,h,i,j){return new C.a8N(d,i,j,h,g,f,e,null)},
a8N:function a8N(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.y=j
_.a=k},
aPx:function aPx(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cwM:function cwM(d,e){this.a=d
this.b=e},
cwN:function cwN(d){this.a=d},
cwO:function cwO(d){this.a=d},
cwQ:function cwQ(d,e){this.a=d
this.b=e},
cwR:function cwR(d,e){this.a=d
this.b=e},
cwS:function cwS(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
cwP:function cwP(){},
cwT:function cwT(d,e){this.a=d
this.b=e},
cwU:function cwU(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
blk:function blk(){}},D,O
J=c[1]
A=c[0]
B=c[2]
H=c[419]
I=c[220]
K=c[241]
L=c[345]
M=c[373]
E=c[122]
F=c[350]
N=c[123]
G=c[221]
C=a.updateHolder(c[79],C)
D=c[217]
O=c[204]
C.ks.prototype={
ay8(d,e){var x=d==null?this.a:d
return new C.ks(x,e==null?this.b:e)},
im(d){return this.ay8(d,null)},
t7(d){return this.ay8(null,d)}}
C.jF.prototype={}
C.a1k.prototype={
P(){return new C.acE()}}
C.acE.prototype={
af(){this.ar()
this.zm()},
zm(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j
var $async$zm=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r={}
q=$.Q()
p=q.b
p===$&&A.b()
x=6
return A.d(p.S("bookings").ak(0,"id, wedding_id, event_date, status, total_amount, deposit_amount, people, cancelled_at").U("id",t.a.d).cj(),$async$zm)
case 6:s=e
r.a=r.b=r.c=null
x=s!=null?7:8
break
case 7:v=10
j=r
x=13
return A.d(q.b.S("payments").ak(0,"id, amount, due_at, status").U("booking_id",t.a.d).BL("type","deposit").cI(0,"created_at",!1).ha(1).cj(),$async$zm)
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
return A.d(q.S("reviews").ak(0,"rating, comment").U("booking_id",t.a.d).cj(),$async$zm)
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
return A.d(q.S("events").ak(0,"event_type, ceremony_time, venue, location").U("id",A.a0(J.i(s,"wedding_id"))).cj(),$async$zm)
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
case 22:case 8:if(t.c!=null)t.p(new C.bLx(r,t,s))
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
TL(){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$TL=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m=null
u=4
x=7
return A.d(s.gR().a_(0,$.iP().gdE(),y.M),$async$TL)
case 7:r=e
m=A.eI(J.dY(r,new C.bLy(s)))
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
if(m==null)A.af(p).ah("/bookings",null,o)
else{n=m
A.af(p).ah("/bookings/detail",n,o)}case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$TL,w)},
t(b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8="Ver reserva",a9="estrelas",b0="Pagamento",b1="Resto da reserva",b2="Cancelaste",b3=a6.w
if(b3==null)return B.lr
x=J.a7(b3)
w=x.h(b3,"event_date")
v=A.cQ(A.o(w==null?"":w))
w=a6.z
u=A.vc(A.y(w==null?a7:J.i(w,"event_type"))).c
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
q=new A.a6(A.a([s,r],y.s),new C.bLz(),y.U).Z(0,", ")
w=A.az(x.h(b3,"people"))
p=w==null?a7:B.l.G(w)
o=A.az(x.h(b3,"total_amount"))
if(o==null)o=0
w=a6.x
n=A.az(w==null?a7:J.i(w,"amount"))
if(n==null)n=0
w=a6.x
w=w==null?a7:J.i(w,"due_at")
w=A.cQ(A.o(w==null?"":w))
m=w==null?a7:w.cY()
w=a6.x
l=J.p(w==null?a7:J.i(w,"status"),"paid")
k=a6.a.r
w=v==null
if(w)j=""
else{i=C.d4C(v)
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
if(!g)e.push(new C.ip("Como chegar",new C.bLA(b4,s,u,r),!1))
if(!a6.a.f)e.push(new C.ip(a8,a6.ga5A(),!0))
return C.mf(e,a7,i,"Amanh\xe3",B.f3,a7,w,a7,G.iA,x,f,h,D.eg)
case"review":x=a6.y
x=A.az(x==null?a7:J.i(x,"rating"))
d=x==null?a7:B.l.G(x)
if(a6.a.f){x=d==null
if(x)i="\xc0 espera da avalia\xe7\xe3o"
else{i=d===1?"estrela":a9
i="Recebeste "+A.o(d)+" "+i}x=x?D.eg:D.kI
w=w?u:u+", "+C.d4C(v)
h=a6.a.w
g=a6.y
g=A.y(g==null?a7:J.i(g,"comment"))
if((g==null?a7:B.f.B(g).length!==0)===!0){g=a6.y
g.toString
g="\xab"+B.f.B(A.a0(J.i(g,"comment")))+"\xbb"}else g=a7
return C.mf(D.l6,a7,h,"Avalia\xe7\xe3o",B.f4,a7,g,a7,G.iA,i,w,k,x)}a0=w?a7:v.di(2592e9)
x=d==null
i=!x
if(i){h=d===1?"estrela":a9
h="Avaliaste com "+A.o(d)+" "+h}else h=a0==null?"Por avaliar":"Avalia at\xe9 "+A.aw(a0)+" "+B.b5[A.an(a0)-1]
i=i?D.kI:D.kH
w=w?u:u+", "+C.d4C(v)
g=a6.a.w
f=x?"A tua avalia\xe7\xe3o ajuda outros organizadores.":a7
return C.mf(x?A.a([new C.ip("Avaliar",a6.ga5A(),!0)],y.l):D.l6,a7,g,"Como correu?",B.f4,a7,f,a7,G.iA,h,w,k,i)
case"final_due":a1=new A.aa(Date.now(),0,!1)
x=m==null
a2=x?a7:B.k.aJ(A.bm(A.aB(m),A.an(m),A.aw(m)).c4(A.bm(A.aB(a1),A.an(a1),A.aw(a1))).a,864e8)
a3=x?"":", at\xe9 "+A.aw(m)+" "+B.b5[A.an(m)-1]
x=a6.a
if(x.f){w=l?"Resto recebido":"Resto por receber"
i=l?D.kJ:D.eg
x=x.w
h=l?"Recebido":"A receber"
h=A.a([new A.T(h,A.aI(n,!1))],y.L)
g=l?a7:"Avisamos o organizador 6 dias antes e nos \xfaltimos 3."
return C.mf(D.l6,a7,x,b0,B.mn,a7,g,a7,h,w,k+a3,b1,i)}if(l)w="Pago"
else if(a2==null)w="Por pagar"
else if(a2<=0)w="Termina hoje"
else{w=a2===1?"dia":"dias"
w="Faltam "+A.o(a2)+" "+w}if(l)i=D.kJ
else i=(a2==null?99:a2)<=3?D.akd:D.kH
x=x.w
h=l?"Pago":"A pagar"
h=A.a([new A.T(h,A.aI(n,!1))],y.L)
g=l?a7:"Sem o pagamento, a reserva \xe9 cancelada."
f=l||a6.x==null?D.l6:A.a([new C.ip("Pagar mais tarde",new C.bLB(b4,m),!1),new C.ip("Pagar",new C.bLC(a6,b4,k,n),!0)],y.l)
return C.mf(f,a7,x,b0,B.mn,a7,g,a7,h,w,k+a3,b1,i)
case"menus":x=i.f
w=x?"Prontos":"Enviado ao parceiro"
h=p==null?"Menus escolhidos":"Menus de "+A.o(p)+" pessoas"
g=j.length===0?u:u+", "+j
i=i.w
f=x?"Ver tudo":a8
return C.mf(A.a([new C.ip(f,x?new C.bLD(b4):a6.ga5A(),!1)],y.l),a7,i,"Menus e alergias",B.qP,a7,a7,a7,G.iA,w,g,h,D.kI)
default:a4=J.p(x.h(b3,"status"),"cancelled_by_partner")
x=x.h(b3,"cancelled_at")
x=A.cQ(A.o(x==null?"":x))
a5=x==null?a7:x.cY()
x=a6.a
i=x.f
if(i)h=a4?b2:"Cancelada pelo organizador"
else h=a4?"Cancelada pelo parceiro":b2
if(i)w=w?a7:"O dia "+A.aw(v)+" "+B.b5[A.an(v)-1]+" ficou livre"
else w=a5==null?a7:"Cancelada a "+A.aw(a5)+" "+B.b5[A.an(a5)-1]
x=x.w
i=A.a([],y.L)
if(o>0&&!a6.a.f)i.push(new A.T("Total da reserva",A.aI(o,!1)))
return C.mf(D.l6,a7,x,"Reserva cancelada",I.l2,a7,a7,a7,i,h,w,k+", "+u,D.eg)}}}
C.RX.prototype={
P(){return new C.aFv()}}
C.aFv.prototype={
af(){this.ar()
this.zn()},
zn(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p
var $async$zn=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r=$.Q().b
r===$&&A.b()
x=6
return A.d(r.S("booking_change_requests").ak(0,"kind, from_value, to_value, message, status, booking_id, quote_request_id, new_price").U("id",t.a.c).cj(),$async$zn)
case 6:s=e
if(t.c!=null)t.p(new C.bOX(t,s))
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
zf(d,e,f){return this.aSO(d,e,f)},
aSO(d,e,f){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$zf=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.p(new C.bOV(r))
u=4
q=$.Q().b
q===$&&A.b()
x=7
return A.d(q.aG(d,e,y.z),$async$zf)
case 7:x=8
return A.d(r.zn(),$async$zf)
case 8:q=r.c
if(q!=null)q.O(y.q).f.a3(A.c3(null,null,null,null,null,B.x,null,A.h(f,null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 4:u=3
o=t.pop()
q=r.c
if(q!=null)q.O(y.q).f.a3(D.a9y)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.bOW(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$zf,w)},
rv(d){return this.aZB(d)},
aZB(a7){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$rv=A.j(function(a8,a9){if(a8===1){t.push(a9)
x=u}for(;;)switch(x){case 0:a3=J.a7(a7)
a4=A.y(a3.h(a7,"kind"))
if(a4==null)a4="other"
x=a4==="date"?3:4
break
case 3:j=a3.h(a7,"from_value")
i=A.cQ(A.o(j==null?"":j))
j=a3.h(a7,"to_value")
h=A.cQ(A.o(j==null?"":j))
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
return A.d(j.S("proposals").ak(0,"price").U("quote_request_id",q).U("status","sent").cI(0,"created_at",!1).ha(1).cj(),$async$rv)
case 12:o=a9
j=o
g=A.az(j==null?null:J.i(j,"price"))
r=g==null?null:g
x=10
break
case 11:x=p!=null?13:14
break
case 13:j=$.Q().b
j===$&&A.b()
x=15
return A.d(j.S("bookings").ak(0,"total_amount").U("id",p).cj(),$async$rv)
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
return A.d(C.cYm(j,d,r,i,a1,a3,a0,e,h),$async$rv)
case 18:x=a9?16:17
break
case 16:x=19
return A.d(s.zn(),$async$rv)
case 19:case 17:x=1
break
case 4:m=A.y(a3.h(a7,"booking_id"))
if(m==null){x=1
break}l=0
u=21
j=$.Q().b
j===$&&A.b()
x=24
return A.d(j.S("bookings").ak(0,"people").U("id",m).cj(),$async$rv)
case 24:k=a9
j=k
j=A.az(j==null?null:J.i(j,"people"))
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
return A.d(E.a0e(j,m,e,new C.bA4(d,a4,A.o(a0==null?"":a0),A.y(a3.h(a7,"message"))),"A outra parte","Pedido de altera\xe7\xe3o"),$async$rv)
case 27:x=a9?25:26
break
case 25:x=28
return A.d(s.zn(),$async$rv)
case 28:case 26:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$rv,w)},
t(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1="to_value",a2="from_value",a3="Outro dia",a4="new_price",a5=d.d
if(a5==null)return B.lr
x=J.a7(a5)
w=A.y(x.h(a5,"kind"))
if(w==null)w="other"
v=A.y(x.h(a5,"status"))
if(v==null)v="open"
u=C.djh(w,A.y(x.h(a5,a1)))
t=C.djh(w,A.y(x.h(a5,a2)))
switch(v){case"accepted":s=D.bSk
break
case"declined":s=D.bT5
break
case"cancelled":s=D.a77
break
default:s=d.a.d
r=s?"Enviado, \xe0 espera":"Por responder"
r=new A.T(r,s?D.eg:D.kH)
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
i=l?B.hr:L.qQ
h=d.a
g=h.r
f=l?a3:"Pedido de altera\xe7\xe3o"
if(l)r=h.d?"O dia pedido j\xe1 est\xe1 ocupado":a0
else r=r!=null?r:a0
h=h.e
l=A.a([],y.L)
if(x.h(a5,a4)!=null)l.push(new A.T("Novo total",A.aI(A.du(x.h(a5,a4)),!1)))
x=j==null||j.length===0?a0:"\xab"+j+"\xbb"
if(v!=="open"||d.e)e=D.l6
else{e=y.l
e=d.a.d?A.a([new C.ip("Cancelar",new C.bOY(d,o),!1),new C.ip("Editar",new C.bOZ(d,a5),!1)],e):A.a([new C.ip("Recusar",new C.bP_(d,o),!1),new C.ip("Aceitar",new C.bP0(d,o),!0)],e)}return C.mf(e,a0,g,f,i,h,x,a0,l,s.a,r,k,q)}}
C.kH.prototype={}
C.ip.prototype={}
C.apl.prototype={
t(a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null
switch(a7.ax.a){case 0:x=new A.CG([B.dR,B.t,B.y,B.dR,A.aX(B.dR,1.5)])
break
case 1:x=new A.CG([B.bP,B.t,B.y,B.bP,A.aX(B.bP,1.5)])
break
case 2:x=D.bVv
break
case 3:x=D.bVw
break
case 4:x=D.bVx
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
n=new C.b1R()
x=B.l.ad(A.aP(a9,a8,y.w).w.a.a*0.78,260,320)
m=A.a5(22)
l=w==null?a8:A.aX(w,1.5)
k=y.p
j=A.a([A.H(A.a([A.x(B.H,A.b2(a7.y,B.ca,a8,a8,16),B.q,a8,a8,B.ha,a8,28,a8,a8,a8,a8,28),B.ab,A.X(A.h(a7.c.toUpperCase(),a8,a8,a8,a8,B.aH,a8,a8),1)],k),B.u,B.h,B.j,0,a8)],k)
i=A.a5(999)
B.e.n(j,A.a([B.ae,new A.dj(B.bi,a8,a8,A.x(a8,A.H(A.a([A.x(a8,a8,B.q,a8,a8,new A.R(t,a8,a8,a8,a8,a8,B.aq),a8,7,a8,a8,a8,a8,7),B.bc,A.h(a7.at,a8,a8,a8,a8,A.aM(a8,a8,u,a8,a8,a8,a8,a8,a8,a8,a8,12,a8,a8,B.F,a8,a8,!0,a8,a8,a8,a8,a8,a8,a8,a8),a8,a8)],k),B.u,B.h,B.I,0,a8),B.q,a8,a8,new A.R(v,a8,s,i,a8,a8,B.z),a8,a8,a8,B.jS,a8,a8,a8),a8)],k))
j.push(B.ae)
j.push(A.h(a7.d,2,B.N,a8,a8,B.a3,a8,a8))
i=a7.e
if(i!=null&&i.length!==0)j.push(new A.N(B.nZ,A.h(i,a8,a8,a8,a8,B.J,a8,a8),a8))
i=a7.x
if(i!=null&&i.length!==0){h=A.a5(999)
j.push(new A.N(B.jR,new A.dj(B.bi,a8,a8,A.x(a8,A.H(A.a([D.aFs,B.bc,new A.cV(1,B.aY,A.h(i,1,B.N,a8,a8,B.zD,a8,a8),a8)],k),B.u,B.h,B.I,0,a8),B.q,a8,a8,new A.R(B.ai,a8,a8,h,a8,a8,B.z),a8,a8,a8,B.jS,a8,a8,a8),a8),a8))}j.push(B.ae)
for(i=a7.z,h=i.length,g=0;g<i.length;i.length===h||(0,A.J)(i),++g){f=i[g]
j.push(n.$2(f.a,f.b))}i=a7.f
if(i!=null)j.push(n.$2("Total",A.aI(i,!1)))
i=a7.r
if(i!=null)j.push(n.$2("Sinal para confirmar",A.aI(i,!1)))
i=a7.Q
if(i!=null)B.e.n(j,A.a([B.an,A.h(i,a8,a8,a8,a8,B.to,a8,a8)],k))
i=a7.w
if(i.length!==0){h=A.a([],k)
for(e=0;e<i.length;++e){d=A.a([],k)
if(e>0)d.push(B.ab)
a0=i[e]
a1=a0.b
a2=a0.c
a3=a2&&a1!=null?B.S:B.t
a4=new A.b3(999,999)
if(a2&&a1!=null)a5=a8
else{a6=new A.be(a1==null?B.bb:B.y,1.5,B.ah,-1)
a5=new A.dF(a6,a6,a6,a6)}if(a1==null)a2=B.a_
else a2=a2?B.t:B.y
d.push(new A.bu(1,B.ak,new A.h1(A.x(B.H,A.h(a0.a,1,B.N,a8,a8,new A.P(!0,a2,a8,a8,a8,a8,13,B.F,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8),a8,a8),B.q,a8,a8,new A.R(a3,a8,a5,new A.cr(a4,a4,a4,a4),a8,a8,B.z),a8,36,a8,B.ma,a8,a8,a8),a1,a8,a8),a8))
B.e.n(h,d)}B.e.n(j,A.a([B.V,A.H(h,B.u,B.h,B.j,0,a8)],k))}return A.aC(A.x(a8,A.w(j,B.D,B.h,B.j),B.q,a8,a8,new A.R(B.t,a8,l,m,a8,a8,B.z),a8,a8,a8,B.bq,a8,a8,a8),a8,x)}}
C.IW.prototype={
J(){return"ChatCardTone."+this.b}}
C.OW.prototype={
P(){return new C.aHD()}}
C.aHD.prototype={
gDn(){var x=this.d
if(x===$){x=this.a.r
x=this.d=x<1?1:x}return x},
gzu(){var x,w=this.e
if(w===$){x=this.a.x
if(x==null)x=""
w=this.e=new A.aJ(new A.bJ(x,B.aG,B.aA),$.ac())}return w},
gRu(d){var x,w=this.f
if(w===$){x=this.a.z
if(x==null)x=""
w=this.f=new A.aJ(new A.bJ(x,B.aG,B.aA),$.ac())}return w},
gRt(){var x,w=this.r
if(w===$){x=this.a.Q
if(x==null)x=""
w=this.r=new A.aJ(new A.bJ(x,B.aG,B.aA),$.ac())}return w},
m(){var x=this,w=x.gzu(),v=w.a0$=$.ac()
w.X$=0
w=x.gRu(0)
w.a0$=v
w.X$=0
w=x.gRt()
w.a0$=v
w.X$=0
x.a8()},
kQ(d,e){return this.bi7(d,e)},
bi7(d,e){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p
var $async$kQ=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(s.w){x=1
break}s.p(new C.bW7(s))
u=4
x=7
return A.d(d.$0(),$async$kQ)
case 7:r=s.c
if(r==null){x=1
break}r.O(y.q).f.a3(A.c3(null,null,null,null,null,B.x,null,A.h(e,null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))
r=s.c
r.toString
A.ao(r,!1).ap(!0)
u=2
x=6
break
case 4:u=3
p=t.pop()
if(s.c==null){x=1
break}s.p(new C.bW8(s))
s.c.O(y.q).f.a3(A.c3(null,null,null,null,null,B.x,null,A.h("N\xe3o foi poss\xedvel guardar. V\xea se as horas est\xe3o como 14:00.",null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))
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
if(v.y)w.push(new E.Ov("J\xe1 tem uma proposta","Ao guardar, "+v.d+" \xe9 avisado e pode enviar uma proposta nova. A atual deixa de valer.",q))
v=A.a5(22)
u=A.a([A.h(r.a.e,q,q,q,q,B.a3,q,q)],x)
t=r.a.f
if(t.length!==0)u.push(A.h(t,q,q,q,q,B.J,q,q))
v=A.x(q,new A.e9(B.cS,A.H(A.a([A.X(A.w(u,B.G,B.h,B.I),1),A.x(q,B.qT,B.q,q,q,H.Bw,q,24,q,q,q,q,24)],x),B.u,B.h,B.j,0,q),q),B.q,q,q,new A.R(B.ai,q,q,v,q,q,B.z),q,q,q,B.cL,q,q,q)
w.push(A.w(A.a([A.h("PARA QUE EVENTO",q,q,q,q,B.aH,q,q),B.M,v],x),B.D,B.h,B.j))
v=r.gDn()
w.push(A.w(A.a([A.h("PESSOAS",q,q,q,q,B.aH,q,q),B.M,new E.a_b("",v,"",new C.bWh(r),q)],x),B.D,B.h,B.j))
v=$.d7A()
u=r.gRu(0).a.a
if(u.length===0)u=q
t=A.a(["Sem fim"],y.s)
B.e.n(t,v)
s=r.gRt().a.a
if(s.length===0)s="Sem fim"
w.push(new A.q5(A.a([new A.jy("COME\xc7A \xc0S",v,u,new C.bWi(r),"14:00"),new A.jy("ACABA \xc0S",t,s,new C.bWj(r),q)],y.I),q))
s=r.gzu()
w.push(A.w(A.a([A.h("O QUE PROCURAS",q,q,q,q,B.aH,q,q),B.M,new E.ui(s,"O que procuras",4,q,q)],x),B.D,B.h,B.j))
w.push(D.cde)
x=r.w
v=x?q:new C.bWk(r,d)
return E.aWD(d,w,new E.Hk("Cancelar pedido",v,"Guardar",x?q:new C.bWl(r),1,q),new E.Hy("Editar pedido","Pedido de or\xe7amento, "+p,q))}}
C.OU.prototype={
P(){return new C.aHC(D.bAh)}}
C.aHC.prototype={
aXr(d){return B.cd[A.dV(d)-1]+" "+A.aw(d)+" "+B.b5[A.an(d)-1]},
arU(d,e){return A.aB(d)===A.aB(e)&&A.an(d)===A.an(e)&&A.aw(d)===A.aw(e)},
ga2L(){var x=this.e
return x===$?this.e=this.a.r:x},
gTV(){var x=this.f
return x===$?this.f=this.a.x!=null:x},
gnL(){var x,w,v=this,u=v.r
if(u===$){x=v.a.x
x=x==null?"":B.l.a5(x,0)
w=$.ac()
v.r!==$&&A.b0()
u=v.r=new A.aJ(new A.bJ(x,B.aG,B.aA),w)}return u},
gzu(){var x,w=this.w
if(w===$){x=this.a.w
if(x==null)x=""
w=this.w=new A.aJ(new A.bJ(x,B.aG,B.aA),$.ac())}return w},
af(){this.ar()
this.Tf()},
Tf(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$Tf=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:j=A.a([],y.g)
v=3
o=$.Q().b
o===$&&A.b()
n=o.gbr().e.a
n=n==null?null:n.r
s=n==null?null:n.a
o=o.S("bookings").ak(0,"event_date")
n=s
x=6
return A.d(o.U("partner_id",n==null?"":n).dO("status",["awaiting_deposit","confirmed"]),$async$Tf)
case 6:r=e
for(o=J.ag(r);o.q();){q=o.gD(o)
n=J.i(q,"event_date")
p=A.cQ(A.o(n==null?"":n))
if(p!=null)J.ba(j,p)}v=1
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
k=A.V(new A.a6(A.a([new A.T(A.bm(A.aB(l),A.an(l),A.aw(l)-1),"Dia antes"),new A.T(A.bm(A.aB(l),A.an(l),A.aw(l)+1),"Dia a seguir"),new A.T(A.bm(A.aB(l),A.an(l),A.aw(l)+7),"Uma semana depois"),new A.T(A.bm(A.aB(l),A.an(l),A.aw(l)+14),"Duas semanas depois")],y.r),new C.bVC(t,new A.aa(o,0,!1),j),n),n.i("z.E"))
if(!B.e.bS(k,new C.bVD(t)))B.e.ed(k,0,new A.T(t.a.r,"O dia que propuseste"))
if(t.c!=null)t.p(new C.bVE(t,k))
return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Tf,w)},
m(){var x=this.gnL(),w=$.ac()
x.a0$=w
x.X$=0
x=this.gzu()
x.a0$=w
x.X$=0
this.a8()},
kQ(d,e){return this.bi6(d,e)},
bi6(d,e){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p
var $async$kQ=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(s.x){x=1
break}s.p(new C.bVF(s))
u=4
x=7
return A.d(d.$0(),$async$kQ)
case 7:r=s.c
if(r==null){x=1
break}r.O(y.q).f.a3(A.c3(null,null,null,null,null,B.x,null,A.h(e,null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))
r=s.c
r.toString
A.ao(r,!1).ap(!0)
u=2
x=6
break
case 4:u=3
p=t.pop()
if(s.c==null){x=1
break}s.p(new C.bVG(s))
s.c.O(y.q).f.a3(A.c3(null,null,null,null,null,B.x,null,A.h("N\xe3o foi poss\xedvel guardar. Tenta novamente.",null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$kQ,w)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gnL(),f=B.f.B(g.a.a)
f=A.aS(f," ","")
x=A.fi(A.aS(f,",","."))
w=B.e.gI(i.a.d.split(" "))
f=i.a
v=f.e
u=A.a5(22)
t=y.p
u=A.x(h,A.H(A.a([A.X(A.w(A.a([F.abI,B.aE,A.h(i.aXr(f.f),h,h,h,h,B.a3,h,h)],t),B.G,B.h,B.j),1),A.x(h,F.abJ,B.q,h,h,new A.R(B.eY,h,h,A.a5(999),h,h,B.z),h,h,h,B.dU,h,h,h)],t),B.u,B.h,B.j,0,h),B.q,h,h,new A.R(B.ai,h,h,u,h,h,B.z),h,h,h,B.j3,h,h,h)
f=A.a5(22)
s=A.a([],t)
for(r=0;q=i.d,p=q.length,r<p;++r){p=r===p-1?h:B.h9
q=q[r]
o=q.a
q=A.w(A.a([A.h(B.cd[A.dV(o)-1]+" "+A.aw(o)+" "+B.b5[A.an(o)-1],h,h,h,h,B.a3,h,h),A.h(q.b,h,h,h,h,B.J,h,h)],t),B.G,B.h,B.I)
o=i.d[r].a
n=i.e
if(n===$){n=i.e=i.a.r
m=n}else m=n
l=A.aB(o)===A.aB(n)&&A.an(o)===A.an(n)&&A.aw(o)===A.aw(n)?B.S:B.at
if(A.aB(o)===A.aB(m)&&A.an(o)===A.an(m)&&A.aw(o)===A.aw(m))k=h
else{j=new A.be(K.kN,1.5,B.ah,-1)
k=new A.dF(j,j,j,j)}o=A.aB(o)===A.aB(m)&&A.an(o)===A.an(m)&&A.aw(o)===A.aw(m)?B.qT:h
s.push(A.d0(B.bv,A.x(h,A.H(A.a([new A.bu(1,B.ak,q,h),A.x(h,o,B.q,h,h,new A.R(l,h,k,h,h,h,B.aq),h,24,h,h,h,h,24)],t),B.u,B.h,B.j,0,h),B.q,h,B.cS,new A.R(h,h,p,h,h,h,B.z),h,h,h,h,h,h,h),B.a2,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.bVM(i,r),h,h,h,h,h,h,!1,B.aZ))}f=A.x(h,A.w(s,B.u,B.h,B.j),B.q,h,h,new A.R(B.ai,h,h,f,h,h,B.z),h,h,h,B.cL,h,h,h)
f=A.w(A.a([A.h("DIAS LIVRES NA TUA AGENDA",h,h,h,h,B.aH,h,h),B.M,f],t),B.D,B.h,B.j)
s=i.a.y
s=A.a([s==null?"Mesmo pre\xe7o":"Mesmo pre\xe7o, "+A.aI(s,!1),"Outro pre\xe7o"],y.s)
q=i.gTV()?1:0
q=A.a([new E.PM(s,q,new C.bVN(i),h)],t)
if(i.gTV()){s=A.a5(26)
p=A.aX(B.y,1.5)
B.e.n(q,A.a([B.M,A.x(h,A.H(A.a([F.abr,B.af,A.X(A.cu(h,B.a9,!1,h,!0,B.x,h,A.cy(),g,h,h,h,h,h,2,F.Q7,B.a2,!0,h,!0,h,!1,h,B.aF,h,h,h,h,B.hI,h,h,h,1,h,h,!1,"\u2022",h,new C.bVO(i),h,h,h,!1,h,h,!1,h,!0,h,B.ap,h,h,h,h,h,h,h,h,h,h,h,B.bS,!0,B.ax,h,B.b8,h,h,h,h),1),F.abD],t),B.u,B.h,B.j,0,h),B.q,h,h,new A.R(B.t,h,p,s,h,h,B.z),h,52,h,B.ft,h,h,h)],t))}g=A.w(q,B.D,B.h,B.j)
g=A.w(A.a([A.h("PRE\xc7O",h,h,h,h,B.aH,h,h),B.M,g],t),B.D,B.h,B.j)
s=i.gzu()
t=A.a([new E.Ov("Enviado, por responder","Enquanto "+w+" n\xe3o responder, podes mudar o dia ou cancelar.",h),u,f,g,A.w(A.a([A.h("MENSAGEM PARA "+w.toUpperCase(),h,h,h,h,B.aH,h,h),B.M,new E.ui(s,h,2,h,h)],t),B.D,B.h,B.j),A.h("Se "+w+" aceitar, o dia do pedido muda para este. O dia do evento n\xe3o muda sozinho.",h,h,h,h,B.bU,h,h)],t)
g=i.x
f=g?h:new C.bVP(i)
if(!g)if(i.gTV())g=x==null||x<=0
else g=!1
else g=!0
return E.aWD(d,t,new E.Hk("Cancelar",f,"Guardar",g?h:new C.bVQ(i,x),1,h),new E.Hy("Editar outro dia",v,h))}}
C.bA4.prototype={}
C.a8N.prototype={
P(){return new C.aPx()}}
C.aPx.prototype={
af(){this.ar()
this.A6()},
A6(){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r,q,p
var $async$A6=A.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r=$.Q().b
r===$&&A.b()
x=6
return A.d(r.S("quote_requests").ak(0,"id, status, people, message, event_date, location, cancelled_at, package_snapshot, start_time, end_time, created_at").U("wedding_id",t.a.c).U("partner_id",t.a.d).cI(0,"created_at",!1).ha(1).cj(),$async$A6)
case 6:s=e
if(t.c!=null)t.p(new C.cwM(t,s))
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
A9(d,e,f){return this.bi3(d,e,f)},
bi3(d,e,f){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$A9=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.p(new C.cwN(r))
u=4
q=$.Q().b
q===$&&A.b()
x=7
return A.d(q.aG(d,e,y.z),$async$A9)
case 7:x=8
return A.d(r.A6(),$async$A9)
case 8:q=r.c
if(q!=null)q.O(y.q).f.a3(A.c3(null,null,null,null,null,B.x,null,A.h(f,null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 4:u=3
o=t.pop()
q=r.c
if(q!=null)q.O(y.q).f.a3(D.a9y)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new C.cwO(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$A9,w)},
b8f(d){var x=J.a7(d),w=x.h(d,"event_date"),v=A.cQ(A.o(w==null?"":w))
if(v!=null)return B.cd[A.dV(v)-1]+" "+A.aw(v)+" "+B.b5[A.an(v)-1]
x=A.y(x.h(d,"location"))
x=x==null?null:B.f.B(x)
return x==null?"":x},
UR(d){var x,w="location",v=J.a7(d),u=v.h(d,"event_date"),t=A.cQ(A.o(u==null?"":u))
u=A.a([],y.s)
if(t!=null)u.push(B.cd[A.dV(t)-1]+" "+A.aw(t)+" "+B.b5[A.an(t)-1])
x=A.y(v.h(d,w))
x=x==null?null:B.f.B(x).length!==0
if(x===!0)u.push(B.f.B(A.a0(v.h(d,w))))
return B.e.Z(u,", ")},
t(b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8="package_snapshot",a9="Pedido de or\xe7amento",b0=a6.d
if(b0==null)return B.lr
x=J.a7(b0)
w=A.a0(x.h(b0,"id"))
v=x.h(b0,"cancelled_at")==null
u=y.f
t=u.b(x.h(b0,a8))?u.a(x.h(b0,a8)):a7
u=t==null
s=!u
r=x.h(b0,"created_at")
q=A.cQ(A.o(r==null?"":r))
p=A.y(x.h(b0,"status"))
if(p==null)p="pending"
if(s)r=(p==="pending"||p==="viewed")&&q!=null&&new A.aa(Date.now(),0,!1).fV(q.cY().di(1728e8))
else r=!1
o=r?"expired":p
if(v)n=o==="pending"||o==="viewed"||o==="proposal_sent"
else n=!1
if(v)m=o==="pending"||o==="viewed"
else m=!1
r=A.az(x.h(b0,"people"))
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
if(!v)e=D.a77
else{switch(o){case"proposal_sent":x=a6.a.e?D.bS5:D.bS0
break
case"accepted":x=D.bSj
break
case"expired":x=new A.T(s?"Sem resposta em 48 h":"Expirado",D.eg)
break
case"declined":x=new A.T(a6.a.e?"Recusado":"Recusado pelo parceiro",D.eg)
break
default:if(a6.a.e)x=D.Hq
else{x=s?"\xc0 espera do parceiro, at\xe9 48 h":"Enviado, \xe0 espera da resposta"
x=new A.T(x,s?D.kH:D.eg)}break}e=x}d=e.a
a0=a7
a1=e.b
a0=a1
a2=d
a3=A.a([],y.l)
x=!a6.e
if(x&&a6.a.e&&m){a3.push(new C.ip("Recusar",new C.cwQ(a6,w),!1))
if(s)a3.push(new C.ip("Aceitar",new C.cwR(a6,w),!0))
else a3.push(new C.ip("Enviar proposta",new C.cwS(a6,b1,w,b0,f,g,l,k),!0))}else if(x&&!a6.a.e&&n){if(s)a3.push(new C.ip("Cancelar pedido",new C.cwT(a6,w),!1))
a3.push(new C.ip("Editar pedido",new C.cwU(a6,b1,w,b0,l,k,o,i,h),!1))}x=s?B.Ei:B.or
v=a6.a.y
u=s?"Pedido de reserva":a9
r=a6.UR(b0).length===0?a7:a6.UR(b0)
a4=A.a([],y.L)
if(l!=null)a4.push(new A.T("Pessoas",A.o(l)))
if(g!=null)a4.push(new A.T("Hora",g))
if(o==="expired"&&s)a5=a6.a.e?"N\xe3o respondeste em 48 h e o pedido ficou sem efeito.":"O parceiro n\xe3o respondeu em 48 h e o pedido ficou sem efeito. Se pagaste ao pedir, o valor \xe9 libertado no cart\xe3o."
else if(k==null||k.length===0)a5=s&&m&&!a6.a.e?"Se n\xe3o aceitar em 48 h, o pedido fica sem efeito e o sinal \xe9 libertado.":a7
else a5="\xab"+k+"\xbb"
return C.mf(a3,a7,v,u,x,a7,a5,a7,a4,a2,r,f,a0)}}
C.blk.prototype={
$3$1(d,e,f,g){return N.dcZ(d,null,!1,null,null,e,f,g)},
$1(d){var x=y.z
return this.$3$1(d,y.S,x,x)}}
var z=a.updateTypes(["E<~>()","OW(K)","OU(K)"])
C.cOI.prototype={
$2(d,e){return J.mb(this.a,new C.cOJ(d,e))},
$S:453}
C.cOJ.prototype={
$1(d){var x=J.a7(d)
return J.p(x.h(d,"type"),this.a)&&J.p(x.h(d,"status"),this.b)},
$S:59}
C.bLx.prototype={
$0(){var x,w=this.b
w.w=this.c
x=this.a
w.x=x.c
w.y=x.b
w.z=x.a},
$S:0}
C.bLy.prototype={
$1(d){return d.a===this.a.a.d},
$S:95}
C.bLz.prototype={
$1(d){return d.length!==0},
$S:6}
C.bLA.prototype={
$0(){var x=this,w=x.b
if(w.length===0)w=x.c
return A.QX(x.a,x.d,w,null,null)},
$S:0}
C.bLB.prototype={
$0(){var x=null,w=this.a.O(y.q).f,v=this.b
w.a3(A.c3(x,x,x,x,x,B.x,x,A.h(v==null?"Podes pagar mais tarde nas Reservas.":"Podes pagar at\xe9 "+A.aw(v)+" "+B.b5[A.an(v)-1]+", nas Reservas.",x,x,x,x,x,x,x),x,B.U,x,x,x,x,x,x,x,x,x,x))},
$S:0}
C.bLC.prototype={
$0(){var x=this,w=null,v=x.a.x
v.toString
v=A.a0(J.i(v,"id"))
A.af(x.b).ah("/pay",new A.oB(v,x.c,"final_payment",x.d,w,w,w,!1,w,w,w,w,w,w,w),y.X)},
$S:0}
C.bLD.prototype={
$0(){return A.af(this.a).ah("/partner-requests",null,y.X)},
$S:0}
C.bOX.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bOV.prototype={
$0(){return this.a.e=!0},
$S:0}
C.bOW.prototype={
$0(){return this.a.e=!1},
$S:0}
C.bOY.prototype={
$0(){return this.a.zf("cancel_booking_change",A.S(["p_id",this.b],y.N,y.z),"Cancelado.")},
$S:0}
C.bOZ.prototype={
$0(){return this.a.rv(this.b)},
$S:0}
C.bP_.prototype={
$0(){return this.a.zf("respond_booking_change",A.S(["p_id",this.b,"p_accept",!1],y.N,y.z),"Recusaste.")},
$S:0}
C.bP0.prototype={
$0(){return this.a.zf("respond_booking_change",A.S(["p_id",this.b,"p_accept",!0],y.N,y.z),"Aceite.")},
$S:0}
C.cJY.prototype={
$0(){return this.a.$1(J.i(this.b,this.c))},
$S:0}
C.cJZ.prototype={
$0(){return this.a},
$S:281}
C.cK_.prototype={
$1(d){var x=J.a7(d)
if(x.h(d,"cancelled_at")==null)x=J.p(x.h(d,"status"),"pending")||J.p(x.h(d,"status"),"viewed")
else x=!1
return x},
$S:40}
C.b1R.prototype={
$2(d,e){var x=null
return A.x(x,A.H(A.a([A.X(A.h(d,x,x,x,x,B.J,x,x),1),A.h(e,x,x,x,x,B.bx,x,x)],y.p),B.u,B.h,B.j,0,x),B.q,x,x,O.pV,x,x,x,B.f0,x,x,x)},
$S:127}
C.cYt.prototype={
$1(d){var x=this
return new C.OW(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,null)},
$S:z+1}
C.bW7.prototype={
$0(){return this.a.w=!0},
$S:0}
C.bW8.prototype={
$0(){return this.a.w=!1},
$S:0}
C.bWh.prototype={
$1(d){var x=this.a
return x.p(new C.bWg(x,d))},
$S:10}
C.bWg.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bWi.prototype={
$1(d){var x=this.a
return x.p(new C.bWf(x,d))},
$S:3}
C.bWf.prototype={
$0(){var x=this.b
this.a.gRu(0).sbx(0,x)
return x},
$S:0}
C.bWj.prototype={
$1(d){var x=this.a
return x.p(new C.bWe(x,d))},
$S:3}
C.bWe.prototype={
$0(){var x=this.a.gRt(),w=this.b
if(w==="Sem fim")w=""
x.sbx(0,w)
return w},
$S:0}
C.bWk.prototype={
$0(){var x=0,w=A.n(y.H),v,u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.d(A.hu(!0,new C.bWc(t),u.b,y.y),$async$$0)
case 3:if(e!==!0||t.c==null){x=1
break}x=4
return A.d(t.kQ(new C.bWd(t),"Pedido cancelado."),$async$$0)
case 4:case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
C.bWc.prototype={
$1(d){var x=null
return new A.f9(D.ch3,A.h(this.a.a.d+" \xe9 avisado. Se havia sinal cativo, \xe9 libertado.",x,x,x,x,x,x,x),A.a([new A.ap(A.cY(B.zG,x,x,new C.bW9(d),x,x),x),new A.ap(A.bG(D.cg3,new C.bWa(d),x),x)],y.p),x)},
$S:19}
C.bW9.prototype={
$0(){return A.ao(this.a,!1).ap(!1)},
$S:0}
C.bWa.prototype={
$0(){return A.ao(this.a,!1).ap(!0)},
$S:0}
C.bWd.prototype={
$0(){var x=$.Q().b
x===$&&A.b()
return x.aG("cancel_quote_request",A.S(["p_id",this.a.a.c],y.N,y.z),y.H)},
$S:128}
C.bWl.prototype={
$0(){var x=this.a
return x.kQ(new C.bWb(x),"Pedido atualizado.")},
$S:0}
C.bWb.prototype={
$0(){var x,w,v,u,t,s=$.Q().b
s===$&&A.b()
x=this.a
w=x.a.c
v=x.gDn()
u=B.f.B(x.gzu().a.a)
if(u.length===0)u=null
t=B.f.B(x.gRu(0).a.a)
if(t.length===0)t=null
x=B.f.B(x.gRt().a.a)
return s.aG("update_quote_request",A.S(["p_id",w,"p_people",v,"p_message",u,"p_start",t,"p_end",x.length===0?null:x],y.N,y.z),y.H)},
$S:128}
C.cYn.prototype={
$1(d){var x=this
return new C.OU(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,null)},
$S:z+2}
C.bVC.prototype={
$1(d){return d.a.fV(this.b)&&!B.e.bS(this.c,new C.bVB(this.a,d))},
$S:278}
C.bVB.prototype={
$1(d){return this.a.arU(d,this.b.a)},
$S:98}
C.bVD.prototype={
$1(d){var x=this.a
return x.arU(d.a,x.a.r)},
$S:278}
C.bVE.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bVF.prototype={
$0(){return this.a.x=!0},
$S:0}
C.bVG.prototype={
$0(){return this.a.x=!1},
$S:0}
C.bVM.prototype={
$0(){var x=this.a
return x.p(new C.bVL(x,this.b))},
$S:0}
C.bVL.prototype={
$0(){var x=this.a
return x.e=x.d[this.b].a},
$S:0}
C.bVN.prototype={
$1(d){var x=this.a
return x.p(new C.bVK(x,d))},
$S:10}
C.bVK.prototype={
$0(){return this.a.f=this.b===1},
$S:0}
C.bVO.prototype={
$1(d){return this.a.p(new C.bVJ())},
$S:3}
C.bVJ.prototype={
$0(){},
$S:0}
C.bVP.prototype={
$0(){var x=this.a
return x.kQ(new C.bVI(x),"Cancelado.")},
$S:0}
C.bVI.prototype={
$0(){var x=$.Q().b
x===$&&A.b()
return x.aG("cancel_booking_change",A.S(["p_id",this.a.a.c],y.N,y.z),y.H)},
$S:128}
C.bVQ.prototype={
$0(){var x=this.a
return x.kQ(new C.bVH(x,this.b),"Outro dia atualizado.")},
$S:0}
C.bVH.prototype={
$0(){var x,w,v,u,t,s,r=$.Q().b
r===$&&A.b()
x=this.a
w=x.a.c
v=x.ga2L()
u=B.f.aP(B.k.k(A.an(x.ga2L())),2,"0")
t=B.f.aP(B.k.k(A.aw(x.ga2L())),2,"0")
s=B.f.B(x.gzu().a.a)
if(s.length===0)s=null
x=x.gTV()?this.b:0
return r.aG("update_booking_change",A.S(["p_id",w,"p_to",""+A.aB(v)+"-"+u+"-"+t,"p_message",s,"p_price",x],y.N,y.z),y.H)},
$S:128}
C.cwM.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cwN.prototype={
$0(){return this.a.e=!0},
$S:0}
C.cwO.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cwQ.prototype={
$0(){return this.a.A9("decline_quote_request",A.S(["p_quote_request_id",this.b],y.N,y.z),"Pedido recusado.")},
$S:0}
C.cwR.prototype={
$0(){return this.a.A9("accept_package_request",A.S(["p_quote_request_id",this.b],y.N,y.z),"Pedido aceite.")},
$S:0}
C.cwS.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:r=v.a
q=r.a
p=q.c
q=q.f
u=v.d
t=r.b8f(u)
u=A.a([r.UR(u)],y.s)
s=v.f
if(s!=null)u.push(s)
s=v.r
if(s!=null)u.push(A.o(s)+" pessoas")
x=4
return A.d(E.a0h(v.b,q,p,t,null,v.c,new A.a6(u,new C.cwP(),y.U).Z(0,", "),v.w,v.e),$async$$0)
case 4:x=e?2:3
break
case 2:x=5
return A.d(r.A6(),$async$$0)
case 5:case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
C.cwP.prototype={
$1(d){return d.length!==0},
$S:6}
C.cwT.prototype={
$0(){return this.a.A9("cancel_quote_request",A.S(["p_id",this.b],y.N,y.z),"Pedido cancelado.")},
$S:0}
C.cwU.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=v.a
s=t.a
r=s.f
q=s.r
if(q==null)q="Evento"
s=s.w
if(s==null)s=t.UR(v.d)
u=v.e
if(u==null){t.a.toString
u=null}if(u==null)u=1
t.a.toString
x=4
return A.d(C.cYs(v.b,v.x,s,null,q,v.r==="proposal_sent",v.f,r,u,v.c,v.w),$async$$0)
case 4:x=e?2:3
break
case 2:x=5
return A.d(t.A6(),$async$$0)
case 5:case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1};(function installTearOffs(){var x=a._instance_0u
x(C.acE.prototype,"ga5A","TL",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.O,[C.ks,C.jF,C.kH,C.ip,C.bA4,C.blk])
x(A.cz,[C.cOI,C.b1R])
x(A.bx,[C.cOJ,C.bLy,C.bLz,C.cK_,C.cYt,C.bWh,C.bWi,C.bWj,C.bWc,C.cYn,C.bVC,C.bVB,C.bVD,C.bVN,C.bVO,C.cwP])
w(C.a1k,A.dG)
w(C.acE,A.dz)
x(A.bR,[C.bLx,C.bLA,C.bLB,C.bLC,C.bLD,C.bOX,C.bOV,C.bOW,C.bOY,C.bOZ,C.bP_,C.bP0,C.cJY,C.cJZ,C.bW7,C.bW8,C.bWg,C.bWf,C.bWe,C.bWk,C.bW9,C.bWa,C.bWd,C.bWl,C.bWb,C.bVE,C.bVF,C.bVG,C.bVM,C.bVL,C.bVK,C.bVJ,C.bVP,C.bVI,C.bVQ,C.bVH,C.cwM,C.cwN,C.cwO,C.cwQ,C.cwR,C.cwS,C.cwT,C.cwU])
x(A.I,[C.RX,C.OW,C.OU,C.a8N])
x(A.Z,[C.aFv,C.aHD,C.aHC,C.aPx])
w(C.apl,A.F)
w(C.IW,A.fm)})()
A.bC(b.typeUniverse,JSON.parse('{"a1k":{"I":[],"e":[],"f":[]},"acE":{"Z":["a1k"]},"RX":{"I":[],"e":[],"f":[]},"aFv":{"Z":["RX"]},"apl":{"F":[],"e":[],"f":[]},"OW":{"I":[],"e":[],"f":[]},"OU":{"I":[],"e":[],"f":[]},"aHD":{"Z":["OW"]},"aHC":{"Z":["OU"]},"a8N":{"I":[],"e":[],"f":[]},"aPx":{"Z":["a8N"]}}'))
var y=(function rtii(){var x=A.A
return{M:x("E<t<hX>>"),l:x("r<ip>"),g:x("r<aa>"),r:x("r<+(aa,c)>"),L:x("r<+(c,c)>"),s:x("r<c>"),I:x("r<jy>"),p:x("r<e>"),R:x("r<kH>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dI"),S:x("fg<@>"),o:x("+booked,bookingIds,pending,rows(U,t<c>,u,t<kH>)"),N:x("c"),_:x("a6<+(aa,c)>"),U:x("a6<c>"),q:x("dh"),y:x("C"),z:x("@"),O:x("t<@>?"),X:x("O?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Lm=new C.blk()
D.kH=new C.IW(0,"pending")
D.akd=new C.IW(1,"urgent")
D.kI=new C.IW(2,"done")
D.kJ=new C.IW(3,"doneLine")
D.eg=new C.IW(4,"neutral")
D.bAt=x([],A.A("r<jF>"))
D.LQ=new C.ks(!1,D.bAt)
D.av5=new A.Y(4,3,4,8)
D.aEt=new A.aZ(B.hr,20,B.t,null,null,null)
D.aEI=new A.aZ(B.cB,14,B.a_,null,null,null)
D.aDn=new A.b5(57489,"HeroiconsSolid",null,!1)
D.aFl=new A.aZ(D.aDn,16,B.S,null,null,null)
D.aFs=new A.aZ(B.hr,12,B.ca,null,null,null)
D.l6=x([],y.l)
D.bAF=x([],y.R)
D.bAh=x([],y.r)
D.bS0=new A.T("Proposta recebida",D.kI)
D.bS5=new A.T("Proposta enviada",D.eg)
D.bSj=new A.T("Aceite",D.kI)
D.bSk=new A.T("Aceite",D.kJ)
D.a77=new A.T("Cancelado",D.eg)
D.Hq=new A.T("Por responder",D.kH)
D.bT5=new A.T("Recusado",D.eg)
D.bVv=new A.CG([null,B.dQ,B.dS,B.dS,null])
D.bVw=new A.CG([B.S,B.dQ,B.dS,B.dS,null])
D.bVx=new A.CG([null,B.eY,B.ca,B.a_,null])
D.ch9=new A.D("Ainda n\xe3o h\xe1 uma reserva aceite nesta conversa.",null,null,null,null,null,null,null,null,null)
D.a9t=new A.bM(D.ch9,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.caA=new A.D("N\xe3o foi poss\xedvel concluir. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.a9y=new A.bM(D.caA,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.cjk=new A.D("N\xe3o foi poss\xedvel enviar o anexo. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.a9z=new A.bM(D.cjk,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.c4E=new A.P(!0,B.a_,null,null,null,null,12,B.b7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cde=new A.D("O dia e o local v\xeam do evento: mudam-se nas Defini\xe7\xf5es do evento.",null,B.bU,null,null,null,null,null,null,null)
D.cg3=new A.D("Cancelar pedido",null,null,null,null,null,null,null,null,null)
D.ch3=new A.D("Cancelar o pedido?",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["hGS46MxrXaiqPn8GftoZDzjtsfo="]=a.current})($__dart_deferred_initializers__);