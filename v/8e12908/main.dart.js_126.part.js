((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cKx(d,e){return C.dMX(d,e)},
dMX(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cKx=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("create_pay_request",A.R(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cKx)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.cP(A.p(J.i(s,"expires_at")))
p=p==null?null:p.cY()
if(p==null)p=new A.aa(Date.now(),0,!1).dL(6e8)
v=new A.Ze(null,new C.awr(r,q,p))
x=1
break}r=r.b(s)?A.p(J.i(s,"result")):"error"
v=new A.Ze(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.Ze("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cKx,w)},
cJJ(d){return C.dMg(d)},
dMg(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cJJ=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.Q().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aF("cancel_pay_request",A.R(["p_id",d],y.N,s),s),$async$cJJ)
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
return A.m($async$cJJ,w)},
dOU(d,e){var x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.Mw(0,"pay-request-"+d,B.yv).Oq(new C.cMJ(e),B.H5,new G.FB(H.yg,"id",d),"public","pay_requests").Qd(0)},
cPN(d){return C.dQ7(d)},
dQ7(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cPN=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("pay_request_info",A.R(["p_code",d],y.N,q),q),$async$cPN)
case 7:s=f
if(!y.f.b(s)){v=D.a2p
x=1
break}r=A.p(J.i(s,"result"))
q=A.y(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.p(p==null?"":p)
o=A.az(J.i(s,"amount_cents"))
o=o==null?null:B.l.G(o)
if(o==null)o=0
n=A.y(J.i(s,"description"))
v=new C.a6z(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a2p
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cPN,w)},
alM(d){return C.dNl(d)},
dNl(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$alM=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f8("event-pay",d),$async$alM)
case 7:s=f
r=s.a
o=y.N
n=y.z
o=y.f.b(r)?J.h2(r,o,n):A.R(["error","unknown_error"],o,n)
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
o=y.f.b(p)?J.h2(p,o,n):A.R(["error","unknown_error"],o,n)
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
return A.m($async$alM,w)},
awr:function awr(d,e,f){this.a=d
this.b=e
this.c=f},
cMJ:function cMJ(d){this.a=d},
a6z:function a6z(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cUq(d){return C.dQP(d)},
dQP(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cUq=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aF("scan_qr",A.R(["p_token",b0],y.N,o),o),$async$cUq)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.Hp
x=1
break}o=A.p(J.i(s,"result"))
n=A.y(J.i(s,"scan_id"))
m=A.y(J.i(s,"name"))
l=A.y(J.i(s,"avatar_url"))
r=A.a([],y.E)
k=y.g
j=k.a(J.i(s,"items"))
j=J.al(j==null?B.ai:j)
while(j.q()){q=j.gD(j)
if(p.b(q)){i=q
h=J.a6(i)
g=h.h(i,"ticket")
f=A.p(h.h(i,"kind"))
e=A.p(h.h(i,"wedding_id"))
d=A.y(h.h(i,"booking_id"))
a0=h.h(i,"event")
a0=A.p(a0==null?"Evento":a0)
a1=h.h(i,"date")
a1=A.cP(A.p(a1==null?"":a1))
a2=A.y(h.h(i,"booking_number"))
a3=A.az(h.h(i,"people"))
a3=a3==null?null:B.l.G(a3)
a4=J.o(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.y(J.i(g,"status")):null
if(a5){a5=A.az(J.i(g,"quantity"))
a5=a5==null?null:B.l.G(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cP(A.p(a7==null?"":a7))
a7=a7==null?null:a7.cY()
J.o(h.h(i,"can_charge"),!0)
J.bf(r,new C.azh(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.y(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dJ(p)
p=p===!0?"entry":"profile"}k=A.y(J.i(s,"profile_id"))
v=new C.G4(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cR){v=D.Hp
x=1
break}else{v=D.Hp
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cUq,w)},
aWC(d,e){return C.dQO(d,e)},
dQO(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aWC=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.Q().b
p===$&&A.b()
x=10
return A.d(p.aF("scan_booking_arrival",A.R(["p_scan",d,"p_booking",e.c],r,q),q),$async$aWC)
case 10:o=g
x=8
break
case 9:p=$.Q().b
p===$&&A.b()
x=11
return A.d(p.aF("scan_check_in",A.R(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aWC)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.Zc(null,"error")
x=1
break}r=A.p(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cP(A.p(q==null?"":q))
q=q==null?null:q.cY()
v=new A.Zc(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.Zc(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aWC,w)},
azh:function azh(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
G4:function G4(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d1p(d){return B.f.aP(B.j.k(A.hp(d)),2,"0")+":"+B.f.aP(B.j.k(A.hc(d)),2,"0")},
dbk(d){return new C.G5(d,null)},
drF(){return new C.Dp(null)},
dyj(d){return new C.Fn(d,null)},
dFr(d){var x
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
default:x=A.aWl(d)
break}return x},
dFt(d){var x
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
dFs(d){var x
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
ak0:function ak0(d,e){this.c=d
this.a=e},
Hc:function Hc(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
G5:function G5(d,e){this.c=d
this.a=e},
aPd:function aPd(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cxn:function cxn(d,e){this.a=d
this.b=e},
cxo:function cxo(d,e,f){this.a=d
this.b=e
this.c=f},
cxv:function cxv(d){this.a=d},
cxu:function cxu(d){this.a=d},
cxt:function cxt(d){this.a=d},
cxs:function cxs(d){this.a=d},
cxr:function cxr(d,e){this.a=d
this.b=e},
cxp:function cxp(d,e,f){this.a=d
this.b=e
this.c=f},
cxq:function cxq(d){this.a=d},
wr:function wr(d,e,f){this.c=d
this.d=e
this.a=f},
wf:function wf(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bMG:function bMG(){},
Dp:function Dp(d){this.a=d},
acB:function acB(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bOM:function bOM(d,e){this.a=d
this.b=e},
bOF:function bOF(d){this.a=d},
bOG:function bOG(d){this.a=d},
bOH:function bOH(d,e){this.a=d
this.b=e},
bOT:function bOT(d,e){this.a=d
this.b=e},
bOS:function bOS(){},
bOU:function bOU(d,e){this.a=d
this.b=e},
bOL:function bOL(d,e){this.a=d
this.b=e},
bOR:function bOR(d){this.a=d},
bOP:function bOP(d){this.a=d},
bOQ:function bOQ(d,e){this.a=d
this.b=e},
bOD:function bOD(){},
bOB:function bOB(d){this.a=d},
bOC:function bOC(d){this.a=d},
bOE:function bOE(d){this.a=d},
bOK:function bOK(d){this.a=d},
bOV:function bOV(d){this.a=d},
bOI:function bOI(d){this.a=d},
bOJ:function bOJ(d,e){this.a=d
this.b=e},
bOO:function bOO(){},
bON:function bON(d){this.a=d},
Fn:function Fn(d,e){this.c=d
this.a=e},
agl:function agl(){this.c=this.a=this.d=null},
cmT:function cmT(d){this.a=d},
cmU:function cmU(d,e){this.a=d
this.b=e},
cmR:function cmR(d){this.a=d},
cmS:function cmS(d){this.a=d},
cmV:function cmV(d){this.a=d},
cmW:function cmW(d){this.a=d},
aPV:function aPV(d,e,f){this.c=d
this.d=e
this.a=f},
cz7:function cz7(d){this.a=d},
cz8:function cz8(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[82]
G=c[118]
H=c[218]
C=a.updateHolder(c[14],C)
D=c[269]
I=c[209]
K=c[270]
L=c[55]
F=c[271]
C.awr.prototype={}
C.a6z.prototype={}
C.azh.prototype={}
C.G4.prototype={
gaq(d){return this.c}}
C.ak0.prototype={
t(d){var x=null
return A.x(x,this.c,B.r,x,x,$.cWY(),x,x,x,B.d_,x,x,x)}}
C.Hc.prototype={
t(d){var x=null,w=A.a([A.a0(A.h(this.c,x,x,x,x,B.bX,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.h(v,x,x,x,x,B.bJ,x,x))
v=this.e
if(v!=null)w.push(v)
return A.x(x,A.G(w,B.u,B.h,B.k,0,x),B.r,x,x,D.KP,x,x,x,B.eE,x,x,x)}}
C.G5.prototype={
R(){return new C.aPd(A.F(y.N,y.R))}}
C.aPd.prototype={
Li(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$Li=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cUq(u.a.c),$async$Li)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ac(t).GM("/u/"+A.p(s),null,y.X)
v=new A.aW($.aX,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Li,w)},
a4E(d,e){var x=e.c
return x==null?"e"+e.b:x},
RT(d,e){return this.aW_(d,e)},
aW_(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$RT=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cxn(u,e))
t=d.b
t.toString
x=3
return A.d(C.aWC(t,e),$async$RT)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cxo(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$RT,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.Li()
return A.cT(null,B.bv,A.bG(!0,A.b8Q(new C.cxv(x),w,y.A),null,B.a0,!0),!0,null)},
beS(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bTU
break
case"own_code":x=D.bU8
break
case"not_found":x=D.bTu
break
default:x=D.bUb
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
q=A.a([B.lg,A.b1(r,o?B.Z:B.h8,p,p,96),B.a_,A.h(v,p,p,p,p,B.h_,B.a4,p),B.M,A.h(u,p,p,p,p,D.c6C,B.a4,p)],x)
if(o)B.e.n(q,A.a([B.du,new A.an(A.bA(B.tj,new C.cxt(this),p),p)],x))
return q},
b_k(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.G(A.a([new A.cd(r,44,d.d,!1,!0,s),B.af,A.a0(A.w(A.a([A.h(r,s,s,s,s,B.ju,s,s),D.c9J],x),B.G,B.h,B.k),1),B.aa,D.cqR],x),B.u,B.h,B.k,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.V,new A.dn(B.bj,s,s,A.aD(new A.an(A.hb(D.cc2,new C.cxr(this,d),A.fX(s,s,B.t,s,s,s,s,s,s,B.y,s,s,B.cd,s,B.ae,B.ba,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ak0(A.w(w,B.E,B.h,B.k),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bI,D.cag],x))
else for(t=0;t<v.length;v.length===u||(0,A.I)(v),++t)B.e.n(w,this.b7w(0,d,v[t]))
return w},
b7w(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a4E(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
r=A.a([A.h(f.d,n,n,n,n,B.ju,n,n)],x)
q=f.e
if(q!=null)r.push(new A.O(B.nN,A.h(B.ck[A.e2(q)-1]+" "+A.av(q)+" "+B.b7[A.ap(q)-1],n,n,n,n,B.L,n,n),n))
r.push(B.ac)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.Hc("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.Hc("Pessoas",A.p(p),n,n))
q.push(new C.Hc("Chegada",n,v?new C.wr("Registada \xe0s "+C.d1p(w),!0,n):D.ado,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wr(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.cqS
p=v?new C.wr("Registada \xe0s "+C.d1p(w),!0,n):D.ado
B.e.n(r,A.a([new C.Hc("Bilhete",n,q,n),new C.Hc("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.O(B.jQ,A.h(t,n,n,n,n,B.kk,n,n),n))
i=A.a([B.bI,i,B.aw,new C.ak0(A.w(r,B.E,B.h,B.k),n)],x)
if(s||k)i.push(B.V)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cxp(o,e,f):n
if(r===m)r=B.yY
else r=A.h(k?"Registar chegada":"Registar entrada",n,n,n,n,B.lq,n,n)
t.push(A.a0(A.aD(new A.an(A.bA(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.ag)
x.push(A.a0(A.aD(new A.an(A.hb(D.cdJ,new C.cxq(o),A.fX(n,n,B.t,n,n,n,n,n,n,B.y,n,n,n,n,B.ae,B.ba,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.G(t,B.u,B.h,B.k,0,n))
return i}}
C.wr.prototype={
t(d){var x=null,w=this.d,v=w?B.dB:B.ez,u=A.a5(999)
return A.x(x,A.h(this.c,x,x,x,x,A.aL(x,x,w?B.dM:B.c7,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.r,x,x,new A.S(v,x,x,u,x,x,B.z),x,x,x,B.dP,x,x,x)}}
C.wf.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.lf:A.h(x.c,w,w,w,w,B.eP,w,w)
if(x.e)v=new A.an(A.hb(u,x.d,A.fX(w,w,B.t,w,w,w,w,w,w,B.y,w,w,w,w,B.ae,B.ba,w,w,w,w)),w)
else{v=v?new C.bMG():x.d
v=new A.an(A.bA(u,v,A.c6(B.W,B.y.cf(0.35),B.t,B.t,w,w,B.ae,w,w,w)),w)}return A.aD(v,52,1/0)}}
C.Dp.prototype={
R(){return new C.acB(new A.aJ(B.as,$.ab()))}}
C.acB.prototype={
m(){this.Vk()
var x=this.e
x.Z$=$.ab()
x.X$=0
this.a9()},
Vk(){var x,w=this,v=w.y
if(v!=null){x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.yg(v)}w.y=null
v=w.z
if(v!=null)v.aL(0)
v=w.Q
if(v!=null)v.aL(0)},
beN(d){this.p(new C.bOM(this,d))},
RU(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$RU=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bOF(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cKx(s,t.length===0?null:t),$async$RU)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bOG(u))
q=r.b
if(q==null){s=r.a
v=u.bk8(s==null?"error":s)
x=1
break}u.p(new C.bOH(u,q))
u.bnU(q)
case 1:return A.l(v,w)}})
return A.m($async$RU,w)},
bnU(d){var x=this
x.Vk()
x.y=C.dOU(d.a,x.gbaK())
x.z=A.ru(B.hI,new C.bOT(x,d))
x.Q=A.ru(B.uW,new C.bOU(x,d))},
a5n(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bOL(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aL(0)
x=w.Q
if(x!=null)x.aL(0)}},
bk8(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.h1(!0,new C.bOR(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.O(y.q).f.a3(A.c0(w,w,w,w,w,B.x,w,A.h(x,w,w,w,w,w,w,w),w,B.T,w,w,w,w,w,w,w,w,w,w))},
Dv(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Dv=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.h1(!0,new C.bOD(),t,y.x),$async$Dv)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cJJ(s.a),$async$Dv)
case 6:if(u.c==null){x=1
break}case 4:u.Vk()
u.p(new C.bOE(u))
case 1:return A.l(v,w)}})
return A.m($async$Dv,w)},
ap4(){this.Vk()
this.p(new C.bOK(this))},
ali(){var x,w=this
if(w.r!=null)if(w.w==="open")w.Dv()
else w.ap4()
else{x=w.c
x.toString
A.ao(x,!1).jg()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.kx(B.mc,!1,x.gb_h(),"Voltar"),s=A.h(u?"Cobrar":"QR para pagar",w,w,w,w,B.h_,w,w)
return A.d_8(u,A.cT(w,B.bv,A.bG(!0,new A.O(K.O2,A.w(A.a([new A.dn(B.bj,w,w,t,w),B.V,s,B.bI,A.a0(u?x.b7G():x.bff(v),1)],y.p),B.E,B.h,B.k),w),w,B.a0,!0),!0,w),new C.bOV(x),y.K)},
b7G(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bOI(o),j=$.cWY(),i=y.p
j=A.x(n,A.w(A.a([A.h(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.L,B.a4,n),B.ac,A.br(n,n,n,A.h(E.cKU(m),n,n,n,n,D.c2q,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.ab,n)],i),B.u,B.h,B.k),B.r,n,n,j,n,n,n,D.asK,n,n,n)
m=A.a5(999)
x=A.b_(B.be,0.5)
m=A.a([j,B.ac,A.x(n,A.G(A.a([D.c9X,B.ag,A.a0(A.cx(n,B.ad,!1,n,!0,B.x,n,A.cB(),o.e,n,n,n,n,n,2,D.aG4,B.a2,!0,n,!0,n,!1,n,B.aE,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ap,n,n,n,n,n,n,n,n,n,n,n,B.lo,!0,B.az,n,B.hz,n,n,n,n),1)],i),B.u,B.h,B.k,0,n),B.r,n,n,new A.S(B.t,n,x,m,n,n,B.z),n,44,n,B.cd,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bCs[w]
x=B.e.gI(v)==="1"?16:10
u=A.a([],i)
for(t=A.d3(v,0,j),s=J.al(t.a),r=t.b,t=new A.be(s,r,A.u(t).i("be<1>"));t.q();){q=t.c
q=q>=0?new A.T(r+q,s.gD(s)):A.ah(A.bF())
p=A.a([],i)
if(q.a>0)p.push(B.ag)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bL(n,x,n,n),A.G(u,B.u,B.h,B.k,0,n)],i))}m=A.a0(A.db(m,n,B.a0,n,!1,!1),1)
j=o.f
return A.w(A.a([m,B.V,new C.wf("Mostrar o QR para pagar",l?o.galj():n,!1,j,n)],i),B.E,B.h,B.k)},
bff(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.c3(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.j.aM(h,1e6)
w=""+B.j.aM(x,60)+":"+B.f.aP(B.j.k(B.j.aC(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.T("Pago \xe0s "+C.d1p(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bRD
break
case"cancelled":h=D.bRu
break
default:h=D.bT_
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bOO()
q=j.c
q.toString
q=A.ml(q,!1).a_(0,$.bd(),y.D).b
p=q==null?i:q.x
q=$.cWY()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.h(B.f.B(p),i,i,i,i,B.ju,B.a4,i))
n.push(new A.O(B.nN,A.h(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.L,B.a4,i),i))
n.push(B.V)
if(g)n.push(D.bYA)
else{m=A.a5(16)
l=A.b_(B.be,0.5)
k=f?1:0.15
n.push(A.x(i,A.fo(A.axv(B.t,A.jV("/pagar/"+d.b),B.yl,B.ym,B.a0,"QR para pagar "+E.cKU(j.d),186),k),B.r,i,i,new A.S(B.t,i,l,m,i,i,B.z),i,i,i,B.d_,i,i,i))}n.push(B.V)
n.push(A.h(E.cKU(j.d),i,i,i,i,B.h_,i,i))
n.push(B.aK)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.h(m,i,i,i,i,B.L,B.a4,i))
if(f)B.e.n(n,A.a([B.ac,D.cqT],o))
q=A.x(i,A.w(n,B.u,B.h,B.k),B.r,i,i,q,i,i,i,B.d_,i,i,i)
n=A.br(i,i,i,h.$2("Estado",new C.wr(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.ab,i)
h=A.a([A.a0(A.db(A.a([q,B.aD,n,h.$2("Expira em",A.h(f?w:"\u2014",i,i,i,i,B.bJ,i,i))],o),i,B.a0,i,!1,!1),1),B.V],o)
if(f)h.push(new C.wf("Cancelar cobran\xe7a",j.gb_i(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wf("Nova cobran\xe7a",j.gb9D(),!1,!1,i),B.ac,new C.wf("Fechar",new C.bON(j),!0,!1,i)],o))
else h.push(new C.wf("Mostrar outro QR",j.galj(),!1,j.f,i))
return A.w(h,B.E,B.h,B.k)}}
C.Fn.prototype={
R(){return new C.agl()}}
C.agl.prototype={
ag(){this.av()
this.J3()},
J3(){var x=0,w=A.n(y.H),v=this,u
var $async$J3=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.cmT(v))
x=2
return A.d(C.cPN(v.a.c),$async$J3)
case 2:u=e
if(v.c!=null)v.p(new C.cmU(v,u))
return A.l(null,w)}})
return A.m($async$J3,w)},
aTx(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.ou("",d.c,"pay_request",d.d/100,x,x,new C.cmR(this),!1,new C.cmS(d),B.Wa,x,w,C.dNo(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.UX(this.aTx(t),u)
x=s?"Pagar":C.dFt(t.a)
if(s)s=D.aJ9
else{s=t.a
w=y.p
v=A.a([A.c9(A.v3(s==="paid"?B.fJ:B.qu,3,u,120),u,u),B.V,A.h(C.dFs(s),u,u,u,u,B.jr,B.a4,u),B.bo],w)
if(s==="error")B.e.n(v,A.a([new C.wf("Tentar outra vez",this.gb_j(),!1,!1,u),B.ac,new C.wf("Fechar",new C.cmV(d),!0,!1,u)],w))
else v.push(new C.wf("OK",new C.cmW(d),!1,!1,u))
s=v}return new C.aPV(x,s,u)}}
C.aPV.prototype={
t(d){var x=null,w=A.aP(d,x,y.w).w,v=A.a0(A.d5(B.bD,x,B.a2,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cz7(d),x,x,x,x,x,x,!1,B.b2),1),u=y.p,t=A.a([A.c9(A.x(x,x,B.r,x,x,new A.S(F.M6,x,x,A.a5(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aD,A.G(A.a([A.a0(A.h(this.c,x,x,x,x,B.b4,x,x),1),A.kx(B.hm,!1,new C.cz8(d),"Fechar")],u),B.u,B.h,B.k,0,x),B.a_],u)
B.e.n(t,this.d)
return A.hX(!1,B.aS,!0,x,A.w(A.a([v,A.x(x,A.w(t,B.E,B.h,B.I),B.r,x,x,F.KT,x,x,x,new A.a_(20,10,20,20+w.r.d),x,x,1/0)],u),B.u,B.k5,B.k),B.r,x,0,x,x,x,x,x,B.fU)}}
var z=a.updateTypes(["E<~>()","~()","H(M,m2<G4>)","~(c)","c(c)"])
C.cMJ.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:135}
C.cxn.prototype={
$0(){var x=this.a
return x.f=x.a4E(0,this.b)},
$S:0}
C.cxo.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a4E(0,this.b),this.c)},
$S:0}
C.cxv.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.bZi
x=y.p
w=A.a([A.G(A.a([A.kx(B.mc,!1,new C.cxu(d),"Voltar")],x),B.u,B.h,B.k,0,null)],x)
v=u.a==="ok"
if(v)B.e.n(w,A.a([B.V,D.cit,B.bI],x))
else w.push(B.a_)
x=this.a
if(!v)B.e.n(w,x.beS(u))
else B.e.n(w,x.b_k(u))
return A.db(w,null,B.O4,null,!1,!1)},
$S:z+2}
C.cxu.prototype={
$0(){return A.ao(this.a,!1).jg()},
$S:0}
C.cxt.prototype={
$0(){var x=this.a
return x.p(new C.cxs(x))},
$S:0}
C.cxs.prototype={
$0(){var x=this.a
return x.d=x.Li()},
$S:0}
C.cxr.prototype={
$0(){var x=this.a.c
x.toString
return A.ac(x).ad("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cxp.prototype={
$0(){return this.a.RT(this.b,this.c)},
$S:0}
C.cxq.prototype={
$0(){var x=this.a.c
x.toString
return A.ac(x).ad("/cobrar",null,y.X)},
$S:0}
C.bMG.prototype={
$0(){},
$S:0}
C.bOM.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.j.aM(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dg(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bOF.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bOG.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bOH.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bOT.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.fV(new A.aa(Date.now(),0,!1)))x.a5n("expired")
else x.p(new C.bOS())},
$S:57}
C.bOS.prototype={
$0(){},
$S:0}
C.bOU.prototype={
$1(d){return this.aFh(d)},
aFh(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.alM(A.R(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.i(t,"state"),"paid"))s.a5n("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:491}
C.bOL.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bOR.prototype={
$1(d){var x=null
return new A.eV(D.caa,D.cdm,A.a([new A.an(A.cU(B.n0,x,x,new C.bOP(d),x,x),x),new A.an(A.bA(D.cbi,new C.bOQ(this.a,d),x),x)],y.p),x)},
$S:19}
C.bOP.prototype={
$0(){return A.ao(this.a,!1).bv()},
$S:0}
C.bOQ.prototype={
$0(){A.ao(this.b,!1).bv()
var x=this.a.c
x.toString
A.ac(x).ad("/partner-payments/setup",null,y.X)},
$S:0}
C.bOD.prototype={
$1(d){var x=null
return new A.eV(D.cd2,D.ccw,A.a([new A.an(A.cU(D.cdl,x,x,new C.bOB(d),x,x),x),new A.an(A.bA(D.cbe,new C.bOC(d),x),x)],y.p),x)},
$S:19}
C.bOB.prototype={
$0(){return A.ao(this.a,!1).ao(!1)},
$S:0}
C.bOC.prototype={
$0(){return A.ao(this.a,!1).ao(!0)},
$S:0}
C.bOE.prototype={
$0(){return this.a.r=null},
$S:0}
C.bOK.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kO(0,B.kh)},
$S:0}
C.bOV.prototype={
$2(d,e){if(!d)this.a.ali()},
$S:277}
C.bOI.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a5(16),t=A.a5(16)
return A.a0(A.br(x,!0,x,A.hX(!1,B.aS,!0,x,A.fw(!1,t,!0,A.aD(A.c9(w?D.aES:A.h(d,x,x,x,x,B.n_,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bOJ(this.a,d),x,x,x,x,x,x,x),B.r,B.t,0,x,x,new A.fK(u,D.KC),x,x,B.db),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.ab,x),1)},
$S:134}
C.bOJ.prototype={
$0(){return this.a.beN(this.b)},
$S:0}
C.bOO.prototype={
$2(d,e){var x=null
return A.x(x,A.G(A.a([A.a0(A.h(d,x,x,x,x,B.bX,x,x),1),e],y.p),B.u,B.h,B.k,0,x),B.r,x,x,D.KP,x,x,x,B.cn,x,x,x)},
$S:1401}
C.bON.prototype={
$0(){var x=this.a.c
x.toString
return A.ao(x,!1).jg()},
$S:0}
C.cmT.prototype={
$0(){return this.a.d=null},
$S:0}
C.cmU.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cmR.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aFy(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aFy(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.alM(A.R(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a6(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.ajU)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b0U(A.p(t)))
v=A.cPO(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:147}
C.cmS.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.oZ
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.alM(A.R(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.T(r.o(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1402}
C.cmV.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cmW.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cz7.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cz8.prototype={
$0(){return A.i2(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dNo","dFr",4)
var u
w(u=C.acB.prototype,"galj","RU",0)
v(u,"gbaK","a5n",3)
w(u,"gb_i","Dv",0)
w(u,"gb9D","ap4",1)
w(u,"gb_h","ali",1)
w(C.agl.prototype,"gb_j","J3",0)})();(function inheritance(){var x=a.inheritMany
x(A.N,[C.awr,C.a6z,C.azh,C.G4])
x(A.bD,[C.cMJ,C.bOT,C.bOU,C.bOR,C.bOD,C.bOI,C.cmR])
x(A.H,[C.ak0,C.Hc,C.wr,C.wf,C.aPV])
x(A.J,[C.G5,C.Dp,C.Fn])
x(A.a2,[C.aPd,C.acB,C.agl])
x(A.bY,[C.cxn,C.cxo,C.cxu,C.cxt,C.cxs,C.cxr,C.cxp,C.cxq,C.bMG,C.bOM,C.bOF,C.bOG,C.bOH,C.bOS,C.bOL,C.bOP,C.bOQ,C.bOB,C.bOC,C.bOE,C.bOK,C.bOJ,C.bON,C.cmT,C.cmU,C.cmS,C.cmV,C.cmW,C.cz7,C.cz8])
x(A.cM,[C.cxv,C.bOV,C.bOO])})()
A.bI(b.typeUniverse,JSON.parse('{"ak0":{"H":[],"e":[],"f":[]},"Hc":{"H":[],"e":[],"f":[]},"G5":{"J":[],"e":[],"f":[]},"aPd":{"a2":["G5"]},"wr":{"H":[],"e":[],"f":[]},"wf":{"H":[],"e":[],"f":[]},"Dp":{"J":[],"e":[],"f":[]},"acB":{"a2":["Dp"]},"Fn":{"J":[],"e":[],"f":[]},"agl":{"a2":["Fn"]},"aPV":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cJ"),E:x("r<azh>"),s:x("r<c>"),p:x("r<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dM"),K:x("N"),y:x("a6z"),m:x("ov"),k:x("+(c,bq)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,awr?)"),A:x("G4"),N:x("c"),v:x("aW<G4>"),q:x("dl"),x:x("B"),z:x("@"),g:x("t<@>?"),X:x("N?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.KC=new A.bb(B.be,0.5,B.ah,-1)
D.afS=new A.dE(D.KC,B.a6,B.a6,B.a6)
D.KP=new A.S(null,null,D.afS,null,null,null,B.z)
D.ajU=new A.Du("invalid_state")
D.asK=new A.a_(14,18,14,18)
D.aCM=new A.b3(57483,"HeroiconsSolid",null,!1)
D.aES=new A.b0(D.aCM,22,B.y,null,null,null)
D.aG4=new A.dL(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aN,null,null,B.aN,B.aN,!0,null,null,null,null)
D.bYX=new A.kZ(40,40,20,B.t,0,null)
D.bYQ=new A.kZ(null,32,12,B.t,1,null)
D.aAq=new A.bw(1,B.ak,D.bYQ,null)
D.bx3=x([D.bYX,B.af,D.aAq],y.p)
D.bUY=new A.li(B.bK,B.h,B.k,B.u,null,B.cc,null,0,D.bx3,null)
D.bYR=new A.kZ(null,120,22,B.t,1,null)
D.bYW=new A.kZ(null,56,22,B.t,2,null)
D.bYZ=new A.kZ(null,52,26,B.t,2,null)
D.aJ9=x([D.bUY,B.bI,D.bYR,B.V,D.bYW,B.a_,D.bYZ],y.p)
D.bxT=x(["1","2","3"],y.s)
D.bwC=x(["4","5","6"],y.s)
D.bur=x(["7","8","9"],y.s)
D.b7p=x(["00","0","del"],y.s)
D.bCs=x([D.bxT,D.bwC,D.bur,D.b7p],A.C("r<t<c>>"))
D.a2p=new C.a6z("error",null,"",0,null)
D.bRu=new A.T("Cancelado",!1)
D.bRD=new A.T("Expirou",!1)
D.bT_=new A.T("\xc0 espera\u2026",!1)
D.bTu=new A.bS(I.kU,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bTU=new A.bS(B.fM,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bU8=new A.bS(B.oe,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bUb=new A.bS(B.El,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bzB=x([],y.E)
D.Hp=new C.G4("error",null,null,null,D.bzB,"entry",null)
D.av4=new A.pk(B.fJ,150,3,null,null)
D.ajy=new A.eC(B.H,null,null,D.av4,null)
D.bYA=new A.bL(null,214,D.ajy,null)
D.bZi=new A.yr(!1,3,null)
D.c2q=new A.P(!0,B.y,null,null,null,null,44,B.F,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c6C=new A.P(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c9J=new A.D("Leste o QR agora",null,B.L,null,null,null,null,null,null,null)
D.c9X=new A.D("O qu\xea",null,B.L,null,null,null,null,null,null,null)
D.caa=new A.D("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.cag=new A.D("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.kj,null,null,null,null,null,null,null)
D.cbe=new A.D("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.cbi=new A.D("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.cc2=new A.D("Ver perfil",null,B.t9,null,null,null,null,null,null,null)
D.ccw=new A.D("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cd2=new A.D("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cdl=new A.D("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cdm=new A.D("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cdJ=new A.D("Cobrar",null,B.lq,null,null,null,null,null,null,null)
D.cit=new A.D("Quem \xe9",null,B.h_,null,null,null,null,null,null,null)
D.cqR=new C.wr("Verificado",!0,null)
D.ado=new C.wr("Por registar",!1,null)
D.cqS=new C.wr("Sem bilhete pago",!1,null)
D.cqT=new C.wr("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dYr","cWY",()=>{var w=A.a5(16)
return A.drq(A.b_(B.be,0.5),w,null,B.t,null,null,B.z)})})()};
(a=>{a["AGr4flLVaCoPpnWWzawURuwwDI0="]=a.current})($__dart_deferred_initializers__);