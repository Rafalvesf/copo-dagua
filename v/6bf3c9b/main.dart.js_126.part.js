((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,H,I,C={
cIB(d,e){return C.dKl(d,e)},
dKl(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cIB=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("create_pay_request",A.R(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cIB)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.cV(A.p(J.i(s,"expires_at")))
p=p==null?null:p.dH()
if(p==null)p=new A.ab(Date.now(),0,!1).e8(6e8)
v=new A.Zc(null,new C.aw0(r,q,p))
x=1
break}r=r.b(s)?A.p(J.i(s,"result")):"error"
v=new A.Zc(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.Zc("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cIB,w)},
cHM(d){return C.dJF(d)},
dJF(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cHM=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.P().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aF("cancel_pay_request",A.R(["p_id",d],y.N,s),s),$async$cHM)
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
return A.m($async$cHM,w)},
dMe(d,e){var x=$.P().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.M_(0,"pay-request-"+d,B.yn).NT(new C.cKI(e),B.GN,new H.Fx(I.ya,"id",d),"public","pay_requests").PJ(0)},
cNz(d){return C.dNq(d)},
dNq(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cNz=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("pay_request_info",A.R(["p_code",d],y.N,q),q),$async$cNz)
case 7:s=f
if(!y.f.b(s)){v=D.a25
x=1
break}r=A.p(J.i(s,"result"))
q=A.w(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.p(p==null?"":p)
o=A.aF(J.i(s,"amount_cents"))
o=o==null?null:B.k.F(o)
if(o==null)o=0
n=A.w(J.i(s,"description"))
v=new C.a6u(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a25
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cNz,w)},
alv(d){return C.dKJ(d)},
dKJ(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$alv=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.P().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f2("event-pay",d),$async$alv)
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
return A.m($async$alv,w)},
aw0:function aw0(d,e,f){this.a=d
this.b=e
this.c=f},
cKI:function cKI(d){this.a=d},
a6u:function a6u(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cSa(d){return C.dO6(d)},
dO6(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cSa=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aF("scan_qr",A.R(["p_token",b0],y.N,o),o),$async$cSa)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.H6
x=1
break}o=A.p(J.i(s,"result"))
n=A.w(J.i(s,"scan_id"))
m=A.w(J.i(s,"name"))
l=A.w(J.i(s,"avatar_url"))
r=A.a([],y.E)
k=y.g
j=k.a(J.i(s,"items"))
j=J.ao(j==null?B.ah:j)
while(j.q()){q=j.gE(j)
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
J.bo(r,new C.ayQ(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.w(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dM(p)
p=p===!0?"entry":"profile"}k=A.w(J.i(s,"profile_id"))
v=new C.G_(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cQ){v=D.H6
x=1
break}else{v=D.H6
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cSa,w)},
aW6(d,e){return C.dO5(d,e)},
dO5(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aW6=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.P().b
p===$&&A.b()
x=10
return A.d(p.aF("scan_booking_arrival",A.R(["p_scan",d,"p_booking",e.c],r,q),q),$async$aW6)
case 10:o=g
x=8
break
case 9:p=$.P().b
p===$&&A.b()
x=11
return A.d(p.aF("scan_check_in",A.R(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aW6)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.Za(null,"error")
x=1
break}r=A.p(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cV(A.p(q==null?"":q))
q=q==null?null:q.dH()
v=new A.Za(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.Za(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aW6,w)},
ayQ:function ayQ(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
G_:function G_(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d_2(d){return B.f.aO(B.j.k(A.hZ(d)),2,"0")+":"+B.f.aO(B.j.k(A.hN(d)),2,"0")},
d91(d){return new C.G0(d,null)},
dp9(){return new C.Dg(null)},
dvN(d){return new C.Fj(d,null)},
dCR(d){var x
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
default:x=A.aVQ(d)
break}return x},
dCT(d){var x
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
dCS(d){var x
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
ajM:function ajM(d,e){this.c=d
this.a=e},
H8:function H8(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
G0:function G0(d,e){this.c=d
this.a=e},
aOQ:function aOQ(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cvY:function cvY(d,e){this.a=d
this.b=e},
cvZ:function cvZ(d,e,f){this.a=d
this.b=e
this.c=f},
cw5:function cw5(d){this.a=d},
cw4:function cw4(d){this.a=d},
cw3:function cw3(d){this.a=d},
cw2:function cw2(d){this.a=d},
cw1:function cw1(d,e){this.a=d
this.b=e},
cw_:function cw_(d,e,f){this.a=d
this.b=e
this.c=f},
cw0:function cw0(d){this.a=d},
wo:function wo(d,e,f){this.c=d
this.d=e
this.a=f},
we:function we(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bMI:function bMI(){},
Dg:function Dg(d){this.a=d},
acp:function acp(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bON:function bON(d,e){this.a=d
this.b=e},
bOG:function bOG(d){this.a=d},
bOH:function bOH(d){this.a=d},
bOI:function bOI(d,e){this.a=d
this.b=e},
bOU:function bOU(d,e){this.a=d
this.b=e},
bOT:function bOT(){},
bOV:function bOV(d,e){this.a=d
this.b=e},
bOM:function bOM(d,e){this.a=d
this.b=e},
bOS:function bOS(d){this.a=d},
bOQ:function bOQ(d){this.a=d},
bOR:function bOR(d,e){this.a=d
this.b=e},
bOE:function bOE(){},
bOC:function bOC(d){this.a=d},
bOD:function bOD(d){this.a=d},
bOF:function bOF(d){this.a=d},
bOL:function bOL(d){this.a=d},
bOW:function bOW(d){this.a=d},
bOJ:function bOJ(d){this.a=d},
bOK:function bOK(d,e){this.a=d
this.b=e},
bOP:function bOP(){},
bOO:function bOO(d){this.a=d},
Fj:function Fj(d,e){this.c=d
this.a=e},
aga:function aga(){this.c=this.a=this.d=null},
clx:function clx(d){this.a=d},
cly:function cly(d,e){this.a=d
this.b=e},
clv:function clv(d){this.a=d},
clw:function clw(d){this.a=d},
clz:function clz(d){this.a=d},
clA:function clA(d){this.a=d},
aPy:function aPy(d,e,f){this.c=d
this.d=e
this.a=f},
cxI:function cxI(d){this.a=d},
cxJ:function cxJ(d){this.a=d}},D,K,F,L,M,G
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
C.aw0.prototype={}
C.a6u.prototype={}
C.ayQ.prototype={}
C.G_.prototype={
gau(d){return this.c}}
C.ajM.prototype={
t(d){var x=null
return A.A(x,this.c,B.r,x,x,$.cUC(),x,x,x,B.cN,x,x,x)}}
C.H8.prototype={
t(d){var x=null,w=A.a([A.a5(A.h(this.c,x,x,x,x,B.ce,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.h(v,x,x,x,x,B.bJ,x,x))
v=this.e
if(v!=null)w.push(v)
return A.A(x,A.M(w,B.u,B.h,B.l,0,x),B.r,x,x,D.Ku,x,x,x,B.ei,x,x,x)}}
C.G0.prototype={
P(){return new C.aOQ(A.E(y.N,y.R))}}
C.aOQ.prototype={
KM(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$KM=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cSa(u.a.c),$async$KM)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ae(t).Gk("/u/"+A.p(s),null,y.X)
v=new A.aR($.aV,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$KM,w)},
a47(d,e){var x=e.c
return x==null?"e"+e.b:x},
Ro(d,e){return this.aUR(d,e)},
aUR(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Ro=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cvY(u,e))
t=d.b
t.toString
x=3
return A.d(C.aW6(t,e),$async$Ro)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cvZ(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$Ro,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.KM()
return A.cO(null,B.by,A.bF(!0,A.b8t(new C.cw5(x),w,y.A),null,B.Y,!0),!0,null)},
bdA(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bSu
break
case"own_code":x=D.bSJ
break
case"not_found":x=D.bS4
break
default:x=D.bSM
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
q=A.a([B.l0,A.b_(r,o?B.X:B.fX,p,p,96),B.a0,A.h(v,p,p,p,p,B.hp,B.a3,p),B.M,A.h(u,p,p,p,p,D.c4N,B.a3,p)],x)
if(o)B.e.n(q,A.a([B.dZ,new A.am(A.bE(B.t9,new C.cw3(this),p),p)],x))
return q},
bcM(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.M(A.a([new A.cg(r,44,d.d,!1,!0,s),B.aj,A.a5(A.x(A.a([A.h(r,s,s,s,s,B.jq,s,s),D.c7R],x),B.G,B.h,B.l),1),B.ab,D.coG],x),B.u,B.h,B.l,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.S,new A.db(B.bj,s,s,A.aG(new A.am(A.ht(D.ca8,new C.cw1(this,d),A.fY(s,s,B.t,s,s,s,s,s,s,B.x,s,s,B.c2,s,B.aa,B.bi,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ajM(A.x(w,B.E,B.h,B.l),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bO,D.c8n],x))
else for(t=0;t<v.length;v.length===u||(0,A.I)(v),++t)B.e.n(w,this.b6m(0,d,v[t]))
return w},
b6m(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a47(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
s=i}i=A.h(k?"A TUA MARCA\xc7\xc3O":"ENTRADA NO TEU EVENTO",n,n,n,n,B.aH,n,n)
x=y.p
r=A.a([A.h(f.d,n,n,n,n,B.jq,n,n)],x)
q=f.e
if(q!=null)r.push(new A.S(F.uS,A.h(B.cG[A.er(q)-1]+", "+A.aw(q)+" "+B.bb[A.aq(q)-1],n,n,n,n,B.L,n,n),n))
r.push(B.ad)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.H8("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.H8("Pessoas",A.p(p),n,n))
q.push(new C.H8("Chegada",n,v?new C.wo("Registada \xe0s "+C.d_2(w),!0,n):D.acV,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wo(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.coI
p=v?new C.wo("Registada \xe0s "+C.d_2(w),!0,n):D.acV
B.e.n(r,A.a([new C.H8("Bilhete",n,q,n),new C.H8("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.S(B.jP,A.h(t,n,n,n,n,B.ki,n,n),n))
i=A.a([B.bO,i,B.ar,new C.ajM(A.x(r,B.E,B.h,B.l),n)],x)
if(s||k)i.push(B.S)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cw_(o,e,f):n
if(r===m)r=B.yN
else r=A.h(k?"Registar chegada":"Registar entrada",n,n,n,n,B.l8,n,n)
t.push(A.a5(A.aG(new A.am(A.bE(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.ac)
x.push(A.a5(A.aG(new A.am(A.ht(D.cbO,new C.cw0(o),A.fY(n,n,B.t,n,n,n,n,n,n,B.x,n,n,n,n,B.aa,B.bi,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.M(t,B.u,B.h,B.l,0,n))
return i}}
C.wo.prototype={
t(d){var x=null,w=this.d,v=w?B.d5:B.e5,u=A.a4(999)
return A.A(x,A.h(this.c,x,x,x,x,A.aH(x,x,w?B.d6:B.cx,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.r,x,x,new A.Q(v,x,x,u,x,x,B.z),x,x,x,B.dI,x,x,x)}}
C.we.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.mo:A.h(x.c,w,w,w,w,B.eJ,w,w)
if(x.e)v=new A.am(A.ht(u,x.d,A.fY(w,w,B.t,w,w,w,w,w,w,B.x,w,w,w,w,B.aa,B.bi,w,w,w,w)),w)
else{v=v?new C.bMI():x.d
v=new A.am(A.bE(u,v,A.cd(B.x,B.x.c3(0.35),B.t,B.t,w,w,B.aa,w,w,w)),w)}return A.aG(v,52,1/0)}}
C.Dg.prototype={
P(){return new C.acp(new A.aI(B.an,$.aa()))}}
C.acp.prototype={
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
bdv(d){this.p(new C.bON(this,d))},
Rp(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$Rp=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bOG(u))
t=B.f.C(u.e.a.a)
s=u.d
x=3
return A.d(C.cIB(s,t.length===0?null:t),$async$Rp)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bOH(u))
q=r.b
if(q==null){s=r.a
v=u.biQ(s==null?"error":s)
x=1
break}u.p(new C.bOI(u,q))
u.bmk(q)
case 1:return A.l(v,w)}})
return A.m($async$Rp,w)},
bmk(d){var x=this
x.UL()
x.y=C.dMe(d.a,x.gb9s())
x.z=A.rm(B.hz,new C.bOU(x,d))
x.Q=A.rm(B.uP,new C.bOV(x,d))},
a4P(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bOM(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aJ(0)
x=w.Q
if(x!=null)x.aJ(0)}},
biQ(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hf(!0,new C.bOS(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.O(y.q).f.a4(A.c7(w,w,w,w,w,B.y,w,A.h(x,w,w,w,w,w,w,w),w,B.U,w,w,w,w,w,w,w,w,w,w))},
D8(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$D8=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.hf(!0,new C.bOE(),t,y.x),$async$D8)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cHM(s.a),$async$D8)
case 6:if(u.c==null){x=1
break}case 4:u.UL()
u.p(new C.bOF(u))
case 1:return A.l(v,w)}})
return A.m($async$D8,w)},
aoo(){this.UL()
this.p(new C.bOL(this))},
akD(){var x,w=this
if(w.r!=null)if(w.w==="open")w.D8()
else w.aoo()
else{x=w.c
x.toString
A.an(x,!1).iw()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.o6(B.lN,x.gaZd(),"Voltar"),s=A.h(u?"Cobrar":"QR para pagar",w,w,w,w,B.hp,w,w)
return A.cXM(u,A.cO(w,B.by,A.bF(!0,new A.S(L.NI,A.x(A.a([new A.db(B.bj,w,w,t,w),B.S,s,B.bO,A.a5(u?x.b6v():x.bdY(v),1)],y.p),B.E,B.h,B.l),w),w,B.Y,!0),!0,w),new C.bOW(x),y.K)},
b6v(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bOJ(o),j=$.cUC(),i=y.p
j=A.A(n,A.x(A.a([A.h(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.L,B.a3,n),B.ad,A.bj(n,n,n,A.h(E.cIW(m),n,n,n,n,D.c0F,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a4,n)],i),B.u,B.h,B.l),B.r,n,n,j,n,n,n,D.ase,n,n,n)
m=A.a4(999)
x=A.aW(B.bd,0.5)
m=A.a([j,B.ad,A.A(n,A.M(A.a([D.c83,B.ac,A.a5(A.cs(n,B.a7,!1,n,!0,B.y,n,A.cv(),o.e,n,n,n,n,n,2,D.aFg,B.a_,!0,n,!0,n,!1,n,B.aC,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ak,n,n,n,n,n,n,n,n,n,n,n,B.mv,!0,B.ax,n,B.fQ,n,n,n,n),1)],i),B.u,B.h,B.l,0,n),B.r,n,n,new A.Q(B.t,n,x,m,n,n,B.z),n,44,n,B.c2,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bBz[w]
x=B.e.gJ(v)==="1"?16:10
u=A.a([],i)
for(t=A.en(v,0,j),s=J.ao(t.a),r=t.b,t=new A.bW(s,r,A.u(t).i("bW<1>"));t.q();){q=t.c
q=q>=0?new A.Y(r+q,s.gE(s)):A.al(A.c0())
p=A.a([],i)
if(q.a>0)p.push(B.ac)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bP(n,x,n,n),A.M(u,B.u,B.h,B.l,0,n)],i))}m=A.a5(A.cX(m,n,B.Y,n,n,!1,!1),1)
j=o.f
return A.x(A.a([m,B.S,new C.we("Mostrar o QR para pagar",l?o.gakE():n,!1,j,n)],i),B.E,B.h,B.l)},
bdY(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.cd(new A.ab(Date.now(),0,!1)).a
x=h<0?0:B.j.aL(h,1e6)
w=""+B.j.aL(x,60)+":"+B.f.aO(B.j.k(B.j.aD(x,60)),2,"0")
v=B.f.C(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.Y("Pago \xe0s "+C.d_2(h==null?new A.ab(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bQy
break
case"cancelled":h=D.bQq
break
default:h=D.bRE
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bOP()
q=j.c
q.toString
q=A.n8(q,!1).a0(0,$.bc(),y.D).b
p=q==null?i:q.x
q=$.cUC()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.C(p).length!==0)n.push(A.h(B.f.C(p),i,i,i,i,B.jq,B.a3,i))
n.push(new A.S(F.uS,A.h(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.L,B.a3,i),i))
n.push(B.S)
if(g)n.push(D.bWX)
else{m=A.a4(16)
l=A.aW(B.bd,0.5)
k=f?1:0.15
n.push(A.A(i,A.fz(A.bqz(B.t,A.kJ("/pagar/"+d.b),B.GP,B.GQ,B.Y,"QR para pagar "+E.cIW(j.d),186),k),B.r,i,i,new A.Q(B.t,i,l,m,i,i,B.z),i,i,i,B.cN,i,i,i))}n.push(B.S)
n.push(A.h(E.cIW(j.d),i,i,i,i,B.hp,i,i))
n.push(B.aP)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.h(m,i,i,i,i,B.L,B.a3,i))
if(f)B.e.n(n,A.a([B.ad,D.coJ],o))
q=A.A(i,A.x(n,B.u,B.h,B.l),B.r,i,i,q,i,i,i,B.cN,i,i,i)
n=A.bj(i,i,i,h.$2("Estado",new C.wo(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a4,i)
h=A.a([A.a5(A.cX(A.a([q,B.aA,n,h.$2("Expira em",A.h(f?w:"\u2014",i,i,i,i,B.bJ,i,i))],o),i,B.Y,i,i,!1,!1),1),B.S],o)
if(f)h.push(new C.we("Cancelar cobran\xe7a",j.gaZe(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.we("Nova cobran\xe7a",j.gb8m(),!1,!1,i),B.ad,new C.we("Fechar",new C.bOO(j),!0,!1,i)],o))
else h.push(new C.we("Mostrar outro QR",j.gakE(),!1,j.f,i))
return A.x(h,B.E,B.h,B.l)}}
C.Fj.prototype={
P(){return new C.aga()}}
C.aga.prototype={
ae(){this.aq()
this.IC()},
IC(){var x=0,w=A.n(y.H),v=this,u
var $async$IC=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.clx(v))
x=2
return A.d(C.cNz(v.a.c),$async$IC)
case 2:u=e
if(v.c!=null)v.p(new C.cly(v,u))
return A.l(null,w)}})
return A.m($async$IC,w)},
aSp(d){var x=null,w=d.e,v=w==null?x:B.f.C(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.nV("",d.c,"pay_request",d.d/100,x,x,new C.clv(this),!1,new C.clw(d),B.VT,x,w,C.dKM(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new M.UE(this.aSp(t),u)
x=s?"Pagar":C.dCT(t.a)
if(s)s=D.aIe
else{s=t.a
w=y.p
v=A.a([A.bZ(A.Jv(s==="paid"?B.h1:B.qb,3,u,120),u,u),B.S,A.h(C.dCS(s),u,u,u,u,B.jn,B.a3,u),B.br],w)
if(s==="error")B.e.n(v,A.a([new C.we("Tentar outra vez",this.gaZf(),!1,!1,u),B.ad,new C.we("Fechar",new C.clz(d),!0,!1,u)],w))
else v.push(new C.we("OK",new C.clA(d),!1,!1,u))
s=v}return new C.aPy(x,s,u)}}
C.aPy.prototype={
t(d){var x=null,w=A.aS(d,x,y.w).w,v=A.a5(A.d4(B.bx,x,B.a_,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cxI(d),x,x,x,x,x,x,!1,B.aZ),1),u=y.p,t=A.a([A.bZ(A.A(x,x,B.r,x,x,new A.Q(G.LJ,x,x,A.a4(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aA,A.M(A.a([A.a5(A.h(this.c,x,x,x,x,B.b4,x,x),1),A.o6(B.hb,new C.cxJ(d),"Fechar")],u),B.u,B.h,B.l,0,x),B.a0],u)
B.e.n(t,this.d)
return A.hj(!1,B.aJ,!0,x,A.x(A.a([v,A.A(x,A.x(t,B.E,B.h,B.I),B.r,x,x,G.Kw,x,x,x,new A.a2(20,10,20,20+w.r.d),x,x,1/0)],u),B.u,B.k2,B.l),B.r,x,0,x,x,x,x,x,B.fk)}}
var z=a.updateTypes(["D<~>()","~()","G(N,m4<G_>)","~(c)","c(c)"])
C.cKI.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:152}
C.cvY.prototype={
$0(){var x=this.a
return x.f=x.a47(0,this.b)},
$S:0}
C.cvZ.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a47(0,this.b),this.c)},
$S:0}
C.cw5.prototype={
$2(d,e){var x,w,v,u=null,t=e.b
if(t==null)return D.bXG
x=y.p
w=A.a([A.M(A.a([A.o6(B.lN,new C.cw4(d),"Voltar")],x),B.u,B.h,B.l,0,u)],x)
v=t.a==="ok"
if(v)B.e.n(w,A.a([B.S,D.cgn,B.bO],x))
else w.push(B.a0)
x=this.a
if(!v)B.e.n(w,x.bdA(t))
else B.e.n(w,x.bcM(t))
return A.cX(w,u,B.CR,u,u,!1,!1)},
$S:z+2}
C.cw4.prototype={
$0(){return A.an(this.a,!1).iw()},
$S:0}
C.cw3.prototype={
$0(){var x=this.a
return x.p(new C.cw2(x))},
$S:0}
C.cw2.prototype={
$0(){var x=this.a
return x.d=x.KM()},
$S:0}
C.cw1.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cw_.prototype={
$0(){return this.a.Ro(this.b,this.c)},
$S:0}
C.cw0.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/cobrar",null,y.X)},
$S:0}
C.bMI.prototype={
$0(){},
$S:0}
C.bON.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.j.aL(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dl(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bOG.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bOH.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bOI.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bOU.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.h1(new A.ab(Date.now(),0,!1)))x.a4P("expired")
else x.p(new C.bOT())},
$S:59}
C.bOT.prototype={
$0(){},
$S:0}
C.bOV.prototype={
$1(d){return this.aEs(d)},
aEs(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.alv(A.R(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.i(t,"state"),"paid"))s.a4P("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:420}
C.bOM.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.ab(Date.now(),0,!1)},
$S:0}
C.bOS.prototype={
$1(d){var x=null
return new A.f0(D.c8h,D.cbr,A.a([new A.am(A.cR(B.mx,x,x,new C.bOQ(d),x,x),x),new A.am(A.bE(D.c9p,new C.bOR(this.a,d),x),x)],y.p),x)},
$S:19}
C.bOQ.prototype={
$0(){return A.an(this.a,!1).by()},
$S:0}
C.bOR.prototype={
$0(){A.an(this.b,!1).by()
var x=this.a.c
x.toString
A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
C.bOE.prototype={
$1(d){var x=null
return new A.f0(D.cb7,D.caC,A.a([new A.am(A.cR(D.cbq,x,x,new C.bOC(d),x,x),x),new A.am(A.bE(D.c9l,new C.bOD(d),x),x)],y.p),x)},
$S:19}
C.bOC.prototype={
$0(){return A.an(this.a,!1).ao(!1)},
$S:0}
C.bOD.prototype={
$0(){return A.an(this.a,!1).ao(!0)},
$S:0}
C.bOF.prototype={
$0(){return this.a.r=null},
$S:0}
C.bOL.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kP(0,B.kd)},
$S:0}
C.bOW.prototype={
$2(d,e){if(!d)this.a.akD()},
$S:210}
C.bOJ.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a4(16),t=A.a4(16)
return A.a5(A.bj(x,!0,x,A.hj(!1,B.aJ,!0,x,A.f_(!1,t,!0,A.aG(A.bZ(w?D.aE4:A.h(d,x,x,x,x,B.p3,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bOK(this.a,d),x,x,x,x,x,x,x),B.r,B.t,0,x,x,new A.fN(u,D.Kh),x,x,B.cW),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a4,x),1)},
$S:267}
C.bOK.prototype={
$0(){return this.a.bdv(this.b)},
$S:0}
C.bOP.prototype={
$2(d,e){var x=null
return A.A(x,A.M(A.a([A.a5(A.h(d,x,x,x,x,B.ce,x,x),1),e],y.p),B.u,B.h,B.l,0,x),B.r,x,x,D.Ku,x,x,x,B.cm,x,x,x)},
$S:1368}
C.bOO.prototype={
$0(){var x=this.a.c
x.toString
return A.an(x,!1).iw()},
$S:0}
C.clx.prototype={
$0(){return this.a.d=null},
$S:0}
C.cly.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.clv.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aEK(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aEK(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.alv(A.R(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a6(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.ajz)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b0o(A.p(t)))
v=A.cNA(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:156}
C.clw.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.oE
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.alv(A.R(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.Y(r.o(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1369}
C.clz.prototype={
$0(){return A.iK(this.a,!0)},
$S:0}
C.clA.prototype={
$0(){return A.iK(this.a,!0)},
$S:0}
C.cxI.prototype={
$0(){return A.iK(this.a,!0)},
$S:0}
C.cxJ.prototype={
$0(){return A.iK(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dKM","dCR",4)
var u
w(u=C.acp.prototype,"gakE","Rp",0)
v(u,"gb9s","a4P",3)
w(u,"gaZe","D8",0)
w(u,"gb8m","aoo",1)
w(u,"gaZd","akD",1)
w(C.aga.prototype,"gaZf","IC",0)})();(function inheritance(){var x=a.inheritMany
x(A.L,[C.aw0,C.a6u,C.ayQ,C.G_])
x(A.bt,[C.cKI,C.bOU,C.bOV,C.bOS,C.bOE,C.bOJ,C.clv])
x(A.G,[C.ajM,C.H8,C.wo,C.we,C.aPy])
x(A.H,[C.G0,C.Dg,C.Fj])
x(A.a0,[C.aOQ,C.acp,C.aga])
x(A.bT,[C.cvY,C.cvZ,C.cw4,C.cw3,C.cw2,C.cw1,C.cw_,C.cw0,C.bMI,C.bON,C.bOG,C.bOH,C.bOI,C.bOT,C.bOM,C.bOQ,C.bOR,C.bOC,C.bOD,C.bOF,C.bOL,C.bOK,C.bOO,C.clx,C.cly,C.clw,C.clz,C.clA,C.cxI,C.cxJ])
x(A.cJ,[C.cw5,C.bOW,C.bOP])})()
A.bD(b.typeUniverse,JSON.parse('{"ajM":{"G":[],"e":[],"f":[]},"H8":{"G":[],"e":[],"f":[]},"G0":{"H":[],"e":[],"f":[]},"aOQ":{"a0":["G0"]},"wo":{"G":[],"e":[],"f":[]},"we":{"G":[],"e":[],"f":[]},"Dg":{"H":[],"e":[],"f":[]},"acp":{"a0":["Dg"]},"Fj":{"H":[],"e":[],"f":[]},"aga":{"a0":["Fj"]},"aPy":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cH"),E:x("r<ayQ>"),s:x("r<c>"),p:x("r<e>"),P:x("a3<c,@>"),f:x("a3<@,@>"),w:x("dS"),K:x("L"),y:x("a6u"),m:x("ox"),k:x("+(c,bm)"),R:x("+at,result(ab?,c)"),u:x("+error,request(c?,aw0?)"),A:x("G_"),N:x("c"),v:x("aR<G_>"),q:x("dj"),x:x("C"),z:x("@"),g:x("t<@>?"),X:x("L?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Kh=new A.b9(B.bd,0.5,B.af,-1)
D.af6=new A.dN(D.Kh,B.ae,B.ae,B.ae)
D.Ku=new A.Q(null,null,D.af6,null,null,null,B.z)
D.ajz=new A.Dm("invalid_state")
D.ase=new A.a2(14,18,14,18)
D.aCf=new A.b2(57483,"HeroiconsSolid",null,!1)
D.aE4=new A.b8(D.aCf,22,B.x,null,null,null)
D.aFg=new A.dF(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aQ,null,null,B.aQ,B.aQ,!0,null,null,null,null)
D.bXk=new A.kA(40,40,20,B.t,0,null)
D.bXc=new A.kA(null,32,12,B.t,1,null)
D.azR=new A.bI(1,B.at,D.bXc,null)
D.bwg=x([D.bXk,B.aj,D.azR],y.p)
D.bTv=new A.nZ(B.bQ,B.h,B.l,B.u,null,B.cf,null,0,D.bwg,null)
D.bXe=new A.kA(null,120,22,B.t,1,null)
D.bXj=new A.kA(null,56,22,B.t,2,null)
D.bXm=new A.kA(null,52,26,B.t,2,null)
D.aIe=x([D.bTv,B.bO,D.bXe,B.S,D.bXj,B.a0,D.bXm],y.p)
D.bx3=x(["1","2","3"],y.s)
D.bvN=x(["4","5","6"],y.s)
D.btD=x(["7","8","9"],y.s)
D.b6u=x(["00","0","del"],y.s)
D.bBz=x([D.bx3,D.bvN,D.btD,D.b6u],A.B("r<t<c>>"))
D.a25=new C.a6u("error",null,"",0,null)
D.bQq=new A.Y("Cancelado",!1)
D.bQy=new A.Y("Expirou",!1)
D.bRE=new A.Y("\xc0 espera\u2026",!1)
D.bS4=new A.bR(K.kI,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bSu=new A.bR(B.fg,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bSJ=new A.bR(B.lQ,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bSM=new A.bR(B.E3,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.byF=x([],y.E)
D.H6=new C.G_("error",null,null,null,D.byF,"entry",null)
D.aux=new A.om(B.h1,150,3,null,null)
D.ajc=new A.eQ(B.J,null,null,D.aux,null)
D.bWX=new A.bP(null,214,D.ajc,null)
D.bXG=new A.vW(!1,3,!1,null)
D.c0F=new A.O(!0,B.x,null,null,null,null,44,B.F,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c4N=new A.O(!0,B.x,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c7R=new A.F("Leste o QR agora",null,B.L,null,null,null,null,null,null,null)
D.c83=new A.F("O qu\xea",null,B.L,null,null,null,null,null,null,null)
D.c8h=new A.F("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.c8n=new A.F("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.kg,null,null,null,null,null,null,null)
D.c9l=new A.F("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.c9p=new A.F("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.ca8=new A.F("Ver perfil",null,B.t0,null,null,null,null,null,null,null)
D.caC=new A.F("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cb7=new A.F("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cbq=new A.F("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cbr=new A.F("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cbO=new A.F("Cobrar",null,B.l8,null,null,null,null,null,null,null)
D.cgn=new A.F("Quem \xe9",null,B.hp,null,null,null,null,null,null,null)
D.coG=new C.wo("Verificado",!0,null)
D.acV=new C.wo("Por registar",!1,null)
D.coI=new C.wo("Sem bilhete pago",!1,null)
D.coJ=new C.wo("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dVI","cUC",()=>{var w=A.a4(16)
return A.doT(A.aW(B.bd,0.5),w,null,B.t,null,null,B.z)})})()};
(a=>{a["Vo6Sg/HEPiv49N6iIcnoVOQBXtE="]=a.current})($__dart_deferred_initializers__);