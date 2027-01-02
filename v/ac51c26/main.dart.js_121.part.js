((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cUv(d,e){return C.dZg(d,e)},
dZg(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cUv=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.R().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aI("create_pay_request",A.S(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cUv)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.cV(A.p(J.i(s,"expires_at")))
p=p==null?null:p.d8()
if(p==null)p=new A.aa(Date.now(),0,!1).dj(6e8)
v=new A.a_S(null,new C.azF(r,q,p))
x=1
break}r=r.b(s)?A.p(J.i(s,"result")):"error"
v=new A.a_S(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.a_S("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cUv,w)},
cTE(d){return C.dYx(d)},
dYx(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cTE=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.R().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aI("cancel_pay_request",A.S(["p_id",d],y.N,s),s),$async$cTE)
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
return A.m($async$cTE,w)},
e0o(d,e){var x=$.R().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.Nu(0,"pay-request-"+d,B.zj).Pq(new C.cWO(e),B.Id,new G.GK(H.z7,"id",d),"public","pay_requests").Rf(0)},
d_3(d){return C.e1E(d)},
e1E(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$d_3=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.R().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aI("pay_request_info",A.S(["p_code",d],y.N,q),q),$async$d_3)
case 7:s=f
if(!y.f.b(s)){v=D.a3N
x=1
break}r=A.p(J.i(s,"result"))
q=A.y(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.p(p==null?"":p)
o=A.aB(J.i(s,"amount_cents"))
o=o==null?null:B.k.G(o)
if(o==null)o=0
n=A.y(J.i(s,"description"))
v=new C.a8z(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a3N
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$d_3,w)},
aoJ(d){return C.dZH(d)},
dZH(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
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
o=y.f.b(r)?J.h8(r,o,n):A.S(["error","unknown_error"],o,n)
v=o
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.a9(l)
if(o instanceof A.oI){q=o
p=q.b
o=y.N
n=y.z
o=y.f.b(p)?J.h8(p,o,n):A.S(["error","unknown_error"],o,n)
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
azF:function azF(d,e,f){this.a=d
this.b=e
this.c=f},
cWO:function cWO(d){this.a=d},
a8z:function a8z(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
d4_(d){return C.e2r(d)},
e2r(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$d4_=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.R().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aI("scan_qr",A.S(["p_token",b0],y.N,o),o),$async$d4_)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.Iy
x=1
break}o=A.p(J.i(s,"result"))
n=A.y(J.i(s,"scan_id"))
m=A.y(J.i(s,"name"))
l=A.y(J.i(s,"avatar_url"))
r=A.a([],y.E)
k=y.g
j=k.a(J.i(s,"items"))
j=J.ah(j==null?B.aj:j)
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
a1=A.cV(A.p(a1==null?"":a1))
a2=A.y(h.h(i,"booking_number"))
a3=A.aB(h.h(i,"people"))
a3=a3==null?null:B.k.G(a3)
a4=J.o(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.y(J.i(g,"status")):null
if(a5){a5=A.aB(J.i(g,"quantity"))
a5=a5==null?null:B.k.G(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cV(A.p(a7==null?"":a7))
a7=a7==null?null:a7.d8()
J.o(h.h(i,"can_charge"),!0)
J.bc(r,new C.aCv(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.y(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dO(p)
p=p===!0?"entry":"profile"}k=A.y(J.i(s,"profile_id"))
v=new C.Ha(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cL){v=D.Iy
x=1
break}else{v=D.Iy
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$d4_,w)},
b_w(d,e){return C.e2q(d,e)},
e2q(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$b_w=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.R().b
p===$&&A.b()
x=10
return A.d(p.aI("scan_booking_arrival",A.S(["p_scan",d,"p_booking",e.c],r,q),q),$async$b_w)
case 10:o=g
x=8
break
case 9:p=$.R().b
p===$&&A.b()
x=11
return A.d(p.aI("scan_check_in",A.S(["p_scan",d,"p_wedding",e.b],r,q),q),$async$b_w)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.a_Q(null,"error")
x=1
break}r=A.p(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cV(A.p(q==null?"":q))
q=q==null?null:q.d8()
v=new A.a_Q(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.a_Q(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$b_w,w)},
aCv:function aCv(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Ha:function Ha(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dcm(d){return B.f.aQ(B.l.k(A.fS(d)),2,"0")+":"+B.f.aQ(B.l.k(A.fN(d)),2,"0")},
dmA(d){return new C.Hb(d,null)},
dDr(){return new C.Er(null)},
dKf(d){return new C.Gy(d,null)},
dRq(d){var x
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
default:x=A.b_b(d)
break}return x},
dRs(d){var x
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
dRr(d){var x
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
Il:function Il(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Hb:function Hb(d,e){this.c=d
this.a=e},
aSU:function aSU(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cGq:function cGq(d,e){this.a=d
this.b=e},
cGr:function cGr(d,e,f){this.a=d
this.b=e
this.c=f},
cGy:function cGy(d){this.a=d},
cGx:function cGx(d){this.a=d},
cGw:function cGw(d){this.a=d},
cGv:function cGv(d){this.a=d},
cGu:function cGu(d,e){this.a=d
this.b=e},
cGs:function cGs(d,e,f){this.a=d
this.b=e
this.c=f},
cGt:function cGt(d){this.a=d},
xl:function xl(d,e,f){this.c=d
this.d=e
this.a=f},
x6:function x6(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bS4:function bS4(){},
Er:function Er(d){this.a=d},
aeP:function aeP(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bUb:function bUb(d,e){this.a=d
this.b=e},
bU4:function bU4(d){this.a=d},
bU5:function bU5(d){this.a=d},
bU6:function bU6(d,e){this.a=d
this.b=e},
bUi:function bUi(d,e){this.a=d
this.b=e},
bUh:function bUh(){},
bUj:function bUj(d,e){this.a=d
this.b=e},
bUa:function bUa(d,e){this.a=d
this.b=e},
bUg:function bUg(d){this.a=d},
bUe:function bUe(d){this.a=d},
bUf:function bUf(d,e){this.a=d
this.b=e},
bU2:function bU2(){},
bU0:function bU0(d){this.a=d},
bU1:function bU1(d){this.a=d},
bU3:function bU3(d){this.a=d},
bU9:function bU9(d){this.a=d},
bUk:function bUk(d){this.a=d},
bU7:function bU7(d){this.a=d},
bU8:function bU8(d,e){this.a=d
this.b=e},
bUd:function bUd(){},
bUc:function bUc(d){this.a=d},
Gy:function Gy(d,e){this.c=d
this.a=e},
aiX:function aiX(){this.c=this.a=this.d=null},
cv4:function cv4(d){this.a=d},
cv5:function cv5(d,e){this.a=d
this.b=e},
cv2:function cv2(d){this.a=d},
cv3:function cv3(d){this.a=d},
cv6:function cv6(d){this.a=d},
cv7:function cv7(d){this.a=d},
aTC:function aTC(d,e,f){this.c=d
this.d=e
this.a=f},
cId:function cId(d){this.a=d},
cIe:function cIe(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[86]
G=c[123]
H=c[236]
C=a.updateHolder(c[14],C)
D=c[289]
I=c[225]
K=c[290]
L=c[58]
F=c[291]
C.azF.prototype={}
C.a8z.prototype={}
C.aCv.prototype={}
C.Ha.prototype={
gav(d){return this.c}}
C.amM.prototype={
t(d){var x=null
return A.x(x,this.c,B.n,x,x,$.d6J(),x,x,x,B.cw,x,x,x)}}
C.Il.prototype={
t(d){var x=null,w=A.a([A.V(A.f(this.c,x,x,x,x,B.bX,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.f(v,x,x,x,x,B.bI,x,x))
v=this.e
if(v!=null)w.push(v)
return A.x(x,A.G(w,B.t,B.h,B.i,0,x),B.n,x,x,D.M2,x,x,x,B.eD,x,x,x)}}
C.Hb.prototype={
O(){return new C.aSU(A.H(y.N,y.R))}}
C.aSU.prototype={
Mb(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$Mb=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.d4_(u.a.c),$async$Mb)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ad(t).yz("/u/"+A.p(s),null,y.X)
v=new A.aQ($.aW,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Mb,w)},
a62(d,e){var x=e.c
return x==null?"e"+e.b:x},
SV(d,e){return this.aZ3(d,e)},
aZ3(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$SV=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cGq(u,e))
t=d.b
t.toString
x=3
return A.d(C.b_w(t,e),$async$SV)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cGr(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$SV,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.Mb()
return A.cv(null,B.bt,A.bK(!0,A.av9(new C.cGy(x),w,y.A),null,B.a4,!0),!0,null)},
bje(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bWi
break
case"own_code":x=D.bWx
break
case"not_found":x=D.bVT
break
default:x=D.bWA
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
q=A.a([B.kr,A.b1(r,o?B.a_:B.hk,p,p,96),B.a0,A.f(v,p,p,p,p,B.hP,B.a5,p),B.N,A.f(u,p,p,p,p,D.c9z,B.a5,p)],x)
if(o)B.e.n(q,A.a([B.cV,new A.ap(A.bG(B.u_,new C.cGw(this),p),p)],x))
return q},
b2w(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.G(A.a([new A.co(r,44,d.d,!1,!0,s),B.a7,A.V(A.w(A.a([A.f(r,s,s,s,s,B.ky,s,s),D.ccI],x),B.F,B.h,B.i),1),B.a8,D.cuI],x),B.t,B.h,B.i,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.V,new A.d5(B.ba,s,s,A.az(new A.ap(A.hu(D.cfb,new C.cGu(this,d),A.hh(s,s,B.u,s,s,s,s,s,s,B.y,s,s,B.ci,s,B.ai,B.bb,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.amM(A.w(w,B.B,B.h,B.i),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.br,D.cdh],x))
else for(t=0;t<v.length;v.length===u||(0,A.K)(v),++t)B.e.n(w,this.bb1(0,d,v[t]))
return w},
bb1(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a62(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
s=i}i=A.f(k?"A TUA MARCA\xc7\xc3O":"ENTRADA NO TEU EVENTO",n,n,n,n,B.aG,n,n)
x=y.p
r=A.a([A.f(f.d,n,n,n,n,B.ky,n,n)],x)
q=f.e
if(q!=null)r.push(new A.M(B.mp,A.f(B.c3[A.ds(q)-1]+" "+A.aw(q)+" "+B.aU[A.aj(q)-1],n,n,n,n,B.K,n,n),n))
r.push(B.af)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.Il("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.Il("Pessoas",A.p(p),n,n))
q.push(new C.Il("Chegada",n,v?new C.xl("Registada \xe0s "+C.dcm(w),!0,n):D.aeE,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.xl(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.cuJ
p=v?new C.xl("Registada \xe0s "+C.dcm(w),!0,n):D.aeE
B.e.n(r,A.a([new C.Il("Bilhete",n,q,n),new C.Il("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.M(B.k2,A.f(t,n,n,n,n,B.kx,n,n),n))
i=A.a([B.br,i,B.ao,new C.amM(A.w(r,B.B,B.h,B.i),n)],x)
if(s||k)i.push(B.V)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cGs(o,e,f):n
if(r===m)r=B.zO
else r=A.f(k?"Registar chegada":"Registar entrada",n,n,n,n,B.lO,n,n)
t.push(A.V(A.az(new A.ap(A.bG(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.ag)
x.push(A.V(A.az(new A.ap(A.hu(D.cgZ,new C.cGt(o),A.hh(n,n,B.u,n,n,n,n,n,n,B.y,n,n,n,n,B.ai,B.bb,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.G(t,B.t,B.h,B.i,0,n))
return i}}
C.xl.prototype={
t(d){var x=null,w=this.d,v=w?B.dW:B.eT,u=A.Z(999)
return A.x(x,A.f(this.c,x,x,x,x,A.aK(x,x,w?B.dY:B.c9,x,x,x,x,x,x,x,x,12,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.n,x,x,new A.Q(v,x,x,u,x,x,B.z),x,x,x,B.e1,x,x,x)}}
C.x6.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.lG:A.f(x.c,w,w,w,w,B.f5,w,w)
if(x.e)v=new A.ap(A.hu(u,x.d,A.hh(w,w,B.u,w,w,w,w,w,w,B.y,w,w,w,w,B.ai,B.bb,w,w,w,w)),w)
else{v=v?new C.bS4():x.d
v=new A.ap(A.bG(u,v,A.cc(B.P,B.y.cp(0.35),B.u,B.u,w,w,B.ai,w,w,w)),w)}return A.az(v,52,1/0)}}
C.Er.prototype={
O(){return new C.aeP(new A.aL(B.at,$.ab()))}}
C.aeP.prototype={
m(){this.Wo()
var x=this.e
x.a0$=$.ab()
x.X$=0
this.a8()},
Wo(){var x,w=this,v=w.y
if(v!=null){x=$.R().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.yC(v)}w.y=null
v=w.z
if(v!=null)v.au(0)
v=w.Q
if(v!=null)v.au(0)},
bj9(d){this.p(new C.bUb(this,d))},
SW(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$SW=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bU4(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cUv(s,t.length===0?null:t),$async$SW)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bU5(u))
q=r.b
if(q==null){s=r.a
v=u.boz(s==null?"error":s)
x=1
break}u.p(new C.bU6(u,q))
u.bsw(q)
case 1:return A.l(v,w)}})
return A.m($async$SW,w)},
bsw(d){var x=this
x.Wo()
x.y=C.e0o(d.a,x.gbeL())
x.z=A.qx(B.ho,new C.bUi(x,d))
x.Q=A.qx(B.vC,new C.bUj(x,d))},
a6M(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bUa(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.au(0)
x=w.Q
if(x!=null)x.au(0)}},
boz(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hn(!0,new C.bUg(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.R(y.q).f.a3(A.c5(w,w,w,w,w,B.x,w,A.f(x,w,w,w,w,w,w,w),w,B.W,w,w,w,w,w,w,w,w,w,w))},
E6(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$E6=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.hn(!0,new C.bU2(),t,y.x),$async$E6)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cTE(s.a),$async$E6)
case 6:if(u.c==null){x=1
break}case 4:u.Wo()
u.p(new C.bU3(u))
case 1:return A.l(v,w)}})
return A.m($async$E6,w)},
ar9(){this.Wo()
this.p(new C.bU9(this))},
an7(){var x,w=this
if(w.r!=null)if(w.w==="open")w.E6()
else w.ar9()
else{x=w.c
x.toString
A.ak(x,!1).iX()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.iU(B.l7,!1,x.gb2t(),"Voltar"),s=A.f(u?"Cobrar":"QR para pagar",w,w,w,w,B.hP,w,w)
return A.btO(u,A.cv(w,B.bt,A.bK(!0,new A.M(K.DX,A.w(A.a([new A.d5(B.ba,w,w,t,w),B.V,s,B.br,A.V(u?x.bbc():x.bjH(v),1)],y.p),B.B,B.h,B.i),w),w,B.a4,!0),!0,w),new C.bUk(x),y.K)},
bbc(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bU7(o),j=$.d6J(),i=y.p
j=A.x(n,A.w(A.a([A.f(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.K,B.a5,n),B.af,A.bu(n,n,n,A.f(E.cUY(m),n,n,n,n,D.c5c,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.ac,n)],i),B.t,B.h,B.i),B.n,n,n,j,n,n,n,D.aud,n,n,n)
m=A.Z(999)
x=A.aY(B.bd,B.J,0.5)
m=A.a([j,B.af,A.x(n,A.G(A.a([D.ccY,B.ag,A.V(A.cy(n,B.a9,!1,n,!0,B.x,n,A.cE(),o.e,n,n,n,n,n,2,D.aHz,B.a2,!0,n,!0,n,!1,n,B.aF,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.as,n,n,n,n,n,n,n,n,n,n,n,B.lN,!0,B.az,n,B.hN,n,n,n,n),1)],i),B.t,B.h,B.i,0,n),B.n,n,n,new A.Q(B.u,n,x,m,n,n,B.z),n,44,n,B.ci,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bEs[w]
x=B.e.gI(v)==="1"?16:10
u=A.a([],i)
for(t=A.d2(v,0,j),s=J.ah(t.a),r=t.b,t=new A.ba(s,r,A.v(t).i("ba<1>"));t.q();){q=t.c
q=q>=0?new A.T(r+q,s.gD(s)):A.ag(A.bI())
p=A.a([],i)
if(q.a>0)p.push(B.ag)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bJ(n,x,n,n),A.G(u,B.t,B.h,B.i,0,n)],i))}m=A.V(A.dc(m,n,B.a4,n,!1,!1),1)
j=o.f
return A.w(A.a([m,B.V,new C.x6("Mostrar o QR para pagar",l?o.gan8():n,!1,j,n)],i),B.B,B.h,B.i)},
bjH(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.cc(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.l.aO(h,1e6)
w=""+B.l.aO(x,60)+":"+B.f.aQ(B.l.k(B.l.aA(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.T("Pago \xe0s "+C.dcm(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bTW
break
case"cancelled":h=D.bTN
break
default:h=D.bVj
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bUd()
q=j.c
q.toString
q=A.mP(q,!1).a1(0,$.b8(),y.D).b
p=q==null?i:q.x
q=$.d6J()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.f(B.f.B(p),i,i,i,i,B.ky,B.a5,i))
n.push(new A.M(B.mp,A.f(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.K,B.a5,i),i))
n.push(B.V)
if(g)n.push(D.c01)
else{m=A.Z(16)
l=A.aY(B.bd,B.J,0.5)
k=f?1:0.15
n.push(A.x(i,A.eZ(A.bvr(B.u,A.kz("/pagar/"+d.b),B.za,B.zb,B.a4,"QR para pagar "+E.cUY(j.d),186),k),B.n,i,i,new A.Q(B.u,i,l,m,i,i,B.z),i,i,i,B.cw,i,i,i))}n.push(B.V)
n.push(A.f(E.cUY(j.d),i,i,i,i,B.hP,i,i))
n.push(B.aB)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.f(m,i,i,i,i,B.K,B.a5,i))
if(f)B.e.n(n,A.a([B.af,D.cuK],o))
q=A.x(i,A.w(n,B.t,B.h,B.i),B.n,i,i,q,i,i,i,B.cw,i,i,i)
n=A.bu(i,i,i,h.$2("Estado",new C.xl(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.ac,i)
h=A.a([A.V(A.dc(A.a([q,B.aE,n,h.$2("Expira em",A.f(f?w:"\u2014",i,i,i,i,B.bI,i,i))],o),i,B.a4,i,!1,!1),1),B.V],o)
if(f)h.push(new C.x6("Cancelar cobran\xe7a",j.gb2u(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.x6("Nova cobran\xe7a",j.gbdc(),!1,!1,i),B.af,new C.x6("Fechar",new C.bUc(j),!0,!1,i)],o))
else h.push(new C.x6("Mostrar outro QR",j.gan8(),!1,j.f,i))
return A.w(h,B.B,B.h,B.i)}}
C.Gy.prototype={
O(){return new C.aiX()}}
C.aiX.prototype={
ad(){this.aq()
this.JR()},
JR(){var x=0,w=A.n(y.H),v=this,u
var $async$JR=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.cv4(v))
x=2
return A.d(C.d_3(v.a.c),$async$JR)
case 2:u=e
if(v.c!=null)v.p(new C.cv5(v,u))
return A.l(null,w)}})
return A.m($async$JR,w)},
aWz(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.oR("",d.c,"pay_request",d.d/100,x,x,new C.cv2(this),!1,new C.cv3(d),B.Xp,x,w,C.dZK(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.Wo(this.aWz(t),u)
x=s?"Pagar":C.dRs(t.a)
if(s)s=D.aKV
else{s=t.a
w=y.p
v=A.a([A.c7(A.EV(s==="paid"?B.fX:B.om,3,u,120),u,u),B.V,A.f(C.dRr(s),u,u,u,u,B.jF,B.a5,u),B.be],w)
if(s==="error")B.e.n(v,A.a([new C.x6("Tentar outra vez",this.gb2v(),!1,!1,u),B.af,new C.x6("Fechar",new C.cv6(d),!0,!1,u)],w))
else v.push(new C.x6("OK",new C.cv7(d),!1,!1,u))
s=v}return new C.aTC(x,s,u)}}
C.aTC.prototype={
t(d){var x=null,w=A.aN(d,x,y.w).w,v=A.V(A.d0(B.bw,x,B.a2,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cId(d),x,x,x,x,x,x,!1,B.aV),1),u=y.p,t=A.a([A.c7(A.x(x,x,B.n,x,x,new A.Q(F.Ni,x,x,A.Z(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aE,A.G(A.a([A.V(A.f(this.c,x,x,x,x,B.b0,x,x),1),A.iU(B.hz,!1,new C.cIe(d),"Fechar")],u),B.t,B.h,B.i,0,x),B.a0],u)
B.e.n(t,this.d)
return A.i3(!1,B.aL,!0,x,A.w(A.a([v,A.x(x,A.w(t,B.B,B.h,B.I),B.n,x,x,F.M7,x,x,x,new A.a0(20,10,20,20+w.r.d),x,x,1/0)],u),B.t,B.jt,B.i),B.n,x,0,x,x,x,x,x,B.h5)}}
var z=a.updateTypes(["F<~>()","~()","E(L,lt<Ha>)","~(c)","c(c)"])
C.cWO.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:157}
C.cGq.prototype={
$0(){var x=this.a
return x.f=x.a62(0,this.b)},
$S:0}
C.cGr.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a62(0,this.b),this.c)},
$S:0}
C.cGy.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.c0Q
x=y.p
w=A.a([A.G(A.a([A.iU(B.l7,!1,new C.cGx(d),"Voltar")],x),B.t,B.h,B.i,0,null)],x)
v=u.a==="ok"
if(v)B.e.n(w,A.a([B.V,D.clP,B.br],x))
else w.push(B.a0)
x=this.a
if(!v)B.e.n(w,x.bje(u))
else B.e.n(w,x.b2w(u))
return A.dc(w,null,B.Pk,null,!1,!1)},
$S:z+2}
C.cGx.prototype={
$0(){return A.ak(this.a,!1).iX()},
$S:0}
C.cGw.prototype={
$0(){var x=this.a
return x.p(new C.cGv(x))},
$S:0}
C.cGv.prototype={
$0(){var x=this.a
return x.d=x.Mb()},
$S:0}
C.cGu.prototype={
$0(){var x=this.a.c
x.toString
return A.ad(x).ah("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cGs.prototype={
$0(){return this.a.SV(this.b,this.c)},
$S:0}
C.cGt.prototype={
$0(){var x=this.a.c
x.toString
return A.ad(x).ah("/cobrar",null,y.X)},
$S:0}
C.bS4.prototype={
$0(){},
$S:0}
C.bUb.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.l.aO(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dq(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bU4.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bU5.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bU6.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bUi.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.fJ(new A.aa(Date.now(),0,!1)))x.a6M("expired")
else x.p(new C.bUh())},
$S:56}
C.bUh.prototype={
$0(){},
$S:0}
C.bUj.prototype={
$1(d){return this.aHR(d)},
aHR(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.aoJ(A.S(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.i(t,"state"),"paid"))s.a6M("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:521}
C.bUa.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bUg.prototype={
$1(d){var x=null
return new A.fa(D.cdb,D.cgB,A.a([new A.ap(A.d_(B.nr,x,x,new C.bUe(d),x,x),x),new A.ap(A.bG(D.ceo,new C.bUf(this.a,d),x),x)],y.p),x)},
$S:22}
C.bUe.prototype={
$0(){return A.ak(this.a,!1).bn()},
$S:0}
C.bUf.prototype={
$0(){A.ak(this.b,!1).bn()
var x=this.a.c
x.toString
A.ad(x).ah("/partner-payments/setup",null,y.X)},
$S:0}
C.bU2.prototype={
$1(d){var x=null
return new A.fa(D.cgf,D.cfG,A.a([new A.ap(A.d_(D.cgA,x,x,new C.bU0(d),x,x),x),new A.ap(A.bG(D.cek,new C.bU1(d),x),x)],y.p),x)},
$S:22}
C.bU0.prototype={
$0(){return A.ak(this.a,!1).am(!1)},
$S:0}
C.bU1.prototype={
$0(){return A.ak(this.a,!1).am(!0)},
$S:0}
C.bU3.prototype={
$0(){return this.a.r=null},
$S:0}
C.bU9.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.j8(0,B.ku)},
$S:0}
C.bUk.prototype={
$2(d,e){if(!d)this.a.an7()},
$S:174}
C.bU7.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.Z(16),t=A.Z(16)
return A.V(A.bu(x,!0,x,A.i3(!1,B.aL,!0,x,A.fB(!1,t,!0,A.az(A.c7(w?D.aGo:A.f(d,x,x,x,x,B.nq,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bU8(this.a,d),x,x,x,x,x,x,x),B.n,B.u,0,x,x,new A.fO(u,D.LQ),x,x,B.dn),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.ac,x),1)},
$S:119}
C.bU8.prototype={
$0(){return this.a.bj9(this.b)},
$S:0}
C.bUd.prototype={
$2(d,e){var x=null
return A.x(x,A.G(A.a([A.V(A.f(d,x,x,x,x,B.bX,x,x),1),e],y.p),B.t,B.h,B.i,0,x),B.n,x,x,D.M2,x,x,x,B.cf,x,x,x)},
$S:1452}
C.bUc.prototype={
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
$3$paymentMethodId$phone(d,e,f){return this.aI9(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aI9(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.aoJ(A.S(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a7(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.aly)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b4P(A.p(t)))
v=A.d_4(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:139}
C.cv3.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.pA
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.aoJ(A.S(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.T(r.o(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1453}
C.cv6.prototype={
$0(){return A.hW(this.a,!0)},
$S:0}
C.cv7.prototype={
$0(){return A.hW(this.a,!0)},
$S:0}
C.cId.prototype={
$0(){return A.hW(this.a,!0)},
$S:0}
C.cIe.prototype={
$0(){return A.hW(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dZK","dRq",4)
var u
w(u=C.aeP.prototype,"gan8","SW",0)
v(u,"gbeL","a6M",3)
w(u,"gb2u","E6",0)
w(u,"gbdc","ar9",1)
w(u,"gb2t","an7",1)
w(C.aiX.prototype,"gb2v","JR",0)})();(function inheritance(){var x=a.inheritMany
x(A.O,[C.azF,C.a8z,C.aCv,C.Ha])
x(A.bz,[C.cWO,C.bUi,C.bUj,C.bUg,C.bU2,C.bU7,C.cv2])
x(A.E,[C.amM,C.Il,C.xl,C.x6,C.aTC])
x(A.I,[C.Hb,C.Er,C.Gy])
x(A.Y,[C.aSU,C.aeP,C.aiX])
x(A.bQ,[C.cGq,C.cGr,C.cGx,C.cGw,C.cGv,C.cGu,C.cGs,C.cGt,C.bS4,C.bUb,C.bU4,C.bU5,C.bU6,C.bUh,C.bUa,C.bUe,C.bUf,C.bU0,C.bU1,C.bU3,C.bU9,C.bU8,C.bUc,C.cv4,C.cv5,C.cv3,C.cv6,C.cv7,C.cId,C.cIe])
x(A.cs,[C.cGy,C.bUk,C.bUd])})()
A.bB(b.typeUniverse,JSON.parse('{"amM":{"E":[],"e":[],"h":[]},"Il":{"E":[],"e":[],"h":[]},"Hb":{"I":[],"e":[],"h":[]},"aSU":{"Y":["Hb"]},"xl":{"E":[],"e":[],"h":[]},"x6":{"E":[],"e":[],"h":[]},"Er":{"I":[],"e":[],"h":[]},"aeP":{"Y":["Er"]},"Gy":{"I":[],"e":[],"h":[]},"aiX":{"Y":["Gy"]},"aTC":{"E":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cH"),E:x("r<aCv>"),s:x("r<c>"),p:x("r<e>"),P:x("a3<c,@>"),f:x("a3<@,@>"),w:x("dJ"),K:x("O"),y:x("a8z"),m:x("oS"),k:x("+(c,bl)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,azF?)"),A:x("Ha"),N:x("c"),v:x("aQ<Ha>"),q:x("dm"),x:x("A"),z:x("@"),g:x("t<@>?"),X:x("O?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.LQ=new A.bg(B.bd,0.5,B.J,-1)
D.ahf=new A.dR(D.LQ,B.ab,B.ab,B.ab)
D.M2=new A.Q(null,null,D.ahf,null,null,null,B.z)
D.aly=new A.Ew("invalid_state")
D.aud=new A.a0(14,18,14,18)
D.aEa=new A.b4(57483,"HeroiconsSolid",null,!1)
D.aGo=new A.b_(D.aEa,22,B.y,null,null,null)
D.aHz=new A.dI(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aJ,null,null,B.aJ,B.aJ,!0,null,null,null,null)
D.c0u=new A.lh(40,40,20,B.u,0,null)
D.c0n=new A.lh(null,32,12,B.u,1,null)
D.aBU=new A.bv(1,B.ak,D.c0n,null)
D.byY=x([D.c0u,B.a7,D.aBU],y.p)
D.bXn=new A.kO(B.bx,B.h,B.i,B.t,null,B.c1,null,0,D.byY,null)
D.c0o=new A.lh(null,120,22,B.u,1,null)
D.c0t=new A.lh(null,56,22,B.u,2,null)
D.c0w=new A.lh(null,52,26,B.u,2,null)
D.aKV=x([D.bXn,B.br,D.c0o,B.V,D.c0t,B.a0,D.c0w],y.p)
D.bzM=x(["1","2","3"],y.s)
D.byv=x(["4","5","6"],y.s)
D.bwi=x(["7","8","9"],y.s)
D.b9b=x(["00","0","del"],y.s)
D.bEs=x([D.bzM,D.byv,D.bwi,D.b9b],A.B("r<t<c>>"))
D.a3N=new C.a8z("error",null,"",0,null)
D.bTN=new A.T("Cancelado",!1)
D.bTW=new A.T("Expirou",!1)
D.bVj=new A.T("\xc0 espera\u2026",!1)
D.bVT=new A.bX(I.le,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bWi=new A.bX(B.h_,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bWx=new A.bX(B.oL,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bWA=new A.bX(B.F9,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bBB=x([],y.E)
D.Iy=new C.Ha("error",null,null,null,D.bBB,"entry",null)
D.aww=new A.ni(B.fX,150,3,null,null)
D.al9=new A.ei(B.E,null,null,D.aww,null)
D.c01=new A.bJ(null,214,D.al9,null)
D.c0Q=new A.zr(!1,3,null)
D.c5c=new A.P(!0,B.y,null,null,null,null,44,B.D,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c9z=new A.P(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ccI=new A.D("Leste o QR agora",null,B.K,null,null,null,null,null,null,null)
D.ccY=new A.D("O qu\xea",null,B.K,null,null,null,null,null,null,null)
D.cdb=new A.D("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.cdh=new A.D("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.jH,null,null,null,null,null,null,null)
D.cek=new A.D("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.ceo=new A.D("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.cfb=new A.D("Ver perfil",null,B.pT,null,null,null,null,null,null,null)
D.cfG=new A.D("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cgf=new A.D("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cgA=new A.D("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cgB=new A.D("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cgZ=new A.D("Cobrar",null,B.lO,null,null,null,null,null,null,null)
D.clP=new A.D("Quem \xe9",null,B.hP,null,null,null,null,null,null,null)
D.cuI=new C.xl("Verificado",!0,null)
D.aeE=new C.xl("Por registar",!1,null)
D.cuJ=new C.xl("Sem bilhete pago",!1,null)
D.cuK=new C.xl("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eab","d6J",()=>{var w=A.Z(16)
return A.dDb(A.aY(B.bd,B.J,0.5),w,null,B.u,null,null,B.z)})})()};
(a=>{a["T+ws0FNQ0rFZUdiQOs06zKT54oA="]=a.current})($__dart_deferred_initializers__);