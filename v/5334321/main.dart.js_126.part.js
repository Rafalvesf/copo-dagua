((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cM0(d,e){return C.dOZ(d,e)},
dOZ(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cM0=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aG("create_pay_request",A.R(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cM0)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.cQ(A.p(J.i(s,"expires_at")))
p=p==null?null:p.cZ()
if(p==null)p=new A.aa(Date.now(),0,!1).dO(6e8)
v=new A.Zn(null,new C.awR(r,q,p))
x=1
break}r=r.b(s)?A.p(J.i(s,"result")):"error"
v=new A.Zn(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.Zn("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cM0,w)},
cLb(d){return C.dOg(d)},
dOg(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cLb=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.Q().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aG("cancel_pay_request",A.R(["p_id",d],y.N,s),s),$async$cLb)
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
return A.m($async$cLb,w)},
dR_(d,e){var x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.MA(0,"pay-request-"+d,B.yG).Ot(new C.cOe(e),B.Hc,new G.FI(H.yr,"id",d),"public","pay_requests").Qh(0)},
cRn(d){return C.dSd(d)},
dSd(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cRn=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aG("pay_request_info",A.R(["p_code",d],y.N,q),q),$async$cRn)
case 7:s=f
if(!y.f.b(s)){v=D.a2y
x=1
break}r=A.p(J.i(s,"result"))
q=A.x(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.p(p==null?"":p)
o=A.az(J.i(s,"amount_cents"))
o=o==null?null:B.l.G(o)
if(o==null)o=0
n=A.x(J.i(s,"description"))
v=new C.a6S(r,q,p,o,n)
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
return A.m($async$cRn,w)},
amc(d){return C.dPp(d)},
dPp(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$amc=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f9("event-pay",d),$async$amc)
case 7:s=f
r=s.a
o=y.N
n=y.z
o=y.f.b(r)?J.fR(r,o,n):A.R(["error","unknown_error"],o,n)
v=o
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.a9(l)
if(o instanceof A.pw){q=o
p=q.b
o=y.N
n=y.z
o=y.f.b(p)?J.fR(p,o,n):A.R(["error","unknown_error"],o,n)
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
return A.m($async$amc,w)},
awR:function awR(d,e,f){this.a=d
this.b=e
this.c=f},
cOe:function cOe(d){this.a=d},
a6S:function a6S(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cW5(d){return C.dSY(d)},
dSY(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cW5=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aG("scan_qr",A.R(["p_token",b0],y.N,o),o),$async$cW5)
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
a3=A.az(h.h(i,"people"))
a3=a3==null?null:B.l.G(a3)
a4=J.o(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.x(J.i(g,"status")):null
if(a5){a5=A.az(J.i(g,"quantity"))
a5=a5==null?null:B.l.G(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cQ(A.p(a7==null?"":a7))
a7=a7==null?null:a7.cZ()
J.o(h.h(i,"can_charge"),!0)
J.bc(r,new C.azG(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.x(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dJ(p)
p=p===!0?"entry":"profile"}k=A.x(J.i(s,"profile_id"))
v=new C.Ga(o,n,m,l,r,p,k)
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
return A.m($async$cW5,w)},
aX9(d,e){return C.dSX(d,e)},
dSX(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aX9=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.Q().b
p===$&&A.b()
x=10
return A.d(p.aG("scan_booking_arrival",A.R(["p_scan",d,"p_booking",e.c],r,q),q),$async$aX9)
case 10:o=g
x=8
break
case 9:p=$.Q().b
p===$&&A.b()
x=11
return A.d(p.aG("scan_check_in",A.R(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aX9)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.Zl(null,"error")
x=1
break}r=A.p(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cQ(A.p(q==null?"":q))
q=q==null?null:q.cZ()
v=new A.Zl(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.Zl(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aX9,w)},
azG:function azG(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
d39(d){return B.f.aP(B.j.k(A.hp(d)),2,"0")+":"+B.f.aP(B.j.k(A.hd(d)),2,"0")},
dd5(d){return new C.Gb(d,null)},
dtA(){return new C.Dv(null)},
dAg(d){return new C.Fu(d,null)},
dHn(d){var x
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
default:x=A.aWT(d)
break}return x},
dHp(d){var x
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
dHo(d){var x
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
akn:function akn(d,e){this.c=d
this.a=e},
Hi:function Hi(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Gb:function Gb(d,e){this.c=d
this.a=e},
aPJ:function aPJ(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cyK:function cyK(d,e){this.a=d
this.b=e},
cyL:function cyL(d,e,f){this.a=d
this.b=e
this.c=f},
cyS:function cyS(d){this.a=d},
cyR:function cyR(d){this.a=d},
cyQ:function cyQ(d){this.a=d},
cyP:function cyP(d){this.a=d},
cyO:function cyO(d,e){this.a=d
this.b=e},
cyM:function cyM(d,e,f){this.a=d
this.b=e
this.c=f},
cyN:function cyN(d){this.a=d},
ww:function ww(d,e,f){this.c=d
this.d=e
this.a=f},
wk:function wk(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bNk:function bNk(){},
Dv:function Dv(d){this.a=d},
acV:function acV(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bPq:function bPq(d,e){this.a=d
this.b=e},
bPj:function bPj(d){this.a=d},
bPk:function bPk(d){this.a=d},
bPl:function bPl(d,e){this.a=d
this.b=e},
bPx:function bPx(d,e){this.a=d
this.b=e},
bPw:function bPw(){},
bPy:function bPy(d,e){this.a=d
this.b=e},
bPp:function bPp(d,e){this.a=d
this.b=e},
bPv:function bPv(d){this.a=d},
bPt:function bPt(d){this.a=d},
bPu:function bPu(d,e){this.a=d
this.b=e},
bPh:function bPh(){},
bPf:function bPf(d){this.a=d},
bPg:function bPg(d){this.a=d},
bPi:function bPi(d){this.a=d},
bPo:function bPo(d){this.a=d},
bPz:function bPz(d){this.a=d},
bPm:function bPm(d){this.a=d},
bPn:function bPn(d,e){this.a=d
this.b=e},
bPs:function bPs(){},
bPr:function bPr(d){this.a=d},
Fu:function Fu(d,e){this.c=d
this.a=e},
agI:function agI(){this.c=this.a=this.d=null},
coa:function coa(d){this.a=d},
cob:function cob(d,e){this.a=d
this.b=e},
co8:function co8(d){this.a=d},
co9:function co9(d){this.a=d},
coc:function coc(d){this.a=d},
cod:function cod(d){this.a=d},
aQr:function aQr(d,e,f){this.c=d
this.d=e
this.a=f},
cAw:function cAw(d){this.a=d},
cAx:function cAx(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[82]
G=c[120]
H=c[220]
C=a.updateHolder(c[14],C)
D=c[273]
I=c[210]
K=c[274]
L=c[55]
F=c[275]
C.awR.prototype={}
C.a6S.prototype={}
C.azG.prototype={}
C.Ga.prototype={
gaq(d){return this.c}}
C.akn.prototype={
t(d){var x=null
return A.y(x,this.c,B.q,x,x,$.cYF(),x,x,x,B.d0,x,x,x)}}
C.Hi.prototype={
t(d){var x=null,w=A.a([A.Z(A.h(this.c,x,x,x,x,B.bX,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.h(v,x,x,x,x,B.bA,x,x))
v=this.e
if(v!=null)w.push(v)
return A.y(x,A.H(w,B.u,B.h,B.k,0,x),B.q,x,x,D.KY,x,x,x,B.eF,x,x,x)}}
C.Gb.prototype={
P(){return new C.aPJ(A.F(y.N,y.R))}}
C.aPJ.prototype={
Lm(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$Lm=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cW5(u.a.c),$async$Lm)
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
RX(d,e){return this.aWd(d,e)},
aWd(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$RX=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cyK(u,e))
t=d.b
t.toString
x=3
return A.d(C.aX9(t,e),$async$RX)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cyL(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$RX,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.Lm()
return A.cS(null,B.bv,A.bG(!0,A.asy(new C.cyS(x),w,y.A),null,B.a0,!0),!0,null)},
bf7(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bUC
break
case"own_code":x=D.bUR
break
case"not_found":x=D.bUc
break
default:x=D.bUU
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
q=A.a([B.ln,A.b1(r,o?B.a_:B.h9,p,p,96),B.Z,A.h(v,p,p,p,p,B.h_,B.a4,p),B.M,A.h(u,p,p,p,p,D.c7o,B.a4,p)],x)
if(o)B.e.n(q,A.a([B.dx,new A.ao(A.bB(B.tr,new C.cyQ(this),p),p)],x))
return q},
b_y(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.H(A.a([new A.ce(r,44,d.d,!1,!0,s),B.ae,A.Z(A.w(A.a([A.h(r,s,s,s,s,B.jx,s,s),D.cav],x),B.G,B.h,B.k),1),B.aa,D.crL],x),B.u,B.h,B.k,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.V,new A.dh(B.bk,s,s,A.aA(new A.ao(A.hc(D.ccQ,new C.cyO(this,d),A.h0(s,s,B.t,s,s,s,s,s,s,B.y,s,s,B.cd,s,B.af,B.ba,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.akn(A.w(w,B.E,B.h,B.k),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bz,D.cb2],x))
else for(t=0;t<v.length;v.length===u||(0,A.I)(v),++t)B.e.n(w,this.b7K(0,d,v[t]))
return w},
b7K(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a4J(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
if(p!=null)q.push(new C.Hi("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.Hi("Pessoas",A.p(p),n,n))
q.push(new C.Hi("Chegada",n,v?new C.ww("Registada \xe0s "+C.d39(w),!0,n):D.ady,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.ww(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.crM
p=v?new C.ww("Registada \xe0s "+C.d39(w),!0,n):D.ady
B.e.n(r,A.a([new C.Hi("Bilhete",n,q,n),new C.Hi("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.N(B.iZ,A.h(t,n,n,n,n,B.kl,n,n),n))
i=A.a([B.bz,i,B.aw,new C.akn(A.w(r,B.E,B.h,B.k),n)],x)
if(s||k)i.push(B.V)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cyM(o,e,f):n
if(r===m)r=B.z8
else r=A.h(k?"Registar chegada":"Registar entrada",n,n,n,n,B.lw,n,n)
t.push(A.Z(A.aA(new A.ao(A.bB(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.ag)
x.push(A.Z(A.aA(new A.ao(A.hc(D.cez,new C.cyN(o),A.h0(n,n,B.t,n,n,n,n,n,n,B.y,n,n,n,n,B.af,B.ba,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.H(t,B.u,B.h,B.k,0,n))
return i}}
C.ww.prototype={
t(d){var x=null,w=this.d,v=w?B.dF:B.eA,u=A.a5(999)
return A.y(x,A.h(this.c,x,x,x,x,A.aL(x,x,w?B.dR:B.c8,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.q,x,x,new A.S(v,x,x,u,x,x,B.z),x,x,x,B.dT,x,x,x)}}
C.wk.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.lm:A.h(x.c,w,w,w,w,B.eP,w,w)
if(x.e)v=new A.ao(A.hc(u,x.d,A.h0(w,w,B.t,w,w,w,w,w,w,B.y,w,w,w,w,B.af,B.ba,w,w,w,w)),w)
else{v=v?new C.bNk():x.d
v=new A.ao(A.bB(u,v,A.c8(B.W,B.y.cg(0.35),B.t,B.t,w,w,B.af,w,w,w)),w)}return A.aA(v,52,1/0)}}
C.Dv.prototype={
P(){return new C.acV(new A.aJ(B.at,$.ab()))}}
C.acV.prototype={
m(){this.Vp()
var x=this.e
x.a_$=$.ab()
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
bf2(d){this.p(new C.bPq(this,d))},
RY(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$RY=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bPj(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cM0(s,t.length===0?null:t),$async$RY)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bPk(u))
q=r.b
if(q==null){s=r.a
v=u.bkn(s==null?"error":s)
x=1
break}u.p(new C.bPl(u,q))
u.bo8(q)
case 1:return A.l(v,w)}})
return A.m($async$RY,w)},
bo8(d){var x=this
x.Vp()
x.y=C.dR_(d.a,x.gbaX())
x.z=A.q4(B.hL,new C.bPx(x,d))
x.Q=A.q4(B.v2,new C.bPy(x,d))},
a5s(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bPp(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aL(0)
x=w.Q
if(x!=null)x.aL(0)}},
bkn(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.h4(!0,new C.bPv(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.O(y.q).f.a3(A.c0(w,w,w,w,w,B.x,w,A.h(x,w,w,w,w,w,w,w),w,B.T,w,w,w,w,w,w,w,w,w,w))},
Dy(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Dy=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.h4(!0,new C.bPh(),t,y.x),$async$Dy)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cLb(s.a),$async$Dy)
case 6:if(u.c==null){x=1
break}case 4:u.Vp()
u.p(new C.bPi(u))
case 1:return A.l(v,w)}})
return A.m($async$Dy,w)},
apc(){this.Vp()
this.p(new C.bPo(this))},
alq(){var x,w=this
if(w.r!=null)if(w.w==="open")w.Dy()
else w.apc()
else{x=w.c
x.toString
A.an(x,!1).jg()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.kb(B.kT,!1,x.gb_v(),"Voltar"),s=A.h(u?"Cobrar":"QR para pagar",w,w,w,w,B.h_,w,w)
return A.bq_(u,A.cS(w,B.bv,A.bG(!0,new A.N(K.Oa,A.w(A.a([new A.dh(B.bk,w,w,t,w),B.V,s,B.bz,A.Z(u?x.b7U():x.bfv(v),1)],y.p),B.E,B.h,B.k),w),w,B.a0,!0),!0,w),new C.bPz(x),y.K)},
b7U(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bPm(o),j=$.cYF(),i=y.p
j=A.y(n,A.w(A.a([A.h(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.K,B.a4,n),B.ad,A.bq(n,n,n,A.h(E.cMn(m),n,n,n,n,D.c3a,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a9,n)],i),B.u,B.h,B.k),B.q,n,n,j,n,n,n,D.at5,n,n,n)
m=A.a5(999)
x=A.b_(B.be,0.5)
m=A.a([j,B.ad,A.y(n,A.H(A.a([D.caJ,B.ag,A.Z(A.cx(n,B.a7,!1,n,!0,B.x,n,A.cA(),o.e,n,n,n,n,n,2,D.aGv,B.a2,!0,n,!0,n,!1,n,B.aE,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ap,n,n,n,n,n,n,n,n,n,n,n,B.lu,!0,B.az,n,B.hC,n,n,n,n),1)],i),B.u,B.h,B.k,0,n),B.q,n,n,new A.S(B.t,n,x,m,n,n,B.z),n,44,n,B.cd,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bD_[w]
x=B.e.gI(v)==="1"?16:10
u=A.a([],i)
for(t=A.cZ(v,0,j),s=J.ai(t.a),r=t.b,t=new A.b8(s,r,A.u(t).i("b8<1>"));t.q();){q=t.c
q=q>=0?new A.T(r+q,s.gD(s)):A.ah(A.bD())
p=A.a([],i)
if(q.a>0)p.push(B.ag)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bK(n,x,n,n),A.H(u,B.u,B.h,B.k,0,n)],i))}m=A.Z(A.db(m,n,B.a0,n,!1,!1),1)
j=o.f
return A.w(A.a([m,B.V,new C.wk("Mostrar o QR para pagar",l?o.galr():n,!1,j,n)],i),B.E,B.h,B.k)},
bfv(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.c9(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.j.aM(h,1e6)
w=""+B.j.aM(x,60)+":"+B.f.aP(B.j.k(B.j.aC(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.T("Pago \xe0s "+C.d39(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bSi
break
case"cancelled":h=D.bS9
break
default:h=D.bTG
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bPs()
q=j.c
q.toString
q=A.mq(q,!1).Z(0,$.bf(),y.D).b
p=q==null?i:q.x
q=$.cYF()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.h(B.f.B(p),i,i,i,i,B.jx,B.a4,i))
n.push(new A.N(B.nR,A.h(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.K,B.a4,i),i))
n.push(B.V)
if(g)n.push(D.bZj)
else{m=A.a5(16)
l=A.b_(B.be,0.5)
k=f?1:0.15
n.push(A.y(i,A.fs(A.axV(B.t,A.jV("/pagar/"+d.b),B.yw,B.yx,B.a0,"QR para pagar "+E.cMn(j.d),186),k),B.q,i,i,new A.S(B.t,i,l,m,i,i,B.z),i,i,i,B.d0,i,i,i))}n.push(B.V)
n.push(A.h(E.cMn(j.d),i,i,i,i,B.h_,i,i))
n.push(B.aJ)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.h(m,i,i,i,i,B.K,B.a4,i))
if(f)B.e.n(n,A.a([B.ad,D.crN],o))
q=A.y(i,A.w(n,B.u,B.h,B.k),B.q,i,i,q,i,i,i,B.d0,i,i,i)
n=A.bq(i,i,i,h.$2("Estado",new C.ww(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a9,i)
h=A.a([A.Z(A.db(A.a([q,B.aB,n,h.$2("Expira em",A.h(f?w:"\u2014",i,i,i,i,B.bA,i,i))],o),i,B.a0,i,!1,!1),1),B.V],o)
if(f)h.push(new C.wk("Cancelar cobran\xe7a",j.gb_w(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wk("Nova cobran\xe7a",j.gb9Q(),!1,!1,i),B.ad,new C.wk("Fechar",new C.bPr(j),!0,!1,i)],o))
else h.push(new C.wk("Mostrar outro QR",j.galr(),!1,j.f,i))
return A.w(h,B.E,B.h,B.k)}}
C.Fu.prototype={
P(){return new C.agI()}}
C.agI.prototype={
af(){this.ar()
this.J6()},
J6(){var x=0,w=A.n(y.H),v=this,u
var $async$J6=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.coa(v))
x=2
return A.d(C.cRn(v.a.c),$async$J6)
case 2:u=e
if(v.c!=null)v.p(new C.cob(v,u))
return A.l(null,w)}})
return A.m($async$J6,w)},
aTL(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.ov("",d.c,"pay_request",d.d/100,x,x,new C.co8(this),!1,new C.co9(d),B.Wh,x,w,C.dPs(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.V1(this.aTL(t),u)
x=s?"Pagar":C.dHp(t.a)
if(s)s=D.aJE
else{s=t.a
w=y.p
v=A.a([A.cc(A.v7(s==="paid"?B.fJ:B.nZ,3,u,120),u,u),B.V,A.h(C.dHo(s),u,u,u,u,B.ju,B.a4,u),B.bo],w)
if(s==="error")B.e.n(v,A.a([new C.wk("Tentar outra vez",this.gb_x(),!1,!1,u),B.ad,new C.wk("Fechar",new C.coc(d),!0,!1,u)],w))
else v.push(new C.wk("OK",new C.cod(d),!1,!1,u))
s=v}return new C.aQr(x,s,u)}}
C.aQr.prototype={
t(d){var x=null,w=A.aP(d,x,y.w).w,v=A.Z(A.d4(B.bw,x,B.a2,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cAw(d),x,x,x,x,x,x,!1,B.aZ),1),u=y.p,t=A.a([A.cc(A.y(x,x,B.q,x,x,new A.S(F.Me,x,x,A.a5(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aB,A.H(A.a([A.Z(A.h(this.c,x,x,x,x,B.b2,x,x),1),A.kb(B.hq,!1,new C.cAx(d),"Fechar")],u),B.u,B.h,B.k,0,x),B.Z],u)
B.e.n(t,this.d)
return A.hY(!1,B.aS,!0,x,A.w(A.a([v,A.y(x,A.w(t,B.E,B.h,B.I),B.q,x,x,F.L1,x,x,x,new A.X(20,10,20,20+w.r.d),x,x,1/0)],u),B.u,B.k5,B.k),B.q,x,0,x,x,x,x,x,B.fU)}}
var z=a.updateTypes(["E<~>()","~()","G(M,ld<Ga>)","~(c)","c(c)"])
C.cOe.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:159}
C.cyK.prototype={
$0(){var x=this.a
return x.f=x.a4J(0,this.b)},
$S:0}
C.cyL.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a4J(0,this.b),this.c)},
$S:0}
C.cyS.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.c_2
x=y.p
w=A.a([A.H(A.a([A.kb(B.kT,!1,new C.cyR(d),"Voltar")],x),B.u,B.h,B.k,0,null)],x)
v=u.a==="ok"
if(v)B.e.n(w,A.a([B.V,D.cjm,B.bz],x))
else w.push(B.Z)
x=this.a
if(!v)B.e.n(w,x.bf7(u))
else B.e.n(w,x.b_y(u))
return A.db(w,null,B.Oc,null,!1,!1)},
$S:z+2}
C.cyR.prototype={
$0(){return A.an(this.a,!1).jg()},
$S:0}
C.cyQ.prototype={
$0(){var x=this.a
return x.p(new C.cyP(x))},
$S:0}
C.cyP.prototype={
$0(){var x=this.a
return x.d=x.Lm()},
$S:0}
C.cyO.prototype={
$0(){var x=this.a.c
x.toString
return A.ac(x).ad("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cyM.prototype={
$0(){return this.a.RX(this.b,this.c)},
$S:0}
C.cyN.prototype={
$0(){var x=this.a.c
x.toString
return A.ac(x).ad("/cobrar",null,y.X)},
$S:0}
C.bNk.prototype={
$0(){},
$S:0}
C.bPq.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.j.aM(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dg(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bPj.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bPk.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bPl.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bPx.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.h9(new A.aa(Date.now(),0,!1)))x.a5s("expired")
else x.p(new C.bPw())},
$S:55}
C.bPw.prototype={
$0(){},
$S:0}
C.bPy.prototype={
$1(d){return this.aFs(d)},
aFs(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.amc(A.R(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.i(t,"state"),"paid"))s.a5s("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:515}
C.bPp.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bPv.prototype={
$1(d){var x=null
return new A.eV(D.caX,D.cec,A.a([new A.ao(A.cU(B.n4,x,x,new C.bPt(d),x,x),x),new A.ao(A.bB(D.cc5,new C.bPu(this.a,d),x),x)],y.p),x)},
$S:19}
C.bPt.prototype={
$0(){return A.an(this.a,!1).bv()},
$S:0}
C.bPu.prototype={
$0(){A.an(this.b,!1).bv()
var x=this.a.c
x.toString
A.ac(x).ad("/partner-payments/setup",null,y.X)},
$S:0}
C.bPh.prototype={
$1(d){var x=null
return new A.eV(D.cdR,D.cdj,A.a([new A.ao(A.cU(D.ceb,x,x,new C.bPf(d),x,x),x),new A.ao(A.bB(D.cc1,new C.bPg(d),x),x)],y.p),x)},
$S:19}
C.bPf.prototype={
$0(){return A.an(this.a,!1).an(!1)},
$S:0}
C.bPg.prototype={
$0(){return A.an(this.a,!1).an(!0)},
$S:0}
C.bPi.prototype={
$0(){return this.a.r=null},
$S:0}
C.bPo.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kP(0,B.ki)},
$S:0}
C.bPz.prototype={
$2(d,e){if(!d)this.a.alq()},
$S:167}
C.bPm.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a5(16),t=A.a5(16)
return A.Z(A.bq(x,!0,x,A.hY(!1,B.aS,!0,x,A.fy(!1,t,!0,A.aA(A.cc(w?D.aFi:A.h(d,x,x,x,x,B.n3,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bPn(this.a,d),x,x,x,x,x,x,x),B.q,B.t,0,x,x,new A.fM(u,D.KL),x,x,B.de),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a9,x),1)},
$S:152}
C.bPn.prototype={
$0(){return this.a.bf2(this.b)},
$S:0}
C.bPs.prototype={
$2(d,e){var x=null
return A.y(x,A.H(A.a([A.Z(A.h(d,x,x,x,x,B.bX,x,x),1),e],y.p),B.u,B.h,B.k,0,x),B.q,x,x,D.KY,x,x,x,B.ck,x,x,x)},
$S:1429}
C.bPr.prototype={
$0(){var x=this.a.c
x.toString
return A.an(x,!1).jg()},
$S:0}
C.coa.prototype={
$0(){return this.a.d=null},
$S:0}
C.cob.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.co8.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aFJ(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aFJ(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.amc(A.R(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a7(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.ak9)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b1s(A.p(t)))
v=A.cRo(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:155}
C.co9.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.p2
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.amc(A.R(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.T(r.o(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1430}
C.coc.prototype={
$0(){return A.i5(this.a,!0)},
$S:0}
C.cod.prototype={
$0(){return A.i5(this.a,!0)},
$S:0}
C.cAw.prototype={
$0(){return A.i5(this.a,!0)},
$S:0}
C.cAx.prototype={
$0(){return A.i5(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dPs","dHn",4)
var u
w(u=C.acV.prototype,"galr","RY",0)
v(u,"gbaX","a5s",3)
w(u,"gb_w","Dy",0)
w(u,"gb9Q","apc",1)
w(u,"gb_v","alq",1)
w(C.agI.prototype,"gb_x","J6",0)})();(function inheritance(){var x=a.inheritMany
x(A.P,[C.awR,C.a6S,C.azG,C.Ga])
x(A.bF,[C.cOe,C.bPx,C.bPy,C.bPv,C.bPh,C.bPm,C.co8])
x(A.G,[C.akn,C.Hi,C.ww,C.wk,C.aQr])
x(A.J,[C.Gb,C.Dv,C.Fu])
x(A.a1,[C.aPJ,C.acV,C.agI])
x(A.bU,[C.cyK,C.cyL,C.cyR,C.cyQ,C.cyP,C.cyO,C.cyM,C.cyN,C.bNk,C.bPq,C.bPj,C.bPk,C.bPl,C.bPw,C.bPp,C.bPt,C.bPu,C.bPf,C.bPg,C.bPi,C.bPo,C.bPn,C.bPr,C.coa,C.cob,C.co9,C.coc,C.cod,C.cAw,C.cAx])
x(A.cN,[C.cyS,C.bPz,C.bPs])})()
A.bI(b.typeUniverse,JSON.parse('{"akn":{"G":[],"e":[],"f":[]},"Hi":{"G":[],"e":[],"f":[]},"Gb":{"J":[],"e":[],"f":[]},"aPJ":{"a1":["Gb"]},"ww":{"G":[],"e":[],"f":[]},"wk":{"G":[],"e":[],"f":[]},"Dv":{"J":[],"e":[],"f":[]},"acV":{"a1":["Dv"]},"Fu":{"J":[],"e":[],"f":[]},"agI":{"a1":["Fu"]},"aQr":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cH"),E:x("r<azG>"),s:x("r<c>"),p:x("r<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dM"),K:x("P"),y:x("a6S"),m:x("ow"),k:x("+(c,bp)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,awR?)"),A:x("Ga"),N:x("c"),v:x("aW<Ga>"),q:x("dm"),x:x("B"),z:x("@"),g:x("t<@>?"),X:x("P?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.KL=new A.bd(B.be,0.5,B.ah,-1)
D.ag5=new A.dE(D.KL,B.a6,B.a6,B.a6)
D.KY=new A.S(null,null,D.ag5,null,null,null,B.z)
D.ak9=new A.DA("invalid_state")
D.at5=new A.X(14,18,14,18)
D.aD9=new A.b3(57483,"HeroiconsSolid",null,!1)
D.aFi=new A.aZ(D.aD9,22,B.y,null,null,null)
D.aGv=new A.dL(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aN,null,null,B.aN,B.aN,!0,null,null,null,null)
D.bZH=new A.l_(40,40,20,B.t,0,null)
D.bZA=new A.l_(null,32,12,B.t,1,null)
D.aAP=new A.bx(1,B.al,D.bZA,null)
D.bxB=x([D.bZH,B.ae,D.aAP],y.p)
D.bVG=new A.lm(B.bK,B.h,B.k,B.u,null,B.cc,null,0,D.bxB,null)
D.bZB=new A.l_(null,120,22,B.t,1,null)
D.bZG=new A.l_(null,56,22,B.t,2,null)
D.bZJ=new A.l_(null,52,26,B.t,2,null)
D.aJE=x([D.bVG,B.bz,D.bZB,B.V,D.bZG,B.Z,D.bZJ],y.p)
D.byq=x(["1","2","3"],y.s)
D.bx8=x(["4","5","6"],y.s)
D.buY=x(["7","8","9"],y.s)
D.b7U=x(["00","0","del"],y.s)
D.bD_=x([D.byq,D.bx8,D.buY,D.b7U],A.C("r<t<c>>"))
D.a2y=new C.a6S("error",null,"",0,null)
D.bS9=new A.T("Cancelado",!1)
D.bSi=new A.T("Expirou",!1)
D.bTG=new A.T("\xc0 espera\u2026",!1)
D.bUc=new A.bW(I.kZ,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bUC=new A.bW(B.fM,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bUR=new A.bW(B.ok,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bUU=new A.bW(B.Er,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bAa=x([],y.E)
D.Hw=new C.Ga("error",null,null,null,D.bAa,"entry",null)
D.avt=new A.po(B.fJ,150,3,null,null)
D.ajO=new A.eE(B.H,null,null,D.avt,null)
D.bZj=new A.bK(null,214,D.ajO,null)
D.c_2=new A.yw(!1,3,null)
D.c3a=new A.O(!0,B.y,null,null,null,null,44,B.F,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c7o=new A.O(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cav=new A.D("Leste o QR agora",null,B.K,null,null,null,null,null,null,null)
D.caJ=new A.D("O qu\xea",null,B.K,null,null,null,null,null,null,null)
D.caX=new A.D("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.cb2=new A.D("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.kk,null,null,null,null,null,null,null)
D.cc1=new A.D("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.cc5=new A.D("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.ccQ=new A.D("Ver perfil",null,B.th,null,null,null,null,null,null,null)
D.cdj=new A.D("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cdR=new A.D("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.ceb=new A.D("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cec=new A.D("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cez=new A.D("Cobrar",null,B.lw,null,null,null,null,null,null,null)
D.cjm=new A.D("Quem \xe9",null,B.h_,null,null,null,null,null,null,null)
D.crL=new C.ww("Verificado",!0,null)
D.ady=new C.ww("Por registar",!1,null)
D.crM=new C.ww("Sem bilhete pago",!1,null)
D.crN=new C.ww("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_B","cYF",()=>{var w=A.a5(16)
return A.dtl(A.b_(B.be,0.5),w,null,B.t,null,null,B.z)})})()};
(a=>{a["qgLzV2l4Qa2aizodkiw2l9dCKP0="]=a.current})($__dart_deferred_initializers__);