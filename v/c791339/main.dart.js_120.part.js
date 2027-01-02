((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cUJ(d,e){return C.dZx(d,e)},
dZx(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cUJ=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.R().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aH("create_pay_request",A.S(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cUJ)
case 7:s=g
r=y.f
if(r.b(s)&&J.p(J.i(s,"result"),"ok")){r=A.o(J.i(s,"id"))
q=A.o(J.i(s,"code"))
p=A.cU(A.o(J.i(s,"expires_at")))
p=p==null?null:p.cW()
if(p==null)p=new A.aa(Date.now(),0,!1).dj(6e8)
v=new A.a_U(null,new C.azH(r,q,p))
x=1
break}r=r.b(s)?A.o(J.i(s,"result")):"error"
v=new A.a_U(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.a_U("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cUJ,w)},
cTS(d){return C.dYO(d)},
dYO(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cTS=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.R().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aH("cancel_pay_request",A.S(["p_id",d],y.N,s),s),$async$cTS)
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
return A.m($async$cTS,w)},
e0F(d,e){var x=$.R().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.Nv(0,"pay-request-"+d,B.zm).Pr(new C.cX1(e),B.Ih,new G.GL(H.z9,"id",d),"public","pay_requests").Rg(0)},
d_i(d){return C.e1V(d)},
e1V(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$d_i=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.R().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aH("pay_request_info",A.S(["p_code",d],y.N,q),q),$async$d_i)
case 7:s=f
if(!y.f.b(s)){v=D.a3U
x=1
break}r=A.o(J.i(s,"result"))
q=A.y(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.o(p==null?"":p)
o=A.az(J.i(s,"amount_cents"))
o=o==null?null:B.k.G(o)
if(o==null)o=0
n=A.y(J.i(s,"description"))
v=new C.a8A(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a3U
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$d_i,w)},
aoJ(d){return C.dZY(d)},
dZY(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$aoJ=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.R().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.fd("event-pay",d),$async$aoJ)
case 7:s=f
r=s.a
o=y.N
n=y.z
o=y.f.b(r)?J.h9(r,o,n):A.S(["error","unknown_error"],o,n)
v=o
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.a9(l)
if(o instanceof A.oM){q=o
p=q.b
o=y.N
n=y.z
o=y.f.b(p)?J.h9(p,o,n):A.S(["error","unknown_error"],o,n)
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
return A.m($async$aoJ,w)},
azH:function azH(d,e,f){this.a=d
this.b=e
this.c=f},
cX1:function cX1(d){this.a=d},
a8A:function a8A(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
d4g(d){return C.e2I(d)},
e2I(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$d4g=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.R().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aH("scan_qr",A.S(["p_token",b0],y.N,o),o),$async$d4g)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.IC
x=1
break}o=A.o(J.i(s,"result"))
n=A.y(J.i(s,"scan_id"))
m=A.y(J.i(s,"name"))
l=A.y(J.i(s,"avatar_url"))
r=A.a([],y.E)
k=y.g
j=k.a(J.i(s,"items"))
j=J.ag(j==null?B.ai:j)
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
a1=A.cU(A.o(a1==null?"":a1))
a2=A.y(h.h(i,"booking_number"))
a3=A.az(h.h(i,"people"))
a3=a3==null?null:B.k.G(a3)
a4=J.p(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.y(J.i(g,"status")):null
if(a5){a5=A.az(J.i(g,"quantity"))
a5=a5==null?null:B.k.G(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cU(A.o(a7==null?"":a7))
a7=a7==null?null:a7.cW()
J.p(h.h(i,"can_charge"),!0)
J.ba(r,new C.aCx(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.y(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dO(p)
p=p===!0?"entry":"profile"}k=A.y(J.i(s,"profile_id"))
v=new C.Hb(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cL){v=D.IC
x=1
break}else{v=D.IC
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$d4g,w)},
b_A(d,e){return C.e2H(d,e)},
e2H(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$b_A=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.R().b
p===$&&A.b()
x=10
return A.d(p.aH("scan_booking_arrival",A.S(["p_scan",d,"p_booking",e.c],r,q),q),$async$b_A)
case 10:o=g
x=8
break
case 9:p=$.R().b
p===$&&A.b()
x=11
return A.d(p.aH("scan_check_in",A.S(["p_scan",d,"p_wedding",e.b],r,q),q),$async$b_A)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.a_S(null,"error")
x=1
break}r=A.o(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cU(A.o(q==null?"":q))
q=q==null?null:q.cW()
v=new A.a_S(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.a_S(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$b_A,w)},
aCx:function aCx(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Hb:function Hb(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dcB(d){return B.f.aQ(B.l.k(A.fT(d)),2,"0")+":"+B.f.aQ(B.l.k(A.fO(d)),2,"0")},
dmO(d){return new C.Hc(d,null)},
dDG(){return new C.Es(null)},
dKu(d){return new C.Gz(d,null)},
dRG(d){var x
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
default:x=A.b_e(d)
break}return x},
dRI(d){var x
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
dRH(d){var x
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
amM:function amM(d,e){this.c=d
this.a=e},
Im:function Im(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Hc:function Hc(d,e){this.c=d
this.a=e},
aSW:function aSW(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cGE:function cGE(d,e){this.a=d
this.b=e},
cGF:function cGF(d,e,f){this.a=d
this.b=e
this.c=f},
cGM:function cGM(d){this.a=d},
cGL:function cGL(d){this.a=d},
cGK:function cGK(d){this.a=d},
cGJ:function cGJ(d){this.a=d},
cGI:function cGI(d,e){this.a=d
this.b=e},
cGG:function cGG(d,e,f){this.a=d
this.b=e
this.c=f},
cGH:function cGH(d){this.a=d},
xo:function xo(d,e,f){this.c=d
this.d=e
this.a=f},
x9:function x9(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bS0:function bS0(){},
Es:function Es(d){this.a=d},
aeO:function aeO(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bU7:function bU7(d,e){this.a=d
this.b=e},
bU0:function bU0(d){this.a=d},
bU1:function bU1(d){this.a=d},
bU2:function bU2(d,e){this.a=d
this.b=e},
bUe:function bUe(d,e){this.a=d
this.b=e},
bUd:function bUd(){},
bUf:function bUf(d,e){this.a=d
this.b=e},
bU6:function bU6(d,e){this.a=d
this.b=e},
bUc:function bUc(d){this.a=d},
bUa:function bUa(d){this.a=d},
bUb:function bUb(d,e){this.a=d
this.b=e},
bTZ:function bTZ(){},
bTX:function bTX(d){this.a=d},
bTY:function bTY(d){this.a=d},
bU_:function bU_(d){this.a=d},
bU5:function bU5(d){this.a=d},
bUg:function bUg(d){this.a=d},
bU3:function bU3(d){this.a=d},
bU4:function bU4(d,e){this.a=d
this.b=e},
bU9:function bU9(){},
bU8:function bU8(d){this.a=d},
Gz:function Gz(d,e){this.c=d
this.a=e},
aiW:function aiW(){this.c=this.a=this.d=null},
cv4:function cv4(d){this.a=d},
cv5:function cv5(d,e){this.a=d
this.b=e},
cv2:function cv2(d){this.a=d},
cv3:function cv3(d){this.a=d},
cv6:function cv6(d){this.a=d},
cv7:function cv7(d){this.a=d},
aTE:function aTE(d,e,f){this.c=d
this.d=e
this.a=f},
cIr:function cIr(d){this.a=d},
cIs:function cIs(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[87]
G=c[124]
H=c[240]
C=a.updateHolder(c[14],C)
D=c[293]
I=c[229]
K=c[294]
L=c[59]
F=c[295]
C.azH.prototype={}
C.a8A.prototype={}
C.aCx.prototype={}
C.Hb.prototype={
gav(d){return this.c}}
C.amM.prototype={
t(d){var x=null
return A.w(x,this.c,B.n,x,x,$.d6Y(),x,x,x,B.cx,x,x,x)}}
C.Im.prototype={
t(d){var x=null,w=A.a([A.V(A.f(this.c,x,x,x,x,B.bY,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.f(v,x,x,x,x,B.bD,x,x))
v=this.e
if(v!=null)w.push(v)
return A.w(x,A.E(w,B.t,B.h,B.i,0,x),B.n,x,x,D.Mb,x,x,x,B.eD,x,x,x)}}
C.Hc.prototype={
O(){return new C.aSW(A.H(y.N,y.R))}}
C.aSW.prototype={
Mc(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$Mc=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.d4g(u.a.c),$async$Mc)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ad(t).yA("/u/"+A.o(s),null,y.X)
v=new A.aQ($.aW,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Mc,w)},
a62(d,e){var x=e.c
return x==null?"e"+e.b:x},
SW(d,e){return this.aZ5(d,e)},
aZ5(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$SW=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cGE(u,e))
t=d.b
t.toString
x=3
return A.d(C.b_A(t,e),$async$SW)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cGF(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$SW,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.Mc()
return A.cw(null,B.bt,A.bL(!0,A.ava(new C.cGM(x),w,y.A),null,B.a4,!0),!0,null)},
bjg(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bWp
break
case"own_code":x=D.bWE
break
case"not_found":x=D.bW_
break
default:x=D.bWH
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
q=A.a([B.kr,A.b1(r,o?B.a0:B.hm,p,p,96),B.a1,A.f(v,p,p,p,p,B.hf,B.a5,p),B.N,A.f(u,p,p,p,p,D.c9I,B.a5,p)],x)
if(o)B.e.n(q,A.a([B.cX,new A.ap(A.bE(B.u1,new C.cGK(this),p),p)],x))
return q},
b2y(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.E(A.a([new A.cn(r,44,d.d,!1,!0,s),B.a7,A.V(A.x(A.a([A.f(r,s,s,s,s,B.ky,s,s),D.ccS],x),B.F,B.h,B.i),1),B.a8,D.cuW],x),B.t,B.h,B.i,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.V,new A.d6(B.b9,s,s,A.aA(new A.ap(A.hj(D.cfn,new C.cGI(this,d),A.h6(s,s,B.u,s,s,s,s,s,s,B.z,s,s,B.ci,s,B.aj,B.ba,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.amM(A.x(w,B.B,B.h,B.i),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.br,D.cdr],x))
else for(t=0;t<v.length;v.length===u||(0,A.K)(v),++t)B.e.n(w,this.bb3(0,d,v[t]))
return w},
bb3(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a62(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
s=i}i=A.f(k?"A TUA MARCA\xc7\xc3O":"ENTRADA NO TEU EVENTO",n,n,n,n,B.aF,n,n)
x=y.p
r=A.a([A.f(f.d,n,n,n,n,B.ky,n,n)],x)
q=f.e
if(q!=null)r.push(new A.M(B.mq,A.f(B.c1[A.dp(q)-1]+" "+A.aw(q)+" "+B.aN[A.ai(q)-1],n,n,n,n,B.J,n,n),n))
r.push(B.af)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.Im("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.Im("Pessoas",A.o(p),n,n))
q.push(new C.Im("Chegada",n,v?new C.xo("Registada \xe0s "+C.dcB(w),!0,n):D.aeL,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.xo(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.cuX
p=v?new C.xo("Registada \xe0s "+C.dcB(w),!0,n):D.aeL
B.e.n(r,A.a([new C.Im("Bilhete",n,q,n),new C.Im("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.M(B.k2,A.f(t,n,n,n,n,B.kx,n,n),n))
i=A.a([B.br,i,B.ao,new C.amM(A.x(r,B.B,B.h,B.i),n)],x)
if(s||k)i.push(B.V)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cGG(o,e,f):n
if(r===m)r=B.zR
else r=A.f(k?"Registar chegada":"Registar entrada",n,n,n,n,B.lO,n,n)
t.push(A.V(A.aA(new A.ap(A.bE(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.ag)
x.push(A.V(A.aA(new A.ap(A.hj(D.cha,new C.cGH(o),A.h6(n,n,B.u,n,n,n,n,n,n,B.z,n,n,n,n,B.aj,B.ba,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.E(t,B.t,B.h,B.i,0,n))
return i}}
C.xo.prototype={
t(d){var x=null,w=this.d,v=w?B.dZ:B.eU,u=A.Z(999)
return A.w(x,A.f(this.c,x,x,x,x,A.aL(x,x,w?B.e0:B.c9,x,x,x,x,x,x,x,x,12,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.n,x,x,new A.P(v,x,x,u,x,x,B.y),x,x,x,B.e3,x,x,x)}}
C.x9.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.lG:A.f(x.c,w,w,w,w,B.f4,w,w)
if(x.e)v=new A.ap(A.hj(u,x.d,A.h6(w,w,B.u,w,w,w,w,w,w,B.z,w,w,w,w,B.aj,B.ba,w,w,w,w)),w)
else{v=v?new C.bS0():x.d
v=new A.ap(A.bE(u,v,A.c9(B.P,B.z.cp(0.35),B.u,B.u,w,w,B.aj,w,w,w)),w)}return A.aA(v,52,1/0)}}
C.Es.prototype={
O(){return new C.aeO(new A.aK(B.at,$.ab()))}}
C.aeO.prototype={
m(){this.Wq()
var x=this.e
x.a0$=$.ab()
x.X$=0
this.a8()},
Wq(){var x,w=this,v=w.y
if(v!=null){x=$.R().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.yD(v)}w.y=null
v=w.z
if(v!=null)v.au(0)
v=w.Q
if(v!=null)v.au(0)},
bjb(d){this.p(new C.bU7(this,d))},
SX(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$SX=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bU0(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cUJ(s,t.length===0?null:t),$async$SX)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bU1(u))
q=r.b
if(q==null){s=r.a
v=u.boF(s==null?"error":s)
x=1
break}u.p(new C.bU2(u,q))
u.bsC(q)
case 1:return A.l(v,w)}})
return A.m($async$SX,w)},
bsC(d){var x=this
x.Wq()
x.y=C.e0F(d.a,x.gbeN())
x.z=A.qx(B.hq,new C.bUe(x,d))
x.Q=A.qx(B.vE,new C.bUf(x,d))},
a6M(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bU6(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.au(0)
x=w.Q
if(x!=null)x.au(0)}},
boF(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hq(!0,new C.bUc(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.R(y.q).f.a2(A.c5(w,w,w,w,w,B.x,w,A.f(x,w,w,w,w,w,w,w),w,B.W,w,w,w,w,w,w,w,w,w,w))},
E6(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$E6=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.hq(!0,new C.bTZ(),t,y.x),$async$E6)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cTS(s.a),$async$E6)
case 6:if(u.c==null){x=1
break}case 4:u.Wq()
u.p(new C.bU_(u))
case 1:return A.l(v,w)}})
return A.m($async$E6,w)},
arb(){this.Wq()
this.p(new C.bU5(this))},
an9(){var x,w=this
if(w.r!=null)if(w.w==="open")w.E6()
else w.arb()
else{x=w.c
x.toString
A.ak(x,!1).iX()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.iU(B.l7,!1,x.gb2v(),"Voltar"),s=A.f(u?"Cobrar":"QR para pagar",w,w,w,w,B.hf,w,w)
return A.btS(u,A.cw(w,B.bt,A.bL(!0,new A.M(K.E_,A.x(A.a([new A.d6(B.b9,w,w,t,w),B.V,s,B.br,A.V(u?x.bbe():x.bjJ(v),1)],y.p),B.B,B.h,B.i),w),w,B.a4,!0),!0,w),new C.bUg(x),y.K)},
bbe(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bU3(o),j=$.d6Y(),i=y.p
j=A.w(n,A.x(A.a([A.f(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.J,B.a5,n),B.af,A.bv(n,n,n,A.f(E.cVb(m),n,n,n,n,D.c5k,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.ac,n)],i),B.t,B.h,B.i),B.n,n,n,j,n,n,n,D.auf,n,n,n)
m=A.Z(999)
x=A.aY(B.be,B.K,0.5)
m=A.a([j,B.af,A.w(n,A.E(A.a([D.cd7,B.ag,A.V(A.cz(n,B.a9,!1,n,!0,B.x,n,A.cE(),o.e,n,n,n,n,n,2,D.aHE,B.a2,!0,n,!0,n,!1,n,B.aG,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.as,n,n,n,n,n,n,n,n,n,n,n,B.lN,!0,B.aA,n,B.hR,n,n,n,n),1)],i),B.t,B.h,B.i,0,n),B.n,n,n,new A.P(B.u,n,x,m,n,n,B.y),n,44,n,B.ci,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bEA[w]
x=B.e.gI(v)==="1"?16:10
u=A.a([],i)
for(t=A.d2(v,0,j),s=J.ag(t.a),r=t.b,t=new A.b8(s,r,A.v(t).i("b8<1>"));t.q();){q=t.c
q=q>=0?new A.T(r+q,s.gD(s)):A.ah(A.bI())
p=A.a([],i)
if(q.a>0)p.push(B.ag)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bJ(n,x,n,n),A.E(u,B.t,B.h,B.i,0,n)],i))}m=A.V(A.d9(m,n,B.a4,n,!1,!1),1)
j=o.f
return A.x(A.a([m,B.V,new C.x9("Mostrar o QR para pagar",l?o.gana():n,!1,j,n)],i),B.B,B.h,B.i)},
bjJ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.cc(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.l.aO(h,1e6)
w=""+B.l.aO(x,60)+":"+B.f.aQ(B.l.k(B.l.aA(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.T("Pago \xe0s "+C.dcB(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bU2
break
case"cancelled":h=D.bTU
break
default:h=D.bVq
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bU9()
q=j.c
q.toString
q=A.mP(q,!1).a1(0,$.b9(),y.D).b
p=q==null?i:q.x
q=$.d6Y()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.f(B.f.B(p),i,i,i,i,B.ky,B.a5,i))
n.push(new A.M(B.mq,A.f(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.J,B.a5,i),i))
n.push(B.V)
if(g)n.push(D.c08)
else{m=A.Z(16)
l=A.aY(B.be,B.K,0.5)
k=f?1:0.15
n.push(A.w(i,A.eZ(A.bvv(B.u,A.kz("/pagar/"+d.b),B.zc,B.zd,B.a4,"QR para pagar "+E.cVb(j.d),186),k),B.n,i,i,new A.P(B.u,i,l,m,i,i,B.y),i,i,i,B.cx,i,i,i))}n.push(B.V)
n.push(A.f(E.cVb(j.d),i,i,i,i,B.hf,i,i))
n.push(B.az)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.f(m,i,i,i,i,B.J,B.a5,i))
if(f)B.e.n(n,A.a([B.af,D.cuY],o))
q=A.w(i,A.x(n,B.t,B.h,B.i),B.n,i,i,q,i,i,i,B.cx,i,i,i)
n=A.bv(i,i,i,h.$2("Estado",new C.xo(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.ac,i)
h=A.a([A.V(A.d9(A.a([q,B.aE,n,h.$2("Expira em",A.f(f?w:"\u2014",i,i,i,i,B.bD,i,i))],o),i,B.a4,i,!1,!1),1),B.V],o)
if(f)h.push(new C.x9("Cancelar cobran\xe7a",j.gb2w(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.x9("Nova cobran\xe7a",j.gbde(),!1,!1,i),B.af,new C.x9("Fechar",new C.bU8(j),!0,!1,i)],o))
else h.push(new C.x9("Mostrar outro QR",j.gana(),!1,j.f,i))
return A.x(h,B.B,B.h,B.i)}}
C.Gz.prototype={
O(){return new C.aiW()}}
C.aiW.prototype={
ad(){this.aq()
this.JT()},
JT(){var x=0,w=A.n(y.H),v=this,u
var $async$JT=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.cv4(v))
x=2
return A.d(C.d_i(v.a.c),$async$JT)
case 2:u=e
if(v.c!=null)v.p(new C.cv5(v,u))
return A.l(null,w)}})
return A.m($async$JT,w)},
aWB(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.oV("",d.c,"pay_request",d.d/100,x,x,new C.cv2(this),!1,new C.cv3(d),B.Xx,x,w,C.e_0(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.Wp(this.aWB(t),u)
x=s?"Pagar":C.dRI(t.a)
if(s)s=D.aL0
else{s=t.a
w=y.p
v=A.a([A.c7(A.EW(s==="paid"?B.fY:B.oo,3,u,120),u,u),B.V,A.f(C.dRH(s),u,u,u,u,B.jF,B.a5,u),B.bc],w)
if(s==="error")B.e.n(v,A.a([new C.x9("Tentar outra vez",this.gb2x(),!1,!1,u),B.af,new C.x9("Fechar",new C.cv6(d),!0,!1,u)],w))
else v.push(new C.x9("OK",new C.cv7(d),!1,!1,u))
s=v}return new C.aTE(x,s,u)}}
C.aTE.prototype={
t(d){var x=null,w=A.aN(d,x,y.w).w,v=A.V(A.d_(B.bw,x,B.a2,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cIr(d),x,x,x,x,x,x,!1,B.aU),1),u=y.p,t=A.a([A.c7(A.w(x,x,B.n,x,x,new A.P(F.Nr,x,x,A.Z(3),x,x,B.y),x,5,x,x,x,x,40),x,x),B.aE,A.E(A.a([A.V(A.f(this.c,x,x,x,x,B.aZ,x,x),1),A.iU(B.hB,!1,new C.cIs(d),"Fechar")],u),B.t,B.h,B.i,0,x),B.a1],u)
B.e.n(t,this.d)
return A.i3(!1,B.aL,!0,x,A.x(A.a([v,A.w(x,A.x(t,B.B,B.h,B.I),B.n,x,x,F.Mg,x,x,x,new A.a_(20,10,20,20+w.r.d),x,x,1/0)],u),B.t,B.jt,B.i),B.n,x,0,x,x,x,x,x,B.h6)}}
var z=a.updateTypes(["G<~>()","~()","F(L,lv<Hb>)","~(c)","c(c)"])
C.cX1.prototype={
$1(d){return this.a.$1(A.o(d.e.h(0,"status")))},
$S:164}
C.cGE.prototype={
$0(){var x=this.a
return x.f=x.a62(0,this.b)},
$S:0}
C.cGF.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a62(0,this.b),this.c)},
$S:0}
C.cGM.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.c0X
x=y.p
w=A.a([A.E(A.a([A.iU(B.l7,!1,new C.cGL(d),"Voltar")],x),B.t,B.h,B.i,0,null)],x)
v=u.a==="ok"
if(v)B.e.n(w,A.a([B.V,D.cm2,B.br],x))
else w.push(B.a1)
x=this.a
if(!v)B.e.n(w,x.bjg(u))
else B.e.n(w,x.b2y(u))
return A.d9(w,null,B.Ps,null,!1,!1)},
$S:z+2}
C.cGL.prototype={
$0(){return A.ak(this.a,!1).iX()},
$S:0}
C.cGK.prototype={
$0(){var x=this.a
return x.p(new C.cGJ(x))},
$S:0}
C.cGJ.prototype={
$0(){var x=this.a
return x.d=x.Mc()},
$S:0}
C.cGI.prototype={
$0(){var x=this.a.c
x.toString
return A.ad(x).ai("/u/"+A.o(this.b.r),null,y.X)},
$S:0}
C.cGG.prototype={
$0(){return this.a.SW(this.b,this.c)},
$S:0}
C.cGH.prototype={
$0(){var x=this.a.c
x.toString
return A.ad(x).ai("/cobrar",null,y.X)},
$S:0}
C.bS0.prototype={
$0(){},
$S:0}
C.bU7.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.l.aO(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dr(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bU0.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bU1.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bU2.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bUe.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.fJ(new A.aa(Date.now(),0,!1)))x.a6M("expired")
else x.p(new C.bUd())},
$S:59}
C.bUd.prototype={
$0(){},
$S:0}
C.bUf.prototype={
$1(d){return this.aHS(d)},
aHS(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.aoJ(A.S(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.p(J.i(t,"state"),"paid"))s.a6M("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:508}
C.bU6.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bUc.prototype={
$1(d){var x=null
return new A.fa(D.cdl,D.cgN,A.a([new A.ap(A.d0(B.nt,x,x,new C.bUa(d),x,x),x),new A.ap(A.bE(D.cez,new C.bUb(this.a,d),x),x)],y.p),x)},
$S:22}
C.bUa.prototype={
$0(){return A.ak(this.a,!1).bl()},
$S:0}
C.bUb.prototype={
$0(){A.ak(this.b,!1).bl()
var x=this.a.c
x.toString
A.ad(x).ai("/partner-payments/setup",null,y.X)},
$S:0}
C.bTZ.prototype={
$1(d){var x=null
return new A.fa(D.cgr,D.cfR,A.a([new A.ap(A.d0(D.cgM,x,x,new C.bTX(d),x,x),x),new A.ap(A.bE(D.cev,new C.bTY(d),x),x)],y.p),x)},
$S:22}
C.bTX.prototype={
$0(){return A.ak(this.a,!1).al(!1)},
$S:0}
C.bTY.prototype={
$0(){return A.ak(this.a,!1).al(!0)},
$S:0}
C.bU_.prototype={
$0(){return this.a.r=null},
$S:0}
C.bU5.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.j8(0,B.ku)},
$S:0}
C.bUg.prototype={
$2(d,e){if(!d)this.a.an9()},
$S:204}
C.bU3.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.Z(16),t=A.Z(16)
return A.V(A.bv(x,!0,x,A.i3(!1,B.aL,!0,x,A.fD(!1,t,!0,A.aA(A.c7(w?D.aGu:A.f(d,x,x,x,x,B.ns,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bU4(this.a,d),x,x,x,x,x,x,x),B.n,B.u,0,x,x,new A.fP(u,D.LY),x,x,B.dp),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.ac,x),1)},
$S:122}
C.bU4.prototype={
$0(){return this.a.bjb(this.b)},
$S:0}
C.bU9.prototype={
$2(d,e){var x=null
return A.w(x,A.E(A.a([A.V(A.f(d,x,x,x,x,B.bY,x,x),1),e],y.p),B.t,B.h,B.i,0,x),B.n,x,x,D.Mb,x,x,x,B.ch,x,x,x)},
$S:1453}
C.bU8.prototype={
$0(){var x=this.a.c
x.toString
return A.ak(x,!1).iX()},
$S:0}
C.cv4.prototype={
$0(){return this.a.d=null},
$S:0}
C.cv5.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cv2.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aIa(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aIa(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.aoJ(A.S(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a7(s)
if(J.p(r.h(s,"state"),"paid"))throw A.q(D.alH)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b4T(A.o(t)))
v=A.d_j(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:138}
C.cv3.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.pC
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.aoJ(A.S(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.T(r.p(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1454}
C.cv6.prototype={
$0(){return A.hW(this.a,!0)},
$S:0}
C.cv7.prototype={
$0(){return A.hW(this.a,!0)},
$S:0}
C.cIr.prototype={
$0(){return A.hW(this.a,!0)},
$S:0}
C.cIs.prototype={
$0(){return A.hW(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"e_0","dRG",4)
var u
w(u=C.aeO.prototype,"gana","SX",0)
v(u,"gbeN","a6M",3)
w(u,"gb2w","E6",0)
w(u,"gbde","arb",1)
w(u,"gb2v","an9",1)
w(C.aiW.prototype,"gb2x","JT",0)})();(function inheritance(){var x=a.inheritMany
x(A.O,[C.azH,C.a8A,C.aCx,C.Hb])
x(A.bz,[C.cX1,C.bUe,C.bUf,C.bUc,C.bTZ,C.bU3,C.cv2])
x(A.F,[C.amM,C.Im,C.xo,C.x9,C.aTE])
x(A.I,[C.Hc,C.Es,C.Gz])
x(A.Y,[C.aSW,C.aeO,C.aiW])
x(A.bP,[C.cGE,C.cGF,C.cGL,C.cGK,C.cGJ,C.cGI,C.cGG,C.cGH,C.bS0,C.bU7,C.bU0,C.bU1,C.bU2,C.bUd,C.bU6,C.bUa,C.bUb,C.bTX,C.bTY,C.bU_,C.bU5,C.bU4,C.bU8,C.cv4,C.cv5,C.cv3,C.cv6,C.cv7,C.cIr,C.cIs])
x(A.cr,[C.cGM,C.bUg,C.bU9])})()
A.bx(b.typeUniverse,JSON.parse('{"amM":{"F":[],"e":[],"h":[]},"Im":{"F":[],"e":[],"h":[]},"Hc":{"I":[],"e":[],"h":[]},"aSW":{"Y":["Hc"]},"xo":{"F":[],"e":[],"h":[]},"x9":{"F":[],"e":[],"h":[]},"Es":{"I":[],"e":[],"h":[]},"aeO":{"Y":["Es"]},"Gz":{"I":[],"e":[],"h":[]},"aiW":{"Y":["Gz"]},"aTE":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.A
return{D:x("cH"),E:x("r<aCx>"),s:x("r<c>"),p:x("r<e>"),P:x("a3<c,@>"),f:x("a3<@,@>"),w:x("dJ"),K:x("O"),y:x("a8A"),m:x("oW"),k:x("+(c,bl)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,azH?)"),A:x("Hb"),N:x("c"),v:x("aQ<Hb>"),q:x("dm"),x:x("B"),z:x("@"),g:x("t<@>?"),X:x("O?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.LY=new A.bg(B.be,0.5,B.K,-1)
D.aho=new A.dR(D.LY,B.ab,B.ab,B.ab)
D.Mb=new A.P(null,null,D.aho,null,null,null,B.y)
D.alH=new A.Ex("invalid_state")
D.auf=new A.a_(14,18,14,18)
D.aEd=new A.b5(57483,"HeroiconsSolid",null,!1)
D.aGu=new A.aZ(D.aEd,22,B.z,null,null,null)
D.aHE=new A.dI(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aJ,null,null,B.aJ,B.aJ,!0,null,null,null,null)
D.c0B=new A.lj(40,40,20,B.u,0,null)
D.c0u=new A.lj(null,32,12,B.u,1,null)
D.aBX=new A.bu(1,B.ak,D.c0u,null)
D.bz5=x([D.c0B,B.a7,D.aBX],y.p)
D.bXu=new A.kO(B.bx,B.h,B.i,B.t,null,B.c0,null,0,D.bz5,null)
D.c0v=new A.lj(null,120,22,B.u,1,null)
D.c0A=new A.lj(null,56,22,B.u,2,null)
D.c0D=new A.lj(null,52,26,B.u,2,null)
D.aL0=x([D.bXu,B.br,D.c0v,B.V,D.c0A,B.a1,D.c0D],y.p)
D.bzU=x(["1","2","3"],y.s)
D.byD=x(["4","5","6"],y.s)
D.bwo=x(["7","8","9"],y.s)
D.b9h=x(["00","0","del"],y.s)
D.bEA=x([D.bzU,D.byD,D.bwo,D.b9h],A.A("r<t<c>>"))
D.a3U=new C.a8A("error",null,"",0,null)
D.bTU=new A.T("Cancelado",!1)
D.bU2=new A.T("Expirou",!1)
D.bVq=new A.T("\xc0 espera\u2026",!1)
D.bW_=new A.bY(I.le,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bWp=new A.bY(B.h0,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bWE=new A.bY(B.oN,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bWH=new A.bY(B.Fd,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bBJ=x([],y.E)
D.IC=new C.Hb("error",null,null,null,D.bBJ,"entry",null)
D.awy=new A.ni(B.fY,150,3,null,null)
D.ali=new A.eg(B.E,null,null,D.awy,null)
D.c08=new A.bJ(null,214,D.ali,null)
D.c0X=new A.zr(!1,3,null)
D.c5k=new A.Q(!0,B.z,null,null,null,null,44,B.D,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c9I=new A.Q(!0,B.z,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ccS=new A.C("Leste o QR agora",null,B.J,null,null,null,null,null,null,null)
D.cd7=new A.C("O qu\xea",null,B.J,null,null,null,null,null,null,null)
D.cdl=new A.C("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.cdr=new A.C("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.jH,null,null,null,null,null,null,null)
D.cev=new A.C("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.cez=new A.C("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.cfn=new A.C("Ver perfil",null,B.pV,null,null,null,null,null,null,null)
D.cfR=new A.C("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cgr=new A.C("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cgM=new A.C("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cgN=new A.C("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cha=new A.C("Cobrar",null,B.lO,null,null,null,null,null,null,null)
D.cm2=new A.C("Quem \xe9",null,B.hf,null,null,null,null,null,null,null)
D.cuW=new C.xo("Verificado",!0,null)
D.aeL=new C.xo("Por registar",!1,null)
D.cuX=new C.xo("Sem bilhete pago",!1,null)
D.cuY=new C.xo("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eas","d6Y",()=>{var w=A.Z(16)
return A.dDq(A.aY(B.be,B.K,0.5),w,null,B.u,null,null,B.y)})})()};
(a=>{a["BqM1wKqLPbwc9aSj1aHiv0NDOFM="]=a.current})($__dart_deferred_initializers__);