((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cJP(d,e){return C.dM_(d,e)},
dM_(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cJP=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aE("create_pay_request",A.R(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cJP)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.cM(A.p(J.i(s,"expires_at")))
p=p==null?null:p.cW()
if(p==null)p=new A.aa(Date.now(),0,!1).dL(6e8)
v=new A.Z9(null,new C.awe(r,q,p))
x=1
break}r=r.b(s)?A.p(J.i(s,"result")):"error"
v=new A.Z9(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.Z9("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cJP,w)},
cJ0(d){return C.dLj(d)},
dLj(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cJ0=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.Q().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aE("cancel_pay_request",A.R(["p_id",d],y.N,s),s),$async$cJ0)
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
return A.m($async$cJ0,w)},
dNX(d,e){var x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.LV(0,"pay-request-"+d,B.yB).NO(new C.cM0(e),B.GS,new G.FG(H.ym,"id",d),"public","pay_requests").PC(0)},
cP_(d){return C.dPa(d)},
dPa(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cP_=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aE("pay_request_info",A.R(["p_code",d],y.N,q),q),$async$cP_)
case 7:s=f
if(!y.f.b(s)){v=D.a27
x=1
break}r=A.p(J.i(s,"result"))
q=A.x(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.p(p==null?"":p)
o=A.aC(J.i(s,"amount_cents"))
o=o==null?null:B.l.G(o)
if(o==null)o=0
n=A.x(J.i(s,"description"))
v=new C.a6r(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a27
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cP_,w)},
alB(d){return C.dMo(d)},
dMo(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$alB=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f4("event-pay",d),$async$alB)
case 7:s=f
r=s.a
o=y.N
n=y.z
o=y.f.b(r)?J.h_(r,o,n):A.R(["error","unknown_error"],o,n)
v=o
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.a9(l)
if(o instanceof A.pr){q=o
p=q.b
o=y.N
n=y.z
o=y.f.b(p)?J.h_(p,o,n):A.R(["error","unknown_error"],o,n)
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
return A.m($async$alB,w)},
awe:function awe(d,e,f){this.a=d
this.b=e
this.c=f},
cM0:function cM0(d){this.a=d},
a6r:function a6r(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cTD(d){return C.dPR(d)},
dPR(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cTD=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aE("scan_qr",A.R(["p_token",b0],y.N,o),o),$async$cTD)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.Ha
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
a7=a7==null?null:a7.cW()
J.o(h.h(i,"can_charge"),!0)
J.bf(r,new C.az4(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.x(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dM(p)
p=p===!0?"entry":"profile"}k=A.x(J.i(s,"profile_id"))
v=new C.G9(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cQ){v=D.Ha
x=1
break}else{v=D.Ha
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cTD,w)},
aWl(d,e){return C.dPQ(d,e)},
dPQ(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aWl=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.Q().b
p===$&&A.b()
x=10
return A.d(p.aE("scan_booking_arrival",A.R(["p_scan",d,"p_booking",e.c],r,q),q),$async$aWl)
case 10:o=g
x=8
break
case 9:p=$.Q().b
p===$&&A.b()
x=11
return A.d(p.aE("scan_check_in",A.R(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aWl)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.Z7(null,"error")
x=1
break}r=A.p(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cM(A.p(q==null?"":q))
q=q==null?null:q.cW()
v=new A.Z7(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.Z7(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aWl,w)},
az4:function az4(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
G9:function G9(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d0u(d){return B.f.aP(B.j.k(A.hn(d)),2,"0")+":"+B.f.aP(B.j.k(A.h8(d)),2,"0")},
das(d){return new C.Ga(d,null)},
dqI(){return new C.Dm(null)},
dxm(d){return new C.Fs(d,null)},
dEt(d){var x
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
default:x=A.aW4(d)
break}return x},
dEv(d){var x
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
dEu(d){var x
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
ajR:function ajR(d,e){this.c=d
this.a=e},
He:function He(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Ga:function Ga(d,e){this.c=d
this.a=e},
aP1:function aP1(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cwM:function cwM(d,e){this.a=d
this.b=e},
cwN:function cwN(d,e,f){this.a=d
this.b=e
this.c=f},
cwU:function cwU(d){this.a=d},
cwT:function cwT(d){this.a=d},
cwS:function cwS(d){this.a=d},
cwR:function cwR(d){this.a=d},
cwQ:function cwQ(d,e){this.a=d
this.b=e},
cwO:function cwO(d,e,f){this.a=d
this.b=e
this.c=f},
cwP:function cwP(d){this.a=d},
wr:function wr(d,e,f){this.c=d
this.d=e
this.a=f},
wg:function wg(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bMY:function bMY(){},
Dm:function Dm(d){this.a=d},
acs:function acs(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bP2:function bP2(d,e){this.a=d
this.b=e},
bOW:function bOW(d){this.a=d},
bOX:function bOX(d){this.a=d},
bOY:function bOY(d,e){this.a=d
this.b=e},
bP9:function bP9(d,e){this.a=d
this.b=e},
bP8:function bP8(){},
bPa:function bPa(d,e){this.a=d
this.b=e},
bP1:function bP1(d,e){this.a=d
this.b=e},
bP7:function bP7(d){this.a=d},
bP5:function bP5(d){this.a=d},
bP6:function bP6(d,e){this.a=d
this.b=e},
bOU:function bOU(){},
bOS:function bOS(d){this.a=d},
bOT:function bOT(d){this.a=d},
bOV:function bOV(d){this.a=d},
bP0:function bP0(d){this.a=d},
bPb:function bPb(d){this.a=d},
bOZ:function bOZ(d){this.a=d},
bP_:function bP_(d,e){this.a=d
this.b=e},
bP4:function bP4(){},
bP3:function bP3(d){this.a=d},
Fs:function Fs(d,e){this.c=d
this.a=e},
aga:function aga(){this.c=this.a=this.d=null},
cmn:function cmn(d){this.a=d},
cmo:function cmo(d,e){this.a=d
this.b=e},
cml:function cml(d){this.a=d},
cmm:function cmm(d){this.a=d},
cmp:function cmp(d){this.a=d},
cmq:function cmq(d){this.a=d},
aPJ:function aPJ(d,e,f){this.c=d
this.d=e
this.a=f},
cyw:function cyw(d){this.a=d},
cyx:function cyx(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[85]
G=c[123]
H=c[232]
C=a.updateHolder(c[14],C)
D=c[278]
I=c[224]
K=c[279]
L=c[56]
F=c[280]
C.awe.prototype={}
C.a6r.prototype={}
C.az4.prototype={}
C.G9.prototype={
gan(d){return this.c}}
C.ajR.prototype={
t(d){var x=null
return A.y(x,this.c,B.r,x,x,$.cW5(),x,x,x,B.d2,x,x,x)}}
C.He.prototype={
t(d){var x=null,w=A.a([A.Z(A.h(this.c,x,x,x,x,B.bW,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.h(v,x,x,x,x,B.bH,x,x))
v=this.e
if(v!=null)w.push(v)
return A.y(x,A.J(w,B.u,B.h,B.k,0,x),B.r,x,x,D.Kz,x,x,x,B.eD,x,x,x)}}
C.Ga.prototype={
R(){return new C.aP1(A.E(y.N,y.R))}}
C.aP1.prototype={
KH(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$KH=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cTD(u.a.c),$async$KH)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ae(t).Gh("/u/"+A.p(s),null,y.X)
v=new A.aU($.aW,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$KH,w)},
a42(d,e){var x=e.c
return x==null?"e"+e.b:x},
Ri(d,e){return this.aUP(d,e)},
aUP(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Ri=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cwM(u,e))
t=d.b
t.toString
x=3
return A.d(C.aWl(t,e),$async$Ri)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cwN(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$Ri,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.KH()
return A.cO(null,B.bv,A.bF(!0,A.b8G(new C.cwU(x),w,y.A),null,B.Y,!0),!0,null)},
bdE(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bT6
break
case"own_code":x=D.bTl
break
case"not_found":x=D.bSH
break
default:x=D.bTo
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
q=A.a([B.l8,A.aX(r,o?B.a_:B.h4,p,p,96),B.Z,A.h(v,p,p,p,p,B.hx,B.a4,p),B.M,A.h(u,p,p,p,p,D.c5H,B.a4,p)],x)
if(o)B.e.n(q,A.a([B.dB,new A.an(A.bD(B.td,new C.cwS(this),p),p)],x))
return q},
aZ8(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.J(A.a([new A.cg(r,44,d.d,!1,!0,s),B.af,A.Z(A.w(A.a([A.h(r,s,s,s,s,B.jw,s,s),D.c8L],x),B.G,B.h,B.k),1),B.ac,D.cpw],x),B.u,B.h,B.k,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.V,new A.dt(B.bl,s,s,A.aB(new A.an(A.hw(D.cb4,new C.cwQ(this,d),A.hk(s,s,B.t,s,s,s,s,s,s,B.y,s,s,B.cd,s,B.ag,B.ba,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ajR(A.w(w,B.E,B.h,B.k),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bS,D.c9i],x))
else for(t=0;t<v.length;v.length===u||(0,A.H)(v),++t)B.e.n(w,this.b6j(0,d,v[t]))
return w},
b6j(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a42(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
s=i}i=A.h(k?"A TUA MARCA\xc7\xc3O":"ENTRADA NO TEU EVENTO",n,n,n,n,B.aG,n,n)
x=y.p
r=A.a([A.h(f.d,n,n,n,n,B.jw,n,n)],x)
q=f.e
if(q!=null)r.push(new A.O(B.nA,A.h(B.cj[A.e3(q)-1]+" "+A.av(q)+" "+B.b9[A.ap(q)-1],n,n,n,n,B.L,n,n),n))
r.push(B.ad)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.He("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.He("Pessoas",A.p(p),n,n))
q.push(new C.He("Chegada",n,v?new C.wr("Registada \xe0s "+C.d0u(w),!0,n):D.ad2,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wr(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.cpx
p=v?new C.wr("Registada \xe0s "+C.d0u(w),!0,n):D.ad2
B.e.n(r,A.a([new C.He("Bilhete",n,q,n),new C.He("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.O(B.j_,A.h(t,n,n,n,n,B.kh,n,n),n))
i=A.a([B.bS,i,B.av,new C.ajR(A.w(r,B.E,B.h,B.k),n)],x)
if(s||k)i.push(B.V)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cwO(o,e,f):n
if(r===m)r=B.z1
else r=A.h(k?"Registar chegada":"Registar entrada",n,n,n,n,B.lh,n,n)
t.push(A.Z(A.aB(new A.an(A.bD(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.ae)
x.push(A.Z(A.aB(new A.an(A.hw(D.ccJ,new C.cwP(o),A.hk(n,n,B.t,n,n,n,n,n,n,B.y,n,n,n,n,B.ag,B.ba,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.J(t,B.u,B.h,B.k,0,n))
return i}}
C.wr.prototype={
t(d){var x=null,w=this.d,v=w?B.dt:B.eA,u=A.a5(999)
return A.y(x,A.h(this.c,x,x,x,x,A.aM(x,x,w?B.dM:B.cb,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.r,x,x,new A.S(v,x,x,u,x,x,B.z),x,x,x,B.dP,x,x,x)}}
C.wg.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.l7:A.h(x.c,w,w,w,w,B.eM,w,w)
if(x.e)v=new A.an(A.hw(u,x.d,A.hk(w,w,B.t,w,w,w,w,w,w,B.y,w,w,w,w,B.ag,B.ba,w,w,w,w)),w)
else{v=v?new C.bMY():x.d
v=new A.an(A.bD(u,v,A.cc(B.a2,B.y.cc(0.35),B.t,B.t,w,w,B.ag,w,w,w)),w)}return A.aB(v,52,1/0)}}
C.Dm.prototype={
R(){return new C.acs(new A.aL(B.ar,$.ab()))}}
C.acs.prototype={
m(){this.UM()
var x=this.e
x.a0$=$.ab()
x.X$=0
this.a8()},
UM(){var x,w=this,v=w.y
if(v!=null){x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.y3(v)}w.y=null
v=w.z
if(v!=null)v.aJ(0)
v=w.Q
if(v!=null)v.aJ(0)},
bdz(d){this.p(new C.bP2(this,d))},
Rj(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$Rj=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bOW(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cJP(s,t.length===0?null:t),$async$Rj)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bOX(u))
q=r.b
if(q==null){s=r.a
v=u.biR(s==null?"error":s)
x=1
break}u.p(new C.bOY(u,q))
u.bmo(q)
case 1:return A.l(v,w)}})
return A.m($async$Rj,w)},
bmo(d){var x=this
x.UM()
x.y=C.dNX(d.a,x.gb9v())
x.z=A.rr(B.hF,new C.bP9(x,d))
x.Q=A.rr(B.uU,new C.bPa(x,d))},
a4K(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bP1(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aJ(0)
x=w.Q
if(x!=null)x.aJ(0)}},
biR(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.he(!0,new C.bP7(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.O(y.q).f.a3(A.c7(w,w,w,w,w,B.x,w,A.h(x,w,w,w,w,w,w,w),w,B.T,w,w,w,w,w,w,w,w,w,w))},
D4(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$D4=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.he(!0,new C.bOU(),t,y.x),$async$D4)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cJ0(s.a),$async$D4)
case 6:if(u.c==null){x=1
break}case 4:u.UM()
u.p(new C.bOV(u))
case 1:return A.l(v,w)}})
return A.m($async$D4,w)},
aol(){this.UM()
this.p(new C.bP0(this))},
akz(){var x,w=this
if(w.r!=null)if(w.w==="open")w.D4()
else w.aol()
else{x=w.c
x.toString
A.ao(x,!1).jh()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.kA(B.lZ,!1,x.gaZ5(),"Voltar"),s=A.h(u?"Cobrar":"QR para pagar",w,w,w,w,B.hx,w,w)
return A.cZe(u,A.cO(w,B.bv,A.bF(!0,new A.O(K.NI,A.w(A.a([new A.dt(B.bl,w,w,t,w),B.V,s,B.bS,A.Z(u?x.b6t():x.be1(v),1)],y.p),B.E,B.h,B.k),w),w,B.Y,!0),!0,w),new C.bPb(x),y.K)},
b6t(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bOZ(o),j=$.cW5(),i=y.p
j=A.y(n,A.w(A.a([A.h(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.L,B.a4,n),B.ad,A.bq(n,n,n,A.h(E.cKb(m),n,n,n,n,D.c1A,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a6,n)],i),B.u,B.h,B.k),B.r,n,n,j,n,n,n,D.asb,n,n,n)
m=A.a5(999)
x=A.b_(B.bg,0.5)
m=A.a([j,B.ad,A.y(n,A.J(A.a([D.c8Z,B.ae,A.Z(A.cz(n,B.ab,!1,n,!0,B.x,n,A.cB(),o.e,n,n,n,n,n,2,D.aFv,B.a1,!0,n,!0,n,!1,n,B.aE,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ap,n,n,n,n,n,n,n,n,n,n,n,B.mI,!0,B.az,n,B.hu,n,n,n,n),1)],i),B.u,B.h,B.k,0,n),B.r,n,n,new A.S(B.t,n,x,m,n,n,B.z),n,44,n,B.cd,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bBU[w]
x=B.e.gJ(v)==="1"?16:10
u=A.a([],i)
for(t=A.db(v,0,j),s=J.ak(t.a),r=t.b,t=new A.bh(s,r,A.u(t).i("bh<1>"));t.q();){q=t.c
q=q>=0?new A.V(r+q,s.gD(s)):A.ag(A.bI())
p=A.a([],i)
if(q.a>0)p.push(B.ae)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bP(n,x,n,n),A.J(u,B.u,B.h,B.k,0,n)],i))}m=A.Z(A.d7(m,n,B.Y,n,!1,!1),1)
j=o.f
return A.w(A.a([m,B.V,new C.wg("Mostrar o QR para pagar",l?o.gakA():n,!1,j,n)],i),B.E,B.h,B.k)},
be1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.c1(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.j.aK(h,1e6)
w=""+B.j.aK(x,60)+":"+B.f.aP(B.j.k(B.j.aD(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.V("Pago \xe0s "+C.d0u(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bR1
break
case"cancelled":h=D.bQT
break
default:h=D.bSf
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bP4()
q=j.c
q.toString
q=A.mn(q,!1).a_(0,$.bd(),y.D).b
p=q==null?i:q.x
q=$.cW5()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.h(B.f.B(p),i,i,i,i,B.jw,B.a4,i))
n.push(new A.O(B.nA,A.h(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.L,B.a4,i),i))
n.push(B.V)
if(g)n.push(D.bXL)
else{m=A.a5(16)
l=A.b_(B.bg,0.5)
k=f?1:0.15
n.push(A.y(i,A.fz(A.axi(B.t,A.kj("/pagar/"+d.b),B.yr,B.ys,B.Y,"QR para pagar "+E.cKb(j.d),186),k),B.r,i,i,new A.S(B.t,i,l,m,i,i,B.z),i,i,i,B.d2,i,i,i))}n.push(B.V)
n.push(A.h(E.cKb(j.d),i,i,i,i,B.hx,i,i))
n.push(B.aN)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.h(m,i,i,i,i,B.L,B.a4,i))
if(f)B.e.n(n,A.a([B.ad,D.cpy],o))
q=A.y(i,A.w(n,B.u,B.h,B.k),B.r,i,i,q,i,i,i,B.d2,i,i,i)
n=A.bq(i,i,i,h.$2("Estado",new C.wr(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a6,i)
h=A.a([A.Z(A.d7(A.a([q,B.aC,n,h.$2("Expira em",A.h(f?w:"\u2014",i,i,i,i,B.bH,i,i))],o),i,B.Y,i,!1,!1),1),B.V],o)
if(f)h.push(new C.wg("Cancelar cobran\xe7a",j.gaZ6(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wg("Nova cobran\xe7a",j.gb8o(),!1,!1,i),B.ad,new C.wg("Fechar",new C.bP3(j),!0,!1,i)],o))
else h.push(new C.wg("Mostrar outro QR",j.gakA(),!1,j.f,i))
return A.w(h,B.E,B.h,B.k)}}
C.Fs.prototype={
R(){return new C.aga()}}
C.aga.prototype={
ag(){this.aq()
this.Iv()},
Iv(){var x=0,w=A.n(y.H),v=this,u
var $async$Iv=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.cmn(v))
x=2
return A.d(C.cP_(v.a.c),$async$Iv)
case 2:u=e
if(v.c!=null)v.p(new C.cmo(v,u))
return A.l(null,w)}})
return A.m($async$Iv,w)},
aSo(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.ou("",d.c,"pay_request",d.d/100,x,x,new C.cml(this),!1,new C.cmm(d),B.VS,x,w,C.dMr(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.UM(this.aSo(t),u)
x=s?"Pagar":C.dEv(t.a)
if(s)s=D.aIx
else{s=t.a
w=y.p
v=A.a([A.bW(A.DN(s==="paid"?B.h8:B.qk,3,u,120),u,u),B.V,A.h(C.dEu(s),u,u,u,u,B.jt,B.a4,u),B.bn],w)
if(s==="error")B.e.n(v,A.a([new C.wg("Tentar outra vez",this.gaZ7(),!1,!1,u),B.ad,new C.wg("Fechar",new C.cmp(d),!0,!1,u)],w))
else v.push(new C.wg("OK",new C.cmq(d),!1,!1,u))
s=v}return new C.aPJ(x,s,u)}}
C.aPJ.prototype={
t(d){var x=null,w=A.aP(d,x,y.w).w,v=A.Z(A.d4(B.bD,x,B.a1,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cyw(d),x,x,x,x,x,x,!1,B.b1),1),u=y.p,t=A.a([A.bW(A.y(x,x,B.r,x,x,new A.S(F.LO,x,x,A.a5(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aC,A.J(A.a([A.Z(A.h(this.c,x,x,x,x,B.b4,x,x),1),A.kA(B.hg,!1,new C.cyx(d),"Fechar")],u),B.u,B.h,B.k,0,x),B.Z],u)
B.e.n(t,this.d)
return A.hW(!1,B.aR,!0,x,A.w(A.a([v,A.y(x,A.w(t,B.E,B.h,B.I),B.r,x,x,F.KD,x,x,x,new A.a_(20,10,20,20+w.r.d),x,x,1/0)],u),B.u,B.k3,B.k),B.r,x,0,x,x,x,x,x,B.fT)}}
var z=a.updateTypes(["D<~>()","~()","G(M,m3<G9>)","~(c)","c(c)"])
C.cM0.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:147}
C.cwM.prototype={
$0(){var x=this.a
return x.f=x.a42(0,this.b)},
$S:0}
C.cwN.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a42(0,this.b),this.c)},
$S:0}
C.cwU.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.bYu
x=y.p
w=A.a([A.J(A.a([A.kA(B.lZ,!1,new C.cwT(d),"Voltar")],x),B.u,B.h,B.k,0,null)],x)
v=u.a==="ok"
if(v)B.e.n(w,A.a([B.V,D.chj,B.bS],x))
else w.push(B.Z)
x=this.a
if(!v)B.e.n(w,x.bdE(u))
else B.e.n(w,x.aZ8(u))
return A.d7(w,null,B.NK,null,!1,!1)},
$S:z+2}
C.cwT.prototype={
$0(){return A.ao(this.a,!1).jh()},
$S:0}
C.cwS.prototype={
$0(){var x=this.a
return x.p(new C.cwR(x))},
$S:0}
C.cwR.prototype={
$0(){var x=this.a
return x.d=x.KH()},
$S:0}
C.cwQ.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ad("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cwO.prototype={
$0(){return this.a.Ri(this.b,this.c)},
$S:0}
C.cwP.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ad("/cobrar",null,y.X)},
$S:0}
C.bMY.prototype={
$0(){},
$S:0}
C.bP2.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.j.aK(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.df(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bOW.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bOX.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bOY.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bP9.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.h3(new A.aa(Date.now(),0,!1)))x.a4K("expired")
else x.p(new C.bP8())},
$S:60}
C.bP8.prototype={
$0(){},
$S:0}
C.bPa.prototype={
$1(d){return this.aEm(d)},
aEm(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.alB(A.R(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.i(t,"state"),"paid"))s.a4K("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:457}
C.bP1.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bP7.prototype={
$1(d){var x=null
return new A.f2(D.c9c,D.ccm,A.a([new A.an(A.cU(B.mK,x,x,new C.bP5(d),x,x),x),new A.an(A.bD(D.cak,new C.bP6(this.a,d),x),x)],y.p),x)},
$S:19}
C.bP5.prototype={
$0(){return A.ao(this.a,!1).bu()},
$S:0}
C.bP6.prototype={
$0(){A.ao(this.b,!1).bu()
var x=this.a.c
x.toString
A.ae(x).ad("/partner-payments/setup",null,y.X)},
$S:0}
C.bOU.prototype={
$1(d){var x=null
return new A.f2(D.cc2,D.cbx,A.a([new A.an(A.cU(D.ccl,x,x,new C.bOS(d),x,x),x),new A.an(A.bD(D.cag,new C.bOT(d),x),x)],y.p),x)},
$S:19}
C.bOS.prototype={
$0(){return A.ao(this.a,!1).ao(!1)},
$S:0}
C.bOT.prototype={
$0(){return A.ao(this.a,!1).ao(!0)},
$S:0}
C.bOV.prototype={
$0(){return this.a.r=null},
$S:0}
C.bP0.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kM(0,B.ke)},
$S:0}
C.bPb.prototype={
$2(d,e){if(!d)this.a.akz()},
$S:229}
C.bOZ.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a5(16),t=A.a5(16)
return A.Z(A.bq(x,!0,x,A.hW(!1,B.aR,!0,x,A.fy(!1,t,!0,A.aB(A.bW(w?D.aEi:A.h(d,x,x,x,x,B.pc,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bP_(this.a,d),x,x,x,x,x,x,x),B.r,B.t,0,x,x,new A.fL(u,D.Kl),x,x,B.d6),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a6,x),1)},
$S:186}
C.bP_.prototype={
$0(){return this.a.bdz(this.b)},
$S:0}
C.bP4.prototype={
$2(d,e){var x=null
return A.y(x,A.J(A.a([A.Z(A.h(d,x,x,x,x,B.bW,x,x),1),e],y.p),B.u,B.h,B.k,0,x),B.r,x,x,D.Kz,x,x,x,B.cr,x,x,x)},
$S:1389}
C.bP3.prototype={
$0(){var x=this.a.c
x.toString
return A.ao(x,!1).jh()},
$S:0}
C.cmn.prototype={
$0(){return this.a.d=null},
$S:0}
C.cmo.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cml.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aED(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aED(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.alB(A.R(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a6(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.ajo)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b0G(A.p(t)))
v=A.cP0(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:153}
C.cmm.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.oO
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.alB(A.R(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.V(r.o(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1390}
C.cmp.prototype={
$0(){return A.i1(this.a,!0)},
$S:0}
C.cmq.prototype={
$0(){return A.i1(this.a,!0)},
$S:0}
C.cyw.prototype={
$0(){return A.i1(this.a,!0)},
$S:0}
C.cyx.prototype={
$0(){return A.i1(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dMr","dEt",4)
var u
w(u=C.acs.prototype,"gakA","Rj",0)
v(u,"gb9v","a4K",3)
w(u,"gaZ6","D4",0)
w(u,"gb8o","aol",1)
w(u,"gaZ5","akz",1)
w(C.aga.prototype,"gaZ7","Iv",0)})();(function inheritance(){var x=a.inheritMany
x(A.N,[C.awe,C.a6r,C.az4,C.G9])
x(A.bx,[C.cM0,C.bP9,C.bPa,C.bP7,C.bOU,C.bOZ,C.cml])
x(A.G,[C.ajR,C.He,C.wr,C.wg,C.aPJ])
x(A.I,[C.Ga,C.Dm,C.Fs])
x(A.a2,[C.aP1,C.acs,C.aga])
x(A.bS,[C.cwM,C.cwN,C.cwT,C.cwS,C.cwR,C.cwQ,C.cwO,C.cwP,C.bMY,C.bP2,C.bOW,C.bOX,C.bOY,C.bP8,C.bP1,C.bP5,C.bP6,C.bOS,C.bOT,C.bOV,C.bP0,C.bP_,C.bP3,C.cmn,C.cmo,C.cmm,C.cmp,C.cmq,C.cyw,C.cyx])
x(A.cG,[C.cwU,C.bPb,C.bP4])})()
A.bH(b.typeUniverse,JSON.parse('{"ajR":{"G":[],"e":[],"f":[]},"He":{"G":[],"e":[],"f":[]},"Ga":{"I":[],"e":[],"f":[]},"aP1":{"a2":["Ga"]},"wr":{"G":[],"e":[],"f":[]},"wg":{"G":[],"e":[],"f":[]},"Dm":{"I":[],"e":[],"f":[]},"acs":{"a2":["Dm"]},"Fs":{"I":[],"e":[],"f":[]},"aga":{"a2":["Fs"]},"aPJ":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cI"),E:x("r<az4>"),s:x("r<c>"),p:x("r<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dQ"),K:x("N"),y:x("a6r"),m:x("ov"),k:x("+(c,bo)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,awe?)"),A:x("G9"),N:x("c"),v:x("aU<G9>"),q:x("dk"),x:x("C"),z:x("@"),g:x("t<@>?"),X:x("N?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Kl=new A.ba(B.bg,0.5,B.ah,-1)
D.afu=new A.dB(D.Kl,B.aa,B.aa,B.aa)
D.Kz=new A.S(null,null,D.afu,null,null,null,B.z)
D.ajo=new A.Ds("invalid_state")
D.asb=new A.a_(14,18,14,18)
D.aCc=new A.b3(57483,"HeroiconsSolid",null,!1)
D.aEi=new A.b0(D.aCc,22,B.y,null,null,null)
D.aFv=new A.dP(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aL,null,null,B.aL,B.aL,!0,null,null,null,null)
D.bY8=new A.kW(40,40,20,B.t,0,null)
D.bY1=new A.kW(null,32,12,B.t,1,null)
D.azP=new A.bC(1,B.an,D.bY1,null)
D.bwr=x([D.bY8,B.af,D.azP],y.p)
D.bUa=new A.kU(B.by,B.h,B.k,B.u,null,B.c6,null,0,D.bwr,null)
D.bY2=new A.kW(null,120,22,B.t,1,null)
D.bY7=new A.kW(null,56,22,B.t,2,null)
D.bYa=new A.kW(null,52,26,B.t,2,null)
D.aIx=x([D.bUa,B.bS,D.bY2,B.V,D.bY7,B.Z,D.bYa],y.p)
D.bxg=x(["1","2","3"],y.s)
D.bvZ=x(["4","5","6"],y.s)
D.btN=x(["7","8","9"],y.s)
D.b6N=x(["00","0","del"],y.s)
D.bBU=x([D.bxg,D.bvZ,D.btN,D.b6N],A.B("r<t<c>>"))
D.a27=new C.a6r("error",null,"",0,null)
D.bQT=new A.V("Cancelado",!1)
D.bR1=new A.V("Expirou",!1)
D.bSf=new A.V("\xc0 espera\u2026",!1)
D.bSH=new A.bX(I.kN,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bT6=new A.bX(B.fK,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bTl=new A.bX(B.m3,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bTo=new A.bX(B.Ef,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.byZ=x([],y.E)
D.Ha=new C.G9("error",null,null,null,D.byZ,"entry",null)
D.auv=new A.pk(B.h8,150,3,null,null)
D.aj2=new A.eK(B.H,null,null,D.auv,null)
D.bXL=new A.bP(null,214,D.aj2,null)
D.bYu=new A.vW(!1,3,!1,null)
D.c1A=new A.P(!0,B.y,null,null,null,null,44,B.F,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c5H=new A.P(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c8L=new A.F("Leste o QR agora",null,B.L,null,null,null,null,null,null,null)
D.c8Z=new A.F("O qu\xea",null,B.L,null,null,null,null,null,null,null)
D.c9c=new A.F("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.c9i=new A.F("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.kg,null,null,null,null,null,null,null)
D.cag=new A.F("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.cak=new A.F("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.cb4=new A.F("Ver perfil",null,B.t4,null,null,null,null,null,null,null)
D.cbx=new A.F("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cc2=new A.F("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.ccl=new A.F("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.ccm=new A.F("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.ccJ=new A.F("Cobrar",null,B.lh,null,null,null,null,null,null,null)
D.chj=new A.F("Quem \xe9",null,B.hx,null,null,null,null,null,null,null)
D.cpw=new C.wr("Verificado",!0,null)
D.ad2=new C.wr("Por registar",!1,null)
D.cpx=new C.wr("Sem bilhete pago",!1,null)
D.cpy=new C.wr("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dXr","cW5",()=>{var w=A.a5(16)
return A.dqs(A.b_(B.bg,0.5),w,null,B.t,null,null,B.z)})})()};
(a=>{a["AJmhkGs9bbfBjEmd5mfcMR8hPZI="]=a.current})($__dart_deferred_initializers__);