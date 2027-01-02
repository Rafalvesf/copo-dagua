((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cD5(d,e){return C.dCn(d,e)},
dCn(d,e){var x=0,w=A.m(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cD5=A.i(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aB("create_pay_request",A.T(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cD5)
case 7:s=g
r=y.f
if(r.b(s)&&J.n(J.h(s,"result"),"ok")){r=A.o(J.h(s,"id"))
q=A.o(J.h(s,"code"))
p=A.cK(A.o(J.h(s,"expires_at")))
p=p==null?null:p.cQ()
if(p==null)p=new A.aa(Date.now(),0,!1).e2(6e8)
v=new A.XA(null,new C.atE(r,q,p))
x=1
break}r=r.b(s)?A.o(J.h(s,"result")):"error"
v=new A.XA(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.XA("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$cD5,w)},
cCh(d){return C.dBI(d)},
dBI(d){var x=0,w=A.m(y.H),v=1,u=[],t,s,r,q
var $async$cCh=A.i(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.P().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aB("cancel_pay_request",A.T(["p_id",d],y.N,s),s),$async$cCh)
case 6:v=1
x=5
break
case 3:v=2
q=u.pop()
x=5
break
case 2:x=1
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$cCh,w)},
dEg(d,e){var x=$.P().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.Lr(0,"pay-request-"+d,B.y9).Nk(new C.cFf(e),B.Gz,new G.EP(H.xV,"id",d),"public","pay_requests").P5(0)},
cIf(d){return C.dFu(d)},
dFu(d){var x=0,w=A.m(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cIf=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aB("pay_request_info",A.T(["p_code",d],y.N,q),q),$async$cIf)
case 7:s=f
if(!y.f.b(s)){v=D.a1H
x=1
break}r=A.o(J.h(s,"result"))
q=A.x(J.h(s,"id"))
p=J.h(s,"merchant")
p=A.o(p==null?"":p)
o=A.ax(J.h(s,"amount_cents"))
o=o==null?null:B.l.G(o)
if(o==null)o=0
n=A.x(J.h(s,"description"))
v=new C.a4U(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a1H
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$cIf,w)},
ajU(d){return C.dCM(d)},
dCM(d){var x=0,w=A.m(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$ajU=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.P().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.eY("event-pay",d),$async$ajU)
case 7:s=f
r=s.a
o=y.N
n=y.z
o=y.f.b(r)?J.fU(r,o,n):A.T(["error","unknown_error"],o,n)
v=o
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.ad(l)
if(o instanceof A.p3){q=o
p=q.b
o=y.N
n=y.z
o=y.f.b(p)?J.fU(p,o,n):A.T(["error","unknown_error"],o,n)
v=o
x=1
break}else{o=A.T(["error","network"],y.N,y.z)
v=o
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$ajU,w)},
atE:function atE(d,e,f){this.a=d
this.b=e
this.c=f},
cFf:function cFf(d){this.a=d},
a4U:function a4U(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cMR(d){return C.dGa(d)},
dGa(b0){var x=0,w=A.m(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cMR=A.i(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aB("scan_qr",A.T(["p_token",b0],y.N,o),o),$async$cMR)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.GT
x=1
break}o=A.o(J.h(s,"result"))
n=A.x(J.h(s,"scan_id"))
m=A.x(J.h(s,"name"))
l=A.x(J.h(s,"avatar_url"))
r=A.a([],y.E)
k=y.g
j=k.a(J.h(s,"items"))
j=J.al(j==null?B.ai:j)
while(j.q()){q=j.gC(j)
if(p.b(q)){i=q
h=J.a4(i)
g=h.h(i,"ticket")
f=A.o(h.h(i,"kind"))
e=A.o(h.h(i,"wedding_id"))
d=A.x(h.h(i,"booking_id"))
a0=h.h(i,"event")
a0=A.o(a0==null?"Evento":a0)
a1=h.h(i,"date")
a1=A.cK(A.o(a1==null?"":a1))
a2=A.x(h.h(i,"booking_number"))
a3=A.ax(h.h(i,"people"))
a3=a3==null?null:B.l.G(a3)
a4=J.n(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.x(J.h(g,"status")):null
if(a5){a5=A.ax(J.h(g,"quantity"))
a5=a5==null?null:B.l.G(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cK(A.o(a7==null?"":a7))
a7=a7==null?null:a7.cQ()
J.n(h.h(i,"can_charge"),!0)
J.bf(r,new C.awp(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.x(J.h(s,"mode"))
if(p==null){p=k.a(J.h(s,"items"))
p=p==null?null:J.e3(p)
p=p===!0?"entry":"profile"}k=A.x(J.h(s,"profile_id"))
v=new C.Fi(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.ad(a9) instanceof A.cL){v=D.GT
x=1
break}else{v=D.GT
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$cMR,w)},
aT5(d,e){return C.dG9(d,e)},
dG9(d,e){var x=0,w=A.m(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aT5=A.i(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.P().b
p===$&&A.b()
x=10
return A.d(p.aB("scan_booking_arrival",A.T(["p_scan",d,"p_booking",e.c],r,q),q),$async$aT5)
case 10:o=g
x=8
break
case 9:p=$.P().b
p===$&&A.b()
x=11
return A.d(p.aB("scan_check_in",A.T(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aT5)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.Xy(null,"error")
x=1
break}r=A.o(J.h(s,"result"))
q=J.h(s,"arrived_at")
if(q==null)q=J.h(s,"checked_in_at")
q=A.cK(A.o(q==null?"":q))
q=q==null?null:q.cQ()
v=new A.Xy(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.Xy(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$aT5,w)},
awp:function awp(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Fi:function Fi(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cUk(d){return B.f.aM(B.j.j(A.h9(d)),2,"0")+":"+B.f.aM(B.j.j(A.h1(d)),2,"0")},
d2Z(d){return new C.Fj(d,null)},
di5(){return new C.CD(null)},
doq(d){return new C.EB(d,null)},
duX(d){var x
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
default:x=A.aSQ(d)
break}return x},
duZ(d){var x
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
duY(d){var x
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
ai5:function ai5(d,e){this.c=d
this.a=e},
Gl:function Gl(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Fj:function Fj(d,e){this.c=d
this.a=e},
aLP:function aLP(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cq4:function cq4(d,e){this.a=d
this.b=e},
cq5:function cq5(d,e,f){this.a=d
this.b=e
this.c=f},
cqc:function cqc(d){this.a=d},
cqb:function cqb(d){this.a=d},
cqa:function cqa(d){this.a=d},
cq9:function cq9(d){this.a=d},
cq8:function cq8(d,e){this.a=d
this.b=e},
cq6:function cq6(d,e,f){this.a=d
this.b=e
this.c=f},
cq7:function cq7(d){this.a=d},
vO:function vO(d,e,f){this.c=d
this.d=e
this.a=f},
vD:function vD(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bFR:function bFR(){},
CD:function CD(d){this.a=d},
aaJ:function aaJ(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bHW:function bHW(d,e){this.a=d
this.b=e},
bHP:function bHP(d){this.a=d},
bHQ:function bHQ(d){this.a=d},
bHR:function bHR(d,e){this.a=d
this.b=e},
bI2:function bI2(d,e){this.a=d
this.b=e},
bI1:function bI1(){},
bI3:function bI3(d,e){this.a=d
this.b=e},
bHV:function bHV(d,e){this.a=d
this.b=e},
bI0:function bI0(d){this.a=d},
bHZ:function bHZ(d){this.a=d},
bI_:function bI_(d,e){this.a=d
this.b=e},
bHN:function bHN(){},
bHL:function bHL(d){this.a=d},
bHM:function bHM(d){this.a=d},
bHO:function bHO(d){this.a=d},
bHU:function bHU(d){this.a=d},
bI4:function bI4(d){this.a=d},
bHS:function bHS(d){this.a=d},
bHT:function bHT(d,e){this.a=d
this.b=e},
bHY:function bHY(){},
bHX:function bHX(d){this.a=d},
EB:function EB(d,e){this.c=d
this.a=e},
aer:function aer(){this.c=this.a=this.d=null},
cfC:function cfC(d){this.a=d},
cfD:function cfD(d,e){this.a=d
this.b=e},
cfA:function cfA(d){this.a=d},
cfB:function cfB(d){this.a=d},
cfE:function cfE(d){this.a=d},
cfF:function cfF(d){this.a=d},
aMs:function aMs(d,e,f){this.c=d
this.d=e
this.a=f},
crP:function crP(d){this.a=d},
crQ:function crQ(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[82]
G=c[119]
H=c[218]
C=a.updateHolder(c[14],C)
D=c[270]
I=c[209]
K=c[271]
L=c[55]
F=c[272]
C.atE.prototype={}
C.a4U.prototype={}
C.awp.prototype={}
C.Fi.prototype={}
C.ai5.prototype={
t(d){var x=null
return A.w(x,this.c,B.r,x,x,$.cPi(),x,x,x,B.d1,x,x,x)}}
C.Gl.prototype={
t(d){var x=null,w=A.a([A.W(A.f(this.c,x,x,x,x,B.bV,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.f(v,x,x,x,x,B.bJ,x,x))
v=this.e
if(v!=null)w.push(v)
return A.w(x,A.D(w,B.u,B.h,B.k,0,x),B.r,x,x,D.Ke,x,x,x,B.ex,x,x,x)}}
C.Fj.prototype={
R(){return new C.aLP(A.L(y.N,y.R))}}
C.aLP.prototype={
Ki(){var x=0,w=A.m(y.A),v,u=this,t,s,r
var $async$Ki=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cMR(u.a.c),$async$Ki)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ab(t).FQ("/u/"+A.o(s),null,y.X)
v=new A.aS($.b2,y.v)
x=1
break}v=r
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$Ki,w)},
a3c(d,e){var x=e.c
return x==null?"e"+e.b:x},
QJ(d,e){return this.aTe(d,e)},
aTe(d,e){var x=0,w=A.m(y.H),v,u=this,t,s
var $async$QJ=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:u.n(new C.cq4(u,e))
t=d.b
t.toString
x=3
return A.d(C.aT5(t,e),$async$QJ)
case 3:s=g
if(u.c==null){x=1
break}u.n(new C.cq5(u,e,s))
case 1:return A.k(v,w)}})
return A.l($async$QJ,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.Ki()
return A.cN(null,B.bu,A.bE(!0,A.b4G(new C.cqc(x),w,y.A),null,B.a_,!0),!0,null)},
bbr(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bSI
break
case"own_code":x=D.bSX
break
case"not_found":x=D.bSi
break
default:x=D.bT_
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
q=A.a([B.l0,A.aX(r,o?B.Z:B.h1,p,p,96),B.a0,A.f(v,p,p,p,p,B.fT,B.a4,p),B.M,A.f(u,p,p,p,p,D.c5l,B.a4,p)],x)
if(o)B.e.p(q,A.a([B.dm,new A.ak(A.bx(B.t4,new C.cqa(this),p),p)],x))
return q},
aXk(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.D(A.a([new A.cb(r,44,d.d,!1,!0,s),B.ag,A.W(A.v(A.a([A.f(r,s,s,s,s,B.jl,s,s),D.c8q],x),B.G,B.h,B.k),1),B.ab,D.cpp],x),B.u,B.h,B.k,0,s)],x)
if(d.r!=null)B.e.p(w,A.a([B.V,new A.dm(B.bi,s,s,A.aB(new A.ak(A.h0(D.caL,new C.cq8(this,d),A.fP(s,s,B.t,s,s,s,s,s,s,B.y,s,s,B.cb,s,B.ae,B.b6,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ai5(A.v(w,B.E,B.h,B.k),s)],x)
v=d.e
u=v.length
if(u===0)B.e.p(w,A.a([B.bI,D.c8Y],x))
else for(t=0;t<v.length;v.length===u||(0,A.I)(v),++t)B.e.p(w,this.b4h(0,d,v[t]))
return w},
b4h(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a3c(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
s=i}i=A.f(k?"A TUA MARCA\xc7\xc3O":"ENTRADA NO TEU EVENTO",n,n,n,n,B.aF,n,n)
x=y.p
r=A.a([A.f(f.d,n,n,n,n,B.jl,n,n)],x)
q=f.e
if(q!=null)r.push(new A.N(B.nw,A.f(B.ch[A.dV(q)-1]+" "+A.av(q)+" "+B.b9[A.an(q)-1],n,n,n,n,B.L,n,n),n))
r.push(B.ad)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.Gl("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.Gl("Pessoas",A.o(p),n,n))
q.push(new C.Gl("Chegada",n,v?new C.vO("Registada \xe0s "+C.cUk(w),!0,n):D.acz,n))
B.e.p(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.vO(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.cpq
p=v?new C.vO("Registada \xe0s "+C.cUk(w),!0,n):D.acz
B.e.p(r,A.a([new C.Gl("Bilhete",n,q,n),new C.Gl("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.N(B.jH,A.f(t,n,n,n,n,B.k8,n,n),n))
i=A.a([B.bI,i,B.aw,new C.ai5(A.v(r,B.E,B.h,B.k),n)],x)
if(s||k)i.push(B.V)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cq6(o,e,f):n
if(r===m)r=B.yC
else r=A.f(k?"Registar chegada":"Registar entrada",n,n,n,n,B.lb,n,n)
t.push(A.W(A.aB(new A.ak(A.bx(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.af)
x.push(A.W(A.aB(new A.ak(A.h0(D.ccr,new C.cq7(o),A.fP(n,n,B.t,n,n,n,n,n,n,B.y,n,n,n,n,B.ae,B.b6,n,n,n,n)),n),44,n),1))
B.e.p(t,x)}i.push(A.D(t,B.u,B.h,B.k,0,n))
return i}}
C.vO.prototype={
t(d){var x=null,w=this.d,v=w?B.dv:B.eu,u=A.a3(999)
return A.w(x,A.f(this.c,x,x,x,x,A.aI(x,x,w?B.dG:B.ca,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.r,x,x,new A.Q(v,x,x,u,x,x,B.z),x,x,x,B.dI,x,x,x)}}
C.vD.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.l_:A.f(x.c,w,w,w,w,B.eF,w,w)
if(x.e)v=new A.ak(A.h0(u,x.d,A.fP(w,w,B.t,w,w,w,w,w,w,B.y,w,w,w,w,B.ae,B.b6,w,w,w,w)),w)
else{v=v?new C.bFR():x.d
v=new A.ak(A.bx(u,v,A.c5(B.Y,B.y.c9(0.35),B.t,B.t,w,w,B.ae,w,w,w)),w)}return A.aB(v,52,1/0)}}
C.CD.prototype={
R(){return new C.aaJ(new A.aG(B.as,$.a8()))}}
C.aaJ.prototype={
m(){this.Ue()
var x=this.e
x.U$=$.a8()
x.W$=0
this.a7()},
Ue(){var x,w=this,v=w.y
if(v!=null){x=$.P().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.xy(v)}w.y=null
v=w.z
if(v!=null)v.aL(0)
v=w.Q
if(v!=null)v.aL(0)},
bbl(d){this.n(new C.bHW(this,d))},
QK(){var x=0,w=A.m(y.H),v,u=this,t,s,r,q
var $async$QK=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.n(new C.bHP(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cD5(s,t.length===0?null:t),$async$QK)
case 3:r=e
if(u.c==null){x=1
break}u.n(new C.bHQ(u))
q=r.b
if(q==null){s=r.a
v=u.bgz(s==null?"error":s)
x=1
break}u.n(new C.bHR(u,q))
u.bkb(q)
case 1:return A.k(v,w)}})
return A.l($async$QK,w)},
bkb(d){var x=this
x.Ue()
x.y=C.dEg(d.a,x.gb7j())
x.z=A.r3(B.hB,new C.bI2(x,d))
x.Q=A.r3(B.uA,new C.bI3(x,d))},
a3U(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.n(new C.bHV(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aL(0)
x=w.Q
if(x!=null)x.aL(0)}},
bgz(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.fT(!0,new C.bI0(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.P(y.q).f.a2(A.bY(w,w,w,w,w,B.x,w,A.f(x,w,w,w,w,w,w,w),w,B.T,w,w,w,w,w,w,w,w,w,w))},
CE(){var x=0,w=A.m(y.H),v,u=this,t,s
var $async$CE=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.fT(!0,new C.bHN(),t,y.x),$async$CE)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cCh(s.a),$async$CE)
case 6:if(u.c==null){x=1
break}case 4:u.Ue()
u.n(new C.bHO(u))
case 1:return A.k(v,w)}})
return A.l($async$CE,w)},
an_(){this.Ue()
this.n(new C.bHU(this))},
ajk(){var x,w=this
if(w.r!=null)if(w.w==="open")w.CE()
else w.an_()
else{x=w.c
x.toString
A.am(x,!1).j_()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.kj(B.lW,!1,x.gaXh(),"Voltar"),s=A.f(u?"Cobrar":"QR para pagar",w,w,w,w,B.fT,w,w)
return A.cSh(u,A.cN(w,B.bu,A.bE(!0,new A.N(K.Np,A.v(A.a([new A.dm(B.bi,w,w,t,w),B.V,s,B.bI,A.W(u?x.b4r():x.bbO(v),1)],y.p),B.E,B.h,B.k),w),w,B.a_,!0),!0,w),new C.bI4(x),y.K)},
b4r(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bHS(o),j=$.cPi(),i=y.p
j=A.w(n,A.v(A.a([A.f(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.L,B.a4,n),B.ad,A.bm(n,n,n,A.f(E.cDr(m),n,n,n,n,D.c1c,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a9,n)],i),B.u,B.h,B.k),B.r,n,n,j,n,n,n,D.arH,n,n,n)
m=A.a3(999)
x=A.aR(B.bd,0.5)
m=A.a([j,B.ad,A.w(n,A.D(A.a([D.c8E,B.af,A.W(A.cr(n,B.ac,!1,n,!0,B.x,n,A.ct(),o.e,n,n,n,n,n,2,D.aEZ,B.a2,!0,n,!0,n,!1,n,B.aE,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ap,n,n,n,n,n,n,n,n,n,n,n,B.l9,!0,B.az,n,B.hr,n,n,n,n),1)],i),B.u,B.h,B.k,0,n),B.r,n,n,new A.Q(B.t,n,x,m,n,n,B.z),n,44,n,B.cb,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bBk[w]
x=B.e.gN(v)==="1"?16:10
u=A.a([],i)
for(t=A.d0(v,0,j),s=J.al(t.a),r=t.b,t=new A.b9(s,r,A.t(t).i("b9<1>"));t.q();){q=t.c
q=q>=0?new A.S(r+q,s.gC(s)):A.ai(A.bD())
p=A.a([],i)
if(q.a>0)p.push(B.af)
p.push(k.$1(q.b))
B.e.p(u,p)}B.e.p(m,A.a([new A.bJ(n,x,n,n),A.D(u,B.u,B.h,B.k,0,n)],i))}m=A.W(A.d6(m,n,B.a_,n,!1,!1),1)
j=o.f
return A.v(A.a([m,B.V,new C.vD("Mostrar o QR para pagar",l?o.gajl():n,!1,j,n)],i),B.E,B.h,B.k)},
bbO(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.c7(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.j.aK(h,1e6)
w=""+B.j.aK(x,60)+":"+B.f.aM(B.j.j(B.j.aA(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.S("Pago \xe0s "+C.cUk(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bQr
break
case"cancelled":h=D.bQi
break
default:h=D.bRO
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bHY()
q=j.c
q.toString
q=A.lX(q,!1).a0(0,$.b8(),y.D).b
p=q==null?i:q.x
q=$.cPi()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.f(B.f.B(p),i,i,i,i,B.jl,B.a4,i))
n.push(new A.N(B.nw,A.f(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.L,B.a4,i),i))
n.push(B.V)
if(g)n.push(D.bXn)
else{m=A.a3(16)
l=A.aR(B.bd,0.5)
k=f?1:0.15
n.push(A.w(i,A.fg(A.auE(B.t,A.jI("/pagar/"+d.b),B.y_,B.y0,B.a_,"QR para pagar "+E.cDr(j.d),186),k),B.r,i,i,new A.Q(B.t,i,l,m,i,i,B.z),i,i,i,B.d1,i,i,i))}n.push(B.V)
n.push(A.f(E.cDr(j.d),i,i,i,i,B.fT,i,i))
n.push(B.aO)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.f(m,i,i,i,i,B.L,B.a4,i))
if(f)B.e.p(n,A.a([B.ad,D.cpr],o))
q=A.w(i,A.v(n,B.u,B.h,B.k),B.r,i,i,q,i,i,i,B.d1,i,i,i)
n=A.bm(i,i,i,h.$2("Estado",new C.vO(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a9,i)
h=A.a([A.W(A.d6(A.a([q,B.aD,n,h.$2("Expira em",A.f(f?w:"\u2014",i,i,i,i,B.bJ,i,i))],o),i,B.a_,i,!1,!1),1),B.V],o)
if(f)h.push(new C.vD("Cancelar cobran\xe7a",j.gaXi(),!0,!1,i))
else if(g)B.e.p(h,A.a([new C.vD("Nova cobran\xe7a",j.gb6g(),!1,!1,i),B.ad,new C.vD("Fechar",new C.bHX(j),!0,!1,i)],o))
else h.push(new C.vD("Mostrar outro QR",j.gajl(),!1,j.f,i))
return A.v(h,B.E,B.h,B.k)}}
C.EB.prototype={
R(){return new C.aer()}}
C.aer.prototype={
ad(){this.aq()
this.I5()},
I5(){var x=0,w=A.m(y.H),v=this,u
var $async$I5=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.n(new C.cfC(v))
x=2
return A.d(C.cIf(v.a.c),$async$I5)
case 2:u=e
if(v.c!=null)v.n(new C.cfD(v,u))
return A.k(null,w)}})
return A.l($async$I5,w)},
aQH(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.o_("",d.c,"pay_request",d.d/100,x,x,new C.cfA(this),!1,new C.cfB(d),B.Vv,x,w,C.dCP(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.Tn(this.aQH(t),u)
x=s?"Pagar":C.duZ(t.a)
if(s)s=D.aI0
else{s=t.a
w=y.p
v=A.a([A.bS(A.D0(s==="paid"?B.h6:B.qf,3,u,120),u,u),B.V,A.f(C.duY(s),u,u,u,u,B.ji,B.a4,u),B.bm],w)
if(s==="error")B.e.p(v,A.a([new C.vD("Tentar outra vez",this.gaXj(),!1,!1,u),B.ad,new C.vD("Fechar",new C.cfE(d),!0,!1,u)],w))
else v.push(new C.vD("OK",new C.cfF(d),!1,!1,u))
s=v}return new C.aMs(x,s,u)}}
C.aMs.prototype={
t(d){var x=null,w=A.aM(d,x,y.w).w,v=A.W(A.d1(B.bD,x,B.a2,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.crP(d),x,x,x,x,x,x,!1,B.b1),1),u=y.p,t=A.a([A.bS(A.w(x,x,B.r,x,x,new A.Q(F.Lv,x,x,A.a3(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aD,A.D(A.a([A.W(A.f(this.c,x,x,x,x,B.aZ,x,x),1),A.kj(B.he,!1,new C.crQ(d),"Fechar")],u),B.u,B.h,B.k,0,x),B.a0],u)
B.e.p(t,this.d)
return A.hO(!1,B.aS,!0,x,A.v(A.a([v,A.w(x,A.v(t,B.E,B.h,B.I),B.r,x,x,F.Ki,x,x,x,new A.Y(20,10,20,20+w.r.d),x,x,1/0)],u),B.u,B.jW,B.k),B.r,x,0,x,x,x,x,x,B.fN)}}
var z=a.updateTypes(["F<~>()","~()","E(K,lH<Fi>)","~(c)","c(c)"])
C.cFf.prototype={
$1(d){return this.a.$1(A.o(d.e.h(0,"status")))},
$S:145}
C.cq4.prototype={
$0(){var x=this.a
return x.f=x.a3c(0,this.b)},
$S:0}
C.cq5.prototype={
$0(){var x=this.a
x.f=null
x.e.k(0,x.a3c(0,this.b),this.c)},
$S:0}
C.cqc.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.bY5
x=y.p
w=A.a([A.D(A.a([A.kj(B.lW,!1,new C.cqb(d),"Voltar")],x),B.u,B.h,B.k,0,null)],x)
v=u.a==="ok"
if(v)B.e.p(w,A.a([B.V,D.chc,B.bI],x))
else w.push(B.a0)
x=this.a
if(!v)B.e.p(w,x.bbr(u))
else B.e.p(w,x.aXk(u))
return A.d6(w,null,B.Nr,null,!1,!1)},
$S:z+2}
C.cqb.prototype={
$0(){return A.am(this.a,!1).j_()},
$S:0}
C.cqa.prototype={
$0(){var x=this.a
return x.n(new C.cq9(x))},
$S:0}
C.cq9.prototype={
$0(){var x=this.a
return x.d=x.Ki()},
$S:0}
C.cq8.prototype={
$0(){var x=this.a.c
x.toString
return A.ab(x).af("/u/"+A.o(this.b.r),null,y.X)},
$S:0}
C.cq6.prototype={
$0(){return this.a.QJ(this.b,this.c)},
$S:0}
C.cq7.prototype={
$0(){var x=this.a.c
x.toString
return A.ab(x).af("/cobrar",null,y.X)},
$S:0}
C.bFR.prototype={
$0(){},
$S:0}
C.bHW.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.j.aK(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dY(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bHP.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bHQ.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bHR.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bI2.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.ig(new A.aa(Date.now(),0,!1)))x.a3U("expired")
else x.n(new C.bI1())},
$S:60}
C.bI1.prototype={
$0(){},
$S:0}
C.bI3.prototype={
$1(d){return this.aCN(d)},
aCN(d){var x=0,w=A.m(y.H),v,u=this,t,s
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.ajU(A.T(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.n(J.h(t,"state"),"paid"))s.a3U("paid")
case 1:return A.k(v,w)}})
return A.l($async$$1,w)},
$S:480}
C.bHV.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bI0.prototype={
$1(d){var x=null
return new A.eM(D.c8S,D.cc4,A.a([new A.ak(A.cO(B.mL,x,x,new C.bHZ(d),x,x),x),new A.ak(A.bx(D.ca0,new C.bI_(this.a,d),x),x)],y.p),x)},
$S:18}
C.bHZ.prototype={
$0(){return A.am(this.a,!1).bo()},
$S:0}
C.bI_.prototype={
$0(){A.am(this.b,!1).bo()
var x=this.a.c
x.toString
A.ab(x).af("/partner-payments/setup",null,y.X)},
$S:0}
C.bHN.prototype={
$1(d){var x=null
return new A.eM(D.cbL,D.cbe,A.a([new A.ak(A.cO(D.cc3,x,x,new C.bHL(d),x,x),x),new A.ak(A.bx(D.c9X,new C.bHM(d),x),x)],y.p),x)},
$S:18}
C.bHL.prototype={
$0(){return A.am(this.a,!1).an(!1)},
$S:0}
C.bHM.prototype={
$0(){return A.am(this.a,!1).an(!0)},
$S:0}
C.bHO.prototype={
$0(){return this.a.r=null},
$S:0}
C.bHU.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kA(0,B.k5)},
$S:0}
C.bI4.prototype={
$2(d,e){if(!d)this.a.ajk()},
$S:253}
C.bHS.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a3(16),t=A.a3(16)
return A.W(A.bm(x,!0,x,A.hO(!1,B.aS,!0,x,A.fq(!1,t,!0,A.aB(A.bS(w?D.aDM:A.f(d,x,x,x,x,B.mK,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bHT(this.a,d),x,x,x,x,x,x,x),B.r,B.t,0,x,x,new A.fE(u,D.K1),x,x,B.d5),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a9,x),1)},
$S:139}
C.bHT.prototype={
$0(){return this.a.bbl(this.b)},
$S:0}
C.bHY.prototype={
$2(d,e){var x=null
return A.w(x,A.D(A.a([A.W(A.f(d,x,x,x,x,B.bV,x,x),1),e],y.p),B.u,B.h,B.k,0,x),B.r,x,x,D.Ke,x,x,x,B.cp,x,x,x)},
$S:1325}
C.bHX.prototype={
$0(){var x=this.a.c
x.toString
return A.am(x,!1).j_()},
$S:0}
C.cfC.prototype={
$0(){return this.a.d=null},
$S:0}
C.cfD.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cfA.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aD3(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aD3(d,e,f){var x=0,w=A.m(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.i(function(g,h){if(g===1)return A.j(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.ajU(A.T(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a4(s)
if(J.n(r.h(s,"state"),"paid"))throw A.p(D.aiW)
t=r.h(s,"error")
if(t!=null)throw A.p(A.aYe(A.o(t)))
v=A.cIg(s)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$3$paymentMethodId$phone,w)},
$S:130}
C.cfB.prototype={
$0(){var x=0,w=A.m(y.k),v,u=this,t,s,r,q
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.oM
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.ajU(A.T(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.S(r.n(q.h(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$0,w)},
$S:1326}
C.cfE.prototype={
$0(){return A.hT(this.a,!0)},
$S:0}
C.cfF.prototype={
$0(){return A.hT(this.a,!0)},
$S:0}
C.crP.prototype={
$0(){return A.hT(this.a,!0)},
$S:0}
C.crQ.prototype={
$0(){return A.hT(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dCP","duX",4)
var u
w(u=C.aaJ.prototype,"gajl","QK",0)
v(u,"gb7j","a3U",3)
w(u,"gaXi","CE",0)
w(u,"gb6g","an_",1)
w(u,"gaXh","ajk",1)
w(C.aer.prototype,"gaXj","I5",0)})();(function inheritance(){var x=a.inheritMany
x(A.O,[C.atE,C.a4U,C.awp,C.Fi])
x(A.bA,[C.cFf,C.bI2,C.bI3,C.bI0,C.bHN,C.bHS,C.cfA])
x(A.E,[C.ai5,C.Gl,C.vO,C.vD,C.aMs])
x(A.G,[C.Fj,C.CD,C.EB])
x(A.a0,[C.aLP,C.aaJ,C.aer])
x(A.bW,[C.cq4,C.cq5,C.cqb,C.cqa,C.cq9,C.cq8,C.cq6,C.cq7,C.bFR,C.bHW,C.bHP,C.bHQ,C.bHR,C.bI1,C.bHV,C.bHZ,C.bI_,C.bHL,C.bHM,C.bHO,C.bHU,C.bHT,C.bHX,C.cfC,C.cfD,C.cfB,C.cfE,C.cfF,C.crP,C.crQ])
x(A.cG,[C.cqc,C.bI4,C.bHY])})()
A.bH(b.typeUniverse,JSON.parse('{"ai5":{"E":[],"e":[]},"Gl":{"E":[],"e":[]},"Fj":{"G":[],"e":[]},"aLP":{"a0":["Fj"]},"vO":{"E":[],"e":[]},"vD":{"E":[],"e":[]},"CD":{"G":[],"e":[]},"aaJ":{"a0":["CD"]},"EB":{"G":[],"e":[]},"aer":{"a0":["EB"]},"aMs":{"E":[],"e":[]}}'))
var y=(function rtii(){var x=A.A
return{D:x("cF"),E:x("q<awp>"),s:x("q<c>"),p:x("q<e>"),P:x("a5<c,@>"),f:x("a5<@,@>"),w:x("dC"),K:x("O"),y:x("a4U"),m:x("o0"),k:x("+(c,bv)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,atE?)"),A:x("Fi"),N:x("c"),v:x("aS<Fi>"),q:x("dh"),x:x("C"),z:x("@"),g:x("r<@>?"),X:x("O?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.K1=new A.b7(B.bd,0.5,B.ah,-1)
D.af1=new A.dw(D.K1,B.a6,B.a6,B.a6)
D.Ke=new A.Q(null,null,D.af1,null,null,null,B.z)
D.aiW=new A.CI("invalid_state")
D.arH=new A.Y(14,18,14,18)
D.aBG=new A.aZ(57483,"HeroiconsSolid",null,!1)
D.aDM=new A.aT(D.aBG,22,B.y,null,null,null)
D.aEZ=new A.dB(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aM,null,null,B.aM,B.aM,!0,null,null,null,null)
D.bXK=new A.kK(40,40,20,B.t,0,null)
D.bXD=new A.kK(null,32,12,B.t,1,null)
D.azm=new A.bt(1,B.al,D.bXD,null)
D.bvW=x([D.bXK,B.ag,D.azm],y.p)
D.bTM=new A.kH(B.bx,B.h,B.k,B.u,null,B.c4,null,0,D.bvW,null)
D.bXE=new A.kK(null,120,22,B.t,1,null)
D.bXJ=new A.kK(null,56,22,B.t,2,null)
D.bXM=new A.kK(null,52,26,B.t,2,null)
D.aI0=x([D.bTM,B.bI,D.bXE,B.V,D.bXJ,B.a0,D.bXM],y.p)
D.bwL=x(["1","2","3"],y.s)
D.bvu=x(["4","5","6"],y.s)
D.bti=x(["7","8","9"],y.s)
D.b6g=x(["00","0","del"],y.s)
D.bBk=x([D.bwL,D.bvu,D.bti,D.b6g],A.A("q<r<c>>"))
D.a1H=new C.a4U("error",null,"",0,null)
D.bQi=new A.S("Cancelado",!1)
D.bQr=new A.S("Expirou",!1)
D.bRO=new A.S("\xc0 espera\u2026",!1)
D.bSi=new A.bT(I.kG,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bSI=new A.bT(B.fD,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bSX=new A.bT(B.o_,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bT_=new A.bT(B.DS,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.byv=x([],y.E)
D.GT=new C.Fi("error",null,null,null,D.byv,"entry",null)
D.au_=new A.oX(B.h6,150,3,null,null)
D.aiA=new A.ey(B.H,null,null,D.au_,null)
D.bXn=new A.bJ(null,214,D.aiA,null)
D.bY5=new A.xJ(!1,3,null)
D.c1c=new A.M(!0,B.y,null,null,null,null,44,B.F,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c5l=new A.M(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c8q=new A.B("Leste o QR agora",null,B.L,null,null,null,null,null,null,null)
D.c8E=new A.B("O qu\xea",null,B.L,null,null,null,null,null,null,null)
D.c8S=new A.B("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.c8Y=new A.B("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.k7,null,null,null,null,null,null,null)
D.c9X=new A.B("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.ca0=new A.B("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.caL=new A.B("Ver perfil",null,B.rV,null,null,null,null,null,null,null)
D.cbe=new A.B("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cbL=new A.B("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cc3=new A.B("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cc4=new A.B("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.ccr=new A.B("Cobrar",null,B.lb,null,null,null,null,null,null,null)
D.chc=new A.B("Quem \xe9",null,B.fT,null,null,null,null,null,null,null)
D.cpp=new C.vO("Verificado",!0,null)
D.acz=new C.vO("Por registar",!1,null)
D.cpq=new C.vO("Sem bilhete pago",!1,null)
D.cpr=new C.vO("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dNi","cPi",()=>{var w=A.a3(16)
return A.dhR(A.aR(B.bd,0.5),w,null,B.t,null,null,B.z)})})()};
(a=>{a["W2CUUyfWG8j4VCOBWQWLXDx1dwU="]=a.current})($__dart_deferred_initializers__);