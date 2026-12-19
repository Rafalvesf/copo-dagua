((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,H,I,C={
cIt(d,e){return C.dK7(d,e)},
dK7(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cIt=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("create_pay_request",A.R(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cIt)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.cV(A.p(J.i(s,"expires_at")))
p=p==null?null:p.dH()
if(p==null)p=new A.aa(Date.now(),0,!1).e8(6e8)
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
return A.m($async$cIt,w)},
cHD(d){return C.dJr(d)},
dJr(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cHD=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.P().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aF("cancel_pay_request",A.R(["p_id",d],y.N,s),s),$async$cHD)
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
return A.m($async$cHD,w)},
dM0(d,e){var x=$.P().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.LZ(0,"pay-request-"+d,B.yp).NS(new C.cKA(e),B.GS,new H.Fw(I.ya,"id",d),"public","pay_requests").PI(0)},
cNr(d){return C.dNc(d)},
dNc(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cNr=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("pay_request_info",A.R(["p_code",d],y.N,q),q),$async$cNr)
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
v=new C.a6s(r,q,p,o,n)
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
return A.m($async$cNr,w)},
alt(d){return C.dKv(d)},
dKv(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$alt=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.P().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f2("event-pay",d),$async$alt)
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
return A.m($async$alt,w)},
aw0:function aw0(d,e,f){this.a=d
this.b=e
this.c=f},
cKA:function cKA(d){this.a=d},
a6s:function a6s(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cS2(d){return C.dNT(d)},
dNT(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cS2=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aF("scan_qr",A.R(["p_token",b0],y.N,o),o),$async$cS2)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.H9
x=1
break}o=A.p(J.i(s,"result"))
n=A.w(J.i(s,"scan_id"))
m=A.w(J.i(s,"name"))
l=A.w(J.i(s,"avatar_url"))
r=A.a([],y.E)
k=y.g
j=k.a(J.i(s,"items"))
j=J.an(j==null?B.ah:j)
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
J.bo(r,new C.ayS(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.w(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dM(p)
p=p===!0?"entry":"profile"}k=A.w(J.i(s,"profile_id"))
v=new C.G0(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cQ){v=D.H9
x=1
break}else{v=D.H9
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cS2,w)},
aW5(d,e){return C.dNS(d,e)},
dNS(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aW5=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.P().b
p===$&&A.b()
x=10
return A.d(p.aF("scan_booking_arrival",A.R(["p_scan",d,"p_booking",e.c],r,q),q),$async$aW5)
case 10:o=g
x=8
break
case 9:p=$.P().b
p===$&&A.b()
x=11
return A.d(p.aF("scan_check_in",A.R(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aW5)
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
return A.m($async$aW5,w)},
ayS:function ayS(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
G0:function G0(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cZS(d){return B.f.aO(B.j.k(A.hZ(d)),2,"0")+":"+B.f.aO(B.j.k(A.hN(d)),2,"0")},
d8P(d){return new C.G1(d,null)},
doX(){return new C.Df(null)},
dvA(d){return new C.Fi(d,null)},
dCE(d){var x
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
default:x=A.aVP(d)
break}return x},
dCG(d){var x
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
dCF(d){var x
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
ajK:function ajK(d,e){this.c=d
this.a=e},
H8:function H8(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
G1:function G1(d,e){this.c=d
this.a=e},
aOQ:function aOQ(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cvQ:function cvQ(d,e){this.a=d
this.b=e},
cvR:function cvR(d,e,f){this.a=d
this.b=e
this.c=f},
cvY:function cvY(d){this.a=d},
cvX:function cvX(d){this.a=d},
cvW:function cvW(d){this.a=d},
cvV:function cvV(d){this.a=d},
cvU:function cvU(d,e){this.a=d
this.b=e},
cvS:function cvS(d,e,f){this.a=d
this.b=e
this.c=f},
cvT:function cvT(d){this.a=d},
wo:function wo(d,e,f){this.c=d
this.d=e
this.a=f},
we:function we(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bMJ:function bMJ(){},
Df:function Df(d){this.a=d},
acm:function acm(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bOO:function bOO(d,e){this.a=d
this.b=e},
bOH:function bOH(d){this.a=d},
bOI:function bOI(d){this.a=d},
bOJ:function bOJ(d,e){this.a=d
this.b=e},
bOV:function bOV(d,e){this.a=d
this.b=e},
bOU:function bOU(){},
bOW:function bOW(d,e){this.a=d
this.b=e},
bON:function bON(d,e){this.a=d
this.b=e},
bOT:function bOT(d){this.a=d},
bOR:function bOR(d){this.a=d},
bOS:function bOS(d,e){this.a=d
this.b=e},
bOF:function bOF(){},
bOD:function bOD(d){this.a=d},
bOE:function bOE(d){this.a=d},
bOG:function bOG(d){this.a=d},
bOM:function bOM(d){this.a=d},
bOX:function bOX(d){this.a=d},
bOK:function bOK(d){this.a=d},
bOL:function bOL(d,e){this.a=d
this.b=e},
bOQ:function bOQ(){},
bOP:function bOP(d){this.a=d},
Fi:function Fi(d,e){this.c=d
this.a=e},
ag9:function ag9(){this.c=this.a=this.d=null},
clp:function clp(d){this.a=d},
clq:function clq(d,e){this.a=d
this.b=e},
cln:function cln(d){this.a=d},
clo:function clo(d){this.a=d},
clr:function clr(d){this.a=d},
cls:function cls(d){this.a=d},
aPx:function aPx(d,e,f){this.c=d
this.d=e
this.a=f},
cxz:function cxz(d){this.a=d},
cxA:function cxA(d){this.a=d}},D,K,L,F,M,G
J=c[1]
A=c[0]
B=c[2]
E=c[86]
H=c[125]
I=c[240]
C=a.updateHolder(c[14],C)
D=c[282]
K=c[231]
L=c[242]
F=c[283]
M=c[56]
G=c[284]
C.aw0.prototype={}
C.a6s.prototype={}
C.ayS.prototype={}
C.G0.prototype={
gau(d){return this.c}}
C.ajK.prototype={
t(d){var x=null
return A.A(x,this.c,B.r,x,x,$.cUs(),x,x,x,B.cN,x,x,x)}}
C.H8.prototype={
t(d){var x=null,w=A.a([A.a4(A.h(this.c,x,x,x,x,B.ce,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.h(v,x,x,x,x,B.bJ,x,x))
v=this.e
if(v!=null)w.push(v)
return A.A(x,A.N(w,B.u,B.h,B.l,0,x),B.r,x,x,D.Kx,x,x,x,B.eh,x,x,x)}}
C.G1.prototype={
P(){return new C.aOQ(A.F(y.N,y.R))}}
C.aOQ.prototype={
KM(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$KM=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cS2(u.a.c),$async$KM)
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
return A.m($async$KM,w)},
a46(d,e){var x=e.c
return x==null?"e"+e.b:x},
Rn(d,e){return this.aUQ(d,e)},
aUQ(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Rn=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cvQ(u,e))
t=d.b
t.toString
x=3
return A.d(C.aW5(t,e),$async$Rn)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cvR(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$Rn,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.KM()
return A.cO(null,B.bA,A.bF(!0,A.b8s(new C.cvY(x),w,y.A),null,B.Y,!0),!0,null)},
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
q=A.a([B.l1,A.b1(r,o?B.X:B.fW,p,p,96),B.a_,A.h(v,p,p,p,p,B.hW,B.a3,p),B.M,A.h(u,p,p,p,p,D.c4R,B.a3,p)],x)
if(o)B.e.n(q,A.a([B.dX,new A.am(A.bE(B.t7,new C.cvW(this),p),p)],x))
return q},
bcN(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.N(A.a([new A.cg(r,44,d.d,!1,!0,s),B.aj,A.a4(A.x(A.a([A.h(r,s,s,s,s,B.jp,s,s),D.c7U],x),B.G,B.h,B.l),1),B.a9,D.coM],x),B.u,B.h,B.l,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.T,new A.db(B.bj,s,s,A.aG(new A.am(A.ht(D.cab,new C.cvU(this,d),A.fY(s,s,B.t,s,s,s,s,s,s,B.x,s,s,B.bZ,s,B.ab,B.bm,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ajK(A.x(w,B.E,B.h,B.l),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bO,D.c8q],x))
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
r=A.a([A.h(f.d,n,n,n,n,B.jp,n,n)],x)
q=f.e
if(q!=null)r.push(new A.S(F.uR,A.h(B.cG[A.es(q)-1]+", "+A.aw(q)+" "+B.bc[A.aq(q)-1],n,n,n,n,B.L,n,n),n))
r.push(B.ad)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.H8("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.H8("Pessoas",A.p(p),n,n))
q.push(new C.H8("Chegada",n,v?new C.wo("Registada \xe0s "+C.cZS(w),!0,n):D.acW,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wo(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.coO
p=v?new C.wo("Registada \xe0s "+C.cZS(w),!0,n):D.acW
B.e.n(r,A.a([new C.H8("Bilhete",n,q,n),new C.H8("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.S(B.jQ,A.h(t,n,n,n,n,B.kj,n,n),n))
i=A.a([B.bO,i,B.an,new C.ajK(A.x(r,B.E,B.h,B.l),n)],x)
if(s||k)i.push(B.T)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cvS(o,e,f):n
if(r===m)r=B.yP
else r=A.h(k?"Registar chegada":"Registar entrada",n,n,n,n,B.l9,n,n)
t.push(A.a4(A.aG(new A.am(A.bE(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.af)
x.push(A.a4(A.aG(new A.am(A.ht(D.cbQ,new C.cvT(o),A.fY(n,n,B.t,n,n,n,n,n,n,B.x,n,n,n,n,B.ab,B.bm,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.N(t,B.u,B.h,B.l,0,n))
return i}}
C.wo.prototype={
t(d){var x=null,w=this.d,v=w?B.cZ:B.e3,u=A.a2(999)
return A.A(x,A.h(this.c,x,x,x,x,A.aH(x,x,w?B.d8:B.cx,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.r,x,x,new A.Q(v,x,x,u,x,x,B.z),x,x,x,B.dJ,x,x,x)}}
C.we.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.mp:A.h(x.c,w,w,w,w,B.eH,w,w)
if(x.e)v=new A.am(A.ht(u,x.d,A.fY(w,w,B.t,w,w,w,w,w,w,B.x,w,w,w,w,B.ab,B.bm,w,w,w,w)),w)
else{v=v?new C.bMJ():x.d
v=new A.am(A.bE(u,v,A.cd(B.x,B.x.c3(0.35),B.t,B.t,w,w,B.ab,w,w,w)),w)}return A.aG(v,52,1/0)}}
C.Df.prototype={
P(){return new C.acm(new A.aI(B.ao,$.ab()))}}
C.acm.prototype={
m(){this.UK()
var x=this.e
x.a_$=$.ab()
x.X$=0
this.a7()},
UK(){var x,w=this,v=w.y
if(v!=null){x=$.P().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.y3(v)}w.y=null
v=w.z
if(v!=null)v.aI(0)
v=w.Q
if(v!=null)v.aI(0)},
bdv(d){this.p(new C.bOO(this,d))},
Ro(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$Ro=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bOH(u))
t=B.f.C(u.e.a.a)
s=u.d
x=3
return A.d(C.cIt(s,t.length===0?null:t),$async$Ro)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bOI(u))
q=r.b
if(q==null){s=r.a
v=u.biQ(s==null?"error":s)
x=1
break}u.p(new C.bOJ(u,q))
u.bmk(q)
case 1:return A.l(v,w)}})
return A.m($async$Ro,w)},
bmk(d){var x=this
x.UK()
x.y=C.dM0(d.a,x.gb9s())
x.z=A.rn(B.hw,new C.bOV(x,d))
x.Q=A.rn(B.uO,new C.bOW(x,d))},
a4O(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bON(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aI(0)
x=w.Q
if(x!=null)x.aI(0)}},
biQ(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hf(!0,new C.bOT(this),x,y.H)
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
return A.d(A.hf(!0,new C.bOF(),t,y.x),$async$D8)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cHD(s.a),$async$D8)
case 6:if(u.c==null){x=1
break}case 4:u.UK()
u.p(new C.bOG(u))
case 1:return A.l(v,w)}})
return A.m($async$D8,w)},
aon(){this.UK()
this.p(new C.bOM(this))},
akC(){var x,w=this
if(w.r!=null)if(w.w==="open")w.D8()
else w.aon()
else{x=w.c
x.toString
A.ao(x,!1).jh()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.pX(B.lO,x.gaZc(),"Voltar"),s=A.h(u?"Cobrar":"QR para pagar",w,w,w,w,B.hW,w,w)
return A.cXB(u,A.cO(w,B.bA,A.bF(!0,new A.S(D.atq,A.x(A.a([new A.db(B.bj,w,w,t,w),B.T,s,B.bO,A.a4(u?x.b6v():x.bdY(v),1)],y.p),B.E,B.h,B.l),w),w,B.Y,!0),!0,w),new C.bOX(x),y.K)},
b6v(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bOK(o),j=$.cUs(),i=y.p
j=A.A(n,A.x(A.a([A.h(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.L,B.a3,n),B.ad,A.bi(n,n,n,A.h(E.cIO(m),n,n,n,n,D.c0F,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a4,n)],i),B.u,B.h,B.l),B.r,n,n,j,n,n,n,D.ash,n,n,n)
m=A.a2(999)
x=A.aW(B.bb,0.5)
m=A.a([j,B.ad,A.A(n,A.N(A.a([D.c86,B.af,A.a4(A.cr(n,B.a7,!1,n,!0,B.y,n,A.ct(),o.e,n,n,n,n,n,2,D.aFf,B.a0,!0,n,!0,n,!1,n,B.aB,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ak,n,n,n,n,n,n,n,n,n,n,n,B.mw,!0,B.ax,n,B.fP,n,n,n,n),1)],i),B.u,B.h,B.l,0,n),B.r,n,n,new A.Q(B.t,n,x,m,n,n,B.z),n,44,n,B.bZ,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bBC[w]
x=B.e.gJ(v)==="1"?16:10
u=A.a([],i)
for(t=A.eo(v,0,j),s=J.an(t.a),r=t.b,t=new A.bW(s,r,A.u(t).i("bW<1>"));t.q();){q=t.c
q=q>=0?new A.Z(r+q,s.gE(s)):A.al(A.c0())
p=A.a([],i)
if(q.a>0)p.push(B.af)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bT(n,x,n,n),A.N(u,B.u,B.h,B.l,0,n)],i))}m=A.a4(A.d2(m,n,B.Y,n,n,!1,!1),1)
j=o.f
return A.x(A.a([m,B.T,new C.we("Mostrar o QR para pagar",l?o.gakD():n,!1,j,n)],i),B.E,B.h,B.l)},
bdY(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.cd(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.j.aL(h,1e6)
w=""+B.j.aL(x,60)+":"+B.f.aO(B.j.k(B.j.aD(x,60)),2,"0")
v=B.f.C(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.Z("Pago \xe0s "+C.cZS(h==null?new A.aa(Date.now(),0,!1):h),!0)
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
h=new C.bOQ()
q=j.c
q.toString
q=A.n7(q,!1).a0(0,$.bc(),y.D).b
p=q==null?i:q.x
q=$.cUs()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.C(p).length!==0)n.push(A.h(B.f.C(p),i,i,i,i,B.jp,B.a3,i))
n.push(new A.S(F.uR,A.h(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.L,B.a3,i),i))
n.push(B.T)
if(g)n.push(D.bWX)
else{m=A.a2(16)
l=A.aW(B.bb,0.5)
k=f?1:0.15
n.push(A.A(i,A.fz(A.ax5(B.t,A.kn("/pagar/"+d.b),B.yf,B.yg,B.Y,"QR para pagar "+E.cIO(j.d),186),k),B.r,i,i,new A.Q(B.t,i,l,m,i,i,B.z),i,i,i,B.cN,i,i,i))}n.push(B.T)
n.push(A.h(E.cIO(j.d),i,i,i,i,B.hW,i,i))
n.push(B.aP)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.h(m,i,i,i,i,B.L,B.a3,i))
if(f)B.e.n(n,A.a([B.ad,D.coP],o))
q=A.A(i,A.x(n,B.u,B.h,B.l),B.r,i,i,q,i,i,i,B.cN,i,i,i)
n=A.bi(i,i,i,h.$2("Estado",new C.wo(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a4,i)
h=A.a([A.a4(A.d2(A.a([q,B.aA,n,h.$2("Expira em",A.h(f?w:"\u2014",i,i,i,i,B.bJ,i,i))],o),i,B.Y,i,i,!1,!1),1),B.T],o)
if(f)h.push(new C.we("Cancelar cobran\xe7a",j.gaZd(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.we("Nova cobran\xe7a",j.gb8m(),!1,!1,i),B.ad,new C.we("Fechar",new C.bOP(j),!0,!1,i)],o))
else h.push(new C.we("Mostrar outro QR",j.gakD(),!1,j.f,i))
return A.x(h,B.E,B.h,B.l)}}
C.Fi.prototype={
P(){return new C.ag9()}}
C.ag9.prototype={
ad(){this.aq()
this.IB()},
IB(){var x=0,w=A.n(y.H),v=this,u
var $async$IB=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.clp(v))
x=2
return A.d(C.cNr(v.a.c),$async$IB)
case 2:u=e
if(v.c!=null)v.p(new C.clq(v,u))
return A.l(null,w)}})
return A.m($async$IB,w)},
aSo(d){var x=null,w=d.e,v=w==null?x:B.f.C(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.nT("",d.c,"pay_request",d.d/100,x,x,new C.cln(this),!1,new C.clo(d),B.VS,x,w,C.dKy(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new M.UE(this.aSo(t),u)
x=s?"Pagar":C.dCG(t.a)
if(s)s=D.aIe
else{s=t.a
w=y.p
v=A.a([A.c_(A.Ju(s==="paid"?B.h1:B.q8,3,u,120),u,u),B.T,A.h(C.dCF(s),u,u,u,u,B.jm,B.a3,u),B.br],w)
if(s==="error")B.e.n(v,A.a([new C.we("Tentar outra vez",this.gaZe(),!1,!1,u),B.ad,new C.we("Fechar",new C.clr(d),!0,!1,u)],w))
else v.push(new C.we("OK",new C.cls(d),!1,!1,u))
s=v}return new C.aPx(x,s,u)}}
C.aPx.prototype={
t(d){var x=null,w=A.aT(d,x,y.w).w,v=A.a4(A.d5(B.bz,x,B.a0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cxz(d),x,x,x,x,x,x,!1,B.b_),1),u=y.p,t=A.a([A.c_(A.A(x,x,B.r,x,x,new A.Q(G.LL,x,x,A.a2(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aA,A.N(A.a([A.a4(A.h(this.c,x,x,x,x,B.b3,x,x),1),A.pX(B.h9,new C.cxA(d),"Fechar")],u),B.u,B.h,B.l,0,x),B.a_],u)
B.e.n(t,this.d)
return A.hj(!1,B.aM,!0,x,A.x(A.a([v,A.A(x,A.x(t,B.E,B.h,B.I),B.r,x,x,G.Kz,x,x,x,new A.a3(20,10,20,20+w.r.d),x,x,1/0)],u),B.u,B.k4,B.l),B.r,x,0,x,x,x,x,x,B.fJ)}}
var z=a.updateTypes(["D<~>()","~()","H(M,m6<G0>)","~(c)","c(c)"])
C.cKA.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:125}
C.cvQ.prototype={
$0(){var x=this.a
return x.f=x.a46(0,this.b)},
$S:0}
C.cvR.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a46(0,this.b),this.c)},
$S:0}
C.cvY.prototype={
$2(d,e){var x,w,v,u=null,t=e.b
if(t==null)return D.bXG
x=y.p
w=A.a([A.N(A.a([A.pX(B.lO,new C.cvX(d),"Voltar")],x),B.u,B.h,B.l,0,u)],x)
v=t.a==="ok"
if(v)B.e.n(w,A.a([B.T,D.cgr,B.bO],x))
else w.push(B.a_)
x=this.a
if(!v)B.e.n(w,x.bdA(t))
else B.e.n(w,x.bcN(t))
return A.d2(w,u,B.CX,u,u,!1,!1)},
$S:z+2}
C.cvX.prototype={
$0(){return A.ao(this.a,!1).jh()},
$S:0}
C.cvW.prototype={
$0(){var x=this.a
return x.p(new C.cvV(x))},
$S:0}
C.cvV.prototype={
$0(){var x=this.a
return x.d=x.KM()},
$S:0}
C.cvU.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cvS.prototype={
$0(){return this.a.Rn(this.b,this.c)},
$S:0}
C.cvT.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/cobrar",null,y.X)},
$S:0}
C.bMJ.prototype={
$0(){},
$S:0}
C.bOO.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.j.aL(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dl(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bOH.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bOI.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bOJ.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bOV.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.h0(new A.aa(Date.now(),0,!1)))x.a4O("expired")
else x.p(new C.bOU())},
$S:59}
C.bOU.prototype={
$0(){},
$S:0}
C.bOW.prototype={
$1(d){return this.aEr(d)},
aEr(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.alt(A.R(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.i(t,"state"),"paid"))s.a4O("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:480}
C.bON.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bOT.prototype={
$1(d){var x=null
return new A.f_(D.c8k,D.cbt,A.a([new A.am(A.cR(B.my,x,x,new C.bOR(d),x,x),x),new A.am(A.bE(D.c9s,new C.bOS(this.a,d),x),x)],y.p),x)},
$S:19}
C.bOR.prototype={
$0(){return A.ao(this.a,!1).by()},
$S:0}
C.bOS.prototype={
$0(){A.ao(this.b,!1).by()
var x=this.a.c
x.toString
A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
C.bOF.prototype={
$1(d){var x=null
return new A.f_(D.cba,D.caF,A.a([new A.am(A.cR(D.cbs,x,x,new C.bOD(d),x,x),x),new A.am(A.bE(D.c9o,new C.bOE(d),x),x)],y.p),x)},
$S:19}
C.bOD.prototype={
$0(){return A.ao(this.a,!1).ao(!1)},
$S:0}
C.bOE.prototype={
$0(){return A.ao(this.a,!1).ao(!0)},
$S:0}
C.bOG.prototype={
$0(){return this.a.r=null},
$S:0}
C.bOM.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kO(0,B.kf)},
$S:0}
C.bOX.prototype={
$2(d,e){if(!d)this.a.akC()},
$S:282}
C.bOK.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a2(16),t=A.a2(16)
return A.a4(A.bi(x,!0,x,A.hj(!1,B.aM,!0,x,A.eZ(!1,t,!0,A.aG(A.c_(w?D.aE3:A.h(d,x,x,x,x,B.p0,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bOL(this.a,d),x,x,x,x,x,x,x),B.r,B.t,0,x,x,new A.fN(u,D.Kk),x,x,B.cW),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a4,x),1)},
$S:260}
C.bOL.prototype={
$0(){return this.a.bdv(this.b)},
$S:0}
C.bOQ.prototype={
$2(d,e){var x=null
return A.A(x,A.N(A.a([A.a4(A.h(d,x,x,x,x,B.ce,x,x),1),e],y.p),B.u,B.h,B.l,0,x),B.r,x,x,D.Kx,x,x,x,B.cn,x,x,x)},
$S:1373}
C.bOP.prototype={
$0(){var x=this.a.c
x.toString
return A.ao(x,!1).jh()},
$S:0}
C.clp.prototype={
$0(){return this.a.d=null},
$S:0}
C.clq.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cln.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aEJ(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aEJ(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.alt(A.R(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a6(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.ajy)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b0m(A.p(t)))
v=A.cNs(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:153}
C.clo.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.oD
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.alt(A.R(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.Z(r.o(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1374}
C.clr.prototype={
$0(){return A.iL(this.a,!0)},
$S:0}
C.cls.prototype={
$0(){return A.iL(this.a,!0)},
$S:0}
C.cxz.prototype={
$0(){return A.iL(this.a,!0)},
$S:0}
C.cxA.prototype={
$0(){return A.iL(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dKy","dCE",4)
var u
w(u=C.acm.prototype,"gakD","Ro",0)
v(u,"gb9s","a4O",3)
w(u,"gaZd","D8",0)
w(u,"gb8m","aon",1)
w(u,"gaZc","akC",1)
w(C.ag9.prototype,"gaZe","IB",0)})();(function inheritance(){var x=a.inheritMany
x(A.L,[C.aw0,C.a6s,C.ayS,C.G0])
x(A.bz,[C.cKA,C.bOV,C.bOW,C.bOT,C.bOF,C.bOK,C.cln])
x(A.H,[C.ajK,C.H8,C.wo,C.we,C.aPx])
x(A.G,[C.G1,C.Df,C.Fi])
x(A.Y,[C.aOQ,C.acm,C.ag9])
x(A.bM,[C.cvQ,C.cvR,C.cvX,C.cvW,C.cvV,C.cvU,C.cvS,C.cvT,C.bMJ,C.bOO,C.bOH,C.bOI,C.bOJ,C.bOU,C.bON,C.bOR,C.bOS,C.bOD,C.bOE,C.bOG,C.bOM,C.bOL,C.bOP,C.clp,C.clq,C.clo,C.clr,C.cls,C.cxz,C.cxA])
x(A.cL,[C.cvY,C.bOX,C.bOQ])})()
A.bt(b.typeUniverse,JSON.parse('{"ajK":{"H":[],"e":[],"f":[]},"H8":{"H":[],"e":[],"f":[]},"G1":{"G":[],"e":[],"f":[]},"aOQ":{"Y":["G1"]},"wo":{"H":[],"e":[],"f":[]},"we":{"H":[],"e":[],"f":[]},"Df":{"G":[],"e":[],"f":[]},"acm":{"Y":["Df"]},"Fi":{"G":[],"e":[],"f":[]},"ag9":{"Y":["Fi"]},"aPx":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cH"),E:x("r<ayS>"),s:x("r<c>"),p:x("r<e>"),P:x("a5<c,@>"),f:x("a5<@,@>"),w:x("dC"),K:x("L"),y:x("a6s"),m:x("ox"),k:x("+(c,bk)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,aw0?)"),A:x("G0"),N:x("c"),v:x("aR<G0>"),q:x("dj"),x:x("C"),z:x("@"),g:x("t<@>?"),X:x("L?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Kk=new A.b9(B.bb,0.5,B.ae,-1)
D.af5=new A.dN(D.Kk,B.ac,B.ac,B.ac)
D.Kx=new A.Q(null,null,D.af5,null,null,null,B.z)
D.ajy=new A.Dl("invalid_state")
D.ash=new A.a3(14,18,14,18)
D.atq=new A.a3(20,8,20,20)
D.aCg=new A.b2(57483,"HeroiconsSolid",null,!1)
D.aE3=new A.b8(D.aCg,22,B.x,null,null,null)
D.aFf=new A.dG(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aQ,null,null,B.aQ,B.aQ,!0,null,null,null,null)
D.bXk=new A.k9(40,40,20,B.t,0,null)
D.bXb=new A.k9(null,32,12,B.t,1,null)
D.azU=new A.bI(1,B.at,D.bXb,null)
D.bwg=x([D.bXk,B.aj,D.azU],y.p)
D.bTw=new A.nb(B.bQ,B.h,B.l,B.u,null,B.ca,null,0,D.bwg,null)
D.bXe=new A.k9(null,120,22,B.t,1,null)
D.bXj=new A.k9(null,56,22,B.t,2,null)
D.bXm=new A.k9(null,52,26,B.t,2,null)
D.aIe=x([D.bTw,B.bO,D.bXe,B.T,D.bXj,B.a_,D.bXm],y.p)
D.bx3=x(["1","2","3"],y.s)
D.bvO=x(["4","5","6"],y.s)
D.btF=x(["7","8","9"],y.s)
D.b6u=x(["00","0","del"],y.s)
D.bBC=x([D.bx3,D.bvO,D.btF,D.b6u],A.B("r<t<c>>"))
D.a23=new C.a6s("error",null,"",0,null)
D.bQq=new A.Z("Cancelado",!1)
D.bQy=new A.Z("Expirou",!1)
D.bRE=new A.Z("\xc0 espera\u2026",!1)
D.bS4=new A.bP(K.kK,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bSu=new A.bP(B.fi,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bSJ=new A.bP(B.kJ,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bSM=new A.bP(B.E9,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.byF=x([],y.E)
D.H9=new C.G0("error",null,null,null,D.byF,"entry",null)
D.auB=new A.om(B.h1,150,3,null,null)
D.ajb=new A.eS(B.J,null,null,D.auB,null)
D.bWX=new A.bT(null,214,D.ajb,null)
D.bXG=new A.vW(!1,3,!1,null)
D.c0F=new A.O(!0,B.x,null,null,null,null,44,B.F,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c4R=new A.O(!0,B.x,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c7U=new A.E("Leste o QR agora",null,B.L,null,null,null,null,null,null,null)
D.c86=new A.E("O qu\xea",null,B.L,null,null,null,null,null,null,null)
D.c8k=new A.E("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.c8q=new A.E("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.ki,null,null,null,null,null,null,null)
D.c9o=new A.E("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.c9s=new A.E("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.cab=new A.E("Ver perfil",null,L.rZ,null,null,null,null,null,null,null)
D.caF=new A.E("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cba=new A.E("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cbs=new A.E("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cbt=new A.E("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cbQ=new A.E("Cobrar",null,B.l9,null,null,null,null,null,null,null)
D.cgr=new A.E("Quem \xe9",null,B.hW,null,null,null,null,null,null,null)
D.coM=new C.wo("Verificado",!0,null)
D.acW=new C.wo("Por registar",!1,null)
D.coO=new C.wo("Sem bilhete pago",!1,null)
D.coP=new C.wo("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dVt","cUs",()=>{var w=A.a2(16)
return A.doG(A.aW(B.bb,0.5),w,null,B.t,null,null,B.z)})})()};
(a=>{a["fXiK58SSXjTwtfci/rFo3lQ76vc="]=a.current})($__dart_deferred_initializers__);