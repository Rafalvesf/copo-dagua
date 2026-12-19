((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cIT(d,e){return C.dKY(d,e)},
dKY(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cIT=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aE("create_pay_request",A.S(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cIT)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.h(s,"result"),"ok")){r=A.p(J.h(s,"id"))
q=A.p(J.h(s,"code"))
p=A.cM(A.p(J.h(s,"expires_at")))
p=p==null?null:p.cW()
if(p==null)p=new A.aa(Date.now(),0,!1).dK(6e8)
v=new A.Z2(null,new C.aw0(r,q,p))
x=1
break}r=r.b(s)?A.p(J.h(s,"result")):"error"
v=new A.Z2(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.Z2("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cIT,w)},
cI4(d){return C.dKh(d)},
dKh(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cI4=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.P().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aE("cancel_pay_request",A.S(["p_id",d],y.N,s),s),$async$cI4)
case 6:v=1
x=5
break
case 3:v=2
q=u.pop()
x=5
break
case 2:x=1
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$cI4,w)},
dMU(d,e){var x=$.P().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.LW(0,"pay-request-"+d,B.yv).NP(new C.cL2(e),B.GJ,new G.FE(H.yf,"id",d),"public","pay_requests").PD(0)},
cO0(d){return C.dO7(d)},
dO7(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cO0=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aE("pay_request_info",A.S(["p_code",d],y.N,q),q),$async$cO0)
case 7:s=f
if(!y.f.b(s)){v=D.a1Z
x=1
break}r=A.p(J.h(s,"result"))
q=A.x(J.h(s,"id"))
p=J.h(s,"merchant")
p=A.p(p==null?"":p)
o=A.aC(J.h(s,"amount_cents"))
o=o==null?null:B.l.F(o)
if(o==null)o=0
n=A.x(J.h(s,"description"))
v=new C.a6j(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a1Z
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cO0,w)},
alr(d){return C.dLl(d)},
dLl(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$alr=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.P().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f2("event-pay",d),$async$alr)
case 7:s=f
r=s.a
o=y.N
n=y.z
o=y.f.b(r)?J.h_(r,o,n):A.S(["error","unknown_error"],o,n)
v=o
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.a9(l)
if(o instanceof A.pp){q=o
p=q.b
o=y.N
n=y.z
o=y.f.b(p)?J.h_(p,o,n):A.S(["error","unknown_error"],o,n)
v=o
x=1
break}else{o=A.S(["error","network"],y.N,y.z)
v=o
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$alr,w)},
aw0:function aw0(d,e,f){this.a=d
this.b=e
this.c=f},
cL2:function cL2(d){this.a=d},
a6j:function a6j(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cSD(d){return C.dOO(d)},
dOO(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cSD=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aE("scan_qr",A.S(["p_token",b0],y.N,o),o),$async$cSD)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.H1
x=1
break}o=A.p(J.h(s,"result"))
n=A.x(J.h(s,"scan_id"))
m=A.x(J.h(s,"name"))
l=A.x(J.h(s,"avatar_url"))
r=A.a([],y.E)
k=y.g
j=k.a(J.h(s,"items"))
j=J.al(j==null?B.ai:j)
while(j.q()){q=j.gD(j)
if(p.b(q)){i=q
h=J.a6(i)
g=h.h(i,"ticket")
f=A.p(h.h(i,"kind"))
e=A.p(h.h(i,"wedding_id"))
d=A.x(h.h(i,"booking_id"))
a0=h.h(i,"event")
a0=A.p(a0==null?"Evento":a0)
a1=h.h(i,"date")
a1=A.cM(A.p(a1==null?"":a1))
a2=A.x(h.h(i,"booking_number"))
a3=A.aC(h.h(i,"people"))
a3=a3==null?null:B.l.F(a3)
a4=J.o(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.x(J.h(g,"status")):null
if(a5){a5=A.aC(J.h(g,"quantity"))
a5=a5==null?null:B.l.F(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cM(A.p(a7==null?"":a7))
a7=a7==null?null:a7.cW()
J.o(h.h(i,"can_charge"),!0)
J.bf(r,new C.ayR(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.x(J.h(s,"mode"))
if(p==null){p=k.a(J.h(s,"items"))
p=p==null?null:J.dM(p)
p=p===!0?"entry":"profile"}k=A.x(J.h(s,"profile_id"))
v=new C.G7(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cQ){v=D.H1
x=1
break}else{v=D.H1
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cSD,w)},
aW8(d,e){return C.dON(d,e)},
dON(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aW8=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.P().b
p===$&&A.b()
x=10
return A.d(p.aE("scan_booking_arrival",A.S(["p_scan",d,"p_booking",e.c],r,q),q),$async$aW8)
case 10:o=g
x=8
break
case 9:p=$.P().b
p===$&&A.b()
x=11
return A.d(p.aE("scan_check_in",A.S(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aW8)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.Z0(null,"error")
x=1
break}r=A.p(J.h(s,"result"))
q=J.h(s,"arrived_at")
if(q==null)q=J.h(s,"checked_in_at")
q=A.cM(A.p(q==null?"":q))
q=q==null?null:q.cW()
v=new A.Z0(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.Z0(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aW8,w)},
ayR:function ayR(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n},
G7:function G7(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d_v(d){return B.f.aP(B.j.k(A.hn(d)),2,"0")+":"+B.f.aP(B.j.k(A.h8(d)),2,"0")},
d9q(d){return new C.G8(d,null)},
dpF(){return new C.Dk(null)},
dwj(d){return new C.Fq(d,null)},
dDq(d){var x
switch(d){case"expired":x="Este QR expirou. Pede ao parceiro para mostrar outro."
break
case"used":x="Este QR j\xe1 foi usado por outra pessoa."
break
case"own_request":x="N\xe3o podes pagar uma cobran\xe7a tua."
break
case"not_found":x="Este QR n\xe3o \xe9 v\xe1lido."
break
case"declined":x="O cart\xe3o foi recusado. Experimenta outro."
break
case"network":x="Sem liga\xe7\xe3o. Verifica a internet e tenta outra vez."
break
default:x=A.aVT(d)
break}return x},
dDs(d){var x
switch(d){case"paid":x="Pago"
break
case"expired":x="QR expirado"
break
case"used":x="QR j\xe1 usado"
break
case"own_request":x="\xc9 a tua cobran\xe7a"
break
case"not_found":x="QR inv\xe1lido"
break
default:x="Sem liga\xe7\xe3o"
break}return x},
dDr(d){var x
switch(d){case"paid":x="J\xe1 pagaste esta conta."
break
case"expired":x="Este QR j\xe1 n\xe3o est\xe1 v\xe1lido. Pede ao parceiro para mostrar um novo."
break
case"used":x="Outra pessoa j\xe1 pagou ou est\xe1 a pagar com este QR."
break
case"own_request":x="N\xe3o podes pagar uma cobran\xe7a tua. Mostra este QR ao cliente para ele pagar."
break
case"not_found":x="Este QR n\xe3o \xe9 de uma cobran\xe7a da \xc0 Nossa!"
break
default:x="N\xe3o foi poss\xedvel abrir o pagamento. Verifica a liga\xe7\xe3o e tenta outra vez."
break}return x},
ajJ:function ajJ(d,e){this.c=d
this.a=e},
Hc:function Hc(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
G8:function G8(d,e){this.c=d
this.a=e},
aOQ:function aOQ(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cvU:function cvU(d,e){this.a=d
this.b=e},
cvV:function cvV(d,e,f){this.a=d
this.b=e
this.c=f},
cw1:function cw1(d){this.a=d},
cw0:function cw0(d){this.a=d},
cw_:function cw_(d){this.a=d},
cvZ:function cvZ(d){this.a=d},
cvY:function cvY(d,e){this.a=d
this.b=e},
cvW:function cvW(d,e,f){this.a=d
this.b=e
this.c=f},
cvX:function cvX(d){this.a=d},
wm:function wm(d,e,f){this.c=d
this.d=e
this.a=f},
wb:function wb(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bMv:function bMv(){},
Dk:function Dk(d){this.a=d},
ack:function ack(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bOA:function bOA(d,e){this.a=d
this.b=e},
bOt:function bOt(d){this.a=d},
bOu:function bOu(d){this.a=d},
bOv:function bOv(d,e){this.a=d
this.b=e},
bOH:function bOH(d,e){this.a=d
this.b=e},
bOG:function bOG(){},
bOI:function bOI(d,e){this.a=d
this.b=e},
bOz:function bOz(d,e){this.a=d
this.b=e},
bOF:function bOF(d){this.a=d},
bOD:function bOD(d){this.a=d},
bOE:function bOE(d,e){this.a=d
this.b=e},
bOr:function bOr(){},
bOp:function bOp(d){this.a=d},
bOq:function bOq(d){this.a=d},
bOs:function bOs(d){this.a=d},
bOy:function bOy(d){this.a=d},
bOJ:function bOJ(d){this.a=d},
bOw:function bOw(d){this.a=d},
bOx:function bOx(d,e){this.a=d
this.b=e},
bOC:function bOC(){},
bOB:function bOB(d){this.a=d},
Fq:function Fq(d,e){this.c=d
this.a=e},
ag2:function ag2(){this.c=this.a=this.d=null},
clv:function clv(d){this.a=d},
clw:function clw(d,e){this.a=d
this.b=e},
clt:function clt(d){this.a=d},
clu:function clu(d){this.a=d},
clx:function clx(d){this.a=d},
cly:function cly(d){this.a=d},
aPx:function aPx(d,e,f){this.c=d
this.d=e
this.a=f},
cxE:function cxE(d){this.a=d},
cxF:function cxF(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[85]
G=c[123]
H=c[230]
C=a.updateHolder(c[14],C)
D=c[275]
I=c[222]
K=c[276]
L=c[56]
F=c[277]
C.aw0.prototype={}
C.a6j.prototype={}
C.ayR.prototype={}
C.G7.prototype={
gan(d){return this.c}}
C.ajJ.prototype={
t(d){var x=null
return A.y(x,this.c,B.r,x,x,$.cV6(),x,x,x,B.d1,x,x,x)}}
C.Hc.prototype={
t(d){var x=null,w=A.a([A.a0(A.i(this.c,x,x,x,x,B.bW,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.i(v,x,x,x,x,B.bF,x,x))
v=this.e
if(v!=null)w.push(v)
return A.y(x,A.K(w,B.u,B.h,B.k,0,x),B.r,x,x,D.Ko,x,x,x,B.eB,x,x,x)}}
C.G8.prototype={
P(){return new C.aOQ(A.E(y.N,y.R))}}
C.aOQ.prototype={
KI(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$KI=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cSD(u.a.c),$async$KI)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ae(t).Gf("/u/"+A.p(s),null,y.X)
v=new A.aU($.aW,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$KI,w)},
a44(d,e){var x=e.c
return x==null?"e"+e.b:x},
Ri(d,e){return this.aUM(d,e)},
aUM(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Ri=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cvU(u,e))
t=d.b
t.toString
x=3
return A.d(C.aW8(t,e),$async$Ri)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cvV(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$Ri,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.KI()
return A.cO(null,B.bv,A.bE(!0,A.b8s(new C.cw1(x),w,y.A),null,B.Y,!0),!0,null)},
bdD(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bSQ
break
case"own_code":x=D.bT4
break
case"not_found":x=D.bSq
break
default:x=D.bT7
break}w=x.a
v=p
u=p
t=x.b
s=x.c
u=s
v=t
r=w
o=o==="error"
x=y.p
q=A.a([B.l3,A.b_(r,o?B.Z:B.h_,p,p,96),B.a_,A.i(v,p,p,p,p,B.hv,B.a4,p),B.M,A.i(u,p,p,p,p,D.c5h,B.a4,p)],x)
if(o)B.e.n(q,A.a([B.dy,new A.an(A.bC(B.t6,new C.cw_(this),p),p)],x))
return q},
aZ6(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.K(A.a([new A.cj(r,44,d.d,!1,!0,s),B.ag,A.a0(A.w(A.a([A.i(r,s,s,s,s,B.ju,s,s),D.c8k],x),B.G,B.h,B.k),1),B.ab,D.cp6],x),B.u,B.h,B.k,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.V,new A.di(B.bj,s,s,A.aB(new A.an(A.hv(D.caE,new C.cvY(this,d),A.hk(s,s,B.t,s,s,s,s,s,s,B.y,s,s,B.cc,s,B.ad,B.bi,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ajJ(A.w(w,B.E,B.h,B.k),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bS,D.c8S],x))
else for(t=0;t<v.length;v.length===u||(0,A.H)(v),++t)B.e.n(w,this.b6i(0,d,v[t]))
return w},
b6i(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a44(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
if((i?n:l.b)!=="ok")x=(i?n:l.b)==="already"
else x=!0
if(x){x=l.a
w=x==null?f.z:x}else w=f.z
x=w==null
v=!x
u=i?n:l.b
A:{if("expired"===u){t="A leitura expirou. L\xea o QR outra vez."
break A}if("not_paid"===u){t="Bilhete por pagar: n\xe3o d\xe1 entrada."
break A}if("refunded"===u){t="Bilhete reembolsado: n\xe3o d\xe1 entrada."
break A}if("ok"===u||"already"===u||u==null){t=n
break A}t="N\xe3o foi poss\xedvel registar. Tenta outra vez."
break A}s=!1
if(x)if(!j){i=i||l.b==="error"
s=i}i=A.i(k?"A TUA MARCA\xc7\xc3O":"ENTRADA NO TEU EVENTO",n,n,n,n,B.aH,n,n)
x=y.p
r=A.a([A.i(f.d,n,n,n,n,B.ju,n,n)],x)
q=f.e
if(q!=null)r.push(new A.Q(B.nw,A.i(B.ci[A.e3(q)-1]+" "+A.aw(q)+" "+B.ba[A.ap(q)-1],n,n,n,n,B.L,n,n),n))
r.push(B.ac)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.Hc("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.Hc("Pessoas",A.p(p),n,n))
q.push(new C.Hc("Chegada",n,v?new C.wm("Registada \xe0s "+C.d_v(w),!0,n):D.acS,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wm(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.cp7
p=v?new C.wm("Registada \xe0s "+C.d_v(w),!0,n):D.acS
B.e.n(r,A.a([new C.Hc("Bilhete",n,q,n),new C.Hc("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.Q(B.i8,A.i(t,n,n,n,n,B.kd,n,n),n))
i=A.a([B.bS,i,B.aw,new C.ajJ(A.w(r,B.E,B.h,B.k),n)],x)
if(s||k)i.push(B.V)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cvW(o,e,f):n
if(r===m)r=B.yW
else r=A.i(k?"Registar chegada":"Registar entrada",n,n,n,n,B.lc,n,n)
t.push(A.a0(A.aB(new A.an(A.bC(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.ae)
x.push(A.a0(A.aB(new A.an(A.hv(D.cci,new C.cvX(o),A.hk(n,n,B.t,n,n,n,n,n,n,B.y,n,n,n,n,B.ad,B.bi,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.K(t,B.u,B.h,B.k,0,n))
return i}}
C.wm.prototype={
t(d){var x=null,w=this.d,v=w?B.dr:B.ey,u=A.a5(999)
return A.y(x,A.i(this.c,x,x,x,x,A.aM(x,x,w?B.dK:B.cp,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.r,x,x,new A.R(v,x,x,u,x,x,B.z),x,x,x,B.dN,x,x,x)}}
C.wb.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.l2:A.i(x.c,w,w,w,w,B.eJ,w,w)
if(x.e)v=new A.an(A.hv(u,x.d,A.hk(w,w,B.t,w,w,w,w,w,w,B.y,w,w,w,w,B.ad,B.bi,w,w,w,w)),w)
else{v=v?new C.bMv():x.d
v=new A.an(A.bC(u,v,A.cc(B.a2,B.y.cc(0.35),B.t,B.t,w,w,B.ad,w,w,w)),w)}return A.aB(v,52,1/0)}}
C.Dk.prototype={
P(){return new C.ack(new A.aL(B.at,$.ab()))}}
C.ack.prototype={
m(){this.UL()
var x=this.e
x.a0$=$.ab()
x.X$=0
this.a9()},
UL(){var x,w=this,v=w.y
if(v!=null){x=$.P().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.y0(v)}w.y=null
v=w.z
if(v!=null)v.aJ(0)
v=w.Q
if(v!=null)v.aJ(0)},
bdy(d){this.p(new C.bOA(this,d))},
Rj(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$Rj=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bOt(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cIT(s,t.length===0?null:t),$async$Rj)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bOu(u))
q=r.b
if(q==null){s=r.a
v=u.biQ(s==null?"error":s)
x=1
break}u.p(new C.bOv(u,q))
u.bmn(q)
case 1:return A.l(v,w)}})
return A.m($async$Rj,w)},
bmn(d){var x=this
x.UL()
x.y=C.dMU(d.a,x.gb9t())
x.z=A.rp(B.hE,new C.bOH(x,d))
x.Q=A.rp(B.uN,new C.bOI(x,d))},
a4M(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bOz(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aJ(0)
x=w.Q
if(x!=null)x.aJ(0)}},
biQ(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.he(!0,new C.bOF(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.O(y.q).f.a3(A.c6(w,w,w,w,w,B.x,w,A.i(x,w,w,w,w,w,w,w),w,B.T,w,w,w,w,w,w,w,w,w,w))},
D3(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$D3=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.he(!0,new C.bOr(),t,y.x),$async$D3)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cI4(s.a),$async$D3)
case 6:if(u.c==null){x=1
break}case 4:u.UL()
u.p(new C.bOs(u))
case 1:return A.l(v,w)}})
return A.m($async$D3,w)},
aoi(){this.UL()
this.p(new C.bOy(this))},
akx(){var x,w=this
if(w.r!=null)if(w.w==="open")w.D3()
else w.aoi()
else{x=w.c
x.toString
A.ao(x,!1).jg()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.kz(B.lV,!1,x.gaZ3(),"Voltar"),s=A.i(u?"Cobrar":"QR para pagar",w,w,w,w,B.hv,w,w)
return A.cYg(u,A.cO(w,B.bv,A.bE(!0,new A.Q(K.Nu,A.w(A.a([new A.di(B.bj,w,w,t,w),B.V,s,B.bS,A.a0(u?x.b6s():x.be0(v),1)],y.p),B.E,B.h,B.k),w),w,B.Y,!0),!0,w),new C.bOJ(x),y.K)},
b6s(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bOw(o),j=$.cV6(),i=y.p
j=A.y(n,A.w(A.a([A.i(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.L,B.a4,n),B.ac,A.bq(n,n,n,A.i(E.cJd(m),n,n,n,n,D.c1a,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a6,n)],i),B.u,B.h,B.k),B.r,n,n,j,n,n,n,D.as3,n,n,n)
m=A.a5(999)
x=A.aV(B.bf,0.5)
m=A.a([j,B.ac,A.y(n,A.K(A.a([D.c8y,B.ae,A.a0(A.cz(n,B.aa,!1,n,!0,B.x,n,A.cA(),o.e,n,n,n,n,n,2,D.aFl,B.a1,!0,n,!0,n,!1,n,B.aE,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ao,n,n,n,n,n,n,n,n,n,n,n,B.mG,!0,B.az,n,B.hr,n,n,n,n),1)],i),B.u,B.h,B.k,0,n),B.r,n,n,new A.R(B.t,n,x,m,n,n,B.z),n,44,n,B.cc,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bBK[w]
x=B.e.gJ(v)==="1"?16:10
u=A.a([],i)
for(t=A.dk(v,0,j),s=J.al(t.a),r=t.b,t=new A.bn(s,r,A.u(t).i("bn<1>"));t.q();){q=t.c
q=q>=0?new A.V(r+q,s.gD(s)):A.ah(A.bJ())
p=A.a([],i)
if(q.a>0)p.push(B.ae)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bR(n,x,n,n),A.K(u,B.u,B.h,B.k,0,n)],i))}m=A.a0(A.d5(m,n,B.Y,n,!1,!1),1)
j=o.f
return A.w(A.a([m,B.V,new C.wb("Mostrar o QR para pagar",l?o.gaky():n,!1,j,n)],i),B.E,B.h,B.k)},
be0(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.c6(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.j.aL(h,1e6)
w=""+B.j.aL(x,60)+":"+B.f.aP(B.j.k(B.j.aD(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.V("Pago \xe0s "+C.d_v(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bQO
break
case"cancelled":h=D.bQG
break
default:h=D.bS_
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bOC()
q=j.c
q.toString
q=A.mk(q,!1).a_(0,$.bc(),y.D).b
p=q==null?i:q.x
q=$.cV6()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.i(B.f.B(p),i,i,i,i,B.ju,B.a4,i))
n.push(new A.Q(B.nw,A.i(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.L,B.a4,i),i))
n.push(B.V)
if(g)n.push(D.bXp)
else{m=A.a5(16)
l=A.aV(B.bf,0.5)
k=f?1:0.15
n.push(A.y(i,A.fy(A.ax4(B.t,A.ki("/pagar/"+d.b),B.yk,B.yl,B.Y,"QR para pagar "+E.cJd(j.d),186),k),B.r,i,i,new A.R(B.t,i,l,m,i,i,B.z),i,i,i,B.d1,i,i,i))}n.push(B.V)
n.push(A.i(E.cJd(j.d),i,i,i,i,B.hv,i,i))
n.push(B.aK)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.i(m,i,i,i,i,B.L,B.a4,i))
if(f)B.e.n(n,A.a([B.ac,D.cp8],o))
q=A.y(i,A.w(n,B.u,B.h,B.k),B.r,i,i,q,i,i,i,B.d1,i,i,i)
n=A.bq(i,i,i,h.$2("Estado",new C.wm(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a6,i)
h=A.a([A.a0(A.d5(A.a([q,B.aD,n,h.$2("Expira em",A.i(f?w:"\u2014",i,i,i,i,B.bF,i,i))],o),i,B.Y,i,!1,!1),1),B.V],o)
if(f)h.push(new C.wb("Cancelar cobran\xe7a",j.gaZ4(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wb("Nova cobran\xe7a",j.gb8m(),!1,!1,i),B.ac,new C.wb("Fechar",new C.bOB(j),!0,!1,i)],o))
else h.push(new C.wb("Mostrar outro QR",j.gaky(),!1,j.f,i))
return A.w(h,B.E,B.h,B.k)}}
C.Fq.prototype={
P(){return new C.ag2()}}
C.ag2.prototype={
af(){this.au()
this.Iw()},
Iw(){var x=0,w=A.n(y.H),v=this,u
var $async$Iw=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.clv(v))
x=2
return A.d(C.cO0(v.a.c),$async$Iw)
case 2:u=e
if(v.c!=null)v.p(new C.clw(v,u))
return A.l(null,w)}})
return A.m($async$Iw,w)},
aSl(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.os("",d.c,"pay_request",d.d/100,x,x,new C.clt(this),!1,new C.clu(d),B.VK,x,w,C.dLo(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.UG(this.aSl(t),u)
x=s?"Pagar":C.dDs(t.a)
if(s)s=D.aIo
else{s=t.a
w=y.p
v=A.a([A.bV(A.DL(s==="paid"?B.h4:B.qd,3,u,120),u,u),B.V,A.i(C.dDr(s),u,u,u,u,B.jr,B.a4,u),B.bn],w)
if(s==="error")B.e.n(v,A.a([new C.wb("Tentar outra vez",this.gaZ5(),!1,!1,u),B.ac,new C.wb("Fechar",new C.clx(d),!0,!1,u)],w))
else v.push(new C.wb("OK",new C.cly(d),!1,!1,u))
s=v}return new C.aPx(x,s,u)}}
C.aPx.prototype={
t(d){var x=null,w=A.aR(d,x,y.w).w,v=A.a0(A.d2(B.bC,x,B.a1,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cxE(d),x,x,x,x,x,x,!1,B.b1),1),u=y.p,t=A.a([A.bV(A.y(x,x,B.r,x,x,new A.R(F.LD,x,x,A.a5(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aD,A.K(A.a([A.a0(A.i(this.c,x,x,x,x,B.b6,x,x),1),A.kz(B.hd,!1,new C.cxF(d),"Fechar")],u),B.u,B.h,B.k,0,x),B.a_],u)
B.e.n(t,this.d)
return A.hV(!1,B.aR,!0,x,A.w(A.a([v,A.y(x,A.w(t,B.E,B.h,B.I),B.r,x,x,F.Ks,x,x,x,new A.Z(20,10,20,20+w.r.d),x,x,1/0)],u),B.u,B.k0,B.k),B.r,x,0,x,x,x,x,x,B.fQ)}}
var z=a.updateTypes(["D<~>()","~()","G(M,m_<G7>)","~(c)","c(c)"])
C.cL2.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:154}
C.cvU.prototype={
$0(){var x=this.a
return x.f=x.a44(0,this.b)},
$S:0}
C.cvV.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a44(0,this.b),this.c)},
$S:0}
C.cw1.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.bY6
x=y.p
w=A.a([A.K(A.a([A.kz(B.lV,!1,new C.cw0(d),"Voltar")],x),B.u,B.h,B.k,0,null)],x)
v=u.a==="ok"
if(v)B.e.n(w,A.a([B.V,D.cgU,B.bS],x))
else w.push(B.a_)
x=this.a
if(!v)B.e.n(w,x.bdD(u))
else B.e.n(w,x.aZ6(u))
return A.d5(w,null,B.Nw,null,!1,!1)},
$S:z+2}
C.cw0.prototype={
$0(){return A.ao(this.a,!1).jg()},
$S:0}
C.cw_.prototype={
$0(){var x=this.a
return x.p(new C.cvZ(x))},
$S:0}
C.cvZ.prototype={
$0(){var x=this.a
return x.d=x.KI()},
$S:0}
C.cvY.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cvW.prototype={
$0(){return this.a.Ri(this.b,this.c)},
$S:0}
C.cvX.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/cobrar",null,y.X)},
$S:0}
C.bMv.prototype={
$0(){},
$S:0}
C.bOA.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.j.aL(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dh(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bOt.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bOu.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bOv.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bOH.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.h3(new A.aa(Date.now(),0,!1)))x.a4M("expired")
else x.p(new C.bOG())},
$S:57}
C.bOG.prototype={
$0(){},
$S:0}
C.bOI.prototype={
$1(d){return this.aEj(d)},
aEj(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.alr(A.S(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.h(t,"state"),"paid"))s.a4M("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:499}
C.bOz.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bOF.prototype={
$1(d){var x=null
return new A.f0(D.c8M,D.cbW,A.a([new A.an(A.cT(B.mI,x,x,new C.bOD(d),x,x),x),new A.an(A.bC(D.c9U,new C.bOE(this.a,d),x),x)],y.p),x)},
$S:19}
C.bOD.prototype={
$0(){return A.ao(this.a,!1).bu()},
$S:0}
C.bOE.prototype={
$0(){A.ao(this.b,!1).bu()
var x=this.a.c
x.toString
A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
C.bOr.prototype={
$1(d){var x=null
return new A.f0(D.cbB,D.cb6,A.a([new A.an(A.cT(D.cbV,x,x,new C.bOp(d),x,x),x),new A.an(A.bC(D.c9Q,new C.bOq(d),x),x)],y.p),x)},
$S:19}
C.bOp.prototype={
$0(){return A.ao(this.a,!1).ap(!1)},
$S:0}
C.bOq.prototype={
$0(){return A.ao(this.a,!1).ap(!0)},
$S:0}
C.bOs.prototype={
$0(){return this.a.r=null},
$S:0}
C.bOy.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kM(0,B.ka)},
$S:0}
C.bOJ.prototype={
$2(d,e){if(!d)this.a.akx()},
$S:268}
C.bOw.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a5(16),t=A.a5(16)
return A.a0(A.bq(x,!0,x,A.hV(!1,B.aR,!0,x,A.fo(!1,t,!0,A.aB(A.bV(w?D.aE9:A.i(d,x,x,x,x,B.p5,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bOx(this.a,d),x,x,x,x,x,x,x),B.r,B.t,0,x,x,new A.eX(u,D.Kb),x,x,B.d5),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a6,x),1)},
$S:195}
C.bOx.prototype={
$0(){return this.a.bdy(this.b)},
$S:0}
C.bOC.prototype={
$2(d,e){var x=null
return A.y(x,A.K(A.a([A.a0(A.i(d,x,x,x,x,B.bW,x,x),1),e],y.p),B.u,B.h,B.k,0,x),B.r,x,x,D.Ko,x,x,x,B.cr,x,x,x)},
$S:1384}
C.bOB.prototype={
$0(){var x=this.a.c
x.toString
return A.ao(x,!1).jg()},
$S:0}
C.clv.prototype={
$0(){return this.a.d=null},
$S:0}
C.clw.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.clt.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aEA(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aEA(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.alr(A.S(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a6(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.ajb)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b0s(A.p(t)))
v=A.cO1(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:156}
C.clu.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.oJ
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.alr(A.S(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.V(r.o(q.h(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1385}
C.clx.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cly.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cxE.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cxF.prototype={
$0(){return A.i2(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dLo","dDq",4)
var u
w(u=C.ack.prototype,"gaky","Rj",0)
v(u,"gb9t","a4M",3)
w(u,"gaZ4","D3",0)
w(u,"gb8m","aoi",1)
w(u,"gaZ3","akx",1)
w(C.ag2.prototype,"gaZ5","Iw",0)})();(function inheritance(){var x=a.inheritMany
x(A.N,[C.aw0,C.a6j,C.ayR,C.G7])
x(A.bx,[C.cL2,C.bOH,C.bOI,C.bOF,C.bOr,C.bOw,C.clt])
x(A.G,[C.ajJ,C.Hc,C.wm,C.wb,C.aPx])
x(A.I,[C.G8,C.Dk,C.Fq])
x(A.a2,[C.aOQ,C.ack,C.ag2])
x(A.bS,[C.cvU,C.cvV,C.cw0,C.cw_,C.cvZ,C.cvY,C.cvW,C.cvX,C.bMv,C.bOA,C.bOt,C.bOu,C.bOv,C.bOG,C.bOz,C.bOD,C.bOE,C.bOp,C.bOq,C.bOs,C.bOy,C.bOx,C.bOB,C.clv,C.clw,C.clu,C.clx,C.cly,C.cxE,C.cxF])
x(A.cI,[C.cw1,C.bOJ,C.bOC])})()
A.bF(b.typeUniverse,JSON.parse('{"ajJ":{"G":[],"e":[],"f":[]},"Hc":{"G":[],"e":[],"f":[]},"G8":{"I":[],"e":[],"f":[]},"aOQ":{"a2":["G8"]},"wm":{"G":[],"e":[],"f":[]},"wb":{"G":[],"e":[],"f":[]},"Dk":{"I":[],"e":[],"f":[]},"ack":{"a2":["Dk"]},"Fq":{"I":[],"e":[],"f":[]},"ag2":{"a2":["Fq"]},"aPx":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cG"),E:x("r<ayR>"),s:x("r<c>"),p:x("r<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dQ"),K:x("N"),y:x("a6j"),m:x("ot"),k:x("+(c,bo)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,aw0?)"),A:x("G7"),N:x("c"),v:x("aU<G7>"),q:x("df"),x:x("B"),z:x("@"),g:x("t<@>?"),X:x("N?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Kb=new A.ba(B.bf,0.5,B.af,-1)
D.afi=new A.dA(D.Kb,B.ah,B.ah,B.ah)
D.Ko=new A.R(null,null,D.afi,null,null,null,B.z)
D.ajb=new A.Dq("invalid_state")
D.as3=new A.Z(14,18,14,18)
D.aC6=new A.b3(57483,"HeroiconsSolid",null,!1)
D.aE9=new A.b2(D.aC6,22,B.y,null,null,null)
D.aFl=new A.dP(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aL,null,null,B.aL,B.aL,!0,null,null,null,null)
D.bXL=new A.kU(40,40,20,B.t,0,null)
D.bXE=new A.kU(null,32,12,B.t,1,null)
D.azI=new A.bG(1,B.ap,D.bXE,null)
D.bwh=x([D.bXL,B.ag,D.azI],y.p)
D.bTT=new A.mn(B.bG,B.h,B.k,B.u,null,B.c6,null,0,D.bwh,null)
D.bXF=new A.kU(null,120,22,B.t,1,null)
D.bXK=new A.kU(null,56,22,B.t,2,null)
D.bXN=new A.kU(null,52,26,B.t,2,null)
D.aIo=x([D.bTT,B.bS,D.bXF,B.V,D.bXK,B.a_,D.bXN],y.p)
D.bx5=x(["1","2","3"],y.s)
D.bvP=x(["4","5","6"],y.s)
D.btE=x(["7","8","9"],y.s)
D.b6E=x(["00","0","del"],y.s)
D.bBK=x([D.bx5,D.bvP,D.btE,D.b6E],A.C("r<t<c>>"))
D.a1Z=new C.a6j("error",null,"",0,null)
D.bQG=new A.V("Cancelado",!1)
D.bQO=new A.V("Expirou",!1)
D.bS_=new A.V("\xc0 espera\u2026",!1)
D.bSq=new A.bW(I.kK,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bSQ=new A.bW(B.fI,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bT4=new A.bW(B.m1,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bT7=new A.bW(B.E5,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.byO=x([],y.E)
D.H1=new C.G7("error",null,null,null,D.byO,"entry",null)
D.aun=new A.pi(B.h4,150,3,null,null)
D.aiQ=new A.eH(B.H,null,null,D.aun,null)
D.bXp=new A.bR(null,214,D.aiQ,null)
D.bY6=new A.vR(!1,3,!1,null)
D.c1a=new A.O(!0,B.y,null,null,null,null,44,B.F,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c5h=new A.O(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c8k=new A.F("Leste o QR agora",null,B.L,null,null,null,null,null,null,null)
D.c8y=new A.F("O qu\xea",null,B.L,null,null,null,null,null,null,null)
D.c8M=new A.F("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.c8S=new A.F("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.kc,null,null,null,null,null,null,null)
D.c9Q=new A.F("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.c9U=new A.F("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.caE=new A.F("Ver perfil",null,B.rY,null,null,null,null,null,null,null)
D.cb6=new A.F("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cbB=new A.F("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cbV=new A.F("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cbW=new A.F("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cci=new A.F("Cobrar",null,B.lc,null,null,null,null,null,null,null)
D.cgU=new A.F("Quem \xe9",null,B.hv,null,null,null,null,null,null,null)
D.cp6=new C.wm("Verificado",!0,null)
D.acS=new C.wm("Por registar",!1,null)
D.cp7=new C.wm("Sem bilhete pago",!1,null)
D.cp8=new C.wm("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dWo","cV6",()=>{var w=A.a5(16)
return A.dpp(A.aV(B.bf,0.5),w,null,B.t,null,null,B.z)})})()};
(a=>{a["KRSEQ1X6g+01jn9unHClqaHcqaY="]=a.current})($__dart_deferred_initializers__);