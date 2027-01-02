((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cPh(d,e){return C.dSU(d,e)},
dSU(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cPh=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("create_pay_request",A.S(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cPh)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.cS(A.p(J.i(s,"expires_at")))
p=p==null?null:p.d2()
if(p==null)p=new A.aa(Date.now(),0,!1).df(6e8)
v=new A.ZU(null,new C.axM(r,q,p))
x=1
break}r=r.b(s)?A.p(J.i(s,"result")):"error"
v=new A.ZU(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.ZU("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cPh,w)},
cOs(d){return C.dSb(d)},
dSb(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cOs=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.Q().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aF("cancel_pay_request",A.S(["p_id",d],y.N,s),s),$async$cOs)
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
return A.m($async$cOs,w)},
dUW(d,e){var x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.MQ(0,"pay-request-"+d,B.yU).OL(new C.cRA(e),B.Hv,new G.G4(H.yI,"id",d),"public","pay_requests").Qz(0)},
cUN(d){return C.dW9(d)},
dW9(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cUN=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("pay_request_info",A.S(["p_code",d],y.N,q),q),$async$cUN)
case 7:s=f
if(!y.f.b(s)){v=D.a35
x=1
break}r=A.p(J.i(s,"result"))
q=A.y(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.p(p==null?"":p)
o=A.aB(J.i(s,"amount_cents"))
o=o==null?null:B.l.G(o)
if(o==null)o=0
n=A.y(J.i(s,"description"))
v=new C.a7m(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a35
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cUN,w)},
an6(d){return C.dTk(d)},
dTk(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$an6=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f7("event-pay",d),$async$an6)
case 7:s=f
r=s.a
o=y.N
n=y.z
o=y.f.b(r)?J.h_(r,o,n):A.S(["error","unknown_error"],o,n)
v=o
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.a9(l)
if(o instanceof A.or){q=o
p=q.b
o=y.N
n=y.z
o=y.f.b(p)?J.h_(p,o,n):A.S(["error","unknown_error"],o,n)
v=o
x=1
break}else{o=A.S(["error","network"],y.N,y.z)
v=o
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$an6,w)},
axM:function axM(d,e,f){this.a=d
this.b=e
this.c=f},
cRA:function cRA(d){this.a=d},
a7m:function a7m(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cZI(d){return C.dWX(d)},
dWX(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cZI=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aF("scan_qr",A.S(["p_token",b0],y.N,o),o),$async$cZI)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.HS
x=1
break}o=A.p(J.i(s,"result"))
n=A.y(J.i(s,"scan_id"))
m=A.y(J.i(s,"name"))
l=A.y(J.i(s,"avatar_url"))
r=A.a([],y.E)
k=y.g
j=k.a(J.i(s,"items"))
j=J.ag(j==null?B.aj:j)
while(j.q()){q=j.gD(j)
if(p.b(q)){i=q
h=J.a7(i)
g=h.h(i,"ticket")
f=A.p(h.h(i,"kind"))
e=A.p(h.h(i,"wedding_id"))
d=A.y(h.h(i,"booking_id"))
a0=h.h(i,"event")
a0=A.p(a0==null?"Evento":a0)
a1=h.h(i,"date")
a1=A.cS(A.p(a1==null?"":a1))
a2=A.y(h.h(i,"booking_number"))
a3=A.aB(h.h(i,"people"))
a3=a3==null?null:B.l.G(a3)
a4=J.o(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.y(J.i(g,"status")):null
if(a5){a5=A.aB(J.i(g,"quantity"))
a5=a5==null?null:B.l.G(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cS(A.p(a7==null?"":a7))
a7=a7==null?null:a7.d2()
J.o(h.h(i,"can_charge"),!0)
J.bd(r,new C.aAx(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.y(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dK(p)
p=p===!0?"entry":"profile"}k=A.y(J.i(s,"profile_id"))
v=new C.Gw(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cI){v=D.HS
x=1
break}else{v=D.HS
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cZI,w)},
aYh(d,e){return C.dWW(d,e)},
dWW(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aYh=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.Q().b
p===$&&A.b()
x=10
return A.d(p.aF("scan_booking_arrival",A.S(["p_scan",d,"p_booking",e.c],r,q),q),$async$aYh)
case 10:o=g
x=8
break
case 9:p=$.Q().b
p===$&&A.b()
x=11
return A.d(p.aF("scan_check_in",A.S(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aYh)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.ZS(null,"error")
x=1
break}r=A.p(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cS(A.p(q==null?"":q))
q=q==null?null:q.d2()
v=new A.ZS(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.ZS(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aYh,w)},
aAx:function aAx(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Gw:function Gw(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d6R(d){return B.f.aP(B.k.k(A.hc(d)),2,"0")+":"+B.f.aP(B.k.k(A.fW(d)),2,"0")},
dgQ(d){return new C.Gx(d,null)},
dxn(){return new C.DO(null)},
dE4(d){return new C.FS(d,null)},
dLa(d){var x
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
default:x=A.aXX(d)
break}return x},
dLc(d){var x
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
dLb(d){var x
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
alf:function alf(d,e){this.c=d
this.a=e},
HH:function HH(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Gx:function Gx(d,e){this.c=d
this.a=e},
aQJ:function aQJ(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cBu:function cBu(d,e){this.a=d
this.b=e},
cBv:function cBv(d,e,f){this.a=d
this.b=e
this.c=f},
cBC:function cBC(d){this.a=d},
cBB:function cBB(d){this.a=d},
cBA:function cBA(d){this.a=d},
cBz:function cBz(d){this.a=d},
cBy:function cBy(d,e){this.a=d
this.b=e},
cBw:function cBw(d,e,f){this.a=d
this.b=e
this.c=f},
cBx:function cBx(d){this.a=d},
wO:function wO(d,e,f){this.c=d
this.d=e
this.a=f},
wB:function wB(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bO0:function bO0(){},
DO:function DO(d){this.a=d},
adt:function adt(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bQ7:function bQ7(d,e){this.a=d
this.b=e},
bQ0:function bQ0(d){this.a=d},
bQ1:function bQ1(d){this.a=d},
bQ2:function bQ2(d,e){this.a=d
this.b=e},
bQe:function bQe(d,e){this.a=d
this.b=e},
bQd:function bQd(){},
bQf:function bQf(d,e){this.a=d
this.b=e},
bQ6:function bQ6(d,e){this.a=d
this.b=e},
bQc:function bQc(d){this.a=d},
bQa:function bQa(d){this.a=d},
bQb:function bQb(d,e){this.a=d
this.b=e},
bPZ:function bPZ(){},
bPX:function bPX(d){this.a=d},
bPY:function bPY(d){this.a=d},
bQ_:function bQ_(d){this.a=d},
bQ5:function bQ5(d){this.a=d},
bQg:function bQg(d){this.a=d},
bQ3:function bQ3(d){this.a=d},
bQ4:function bQ4(d,e){this.a=d
this.b=e},
bQ9:function bQ9(){},
bQ8:function bQ8(d){this.a=d},
FS:function FS(d,e){this.c=d
this.a=e},
ahv:function ahv(){this.c=this.a=this.d=null},
cqF:function cqF(d){this.a=d},
cqG:function cqG(d,e){this.a=d
this.b=e},
cqD:function cqD(d){this.a=d},
cqE:function cqE(d){this.a=d},
cqH:function cqH(d){this.a=d},
cqI:function cqI(d){this.a=d},
aRr:function aRr(d,e,f){this.c=d
this.d=e
this.a=f},
cDg:function cDg(d){this.a=d},
cDh:function cDh(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[85]
G=c[123]
H=c[233]
C=a.updateHolder(c[14],C)
D=c[286]
I=c[222]
K=c[287]
L=c[57]
F=c[288]
C.axM.prototype={}
C.a7m.prototype={}
C.aAx.prototype={}
C.Gw.prototype={
gaq(d){return this.c}}
C.alf.prototype={
t(d){var x=null
return A.x(x,this.c,B.o,x,x,$.d1m(),x,x,x,B.cv,x,x,x)}}
C.HH.prototype={
t(d){var x=null,w=A.a([A.U(A.f(this.c,x,x,x,x,B.bV,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.f(v,x,x,x,x,B.bI,x,x))
v=this.e
if(v!=null)w.push(v)
return A.x(x,A.F(w,B.t,B.h,B.i,0,x),B.o,x,x,D.Lp,x,x,x,B.ey,x,x,x)}}
C.Gx.prototype={
P(){return new C.aQJ(A.H(y.N,y.R))}}
C.aQJ.prototype={
Lz(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$Lz=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cZI(u.a.c),$async$Lz)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ad(t).yd("/u/"+A.p(s),null,y.X)
v=new A.aW($.aZ,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Lz,w)},
a52(d,e){var x=e.c
return x==null?"e"+e.b:x},
Se(d,e){return this.aWz(d,e)},
aWz(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Se=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cBu(u,e))
t=d.b
t.toString
x=3
return A.d(C.aYh(t,e),$async$Se)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cBv(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$Se,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.Lz()
return A.cr(null,B.bs,A.bK(!0,A.atv(new C.cBC(x),w,y.A),null,B.a3,!0),!0,null)},
bfy(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bVm
break
case"own_code":x=D.bVB
break
case"not_found":x=D.bUX
break
default:x=D.bVE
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
q=A.a([B.kn,A.b2(r,o?B.Z:B.hh,p,p,96),B.a_,A.f(v,p,p,p,p,B.hN,B.a4,p),B.M,A.f(u,p,p,p,p,D.c8w,B.a4,p)],x)
if(o)B.e.m(q,A.a([B.cT,new A.ap(A.bE(B.tK,new C.cBA(this),p),p)],x))
return q},
b_V(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.F(A.a([new A.cj(r,44,d.d,!1,!0,s),B.a6,A.U(A.w(A.a([A.f(r,s,s,s,s,B.kt,s,s),D.cbF],x),B.H,B.h,B.i),1),B.a7,D.ctD],x),B.t,B.h,B.i,0,s)],x)
if(d.r!=null)B.e.m(w,A.a([B.U,new A.d8(B.b9,s,s,A.aA(new A.ap(A.ho(D.ce8,new C.cBy(this,d),A.ha(s,s,B.u,s,s,s,s,s,s,B.y,s,s,B.ch,s,B.ah,B.bb,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.alf(A.w(w,B.B,B.h,B.i),s)],x)
v=d.e
u=v.length
if(u===0)B.e.m(w,A.a([B.br,D.cce],x))
else for(t=0;t<v.length;v.length===u||(0,A.J)(v),++t)B.e.m(w,this.b86(0,d,v[t]))
return w},
b86(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a52(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
r=A.a([A.f(f.d,n,n,n,n,B.kt,n,n)],x)
q=f.e
if(q!=null)r.push(new A.M(B.me,A.f(B.c3[A.dB(q)-1]+" "+A.av(q)+" "+B.aT[A.aj(q)-1],n,n,n,n,B.J,n,n),n))
r.push(B.ae)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.HH("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.HH("Pessoas",A.p(p),n,n))
q.push(new C.HH("Chegada",n,v?new C.wO("Registada \xe0s "+C.d6R(w),!0,n):D.ae3,n))
B.e.m(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wO(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.ctE
p=v?new C.wO("Registada \xe0s "+C.d6R(w),!0,n):D.ae3
B.e.m(r,A.a([new C.HH("Bilhete",n,q,n),new C.HH("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.M(B.jY,A.f(t,n,n,n,n,B.ks,n,n),n))
i=A.a([B.br,i,B.ao,new C.alf(A.w(r,B.B,B.h,B.i),n)],x)
if(s||k)i.push(B.U)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cBw(o,e,f):n
if(r===m)r=B.zl
else r=A.f(k?"Registar chegada":"Registar entrada",n,n,n,n,B.lG,n,n)
t.push(A.U(A.aA(new A.ap(A.bE(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.af)
x.push(A.U(A.aA(new A.ap(A.ho(D.cfW,new C.cBx(o),A.ha(n,n,B.u,n,n,n,n,n,n,B.y,n,n,n,n,B.ah,B.bb,n,n,n,n)),n),44,n),1))
B.e.m(t,x)}i.push(A.F(t,B.t,B.h,B.i,0,n))
return i}}
C.wO.prototype={
t(d){var x=null,w=this.d,v=w?B.dU:B.eP,u=A.a1(999)
return A.x(x,A.f(this.c,x,x,x,x,A.aK(x,x,w?B.dW:B.c7,x,x,x,x,x,x,x,x,12,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.o,x,x,new A.R(v,x,x,u,x,x,B.z),x,x,x,B.e_,x,x,x)}}
C.wB.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.lx:A.f(x.c,w,w,w,w,B.f1,w,w)
if(x.e)v=new A.ap(A.ho(u,x.d,A.ha(w,w,B.u,w,w,w,w,w,w,B.y,w,w,w,w,B.ah,B.bb,w,w,w,w)),w)
else{v=v?new C.bO0():x.d
v=new A.ap(A.bE(u,v,A.c9(B.R,B.y.cl(0.35),B.u,B.u,w,w,B.ah,w,w,w)),w)}return A.aA(v,52,1/0)}}
C.DO.prototype={
P(){return new C.adt(new A.aJ(B.at,$.ac()))}}
C.adt.prototype={
n(){this.VI()
var x=this.e
x.a0$=$.ac()
x.X$=0
this.a8()},
VI(){var x,w=this,v=w.y
if(v!=null){x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.yh(v)}w.y=null
v=w.z
if(v!=null)v.aK(0)
v=w.Q
if(v!=null)v.aK(0)},
bft(d){this.p(new C.bQ7(this,d))},
Sf(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$Sf=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bQ0(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cPh(s,t.length===0?null:t),$async$Sf)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bQ1(u))
q=r.b
if(q==null){s=r.a
v=u.bkO(s==null?"error":s)
x=1
break}u.p(new C.bQ2(u,q))
u.boy(q)
case 1:return A.l(v,w)}})
return A.m($async$Sf,w)},
boy(d){var x=this
x.VI()
x.y=C.dUW(d.a,x.gbbj())
x.z=A.q7(B.hV,new C.bQe(x,d))
x.Q=A.q7(B.vi,new C.bQf(x,d))},
a5K(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bQ6(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aK(0)
x=w.Q
if(x!=null)x.aK(0)}},
bkO(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hi(!0,new C.bQc(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.R(y.q).f.a3(A.c1(w,w,w,w,w,B.x,w,A.f(x,w,w,w,w,w,w,w),w,B.V,w,w,w,w,w,w,w,w,w,w))},
DH(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$DH=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.hi(!0,new C.bPZ(),t,y.x),$async$DH)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cOs(s.a),$async$DH)
case 6:if(u.c==null){x=1
break}case 4:u.VI()
u.p(new C.bQ_(u))
case 1:return A.l(v,w)}})
return A.m($async$DH,w)},
apA(){this.VI()
this.p(new C.bQ5(this))},
alK(){var x,w=this
if(w.r!=null)if(w.w==="open")w.DH()
else w.apA()
else{x=w.c
x.toString
A.ak(x,!1).iP()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.iM(B.l0,!1,x.gb_S(),"Voltar"),s=A.f(u?"Cobrar":"QR para pagar",w,w,w,w,B.hN,w,w)
return A.bqC(u,A.cr(w,B.bs,A.bK(!0,new A.M(K.Ds,A.w(A.a([new A.d8(B.b9,w,w,t,w),B.U,s,B.br,A.U(u?x.b8g():x.bfX(v),1)],y.p),B.B,B.h,B.i),w),w,B.a3,!0),!0,w),new C.bQg(x),y.K)},
b8g(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bQ3(o),j=$.d1m(),i=y.p
j=A.x(n,A.w(A.a([A.f(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.J,B.a4,n),B.ae,A.br(n,n,n,A.f(E.cPK(m),n,n,n,n,D.c4b,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.aa,n)],i),B.t,B.h,B.i),B.o,n,n,j,n,n,n,D.atA,n,n,n)
m=A.a1(999)
x=A.aX(B.bg,0.5)
m=A.a([j,B.ae,A.x(n,A.F(A.a([D.cbV,B.af,A.U(A.cv(n,B.a8,!1,n,!0,B.x,n,A.cB(),o.e,n,n,n,n,n,2,D.aGU,B.a2,!0,n,!0,n,!1,n,B.aF,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ar,n,n,n,n,n,n,n,n,n,n,n,B.lF,!0,B.az,n,B.hL,n,n,n,n),1)],i),B.t,B.h,B.i,0,n),B.o,n,n,new A.R(B.u,n,x,m,n,n,B.z),n,44,n,B.ch,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bDH[w]
x=B.e.gI(v)==="1"?16:10
u=A.a([],i)
for(t=A.cZ(v,0,j),s=J.ag(t.a),r=t.b,t=new A.b9(s,r,A.v(t).i("b9<1>"));t.q();){q=t.c
q=q>=0?new A.T(r+q,s.gD(s)):A.ai(A.bG())
p=A.a([],i)
if(q.a>0)p.push(B.af)
p.push(k.$1(q.b))
B.e.m(u,p)}B.e.m(m,A.a([new A.bH(n,x,n,n),A.F(u,B.t,B.h,B.i,0,n)],i))}m=A.U(A.db(m,n,B.a3,n,!1,!1),1)
j=o.f
return A.w(A.a([m,B.U,new C.wB("Mostrar o QR para pagar",l?o.galL():n,!1,j,n)],i),B.B,B.h,B.i)},
bfX(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.c9(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.k.aN(h,1e6)
w=""+B.k.aN(x,60)+":"+B.f.aP(B.k.k(B.k.aE(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.T("Pago \xe0s "+C.d6R(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bT_
break
case"cancelled":h=D.bSR
break
default:h=D.bUn
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bQ9()
q=j.c
q.toString
q=A.mz(q,!1).a_(0,$.b8(),y.D).b
p=q==null?i:q.x
q=$.d1m()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.f(B.f.B(p),i,i,i,i,B.kt,B.a4,i))
n.push(new A.M(B.me,A.f(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.J,B.a4,i),i))
n.push(B.U)
if(g)n.push(D.c_2)
else{m=A.a1(16)
l=A.aX(B.bg,0.5)
k=f?1:0.15
n.push(A.x(i,A.f_(A.bse(B.u,A.km("/pagar/"+d.b),B.yL,B.yM,B.a3,"QR para pagar "+E.cPK(j.d),186),k),B.o,i,i,new A.R(B.u,i,l,m,i,i,B.z),i,i,i,B.cv,i,i,i))}n.push(B.U)
n.push(A.f(E.cPK(j.d),i,i,i,i,B.hN,i,i))
n.push(B.aB)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.f(m,i,i,i,i,B.J,B.a4,i))
if(f)B.e.m(n,A.a([B.ae,D.ctF],o))
q=A.x(i,A.w(n,B.t,B.h,B.i),B.o,i,i,q,i,i,i,B.cv,i,i,i)
n=A.br(i,i,i,h.$2("Estado",new C.wO(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.aa,i)
h=A.a([A.U(A.db(A.a([q,B.aE,n,h.$2("Expira em",A.f(f?w:"\u2014",i,i,i,i,B.bI,i,i))],o),i,B.a3,i,!1,!1),1),B.U],o)
if(f)h.push(new C.wB("Cancelar cobran\xe7a",j.gb_T(),!0,!1,i))
else if(g)B.e.m(h,A.a([new C.wB("Nova cobran\xe7a",j.gbab(),!1,!1,i),B.ae,new C.wB("Fechar",new C.bQ8(j),!0,!1,i)],o))
else h.push(new C.wB("Mostrar outro QR",j.galL(),!1,j.f,i))
return A.w(h,B.B,B.h,B.i)}}
C.FS.prototype={
P(){return new C.ahv()}}
C.ahv.prototype={
af(){this.au()
this.Jf()},
Jf(){var x=0,w=A.n(y.H),v=this,u
var $async$Jf=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.cqF(v))
x=2
return A.d(C.cUN(v.a.c),$async$Jf)
case 2:u=e
if(v.c!=null)v.p(new C.cqG(v,u))
return A.l(null,w)}})
return A.m($async$Jf,w)},
aU6(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.oz("",d.c,"pay_request",d.d/100,x,x,new C.cqD(this),!1,new C.cqE(d),B.WL,x,w,C.dTn(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.Vx(this.aU6(t),u)
x=s?"Pagar":C.dLc(t.a)
if(s)s=D.aKc
else{s=t.a
w=y.p
v=A.a([A.c2(A.Ef(s==="paid"?B.fT:B.oa,3,u,120),u,u),B.U,A.f(C.dLb(s),u,u,u,u,B.jx,B.a4,u),B.bd],w)
if(s==="error")B.e.m(v,A.a([new C.wB("Tentar outra vez",this.gb_U(),!1,!1,u),B.ae,new C.wB("Fechar",new C.cqH(d),!0,!1,u)],w))
else v.push(new C.wB("OK",new C.cqI(d),!1,!1,u))
s=v}return new C.aRr(x,s,u)}}
C.aRr.prototype={
t(d){var x=null,w=A.aO(d,x,y.w).w,v=A.U(A.d0(B.bv,x,B.a2,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cDg(d),x,x,x,x,x,x,!1,B.b0),1),u=y.p,t=A.a([A.c2(A.x(x,x,B.o,x,x,new A.R(F.MF,x,x,A.a1(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aE,A.F(A.a([A.U(A.f(this.c,x,x,x,x,B.aY,x,x),1),A.iM(B.hx,!1,new C.cDh(d),"Fechar")],u),B.t,B.h,B.i,0,x),B.a_],u)
B.e.m(t,this.d)
return A.hZ(!1,B.aS,!0,x,A.w(A.a([v,A.x(x,A.w(t,B.B,B.h,B.I),B.o,x,x,F.Lu,x,x,x,new A.Z(20,10,20,20+w.r.d),x,x,1/0)],u),B.t,B.jl,B.i),B.o,x,0,x,x,x,x,x,B.h1)}}
var z=a.updateTypes(["E<~>()","~()","G(K,le<Gw>)","~(c)","c(c)"])
C.cRA.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:161}
C.cBu.prototype={
$0(){var x=this.a
return x.f=x.a52(0,this.b)},
$S:0}
C.cBv.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a52(0,this.b),this.c)},
$S:0}
C.cBC.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.c_S
x=y.p
w=A.a([A.F(A.a([A.iM(B.l0,!1,new C.cBB(d),"Voltar")],x),B.t,B.h,B.i,0,null)],x)
v=u.a==="ok"
if(v)B.e.m(w,A.a([B.U,D.ckM,B.br],x))
else w.push(B.a_)
x=this.a
if(!v)B.e.m(w,x.bfy(u))
else B.e.m(w,x.b_V(u))
return A.db(w,null,B.OG,null,!1,!1)},
$S:z+2}
C.cBB.prototype={
$0(){return A.ak(this.a,!1).iP()},
$S:0}
C.cBA.prototype={
$0(){var x=this.a
return x.p(new C.cBz(x))},
$S:0}
C.cBz.prototype={
$0(){var x=this.a
return x.d=x.Lz()},
$S:0}
C.cBy.prototype={
$0(){var x=this.a.c
x.toString
return A.ad(x).ag("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cBw.prototype={
$0(){return this.a.Se(this.b,this.c)},
$S:0}
C.cBx.prototype={
$0(){var x=this.a.c
x.toString
return A.ad(x).ag("/cobrar",null,y.X)},
$S:0}
C.bO0.prototype={
$0(){},
$S:0}
C.bQ7.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.k.aN(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dk(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bQ0.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bQ1.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bQ2.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bQe.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.fK(new A.aa(Date.now(),0,!1)))x.a5K("expired")
else x.p(new C.bQd())},
$S:56}
C.bQd.prototype={
$0(){},
$S:0}
C.bQf.prototype={
$1(d){return this.aFM(d)},
aFM(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.an6(A.S(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.i(t,"state"),"paid"))s.a5K("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:514}
C.bQ6.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bQc.prototype={
$1(d){var x=null
return new A.f4(D.cc8,D.cfy,A.a([new A.ap(A.cW(B.ni,x,x,new C.bQa(d),x,x),x),new A.ap(A.bE(D.cdl,new C.bQb(this.a,d),x),x)],y.p),x)},
$S:20}
C.bQa.prototype={
$0(){return A.ak(this.a,!1).bn()},
$S:0}
C.bQb.prototype={
$0(){A.ak(this.b,!1).bn()
var x=this.a.c
x.toString
A.ad(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
C.bPZ.prototype={
$1(d){var x=null
return new A.f4(D.cfc,D.ceD,A.a([new A.ap(A.cW(D.cfx,x,x,new C.bPX(d),x,x),x),new A.ap(A.bE(D.cdh,new C.bPY(d),x),x)],y.p),x)},
$S:20}
C.bPX.prototype={
$0(){return A.ak(this.a,!1).al(!1)},
$S:0}
C.bPY.prototype={
$0(){return A.ak(this.a,!1).al(!0)},
$S:0}
C.bQ_.prototype={
$0(){return this.a.r=null},
$S:0}
C.bQ5.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kO(0,B.kp)},
$S:0}
C.bQg.prototype={
$2(d,e){if(!d)this.a.alK()},
$S:163}
C.bQ3.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a1(16),t=A.a1(16)
return A.U(A.br(x,!0,x,A.hZ(!1,B.aS,!0,x,A.fx(!1,t,!0,A.aA(A.c2(w?D.aFI:A.f(d,x,x,x,x,B.nh,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bQ4(this.a,d),x,x,x,x,x,x,x),B.o,B.u,0,x,x,new A.fH(u,D.Lc),x,x,B.dl),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.aa,x),1)},
$S:115}
C.bQ4.prototype={
$0(){return this.a.bft(this.b)},
$S:0}
C.bQ9.prototype={
$2(d,e){var x=null
return A.x(x,A.F(A.a([A.U(A.f(d,x,x,x,x,B.bV,x,x),1),e],y.p),B.t,B.h,B.i,0,x),B.o,x,x,D.Lp,x,x,x,B.cf,x,x,x)},
$S:1435}
C.bQ8.prototype={
$0(){var x=this.a.c
x.toString
return A.ak(x,!1).iP()},
$S:0}
C.cqF.prototype={
$0(){return this.a.d=null},
$S:0}
C.cqG.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cqD.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aG2(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aG2(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.an6(A.S(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a7(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.akW)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b2A(A.p(t)))
v=A.cUO(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:150}
C.cqE.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.ph
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.an6(A.S(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.T(r.o(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1436}
C.cqH.prototype={
$0(){return A.hR(this.a,!0)},
$S:0}
C.cqI.prototype={
$0(){return A.hR(this.a,!0)},
$S:0}
C.cDg.prototype={
$0(){return A.hR(this.a,!0)},
$S:0}
C.cDh.prototype={
$0(){return A.hR(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dTn","dLa",4)
var u
w(u=C.adt.prototype,"galL","Sf",0)
v(u,"gbbj","a5K",3)
w(u,"gb_T","DH",0)
w(u,"gbab","apA",1)
w(u,"gb_S","alK",1)
w(C.ahv.prototype,"gb_U","Jf",0)})();(function inheritance(){var x=a.inheritMany
x(A.O,[C.axM,C.a7m,C.aAx,C.Gw])
x(A.bw,[C.cRA,C.bQe,C.bQf,C.bQc,C.bPZ,C.bQ3,C.cqD])
x(A.G,[C.alf,C.HH,C.wO,C.wB,C.aRr])
x(A.I,[C.Gx,C.DO,C.FS])
x(A.Y,[C.aQJ,C.adt,C.ahv])
x(A.bP,[C.cBu,C.cBv,C.cBB,C.cBA,C.cBz,C.cBy,C.cBw,C.cBx,C.bO0,C.bQ7,C.bQ0,C.bQ1,C.bQ2,C.bQd,C.bQ6,C.bQa,C.bQb,C.bPX,C.bPY,C.bQ_,C.bQ5,C.bQ4,C.bQ8,C.cqF,C.cqG,C.cqE,C.cqH,C.cqI,C.cDg,C.cDh])
x(A.cq,[C.cBC,C.bQg,C.bQ9])})()
A.bz(b.typeUniverse,JSON.parse('{"alf":{"G":[],"e":[],"h":[]},"HH":{"G":[],"e":[],"h":[]},"Gx":{"I":[],"e":[],"h":[]},"aQJ":{"Y":["Gx"]},"wO":{"G":[],"e":[],"h":[]},"wB":{"G":[],"e":[],"h":[]},"DO":{"I":[],"e":[],"h":[]},"adt":{"Y":["DO"]},"FS":{"I":[],"e":[],"h":[]},"ahv":{"Y":["FS"]},"aRr":{"G":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.A
return{D:x("cF"),E:x("r<aAx>"),s:x("r<c>"),p:x("r<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dN"),K:x("O"),y:x("a7m"),m:x("oA"),k:x("+(c,bq)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,axM?)"),A:x("Gw"),N:x("c"),v:x("aW<Gw>"),q:x("di"),x:x("B"),z:x("@"),g:x("t<@>?"),X:x("O?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Lc=new A.be(B.bg,0.5,B.ai,-1)
D.agG=new A.dP(D.Lc,B.ab,B.ab,B.ab)
D.Lp=new A.R(null,null,D.agG,null,null,null,B.z)
D.akW=new A.DT("invalid_state")
D.atA=new A.Z(14,18,14,18)
D.aDy=new A.b4(57483,"HeroiconsSolid",null,!1)
D.aFI=new A.aY(D.aDy,22,B.y,null,null,null)
D.aGU=new A.dG(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aJ,null,null,B.aJ,B.aJ,!0,null,null,null,null)
D.c_w=new A.l2(40,40,20,B.u,0,null)
D.c_p=new A.l2(null,32,12,B.u,1,null)
D.aBh=new A.bs(1,B.ak,D.c_p,null)
D.byd=x([D.c_w,B.a6,D.aBh],y.p)
D.bWo=new A.kE(B.bw,B.h,B.i,B.t,null,B.c0,null,0,D.byd,null)
D.c_q=new A.l2(null,120,22,B.u,1,null)
D.c_v=new A.l2(null,56,22,B.u,2,null)
D.c_y=new A.l2(null,52,26,B.u,2,null)
D.aKc=x([D.bWo,B.br,D.c_q,B.U,D.c_v,B.a_,D.c_y],y.p)
D.bz1=x(["1","2","3"],y.s)
D.bxM=x(["4","5","6"],y.s)
D.bvz=x(["7","8","9"],y.s)
D.b8s=x(["00","0","del"],y.s)
D.bDH=x([D.bz1,D.bxM,D.bvz,D.b8s],A.A("r<t<c>>"))
D.a35=new C.a7m("error",null,"",0,null)
D.bSR=new A.T("Cancelado",!1)
D.bT_=new A.T("Expirou",!1)
D.bUn=new A.T("\xc0 espera\u2026",!1)
D.bUX=new A.bT(I.l7,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bVm=new A.bT(B.fW,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bVB=new A.bT(B.ox,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bVE=new A.bT(B.EH,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bAQ=x([],y.E)
D.HS=new C.Gw("error",null,null,null,D.bAQ,"entry",null)
D.avU=new A.n_(B.fT,150,3,null,null)
D.akx=new A.ed(B.F,null,null,D.avU,null)
D.c_2=new A.bH(null,214,D.akx,null)
D.c_S=new A.yP(!1,3,null)
D.c4b=new A.P(!0,B.y,null,null,null,null,44,B.D,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c8w=new A.P(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cbF=new A.D("Leste o QR agora",null,B.J,null,null,null,null,null,null,null)
D.cbV=new A.D("O qu\xea",null,B.J,null,null,null,null,null,null,null)
D.cc8=new A.D("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.cce=new A.D("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.jz,null,null,null,null,null,null,null)
D.cdh=new A.D("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.cdl=new A.D("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.ce8=new A.D("Ver perfil",null,B.pA,null,null,null,null,null,null,null)
D.ceD=new A.D("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cfc=new A.D("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cfx=new A.D("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cfy=new A.D("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cfW=new A.D("Cobrar",null,B.lG,null,null,null,null,null,null,null)
D.ckM=new A.D("Quem \xe9",null,B.hN,null,null,null,null,null,null,null)
D.ctD=new C.wO("Verificado",!0,null)
D.ae3=new C.wO("Por registar",!1,null)
D.ctE=new C.wO("Sem bilhete pago",!1,null)
D.ctF=new C.wO("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e3B","d1m",()=>{var w=A.a1(16)
return A.dx8(A.aX(B.bg,0.5),w,null,B.u,null,null,B.z)})})()};
(a=>{a["vSF+9ma4hfvEZQG3aRNBE42KFbg="]=a.current})($__dart_deferred_initializers__);