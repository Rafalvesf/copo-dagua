((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,H,I,C={
cID(d,e){return C.dKj(d,e)},
dKj(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cID=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("create_pay_request",A.R(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cID)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.d_(A.p(J.i(s,"expires_at")))
p=p==null?null:p.dH()
if(p==null)p=new A.aa(Date.now(),0,!1).ea(6e8)
v=new A.Ze(null,new C.aw6(r,q,p))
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
return A.m($async$cID,w)},
cHN(d){return C.dJD(d)},
dJD(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cHN=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.Q().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aF("cancel_pay_request",A.R(["p_id",d],y.N,s),s),$async$cHN)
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
return A.m($async$cHN,w)},
dMc(d,e){var x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.M0(0,"pay-request-"+d,B.yo).NU(new C.cKK(e),B.GR,new H.Fx(I.y9,"id",d),"public","pay_requests").PK(0)},
cNE(d){return C.dNp(d)},
dNp(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cNE=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("pay_request_info",A.R(["p_code",d],y.N,q),q),$async$cNE)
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
v=new C.a6w(r,q,p,o,n)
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
return A.m($async$cNE,w)},
alB(d){return C.dKH(d)},
dKH(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$alB=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f2("event-pay",d),$async$alB)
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
if(o instanceof A.pr){q=o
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
return A.m($async$alB,w)},
aw6:function aw6(d,e,f){this.a=d
this.b=e
this.c=f},
cKK:function cKK(d){this.a=d},
a6w:function a6w(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cSf(d){return C.dO5(d)},
dO5(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cSf=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aF("scan_qr",A.R(["p_token",b0],y.N,o),o),$async$cSf)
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
a1=A.d_(A.p(a1==null?"":a1))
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
a7=A.d_(A.p(a7==null?"":a7))
a7=a7==null?null:a7.dH()
J.o(h.h(i,"can_charge"),!0)
J.bn(r,new C.ayX(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.w(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dM(p)
p=p===!0?"entry":"profile"}k=A.w(J.i(s,"profile_id"))
v=new C.G1(o,n,m,l,r,p,k)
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
return A.m($async$cSf,w)},
aWa(d,e){return C.dO4(d,e)},
dO4(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aWa=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.Q().b
p===$&&A.b()
x=10
return A.d(p.aF("scan_booking_arrival",A.R(["p_scan",d,"p_booking",e.c],r,q),q),$async$aWa)
case 10:o=g
x=8
break
case 9:p=$.Q().b
p===$&&A.b()
x=11
return A.d(p.aF("scan_check_in",A.R(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aWa)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.Zc(null,"error")
x=1
break}r=A.p(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.d_(A.p(q==null?"":q))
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
return A.m($async$aWa,w)},
ayX:function ayX(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
G1:function G1(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d_4(d){return B.f.aO(B.j.k(A.i0(d)),2,"0")+":"+B.f.aO(B.j.k(A.hN(d)),2,"0")},
d90(d){return new C.G2(d,null)},
dp7(){return new C.Df(null)},
dvL(d){return new C.Fj(d,null)},
dCQ(d){var x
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
default:x=A.aVU(d)
break}return x},
dCS(d){var x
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
dCR(d){var x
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
ajR:function ajR(d,e){this.c=d
this.a=e},
H9:function H9(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
G2:function G2(d,e){this.c=d
this.a=e},
aOV:function aOV(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cvV:function cvV(d,e){this.a=d
this.b=e},
cvW:function cvW(d,e,f){this.a=d
this.b=e
this.c=f},
cw2:function cw2(d){this.a=d},
cw1:function cw1(d){this.a=d},
cw0:function cw0(d){this.a=d},
cw_:function cw_(d){this.a=d},
cvZ:function cvZ(d,e){this.a=d
this.b=e},
cvX:function cvX(d,e,f){this.a=d
this.b=e
this.c=f},
cvY:function cvY(d){this.a=d},
wq:function wq(d,e,f){this.c=d
this.d=e
this.a=f},
wf:function wf(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bMP:function bMP(){},
Df:function Df(d){this.a=d},
acs:function acs(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bOU:function bOU(d,e){this.a=d
this.b=e},
bON:function bON(d){this.a=d},
bOO:function bOO(d){this.a=d},
bOP:function bOP(d,e){this.a=d
this.b=e},
bP0:function bP0(d,e){this.a=d
this.b=e},
bP_:function bP_(){},
bP1:function bP1(d,e){this.a=d
this.b=e},
bOT:function bOT(d,e){this.a=d
this.b=e},
bOZ:function bOZ(d){this.a=d},
bOX:function bOX(d){this.a=d},
bOY:function bOY(d,e){this.a=d
this.b=e},
bOL:function bOL(){},
bOJ:function bOJ(d){this.a=d},
bOK:function bOK(d){this.a=d},
bOM:function bOM(d){this.a=d},
bOS:function bOS(d){this.a=d},
bP2:function bP2(d){this.a=d},
bOQ:function bOQ(d){this.a=d},
bOR:function bOR(d,e){this.a=d
this.b=e},
bOW:function bOW(){},
bOV:function bOV(d){this.a=d},
Fj:function Fj(d,e){this.c=d
this.a=e},
agf:function agf(){this.c=this.a=this.d=null},
clw:function clw(d){this.a=d},
clx:function clx(d,e){this.a=d
this.b=e},
clu:function clu(d){this.a=d},
clv:function clv(d){this.a=d},
cly:function cly(d){this.a=d},
clz:function clz(d){this.a=d},
aPC:function aPC(d,e,f){this.c=d
this.d=e
this.a=f},
cxE:function cxE(d){this.a=d},
cxF:function cxF(d){this.a=d}},D,K,L,F,M,G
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
C.aw6.prototype={}
C.a6w.prototype={}
C.ayX.prototype={}
C.G1.prototype={
gar(d){return this.c}}
C.ajR.prototype={
t(d){var x=null
return A.B(x,this.c,B.r,x,x,$.cUF(),x,x,x,B.cM,x,x,x)}}
C.H9.prototype={
t(d){var x=null,w=A.a([A.a5(A.h(this.c,x,x,x,x,B.ce,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.h(v,x,x,x,x,B.bK,x,x))
v=this.e
if(v!=null)w.push(v)
return A.B(x,A.N(w,B.u,B.h,B.l,0,x),B.r,x,x,D.Ku,x,x,x,B.ei,x,x,x)}}
C.G2.prototype={
P(){return new C.aOV(A.F(y.N,y.R))}}
C.aOV.prototype={
KO(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$KO=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cSf(u.a.c),$async$KO)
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
return A.m($async$KO,w)},
a45(d,e){var x=e.c
return x==null?"e"+e.b:x},
Rp(d,e){return this.aUZ(d,e)},
aUZ(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Rp=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cvV(u,e))
t=d.b
t.toString
x=3
return A.d(C.aWa(t,e),$async$Rp)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cvW(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$Rp,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.KO()
return A.cO(null,B.bA,A.bF(!0,A.b8x(new C.cw2(x),w,y.A),null,B.Y,!0),!0,null)},
bdF(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bT3
break
case"own_code":x=D.bTi
break
case"not_found":x=D.bSy
break
default:x=D.bTl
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
q=A.a([B.l1,A.b4(r,o?B.V:B.fW,p,p,96),B.a_,A.h(v,p,p,p,p,B.hT,B.a3,p),B.M,A.h(u,p,p,p,p,D.c5u,B.a3,p)],x)
if(o)B.e.n(q,A.a([B.dZ,new A.am(A.bD(B.t3,new C.cw0(this),p),p)],x))
return q},
bcT(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.N(A.a([new A.cg(r,44,d.d,!1,!0,s),B.ak,A.a5(A.x(A.a([A.h(r,s,s,s,s,B.jm,s,s),D.c8y],x),B.G,B.h,B.l),1),B.aa,D.cpr],x),B.u,B.h,B.l,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.T,new A.dd(B.bh,s,s,A.aG(new A.am(A.ht(D.caP,new C.cvZ(this,d),A.fZ(s,s,B.t,s,s,s,s,s,s,B.x,s,s,B.bZ,s,B.ab,B.bl,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ajR(A.x(w,B.E,B.h,B.l),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bO,D.c94],x))
else for(t=0;t<v.length;v.length===u||(0,A.I)(v),++t)B.e.n(w,this.b6v(0,d,v[t]))
return w},
b6v(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a45(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
if(q!=null)r.push(new A.S(F.uO,A.h(B.cP[A.ey(q)-1]+", "+A.aw(q)+" "+B.bc[A.aq(q)-1],n,n,n,n,B.L,n,n),n))
r.push(B.ae)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.H9("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.H9("Pessoas",A.p(p),n,n))
q.push(new C.H9("Chegada",n,v?new C.wq("Registada \xe0s "+C.d_4(w),!0,n):D.acW,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wq(q===1?"Pago \xb7 1 pessoa":"Pago \xb7 "+q+" pessoas",!0,n)}else q=D.cpt
p=v?new C.wq("Registada \xe0s "+C.d_4(w),!0,n):D.acW
B.e.n(r,A.a([new C.H9("Bilhete",n,q,n),new C.H9("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.S(B.kA,A.h(t,n,n,n,n,B.kg,n,n),n))
i=A.a([B.bO,i,B.ao,new C.ajR(A.x(r,B.E,B.h,B.l),n)],x)
if(s||k)i.push(B.T)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cvX(o,e,f):n
if(r===m)r=B.yO
else r=A.h(k?"Registar chegada":"Registar entrada",n,n,n,n,B.la,n,n)
t.push(A.a5(A.aG(new A.am(A.bD(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.af)
x.push(A.a5(A.aG(new A.am(A.ht(D.cct,new C.cvY(o),A.fZ(n,n,B.t,n,n,n,n,n,n,B.x,n,n,n,n,B.ab,B.bl,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.N(t,B.u,B.h,B.l,0,n))
return i}}
C.wq.prototype={
t(d){var x=null,w=this.d,v=w?B.cL:B.dG,u=A.X(999)
return A.B(x,A.h(this.c,x,x,x,x,A.aH(x,x,w?B.cU:B.cn,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.r,x,x,new A.P(v,x,x,u,x,x,B.z),x,x,x,B.dJ,x,x,x)}}
C.wf.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.l_:A.h(x.c,w,w,w,w,B.eI,w,w)
if(x.e)v=new A.am(A.ht(u,x.d,A.fZ(w,w,B.t,w,w,w,w,w,w,B.x,w,w,w,w,B.ab,B.bl,w,w,w,w)),w)
else{v=v?new C.bMP():x.d
v=new A.am(A.bD(u,v,A.cd(B.x,B.x.c3(0.35),B.t,B.t,w,w,B.ab,w,w,w)),w)}return A.aG(v,52,1/0)}}
C.Df.prototype={
P(){return new C.acs(new A.aI(B.ap,$.ab()))}}
C.acs.prototype={
m(){this.UJ()
var x=this.e
x.a_$=$.ab()
x.X$=0
this.a7()},
UJ(){var x,w=this,v=w.y
if(v!=null){x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.y3(v)}w.y=null
v=w.z
if(v!=null)v.aI(0)
v=w.Q
if(v!=null)v.aI(0)},
bdA(d){this.p(new C.bOU(this,d))},
Rq(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$Rq=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bON(u))
t=B.f.C(u.e.a.a)
s=u.d
x=3
return A.d(C.cID(s,t.length===0?null:t),$async$Rq)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bOO(u))
q=r.b
if(q==null){s=r.a
v=u.biT(s==null?"error":s)
x=1
break}u.p(new C.bOP(u,q))
u.bmp(q)
case 1:return A.l(v,w)}})
return A.m($async$Rq,w)},
bmp(d){var x=this
x.UJ()
x.y=C.dMc(d.a,x.gb9A())
x.z=A.ro(B.hu,new C.bP0(x,d))
x.Q=A.ro(B.uL,new C.bP1(x,d))},
a4N(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bOT(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aI(0)
x=w.Q
if(x!=null)x.aI(0)}},
biT(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hf(!0,new C.bOZ(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.O(y.q).f.a4(A.c7(w,w,w,w,w,B.y,w,A.h(x,w,w,w,w,w,w,w),w,B.U,w,w,w,w,w,w,w,w,w,w))},
Da(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Da=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.hf(!0,new C.bOL(),t,y.x),$async$Da)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cHN(s.a),$async$Da)
case 6:if(u.c==null){x=1
break}case 4:u.UJ()
u.p(new C.bOM(u))
case 1:return A.l(v,w)}})
return A.m($async$Da,w)},
aoq(){this.UJ()
this.p(new C.bOS(this))},
akF(){var x,w=this
if(w.r!=null)if(w.w==="open")w.Da()
else w.aoq()
else{x=w.c
x.toString
A.ap(x,!1).ji()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.pY(B.lP,x.gaZl(),"Voltar"),s=A.h(u?"Cobrar":"QR para pagar",w,w,w,w,B.hT,w,w)
return A.cXP(u,A.cO(w,B.bA,A.bF(!0,new A.S(D.atp,A.x(A.a([new A.dd(B.bh,w,w,t,w),B.T,s,B.bO,A.a5(u?x.b6E():x.be2(v),1)],y.p),B.E,B.h,B.l),w),w,B.Y,!0),!0,w),new C.bP2(x),y.K)},
b6E(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bOQ(o),j=$.cUF(),i=y.p
j=A.B(n,A.x(A.a([A.h(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.L,B.a3,n),B.ae,A.bh(n,n,n,A.h(E.cIY(m),n,n,n,n,D.c1f,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a4,n)],i),B.u,B.h,B.l),B.r,n,n,j,n,n,n,D.asg,n,n,n)
m=A.X(999)
x=A.bE(B.fe,0.5)
m=A.a([j,B.ae,A.B(n,A.N(A.a([D.c8L,B.af,A.a5(A.cr(n,B.a7,!1,n,!0,B.y,n,A.ct(),o.e,n,n,n,n,n,2,D.aFi,B.a0,!0,n,!0,n,!1,n,B.aC,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.al,n,n,n,n,n,n,n,n,n,n,n,B.mx,!0,B.ax,n,B.fP,n,n,n,n),1)],i),B.u,B.h,B.l,0,n),B.r,n,n,new A.P(B.t,n,x,m,n,n,B.z),n,44,n,B.bZ,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bBT[w]
x=B.e.gJ(v)==="1"?16:10
u=A.a([],i)
for(t=A.eo(v,0,j),s=J.an(t.a),r=t.b,t=new A.bW(s,r,A.u(t).i("bW<1>"));t.q();){q=t.c
q=q>=0?new A.W(r+q,s.gE(s)):A.al(A.c0())
p=A.a([],i)
if(q.a>0)p.push(B.af)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bT(n,x,n,n),A.N(u,B.u,B.h,B.l,0,n)],i))}m=A.a5(A.d3(m,n,B.Y,n,n,!1,!1),1)
j=o.f
return A.x(A.a([m,B.T,new C.wf("Mostrar o QR para pagar",l?o.gakG():n,!1,j,n)],i),B.E,B.h,B.l)},
be2(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.cd(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.j.aL(h,1e6)
w=""+B.j.aL(x,60)+":"+B.f.aO(B.j.k(B.j.aD(x,60)),2,"0")
v=B.f.C(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.W("Pago \xe0s "+C.d_4(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bQR
break
case"cancelled":h=D.bQJ
break
default:h=D.bS4
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bOW()
q=j.c
q.toString
q=A.n6(q,!1).a0(0,$.bb(),y.D).b
p=q==null?i:q.x
q=$.cUF()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.C(p).length!==0)n.push(A.h(B.f.C(p),i,i,i,i,B.jm,B.a3,i))
n.push(new A.S(F.uO,A.h(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.L,B.a3,i),i))
n.push(B.T)
if(g)n.push(D.bXw)
else{m=A.X(16)
l=A.bE(B.fe,0.5)
k=f?1:0.15
n.push(A.B(i,A.fz(A.axb(B.t,A.kn("/pagar/"+d.b),B.ye,B.yf,B.Y,"QR para pagar "+E.cIY(j.d),186),k),B.r,i,i,new A.P(B.t,i,l,m,i,i,B.z),i,i,i,B.cM,i,i,i))}n.push(B.T)
n.push(A.h(E.cIY(j.d),i,i,i,i,B.hT,i,i))
n.push(B.aR)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.h(m,i,i,i,i,B.L,B.a3,i))
if(f)B.e.n(n,A.a([B.ae,D.cpq],o))
q=A.B(i,A.x(n,B.u,B.h,B.l),B.r,i,i,q,i,i,i,B.cM,i,i,i)
n=A.bh(i,i,i,h.$2("Estado",new C.wq(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a4,i)
h=A.a([A.a5(A.d3(A.a([q,B.aA,n,h.$2("Expira em",A.h(f?w:"\u2014",i,i,i,i,B.bK,i,i))],o),i,B.Y,i,i,!1,!1),1),B.T],o)
if(f)h.push(new C.wf("Cancelar cobran\xe7a",j.gaZm(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wf("Nova cobran\xe7a",j.gb8u(),!1,!1,i),B.ae,new C.wf("Fechar",new C.bOV(j),!0,!1,i)],o))
else h.push(new C.wf("Mostrar outro QR",j.gakG(),!1,j.f,i))
return A.x(h,B.E,B.h,B.l)}}
C.Fj.prototype={
P(){return new C.agf()}}
C.agf.prototype={
ac(){this.ap()
this.IC()},
IC(){var x=0,w=A.n(y.H),v=this,u
var $async$IC=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.clw(v))
x=2
return A.d(C.cNE(v.a.c),$async$IC)
case 2:u=e
if(v.c!=null)v.p(new C.clx(v,u))
return A.l(null,w)}})
return A.m($async$IC,w)},
aSx(d){var x=null,w=d.e,v=w==null?x:B.f.C(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.nT("",d.c,"pay_request",d.d/100,x,x,new C.clu(this),!1,new C.clv(d),B.VU,x,w,C.dKK(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new M.UD(this.aSx(t),u)
x=s?"Pagar":C.dCS(t.a)
if(s)s=D.aIs
else{s=t.a
w=y.p
v=A.a([A.bY(A.Ju(s==="paid"?B.h1:B.q7,3,u,120),u,u),B.T,A.h(C.dCR(s),u,u,u,u,B.jj,B.a3,u),B.bq],w)
if(s==="error")B.e.n(v,A.a([new C.wf("Tentar outra vez",this.gaZn(),!1,!1,u),B.ae,new C.wf("Fechar",new C.cly(d),!0,!1,u)],w))
else v.push(new C.wf("OK",new C.clz(d),!1,!1,u))
s=v}return new C.aPC(x,s,u)}}
C.aPC.prototype={
t(d){var x=null,w=A.aT(d,x,y.w).w,v=A.a5(A.d5(B.bu,x,B.a0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cxE(d),x,x,x,x,x,x,!1,B.aZ),1),u=y.p,t=A.a([A.bY(A.B(x,x,B.r,x,x,new A.P(G.LH,x,x,A.X(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aA,A.N(A.a([A.a5(A.h(this.c,x,x,x,x,B.b3,x,x),1),A.pY(B.id,new C.cxF(d),"Fechar")],u),B.u,B.h,B.l,0,x),B.a_],u)
B.e.n(t,this.d)
return A.hj(!1,B.aM,!0,x,A.x(A.a([v,A.B(x,A.x(t,B.E,B.h,B.I),B.r,x,x,G.Kv,x,x,x,new A.a3(20,10,20,20+w.r.d),x,x,1/0)],u),B.u,B.k2,B.l),B.r,x,0,x,x,x,x,x,B.fJ)}}
var z=a.updateTypes(["D<~>()","~()","H(M,m5<G1>)","~(c)","c(c)"])
C.cKK.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:147}
C.cvV.prototype={
$0(){var x=this.a
return x.f=x.a45(0,this.b)},
$S:0}
C.cvW.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a45(0,this.b),this.c)},
$S:0}
C.cw2.prototype={
$2(d,e){var x,w,v,u=null,t=e.b
if(t==null)return D.bYf
x=y.p
w=A.a([A.N(A.a([A.pY(B.lP,new C.cw1(d),"Voltar")],x),B.u,B.h,B.l,0,u)],x)
v=t.a==="ok"
if(v)B.e.n(w,A.a([B.T,D.ch5,B.bO],x))
else w.push(B.a_)
x=this.a
if(!v)B.e.n(w,x.bdF(t))
else B.e.n(w,x.bcT(t))
return A.d3(w,u,B.CZ,u,u,!1,!1)},
$S:z+2}
C.cw1.prototype={
$0(){return A.ap(this.a,!1).ji()},
$S:0}
C.cw0.prototype={
$0(){var x=this.a
return x.p(new C.cw_(x))},
$S:0}
C.cw_.prototype={
$0(){var x=this.a
return x.d=x.KO()},
$S:0}
C.cvZ.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cvX.prototype={
$0(){return this.a.Rp(this.b,this.c)},
$S:0}
C.cvY.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/cobrar",null,y.X)},
$S:0}
C.bMP.prototype={
$0(){},
$S:0}
C.bOU.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.j.aL(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dm(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bON.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bOO.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bOP.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bP0.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.h0(new A.aa(Date.now(),0,!1)))x.a4N("expired")
else x.p(new C.bP_())},
$S:58}
C.bP_.prototype={
$0(){},
$S:0}
C.bP1.prototype={
$1(d){return this.aEz(d)},
aEz(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.alB(A.R(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.i(t,"state"),"paid"))s.a4N("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:492}
C.bOT.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bOZ.prototype={
$1(d){var x=null
return new A.f0(D.c8Z,D.cc6,A.a([new A.am(A.cR(B.mz,x,x,new C.bOX(d),x,x),x),new A.am(A.bD(D.ca6,new C.bOY(this.a,d),x),x)],y.p),x)},
$S:19}
C.bOX.prototype={
$0(){return A.ap(this.a,!1).by()},
$S:0}
C.bOY.prototype={
$0(){A.ap(this.b,!1).by()
var x=this.a.c
x.toString
A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
C.bOL.prototype={
$1(d){var x=null
return new A.f0(D.cbO,D.cbi,A.a([new A.am(A.cR(D.cc5,x,x,new C.bOJ(d),x,x),x),new A.am(A.bD(D.ca2,new C.bOK(d),x),x)],y.p),x)},
$S:19}
C.bOJ.prototype={
$0(){return A.ap(this.a,!1).au(!1)},
$S:0}
C.bOK.prototype={
$0(){return A.ap(this.a,!1).au(!0)},
$S:0}
C.bOM.prototype={
$0(){return this.a.r=null},
$S:0}
C.bOS.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kP(0,B.kd)},
$S:0}
C.bP2.prototype={
$2(d,e){if(!d)this.a.akF()},
$S:263}
C.bOQ.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.X(16),t=A.X(16)
return A.a5(A.bh(x,!0,x,A.hj(!1,B.aM,!0,x,A.f_(!1,t,!0,A.aG(A.bY(w?D.aDN:A.h(d,x,x,x,x,B.p_,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bOR(this.a,d),x,x,x,x,x,x,x),B.r,B.t,0,x,x,new A.fP(u,D.Kh),x,x,B.cX),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a4,x),1)},
$S:276}
C.bOR.prototype={
$0(){return this.a.bdA(this.b)},
$S:0}
C.bOW.prototype={
$2(d,e){var x=null
return A.B(x,A.N(A.a([A.a5(A.h(d,x,x,x,x,B.ce,x,x),1),e],y.p),B.u,B.h,B.l,0,x),B.r,x,x,D.Ku,x,x,x,B.co,x,x,x)},
$S:1373}
C.bOV.prototype={
$0(){var x=this.a.c
x.toString
return A.ap(x,!1).ji()},
$S:0}
C.clw.prototype={
$0(){return this.a.d=null},
$S:0}
C.clx.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.clu.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aER(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aER(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.alB(A.R(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a6(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.ajy)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b0r(A.p(t)))
v=A.cNF(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:151}
C.clv.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.oD
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.alB(A.R(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.W(r.o(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1374}
C.cly.prototype={
$0(){return A.iL(this.a,!0)},
$S:0}
C.clz.prototype={
$0(){return A.iL(this.a,!0)},
$S:0}
C.cxE.prototype={
$0(){return A.iL(this.a,!0)},
$S:0}
C.cxF.prototype={
$0(){return A.iL(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dKK","dCQ",4)
var u
w(u=C.acs.prototype,"gakG","Rq",0)
v(u,"gb9A","a4N",3)
w(u,"gaZm","Da",0)
w(u,"gb8u","aoq",1)
w(u,"gaZl","akF",1)
w(C.agf.prototype,"gaZn","IC",0)})();(function inheritance(){var x=a.inheritMany
x(A.L,[C.aw6,C.a6w,C.ayX,C.G1])
x(A.bv,[C.cKK,C.bP0,C.bP1,C.bOZ,C.bOL,C.bOQ,C.clu])
x(A.H,[C.ajR,C.H9,C.wq,C.wf,C.aPC])
x(A.G,[C.G2,C.Df,C.Fj])
x(A.Z,[C.aOV,C.acs,C.agf])
x(A.bN,[C.cvV,C.cvW,C.cw1,C.cw0,C.cw_,C.cvZ,C.cvX,C.cvY,C.bMP,C.bOU,C.bON,C.bOO,C.bOP,C.bP_,C.bOT,C.bOX,C.bOY,C.bOJ,C.bOK,C.bOM,C.bOS,C.bOR,C.bOV,C.clw,C.clx,C.clv,C.cly,C.clz,C.cxE,C.cxF])
x(A.cL,[C.cw2,C.bP2,C.bOW])})()
A.bq(b.typeUniverse,JSON.parse('{"ajR":{"H":[],"e":[],"f":[]},"H9":{"H":[],"e":[],"f":[]},"G2":{"G":[],"e":[],"f":[]},"aOV":{"Z":["G2"]},"wq":{"H":[],"e":[],"f":[]},"wf":{"H":[],"e":[],"f":[]},"Df":{"G":[],"e":[],"f":[]},"acs":{"Z":["Df"]},"Fj":{"G":[],"e":[],"f":[]},"agf":{"Z":["Fj"]},"aPC":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.A
return{D:x("cH"),E:x("r<ayX>"),s:x("r<c>"),p:x("r<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dC"),K:x("L"),y:x("a6w"),m:x("ow"),k:x("+(c,bj)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,aw6?)"),A:x("G1"),N:x("c"),v:x("aR<G1>"),q:x("dk"),x:x("C"),z:x("@"),g:x("t<@>?"),X:x("L?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Kh=new A.b8(B.fe,0.5,B.ag,-1)
D.af5=new A.dQ(D.Kh,B.ad,B.ad,B.ad)
D.Ku=new A.P(null,null,D.af5,null,null,null,B.z)
D.ajy=new A.Dl("invalid_state")
D.asg=new A.a3(14,18,14,18)
D.atp=new A.a3(20,8,20,20)
D.aCs=new A.aZ(61109,"MaterialIcons",null,!0)
D.aDN=new A.ba(D.aCs,22,B.x,null,null,null)
D.aFi=new A.dG(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aS,null,null,B.aS,B.aS,!0,null,null,null,null)
D.bXU=new A.k9(40,40,20,B.t,0,null)
D.bXL=new A.k9(null,32,12,B.t,1,null)
D.azT=new A.bJ(1,B.at,D.bXL,null)
D.bwv=x([D.bXU,B.ak,D.azT],y.p)
D.bU5=new A.na(B.bQ,B.h,B.l,B.u,null,B.ca,null,0,D.bwv,null)
D.bXO=new A.k9(null,120,22,B.t,1,null)
D.bXT=new A.k9(null,56,22,B.t,2,null)
D.bXW=new A.k9(null,52,26,B.t,2,null)
D.aIs=x([D.bU5,B.bO,D.bXO,B.T,D.bXT,B.a_,D.bXW],y.p)
D.bxj=x(["1","2","3"],y.s)
D.bw2=x(["4","5","6"],y.s)
D.btT=x(["7","8","9"],y.s)
D.b6I=x(["00","0","del"],y.s)
D.bBT=x([D.bxj,D.bw2,D.btT,D.b6I],A.A("r<t<c>>"))
D.a23=new C.a6w("error",null,"",0,null)
D.bQJ=new A.W("Cancelado",!1)
D.bQR=new A.W("Expirou",!1)
D.bS4=new A.W("\xc0 espera\u2026",!1)
D.bSy=new A.bK(K.kI,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bT3=new A.bK(B.fy,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bTi=new A.bK(B.kG,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bTl=new A.bK(B.E9,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.byX=x([],y.E)
D.H8=new C.G1("error",null,null,null,D.byX,"entry",null)
D.auB=new A.pj(B.h1,150,3,null,null)
D.ajb=new A.eX(B.J,null,null,D.auB,null)
D.bXw=new A.bT(null,214,D.ajb,null)
D.bYf=new A.vX(!1,3,!1,null)
D.c1f=new A.O(!0,B.x,null,null,null,null,44,B.F,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c5u=new A.O(!0,B.x,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c8y=new A.E("Leste o QR agora",null,B.L,null,null,null,null,null,null,null)
D.c8L=new A.E("O qu\xea",null,B.L,null,null,null,null,null,null,null)
D.c8Z=new A.E("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.c94=new A.E("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.l7,null,null,null,null,null,null,null)
D.ca2=new A.E("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.ca6=new A.E("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.caP=new A.E("Ver perfil",null,L.rV,null,null,null,null,null,null,null)
D.cbi=new A.E("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cbO=new A.E("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cc5=new A.E("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cc6=new A.E("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cct=new A.E("Cobrar",null,B.la,null,null,null,null,null,null,null)
D.ch5=new A.E("Quem \xe9",null,B.hT,null,null,null,null,null,null,null)
D.cpq=new C.wq("Uso \xfanico \xb7 s\xf3 uma pessoa pode pagar",!0,null)
D.cpr=new C.wq("Verificado",!0,null)
D.acW=new C.wq("Por registar",!1,null)
D.cpt=new C.wq("Sem bilhete pago",!1,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dVG","cUF",()=>{var w=A.X(16)
return A.doR(A.bE(B.fe,0.5),w,null,B.t,null,null,B.z)})})()};
(a=>{a["hOXK4o3QfjUCmAbr+PSO1Xkfw1g="]=a.current})($__dart_deferred_initializers__);