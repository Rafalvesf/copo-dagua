((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cJj(d,e){return C.dLr(d,e)},
dLr(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cJj=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aE("create_pay_request",A.R(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cJj)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.cM(A.p(J.i(s,"expires_at")))
p=p==null?null:p.cW()
if(p==null)p=new A.aa(Date.now(),0,!1).dK(6e8)
v=new A.Z8(null,new C.aw4(r,q,p))
x=1
break}r=r.b(s)?A.p(J.i(s,"result")):"error"
v=new A.Z8(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.Z8("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cJj,w)},
cIv(d){return C.dKL(d)},
dKL(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cIv=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.Q().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aE("cancel_pay_request",A.R(["p_id",d],y.N,s),s),$async$cIv)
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
return A.m($async$cIv,w)},
dNn(d,e){var x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.LW(0,"pay-request-"+d,B.yw).NO(new C.cLt(e),B.GM,new G.FG(H.yi,"id",d),"public","pay_requests").PC(0)},
cOs(d){return C.dOB(d)},
dOB(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cOs=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aE("pay_request_info",A.R(["p_code",d],y.N,q),q),$async$cOs)
case 7:s=f
if(!y.f.b(s)){v=D.a24
x=1
break}r=A.p(J.i(s,"result"))
q=A.x(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.p(p==null?"":p)
o=A.aC(J.i(s,"amount_cents"))
o=o==null?null:B.l.G(o)
if(o==null)o=0
n=A.x(J.i(s,"description"))
v=new C.a6n(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a24
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cOs,w)},
alw(d){return C.dLP(d)},
dLP(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$alw=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f3("event-pay",d),$async$alw)
case 7:s=f
r=s.a
o=y.N
n=y.z
o=y.f.b(r)?J.h_(r,o,n):A.R(["error","unknown_error"],o,n)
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
o=y.f.b(p)?J.h_(p,o,n):A.R(["error","unknown_error"],o,n)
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
aw4:function aw4(d,e,f){this.a=d
this.b=e
this.c=f},
cLt:function cLt(d){this.a=d},
a6n:function a6n(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cT4(d){return C.dPh(d)},
dPh(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cT4=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aE("scan_qr",A.R(["p_token",b0],y.N,o),o),$async$cT4)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.H4
x=1
break}o=A.p(J.i(s,"result"))
n=A.x(J.i(s,"scan_id"))
m=A.x(J.i(s,"name"))
l=A.x(J.i(s,"avatar_url"))
r=A.a([],y.E)
k=y.g
j=k.a(J.i(s,"items"))
j=J.ak(j==null?B.ai:j)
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
a3=a3==null?null:B.l.G(a3)
a4=J.o(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.x(J.i(g,"status")):null
if(a5){a5=A.aC(J.i(g,"quantity"))
a5=a5==null?null:B.l.G(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cM(A.p(a7==null?"":a7))
a7=a7==null?null:a7.cW()
J.o(h.h(i,"can_charge"),!0)
J.bf(r,new C.ayV(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.x(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dM(p)
p=p===!0?"entry":"profile"}k=A.x(J.i(s,"profile_id"))
v=new C.G9(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cQ){v=D.H4
x=1
break}else{v=D.H4
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cT4,w)},
aWa(d,e){return C.dPg(d,e)},
dPg(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aWa=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.Q().b
p===$&&A.b()
x=10
return A.d(p.aE("scan_booking_arrival",A.R(["p_scan",d,"p_booking",e.c],r,q),q),$async$aWa)
case 10:o=g
x=8
break
case 9:p=$.Q().b
p===$&&A.b()
x=11
return A.d(p.aE("scan_check_in",A.R(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aWa)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.Z6(null,"error")
x=1
break}r=A.p(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cM(A.p(q==null?"":q))
q=q==null?null:q.cW()
v=new A.Z6(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.Z6(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aWa,w)},
ayV:function ayV(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
G9:function G9(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d_X(d){return B.f.aP(B.j.k(A.ho(d)),2,"0")+":"+B.f.aP(B.j.k(A.h8(d)),2,"0")},
d9S(d){return new C.Ga(d,null)},
dq9(){return new C.Dm(null)},
dwO(d){return new C.Fs(d,null)},
dDV(d){var x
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
default:x=A.aVV(d)
break}return x},
dDX(d){var x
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
dDW(d){var x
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
ajO:function ajO(d,e){this.c=d
this.a=e},
He:function He(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Ga:function Ga(d,e){this.c=d
this.a=e},
aOS:function aOS(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cwl:function cwl(d,e){this.a=d
this.b=e},
cwm:function cwm(d,e,f){this.a=d
this.b=e
this.c=f},
cwt:function cwt(d){this.a=d},
cws:function cws(d){this.a=d},
cwr:function cwr(d){this.a=d},
cwq:function cwq(d){this.a=d},
cwp:function cwp(d,e){this.a=d
this.b=e},
cwn:function cwn(d,e,f){this.a=d
this.b=e
this.c=f},
cwo:function cwo(d){this.a=d},
wo:function wo(d,e,f){this.c=d
this.d=e
this.a=f},
wd:function wd(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bMy:function bMy(){},
Dm:function Dm(d){this.a=d},
aco:function aco(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bOD:function bOD(d,e){this.a=d
this.b=e},
bOw:function bOw(d){this.a=d},
bOx:function bOx(d){this.a=d},
bOy:function bOy(d,e){this.a=d
this.b=e},
bOK:function bOK(d,e){this.a=d
this.b=e},
bOJ:function bOJ(){},
bOL:function bOL(d,e){this.a=d
this.b=e},
bOC:function bOC(d,e){this.a=d
this.b=e},
bOI:function bOI(d){this.a=d},
bOG:function bOG(d){this.a=d},
bOH:function bOH(d,e){this.a=d
this.b=e},
bOu:function bOu(){},
bOs:function bOs(d){this.a=d},
bOt:function bOt(d){this.a=d},
bOv:function bOv(d){this.a=d},
bOB:function bOB(d){this.a=d},
bOM:function bOM(d){this.a=d},
bOz:function bOz(d){this.a=d},
bOA:function bOA(d,e){this.a=d
this.b=e},
bOF:function bOF(){},
bOE:function bOE(d){this.a=d},
Fs:function Fs(d,e){this.c=d
this.a=e},
ag7:function ag7(){this.c=this.a=this.d=null},
clX:function clX(d){this.a=d},
clY:function clY(d,e){this.a=d
this.b=e},
clV:function clV(d){this.a=d},
clW:function clW(d){this.a=d},
clZ:function clZ(d){this.a=d},
cm_:function cm_(d){this.a=d},
aPz:function aPz(d,e,f){this.c=d
this.d=e
this.a=f},
cy5:function cy5(d){this.a=d},
cy6:function cy6(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[85]
G=c[123]
H=c[231]
C=a.updateHolder(c[14],C)
D=c[275]
I=c[223]
K=c[276]
L=c[56]
F=c[277]
C.aw4.prototype={}
C.a6n.prototype={}
C.ayV.prototype={}
C.G9.prototype={
gan(d){return this.c}}
C.ajO.prototype={
t(d){var x=null
return A.y(x,this.c,B.r,x,x,$.cVy(),x,x,x,B.d2,x,x,x)}}
C.He.prototype={
t(d){var x=null,w=A.a([A.a_(A.h(this.c,x,x,x,x,B.bW,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.h(v,x,x,x,x,B.bI,x,x))
v=this.e
if(v!=null)w.push(v)
return A.y(x,A.J(w,B.u,B.h,B.k,0,x),B.r,x,x,D.Kt,x,x,x,B.eC,x,x,x)}}
C.Ga.prototype={
R(){return new C.aOS(A.F(y.N,y.R))}}
C.aOS.prototype={
KI(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$KI=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cT4(u.a.c),$async$KI)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ae(t).Gh("/u/"+A.p(s),null,y.X)
v=new A.aU($.aW,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$KI,w)},
a45(d,e){var x=e.c
return x==null?"e"+e.b:x},
Ri(d,e){return this.aUP(d,e)},
aUP(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Ri=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cwl(u,e))
t=d.b
t.toString
x=3
return A.d(C.aWa(t,e),$async$Ri)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cwm(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$Ri,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.KI()
return A.cO(null,B.bv,A.bF(!0,A.b8v(new C.cwt(x),w,y.A),null,B.Y,!0),!0,null)},
bdF(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bT2
break
case"own_code":x=D.bTh
break
case"not_found":x=D.bSD
break
default:x=D.bTk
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
q=A.a([B.l5,A.aZ(r,o?B.a_:B.h1,p,p,96),B.Z,A.h(v,p,p,p,p,B.hw,B.a4,p),B.M,A.h(u,p,p,p,p,D.c5z,B.a4,p)],x)
if(o)B.e.n(q,A.a([B.dB,new A.an(A.bD(B.t8,new C.cwr(this),p),p)],x))
return q},
aZ9(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.J(A.a([new A.cj(r,44,d.d,!1,!0,s),B.ag,A.a_(A.w(A.a([A.h(r,s,s,s,s,B.ju,s,s),D.c8C],x),B.G,B.h,B.k),1),B.ac,D.cpp],x),B.u,B.h,B.k,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.V,new A.dt(B.bl,s,s,A.aB(new A.an(A.hw(D.caW,new C.cwp(this,d),A.hl(s,s,B.t,s,s,s,s,s,s,B.y,s,s,B.cc,s,B.af,B.b9,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ajO(A.w(w,B.E,B.h,B.k),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bS,D.c99],x))
else for(t=0;t<v.length;v.length===u||(0,A.H)(v),++t)B.e.n(w,this.b6k(0,d,v[t]))
return w},
b6k(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a45(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
r=A.a([A.h(f.d,n,n,n,n,B.ju,n,n)],x)
q=f.e
if(q!=null)r.push(new A.P(B.nz,A.h(B.ci[A.e2(q)-1]+" "+A.aw(q)+" "+B.bb[A.ap(q)-1],n,n,n,n,B.L,n,n),n))
r.push(B.ad)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.He("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.He("Pessoas",A.p(p),n,n))
q.push(new C.He("Chegada",n,v?new C.wo("Registada \xe0s "+C.d_X(w),!0,n):D.acZ,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wo(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.cpq
p=v?new C.wo("Registada \xe0s "+C.d_X(w),!0,n):D.acZ
B.e.n(r,A.a([new C.He("Bilhete",n,q,n),new C.He("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.P(B.iX,A.h(t,n,n,n,n,B.kf,n,n),n))
i=A.a([B.bS,i,B.aw,new C.ajO(A.w(r,B.E,B.h,B.k),n)],x)
if(s||k)i.push(B.V)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cwn(o,e,f):n
if(r===m)r=B.yX
else r=A.h(k?"Registar chegada":"Registar entrada",n,n,n,n,B.le,n,n)
t.push(A.a_(A.aB(new A.an(A.bD(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.ae)
x.push(A.a_(A.aB(new A.an(A.hw(D.ccA,new C.cwo(o),A.hl(n,n,B.t,n,n,n,n,n,n,B.y,n,n,n,n,B.af,B.b9,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.J(t,B.u,B.h,B.k,0,n))
return i}}
C.wo.prototype={
t(d){var x=null,w=this.d,v=w?B.dt:B.ey,u=A.a5(999)
return A.y(x,A.h(this.c,x,x,x,x,A.aM(x,x,w?B.dM:B.cl,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.r,x,x,new A.S(v,x,x,u,x,x,B.z),x,x,x,B.dP,x,x,x)}}
C.wd.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.l4:A.h(x.c,w,w,w,w,B.eL,w,w)
if(x.e)v=new A.an(A.hw(u,x.d,A.hl(w,w,B.t,w,w,w,w,w,w,B.y,w,w,w,w,B.af,B.b9,w,w,w,w)),w)
else{v=v?new C.bMy():x.d
v=new A.an(A.bD(u,v,A.cc(B.a2,B.y.cc(0.35),B.t,B.t,w,w,B.af,w,w,w)),w)}return A.aB(v,52,1/0)}}
C.Dm.prototype={
R(){return new C.aco(new A.aL(B.ar,$.ab()))}}
C.aco.prototype={
m(){this.UL()
var x=this.e
x.a0$=$.ab()
x.X$=0
this.a8()},
UL(){var x,w=this,v=w.y
if(v!=null){x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.y3(v)}w.y=null
v=w.z
if(v!=null)v.aK(0)
v=w.Q
if(v!=null)v.aK(0)},
bdA(d){this.p(new C.bOD(this,d))},
Rj(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$Rj=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bOw(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cJj(s,t.length===0?null:t),$async$Rj)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bOx(u))
q=r.b
if(q==null){s=r.a
v=u.biS(s==null?"error":s)
x=1
break}u.p(new C.bOy(u,q))
u.bmp(q)
case 1:return A.l(v,w)}})
return A.m($async$Rj,w)},
bmp(d){var x=this
x.UL()
x.y=C.dNn(d.a,x.gb9w())
x.z=A.rp(B.hE,new C.bOK(x,d))
x.Q=A.rp(B.uP,new C.bOL(x,d))},
a4N(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bOC(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aK(0)
x=w.Q
if(x!=null)x.aK(0)}},
biS(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.he(!0,new C.bOI(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.O(y.q).f.a3(A.c6(w,w,w,w,w,B.x,w,A.h(x,w,w,w,w,w,w,w),w,B.T,w,w,w,w,w,w,w,w,w,w))},
D4(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$D4=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.he(!0,new C.bOu(),t,y.x),$async$D4)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cIv(s.a),$async$D4)
case 6:if(u.c==null){x=1
break}case 4:u.UL()
u.p(new C.bOv(u))
case 1:return A.l(v,w)}})
return A.m($async$D4,w)},
aol(){this.UL()
this.p(new C.bOB(this))},
akz(){var x,w=this
if(w.r!=null)if(w.w==="open")w.D4()
else w.aol()
else{x=w.c
x.toString
A.ao(x,!1).jh()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.kz(B.lX,!1,x.gaZ6(),"Voltar"),s=A.h(u?"Cobrar":"QR para pagar",w,w,w,w,B.hw,w,w)
return A.cYI(u,A.cO(w,B.bv,A.bF(!0,new A.P(K.NB,A.w(A.a([new A.dt(B.bl,w,w,t,w),B.V,s,B.bS,A.a_(u?x.b6u():x.be2(v),1)],y.p),B.E,B.h,B.k),w),w,B.Y,!0),!0,w),new C.bOM(x),y.K)},
b6u(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bOz(o),j=$.cVy(),i=y.p
j=A.y(n,A.w(A.a([A.h(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.L,B.a4,n),B.ad,A.bq(n,n,n,A.h(E.cJE(m),n,n,n,n,D.c1s,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a6,n)],i),B.u,B.h,B.k),B.r,n,n,j,n,n,n,D.as8,n,n,n)
m=A.a5(999)
x=A.aY(B.bg,0.5)
m=A.a([j,B.ad,A.y(n,A.J(A.a([D.c8Q,B.ae,A.a_(A.cz(n,B.ab,!1,n,!0,B.x,n,A.cA(),o.e,n,n,n,n,n,2,D.aFs,B.a1,!0,n,!0,n,!1,n,B.aE,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ap,n,n,n,n,n,n,n,n,n,n,n,B.mI,!0,B.az,n,B.hs,n,n,n,n),1)],i),B.u,B.h,B.k,0,n),B.r,n,n,new A.S(B.t,n,x,m,n,n,B.z),n,44,n,B.cc,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bBS[w]
x=B.e.gJ(v)==="1"?16:10
u=A.a([],i)
for(t=A.dc(v,0,j),s=J.ak(t.a),r=t.b,t=new A.bl(s,r,A.u(t).i("bl<1>"));t.q();){q=t.c
q=q>=0?new A.W(r+q,s.gD(s)):A.ag(A.bI())
p=A.a([],i)
if(q.a>0)p.push(B.ae)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bQ(n,x,n,n),A.J(u,B.u,B.h,B.k,0,n)],i))}m=A.a_(A.d6(m,n,B.Y,n,!1,!1),1)
j=o.f
return A.w(A.a([m,B.V,new C.wd("Mostrar o QR para pagar",l?o.gakA():n,!1,j,n)],i),B.E,B.h,B.k)},
be2(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.c0(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.j.aJ(h,1e6)
w=""+B.j.aJ(x,60)+":"+B.f.aP(B.j.k(B.j.aD(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.W("Pago \xe0s "+C.d_X(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bR_
break
case"cancelled":h=D.bQR
break
default:h=D.bSc
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bOF()
q=j.c
q.toString
q=A.ml(q,!1).a_(0,$.bc(),y.D).b
p=q==null?i:q.x
q=$.cVy()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.h(B.f.B(p),i,i,i,i,B.ju,B.a4,i))
n.push(new A.P(B.nz,A.h(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.L,B.a4,i),i))
n.push(B.V)
if(g)n.push(D.bXF)
else{m=A.a5(16)
l=A.aY(B.bg,0.5)
k=f?1:0.15
n.push(A.y(i,A.fz(A.ax8(B.t,A.ki("/pagar/"+d.b),B.yn,B.yo,B.Y,"QR para pagar "+E.cJE(j.d),186),k),B.r,i,i,new A.S(B.t,i,l,m,i,i,B.z),i,i,i,B.d2,i,i,i))}n.push(B.V)
n.push(A.h(E.cJE(j.d),i,i,i,i,B.hw,i,i))
n.push(B.aL)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.h(m,i,i,i,i,B.L,B.a4,i))
if(f)B.e.n(n,A.a([B.ad,D.cpr],o))
q=A.y(i,A.w(n,B.u,B.h,B.k),B.r,i,i,q,i,i,i,B.d2,i,i,i)
n=A.bq(i,i,i,h.$2("Estado",new C.wo(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a6,i)
h=A.a([A.a_(A.d6(A.a([q,B.aC,n,h.$2("Expira em",A.h(f?w:"\u2014",i,i,i,i,B.bI,i,i))],o),i,B.Y,i,!1,!1),1),B.V],o)
if(f)h.push(new C.wd("Cancelar cobran\xe7a",j.gaZ7(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wd("Nova cobran\xe7a",j.gb8p(),!1,!1,i),B.ad,new C.wd("Fechar",new C.bOE(j),!0,!1,i)],o))
else h.push(new C.wd("Mostrar outro QR",j.gakA(),!1,j.f,i))
return A.w(h,B.E,B.h,B.k)}}
C.Fs.prototype={
R(){return new C.ag7()}}
C.ag7.prototype={
ag(){this.aq()
this.Iw()},
Iw(){var x=0,w=A.n(y.H),v=this,u
var $async$Iw=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.clX(v))
x=2
return A.d(C.cOs(v.a.c),$async$Iw)
case 2:u=e
if(v.c!=null)v.p(new C.clY(v,u))
return A.l(null,w)}})
return A.m($async$Iw,w)},
aSo(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.ou("",d.c,"pay_request",d.d/100,x,x,new C.clV(this),!1,new C.clW(d),B.VP,x,w,C.dLS(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.UL(this.aSo(t),u)
x=s?"Pagar":C.dDX(t.a)
if(s)s=D.aIu
else{s=t.a
w=y.p
v=A.a([A.bV(A.DN(s==="paid"?B.h5:B.qh,3,u,120),u,u),B.V,A.h(C.dDW(s),u,u,u,u,B.jr,B.a4,u),B.bn],w)
if(s==="error")B.e.n(v,A.a([new C.wd("Tentar outra vez",this.gaZ8(),!1,!1,u),B.ad,new C.wd("Fechar",new C.clZ(d),!0,!1,u)],w))
else v.push(new C.wd("OK",new C.cm_(d),!1,!1,u))
s=v}return new C.aPz(x,s,u)}}
C.aPz.prototype={
t(d){var x=null,w=A.aP(d,x,y.w).w,v=A.a_(A.d3(B.bD,x,B.a1,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cy5(d),x,x,x,x,x,x,!1,B.b1),1),u=y.p,t=A.a([A.bV(A.y(x,x,B.r,x,x,new A.S(F.LI,x,x,A.a5(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aC,A.J(A.a([A.a_(A.h(this.c,x,x,x,x,B.b6,x,x),1),A.kz(B.he,!1,new C.cy6(d),"Fechar")],u),B.u,B.h,B.k,0,x),B.Z],u)
B.e.n(t,this.d)
return A.hX(!1,B.aR,!0,x,A.w(A.a([v,A.y(x,A.w(t,B.E,B.h,B.I),B.r,x,x,F.Kx,x,x,x,new A.Z(20,10,20,20+w.r.d),x,x,1/0)],u),B.u,B.k2,B.k),B.r,x,0,x,x,x,x,x,B.fR)}}
var z=a.updateTypes(["D<~>()","~()","G(M,m0<G9>)","~(c)","c(c)"])
C.cLt.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:145}
C.cwl.prototype={
$0(){var x=this.a
return x.f=x.a45(0,this.b)},
$S:0}
C.cwm.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a45(0,this.b),this.c)},
$S:0}
C.cwt.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.bYn
x=y.p
w=A.a([A.J(A.a([A.kz(B.lX,!1,new C.cws(d),"Voltar")],x),B.u,B.h,B.k,0,null)],x)
v=u.a==="ok"
if(v)B.e.n(w,A.a([B.V,D.chc,B.bS],x))
else w.push(B.Z)
x=this.a
if(!v)B.e.n(w,x.bdF(u))
else B.e.n(w,x.aZ9(u))
return A.d6(w,null,B.ND,null,!1,!1)},
$S:z+2}
C.cws.prototype={
$0(){return A.ao(this.a,!1).jh()},
$S:0}
C.cwr.prototype={
$0(){var x=this.a
return x.p(new C.cwq(x))},
$S:0}
C.cwq.prototype={
$0(){var x=this.a
return x.d=x.KI()},
$S:0}
C.cwp.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ad("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cwn.prototype={
$0(){return this.a.Ri(this.b,this.c)},
$S:0}
C.cwo.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ad("/cobrar",null,y.X)},
$S:0}
C.bMy.prototype={
$0(){},
$S:0}
C.bOD.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.j.aJ(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dl(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bOw.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bOx.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bOy.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bOK.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.h3(new A.aa(Date.now(),0,!1)))x.a4N("expired")
else x.p(new C.bOJ())},
$S:55}
C.bOJ.prototype={
$0(){},
$S:0}
C.bOL.prototype={
$1(d){return this.aEm(d)},
aEm(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.alw(A.R(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.i(t,"state"),"paid"))s.a4N("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:497}
C.bOC.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bOI.prototype={
$1(d){var x=null
return new A.f1(D.c93,D.ccd,A.a([new A.an(A.cT(B.mK,x,x,new C.bOG(d),x,x),x),new A.an(A.bD(D.cab,new C.bOH(this.a,d),x),x)],y.p),x)},
$S:19}
C.bOG.prototype={
$0(){return A.ao(this.a,!1).bu()},
$S:0}
C.bOH.prototype={
$0(){A.ao(this.b,!1).bu()
var x=this.a.c
x.toString
A.ae(x).ad("/partner-payments/setup",null,y.X)},
$S:0}
C.bOu.prototype={
$1(d){var x=null
return new A.f1(D.cbU,D.cbo,A.a([new A.an(A.cT(D.ccc,x,x,new C.bOs(d),x,x),x),new A.an(A.bD(D.ca7,new C.bOt(d),x),x)],y.p),x)},
$S:19}
C.bOs.prototype={
$0(){return A.ao(this.a,!1).ap(!1)},
$S:0}
C.bOt.prototype={
$0(){return A.ao(this.a,!1).ap(!0)},
$S:0}
C.bOv.prototype={
$0(){return this.a.r=null},
$S:0}
C.bOB.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kM(0,B.kc)},
$S:0}
C.bOM.prototype={
$2(d,e){if(!d)this.a.akz()},
$S:267}
C.bOz.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a5(16),t=A.a5(16)
return A.a_(A.bq(x,!0,x,A.hX(!1,B.aR,!0,x,A.fy(!1,t,!0,A.aB(A.bV(w?D.aEg:A.h(d,x,x,x,x,B.p9,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bOA(this.a,d),x,x,x,x,x,x,x),B.r,B.t,0,x,x,new A.fL(u,D.Kg),x,x,B.d6),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a6,x),1)},
$S:187}
C.bOA.prototype={
$0(){return this.a.bdA(this.b)},
$S:0}
C.bOF.prototype={
$2(d,e){var x=null
return A.y(x,A.J(A.a([A.a_(A.h(d,x,x,x,x,B.bW,x,x),1),e],y.p),B.u,B.h,B.k,0,x),B.r,x,x,D.Kt,x,x,x,B.cv,x,x,x)},
$S:1385}
C.bOE.prototype={
$0(){var x=this.a.c
x.toString
return A.ao(x,!1).jh()},
$S:0}
C.clX.prototype={
$0(){return this.a.d=null},
$S:0}
C.clY.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.clV.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aED(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aED(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.alw(A.R(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a6(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.ajj)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b0v(A.p(t)))
v=A.cOt(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:127}
C.clW.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.oM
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
$S:1386}
C.clZ.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cm_.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cy5.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cy6.prototype={
$0(){return A.i2(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dLS","dDV",4)
var u
w(u=C.aco.prototype,"gakA","Rj",0)
v(u,"gb9w","a4N",3)
w(u,"gaZ7","D4",0)
w(u,"gb8p","aol",1)
w(u,"gaZ6","akz",1)
w(C.ag7.prototype,"gaZ8","Iw",0)})();(function inheritance(){var x=a.inheritMany
x(A.N,[C.aw4,C.a6n,C.ayV,C.G9])
x(A.bx,[C.cLt,C.bOK,C.bOL,C.bOI,C.bOu,C.bOz,C.clV])
x(A.G,[C.ajO,C.He,C.wo,C.wd,C.aPz])
x(A.I,[C.Ga,C.Dm,C.Fs])
x(A.a2,[C.aOS,C.aco,C.ag7])
x(A.bS,[C.cwl,C.cwm,C.cws,C.cwr,C.cwq,C.cwp,C.cwn,C.cwo,C.bMy,C.bOD,C.bOw,C.bOx,C.bOy,C.bOJ,C.bOC,C.bOG,C.bOH,C.bOs,C.bOt,C.bOv,C.bOB,C.bOA,C.bOE,C.clX,C.clY,C.clW,C.clZ,C.cm_,C.cy5,C.cy6])
x(A.cI,[C.cwt,C.bOM,C.bOF])})()
A.bG(b.typeUniverse,JSON.parse('{"ajO":{"G":[],"e":[],"f":[]},"He":{"G":[],"e":[],"f":[]},"Ga":{"I":[],"e":[],"f":[]},"aOS":{"a2":["Ga"]},"wo":{"G":[],"e":[],"f":[]},"wd":{"G":[],"e":[],"f":[]},"Dm":{"I":[],"e":[],"f":[]},"aco":{"a2":["Dm"]},"Fs":{"I":[],"e":[],"f":[]},"ag7":{"a2":["Fs"]},"aPz":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cH"),E:x("r<ayV>"),s:x("r<c>"),p:x("r<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dQ"),K:x("N"),y:x("a6n"),m:x("ov"),k:x("+(c,bo)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,aw4?)"),A:x("G9"),N:x("c"),v:x("aU<G9>"),q:x("dj"),x:x("B"),z:x("@"),g:x("t<@>?"),X:x("N?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Kg=new A.ba(B.bg,0.5,B.ah,-1)
D.afp=new A.dB(D.Kg,B.aa,B.aa,B.aa)
D.Kt=new A.S(null,null,D.afp,null,null,null,B.z)
D.ajj=new A.Ds("invalid_state")
D.as8=new A.Z(14,18,14,18)
D.aCb=new A.b3(57483,"HeroiconsSolid",null,!1)
D.aEg=new A.b0(D.aCb,22,B.y,null,null,null)
D.aFs=new A.dP(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aM,null,null,B.aM,B.aM,!0,null,null,null,null)
D.bY1=new A.kV(40,40,20,B.t,0,null)
D.bXV=new A.kV(null,32,12,B.t,1,null)
D.azN=new A.bC(1,B.am,D.bXV,null)
D.bwo=x([D.bY1,B.ag,D.azN],y.p)
D.bU5=new A.kT(B.by,B.h,B.k,B.u,null,B.c4,null,0,D.bwo,null)
D.bXW=new A.kV(null,120,22,B.t,1,null)
D.bY0=new A.kV(null,56,22,B.t,2,null)
D.bY3=new A.kV(null,52,26,B.t,2,null)
D.aIu=x([D.bU5,B.bS,D.bXW,B.V,D.bY0,B.Z,D.bY3],y.p)
D.bxd=x(["1","2","3"],y.s)
D.bvW=x(["4","5","6"],y.s)
D.btK=x(["7","8","9"],y.s)
D.b6K=x(["00","0","del"],y.s)
D.bBS=x([D.bxd,D.bvW,D.btK,D.b6K],A.C("r<t<c>>"))
D.a24=new C.a6n("error",null,"",0,null)
D.bQR=new A.W("Cancelado",!1)
D.bR_=new A.W("Expirou",!1)
D.bSc=new A.W("\xc0 espera\u2026",!1)
D.bSD=new A.bW(I.kK,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bT2=new A.bW(B.fJ,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bTh=new A.bW(B.m3,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bTk=new A.bW(B.E9,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.byW=x([],y.E)
D.H4=new C.G9("error",null,null,null,D.byW,"entry",null)
D.aus=new A.pk(B.h5,150,3,null,null)
D.aiY=new A.eJ(B.H,null,null,D.aus,null)
D.bXF=new A.bQ(null,214,D.aiY,null)
D.bYn=new A.vS(!1,3,!1,null)
D.c1s=new A.O(!0,B.y,null,null,null,null,44,B.F,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c5z=new A.O(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c8C=new A.E("Leste o QR agora",null,B.L,null,null,null,null,null,null,null)
D.c8Q=new A.E("O qu\xea",null,B.L,null,null,null,null,null,null,null)
D.c93=new A.E("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.c99=new A.E("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.ke,null,null,null,null,null,null,null)
D.ca7=new A.E("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.cab=new A.E("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.caW=new A.E("Ver perfil",null,B.t_,null,null,null,null,null,null,null)
D.cbo=new A.E("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cbU=new A.E("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.ccc=new A.E("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.ccd=new A.E("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.ccA=new A.E("Cobrar",null,B.le,null,null,null,null,null,null,null)
D.chc=new A.E("Quem \xe9",null,B.hw,null,null,null,null,null,null,null)
D.cpp=new C.wo("Verificado",!0,null)
D.acZ=new C.wo("Por registar",!1,null)
D.cpq=new C.wo("Sem bilhete pago",!1,null)
D.cpr=new C.wo("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dWS","cVy",()=>{var w=A.a5(16)
return A.dpU(A.aY(B.bg,0.5),w,null,B.t,null,null,B.z)})})()};
(a=>{a["MR5y4fkP8gLSfx9q51CSN8GP/YU="]=a.current})($__dart_deferred_initializers__);