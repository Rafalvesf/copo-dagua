((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cBQ(d,e){return C.dAF(d,e)},
dAF(d,e){var x=0,w=A.m(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cBQ=A.i(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.O().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aB("create_pay_request",A.T(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cBQ)
case 7:s=g
r=y.f
if(r.b(s)&&J.n(J.h(s,"result"),"ok")){r=A.p(J.h(s,"id"))
q=A.p(J.h(s,"code"))
p=A.cT(A.p(J.h(s,"expires_at")))
p=p==null?null:p.dB()
if(p==null)p=new A.aa(Date.now(),0,!1).ek(6e8)
v=new A.XD(null,new C.ats(r,q,p))
x=1
break}r=r.b(s)?A.p(J.h(s,"result")):"error"
v=new A.XD(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.XD("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$cBQ,w)},
cB0(d){return C.dA_(d)},
dA_(d){var x=0,w=A.m(y.H),v=1,u=[],t,s,r,q
var $async$cB0=A.i(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.O().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aB("cancel_pay_request",A.T(["p_id",d],y.N,s),s),$async$cB0)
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
return A.l($async$cB0,w)},
dCw(d,e){var x=$.O().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.KX(0,"pay-request-"+d,B.y6).MR(new C.cDY(e),B.Go,new G.EL(H.xT,"id",d),"public","pay_requests").OE(0)},
cGN(d){return C.dDI(d)},
dDI(d){var x=0,w=A.m(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cGN=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.O().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aB("pay_request_info",A.T(["p_code",d],y.N,q),q),$async$cGN)
case 7:s=f
if(!y.f.b(s)){v=D.a1l
x=1
break}r=A.p(J.h(s,"result"))
q=A.w(J.h(s,"id"))
p=J.h(s,"merchant")
p=A.p(p==null?"":p)
o=A.aD(J.h(s,"amount_cents"))
o=o==null?null:B.l.G(o)
if(o==null)o=0
n=A.w(J.h(s,"description"))
v=new C.a4R(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a1l
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$cGN,w)},
ajL(d){return C.dB2(d)},
dB2(d){var x=0,w=A.m(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$ajL=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.O().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.eT("event-pay",d),$async$ajL)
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
if(o instanceof A.p1){q=o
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
return A.l($async$ajL,w)},
ats:function ats(d,e,f){this.a=d
this.b=e
this.c=f},
cDY:function cDY(d){this.a=d},
a4R:function a4R(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cLm(d){return C.dEn(d)},
dEn(b0){var x=0,w=A.m(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cLm=A.i(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aB("scan_qr",A.T(["p_token",b0],y.N,o),o),$async$cLm)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.GI
x=1
break}o=A.p(J.h(s,"result"))
n=A.w(J.h(s,"scan_id"))
m=A.w(J.h(s,"name"))
l=A.w(J.h(s,"avatar_url"))
r=A.a([],y.E)
k=y.g
j=k.a(J.h(s,"items"))
j=J.an(j==null?B.ah:j)
while(j.t()){q=j.gD(j)
if(p.b(q)){i=q
h=J.a4(i)
g=h.h(i,"ticket")
f=A.p(h.h(i,"kind"))
e=A.p(h.h(i,"wedding_id"))
d=A.w(h.h(i,"booking_id"))
a0=h.h(i,"event")
a0=A.p(a0==null?"Evento":a0)
a1=h.h(i,"date")
a1=A.cT(A.p(a1==null?"":a1))
a2=A.w(h.h(i,"booking_number"))
a3=A.aD(h.h(i,"people"))
a3=a3==null?null:B.l.G(a3)
a4=J.n(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.w(J.h(g,"status")):null
if(a5){a5=A.aD(J.h(g,"quantity"))
a5=a5==null?null:B.l.G(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cT(A.p(a7==null?"":a7))
a7=a7==null?null:a7.dB()
J.n(h.h(i,"can_charge"),!0)
J.bl(r,new C.aw9(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.w(J.h(s,"mode"))
if(p==null){p=k.a(J.h(s,"items"))
p=p==null?null:J.e9(p)
p=p===!0?"entry":"profile"}k=A.w(J.h(s,"profile_id"))
v=new C.Fd(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.ad(a9) instanceof A.cK){v=D.GI
x=1
break}else{v=D.GI
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$cLm,w)},
aST(d,e){return C.dEm(d,e)},
dEm(d,e){var x=0,w=A.m(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aST=A.i(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.O().b
p===$&&A.b()
x=10
return A.d(p.aB("scan_booking_arrival",A.T(["p_scan",d,"p_booking",e.c],r,q),q),$async$aST)
case 10:o=g
x=8
break
case 9:p=$.O().b
p===$&&A.b()
x=11
return A.d(p.aB("scan_check_in",A.T(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aST)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.XB(null,"error")
x=1
break}r=A.p(J.h(s,"result"))
q=J.h(s,"arrived_at")
if(q==null)q=J.h(s,"checked_in_at")
q=A.cT(A.p(q==null?"":q))
q=q==null?null:q.dB()
v=new A.XB(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.XB(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$aST,w)},
aw9:function aw9(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Fd:function Fd(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cSM(d){return B.f.aJ(B.j.j(A.hR(d)),2,"0")+":"+B.f.aJ(B.j.j(A.hB(d)),2,"0")},
d1q(d){return new C.Fe(d,null)},
dgt(){return new C.Cv(null)},
dmN(d){return new C.Ex(d,null)},
dtg(d){var x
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
default:x=A.aSD(d)
break}return x},
dti(d){var x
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
dth(d){var x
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
ai_:function ai_(d,e){this.c=d
this.a=e},
Gh:function Gh(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Fe:function Fe(d,e){this.c=d
this.a=e},
aLG:function aLG(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cpa:function cpa(d,e){this.a=d
this.b=e},
cpb:function cpb(d,e,f){this.a=d
this.b=e
this.c=f},
cpi:function cpi(d){this.a=d},
cph:function cph(d){this.a=d},
cpg:function cpg(d){this.a=d},
cpf:function cpf(d){this.a=d},
cpe:function cpe(d,e){this.a=d
this.b=e},
cpc:function cpc(d,e,f){this.a=d
this.b=e
this.c=f},
cpd:function cpd(d){this.a=d},
vO:function vO(d,e,f){this.c=d
this.d=e
this.a=f},
vE:function vE(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bG8:function bG8(){},
Cv:function Cv(d){this.a=d},
aaE:function aaE(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bIc:function bIc(d,e){this.a=d
this.b=e},
bI5:function bI5(d){this.a=d},
bI6:function bI6(d){this.a=d},
bI7:function bI7(d,e){this.a=d
this.b=e},
bIj:function bIj(d,e){this.a=d
this.b=e},
bIi:function bIi(){},
bIk:function bIk(d,e){this.a=d
this.b=e},
bIb:function bIb(d,e){this.a=d
this.b=e},
bIh:function bIh(d){this.a=d},
bIf:function bIf(d){this.a=d},
bIg:function bIg(d,e){this.a=d
this.b=e},
bI3:function bI3(){},
bI1:function bI1(d){this.a=d},
bI2:function bI2(d){this.a=d},
bI4:function bI4(d){this.a=d},
bIa:function bIa(d){this.a=d},
bIl:function bIl(d){this.a=d},
bI8:function bI8(d){this.a=d},
bI9:function bI9(d,e){this.a=d
this.b=e},
bIe:function bIe(){},
bId:function bId(d){this.a=d},
Ex:function Ex(d,e){this.c=d
this.a=e},
aep:function aep(){this.c=this.a=this.d=null},
ceO:function ceO(d){this.a=d},
ceP:function ceP(d,e){this.a=d
this.b=e},
ceM:function ceM(d){this.a=d},
ceN:function ceN(d){this.a=d},
ceQ:function ceQ(d){this.a=d},
ceR:function ceR(d){this.a=d},
aMk:function aMk(d,e,f){this.c=d
this.d=e
this.a=f},
cqV:function cqV(d){this.a=d},
cqW:function cqW(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[87]
G=c[125]
H=c[239]
C=a.updateHolder(c[14],C)
D=c[285]
I=c[230]
K=c[286]
L=c[56]
F=c[287]
C.ats.prototype={}
C.a4R.prototype={}
C.aw9.prototype={}
C.Fd.prototype={}
C.ai_.prototype={
q(d){var x=null
return A.x(x,this.c,B.r,x,x,$.cNK(),x,x,x,B.cH,x,x,x)}}
C.Gh.prototype={
q(d){var x=null,w=A.a([A.a1(A.f(this.c,x,x,x,x,B.c_,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.f(v,x,x,x,x,B.bz,x,x))
v=this.e
if(v!=null)w.push(v)
return A.x(x,A.I(w,B.u,B.h,B.k,0,x),B.r,x,x,D.K1,x,x,x,B.ef,x,x,x)}}
C.Fe.prototype={
R(){return new C.aLG(A.M(y.N,y.R))}}
C.aLG.prototype={
JO(){var x=0,w=A.m(y.A),v,u=this,t,s,r
var $async$JO=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cLm(u.a.c),$async$JO)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ab(t).Fr("/u/"+A.p(s),null,y.X)
v=new A.aR($.b_,y.v)
x=1
break}v=r
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$JO,w)},
a2C(d,e){var x=e.c
return x==null?"e"+e.b:x},
Qj(d,e){return this.aS3(d,e)},
aS3(d,e){var x=0,w=A.m(y.H),v,u=this,t,s
var $async$Qj=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:u.n(new C.cpa(u,e))
t=d.b
t.toString
x=3
return A.d(C.aST(t,e),$async$Qj)
case 3:s=g
if(u.c==null){x=1
break}u.n(new C.cpb(u,e,s))
case 1:return A.k(v,w)}})
return A.l($async$Qj,w)},
q(d){var x=this,w=x.d
if(w===$)w=x.d=x.JO()
return A.cG(null,B.bw,A.bE(!0,A.b4y(new C.cpi(x),w,y.A),null,B.Z,!0),!0,null)},
bac(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bRQ
break
case"own_code":x=D.bS4
break
case"not_found":x=D.bRq
break
default:x=D.bS7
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
q=A.a([B.kP,A.aT(r,o?B.X:B.fS,p,p,96),B.a0,A.f(v,p,p,p,p,B.hn,B.a3,p),B.M,A.f(u,p,p,p,p,D.c4a,B.a3,p)],x)
if(o)B.e.p(q,A.a([B.dH,new A.aj(A.bB(B.rX,new C.cpg(this),p),p)],x))
return q},
b9o(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.I(A.a([new A.cg(r,44,d.d,!1,!0,s),B.aj,A.a1(A.v(A.a([A.f(r,s,s,s,s,B.ji,s,s),D.c7c],x),B.G,B.h,B.k),1),B.ab,D.cnW],x),B.u,B.h,B.k,0,s)],x)
if(d.r!=null)B.e.p(w,A.a([B.S,new A.da(B.bk,s,s,A.aE(new A.aj(A.hi(D.c9u,new C.cpe(this,d),A.fQ(s,s,B.t,s,s,s,s,s,s,B.x,s,s,B.c5,s,B.aa,B.bh,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ai_(A.v(w,B.E,B.h,B.k),s)],x)
v=d.e
u=v.length
if(u===0)B.e.p(w,A.a([B.bQ,D.c7J],x))
else for(t=0;t<v.length;v.length===u||(0,A.J)(v),++t)B.e.p(w,this.b3a(0,d,v[t]))
return w},
b3a(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a2C(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
s=i}i=A.f(k?"A TUA MARCA\xc7\xc3O":"ENTRADA NO TEU EVENTO",n,n,n,n,B.aG,n,n)
x=y.p
r=A.a([A.f(f.d,n,n,n,n,B.ji,n,n)],x)
q=f.e
if(q!=null)r.push(new A.P(B.nh,A.f(B.cp[A.e4(q)-1]+" "+A.av(q)+" "+B.bd[A.am(q)-1],n,n,n,n,B.L,n,n),n))
r.push(B.ac)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.Gh("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.Gh("Pessoas",A.p(p),n,n))
q.push(new C.Gh("Chegada",n,v?new C.vO("Registada \xe0s "+C.cSM(w),!0,n):D.ac6,n))
B.e.p(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.vO(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.cnY
p=v?new C.vO("Registada \xe0s "+C.cSM(w),!0,n):D.ac6
B.e.p(r,A.a([new C.Gh("Bilhete",n,q,n),new C.Gh("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.P(B.jE,A.f(t,n,n,n,n,B.k8,n,n),n))
i=A.a([B.bQ,i,B.ar,new C.ai_(A.v(r,B.E,B.h,B.k),n)],x)
if(s||k)i.push(B.S)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cpc(o,e,f):n
if(r===m)r=B.yw
else r=A.f(k?"Registar chegada":"Registar entrada",n,n,n,n,B.kY,n,n)
t.push(A.a1(A.aE(new A.aj(A.bB(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.af)
x.push(A.a1(A.aE(new A.aj(A.hi(D.cbb,new C.cpd(o),A.fQ(n,n,B.t,n,n,n,n,n,n,B.x,n,n,n,n,B.aa,B.bh,n,n,n,n)),n),44,n),1))
B.e.p(t,x)}i.push(A.I(t,B.u,B.h,B.k,0,n))
return i}}
C.vO.prototype={
q(d){var x=null,w=this.d,v=w?B.cZ:B.e0,u=A.a2(999)
return A.x(x,A.f(this.c,x,x,x,x,A.aF(x,x,w?B.d_:B.co,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.r,x,x,new A.Q(v,x,x,u,x,x,B.z),x,x,x,B.dC,x,x,x)}}
C.vE.prototype={
q(d){var x=this,w=null,v=x.f,u=v?B.mh:A.f(x.c,w,w,w,w,B.eE,w,w)
if(x.e)v=new A.aj(A.hi(u,x.d,A.fQ(w,w,B.t,w,w,w,w,w,w,B.x,w,w,w,w,B.aa,B.bh,w,w,w,w)),w)
else{v=v?new C.bG8():x.d
v=new A.aj(A.bB(u,v,A.c7(B.x,B.x.c_(0.35),B.t,B.t,w,w,B.aa,w,w,w)),w)}return A.aE(v,52,1/0)}}
C.Cv.prototype={
R(){return new C.aaE(new A.aG(B.ao,$.a8()))}}
C.aaE.prototype={
m(){this.TH()
var x=this.e
x.U$=$.a8()
x.Y$=0
this.a6()},
TH(){var x,w=this,v=w.y
if(v!=null){x=$.O().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.xq(v)}w.y=null
v=w.z
if(v!=null)v.aM(0)
v=w.Q
if(v!=null)v.aM(0)},
ba6(d){this.n(new C.bIc(this,d))},
Qk(){var x=0,w=A.m(y.H),v,u=this,t,s,r,q
var $async$Qk=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.n(new C.bI5(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cBQ(s,t.length===0?null:t),$async$Qk)
case 3:r=e
if(u.c==null){x=1
break}u.n(new C.bI6(u))
q=r.b
if(q==null){s=r.a
v=u.bfh(s==null?"error":s)
x=1
break}u.n(new C.bI7(u,q))
u.biE(q)
case 1:return A.k(v,w)}})
return A.l($async$Qk,w)},
biE(d){var x=this
x.TH()
x.y=C.dCw(d.a,x.gb64())
x.z=A.qY(B.hw,new C.bIj(x,d))
x.Q=A.qY(B.uy,new C.bIk(x,d))},
a3h(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.n(new C.bIb(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aM(0)
x=w.Q
if(x!=null)x.aM(0)}},
bfh(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.h3(!0,new C.bIh(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.P(y.q).f.a4(A.c5(w,w,w,w,w,B.y,w,A.f(x,w,w,w,w,w,w,w),w,B.T,w,w,w,w,w,w,w,w,w,w))},
Cn(){var x=0,w=A.m(y.H),v,u=this,t,s
var $async$Cn=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.h3(!0,new C.bI3(),t,y.x),$async$Cn)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cB0(s.a),$async$Cn)
case 6:if(u.c==null){x=1
break}case 4:u.TH()
u.n(new C.bI4(u))
case 1:return A.k(v,w)}})
return A.l($async$Cn,w)},
ami(){this.TH()
this.n(new C.bIa(this))},
aiE(){var x,w=this
if(w.r!=null)if(w.w==="open")w.Cn()
else w.ami()
else{x=w.c
x.toString
A.al(x,!1).iY()}},
q(d){var x=this,w=null,v=x.r,u=v==null,t=A.kM(B.ku,!1,x.gaWb(),"Voltar"),s=A.f(u?"Cobrar":"QR para pagar",w,w,w,w,B.hn,w,w)
return A.cQK(u,A.cG(w,B.bw,A.bE(!0,new A.P(K.N1,A.v(A.a([new A.da(B.bk,w,w,t,w),B.S,s,B.bQ,A.a1(u?x.b3j():x.baz(v),1)],y.p),B.E,B.h,B.k),w),w,B.Z,!0),!0,w),new C.bIl(x),y.K)},
b3j(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bI8(o),j=$.cNK(),i=y.p
j=A.x(n,A.v(A.a([A.f(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.L,B.a3,n),B.ac,A.bd(n,n,n,A.f(E.cC9(m),n,n,n,n,D.c03,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a4,n)],i),B.u,B.h,B.k),B.r,n,n,j,n,n,n,D.ars,n,n,n)
m=A.a2(999)
x=A.aQ(B.bb,0.5)
m=A.a([j,B.ac,A.x(n,A.I(A.a([D.c7p,B.af,A.a1(A.cn(n,B.a8,!1,n,!0,B.y,n,A.cs(),o.e,n,n,n,n,n,2,D.aEE,B.a1,!0,n,!0,n,!1,n,B.aC,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ak,n,n,n,n,n,n,n,n,n,n,n,B.mp,!0,B.ax,n,B.fL,n,n,n,n),1)],i),B.u,B.h,B.k,0,n),B.r,n,n,new A.Q(B.t,n,x,m,n,n,B.z),n,44,n,B.c5,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bB2[w]
x=B.e.gM(v)==="1"?16:10
u=A.a([],i)
for(t=A.dY(v,0,j),s=J.an(t.a),r=t.b,t=new A.bI(s,r,A.t(t).i("bI<1>"));t.t();){q=t.c
q=q>=0?new A.Y(r+q,s.gD(s)):A.ak(A.bT())
p=A.a([],i)
if(q.a>0)p.push(B.af)
p.push(k.$1(q.b))
B.e.p(u,p)}B.e.p(m,A.a([new A.bP(n,x,n,n),A.I(u,B.u,B.h,B.k,0,n)],i))}m=A.a1(A.cV(m,n,B.Z,n,n,!1,!1),1)
j=o.f
return A.v(A.a([m,B.S,new C.vE("Mostrar o QR para pagar",l?o.gaiF():n,!1,j,n)],i),B.E,B.h,B.k)},
baz(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.cb(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.j.aL(h,1e6)
w=""+B.j.aL(x,60)+":"+B.f.aJ(B.j.j(B.j.az(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.Y("Pago \xe0s "+C.cSM(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bPV
break
case"cancelled":h=D.bPN
break
default:h=D.bR0
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bIe()
q=j.c
q.toString
q=A.mI(q,!1).a0(0,$.b6(),y.D).b
p=q==null?i:q.x
q=$.cNK()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.f(B.f.B(p),i,i,i,i,B.ji,B.a3,i))
n.push(new A.P(B.nh,A.f(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.L,B.a3,i),i))
n.push(B.S)
if(g)n.push(D.bWk)
else{m=A.a2(16)
l=A.aQ(B.bb,0.5)
k=f?1:0.15
n.push(A.x(i,A.ft(A.bm6(B.t,A.ku("/pagar/"+d.b),B.Gq,B.Gr,B.Z,"QR para pagar "+E.cC9(j.d),186),k),B.r,i,i,new A.Q(B.t,i,l,m,i,i,B.z),i,i,i,B.cH,i,i,i))}n.push(B.S)
n.push(A.f(E.cC9(j.d),i,i,i,i,B.hn,i,i))
n.push(B.aR)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.f(m,i,i,i,i,B.L,B.a3,i))
if(f)B.e.p(n,A.a([B.ac,D.cnZ],o))
q=A.x(i,A.v(n,B.u,B.h,B.k),B.r,i,i,q,i,i,i,B.cH,i,i,i)
n=A.bd(i,i,i,h.$2("Estado",new C.vO(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a4,i)
h=A.a([A.a1(A.cV(A.a([q,B.aD,n,h.$2("Expira em",A.f(f?w:"\u2014",i,i,i,i,B.bz,i,i))],o),i,B.Z,i,i,!1,!1),1),B.S],o)
if(f)h.push(new C.vE("Cancelar cobran\xe7a",j.gaWc(),!0,!1,i))
else if(g)B.e.p(h,A.a([new C.vE("Nova cobran\xe7a",j.gb52(),!1,!1,i),B.ac,new C.vE("Fechar",new C.bId(j),!0,!1,i)],o))
else h.push(new C.vE("Mostrar outro QR",j.gaiF(),!1,j.f,i))
return A.v(h,B.E,B.h,B.k)}}
C.Ex.prototype={
R(){return new C.aep()}}
C.aep.prototype={
ab(){this.ap()
this.HE()},
HE(){var x=0,w=A.m(y.H),v=this,u
var $async$HE=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.n(new C.ceO(v))
x=2
return A.d(C.cGN(v.a.c),$async$HE)
case 2:u=e
if(v.c!=null)v.n(new C.ceP(v,u))
return A.k(null,w)}})
return A.l($async$HE,w)},
aPz(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.np("",d.c,"pay_request",d.d/100,x,x,new C.ceM(this),!1,new C.ceN(d),B.V9,x,w,C.dB5(),x,x)},
q(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.Te(this.aPz(t),u)
x=s?"Pagar":C.dti(t.a)
if(s)s=D.aHF
else{s=t.a
w=y.p
v=A.a([A.bW(A.IA(s==="paid"?B.fY:B.pX,3,u,120),u,u),B.S,A.f(C.dth(s),u,u,u,u,B.jf,B.a3,u),B.br],w)
if(s==="error")B.e.p(v,A.a([new C.vE("Tentar outra vez",this.gaWd(),!1,!1,u),B.ac,new C.vE("Fechar",new C.ceQ(d),!0,!1,u)],w))
else v.push(new C.vE("OK",new C.ceR(d),!1,!1,u))
s=v}return new C.aMk(x,s,u)}}
C.aMk.prototype={
q(d){var x=null,w=A.aO(d,x,y.w).w,v=A.a1(A.d1(B.by,x,B.a1,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cqV(d),x,x,x,x,x,x,!1,B.aY),1),u=y.p,t=A.a([A.bW(A.x(x,x,B.r,x,x,new A.Q(F.Le,x,x,A.a2(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aD,A.I(A.a([A.a1(A.f(this.c,x,x,x,x,B.b4,x,x),1),A.kM(B.h8,!1,new C.cqW(d),"Fechar")],u),B.u,B.h,B.k,0,x),B.a0],u)
B.e.p(t,this.d)
return A.h6(!1,B.aK,!0,x,A.v(A.a([v,A.x(x,A.v(t,B.E,B.h,B.J),B.r,x,x,F.K3,x,x,x,new A.a_(20,10,20,20+w.r.d),x,x,1/0)],u),B.u,B.jU,B.k),B.r,x,0,x,x,x,x,x,B.fg)}}
var z=a.updateTypes(["F<~>()","~()","D(K,lJ<Fd>)","~(c)","c(c)"])
C.cDY.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:148}
C.cpa.prototype={
$0(){var x=this.a
return x.f=x.a2C(0,this.b)},
$S:0}
C.cpb.prototype={
$0(){var x=this.a
x.f=null
x.e.k(0,x.a2C(0,this.b),this.c)},
$S:0}
C.cpi.prototype={
$2(d,e){var x,w,v,u=null,t=e.b
if(t==null)return D.bX3
x=y.p
w=A.a([A.I(A.a([A.kM(B.ku,!1,new C.cph(d),"Voltar")],x),B.u,B.h,B.k,0,u)],x)
v=t.a==="ok"
if(v)B.e.p(w,A.a([B.S,D.cfL,B.bQ],x))
else w.push(B.a0)
x=this.a
if(!v)B.e.p(w,x.bac(t))
else B.e.p(w,x.b9o(t))
return A.cV(w,u,B.Cy,u,u,!1,!1)},
$S:z+2}
C.cph.prototype={
$0(){return A.al(this.a,!1).iY()},
$S:0}
C.cpg.prototype={
$0(){var x=this.a
return x.n(new C.cpf(x))},
$S:0}
C.cpf.prototype={
$0(){var x=this.a
return x.d=x.JO()},
$S:0}
C.cpe.prototype={
$0(){var x=this.a.c
x.toString
return A.ab(x).ac("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cpc.prototype={
$0(){return this.a.Qj(this.b,this.c)},
$S:0}
C.cpd.prototype={
$0(){var x=this.a.c
x.toString
return A.ab(x).ac("/cobrar",null,y.X)},
$S:0}
C.bG8.prototype={
$0(){},
$S:0}
C.bIc.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.j.aL(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.e_(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bI5.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bI6.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bI7.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bIj.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.ic(new A.aa(Date.now(),0,!1)))x.a3h("expired")
else x.n(new C.bIi())},
$S:58}
C.bIi.prototype={
$0(){},
$S:0}
C.bIk.prototype={
$1(d){return this.aBW(d)},
aBW(d){var x=0,w=A.m(y.H),v,u=this,t,s
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.ajL(A.T(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.n(J.h(t,"state"),"paid"))s.a3h("paid")
case 1:return A.k(v,w)}})
return A.l($async$$1,w)},
$S:468}
C.bIb.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bIh.prototype={
$1(d){var x=null
return new A.eW(D.c7D,D.caP,A.a([new A.aj(A.cM(B.mr,x,x,new C.bIf(d),x,x),x),new A.aj(A.bB(D.c8K,new C.bIg(this.a,d),x),x)],y.p),x)},
$S:18}
C.bIf.prototype={
$0(){return A.al(this.a,!1).bv()},
$S:0}
C.bIg.prototype={
$0(){A.al(this.b,!1).bv()
var x=this.a.c
x.toString
A.ab(x).ac("/partner-payments/setup",null,y.X)},
$S:0}
C.bI3.prototype={
$1(d){var x=null
return new A.eW(D.cau,D.c9Z,A.a([new A.aj(A.cM(D.caO,x,x,new C.bI1(d),x,x),x),new A.aj(A.bB(D.c8G,new C.bI2(d),x),x)],y.p),x)},
$S:18}
C.bI1.prototype={
$0(){return A.al(this.a,!1).an(!1)},
$S:0}
C.bI2.prototype={
$0(){return A.al(this.a,!1).an(!0)},
$S:0}
C.bI4.prototype={
$0(){return this.a.r=null},
$S:0}
C.bIa.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kA(0,B.k3)},
$S:0}
C.bIl.prototype={
$2(d,e){if(!d)this.a.aiE()},
$S:253}
C.bI8.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a2(16),t=A.a2(16)
return A.a1(A.bd(x,!0,x,A.h6(!1,B.aK,!0,x,A.eV(!1,t,!0,A.aE(A.bW(w?D.aDs:A.f(d,x,x,x,x,B.oS,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bI9(this.a,d),x,x,x,x,x,x,x),B.r,B.t,0,x,x,new A.eQ(u,D.JP),x,x,B.cR),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a4,x),1)},
$S:266}
C.bI9.prototype={
$0(){return this.a.ba6(this.b)},
$S:0}
C.bIe.prototype={
$2(d,e){var x=null
return A.x(x,A.I(A.a([A.a1(A.f(d,x,x,x,x,B.c_,x,x),1),e],y.p),B.u,B.h,B.k,0,x),B.r,x,x,D.K1,x,x,x,B.ch,x,x,x)},
$S:1295}
C.bId.prototype={
$0(){var x=this.a.c
x.toString
return A.al(x,!1).iY()},
$S:0}
C.ceO.prototype={
$0(){return this.a.d=null},
$S:0}
C.ceP.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.ceM.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aCd(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aCd(d,e,f){var x=0,w=A.m(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.i(function(g,h){if(g===1)return A.j(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.ajL(A.T(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a4(s)
if(J.n(r.h(s,"state"),"paid"))throw A.o(D.aiI)
t=r.h(s,"error")
if(t!=null)throw A.o(A.aXY(A.p(t)))
v=A.cGO(s)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$3$paymentMethodId$phone,w)},
$S:151}
C.ceN.prototype={
$0(){var x=0,w=A.m(y.k),v,u=this,t,s,r,q
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.ou
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.ajL(A.T(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.Y(r.n(q.h(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$0,w)},
$S:1296}
C.ceQ.prototype={
$0(){return A.i4(this.a,!0)},
$S:0}
C.ceR.prototype={
$0(){return A.i4(this.a,!0)},
$S:0}
C.cqV.prototype={
$0(){return A.i4(this.a,!0)},
$S:0}
C.cqW.prototype={
$0(){return A.i4(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dB5","dtg",4)
var u
w(u=C.aaE.prototype,"gaiF","Qk",0)
v(u,"gb64","a3h",3)
w(u,"gaWc","Cn",0)
w(u,"gb52","ami",1)
w(u,"gaWb","aiE",1)
w(C.aep.prototype,"gaWd","HE",0)})();(function inheritance(){var x=a.inheritMany
x(A.L,[C.ats,C.a4R,C.aw9,C.Fd])
x(A.br,[C.cDY,C.bIj,C.bIk,C.bIh,C.bI3,C.bI8,C.ceM])
x(A.D,[C.ai_,C.Gh,C.vO,C.vE,C.aMk])
x(A.E,[C.Fe,C.Cv,C.Ex])
x(A.X,[C.aLG,C.aaE,C.aep])
x(A.bR,[C.cpa,C.cpb,C.cph,C.cpg,C.cpf,C.cpe,C.cpc,C.cpd,C.bG8,C.bIc,C.bI5,C.bI6,C.bI7,C.bIi,C.bIb,C.bIf,C.bIg,C.bI1,C.bI2,C.bI4,C.bIa,C.bI9,C.bId,C.ceO,C.ceP,C.ceN,C.ceQ,C.ceR,C.cqV,C.cqW])
x(A.cF,[C.cpi,C.bIl,C.bIe])})()
A.bz(b.typeUniverse,JSON.parse('{"ai_":{"D":[],"e":[]},"Gh":{"D":[],"e":[]},"Fe":{"E":[],"e":[]},"aLG":{"X":["Fe"]},"vO":{"D":[],"e":[]},"vE":{"D":[],"e":[]},"Cv":{"E":[],"e":[]},"aaE":{"X":["Cv"]},"Ex":{"E":[],"e":[]},"aep":{"X":["Ex"]},"aMk":{"D":[],"e":[]}}'))
var y=(function rtii(){var x=A.z
return{D:x("cD"),E:x("q<aw9>"),s:x("q<c>"),p:x("q<e>"),P:x("a5<c,@>"),f:x("a5<@,@>"),w:x("dJ"),K:x("L"),y:x("a4R"),m:x("o0"),k:x("+(c,bs)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,ats?)"),A:x("Fd"),N:x("c"),v:x("aR<Fd>"),q:x("dj"),x:x("B"),z:x("@"),g:x("r<@>?"),X:x("L?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.JP=new A.b5(B.bb,0.5,B.ae,-1)
D.aej=new A.dr(D.JP,B.ad,B.ad,B.ad)
D.K1=new A.Q(null,null,D.aej,null,null,null,B.z)
D.aiI=new A.CB("invalid_state")
D.ars=new A.a_(14,18,14,18)
D.aBs=new A.aW(57483,"HeroiconsSolid",null,!1)
D.aDs=new A.aY(D.aBs,22,B.x,null,null,null)
D.aEE=new A.dv(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aO,null,null,B.aO,B.aO,!0,null,null,null,null)
D.bWI=new A.km(40,40,20,B.t,0,null)
D.bWA=new A.km(null,32,12,B.t,1,null)
D.az6=new A.bH(1,B.at,D.bWA,null)
D.bvH=x([D.bWI,B.aj,D.az6],y.p)
D.bSR=new A.ns(B.bN,B.h,B.k,B.u,null,B.cb,null,0,D.bvH,null)
D.bWC=new A.km(null,120,22,B.t,1,null)
D.bWH=new A.km(null,56,22,B.t,2,null)
D.bWK=new A.km(null,52,26,B.t,2,null)
D.aHF=x([D.bSR,B.bQ,D.bWC,B.S,D.bWH,B.a0,D.bWK],y.p)
D.bwu=x(["1","2","3"],y.s)
D.bvd=x(["4","5","6"],y.s)
D.bt3=x(["7","8","9"],y.s)
D.b5V=x(["00","0","del"],y.s)
D.bB2=x([D.bwu,D.bvd,D.bt3,D.b5V],A.z("q<r<c>>"))
D.a1l=new C.a4R("error",null,"",0,null)
D.bPN=new A.Y("Cancelado",!1)
D.bPV=new A.Y("Expirou",!1)
D.bR0=new A.Y("\xc0 espera\u2026",!1)
D.bRq=new A.bQ(I.kx,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bRQ=new A.bQ(B.fd,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bS4=new A.bQ(B.lI,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bS7=new A.bQ(B.DL,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.by8=x([],y.E)
D.GI=new C.Fd("error",null,null,null,D.by8,"entry",null)
D.atM=new A.nR(B.fY,150,3,null,null)
D.ail=new A.eC(B.H,null,null,D.atM,null)
D.bWk=new A.bP(null,214,D.ail,null)
D.bX3=new A.vl(!1,3,!1,null)
D.c03=new A.N(!0,B.x,null,null,null,null,44,B.F,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c4a=new A.N(!0,B.x,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c7c=new A.C("Leste o QR agora",null,B.L,null,null,null,null,null,null,null)
D.c7p=new A.C("O qu\xea",null,B.L,null,null,null,null,null,null,null)
D.c7D=new A.C("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.c7J=new A.C("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.k6,null,null,null,null,null,null,null)
D.c8G=new A.C("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.c8K=new A.C("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.c9u=new A.C("Ver perfil",null,B.rO,null,null,null,null,null,null,null)
D.c9Z=new A.C("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cau=new A.C("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.caO=new A.C("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.caP=new A.C("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cbb=new A.C("Cobrar",null,B.kY,null,null,null,null,null,null,null)
D.cfL=new A.C("Quem \xe9",null,B.hn,null,null,null,null,null,null,null)
D.cnW=new C.vO("Verificado",!0,null)
D.ac6=new C.vO("Por registar",!1,null)
D.cnY=new C.vO("Sem bilhete pago",!1,null)
D.cnZ=new C.vO("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dLu","cNK",()=>{var w=A.a2(16)
return A.dgc(A.aQ(B.bb,0.5),w,null,B.t,null,null,B.z)})})()};
(a=>{a["qM/RPYJSbk0KiLOkARZFVeDHncU="]=a.current})($__dart_deferred_initializers__);