((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cIQ(d,e){return C.dKJ(d,e)},
dKJ(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cIQ=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("create_pay_request",A.S(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cIQ)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.cV(A.p(J.i(s,"expires_at")))
p=p==null?null:p.dH()
if(p==null)p=new A.aa(Date.now(),0,!1).e8(6e8)
v=new A.Zf(null,new C.aw8(r,q,p))
x=1
break}r=r.b(s)?A.p(J.i(s,"result")):"error"
v=new A.Zf(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.Zf("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cIQ,w)},
cI0(d){return C.dK2(d)},
dK2(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cI0=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.P().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aF("cancel_pay_request",A.S(["p_id",d],y.N,s),s),$async$cI0)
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
return A.m($async$cI0,w)},
dME(d,e){var x=$.P().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.M_(0,"pay-request-"+d,B.ys).NU(new C.cL_(e),B.GS,new G.FA(H.ye,"id",d),"public","pay_requests").PK(0)},
cNT(d){return C.dNR(d)},
dNR(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cNT=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("pay_request_info",A.S(["p_code",d],y.N,q),q),$async$cNT)
case 7:s=f
if(!y.f.b(s)){v=D.a24
x=1
break}r=A.p(J.i(s,"result"))
q=A.x(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.p(p==null?"":p)
o=A.aF(J.i(s,"amount_cents"))
o=o==null?null:B.k.F(o)
if(o==null)o=0
n=A.x(J.i(s,"description"))
v=new C.a6w(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a24
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cNT,w)},
alA(d){return C.dL6(d)},
dL6(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$alA=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.P().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f2("event-pay",d),$async$alA)
case 7:s=f
r=s.a
o=y.N
n=y.z
o=y.f.b(r)?J.h2(r,o,n):A.S(["error","unknown_error"],o,n)
v=o
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.a9(l)
if(o instanceof A.pq){q=o
p=q.b
o=y.N
n=y.z
o=y.f.b(p)?J.h2(p,o,n):A.S(["error","unknown_error"],o,n)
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
return A.m($async$alA,w)},
aw8:function aw8(d,e,f){this.a=d
this.b=e
this.c=f},
cL_:function cL_(d){this.a=d},
a6w:function a6w(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cSu(d){return C.dOx(d)},
dOx(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cSu=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aF("scan_qr",A.S(["p_token",b0],y.N,o),o),$async$cSu)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.Hb
x=1
break}o=A.p(J.i(s,"result"))
n=A.x(J.i(s,"scan_id"))
m=A.x(J.i(s,"name"))
l=A.x(J.i(s,"avatar_url"))
r=A.a([],y.E)
k=y.g
j=k.a(J.i(s,"items"))
j=J.an(j==null?B.ai:j)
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
a1=A.cV(A.p(a1==null?"":a1))
a2=A.x(h.h(i,"booking_number"))
a3=A.aF(h.h(i,"people"))
a3=a3==null?null:B.k.F(a3)
a4=J.o(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.x(J.i(g,"status")):null
if(a5){a5=A.aF(J.i(g,"quantity"))
a5=a5==null?null:B.k.F(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cV(A.p(a7==null?"":a7))
a7=a7==null?null:a7.dH()
J.o(h.h(i,"can_charge"),!0)
J.bo(r,new C.ayW(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.x(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dM(p)
p=p===!0?"entry":"profile"}k=A.x(J.i(s,"profile_id"))
v=new C.G2(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cP){v=D.Hb
x=1
break}else{v=D.Hb
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cSu,w)},
aWh(d,e){return C.dOw(d,e)},
dOw(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aWh=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.P().b
p===$&&A.b()
x=10
return A.d(p.aF("scan_booking_arrival",A.S(["p_scan",d,"p_booking",e.c],r,q),q),$async$aWh)
case 10:o=g
x=8
break
case 9:p=$.P().b
p===$&&A.b()
x=11
return A.d(p.aF("scan_check_in",A.S(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aWh)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.Zd(null,"error")
x=1
break}r=A.p(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cV(A.p(q==null?"":q))
q=q==null?null:q.dH()
v=new A.Zd(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.Zd(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aWh,w)},
ayW:function ayW(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
G2:function G2(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d_m(d){return B.f.aO(B.j.k(A.hZ(d)),2,"0")+":"+B.f.aO(B.j.k(A.hN(d)),2,"0")},
d9k(d){return new C.G3(d,null)},
dpw(){return new C.Di(null)},
dw9(d){return new C.Fm(d,null)},
dDe(d){var x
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
default:x=A.aW0(d)
break}return x},
dDg(d){var x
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
dDf(d){var x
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
ajS:function ajS(d,e){this.c=d
this.a=e},
H9:function H9(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
G3:function G3(d,e){this.c=d
this.a=e},
aOX:function aOX(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cw2:function cw2(d,e){this.a=d
this.b=e},
cw3:function cw3(d,e,f){this.a=d
this.b=e
this.c=f},
cwa:function cwa(d){this.a=d},
cw9:function cw9(d){this.a=d},
cw8:function cw8(d){this.a=d},
cw7:function cw7(d){this.a=d},
cw6:function cw6(d,e){this.a=d
this.b=e},
cw4:function cw4(d,e,f){this.a=d
this.b=e
this.c=f},
cw5:function cw5(d){this.a=d},
wn:function wn(d,e,f){this.c=d
this.d=e
this.a=f},
wd:function wd(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bMR:function bMR(){},
Di:function Di(d){this.a=d},
act:function act(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bOW:function bOW(d,e){this.a=d
this.b=e},
bOP:function bOP(d){this.a=d},
bOQ:function bOQ(d){this.a=d},
bOR:function bOR(d,e){this.a=d
this.b=e},
bP2:function bP2(d,e){this.a=d
this.b=e},
bP1:function bP1(){},
bP3:function bP3(d,e){this.a=d
this.b=e},
bOV:function bOV(d,e){this.a=d
this.b=e},
bP0:function bP0(d){this.a=d},
bOZ:function bOZ(d){this.a=d},
bP_:function bP_(d,e){this.a=d
this.b=e},
bON:function bON(){},
bOL:function bOL(d){this.a=d},
bOM:function bOM(d){this.a=d},
bOO:function bOO(d){this.a=d},
bOU:function bOU(d){this.a=d},
bP4:function bP4(d){this.a=d},
bOS:function bOS(d){this.a=d},
bOT:function bOT(d,e){this.a=d
this.b=e},
bOY:function bOY(){},
bOX:function bOX(d){this.a=d},
Fm:function Fm(d,e){this.c=d
this.a=e},
agf:function agf(){this.c=this.a=this.d=null},
clF:function clF(d){this.a=d},
clG:function clG(d,e){this.a=d
this.b=e},
clD:function clD(d){this.a=d},
clE:function clE(d){this.a=d},
clH:function clH(d){this.a=d},
clI:function clI(d){this.a=d},
aPF:function aPF(d,e,f){this.c=d
this.d=e
this.a=f},
cxN:function cxN(d){this.a=d},
cxO:function cxO(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[87]
G=c[126]
H=c[240]
C=a.updateHolder(c[14],C)
D=c[289]
I=c[231]
K=c[290]
L=c[56]
F=c[291]
C.aw8.prototype={}
C.a6w.prototype={}
C.ayW.prototype={}
C.G2.prototype={
gaq(d){return this.c}}
C.ajS.prototype={
t(d){var x=null
return A.z(x,this.c,B.r,x,x,$.cUW(),x,x,x,B.cW,x,x,x)}}
C.H9.prototype={
t(d){var x=null,w=A.a([A.a2(A.h(this.c,x,x,x,x,B.c1,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.h(v,x,x,x,x,B.bB,x,x))
v=this.e
if(v!=null)w.push(v)
return A.z(x,A.L(w,B.u,B.h,B.l,0,x),B.r,x,x,D.Ky,x,x,x,B.ej,x,x,x)}}
C.G3.prototype={
P(){return new C.aOX(A.E(y.N,y.R))}}
C.aOX.prototype={
KM(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$KM=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cSu(u.a.c),$async$KM)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ae(t).Gi("/u/"+A.p(s),null,y.X)
v=new A.aR($.aW,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$KM,w)},
a48(d,e){var x=e.c
return x==null?"e"+e.b:x},
Rp(d,e){return this.aUR(d,e)},
aUR(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Rp=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cw2(u,e))
t=d.b
t.toString
x=3
return A.d(C.aWh(t,e),$async$Rp)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cw3(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$Rp,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.KM()
return A.cN(null,B.by,A.bF(!0,A.b8D(new C.cwa(x),w,y.A),null,B.Z,!0),!0,null)},
bdB(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bT2
break
case"own_code":x=D.bTh
break
case"not_found":x=D.bSD
break
default:x=D.bTk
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
q=A.a([B.l_,A.aZ(r,o?B.X:B.fY,p,p,96),B.a0,A.h(v,p,p,p,p,B.hu,B.a3,p),B.M,A.h(u,p,p,p,p,D.c5o,B.a3,p)],x)
if(o)B.e.n(q,A.a([B.dO,new A.am(A.bE(B.tb,new C.cw8(this),p),p)],x))
return q},
bcN(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.L(A.a([new A.ci(r,44,d.d,!1,!0,s),B.aj,A.a2(A.w(A.a([A.h(r,s,s,s,s,B.jq,s,s),D.c8r],x),B.G,B.h,B.l),1),B.ab,D.cph],x),B.u,B.h,B.l,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.T,new A.dc(B.bl,s,s,A.aG(new A.am(A.hu(D.caJ,new C.cw6(this,d),A.fY(s,s,B.t,s,s,s,s,s,s,B.y,s,s,B.cb,s,B.ac,B.bj,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ajS(A.w(w,B.E,B.h,B.l),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bT,D.c8Y],x))
else for(t=0;t<v.length;v.length===u||(0,A.I)(v),++t)B.e.n(w,this.b6n(0,d,v[t]))
return w},
b6n(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a48(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
r=A.a([A.h(f.d,n,n,n,n,B.jq,n,n)],x)
q=f.e
if(q!=null)r.push(new A.Q(B.nv,A.h(B.cr[A.ej(q)-1]+" "+A.aw(q)+" "+B.be[A.ao(q)-1],n,n,n,n,B.L,n,n),n))
r.push(B.ad)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.H9("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.H9("Pessoas",A.p(p),n,n))
q.push(new C.H9("Chegada",n,v?new C.wn("Registada \xe0s "+C.d_m(w),!0,n):D.acX,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wn(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.cpi
p=v?new C.wn("Registada \xe0s "+C.d_m(w),!0,n):D.acX
B.e.n(r,A.a([new C.H9("Bilhete",n,q,n),new C.H9("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.Q(B.jN,A.h(t,n,n,n,n,B.kj,n,n),n))
i=A.a([B.bT,i,B.av,new C.ajS(A.w(r,B.E,B.h,B.l),n)],x)
if(s||k)i.push(B.T)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cw4(o,e,f):n
if(r===m)r=B.yT
else r=A.h(k?"Registar chegada":"Registar entrada",n,n,n,n,B.l8,n,n)
t.push(A.a2(A.aG(new A.am(A.bE(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.ag)
x.push(A.a2(A.aG(new A.am(A.hu(D.ccq,new C.cw5(o),A.fY(n,n,B.t,n,n,n,n,n,n,B.y,n,n,n,n,B.ac,B.bj,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.L(t,B.u,B.h,B.l,0,n))
return i}}
C.wn.prototype={
t(d){var x=null,w=this.d,v=w?B.dp:B.ew,u=A.a5(999)
return A.z(x,A.h(this.c,x,x,x,x,A.aH(x,x,w?B.dq:B.cE,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.r,x,x,new A.R(v,x,x,u,x,x,B.z),x,x,x,B.dJ,x,x,x)}}
C.wd.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.ms:A.h(x.c,w,w,w,w,B.eK,w,w)
if(x.e)v=new A.am(A.hu(u,x.d,A.fY(w,w,B.t,w,w,w,w,w,w,B.y,w,w,w,w,B.ac,B.bj,w,w,w,w)),w)
else{v=v?new C.bMR():x.d
v=new A.am(A.bE(u,v,A.cc(B.a4,B.y.c3(0.35),B.t,B.t,w,w,B.ac,w,w,w)),w)}return A.aG(v,52,1/0)}}
C.Di.prototype={
P(){return new C.act(new A.aI(B.ap,$.ab()))}}
C.act.prototype={
m(){this.UN()
var x=this.e
x.a_$=$.ab()
x.X$=0
this.a7()},
UN(){var x,w=this,v=w.y
if(v!=null){x=$.P().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.y3(v)}w.y=null
v=w.z
if(v!=null)v.aJ(0)
v=w.Q
if(v!=null)v.aJ(0)},
bdw(d){this.p(new C.bOW(this,d))},
Rq(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$Rq=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bOP(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cIQ(s,t.length===0?null:t),$async$Rq)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bOQ(u))
q=r.b
if(q==null){s=r.a
v=u.biR(s==null?"error":s)
x=1
break}u.p(new C.bOR(u,q))
u.bml(q)
case 1:return A.l(v,w)}})
return A.m($async$Rq,w)},
bml(d){var x=this
x.UN()
x.y=C.dME(d.a,x.gb9t())
x.z=A.rn(B.hE,new C.bP2(x,d))
x.Q=A.rn(B.uT,new C.bP3(x,d))},
a4Q(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bOV(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aJ(0)
x=w.Q
if(x!=null)x.aJ(0)}},
biR(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hf(!0,new C.bP0(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.O(y.q).f.a4(A.c7(w,w,w,w,w,B.x,w,A.h(x,w,w,w,w,w,w,w),w,B.U,w,w,w,w,w,w,w,w,w,w))},
D7(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$D7=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.hf(!0,new C.bON(),t,y.x),$async$D7)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cI0(s.a),$async$D7)
case 6:if(u.c==null){x=1
break}case 4:u.UN()
u.p(new C.bOO(u))
case 1:return A.l(v,w)}})
return A.m($async$D7,w)},
aop(){this.UN()
this.p(new C.bOU(this))},
akE(){var x,w=this
if(w.r!=null)if(w.w==="open")w.D7()
else w.aop()
else{x=w.c
x.toString
A.ap(x,!1).jy()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.l_(B.lP,!1,x.gaZd(),"Voltar"),s=A.h(u?"Cobrar":"QR para pagar",w,w,w,w,B.hu,w,w)
return A.cY6(u,A.cN(w,B.by,A.bF(!0,new A.Q(K.NC,A.w(A.a([new A.dc(B.bl,w,w,t,w),B.T,s,B.bT,A.a2(u?x.b6w():x.bdZ(v),1)],y.p),B.E,B.h,B.l),w),w,B.Z,!0),!0,w),new C.bP4(x),y.K)},
b6w(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bOS(o),j=$.cUW(),i=y.p
j=A.z(n,A.w(A.a([A.h(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.L,B.a3,n),B.ad,A.bk(n,n,n,A.h(E.cJa(m),n,n,n,n,D.c1g,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a5,n)],i),B.u,B.h,B.l),B.r,n,n,j,n,n,n,D.ass,n,n,n)
m=A.a5(999)
x=A.aV(B.bf,0.5)
m=A.a([j,B.ad,A.z(n,A.L(A.a([D.c8E,B.ag,A.a2(A.cs(n,B.a9,!1,n,!0,B.x,n,A.cv(),o.e,n,n,n,n,n,2,D.aFF,B.a1,!0,n,!0,n,!1,n,B.aD,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.al,n,n,n,n,n,n,n,n,n,n,n,B.mA,!0,B.ay,n,B.fR,n,n,n,n),1)],i),B.u,B.h,B.l,0,n),B.r,n,n,new A.R(B.t,n,x,m,n,n,B.z),n,44,n,B.cb,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bC7[w]
x=B.e.gJ(v)==="1"?16:10
u=A.a([],i)
for(t=A.e3(v,0,j),s=J.an(t.a),r=t.b,t=new A.bH(s,r,A.u(t).i("bH<1>"));t.q();){q=t.c
q=q>=0?new A.Y(r+q,s.gD(s)):A.ak(A.bW())
p=A.a([],i)
if(q.a>0)p.push(B.ag)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bR(n,x,n,n),A.L(u,B.u,B.h,B.l,0,n)],i))}m=A.a2(A.cX(m,n,B.Z,n,n,!1,!1),1)
j=o.f
return A.w(A.a([m,B.T,new C.wd("Mostrar o QR para pagar",l?o.gakF():n,!1,j,n)],i),B.E,B.h,B.l)},
bdZ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.cd(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.j.aL(h,1e6)
w=""+B.j.aL(x,60)+":"+B.f.aO(B.j.k(B.j.aD(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.Y("Pago \xe0s "+C.d_m(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bR7
break
case"cancelled":h=D.bR_
break
default:h=D.bSd
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bOY()
q=j.c
q.toString
q=A.n6(q,!1).a0(0,$.bc(),y.D).b
p=q==null?i:q.x
q=$.cUW()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.h(B.f.B(p),i,i,i,i,B.jq,B.a3,i))
n.push(new A.Q(B.nv,A.h(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.L,B.a3,i),i))
n.push(B.T)
if(g)n.push(D.bXy)
else{m=A.a5(16)
l=A.aV(B.bf,0.5)
k=f?1:0.15
n.push(A.z(i,A.fA(A.bqJ(B.t,A.kH("/pagar/"+d.b),B.GU,B.GV,B.Z,"QR para pagar "+E.cJa(j.d),186),k),B.r,i,i,new A.R(B.t,i,l,m,i,i,B.z),i,i,i,B.cW,i,i,i))}n.push(B.T)
n.push(A.h(E.cJa(j.d),i,i,i,i,B.hu,i,i))
n.push(B.aQ)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.h(m,i,i,i,i,B.L,B.a3,i))
if(f)B.e.n(n,A.a([B.ad,D.cpj],o))
q=A.z(i,A.w(n,B.u,B.h,B.l),B.r,i,i,q,i,i,i,B.cW,i,i,i)
n=A.bk(i,i,i,h.$2("Estado",new C.wn(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a5,i)
h=A.a([A.a2(A.cX(A.a([q,B.aE,n,h.$2("Expira em",A.h(f?w:"\u2014",i,i,i,i,B.bB,i,i))],o),i,B.Z,i,i,!1,!1),1),B.T],o)
if(f)h.push(new C.wd("Cancelar cobran\xe7a",j.gaZe(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wd("Nova cobran\xe7a",j.gb8n(),!1,!1,i),B.ad,new C.wd("Fechar",new C.bOX(j),!0,!1,i)],o))
else h.push(new C.wd("Mostrar outro QR",j.gakF(),!1,j.f,i))
return A.w(h,B.E,B.h,B.l)}}
C.Fm.prototype={
P(){return new C.agf()}}
C.agf.prototype={
ae(){this.ar()
this.Iz()},
Iz(){var x=0,w=A.n(y.H),v=this,u
var $async$Iz=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.clF(v))
x=2
return A.d(C.cNT(v.a.c),$async$Iz)
case 2:u=e
if(v.c!=null)v.p(new C.clG(v,u))
return A.l(null,w)}})
return A.m($async$Iz,w)},
aSq(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.nS("",d.c,"pay_request",d.d/100,x,x,new C.clD(this),!1,new C.clE(d),B.VQ,x,w,C.dL9(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.UK(this.aSq(t),u)
x=s?"Pagar":C.dDg(t.a)
if(s)s=D.aII
else{s=t.a
w=y.p
v=A.a([A.bY(A.Jx(s==="paid"?B.h4:B.qc,3,u,120),u,u),B.T,A.h(C.dDf(s),u,u,u,u,B.jn,B.a3,u),B.bq],w)
if(s==="error")B.e.n(v,A.a([new C.wd("Tentar outra vez",this.gaZf(),!1,!1,u),B.ad,new C.wd("Fechar",new C.clH(d),!0,!1,u)],w))
else v.push(new C.wd("OK",new C.clI(d),!1,!1,u))
s=v}return new C.aPF(x,s,u)}}
C.aPF.prototype={
t(d){var x=null,w=A.aS(d,x,y.w).w,v=A.a2(A.d4(B.bA,x,B.a1,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cxN(d),x,x,x,x,x,x,!1,B.b_),1),u=y.p,t=A.a([A.bY(A.z(x,x,B.r,x,x,new A.R(F.LM,x,x,A.a5(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aE,A.L(A.a([A.a2(A.h(this.c,x,x,x,x,B.b5,x,x),1),A.l_(B.hf,!1,new C.cxO(d),"Fechar")],u),B.u,B.h,B.l,0,x),B.a0],u)
B.e.n(t,this.d)
return A.hs(!1,B.aN,!0,x,A.w(A.a([v,A.z(x,A.w(t,B.E,B.h,B.J),B.r,x,x,F.KA,x,x,x,new A.a1(20,10,20,20+w.r.d),x,x,1/0)],u),B.u,B.k2,B.l),B.r,x,0,x,x,x,x,x,B.fm)}}
var z=a.updateTypes(["D<~>()","~()","G(N,m4<G2>)","~(c)","c(c)"])
C.cL_.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:135}
C.cw2.prototype={
$0(){var x=this.a
return x.f=x.a48(0,this.b)},
$S:0}
C.cw3.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a48(0,this.b),this.c)},
$S:0}
C.cwa.prototype={
$2(d,e){var x,w,v,u=null,t=e.b
if(t==null)return D.bYg
x=y.p
w=A.a([A.L(A.a([A.l_(B.lP,!1,new C.cw9(d),"Voltar")],x),B.u,B.h,B.l,0,u)],x)
v=t.a==="ok"
if(v)B.e.n(w,A.a([B.T,D.ch_,B.bT],x))
else w.push(B.a0)
x=this.a
if(!v)B.e.n(w,x.bdB(t))
else B.e.n(w,x.bcN(t))
return A.cX(w,u,B.NE,u,u,!1,!1)},
$S:z+2}
C.cw9.prototype={
$0(){return A.ap(this.a,!1).jy()},
$S:0}
C.cw8.prototype={
$0(){var x=this.a
return x.p(new C.cw7(x))},
$S:0}
C.cw7.prototype={
$0(){var x=this.a
return x.d=x.KM()},
$S:0}
C.cw6.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cw4.prototype={
$0(){return this.a.Rp(this.b,this.c)},
$S:0}
C.cw5.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/cobrar",null,y.X)},
$S:0}
C.bMR.prototype={
$0(){},
$S:0}
C.bOW.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.j.aL(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dk(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bOP.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bOQ.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bOR.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bP2.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.h1(new A.aa(Date.now(),0,!1)))x.a4Q("expired")
else x.p(new C.bP1())},
$S:60}
C.bP1.prototype={
$0(){},
$S:0}
C.bP3.prototype={
$1(d){return this.aEs(d)},
aEs(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.alA(A.S(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.i(t,"state"),"paid"))s.a4Q("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:478}
C.bOV.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bP0.prototype={
$1(d){var x=null
return new A.f1(D.c8S,D.cc3,A.a([new A.am(A.cR(B.mC,x,x,new C.bOZ(d),x,x),x),new A.am(A.bE(D.c9Z,new C.bP_(this.a,d),x),x)],y.p),x)},
$S:19}
C.bOZ.prototype={
$0(){return A.ap(this.a,!1).bz()},
$S:0}
C.bP_.prototype={
$0(){A.ap(this.b,!1).bz()
var x=this.a.c
x.toString
A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
C.bON.prototype={
$1(d){var x=null
return new A.f1(D.cbJ,D.cbd,A.a([new A.am(A.cR(D.cc2,x,x,new C.bOL(d),x,x),x),new A.am(A.bE(D.c9V,new C.bOM(d),x),x)],y.p),x)},
$S:19}
C.bOL.prototype={
$0(){return A.ap(this.a,!1).ao(!1)},
$S:0}
C.bOM.prototype={
$0(){return A.ap(this.a,!1).ao(!0)},
$S:0}
C.bOO.prototype={
$0(){return this.a.r=null},
$S:0}
C.bOU.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kP(0,B.ke)},
$S:0}
C.bP4.prototype={
$2(d,e){if(!d)this.a.akE()},
$S:286}
C.bOS.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a5(16),t=A.a5(16)
return A.a2(A.bk(x,!0,x,A.hs(!1,B.aN,!0,x,A.f8(!1,t,!0,A.aG(A.bY(w?D.aEt:A.h(d,x,x,x,x,B.p4,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bOT(this.a,d),x,x,x,x,x,x,x),B.r,B.t,0,x,x,new A.eX(u,D.Kl),x,x,B.cY),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a5,x),1)},
$S:211}
C.bOT.prototype={
$0(){return this.a.bdw(this.b)},
$S:0}
C.bOY.prototype={
$2(d,e){var x=null
return A.z(x,A.L(A.a([A.a2(A.h(d,x,x,x,x,B.c1,x,x),1),e],y.p),B.u,B.h,B.l,0,x),B.r,x,x,D.Ky,x,x,x,B.cm,x,x,x)},
$S:1370}
C.bOX.prototype={
$0(){var x=this.a.c
x.toString
return A.ap(x,!1).jy()},
$S:0}
C.clF.prototype={
$0(){return this.a.d=null},
$S:0}
C.clG.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.clD.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aEK(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aEK(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.alA(A.S(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a6(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.ajF)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b0y(A.p(t)))
v=A.cNU(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:131}
C.clE.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.oI
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.alA(A.S(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.Y(r.o(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1371}
C.clH.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.clI.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cxN.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cxO.prototype={
$0(){return A.i2(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dL9","dDe",4)
var u
w(u=C.act.prototype,"gakF","Rq",0)
v(u,"gb9t","a4Q",3)
w(u,"gaZe","D7",0)
w(u,"gb8n","aop",1)
w(u,"gaZd","akE",1)
w(C.agf.prototype,"gaZf","Iz",0)})();(function inheritance(){var x=a.inheritMany
x(A.M,[C.aw8,C.a6w,C.ayW,C.G2])
x(A.bv,[C.cL_,C.bP2,C.bP3,C.bP0,C.bON,C.bOS,C.clD])
x(A.G,[C.ajS,C.H9,C.wn,C.wd,C.aPF])
x(A.H,[C.G3,C.Di,C.Fm])
x(A.Z,[C.aOX,C.act,C.agf])
x(A.bQ,[C.cw2,C.cw3,C.cw9,C.cw8,C.cw7,C.cw6,C.cw4,C.cw5,C.bMR,C.bOW,C.bOP,C.bOQ,C.bOR,C.bP1,C.bOV,C.bOZ,C.bP_,C.bOL,C.bOM,C.bOO,C.bOU,C.bOT,C.bOX,C.clF,C.clG,C.clE,C.clH,C.clI,C.cxN,C.cxO])
x(A.cL,[C.cwa,C.bP4,C.bOY])})()
A.bC(b.typeUniverse,JSON.parse('{"ajS":{"G":[],"e":[],"f":[]},"H9":{"G":[],"e":[],"f":[]},"G3":{"H":[],"e":[],"f":[]},"aOX":{"Z":["G3"]},"wn":{"G":[],"e":[],"f":[]},"wd":{"G":[],"e":[],"f":[]},"Di":{"H":[],"e":[],"f":[]},"act":{"Z":["Di"]},"Fm":{"H":[],"e":[],"f":[]},"agf":{"Z":["Fm"]},"aPF":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cH"),E:x("r<ayW>"),s:x("r<c>"),p:x("r<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dS"),K:x("M"),y:x("a6w"),m:x("ou"),k:x("+(c,bm)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,aw8?)"),A:x("G2"),N:x("c"),v:x("aR<G2>"),q:x("dr"),x:x("C"),z:x("@"),g:x("t<@>?"),X:x("M?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Kl=new A.ba(B.bf,0.5,B.af,-1)
D.afb=new A.dA(D.Kl,B.ae,B.ae,B.ae)
D.Ky=new A.R(null,null,D.afb,null,null,null,B.z)
D.ajF=new A.Do("invalid_state")
D.ass=new A.a1(14,18,14,18)
D.aCs=new A.b2(57483,"HeroiconsSolid",null,!1)
D.aEt=new A.b3(D.aCs,22,B.y,null,null,null)
D.aFF=new A.dG(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aR,null,null,B.aR,B.aR,!0,null,null,null,null)
D.bXV=new A.kW(40,40,20,B.t,0,null)
D.bXO=new A.kW(null,32,12,B.t,1,null)
D.aA5=new A.bJ(1,B.at,D.bXO,null)
D.bwK=x([D.bXV,B.aj,D.aA5],y.p)
D.bU3=new A.nW(B.bP,B.h,B.l,B.u,null,B.ce,null,0,D.bwK,null)
D.bXP=new A.kW(null,120,22,B.t,1,null)
D.bXU=new A.kW(null,56,22,B.t,2,null)
D.bXX=new A.kW(null,52,26,B.t,2,null)
D.aII=x([D.bU3,B.bT,D.bXP,B.T,D.bXU,B.a0,D.bXX],y.p)
D.bxy=x(["1","2","3"],y.s)
D.bwg=x(["4","5","6"],y.s)
D.bu6=x(["7","8","9"],y.s)
D.b6Y=x(["00","0","del"],y.s)
D.bC7=x([D.bxy,D.bwg,D.bu6,D.b6Y],A.B("r<t<c>>"))
D.a24=new C.a6w("error",null,"",0,null)
D.bR_=new A.Y("Cancelado",!1)
D.bR7=new A.Y("Expirou",!1)
D.bSd=new A.Y("\xc0 espera\u2026",!1)
D.bSD=new A.bT(I.kI,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bT2=new A.bT(B.fj,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bTh=new A.bT(B.lV,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bTk=new A.bT(B.Ec,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bzb=x([],y.E)
D.Hb=new C.G2("error",null,null,null,D.bzb,"entry",null)
D.auL=new A.oj(B.h4,150,3,null,null)
D.aji=new A.eU(B.H,null,null,D.auL,null)
D.bXy=new A.bR(null,214,D.aji,null)
D.bYg=new A.vU(!1,3,!1,null)
D.c1g=new A.O(!0,B.y,null,null,null,null,44,B.F,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c5o=new A.O(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c8r=new A.F("Leste o QR agora",null,B.L,null,null,null,null,null,null,null)
D.c8E=new A.F("O qu\xea",null,B.L,null,null,null,null,null,null,null)
D.c8S=new A.F("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.c8Y=new A.F("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.kh,null,null,null,null,null,null,null)
D.c9V=new A.F("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.c9Z=new A.F("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.caJ=new A.F("Ver perfil",null,B.t1,null,null,null,null,null,null,null)
D.cbd=new A.F("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cbJ=new A.F("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cc2=new A.F("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cc3=new A.F("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.ccq=new A.F("Cobrar",null,B.l8,null,null,null,null,null,null,null)
D.ch_=new A.F("Quem \xe9",null,B.hu,null,null,null,null,null,null,null)
D.cph=new C.wn("Verificado",!0,null)
D.acX=new C.wn("Por registar",!1,null)
D.cpi=new C.wn("Sem bilhete pago",!1,null)
D.cpj=new C.wn("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dW8","cUW",()=>{var w=A.a5(16)
return A.dpf(A.aV(B.bf,0.5),w,null,B.t,null,null,B.z)})})()};
(a=>{a["5eA/0Iez0kEMgtVOl2346CvajmE="]=a.current})($__dart_deferred_initializers__);