((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,H,I,C={
cII(d,e){return C.dKv(d,e)},
dKv(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cII=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aE("create_pay_request",A.R(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cII)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.cV(A.p(J.i(s,"expires_at")))
p=p==null?null:p.dH()
if(p==null)p=new A.ab(Date.now(),0,!1).e8(6e8)
v=new A.Zd(null,new C.aw6(r,q,p))
x=1
break}r=r.b(s)?A.p(J.i(s,"result")):"error"
v=new A.Zd(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.Zd("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cII,w)},
cHT(d){return C.dJP(d)},
dJP(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cHT=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.P().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aE("cancel_pay_request",A.R(["p_id",d],y.N,s),s),$async$cHT)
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
return A.m($async$cHT,w)},
dMo(d,e){var x=$.P().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.M_(0,"pay-request-"+d,B.yn).NT(new C.cKP(e),B.GP,new H.Fw(I.ya,"id",d),"public","pay_requests").PJ(0)},
cNI(d){return C.dNA(d)},
dNA(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cNI=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aE("pay_request_info",A.R(["p_code",d],y.N,q),q),$async$cNI)
case 7:s=f
if(!y.f.b(s)){v=D.a27
x=1
break}r=A.p(J.i(s,"result"))
q=A.w(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.p(p==null?"":p)
o=A.aF(J.i(s,"amount_cents"))
o=o==null?null:B.k.F(o)
if(o==null)o=0
n=A.w(J.i(s,"description"))
v=new C.a6v(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a27
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cNI,w)},
alz(d){return C.dKT(d)},
dKT(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$alz=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.P().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f2("event-pay",d),$async$alz)
case 7:s=f
r=s.a
o=y.N
n=y.z
o=y.f.b(r)?J.h2(r,o,n):A.R(["error","unknown_error"],o,n)
v=o
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.a9(l)
if(o instanceof A.ps){q=o
p=q.b
o=y.N
n=y.z
o=y.f.b(p)?J.h2(p,o,n):A.R(["error","unknown_error"],o,n)
v=o
x=1
break}else{o=A.R(["error","network"],y.N,y.z)
v=o
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$alz,w)},
aw6:function aw6(d,e,f){this.a=d
this.b=e
this.c=f},
cKP:function cKP(d){this.a=d},
a6v:function a6v(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cSj(d){return C.dOg(d)},
dOg(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cSj=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aE("scan_qr",A.R(["p_token",b0],y.N,o),o),$async$cSj)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.H8
x=1
break}o=A.p(J.i(s,"result"))
n=A.w(J.i(s,"scan_id"))
m=A.w(J.i(s,"name"))
l=A.w(J.i(s,"avatar_url"))
r=A.a([],y.E)
k=y.g
j=k.a(J.i(s,"items"))
j=J.ao(j==null?B.ah:j)
while(j.q()){q=j.gD(j)
if(p.b(q)){i=q
h=J.a6(i)
g=h.h(i,"ticket")
f=A.p(h.h(i,"kind"))
e=A.p(h.h(i,"wedding_id"))
d=A.w(h.h(i,"booking_id"))
a0=h.h(i,"event")
a0=A.p(a0==null?"Evento":a0)
a1=h.h(i,"date")
a1=A.cV(A.p(a1==null?"":a1))
a2=A.w(h.h(i,"booking_number"))
a3=A.aF(h.h(i,"people"))
a3=a3==null?null:B.k.F(a3)
a4=J.o(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.w(J.i(g,"status")):null
if(a5){a5=A.aF(J.i(g,"quantity"))
a5=a5==null?null:B.k.F(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cV(A.p(a7==null?"":a7))
a7=a7==null?null:a7.dH()
J.o(h.h(i,"can_charge"),!0)
J.bo(r,new C.ayW(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.w(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dM(p)
p=p===!0?"entry":"profile"}k=A.w(J.i(s,"profile_id"))
v=new C.FZ(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cP){v=D.H8
x=1
break}else{v=D.H8
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cSj,w)},
aWc(d,e){return C.dOf(d,e)},
dOf(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aWc=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.P().b
p===$&&A.b()
x=10
return A.d(p.aE("scan_booking_arrival",A.R(["p_scan",d,"p_booking",e.c],r,q),q),$async$aWc)
case 10:o=g
x=8
break
case 9:p=$.P().b
p===$&&A.b()
x=11
return A.d(p.aE("scan_check_in",A.R(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aWc)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.Zb(null,"error")
x=1
break}r=A.p(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cV(A.p(q==null?"":q))
q=q==null?null:q.dH()
v=new A.Zb(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.Zb(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aWc,w)},
ayW:function ayW(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
FZ:function FZ(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d_b(d){return B.f.aO(B.j.k(A.i_(d)),2,"0")+":"+B.f.aO(B.j.k(A.hN(d)),2,"0")},
d9a(d){return new C.G_(d,null)},
dpj(){return new C.Df(null)},
dvX(d){return new C.Fi(d,null)},
dD0(d){var x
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
default:x=A.aVW(d)
break}return x},
dD2(d){var x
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
dD1(d){var x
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
ajQ:function ajQ(d,e){this.c=d
this.a=e},
H7:function H7(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
G_:function G_(d,e){this.c=d
this.a=e},
aOW:function aOW(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cw4:function cw4(d,e){this.a=d
this.b=e},
cw5:function cw5(d,e,f){this.a=d
this.b=e
this.c=f},
cwc:function cwc(d){this.a=d},
cwb:function cwb(d){this.a=d},
cwa:function cwa(d){this.a=d},
cw9:function cw9(d){this.a=d},
cw8:function cw8(d,e){this.a=d
this.b=e},
cw6:function cw6(d,e,f){this.a=d
this.b=e
this.c=f},
cw7:function cw7(d){this.a=d},
wq:function wq(d,e,f){this.c=d
this.d=e
this.a=f},
wg:function wg(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bMN:function bMN(){},
Df:function Df(d){this.a=d},
acr:function acr(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bOS:function bOS(d,e){this.a=d
this.b=e},
bOL:function bOL(d){this.a=d},
bOM:function bOM(d){this.a=d},
bON:function bON(d,e){this.a=d
this.b=e},
bOZ:function bOZ(d,e){this.a=d
this.b=e},
bOY:function bOY(){},
bP_:function bP_(d,e){this.a=d
this.b=e},
bOR:function bOR(d,e){this.a=d
this.b=e},
bOX:function bOX(d){this.a=d},
bOV:function bOV(d){this.a=d},
bOW:function bOW(d,e){this.a=d
this.b=e},
bOJ:function bOJ(){},
bOH:function bOH(d){this.a=d},
bOI:function bOI(d){this.a=d},
bOK:function bOK(d){this.a=d},
bOQ:function bOQ(d){this.a=d},
bP0:function bP0(d){this.a=d},
bOO:function bOO(d){this.a=d},
bOP:function bOP(d,e){this.a=d
this.b=e},
bOU:function bOU(){},
bOT:function bOT(d){this.a=d},
Fi:function Fi(d,e){this.c=d
this.a=e},
agd:function agd(){this.c=this.a=this.d=null},
clD:function clD(d){this.a=d},
clE:function clE(d,e){this.a=d
this.b=e},
clB:function clB(d){this.a=d},
clC:function clC(d){this.a=d},
clF:function clF(d){this.a=d},
clG:function clG(d){this.a=d},
aPE:function aPE(d,e,f){this.c=d
this.d=e
this.a=f},
cxP:function cxP(d){this.a=d},
cxQ:function cxQ(d){this.a=d}},D,K,F,L,M,G
J=c[1]
A=c[0]
B=c[2]
E=c[86]
H=c[124]
I=c[239]
C=a.updateHolder(c[14],C)
D=c[283]
K=c[230]
F=c[284]
L=c[285]
M=c[56]
G=c[286]
C.aw6.prototype={}
C.a6v.prototype={}
C.ayW.prototype={}
C.FZ.prototype={
gar(d){return this.c}}
C.ajQ.prototype={
t(d){var x=null
return A.z(x,this.c,B.r,x,x,$.cUL(),x,x,x,B.cN,x,x,x)}}
C.H7.prototype={
t(d){var x=null,w=A.a([A.a5(A.h(this.c,x,x,x,x,B.cc,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.h(v,x,x,x,x,B.bH,x,x))
v=this.e
if(v!=null)w.push(v)
return A.z(x,A.L(w,B.u,B.h,B.l,0,x),B.r,x,x,D.Kw,x,x,x,B.ej,x,x,x)}}
C.G_.prototype={
P(){return new C.aOW(A.E(y.N,y.R))}}
C.aOW.prototype={
KM(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$KM=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cSj(u.a.c),$async$KM)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ae(t).Gk("/u/"+A.p(s),null,y.X)
v=new A.aR($.aW,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$KM,w)},
a47(d,e){var x=e.c
return x==null?"e"+e.b:x},
Ro(d,e){return this.aUS(d,e)},
aUS(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Ro=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cw4(u,e))
t=d.b
t.toString
x=3
return A.d(C.aWc(t,e),$async$Ro)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cw5(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$Ro,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.KM()
return A.cO(null,B.bz,A.bF(!0,A.b8y(new C.cwc(x),w,y.A),null,B.Y,!0),!0,null)},
bdB(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bSz
break
case"own_code":x=D.bSO
break
case"not_found":x=D.bS9
break
default:x=D.bSR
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
q=A.a([B.l0,A.b_(r,o?B.X:B.fX,p,p,96),B.a_,A.h(v,p,p,p,p,B.hp,B.a3,p),B.M,A.h(u,p,p,p,p,D.c4T,B.a3,p)],x)
if(o)B.e.n(q,A.a([B.dX,new A.am(A.bE(B.ta,new C.cwa(this),p),p)],x))
return q},
bcN(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.L(A.a([new A.ci(r,44,d.d,!1,!0,s),B.aj,A.a5(A.x(A.a([A.h(r,s,s,s,s,B.jq,s,s),D.c7X],x),B.G,B.h,B.l),1),B.ab,D.coN],x),B.u,B.h,B.l,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.S,new A.dc(B.bk,s,s,A.aG(new A.am(A.ht(D.cae,new C.cw8(this,d),A.fY(s,s,B.t,s,s,s,s,s,s,B.x,s,s,B.c2,s,B.aa,B.bi,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ajQ(A.x(w,B.E,B.h,B.l),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bO,D.c8t],x))
else for(t=0;t<v.length;v.length===u||(0,A.I)(v),++t)B.e.n(w,this.b6n(0,d,v[t]))
return w},
b6n(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a47(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
s=i}i=A.h(k?"A TUA MARCA\xc7\xc3O":"ENTRADA NO TEU EVENTO",n,n,n,n,B.aG,n,n)
x=y.p
r=A.a([A.h(f.d,n,n,n,n,B.jq,n,n)],x)
q=f.e
if(q!=null)r.push(new A.S(F.uT,A.h(B.cB[A.em(q)-1]+", "+A.aw(q)+" "+B.b6[A.aq(q)-1],n,n,n,n,B.L,n,n),n))
r.push(B.ad)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.H7("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.H7("Pessoas",A.p(p),n,n))
q.push(new C.H7("Chegada",n,v?new C.wq("Registada \xe0s "+C.d_b(w),!0,n):D.acW,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wq(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.coP
p=v?new C.wq("Registada \xe0s "+C.d_b(w),!0,n):D.acW
B.e.n(r,A.a([new C.H7("Bilhete",n,q,n),new C.H7("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.S(B.jO,A.h(t,n,n,n,n,B.kh,n,n),n))
i=A.a([B.bO,i,B.ar,new C.ajQ(A.x(r,B.E,B.h,B.l),n)],x)
if(s||k)i.push(B.S)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cw6(o,e,f):n
if(r===m)r=B.yN
else r=A.h(k?"Registar chegada":"Registar entrada",n,n,n,n,B.l8,n,n)
t.push(A.a5(A.aG(new A.am(A.bE(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.ac)
x.push(A.a5(A.aG(new A.am(A.ht(D.cbU,new C.cw7(o),A.fY(n,n,B.t,n,n,n,n,n,n,B.x,n,n,n,n,B.aa,B.bi,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.L(t,B.u,B.h,B.l,0,n))
return i}}
C.wq.prototype={
t(d){var x=null,w=this.d,v=w?B.d5:B.e4,u=A.a2(999)
return A.z(x,A.h(this.c,x,x,x,x,A.aH(x,x,w?B.d6:B.cr,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.r,x,x,new A.Q(v,x,x,u,x,x,B.z),x,x,x,B.dJ,x,x,x)}}
C.wg.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.mp:A.h(x.c,w,w,w,w,B.eK,w,w)
if(x.e)v=new A.am(A.ht(u,x.d,A.fY(w,w,B.t,w,w,w,w,w,w,B.x,w,w,w,w,B.aa,B.bi,w,w,w,w)),w)
else{v=v?new C.bMN():x.d
v=new A.am(A.bE(u,v,A.cd(B.x,B.x.c3(0.35),B.t,B.t,w,w,B.aa,w,w,w)),w)}return A.aG(v,52,1/0)}}
C.Df.prototype={
P(){return new C.acr(new A.aI(B.an,$.aa()))}}
C.acr.prototype={
m(){this.UL()
var x=this.e
x.a_$=$.aa()
x.X$=0
this.a7()},
UL(){var x,w=this,v=w.y
if(v!=null){x=$.P().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.y3(v)}w.y=null
v=w.z
if(v!=null)v.aJ(0)
v=w.Q
if(v!=null)v.aJ(0)},
bdw(d){this.p(new C.bOS(this,d))},
Rp(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$Rp=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bOL(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cII(s,t.length===0?null:t),$async$Rp)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bOM(u))
q=r.b
if(q==null){s=r.a
v=u.biR(s==null?"error":s)
x=1
break}u.p(new C.bON(u,q))
u.bml(q)
case 1:return A.l(v,w)}})
return A.m($async$Rp,w)},
bml(d){var x=this
x.UL()
x.y=C.dMo(d.a,x.gb9t())
x.z=A.ro(B.hz,new C.bOZ(x,d))
x.Q=A.ro(B.uQ,new C.bP_(x,d))},
a4P(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bOR(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aJ(0)
x=w.Q
if(x!=null)x.aJ(0)}},
biR(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hf(!0,new C.bOX(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.O(y.q).f.a4(A.c8(w,w,w,w,w,B.y,w,A.h(x,w,w,w,w,w,w,w),w,B.U,w,w,w,w,w,w,w,w,w,w))},
D8(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$D8=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.hf(!0,new C.bOJ(),t,y.x),$async$D8)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cHT(s.a),$async$D8)
case 6:if(u.c==null){x=1
break}case 4:u.UL()
u.p(new C.bOK(u))
case 1:return A.l(v,w)}})
return A.m($async$D8,w)},
aoo(){this.UL()
this.p(new C.bOQ(this))},
akD(){var x,w=this
if(w.r!=null)if(w.w==="open")w.D8()
else w.aoo()
else{x=w.c
x.toString
A.an(x,!1).iw()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.o6(B.lO,x.gaZe(),"Voltar"),s=A.h(u?"Cobrar":"QR para pagar",w,w,w,w,B.hp,w,w)
return A.cXV(u,A.cO(w,B.bz,A.bF(!0,new A.S(L.NJ,A.x(A.a([new A.dc(B.bk,w,w,t,w),B.S,s,B.bO,A.a5(u?x.b6w():x.bdZ(v),1)],y.p),B.E,B.h,B.l),w),w,B.Y,!0),!0,w),new C.bP0(x),y.K)},
b6w(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bOO(o),j=$.cUL(),i=y.p
j=A.z(n,A.x(A.a([A.h(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.L,B.a3,n),B.ad,A.bk(n,n,n,A.h(E.cJ2(m),n,n,n,n,D.c0K,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a4,n)],i),B.u,B.h,B.l),B.r,n,n,j,n,n,n,D.asf,n,n,n)
m=A.a2(999)
x=A.aV(B.be,0.5)
m=A.a([j,B.ad,A.z(n,A.L(A.a([D.c89,B.ac,A.a5(A.cs(n,B.a8,!1,n,!0,B.y,n,A.cv(),o.e,n,n,n,n,n,2,D.aFm,B.a0,!0,n,!0,n,!1,n,B.aC,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ak,n,n,n,n,n,n,n,n,n,n,n,B.mw,!0,B.ax,n,B.fQ,n,n,n,n),1)],i),B.u,B.h,B.l,0,n),B.r,n,n,new A.Q(B.t,n,x,m,n,n,B.z),n,44,n,B.c2,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bBF[w]
x=B.e.gJ(v)==="1"?16:10
u=A.a([],i)
for(t=A.ef(v,0,j),s=J.ao(t.a),r=t.b,t=new A.bN(s,r,A.u(t).i("bN<1>"));t.q();){q=t.c
q=q>=0?new A.W(r+q,s.gD(s)):A.ak(A.c_())
p=A.a([],i)
if(q.a>0)p.push(B.ac)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bQ(n,x,n,n),A.L(u,B.u,B.h,B.l,0,n)],i))}m=A.a5(A.cX(m,n,B.Y,n,n,!1,!1),1)
j=o.f
return A.x(A.a([m,B.S,new C.wg("Mostrar o QR para pagar",l?o.gakE():n,!1,j,n)],i),B.E,B.h,B.l)},
bdZ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.cd(new A.ab(Date.now(),0,!1)).a
x=h<0?0:B.j.aL(h,1e6)
w=""+B.j.aL(x,60)+":"+B.f.aO(B.j.k(B.j.aD(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.W("Pago \xe0s "+C.d_b(h==null?new A.ab(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bQD
break
case"cancelled":h=D.bQv
break
default:h=D.bRJ
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bOU()
q=j.c
q.toString
q=A.n8(q,!1).a1(0,$.bc(),y.D).b
p=q==null?i:q.x
q=$.cUL()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.h(B.f.B(p),i,i,i,i,B.jq,B.a3,i))
n.push(new A.S(F.uT,A.h(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.L,B.a3,i),i))
n.push(B.S)
if(g)n.push(D.bX1)
else{m=A.a2(16)
l=A.aV(B.be,0.5)
k=f?1:0.15
n.push(A.z(i,A.fz(A.bqE(B.t,A.kJ("/pagar/"+d.b),B.GR,B.GS,B.Y,"QR para pagar "+E.cJ2(j.d),186),k),B.r,i,i,new A.Q(B.t,i,l,m,i,i,B.z),i,i,i,B.cN,i,i,i))}n.push(B.S)
n.push(A.h(E.cJ2(j.d),i,i,i,i,B.hp,i,i))
n.push(B.aS)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.h(m,i,i,i,i,B.L,B.a3,i))
if(f)B.e.n(n,A.a([B.ad,D.coQ],o))
q=A.z(i,A.x(n,B.u,B.h,B.l),B.r,i,i,q,i,i,i,B.cN,i,i,i)
n=A.bk(i,i,i,h.$2("Estado",new C.wq(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a4,i)
h=A.a([A.a5(A.cX(A.a([q,B.aD,n,h.$2("Expira em",A.h(f?w:"\u2014",i,i,i,i,B.bH,i,i))],o),i,B.Y,i,i,!1,!1),1),B.S],o)
if(f)h.push(new C.wg("Cancelar cobran\xe7a",j.gaZf(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wg("Nova cobran\xe7a",j.gb8n(),!1,!1,i),B.ad,new C.wg("Fechar",new C.bOT(j),!0,!1,i)],o))
else h.push(new C.wg("Mostrar outro QR",j.gakE(),!1,j.f,i))
return A.x(h,B.E,B.h,B.l)}}
C.Fi.prototype={
P(){return new C.agd()}}
C.agd.prototype={
ae(){this.aq()
this.IC()},
IC(){var x=0,w=A.n(y.H),v=this,u
var $async$IC=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.clD(v))
x=2
return A.d(C.cNI(v.a.c),$async$IC)
case 2:u=e
if(v.c!=null)v.p(new C.clE(v,u))
return A.l(null,w)}})
return A.m($async$IC,w)},
aSq(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.nV("",d.c,"pay_request",d.d/100,x,x,new C.clB(this),!1,new C.clC(d),B.VU,x,w,C.dKW(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new M.UG(this.aSq(t),u)
x=s?"Pagar":C.dD2(t.a)
if(s)s=D.aIk
else{s=t.a
w=y.p
v=A.a([A.bY(A.Jv(s==="paid"?B.h1:B.qb,3,u,120),u,u),B.S,A.h(C.dD1(s),u,u,u,u,B.jn,B.a3,u),B.bs],w)
if(s==="error")B.e.n(v,A.a([new C.wg("Tentar outra vez",this.gaZg(),!1,!1,u),B.ad,new C.wg("Fechar",new C.clF(d),!0,!1,u)],w))
else v.push(new C.wg("OK",new C.clG(d),!1,!1,u))
s=v}return new C.aPE(x,s,u)}}
C.aPE.prototype={
t(d){var x=null,w=A.aS(d,x,y.w).w,v=A.a5(A.d4(B.by,x,B.a0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cxP(d),x,x,x,x,x,x,!1,B.aZ),1),u=y.p,t=A.a([A.bY(A.z(x,x,B.r,x,x,new A.Q(G.LL,x,x,A.a2(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aD,A.L(A.a([A.a5(A.h(this.c,x,x,x,x,B.b4,x,x),1),A.o6(B.hb,new C.cxQ(d),"Fechar")],u),B.u,B.h,B.l,0,x),B.a_],u)
B.e.n(t,this.d)
return A.hj(!1,B.aJ,!0,x,A.x(A.a([v,A.z(x,A.x(t,B.E,B.h,B.I),B.r,x,x,G.Ky,x,x,x,new A.a3(20,10,20,20+w.r.d),x,x,1/0)],u),B.u,B.k1,B.l),B.r,x,0,x,x,x,x,x,B.fl)}}
var z=a.updateTypes(["D<~>()","~()","G(N,m4<FZ>)","~(c)","c(c)"])
C.cKP.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:152}
C.cw4.prototype={
$0(){var x=this.a
return x.f=x.a47(0,this.b)},
$S:0}
C.cw5.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a47(0,this.b),this.c)},
$S:0}
C.cwc.prototype={
$2(d,e){var x,w,v,u=null,t=e.b
if(t==null)return D.bXL
x=y.p
w=A.a([A.L(A.a([A.o6(B.lO,new C.cwb(d),"Voltar")],x),B.u,B.h,B.l,0,u)],x)
v=t.a==="ok"
if(v)B.e.n(w,A.a([B.S,D.cgt,B.bO],x))
else w.push(B.a_)
x=this.a
if(!v)B.e.n(w,x.bdB(t))
else B.e.n(w,x.bcN(t))
return A.cX(w,u,B.CS,u,u,!1,!1)},
$S:z+2}
C.cwb.prototype={
$0(){return A.an(this.a,!1).iw()},
$S:0}
C.cwa.prototype={
$0(){var x=this.a
return x.p(new C.cw9(x))},
$S:0}
C.cw9.prototype={
$0(){var x=this.a
return x.d=x.KM()},
$S:0}
C.cw8.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cw6.prototype={
$0(){return this.a.Ro(this.b,this.c)},
$S:0}
C.cw7.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/cobrar",null,y.X)},
$S:0}
C.bMN.prototype={
$0(){},
$S:0}
C.bOS.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.j.aL(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dm(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bOL.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bOM.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bON.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bOZ.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.h1(new A.ab(Date.now(),0,!1)))x.a4P("expired")
else x.p(new C.bOY())},
$S:59}
C.bOY.prototype={
$0(){},
$S:0}
C.bP_.prototype={
$1(d){return this.aEs(d)},
aEs(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.alz(A.R(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.i(t,"state"),"paid"))s.a4P("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:420}
C.bOR.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.ab(Date.now(),0,!1)},
$S:0}
C.bOX.prototype={
$1(d){var x=null
return new A.f0(D.c8n,D.cbx,A.a([new A.am(A.cR(B.my,x,x,new C.bOV(d),x,x),x),new A.am(A.bE(D.c9v,new C.bOW(this.a,d),x),x)],y.p),x)},
$S:19}
C.bOV.prototype={
$0(){return A.an(this.a,!1).by()},
$S:0}
C.bOW.prototype={
$0(){A.an(this.b,!1).by()
var x=this.a.c
x.toString
A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
C.bOJ.prototype={
$1(d){var x=null
return new A.f0(D.cbd,D.caI,A.a([new A.am(A.cR(D.cbw,x,x,new C.bOH(d),x,x),x),new A.am(A.bE(D.c9r,new C.bOI(d),x),x)],y.p),x)},
$S:19}
C.bOH.prototype={
$0(){return A.an(this.a,!1).ao(!1)},
$S:0}
C.bOI.prototype={
$0(){return A.an(this.a,!1).ao(!0)},
$S:0}
C.bOK.prototype={
$0(){return this.a.r=null},
$S:0}
C.bOQ.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kP(0,B.kc)},
$S:0}
C.bP0.prototype={
$2(d,e){if(!d)this.a.akD()},
$S:210}
C.bOO.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a2(16),t=A.a2(16)
return A.a5(A.bk(x,!0,x,A.hj(!1,B.aJ,!0,x,A.f_(!1,t,!0,A.aG(A.bY(w?D.aE9:A.h(d,x,x,x,x,B.p4,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bOP(this.a,d),x,x,x,x,x,x,x),B.r,B.t,0,x,x,new A.fN(u,D.Kj),x,x,B.cW),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a4,x),1)},
$S:267}
C.bOP.prototype={
$0(){return this.a.bdw(this.b)},
$S:0}
C.bOU.prototype={
$2(d,e){var x=null
return A.z(x,A.L(A.a([A.a5(A.h(d,x,x,x,x,B.cc,x,x),1),e],y.p),B.u,B.h,B.l,0,x),B.r,x,x,D.Kw,x,x,x,B.ck,x,x,x)},
$S:1368}
C.bOT.prototype={
$0(){var x=this.a.c
x.toString
return A.an(x,!1).iw()},
$S:0}
C.clD.prototype={
$0(){return this.a.d=null},
$S:0}
C.clE.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.clB.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aEK(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aEK(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.alz(A.R(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a6(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.ajz)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b0t(A.p(t)))
v=A.cNJ(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:156}
C.clC.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.oG
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.alz(A.R(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.W(r.o(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1369}
C.clF.prototype={
$0(){return A.iK(this.a,!0)},
$S:0}
C.clG.prototype={
$0(){return A.iK(this.a,!0)},
$S:0}
C.cxP.prototype={
$0(){return A.iK(this.a,!0)},
$S:0}
C.cxQ.prototype={
$0(){return A.iK(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dKW","dD0",4)
var u
w(u=C.acr.prototype,"gakE","Rp",0)
v(u,"gb9t","a4P",3)
w(u,"gaZf","D8",0)
w(u,"gb8n","aoo",1)
w(u,"gaZe","akD",1)
w(C.agd.prototype,"gaZg","IC",0)})();(function inheritance(){var x=a.inheritMany
x(A.M,[C.aw6,C.a6v,C.ayW,C.FZ])
x(A.bt,[C.cKP,C.bOZ,C.bP_,C.bOX,C.bOJ,C.bOO,C.clB])
x(A.G,[C.ajQ,C.H7,C.wq,C.wg,C.aPE])
x(A.H,[C.G_,C.Df,C.Fi])
x(A.a0,[C.aOW,C.acr,C.agd])
x(A.bU,[C.cw4,C.cw5,C.cwb,C.cwa,C.cw9,C.cw8,C.cw6,C.cw7,C.bMN,C.bOS,C.bOL,C.bOM,C.bON,C.bOY,C.bOR,C.bOV,C.bOW,C.bOH,C.bOI,C.bOK,C.bOQ,C.bOP,C.bOT,C.clD,C.clE,C.clC,C.clF,C.clG,C.cxP,C.cxQ])
x(A.cJ,[C.cwc,C.bP0,C.bOU])})()
A.bD(b.typeUniverse,JSON.parse('{"ajQ":{"G":[],"e":[],"f":[]},"H7":{"G":[],"e":[],"f":[]},"G_":{"H":[],"e":[],"f":[]},"aOW":{"a0":["G_"]},"wq":{"G":[],"e":[],"f":[]},"wg":{"G":[],"e":[],"f":[]},"Df":{"H":[],"e":[],"f":[]},"acr":{"a0":["Df"]},"Fi":{"H":[],"e":[],"f":[]},"agd":{"a0":["Fi"]},"aPE":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cH"),E:x("r<ayW>"),s:x("r<c>"),p:x("r<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dS"),K:x("M"),y:x("a6v"),m:x("ox"),k:x("+(c,bm)"),R:x("+at,result(ab?,c)"),u:x("+error,request(c?,aw6?)"),A:x("FZ"),N:x("c"),v:x("aR<FZ>"),q:x("dk"),x:x("C"),z:x("@"),g:x("t<@>?"),X:x("M?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Kj=new A.b9(B.be,0.5,B.af,-1)
D.af6=new A.dN(D.Kj,B.ae,B.ae,B.ae)
D.Kw=new A.Q(null,null,D.af6,null,null,null,B.z)
D.ajz=new A.Dl("invalid_state")
D.asf=new A.a3(14,18,14,18)
D.aCf=new A.b2(57483,"HeroiconsSolid",null,!1)
D.aE9=new A.b6(D.aCf,22,B.x,null,null,null)
D.aFm=new A.dG(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aP,null,null,B.aP,B.aP,!0,null,null,null,null)
D.bXp=new A.kA(40,40,20,B.t,0,null)
D.bXh=new A.kA(null,32,12,B.t,1,null)
D.azS=new A.bK(1,B.au,D.bXh,null)
D.bwl=x([D.bXp,B.aj,D.azS],y.p)
D.bTA=new A.nZ(B.bQ,B.h,B.l,B.u,null,B.cf,null,0,D.bwl,null)
D.bXj=new A.kA(null,120,22,B.t,1,null)
D.bXo=new A.kA(null,56,22,B.t,2,null)
D.bXr=new A.kA(null,52,26,B.t,2,null)
D.aIk=x([D.bTA,B.bO,D.bXj,B.S,D.bXo,B.a_,D.bXr],y.p)
D.bx8=x(["1","2","3"],y.s)
D.bvS=x(["4","5","6"],y.s)
D.btI=x(["7","8","9"],y.s)
D.b6A=x(["00","0","del"],y.s)
D.bBF=x([D.bx8,D.bvS,D.btI,D.b6A],A.B("r<t<c>>"))
D.a27=new C.a6v("error",null,"",0,null)
D.bQv=new A.W("Cancelado",!1)
D.bQD=new A.W("Expirou",!1)
D.bRJ=new A.W("\xc0 espera\u2026",!1)
D.bS9=new A.bS(K.kI,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bSz=new A.bS(B.fh,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bSO=new A.bS(B.lR,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bSR=new A.bS(B.E4,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.byL=x([],y.E)
D.H8=new C.FZ("error",null,null,null,D.byL,"entry",null)
D.auy=new A.om(B.h1,150,3,null,null)
D.ajc=new A.eQ(B.J,null,null,D.auy,null)
D.bX1=new A.bQ(null,214,D.ajc,null)
D.bXL=new A.vY(!1,3,!1,null)
D.c0K=new A.O(!0,B.x,null,null,null,null,44,B.F,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c4T=new A.O(!0,B.x,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c7X=new A.F("Leste o QR agora",null,B.L,null,null,null,null,null,null,null)
D.c89=new A.F("O qu\xea",null,B.L,null,null,null,null,null,null,null)
D.c8n=new A.F("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.c8t=new A.F("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.kf,null,null,null,null,null,null,null)
D.c9r=new A.F("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.c9v=new A.F("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.cae=new A.F("Ver perfil",null,B.t1,null,null,null,null,null,null,null)
D.caI=new A.F("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cbd=new A.F("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cbw=new A.F("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cbx=new A.F("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cbU=new A.F("Cobrar",null,B.l8,null,null,null,null,null,null,null)
D.cgt=new A.F("Quem \xe9",null,B.hp,null,null,null,null,null,null,null)
D.coN=new C.wq("Verificado",!0,null)
D.acW=new C.wq("Por registar",!1,null)
D.coP=new C.wq("Sem bilhete pago",!1,null)
D.coQ=new C.wq("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dVS","cUL",()=>{var w=A.a2(16)
return A.dp2(A.aV(B.be,0.5),w,null,B.t,null,null,B.z)})})()};
(a=>{a["VD075ejk9A/5XDCZ0DWgshEn2RM="]=a.current})($__dart_deferred_initializers__);