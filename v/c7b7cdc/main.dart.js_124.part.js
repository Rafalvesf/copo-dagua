((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
d1T(d,e){return C.e8v(d,e)},
e8v(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$d1T=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.O().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aD("create_pay_request",A.U(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$d1T)
case 7:s=g
r=y.f
if(r.b(s)&&J.r(J.i(s,"result"),"ok")){r=A.o(J.i(s,"id"))
q=A.o(J.i(s,"code"))
p=A.co(A.o(J.i(s,"expires_at")))
p=p==null?null:p.c6()
if(p==null)p=new A.a9(Date.now(),0,!1).cm(6e8)
v=new A.a0R(null,new C.aBq(r,q,p))
x=1
break}r=r.b(s)?A.o(J.i(s,"result")):"error"
v=new A.a0R(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.a0R("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$d1T,w)},
d0T(d){return C.e7M(d)},
e7M(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$d0T=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.O().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aD("cancel_pay_request",A.U(["p_id",d],y.N,s),s),$async$d0T)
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
return A.m($async$d0T,w)},
eaC(d,e){var x=$.O().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.Ol(0,"pay-request-"+d,B.zQ).Qk(new C.d4e(e),B.IQ,new G.Hj(H.zF,"id",d),"public","pay_requests").S9(0)},
d7P(d){return C.ebV(d)},
ebV(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$d7P=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.O().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aD("pay_request_info",A.U(["p_code",d],y.N,q),q),$async$d7P)
case 7:s=f
if(!y.f.b(s)){v=D.a4E
x=1
break}r=A.o(J.i(s,"result"))
q=A.y(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.o(p==null?"":p)
o=A.az(J.i(s,"amount_cents"))
o=o==null?null:B.j.H(o)
if(o==null)o=0
n=A.y(J.i(s,"description"))
v=new C.a9G(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a4E
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$d7P,w)},
aqc(d){return C.e8W(d)},
e8W(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$aqc=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.O().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f5("event-pay",d),$async$aqc)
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
if(o instanceof A.p3){q=o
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
return A.m($async$aqc,w)},
aBq:function aBq(d,e,f){this.a=d
this.b=e
this.c=f},
d4e:function d4e(d){this.a=d},
a9G:function a9G(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dd3(d){return C.ecK(d)},
ecK(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$dd3=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aD("scan_qr",A.U(["p_token",b0],y.N,o),o),$async$dd3)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.Jb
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
a1=A.co(A.o(a1==null?"":a1))
a2=A.y(h.h(i,"booking_number"))
a3=A.az(h.h(i,"people"))
a3=a3==null?null:B.j.H(a3)
a4=J.r(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.y(J.i(g,"status")):null
if(a5){a5=A.az(J.i(g,"quantity"))
a5=a5==null?null:B.j.H(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.co(A.o(a7==null?"":a7))
a7=a7==null?null:a7.c6()
J.r(h.h(i,"can_charge"),!0)
J.b4(r,new C.aEh(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.y(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dV(p)
p=p===!0?"entry":"profile"}k=A.y(J.i(s,"profile_id"))
v=new C.HK(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.aa(a9) instanceof A.cP){v=D.Jb
x=1
break}else{v=D.Jb
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$dd3,w)},
b1T(d,e){return C.ecJ(d,e)},
ecJ(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$b1T=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.O().b
p===$&&A.b()
x=10
return A.d(p.aD("scan_booking_arrival",A.U(["p_scan",d,"p_booking",e.c],r,q),q),$async$b1T)
case 10:o=g
x=8
break
case 9:p=$.O().b
p===$&&A.b()
x=11
return A.d(p.aD("scan_check_in",A.U(["p_scan",d,"p_wedding",e.b],r,q),q),$async$b1T)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.a0P(null,"error")
x=1
break}r=A.o(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.co(A.o(q==null?"":q))
q=q==null?null:q.c6()
v=new A.a0P(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.a0P(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$b1T,w)},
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
HK:function HK(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dlH(d){return B.f.aI(B.k.k(A.f5(d)),2,"0")+":"+B.f.aI(B.k.k(A.f0(d)),2,"0")},
dwg(d){return new C.HL(d,null)},
dNt(){return new C.EX(null)},
dUn(d){return new C.H7(d,null)},
e0B(d){var x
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
default:x=A.b1p(d)
break}return x},
e0D(d){var x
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
e0C(d){var x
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
aog:function aog(d,e){this.c=d
this.a=e},
IT:function IT(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
HL:function HL(d,e){this.c=d
this.a=e},
aV_:function aV_(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cMm:function cMm(d,e){this.a=d
this.b=e},
cMn:function cMn(d,e,f){this.a=d
this.b=e
this.c=f},
cMu:function cMu(d){this.a=d},
cMt:function cMt(d){this.a=d},
cMs:function cMs(d){this.a=d},
cMr:function cMr(d){this.a=d},
cMq:function cMq(d,e){this.a=d
this.b=e},
cMo:function cMo(d,e,f){this.a=d
this.b=e
this.c=f},
cMp:function cMp(d){this.a=d},
xJ:function xJ(d,e,f){this.c=d
this.d=e
this.a=f},
xv:function xv(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bVh:function bVh(){},
EX:function EX(d){this.a=d},
ag3:function ag3(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bXq:function bXq(d,e){this.a=d
this.b=e},
bXj:function bXj(d){this.a=d},
bXk:function bXk(d){this.a=d},
bXl:function bXl(d,e){this.a=d
this.b=e},
bXx:function bXx(d,e){this.a=d
this.b=e},
bXw:function bXw(){},
bXy:function bXy(d,e){this.a=d
this.b=e},
bXp:function bXp(d,e){this.a=d
this.b=e},
bXv:function bXv(d){this.a=d},
bXt:function bXt(d){this.a=d},
bXu:function bXu(d,e){this.a=d
this.b=e},
bXh:function bXh(){},
bXf:function bXf(d){this.a=d},
bXg:function bXg(d){this.a=d},
bXi:function bXi(d){this.a=d},
bXo:function bXo(d){this.a=d},
bXz:function bXz(d){this.a=d},
bXm:function bXm(d){this.a=d},
bXn:function bXn(d,e){this.a=d
this.b=e},
bXs:function bXs(){},
bXr:function bXr(d){this.a=d},
H7:function H7(d,e){this.c=d
this.a=e},
akf:function akf(){this.c=this.a=this.d=null},
cAz:function cAz(d){this.a=d},
cAA:function cAA(d,e){this.a=d
this.b=e},
cAx:function cAx(d){this.a=d},
cAy:function cAy(d){this.a=d},
cAB:function cAB(d){this.a=d},
cAC:function cAC(d){this.a=d},
aVI:function aVI(d,e,f){this.c=d
this.d=e
this.a=f},
cP_:function cP_(d){this.a=d},
cP0:function cP0(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[94]
G=c[137]
H=c[262]
C=a.updateHolder(c[14],C)
D=c[319]
I=c[251]
K=c[320]
L=c[62]
F=c[321]
C.aBq.prototype={}
C.a9G.prototype={}
C.aEh.prototype={}
C.HK.prototype={
gau(d){return this.c}}
C.aog.prototype={
t(d){var x=null
return A.u(x,this.c,B.m,x,x,$.dg0(),x,x,x,B.cD,x,x,x)}}
C.IT.prototype={
t(d){var x=null,w=A.a([A.T(A.f(this.c,x,x,x,x,B.c2,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.f(v,x,x,x,x,B.bp,x,x))
v=this.e
if(v!=null)w.push(v)
return A.u(x,A.z(w,B.r,B.h,B.i,0,x),B.m,x,x,D.ML,x,x,x,B.eC,x,x,x)}}
C.HL.prototype={
P(){return new C.aV_(A.J(y.N,y.R))}}
C.aV_.prototype={
N0(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$N0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.dd3(u.a.c),$async$N0)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ac(t).yW("/u/"+A.o(s),null,y.X)
v=new A.aQ($.aZ,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$N0,w)},
a7o(d,e){var x=e.c
return x==null?"e"+e.b:x},
TR(d,e){return this.b0O(d,e)},
b0O(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$TR=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.m(new C.cMm(u,e))
t=d.b
t.toString
x=3
return A.d(C.b1T(t,e),$async$TR)
case 3:s=g
if(u.c==null){x=1
break}u.m(new C.cMn(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$TR,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.N0()
return A.cx(null,B.bt,A.bM(!0,A.awT(new C.cMu(x),w,y.A),null,B.a4,!0),!0,null)},
bmT(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bYK
break
case"own_code":x=D.bYZ
break
case"not_found":x=D.bYk
break
default:x=D.bZ1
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
q=A.a([B.m0,A.b3(r,o?B.a_:B.hG,p,p,96),B.Y,A.f(v,p,p,p,p,B.fN,B.a5,p),B.N,A.f(u,p,p,p,p,D.ccr,B.a5,p)],x)
if(o)B.e.n(q,A.a([B.ck,new A.aq(A.bE(B.uz,new C.cMs(this),p),p)],x))
return q},
b5u(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.z(A.a([new A.cm(r,44,d.d,!1,!0,s),B.a3,A.T(A.x(A.a([A.f(r,s,s,s,s,B.kS,s,s),D.cfI],x),B.A,B.h,B.i),1),B.a7,D.cyP],x),B.r,B.h,B.i,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.R,new A.cY(B.b7,s,s,A.aB(new A.aq(A.fG(D.cip,new C.cMq(this,d),A.fu(s,s,B.u,s,s,s,s,s,s,B.z,s,s,B.cp,s,B.aj,B.ba,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.aog(A.x(w,B.C,B.h,B.i),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bs,D.cgl],x))
else for(t=0;t<v.length;v.length===u||(0,A.G)(v),++t)B.e.n(w,this.bed(0,d,v[t]))
return w},
bed(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a7o(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
s=i}i=A.f(k?"A TUA MARCA\xc7\xc3O":"ENTRADA NO TEU EVENTO",n,n,n,n,B.aA,n,n)
x=y.p
r=A.a([A.f(f.d,n,n,n,n,B.kS,n,n)],x)
q=f.e
if(q!=null)r.push(new A.I(B.jt,A.f(B.bY[A.d5(q)-1]+" "+A.at(q)+" "+B.aJ[A.ag(q)-1],n,n,n,n,B.G,n,n),n))
r.push(B.ag)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.IT("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.IT("Pessoas",A.o(p),n,n))
q.push(new C.IT("Chegada",n,v?new C.xJ("Registada \xe0s "+C.dlH(w),!0,n):D.afJ,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.xJ(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.cyQ
p=v?new C.xJ("Registada \xe0s "+C.dlH(w),!0,n):D.afJ
B.e.n(r,A.a([new C.IT("Bilhete",n,q,n),new C.IT("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.I(B.kl,A.f(t,n,n,n,n,B.kP,n,n),n))
i=A.a([B.bs,i,B.am,new C.aog(A.x(r,B.C,B.h,B.i),n)],x)
if(s||k)i.push(B.R)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cMo(o,e,f):n
if(r===m)r=B.Ak
else r=A.f(k?"Registar chegada":"Registar entrada",n,n,n,n,B.jY,n,n)
t.push(A.T(A.aB(new A.aq(A.bE(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.af)
x.push(A.T(A.aB(new A.aq(A.fG(D.ckp,new C.cMp(o),A.fu(n,n,B.u,n,n,n,n,n,n,B.z,n,n,n,n,B.aj,B.ba,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.z(t,B.r,B.h,B.i,0,n))
return i}}
C.xJ.prototype={
t(d){var x=null,w=this.d,v=w?B.eb:B.f7,u=A.W(999)
return A.u(x,A.f(this.c,x,x,x,x,A.aG(x,x,w?B.ed:B.cf,x,x,x,x,x,x,x,x,12,x,x,B.B,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.m,x,x,new A.L(v,x,x,u,x,x,B.x),x,x,x,B.eg,x,x,x)}}
C.xv.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.m_:A.f(x.c,w,w,w,w,B.fi,w,w)
if(x.e)v=new A.aq(A.fG(u,x.d,A.fu(w,w,B.u,w,w,w,w,w,w,B.z,w,w,w,w,B.aj,B.ba,w,w,w,w)),w)
else{v=v?new C.bVh():x.d
v=new A.aq(A.bE(u,v,A.ca(B.P,B.z.cv(0.35),B.u,B.u,w,w,B.aj,w,w,w)),w)}return A.aB(v,52,1/0)}}
C.EX.prototype={
P(){return new C.ag3(new A.aO(B.ax,$.ae()))}}
C.ag3.prototype={
q(){this.XK()
var x=this.e
x.a_$=$.ae()
x.X$=0
this.a7()},
XK(){var x,w=this,v=w.y
if(v!=null){x=$.O().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.yZ(v)}w.y=null
v=w.z
if(v!=null)v.aw(0)
v=w.Q
if(v!=null)v.aw(0)},
bmO(d){this.m(new C.bXq(this,d))},
TS(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$TS=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.m(new C.bXj(u))
t=B.f.C(u.e.a.a)
s=u.d
x=3
return A.d(C.d1T(s,t.length===0?null:t),$async$TS)
case 3:r=e
if(u.c==null){x=1
break}u.m(new C.bXk(u))
q=r.b
if(q==null){s=r.a
v=u.bsj(s==null?"error":s)
x=1
break}u.m(new C.bXl(u,q))
u.bwr(q)
case 1:return A.l(v,w)}})
return A.m($async$TS,w)},
bwr(d){var x=this
x.XK()
x.y=C.eaC(d.a,x.gbif())
x.z=A.qQ(B.hK,new C.bXx(x,d))
x.Q=A.qQ(B.wc,new C.bXy(x,d))},
a89(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.m(new C.bXp(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aw(0)
x=w.Q
if(x!=null)x.aw(0)}},
bsj(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hw(!0,new C.bXv(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.S(y.q).f.a2(A.c3(w,w,w,w,w,B.y,w,A.f(x,w,w,w,w,w,w,w),w,B.W,w,w,w,w,w,w,w,w,w,w))},
EB(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$EB=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.hw(!0,new C.bXh(),t,y.x),$async$EB)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.d0T(s.a),$async$EB)
case 6:if(u.c==null){x=1
break}case 4:u.XK()
u.m(new C.bXi(u))
case 1:return A.l(v,w)}})
return A.m($async$EB,w)},
atg(){this.XK()
this.m(new C.bXo(this))},
ap5(){var x,w=this
if(w.r!=null)if(w.w==="open")w.EB()
else w.atg()
else{x=w.c
x.toString
A.ah(x,!1).j0()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.j_(B.ls,!1,x.gb5r(),"Voltar"),s=A.f(u?"Cobrar":"QR para pagar",w,w,w,w,B.fN,w,w)
return A.aC7(u,A.cx(w,B.bt,A.bM(!0,new A.I(K.EA,A.x(A.a([new A.cY(B.b7,w,w,t,w),B.R,s,B.bs,A.T(u?x.beo():x.bnl(v),1)],y.p),B.C,B.h,B.i),w),w,B.a4,!0),!0,w),new C.bXz(x),y.K)},
beo(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bXm(o),j=$.dg0(),i=y.p
j=A.u(n,A.x(A.a([A.f(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.G,B.a5,n),B.ag,A.bk(n,n,n,A.f(E.d2j(m),n,n,n,n,D.c7W,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.aa,n)],i),B.r,B.h,B.i),B.m,n,n,j,n,n,n,D.avr,n,n,n)
m=A.W(999)
x=A.aX(B.bf,B.K,0.5)
m=A.a([j,B.ag,A.u(n,A.z(A.a([D.cfY,B.af,A.T(A.cv(n,B.ad,!1,n,!0,B.y,n,A.cA(),o.e,n,n,n,n,n,2,D.aJ2,B.a2,!0,n,!0,n,!1,n,B.aF,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ar,n,n,n,n,n,n,n,n,n,n,n,B.kQ,!0,B.aC,n,B.i6,n,n,n,n),1)],i),B.r,B.h,B.i,0,n),B.m,n,n,new A.L(B.u,n,x,m,n,n,B.x),n,44,n,B.cp,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bGd[w]
x=B.e.gI(v)==="1"?16:10
u=A.a([],i)
for(t=A.cp(v,0,j),s=J.ab(t.a),r=t.b,t=new A.aS(s,r,A.w(t).i("aS<1>"));t.p();){q=t.c
q=q>=0?new A.S(r+q,s.gB(s)):A.af(A.bp())
p=A.a([],i)
if(q.a>0)p.push(B.af)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bG(n,x,n,n),A.z(u,B.r,B.h,B.i,0,n)],i))}m=A.T(A.d6(m,n,B.a4,n,!1,!1),1)
j=o.f
return A.x(A.a([m,B.R,new C.xv("Mostrar o QR para pagar",l?o.gap6():n,!1,j,n)],i),B.C,B.h,B.i)},
bnl(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.ca(new A.a9(Date.now(),0,!1)).a
x=h<0?0:B.k.aO(h,1e6)
w=""+B.k.aO(x,60)+":"+B.f.aI(B.k.k(B.k.az(x,60)),2,"0")
v=B.f.C(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.S("Pago \xe0s "+C.dlH(h==null?new A.a9(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bWj
break
case"cancelled":h=D.bWa
break
default:h=D.bXK
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bXs()
q=j.c
q.toString
q=A.n_(q,!1).V(0,$.bc(),y.D).b
p=q==null?i:q.x
q=$.dg0()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.C(p).length!==0)n.push(A.f(B.f.C(p),i,i,i,i,B.kS,B.a5,i))
n.push(new A.I(B.jt,A.f(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.G,B.a5,i),i))
n.push(B.R)
if(g)n.push(D.c2y)
else{m=A.W(16)
l=A.aX(B.bf,B.K,0.5)
k=f?1:0.15
n.push(A.u(i,A.eG(A.aCv(B.u,A.jz("/pagar/"+d.b),B.tV,B.tW,B.a4,"QR para pagar "+E.d2j(j.d),186),k),B.m,i,i,new A.L(B.u,i,l,m,i,i,B.x),i,i,i,B.cD,i,i,i))}n.push(B.R)
n.push(A.f(E.d2j(j.d),i,i,i,i,B.fN,i,i))
n.push(B.an)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.f(m,i,i,i,i,B.G,B.a5,i))
if(f)B.e.n(n,A.a([B.ag,D.cyR],o))
q=A.u(i,A.x(n,B.r,B.h,B.i),B.m,i,i,q,i,i,i,B.cD,i,i,i)
n=A.bk(i,i,i,h.$2("Estado",new C.xJ(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.aa,i)
h=A.a([A.T(A.d6(A.a([q,B.aB,n,h.$2("Expira em",A.f(f?w:"\u2014",i,i,i,i,B.bp,i,i))],o),i,B.a4,i,!1,!1),1),B.R],o)
if(f)h.push(new C.xv("Cancelar cobran\xe7a",j.gb5s(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.xv("Nova cobran\xe7a",j.gbgE(),!1,!1,i),B.ag,new C.xv("Fechar",new C.bXr(j),!0,!1,i)],o))
else h.push(new C.xv("Mostrar outro QR",j.gap6(),!1,j.f,i))
return A.x(h,B.C,B.h,B.i)}}
C.H7.prototype={
P(){return new C.akf()}}
C.akf.prototype={
ac(){this.an()
this.Kx()},
Kx(){var x=0,w=A.n(y.H),v=this,u
var $async$Kx=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.m(new C.cAz(v))
x=2
return A.d(C.d7P(v.a.c),$async$Kx)
case 2:u=e
if(v.c!=null)v.m(new C.cAA(v,u))
return A.l(null,w)}})
return A.m($async$Kx,w)},
aZc(d){var x=null,w=d.e,v=w==null?x:B.f.C(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.pe("",d.c,"pay_request",d.d/100,x,x,new C.cAx(this),!1,new C.cAy(d),B.Y9,x,w,C.e8Z(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.Xh(this.aZc(t),u)
x=s?"Pagar":C.e0D(t.a)
if(s)s=D.aMq
else{s=t.a
w=y.p
v=A.a([A.bY(A.yH(s==="paid"?B.fU:B.mJ,3,u,120),u,u),B.R,A.f(C.e0C(s),u,u,u,u,B.jU,B.a5,u),B.bd],w)
if(s==="error")B.e.n(v,A.a([new C.xv("Tentar outra vez",this.gb5t(),!1,!1,u),B.ag,new C.xv("Fechar",new C.cAB(d),!0,!1,u)],w))
else v.push(new C.xv("OK",new C.cAC(d),!1,!1,u))
s=v}return new C.aVI(x,s,u)}}
C.aVI.prototype={
t(d){var x=null,w=A.aK(d,x,y.w).w,v=A.T(A.cZ(B.bA,x,B.a2,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cP_(d),x,x,x,x,x,x,!1,B.aR),1),u=y.p,t=A.a([A.bY(A.u(x,x,B.m,x,x,new A.L(F.O2,x,x,A.W(3),x,x,B.x),x,5,x,x,x,x,40),x,x),B.aB,A.z(A.a([A.T(A.f(this.c,x,x,x,x,B.aP,x,x),1),A.j_(B.hi,!1,new C.cP0(d),"Fechar")],u),B.r,B.h,B.i,0,x),B.Y],u)
B.e.n(t,this.d)
return A.i9(!1,B.aO,!0,x,A.x(A.a([v,A.u(x,A.x(t,B.C,B.h,B.I),B.m,x,x,F.MQ,x,x,x,new A.Z(20,10,20,20+w.r.d),x,x,1/0)],u),B.r,B.jI,B.i),B.m,x,0,x,x,x,x,x,B.hq)}}
var z=a.updateTypes(["E<~>()","~()","F(N,lC<HK>)","~(c)","c(c)"])
C.d4e.prototype={
$1(d){return this.a.$1(A.o(d.e.h(0,"status")))},
$S:164}
C.cMm.prototype={
$0(){var x=this.a
return x.f=x.a7o(0,this.b)},
$S:0}
C.cMn.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a7o(0,this.b),this.c)},
$S:0}
C.cMu.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.c3o
x=y.p
w=A.a([A.z(A.a([A.j_(B.ls,!1,new C.cMt(d),"Voltar")],x),B.r,B.h,B.i,0,null)],x)
v=u.a==="ok"
if(v)B.e.n(w,A.a([B.R,D.cpS,B.bs],x))
else w.push(B.Y)
x=this.a
if(!v)B.e.n(w,x.bmT(u))
else B.e.n(w,x.b5u(u))
return A.d6(w,null,B.Q1,null,!1,!1)},
$S:z+2}
C.cMt.prototype={
$0(){return A.ah(this.a,!1).j0()},
$S:0}
C.cMs.prototype={
$0(){var x=this.a
return x.m(new C.cMr(x))},
$S:0}
C.cMr.prototype={
$0(){var x=this.a
return x.d=x.N0()},
$S:0}
C.cMq.prototype={
$0(){var x=this.a.c
x.toString
return A.ac(x).ag("/u/"+A.o(this.b.r),null,y.X)},
$S:0}
C.cMo.prototype={
$0(){return this.a.TR(this.b,this.c)},
$S:0}
C.cMp.prototype={
$0(){var x=this.a.c
x.toString
return A.ac(x).ag("/cobrar",null,y.X)},
$S:0}
C.bVh.prototype={
$0(){},
$S:0}
C.bXq.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.k.aO(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dx(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bXj.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bXk.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bXl.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bXx.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.fh(new A.a9(Date.now(),0,!1)))x.a89("expired")
else x.m(new C.bXw())},
$S:58}
C.bXw.prototype={
$0(){},
$S:0}
C.bXy.prototype={
$1(d){return this.aK6(d)},
aK6(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.aqc(A.U(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.r(J.i(t,"state"),"paid"))s.a89("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:514}
C.bXp.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.a9(Date.now(),0,!1)},
$S:0}
C.bXv.prototype={
$1(d){var x=null
return new A.fh(D.cge,D.cjY,A.a([new A.aq(A.d2(B.nN,x,x,new C.bXt(d),x,x),x),new A.aq(A.bE(D.chw,new C.bXu(this.a,d),x),x)],y.p),x)},
$S:21}
C.bXt.prototype={
$0(){return A.ah(this.a,!1).bg()},
$S:0}
C.bXu.prototype={
$0(){A.ah(this.b,!1).bg()
var x=this.a.c
x.toString
A.ac(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
C.bXh.prototype={
$1(d){var x=null
return new A.fh(D.cjB,D.ciV,A.a([new A.aq(A.d2(D.cjX,x,x,new C.bXf(d),x,x),x),new A.aq(A.bE(D.chs,new C.bXg(d),x),x)],y.p),x)},
$S:21}
C.bXf.prototype={
$0(){return A.ah(this.a,!1).af(!1)},
$S:0}
C.bXg.prototype={
$0(){return A.ah(this.a,!1).af(!0)},
$S:0}
C.bXi.prototype={
$0(){return this.a.r=null},
$S:0}
C.bXo.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.iv(0,B.j4)},
$S:0}
C.bXz.prototype={
$2(d,e){if(!d)this.a.ap5()},
$S:155}
C.bXm.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.W(16),t=A.W(16)
return A.T(A.bk(x,!0,x,A.i9(!1,B.aO,!0,x,A.fN(!1,t,!0,A.aB(A.bY(w?D.aHS:A.f(d,x,x,x,x,B.nL,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bXn(this.a,d),x,x,x,x,x,x,x),B.m,B.u,0,x,x,new A.fY(u,D.Mw),x,x,B.dB),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.aa,x),1)},
$S:127}
C.bXn.prototype={
$0(){return this.a.bmO(this.b)},
$S:0}
C.bXs.prototype={
$2(d,e){var x=null
return A.u(x,A.z(A.a([A.T(A.f(d,x,x,x,x,B.c2,x,x),1),e],y.p),B.r,B.h,B.i,0,x),B.m,x,x,D.ML,x,x,x,B.c_,x,x,x)},
$S:1468}
C.bXr.prototype={
$0(){var x=this.a.c
x.toString
return A.ah(x,!1).j0()},
$S:0}
C.cAz.prototype={
$0(){return this.a.d=null},
$S:0}
C.cAA.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cAx.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aKp(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aKp(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.aqc(A.U(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a7(s)
if(J.r(r.h(s,"state"),"paid"))throw A.t(D.amK)
t=r.h(s,"error")
if(t!=null)throw A.t(A.b7g(A.o(t)))
v=A.d7Q(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:161}
C.cAy.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.q3
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.aqc(A.U(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.S(r.r(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1469}
C.cAB.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cAC.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cP_.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cP0.prototype={
$0(){return A.i2(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"e8Z","e0B",4)
var u
w(u=C.ag3.prototype,"gap6","TS",0)
v(u,"gbif","a89",3)
w(u,"gb5s","EB",0)
w(u,"gbgE","atg",1)
w(u,"gb5r","ap5",1)
w(C.akf.prototype,"gb5t","Kx",0)})();(function inheritance(){var x=a.inheritMany
x(A.P,[C.aBq,C.a9G,C.aEh,C.HK])
x(A.bs,[C.d4e,C.bXx,C.bXy,C.bXv,C.bXh,C.bXm,C.cAx])
x(A.F,[C.aog,C.IT,C.xJ,C.xv,C.aVI])
x(A.K,[C.HL,C.EX,C.H7])
x(A.a1,[C.aV_,C.ag3,C.akf])
x(A.bN,[C.cMm,C.cMn,C.cMt,C.cMs,C.cMr,C.cMq,C.cMo,C.cMp,C.bVh,C.bXq,C.bXj,C.bXk,C.bXl,C.bXw,C.bXp,C.bXt,C.bXu,C.bXf,C.bXg,C.bXi,C.bXo,C.bXn,C.bXr,C.cAz,C.cAA,C.cAy,C.cAB,C.cAC,C.cP_,C.cP0])
x(A.ci,[C.cMu,C.bXz,C.bXs])})()
A.bt(b.typeUniverse,JSON.parse('{"aog":{"F":[],"e":[],"h":[]},"IT":{"F":[],"e":[],"h":[]},"HL":{"K":[],"e":[],"h":[]},"aV_":{"a1":["HL"]},"xJ":{"F":[],"e":[],"h":[]},"xv":{"F":[],"e":[],"h":[]},"EX":{"K":[],"e":[],"h":[]},"ag3":{"a1":["EX"]},"H7":{"K":[],"e":[],"h":[]},"akf":{"a1":["H7"]},"aVI":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cJ"),E:x("p<aEh>"),s:x("p<c>"),p:x("p<e>"),P:x("a2<c,@>"),f:x("a2<@,@>"),w:x("dv"),K:x("P"),y:x("a9G"),m:x("pf"),k:x("+(c,bm)"),R:x("+at,result(a9?,c)"),u:x("+error,request(c?,aBq?)"),A:x("HK"),N:x("c"),v:x("aQ<HK>"),q:x("dh"),x:x("C"),z:x("@"),g:x("q<@>?"),X:x("P?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Mw=new A.bg(B.bf,0.5,B.K,-1)
D.aip=new A.dA(D.Mw,B.a8,B.a8,B.a8)
D.ML=new A.L(null,null,D.aip,null,null,null,B.x)
D.amK=new A.F1("invalid_state")
D.avr=new A.Z(14,18,14,18)
D.aFz=new A.b8(57483,"HeroiconsSolid",null,!1)
D.aHS=new A.b0(D.aFz,22,B.z,null,null,null)
D.aJ2=new A.dI(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aK,null,null,B.aK,B.aK,!0,null,null,null,null)
D.c32=new A.lt(40,40,20,B.u,0,null)
D.c2W=new A.lt(null,32,12,B.u,1,null)
D.aDg=new A.b5(1,B.ac,D.c2W,null)
D.bAC=x([D.c32,B.a3,D.aDg],y.p)
D.bZQ=new A.kZ(B.bC,B.h,B.i,B.r,null,B.bT,null,0,D.bAC,null)
D.c2X=new A.lt(null,120,22,B.u,1,null)
D.c31=new A.lt(null,56,22,B.u,2,null)
D.c34=new A.lt(null,52,26,B.u,2,null)
D.aMq=x([D.bZQ,B.bs,D.c2X,B.R,D.c31,B.Y,D.c34],y.p)
D.bBr=x(["1","2","3"],y.s)
D.bA9=x(["4","5","6"],y.s)
D.bxR=x(["7","8","9"],y.s)
D.baJ=x(["00","0","del"],y.s)
D.bGd=x([D.bBr,D.bA9,D.bxR,D.baJ],A.B("p<q<c>>"))
D.a4E=new C.a9G("error",null,"",0,null)
D.bWa=new A.S("Cancelado",!1)
D.bWj=new A.S("Expirou",!1)
D.bXK=new A.S("\xc0 espera\u2026",!1)
D.bYk=new A.bV(I.lz,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bYK=new A.bV(B.hg,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bYZ=new A.bV(B.p7,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bZ1=new A.bV(B.FM,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bDl=x([],y.E)
D.Jb=new C.HK("error",null,null,null,D.bDl,"entry",null)
D.axK=new A.nv(B.fU,150,3,null,null)
D.aml=new A.ej(B.E,null,null,D.axK,null)
D.c2y=new A.bG(null,214,D.aml,null)
D.c3o=new A.zR(!1,3,null)
D.c7W=new A.Q(!0,B.z,null,null,null,null,44,B.B,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ccr=new A.Q(!0,B.z,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfI=new A.A("Leste o QR agora",null,B.G,null,null,null,null,null,null,null)
D.cfY=new A.A("O qu\xea",null,B.G,null,null,null,null,null,null,null)
D.cge=new A.A("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.cgl=new A.A("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.j7,null,null,null,null,null,null,null)
D.chs=new A.A("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.chw=new A.A("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.cip=new A.A("Ver perfil",null,B.qn,null,null,null,null,null,null,null)
D.ciV=new A.A("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cjB=new A.A("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cjX=new A.A("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cjY=new A.A("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.ckp=new A.A("Cobrar",null,B.jY,null,null,null,null,null,null,null)
D.cpS=new A.A("Quem \xe9",null,B.fN,null,null,null,null,null,null,null)
D.cyP=new C.xJ("Verificado",!0,null)
D.afJ=new C.xJ("Por registar",!1,null)
D.cyQ=new C.xJ("Sem bilhete pago",!1,null)
D.cyR=new C.xJ("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"ekD","dg0",()=>{var w=A.W(16)
return A.dNd(A.aX(B.bf,B.K,0.5),w,null,B.u,null,null,B.x)})})()};
(a=>{a["0wW71IuJ4uNNFmG8s1UVR7+tVDk="]=a.current})($__dart_deferred_initializers__);