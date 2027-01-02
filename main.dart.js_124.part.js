((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
d25(d,e){return C.e8R(d,e)},
e8R(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$d25=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.O().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aD("create_pay_request",A.U(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$d25)
case 7:s=g
r=y.f
if(r.b(s)&&J.r(J.i(s,"result"),"ok")){r=A.o(J.i(s,"id"))
q=A.o(J.i(s,"code"))
p=A.cq(A.o(J.i(s,"expires_at")))
p=p==null?null:p.c6()
if(p==null)p=new A.a9(Date.now(),0,!1).cq(6e8)
v=new A.a0Q(null,new C.aBp(r,q,p))
x=1
break}r=r.b(s)?A.o(J.i(s,"result")):"error"
v=new A.a0Q(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.a0Q("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$d25,w)},
d15(d){return C.e87(d)},
e87(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$d15=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.O().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aD("cancel_pay_request",A.U(["p_id",d],y.N,s),s),$async$d15)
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
return A.m($async$d15,w)},
eaY(d,e){var x=$.O().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.Oj(0,"pay-request-"+d,B.zS).Qh(new C.d4r(e),B.IT,new G.Hm(H.zH,"id",d),"public","pay_requests").S7(0)},
d81(d){return C.ecg(d)},
ecg(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$d81=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.O().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aD("pay_request_info",A.U(["p_code",d],y.N,q),q),$async$d81)
case 7:s=f
if(!y.f.b(s)){v=D.a4L
x=1
break}r=A.o(J.i(s,"result"))
q=A.y(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.o(p==null?"":p)
o=A.aA(J.i(s,"amount_cents"))
o=o==null?null:B.j.H(o)
if(o==null)o=0
n=A.y(J.i(s,"description"))
v=new C.a9H(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a4L
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$d81,w)},
aqd(d){return C.e9h(d)},
e9h(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$aqd=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.O().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f6("event-pay",d),$async$aqd)
case 7:s=f
r=s.a
o=y.N
n=y.z
o=y.f.b(r)?J.hk(r,o,n):A.U(["error","unknown_error"],o,n)
v=o
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.aa(l)
if(o instanceof A.p2){q=o
p=q.b
o=y.N
n=y.z
o=y.f.b(p)?J.hk(p,o,n):A.U(["error","unknown_error"],o,n)
v=o
x=1
break}else{o=A.U(["error","network"],y.N,y.z)
v=o
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aqd,w)},
aBp:function aBp(d,e,f){this.a=d
this.b=e
this.c=f},
d4r:function d4r(d){this.a=d},
a9H:function a9H(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ddf(d){return C.ed5(d)},
ed5(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$ddf=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aD("scan_qr",A.U(["p_token",b0],y.N,o),o),$async$ddf)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.Jf
x=1
break}o=A.o(J.i(s,"result"))
n=A.y(J.i(s,"scan_id"))
m=A.y(J.i(s,"name"))
l=A.y(J.i(s,"avatar_url"))
r=A.a([],y.E)
k=y.g
j=k.a(J.i(s,"items"))
j=J.ab(j==null?B.al:j)
while(j.p()){q=j.gB(j)
if(p.b(q)){i=q
h=J.a7(i)
g=h.h(i,"ticket")
f=A.o(h.h(i,"kind"))
e=A.o(h.h(i,"wedding_id"))
d=A.y(h.h(i,"booking_id"))
a0=h.h(i,"event")
a0=A.o(a0==null?"Evento":a0)
a1=h.h(i,"date")
a1=A.cq(A.o(a1==null?"":a1))
a2=A.y(h.h(i,"booking_number"))
a3=A.aA(h.h(i,"people"))
a3=a3==null?null:B.j.H(a3)
a4=J.r(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.y(J.i(g,"status")):null
if(a5){a5=A.aA(J.i(g,"quantity"))
a5=a5==null?null:B.j.H(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cq(A.o(a7==null?"":a7))
a7=a7==null?null:a7.c6()
J.r(h.h(i,"can_charge"),!0)
J.b4(r,new C.aEh(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.y(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dP(p)
p=p===!0?"entry":"profile"}k=A.y(J.i(s,"profile_id"))
v=new C.HN(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.aa(a9) instanceof A.cP){v=D.Jf
x=1
break}else{v=D.Jf
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$ddf,w)},
b1Q(d,e){return C.ed4(d,e)},
ed4(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$b1Q=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.O().b
p===$&&A.b()
x=10
return A.d(p.aD("scan_booking_arrival",A.U(["p_scan",d,"p_booking",e.c],r,q),q),$async$b1Q)
case 10:o=g
x=8
break
case 9:p=$.O().b
p===$&&A.b()
x=11
return A.d(p.aD("scan_check_in",A.U(["p_scan",d,"p_wedding",e.b],r,q),q),$async$b1Q)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.a0O(null,"error")
x=1
break}r=A.o(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cq(A.o(q==null?"":q))
q=q==null?null:q.c6()
v=new A.a0O(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.a0O(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$b1Q,w)},
aEh:function aEh(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
HN:function HN(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dlS(d){return B.f.aJ(B.k.k(A.f7(d)),2,"0")+":"+B.f.aJ(B.k.k(A.f3(d)),2,"0")},
dwz(d){return new C.HO(d,null)},
dNN(){return new C.F0(null)},
dUH(d){return new C.H9(d,null)},
e0W(d){var x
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
default:x=A.b1m(d)
break}return x},
e0Y(d){var x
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
e0X(d){var x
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
aoe:function aoe(d,e){this.c=d
this.a=e},
IX:function IX(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
HO:function HO(d,e){this.c=d
this.a=e},
aUY:function aUY(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cMr:function cMr(d,e){this.a=d
this.b=e},
cMs:function cMs(d,e,f){this.a=d
this.b=e
this.c=f},
cMz:function cMz(d){this.a=d},
cMy:function cMy(d){this.a=d},
cMx:function cMx(d){this.a=d},
cMw:function cMw(d){this.a=d},
cMv:function cMv(d,e){this.a=d
this.b=e},
cMt:function cMt(d,e,f){this.a=d
this.b=e
this.c=f},
cMu:function cMu(d){this.a=d},
xK:function xK(d,e,f){this.c=d
this.d=e
this.a=f},
xx:function xx(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bVj:function bVj(){},
F0:function F0(d){this.a=d},
ag2:function ag2(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bXs:function bXs(d,e){this.a=d
this.b=e},
bXl:function bXl(d){this.a=d},
bXm:function bXm(d){this.a=d},
bXn:function bXn(d,e){this.a=d
this.b=e},
bXz:function bXz(d,e){this.a=d
this.b=e},
bXy:function bXy(){},
bXA:function bXA(d,e){this.a=d
this.b=e},
bXr:function bXr(d,e){this.a=d
this.b=e},
bXx:function bXx(d){this.a=d},
bXv:function bXv(d){this.a=d},
bXw:function bXw(d,e){this.a=d
this.b=e},
bXj:function bXj(){},
bXh:function bXh(d){this.a=d},
bXi:function bXi(d){this.a=d},
bXk:function bXk(d){this.a=d},
bXq:function bXq(d){this.a=d},
bXB:function bXB(d){this.a=d},
bXo:function bXo(d){this.a=d},
bXp:function bXp(d,e){this.a=d
this.b=e},
bXu:function bXu(){},
bXt:function bXt(d){this.a=d},
H9:function H9(d,e){this.c=d
this.a=e},
ake:function ake(){this.c=this.a=this.d=null},
cAL:function cAL(d){this.a=d},
cAM:function cAM(d,e){this.a=d
this.b=e},
cAJ:function cAJ(d){this.a=d},
cAK:function cAK(d){this.a=d},
cAN:function cAN(d){this.a=d},
cAO:function cAO(d){this.a=d},
aVG:function aVG(d,e,f){this.c=d
this.d=e
this.a=f},
cP4:function cP4(d){this.a=d},
cP5:function cP5(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[94]
G=c[137]
H=c[262]
C=a.updateHolder(c[14],C)
D=c[317]
I=c[251]
K=c[318]
L=c[62]
F=c[319]
C.aBp.prototype={}
C.a9H.prototype={}
C.aEh.prototype={}
C.HN.prototype={
gau(d){return this.c}}
C.aoe.prototype={
t(d){var x=null
return A.v(x,this.c,B.m,x,x,$.dgc(),x,x,x,B.cL,x,x,x)}}
C.IX.prototype={
t(d){var x=null,w=A.a([A.T(A.f(this.c,x,x,x,x,x,B.c2,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.f(v,x,x,x,x,x,B.bp,x,x))
v=this.e
if(v!=null)w.push(v)
return A.v(x,A.z(w,B.r,x,B.h,B.i,0,x),B.m,x,x,D.MP,x,x,x,B.eG,x,x,x)}}
C.HO.prototype={
P(){return new C.aUY(A.J(y.N,y.R))}}
C.aUY.prototype={
N_(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$N_=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.ddf(u.a.c),$async$N_)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ac(t).yW("/u/"+A.o(s),null,y.X)
v=new A.aS($.b_,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$N_,w)},
a7q(d,e){var x=e.c
return x==null?"e"+e.b:x},
TQ(d,e){return this.b0U(d,e)},
b0U(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$TQ=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.m(new C.cMr(u,e))
t=d.b
t.toString
x=3
return A.d(C.b1Q(t,e),$async$TQ)
case 3:s=g
if(u.c==null){x=1
break}u.m(new C.cMs(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$TQ,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.N_()
return A.cx(null,B.bv,A.bN(!0,A.awS(new C.cMz(x),w,y.A),null,B.a5,!0),!0,null)},
bn7(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bYL
break
case"own_code":x=D.bZ_
break
case"not_found":x=D.bYl
break
default:x=D.bZ2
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
q=A.a([B.m0,A.b3(r,o?B.a_:B.hF,p,p,96),B.Z,A.f(v,p,p,p,p,p,B.fP,B.a4,p),B.O,A.f(u,p,p,p,p,p,D.ccq,B.a4,p)],x)
if(o)B.e.n(q,A.a([B.ck,new A.aq(A.bI(B.uz,new C.cMx(this),p),p)],x))
return q},
b5A(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.z(A.a([new A.co(r,44,d.d,!1,!0,s),B.a0,A.T(A.w(A.a([A.f(r,s,s,s,s,s,B.kT,s,s),D.cfF],x),B.A,s,B.h,B.i),1),B.a7,D.cyK],x),B.r,s,B.h,B.i,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.R,new A.cX(B.bc,s,s,A.az(new A.aq(A.fv(D.cil,new C.cMv(this,d),A.fp(s,s,B.u,s,s,s,s,s,s,B.z,s,s,B.co,s,B.am,B.b5,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.aoe(A.w(w,B.B,s,B.h,B.i),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.br,D.cgi],x))
else for(t=0;t<v.length;v.length===u||(0,A.G)(v),++t)B.e.n(w,this.bel(0,d,v[t]))
return w},
bel(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a7q(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
s=i}i=A.f(k?"A TUA MARCA\xc7\xc3O":"ENTRADA NO TEU EVENTO",n,n,n,n,n,B.aA,n,n)
x=y.p
r=A.a([A.f(f.d,n,n,n,n,n,B.kT,n,n)],x)
q=f.e
if(q!=null)r.push(new A.I(B.jt,A.f(B.c_[A.d8(q)-1]+" "+A.au(q)+" "+B.aJ[A.aj(q)-1],n,n,n,n,n,B.G,n,n),n))
r.push(B.ag)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.IX("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.IX("Pessoas",A.o(p),n,n))
q.push(new C.IX("Chegada",n,v?new C.xK("Registada \xe0s "+C.dlS(w),!0,n):D.afP,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.xK(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.cyL
p=v?new C.xK("Registada \xe0s "+C.dlS(w),!0,n):D.afP
B.e.n(r,A.a([new C.IX("Bilhete",n,q,n),new C.IX("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.I(B.kl,A.f(t,n,n,n,n,n,B.kQ,n,n),n))
i=A.a([B.br,i,B.ak,new C.aoe(A.w(r,B.B,n,B.h,B.i),n)],x)
if(s||k)i.push(B.R)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cMt(o,e,f):n
if(r===m)r=B.Am
else r=A.f(k?"Registar chegada":"Registar entrada",n,n,n,n,n,B.jY,n,n)
t.push(A.T(A.az(new A.aq(A.bI(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.af)
x.push(A.T(A.az(new A.aq(A.fv(D.ckm,new C.cMu(o),A.fp(n,n,B.u,n,n,n,n,n,n,B.z,n,n,n,n,B.am,B.b5,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.z(t,B.r,n,B.h,B.i,0,n))
return i}}
C.xK.prototype={
t(d){var x=null,w=this.d,v=w?B.eb:B.f9,u=A.W(999)
return A.v(x,A.f(this.c,x,x,x,x,x,A.aH(x,x,w?B.ed:B.cg,x,x,x,x,x,x,x,x,12,x,x,B.C,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.m,x,x,new A.L(v,x,x,u,x,x,B.y),x,x,x,B.eq,x,x,x)}}
C.xx.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.m_:A.f(x.c,w,w,w,w,w,B.fj,w,w)
if(x.e)v=new A.aq(A.fv(u,x.d,A.fp(w,w,B.u,w,w,w,w,w,w,B.z,w,w,w,w,B.am,B.b5,w,w,w,w)),w)
else{v=v?new C.bVj():x.d
v=new A.aq(A.bI(u,v,A.cb(B.P,B.z.ct(0.35),B.u,B.u,w,w,B.am,w,w,w)),w)}return A.az(v,52,1/0)}}
C.F0.prototype={
P(){return new C.ag2(new A.aO(B.ax,$.ae()))}}
C.ag2.prototype={
q(){this.XK()
var x=this.e
x.a0$=$.ae()
x.W$=0
this.a8()},
XK(){var x,w=this,v=w.y
if(v!=null){x=$.O().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.yZ(v)}w.y=null
v=w.z
if(v!=null)v.av(0)
v=w.Q
if(v!=null)v.av(0)},
bn2(d){this.m(new C.bXs(this,d))},
TR(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$TR=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.m(new C.bXl(u))
t=B.f.C(u.e.a.a)
s=u.d
x=3
return A.d(C.d25(s,t.length===0?null:t),$async$TR)
case 3:r=e
if(u.c==null){x=1
break}u.m(new C.bXm(u))
q=r.b
if(q==null){s=r.a
v=u.bsv(s==null?"error":s)
x=1
break}u.m(new C.bXn(u,q))
u.bwC(q)
case 1:return A.l(v,w)}})
return A.m($async$TR,w)},
bwC(d){var x=this
x.XK()
x.y=C.eaY(d.a,x.gbiw())
x.z=A.qV(B.hJ,new C.bXz(x,d))
x.Q=A.qV(B.wg,new C.bXA(x,d))},
a8b(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.m(new C.bXr(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.av(0)
x=w.Q
if(x!=null)x.av(0)}},
bsv(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hx(!0,new C.bXx(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.S(y.q).f.a2(A.c4(w,w,w,w,w,B.x,w,A.f(x,w,w,w,w,w,w,w,w),w,B.W,w,w,w,w,w,w,w,w,w,w))},
EC(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$EC=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.hx(!0,new C.bXj(),t,y.x),$async$EC)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.d15(s.a),$async$EC)
case 6:if(u.c==null){x=1
break}case 4:u.XK()
u.m(new C.bXk(u))
case 1:return A.l(v,w)}})
return A.m($async$EC,w)},
atj(){this.XK()
this.m(new C.bXq(this))},
ap7(){var x,w=this
if(w.r!=null)if(w.w==="open")w.EC()
else w.atj()
else{x=w.c
x.toString
A.ah(x,!1).j1()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.j0(B.dW,!1,x.gb5x(),"Voltar"),s=A.f(u?"Cobrar":"QR para pagar",w,w,w,w,w,B.fP,w,w)
return A.aC6(u,A.cx(w,B.bv,A.bN(!0,new A.I(K.EA,A.w(A.a([new A.cX(B.bc,w,w,t,w),B.R,s,B.br,A.T(u?x.bew():x.bnA(v),1)],y.p),B.B,w,B.h,B.i),w),w,B.a5,!0),!0,w),new C.bXB(x),y.K)},
bew(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bXo(o),j=$.dgc(),i=y.p
j=A.v(n,A.w(A.a([A.f(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,n,B.G,B.a4,n),B.ag,A.bk(n,n,n,A.f(E.d2w(m),n,n,n,n,n,D.c7Y,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a9,n)],i),B.r,n,B.h,B.i),B.m,n,n,j,n,n,n,D.avu,n,n,n)
m=A.W(999)
x=A.aX(B.ba,B.K,0.5)
m=A.a([j,B.ag,A.v(n,A.z(A.a([D.cfV,B.af,A.T(A.cv(n,B.ae,!1,n,!0,B.x,n,A.cz(),o.e,n,n,n,n,n,2,D.aJ8,B.a3,!0,n,!0,n,!1,n,B.aF,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ar,n,n,n,n,n,n,n,n,n,n,n,B.kR,!0,B.aC,n,B.i5,n,n,n,n),1)],i),B.r,n,B.h,B.i,0,n),B.m,n,n,new A.L(B.u,n,x,m,n,n,B.y),n,44,n,B.co,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bGj[w]
x=B.e.gI(v)==="1"?16:10
u=A.a([],i)
for(t=A.cm(v,0,j),s=J.ab(t.a),r=t.b,t=new A.aQ(s,r,A.x(t).i("aQ<1>"));t.p();){q=t.c
q=q>=0?new A.S(r+q,s.gB(s)):A.af(A.bp())
p=A.a([],i)
if(q.a>0)p.push(B.af)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bD(n,x,n,n),A.z(u,B.r,n,B.h,B.i,0,n)],i))}m=A.T(A.d5(m,n,B.a5,n,!1,!1),1)
j=o.f
return A.w(A.a([m,B.R,new C.xx("Mostrar o QR para pagar",l?o.gap8():n,!1,j,n)],i),B.B,n,B.h,B.i)},
bnA(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.cn(new A.a9(Date.now(),0,!1)).a
x=h<0?0:B.k.aQ(h,1e6)
w=""+B.k.aQ(x,60)+":"+B.f.aJ(B.k.k(B.k.az(x,60)),2,"0")
v=B.f.C(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.S("Pago \xe0s "+C.dlS(h==null?new A.a9(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bWk
break
case"cancelled":h=D.bWb
break
default:h=D.bXL
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bXu()
q=j.c
q.toString
q=A.n0(q,!1).X(0,$.bb(),y.D).b
p=q==null?i:q.x
q=$.dgc()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.C(p).length!==0)n.push(A.f(B.f.C(p),i,i,i,i,i,B.kT,B.a4,i))
n.push(new A.I(B.jt,A.f(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,i,B.G,B.a4,i),i))
n.push(B.R)
if(g)n.push(D.c2y)
else{m=A.W(16)
l=A.aX(B.ba,B.K,0.5)
k=f?1:0.15
n.push(A.v(i,A.dn(A.aCu(B.u,A.jC("/pagar/"+d.b),B.tV,B.tW,B.a5,"QR para pagar "+E.d2w(j.d),186),k),B.m,i,i,new A.L(B.u,i,l,m,i,i,B.y),i,i,i,B.cL,i,i,i))}n.push(B.R)
n.push(A.f(E.d2w(j.d),i,i,i,i,i,B.fP,i,i))
n.push(B.an)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.f(m,i,i,i,i,i,B.G,B.a4,i))
if(f)B.e.n(n,A.a([B.ag,D.cyM],o))
q=A.v(i,A.w(n,B.r,i,B.h,B.i),B.m,i,i,q,i,i,i,B.cL,i,i,i)
n=A.bk(i,i,i,h.$2("Estado",new C.xK(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a9,i)
h=A.a([A.T(A.d5(A.a([q,B.aB,n,h.$2("Expira em",A.f(f?w:"\u2014",i,i,i,i,i,B.bp,i,i))],o),i,B.a5,i,!1,!1),1),B.R],o)
if(f)h.push(new C.xx("Cancelar cobran\xe7a",j.gb5y(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.xx("Nova cobran\xe7a",j.gbgR(),!1,!1,i),B.ag,new C.xx("Fechar",new C.bXt(j),!0,!1,i)],o))
else h.push(new C.xx("Mostrar outro QR",j.gap8(),!1,j.f,i))
return A.w(h,B.B,i,B.h,B.i)}}
C.H9.prototype={
P(){return new C.ake()}}
C.ake.prototype={
ac(){this.an()
this.Kw()},
Kw(){var x=0,w=A.n(y.H),v=this,u
var $async$Kw=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.m(new C.cAL(v))
x=2
return A.d(C.d81(v.a.c),$async$Kw)
case 2:u=e
if(v.c!=null)v.m(new C.cAM(v,u))
return A.l(null,w)}})
return A.m($async$Kw,w)},
aZh(d){var x=null,w=d.e,v=w==null?x:B.f.C(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.pd("",d.c,"pay_request",d.d/100,x,x,new C.cAJ(this),!1,new C.cAK(d),B.Yg,x,w,C.e9k(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.Xh(this.aZh(t),u)
x=s?"Pagar":C.e0Y(t.a)
if(s)s=D.aMv
else{s=t.a
w=y.p
v=A.a([A.bY(A.yH(s==="paid"?B.fV:B.lo,3,u,120),u,u),B.R,A.f(C.e0X(s),u,u,u,u,u,B.jU,B.a4,u),B.be],w)
if(s==="error")B.e.n(v,A.a([new C.xx("Tentar outra vez",this.gb5z(),!1,!1,u),B.ag,new C.xx("Fechar",new C.cAN(d),!0,!1,u)],w))
else v.push(new C.xx("OK",new C.cAO(d),!1,!1,u))
s=v}return new C.aVG(x,s,u)}}
C.aVG.prototype={
t(d){var x=null,w=A.aF(d,x,y.w).w,v=A.T(A.cZ(B.bA,x,B.a3,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cP4(d),x,x,x,x,x,x,!1,B.aS),1),u=y.p,t=A.a([A.bY(A.v(x,x,B.m,x,x,new A.L(F.O6,x,x,A.W(3),x,x,B.y),x,5,x,x,x,x,40),x,x),B.aB,A.z(A.a([A.T(A.f(this.c,x,x,x,x,x,B.aP,x,x),1),A.j0(B.hh,!1,new C.cP5(d),"Fechar")],u),B.r,x,B.h,B.i,0,x),B.Z],u)
B.e.n(t,this.d)
return A.ib(!1,B.aO,!0,x,A.w(A.a([v,A.v(x,A.w(t,B.B,x,B.h,B.I),B.m,x,x,F.MU,x,x,x,new A.Z(20,10,20,20+w.r.d),x,x,1/0)],u),B.r,x,B.jG,B.i),B.m,x,0,x,x,x,x,x,B.hp)}}
var z=a.updateTypes(["E<~>()","~()","F(N,lC<HN>)","~(c)","c(c)"])
C.d4r.prototype={
$1(d){return this.a.$1(A.o(d.e.h(0,"status")))},
$S:165}
C.cMr.prototype={
$0(){var x=this.a
return x.f=x.a7q(0,this.b)},
$S:0}
C.cMs.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a7q(0,this.b),this.c)},
$S:0}
C.cMz.prototype={
$2(d,e){var x,w,v,u=null,t=e.b
if(t==null)return D.c3p
x=y.p
w=A.a([A.z(A.a([A.j0(B.dW,!1,new C.cMy(d),"Voltar")],x),B.r,u,B.h,B.i,0,u)],x)
v=t.a==="ok"
if(v)B.e.n(w,A.a([B.R,D.cpR,B.br],x))
else w.push(B.Z)
x=this.a
if(!v)B.e.n(w,x.bn7(t))
else B.e.n(w,x.b5A(t))
return A.d5(w,u,B.Q4,u,!1,!1)},
$S:z+2}
C.cMy.prototype={
$0(){return A.ah(this.a,!1).j1()},
$S:0}
C.cMx.prototype={
$0(){var x=this.a
return x.m(new C.cMw(x))},
$S:0}
C.cMw.prototype={
$0(){var x=this.a
return x.d=x.N_()},
$S:0}
C.cMv.prototype={
$0(){var x=this.a.c
x.toString
return A.ac(x).ah("/u/"+A.o(this.b.r),null,y.X)},
$S:0}
C.cMt.prototype={
$0(){return this.a.TQ(this.b,this.c)},
$S:0}
C.cMu.prototype={
$0(){var x=this.a.c
x.toString
return A.ac(x).ah("/cobrar",null,y.X)},
$S:0}
C.bVj.prototype={
$0(){},
$S:0}
C.bXs.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.k.aQ(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dG(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bXl.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bXm.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bXn.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bXz.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.fi(new A.a9(Date.now(),0,!1)))x.a8b("expired")
else x.m(new C.bXy())},
$S:57}
C.bXy.prototype={
$0(){},
$S:0}
C.bXA.prototype={
$1(d){return this.aK8(d)},
aK8(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.aqd(A.U(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.r(J.i(t,"state"),"paid"))s.a8b("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:514}
C.bXr.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.a9(Date.now(),0,!1)},
$S:0}
C.bXx.prototype={
$1(d){var x=null
return new A.fh(D.cgb,D.cjV,A.a([new A.aq(A.d2(B.nK,x,x,new C.bXv(d),x,x),x),new A.aq(A.bI(D.chu,new C.bXw(this.a,d),x),x)],y.p),x)},
$S:21}
C.bXv.prototype={
$0(){return A.ah(this.a,!1).bd()},
$S:0}
C.bXw.prototype={
$0(){A.ah(this.b,!1).bd()
var x=this.a.c
x.toString
A.ac(x).ah("/partner-payments/setup",null,y.X)},
$S:0}
C.bXj.prototype={
$1(d){var x=null
return new A.fh(D.cjx,D.ciR,A.a([new A.aq(A.d2(D.cjU,x,x,new C.bXh(d),x,x),x),new A.aq(A.bI(D.chq,new C.bXi(d),x),x)],y.p),x)},
$S:21}
C.bXh.prototype={
$0(){return A.ah(this.a,!1).ag(!1)},
$S:0}
C.bXi.prototype={
$0(){return A.ah(this.a,!1).ag(!0)},
$S:0}
C.bXk.prototype={
$0(){return this.a.r=null},
$S:0}
C.bXq.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.iv(0,B.j4)},
$S:0}
C.bXB.prototype={
$2(d,e){if(!d)this.a.ap7()},
$S:145}
C.bXo.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.W(16),t=A.W(16)
return A.T(A.bk(x,!0,x,A.ib(!1,B.aO,!0,x,A.fP(!1,t,!0,A.az(A.bY(w?D.aHX:A.f(d,x,x,x,x,x,B.nI,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bXp(this.a,d),x,x,x,x,x,x,x),B.m,B.u,0,x,x,new A.h0(u,D.MA),x,x,B.dy),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a9,x),1)},
$S:122}
C.bXp.prototype={
$0(){return this.a.bn2(this.b)},
$S:0}
C.bXu.prototype={
$2(d,e){var x=null
return A.v(x,A.z(A.a([A.T(A.f(d,x,x,x,x,x,B.c2,x,x),1),e],y.p),B.r,x,B.h,B.i,0,x),B.m,x,x,D.MP,x,x,x,B.bZ,x,x,x)},
$S:1471}
C.bXt.prototype={
$0(){var x=this.a.c
x.toString
return A.ah(x,!1).j1()},
$S:0}
C.cAL.prototype={
$0(){return this.a.d=null},
$S:0}
C.cAM.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cAJ.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aKr(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aKr(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.aqd(A.U(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a7(s)
if(J.r(r.h(s,"state"),"paid"))throw A.t(D.amS)
t=r.h(s,"error")
if(t!=null)throw A.t(A.b7f(A.o(t)))
v=A.d82(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:160}
C.cAK.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.q1
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.aqd(A.U(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.S(r.r(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1472}
C.cAN.prototype={
$0(){return A.i3(this.a,!0)},
$S:0}
C.cAO.prototype={
$0(){return A.i3(this.a,!0)},
$S:0}
C.cP4.prototype={
$0(){return A.i3(this.a,!0)},
$S:0}
C.cP5.prototype={
$0(){return A.i3(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"e9k","e0W",4)
var u
w(u=C.ag2.prototype,"gap8","TR",0)
v(u,"gbiw","a8b",3)
w(u,"gb5y","EC",0)
w(u,"gbgR","atj",1)
w(u,"gb5x","ap7",1)
w(C.ake.prototype,"gb5z","Kw",0)})();(function inheritance(){var x=a.inheritMany
x(A.P,[C.aBp,C.a9H,C.aEh,C.HN])
x(A.bt,[C.d4r,C.bXz,C.bXA,C.bXx,C.bXj,C.bXo,C.cAJ])
x(A.F,[C.aoe,C.IX,C.xK,C.xx,C.aVG])
x(A.K,[C.HO,C.F0,C.H9])
x(A.a0,[C.aUY,C.ag2,C.ake])
x(A.bO,[C.cMr,C.cMs,C.cMy,C.cMx,C.cMw,C.cMv,C.cMt,C.cMu,C.bVj,C.bXs,C.bXl,C.bXm,C.bXn,C.bXy,C.bXr,C.bXv,C.bXw,C.bXh,C.bXi,C.bXk,C.bXq,C.bXp,C.bXt,C.cAL,C.cAM,C.cAK,C.cAN,C.cAO,C.cP4,C.cP5])
x(A.ck,[C.cMz,C.bXB,C.bXu])})()
A.bu(b.typeUniverse,JSON.parse('{"aoe":{"F":[],"e":[],"h":[]},"IX":{"F":[],"e":[],"h":[]},"HO":{"K":[],"e":[],"h":[]},"aUY":{"a0":["HO"]},"xK":{"F":[],"e":[],"h":[]},"xx":{"F":[],"e":[],"h":[]},"F0":{"K":[],"e":[],"h":[]},"ag2":{"a0":["F0"]},"H9":{"K":[],"e":[],"h":[]},"ake":{"a0":["H9"]},"aVG":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cK"),E:x("p<aEh>"),s:x("p<c>"),p:x("p<e>"),P:x("a2<c,@>"),f:x("a2<@,@>"),w:x("dx"),K:x("P"),y:x("a9H"),m:x("pe"),k:x("+(c,bn)"),R:x("+at,result(a9?,c)"),u:x("+error,request(c?,aBp?)"),A:x("HN"),N:x("c"),v:x("aS<HN>"),q:x("di"),x:x("C"),z:x("@"),g:x("q<@>?"),X:x("P?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.MA=new A.bg(B.ba,0.5,B.K,-1)
D.aiw=new A.dA(D.MA,B.aa,B.aa,B.aa)
D.MP=new A.L(null,null,D.aiw,null,null,null,B.y)
D.amS=new A.F5("invalid_state")
D.avu=new A.Z(14,18,14,18)
D.aFF=new A.b5(57483,"HeroiconsSolid",null,!1)
D.aHX=new A.b0(D.aFF,22,B.z,null,null,null)
D.aJ8=new A.dJ(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aK,null,null,B.aK,B.aK,!0,null,null,null,null)
D.c33=new A.lt(40,40,20,B.u,0,null)
D.c2X=new A.lt(null,32,12,B.u,1,null)
D.aDm=new A.b8(1,B.ad,D.c2X,null)
D.bAJ=x([D.c33,B.a0,D.aDm],y.p)
D.bZR=new A.l_(B.bC,B.h,B.i,B.r,null,B.bX,null,0,D.bAJ,null)
D.c2Y=new A.lt(null,120,22,B.u,1,null)
D.c32=new A.lt(null,56,22,B.u,2,null)
D.c35=new A.lt(null,52,26,B.u,2,null)
D.aMv=x([D.bZR,B.br,D.c2Y,B.R,D.c32,B.Z,D.c35],y.p)
D.bBy=x(["1","2","3"],y.s)
D.bAf=x(["4","5","6"],y.s)
D.bxW=x(["7","8","9"],y.s)
D.baO=x(["00","0","del"],y.s)
D.bGj=x([D.bBy,D.bAf,D.bxW,D.baO],A.B("p<q<c>>"))
D.a4L=new C.a9H("error",null,"",0,null)
D.bWb=new A.S("Cancelado",!1)
D.bWk=new A.S("Expirou",!1)
D.bXL=new A.S("\xc0 espera\u2026",!1)
D.bYl=new A.bV(I.lz,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bYL=new A.bV(B.hQ,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bZ_=new A.bV(B.p4,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bZ2=new A.bV(B.FM,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bDs=x([],y.E)
D.Jf=new C.HN("error",null,null,null,D.bDs,"entry",null)
D.axR=new A.mO(B.fV,150,3,null,null)
D.amt=new A.eg(B.E,null,null,D.axR,null)
D.c2y=new A.bD(null,214,D.amt,null)
D.c3p=new A.zR(!1,3,null)
D.c7Y=new A.Q(!0,B.z,null,null,null,null,44,B.C,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ccq=new A.Q(!0,B.z,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfF=new A.A("Leste o QR agora",null,B.G,null,null,null,null,null,null,null)
D.cfV=new A.A("O qu\xea",null,B.G,null,null,null,null,null,null,null)
D.cgb=new A.A("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.cgi=new A.A("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.j7,null,null,null,null,null,null,null)
D.chq=new A.A("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.chu=new A.A("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.cil=new A.A("Ver perfil",null,B.qm,null,null,null,null,null,null,null)
D.ciR=new A.A("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cjx=new A.A("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cjU=new A.A("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cjV=new A.A("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.ckm=new A.A("Cobrar",null,B.jY,null,null,null,null,null,null,null)
D.cpR=new A.A("Quem \xe9",null,B.fP,null,null,null,null,null,null,null)
D.cyK=new C.xK("Verificado",!0,null)
D.afP=new C.xK("Por registar",!1,null)
D.cyL=new C.xK("Sem bilhete pago",!1,null)
D.cyM=new C.xK("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"ekZ","dgc",()=>{var w=A.W(16)
return A.dNx(A.aX(B.ba,B.K,0.5),w,null,B.u,null,null,B.y)})})()};
(a=>{a["9Ycqrtf+TpZF3kAoeWuv8C+vZNc="]=a.current})($__dart_deferred_initializers__);