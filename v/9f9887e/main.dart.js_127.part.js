((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,H,I,C={
cIv(d,e){return C.dKb(d,e)},
dKb(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cIv=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("create_pay_request",A.R(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cIv)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.cZ(A.p(J.i(s,"expires_at")))
p=p==null?null:p.dH()
if(p==null)p=new A.aa(Date.now(),0,!1).e9(6e8)
v=new A.Ze(null,new C.aw2(r,q,p))
x=1
break}r=r.b(s)?A.p(J.i(s,"result")):"error"
v=new A.Ze(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.Ze("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cIv,w)},
cHF(d){return C.dJv(d)},
dJv(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cHF=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.Q().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aF("cancel_pay_request",A.R(["p_id",d],y.N,s),s),$async$cHF)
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
return A.m($async$cHF,w)},
dM4(d,e){var x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.M_(0,"pay-request-"+d,B.ym).NT(new C.cKC(e),B.GR,new H.Fw(I.y7,"id",d),"public","pay_requests").PJ(0)},
cNw(d){return C.dNh(d)},
dNh(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cNw=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("pay_request_info",A.R(["p_code",d],y.N,q),q),$async$cNw)
case 7:s=f
if(!y.f.b(s)){v=D.a23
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
v=D.a23
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cNw,w)},
alw(d){return C.dKz(d)},
dKz(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$alw=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f2("event-pay",d),$async$alw)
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
if(o instanceof A.pq){q=o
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
return A.m($async$alw,w)},
aw2:function aw2(d,e,f){this.a=d
this.b=e
this.c=f},
cKC:function cKC(d){this.a=d},
a6v:function a6v(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cS7(d){return C.dNY(d)},
dNY(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cS7=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aF("scan_qr",A.R(["p_token",b0],y.N,o),o),$async$cS7)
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
j=J.an(j==null?B.ai:j)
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
a1=A.cZ(A.p(a1==null?"":a1))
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
a7=A.cZ(A.p(a7==null?"":a7))
a7=a7==null?null:a7.dH()
J.o(h.h(i,"can_charge"),!0)
J.bn(r,new C.ayT(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.w(J.i(s,"mode"))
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
if(A.a9(a9) instanceof A.cQ){v=D.H8
x=1
break}else{v=D.H8
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cS7,w)},
aW7(d,e){return C.dNX(d,e)},
dNX(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aW7=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.Q().b
p===$&&A.b()
x=10
return A.d(p.aF("scan_booking_arrival",A.R(["p_scan",d,"p_booking",e.c],r,q),q),$async$aW7)
case 10:o=g
x=8
break
case 9:p=$.Q().b
p===$&&A.b()
x=11
return A.d(p.aF("scan_check_in",A.R(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aW7)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.Zc(null,"error")
x=1
break}r=A.p(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cZ(A.p(q==null?"":q))
q=q==null?null:q.dH()
v=new A.Zc(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.Zc(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aW7,w)},
ayT:function ayT(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cZW(d){return B.f.aO(B.j.k(A.hZ(d)),2,"0")+":"+B.f.aO(B.j.k(A.hN(d)),2,"0")},
d8T(d){return new C.G0(d,null)},
dp_(){return new C.De(null)},
dvD(d){return new C.Fi(d,null)},
dCI(d){var x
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
default:x=A.aVR(d)
break}return x},
dCK(d){var x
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
dCJ(d){var x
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
ajN:function ajN(d,e){this.c=d
this.a=e},
H7:function H7(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
G0:function G0(d,e){this.c=d
this.a=e},
aOS:function aOS(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cvS:function cvS(d,e){this.a=d
this.b=e},
cvT:function cvT(d,e,f){this.a=d
this.b=e
this.c=f},
cw_:function cw_(d){this.a=d},
cvZ:function cvZ(d){this.a=d},
cvY:function cvY(d){this.a=d},
cvX:function cvX(d){this.a=d},
cvW:function cvW(d,e){this.a=d
this.b=e},
cvU:function cvU(d,e,f){this.a=d
this.b=e
this.c=f},
cvV:function cvV(d){this.a=d},
wp:function wp(d,e,f){this.c=d
this.d=e
this.a=f},
wf:function wf(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bMM:function bMM(){},
De:function De(d){this.a=d},
acp:function acp(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bOR:function bOR(d,e){this.a=d
this.b=e},
bOK:function bOK(d){this.a=d},
bOL:function bOL(d){this.a=d},
bOM:function bOM(d,e){this.a=d
this.b=e},
bOY:function bOY(d,e){this.a=d
this.b=e},
bOX:function bOX(){},
bOZ:function bOZ(d,e){this.a=d
this.b=e},
bOQ:function bOQ(d,e){this.a=d
this.b=e},
bOW:function bOW(d){this.a=d},
bOU:function bOU(d){this.a=d},
bOV:function bOV(d,e){this.a=d
this.b=e},
bOI:function bOI(){},
bOG:function bOG(d){this.a=d},
bOH:function bOH(d){this.a=d},
bOJ:function bOJ(d){this.a=d},
bOP:function bOP(d){this.a=d},
bP_:function bP_(d){this.a=d},
bON:function bON(d){this.a=d},
bOO:function bOO(d,e){this.a=d
this.b=e},
bOT:function bOT(){},
bOS:function bOS(d){this.a=d},
Fi:function Fi(d,e){this.c=d
this.a=e},
agc:function agc(){this.c=this.a=this.d=null},
clt:function clt(d){this.a=d},
clu:function clu(d,e){this.a=d
this.b=e},
clr:function clr(d){this.a=d},
cls:function cls(d){this.a=d},
clv:function clv(d){this.a=d},
clw:function clw(d){this.a=d},
aPz:function aPz(d,e,f){this.c=d
this.d=e
this.a=f},
cxB:function cxB(d){this.a=d},
cxC:function cxC(d){this.a=d}},D,K,L,F,M,G
J=c[1]
A=c[0]
B=c[2]
E=c[86]
H=c[125]
I=c[241]
C=a.updateHolder(c[14],C)
D=c[282]
K=c[233]
L=c[243]
F=c[283]
M=c[56]
G=c[284]
C.aw2.prototype={}
C.a6v.prototype={}
C.ayT.prototype={}
C.G_.prototype={
gau(d){return this.c}}
C.ajN.prototype={
t(d){var x=null
return A.B(x,this.c,B.r,x,x,$.cUx(),x,x,x,B.cM,x,x,x)}}
C.H7.prototype={
t(d){var x=null,w=A.a([A.a5(A.h(this.c,x,x,x,x,B.ce,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.h(v,x,x,x,x,B.bJ,x,x))
v=this.e
if(v!=null)w.push(v)
return A.B(x,A.N(w,B.u,B.h,B.l,0,x),B.r,x,x,D.Ku,x,x,x,B.eh,x,x,x)}}
C.G0.prototype={
P(){return new C.aOS(A.E(y.N,y.R))}}
C.aOS.prototype={
KN(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$KN=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cS7(u.a.c),$async$KN)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ae(t).Gj("/u/"+A.p(s),null,y.X)
v=new A.aR($.aV,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$KN,w)},
a46(d,e){var x=e.c
return x==null?"e"+e.b:x},
Ro(d,e){return this.aUQ(d,e)},
aUQ(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Ro=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cvS(u,e))
t=d.b
t.toString
x=3
return A.d(C.aW7(t,e),$async$Ro)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cvT(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$Ro,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.KN()
return A.cO(null,B.bA,A.bF(!0,A.b8u(new C.cw_(x),w,y.A),null,B.Y,!0),!0,null)},
bdz(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bT6
break
case"own_code":x=D.bTl
break
case"not_found":x=D.bSB
break
default:x=D.bTo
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
q=A.a([B.l0,A.b4(r,o?B.V:B.fW,p,p,96),B.a_,A.h(v,p,p,p,p,B.hT,B.a3,p),B.M,A.h(u,p,p,p,p,D.c5u,B.a3,p)],x)
if(o)B.e.n(q,A.a([B.dZ,new A.am(A.bD(B.t3,new C.cvY(this),p),p)],x))
return q},
bcM(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.N(A.a([new A.cg(r,44,d.d,!1,!0,s),B.ak,A.a5(A.x(A.a([A.h(r,s,s,s,s,B.jm,s,s),D.c8y],x),B.G,B.h,B.l),1),B.aa,D.cpq],x),B.u,B.h,B.l,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.T,new A.db(B.bi,s,s,A.aG(new A.am(A.ht(D.caO,new C.cvW(this,d),A.fZ(s,s,B.t,s,s,s,s,s,s,B.x,s,s,B.bZ,s,B.ab,B.bl,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ajN(A.x(w,B.E,B.h,B.l),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bO,D.c94],x))
else for(t=0;t<v.length;v.length===u||(0,A.I)(v),++t)B.e.n(w,this.b6m(0,d,v[t]))
return w},
b6m(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a46(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
r=A.a([A.h(f.d,n,n,n,n,B.jm,n,n)],x)
q=f.e
if(q!=null)r.push(new A.S(F.uN,A.h(B.cP[A.ey(q)-1]+", "+A.aw(q)+" "+B.bc[A.aq(q)-1],n,n,n,n,B.L,n,n),n))
r.push(B.ae)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.H7("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.H7("Pessoas",A.p(p),n,n))
q.push(new C.H7("Chegada",n,v?new C.wp("Registada \xe0s "+C.cZW(w),!0,n):D.acW,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wp(q===1?"Pago \xb7 1 pessoa":"Pago \xb7 "+q+" pessoas",!0,n)}else q=D.cps
p=v?new C.wp("Registada \xe0s "+C.cZW(w),!0,n):D.acW
B.e.n(r,A.a([new C.H7("Bilhete",n,q,n),new C.H7("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.S(B.jN,A.h(t,n,n,n,n,B.ki,n,n),n))
i=A.a([B.bO,i,B.ao,new C.ajN(A.x(r,B.E,B.h,B.l),n)],x)
if(s||k)i.push(B.T)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cvU(o,e,f):n
if(r===m)r=B.yM
else r=A.h(k?"Registar chegada":"Registar entrada",n,n,n,n,B.l8,n,n)
t.push(A.a5(A.aG(new A.am(A.bD(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.af)
x.push(A.a5(A.aG(new A.am(A.ht(D.ccs,new C.cvV(o),A.fZ(n,n,B.t,n,n,n,n,n,n,B.x,n,n,n,n,B.ab,B.bl,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.N(t,B.u,B.h,B.l,0,n))
return i}}
C.wp.prototype={
t(d){var x=null,w=this.d,v=w?B.cL:B.dG,u=A.X(999)
return A.B(x,A.h(this.c,x,x,x,x,A.aH(x,x,w?B.cU:B.cn,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.r,x,x,new A.O(v,x,x,u,x,x,B.z),x,x,x,B.dJ,x,x,x)}}
C.wf.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.mp:A.h(x.c,w,w,w,w,B.eH,w,w)
if(x.e)v=new A.am(A.ht(u,x.d,A.fZ(w,w,B.t,w,w,w,w,w,w,B.x,w,w,w,w,B.ab,B.bl,w,w,w,w)),w)
else{v=v?new C.bMM():x.d
v=new A.am(A.bD(u,v,A.cd(B.x,B.x.c3(0.35),B.t,B.t,w,w,B.ab,w,w,w)),w)}return A.aG(v,52,1/0)}}
C.De.prototype={
P(){return new C.acp(new A.aI(B.ap,$.ab()))}}
C.acp.prototype={
m(){this.UK()
var x=this.e
x.a_$=$.ab()
x.X$=0
this.a7()},
UK(){var x,w=this,v=w.y
if(v!=null){x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.y4(v)}w.y=null
v=w.z
if(v!=null)v.aI(0)
v=w.Q
if(v!=null)v.aI(0)},
bdu(d){this.p(new C.bOR(this,d))},
Rp(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$Rp=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bOK(u))
t=B.f.C(u.e.a.a)
s=u.d
x=3
return A.d(C.cIv(s,t.length===0?null:t),$async$Rp)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bOL(u))
q=r.b
if(q==null){s=r.a
v=u.biP(s==null?"error":s)
x=1
break}u.p(new C.bOM(u,q))
u.bmj(q)
case 1:return A.l(v,w)}})
return A.m($async$Rp,w)},
bmj(d){var x=this
x.UK()
x.y=C.dM4(d.a,x.gb9r())
x.z=A.ro(B.hu,new C.bOY(x,d))
x.Q=A.ro(B.uK,new C.bOZ(x,d))},
a4O(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bOQ(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aI(0)
x=w.Q
if(x!=null)x.aI(0)}},
biP(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hf(!0,new C.bOW(this),x,y.H)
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
return A.d(A.hf(!0,new C.bOI(),t,y.x),$async$D8)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cHF(s.a),$async$D8)
case 6:if(u.c==null){x=1
break}case 4:u.UK()
u.p(new C.bOJ(u))
case 1:return A.l(v,w)}})
return A.m($async$D8,w)},
aon(){this.UK()
this.p(new C.bOP(this))},
akC(){var x,w=this
if(w.r!=null)if(w.w==="open")w.D8()
else w.aon()
else{x=w.c
x.toString
A.ap(x,!1).ji()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.pX(B.lN,x.gaZc(),"Voltar"),s=A.h(u?"Cobrar":"QR para pagar",w,w,w,w,B.hT,w,w)
return A.cXG(u,A.cO(w,B.bA,A.bF(!0,new A.S(D.atr,A.x(A.a([new A.db(B.bi,w,w,t,w),B.T,s,B.bO,A.a5(u?x.b6v():x.bdX(v),1)],y.p),B.E,B.h,B.l),w),w,B.Y,!0),!0,w),new C.bP_(x),y.K)},
b6v(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bON(o),j=$.cUx(),i=y.p
j=A.B(n,A.x(A.a([A.h(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.L,B.a3,n),B.ae,A.bh(n,n,n,A.h(E.cIQ(m),n,n,n,n,D.c1h,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a4,n)],i),B.u,B.h,B.l),B.r,n,n,j,n,n,n,D.asi,n,n,n)
m=A.X(999)
x=A.bE(B.fd,0.5)
m=A.a([j,B.ae,A.B(n,A.N(A.a([D.c8L,B.af,A.a5(A.cr(n,B.a7,!1,n,!0,B.y,n,A.ct(),o.e,n,n,n,n,n,2,D.aFk,B.a0,!0,n,!0,n,!1,n,B.aB,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.al,n,n,n,n,n,n,n,n,n,n,n,B.mx,!0,B.ax,n,B.fP,n,n,n,n),1)],i),B.u,B.h,B.l,0,n),B.r,n,n,new A.O(B.t,n,x,m,n,n,B.z),n,44,n,B.bZ,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bBV[w]
x=B.e.gJ(v)==="1"?16:10
u=A.a([],i)
for(t=A.eo(v,0,j),s=J.an(t.a),r=t.b,t=new A.bW(s,r,A.u(t).i("bW<1>"));t.q();){q=t.c
q=q>=0?new A.W(r+q,s.gE(s)):A.al(A.c0())
p=A.a([],i)
if(q.a>0)p.push(B.af)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bT(n,x,n,n),A.N(u,B.u,B.h,B.l,0,n)],i))}m=A.a5(A.d2(m,n,B.Y,n,n,!1,!1),1)
j=o.f
return A.x(A.a([m,B.T,new C.wf("Mostrar o QR para pagar",l?o.gakD():n,!1,j,n)],i),B.E,B.h,B.l)},
bdX(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.cd(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.j.aL(h,1e6)
w=""+B.j.aL(x,60)+":"+B.f.aO(B.j.k(B.j.aD(x,60)),2,"0")
v=B.f.C(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.W("Pago \xe0s "+C.cZW(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bQU
break
case"cancelled":h=D.bQM
break
default:h=D.bS7
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bOT()
q=j.c
q.toString
q=A.n6(q,!1).a1(0,$.bb(),y.D).b
p=q==null?i:q.x
q=$.cUx()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.C(p).length!==0)n.push(A.h(B.f.C(p),i,i,i,i,B.jm,B.a3,i))
n.push(new A.S(F.uN,A.h(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.L,B.a3,i),i))
n.push(B.T)
if(g)n.push(D.bXz)
else{m=A.X(16)
l=A.bE(B.fd,0.5)
k=f?1:0.15
n.push(A.B(i,A.fz(A.ax7(B.t,A.kn("/pagar/"+d.b),B.yc,B.yd,B.Y,"QR para pagar "+E.cIQ(j.d),186),k),B.r,i,i,new A.O(B.t,i,l,m,i,i,B.z),i,i,i,B.cM,i,i,i))}n.push(B.T)
n.push(A.h(E.cIQ(j.d),i,i,i,i,B.hT,i,i))
n.push(B.aR)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.h(m,i,i,i,i,B.L,B.a3,i))
if(f)B.e.n(n,A.a([B.ae,D.cpp],o))
q=A.B(i,A.x(n,B.u,B.h,B.l),B.r,i,i,q,i,i,i,B.cM,i,i,i)
n=A.bh(i,i,i,h.$2("Estado",new C.wp(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a4,i)
h=A.a([A.a5(A.d2(A.a([q,B.aA,n,h.$2("Expira em",A.h(f?w:"\u2014",i,i,i,i,B.bJ,i,i))],o),i,B.Y,i,i,!1,!1),1),B.T],o)
if(f)h.push(new C.wf("Cancelar cobran\xe7a",j.gaZd(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wf("Nova cobran\xe7a",j.gb8l(),!1,!1,i),B.ae,new C.wf("Fechar",new C.bOS(j),!0,!1,i)],o))
else h.push(new C.wf("Mostrar outro QR",j.gakD(),!1,j.f,i))
return A.x(h,B.E,B.h,B.l)}}
C.Fi.prototype={
P(){return new C.agc()}}
C.agc.prototype={
ac(){this.ap()
this.IB()},
IB(){var x=0,w=A.n(y.H),v=this,u
var $async$IB=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.clt(v))
x=2
return A.d(C.cNw(v.a.c),$async$IB)
case 2:u=e
if(v.c!=null)v.p(new C.clu(v,u))
return A.l(null,w)}})
return A.m($async$IB,w)},
aSo(d){var x=null,w=d.e,v=w==null?x:B.f.C(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.nT("",d.c,"pay_request",d.d/100,x,x,new C.clr(this),!1,new C.cls(d),B.VU,x,w,C.dKC(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new M.UE(this.aSo(t),u)
x=s?"Pagar":C.dCK(t.a)
if(s)s=D.aIu
else{s=t.a
w=y.p
v=A.a([A.c_(A.Jt(s==="paid"?B.h1:B.q6,3,u,120),u,u),B.T,A.h(C.dCJ(s),u,u,u,u,B.jj,B.a3,u),B.bq],w)
if(s==="error")B.e.n(v,A.a([new C.wf("Tentar outra vez",this.gaZe(),!1,!1,u),B.ae,new C.wf("Fechar",new C.clv(d),!0,!1,u)],w))
else v.push(new C.wf("OK",new C.clw(d),!1,!1,u))
s=v}return new C.aPz(x,s,u)}}
C.aPz.prototype={
t(d){var x=null,w=A.aT(d,x,y.w).w,v=A.a5(A.d5(B.bz,x,B.a0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cxB(d),x,x,x,x,x,x,!1,B.b_),1),u=y.p,t=A.a([A.c_(A.B(x,x,B.r,x,x,new A.O(G.LH,x,x,A.X(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aA,A.N(A.a([A.a5(A.h(this.c,x,x,x,x,B.b3,x,x),1),A.pX(B.ic,new C.cxC(d),"Fechar")],u),B.u,B.h,B.l,0,x),B.a_],u)
B.e.n(t,this.d)
return A.hj(!1,B.aM,!0,x,A.x(A.a([v,A.B(x,A.x(t,B.E,B.h,B.I),B.r,x,x,G.Kv,x,x,x,new A.a3(20,10,20,20+w.r.d),x,x,1/0)],u),B.u,B.k3,B.l),B.r,x,0,x,x,x,x,x,B.fJ)}}
var z=a.updateTypes(["D<~>()","~()","H(M,m5<G_>)","~(c)","c(c)"])
C.cKC.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:126}
C.cvS.prototype={
$0(){var x=this.a
return x.f=x.a46(0,this.b)},
$S:0}
C.cvT.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a46(0,this.b),this.c)},
$S:0}
C.cw_.prototype={
$2(d,e){var x,w,v,u=null,t=e.b
if(t==null)return D.bYi
x=y.p
w=A.a([A.N(A.a([A.pX(B.lN,new C.cvZ(d),"Voltar")],x),B.u,B.h,B.l,0,u)],x)
v=t.a==="ok"
if(v)B.e.n(w,A.a([B.T,D.ch4,B.bO],x))
else w.push(B.a_)
x=this.a
if(!v)B.e.n(w,x.bdz(t))
else B.e.n(w,x.bcM(t))
return A.d2(w,u,B.CY,u,u,!1,!1)},
$S:z+2}
C.cvZ.prototype={
$0(){return A.ap(this.a,!1).ji()},
$S:0}
C.cvY.prototype={
$0(){var x=this.a
return x.p(new C.cvX(x))},
$S:0}
C.cvX.prototype={
$0(){var x=this.a
return x.d=x.KN()},
$S:0}
C.cvW.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cvU.prototype={
$0(){return this.a.Ro(this.b,this.c)},
$S:0}
C.cvV.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/cobrar",null,y.X)},
$S:0}
C.bMM.prototype={
$0(){},
$S:0}
C.bOR.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.j.aL(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dl(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bOK.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bOL.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bOM.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bOY.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.h0(new A.aa(Date.now(),0,!1)))x.a4O("expired")
else x.p(new C.bOX())},
$S:59}
C.bOX.prototype={
$0(){},
$S:0}
C.bOZ.prototype={
$1(d){return this.aEr(d)},
aEr(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.alw(A.R(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.i(t,"state"),"paid"))s.a4O("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:480}
C.bOQ.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bOW.prototype={
$1(d){var x=null
return new A.f_(D.c8Z,D.cc5,A.a([new A.am(A.cR(B.mz,x,x,new C.bOU(d),x,x),x),new A.am(A.bD(D.ca5,new C.bOV(this.a,d),x),x)],y.p),x)},
$S:19}
C.bOU.prototype={
$0(){return A.ap(this.a,!1).by()},
$S:0}
C.bOV.prototype={
$0(){A.ap(this.b,!1).by()
var x=this.a.c
x.toString
A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
C.bOI.prototype={
$1(d){var x=null
return new A.f_(D.cbN,D.cbh,A.a([new A.am(A.cR(D.cc4,x,x,new C.bOG(d),x,x),x),new A.am(A.bD(D.ca1,new C.bOH(d),x),x)],y.p),x)},
$S:19}
C.bOG.prototype={
$0(){return A.ap(this.a,!1).aq(!1)},
$S:0}
C.bOH.prototype={
$0(){return A.ap(this.a,!1).aq(!0)},
$S:0}
C.bOJ.prototype={
$0(){return this.a.r=null},
$S:0}
C.bOP.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kP(0,B.ke)},
$S:0}
C.bP_.prototype={
$2(d,e){if(!d)this.a.akC()},
$S:282}
C.bON.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.X(16),t=A.X(16)
return A.a5(A.bh(x,!0,x,A.hj(!1,B.aM,!0,x,A.eZ(!1,t,!0,A.aG(A.c_(w?D.aDP:A.h(d,x,x,x,x,B.p_,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bOO(this.a,d),x,x,x,x,x,x,x),B.r,B.t,0,x,x,new A.fP(u,D.Kh),x,x,B.cX),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a4,x),1)},
$S:260}
C.bOO.prototype={
$0(){return this.a.bdu(this.b)},
$S:0}
C.bOT.prototype={
$2(d,e){var x=null
return A.B(x,A.N(A.a([A.a5(A.h(d,x,x,x,x,B.ce,x,x),1),e],y.p),B.u,B.h,B.l,0,x),B.r,x,x,D.Ku,x,x,x,B.co,x,x,x)},
$S:1373}
C.bOS.prototype={
$0(){var x=this.a.c
x.toString
return A.ap(x,!1).ji()},
$S:0}
C.clt.prototype={
$0(){return this.a.d=null},
$S:0}
C.clu.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.clr.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aEJ(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aEJ(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.alw(A.R(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a6(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.ajz)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b0o(A.p(t)))
v=A.cNx(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:151}
C.cls.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.oD
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.alw(A.R(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.W(r.o(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1374}
C.clv.prototype={
$0(){return A.iL(this.a,!0)},
$S:0}
C.clw.prototype={
$0(){return A.iL(this.a,!0)},
$S:0}
C.cxB.prototype={
$0(){return A.iL(this.a,!0)},
$S:0}
C.cxC.prototype={
$0(){return A.iL(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dKC","dCI",4)
var u
w(u=C.acp.prototype,"gakD","Rp",0)
v(u,"gb9r","a4O",3)
w(u,"gaZd","D8",0)
w(u,"gb8l","aon",1)
w(u,"gaZc","akC",1)
w(C.agc.prototype,"gaZe","IB",0)})();(function inheritance(){var x=a.inheritMany
x(A.L,[C.aw2,C.a6v,C.ayT,C.G_])
x(A.bv,[C.cKC,C.bOY,C.bOZ,C.bOW,C.bOI,C.bON,C.clr])
x(A.H,[C.ajN,C.H7,C.wp,C.wf,C.aPz])
x(A.G,[C.G0,C.De,C.Fi])
x(A.a_,[C.aOS,C.acp,C.agc])
x(A.bN,[C.cvS,C.cvT,C.cvZ,C.cvY,C.cvX,C.cvW,C.cvU,C.cvV,C.bMM,C.bOR,C.bOK,C.bOL,C.bOM,C.bOX,C.bOQ,C.bOU,C.bOV,C.bOG,C.bOH,C.bOJ,C.bOP,C.bOO,C.bOS,C.clt,C.clu,C.cls,C.clv,C.clw,C.cxB,C.cxC])
x(A.cL,[C.cw_,C.bP_,C.bOT])})()
A.bq(b.typeUniverse,JSON.parse('{"ajN":{"H":[],"e":[],"f":[]},"H7":{"H":[],"e":[],"f":[]},"G0":{"G":[],"e":[],"f":[]},"aOS":{"a_":["G0"]},"wp":{"H":[],"e":[],"f":[]},"wf":{"H":[],"e":[],"f":[]},"De":{"G":[],"e":[],"f":[]},"acp":{"a_":["De"]},"Fi":{"G":[],"e":[],"f":[]},"agc":{"a_":["Fi"]},"aPz":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.A
return{D:x("cH"),E:x("r<ayT>"),s:x("r<c>"),p:x("r<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dC"),K:x("L"),y:x("a6v"),m:x("ox"),k:x("+(c,bj)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,aw2?)"),A:x("G_"),N:x("c"),v:x("aR<G_>"),q:x("dj"),x:x("C"),z:x("@"),g:x("t<@>?"),X:x("L?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Kh=new A.b8(B.fd,0.5,B.ag,-1)
D.af5=new A.dQ(D.Kh,B.ad,B.ad,B.ad)
D.Ku=new A.O(null,null,D.af5,null,null,null,B.z)
D.ajz=new A.Dk("invalid_state")
D.asi=new A.a3(14,18,14,18)
D.atr=new A.a3(20,8,20,20)
D.aCu=new A.aZ(61109,"MaterialIcons",null,!0)
D.aDP=new A.ba(D.aCu,22,B.x,null,null,null)
D.aFk=new A.dG(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aS,null,null,B.aS,B.aS,!0,null,null,null,null)
D.bXX=new A.k9(40,40,20,B.t,0,null)
D.bXO=new A.k9(null,32,12,B.t,1,null)
D.azV=new A.bJ(1,B.at,D.bXO,null)
D.bwx=x([D.bXX,B.ak,D.azV],y.p)
D.bU8=new A.na(B.bQ,B.h,B.l,B.u,null,B.ca,null,0,D.bwx,null)
D.bXR=new A.k9(null,120,22,B.t,1,null)
D.bXW=new A.k9(null,56,22,B.t,2,null)
D.bXZ=new A.k9(null,52,26,B.t,2,null)
D.aIu=x([D.bU8,B.bO,D.bXR,B.T,D.bXW,B.a_,D.bXZ],y.p)
D.bxl=x(["1","2","3"],y.s)
D.bw4=x(["4","5","6"],y.s)
D.btV=x(["7","8","9"],y.s)
D.b6K=x(["00","0","del"],y.s)
D.bBV=x([D.bxl,D.bw4,D.btV,D.b6K],A.A("r<t<c>>"))
D.a23=new C.a6v("error",null,"",0,null)
D.bQM=new A.W("Cancelado",!1)
D.bQU=new A.W("Expirou",!1)
D.bS7=new A.W("\xc0 espera\u2026",!1)
D.bSB=new A.bK(K.kJ,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bT6=new A.bK(B.fy,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bTl=new A.bK(B.kH,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bTo=new A.bK(B.E9,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.byZ=x([],y.E)
D.H8=new C.G_("error",null,null,null,D.byZ,"entry",null)
D.auC=new A.om(B.h1,150,3,null,null)
D.ajc=new A.eS(B.J,null,null,D.auC,null)
D.bXz=new A.bT(null,214,D.ajc,null)
D.bYi=new A.vX(!1,3,!1,null)
D.c1h=new A.P(!0,B.x,null,null,null,null,44,B.F,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c5u=new A.P(!0,B.x,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c8y=new A.F("Leste o QR agora",null,B.L,null,null,null,null,null,null,null)
D.c8L=new A.F("O qu\xea",null,B.L,null,null,null,null,null,null,null)
D.c8Z=new A.F("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.c94=new A.F("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.kh,null,null,null,null,null,null,null)
D.ca1=new A.F("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.ca5=new A.F("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.caO=new A.F("Ver perfil",null,L.rV,null,null,null,null,null,null,null)
D.cbh=new A.F("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cbN=new A.F("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cc4=new A.F("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cc5=new A.F("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.ccs=new A.F("Cobrar",null,B.l8,null,null,null,null,null,null,null)
D.ch4=new A.F("Quem \xe9",null,B.hT,null,null,null,null,null,null,null)
D.cpp=new C.wp("Uso \xfanico \xb7 s\xf3 uma pessoa pode pagar",!0,null)
D.cpq=new C.wp("Verificado",!0,null)
D.acW=new C.wp("Por registar",!1,null)
D.cps=new C.wp("Sem bilhete pago",!1,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dVy","cUx",()=>{var w=A.X(16)
return A.doJ(A.bE(B.fd,0.5),w,null,B.t,null,null,B.z)})})()};
(a=>{a["W73mOryoUITcQhAFSOcv+cXK3oc="]=a.current})($__dart_deferred_initializers__);