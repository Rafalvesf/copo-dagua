((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cNA(d,e){return C.dQL(d,e)},
dQL(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cNA=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aG("create_pay_request",A.S(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cNA)
case 7:s=g
r=y.f
if(r.b(s)&&J.p(J.i(s,"result"),"ok")){r=A.o(J.i(s,"id"))
q=A.o(J.i(s,"code"))
p=A.cR(A.o(J.i(s,"expires_at")))
p=p==null?null:p.cZ()
if(p==null)p=new A.aa(Date.now(),0,!1).di(6e8)
v=new A.ZA(null,new C.ax8(r,q,p))
x=1
break}r=r.b(s)?A.o(J.i(s,"result")):"error"
v=new A.ZA(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.ZA("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cNA,w)},
cML(d){return C.dQ2(d)},
dQ2(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cML=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.Q().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aG("cancel_pay_request",A.S(["p_id",d],y.N,s),s),$async$cML)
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
return A.m($async$cML,w)},
dSM(d,e){var x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.MC(0,"pay-request-"+d,B.yP).Ow(new C.cPT(e),B.Hn,new G.FO(H.yA,"id",d),"public","pay_requests").Qk(0)},
cT1(d){return C.dU_(d)},
dU_(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cT1=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aG("pay_request_info",A.S(["p_code",d],y.N,q),q),$async$cT1)
case 7:s=f
if(!y.f.b(s)){v=D.a2A
x=1
break}r=A.o(J.i(s,"result"))
q=A.y(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.o(p==null?"":p)
o=A.az(J.i(s,"amount_cents"))
o=o==null?null:B.l.G(o)
if(o==null)o=0
n=A.y(J.i(s,"description"))
v=new C.a70(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a2A
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cT1,w)},
amq(d){return C.dRb(d)},
dRb(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$amq=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f8("event-pay",d),$async$amq)
case 7:s=f
r=s.a
o=y.N
n=y.z
o=y.f.b(r)?J.h4(r,o,n):A.S(["error","unknown_error"],o,n)
v=o
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.a9(l)
if(o instanceof A.py){q=o
p=q.b
o=y.N
n=y.z
o=y.f.b(p)?J.h4(p,o,n):A.S(["error","unknown_error"],o,n)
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
return A.m($async$amq,w)},
ax8:function ax8(d,e,f){this.a=d
this.b=e
this.c=f},
cPT:function cPT(d){this.a=d},
a70:function a70(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cXK(d){return C.dUK(d)},
dUK(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cXK=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aG("scan_qr",A.S(["p_token",b0],y.N,o),o),$async$cXK)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.HI
x=1
break}o=A.o(J.i(s,"result"))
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
f=A.o(h.h(i,"kind"))
e=A.o(h.h(i,"wedding_id"))
d=A.y(h.h(i,"booking_id"))
a0=h.h(i,"event")
a0=A.o(a0==null?"Evento":a0)
a1=h.h(i,"date")
a1=A.cR(A.o(a1==null?"":a1))
a2=A.y(h.h(i,"booking_number"))
a3=A.az(h.h(i,"people"))
a3=a3==null?null:B.l.G(a3)
a4=J.p(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.y(J.i(g,"status")):null
if(a5){a5=A.az(J.i(g,"quantity"))
a5=a5==null?null:B.l.G(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cR(A.o(a7==null?"":a7))
a7=a7==null?null:a7.cZ()
J.p(h.h(i,"can_charge"),!0)
J.bc(r,new C.azX(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.y(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dM(p)
p=p===!0?"entry":"profile"}k=A.y(J.i(s,"profile_id"))
v=new C.Gd(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cM){v=D.HI
x=1
break}else{v=D.HI
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cXK,w)},
aXI(d,e){return C.dUJ(d,e)},
dUJ(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aXI=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.Q().b
p===$&&A.b()
x=10
return A.d(p.aG("scan_booking_arrival",A.S(["p_scan",d,"p_booking",e.c],r,q),q),$async$aXI)
case 10:o=g
x=8
break
case 9:p=$.Q().b
p===$&&A.b()
x=11
return A.d(p.aG("scan_check_in",A.S(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aXI)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.Zy(null,"error")
x=1
break}r=A.o(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cR(A.o(q==null?"":q))
q=q==null?null:q.cZ()
v=new A.Zy(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.Zy(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aXI,w)},
azX:function azX(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Gd:function Gd(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d4P(d){return B.f.aP(B.k.k(A.h0(d)),2,"0")+":"+B.f.aP(B.k.k(A.fK(d)),2,"0")},
deJ(d){return new C.Ge(d,null)},
dvh(){return new C.DD(null)},
dBY(d){return new C.FA(d,null)},
dJ4(d){var x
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
default:x=A.aXo(d)
break}return x},
dJ6(d){var x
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
dJ5(d){var x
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
akB:function akB(d,e){this.c=d
this.a=e},
Hn:function Hn(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Ge:function Ge(d,e){this.c=d
this.a=e},
aQ8:function aQ8(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
czI:function czI(d,e){this.a=d
this.b=e},
czJ:function czJ(d,e,f){this.a=d
this.b=e
this.c=f},
czQ:function czQ(d){this.a=d},
czP:function czP(d){this.a=d},
czO:function czO(d){this.a=d},
czN:function czN(d){this.a=d},
czM:function czM(d,e){this.a=d
this.b=e},
czK:function czK(d,e,f){this.a=d
this.b=e
this.c=f},
czL:function czL(d){this.a=d},
wv:function wv(d,e,f){this.c=d
this.d=e
this.a=f},
wj:function wj(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bNn:function bNn(){},
DD:function DD(d){this.a=d},
ad4:function ad4(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bPt:function bPt(d,e){this.a=d
this.b=e},
bPm:function bPm(d){this.a=d},
bPn:function bPn(d){this.a=d},
bPo:function bPo(d,e){this.a=d
this.b=e},
bPA:function bPA(d,e){this.a=d
this.b=e},
bPz:function bPz(){},
bPB:function bPB(d,e){this.a=d
this.b=e},
bPs:function bPs(d,e){this.a=d
this.b=e},
bPy:function bPy(d){this.a=d},
bPw:function bPw(d){this.a=d},
bPx:function bPx(d,e){this.a=d
this.b=e},
bPk:function bPk(){},
bPi:function bPi(d){this.a=d},
bPj:function bPj(d){this.a=d},
bPl:function bPl(d){this.a=d},
bPr:function bPr(d){this.a=d},
bPC:function bPC(d){this.a=d},
bPp:function bPp(d){this.a=d},
bPq:function bPq(d,e){this.a=d
this.b=e},
bPv:function bPv(){},
bPu:function bPu(d){this.a=d},
FA:function FA(d,e){this.c=d
this.a=e},
agW:function agW(){this.c=this.a=this.d=null},
coR:function coR(d){this.a=d},
coS:function coS(d,e){this.a=d
this.b=e},
coP:function coP(d){this.a=d},
coQ:function coQ(d){this.a=d},
coT:function coT(d){this.a=d},
coU:function coU(d){this.a=d},
aQR:function aQR(d,e,f){this.c=d
this.d=e
this.a=f},
cBu:function cBu(d){this.a=d},
cBv:function cBv(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[84]
G=c[123]
H=c[229]
C=a.updateHolder(c[14],C)
D=c[282]
I=c[219]
K=c[283]
L=c[56]
F=c[284]
C.ax8.prototype={}
C.a70.prototype={}
C.azX.prototype={}
C.Gd.prototype={
gaq(d){return this.c}}
C.akB.prototype={
t(d){var x=null
return A.x(x,this.c,B.q,x,x,$.d_k(),x,x,x,B.cW,x,x,x)}}
C.Hn.prototype={
t(d){var x=null,w=A.a([A.X(A.h(this.c,x,x,x,x,B.bY,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.h(v,x,x,x,x,B.by,x,x))
v=this.e
if(v!=null)w.push(v)
return A.x(x,A.H(w,B.u,B.h,B.j,0,x),B.q,x,x,D.L7,x,x,x,B.f0,x,x,x)}}
C.Ge.prototype={
P(){return new C.aQ8(A.G(y.N,y.R))}}
C.aQ8.prototype={
Lp(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$Lp=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cXK(u.a.c),$async$Lp)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.af(t).GR("/u/"+A.o(s),null,y.X)
v=new A.aW($.aY,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Lp,w)},
a4O(d,e){var x=e.c
return x==null?"e"+e.b:x},
S0(d,e){return this.aWl(d,e)},
aWl(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$S0=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.czI(u,e))
t=d.b
t.toString
x=3
return A.d(C.aXI(t,e),$async$S0)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.czJ(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$S0,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.Lp()
return A.cP(null,B.bt,A.bI(!0,A.asP(new C.czQ(x),w,y.A),null,B.a0,!0),!0,null)},
bfe(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bUp
break
case"own_code":x=D.bUF
break
case"not_found":x=D.bTY
break
default:x=D.bUJ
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
q=A.a([B.lp,A.b2(r,o?B.a_:B.he,p,p,96),B.Z,A.h(v,p,p,p,p,B.hK,B.a4,p),B.M,A.h(u,p,p,p,p,D.c7j,B.a4,p)],x)
if(o)B.e.n(q,A.a([B.dl,new A.ap(A.bH(B.tA,new C.czO(this),p),p)],x))
return q},
b_H(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.H(A.a([new A.cc(r,44,d.d,!1,!0,s),B.a7,A.X(A.w(A.a([A.h(r,s,s,s,s,B.jy,s,s),D.car],x),B.G,B.h,B.j),1),B.ad,D.crT],x),B.u,B.h,B.j,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.V,new A.dj(B.bj,s,s,A.aA(new A.ap(A.hn(D.ccL,new C.czM(this,d),A.hc(s,s,B.t,s,s,s,s,s,s,B.y,s,s,B.ce,s,B.ag,B.b9,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.akB(A.w(w,B.C,B.h,B.j),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bx,D.caY],x))
else for(t=0;t<v.length;v.length===u||(0,A.J)(v),++t)B.e.n(w,this.b7U(0,d,v[t]))
return w},
b7U(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a4O(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
r=A.a([A.h(f.d,n,n,n,n,B.jy,n,n)],x)
q=f.e
if(q!=null)r.push(new A.N(B.nW,A.h(B.cc[A.dW(q)-1]+" "+A.aw(q)+" "+B.b5[A.an(q)-1],n,n,n,n,B.J,n,n),n))
r.push(B.ae)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.Hn("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.Hn("Pessoas",A.o(p),n,n))
q.push(new C.Hn("Chegada",n,v?new C.wv("Registada \xe0s "+C.d4P(w),!0,n):D.adA,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wv(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.crU
p=v?new C.wv("Registada \xe0s "+C.d4P(w),!0,n):D.adA
B.e.n(r,A.a([new C.Hn("Bilhete",n,q,n),new C.Hn("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.N(B.jT,A.h(t,n,n,n,n,B.km,n,n),n))
i=A.a([B.bx,i,B.an,new C.akB(A.w(r,B.C,B.h,B.j),n)],x)
if(s||k)i.push(B.V)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.czK(o,e,f):n
if(r===m)r=B.zf
else r=A.h(k?"Registar chegada":"Registar entrada",n,n,n,n,B.lA,n,n)
t.push(A.X(A.aA(new A.ap(A.bH(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.af)
x.push(A.X(A.aA(new A.ap(A.hn(D.ceu,new C.czL(o),A.hc(n,n,B.t,n,n,n,n,n,n,B.y,n,n,n,n,B.ag,B.b9,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.H(t,B.u,B.h,B.j,0,n))
return i}}
C.wv.prototype={
t(d){var x=null,w=this.d,v=w?B.dQ:B.eF,u=A.a5(999)
return A.x(x,A.h(this.c,x,x,x,x,A.aM(x,x,w?B.dS:B.c9,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.q,x,x,new A.R(v,x,x,u,x,x,B.z),x,x,x,B.dU,x,x,x)}}
C.wj.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.lo:A.h(x.c,w,w,w,w,B.eT,w,w)
if(x.e)v=new A.ap(A.hn(u,x.d,A.hc(w,w,B.t,w,w,w,w,w,w,B.y,w,w,w,w,B.ag,B.b9,w,w,w,w)),w)
else{v=v?new C.bNn():x.d
v=new A.ap(A.bH(u,v,A.ce(B.S,B.y.ck(0.35),B.t,B.t,w,w,B.ag,w,w,w)),w)}return A.aA(v,52,1/0)}}
C.DD.prototype={
P(){return new C.ad4(new A.aJ(B.at,$.ac()))}}
C.ad4.prototype={
m(){this.Vu()
var x=this.e
x.a0$=$.ac()
x.X$=0
this.a8()},
Vu(){var x,w=this,v=w.y
if(v!=null){x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.yh(v)}w.y=null
v=w.z
if(v!=null)v.aM(0)
v=w.Q
if(v!=null)v.aM(0)},
bf9(d){this.p(new C.bPt(this,d))},
S1(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$S1=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bPm(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cNA(s,t.length===0?null:t),$async$S1)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bPn(u))
q=r.b
if(q==null){s=r.a
v=u.bku(s==null?"error":s)
x=1
break}u.p(new C.bPo(u,q))
u.boe(q)
case 1:return A.l(v,w)}})
return A.m($async$S1,w)},
boe(d){var x=this
x.Vu()
x.y=C.dSM(d.a,x.gbb5())
x.z=A.q4(B.hR,new C.bPA(x,d))
x.Q=A.q4(B.vc,new C.bPB(x,d))},
a5x(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bPs(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aM(0)
x=w.Q
if(x!=null)x.aM(0)}},
bku(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hu(!0,new C.bPy(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.O(y.q).f.a3(A.c3(w,w,w,w,w,B.x,w,A.h(x,w,w,w,w,w,w,w),w,B.U,w,w,w,w,w,w,w,w,w,w))},
DA(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$DA=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.hu(!0,new C.bPk(),t,y.x),$async$DA)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cML(s.a),$async$DA)
case 6:if(u.c==null){x=1
break}case 4:u.Vu()
u.p(new C.bPl(u))
case 1:return A.l(v,w)}})
return A.m($async$DA,w)},
apj(){this.Vu()
this.p(new C.bPr(this))},
aly(){var x,w=this
if(w.r!=null)if(w.w==="open")w.DA()
else w.apj()
else{x=w.c
x.toString
A.ao(x,!1).jg()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.j0(B.k0,!1,x.gb_E(),"Voltar"),s=A.h(u?"Cobrar":"QR para pagar",w,w,w,w,B.hK,w,w)
return A.bq_(u,A.cP(w,B.bt,A.bI(!0,new A.N(K.Oh,A.w(A.a([new A.dj(B.bj,w,w,t,w),B.V,s,B.bx,A.X(u?x.b83():x.bfC(v),1)],y.p),B.C,B.h,B.j),w),w,B.a0,!0),!0,w),new C.bPC(x),y.K)},
b83(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bPp(o),j=$.d_k(),i=y.p
j=A.x(n,A.w(A.a([A.h(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.J,B.a4,n),B.ae,A.bs(n,n,n,A.h(E.cO1(m),n,n,n,n,D.c34,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a9,n)],i),B.u,B.h,B.j),B.q,n,n,j,n,n,n,D.asX,n,n,n)
m=A.a5(999)
x=A.aX(B.bd,0.5)
m=A.a([j,B.ae,A.x(n,A.H(A.a([D.caF,B.af,A.X(A.cu(n,B.a8,!1,n,!0,B.x,n,A.cy(),o.e,n,n,n,n,n,2,D.aGe,B.a2,!0,n,!0,n,!1,n,B.aF,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ap,n,n,n,n,n,n,n,n,n,n,n,B.ly,!0,B.ay,n,B.hH,n,n,n,n),1)],i),B.u,B.h,B.j,0,n),B.q,n,n,new A.R(B.t,n,x,m,n,n,B.z),n,44,n,B.ce,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bCQ[w]
x=B.e.gI(v)==="1"?16:10
u=A.a([],i)
for(t=A.cZ(v,0,j),s=J.ag(t.a),r=t.b,t=new A.b8(s,r,A.v(t).i("b8<1>"));t.q();){q=t.c
q=q>=0?new A.T(r+q,s.gD(s)):A.ai(A.bF())
p=A.a([],i)
if(q.a>0)p.push(B.af)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bK(n,x,n,n),A.H(u,B.u,B.h,B.j,0,n)],i))}m=A.X(A.d7(m,n,B.a0,n,!1,!1),1)
j=o.f
return A.w(A.a([m,B.V,new C.wj("Mostrar o QR para pagar",l?o.galz():n,!1,j,n)],i),B.C,B.h,B.j)},
bfC(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.cb(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.k.aL(h,1e6)
w=""+B.k.aL(x,60)+":"+B.f.aP(B.k.k(B.k.aE(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.T("Pago \xe0s "+C.d4P(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bS1
break
case"cancelled":h=D.bRT
break
default:h=D.bTq
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bPv()
q=j.c
q.toString
q=A.mx(q,!1).a_(0,$.bb(),y.D).b
p=q==null?i:q.x
q=$.d_k()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.h(B.f.B(p),i,i,i,i,B.jy,B.a4,i))
n.push(new A.N(B.nW,A.h(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.J,B.a4,i),i))
n.push(B.V)
if(g)n.push(D.bZ4)
else{m=A.a5(16)
l=A.aX(B.bd,0.5)
k=f?1:0.15
n.push(A.x(i,A.fh(A.brC(B.t,A.km("/pagar/"+d.b),B.yF,B.yG,B.a0,"QR para pagar "+E.cO1(j.d),186),k),B.q,i,i,new A.R(B.t,i,l,m,i,i,B.z),i,i,i,B.cW,i,i,i))}n.push(B.V)
n.push(A.h(E.cO1(j.d),i,i,i,i,B.hK,i,i))
n.push(B.aE)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.h(m,i,i,i,i,B.J,B.a4,i))
if(f)B.e.n(n,A.a([B.ae,D.crV],o))
q=A.x(i,A.w(n,B.u,B.h,B.j),B.q,i,i,q,i,i,i,B.cW,i,i,i)
n=A.bs(i,i,i,h.$2("Estado",new C.wv(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a9,i)
h=A.a([A.X(A.d7(A.a([q,B.aD,n,h.$2("Expira em",A.h(f?w:"\u2014",i,i,i,i,B.by,i,i))],o),i,B.a0,i,!1,!1),1),B.V],o)
if(f)h.push(new C.wj("Cancelar cobran\xe7a",j.gb_F(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wj("Nova cobran\xe7a",j.gb9Z(),!1,!1,i),B.ae,new C.wj("Fechar",new C.bPu(j),!0,!1,i)],o))
else h.push(new C.wj("Mostrar outro QR",j.galz(),!1,j.f,i))
return A.w(h,B.C,B.h,B.j)}}
C.FA.prototype={
P(){return new C.agW()}}
C.agW.prototype={
af(){this.ar()
this.Ja()},
Ja(){var x=0,w=A.n(y.H),v=this,u
var $async$Ja=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.coR(v))
x=2
return A.d(C.cT1(v.a.c),$async$Ja)
case 2:u=e
if(v.c!=null)v.p(new C.coS(v,u))
return A.l(null,w)}})
return A.m($async$Ja,w)},
aTT(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.oz("",d.c,"pay_request",d.d/100,x,x,new C.coP(this),!1,new C.coQ(d),B.Wk,x,w,C.dRe(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.Vg(this.aTT(t),u)
x=s?"Pagar":C.dJ6(t.a)
if(s)s=D.aJs
else{s=t.a
w=y.p
v=A.a([A.c7(A.xt(s==="paid"?B.fQ:B.o5,3,u,120),u,u),B.V,A.h(C.dJ5(s),u,u,u,u,B.jv,B.a4,u),B.bl],w)
if(s==="error")B.e.n(v,A.a([new C.wj("Tentar outra vez",this.gb_G(),!1,!1,u),B.ae,new C.wj("Fechar",new C.coT(d),!0,!1,u)],w))
else v.push(new C.wj("OK",new C.coU(d),!1,!1,u))
s=v}return new C.aQR(x,s,u)}}
C.aQR.prototype={
t(d){var x=null,w=A.aO(d,x,y.w).w,v=A.X(A.d_(B.bu,x,B.a2,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cBu(d),x,x,x,x,x,x,!1,B.b_),1),u=y.p,t=A.a([A.c7(A.x(x,x,B.q,x,x,new A.R(F.Ml,x,x,A.a5(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aD,A.H(A.a([A.X(A.h(this.c,x,x,x,x,B.b0,x,x),1),A.j0(B.hu,!1,new C.cBv(d),"Fechar")],u),B.u,B.h,B.j,0,x),B.Z],u)
B.e.n(t,this.d)
return A.hZ(!1,B.aS,!0,x,A.w(A.a([v,A.x(x,A.w(t,B.C,B.h,B.I),B.q,x,x,F.Lb,x,x,x,new A.Y(20,10,20,20+w.r.d),x,x,1/0)],u),B.u,B.ji,B.j),B.q,x,0,x,x,x,x,x,B.h_)}}
var z=a.updateTypes(["E<~>()","~()","F(K,lg<Gd>)","~(c)","c(c)"])
C.cPT.prototype={
$1(d){return this.a.$1(A.o(d.e.h(0,"status")))},
$S:144}
C.czI.prototype={
$0(){var x=this.a
return x.f=x.a4O(0,this.b)},
$S:0}
C.czJ.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a4O(0,this.b),this.c)},
$S:0}
C.czQ.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.bZQ
x=y.p
w=A.a([A.H(A.a([A.j0(B.k0,!1,new C.czP(d),"Voltar")],x),B.u,B.h,B.j,0,null)],x)
v=u.a==="ok"
if(v)B.e.n(w,A.a([B.V,D.cjm,B.bx],x))
else w.push(B.Z)
x=this.a
if(!v)B.e.n(w,x.bfe(u))
else B.e.n(w,x.b_H(u))
return A.d7(w,null,B.Oj,null,!1,!1)},
$S:z+2}
C.czP.prototype={
$0(){return A.ao(this.a,!1).jg()},
$S:0}
C.czO.prototype={
$0(){var x=this.a
return x.p(new C.czN(x))},
$S:0}
C.czN.prototype={
$0(){var x=this.a
return x.d=x.Lp()},
$S:0}
C.czM.prototype={
$0(){var x=this.a.c
x.toString
return A.af(x).ah("/u/"+A.o(this.b.r),null,y.X)},
$S:0}
C.czK.prototype={
$0(){return this.a.S0(this.b,this.c)},
$S:0}
C.czL.prototype={
$0(){var x=this.a.c
x.toString
return A.af(x).ah("/cobrar",null,y.X)},
$S:0}
C.bNn.prototype={
$0(){},
$S:0}
C.bPt.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.k.aL(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.di(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bPm.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bPn.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bPo.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bPA.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.fV(new A.aa(Date.now(),0,!1)))x.a5x("expired")
else x.p(new C.bPz())},
$S:50}
C.bPz.prototype={
$0(){},
$S:0}
C.bPB.prototype={
$1(d){return this.aFy(d)},
aFy(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.amq(A.S(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.p(J.i(t,"state"),"paid"))s.a5x("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:513}
C.bPs.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bPy.prototype={
$1(d){var x=null
return new A.f9(D.caS,D.ce9,A.a([new A.ap(A.cY(B.n7,x,x,new C.bPw(d),x,x),x),new A.ap(A.bH(D.cc0,new C.bPx(this.a,d),x),x)],y.p),x)},
$S:19}
C.bPw.prototype={
$0(){return A.ao(this.a,!1).bt()},
$S:0}
C.bPx.prototype={
$0(){A.ao(this.b,!1).bt()
var x=this.a.c
x.toString
A.af(x).ah("/partner-payments/setup",null,y.X)},
$S:0}
C.bPk.prototype={
$1(d){var x=null
return new A.f9(D.cdO,D.cdf,A.a([new A.ap(A.cY(D.ce8,x,x,new C.bPi(d),x,x),x),new A.ap(A.bH(D.cbX,new C.bPj(d),x),x)],y.p),x)},
$S:19}
C.bPi.prototype={
$0(){return A.ao(this.a,!1).ap(!1)},
$S:0}
C.bPj.prototype={
$0(){return A.ao(this.a,!1).ap(!0)},
$S:0}
C.bPl.prototype={
$0(){return this.a.r=null},
$S:0}
C.bPr.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kP(0,B.kj)},
$S:0}
C.bPC.prototype={
$2(d,e){if(!d)this.a.aly()},
$S:183}
C.bPp.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a5(16),t=A.a5(16)
return A.X(A.bs(x,!0,x,A.hZ(!1,B.aS,!0,x,A.fy(!1,t,!0,A.aA(A.c7(w?D.aF2:A.h(d,x,x,x,x,B.n6,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bPq(this.a,d),x,x,x,x,x,x,x),B.q,B.t,0,x,x,new A.fM(u,D.KV),x,x,B.di),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a9,x),1)},
$S:137}
C.bPq.prototype={
$0(){return this.a.bf9(this.b)},
$S:0}
C.bPv.prototype={
$2(d,e){var x=null
return A.x(x,A.H(A.a([A.X(A.h(d,x,x,x,x,B.bY,x,x),1),e],y.p),B.u,B.h,B.j,0,x),B.q,x,x,D.L7,x,x,x,B.cl,x,x,x)},
$S:1432}
C.bPu.prototype={
$0(){var x=this.a.c
x.toString
return A.ao(x,!1).jg()},
$S:0}
C.coR.prototype={
$0(){return this.a.d=null},
$S:0}
C.coS.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.coP.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aFP(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aFP(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.amq(A.S(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a7(s)
if(J.p(r.h(s,"state"),"paid"))throw A.q(D.ake)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b2_(A.o(t)))
v=A.cT2(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:138}
C.coQ.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.pa
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.amq(A.S(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.T(r.p(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1433}
C.coT.prototype={
$0(){return A.hQ(this.a,!0)},
$S:0}
C.coU.prototype={
$0(){return A.hQ(this.a,!0)},
$S:0}
C.cBu.prototype={
$0(){return A.hQ(this.a,!0)},
$S:0}
C.cBv.prototype={
$0(){return A.hQ(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dRe","dJ4",4)
var u
w(u=C.ad4.prototype,"galz","S1",0)
v(u,"gbb5","a5x",3)
w(u,"gb_F","DA",0)
w(u,"gb9Z","apj",1)
w(u,"gb_E","aly",1)
w(C.agW.prototype,"gb_G","Ja",0)})();(function inheritance(){var x=a.inheritMany
x(A.O,[C.ax8,C.a70,C.azX,C.Gd])
x(A.by,[C.cPT,C.bPA,C.bPB,C.bPy,C.bPk,C.bPp,C.coP])
x(A.F,[C.akB,C.Hn,C.wv,C.wj,C.aQR])
x(A.I,[C.Ge,C.DD,C.FA])
x(A.Z,[C.aQ8,C.ad4,C.agW])
x(A.bR,[C.czI,C.czJ,C.czP,C.czO,C.czN,C.czM,C.czK,C.czL,C.bNn,C.bPt,C.bPm,C.bPn,C.bPo,C.bPz,C.bPs,C.bPw,C.bPx,C.bPi,C.bPj,C.bPl,C.bPr,C.bPq,C.bPu,C.coR,C.coS,C.coQ,C.coT,C.coU,C.cBu,C.cBv])
x(A.cz,[C.czQ,C.bPC,C.bPv])})()
A.bB(b.typeUniverse,JSON.parse('{"akB":{"F":[],"e":[],"f":[]},"Hn":{"F":[],"e":[],"f":[]},"Ge":{"I":[],"e":[],"f":[]},"aQ8":{"Z":["Ge"]},"wv":{"F":[],"e":[],"f":[]},"wj":{"F":[],"e":[],"f":[]},"DD":{"I":[],"e":[],"f":[]},"ad4":{"Z":["DD"]},"FA":{"I":[],"e":[],"f":[]},"agW":{"Z":["FA"]},"aQR":{"F":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cD"),E:x("r<azX>"),s:x("r<c>"),p:x("r<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dI"),K:x("O"),y:x("a70"),m:x("oA"),k:x("+(c,br)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,ax8?)"),A:x("Gd"),N:x("c"),v:x("aW<Gd>"),q:x("dh"),x:x("C"),z:x("@"),g:x("t<@>?"),X:x("O?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.KV=new A.be(B.bd,0.5,B.ah,-1)
D.agc=new A.dF(D.KV,B.aa,B.aa,B.aa)
D.L7=new A.R(null,null,D.agc,null,null,null,B.z)
D.ake=new A.DI("invalid_state")
D.asX=new A.Y(14,18,14,18)
D.aCU=new A.b5(57483,"HeroiconsSolid",null,!1)
D.aF2=new A.b0(D.aCU,22,B.y,null,null,null)
D.aGe=new A.dB(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aJ,null,null,B.aJ,B.aJ,!0,null,null,null,null)
D.bZu=new A.l3(40,40,20,B.t,0,null)
D.bZn=new A.l3(null,32,12,B.t,1,null)
D.aAD=new A.bw(1,B.ak,D.bZn,null)
D.bxp=x([D.bZu,B.a7,D.aAD],y.p)
D.bVv=new A.ls(B.bJ,B.h,B.j,B.u,null,B.cd,null,0,D.bxp,null)
D.bZo=new A.l3(null,120,22,B.t,1,null)
D.bZt=new A.l3(null,56,22,B.t,2,null)
D.bZw=new A.l3(null,52,26,B.t,2,null)
D.aJs=x([D.bVv,B.bx,D.bZo,B.V,D.bZt,B.Z,D.bZw],y.p)
D.bye=x(["1","2","3"],y.s)
D.bwX=x(["4","5","6"],y.s)
D.buM=x(["7","8","9"],y.s)
D.b7I=x(["00","0","del"],y.s)
D.bCQ=x([D.bye,D.bwX,D.buM,D.b7I],A.B("r<t<c>>"))
D.a2A=new C.a70("error",null,"",0,null)
D.bRT=new A.T("Cancelado",!1)
D.bS1=new A.T("Expirou",!1)
D.bTq=new A.T("\xc0 espera\u2026",!1)
D.bTY=new A.bQ(I.l_,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bUp=new A.bQ(B.fT,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bUF=new A.bQ(B.os,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bUJ=new A.bQ(B.Eu,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bA_=x([],y.E)
D.HI=new C.Gd("error",null,null,null,D.bA_,"entry",null)
D.avi=new A.oo(B.fQ,150,3,null,null)
D.ajT=new A.eD(B.H,null,null,D.avi,null)
D.bZ4=new A.bK(null,214,D.ajT,null)
D.bZQ=new A.yB(!1,3,null)
D.c34=new A.P(!0,B.y,null,null,null,null,44,B.F,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c7j=new A.P(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.car=new A.D("Leste o QR agora",null,B.J,null,null,null,null,null,null,null)
D.caF=new A.D("O qu\xea",null,B.J,null,null,null,null,null,null,null)
D.caS=new A.D("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.caY=new A.D("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.kl,null,null,null,null,null,null,null)
D.cbX=new A.D("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.cc0=new A.D("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.ccL=new A.D("Ver perfil",null,B.tq,null,null,null,null,null,null,null)
D.cdf=new A.D("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cdO=new A.D("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.ce8=new A.D("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.ce9=new A.D("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.ceu=new A.D("Cobrar",null,B.lA,null,null,null,null,null,null,null)
D.cjm=new A.D("Quem \xe9",null,B.hK,null,null,null,null,null,null,null)
D.crT=new C.wv("Verificado",!0,null)
D.adA=new C.wv("Por registar",!1,null)
D.crU=new C.wv("Sem bilhete pago",!1,null)
D.crV=new C.wv("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e1m","d_k",()=>{var w=A.a5(16)
return A.dv2(A.aX(B.bd,0.5),w,null,B.t,null,null,B.z)})})()};
(a=>{a["GIuiGPbg/Yd4vLd6aHSHFKmrWVc="]=a.current})($__dart_deferred_initializers__);