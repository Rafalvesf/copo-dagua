((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,H,I,C={
cII(d,e){return C.dKo(d,e)},
dKo(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cII=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("create_pay_request",A.R(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cII)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.d_(A.p(J.i(s,"expires_at")))
p=p==null?null:p.dH()
if(p==null)p=new A.aa(Date.now(),0,!1).ea(6e8)
v=new A.Ze(null,new C.aw7(r,q,p))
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
return A.m($async$cII,w)},
cHS(d){return C.dJI(d)},
dJI(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cHS=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.Q().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aF("cancel_pay_request",A.R(["p_id",d],y.N,s),s),$async$cHS)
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
return A.m($async$cHS,w)},
dMh(d,e){var x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.M1(0,"pay-request-"+d,B.yo).NV(new C.cKP(e),B.GR,new H.Fx(I.y9,"id",d),"public","pay_requests").PL(0)},
cNJ(d){return C.dNu(d)},
dNu(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cNJ=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("pay_request_info",A.R(["p_code",d],y.N,q),q),$async$cNJ)
case 7:s=f
if(!y.f.b(s)){v=D.a23
x=1
break}r=A.p(J.i(s,"result"))
q=A.x(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.p(p==null?"":p)
o=A.aF(J.i(s,"amount_cents"))
o=o==null?null:B.k.G(o)
if(o==null)o=0
n=A.x(J.i(s,"description"))
v=new C.a6v(r,q,p,o,n)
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
return A.m($async$cNJ,w)},
alA(d){return C.dKM(d)},
dKM(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$alA=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f_("event-pay",d),$async$alA)
case 7:s=f
r=s.a
o=y.N
n=y.z
o=y.f.b(r)?J.h3(r,o,n):A.R(["error","unknown_error"],o,n)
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
o=y.f.b(p)?J.h3(p,o,n):A.R(["error","unknown_error"],o,n)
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
return A.m($async$alA,w)},
aw7:function aw7(d,e,f){this.a=d
this.b=e
this.c=f},
cKP:function cKP(d){this.a=d},
a6v:function a6v(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cSk(d){return C.dOa(d)},
dOa(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cSk=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aF("scan_qr",A.R(["p_token",b0],y.N,o),o),$async$cSk)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.H8
x=1
break}o=A.p(J.i(s,"result"))
n=A.x(J.i(s,"scan_id"))
m=A.x(J.i(s,"name"))
l=A.x(J.i(s,"avatar_url"))
r=A.a([],y.E)
k=y.g
j=k.a(J.i(s,"items"))
j=J.an(j==null?B.ai:j)
while(j.q()){q=j.gE(j)
if(p.b(q)){i=q
h=J.a6(i)
g=h.h(i,"ticket")
f=A.p(h.h(i,"kind"))
e=A.p(h.h(i,"wedding_id"))
d=A.x(h.h(i,"booking_id"))
a0=h.h(i,"event")
a0=A.p(a0==null?"Evento":a0)
a1=h.h(i,"date")
a1=A.d_(A.p(a1==null?"":a1))
a2=A.x(h.h(i,"booking_number"))
a3=A.aF(h.h(i,"people"))
a3=a3==null?null:B.k.G(a3)
a4=J.o(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.x(J.i(g,"status")):null
if(a5){a5=A.aF(J.i(g,"quantity"))
a5=a5==null?null:B.k.G(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.d_(A.p(a7==null?"":a7))
a7=a7==null?null:a7.dH()
J.o(h.h(i,"can_charge"),!0)
J.bn(r,new C.ayY(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.x(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dB(p)
p=p===!0?"entry":"profile"}k=A.x(J.i(s,"profile_id"))
v=new C.G1(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cR){v=D.H8
x=1
break}else{v=D.H8
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cSk,w)},
aWb(d,e){return C.dO9(d,e)},
dO9(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aWb=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.Q().b
p===$&&A.b()
x=10
return A.d(p.aF("scan_booking_arrival",A.R(["p_scan",d,"p_booking",e.c],r,q),q),$async$aWb)
case 10:o=g
x=8
break
case 9:p=$.Q().b
p===$&&A.b()
x=11
return A.d(p.aF("scan_check_in",A.R(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aWb)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.Zc(null,"error")
x=1
break}r=A.p(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.d_(A.p(q==null?"":q))
q=q==null?null:q.dH()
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
return A.m($async$aWb,w)},
ayY:function ayY(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
G1:function G1(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d_9(d){return B.f.aO(B.j.k(A.i0(d)),2,"0")+":"+B.f.aO(B.j.k(A.hN(d)),2,"0")},
d96(d){return new C.G2(d,null)},
dpc(){return new C.Df(null)},
dvQ(d){return new C.Fj(d,null)},
dCV(d){var x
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
default:x=A.aVV(d)
break}return x},
dCX(d){var x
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
dCW(d){var x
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
ajQ:function ajQ(d,e){this.c=d
this.a=e},
H9:function H9(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
G2:function G2(d,e){this.c=d
this.a=e},
aOW:function aOW(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cw_:function cw_(d,e){this.a=d
this.b=e},
cw0:function cw0(d,e,f){this.a=d
this.b=e
this.c=f},
cw7:function cw7(d){this.a=d},
cw6:function cw6(d){this.a=d},
cw5:function cw5(d){this.a=d},
cw4:function cw4(d){this.a=d},
cw3:function cw3(d,e){this.a=d
this.b=e},
cw1:function cw1(d,e,f){this.a=d
this.b=e
this.c=f},
cw2:function cw2(d){this.a=d},
wq:function wq(d,e,f){this.c=d
this.d=e
this.a=f},
wf:function wf(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bMV:function bMV(){},
Df:function Df(d){this.a=d},
acr:function acr(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bP_:function bP_(d,e){this.a=d
this.b=e},
bOT:function bOT(d){this.a=d},
bOU:function bOU(d){this.a=d},
bOV:function bOV(d,e){this.a=d
this.b=e},
bP6:function bP6(d,e){this.a=d
this.b=e},
bP5:function bP5(){},
bP7:function bP7(d,e){this.a=d
this.b=e},
bOZ:function bOZ(d,e){this.a=d
this.b=e},
bP4:function bP4(d){this.a=d},
bP2:function bP2(d){this.a=d},
bP3:function bP3(d,e){this.a=d
this.b=e},
bOR:function bOR(){},
bOP:function bOP(d){this.a=d},
bOQ:function bOQ(d){this.a=d},
bOS:function bOS(d){this.a=d},
bOY:function bOY(d){this.a=d},
bP8:function bP8(d){this.a=d},
bOW:function bOW(d){this.a=d},
bOX:function bOX(d,e){this.a=d
this.b=e},
bP1:function bP1(){},
bP0:function bP0(d){this.a=d},
Fj:function Fj(d,e){this.c=d
this.a=e},
age:function age(){this.c=this.a=this.d=null},
clB:function clB(d){this.a=d},
clC:function clC(d,e){this.a=d
this.b=e},
clz:function clz(d){this.a=d},
clA:function clA(d){this.a=d},
clD:function clD(d){this.a=d},
clE:function clE(d){this.a=d},
aPD:function aPD(d,e,f){this.c=d
this.d=e
this.a=f},
cxJ:function cxJ(d){this.a=d},
cxK:function cxK(d){this.a=d}},D,K,L,F,M,G
J=c[1]
A=c[0]
B=c[2]
E=c[86]
H=c[125]
I=c[241]
C=a.updateHolder(c[14],C)
D=c[282]
K=c[233]
L=c[243]
F=c[283]
M=c[56]
G=c[284]
C.aw7.prototype={}
C.a6v.prototype={}
C.ayY.prototype={}
C.G1.prototype={
gau(d){return this.c}}
C.ajQ.prototype={
t(d){var x=null
return A.B(x,this.c,B.r,x,x,$.cUK(),x,x,x,B.cM,x,x,x)}}
C.H9.prototype={
t(d){var x=null,w=A.a([A.a5(A.h(this.c,x,x,x,x,B.ce,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.h(v,x,x,x,x,B.bK,x,x))
v=this.e
if(v!=null)w.push(v)
return A.B(x,A.N(w,B.u,B.h,B.l,0,x),B.r,x,x,D.Ku,x,x,x,B.ei,x,x,x)}}
C.G2.prototype={
P(){return new C.aOW(A.F(y.N,y.R))}}
C.aOW.prototype={
KP(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$KP=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cSk(u.a.c),$async$KP)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ae(t).Gl("/u/"+A.p(s),null,y.X)
v=new A.aR($.aV,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$KP,w)},
a48(d,e){var x=e.c
return x==null?"e"+e.b:x},
Rq(d,e){return this.aV0(d,e)},
aV0(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Rq=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cw_(u,e))
t=d.b
t.toString
x=3
return A.d(C.aWb(t,e),$async$Rq)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cw0(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$Rq,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.KP()
return A.cO(null,B.bA,A.bF(!0,A.b8y(new C.cw7(x),w,y.A),null,B.Y,!0),!0,null)},
bdI(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bT4
break
case"own_code":x=D.bTj
break
case"not_found":x=D.bSz
break
default:x=D.bTm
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
q=A.a([B.l1,A.b4(r,o?B.V:B.fW,p,p,96),B.a_,A.h(v,p,p,p,p,B.hT,B.a3,p),B.M,A.h(u,p,p,p,p,D.c5v,B.a3,p)],x)
if(o)B.e.n(q,A.a([B.dZ,new A.al(A.bC(B.t4,new C.cw5(this),p),p)],x))
return q},
bcW(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.N(A.a([new A.cg(r,44,d.d,!1,!0,s),B.al,A.a5(A.w(A.a([A.h(r,s,s,s,s,B.jm,s,s),D.c8z],x),B.G,B.h,B.l),1),B.ac,D.cpv],x),B.u,B.h,B.l,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.U,new A.dd(B.bi,s,s,A.aG(new A.al(A.ht(D.caQ,new C.cw3(this,d),A.fZ(s,s,B.t,s,s,s,s,s,s,B.z,s,s,B.bZ,s,B.ab,B.bm,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ajQ(A.w(w,B.E,B.h,B.l),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bO,D.c95],x))
else for(t=0;t<v.length;v.length===u||(0,A.I)(v),++t)B.e.n(w,this.b6x(0,d,v[t]))
return w},
b6x(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a48(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
r=A.a([A.h(f.d,n,n,n,n,B.jm,n,n)],x)
q=f.e
if(q!=null)r.push(new A.S(F.uO,A.h(B.cP[A.ey(q)-1]+", "+A.aw(q)+" "+B.bd[A.aq(q)-1],n,n,n,n,B.L,n,n),n))
r.push(B.af)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.H9("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.H9("Pessoas",A.p(p),n,n))
q.push(new C.H9("Chegada",n,v?new C.wq("Registada \xe0s "+C.d_9(w),!0,n):D.acX,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wq(q===1?"Pago \xb7 1 pessoa":"Pago \xb7 "+q+" pessoas",!0,n)}else q=D.cpx
p=v?new C.wq("Registada \xe0s "+C.d_9(w),!0,n):D.acX
B.e.n(r,A.a([new C.H9("Bilhete",n,q,n),new C.H9("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.S(B.kB,A.h(t,n,n,n,n,B.ki,n,n),n))
i=A.a([B.bO,i,B.ap,new C.ajQ(A.w(r,B.E,B.h,B.l),n)],x)
if(s||k)i.push(B.U)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cw1(o,e,f):n
if(r===m)r=B.yO
else r=A.h(k?"Registar chegada":"Registar entrada",n,n,n,n,B.l9,n,n)
t.push(A.a5(A.aG(new A.al(A.bC(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.ag)
x.push(A.a5(A.aG(new A.al(A.ht(D.ccu,new C.cw2(o),A.fZ(n,n,B.t,n,n,n,n,n,n,B.z,n,n,n,n,B.ab,B.bm,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.N(t,B.u,B.h,B.l,0,n))
return i}}
C.wq.prototype={
t(d){var x=null,w=this.d,v=w?B.cL:B.dG,u=A.X(999)
return A.B(x,A.h(this.c,x,x,x,x,A.aH(x,x,w?B.cU:B.cn,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.r,x,x,new A.P(v,x,x,u,x,x,B.y),x,x,x,B.dJ,x,x,x)}}
C.wf.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.l_:A.h(x.c,w,w,w,w,B.eI,w,w)
if(x.e)v=new A.al(A.ht(u,x.d,A.fZ(w,w,B.t,w,w,w,w,w,w,B.z,w,w,w,w,B.ab,B.bm,w,w,w,w)),w)
else{v=v?new C.bMV():x.d
v=new A.al(A.bC(u,v,A.cd(B.a4,B.z.c3(0.35),B.t,B.t,w,w,B.ab,w,w,w)),w)}return A.aG(v,52,1/0)}}
C.Df.prototype={
P(){return new C.acr(new A.aI(B.aq,$.ab()))}}
C.acr.prototype={
m(){this.UK()
var x=this.e
x.a_$=$.ab()
x.X$=0
this.a7()},
UK(){var x,w=this,v=w.y
if(v!=null){x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.y3(v)}w.y=null
v=w.z
if(v!=null)v.aI(0)
v=w.Q
if(v!=null)v.aI(0)},
bdD(d){this.p(new C.bP_(this,d))},
Rr(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$Rr=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bOT(u))
t=B.f.C(u.e.a.a)
s=u.d
x=3
return A.d(C.cII(s,t.length===0?null:t),$async$Rr)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bOU(u))
q=r.b
if(q==null){s=r.a
v=u.biW(s==null?"error":s)
x=1
break}u.p(new C.bOV(u,q))
u.bms(q)
case 1:return A.l(v,w)}})
return A.m($async$Rr,w)},
bms(d){var x=this
x.UK()
x.y=C.dMh(d.a,x.gb9D())
x.z=A.ro(B.hu,new C.bP6(x,d))
x.Q=A.ro(B.uL,new C.bP7(x,d))},
a4Q(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bOZ(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aI(0)
x=w.Q
if(x!=null)x.aI(0)}},
biW(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.h2(!0,new C.bP4(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.O(y.q).f.a3(A.c6(w,w,w,w,w,B.x,w,A.h(x,w,w,w,w,w,w,w),w,B.S,w,w,w,w,w,w,w,w,w,w))},
Da(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Da=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.h2(!0,new C.bOR(),t,y.x),$async$Da)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cHS(s.a),$async$Da)
case 6:if(u.c==null){x=1
break}case 4:u.UK()
u.p(new C.bOS(u))
case 1:return A.l(v,w)}})
return A.m($async$Da,w)},
aos(){this.UK()
this.p(new C.bOY(this))},
akH(){var x,w=this
if(w.r!=null)if(w.w==="open")w.Da()
else w.aos()
else{x=w.c
x.toString
A.ap(x,!1).ji()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.pY(B.lO,x.gaZn(),"Voltar"),s=A.h(u?"Cobrar":"QR para pagar",w,w,w,w,B.hT,w,w)
return A.cXU(u,A.cO(w,B.bA,A.bF(!0,new A.S(D.atq,A.w(A.a([new A.dd(B.bi,w,w,t,w),B.U,s,B.bO,A.a5(u?x.b6G():x.be5(v),1)],y.p),B.E,B.h,B.l),w),w,B.Y,!0),!0,w),new C.bP8(x),y.K)},
b6G(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bOW(o),j=$.cUK(),i=y.p
j=A.B(n,A.w(A.a([A.h(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.L,B.a3,n),B.af,A.bh(n,n,n,A.h(E.cJ2(m),n,n,n,n,D.c1g,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a5,n)],i),B.u,B.h,B.l),B.r,n,n,j,n,n,n,D.ash,n,n,n)
m=A.X(999)
x=A.bE(B.fe,0.5)
m=A.a([j,B.af,A.B(n,A.N(A.a([D.c8M,B.ag,A.a5(A.cr(n,B.a9,!1,n,!0,B.x,n,A.ct(),o.e,n,n,n,n,n,2,D.aFj,B.a0,!0,n,!0,n,!1,n,B.aD,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.am,n,n,n,n,n,n,n,n,n,n,n,B.mx,!0,B.ay,n,B.fP,n,n,n,n),1)],i),B.u,B.h,B.l,0,n),B.r,n,n,new A.P(B.t,n,x,m,n,n,B.y),n,44,n,B.bZ,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bBW[w]
x=B.e.gJ(v)==="1"?16:10
u=A.a([],i)
for(t=A.eo(v,0,j),s=J.an(t.a),r=t.b,t=new A.bW(s,r,A.u(t).i("bW<1>"));t.q();){q=t.c
q=q>=0?new A.W(r+q,s.gE(s)):A.am(A.c0())
p=A.a([],i)
if(q.a>0)p.push(B.ag)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bT(n,x,n,n),A.N(u,B.u,B.h,B.l,0,n)],i))}m=A.a5(A.d3(m,n,B.Y,n,n,!1,!1),1)
j=o.f
return A.w(A.a([m,B.U,new C.wf("Mostrar o QR para pagar",l?o.gakI():n,!1,j,n)],i),B.E,B.h,B.l)},
be5(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.cc(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.j.aL(h,1e6)
w=""+B.j.aL(x,60)+":"+B.f.aO(B.j.k(B.j.aD(x,60)),2,"0")
v=B.f.C(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.W("Pago \xe0s "+C.d_9(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bQS
break
case"cancelled":h=D.bQK
break
default:h=D.bS5
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bP1()
q=j.c
q.toString
q=A.n6(q,!1).a0(0,$.bb(),y.D).b
p=q==null?i:q.x
q=$.cUK()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.C(p).length!==0)n.push(A.h(B.f.C(p),i,i,i,i,B.jm,B.a3,i))
n.push(new A.S(F.uO,A.h(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.L,B.a3,i),i))
n.push(B.U)
if(g)n.push(D.bXw)
else{m=A.X(16)
l=A.bE(B.fe,0.5)
k=f?1:0.15
n.push(A.B(i,A.fz(A.axc(B.t,A.kn("/pagar/"+d.b),B.ye,B.yf,B.Y,"QR para pagar "+E.cJ2(j.d),186),k),B.r,i,i,new A.P(B.t,i,l,m,i,i,B.y),i,i,i,B.cM,i,i,i))}n.push(B.U)
n.push(A.h(E.cJ2(j.d),i,i,i,i,B.hT,i,i))
n.push(B.aS)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.h(m,i,i,i,i,B.L,B.a3,i))
if(f)B.e.n(n,A.a([B.af,D.cpu],o))
q=A.B(i,A.w(n,B.u,B.h,B.l),B.r,i,i,q,i,i,i,B.cM,i,i,i)
n=A.bh(i,i,i,h.$2("Estado",new C.wq(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a5,i)
h=A.a([A.a5(A.d3(A.a([q,B.aB,n,h.$2("Expira em",A.h(f?w:"\u2014",i,i,i,i,B.bK,i,i))],o),i,B.Y,i,i,!1,!1),1),B.U],o)
if(f)h.push(new C.wf("Cancelar cobran\xe7a",j.gaZo(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wf("Nova cobran\xe7a",j.gb8x(),!1,!1,i),B.af,new C.wf("Fechar",new C.bP0(j),!0,!1,i)],o))
else h.push(new C.wf("Mostrar outro QR",j.gakI(),!1,j.f,i))
return A.w(h,B.E,B.h,B.l)}}
C.Fj.prototype={
P(){return new C.age()}}
C.age.prototype={
ac(){this.ap()
this.ID()},
ID(){var x=0,w=A.n(y.H),v=this,u
var $async$ID=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.clB(v))
x=2
return A.d(C.cNJ(v.a.c),$async$ID)
case 2:u=e
if(v.c!=null)v.p(new C.clC(v,u))
return A.l(null,w)}})
return A.m($async$ID,w)},
aSz(d){var x=null,w=d.e,v=w==null?x:B.f.C(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.nT("",d.c,"pay_request",d.d/100,x,x,new C.clz(this),!1,new C.clA(d),B.VU,x,w,C.dKP(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new M.UD(this.aSz(t),u)
x=s?"Pagar":C.dCX(t.a)
if(s)s=D.aIu
else{s=t.a
w=y.p
v=A.a([A.bY(A.Ju(s==="paid"?B.h1:B.q8,3,u,120),u,u),B.U,A.h(C.dCW(s),u,u,u,u,B.jj,B.a3,u),B.br],w)
if(s==="error")B.e.n(v,A.a([new C.wf("Tentar outra vez",this.gaZp(),!1,!1,u),B.af,new C.wf("Fechar",new C.clD(d),!0,!1,u)],w))
else v.push(new C.wf("OK",new C.clE(d),!1,!1,u))
s=v}return new C.aPD(x,s,u)}}
C.aPD.prototype={
t(d){var x=null,w=A.aT(d,x,y.w).w,v=A.a5(A.d5(B.bu,x,B.a0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cxJ(d),x,x,x,x,x,x,!1,B.b_),1),u=y.p,t=A.a([A.bY(A.B(x,x,B.r,x,x,new A.P(G.LH,x,x,A.X(3),x,x,B.y),x,5,x,x,x,x,40),x,x),B.aB,A.N(A.a([A.a5(A.h(this.c,x,x,x,x,B.b4,x,x),1),A.pY(B.id,new C.cxK(d),"Fechar")],u),B.u,B.h,B.l,0,x),B.a_],u)
B.e.n(t,this.d)
return A.hj(!1,B.aN,!0,x,A.w(A.a([v,A.B(x,A.w(t,B.E,B.h,B.I),B.r,x,x,G.Kv,x,x,x,new A.a3(20,10,20,20+w.r.d),x,x,1/0)],u),B.u,B.k3,B.l),B.r,x,0,x,x,x,x,x,B.fJ)}}
var z=a.updateTypes(["D<~>()","~()","H(M,m6<G1>)","~(c)","c(c)"])
C.cKP.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:147}
C.cw_.prototype={
$0(){var x=this.a
return x.f=x.a48(0,this.b)},
$S:0}
C.cw0.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a48(0,this.b),this.c)},
$S:0}
C.cw7.prototype={
$2(d,e){var x,w,v,u=null,t=e.b
if(t==null)return D.bYf
x=y.p
w=A.a([A.N(A.a([A.pY(B.lO,new C.cw6(d),"Voltar")],x),B.u,B.h,B.l,0,u)],x)
v=t.a==="ok"
if(v)B.e.n(w,A.a([B.U,D.ch8,B.bO],x))
else w.push(B.a_)
x=this.a
if(!v)B.e.n(w,x.bdI(t))
else B.e.n(w,x.bcW(t))
return A.d3(w,u,B.CZ,u,u,!1,!1)},
$S:z+2}
C.cw6.prototype={
$0(){return A.ap(this.a,!1).ji()},
$S:0}
C.cw5.prototype={
$0(){var x=this.a
return x.p(new C.cw4(x))},
$S:0}
C.cw4.prototype={
$0(){var x=this.a
return x.d=x.KP()},
$S:0}
C.cw3.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cw1.prototype={
$0(){return this.a.Rq(this.b,this.c)},
$S:0}
C.cw2.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/cobrar",null,y.X)},
$S:0}
C.bMV.prototype={
$0(){},
$S:0}
C.bP_.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.j.aL(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dm(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bOT.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bOU.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bOV.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bP6.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.h0(new A.aa(Date.now(),0,!1)))x.a4Q("expired")
else x.p(new C.bP5())},
$S:57}
C.bP5.prototype={
$0(){},
$S:0}
C.bP7.prototype={
$1(d){return this.aEB(d)},
aEB(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.alA(A.R(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.i(t,"state"),"paid"))s.a4Q("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:492}
C.bOZ.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bP4.prototype={
$1(d){var x=null
return new A.eU(D.c9_,D.cc7,A.a([new A.al(A.cP(B.mz,x,x,new C.bP2(d),x,x),x),new A.al(A.bC(D.ca7,new C.bP3(this.a,d),x),x)],y.p),x)},
$S:18}
C.bP2.prototype={
$0(){return A.ap(this.a,!1).by()},
$S:0}
C.bP3.prototype={
$0(){A.ap(this.b,!1).by()
var x=this.a.c
x.toString
A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
C.bOR.prototype={
$1(d){var x=null
return new A.eU(D.cbP,D.cbj,A.a([new A.al(A.cP(D.cc6,x,x,new C.bOP(d),x,x),x),new A.al(A.bC(D.ca3,new C.bOQ(d),x),x)],y.p),x)},
$S:18}
C.bOP.prototype={
$0(){return A.ap(this.a,!1).aq(!1)},
$S:0}
C.bOQ.prototype={
$0(){return A.ap(this.a,!1).aq(!0)},
$S:0}
C.bOS.prototype={
$0(){return this.a.r=null},
$S:0}
C.bOY.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kP(0,B.ke)},
$S:0}
C.bP8.prototype={
$2(d,e){if(!d)this.a.akH()},
$S:263}
C.bOW.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.X(16),t=A.X(16)
return A.a5(A.bh(x,!0,x,A.hj(!1,B.aN,!0,x,A.f0(!1,t,!0,A.aG(A.bY(w?D.aDP:A.h(d,x,x,x,x,B.p_,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bOX(this.a,d),x,x,x,x,x,x,x),B.r,B.t,0,x,x,new A.fP(u,D.Kh),x,x,B.cX),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a5,x),1)},
$S:276}
C.bOX.prototype={
$0(){return this.a.bdD(this.b)},
$S:0}
C.bP1.prototype={
$2(d,e){var x=null
return A.B(x,A.N(A.a([A.a5(A.h(d,x,x,x,x,B.ce,x,x),1),e],y.p),B.u,B.h,B.l,0,x),B.r,x,x,D.Ku,x,x,x,B.co,x,x,x)},
$S:1373}
C.bP0.prototype={
$0(){var x=this.a.c
x.toString
return A.ap(x,!1).ji()},
$S:0}
C.clB.prototype={
$0(){return this.a.d=null},
$S:0}
C.clC.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.clz.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aET(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aET(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.alA(A.R(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a6(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.ajz)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b0s(A.p(t)))
v=A.cNK(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:140}
C.clA.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.oC
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.alA(A.R(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.W(r.o(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1374}
C.clD.prototype={
$0(){return A.iL(this.a,!0)},
$S:0}
C.clE.prototype={
$0(){return A.iL(this.a,!0)},
$S:0}
C.cxJ.prototype={
$0(){return A.iL(this.a,!0)},
$S:0}
C.cxK.prototype={
$0(){return A.iL(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dKP","dCV",4)
var u
w(u=C.acr.prototype,"gakI","Rr",0)
v(u,"gb9D","a4Q",3)
w(u,"gaZo","Da",0)
w(u,"gb8x","aos",1)
w(u,"gaZn","akH",1)
w(C.age.prototype,"gaZp","ID",0)})();(function inheritance(){var x=a.inheritMany
x(A.L,[C.aw7,C.a6v,C.ayY,C.G1])
x(A.bv,[C.cKP,C.bP6,C.bP7,C.bP4,C.bOR,C.bOW,C.clz])
x(A.H,[C.ajQ,C.H9,C.wq,C.wf,C.aPD])
x(A.G,[C.G2,C.Df,C.Fj])
x(A.Z,[C.aOW,C.acr,C.age])
x(A.bN,[C.cw_,C.cw0,C.cw6,C.cw5,C.cw4,C.cw3,C.cw1,C.cw2,C.bMV,C.bP_,C.bOT,C.bOU,C.bOV,C.bP5,C.bOZ,C.bP2,C.bP3,C.bOP,C.bOQ,C.bOS,C.bOY,C.bOX,C.bP0,C.clB,C.clC,C.clA,C.clD,C.clE,C.cxJ,C.cxK])
x(A.cL,[C.cw7,C.bP8,C.bP1])})()
A.bq(b.typeUniverse,JSON.parse('{"ajQ":{"H":[],"e":[],"f":[]},"H9":{"H":[],"e":[],"f":[]},"G2":{"G":[],"e":[],"f":[]},"aOW":{"Z":["G2"]},"wq":{"H":[],"e":[],"f":[]},"wf":{"H":[],"e":[],"f":[]},"Df":{"G":[],"e":[],"f":[]},"acr":{"Z":["Df"]},"Fj":{"G":[],"e":[],"f":[]},"age":{"Z":["Fj"]},"aPD":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.A
return{D:x("cH"),E:x("r<ayY>"),s:x("r<c>"),p:x("r<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dD"),K:x("L"),y:x("a6v"),m:x("ow"),k:x("+(c,bj)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,aw7?)"),A:x("G1"),N:x("c"),v:x("aR<G1>"),q:x("dk"),x:x("C"),z:x("@"),g:x("t<@>?"),X:x("L?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Kh=new A.b8(B.fe,0.5,B.ah,-1)
D.af6=new A.dQ(D.Kh,B.ae,B.ae,B.ae)
D.Ku=new A.P(null,null,D.af6,null,null,null,B.y)
D.ajz=new A.Dl("invalid_state")
D.ash=new A.a3(14,18,14,18)
D.atq=new A.a3(20,8,20,20)
D.aCt=new A.aZ(61109,"MaterialIcons",null,!0)
D.aDP=new A.ba(D.aCt,22,B.z,null,null,null)
D.aFj=new A.dI(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aT,null,null,B.aT,B.aT,!0,null,null,null,null)
D.bXU=new A.k9(40,40,20,B.t,0,null)
D.bXL=new A.k9(null,32,12,B.t,1,null)
D.azU=new A.bI(1,B.au,D.bXL,null)
D.bww=x([D.bXU,B.al,D.azU],y.p)
D.bU6=new A.na(B.bQ,B.h,B.l,B.u,null,B.ca,null,0,D.bww,null)
D.bXO=new A.k9(null,120,22,B.t,1,null)
D.bXT=new A.k9(null,56,22,B.t,2,null)
D.bXW=new A.k9(null,52,26,B.t,2,null)
D.aIu=x([D.bU6,B.bO,D.bXO,B.U,D.bXT,B.a_,D.bXW],y.p)
D.bxl=x(["1","2","3"],y.s)
D.bw4=x(["4","5","6"],y.s)
D.btV=x(["7","8","9"],y.s)
D.b6K=x(["00","0","del"],y.s)
D.bBW=x([D.bxl,D.bw4,D.btV,D.b6K],A.A("r<t<c>>"))
D.a23=new C.a6v("error",null,"",0,null)
D.bQK=new A.W("Cancelado",!1)
D.bQS=new A.W("Expirou",!1)
D.bS5=new A.W("\xc0 espera\u2026",!1)
D.bSz=new A.bK(K.kJ,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bT4=new A.bK(B.fy,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bTj=new A.bK(B.kH,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bTm=new A.bK(B.E9,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.byZ=x([],y.E)
D.H8=new C.G1("error",null,null,null,D.byZ,"entry",null)
D.auC=new A.pj(B.h1,150,3,null,null)
D.ajc=new A.eY(B.J,null,null,D.auC,null)
D.bXw=new A.bT(null,214,D.ajc,null)
D.bYf=new A.vX(!1,3,!1,null)
D.c1g=new A.O(!0,B.z,null,null,null,null,44,B.F,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c5v=new A.O(!0,B.z,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c8z=new A.E("Leste o QR agora",null,B.L,null,null,null,null,null,null,null)
D.c8M=new A.E("O qu\xea",null,B.L,null,null,null,null,null,null,null)
D.c9_=new A.E("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.c95=new A.E("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.kh,null,null,null,null,null,null,null)
D.ca3=new A.E("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.ca7=new A.E("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.caQ=new A.E("Ver perfil",null,L.rW,null,null,null,null,null,null,null)
D.cbj=new A.E("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cbP=new A.E("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cc6=new A.E("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cc7=new A.E("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.ccu=new A.E("Cobrar",null,B.l9,null,null,null,null,null,null,null)
D.ch8=new A.E("Quem \xe9",null,B.hT,null,null,null,null,null,null,null)
D.cpu=new C.wq("Uso \xfanico \xb7 s\xf3 uma pessoa pode pagar",!0,null)
D.cpv=new C.wq("Verificado",!0,null)
D.acX=new C.wq("Por registar",!1,null)
D.cpx=new C.wq("Sem bilhete pago",!1,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dVL","cUK",()=>{var w=A.X(16)
return A.doW(A.bE(B.fe,0.5),w,null,B.t,null,null,B.y)})})()};
(a=>{a["jNqlkVpNgQ/wPzZd7Be2z2veXN0="]=a.current})($__dart_deferred_initializers__);