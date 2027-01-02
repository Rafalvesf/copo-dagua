((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cUa(d,e){return C.dYS(d,e)},
dYS(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cUa=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.R().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aI("create_pay_request",A.S(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cUa)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.cV(A.p(J.i(s,"expires_at")))
p=p==null?null:p.d8()
if(p==null)p=new A.aa(Date.now(),0,!1).dj(6e8)
v=new A.a_Q(null,new C.azy(r,q,p))
x=1
break}r=r.b(s)?A.p(J.i(s,"result")):"error"
v=new A.a_Q(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.a_Q("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cUa,w)},
cTj(d){return C.dY8(d)},
dY8(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cTj=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.R().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aI("cancel_pay_request",A.S(["p_id",d],y.N,s),s),$async$cTj)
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
return A.m($async$cTj,w)},
e0_(d,e){var x=$.R().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.Ns(0,"pay-request-"+d,B.zi).Po(new C.cWt(e),B.Id,new G.GJ(H.z6,"id",d),"public","pay_requests").Rd(0)},
cZG(d){return C.e1f(d)},
e1f(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cZG=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.R().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aI("pay_request_info",A.S(["p_code",d],y.N,q),q),$async$cZG)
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
v=new C.a8x(r,q,p,o,n)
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
return A.m($async$cZG,w)},
aoE(d){return C.dZi(d)},
dZi(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$aoE=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.R().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.fc("event-pay",d),$async$aoE)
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
return A.m($async$aoE,w)},
azy:function azy(d,e,f){this.a=d
this.b=e
this.c=f},
cWt:function cWt(d){this.a=d},
a8x:function a8x(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
d3C(d){return C.e22(d)},
e22(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$d3C=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.R().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aI("scan_qr",A.S(["p_token",b0],y.N,o),o),$async$d3C)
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
J.be(r,new C.aCn(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.y(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dN(p)
p=p===!0?"entry":"profile"}k=A.y(J.i(s,"profile_id"))
v=new C.H9(o,n,m,l,r,p,k)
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
return A.m($async$d3C,w)},
b_n(d,e){return C.e21(d,e)},
e21(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$b_n=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.R().b
p===$&&A.b()
x=10
return A.d(p.aI("scan_booking_arrival",A.S(["p_scan",d,"p_booking",e.c],r,q),q),$async$b_n)
case 10:o=g
x=8
break
case 9:p=$.R().b
p===$&&A.b()
x=11
return A.d(p.aI("scan_check_in",A.S(["p_scan",d,"p_wedding",e.b],r,q),q),$async$b_n)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.a_O(null,"error")
x=1
break}r=A.p(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cV(A.p(q==null?"":q))
q=q==null?null:q.d8()
v=new A.a_O(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.a_O(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$b_n,w)},
aCn:function aCn(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
H9:function H9(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dc_(d){return B.f.aQ(B.l.k(A.fS(d)),2,"0")+":"+B.f.aQ(B.l.k(A.fM(d)),2,"0")},
dmb(d){return new C.Ha(d,null)},
dD3(){return new C.Eq(null)},
dJS(d){return new C.Gx(d,null)},
dR2(d){var x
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
default:x=A.b_2(d)
break}return x},
dR4(d){var x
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
dR3(d){var x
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
amI:function amI(d,e){this.c=d
this.a=e},
Ik:function Ik(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Ha:function Ha(d,e){this.c=d
this.a=e},
aSL:function aSL(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cG6:function cG6(d,e){this.a=d
this.b=e},
cG7:function cG7(d,e,f){this.a=d
this.b=e
this.c=f},
cGe:function cGe(d){this.a=d},
cGd:function cGd(d){this.a=d},
cGc:function cGc(d){this.a=d},
cGb:function cGb(d){this.a=d},
cGa:function cGa(d,e){this.a=d
this.b=e},
cG8:function cG8(d,e,f){this.a=d
this.b=e
this.c=f},
cG9:function cG9(d){this.a=d},
xj:function xj(d,e,f){this.c=d
this.d=e
this.a=f},
x5:function x5(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bRY:function bRY(){},
Eq:function Eq(d){this.a=d},
aeN:function aeN(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bU4:function bU4(d,e){this.a=d
this.b=e},
bTY:function bTY(d){this.a=d},
bTZ:function bTZ(d){this.a=d},
bU_:function bU_(d,e){this.a=d
this.b=e},
bUb:function bUb(d,e){this.a=d
this.b=e},
bUa:function bUa(){},
bUc:function bUc(d,e){this.a=d
this.b=e},
bU3:function bU3(d,e){this.a=d
this.b=e},
bU9:function bU9(d){this.a=d},
bU7:function bU7(d){this.a=d},
bU8:function bU8(d,e){this.a=d
this.b=e},
bTW:function bTW(){},
bTU:function bTU(d){this.a=d},
bTV:function bTV(d){this.a=d},
bTX:function bTX(d){this.a=d},
bU2:function bU2(d){this.a=d},
bUd:function bUd(d){this.a=d},
bU0:function bU0(d){this.a=d},
bU1:function bU1(d,e){this.a=d
this.b=e},
bU6:function bU6(){},
bU5:function bU5(d){this.a=d},
Gx:function Gx(d,e){this.c=d
this.a=e},
aiT:function aiT(){this.c=this.a=this.d=null},
cuO:function cuO(d){this.a=d},
cuP:function cuP(d,e){this.a=d
this.b=e},
cuM:function cuM(d){this.a=d},
cuN:function cuN(d){this.a=d},
cuQ:function cuQ(d){this.a=d},
cuR:function cuR(d){this.a=d},
aTt:function aTt(d,e,f){this.c=d
this.d=e
this.a=f},
cHU:function cHU(d){this.a=d},
cHV:function cHV(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[86]
G=c[125]
H=c[238]
C=a.updateHolder(c[14],C)
D=c[291]
I=c[227]
K=c[292]
L=c[58]
F=c[293]
C.azy.prototype={}
C.a8x.prototype={}
C.aCn.prototype={}
C.H9.prototype={
gav(d){return this.c}}
C.amI.prototype={
t(d){var x=null
return A.x(x,this.c,B.n,x,x,$.d6l(),x,x,x,B.cv,x,x,x)}}
C.Ik.prototype={
t(d){var x=null,w=A.a([A.V(A.f(this.c,x,x,x,x,B.bX,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.f(v,x,x,x,x,B.bI,x,x))
v=this.e
if(v!=null)w.push(v)
return A.x(x,A.G(w,B.t,B.h,B.i,0,x),B.n,x,x,D.M2,x,x,x,B.eB,x,x,x)}}
C.Ha.prototype={
O(){return new C.aSL(A.H(y.N,y.R))}}
C.aSL.prototype={
M9(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$M9=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.d3C(u.a.c),$async$M9)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ad(t).yy("/u/"+A.p(s),null,y.X)
v=new A.aP($.aW,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$M9,w)},
a60(d,e){var x=e.c
return x==null?"e"+e.b:x},
ST(d,e){return this.aZ0(d,e)},
aZ0(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$ST=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cG6(u,e))
t=d.b
t.toString
x=3
return A.d(C.b_n(t,e),$async$ST)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cG7(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$ST,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.M9()
return A.cv(null,B.bt,A.bK(!0,A.av4(new C.cGe(x),w,y.A),null,B.a4,!0),!0,null)},
bj9(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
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
q=A.a([B.kr,A.b2(r,o?B.a_:B.hj,p,p,96),B.a0,A.f(v,p,p,p,p,B.hP,B.a5,p),B.N,A.f(u,p,p,p,p,D.c9y,B.a5,p)],x)
if(o)B.e.n(q,A.a([B.cV,new A.ap(A.bF(B.tZ,new C.cGc(this),p),p)],x))
return q},
b2r(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.G(A.a([new A.cn(r,44,d.d,!1,!0,s),B.a7,A.V(A.w(A.a([A.f(r,s,s,s,s,B.ky,s,s),D.ccH],x),B.F,B.h,B.i),1),B.a8,D.cuH],x),B.t,B.h,B.i,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.V,new A.d9(B.ba,s,s,A.az(new A.ap(A.hu(D.cfa,new C.cGa(this,d),A.hh(s,s,B.u,s,s,s,s,s,s,B.y,s,s,B.ci,s,B.ai,B.bb,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.amI(A.w(w,B.B,B.h,B.i),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.br,D.cdg],x))
else for(t=0;t<v.length;v.length===u||(0,A.K)(v),++t)B.e.n(w,this.baX(0,d,v[t]))
return w},
baX(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a60(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
if(q!=null)r.push(new A.M(B.mn,A.f(B.c3[A.ds(q)-1]+" "+A.aw(q)+" "+B.aU[A.aj(q)-1],n,n,n,n,B.K,n,n),n))
r.push(B.af)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.Ik("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.Ik("Pessoas",A.p(p),n,n))
q.push(new C.Ik("Chegada",n,v?new C.xj("Registada \xe0s "+C.dc_(w),!0,n):D.aeF,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.xj(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.cuI
p=v?new C.xj("Registada \xe0s "+C.dc_(w),!0,n):D.aeF
B.e.n(r,A.a([new C.Ik("Bilhete",n,q,n),new C.Ik("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.M(B.k1,A.f(t,n,n,n,n,B.kx,n,n),n))
i=A.a([B.br,i,B.ao,new C.amI(A.w(r,B.B,B.h,B.i),n)],x)
if(s||k)i.push(B.V)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cG8(o,e,f):n
if(r===m)r=B.zN
else r=A.f(k?"Registar chegada":"Registar entrada",n,n,n,n,B.lM,n,n)
t.push(A.V(A.az(new A.ap(A.bF(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.ag)
x.push(A.V(A.az(new A.ap(A.hu(D.cgY,new C.cG9(o),A.hh(n,n,B.u,n,n,n,n,n,n,B.y,n,n,n,n,B.ai,B.bb,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.G(t,B.t,B.h,B.i,0,n))
return i}}
C.xj.prototype={
t(d){var x=null,w=this.d,v=w?B.dW:B.eS,u=A.a0(999)
return A.x(x,A.f(this.c,x,x,x,x,A.aK(x,x,w?B.dY:B.c9,x,x,x,x,x,x,x,x,12,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.n,x,x,new A.Q(v,x,x,u,x,x,B.z),x,x,x,B.e0,x,x,x)}}
C.x5.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.lE:A.f(x.c,w,w,w,w,B.f4,w,w)
if(x.e)v=new A.ap(A.hu(u,x.d,A.hh(w,w,B.u,w,w,w,w,w,w,B.y,w,w,w,w,B.ai,B.bb,w,w,w,w)),w)
else{v=v?new C.bRY():x.d
v=new A.ap(A.bF(u,v,A.cc(B.R,B.y.co(0.35),B.u,B.u,w,w,B.ai,w,w,w)),w)}return A.az(v,52,1/0)}}
C.Eq.prototype={
O(){return new C.aeN(new A.aL(B.at,$.ab()))}}
C.aeN.prototype={
m(){this.Wm()
var x=this.e
x.a0$=$.ab()
x.X$=0
this.a8()},
Wm(){var x,w=this,v=w.y
if(v!=null){x=$.R().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.yB(v)}w.y=null
v=w.z
if(v!=null)v.au(0)
v=w.Q
if(v!=null)v.au(0)},
bj4(d){this.p(new C.bU4(this,d))},
SU(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$SU=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bTY(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cUa(s,t.length===0?null:t),$async$SU)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bTZ(u))
q=r.b
if(q==null){s=r.a
v=u.bou(s==null?"error":s)
x=1
break}u.p(new C.bU_(u,q))
u.bsr(q)
case 1:return A.l(v,w)}})
return A.m($async$SU,w)},
bsr(d){var x=this
x.Wm()
x.y=C.e0_(d.a,x.gbeG())
x.z=A.qw(B.hn,new C.bUb(x,d))
x.Q=A.qw(B.vB,new C.bUc(x,d))},
a6K(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bU3(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.au(0)
x=w.Q
if(x!=null)x.au(0)}},
bou(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hn(!0,new C.bU9(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.R(y.q).f.a3(A.c5(w,w,w,w,w,B.x,w,A.f(x,w,w,w,w,w,w,w),w,B.W,w,w,w,w,w,w,w,w,w,w))},
E4(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$E4=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.hn(!0,new C.bTW(),t,y.x),$async$E4)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cTj(s.a),$async$E4)
case 6:if(u.c==null){x=1
break}case 4:u.Wm()
u.p(new C.bTX(u))
case 1:return A.l(v,w)}})
return A.m($async$E4,w)},
ar7(){this.Wm()
this.p(new C.bU2(this))},
an5(){var x,w=this
if(w.r!=null)if(w.w==="open")w.E4()
else w.ar7()
else{x=w.c
x.toString
A.ak(x,!1).iX()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.iU(B.l6,!1,x.gb2o(),"Voltar"),s=A.f(u?"Cobrar":"QR para pagar",w,w,w,w,B.hP,w,w)
return A.btH(u,A.cv(w,B.bt,A.bK(!0,new A.M(K.DW,A.w(A.a([new A.d9(B.ba,w,w,t,w),B.V,s,B.br,A.V(u?x.bb7():x.bjC(v),1)],y.p),B.B,B.h,B.i),w),w,B.a4,!0),!0,w),new C.bUd(x),y.K)},
bb7(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bU0(o),j=$.d6l(),i=y.p
j=A.x(n,A.w(A.a([A.f(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.K,B.a5,n),B.af,A.bt(n,n,n,A.f(E.cUD(m),n,n,n,n,D.c5c,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.ac,n)],i),B.t,B.h,B.i),B.n,n,n,j,n,n,n,D.aud,n,n,n)
m=A.a0(999)
x=A.aY(B.bg,B.J,0.5)
m=A.a([j,B.af,A.x(n,A.G(A.a([D.ccX,B.ag,A.V(A.cy(n,B.a9,!1,n,!0,B.x,n,A.cE(),o.e,n,n,n,n,n,2,D.aHz,B.a3,!0,n,!0,n,!1,n,B.aF,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.as,n,n,n,n,n,n,n,n,n,n,n,B.lL,!0,B.az,n,B.hN,n,n,n,n),1)],i),B.t,B.h,B.i,0,n),B.n,n,n,new A.Q(B.u,n,x,m,n,n,B.z),n,44,n,B.ci,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bEs[w]
x=B.e.gI(v)==="1"?16:10
u=A.a([],i)
for(t=A.d1(v,0,j),s=J.ah(t.a),r=t.b,t=new A.ba(s,r,A.v(t).i("ba<1>"));t.q();){q=t.c
q=q>=0?new A.T(r+q,s.gD(s)):A.ag(A.bI())
p=A.a([],i)
if(q.a>0)p.push(B.ag)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bJ(n,x,n,n),A.G(u,B.t,B.h,B.i,0,n)],i))}m=A.V(A.dc(m,n,B.a4,n,!1,!1),1)
j=o.f
return A.w(A.a([m,B.V,new C.x5("Mostrar o QR para pagar",l?o.gan6():n,!1,j,n)],i),B.B,B.h,B.i)},
bjC(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.cc(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.l.aO(h,1e6)
w=""+B.l.aO(x,60)+":"+B.f.aQ(B.l.k(B.l.aA(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.T("Pago \xe0s "+C.dc_(h==null?new A.aa(Date.now(),0,!1):h),!0)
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
h=new C.bU6()
q=j.c
q.toString
q=A.mP(q,!1).a1(0,$.b8(),y.D).b
p=q==null?i:q.x
q=$.d6l()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.f(B.f.B(p),i,i,i,i,B.ky,B.a5,i))
n.push(new A.M(B.mn,A.f(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.K,B.a5,i),i))
n.push(B.V)
if(g)n.push(D.c01)
else{m=A.a0(16)
l=A.aY(B.bg,B.J,0.5)
k=f?1:0.15
n.push(A.x(i,A.f4(A.bvk(B.u,A.kz("/pagar/"+d.b),B.z9,B.za,B.a4,"QR para pagar "+E.cUD(j.d),186),k),B.n,i,i,new A.Q(B.u,i,l,m,i,i,B.z),i,i,i,B.cv,i,i,i))}n.push(B.V)
n.push(A.f(E.cUD(j.d),i,i,i,i,B.hP,i,i))
n.push(B.aB)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.f(m,i,i,i,i,B.K,B.a5,i))
if(f)B.e.n(n,A.a([B.af,D.cuJ],o))
q=A.x(i,A.w(n,B.t,B.h,B.i),B.n,i,i,q,i,i,i,B.cv,i,i,i)
n=A.bt(i,i,i,h.$2("Estado",new C.xj(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.ac,i)
h=A.a([A.V(A.dc(A.a([q,B.aE,n,h.$2("Expira em",A.f(f?w:"\u2014",i,i,i,i,B.bI,i,i))],o),i,B.a4,i,!1,!1),1),B.V],o)
if(f)h.push(new C.x5("Cancelar cobran\xe7a",j.gb2p(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.x5("Nova cobran\xe7a",j.gbd7(),!1,!1,i),B.af,new C.x5("Fechar",new C.bU5(j),!0,!1,i)],o))
else h.push(new C.x5("Mostrar outro QR",j.gan6(),!1,j.f,i))
return A.w(h,B.B,B.h,B.i)}}
C.Gx.prototype={
O(){return new C.aiT()}}
C.aiT.prototype={
af(){this.aq()
this.JP()},
JP(){var x=0,w=A.n(y.H),v=this,u
var $async$JP=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.cuO(v))
x=2
return A.d(C.cZG(v.a.c),$async$JP)
case 2:u=e
if(v.c!=null)v.p(new C.cuP(v,u))
return A.l(null,w)}})
return A.m($async$JP,w)},
aWw(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.oR("",d.c,"pay_request",d.d/100,x,x,new C.cuM(this),!1,new C.cuN(d),B.Xp,x,w,C.dZl(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.Wm(this.aWw(t),u)
x=s?"Pagar":C.dR4(t.a)
if(s)s=D.aKV
else{s=t.a
w=y.p
v=A.a([A.c7(A.EU(s==="paid"?B.fX:B.ok,3,u,120),u,u),B.V,A.f(C.dR3(s),u,u,u,u,B.jD,B.a5,u),B.bd],w)
if(s==="error")B.e.n(v,A.a([new C.x5("Tentar outra vez",this.gb2q(),!1,!1,u),B.af,new C.x5("Fechar",new C.cuQ(d),!0,!1,u)],w))
else v.push(new C.x5("OK",new C.cuR(d),!1,!1,u))
s=v}return new C.aTt(x,s,u)}}
C.aTt.prototype={
t(d){var x=null,w=A.aN(d,x,y.w).w,v=A.V(A.d2(B.bw,x,B.a3,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cHU(d),x,x,x,x,x,x,!1,B.b_),1),u=y.p,t=A.a([A.c7(A.x(x,x,B.n,x,x,new A.Q(F.Ni,x,x,A.a0(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aE,A.G(A.a([A.V(A.f(this.c,x,x,x,x,B.b0,x,x),1),A.iU(B.hz,!1,new C.cHV(d),"Fechar")],u),B.t,B.h,B.i,0,x),B.a0],u)
B.e.n(t,this.d)
return A.i3(!1,B.aL,!0,x,A.w(A.a([v,A.x(x,A.w(t,B.B,B.h,B.I),B.n,x,x,F.M7,x,x,x,new A.Z(20,10,20,20+w.r.d),x,x,1/0)],u),B.t,B.jr,B.i),B.n,x,0,x,x,x,x,x,B.h4)}}
var z=a.updateTypes(["F<~>()","~()","E(L,lt<H9>)","~(c)","c(c)"])
C.cWt.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:136}
C.cG6.prototype={
$0(){var x=this.a
return x.f=x.a60(0,this.b)},
$S:0}
C.cG7.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a60(0,this.b),this.c)},
$S:0}
C.cGe.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.c0Q
x=y.p
w=A.a([A.G(A.a([A.iU(B.l6,!1,new C.cGd(d),"Voltar")],x),B.t,B.h,B.i,0,null)],x)
v=u.a==="ok"
if(v)B.e.n(w,A.a([B.V,D.clO,B.br],x))
else w.push(B.a0)
x=this.a
if(!v)B.e.n(w,x.bj9(u))
else B.e.n(w,x.b2r(u))
return A.dc(w,null,B.Pk,null,!1,!1)},
$S:z+2}
C.cGd.prototype={
$0(){return A.ak(this.a,!1).iX()},
$S:0}
C.cGc.prototype={
$0(){var x=this.a
return x.p(new C.cGb(x))},
$S:0}
C.cGb.prototype={
$0(){var x=this.a
return x.d=x.M9()},
$S:0}
C.cGa.prototype={
$0(){var x=this.a.c
x.toString
return A.ad(x).ah("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cG8.prototype={
$0(){return this.a.ST(this.b,this.c)},
$S:0}
C.cG9.prototype={
$0(){var x=this.a.c
x.toString
return A.ad(x).ah("/cobrar",null,y.X)},
$S:0}
C.bRY.prototype={
$0(){},
$S:0}
C.bU4.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.l.aO(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dq(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bTY.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bTZ.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bU_.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bUb.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.fI(new A.aa(Date.now(),0,!1)))x.a6K("expired")
else x.p(new C.bUa())},
$S:60}
C.bUa.prototype={
$0(){},
$S:0}
C.bUc.prototype={
$1(d){return this.aHP(d)},
aHP(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.aoE(A.S(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.i(t,"state"),"paid"))s.a6K("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:521}
C.bU3.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bU9.prototype={
$1(d){var x=null
return new A.fa(D.cda,D.cgA,A.a([new A.ap(A.d_(B.np,x,x,new C.bU7(d),x,x),x),new A.ap(A.bF(D.cen,new C.bU8(this.a,d),x),x)],y.p),x)},
$S:21}
C.bU7.prototype={
$0(){return A.ak(this.a,!1).bq()},
$S:0}
C.bU8.prototype={
$0(){A.ak(this.b,!1).bq()
var x=this.a.c
x.toString
A.ad(x).ah("/partner-payments/setup",null,y.X)},
$S:0}
C.bTW.prototype={
$1(d){var x=null
return new A.fa(D.cge,D.cfF,A.a([new A.ap(A.d_(D.cgz,x,x,new C.bTU(d),x,x),x),new A.ap(A.bF(D.cej,new C.bTV(d),x),x)],y.p),x)},
$S:21}
C.bTU.prototype={
$0(){return A.ak(this.a,!1).al(!1)},
$S:0}
C.bTV.prototype={
$0(){return A.ak(this.a,!1).al(!0)},
$S:0}
C.bTX.prototype={
$0(){return this.a.r=null},
$S:0}
C.bU2.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.j8(0,B.ku)},
$S:0}
C.bUd.prototype={
$2(d,e){if(!d)this.a.an5()},
$S:178}
C.bU0.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a0(16),t=A.a0(16)
return A.V(A.bt(x,!0,x,A.i3(!1,B.aL,!0,x,A.fB(!1,t,!0,A.az(A.c7(w?D.aGn:A.f(d,x,x,x,x,B.no,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bU1(this.a,d),x,x,x,x,x,x,x),B.n,B.u,0,x,x,new A.fN(u,D.LQ),x,x,B.dm),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.ac,x),1)},
$S:128}
C.bU1.prototype={
$0(){return this.a.bj4(this.b)},
$S:0}
C.bU6.prototype={
$2(d,e){var x=null
return A.x(x,A.G(A.a([A.V(A.f(d,x,x,x,x,B.bX,x,x),1),e],y.p),B.t,B.h,B.i,0,x),B.n,x,x,D.M2,x,x,x,B.cf,x,x,x)},
$S:1452}
C.bU5.prototype={
$0(){var x=this.a.c
x.toString
return A.ak(x,!1).iX()},
$S:0}
C.cuO.prototype={
$0(){return this.a.d=null},
$S:0}
C.cuP.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cuM.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aI7(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aI7(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.aoE(A.S(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a7(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.alz)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b4H(A.p(t)))
v=A.cZH(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:142}
C.cuN.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.px
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.aoE(A.S(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.T(r.o(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1453}
C.cuQ.prototype={
$0(){return A.hW(this.a,!0)},
$S:0}
C.cuR.prototype={
$0(){return A.hW(this.a,!0)},
$S:0}
C.cHU.prototype={
$0(){return A.hW(this.a,!0)},
$S:0}
C.cHV.prototype={
$0(){return A.hW(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dZl","dR2",4)
var u
w(u=C.aeN.prototype,"gan6","SU",0)
v(u,"gbeG","a6K",3)
w(u,"gb2p","E4",0)
w(u,"gbd7","ar7",1)
w(u,"gb2o","an5",1)
w(C.aiT.prototype,"gb2q","JP",0)})();(function inheritance(){var x=a.inheritMany
x(A.O,[C.azy,C.a8x,C.aCn,C.H9])
x(A.bA,[C.cWt,C.bUb,C.bUc,C.bU9,C.bTW,C.bU0,C.cuM])
x(A.E,[C.amI,C.Ik,C.xj,C.x5,C.aTt])
x(A.I,[C.Ha,C.Eq,C.Gx])
x(A.Y,[C.aSL,C.aeN,C.aiT])
x(A.bQ,[C.cG6,C.cG7,C.cGd,C.cGc,C.cGb,C.cGa,C.cG8,C.cG9,C.bRY,C.bU4,C.bTY,C.bTZ,C.bU_,C.bUa,C.bU3,C.bU7,C.bU8,C.bTU,C.bTV,C.bTX,C.bU2,C.bU1,C.bU5,C.cuO,C.cuP,C.cuN,C.cuQ,C.cuR,C.cHU,C.cHV])
x(A.cs,[C.cGe,C.bUd,C.bU6])})()
A.bz(b.typeUniverse,JSON.parse('{"amI":{"E":[],"e":[],"h":[]},"Ik":{"E":[],"e":[],"h":[]},"Ha":{"I":[],"e":[],"h":[]},"aSL":{"Y":["Ha"]},"xj":{"E":[],"e":[],"h":[]},"x5":{"E":[],"e":[],"h":[]},"Eq":{"I":[],"e":[],"h":[]},"aeN":{"Y":["Eq"]},"Gx":{"I":[],"e":[],"h":[]},"aiT":{"Y":["Gx"]},"aTt":{"E":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cH"),E:x("r<aCn>"),s:x("r<c>"),p:x("r<e>"),P:x("a3<c,@>"),f:x("a3<@,@>"),w:x("dI"),K:x("O"),y:x("a8x"),m:x("oS"),k:x("+(c,bl)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,azy?)"),A:x("H9"),N:x("c"),v:x("aP<H9>"),q:x("dm"),x:x("A"),z:x("@"),g:x("t<@>?"),X:x("O?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.LQ=new A.bf(B.bg,0.5,B.J,-1)
D.ahg=new A.dR(D.LQ,B.ab,B.ab,B.ab)
D.M2=new A.Q(null,null,D.ahg,null,null,null,B.z)
D.alz=new A.Ev("invalid_state")
D.aud=new A.Z(14,18,14,18)
D.aEb=new A.b3(57483,"HeroiconsSolid",null,!1)
D.aGn=new A.b_(D.aEb,22,B.y,null,null,null)
D.aHz=new A.dH(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aJ,null,null,B.aJ,B.aJ,!0,null,null,null,null)
D.c0u=new A.lh(40,40,20,B.u,0,null)
D.c0n=new A.lh(null,32,12,B.u,1,null)
D.aBV=new A.bv(1,B.ak,D.c0n,null)
D.byY=x([D.c0u,B.a7,D.aBV],y.p)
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
D.a3N=new C.a8x("error",null,"",0,null)
D.bTN=new A.T("Cancelado",!1)
D.bTW=new A.T("Expirou",!1)
D.bVj=new A.T("\xc0 espera\u2026",!1)
D.bVT=new A.bX(I.ld,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bWi=new A.bX(B.fZ,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bWx=new A.bX(B.oI,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bWA=new A.bX(B.F9,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bBB=x([],y.E)
D.Iy=new C.H9("error",null,null,null,D.bBB,"entry",null)
D.awx=new A.ni(B.fX,150,3,null,null)
D.ala=new A.ei(B.E,null,null,D.awx,null)
D.c01=new A.bJ(null,214,D.ala,null)
D.c0Q=new A.zp(!1,3,null)
D.c5c=new A.P(!0,B.y,null,null,null,null,44,B.D,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c9y=new A.P(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ccH=new A.D("Leste o QR agora",null,B.K,null,null,null,null,null,null,null)
D.ccX=new A.D("O qu\xea",null,B.K,null,null,null,null,null,null,null)
D.cda=new A.D("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.cdg=new A.D("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.jF,null,null,null,null,null,null,null)
D.cej=new A.D("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.cen=new A.D("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.cfa=new A.D("Ver perfil",null,B.pQ,null,null,null,null,null,null,null)
D.cfF=new A.D("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cge=new A.D("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cgz=new A.D("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cgA=new A.D("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cgY=new A.D("Cobrar",null,B.lM,null,null,null,null,null,null,null)
D.clO=new A.D("Quem \xe9",null,B.hP,null,null,null,null,null,null,null)
D.cuH=new C.xj("Verificado",!0,null)
D.aeF=new C.xj("Por registar",!1,null)
D.cuI=new C.xj("Sem bilhete pago",!1,null)
D.cuJ=new C.xj("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e9N","d6l",()=>{var w=A.a0(16)
return A.dCO(A.aY(B.bg,B.J,0.5),w,null,B.u,null,null,B.z)})})()};
(a=>{a["k0TNSvpEuz3EMLpTdPAGfXPhicc="]=a.current})($__dart_deferred_initializers__);