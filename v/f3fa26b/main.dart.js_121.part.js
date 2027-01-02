((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cPl(d,e){return C.dSX(d,e)},
dSX(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cPl=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aG("create_pay_request",A.S(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cPl)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.cS(A.p(J.i(s,"expires_at")))
p=p==null?null:p.d2()
if(p==null)p=new A.aa(Date.now(),0,!1).df(6e8)
v=new A.ZV(null,new C.axQ(r,q,p))
x=1
break}r=r.b(s)?A.p(J.i(s,"result")):"error"
v=new A.ZV(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.ZV("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cPl,w)},
cOw(d){return C.dSe(d)},
dSe(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cOw=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.Q().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aG("cancel_pay_request",A.S(["p_id",d],y.N,s),s),$async$cOw)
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
return A.m($async$cOw,w)},
dUZ(d,e){var x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.MS(0,"pay-request-"+d,B.yV).OL(new C.cRE(e),B.Ht,new G.G2(H.yJ,"id",d),"public","pay_requests").Qz(0)},
cUR(d){return C.dWc(d)},
dWc(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cUR=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aG("pay_request_info",A.S(["p_code",d],y.N,q),q),$async$cUR)
case 7:s=f
if(!y.f.b(s)){v=D.a34
x=1
break}r=A.p(J.i(s,"result"))
q=A.y(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.p(p==null?"":p)
o=A.aB(J.i(s,"amount_cents"))
o=o==null?null:B.l.G(o)
if(o==null)o=0
n=A.y(J.i(s,"description"))
v=new C.a7r(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a34
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cUR,w)},
an9(d){return C.dTn(d)},
dTn(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$an9=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f6("event-pay",d),$async$an9)
case 7:s=f
r=s.a
o=y.N
n=y.z
o=y.f.b(r)?J.h0(r,o,n):A.S(["error","unknown_error"],o,n)
v=o
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.a9(l)
if(o instanceof A.os){q=o
p=q.b
o=y.N
n=y.z
o=y.f.b(p)?J.h0(p,o,n):A.S(["error","unknown_error"],o,n)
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
return A.m($async$an9,w)},
axQ:function axQ(d,e,f){this.a=d
this.b=e
this.c=f},
cRE:function cRE(d){this.a=d},
a7r:function a7r(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cZK(d){return C.dWZ(d)},
dWZ(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cZK=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aG("scan_qr",A.S(["p_token",b0],y.N,o),o),$async$cZK)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.HP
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
J.bd(r,new C.aAB(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.y(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dI(p)
p=p===!0?"entry":"profile"}k=A.y(J.i(s,"profile_id"))
v=new C.Gu(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cI){v=D.HP
x=1
break}else{v=D.HP
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cZK,w)},
aYl(d,e){return C.dWY(d,e)},
dWY(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aYl=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.Q().b
p===$&&A.b()
x=10
return A.d(p.aG("scan_booking_arrival",A.S(["p_scan",d,"p_booking",e.c],r,q),q),$async$aYl)
case 10:o=g
x=8
break
case 9:p=$.Q().b
p===$&&A.b()
x=11
return A.d(p.aG("scan_check_in",A.S(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aYl)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.ZT(null,"error")
x=1
break}r=A.p(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cS(A.p(q==null?"":q))
q=q==null?null:q.d2()
v=new A.ZT(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.ZT(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aYl,w)},
aAB:function aAB(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Gu:function Gu(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d6S(d){return B.f.aP(B.k.k(A.hc(d)),2,"0")+":"+B.f.aP(B.k.k(A.fX(d)),2,"0")},
dgP(d){return new C.Gv(d,null)},
dxp(){return new C.DN(null)},
dE6(d){return new C.FQ(d,null)},
dLe(d){var x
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
default:x=A.aY0(d)
break}return x},
dLg(d){var x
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
dLf(d){var x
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
ali:function ali(d,e){this.c=d
this.a=e},
HE:function HE(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Gv:function Gv(d,e){this.c=d
this.a=e},
aQN:function aQN(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cBy:function cBy(d,e){this.a=d
this.b=e},
cBz:function cBz(d,e,f){this.a=d
this.b=e
this.c=f},
cBG:function cBG(d){this.a=d},
cBF:function cBF(d){this.a=d},
cBE:function cBE(d){this.a=d},
cBD:function cBD(d){this.a=d},
cBC:function cBC(d,e){this.a=d
this.b=e},
cBA:function cBA(d,e,f){this.a=d
this.b=e
this.c=f},
cBB:function cBB(d){this.a=d},
wN:function wN(d,e,f){this.c=d
this.d=e
this.a=f},
wA:function wA(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bO4:function bO4(){},
DN:function DN(d){this.a=d},
adx:function adx(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bQb:function bQb(d,e){this.a=d
this.b=e},
bQ4:function bQ4(d){this.a=d},
bQ5:function bQ5(d){this.a=d},
bQ6:function bQ6(d,e){this.a=d
this.b=e},
bQi:function bQi(d,e){this.a=d
this.b=e},
bQh:function bQh(){},
bQj:function bQj(d,e){this.a=d
this.b=e},
bQa:function bQa(d,e){this.a=d
this.b=e},
bQg:function bQg(d){this.a=d},
bQe:function bQe(d){this.a=d},
bQf:function bQf(d,e){this.a=d
this.b=e},
bQ2:function bQ2(){},
bQ0:function bQ0(d){this.a=d},
bQ1:function bQ1(d){this.a=d},
bQ3:function bQ3(d){this.a=d},
bQ9:function bQ9(d){this.a=d},
bQk:function bQk(d){this.a=d},
bQ7:function bQ7(d){this.a=d},
bQ8:function bQ8(d,e){this.a=d
this.b=e},
bQd:function bQd(){},
bQc:function bQc(d){this.a=d},
FQ:function FQ(d,e){this.c=d
this.a=e},
ahy:function ahy(){this.c=this.a=this.d=null},
cqJ:function cqJ(d){this.a=d},
cqK:function cqK(d,e){this.a=d
this.b=e},
cqH:function cqH(d){this.a=d},
cqI:function cqI(d){this.a=d},
cqL:function cqL(d){this.a=d},
cqM:function cqM(d){this.a=d},
aRv:function aRv(d,e,f){this.c=d
this.d=e
this.a=f},
cDk:function cDk(d){this.a=d},
cDl:function cDl(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[84]
G=c[121]
H=c[229]
C=a.updateHolder(c[14],C)
D=c[282]
I=c[218]
K=c[283]
L=c[56]
F=c[284]
C.axQ.prototype={}
C.a7r.prototype={}
C.aAB.prototype={}
C.Gu.prototype={
gaq(d){return this.c}}
C.ali.prototype={
t(d){var x=null
return A.x(x,this.c,B.o,x,x,$.d1o(),x,x,x,B.cv,x,x,x)}}
C.HE.prototype={
t(d){var x=null,w=A.a([A.U(A.f(this.c,x,x,x,x,B.bW,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.f(v,x,x,x,x,B.bI,x,x))
v=this.e
if(v!=null)w.push(v)
return A.x(x,A.F(w,B.t,B.h,B.j,0,x),B.o,x,x,D.Ln,x,x,x,B.ey,x,x,x)}}
C.Gv.prototype={
O(){return new C.aQN(A.H(y.N,y.R))}}
C.aQN.prototype={
LC(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$LC=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cZK(u.a.c),$async$LC)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.af(t).ye("/u/"+A.p(s),null,y.X)
v=new A.aW($.aZ,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$LC,w)},
a52(d,e){var x=e.c
return x==null?"e"+e.b:x},
Sf(d,e){return this.aWJ(d,e)},
aWJ(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Sf=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cBy(u,e))
t=d.b
t.toString
x=3
return A.d(C.aYl(t,e),$async$Sf)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cBz(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$Sf,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.LC()
return A.cq(null,B.bs,A.bJ(!0,A.atA(new C.cBG(x),w,y.A),null,B.a3,!0),!0,null)},
bfJ(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bVo
break
case"own_code":x=D.bVD
break
case"not_found":x=D.bUZ
break
default:x=D.bVG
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
q=A.a([B.lx,A.b2(r,o?B.Z:B.hh,p,p,96),B.a_,A.f(v,p,p,p,p,B.hN,B.a4,p),B.M,A.f(u,p,p,p,p,D.c8y,B.a4,p)],x)
if(o)B.e.n(q,A.a([B.cS,new A.ap(A.bG(B.tH,new C.cBE(this),p),p)],x))
return q},
b04(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.F(A.a([new A.ch(r,44,d.d,!1,!0,s),B.a6,A.U(A.w(A.a([A.f(r,s,s,s,s,B.kr,s,s),D.cbH],x),B.H,B.h,B.j),1),B.a7,D.ctC],x),B.t,B.h,B.j,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.V,new A.d8(B.b9,s,s,A.az(new A.ap(A.hp(D.cea,new C.cBC(this,d),A.ha(s,s,B.u,s,s,s,s,s,s,B.y,s,s,B.ch,s,B.ah,B.ba,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ali(A.w(w,B.B,B.h,B.j),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.br,D.ccg],x))
else for(t=0;t<v.length;v.length===u||(0,A.J)(v),++t)B.e.n(w,this.b8h(0,d,v[t]))
return w},
b8h(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a52(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
r=A.a([A.f(f.d,n,n,n,n,B.kr,n,n)],x)
q=f.e
if(q!=null)r.push(new A.M(B.md,A.f(B.c8[A.dG(q)-1]+" "+A.aw(q)+" "+B.aV[A.aj(q)-1],n,n,n,n,B.J,n,n),n))
r.push(B.ac)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.HE("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.HE("Pessoas",A.p(p),n,n))
q.push(new C.HE("Chegada",n,v?new C.wN("Registada \xe0s "+C.d6S(w),!0,n):D.ae3,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wN(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.ctD
p=v?new C.wN("Registada \xe0s "+C.d6S(w),!0,n):D.ae3
B.e.n(r,A.a([new C.HE("Bilhete",n,q,n),new C.HE("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.M(B.jY,A.f(t,n,n,n,n,B.kq,n,n),n))
i=A.a([B.br,i,B.ao,new C.ali(A.w(r,B.B,B.h,B.j),n)],x)
if(s||k)i.push(B.V)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cBA(o,e,f):n
if(r===m)r=B.zm
else r=A.f(k?"Registar chegada":"Registar entrada",n,n,n,n,B.lG,n,n)
t.push(A.U(A.az(new A.ap(A.bG(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.af)
x.push(A.U(A.az(new A.ap(A.hp(D.cfY,new C.cBB(o),A.ha(n,n,B.u,n,n,n,n,n,n,B.y,n,n,n,n,B.ah,B.ba,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.F(t,B.t,B.h,B.j,0,n))
return i}}
C.wN.prototype={
t(d){var x=null,w=this.d,v=w?B.dT:B.eQ,u=A.a1(999)
return A.x(x,A.f(this.c,x,x,x,x,A.aK(x,x,w?B.dV:B.cb,x,x,x,x,x,x,x,x,12,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.o,x,x,new A.R(v,x,x,u,x,x,B.z),x,x,x,B.dZ,x,x,x)}}
C.wA.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.lw:A.f(x.c,w,w,w,w,B.f2,w,w)
if(x.e)v=new A.ap(A.hp(u,x.d,A.ha(w,w,B.u,w,w,w,w,w,w,B.y,w,w,w,w,B.ah,B.ba,w,w,w,w)),w)
else{v=v?new C.bO4():x.d
v=new A.ap(A.bG(u,v,A.ca(B.R,B.y.cm(0.35),B.u,B.u,w,w,B.ah,w,w,w)),w)}return A.az(v,52,1/0)}}
C.DN.prototype={
O(){return new C.adx(new A.aJ(B.at,$.ab()))}}
C.adx.prototype={
m(){this.VJ()
var x=this.e
x.a_$=$.ab()
x.X$=0
this.a9()},
VJ(){var x,w=this,v=w.y
if(v!=null){x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.yi(v)}w.y=null
v=w.z
if(v!=null)v.aL(0)
v=w.Q
if(v!=null)v.aL(0)},
bfE(d){this.p(new C.bQb(this,d))},
Sg(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$Sg=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bQ4(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cPl(s,t.length===0?null:t),$async$Sg)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bQ5(u))
q=r.b
if(q==null){s=r.a
v=u.bl_(s==null?"error":s)
x=1
break}u.p(new C.bQ6(u,q))
u.boM(q)
case 1:return A.l(v,w)}})
return A.m($async$Sg,w)},
boM(d){var x=this
x.VJ()
x.y=C.dUZ(d.a,x.gbbu())
x.z=A.q9(B.hV,new C.bQi(x,d))
x.Q=A.q9(B.vi,new C.bQj(x,d))},
a5K(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bQa(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aL(0)
x=w.Q
if(x!=null)x.aL(0)}},
bl_(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hi(!0,new C.bQg(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.P(y.q).f.a3(A.c2(w,w,w,w,w,B.x,w,A.f(x,w,w,w,w,w,w,w),w,B.U,w,w,w,w,w,w,w,w,w,w))},
DJ(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$DJ=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.hi(!0,new C.bQ2(),t,y.x),$async$DJ)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cOw(s.a),$async$DJ)
case 6:if(u.c==null){x=1
break}case 4:u.VJ()
u.p(new C.bQ3(u))
case 1:return A.l(v,w)}})
return A.m($async$DJ,w)},
apG(){this.VJ()
this.p(new C.bQ9(this))},
alP(){var x,w=this
if(w.r!=null)if(w.w==="open")w.DJ()
else w.apG()
else{x=w.c
x.toString
A.ak(x,!1).iP()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.j2(B.l_,!1,x.gb01(),"Voltar"),s=A.f(u?"Cobrar":"QR para pagar",w,w,w,w,B.hN,w,w)
return A.bqG(u,A.cq(w,B.bs,A.bJ(!0,new A.M(K.Dq,A.w(A.a([new A.d8(B.b9,w,w,t,w),B.V,s,B.br,A.U(u?x.b8r():x.bg7(v),1)],y.p),B.B,B.h,B.j),w),w,B.a3,!0),!0,w),new C.bQk(x),y.K)},
b8r(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bQ7(o),j=$.d1o(),i=y.p
j=A.x(n,A.w(A.a([A.f(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.J,B.a4,n),B.ac,A.br(n,n,n,A.f(E.cPO(m),n,n,n,n,D.c4d,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.aa,n)],i),B.t,B.h,B.j),B.o,n,n,j,n,n,n,D.atA,n,n,n)
m=A.a1(999)
x=A.aX(B.bg,0.5)
m=A.a([j,B.ac,A.x(n,A.F(A.a([D.cbX,B.af,A.U(A.cu(n,B.a8,!1,n,!0,B.x,n,A.cC(),o.e,n,n,n,n,n,2,D.aGW,B.a2,!0,n,!0,n,!1,n,B.aF,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.aq,n,n,n,n,n,n,n,n,n,n,n,B.lF,!0,B.az,n,B.hL,n,n,n,n),1)],i),B.t,B.h,B.j,0,n),B.o,n,n,new A.R(B.u,n,x,m,n,n,B.z),n,44,n,B.ch,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bDJ[w]
x=B.e.gI(v)==="1"?16:10
u=A.a([],i)
for(t=A.d_(v,0,j),s=J.ag(t.a),r=t.b,t=new A.b8(s,r,A.v(t).i("b8<1>"));t.q();){q=t.c
q=q>=0?new A.T(r+q,s.gD(s)):A.ah(A.bE())
p=A.a([],i)
if(q.a>0)p.push(B.af)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bH(n,x,n,n),A.F(u,B.t,B.h,B.j,0,n)],i))}m=A.U(A.d7(m,n,B.a3,n,!1,!1),1)
j=o.f
return A.w(A.a([m,B.V,new C.wA("Mostrar o QR para pagar",l?o.galQ():n,!1,j,n)],i),B.B,B.h,B.j)},
bg7(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.ce(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.k.aO(h,1e6)
w=""+B.k.aO(x,60)+":"+B.f.aP(B.k.k(B.k.aE(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.T("Pago \xe0s "+C.d6S(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bT0
break
case"cancelled":h=D.bSS
break
default:h=D.bUp
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bQd()
q=j.c
q.toString
q=A.my(q,!1).a0(0,$.b9(),y.D).b
p=q==null?i:q.x
q=$.d1o()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.f(B.f.B(p),i,i,i,i,B.kr,B.a4,i))
n.push(new A.M(B.md,A.f(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.J,B.a4,i),i))
n.push(B.V)
if(g)n.push(D.c_5)
else{m=A.a1(16)
l=A.aX(B.bg,0.5)
k=f?1:0.15
n.push(A.x(i,A.fc(A.bsi(B.u,A.km("/pagar/"+d.b),B.yM,B.yN,B.a3,"QR para pagar "+E.cPO(j.d),186),k),B.o,i,i,new A.R(B.u,i,l,m,i,i,B.z),i,i,i,B.cv,i,i,i))}n.push(B.V)
n.push(A.f(E.cPO(j.d),i,i,i,i,B.hN,i,i))
n.push(B.aB)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.f(m,i,i,i,i,B.J,B.a4,i))
if(f)B.e.n(n,A.a([B.ac,D.ctE],o))
q=A.x(i,A.w(n,B.t,B.h,B.j),B.o,i,i,q,i,i,i,B.cv,i,i,i)
n=A.br(i,i,i,h.$2("Estado",new C.wN(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.aa,i)
h=A.a([A.U(A.d7(A.a([q,B.aE,n,h.$2("Expira em",A.f(f?w:"\u2014",i,i,i,i,B.bI,i,i))],o),i,B.a3,i,!1,!1),1),B.V],o)
if(f)h.push(new C.wA("Cancelar cobran\xe7a",j.gb02(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wA("Nova cobran\xe7a",j.gbam(),!1,!1,i),B.ac,new C.wA("Fechar",new C.bQc(j),!0,!1,i)],o))
else h.push(new C.wA("Mostrar outro QR",j.galQ(),!1,j.f,i))
return A.w(h,B.B,B.h,B.j)}}
C.FQ.prototype={
O(){return new C.ahy()}}
C.ahy.prototype={
af(){this.ar()
this.Ji()},
Ji(){var x=0,w=A.n(y.H),v=this,u
var $async$Ji=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.cqJ(v))
x=2
return A.d(C.cUR(v.a.c),$async$Ji)
case 2:u=e
if(v.c!=null)v.p(new C.cqK(v,u))
return A.l(null,w)}})
return A.m($async$Ji,w)},
aUg(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.oA("",d.c,"pay_request",d.d/100,x,x,new C.cqH(this),!1,new C.cqI(d),B.WJ,x,w,C.dTq(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.Vx(this.aUg(t),u)
x=s?"Pagar":C.dLg(t.a)
if(s)s=D.aKd
else{s=t.a
w=y.p
v=A.a([A.c1(A.Ee(s==="paid"?B.fR:B.o9,3,u,120),u,u),B.V,A.f(C.dLf(s),u,u,u,u,B.jx,B.a4,u),B.bd],w)
if(s==="error")B.e.n(v,A.a([new C.wA("Tentar outra vez",this.gb03(),!1,!1,u),B.ac,new C.wA("Fechar",new C.cqL(d),!0,!1,u)],w))
else v.push(new C.wA("OK",new C.cqM(d),!1,!1,u))
s=v}return new C.aRv(x,s,u)}}
C.aRv.prototype={
t(d){var x=null,w=A.aO(d,x,y.w).w,v=A.U(A.d0(B.bv,x,B.a2,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cDk(d),x,x,x,x,x,x,!1,B.b0),1),u=y.p,t=A.a([A.c1(A.x(x,x,B.o,x,x,new A.R(F.ME,x,x,A.a1(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aE,A.F(A.a([A.U(A.f(this.c,x,x,x,x,B.aY,x,x),1),A.j2(B.hx,!1,new C.cDl(d),"Fechar")],u),B.t,B.h,B.j,0,x),B.a_],u)
B.e.n(t,this.d)
return A.i_(!1,B.aS,!0,x,A.w(A.a([v,A.x(x,A.w(t,B.B,B.h,B.I),B.o,x,x,F.Lt,x,x,x,new A.Z(20,10,20,20+w.r.d),x,x,1/0)],u),B.t,B.jk,B.j),B.o,x,0,x,x,x,x,x,B.h_)}}
var z=a.updateTypes(["E<~>()","~()","G(K,lf<Gu>)","~(c)","c(c)"])
C.cRE.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:152}
C.cBy.prototype={
$0(){var x=this.a
return x.f=x.a52(0,this.b)},
$S:0}
C.cBz.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a52(0,this.b),this.c)},
$S:0}
C.cBG.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.c_V
x=y.p
w=A.a([A.F(A.a([A.j2(B.l_,!1,new C.cBF(d),"Voltar")],x),B.t,B.h,B.j,0,null)],x)
v=u.a==="ok"
if(v)B.e.n(w,A.a([B.V,D.ckO,B.br],x))
else w.push(B.a_)
x=this.a
if(!v)B.e.n(w,x.bfJ(u))
else B.e.n(w,x.b04(u))
return A.d7(w,null,B.OE,null,!1,!1)},
$S:z+2}
C.cBF.prototype={
$0(){return A.ak(this.a,!1).iP()},
$S:0}
C.cBE.prototype={
$0(){var x=this.a
return x.p(new C.cBD(x))},
$S:0}
C.cBD.prototype={
$0(){var x=this.a
return x.d=x.LC()},
$S:0}
C.cBC.prototype={
$0(){var x=this.a.c
x.toString
return A.af(x).ai("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cBA.prototype={
$0(){return this.a.Sf(this.b,this.c)},
$S:0}
C.cBB.prototype={
$0(){var x=this.a.c
x.toString
return A.af(x).ai("/cobrar",null,y.X)},
$S:0}
C.bO4.prototype={
$0(){},
$S:0}
C.bQb.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.k.aO(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dk(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bQ4.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bQ5.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bQ6.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bQi.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.fK(new A.aa(Date.now(),0,!1)))x.a5K("expired")
else x.p(new C.bQh())},
$S:55}
C.bQh.prototype={
$0(){},
$S:0}
C.bQj.prototype={
$1(d){return this.aFS(d)},
aFS(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.an9(A.S(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.i(t,"state"),"paid"))s.a5K("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:516}
C.bQa.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bQg.prototype={
$1(d){var x=null
return new A.f3(D.cca,D.cfA,A.a([new A.ap(A.cX(B.nh,x,x,new C.bQe(d),x,x),x),new A.ap(A.bG(D.cdn,new C.bQf(this.a,d),x),x)],y.p),x)},
$S:20}
C.bQe.prototype={
$0(){return A.ak(this.a,!1).bo()},
$S:0}
C.bQf.prototype={
$0(){A.ak(this.b,!1).bo()
var x=this.a.c
x.toString
A.af(x).ai("/partner-payments/setup",null,y.X)},
$S:0}
C.bQ2.prototype={
$1(d){var x=null
return new A.f3(D.cfe,D.ceF,A.a([new A.ap(A.cX(D.cfz,x,x,new C.bQ0(d),x,x),x),new A.ap(A.bG(D.cdj,new C.bQ1(d),x),x)],y.p),x)},
$S:20}
C.bQ0.prototype={
$0(){return A.ak(this.a,!1).am(!1)},
$S:0}
C.bQ1.prototype={
$0(){return A.ak(this.a,!1).am(!0)},
$S:0}
C.bQ3.prototype={
$0(){return this.a.r=null},
$S:0}
C.bQ9.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kP(0,B.kn)},
$S:0}
C.bQk.prototype={
$2(d,e){if(!d)this.a.alP()},
$S:180}
C.bQ7.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a1(16),t=A.a1(16)
return A.U(A.br(x,!0,x,A.i_(!1,B.aS,!0,x,A.fx(!1,t,!0,A.az(A.c1(w?D.aFK:A.f(d,x,x,x,x,B.ng,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bQ8(this.a,d),x,x,x,x,x,x,x),B.o,B.u,0,x,x,new A.fJ(u,D.L9),x,x,B.dl),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.aa,x),1)},
$S:116}
C.bQ8.prototype={
$0(){return this.a.bfE(this.b)},
$S:0}
C.bQd.prototype={
$2(d,e){var x=null
return A.x(x,A.F(A.a([A.U(A.f(d,x,x,x,x,B.bW,x,x),1),e],y.p),B.t,B.h,B.j,0,x),B.o,x,x,D.Ln,x,x,x,B.cf,x,x,x)},
$S:1439}
C.bQc.prototype={
$0(){var x=this.a.c
x.toString
return A.ak(x,!1).iP()},
$S:0}
C.cqJ.prototype={
$0(){return this.a.d=null},
$S:0}
C.cqK.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cqH.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aG8(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aG8(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.an9(A.S(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a7(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.akV)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b2F(A.p(t)))
v=A.cUS(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:147}
C.cqI.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.pf
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.an9(A.S(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.T(r.o(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1440}
C.cqL.prototype={
$0(){return A.hS(this.a,!0)},
$S:0}
C.cqM.prototype={
$0(){return A.hS(this.a,!0)},
$S:0}
C.cDk.prototype={
$0(){return A.hS(this.a,!0)},
$S:0}
C.cDl.prototype={
$0(){return A.hS(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dTq","dLe",4)
var u
w(u=C.adx.prototype,"galQ","Sg",0)
v(u,"gbbu","a5K",3)
w(u,"gb02","DJ",0)
w(u,"gbam","apG",1)
w(u,"gb01","alP",1)
w(C.ahy.prototype,"gb03","Ji",0)})();(function inheritance(){var x=a.inheritMany
x(A.P,[C.axQ,C.a7r,C.aAB,C.Gu])
x(A.bz,[C.cRE,C.bQi,C.bQj,C.bQg,C.bQ2,C.bQ7,C.cqH])
x(A.G,[C.ali,C.HE,C.wN,C.wA,C.aRv])
x(A.I,[C.Gv,C.DN,C.FQ])
x(A.Y,[C.aQN,C.adx,C.ahy])
x(A.bQ,[C.cBy,C.cBz,C.cBF,C.cBE,C.cBD,C.cBC,C.cBA,C.cBB,C.bO4,C.bQb,C.bQ4,C.bQ5,C.bQ6,C.bQh,C.bQa,C.bQe,C.bQf,C.bQ0,C.bQ1,C.bQ3,C.bQ9,C.bQ8,C.bQc,C.cqJ,C.cqK,C.cqI,C.cqL,C.cqM,C.cDk,C.cDl])
x(A.cx,[C.cBG,C.bQk,C.bQd])})()
A.bC(b.typeUniverse,JSON.parse('{"ali":{"G":[],"e":[],"h":[]},"HE":{"G":[],"e":[],"h":[]},"Gv":{"I":[],"e":[],"h":[]},"aQN":{"Y":["Gv"]},"wN":{"G":[],"e":[],"h":[]},"wA":{"G":[],"e":[],"h":[]},"DN":{"I":[],"e":[],"h":[]},"adx":{"Y":["DN"]},"FQ":{"I":[],"e":[],"h":[]},"ahy":{"Y":["FQ"]},"aRv":{"G":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{D:x("cF"),E:x("r<aAB>"),s:x("r<c>"),p:x("r<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dM"),K:x("P"),y:x("a7r"),m:x("oB"),k:x("+(c,bq)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,axQ?)"),A:x("Gu"),N:x("c"),v:x("aW<Gu>"),q:x("di"),x:x("B"),z:x("@"),g:x("t<@>?"),X:x("P?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.L9=new A.be(B.bg,0.5,B.ai,-1)
D.agG=new A.dO(D.L9,B.ab,B.ab,B.ab)
D.Ln=new A.R(null,null,D.agG,null,null,null,B.z)
D.akV=new A.DS("invalid_state")
D.atA=new A.Z(14,18,14,18)
D.aDA=new A.b4(57483,"HeroiconsSolid",null,!1)
D.aFK=new A.aY(D.aDA,22,B.y,null,null,null)
D.aGW=new A.dD(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aJ,null,null,B.aJ,B.aJ,!0,null,null,null,null)
D.c_z=new A.l2(40,40,20,B.u,0,null)
D.c_s=new A.l2(null,32,12,B.u,1,null)
D.aBj=new A.bs(1,B.ak,D.c_s,null)
D.bye=x([D.c_z,B.a6,D.aBj],y.p)
D.bWq=new A.kC(B.bw,B.h,B.j,B.t,null,B.c0,null,0,D.bye,null)
D.c_t=new A.l2(null,120,22,B.u,1,null)
D.c_y=new A.l2(null,56,22,B.u,2,null)
D.c_B=new A.l2(null,52,26,B.u,2,null)
D.aKd=x([D.bWq,B.br,D.c_t,B.V,D.c_y,B.a_,D.c_B],y.p)
D.bz2=x(["1","2","3"],y.s)
D.bxN=x(["4","5","6"],y.s)
D.bvA=x(["7","8","9"],y.s)
D.b8t=x(["00","0","del"],y.s)
D.bDJ=x([D.bz2,D.bxN,D.bvA,D.b8t],A.D("r<t<c>>"))
D.a34=new C.a7r("error",null,"",0,null)
D.bSS=new A.T("Cancelado",!1)
D.bT0=new A.T("Expirou",!1)
D.bUp=new A.T("\xc0 espera\u2026",!1)
D.bUZ=new A.bT(I.l6,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bVo=new A.bT(B.fU,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bVD=new A.bT(B.ow,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bVG=new A.bT(B.EG,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bAR=x([],y.E)
D.HP=new C.Gu("error",null,null,null,D.bAR,"entry",null)
D.avV=new A.mZ(B.fR,150,3,null,null)
D.akw=new A.ed(B.F,null,null,D.avV,null)
D.c_5=new A.bH(null,214,D.akw,null)
D.c_V=new A.yP(!1,3,null)
D.c4d=new A.O(!0,B.y,null,null,null,null,44,B.D,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c8y=new A.O(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cbH=new A.C("Leste o QR agora",null,B.J,null,null,null,null,null,null,null)
D.cbX=new A.C("O qu\xea",null,B.J,null,null,null,null,null,null,null)
D.cca=new A.C("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.ccg=new A.C("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.jz,null,null,null,null,null,null,null)
D.cdj=new A.C("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.cdn=new A.C("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.cea=new A.C("Ver perfil",null,B.ty,null,null,null,null,null,null,null)
D.ceF=new A.C("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cfe=new A.C("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cfz=new A.C("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cfA=new A.C("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cfY=new A.C("Cobrar",null,B.lG,null,null,null,null,null,null,null)
D.ckO=new A.C("Quem \xe9",null,B.hN,null,null,null,null,null,null,null)
D.ctC=new C.wN("Verificado",!0,null)
D.ae3=new C.wN("Por registar",!1,null)
D.ctD=new C.wN("Sem bilhete pago",!1,null)
D.ctE=new C.wN("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e3D","d1o",()=>{var w=A.a1(16)
return A.dxa(A.aX(B.bg,0.5),w,null,B.u,null,null,B.z)})})()};
(a=>{a["p0x1d335DHfdQkU8T8S2dEJZKR0="]=a.current})($__dart_deferred_initializers__);