((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,H,I,C={
cIB(d,e){return C.dKj(d,e)},
dKj(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cIB=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("create_pay_request",A.R(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cIB)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.cV(A.p(J.i(s,"expires_at")))
p=p==null?null:p.dH()
if(p==null)p=new A.aa(Date.now(),0,!1).e8(6e8)
v=new A.Zb(null,new C.aw0(r,q,p))
x=1
break}r=r.b(s)?A.p(J.i(s,"result")):"error"
v=new A.Zb(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.Zb("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cIB,w)},
cHL(d){return C.dJD(d)},
dJD(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cHL=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.P().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aF("cancel_pay_request",A.R(["p_id",d],y.N,s),s),$async$cHL)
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
return A.m($async$cHL,w)},
dMc(d,e){var x=$.P().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.LY(0,"pay-request-"+d,B.yl).NR(new C.cKI(e),B.GN,new H.Fv(I.y8,"id",d),"public","pay_requests").PH(0)},
cNz(d){return C.dNo(d)},
dNo(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cNz=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("pay_request_info",A.R(["p_code",d],y.N,q),q),$async$cNz)
case 7:s=f
if(!y.f.b(s)){v=D.a23
x=1
break}r=A.p(J.i(s,"result"))
q=A.w(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.p(p==null?"":p)
o=A.aF(J.i(s,"amount_cents"))
o=o==null?null:B.k.G(o)
if(o==null)o=0
n=A.w(J.i(s,"description"))
v=new C.a6u(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a23
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cNz,w)},
alu(d){return C.dKH(d)},
dKH(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$alu=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.P().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f2("event-pay",d),$async$alu)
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
return A.m($async$alu,w)},
aw0:function aw0(d,e,f){this.a=d
this.b=e
this.c=f},
cKI:function cKI(d){this.a=d},
a6u:function a6u(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cSa(d){return C.dO4(d)},
dO4(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cSa=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aF("scan_qr",A.R(["p_token",b0],y.N,o),o),$async$cSa)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.H6
x=1
break}o=A.p(J.i(s,"result"))
n=A.w(J.i(s,"scan_id"))
m=A.w(J.i(s,"name"))
l=A.w(J.i(s,"avatar_url"))
r=A.a([],y.E)
k=y.g
j=k.a(J.i(s,"items"))
j=J.ao(j==null?B.ah:j)
while(j.q()){q=j.gE(j)
if(p.b(q)){i=q
h=J.a6(i)
g=h.h(i,"ticket")
f=A.p(h.h(i,"kind"))
e=A.p(h.h(i,"wedding_id"))
d=A.w(h.h(i,"booking_id"))
a0=h.h(i,"event")
a0=A.p(a0==null?"Evento":a0)
a1=h.h(i,"date")
a1=A.cV(A.p(a1==null?"":a1))
a2=A.w(h.h(i,"booking_number"))
a3=A.aF(h.h(i,"people"))
a3=a3==null?null:B.k.G(a3)
a4=J.o(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.w(J.i(g,"status")):null
if(a5){a5=A.aF(J.i(g,"quantity"))
a5=a5==null?null:B.k.G(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cV(A.p(a7==null?"":a7))
a7=a7==null?null:a7.dH()
J.o(h.h(i,"can_charge"),!0)
J.bo(r,new C.ayQ(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.w(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dL(p)
p=p===!0?"entry":"profile"}k=A.w(J.i(s,"profile_id"))
v=new C.FZ(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cQ){v=D.H6
x=1
break}else{v=D.H6
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cSa,w)},
aW7(d,e){return C.dO3(d,e)},
dO3(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aW7=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.P().b
p===$&&A.b()
x=10
return A.d(p.aF("scan_booking_arrival",A.R(["p_scan",d,"p_booking",e.c],r,q),q),$async$aW7)
case 10:o=g
x=8
break
case 9:p=$.P().b
p===$&&A.b()
x=11
return A.d(p.aF("scan_check_in",A.R(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aW7)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.Z9(null,"error")
x=1
break}r=A.p(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cV(A.p(q==null?"":q))
q=q==null?null:q.dH()
v=new A.Z9(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.Z9(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aW7,w)},
ayQ:function ayQ(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
FZ:function FZ(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d_2(d){return B.f.aO(B.j.k(A.hZ(d)),2,"0")+":"+B.f.aO(B.j.k(A.hN(d)),2,"0")},
d9_(d){return new C.G_(d,null)},
dp7(){return new C.De(null)},
dvL(d){return new C.Fh(d,null)},
dCP(d){var x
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
default:x=A.aVR(d)
break}return x},
dCR(d){var x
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
dCQ(d){var x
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
ajL:function ajL(d,e){this.c=d
this.a=e},
H6:function H6(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
G_:function G_(d,e){this.c=d
this.a=e},
aOR:function aOR(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cvX:function cvX(d,e){this.a=d
this.b=e},
cvY:function cvY(d,e,f){this.a=d
this.b=e
this.c=f},
cw4:function cw4(d){this.a=d},
cw3:function cw3(d){this.a=d},
cw2:function cw2(d){this.a=d},
cw1:function cw1(d){this.a=d},
cw0:function cw0(d,e){this.a=d
this.b=e},
cvZ:function cvZ(d,e,f){this.a=d
this.b=e
this.c=f},
cw_:function cw_(d){this.a=d},
wp:function wp(d,e,f){this.c=d
this.d=e
this.a=f},
wf:function wf(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bMP:function bMP(){},
De:function De(d){this.a=d},
acp:function acp(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bOU:function bOU(d,e){this.a=d
this.b=e},
bON:function bON(d){this.a=d},
bOO:function bOO(d){this.a=d},
bOP:function bOP(d,e){this.a=d
this.b=e},
bP0:function bP0(d,e){this.a=d
this.b=e},
bP_:function bP_(){},
bP1:function bP1(d,e){this.a=d
this.b=e},
bOT:function bOT(d,e){this.a=d
this.b=e},
bOZ:function bOZ(d){this.a=d},
bOX:function bOX(d){this.a=d},
bOY:function bOY(d,e){this.a=d
this.b=e},
bOL:function bOL(){},
bOJ:function bOJ(d){this.a=d},
bOK:function bOK(d){this.a=d},
bOM:function bOM(d){this.a=d},
bOS:function bOS(d){this.a=d},
bP2:function bP2(d){this.a=d},
bOQ:function bOQ(d){this.a=d},
bOR:function bOR(d,e){this.a=d
this.b=e},
bOW:function bOW(){},
bOV:function bOV(d){this.a=d},
Fh:function Fh(d,e){this.c=d
this.a=e},
aga:function aga(){this.c=this.a=this.d=null},
clw:function clw(d){this.a=d},
clx:function clx(d,e){this.a=d
this.b=e},
clu:function clu(d){this.a=d},
clv:function clv(d){this.a=d},
cly:function cly(d){this.a=d},
clz:function clz(d){this.a=d},
aPy:function aPy(d,e,f){this.c=d
this.d=e
this.a=f},
cxH:function cxH(d){this.a=d},
cxI:function cxI(d){this.a=d}},D,K,F,L,G
J=c[1]
A=c[0]
B=c[2]
E=c[86]
H=c[123]
I=c[231]
C=a.updateHolder(c[14],C)
D=c[272]
K=c[222]
F=c[273]
L=c[56]
G=c[274]
C.aw0.prototype={}
C.a6u.prototype={}
C.ayQ.prototype={}
C.FZ.prototype={
gau(d){return this.c}}
C.ajL.prototype={
t(d){var x=null
return A.A(x,this.c,B.r,x,x,$.cUC(),x,x,x,B.cN,x,x,x)}}
C.H6.prototype={
t(d){var x=null,w=A.a([A.a4(A.h(this.c,x,x,x,x,B.cf,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.h(v,x,x,x,x,B.bJ,x,x))
v=this.e
if(v!=null)w.push(v)
return A.A(x,A.N(w,B.u,B.h,B.l,0,x),B.r,x,x,D.Kv,x,x,x,B.eh,x,x,x)}}
C.G_.prototype={
P(){return new C.aOR(A.E(y.N,y.R))}}
C.aOR.prototype={
KL(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$KL=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cSa(u.a.c),$async$KL)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ae(t).Gj("/u/"+A.p(s),null,y.X)
v=new A.aR($.aV,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$KL,w)},
a45(d,e){var x=e.c
return x==null?"e"+e.b:x},
Rm(d,e){return this.aUP(d,e)},
aUP(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Rm=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cvX(u,e))
t=d.b
t.toString
x=3
return A.d(C.aW7(t,e),$async$Rm)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cvY(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$Rm,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.KL()
return A.cO(null,B.bA,A.bF(!0,A.b8u(new C.cw4(x),w,y.A),null,B.Y,!0),!0,null)},
bdy(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bSB
break
case"own_code":x=D.bSQ
break
case"not_found":x=D.bSb
break
default:x=D.bST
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
q=A.a([B.l1,A.b1(r,o?B.X:B.fX,p,p,96),B.a0,A.h(v,p,p,p,p,B.ho,B.a3,p),B.M,A.h(u,p,p,p,p,D.c4Z,B.a3,p)],x)
if(o)B.e.n(q,A.a([B.dX,new A.am(A.bD(B.t9,new C.cw2(this),p),p)],x))
return q},
bcL(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.N(A.a([new A.cg(r,44,d.d,!1,!0,s),B.aj,A.a4(A.x(A.a([A.h(r,s,s,s,s,B.jo,s,s),D.c81],x),B.G,B.h,B.l),1),B.a9,D.coR],x),B.u,B.h,B.l,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.S,new A.db(B.bj,s,s,A.aG(new A.am(A.ht(D.caj,new C.cw0(this,d),A.fY(s,s,B.t,s,s,s,s,s,s,B.x,s,s,B.c_,s,B.aa,B.bm,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ajL(A.x(w,B.E,B.h,B.l),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bO,D.c8y],x))
else for(t=0;t<v.length;v.length===u||(0,A.I)(v),++t)B.e.n(w,this.b6k(0,d,v[t]))
return w},
b6k(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a45(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
r=A.a([A.h(f.d,n,n,n,n,B.jo,n,n)],x)
q=f.e
if(q!=null)r.push(new A.S(F.uS,A.h(B.cG[A.er(q)-1]+", "+A.aw(q)+" "+B.bc[A.aq(q)-1],n,n,n,n,B.L,n,n),n))
r.push(B.ac)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.H6("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.H6("Pessoas",A.p(p),n,n))
q.push(new C.H6("Chegada",n,v?new C.wp("Registada \xe0s "+C.d_2(w),!0,n):D.acV,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wp(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.coT
p=v?new C.wp("Registada \xe0s "+C.d_2(w),!0,n):D.acV
B.e.n(r,A.a([new C.H6("Bilhete",n,q,n),new C.H6("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.S(B.jO,A.h(t,n,n,n,n,B.ki,n,n),n))
i=A.a([B.bO,i,B.an,new C.ajL(A.x(r,B.E,B.h,B.l),n)],x)
if(s||k)i.push(B.S)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cvZ(o,e,f):n
if(r===m)r=B.yL
else r=A.h(k?"Registar chegada":"Registar entrada",n,n,n,n,B.l9,n,n)
t.push(A.a4(A.aG(new A.am(A.bD(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.af)
x.push(A.a4(A.aG(new A.am(A.ht(D.cbY,new C.cw_(o),A.fY(n,n,B.t,n,n,n,n,n,n,B.x,n,n,n,n,B.aa,B.bm,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.N(t,B.u,B.h,B.l,0,n))
return i}}
C.wp.prototype={
t(d){var x=null,w=this.d,v=w?B.cZ:B.e3,u=A.a3(999)
return A.A(x,A.h(this.c,x,x,x,x,A.aH(x,x,w?B.d8:B.cx,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.r,x,x,new A.Q(v,x,x,u,x,x,B.z),x,x,x,B.dI,x,x,x)}}
C.wf.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.mo:A.h(x.c,w,w,w,w,B.eI,w,w)
if(x.e)v=new A.am(A.ht(u,x.d,A.fY(w,w,B.t,w,w,w,w,w,w,B.x,w,w,w,w,B.aa,B.bm,w,w,w,w)),w)
else{v=v?new C.bMP():x.d
v=new A.am(A.bD(u,v,A.cd(B.x,B.x.c3(0.35),B.t,B.t,w,w,B.aa,w,w,w)),w)}return A.aG(v,52,1/0)}}
C.De.prototype={
P(){return new C.acp(new A.aI(B.ao,$.ab()))}}
C.acp.prototype={
m(){this.UJ()
var x=this.e
x.a_$=$.ab()
x.X$=0
this.a7()},
UJ(){var x,w=this,v=w.y
if(v!=null){x=$.P().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.y3(v)}w.y=null
v=w.z
if(v!=null)v.aJ(0)
v=w.Q
if(v!=null)v.aJ(0)},
bdt(d){this.p(new C.bOU(this,d))},
Rn(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$Rn=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bON(u))
t=B.f.C(u.e.a.a)
s=u.d
x=3
return A.d(C.cIB(s,t.length===0?null:t),$async$Rn)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bOO(u))
q=r.b
if(q==null){s=r.a
v=u.biO(s==null?"error":s)
x=1
break}u.p(new C.bOP(u,q))
u.bmi(q)
case 1:return A.l(v,w)}})
return A.m($async$Rn,w)},
bmi(d){var x=this
x.UJ()
x.y=C.dMc(d.a,x.gb9q())
x.z=A.rm(B.hy,new C.bP0(x,d))
x.Q=A.rm(B.uP,new C.bP1(x,d))},
a4N(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bOT(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aJ(0)
x=w.Q
if(x!=null)x.aJ(0)}},
biO(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hf(!0,new C.bOZ(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.O(y.q).f.a4(A.c7(w,w,w,w,w,B.y,w,A.h(x,w,w,w,w,w,w,w),w,B.U,w,w,w,w,w,w,w,w,w,w))},
D8(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$D8=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.hf(!0,new C.bOL(),t,y.x),$async$D8)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cHL(s.a),$async$D8)
case 6:if(u.c==null){x=1
break}case 4:u.UJ()
u.p(new C.bOM(u))
case 1:return A.l(v,w)}})
return A.m($async$D8,w)},
aom(){this.UJ()
this.p(new C.bOS(this))},
akB(){var x,w=this
if(w.r!=null)if(w.w==="open")w.D8()
else w.aom()
else{x=w.c
x.toString
A.an(x,!1).iw()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.o5(B.lO,x.gaZb(),"Voltar"),s=A.h(u?"Cobrar":"QR para pagar",w,w,w,w,B.ho,w,w)
return A.cXM(u,A.cO(w,B.bA,A.bF(!0,new A.S(D.atq,A.x(A.a([new A.db(B.bj,w,w,t,w),B.S,s,B.bO,A.a4(u?x.b6t():x.bdW(v),1)],y.p),B.E,B.h,B.l),w),w,B.Y,!0),!0,w),new C.bP2(x),y.K)},
b6t(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bOQ(o),j=$.cUC(),i=y.p
j=A.A(n,A.x(A.a([A.h(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.L,B.a3,n),B.ac,A.bj(n,n,n,A.h(E.cIW(m),n,n,n,n,D.c0N,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a4,n)],i),B.u,B.h,B.l),B.r,n,n,j,n,n,n,D.ash,n,n,n)
m=A.a3(999)
x=A.aW(B.bb,0.5)
m=A.a([j,B.ac,A.A(n,A.N(A.a([D.c8e,B.af,A.a4(A.cs(n,B.a7,!1,n,!0,B.y,n,A.cv(),o.e,n,n,n,n,n,2,D.aFk,B.a_,!0,n,!0,n,!1,n,B.aC,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ak,n,n,n,n,n,n,n,n,n,n,n,B.mv,!0,B.ax,n,B.fQ,n,n,n,n),1)],i),B.u,B.h,B.l,0,n),B.r,n,n,new A.Q(B.t,n,x,m,n,n,B.z),n,44,n,B.c_,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bBH[w]
x=B.e.gJ(v)==="1"?16:10
u=A.a([],i)
for(t=A.en(v,0,j),s=J.ao(t.a),r=t.b,t=new A.bV(s,r,A.u(t).i("bV<1>"));t.q();){q=t.c
q=q>=0?new A.Y(r+q,s.gE(s)):A.al(A.c0())
p=A.a([],i)
if(q.a>0)p.push(B.af)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bO(n,x,n,n),A.N(u,B.u,B.h,B.l,0,n)],i))}m=A.a4(A.cZ(m,n,B.Y,n,n,!1,!1),1)
j=o.f
return A.x(A.a([m,B.S,new C.wf("Mostrar o QR para pagar",l?o.gakC():n,!1,j,n)],i),B.E,B.h,B.l)},
bdW(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.cd(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.j.aL(h,1e6)
w=""+B.j.aL(x,60)+":"+B.f.aO(B.j.k(B.j.aD(x,60)),2,"0")
v=B.f.C(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.Y("Pago \xe0s "+C.d_2(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bQF
break
case"cancelled":h=D.bQx
break
default:h=D.bRL
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bOW()
q=j.c
q.toString
q=A.n7(q,!1).a0(0,$.bc(),y.D).b
p=q==null?i:q.x
q=$.cUC()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.C(p).length!==0)n.push(A.h(B.f.C(p),i,i,i,i,B.jo,B.a3,i))
n.push(new A.S(F.uS,A.h(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.L,B.a3,i),i))
n.push(B.S)
if(g)n.push(D.bX4)
else{m=A.a3(16)
l=A.aW(B.bb,0.5)
k=f?1:0.15
n.push(A.A(i,A.fz(A.bqG(B.t,A.kK("/pagar/"+d.b),B.GP,B.GQ,B.Y,"QR para pagar "+E.cIW(j.d),186),k),B.r,i,i,new A.Q(B.t,i,l,m,i,i,B.z),i,i,i,B.cN,i,i,i))}n.push(B.S)
n.push(A.h(E.cIW(j.d),i,i,i,i,B.ho,i,i))
n.push(B.aP)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.h(m,i,i,i,i,B.L,B.a3,i))
if(f)B.e.n(n,A.a([B.ac,D.coU],o))
q=A.A(i,A.x(n,B.u,B.h,B.l),B.r,i,i,q,i,i,i,B.cN,i,i,i)
n=A.bj(i,i,i,h.$2("Estado",new C.wp(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a4,i)
h=A.a([A.a4(A.cZ(A.a([q,B.aA,n,h.$2("Expira em",A.h(f?w:"\u2014",i,i,i,i,B.bJ,i,i))],o),i,B.Y,i,i,!1,!1),1),B.S],o)
if(f)h.push(new C.wf("Cancelar cobran\xe7a",j.gaZc(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wf("Nova cobran\xe7a",j.gb8k(),!1,!1,i),B.ac,new C.wf("Fechar",new C.bOV(j),!0,!1,i)],o))
else h.push(new C.wf("Mostrar outro QR",j.gakC(),!1,j.f,i))
return A.x(h,B.E,B.h,B.l)}}
C.Fh.prototype={
P(){return new C.aga()}}
C.aga.prototype={
ae(){this.aq()
this.IB()},
IB(){var x=0,w=A.n(y.H),v=this,u
var $async$IB=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.clw(v))
x=2
return A.d(C.cNz(v.a.c),$async$IB)
case 2:u=e
if(v.c!=null)v.p(new C.clx(v,u))
return A.l(null,w)}})
return A.m($async$IB,w)},
aSn(d){var x=null,w=d.e,v=w==null?x:B.f.C(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.nV("",d.c,"pay_request",d.d/100,x,x,new C.clu(this),!1,new C.clv(d),B.VQ,x,w,C.dKK(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.UD(this.aSn(t),u)
x=s?"Pagar":C.dCR(t.a)
if(s)s=D.aIj
else{s=t.a
w=y.p
v=A.a([A.bZ(A.Js(s==="paid"?B.h1:B.qa,3,u,120),u,u),B.S,A.h(C.dCQ(s),u,u,u,u,B.jm,B.a3,u),B.br],w)
if(s==="error")B.e.n(v,A.a([new C.wf("Tentar outra vez",this.gaZd(),!1,!1,u),B.ac,new C.wf("Fechar",new C.cly(d),!0,!1,u)],w))
else v.push(new C.wf("OK",new C.clz(d),!1,!1,u))
s=v}return new C.aPy(x,s,u)}}
C.aPy.prototype={
t(d){var x=null,w=A.aT(d,x,y.w).w,v=A.a4(A.d4(B.bz,x,B.a_,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cxH(d),x,x,x,x,x,x,!1,B.aZ),1),u=y.p,t=A.a([A.bZ(A.A(x,x,B.r,x,x,new A.Q(G.LJ,x,x,A.a3(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aA,A.N(A.a([A.a4(A.h(this.c,x,x,x,x,B.b4,x,x),1),A.o5(B.ha,new C.cxI(d),"Fechar")],u),B.u,B.h,B.l,0,x),B.a0],u)
B.e.n(t,this.d)
return A.hj(!1,B.aJ,!0,x,A.x(A.a([v,A.A(x,A.x(t,B.E,B.h,B.I),B.r,x,x,G.Kx,x,x,x,new A.a2(20,10,20,20+w.r.d),x,x,1/0)],u),B.u,B.k2,B.l),B.r,x,0,x,x,x,x,x,B.fl)}}
var z=a.updateTypes(["D<~>()","~()","H(L,m4<FZ>)","~(c)","c(c)"])
C.cKI.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:130}
C.cvX.prototype={
$0(){var x=this.a
return x.f=x.a45(0,this.b)},
$S:0}
C.cvY.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a45(0,this.b),this.c)},
$S:0}
C.cw4.prototype={
$2(d,e){var x,w,v,u=null,t=e.b
if(t==null)return D.bXO
x=y.p
w=A.a([A.N(A.a([A.o5(B.lO,new C.cw3(d),"Voltar")],x),B.u,B.h,B.l,0,u)],x)
v=t.a==="ok"
if(v)B.e.n(w,A.a([B.S,D.cgz,B.bO],x))
else w.push(B.a0)
x=this.a
if(!v)B.e.n(w,x.bdy(t))
else B.e.n(w,x.bcL(t))
return A.cZ(w,u,B.CS,u,u,!1,!1)},
$S:z+2}
C.cw3.prototype={
$0(){return A.an(this.a,!1).iw()},
$S:0}
C.cw2.prototype={
$0(){var x=this.a
return x.p(new C.cw1(x))},
$S:0}
C.cw1.prototype={
$0(){var x=this.a
return x.d=x.KL()},
$S:0}
C.cw0.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cvZ.prototype={
$0(){return this.a.Rm(this.b,this.c)},
$S:0}
C.cw_.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/cobrar",null,y.X)},
$S:0}
C.bMP.prototype={
$0(){},
$S:0}
C.bOU.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.j.aL(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dk(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bON.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bOO.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bOP.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bP0.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.h1(new A.aa(Date.now(),0,!1)))x.a4N("expired")
else x.p(new C.bP_())},
$S:62}
C.bP_.prototype={
$0(){},
$S:0}
C.bP1.prototype={
$1(d){return this.aEq(d)},
aEq(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.alu(A.R(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.i(t,"state"),"paid"))s.a4N("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:499}
C.bOT.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bOZ.prototype={
$1(d){var x=null
return new A.f0(D.c8s,D.cbB,A.a([new A.am(A.cR(B.mx,x,x,new C.bOX(d),x,x),x),new A.am(A.bD(D.c9A,new C.bOY(this.a,d),x),x)],y.p),x)},
$S:19}
C.bOX.prototype={
$0(){return A.an(this.a,!1).by()},
$S:0}
C.bOY.prototype={
$0(){A.an(this.b,!1).by()
var x=this.a.c
x.toString
A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
C.bOL.prototype={
$1(d){var x=null
return new A.f0(D.cbi,D.caN,A.a([new A.am(A.cR(D.cbA,x,x,new C.bOJ(d),x,x),x),new A.am(A.bD(D.c9w,new C.bOK(d),x),x)],y.p),x)},
$S:19}
C.bOJ.prototype={
$0(){return A.an(this.a,!1).ao(!1)},
$S:0}
C.bOK.prototype={
$0(){return A.an(this.a,!1).ao(!0)},
$S:0}
C.bOM.prototype={
$0(){return this.a.r=null},
$S:0}
C.bOS.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kO(0,B.kd)},
$S:0}
C.bP2.prototype={
$2(d,e){if(!d)this.a.akB()},
$S:226}
C.bOQ.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a3(16),t=A.a3(16)
return A.a4(A.bj(x,!0,x,A.hj(!1,B.aJ,!0,x,A.f_(!1,t,!0,A.aG(A.bZ(w?D.aE8:A.h(d,x,x,x,x,B.p2,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bOR(this.a,d),x,x,x,x,x,x,x),B.r,B.t,0,x,x,new A.fN(u,D.Ki),x,x,B.cW),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a4,x),1)},
$S:281}
C.bOR.prototype={
$0(){return this.a.bdt(this.b)},
$S:0}
C.bOW.prototype={
$2(d,e){var x=null
return A.A(x,A.N(A.a([A.a4(A.h(d,x,x,x,x,B.cf,x,x),1),e],y.p),B.u,B.h,B.l,0,x),B.r,x,x,D.Kv,x,x,x,B.cm,x,x,x)},
$S:1380}
C.bOV.prototype={
$0(){var x=this.a.c
x.toString
return A.an(x,!1).iw()},
$S:0}
C.clw.prototype={
$0(){return this.a.d=null},
$S:0}
C.clx.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.clu.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aEI(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aEI(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.alu(A.R(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a6(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.ajz)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b0p(A.p(t)))
v=A.cNA(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:155}
C.clv.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.oD
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.alu(A.R(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.Y(r.o(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1381}
C.cly.prototype={
$0(){return A.iK(this.a,!0)},
$S:0}
C.clz.prototype={
$0(){return A.iK(this.a,!0)},
$S:0}
C.cxH.prototype={
$0(){return A.iK(this.a,!0)},
$S:0}
C.cxI.prototype={
$0(){return A.iK(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dKK","dCP",4)
var u
w(u=C.acp.prototype,"gakC","Rn",0)
v(u,"gb9q","a4N",3)
w(u,"gaZc","D8",0)
w(u,"gb8k","aom",1)
w(u,"gaZb","akB",1)
w(C.aga.prototype,"gaZd","IB",0)})();(function inheritance(){var x=a.inheritMany
x(A.M,[C.aw0,C.a6u,C.ayQ,C.FZ])
x(A.bC,[C.cKI,C.bP0,C.bP1,C.bOZ,C.bOL,C.bOQ,C.clu])
x(A.H,[C.ajL,C.H6,C.wp,C.wf,C.aPy])
x(A.G,[C.G_,C.De,C.Fh])
x(A.a0,[C.aOR,C.acp,C.aga])
x(A.bX,[C.cvX,C.cvY,C.cw3,C.cw2,C.cw1,C.cw0,C.cvZ,C.cw_,C.bMP,C.bOU,C.bON,C.bOO,C.bOP,C.bP_,C.bOT,C.bOX,C.bOY,C.bOJ,C.bOK,C.bOM,C.bOS,C.bOR,C.bOV,C.clw,C.clx,C.clv,C.cly,C.clz,C.cxH,C.cxI])
x(A.cM,[C.cw4,C.bP2,C.bOW])})()
A.bE(b.typeUniverse,JSON.parse('{"ajL":{"H":[],"e":[],"f":[]},"H6":{"H":[],"e":[],"f":[]},"G_":{"G":[],"e":[],"f":[]},"aOR":{"a0":["G_"]},"wp":{"H":[],"e":[],"f":[]},"wf":{"H":[],"e":[],"f":[]},"De":{"G":[],"e":[],"f":[]},"acp":{"a0":["De"]},"Fh":{"G":[],"e":[],"f":[]},"aga":{"a0":["Fh"]},"aPy":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cL"),E:x("r<ayQ>"),s:x("r<c>"),p:x("r<e>"),P:x("a5<c,@>"),f:x("a5<@,@>"),w:x("dR"),K:x("M"),y:x("a6u"),m:x("ox"),k:x("+(c,bm)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,aw0?)"),A:x("FZ"),N:x("c"),v:x("aR<FZ>"),q:x("dq"),x:x("B"),z:x("@"),g:x("t<@>?"),X:x("M?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Ki=new A.b9(B.bb,0.5,B.ae,-1)
D.af5=new A.dM(D.Ki,B.ad,B.ad,B.ad)
D.Kv=new A.Q(null,null,D.af5,null,null,null,B.z)
D.ajz=new A.Dk("invalid_state")
D.ash=new A.a2(14,18,14,18)
D.atq=new A.a2(20,8,20,20)
D.aCj=new A.b2(57483,"HeroiconsSolid",null,!1)
D.aE8=new A.b8(D.aCj,22,B.x,null,null,null)
D.aFk=new A.dF(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aQ,null,null,B.aQ,B.aQ,!0,null,null,null,null)
D.bXs=new A.kB(40,40,20,B.t,0,null)
D.bXk=new A.kB(null,32,12,B.t,1,null)
D.azV=new A.bI(1,B.at,D.bXk,null)
D.bwl=x([D.bXs,B.aj,D.azV],y.p)
D.bTD=new A.nb(B.bQ,B.h,B.l,B.u,null,B.cc,null,0,D.bwl,null)
D.bXm=new A.kB(null,120,22,B.t,1,null)
D.bXr=new A.kB(null,56,22,B.t,2,null)
D.bXu=new A.kB(null,52,26,B.t,2,null)
D.aIj=x([D.bTD,B.bO,D.bXm,B.S,D.bXr,B.a0,D.bXu],y.p)
D.bx8=x(["1","2","3"],y.s)
D.bvS=x(["4","5","6"],y.s)
D.btJ=x(["7","8","9"],y.s)
D.b6z=x(["00","0","del"],y.s)
D.bBH=x([D.bx8,D.bvS,D.btJ,D.b6z],A.C("r<t<c>>"))
D.a23=new C.a6u("error",null,"",0,null)
D.bQx=new A.Y("Cancelado",!1)
D.bQF=new A.Y("Expirou",!1)
D.bRL=new A.Y("\xc0 espera\u2026",!1)
D.bSb=new A.bQ(K.kK,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bSB=new A.bQ(B.fh,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bSQ=new A.bQ(B.kJ,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bST=new A.bQ(B.E4,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.byK=x([],y.E)
D.H6=new C.FZ("error",null,null,null,D.byK,"entry",null)
D.auB=new A.om(B.h1,150,3,null,null)
D.ajc=new A.eQ(B.J,null,null,D.auB,null)
D.bX4=new A.bO(null,214,D.ajc,null)
D.bXO=new A.vX(!1,3,!1,null)
D.c0N=new A.O(!0,B.x,null,null,null,null,44,B.F,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c4Z=new A.O(!0,B.x,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c81=new A.F("Leste o QR agora",null,B.L,null,null,null,null,null,null,null)
D.c8e=new A.F("O qu\xea",null,B.L,null,null,null,null,null,null,null)
D.c8s=new A.F("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.c8y=new A.F("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.kg,null,null,null,null,null,null,null)
D.c9w=new A.F("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.c9A=new A.F("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.caj=new A.F("Ver perfil",null,B.t0,null,null,null,null,null,null,null)
D.caN=new A.F("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cbi=new A.F("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cbA=new A.F("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cbB=new A.F("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cbY=new A.F("Cobrar",null,B.l9,null,null,null,null,null,null,null)
D.cgz=new A.F("Quem \xe9",null,B.ho,null,null,null,null,null,null,null)
D.coR=new C.wp("Verificado",!0,null)
D.acV=new C.wp("Por registar",!1,null)
D.coT=new C.wp("Sem bilhete pago",!1,null)
D.coU=new C.wp("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dVG","cUC",()=>{var w=A.a3(16)
return A.doR(A.aW(B.bb,0.5),w,null,B.t,null,null,B.z)})})()};
(a=>{a["R0c9UQTg6ykoyenfnh1gqwQOE3g="]=a.current})($__dart_deferred_initializers__);