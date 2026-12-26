((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cK9(d,e){return C.dMm(d,e)},
dMm(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cK9=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aE("create_pay_request",A.R(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cK9)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.cM(A.p(J.i(s,"expires_at")))
p=p==null?null:p.cP()
if(p==null)p=new A.aa(Date.now(),0,!1).dL(6e8)
v=new A.Za(null,new C.awf(r,q,p))
x=1
break}r=r.b(s)?A.p(J.i(s,"result")):"error"
v=new A.Za(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.Za("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cK9,w)},
cJl(d){return C.dLG(d)},
dLG(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cJl=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.Q().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aE("cancel_pay_request",A.R(["p_id",d],y.N,s),s),$async$cJl)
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
return A.m($async$cJl,w)},
dOj(d,e){var x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.M_(0,"pay-request-"+d,B.yB).NT(new C.cMl(e),B.GU,new G.FH(H.ym,"id",d),"public","pay_requests").PH(0)},
cPk(d){return C.dPx(d)},
dPx(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cPk=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aE("pay_request_info",A.R(["p_code",d],y.N,q),q),$async$cPk)
case 7:s=f
if(!y.f.b(s)){v=D.a2d
x=1
break}r=A.p(J.i(s,"result"))
q=A.x(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.p(p==null?"":p)
o=A.aC(J.i(s,"amount_cents"))
o=o==null?null:B.l.G(o)
if(o==null)o=0
n=A.x(J.i(s,"description"))
v=new C.a6u(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a2d
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cPk,w)},
alE(d){return C.dML(d)},
dML(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$alE=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f4("event-pay",d),$async$alE)
case 7:s=f
r=s.a
o=y.N
n=y.z
o=y.f.b(r)?J.h0(r,o,n):A.R(["error","unknown_error"],o,n)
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
o=y.f.b(p)?J.h0(p,o,n):A.R(["error","unknown_error"],o,n)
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
return A.m($async$alE,w)},
awf:function awf(d,e,f){this.a=d
this.b=e
this.c=f},
cMl:function cMl(d){this.a=d},
a6u:function a6u(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cTY(d){return C.dQd(d)},
dQd(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cTY=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aE("scan_qr",A.R(["p_token",b0],y.N,o),o),$async$cTY)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.Hd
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
a7=a7==null?null:a7.cP()
J.o(h.h(i,"can_charge"),!0)
J.bf(r,new C.az5(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.x(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dO(p)
p=p===!0?"entry":"profile"}k=A.x(J.i(s,"profile_id"))
v=new C.Ga(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cQ){v=D.Hd
x=1
break}else{v=D.Hd
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cTY,w)},
aWm(d,e){return C.dQc(d,e)},
dQc(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aWm=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.Q().b
p===$&&A.b()
x=10
return A.d(p.aE("scan_booking_arrival",A.R(["p_scan",d,"p_booking",e.c],r,q),q),$async$aWm)
case 10:o=g
x=8
break
case 9:p=$.Q().b
p===$&&A.b()
x=11
return A.d(p.aE("scan_check_in",A.R(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aWm)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.Z8(null,"error")
x=1
break}r=A.p(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cM(A.p(q==null?"":q))
q=q==null?null:q.cP()
v=new A.Z8(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.Z8(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aWm,w)},
az5:function az5(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Ga:function Ga(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d0Q(d){return B.f.aP(B.j.k(A.ho(d)),2,"0")+":"+B.f.aP(B.j.k(A.ha(d)),2,"0")},
daP(d){return new C.Gb(d,null)},
dr4(){return new C.Dn(null)},
dxJ(d){return new C.Ft(d,null)},
dEQ(d){var x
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
default:x=A.aW5(d)
break}return x},
dES(d){var x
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
dER(d){var x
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
ajU:function ajU(d,e){this.c=d
this.a=e},
Hf:function Hf(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Gb:function Gb(d,e){this.c=d
this.a=e},
aP3:function aP3(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cx4:function cx4(d,e){this.a=d
this.b=e},
cx5:function cx5(d,e,f){this.a=d
this.b=e
this.c=f},
cxc:function cxc(d){this.a=d},
cxb:function cxb(d){this.a=d},
cxa:function cxa(d){this.a=d},
cx9:function cx9(d){this.a=d},
cx8:function cx8(d,e){this.a=d
this.b=e},
cx6:function cx6(d,e,f){this.a=d
this.b=e
this.c=f},
cx7:function cx7(d){this.a=d},
wr:function wr(d,e,f){this.c=d
this.d=e
this.a=f},
wg:function wg(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bMZ:function bMZ(){},
Dn:function Dn(d){this.a=d},
acv:function acv(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bP3:function bP3(d,e){this.a=d
this.b=e},
bOX:function bOX(d){this.a=d},
bOY:function bOY(d){this.a=d},
bOZ:function bOZ(d,e){this.a=d
this.b=e},
bPa:function bPa(d,e){this.a=d
this.b=e},
bP9:function bP9(){},
bPb:function bPb(d,e){this.a=d
this.b=e},
bP2:function bP2(d,e){this.a=d
this.b=e},
bP8:function bP8(d){this.a=d},
bP6:function bP6(d){this.a=d},
bP7:function bP7(d,e){this.a=d
this.b=e},
bOV:function bOV(){},
bOT:function bOT(d){this.a=d},
bOU:function bOU(d){this.a=d},
bOW:function bOW(d){this.a=d},
bP1:function bP1(d){this.a=d},
bPc:function bPc(d){this.a=d},
bP_:function bP_(d){this.a=d},
bP0:function bP0(d,e){this.a=d
this.b=e},
bP5:function bP5(){},
bP4:function bP4(d){this.a=d},
Ft:function Ft(d,e){this.c=d
this.a=e},
agd:function agd(){this.c=this.a=this.d=null},
cmG:function cmG(d){this.a=d},
cmH:function cmH(d,e){this.a=d
this.b=e},
cmE:function cmE(d){this.a=d},
cmF:function cmF(d){this.a=d},
cmI:function cmI(d){this.a=d},
cmJ:function cmJ(d){this.a=d},
aPL:function aPL(d,e,f){this.c=d
this.d=e
this.a=f},
cyP:function cyP(d){this.a=d},
cyQ:function cyQ(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[85]
G=c[122]
H=c[233]
C=a.updateHolder(c[14],C)
D=c[280]
I=c[225]
K=c[281]
L=c[56]
F=c[282]
C.awf.prototype={}
C.a6u.prototype={}
C.az5.prototype={}
C.Ga.prototype={
gao(d){return this.c}}
C.ajU.prototype={
t(d){var x=null
return A.y(x,this.c,B.r,x,x,$.cWr(),x,x,x,B.d3,x,x,x)}}
C.Hf.prototype={
t(d){var x=null,w=A.a([A.X(A.h(this.c,x,x,x,x,B.bW,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.h(v,x,x,x,x,B.bH,x,x))
v=this.e
if(v!=null)w.push(v)
return A.y(x,A.I(w,B.u,B.h,B.k,0,x),B.r,x,x,D.KE,x,x,x,B.eE,x,x,x)}}
C.Gb.prototype={
R(){return new C.aP3(A.F(y.N,y.R))}}
C.aP3.prototype={
KM(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$KM=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cTY(u.a.c),$async$KM)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ae(t).Gh("/u/"+A.p(s),null,y.X)
v=new A.aU($.aX,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$KM,w)},
a47(d,e){var x=e.c
return x==null?"e"+e.b:x},
Rn(d,e){return this.aUW(d,e)},
aUW(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Rn=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cx4(u,e))
t=d.b
t.toString
x=3
return A.d(C.aWm(t,e),$async$Rn)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cx5(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$Rn,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.KM()
return A.cO(null,B.bv,A.bG(!0,A.b8H(new C.cxc(x),w,y.A),null,B.Y,!0),!0,null)},
bdN(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bTd
break
case"own_code":x=D.bTs
break
case"not_found":x=D.bSO
break
default:x=D.bTv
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
q=A.a([B.l8,A.aW(r,o?B.a_:B.h5,p,p,96),B.Z,A.h(v,p,p,p,p,B.hx,B.a4,p),B.M,A.h(u,p,p,p,p,D.c5O,B.a4,p)],x)
if(o)B.e.n(q,A.a([B.dC,new A.an(A.bC(B.tf,new C.cxa(this),p),p)],x))
return q},
aZg(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.I(A.a([new A.cc(r,44,d.d,!1,!0,s),B.ag,A.X(A.w(A.a([A.h(r,s,s,s,s,B.jw,s,s),D.c8S],x),B.G,B.h,B.k),1),B.ac,D.cpG],x),B.u,B.h,B.k,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.V,new A.dt(B.bl,s,s,A.aB(new A.an(A.hl(D.cbb,new C.cx8(this,d),A.h9(s,s,B.t,s,s,s,s,s,s,B.y,s,s,B.cd,s,B.af,B.ba,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ajU(A.w(w,B.E,B.h,B.k),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bO,D.c9p],x))
else for(t=0;t<v.length;v.length===u||(0,A.H)(v),++t)B.e.n(w,this.b6r(0,d,v[t]))
return w},
b6r(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a47(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
r=A.a([A.h(f.d,n,n,n,n,B.jw,n,n)],x)
q=f.e
if(q!=null)r.push(new A.O(B.nE,A.h(B.ck[A.e3(q)-1]+" "+A.av(q)+" "+B.b8[A.ap(q)-1],n,n,n,n,B.L,n,n),n))
r.push(B.ae)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.Hf("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.Hf("Pessoas",A.p(p),n,n))
q.push(new C.Hf("Chegada",n,v?new C.wr("Registada \xe0s "+C.d0Q(w),!0,n):D.ad8,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wr(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.cpH
p=v?new C.wr("Registada \xe0s "+C.d0Q(w),!0,n):D.ad8
B.e.n(r,A.a([new C.Hf("Bilhete",n,q,n),new C.Hf("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.O(B.j_,A.h(t,n,n,n,n,B.ki,n,n),n))
i=A.a([B.bO,i,B.aw,new C.ajU(A.w(r,B.E,B.h,B.k),n)],x)
if(s||k)i.push(B.V)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cx6(o,e,f):n
if(r===m)r=B.z1
else r=A.h(k?"Registar chegada":"Registar entrada",n,n,n,n,B.li,n,n)
t.push(A.X(A.aB(new A.an(A.bC(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.ad)
x.push(A.X(A.aB(new A.an(A.hl(D.ccQ,new C.cx7(o),A.h9(n,n,B.t,n,n,n,n,n,n,B.y,n,n,n,n,B.af,B.ba,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.I(t,B.u,B.h,B.k,0,n))
return i}}
C.wr.prototype={
t(d){var x=null,w=this.d,v=w?B.dv:B.eB,u=A.a5(999)
return A.y(x,A.h(this.c,x,x,x,x,A.aM(x,x,w?B.dM:B.cb,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.r,x,x,new A.S(v,x,x,u,x,x,B.z),x,x,x,B.dP,x,x,x)}}
C.wg.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.l7:A.h(x.c,w,w,w,w,B.eN,w,w)
if(x.e)v=new A.an(A.hl(u,x.d,A.h9(w,w,B.t,w,w,w,w,w,w,B.y,w,w,w,w,B.af,B.ba,w,w,w,w)),w)
else{v=v?new C.bMZ():x.d
v=new A.an(A.bC(u,v,A.c9(B.a2,B.y.cc(0.35),B.t,B.t,w,w,B.af,w,w,w)),w)}return A.aB(v,52,1/0)}}
C.Dn.prototype={
R(){return new C.acv(new A.aK(B.as,$.ab()))}}
C.acv.prototype={
m(){this.US()
var x=this.e
x.a0$=$.ab()
x.X$=0
this.a8()},
US(){var x,w=this,v=w.y
if(v!=null){x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.y4(v)}w.y=null
v=w.z
if(v!=null)v.aJ(0)
v=w.Q
if(v!=null)v.aJ(0)},
bdI(d){this.p(new C.bP3(this,d))},
Ro(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$Ro=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bOX(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cK9(s,t.length===0?null:t),$async$Ro)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bOY(u))
q=r.b
if(q==null){s=r.a
v=u.bj2(s==null?"error":s)
x=1
break}u.p(new C.bOZ(u,q))
u.bmA(q)
case 1:return A.l(v,w)}})
return A.m($async$Ro,w)},
bmA(d){var x=this
x.US()
x.y=C.dOj(d.a,x.gb9E())
x.z=A.rr(B.hH,new C.bPa(x,d))
x.Q=A.rr(B.uW,new C.bPb(x,d))},
a4P(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bP2(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aJ(0)
x=w.Q
if(x!=null)x.aJ(0)}},
bj2(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.h_(!0,new C.bP8(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.O(y.q).f.a3(A.c0(w,w,w,w,w,B.x,w,A.h(x,w,w,w,w,w,w,w),w,B.S,w,w,w,w,w,w,w,w,w,w))},
D4(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$D4=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.h_(!0,new C.bOV(),t,y.x),$async$D4)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cJl(s.a),$async$D4)
case 6:if(u.c==null){x=1
break}case 4:u.US()
u.p(new C.bOW(u))
case 1:return A.l(v,w)}})
return A.m($async$D4,w)},
aoq(){this.US()
this.p(new C.bP1(this))},
akE(){var x,w=this
if(w.r!=null)if(w.w==="open")w.D4()
else w.aoq()
else{x=w.c
x.toString
A.ao(x,!1).jh()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.kA(B.m_,!1,x.gaZd(),"Voltar"),s=A.h(u?"Cobrar":"QR para pagar",w,w,w,w,B.hx,w,w)
return A.cZA(u,A.cO(w,B.bv,A.bG(!0,new A.O(K.NO,A.w(A.a([new A.dt(B.bl,w,w,t,w),B.V,s,B.bO,A.X(u?x.b6B():x.bea(v),1)],y.p),B.E,B.h,B.k),w),w,B.Y,!0),!0,w),new C.bPc(x),y.K)},
b6B(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bP_(o),j=$.cWr(),i=y.p
j=A.y(n,A.w(A.a([A.h(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.L,B.a4,n),B.ae,A.bq(n,n,n,A.h(E.cKw(m),n,n,n,n,D.c1H,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a6,n)],i),B.u,B.h,B.k),B.r,n,n,j,n,n,n,D.asg,n,n,n)
m=A.a5(999)
x=A.b_(B.bg,0.5)
m=A.a([j,B.ae,A.y(n,A.I(A.a([D.c95,B.ad,A.X(A.cu(n,B.ab,!1,n,!0,B.x,n,A.cA(),o.e,n,n,n,n,n,2,D.aFA,B.a1,!0,n,!0,n,!1,n,B.aE,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ao,n,n,n,n,n,n,n,n,n,n,n,B.mL,!0,B.az,n,B.hu,n,n,n,n),1)],i),B.u,B.h,B.k,0,n),B.r,n,n,new A.S(B.t,n,x,m,n,n,B.z),n,44,n,B.cd,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bBZ[w]
x=B.e.gJ(v)==="1"?16:10
u=A.a([],i)
for(t=A.d5(v,0,j),s=J.ak(t.a),r=t.b,t=new A.bg(s,r,A.u(t).i("bg<1>"));t.q();){q=t.c
q=q>=0?new A.V(r+q,s.gD(s)):A.ag(A.bI())
p=A.a([],i)
if(q.a>0)p.push(B.ad)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bP(n,x,n,n),A.I(u,B.u,B.h,B.k,0,n)],i))}m=A.X(A.d8(m,n,B.Y,n,!1,!1),1)
j=o.f
return A.w(A.a([m,B.V,new C.wg("Mostrar o QR para pagar",l?o.gakF():n,!1,j,n)],i),B.E,B.h,B.k)},
bea(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.c1(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.j.aK(h,1e6)
w=""+B.j.aK(x,60)+":"+B.f.aP(B.j.k(B.j.aD(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.V("Pago \xe0s "+C.d0Q(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bR6
break
case"cancelled":h=D.bQY
break
default:h=D.bSl
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bP5()
q=j.c
q.toString
q=A.mn(q,!1).Z(0,$.bd(),y.D).b
p=q==null?i:q.x
q=$.cWr()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.h(B.f.B(p),i,i,i,i,B.jw,B.a4,i))
n.push(new A.O(B.nE,A.h(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.L,B.a4,i),i))
n.push(B.V)
if(g)n.push(D.bXS)
else{m=A.a5(16)
l=A.b_(B.bg,0.5)
k=f?1:0.15
n.push(A.y(i,A.fs(A.axj(B.t,A.jV("/pagar/"+d.b),B.yr,B.ys,B.Y,"QR para pagar "+E.cKw(j.d),186),k),B.r,i,i,new A.S(B.t,i,l,m,i,i,B.z),i,i,i,B.d3,i,i,i))}n.push(B.V)
n.push(A.h(E.cKw(j.d),i,i,i,i,B.hx,i,i))
n.push(B.aN)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.h(m,i,i,i,i,B.L,B.a4,i))
if(f)B.e.n(n,A.a([B.ae,D.cpI],o))
q=A.y(i,A.w(n,B.u,B.h,B.k),B.r,i,i,q,i,i,i,B.d3,i,i,i)
n=A.bq(i,i,i,h.$2("Estado",new C.wr(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a6,i)
h=A.a([A.X(A.d8(A.a([q,B.aC,n,h.$2("Expira em",A.h(f?w:"\u2014",i,i,i,i,B.bH,i,i))],o),i,B.Y,i,!1,!1),1),B.V],o)
if(f)h.push(new C.wg("Cancelar cobran\xe7a",j.gaZe(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wg("Nova cobran\xe7a",j.gb8x(),!1,!1,i),B.ae,new C.wg("Fechar",new C.bP4(j),!0,!1,i)],o))
else h.push(new C.wg("Mostrar outro QR",j.gakF(),!1,j.f,i))
return A.w(h,B.E,B.h,B.k)}}
C.Ft.prototype={
R(){return new C.agd()}}
C.agd.prototype={
ag(){this.aq()
this.Iw()},
Iw(){var x=0,w=A.n(y.H),v=this,u
var $async$Iw=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.cmG(v))
x=2
return A.d(C.cPk(v.a.c),$async$Iw)
case 2:u=e
if(v.c!=null)v.p(new C.cmH(v,u))
return A.l(null,w)}})
return A.m($async$Iw,w)},
aSv(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.ov("",d.c,"pay_request",d.d/100,x,x,new C.cmE(this),!1,new C.cmF(d),B.VY,x,w,C.dMO(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.UN(this.aSv(t),u)
x=s?"Pagar":C.dES(t.a)
if(s)s=D.aIC
else{s=t.a
w=y.p
v=A.a([A.bW(A.DO(s==="paid"?B.h9:B.ql,3,u,120),u,u),B.V,A.h(C.dER(s),u,u,u,u,B.jt,B.a4,u),B.bn],w)
if(s==="error")B.e.n(v,A.a([new C.wg("Tentar outra vez",this.gaZf(),!1,!1,u),B.ae,new C.wg("Fechar",new C.cmI(d),!0,!1,u)],w))
else v.push(new C.wg("OK",new C.cmJ(d),!1,!1,u))
s=v}return new C.aPL(x,s,u)}}
C.aPL.prototype={
t(d){var x=null,w=A.aP(d,x,y.w).w,v=A.X(A.d4(B.bD,x,B.a1,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cyP(d),x,x,x,x,x,x,!1,B.b1),1),u=y.p,t=A.a([A.bW(A.y(x,x,B.r,x,x,new A.S(F.LT,x,x,A.a5(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aC,A.I(A.a([A.X(A.h(this.c,x,x,x,x,B.b2,x,x),1),A.kA(B.hh,!1,new C.cyQ(d),"Fechar")],u),B.u,B.h,B.k,0,x),B.Z],u)
B.e.n(t,this.d)
return A.hY(!1,B.aR,!0,x,A.w(A.a([v,A.y(x,A.w(t,B.E,B.h,B.I),B.r,x,x,F.KI,x,x,x,new A.a_(20,10,20,20+w.r.d),x,x,1/0)],u),B.u,B.k4,B.k),B.r,x,0,x,x,x,x,x,B.fT)}}
var z=a.updateTypes(["D<~>()","~()","G(M,m3<Ga>)","~(c)","c(c)"])
C.cMl.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:159}
C.cx4.prototype={
$0(){var x=this.a
return x.f=x.a47(0,this.b)},
$S:0}
C.cx5.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a47(0,this.b),this.c)},
$S:0}
C.cxc.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.bYA
x=y.p
w=A.a([A.I(A.a([A.kA(B.m_,!1,new C.cxb(d),"Voltar")],x),B.u,B.h,B.k,0,null)],x)
v=u.a==="ok"
if(v)B.e.n(w,A.a([B.V,D.cht,B.bO],x))
else w.push(B.Z)
x=this.a
if(!v)B.e.n(w,x.bdN(u))
else B.e.n(w,x.aZg(u))
return A.d8(w,null,B.NQ,null,!1,!1)},
$S:z+2}
C.cxb.prototype={
$0(){return A.ao(this.a,!1).jh()},
$S:0}
C.cxa.prototype={
$0(){var x=this.a
return x.p(new C.cx9(x))},
$S:0}
C.cx9.prototype={
$0(){var x=this.a
return x.d=x.KM()},
$S:0}
C.cx8.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ad("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cx6.prototype={
$0(){return this.a.Rn(this.b,this.c)},
$S:0}
C.cx7.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ad("/cobrar",null,y.X)},
$S:0}
C.bMZ.prototype={
$0(){},
$S:0}
C.bP3.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.j.aK(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dg(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bOX.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bOY.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bOZ.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bPa.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.h3(new A.aa(Date.now(),0,!1)))x.a4P("expired")
else x.p(new C.bP9())},
$S:57}
C.bP9.prototype={
$0(){},
$S:0}
C.bPb.prototype={
$1(d){return this.aEt(d)},
aEt(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.alE(A.R(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.i(t,"state"),"paid"))s.a4P("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:499}
C.bP2.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bP8.prototype={
$1(d){var x=null
return new A.eY(D.c9j,D.cct,A.a([new A.an(A.cT(B.mN,x,x,new C.bP6(d),x,x),x),new A.an(A.bC(D.car,new C.bP7(this.a,d),x),x)],y.p),x)},
$S:19}
C.bP6.prototype={
$0(){return A.ao(this.a,!1).bq()},
$S:0}
C.bP7.prototype={
$0(){A.ao(this.b,!1).bq()
var x=this.a.c
x.toString
A.ae(x).ad("/partner-payments/setup",null,y.X)},
$S:0}
C.bOV.prototype={
$1(d){var x=null
return new A.eY(D.cc9,D.cbE,A.a([new A.an(A.cT(D.ccs,x,x,new C.bOT(d),x,x),x),new A.an(A.bC(D.can,new C.bOU(d),x),x)],y.p),x)},
$S:19}
C.bOT.prototype={
$0(){return A.ao(this.a,!1).an(!1)},
$S:0}
C.bOU.prototype={
$0(){return A.ao(this.a,!1).an(!0)},
$S:0}
C.bOW.prototype={
$0(){return this.a.r=null},
$S:0}
C.bP1.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kM(0,B.kf)},
$S:0}
C.bPc.prototype={
$2(d,e){if(!d)this.a.akE()},
$S:268}
C.bP_.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a5(16),t=A.a5(16)
return A.X(A.bq(x,!0,x,A.hY(!1,B.aR,!0,x,A.fz(!1,t,!0,A.aB(A.bW(w?D.aEm:A.h(d,x,x,x,x,B.pf,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bP0(this.a,d),x,x,x,x,x,x,x),B.r,B.t,0,x,x,new A.fL(u,D.Kq),x,x,B.d7),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a6,x),1)},
$S:135}
C.bP0.prototype={
$0(){return this.a.bdI(this.b)},
$S:0}
C.bP5.prototype={
$2(d,e){var x=null
return A.y(x,A.I(A.a([A.X(A.h(d,x,x,x,x,B.bW,x,x),1),e],y.p),B.u,B.h,B.k,0,x),B.r,x,x,D.KE,x,x,x,B.cr,x,x,x)},
$S:1389}
C.bP4.prototype={
$0(){var x=this.a.c
x.toString
return A.ao(x,!1).jh()},
$S:0}
C.cmG.prototype={
$0(){return this.a.d=null},
$S:0}
C.cmH.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cmE.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aEK(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aEK(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.alE(A.R(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a6(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.ajs)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b0H(A.p(t)))
v=A.cPl(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:149}
C.cmF.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.oS
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.alE(A.R(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.V(r.o(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1390}
C.cmI.prototype={
$0(){return A.i3(this.a,!0)},
$S:0}
C.cmJ.prototype={
$0(){return A.i3(this.a,!0)},
$S:0}
C.cyP.prototype={
$0(){return A.i3(this.a,!0)},
$S:0}
C.cyQ.prototype={
$0(){return A.i3(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dMO","dEQ",4)
var u
w(u=C.acv.prototype,"gakF","Ro",0)
v(u,"gb9E","a4P",3)
w(u,"gaZe","D4",0)
w(u,"gb8x","aoq",1)
w(u,"gaZd","akE",1)
w(C.agd.prototype,"gaZf","Iw",0)})();(function inheritance(){var x=a.inheritMany
x(A.N,[C.awf,C.a6u,C.az5,C.Ga])
x(A.bu,[C.cMl,C.bPa,C.bPb,C.bP8,C.bOV,C.bP_,C.cmE])
x(A.G,[C.ajU,C.Hf,C.wr,C.wg,C.aPL])
x(A.J,[C.Gb,C.Dn,C.Ft])
x(A.a2,[C.aP3,C.acv,C.agd])
x(A.bS,[C.cx4,C.cx5,C.cxb,C.cxa,C.cx9,C.cx8,C.cx6,C.cx7,C.bMZ,C.bP3,C.bOX,C.bOY,C.bOZ,C.bP9,C.bP2,C.bP6,C.bP7,C.bOT,C.bOU,C.bOW,C.bP1,C.bP0,C.bP4,C.cmG,C.cmH,C.cmF,C.cmI,C.cmJ,C.cyP,C.cyQ])
x(A.cC,[C.cxc,C.bPc,C.bP5])})()
A.bF(b.typeUniverse,JSON.parse('{"ajU":{"G":[],"e":[],"f":[]},"Hf":{"G":[],"e":[],"f":[]},"Gb":{"J":[],"e":[],"f":[]},"aP3":{"a2":["Gb"]},"wr":{"G":[],"e":[],"f":[]},"wg":{"G":[],"e":[],"f":[]},"Dn":{"J":[],"e":[],"f":[]},"acv":{"a2":["Dn"]},"Ft":{"J":[],"e":[],"f":[]},"agd":{"a2":["Ft"]},"aPL":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cI"),E:x("r<az5>"),s:x("r<c>"),p:x("r<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dI"),K:x("N"),y:x("a6u"),m:x("ow"),k:x("+(c,bo)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,awf?)"),A:x("Ga"),N:x("c"),v:x("aU<Ga>"),q:x("df"),x:x("C"),z:x("@"),g:x("t<@>?"),X:x("N?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Kq=new A.ba(B.bg,0.5,B.ah,-1)
D.afy=new A.dD(D.Kq,B.a9,B.a9,B.a9)
D.KE=new A.S(null,null,D.afy,null,null,null,B.z)
D.ajs=new A.Dt("invalid_state")
D.asg=new A.a_(14,18,14,18)
D.aCg=new A.b3(57483,"HeroiconsSolid",null,!1)
D.aEm=new A.b0(D.aCg,22,B.y,null,null,null)
D.aFA=new A.dG(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aL,null,null,B.aL,B.aL,!0,null,null,null,null)
D.bYe=new A.kW(40,40,20,B.t,0,null)
D.bY7=new A.kW(null,32,12,B.t,1,null)
D.azT=new A.bD(1,B.an,D.bY7,null)
D.bww=x([D.bYe,B.ag,D.azT],y.p)
D.bUg=new A.kU(B.by,B.h,B.k,B.u,null,B.c6,null,0,D.bww,null)
D.bY8=new A.kW(null,120,22,B.t,1,null)
D.bYd=new A.kW(null,56,22,B.t,2,null)
D.bYg=new A.kW(null,52,26,B.t,2,null)
D.aIC=x([D.bUg,B.bO,D.bY8,B.V,D.bYd,B.Z,D.bYg],y.p)
D.bxl=x(["1","2","3"],y.s)
D.bw3=x(["4","5","6"],y.s)
D.btS=x(["7","8","9"],y.s)
D.b6S=x(["00","0","del"],y.s)
D.bBZ=x([D.bxl,D.bw3,D.btS,D.b6S],A.B("r<t<c>>"))
D.a2d=new C.a6u("error",null,"",0,null)
D.bQY=new A.V("Cancelado",!1)
D.bR6=new A.V("Expirou",!1)
D.bSl=new A.V("\xc0 espera\u2026",!1)
D.bSO=new A.bX(I.kO,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bTd=new A.bX(B.fK,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bTs=new A.bX(B.m4,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bTv=new A.bX(B.Eg,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bz3=x([],y.E)
D.Hd=new C.Ga("error",null,null,null,D.bz3,"entry",null)
D.auz=new A.pl(B.h9,150,3,null,null)
D.aj6=new A.eK(B.H,null,null,D.auz,null)
D.bXS=new A.bP(null,214,D.aj6,null)
D.bYA=new A.vW(!1,3,!1,null)
D.c1H=new A.P(!0,B.y,null,null,null,null,44,B.F,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c5O=new A.P(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c8S=new A.E("Leste o QR agora",null,B.L,null,null,null,null,null,null,null)
D.c95=new A.E("O qu\xea",null,B.L,null,null,null,null,null,null,null)
D.c9j=new A.E("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.c9p=new A.E("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.kh,null,null,null,null,null,null,null)
D.can=new A.E("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.car=new A.E("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.cbb=new A.E("Ver perfil",null,B.t6,null,null,null,null,null,null,null)
D.cbE=new A.E("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cc9=new A.E("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.ccs=new A.E("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cct=new A.E("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.ccQ=new A.E("Cobrar",null,B.li,null,null,null,null,null,null,null)
D.cht=new A.E("Quem \xe9",null,B.hx,null,null,null,null,null,null,null)
D.cpG=new C.wr("Verificado",!0,null)
D.ad8=new C.wr("Por registar",!1,null)
D.cpH=new C.wr("Sem bilhete pago",!1,null)
D.cpI=new C.wr("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dXO","cWr",()=>{var w=A.a5(16)
return A.dqP(A.b_(B.bg,0.5),w,null,B.t,null,null,B.z)})})()};
(a=>{a["lXWoRYiFIcabuvr+uStgwEnmbIQ="]=a.current})($__dart_deferred_initializers__);