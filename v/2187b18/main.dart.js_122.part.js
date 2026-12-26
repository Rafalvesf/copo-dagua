((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cOw(d,e){return C.dS2(d,e)},
dS2(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cOw=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aG("create_pay_request",A.S(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cOw)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.cS(A.p(J.i(s,"expires_at")))
p=p==null?null:p.d2()
if(p==null)p=new A.aa(Date.now(),0,!1).dv(6e8)
v=new A.ZR(null,new C.axE(r,q,p))
x=1
break}r=r.b(s)?A.p(J.i(s,"result")):"error"
v=new A.ZR(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.ZR("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cOw,w)},
cNH(d){return C.dRk(d)},
dRk(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cNH=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.Q().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aG("cancel_pay_request",A.S(["p_id",d],y.N,s),s),$async$cNH)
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
return A.m($async$cNH,w)},
dU4(d,e){var x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.MQ(0,"pay-request-"+d,B.yV).OJ(new C.cQP(e),B.Hm,new G.G0(H.yG,"id",d),"public","pay_requests").Qx(0)},
cU0(d){return C.dVi(d)},
dVi(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cU0=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aG("pay_request_info",A.S(["p_code",d],y.N,q),q),$async$cU0)
case 7:s=f
if(!y.f.b(s)){v=D.a2O
x=1
break}r=A.p(J.i(s,"result"))
q=A.y(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.p(p==null?"":p)
o=A.aA(J.i(s,"amount_cents"))
o=o==null?null:B.l.G(o)
if(o==null)o=0
n=A.y(J.i(s,"description"))
v=new C.a7k(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a2O
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cU0,w)},
amX(d){return C.dSt(d)},
dSt(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$amX=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f5("event-pay",d),$async$amX)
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
if(o instanceof A.or){q=o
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
return A.m($async$amX,w)},
axE:function axE(d,e,f){this.a=d
this.b=e
this.c=f},
cQP:function cQP(d){this.a=d},
a7k:function a7k(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cYU(d){return C.dW4(d)},
dW4(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cYU=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aG("scan_qr",A.S(["p_token",b0],y.N,o),o),$async$cYU)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.HI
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
a3=A.aA(h.h(i,"people"))
a3=a3==null?null:B.l.G(a3)
a4=J.o(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.y(J.i(g,"status")):null
if(a5){a5=A.aA(J.i(g,"quantity"))
a5=a5==null?null:B.l.G(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cS(A.p(a7==null?"":a7))
a7=a7==null?null:a7.d2()
J.o(h.h(i,"can_charge"),!0)
J.bd(r,new C.aAt(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.y(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dM(p)
p=p===!0?"entry":"profile"}k=A.y(J.i(s,"profile_id"))
v=new C.Gs(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cH){v=D.HI
x=1
break}else{v=D.HI
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cYU,w)},
aYb(d,e){return C.dW3(d,e)},
dW3(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aYb=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.Q().b
p===$&&A.b()
x=10
return A.d(p.aG("scan_booking_arrival",A.S(["p_scan",d,"p_booking",e.c],r,q),q),$async$aYb)
case 10:o=g
x=8
break
case 9:p=$.Q().b
p===$&&A.b()
x=11
return A.d(p.aG("scan_check_in",A.S(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aYb)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.ZP(null,"error")
x=1
break}r=A.p(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cS(A.p(q==null?"":q))
q=q==null?null:q.d2()
v=new A.ZP(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.ZP(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aYb,w)},
aAt:function aAt(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Gs:function Gs(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d61(d){return B.f.aP(B.k.k(A.hb(d)),2,"0")+":"+B.f.aP(B.k.k(A.fX(d)),2,"0")},
dfW(d){return new C.Gt(d,null)},
dwv(){return new C.DM(null)},
dDc(d){return new C.FO(d,null)},
dKk(d){var x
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
default:x=A.aXR(d)
break}return x},
dKm(d){var x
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
dKl(d){var x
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
al6:function al6(d,e){this.c=d
this.a=e},
HB:function HB(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Gt:function Gt(d,e){this.c=d
this.a=e},
aQD:function aQD(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cAI:function cAI(d,e){this.a=d
this.b=e},
cAJ:function cAJ(d,e,f){this.a=d
this.b=e
this.c=f},
cAQ:function cAQ(d){this.a=d},
cAP:function cAP(d){this.a=d},
cAO:function cAO(d){this.a=d},
cAN:function cAN(d){this.a=d},
cAM:function cAM(d,e){this.a=d
this.b=e},
cAK:function cAK(d,e,f){this.a=d
this.b=e
this.c=f},
cAL:function cAL(d){this.a=d},
wJ:function wJ(d,e,f){this.c=d
this.d=e
this.a=f},
ww:function ww(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bNQ:function bNQ(){},
DM:function DM(d){this.a=d},
adp:function adp(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bPX:function bPX(d,e){this.a=d
this.b=e},
bPQ:function bPQ(d){this.a=d},
bPR:function bPR(d){this.a=d},
bPS:function bPS(d,e){this.a=d
this.b=e},
bQ3:function bQ3(d,e){this.a=d
this.b=e},
bQ2:function bQ2(){},
bQ4:function bQ4(d,e){this.a=d
this.b=e},
bPW:function bPW(d,e){this.a=d
this.b=e},
bQ1:function bQ1(d){this.a=d},
bQ_:function bQ_(d){this.a=d},
bQ0:function bQ0(d,e){this.a=d
this.b=e},
bPO:function bPO(){},
bPM:function bPM(d){this.a=d},
bPN:function bPN(d){this.a=d},
bPP:function bPP(d){this.a=d},
bPV:function bPV(d){this.a=d},
bQ5:function bQ5(d){this.a=d},
bPT:function bPT(d){this.a=d},
bPU:function bPU(d,e){this.a=d
this.b=e},
bPZ:function bPZ(){},
bPY:function bPY(d){this.a=d},
FO:function FO(d,e){this.c=d
this.a=e},
ahp:function ahp(){this.c=this.a=this.d=null},
cpW:function cpW(d){this.a=d},
cpX:function cpX(d,e){this.a=d
this.b=e},
cpU:function cpU(d){this.a=d},
cpV:function cpV(d){this.a=d},
cpY:function cpY(d){this.a=d},
cpZ:function cpZ(d){this.a=d},
aRl:function aRl(d,e,f){this.c=d
this.d=e
this.a=f},
cCu:function cCu(d){this.a=d},
cCv:function cCv(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[84]
G=c[121]
H=c[228]
C=a.updateHolder(c[14],C)
D=c[280]
I=c[217]
K=c[281]
L=c[56]
F=c[282]
C.axE.prototype={}
C.a7k.prototype={}
C.aAt.prototype={}
C.Gs.prototype={
gaq(d){return this.c}}
C.al6.prototype={
t(d){var x=null
return A.x(x,this.c,B.p,x,x,$.d0y(),x,x,x,B.cu,x,x,x)}}
C.HB.prototype={
t(d){var x=null,w=A.a([A.V(A.f(this.c,x,x,x,x,B.bW,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.f(v,x,x,x,x,B.bH,x,x))
v=this.e
if(v!=null)w.push(v)
return A.x(x,A.F(w,B.t,B.h,B.j,0,x),B.p,x,x,D.Lc,x,x,x,B.ex,x,x,x)}}
C.Gt.prototype={
P(){return new C.aQD(A.H(y.N,y.R))}}
C.aQD.prototype={
LA(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$LA=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cYU(u.a.c),$async$LA)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.af(t).yg("/u/"+A.p(s),null,y.X)
v=new A.aW($.aZ,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$LA,w)},
a4Y(d,e){var x=e.c
return x==null?"e"+e.b:x},
Sd(d,e){return this.aWB(d,e)},
aWB(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Sd=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cAI(u,e))
t=d.b
t.toString
x=3
return A.d(C.aYb(t,e),$async$Sd)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cAJ(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$Sd,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.LA()
return A.cq(null,B.bs,A.bJ(!0,A.atn(new C.cAQ(x),w,y.A),null,B.a3,!0),!0,null)},
bfB(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bUS
break
case"own_code":x=D.bV6
break
case"not_found":x=D.bUs
break
default:x=D.bV9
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
q=A.a([B.lu,A.b2(r,o?B.Z:B.hg,p,p,96),B.a_,A.f(v,p,p,p,p,B.hN,B.a4,p),B.M,A.f(u,p,p,p,p,D.c7Z,B.a4,p)],x)
if(o)B.e.n(q,A.a([B.d_,new A.ap(A.bH(B.tE,new C.cAO(this),p),p)],x))
return q},
b_X(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.F(A.a([new A.cf(r,44,d.d,!1,!0,s),B.a7,A.V(A.w(A.a([A.f(r,s,s,s,s,B.kq,s,s),D.cb7],x),B.G,B.h,B.j),1),B.a9,D.ct1],x),B.t,B.h,B.j,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.V,new A.d8(B.b9,s,s,A.aB(new A.ap(A.hA(D.cdA,new C.cAM(this,d),A.hm(s,s,B.u,s,s,s,s,s,s,B.y,s,s,B.cg,s,B.ag,B.bd,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.al6(A.w(w,B.C,B.h,B.j),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.br,D.cbH],x))
else for(t=0;t<v.length;v.length===u||(0,A.J)(v),++t)B.e.n(w,this.b89(0,d,v[t]))
return w},
b89(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a4Y(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
s=i}i=A.f(k?"A TUA MARCA\xc7\xc3O":"ENTRADA NO TEU EVENTO",n,n,n,n,B.aI,n,n)
x=y.p
r=A.a([A.f(f.d,n,n,n,n,B.kq,n,n)],x)
q=f.e
if(q!=null)r.push(new A.N(B.m9,A.f(B.cd[A.dT(q)-1]+" "+A.aw(q)+" "+B.aX[A.aj(q)-1],n,n,n,n,B.J,n,n),n))
r.push(B.ac)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.HB("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.HB("Pessoas",A.p(p),n,n))
q.push(new C.HB("Chegada",n,v?new C.wJ("Registada \xe0s "+C.d61(w),!0,n):D.adN,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wJ(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.ct2
p=v?new C.wJ("Registada \xe0s "+C.d61(w),!0,n):D.adN
B.e.n(r,A.a([new C.HB("Bilhete",n,q,n),new C.HB("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.N(B.jW,A.f(t,n,n,n,n,B.kp,n,n),n))
i=A.a([B.br,i,B.aq,new C.al6(A.w(r,B.C,B.h,B.j),n)],x)
if(s||k)i.push(B.V)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cAK(o,e,f):n
if(r===m)r=B.zm
else r=A.f(k?"Registar chegada":"Registar entrada",n,n,n,n,B.lD,n,n)
t.push(A.V(A.aB(new A.ap(A.bH(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.af)
x.push(A.V(A.aB(new A.ap(A.hA(D.cfn,new C.cAL(o),A.hm(n,n,B.u,n,n,n,n,n,n,B.y,n,n,n,n,B.ag,B.bd,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.F(t,B.t,B.h,B.j,0,n))
return i}}
C.wJ.prototype={
t(d){var x=null,w=this.d,v=w?B.dR:B.eO,u=A.a3(999)
return A.x(x,A.f(this.c,x,x,x,x,A.aK(x,x,w?B.dT:B.c9,x,x,x,x,x,x,x,x,12,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.p,x,x,new A.R(v,x,x,u,x,x,B.z),x,x,x,B.dV,x,x,x)}}
C.ww.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.lt:A.f(x.c,w,w,w,w,B.f0,w,w)
if(x.e)v=new A.ap(A.hA(u,x.d,A.hm(w,w,B.u,w,w,w,w,w,w,B.y,w,w,w,w,B.ag,B.bd,w,w,w,w)),w)
else{v=v?new C.bNQ():x.d
v=new A.ap(A.bH(u,v,A.cc(B.S,B.y.ck(0.35),B.u,B.u,w,w,B.ag,w,w,w)),w)}return A.aB(v,52,1/0)}}
C.DM.prototype={
P(){return new C.adp(new A.aJ(B.at,$.ab()))}}
C.adp.prototype={
m(){this.VG()
var x=this.e
x.a0$=$.ab()
x.X$=0
this.a8()},
VG(){var x,w=this,v=w.y
if(v!=null){x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.yk(v)}w.y=null
v=w.z
if(v!=null)v.aL(0)
v=w.Q
if(v!=null)v.aL(0)},
bfw(d){this.p(new C.bPX(this,d))},
Se(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$Se=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bPQ(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cOw(s,t.length===0?null:t),$async$Se)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bPR(u))
q=r.b
if(q==null){s=r.a
v=u.bkS(s==null?"error":s)
x=1
break}u.p(new C.bPS(u,q))
u.boD(q)
case 1:return A.l(v,w)}})
return A.m($async$Se,w)},
boD(d){var x=this
x.VG()
x.y=C.dU4(d.a,x.gbbm())
x.z=A.q8(B.hV,new C.bQ3(x,d))
x.Q=A.q8(B.vf,new C.bQ4(x,d))},
a5F(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bPW(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aL(0)
x=w.Q
if(x!=null)x.aL(0)}},
bkS(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hh(!0,new C.bQ1(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.O(y.q).f.a3(A.c0(w,w,w,w,w,B.x,w,A.f(x,w,w,w,w,w,w,w),w,B.T,w,w,w,w,w,w,w,w,w,w))},
DI(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$DI=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.hh(!0,new C.bPO(),t,y.x),$async$DI)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cNH(s.a),$async$DI)
case 6:if(u.c==null){x=1
break}case 4:u.VG()
u.p(new C.bPP(u))
case 1:return A.l(v,w)}})
return A.m($async$DI,w)},
apw(){this.VG()
this.p(new C.bPV(this))},
alJ(){var x,w=this
if(w.r!=null)if(w.w==="open")w.DI()
else w.apw()
else{x=w.c
x.toString
A.al(x,!1).iP()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.j0(B.k2,!1,x.gb_U(),"Voltar"),s=A.f(u?"Cobrar":"QR para pagar",w,w,w,w,B.hN,w,w)
return A.bqq(u,A.cq(w,B.bs,A.bJ(!0,new A.N(K.Os,A.w(A.a([new A.d8(B.b9,w,w,t,w),B.V,s,B.br,A.V(u?x.b8j():x.bfZ(v),1)],y.p),B.C,B.h,B.j),w),w,B.a3,!0),!0,w),new C.bQ5(x),y.K)},
b8j(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bPT(o),j=$.d0y(),i=y.p
j=A.x(n,A.w(A.a([A.f(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.J,B.a4,n),B.ac,A.br(n,n,n,A.f(E.cOZ(m),n,n,n,n,D.c3G,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.ab,n)],i),B.t,B.h,B.j),B.p,n,n,j,n,n,n,D.at6,n,n,n)
m=A.a3(999)
x=A.aX(B.bf,0.5)
m=A.a([j,B.ac,A.x(n,A.F(A.a([D.cbn,B.af,A.V(A.cw(n,B.a6,!1,n,!0,B.x,n,A.cC(),o.e,n,n,n,n,n,2,D.aGs,B.a2,!0,n,!0,n,!1,n,B.aF,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ap,n,n,n,n,n,n,n,n,n,n,n,B.lC,!0,B.az,n,B.hL,n,n,n,n),1)],i),B.t,B.h,B.j,0,n),B.p,n,n,new A.R(B.u,n,x,m,n,n,B.z),n,44,n,B.cg,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bDe[w]
x=B.e.gI(v)==="1"?16:10
u=A.a([],i)
for(t=A.cZ(v,0,j),s=J.ag(t.a),r=t.b,t=new A.b8(s,r,A.v(t).i("b8<1>"));t.q();){q=t.c
q=q>=0?new A.T(r+q,s.gD(s)):A.ai(A.bF())
p=A.a([],i)
if(q.a>0)p.push(B.af)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bK(n,x,n,n),A.F(u,B.t,B.h,B.j,0,n)],i))}m=A.V(A.d6(m,n,B.a3,n,!1,!1),1)
j=o.f
return A.w(A.a([m,B.V,new C.ww("Mostrar o QR para pagar",l?o.galK():n,!1,j,n)],i),B.C,B.h,B.j)},
bfZ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.ce(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.k.aO(h,1e6)
w=""+B.k.aO(x,60)+":"+B.f.aP(B.k.k(B.k.aE(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.T("Pago \xe0s "+C.d61(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bSu
break
case"cancelled":h=D.bSl
break
default:h=D.bTT
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bPZ()
q=j.c
q.toString
q=A.mx(q,!1).a_(0,$.ba(),y.D).b
p=q==null?i:q.x
q=$.d0y()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.f(B.f.B(p),i,i,i,i,B.kq,B.a4,i))
n.push(new A.N(B.m9,A.f(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.J,B.a4,i),i))
n.push(B.V)
if(g)n.push(D.bZA)
else{m=A.a3(16)
l=A.aX(B.bf,0.5)
k=f?1:0.15
n.push(A.x(i,A.fi(A.bs2(B.u,A.kl("/pagar/"+d.b),B.yL,B.yM,B.a3,"QR para pagar "+E.cOZ(j.d),186),k),B.p,i,i,new A.R(B.u,i,l,m,i,i,B.z),i,i,i,B.cu,i,i,i))}n.push(B.V)
n.push(A.f(E.cOZ(j.d),i,i,i,i,B.hN,i,i))
n.push(B.aB)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.f(m,i,i,i,i,B.J,B.a4,i))
if(f)B.e.n(n,A.a([B.ac,D.ct3],o))
q=A.x(i,A.w(n,B.t,B.h,B.j),B.p,i,i,q,i,i,i,B.cu,i,i,i)
n=A.br(i,i,i,h.$2("Estado",new C.wJ(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.ab,i)
h=A.a([A.V(A.d6(A.a([q,B.aE,n,h.$2("Expira em",A.f(f?w:"\u2014",i,i,i,i,B.bH,i,i))],o),i,B.a3,i,!1,!1),1),B.V],o)
if(f)h.push(new C.ww("Cancelar cobran\xe7a",j.gb_V(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.ww("Nova cobran\xe7a",j.gbaf(),!1,!1,i),B.ac,new C.ww("Fechar",new C.bPY(j),!0,!1,i)],o))
else h.push(new C.ww("Mostrar outro QR",j.galK(),!1,j.f,i))
return A.w(h,B.C,B.h,B.j)}}
C.FO.prototype={
P(){return new C.ahp()}}
C.ahp.prototype={
af(){this.ar()
this.Jh()},
Jh(){var x=0,w=A.n(y.H),v=this,u
var $async$Jh=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.cpW(v))
x=2
return A.d(C.cU0(v.a.c),$async$Jh)
case 2:u=e
if(v.c!=null)v.p(new C.cpX(v,u))
return A.l(null,w)}})
return A.m($async$Jh,w)},
aU8(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.oB("",d.c,"pay_request",d.d/100,x,x,new C.cpU(this),!1,new C.cpV(d),B.Ww,x,w,C.dSw(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.Vu(this.aU8(t),u)
x=s?"Pagar":C.dKm(t.a)
if(s)s=D.aJK
else{s=t.a
w=y.p
v=A.a([A.c2(A.Ec(s==="paid"?B.fQ:B.o5,3,u,120),u,u),B.V,A.f(C.dKl(s),u,u,u,u,B.jy,B.a4,u),B.bg],w)
if(s==="error")B.e.n(v,A.a([new C.ww("Tentar outra vez",this.gb_W(),!1,!1,u),B.ac,new C.ww("Fechar",new C.cpY(d),!0,!1,u)],w))
else v.push(new C.ww("OK",new C.cpZ(d),!1,!1,u))
s=v}return new C.aRl(x,s,u)}}
C.aRl.prototype={
t(d){var x=null,w=A.aO(d,x,y.w).w,v=A.V(A.d_(B.bv,x,B.a2,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cCu(d),x,x,x,x,x,x,!1,B.b_),1),u=y.p,t=A.a([A.c2(A.x(x,x,B.p,x,x,new A.R(F.Mt,x,x,A.a3(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aE,A.F(A.a([A.V(A.f(this.c,x,x,x,x,B.b1,x,x),1),A.j0(B.hx,!1,new C.cCv(d),"Fechar")],u),B.t,B.h,B.j,0,x),B.a_],u)
B.e.n(t,this.d)
return A.hZ(!1,B.aS,!0,x,A.w(A.a([v,A.x(x,A.w(t,B.C,B.h,B.I),B.p,x,x,F.Lh,x,x,x,new A.Z(20,10,20,20+w.r.d),x,x,1/0)],u),B.t,B.jl,B.j),B.p,x,0,x,x,x,x,x,B.fZ)}}
var z=a.updateTypes(["E<~>()","~()","G(K,lh<Gs>)","~(c)","c(c)"])
C.cQP.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:157}
C.cAI.prototype={
$0(){var x=this.a
return x.f=x.a4Y(0,this.b)},
$S:0}
C.cAJ.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a4Y(0,this.b),this.c)},
$S:0}
C.cAQ.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.c_n
x=y.p
w=A.a([A.F(A.a([A.j0(B.k2,!1,new C.cAP(d),"Voltar")],x),B.t,B.h,B.j,0,null)],x)
v=u.a==="ok"
if(v)B.e.n(w,A.a([B.V,D.ckc,B.br],x))
else w.push(B.a_)
x=this.a
if(!v)B.e.n(w,x.bfB(u))
else B.e.n(w,x.b_X(u))
return A.d6(w,null,B.Ou,null,!1,!1)},
$S:z+2}
C.cAP.prototype={
$0(){return A.al(this.a,!1).iP()},
$S:0}
C.cAO.prototype={
$0(){var x=this.a
return x.p(new C.cAN(x))},
$S:0}
C.cAN.prototype={
$0(){var x=this.a
return x.d=x.LA()},
$S:0}
C.cAM.prototype={
$0(){var x=this.a.c
x.toString
return A.af(x).ai("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cAK.prototype={
$0(){return this.a.Sd(this.b,this.c)},
$S:0}
C.cAL.prototype={
$0(){var x=this.a.c
x.toString
return A.af(x).ai("/cobrar",null,y.X)},
$S:0}
C.bNQ.prototype={
$0(){},
$S:0}
C.bPX.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.k.aO(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dk(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bPQ.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bPR.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bPS.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bQ3.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.fW(new A.aa(Date.now(),0,!1)))x.a5F("expired")
else x.p(new C.bQ2())},
$S:55}
C.bQ2.prototype={
$0(){},
$S:0}
C.bQ4.prototype={
$1(d){return this.aFK(d)},
aFK(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.amX(A.S(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.i(t,"state"),"paid"))s.a5F("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:515}
C.bPW.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bQ1.prototype={
$1(d){var x=null
return new A.f3(D.cbB,D.cf_,A.a([new A.ap(A.cW(B.nc,x,x,new C.bQ_(d),x,x),x),new A.ap(A.bH(D.ccN,new C.bQ0(this.a,d),x),x)],y.p),x)},
$S:20}
C.bQ_.prototype={
$0(){return A.al(this.a,!1).bs()},
$S:0}
C.bQ0.prototype={
$0(){A.al(this.b,!1).bs()
var x=this.a.c
x.toString
A.af(x).ai("/partner-payments/setup",null,y.X)},
$S:0}
C.bPO.prototype={
$1(d){var x=null
return new A.f3(D.ceE,D.ce4,A.a([new A.ap(A.cW(D.ceZ,x,x,new C.bPM(d),x,x),x),new A.ap(A.bH(D.ccJ,new C.bPN(d),x),x)],y.p),x)},
$S:20}
C.bPM.prototype={
$0(){return A.al(this.a,!1).an(!1)},
$S:0}
C.bPN.prototype={
$0(){return A.al(this.a,!1).an(!0)},
$S:0}
C.bPP.prototype={
$0(){return this.a.r=null},
$S:0}
C.bPV.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kP(0,B.kl)},
$S:0}
C.bQ5.prototype={
$2(d,e){if(!d)this.a.alJ()},
$S:180}
C.bPT.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a3(16),t=A.a3(16)
return A.V(A.br(x,!0,x,A.hZ(!1,B.aS,!0,x,A.fx(!1,t,!0,A.aB(A.c2(w?D.aFg:A.f(d,x,x,x,x,B.nb,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bPU(this.a,d),x,x,x,x,x,x,x),B.p,B.u,0,x,x,new A.fI(u,D.KZ),x,x,B.dh),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.ab,x),1)},
$S:116}
C.bPU.prototype={
$0(){return this.a.bfw(this.b)},
$S:0}
C.bPZ.prototype={
$2(d,e){var x=null
return A.x(x,A.F(A.a([A.V(A.f(d,x,x,x,x,B.bW,x,x),1),e],y.p),B.t,B.h,B.j,0,x),B.p,x,x,D.Lc,x,x,x,B.cm,x,x,x)},
$S:1437}
C.bPY.prototype={
$0(){var x=this.a.c
x.toString
return A.al(x,!1).iP()},
$S:0}
C.cpW.prototype={
$0(){return this.a.d=null},
$S:0}
C.cpX.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cpU.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aG0(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aG0(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.amX(A.S(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a7(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.aks)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b2u(A.p(t)))
v=A.cU1(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:150}
C.cpV.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.pb
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.amX(A.S(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.T(r.o(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1438}
C.cpY.prototype={
$0(){return A.hQ(this.a,!0)},
$S:0}
C.cpZ.prototype={
$0(){return A.hQ(this.a,!0)},
$S:0}
C.cCu.prototype={
$0(){return A.hQ(this.a,!0)},
$S:0}
C.cCv.prototype={
$0(){return A.hQ(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dSw","dKk",4)
var u
w(u=C.adp.prototype,"galK","Se",0)
v(u,"gbbm","a5F",3)
w(u,"gb_V","DI",0)
w(u,"gbaf","apw",1)
w(u,"gb_U","alJ",1)
w(C.ahp.prototype,"gb_W","Jh",0)})();(function inheritance(){var x=a.inheritMany
x(A.O,[C.axE,C.a7k,C.aAt,C.Gs])
x(A.bz,[C.cQP,C.bQ3,C.bQ4,C.bQ1,C.bPO,C.bPT,C.cpU])
x(A.G,[C.al6,C.HB,C.wJ,C.ww,C.aRl])
x(A.I,[C.Gt,C.DM,C.FO])
x(A.Y,[C.aQD,C.adp,C.ahp])
x(A.bQ,[C.cAI,C.cAJ,C.cAP,C.cAO,C.cAN,C.cAM,C.cAK,C.cAL,C.bNQ,C.bPX,C.bPQ,C.bPR,C.bPS,C.bQ2,C.bPW,C.bQ_,C.bQ0,C.bPM,C.bPN,C.bPP,C.bPV,C.bPU,C.bPY,C.cpW,C.cpX,C.cpV,C.cpY,C.cpZ,C.cCu,C.cCv])
x(A.cy,[C.cAQ,C.bQ5,C.bPZ])})()
A.bD(b.typeUniverse,JSON.parse('{"al6":{"G":[],"e":[],"h":[]},"HB":{"G":[],"e":[],"h":[]},"Gt":{"I":[],"e":[],"h":[]},"aQD":{"Y":["Gt"]},"wJ":{"G":[],"e":[],"h":[]},"ww":{"G":[],"e":[],"h":[]},"DM":{"I":[],"e":[],"h":[]},"adp":{"Y":["DM"]},"FO":{"I":[],"e":[],"h":[]},"ahp":{"Y":["FO"]},"aRl":{"G":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{D:x("cE"),E:x("r<aAt>"),s:x("r<c>"),p:x("r<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dK"),K:x("O"),y:x("a7k"),m:x("oC"),k:x("+(c,bq)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,axE?)"),A:x("Gs"),N:x("c"),v:x("aW<Gs>"),q:x("di"),x:x("B"),z:x("@"),g:x("t<@>?"),X:x("O?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.KZ=new A.be(B.bf,0.5,B.ai,-1)
D.agn=new A.dN(D.KZ,B.aa,B.aa,B.aa)
D.Lc=new A.R(null,null,D.agn,null,null,null,B.z)
D.aks=new A.DR("invalid_state")
D.at6=new A.Z(14,18,14,18)
D.aD5=new A.b5(57483,"HeroiconsSolid",null,!1)
D.aFg=new A.aY(D.aD5,22,B.y,null,null,null)
D.aGs=new A.dC(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aJ,null,null,B.aJ,B.aJ,!0,null,null,null,null)
D.c_1=new A.l4(40,40,20,B.u,0,null)
D.bZV=new A.l4(null,32,12,B.u,1,null)
D.aAR=new A.bs(1,B.ak,D.bZV,null)
D.bxJ=x([D.c_1,B.a7,D.aAR],y.p)
D.bVV=new A.kB(B.bA,B.h,B.j,B.t,null,B.c0,null,0,D.bxJ,null)
D.bZW=new A.l4(null,120,22,B.u,1,null)
D.c_0=new A.l4(null,56,22,B.u,2,null)
D.c_3=new A.l4(null,52,26,B.u,2,null)
D.aJK=x([D.bVV,B.br,D.bZW,B.V,D.c_0,B.a_,D.c_3],y.p)
D.byy=x(["1","2","3"],y.s)
D.bxg=x(["4","5","6"],y.s)
D.bv4=x(["7","8","9"],y.s)
D.b80=x(["00","0","del"],y.s)
D.bDe=x([D.byy,D.bxg,D.bv4,D.b80],A.D("r<t<c>>"))
D.a2O=new C.a7k("error",null,"",0,null)
D.bSl=new A.T("Cancelado",!1)
D.bSu=new A.T("Expirou",!1)
D.bTT=new A.T("\xc0 espera\u2026",!1)
D.bUs=new A.c_(I.l3,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bUS=new A.c_(B.fT,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bV6=new A.c_(B.os,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bV9=new A.c_(B.Ez,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bAm=x([],y.E)
D.HI=new C.Gs("error",null,null,null,D.bAm,"entry",null)
D.avt=new A.nK(B.fQ,150,3,null,null)
D.ak4=new A.eq(B.H,null,null,D.avt,null)
D.bZA=new A.bK(null,214,D.ak4,null)
D.c_n=new A.yM(!1,3,null)
D.c3G=new A.P(!0,B.y,null,null,null,null,44,B.D,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c7Z=new A.P(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cb7=new A.C("Leste o QR agora",null,B.J,null,null,null,null,null,null,null)
D.cbn=new A.C("O qu\xea",null,B.J,null,null,null,null,null,null,null)
D.cbB=new A.C("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.cbH=new A.C("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.ko,null,null,null,null,null,null,null)
D.ccJ=new A.C("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.ccN=new A.C("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.cdA=new A.C("Ver perfil",null,B.tv,null,null,null,null,null,null,null)
D.ce4=new A.C("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.ceE=new A.C("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.ceZ=new A.C("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cf_=new A.C("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cfn=new A.C("Cobrar",null,B.lD,null,null,null,null,null,null,null)
D.ckc=new A.C("Quem \xe9",null,B.hN,null,null,null,null,null,null,null)
D.ct1=new C.wJ("Verificado",!0,null)
D.adN=new C.wJ("Por registar",!1,null)
D.ct2=new C.wJ("Sem bilhete pago",!1,null)
D.ct3=new C.wJ("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e2J","d0y",()=>{var w=A.a3(16)
return A.dwg(A.aX(B.bf,0.5),w,null,B.u,null,null,B.z)})})()};
(a=>{a["mn5X70SgnMaQlYTwD4iAMp7O6Vk="]=a.current})($__dart_deferred_initializers__);