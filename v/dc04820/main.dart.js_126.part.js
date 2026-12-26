((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cLN(d,e){return C.dOw(d,e)},
dOw(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cLN=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("create_pay_request",A.R(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cLN)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.cQ(A.p(J.i(s,"expires_at")))
p=p==null?null:p.cY()
if(p==null)p=new A.aa(Date.now(),0,!1).dO(6e8)
v=new A.Zi(null,new C.awJ(r,q,p))
x=1
break}r=r.b(s)?A.p(J.i(s,"result")):"error"
v=new A.Zi(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.Zi("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cLN,w)},
cKY(d){return C.dNO(d)},
dNO(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cKY=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.Q().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aF("cancel_pay_request",A.R(["p_id",d],y.N,s),s),$async$cKY)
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
return A.m($async$cKY,w)},
dQu(d,e){var x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.MA(0,"pay-request-"+d,B.yF).Ot(new C.cO_(e),B.Hc,new G.FE(H.yq,"id",d),"public","pay_requests").Qh(0)},
cR7(d){return C.dRI(d)},
dRI(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cR7=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("pay_request_info",A.R(["p_code",d],y.N,q),q),$async$cR7)
case 7:s=f
if(!y.f.b(s)){v=D.a2y
x=1
break}r=A.p(J.i(s,"result"))
q=A.x(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.p(p==null?"":p)
o=A.ay(J.i(s,"amount_cents"))
o=o==null?null:B.l.G(o)
if(o==null)o=0
n=A.x(J.i(s,"description"))
v=new C.a6J(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a2y
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cR7,w)},
am1(d){return C.dOV(d)},
dOV(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$am1=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f9("event-pay",d),$async$am1)
case 7:s=f
r=s.a
o=y.N
n=y.z
o=y.f.b(r)?J.h3(r,o,n):A.R(["error","unknown_error"],o,n)
v=o
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.a9(l)
if(o instanceof A.pv){q=o
p=q.b
o=y.N
n=y.z
o=y.f.b(p)?J.h3(p,o,n):A.R(["error","unknown_error"],o,n)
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
return A.m($async$am1,w)},
awJ:function awJ(d,e,f){this.a=d
this.b=e
this.c=f},
cO_:function cO_(d){this.a=d},
a6J:function a6J(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cVP(d){return C.dSs(d)},
dSs(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cVP=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aF("scan_qr",A.R(["p_token",b0],y.N,o),o),$async$cVP)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.Hw
x=1
break}o=A.p(J.i(s,"result"))
n=A.x(J.i(s,"scan_id"))
m=A.x(J.i(s,"name"))
l=A.x(J.i(s,"avatar_url"))
r=A.a([],y.E)
k=y.g
j=k.a(J.i(s,"items"))
j=J.ai(j==null?B.ai:j)
while(j.q()){q=j.gD(j)
if(p.b(q)){i=q
h=J.a7(i)
g=h.h(i,"ticket")
f=A.p(h.h(i,"kind"))
e=A.p(h.h(i,"wedding_id"))
d=A.x(h.h(i,"booking_id"))
a0=h.h(i,"event")
a0=A.p(a0==null?"Evento":a0)
a1=h.h(i,"date")
a1=A.cQ(A.p(a1==null?"":a1))
a2=A.x(h.h(i,"booking_number"))
a3=A.ay(h.h(i,"people"))
a3=a3==null?null:B.l.G(a3)
a4=J.o(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.x(J.i(g,"status")):null
if(a5){a5=A.ay(J.i(g,"quantity"))
a5=a5==null?null:B.l.G(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cQ(A.p(a7==null?"":a7))
a7=a7==null?null:a7.cY()
J.o(h.h(i,"can_charge"),!0)
J.bf(r,new C.azy(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.x(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dJ(p)
p=p===!0?"entry":"profile"}k=A.x(J.i(s,"profile_id"))
v=new C.G6(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cP){v=D.Hw
x=1
break}else{v=D.Hw
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cVP,w)},
aX_(d,e){return C.dSr(d,e)},
dSr(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aX_=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.Q().b
p===$&&A.b()
x=10
return A.d(p.aF("scan_booking_arrival",A.R(["p_scan",d,"p_booking",e.c],r,q),q),$async$aX_)
case 10:o=g
x=8
break
case 9:p=$.Q().b
p===$&&A.b()
x=11
return A.d(p.aF("scan_check_in",A.R(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aX_)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.Zg(null,"error")
x=1
break}r=A.p(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cQ(A.p(q==null?"":q))
q=q==null?null:q.cY()
v=new A.Zg(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.Zg(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aX_,w)},
azy:function azy(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
G6:function G6(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d2R(d){return B.f.aP(B.j.k(A.hp(d)),2,"0")+":"+B.f.aP(B.j.k(A.hc(d)),2,"0")},
dcJ(d){return new C.G7(d,null)},
dta(){return new C.Dt(null)},
dzP(d){return new C.Fq(d,null)},
dGW(d){var x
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
default:x=A.aWJ(d)
break}return x},
dGY(d){var x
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
dGX(d){var x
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
ake:function ake(d,e){this.c=d
this.a=e},
He:function He(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
G7:function G7(d,e){this.c=d
this.a=e},
aPz:function aPz(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cyw:function cyw(d,e){this.a=d
this.b=e},
cyx:function cyx(d,e,f){this.a=d
this.b=e
this.c=f},
cyE:function cyE(d){this.a=d},
cyD:function cyD(d){this.a=d},
cyC:function cyC(d){this.a=d},
cyB:function cyB(d){this.a=d},
cyA:function cyA(d,e){this.a=d
this.b=e},
cyy:function cyy(d,e,f){this.a=d
this.b=e
this.c=f},
cyz:function cyz(d){this.a=d},
wv:function wv(d,e,f){this.c=d
this.d=e
this.a=f},
wj:function wj(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bN9:function bN9(){},
Dt:function Dt(d){this.a=d},
acM:function acM(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bPf:function bPf(d,e){this.a=d
this.b=e},
bP8:function bP8(d){this.a=d},
bP9:function bP9(d){this.a=d},
bPa:function bPa(d,e){this.a=d
this.b=e},
bPm:function bPm(d,e){this.a=d
this.b=e},
bPl:function bPl(){},
bPn:function bPn(d,e){this.a=d
this.b=e},
bPe:function bPe(d,e){this.a=d
this.b=e},
bPk:function bPk(d){this.a=d},
bPi:function bPi(d){this.a=d},
bPj:function bPj(d,e){this.a=d
this.b=e},
bP6:function bP6(){},
bP4:function bP4(d){this.a=d},
bP5:function bP5(d){this.a=d},
bP7:function bP7(d){this.a=d},
bPd:function bPd(d){this.a=d},
bPo:function bPo(d){this.a=d},
bPb:function bPb(d){this.a=d},
bPc:function bPc(d,e){this.a=d
this.b=e},
bPh:function bPh(){},
bPg:function bPg(d){this.a=d},
Fq:function Fq(d,e){this.c=d
this.a=e},
agz:function agz(){this.c=this.a=this.d=null},
cnX:function cnX(d){this.a=d},
cnY:function cnY(d,e){this.a=d
this.b=e},
cnV:function cnV(d){this.a=d},
cnW:function cnW(d){this.a=d},
cnZ:function cnZ(d){this.a=d},
co_:function co_(d){this.a=d},
aQh:function aQh(d,e,f){this.c=d
this.d=e
this.a=f},
cAi:function cAi(d){this.a=d},
cAj:function cAj(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[82]
G=c[119]
H=c[219]
C=a.updateHolder(c[14],C)
D=c[271]
I=c[209]
K=c[272]
L=c[55]
F=c[273]
C.awJ.prototype={}
C.a6J.prototype={}
C.azy.prototype={}
C.G6.prototype={
gaq(d){return this.c}}
C.ake.prototype={
t(d){var x=null
return A.y(x,this.c,B.q,x,x,$.cYm(),x,x,x,B.d0,x,x,x)}}
C.He.prototype={
t(d){var x=null,w=A.a([A.Z(A.h(this.c,x,x,x,x,B.bX,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.h(v,x,x,x,x,B.bz,x,x))
v=this.e
if(v!=null)w.push(v)
return A.y(x,A.H(w,B.u,B.h,B.k,0,x),B.q,x,x,D.KY,x,x,x,B.eF,x,x,x)}}
C.G7.prototype={
P(){return new C.aPz(A.F(y.N,y.R))}}
C.aPz.prototype={
Lm(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$Lm=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cVP(u.a.c),$async$Lm)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ac(t).GO("/u/"+A.p(s),null,y.X)
v=new A.aW($.aX,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Lm,w)},
a4J(d,e){var x=e.c
return x==null?"e"+e.b:x},
RX(d,e){return this.aWc(d,e)},
aWc(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$RX=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cyw(u,e))
t=d.b
t.toString
x=3
return A.d(C.aX_(t,e),$async$RX)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cyx(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$RX,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.Lm()
return A.cS(null,B.bu,A.bG(!0,A.aso(new C.cyE(x),w,y.A),null,B.a0,!0),!0,null)},
bf6(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bUu
break
case"own_code":x=D.bUJ
break
case"not_found":x=D.bU4
break
default:x=D.bUM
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
q=A.a([B.ll,A.b1(r,o?B.a_:B.h9,p,p,96),B.Z,A.h(v,p,p,p,p,B.h_,B.a5,p),B.M,A.h(u,p,p,p,p,D.c7g,B.a5,p)],x)
if(o)B.e.n(q,A.a([B.dx,new A.ao(A.bA(B.tp,new C.cyC(this),p),p)],x))
return q},
b_x(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.H(A.a([new A.ce(r,44,d.d,!1,!0,s),B.ae,A.Z(A.w(A.a([A.h(r,s,s,s,s,B.jx,s,s),D.can],x),B.G,B.h,B.k),1),B.a9,D.crD],x),B.u,B.h,B.k,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.V,new A.dn(B.bk,s,s,A.aA(new A.ao(A.hb(D.ccI,new C.cyA(this,d),A.fZ(s,s,B.t,s,s,s,s,s,s,B.y,s,s,B.cd,s,B.af,B.ba,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ake(A.w(w,B.E,B.h,B.k),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.by,D.caV],x))
else for(t=0;t<v.length;v.length===u||(0,A.I)(v),++t)B.e.n(w,this.b7J(0,d,v[t]))
return w},
b7J(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a4J(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
s=i}i=A.h(k?"A TUA MARCA\xc7\xc3O":"ENTRADA NO TEU EVENTO",n,n,n,n,B.aF,n,n)
x=y.p
r=A.a([A.h(f.d,n,n,n,n,B.jx,n,n)],x)
q=f.e
if(q!=null)r.push(new A.N(B.nR,A.h(B.cl[A.e2(q)-1]+" "+A.aw(q)+" "+B.b8[A.ap(q)-1],n,n,n,n,B.K,n,n),n))
r.push(B.ad)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.He("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.He("Pessoas",A.p(p),n,n))
q.push(new C.He("Chegada",n,v?new C.wv("Registada \xe0s "+C.d2R(w),!0,n):D.adx,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wv(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.crE
p=v?new C.wv("Registada \xe0s "+C.d2R(w),!0,n):D.adx
B.e.n(r,A.a([new C.He("Bilhete",n,q,n),new C.He("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.N(B.iZ,A.h(t,n,n,n,n,B.kl,n,n),n))
i=A.a([B.by,i,B.aw,new C.ake(A.w(r,B.E,B.h,B.k),n)],x)
if(s||k)i.push(B.V)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cyy(o,e,f):n
if(r===m)r=B.z7
else r=A.h(k?"Registar chegada":"Registar entrada",n,n,n,n,B.lu,n,n)
t.push(A.Z(A.aA(new A.ao(A.bA(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.ag)
x.push(A.Z(A.aA(new A.ao(A.hb(D.cer,new C.cyz(o),A.fZ(n,n,B.t,n,n,n,n,n,n,B.y,n,n,n,n,B.af,B.ba,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.H(t,B.u,B.h,B.k,0,n))
return i}}
C.wv.prototype={
t(d){var x=null,w=this.d,v=w?B.dF:B.eA,u=A.a5(999)
return A.y(x,A.h(this.c,x,x,x,x,A.aL(x,x,w?B.dR:B.c8,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.q,x,x,new A.S(v,x,x,u,x,x,B.z),x,x,x,B.dT,x,x,x)}}
C.wj.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.lk:A.h(x.c,w,w,w,w,B.eP,w,w)
if(x.e)v=new A.ao(A.hb(u,x.d,A.fZ(w,w,B.t,w,w,w,w,w,w,B.y,w,w,w,w,B.af,B.ba,w,w,w,w)),w)
else{v=v?new C.bN9():x.d
v=new A.ao(A.bA(u,v,A.c8(B.W,B.y.cg(0.35),B.t,B.t,w,w,B.af,w,w,w)),w)}return A.aA(v,52,1/0)}}
C.Dt.prototype={
P(){return new C.acM(new A.aJ(B.at,$.ab()))}}
C.acM.prototype={
m(){this.Vp()
var x=this.e
x.Z$=$.ab()
x.X$=0
this.a9()},
Vp(){var x,w=this,v=w.y
if(v!=null){x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.yg(v)}w.y=null
v=w.z
if(v!=null)v.aL(0)
v=w.Q
if(v!=null)v.aL(0)},
bf1(d){this.p(new C.bPf(this,d))},
RY(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$RY=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bP8(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cLN(s,t.length===0?null:t),$async$RY)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bP9(u))
q=r.b
if(q==null){s=r.a
v=u.bkm(s==null?"error":s)
x=1
break}u.p(new C.bPa(u,q))
u.bo7(q)
case 1:return A.l(v,w)}})
return A.m($async$RY,w)},
bo7(d){var x=this
x.Vp()
x.y=C.dQu(d.a,x.gbaW())
x.z=A.rv(B.hK,new C.bPm(x,d))
x.Q=A.rv(B.v0,new C.bPn(x,d))},
a5s(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bPe(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aL(0)
x=w.Q
if(x!=null)x.aL(0)}},
bkm(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.h2(!0,new C.bPk(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.O(y.q).f.a3(A.c0(w,w,w,w,w,B.x,w,A.h(x,w,w,w,w,w,w,w),w,B.T,w,w,w,w,w,w,w,w,w,w))},
Dx(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Dx=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.h2(!0,new C.bP6(),t,y.x),$async$Dx)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cKY(s.a),$async$Dx)
case 6:if(u.c==null){x=1
break}case 4:u.Vp()
u.p(new C.bP7(u))
case 1:return A.l(v,w)}})
return A.m($async$Dx,w)},
apc(){this.Vp()
this.p(new C.bPd(this))},
alq(){var x,w=this
if(w.r!=null)if(w.w==="open")w.Dx()
else w.apc()
else{x=w.c
x.toString
A.an(x,!1).jg()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.kb(B.kS,!1,x.gb_u(),"Voltar"),s=A.h(u?"Cobrar":"QR para pagar",w,w,w,w,B.h_,w,w)
return A.bpP(u,A.cS(w,B.bu,A.bG(!0,new A.N(K.Oa,A.w(A.a([new A.dn(B.bk,w,w,t,w),B.V,s,B.by,A.Z(u?x.b7T():x.bfu(v),1)],y.p),B.E,B.h,B.k),w),w,B.a0,!0),!0,w),new C.bPo(x),y.K)},
b7T(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bPb(o),j=$.cYm(),i=y.p
j=A.y(n,A.w(A.a([A.h(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.K,B.a5,n),B.ad,A.bq(n,n,n,A.h(E.cM9(m),n,n,n,n,D.c32,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a7,n)],i),B.u,B.h,B.k),B.q,n,n,j,n,n,n,D.at1,n,n,n)
m=A.a5(999)
x=A.b0(B.be,0.5)
m=A.a([j,B.ad,A.y(n,A.H(A.a([D.caB,B.ag,A.Z(A.cx(n,B.ac,!1,n,!0,B.x,n,A.cA(),o.e,n,n,n,n,n,2,D.aGr,B.a2,!0,n,!0,n,!1,n,B.aE,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ap,n,n,n,n,n,n,n,n,n,n,n,B.ls,!0,B.az,n,B.hB,n,n,n,n),1)],i),B.u,B.h,B.k,0,n),B.q,n,n,new A.S(B.t,n,x,m,n,n,B.z),n,44,n,B.cd,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bCW[w]
x=B.e.gI(v)==="1"?16:10
u=A.a([],i)
for(t=A.d_(v,0,j),s=J.ai(t.a),r=t.b,t=new A.bb(s,r,A.u(t).i("bb<1>"));t.q();){q=t.c
q=q>=0?new A.T(r+q,s.gD(s)):A.ah(A.bF())
p=A.a([],i)
if(q.a>0)p.push(B.ag)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bK(n,x,n,n),A.H(u,B.u,B.h,B.k,0,n)],i))}m=A.Z(A.db(m,n,B.a0,n,!1,!1),1)
j=o.f
return A.w(A.a([m,B.V,new C.wj("Mostrar o QR para pagar",l?o.galr():n,!1,j,n)],i),B.E,B.h,B.k)},
bfu(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.c9(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.j.aM(h,1e6)
w=""+B.j.aM(x,60)+":"+B.f.aP(B.j.k(B.j.aC(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.T("Pago \xe0s "+C.d2R(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bSa
break
case"cancelled":h=D.bS1
break
default:h=D.bTy
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bPh()
q=j.c
q.toString
q=A.mo(q,!1).a0(0,$.be(),y.D).b
p=q==null?i:q.x
q=$.cYm()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.h(B.f.B(p),i,i,i,i,B.jx,B.a5,i))
n.push(new A.N(B.nR,A.h(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.K,B.a5,i),i))
n.push(B.V)
if(g)n.push(D.bZa)
else{m=A.a5(16)
l=A.b0(B.be,0.5)
k=f?1:0.15
n.push(A.y(i,A.fr(A.axN(B.t,A.jV("/pagar/"+d.b),B.yv,B.yw,B.a0,"QR para pagar "+E.cM9(j.d),186),k),B.q,i,i,new A.S(B.t,i,l,m,i,i,B.z),i,i,i,B.d0,i,i,i))}n.push(B.V)
n.push(A.h(E.cM9(j.d),i,i,i,i,B.h_,i,i))
n.push(B.aJ)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.h(m,i,i,i,i,B.K,B.a5,i))
if(f)B.e.n(n,A.a([B.ad,D.crF],o))
q=A.y(i,A.w(n,B.u,B.h,B.k),B.q,i,i,q,i,i,i,B.d0,i,i,i)
n=A.bq(i,i,i,h.$2("Estado",new C.wv(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a7,i)
h=A.a([A.Z(A.db(A.a([q,B.aB,n,h.$2("Expira em",A.h(f?w:"\u2014",i,i,i,i,B.bz,i,i))],o),i,B.a0,i,!1,!1),1),B.V],o)
if(f)h.push(new C.wj("Cancelar cobran\xe7a",j.gb_v(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wj("Nova cobran\xe7a",j.gb9P(),!1,!1,i),B.ad,new C.wj("Fechar",new C.bPg(j),!0,!1,i)],o))
else h.push(new C.wj("Mostrar outro QR",j.galr(),!1,j.f,i))
return A.w(h,B.E,B.h,B.k)}}
C.Fq.prototype={
P(){return new C.agz()}}
C.agz.prototype={
ah(){this.av()
this.J6()},
J6(){var x=0,w=A.n(y.H),v=this,u
var $async$J6=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.cnX(v))
x=2
return A.d(C.cR7(v.a.c),$async$J6)
case 2:u=e
if(v.c!=null)v.p(new C.cnY(v,u))
return A.l(null,w)}})
return A.m($async$J6,w)},
aTK(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.ou("",d.c,"pay_request",d.d/100,x,x,new C.cnV(this),!1,new C.cnW(d),B.Wh,x,w,C.dOY(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.UX(this.aTK(t),u)
x=s?"Pagar":C.dGY(t.a)
if(s)s=D.aJA
else{s=t.a
w=y.p
v=A.a([A.c9(A.v6(s==="paid"?B.fJ:B.nZ,3,u,120),u,u),B.V,A.h(C.dGX(s),u,u,u,u,B.ju,B.a5,u),B.bn],w)
if(s==="error")B.e.n(v,A.a([new C.wj("Tentar outra vez",this.gb_w(),!1,!1,u),B.ad,new C.wj("Fechar",new C.cnZ(d),!0,!1,u)],w))
else v.push(new C.wj("OK",new C.co_(d),!1,!1,u))
s=v}return new C.aQh(x,s,u)}}
C.aQh.prototype={
t(d){var x=null,w=A.aP(d,x,y.w).w,v=A.Z(A.d5(B.bF,x,B.a2,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cAi(d),x,x,x,x,x,x,!1,B.b4),1),u=y.p,t=A.a([A.c9(A.y(x,x,B.q,x,x,new A.S(F.Me,x,x,A.a5(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aB,A.H(A.a([A.Z(A.h(this.c,x,x,x,x,B.b1,x,x),1),A.kb(B.hp,!1,new C.cAj(d),"Fechar")],u),B.u,B.h,B.k,0,x),B.Z],u)
B.e.n(t,this.d)
return A.hY(!1,B.aS,!0,x,A.w(A.a([v,A.y(x,A.w(t,B.E,B.h,B.I),B.q,x,x,F.L1,x,x,x,new A.Y(20,10,20,20+w.r.d),x,x,1/0)],u),B.u,B.k5,B.k),B.q,x,0,x,x,x,x,x,B.fU)}}
var z=a.updateTypes(["E<~>()","~()","G(L,lc<G6>)","~(c)","c(c)"])
C.cO_.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:157}
C.cyw.prototype={
$0(){var x=this.a
return x.f=x.a4J(0,this.b)},
$S:0}
C.cyx.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a4J(0,this.b),this.c)},
$S:0}
C.cyE.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.bZU
x=y.p
w=A.a([A.H(A.a([A.kb(B.kS,!1,new C.cyD(d),"Voltar")],x),B.u,B.h,B.k,0,null)],x)
v=u.a==="ok"
if(v)B.e.n(w,A.a([B.V,D.cje,B.by],x))
else w.push(B.Z)
x=this.a
if(!v)B.e.n(w,x.bf6(u))
else B.e.n(w,x.b_x(u))
return A.db(w,null,B.Oc,null,!1,!1)},
$S:z+2}
C.cyD.prototype={
$0(){return A.an(this.a,!1).jg()},
$S:0}
C.cyC.prototype={
$0(){var x=this.a
return x.p(new C.cyB(x))},
$S:0}
C.cyB.prototype={
$0(){var x=this.a
return x.d=x.Lm()},
$S:0}
C.cyA.prototype={
$0(){var x=this.a.c
x.toString
return A.ac(x).ad("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cyy.prototype={
$0(){return this.a.RX(this.b,this.c)},
$S:0}
C.cyz.prototype={
$0(){var x=this.a.c
x.toString
return A.ac(x).ad("/cobrar",null,y.X)},
$S:0}
C.bN9.prototype={
$0(){},
$S:0}
C.bPf.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.j.aM(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dg(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bP8.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bP9.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bPa.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bPm.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.h9(new A.aa(Date.now(),0,!1)))x.a5s("expired")
else x.p(new C.bPl())},
$S:58}
C.bPl.prototype={
$0(){},
$S:0}
C.bPn.prototype={
$1(d){return this.aFs(d)},
aFs(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.am1(A.R(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.i(t,"state"),"paid"))s.a5s("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:322}
C.bPe.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bPk.prototype={
$1(d){var x=null
return new A.eV(D.caP,D.ce4,A.a([new A.ao(A.cU(B.n4,x,x,new C.bPi(d),x,x),x),new A.ao(A.bA(D.cbY,new C.bPj(this.a,d),x),x)],y.p),x)},
$S:19}
C.bPi.prototype={
$0(){return A.an(this.a,!1).bv()},
$S:0}
C.bPj.prototype={
$0(){A.an(this.b,!1).bv()
var x=this.a.c
x.toString
A.ac(x).ad("/partner-payments/setup",null,y.X)},
$S:0}
C.bP6.prototype={
$1(d){var x=null
return new A.eV(D.cdJ,D.cdb,A.a([new A.ao(A.cU(D.ce3,x,x,new C.bP4(d),x,x),x),new A.ao(A.bA(D.cbU,new C.bP5(d),x),x)],y.p),x)},
$S:19}
C.bP4.prototype={
$0(){return A.an(this.a,!1).an(!1)},
$S:0}
C.bP5.prototype={
$0(){return A.an(this.a,!1).an(!0)},
$S:0}
C.bP7.prototype={
$0(){return this.a.r=null},
$S:0}
C.bPd.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kP(0,B.ki)},
$S:0}
C.bPo.prototype={
$2(d,e){if(!d)this.a.alq()},
$S:170}
C.bPb.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a5(16),t=A.a5(16)
return A.Z(A.bq(x,!0,x,A.hY(!1,B.aS,!0,x,A.fx(!1,t,!0,A.aA(A.c9(w?D.aFe:A.h(d,x,x,x,x,B.n3,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bPc(this.a,d),x,x,x,x,x,x,x),B.q,B.t,0,x,x,new A.fM(u,D.KL),x,x,B.dd),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a7,x),1)},
$S:140}
C.bPc.prototype={
$0(){return this.a.bf1(this.b)},
$S:0}
C.bPh.prototype={
$2(d,e){var x=null
return A.y(x,A.H(A.a([A.Z(A.h(d,x,x,x,x,B.bX,x,x),1),e],y.p),B.u,B.h,B.k,0,x),B.q,x,x,D.KY,x,x,x,B.ck,x,x,x)},
$S:1406}
C.bPg.prototype={
$0(){var x=this.a.c
x.toString
return A.an(x,!1).jg()},
$S:0}
C.cnX.prototype={
$0(){return this.a.d=null},
$S:0}
C.cnY.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cnV.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aFJ(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aFJ(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.am1(A.R(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a7(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.ak8)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b1i(A.p(t)))
v=A.cR8(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:156}
C.cnW.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.p2
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.am1(A.R(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.T(r.o(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1407}
C.cnZ.prototype={
$0(){return A.i4(this.a,!0)},
$S:0}
C.co_.prototype={
$0(){return A.i4(this.a,!0)},
$S:0}
C.cAi.prototype={
$0(){return A.i4(this.a,!0)},
$S:0}
C.cAj.prototype={
$0(){return A.i4(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dOY","dGW",4)
var u
w(u=C.acM.prototype,"galr","RY",0)
v(u,"gbaW","a5s",3)
w(u,"gb_v","Dx",0)
w(u,"gb9P","apc",1)
w(u,"gb_u","alq",1)
w(C.agz.prototype,"gb_w","J6",0)})();(function inheritance(){var x=a.inheritMany
x(A.P,[C.awJ,C.a6J,C.azy,C.G6])
x(A.bE,[C.cO_,C.bPm,C.bPn,C.bPk,C.bP6,C.bPb,C.cnV])
x(A.G,[C.ake,C.He,C.wv,C.wj,C.aQh])
x(A.J,[C.G7,C.Dt,C.Fq])
x(A.a1,[C.aPz,C.acM,C.agz])
x(A.bU,[C.cyw,C.cyx,C.cyD,C.cyC,C.cyB,C.cyA,C.cyy,C.cyz,C.bN9,C.bPf,C.bP8,C.bP9,C.bPa,C.bPl,C.bPe,C.bPi,C.bPj,C.bP4,C.bP5,C.bP7,C.bPd,C.bPc,C.bPg,C.cnX,C.cnY,C.cnW,C.cnZ,C.co_,C.cAi,C.cAj])
x(A.cN,[C.cyE,C.bPo,C.bPh])})()
A.bI(b.typeUniverse,JSON.parse('{"ake":{"G":[],"e":[],"f":[]},"He":{"G":[],"e":[],"f":[]},"G7":{"J":[],"e":[],"f":[]},"aPz":{"a1":["G7"]},"wv":{"G":[],"e":[],"f":[]},"wj":{"G":[],"e":[],"f":[]},"Dt":{"J":[],"e":[],"f":[]},"acM":{"a1":["Dt"]},"Fq":{"J":[],"e":[],"f":[]},"agz":{"a1":["Fq"]},"aQh":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cH"),E:x("r<azy>"),s:x("r<c>"),p:x("r<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dM"),K:x("P"),y:x("a6J"),m:x("ov"),k:x("+(c,bp)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,awJ?)"),A:x("G6"),N:x("c"),v:x("aW<G6>"),q:x("dl"),x:x("B"),z:x("@"),g:x("t<@>?"),X:x("P?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.KL=new A.bc(B.be,0.5,B.ah,-1)
D.ag4=new A.dE(D.KL,B.a6,B.a6,B.a6)
D.KY=new A.S(null,null,D.ag4,null,null,null,B.z)
D.ak8=new A.Dy("invalid_state")
D.at1=new A.Y(14,18,14,18)
D.aD5=new A.b3(57483,"HeroiconsSolid",null,!1)
D.aFe=new A.aZ(D.aD5,22,B.y,null,null,null)
D.aGr=new A.dL(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aN,null,null,B.aN,B.aN,!0,null,null,null,null)
D.bZy=new A.kZ(40,40,20,B.t,0,null)
D.bZr=new A.kZ(null,32,12,B.t,1,null)
D.aAL=new A.bw(1,B.al,D.bZr,null)
D.bxv=x([D.bZy,B.ae,D.aAL],y.p)
D.bVy=new A.ll(B.bK,B.h,B.k,B.u,null,B.cc,null,0,D.bxv,null)
D.bZs=new A.kZ(null,120,22,B.t,1,null)
D.bZx=new A.kZ(null,56,22,B.t,2,null)
D.bZA=new A.kZ(null,52,26,B.t,2,null)
D.aJA=x([D.bVy,B.by,D.bZs,B.V,D.bZx,B.Z,D.bZA],y.p)
D.byk=x(["1","2","3"],y.s)
D.bx2=x(["4","5","6"],y.s)
D.buS=x(["7","8","9"],y.s)
D.b7Q=x(["00","0","del"],y.s)
D.bCW=x([D.byk,D.bx2,D.buS,D.b7Q],A.C("r<t<c>>"))
D.a2y=new C.a6J("error",null,"",0,null)
D.bS1=new A.T("Cancelado",!1)
D.bSa=new A.T("Expirou",!1)
D.bTy=new A.T("\xc0 espera\u2026",!1)
D.bU4=new A.bW(I.kY,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bUu=new A.bW(B.fM,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bUJ=new A.bW(B.ok,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bUM=new A.bW(B.Er,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bA5=x([],y.E)
D.Hw=new C.G6("error",null,null,null,D.bA5,"entry",null)
D.avp=new A.pn(B.fJ,150,3,null,null)
D.ajN=new A.eC(B.H,null,null,D.avp,null)
D.bZa=new A.bK(null,214,D.ajN,null)
D.bZU=new A.yv(!1,3,null)
D.c32=new A.O(!0,B.y,null,null,null,null,44,B.F,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c7g=new A.O(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.can=new A.D("Leste o QR agora",null,B.K,null,null,null,null,null,null,null)
D.caB=new A.D("O qu\xea",null,B.K,null,null,null,null,null,null,null)
D.caP=new A.D("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.caV=new A.D("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.kk,null,null,null,null,null,null,null)
D.cbU=new A.D("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.cbY=new A.D("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.ccI=new A.D("Ver perfil",null,B.tf,null,null,null,null,null,null,null)
D.cdb=new A.D("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cdJ=new A.D("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.ce3=new A.D("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.ce4=new A.D("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cer=new A.D("Cobrar",null,B.lu,null,null,null,null,null,null,null)
D.cje=new A.D("Quem \xe9",null,B.h_,null,null,null,null,null,null,null)
D.crD=new C.wv("Verificado",!0,null)
D.adx=new C.wv("Por registar",!1,null)
D.crE=new C.wv("Sem bilhete pago",!1,null)
D.crF=new C.wv("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_4","cYm",()=>{var w=A.a5(16)
return A.dsW(A.b0(B.be,0.5),w,null,B.t,null,null,B.z)})})()};
(a=>{a["fp7SpQP+nMqv5nkD9FqzMAPYwKE="]=a.current})($__dart_deferred_initializers__);