((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cZv(d,e){return C.e4t(d,e)},
e4t(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cZv=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("create_pay_request",A.T(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cZv)
case 7:s=g
r=y.f
if(r.b(s)&&J.p(J.i(s,"result"),"ok")){r=A.o(J.i(s,"id"))
q=A.o(J.i(s,"code"))
p=A.cw(A.o(J.i(s,"expires_at")))
p=p==null?null:p.ci()
if(p==null)p=new A.a9(Date.now(),0,!1).di(6e8)
v=new A.a0y(null,new C.aAH(r,q,p))
x=1
break}r=r.b(s)?A.o(J.i(s,"result")):"error"
v=new A.a0y(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.a0y("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cZv,w)},
cYz(d){return C.e3K(d)},
e3K(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cYz=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.Q().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aF("cancel_pay_request",A.T(["p_id",d],y.N,s),s),$async$cYz)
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
return A.m($async$cYz,w)},
e6A(d,e){var x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.O1(0,"pay-request-"+d,B.zF).Q_(new C.d0P(e),B.ID,new G.Hb(H.zs,"id",d),"public","pay_requests").RS(0)},
d4n(d){return C.e7T(d)},
e7T(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$d4n=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("pay_request_info",A.T(["p_code",d],y.N,q),q),$async$d4n)
case 7:s=f
if(!y.f.b(s)){v=D.a4j
x=1
break}r=A.o(J.i(s,"result"))
q=A.y(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.o(p==null?"":p)
o=A.az(J.i(s,"amount_cents"))
o=o==null?null:B.j.H(o)
if(o==null)o=0
n=A.y(J.i(s,"description"))
v=new C.a9m(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a4j
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$d4n,w)},
apC(d){return C.e4U(d)},
e4U(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$apC=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f5("event-pay",d),$async$apC)
case 7:s=f
r=s.a
o=y.N
n=y.z
o=y.f.b(r)?J.hf(r,o,n):A.T(["error","unknown_error"],o,n)
v=o
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.aa(l)
if(o instanceof A.oY){q=o
p=q.b
o=y.N
n=y.z
o=y.f.b(p)?J.hf(p,o,n):A.T(["error","unknown_error"],o,n)
v=o
x=1
break}else{o=A.T(["error","network"],y.N,y.z)
v=o
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$apC,w)},
aAH:function aAH(d,e,f){this.a=d
this.b=e
this.c=f},
d0P:function d0P(d){this.a=d},
a9m:function a9m(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
d9u(d){return C.e8H(d)},
e8H(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$d9u=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aF("scan_qr",A.T(["p_token",b0],y.N,o),o),$async$d9u)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.IY
x=1
break}o=A.o(J.i(s,"result"))
n=A.y(J.i(s,"scan_id"))
m=A.y(J.i(s,"name"))
l=A.y(J.i(s,"avatar_url"))
r=A.a([],y.E)
k=y.g
j=k.a(J.i(s,"items"))
j=J.ab(j==null?B.ak:j)
while(j.q()){q=j.gC(j)
if(p.b(q)){i=q
h=J.a7(i)
g=h.h(i,"ticket")
f=A.o(h.h(i,"kind"))
e=A.o(h.h(i,"wedding_id"))
d=A.y(h.h(i,"booking_id"))
a0=h.h(i,"event")
a0=A.o(a0==null?"Evento":a0)
a1=h.h(i,"date")
a1=A.cw(A.o(a1==null?"":a1))
a2=A.y(h.h(i,"booking_number"))
a3=A.az(h.h(i,"people"))
a3=a3==null?null:B.j.H(a3)
a4=J.p(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.y(J.i(g,"status")):null
if(a5){a5=A.az(J.i(g,"quantity"))
a5=a5==null?null:B.j.H(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cw(A.o(a7==null?"":a7))
a7=a7==null?null:a7.ci()
J.p(h.h(i,"can_charge"),!0)
J.b6(r,new C.aDx(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.y(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dS(p)
p=p===!0?"entry":"profile"}k=A.y(J.i(s,"profile_id"))
v=new C.HC(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.aa(a9) instanceof A.cM){v=D.IY
x=1
break}else{v=D.IY
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$d9u,w)},
b0X(d,e){return C.e8G(d,e)},
e8G(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$b0X=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.Q().b
p===$&&A.b()
x=10
return A.d(p.aF("scan_booking_arrival",A.T(["p_scan",d,"p_booking",e.c],r,q),q),$async$b0X)
case 10:o=g
x=8
break
case 9:p=$.Q().b
p===$&&A.b()
x=11
return A.d(p.aF("scan_check_in",A.T(["p_scan",d,"p_wedding",e.b],r,q),q),$async$b0X)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.a0w(null,"error")
x=1
break}r=A.o(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cw(A.o(q==null?"":q))
q=q==null?null:q.ci()
v=new A.a0w(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.a0w(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$b0X,w)},
aDx:function aDx(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
HC:function HC(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dhX(d){return B.f.aP(B.l.k(A.fh(d)),2,"0")+":"+B.f.aP(B.l.k(A.f9(d)),2,"0")},
dso(d){return new C.HD(d,null)},
dJv(){return new C.EQ(null)},
dQp(d){return new C.H_(d,null)},
dXB(d){var x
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
default:x=A.b0u(d)
break}return x},
dXD(d){var x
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
dXC(d){var x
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
anG:function anG(d,e){this.c=d
this.a=e},
IL:function IL(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
HD:function HD(d,e){this.c=d
this.a=e},
aU7:function aU7(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cKq:function cKq(d,e){this.a=d
this.b=e},
cKr:function cKr(d,e,f){this.a=d
this.b=e
this.c=f},
cKy:function cKy(d){this.a=d},
cKx:function cKx(d){this.a=d},
cKw:function cKw(d){this.a=d},
cKv:function cKv(d){this.a=d},
cKu:function cKu(d,e){this.a=d
this.b=e},
cKs:function cKs(d,e,f){this.a=d
this.b=e
this.c=f},
cKt:function cKt(d){this.a=d},
xE:function xE(d,e,f){this.c=d
this.d=e
this.a=f},
xq:function xq(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bUf:function bUf(){},
EQ:function EQ(d){this.a=d},
afG:function afG(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bWo:function bWo(d,e){this.a=d
this.b=e},
bWh:function bWh(d){this.a=d},
bWi:function bWi(d){this.a=d},
bWj:function bWj(d,e){this.a=d
this.b=e},
bWv:function bWv(d,e){this.a=d
this.b=e},
bWu:function bWu(){},
bWw:function bWw(d,e){this.a=d
this.b=e},
bWn:function bWn(d,e){this.a=d
this.b=e},
bWt:function bWt(d){this.a=d},
bWr:function bWr(d){this.a=d},
bWs:function bWs(d,e){this.a=d
this.b=e},
bWf:function bWf(){},
bWd:function bWd(d){this.a=d},
bWe:function bWe(d){this.a=d},
bWg:function bWg(d){this.a=d},
bWm:function bWm(d){this.a=d},
bWx:function bWx(d){this.a=d},
bWk:function bWk(d){this.a=d},
bWl:function bWl(d,e){this.a=d
this.b=e},
bWq:function bWq(){},
bWp:function bWp(d){this.a=d},
H_:function H_(d,e){this.c=d
this.a=e},
ajO:function ajO(){this.c=this.a=this.d=null},
cyF:function cyF(d){this.a=d},
cyG:function cyG(d,e){this.a=d
this.b=e},
cyD:function cyD(d){this.a=d},
cyE:function cyE(d){this.a=d},
cyH:function cyH(d){this.a=d},
cyI:function cyI(d){this.a=d},
aUQ:function aUQ(d,e,f){this.c=d
this.d=e
this.a=f},
cN3:function cN3(d){this.a=d},
cN4:function cN4(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[92]
G=c[132]
H=c[256]
C=a.updateHolder(c[14],C)
D=c[312]
I=c[245]
K=c[313]
L=c[60]
F=c[314]
C.aAH.prototype={}
C.a9m.prototype={}
C.aDx.prototype={}
C.HC.prototype={
gaw(d){return this.c}}
C.anG.prototype={
t(d){var x=null
return A.v(x,this.c,B.m,x,x,$.dcg(),x,x,x,B.cy,x,x,x)}}
C.IL.prototype={
t(d){var x=null,w=A.a([A.U(A.f(this.c,x,x,x,x,B.c0,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.f(v,x,x,x,x,B.bs,x,x))
v=this.e
if(v!=null)w.push(v)
return A.v(x,A.B(w,B.t,B.h,B.i,0,x),B.m,x,x,D.Mx,x,x,x,B.ew,x,x,x)}}
C.HD.prototype={
P(){return new C.aU7(A.I(y.N,y.R))}}
C.aU7.prototype={
MJ(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$MJ=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.d9u(u.a.c),$async$MJ)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ac(t).yQ("/u/"+A.o(s),null,y.X)
v=new A.aQ($.aY,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$MJ,w)},
a6T(d,e){var x=e.c
return x==null?"e"+e.b:x},
Tz(d,e){return this.b_K(d,e)},
b_K(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Tz=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.n(new C.cKq(u,e))
t=d.b
t.toString
x=3
return A.d(C.b0X(t,e),$async$Tz)
case 3:s=g
if(u.c==null){x=1
break}u.n(new C.cKr(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$Tz,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.MJ()
return A.cu(null,B.br,A.bM(!0,A.aw9(new C.cKy(x),w,y.A),null,B.a3,!0),!0,null)},
blp(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bXV
break
case"own_code":x=D.bY9
break
case"not_found":x=D.bXv
break
default:x=D.bYc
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
q=A.a([B.lS,A.b2(r,o?B.Z:B.hx,p,p,96),B.a1,A.f(v,p,p,p,p,B.hp,B.a6,p),B.N,A.f(u,p,p,p,p,D.cbs,B.a6,p)],x)
if(o)B.e.m(q,A.a([B.cC,new A.aq(A.bE(B.uk,new C.cKw(this),p),p)],x))
return q},
b4p(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.B(A.a([new A.co(r,44,d.d,!1,!0,s),B.a5,A.U(A.x(A.a([A.f(r,s,s,s,s,B.kL,s,s),D.ceF],x),B.A,B.h,B.i),1),B.a8,D.cxb],x),B.t,B.h,B.i,0,s)],x)
if(d.r!=null)B.e.m(w,A.a([B.V,new A.d3(B.b6,s,s,A.aB(new A.aq(A.fL(D.chi,new C.cKu(this,d),A.fC(s,s,B.u,s,s,s,s,s,s,B.z,s,s,B.ck,s,B.aj,B.bd,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.anG(A.x(w,B.C,B.h,B.i),s)],x)
v=d.e
u=v.length
if(u===0)B.e.m(w,A.a([B.bu,D.cfi],x))
else for(t=0;t<v.length;v.length===u||(0,A.H)(v),++t)B.e.m(w,this.bd0(0,d,v[t]))
return w},
bd0(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a6T(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
s=i}i=A.f(k?"A TUA MARCA\xc7\xc3O":"ENTRADA NO TEU EVENTO",n,n,n,n,B.aE,n,n)
x=y.p
r=A.a([A.f(f.d,n,n,n,n,B.kL,n,n)],x)
q=f.e
if(q!=null)r.push(new A.M(B.os,A.f(B.bZ[A.de(q)-1]+" "+A.at(q)+" "+B.aI[A.aj(q)-1],n,n,n,n,B.J,n,n),n))
r.push(B.af)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.IL("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.IL("Pessoas",A.o(p),n,n))
q.push(new C.IL("Chegada",n,v?new C.xE("Registada \xe0s "+C.dhX(w),!0,n):D.afh,n))
B.e.m(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.xE(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.cxc
p=v?new C.xE("Registada \xe0s "+C.dhX(w),!0,n):D.afh
B.e.m(r,A.a([new C.IL("Bilhete",n,q,n),new C.IL("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.M(B.ke,A.f(t,n,n,n,n,B.kI,n,n),n))
i=A.a([B.bu,i,B.am,new C.anG(A.x(r,B.C,B.h,B.i),n)],x)
if(s||k)i.push(B.V)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cKs(o,e,f):n
if(r===m)r=B.A9
else r=A.f(k?"Registar chegada":"Registar entrada",n,n,n,n,B.jQ,n,n)
t.push(A.U(A.aB(new A.aq(A.bE(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.ag)
x.push(A.U(A.aB(new A.aq(A.fL(D.cjb,new C.cKt(o),A.fC(n,n,B.u,n,n,n,n,n,n,B.z,n,n,n,n,B.aj,B.bd,n,n,n,n)),n),44,n),1))
B.e.m(t,x)}i.push(A.B(t,B.t,B.h,B.i,0,n))
return i}}
C.xE.prototype={
t(d){var x=null,w=this.d,v=w?B.e3:B.eZ,u=A.Y(999)
return A.v(x,A.f(this.c,x,x,x,x,A.aK(x,x,w?B.e5:B.cd,x,x,x,x,x,x,x,x,12,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.m,x,x,new A.N(v,x,x,u,x,x,B.y),x,x,x,B.e8,x,x,x)}}
C.xq.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.lR:A.f(x.c,w,w,w,w,B.f8,w,w)
if(x.e)v=new A.aq(A.fL(u,x.d,A.fC(w,w,B.u,w,w,w,w,w,w,B.z,w,w,w,w,B.aj,B.bd,w,w,w,w)),w)
else{v=v?new C.bUf():x.d
v=new A.aq(A.bE(u,v,A.c8(B.P,B.z.ct(0.35),B.u,B.u,w,w,B.aj,w,w,w)),w)}return A.aB(v,52,1/0)}}
C.EQ.prototype={
P(){return new C.afG(new A.aP(B.aw,$.ad()))}}
C.afG.prototype={
p(){this.Xi()
var x=this.e
x.a_$=$.ad()
x.W$=0
this.a7()},
Xi(){var x,w=this,v=w.y
if(v!=null){x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.yT(v)}w.y=null
v=w.z
if(v!=null)v.av(0)
v=w.Q
if(v!=null)v.av(0)},
blk(d){this.n(new C.bWo(this,d))},
TA(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$TA=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.n(new C.bWh(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cZv(s,t.length===0?null:t),$async$TA)
case 3:r=e
if(u.c==null){x=1
break}u.n(new C.bWi(u))
q=r.b
if(q==null){s=r.a
v=u.bqP(s==null?"error":s)
x=1
break}u.n(new C.bWj(u,q))
u.buP(q)
case 1:return A.l(v,w)}})
return A.m($async$TA,w)},
buP(d){var x=this
x.Xi()
x.y=C.e6A(d.a,x.gbgS())
x.z=A.qM(B.hB,new C.bWv(x,d))
x.Q=A.qM(B.vZ,new C.bWw(x,d))},
a7G(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.n(new C.bWn(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.av(0)
x=w.Q
if(x!=null)x.av(0)}},
bqP(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.ht(!0,new C.bWt(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.S(y.q).f.a2(A.c6(w,w,w,w,w,B.x,w,A.f(x,w,w,w,w,w,w,w),w,B.X,w,w,w,w,w,w,w,w,w,w))},
En(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$En=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.ht(!0,new C.bWf(),t,y.x),$async$En)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cYz(s.a),$async$En)
case 6:if(u.c==null){x=1
break}case 4:u.Xi()
u.n(new C.bWg(u))
case 1:return A.l(v,w)}})
return A.m($async$En,w)},
asq(){this.Xi()
this.n(new C.bWm(this))},
aoh(){var x,w=this
if(w.r!=null)if(w.w==="open")w.En()
else w.asq()
else{x=w.c
x.toString
A.ai(x,!1).j_()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.iZ(B.lk,!1,x.gb4m(),"Voltar"),s=A.f(u?"Cobrar":"QR para pagar",w,w,w,w,B.hp,w,w)
return A.bw2(u,A.cu(w,B.br,A.bM(!0,new A.M(K.El,A.x(A.a([new A.d3(B.b6,w,w,t,w),B.V,s,B.bu,A.U(u?x.bdb():x.blS(v),1)],y.p),B.C,B.h,B.i),w),w,B.a3,!0),!0,w),new C.bWx(x),y.K)},
bdb(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bWk(o),j=$.dcg(),i=y.p
j=A.v(n,A.x(A.a([A.f(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.J,B.a6,n),B.af,A.bx(n,n,n,A.f(E.cZW(m),n,n,n,n,D.c7_,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.ae,n)],i),B.t,B.h,B.i),B.m,n,n,j,n,n,n,D.auX,n,n,n)
m=A.Y(999)
x=A.aX(B.be,B.K,0.5)
m=A.a([j,B.af,A.v(n,A.B(A.a([D.ceV,B.ag,A.U(A.cz(n,B.ad,!1,n,!0,B.x,n,A.cA(),o.e,n,n,n,n,n,2,D.aIx,B.a2,!0,n,!0,n,!1,n,B.aG,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ar,n,n,n,n,n,n,n,n,n,n,n,B.lZ,!0,B.aA,n,B.i_,n,n,n,n),1)],i),B.t,B.h,B.i,0,n),B.m,n,n,new A.N(B.u,n,x,m,n,n,B.y),n,44,n,B.ck,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bFC[w]
x=B.e.gI(v)==="1"?16:10
u=A.a([],i)
for(t=A.cH(v,0,j),s=J.ab(t.a),r=t.b,t=new A.b1(s,r,A.w(t).i("b1<1>"));t.q();){q=t.c
q=q>=0?new A.S(r+q,s.gC(s)):A.af(A.by())
p=A.a([],i)
if(q.a>0)p.push(B.ag)
p.push(k.$1(q.b))
B.e.m(u,p)}B.e.m(m,A.a([new A.bG(n,x,n,n),A.B(u,B.t,B.h,B.i,0,n)],i))}m=A.U(A.db(m,n,B.a3,n,!1,!1),1)
j=o.f
return A.x(A.a([m,B.V,new C.xq("Mostrar o QR para pagar",l?o.gaoi():n,!1,j,n)],i),B.C,B.h,B.i)},
blS(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.cf(new A.a9(Date.now(),0,!1)).a
x=h<0?0:B.l.aQ(h,1e6)
w=""+B.l.aQ(x,60)+":"+B.f.aP(B.l.k(B.l.aC(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.S("Pago \xe0s "+C.dhX(h==null?new A.a9(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bVu
break
case"cancelled":h=D.bVl
break
default:h=D.bWV
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bWq()
q=j.c
q.toString
q=A.mX(q,!1).X(0,$.bb(),y.D).b
p=q==null?i:q.x
q=$.dcg()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.f(B.f.B(p),i,i,i,i,B.kL,B.a6,i))
n.push(new A.M(B.os,A.f(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.J,B.a6,i),i))
n.push(B.V)
if(g)n.push(D.c1F)
else{m=A.Y(16)
l=A.aX(B.be,B.K,0.5)
k=f?1:0.15
n.push(A.v(i,A.eZ(A.bxG(B.u,A.kG("/pagar/"+d.b),B.zv,B.zw,B.a3,"QR para pagar "+E.cZW(j.d),186),k),B.m,i,i,new A.N(B.u,i,l,m,i,i,B.y),i,i,i,B.cy,i,i,i))}n.push(B.V)
n.push(A.f(E.cZW(j.d),i,i,i,i,B.hp,i,i))
n.push(B.ay)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.f(m,i,i,i,i,B.J,B.a6,i))
if(f)B.e.m(n,A.a([B.af,D.cxd],o))
q=A.v(i,A.x(n,B.t,B.h,B.i),B.m,i,i,q,i,i,i,B.cy,i,i,i)
n=A.bx(i,i,i,h.$2("Estado",new C.xE(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.ae,i)
h=A.a([A.U(A.db(A.a([q,B.aB,n,h.$2("Expira em",A.f(f?w:"\u2014",i,i,i,i,B.bs,i,i))],o),i,B.a3,i,!1,!1),1),B.V],o)
if(f)h.push(new C.xq("Cancelar cobran\xe7a",j.gb4n(),!0,!1,i))
else if(g)B.e.m(h,A.a([new C.xq("Nova cobran\xe7a",j.gbfh(),!1,!1,i),B.af,new C.xq("Fechar",new C.bWp(j),!0,!1,i)],o))
else h.push(new C.xq("Mostrar outro QR",j.gaoi(),!1,j.f,i))
return A.x(h,B.C,B.h,B.i)}}
C.H_.prototype={
P(){return new C.ajO()}}
C.ajO.prototype={
ae(){this.ap()
this.Kj()},
Kj(){var x=0,w=A.n(y.H),v=this,u
var $async$Kj=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.n(new C.cyF(v))
x=2
return A.d(C.d4n(v.a.c),$async$Kj)
case 2:u=e
if(v.c!=null)v.n(new C.cyG(v,u))
return A.l(null,w)}})
return A.m($async$Kj,w)},
aYb(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.p8("",d.c,"pay_request",d.d/100,x,x,new C.cyD(this),!1,new C.cyE(d),B.XR,x,w,C.e4X(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.X0(this.aYb(t),u)
x=s?"Pagar":C.dXD(t.a)
if(s)s=D.aLU
else{s=t.a
w=y.p
v=A.a([A.c3(A.Fl(s==="paid"?B.h6:B.oA,3,u,120),u,u),B.V,A.f(C.dXC(s),u,u,u,u,B.jM,B.a6,u),B.bb],w)
if(s==="error")B.e.m(v,A.a([new C.xq("Tentar outra vez",this.gb4o(),!1,!1,u),B.af,new C.xq("Fechar",new C.cyH(d),!0,!1,u)],w))
else v.push(new C.xq("OK",new C.cyI(d),!1,!1,u))
s=v}return new C.aUQ(x,s,u)}}
C.aUQ.prototype={
t(d){var x=null,w=A.aN(d,x,y.w).w,v=A.U(A.d_(B.bz,x,B.a2,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cN3(d),x,x,x,x,x,x,!1,B.aS),1),u=y.p,t=A.a([A.c3(A.v(x,x,B.m,x,x,new A.N(F.NN,x,x,A.Y(3),x,x,B.y),x,5,x,x,x,x,40),x,x),B.aB,A.B(A.a([A.U(A.f(this.c,x,x,x,x,B.aY,x,x),1),A.iZ(B.h9,!1,new C.cN4(d),"Fechar")],u),B.t,B.h,B.i,0,x),B.a1],u)
B.e.m(t,this.d)
return A.i8(!1,B.aN,!0,x,A.x(A.a([v,A.v(x,A.x(t,B.C,B.h,B.I),B.m,x,x,F.MB,x,x,x,new A.a1(20,10,20,20+w.r.d),x,x,1/0)],u),B.t,B.jz,B.i),B.m,x,0,x,x,x,x,x,B.hg)}}
var z=a.updateTypes(["E<~>()","~()","F(L,lC<HC>)","~(c)","c(c)"])
C.d0P.prototype={
$1(d){return this.a.$1(A.o(d.e.h(0,"status")))},
$S:163}
C.cKq.prototype={
$0(){var x=this.a
return x.f=x.a6T(0,this.b)},
$S:0}
C.cKr.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a6T(0,this.b),this.c)},
$S:0}
C.cKy.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.c2w
x=y.p
w=A.a([A.B(A.a([A.iZ(B.lk,!1,new C.cKx(d),"Voltar")],x),B.t,B.h,B.i,0,null)],x)
v=u.a==="ok"
if(v)B.e.m(w,A.a([B.V,D.cok,B.bu],x))
else w.push(B.a1)
x=this.a
if(!v)B.e.m(w,x.blp(u))
else B.e.m(w,x.b4p(u))
return A.db(w,null,B.PM,null,!1,!1)},
$S:z+2}
C.cKx.prototype={
$0(){return A.ai(this.a,!1).j_()},
$S:0}
C.cKw.prototype={
$0(){var x=this.a
return x.n(new C.cKv(x))},
$S:0}
C.cKv.prototype={
$0(){var x=this.a
return x.d=x.MJ()},
$S:0}
C.cKu.prototype={
$0(){var x=this.a.c
x.toString
return A.ac(x).ah("/u/"+A.o(this.b.r),null,y.X)},
$S:0}
C.cKs.prototype={
$0(){return this.a.Tz(this.b,this.c)},
$S:0}
C.cKt.prototype={
$0(){var x=this.a.c
x.toString
return A.ac(x).ah("/cobrar",null,y.X)},
$S:0}
C.bUf.prototype={
$0(){},
$S:0}
C.bWo.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.l.aQ(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.du(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bWh.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bWi.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bWj.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bWv.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.fJ(new A.a9(Date.now(),0,!1)))x.a7G("expired")
else x.n(new C.bWu())},
$S:55}
C.bWu.prototype={
$0(){},
$S:0}
C.bWw.prototype={
$1(d){return this.aJa(d)},
aJa(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.apC(A.T(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.p(J.i(t,"state"),"paid"))s.a7G("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:523}
C.bWn.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.a9(Date.now(),0,!1)},
$S:0}
C.bWt.prototype={
$1(d){var x=null
return new A.ff(D.cfb,D.ciM,A.a([new A.aq(A.d1(B.nB,x,x,new C.bWr(d),x,x),x),new A.aq(A.bE(D.cgt,new C.bWs(this.a,d),x),x)],y.p),x)},
$S:21}
C.bWr.prototype={
$0(){return A.ai(this.a,!1).bk()},
$S:0}
C.bWs.prototype={
$0(){A.ai(this.b,!1).bk()
var x=this.a.c
x.toString
A.ac(x).ah("/partner-payments/setup",null,y.X)},
$S:0}
C.bWf.prototype={
$1(d){var x=null
return new A.ff(D.cir,D.chN,A.a([new A.aq(A.d1(D.ciL,x,x,new C.bWd(d),x,x),x),new A.aq(A.bE(D.cgp,new C.bWe(d),x),x)],y.p),x)},
$S:21}
C.bWd.prototype={
$0(){return A.ai(this.a,!1).ai(!1)},
$S:0}
C.bWe.prototype={
$0(){return A.ai(this.a,!1).ai(!0)},
$S:0}
C.bWg.prototype={
$0(){return this.a.r=null},
$S:0}
C.bWm.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.iN(0,B.jJ)},
$S:0}
C.bWx.prototype={
$2(d,e){if(!d)this.a.aoh()},
$S:188}
C.bWk.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.Y(16),t=A.Y(16)
return A.U(A.bx(x,!0,x,A.i8(!1,B.aN,!0,x,A.fJ(!1,t,!0,A.aB(A.c3(w?D.aHn:A.f(d,x,x,x,x,B.nA,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bWl(this.a,d),x,x,x,x,x,x,x),B.m,B.u,0,x,x,new A.fV(u,D.Mi),x,x,B.dx),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.ae,x),1)},
$S:135}
C.bWl.prototype={
$0(){return this.a.blk(this.b)},
$S:0}
C.bWq.prototype={
$2(d,e){var x=null
return A.v(x,A.B(A.a([A.U(A.f(d,x,x,x,x,B.c0,x,x),1),e],y.p),B.t,B.h,B.i,0,x),B.m,x,x,D.Mx,x,x,x,B.c8,x,x,x)},
$S:1466}
C.bWp.prototype={
$0(){var x=this.a.c
x.toString
return A.ai(x,!1).j_()},
$S:0}
C.cyF.prototype={
$0(){return this.a.d=null},
$S:0}
C.cyG.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cyD.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aJt(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aJt(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.apC(A.T(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a7(s)
if(J.p(r.h(s,"state"),"paid"))throw A.t(D.amj)
t=r.h(s,"error")
if(t!=null)throw A.t(A.b6n(A.o(t)))
v=A.d4o(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:141}
C.cyE.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.pU
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.apC(A.T(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.S(r.p(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1467}
C.cyH.prototype={
$0(){return A.i0(this.a,!0)},
$S:0}
C.cyI.prototype={
$0(){return A.i0(this.a,!0)},
$S:0}
C.cN3.prototype={
$0(){return A.i0(this.a,!0)},
$S:0}
C.cN4.prototype={
$0(){return A.i0(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"e4X","dXB",4)
var u
w(u=C.afG.prototype,"gaoi","TA",0)
v(u,"gbgS","a7G",3)
w(u,"gb4n","En",0)
w(u,"gbfh","asq",1)
w(u,"gb4m","aoh",1)
w(C.ajO.prototype,"gb4o","Kj",0)})();(function inheritance(){var x=a.inheritMany
x(A.O,[C.aAH,C.a9m,C.aDx,C.HC])
x(A.bt,[C.d0P,C.bWv,C.bWw,C.bWt,C.bWf,C.bWk,C.cyD])
x(A.F,[C.anG,C.IL,C.xE,C.xq,C.aUQ])
x(A.J,[C.HD,C.EQ,C.H_])
x(A.a_,[C.aU7,C.afG,C.ajO])
x(A.bN,[C.cKq,C.cKr,C.cKx,C.cKw,C.cKv,C.cKu,C.cKs,C.cKt,C.bUf,C.bWo,C.bWh,C.bWi,C.bWj,C.bWu,C.bWn,C.bWr,C.bWs,C.bWd,C.bWe,C.bWg,C.bWm,C.bWl,C.bWp,C.cyF,C.cyG,C.cyE,C.cyH,C.cyI,C.cN3,C.cN4])
x(A.cj,[C.cKy,C.bWx,C.bWq])})()
A.bw(b.typeUniverse,JSON.parse('{"anG":{"F":[],"e":[],"h":[]},"IL":{"F":[],"e":[],"h":[]},"HD":{"J":[],"e":[],"h":[]},"aU7":{"a_":["HD"]},"xE":{"F":[],"e":[],"h":[]},"xq":{"F":[],"e":[],"h":[]},"EQ":{"J":[],"e":[],"h":[]},"afG":{"a_":["EQ"]},"H_":{"J":[],"e":[],"h":[]},"ajO":{"a_":["H_"]},"aUQ":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.A
return{D:x("cJ"),E:x("q<aDx>"),s:x("q<c>"),p:x("q<e>"),P:x("a2<c,@>"),f:x("a2<@,@>"),w:x("dz"),K:x("O"),y:x("a9m"),m:x("p9"),k:x("+(c,bk)"),R:x("+at,result(a9?,c)"),u:x("+error,request(c?,aAH?)"),A:x("HC"),N:x("c"),v:x("aQ<HC>"),q:x("dj"),x:x("z"),z:x("@"),g:x("r<@>?"),X:x("O?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Mi=new A.be(B.be,0.5,B.K,-1)
D.ahY=new A.dD(D.Mi,B.a9,B.a9,B.a9)
D.Mx=new A.N(null,null,D.ahY,null,null,null,B.y)
D.amj=new A.EV("invalid_state")
D.auX=new A.a1(14,18,14,18)
D.aF2=new A.b7(57483,"HeroiconsSolid",null,!1)
D.aHn=new A.b_(D.aF2,22,B.z,null,null,null)
D.aIx=new A.dL(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aK,null,null,B.aK,B.aK,!0,null,null,null,null)
D.c2a=new A.ls(40,40,20,B.u,0,null)
D.c23=new A.ls(null,32,12,B.u,1,null)
D.aCK=new A.ba(1,B.ac,D.c23,null)
D.bA3=x([D.c2a,B.a5,D.aCK],y.p)
D.bZ_=new A.kY(B.bB,B.h,B.i,B.t,null,B.bR,null,0,D.bA3,null)
D.c24=new A.ls(null,120,22,B.u,1,null)
D.c29=new A.ls(null,56,22,B.u,2,null)
D.c2c=new A.ls(null,52,26,B.u,2,null)
D.aLU=x([D.bZ_,B.bu,D.c24,B.V,D.c29,B.a1,D.c2c],y.p)
D.bAT=x(["1","2","3"],y.s)
D.bzB=x(["4","5","6"],y.s)
D.bxj=x(["7","8","9"],y.s)
D.bab=x(["00","0","del"],y.s)
D.bFC=x([D.bAT,D.bzB,D.bxj,D.bab],A.A("q<r<c>>"))
D.a4j=new C.a9m("error",null,"",0,null)
D.bVl=new A.S("Cancelado",!1)
D.bVu=new A.S("Expirou",!1)
D.bWV=new A.S("\xc0 espera\u2026",!1)
D.bXv=new A.bV(I.lr,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bXV=new A.bV(B.h8,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bY9=new A.bV(B.oY,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bYc=new A.bV(B.Fz,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bCL=x([],y.E)
D.IY=new C.HC("error",null,null,null,D.bCL,"entry",null)
D.axf=new A.ns(B.h6,150,3,null,null)
D.alV=new A.eh(B.F,null,null,D.axf,null)
D.c1F=new A.bG(null,214,D.alV,null)
D.c2w=new A.zM(!1,3,null)
D.c7_=new A.R(!0,B.z,null,null,null,null,44,B.D,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cbs=new A.R(!0,B.z,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ceF=new A.C("Leste o QR agora",null,B.J,null,null,null,null,null,null,null)
D.ceV=new A.C("O qu\xea",null,B.J,null,null,null,null,null,null,null)
D.cfb=new A.C("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.cfi=new A.C("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.jO,null,null,null,null,null,null,null)
D.cgp=new A.C("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.cgt=new A.C("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.chi=new A.C("Ver perfil",null,B.qd,null,null,null,null,null,null,null)
D.chN=new A.C("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cir=new A.C("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.ciL=new A.C("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.ciM=new A.C("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cjb=new A.C("Cobrar",null,B.jQ,null,null,null,null,null,null,null)
D.cok=new A.C("Quem \xe9",null,B.hp,null,null,null,null,null,null,null)
D.cxb=new C.xE("Verificado",!0,null)
D.afh=new C.xE("Por registar",!1,null)
D.cxc=new C.xE("Sem bilhete pago",!1,null)
D.cxd=new C.xE("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"egw","dcg",()=>{var w=A.Y(16)
return A.dJf(A.aX(B.be,B.K,0.5),w,null,B.u,null,null,B.y)})})()};
(a=>{a["4G1u/rvaLW86BfWDDH0bVUgLnws="]=a.current})($__dart_deferred_initializers__);