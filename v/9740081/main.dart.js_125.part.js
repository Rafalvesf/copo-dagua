((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
d0R(d,e){return C.e72(d,e)},
e72(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$d0R=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("create_pay_request",A.U(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$d0R)
case 7:s=g
r=y.f
if(r.b(s)&&J.q(J.i(s,"result"),"ok")){r=A.o(J.i(s,"id"))
q=A.o(J.i(s,"code"))
p=A.cq(A.o(J.i(s,"expires_at")))
p=p==null?null:p.c6()
if(p==null)p=new A.a9(Date.now(),0,!1).cm(6e8)
v=new A.a0J(null,new C.aB7(r,q,p))
x=1
break}r=r.b(s)?A.o(J.i(s,"result")):"error"
v=new A.a0J(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.a0J("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$d0R,w)},
d_S(d){return C.e6j(d)},
e6j(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$d_S=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.P().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aF("cancel_pay_request",A.U(["p_id",d],y.N,s),s),$async$d_S)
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
return A.m($async$d_S,w)},
e99(d,e){var x=$.P().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.Oe(0,"pay-request-"+d,B.zM).Qd(new C.d3a(e),B.IM,new G.He(H.zz,"id",d),"public","pay_requests").S2(0)},
d6K(d){return C.eas(d)},
eas(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$d6K=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("pay_request_info",A.U(["p_code",d],y.N,q),q),$async$d6K)
case 7:s=f
if(!y.f.b(s)){v=D.a4y
x=1
break}r=A.o(J.i(s,"result"))
q=A.y(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.o(p==null?"":p)
o=A.az(J.i(s,"amount_cents"))
o=o==null?null:B.j.H(o)
if(o==null)o=0
n=A.y(J.i(s,"description"))
v=new C.a9x(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a4y
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$d6K,w)},
apX(d){return C.e7t(d)},
e7t(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$apX=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.P().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f5("event-pay",d),$async$apX)
case 7:s=f
r=s.a
o=y.N
n=y.z
o=y.f.b(r)?J.hj(r,o,n):A.U(["error","unknown_error"],o,n)
v=o
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.aa(l)
if(o instanceof A.p3){q=o
p=q.b
o=y.N
n=y.z
o=y.f.b(p)?J.hj(p,o,n):A.U(["error","unknown_error"],o,n)
v=o
x=1
break}else{o=A.U(["error","network"],y.N,y.z)
v=o
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$apX,w)},
aB7:function aB7(d,e,f){this.a=d
this.b=e
this.c=f},
d3a:function d3a(d){this.a=d},
a9x:function a9x(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dbU(d){return C.ebh(d)},
ebh(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$dbU=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aF("scan_qr",A.U(["p_token",b0],y.N,o),o),$async$dbU)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.J7
x=1
break}o=A.o(J.i(s,"result"))
n=A.y(J.i(s,"scan_id"))
m=A.y(J.i(s,"name"))
l=A.y(J.i(s,"avatar_url"))
r=A.a([],y.E)
k=y.g
j=k.a(J.i(s,"items"))
j=J.ab(j==null?B.al:j)
while(j.p()){q=j.gB(j)
if(p.b(q)){i=q
h=J.a7(i)
g=h.h(i,"ticket")
f=A.o(h.h(i,"kind"))
e=A.o(h.h(i,"wedding_id"))
d=A.y(h.h(i,"booking_id"))
a0=h.h(i,"event")
a0=A.o(a0==null?"Evento":a0)
a1=h.h(i,"date")
a1=A.cq(A.o(a1==null?"":a1))
a2=A.y(h.h(i,"booking_number"))
a3=A.az(h.h(i,"people"))
a3=a3==null?null:B.j.H(a3)
a4=J.q(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.y(J.i(g,"status")):null
if(a5){a5=A.az(J.i(g,"quantity"))
a5=a5==null?null:B.j.H(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cq(A.o(a7==null?"":a7))
a7=a7==null?null:a7.c6()
J.q(h.h(i,"can_charge"),!0)
J.b6(r,new C.aDZ(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.y(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dV(p)
p=p===!0?"entry":"profile"}k=A.y(J.i(s,"profile_id"))
v=new C.HF(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.aa(a9) instanceof A.cM){v=D.J7
x=1
break}else{v=D.J7
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$dbU,w)},
b1x(d,e){return C.ebg(d,e)},
ebg(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$b1x=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.P().b
p===$&&A.b()
x=10
return A.d(p.aF("scan_booking_arrival",A.U(["p_scan",d,"p_booking",e.c],r,q),q),$async$b1x)
case 10:o=g
x=8
break
case 9:p=$.P().b
p===$&&A.b()
x=11
return A.d(p.aF("scan_check_in",A.U(["p_scan",d,"p_wedding",e.b],r,q),q),$async$b1x)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.a0H(null,"error")
x=1
break}r=A.o(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cq(A.o(q==null?"":q))
q=q==null?null:q.c6()
v=new A.a0H(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.a0H(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$b1x,w)},
aDZ:function aDZ(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
HF:function HF(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dkn(d){return B.f.aI(B.k.k(A.f4(d)),2,"0")+":"+B.f.aI(B.k.k(A.f0(d)),2,"0")},
duS(d){return new C.HG(d,null)},
dM2(){return new C.EU(null)},
dSX(d){return new C.H2(d,null)},
e_9(d){var x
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
default:x=A.b13(d)
break}return x},
e_b(d){var x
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
e_a(d){var x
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
ao0:function ao0(d,e){this.c=d
this.a=e},
IP:function IP(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
HG:function HG(d,e){this.c=d
this.a=e},
aUG:function aUG(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cLt:function cLt(d,e){this.a=d
this.b=e},
cLu:function cLu(d,e,f){this.a=d
this.b=e
this.c=f},
cLB:function cLB(d){this.a=d},
cLA:function cLA(d){this.a=d},
cLz:function cLz(d){this.a=d},
cLy:function cLy(d){this.a=d},
cLx:function cLx(d,e){this.a=d
this.b=e},
cLv:function cLv(d,e,f){this.a=d
this.b=e
this.c=f},
cLw:function cLw(d){this.a=d},
xJ:function xJ(d,e,f){this.c=d
this.d=e
this.a=f},
xv:function xv(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bUV:function bUV(){},
EU:function EU(d){this.a=d},
afS:function afS(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bX3:function bX3(d,e){this.a=d
this.b=e},
bWX:function bWX(d){this.a=d},
bWY:function bWY(d){this.a=d},
bWZ:function bWZ(d,e){this.a=d
this.b=e},
bXa:function bXa(d,e){this.a=d
this.b=e},
bX9:function bX9(){},
bXb:function bXb(d,e){this.a=d
this.b=e},
bX2:function bX2(d,e){this.a=d
this.b=e},
bX8:function bX8(d){this.a=d},
bX6:function bX6(d){this.a=d},
bX7:function bX7(d,e){this.a=d
this.b=e},
bWV:function bWV(){},
bWT:function bWT(d){this.a=d},
bWU:function bWU(d){this.a=d},
bWW:function bWW(d){this.a=d},
bX1:function bX1(d){this.a=d},
bXc:function bXc(d){this.a=d},
bX_:function bX_(d){this.a=d},
bX0:function bX0(d,e){this.a=d
this.b=e},
bX5:function bX5(){},
bX4:function bX4(d){this.a=d},
H2:function H2(d,e){this.c=d
this.a=e},
ak0:function ak0(){this.c=this.a=this.d=null},
czG:function czG(d){this.a=d},
czH:function czH(d,e){this.a=d
this.b=e},
czE:function czE(d){this.a=d},
czF:function czF(d){this.a=d},
czI:function czI(d){this.a=d},
czJ:function czJ(d){this.a=d},
aVo:function aVo(d,e,f){this.c=d
this.d=e
this.a=f},
cO6:function cO6(d){this.a=d},
cO7:function cO7(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[93]
G=c[134]
H=c[259]
C=a.updateHolder(c[14],C)
D=c[316]
I=c[248]
K=c[317]
L=c[61]
F=c[318]
C.aB7.prototype={}
C.a9x.prototype={}
C.aDZ.prototype={}
C.HF.prototype={
gaw(d){return this.c}}
C.ao0.prototype={
t(d){var x=null
return A.v(x,this.c,B.m,x,x,$.deI(),x,x,x,B.cB,x,x,x)}}
C.IP.prototype={
t(d){var x=null,w=A.a([A.T(A.f(this.c,x,x,x,x,B.c2,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.f(v,x,x,x,x,B.bp,x,x))
v=this.e
if(v!=null)w.push(v)
return A.v(x,A.z(w,B.r,B.h,B.i,0,x),B.m,x,x,D.MH,x,x,x,B.eA,x,x,x)}}
C.HG.prototype={
R(){return new C.aUG(A.J(y.N,y.R))}}
C.aUG.prototype={
MU(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$MU=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.dbU(u.a.c),$async$MU)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ac(t).yV("/u/"+A.o(s),null,y.X)
v=new A.aQ($.aZ,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$MU,w)},
a7c(d,e){var x=e.c
return x==null?"e"+e.b:x},
TL(d,e){return this.b0v(d,e)},
b0v(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$TL=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.m(new C.cLt(u,e))
t=d.b
t.toString
x=3
return A.d(C.b1x(t,e),$async$TL)
case 3:s=g
if(u.c==null){x=1
break}u.m(new C.cLu(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$TL,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.MU()
return A.cw(null,B.bs,A.bM(!0,A.awA(new C.cLB(x),w,y.A),null,B.a4,!0),!0,null)},
bmq(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bYB
break
case"own_code":x=D.bYQ
break
case"not_found":x=D.bYb
break
default:x=D.bYT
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
q=A.a([B.lY,A.b3(r,o?B.a_:B.hC,p,p,96),B.Y,A.f(v,p,p,p,p,B.fL,B.a6,p),B.N,A.f(u,p,p,p,p,D.cch,B.a6,p)],x)
if(o)B.e.n(q,A.a([B.cs,new A.aq(A.bE(B.uv,new C.cLz(this),p),p)],x))
return q},
b5b(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.z(A.a([new A.cp(r,44,d.d,!1,!0,s),B.a3,A.T(A.x(A.a([A.f(r,s,s,s,s,B.kO,s,s),D.cfy],x),B.A,B.h,B.i),1),B.a7,D.cys],x),B.r,B.h,B.i,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.R,new A.d0(B.b6,s,s,A.aB(new A.aq(A.fF(D.cie,new C.cLx(this,d),A.fu(s,s,B.u,s,s,s,s,s,s,B.z,s,s,B.co,s,B.aj,B.bd,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ao0(A.x(w,B.C,B.h,B.i),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bu,D.cgb],x))
else for(t=0;t<v.length;v.length===u||(0,A.G)(v),++t)B.e.n(w,this.bdS(0,d,v[t]))
return w},
bdS(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a7c(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
s=i}i=A.f(k?"A TUA MARCA\xc7\xc3O":"ENTRADA NO TEU EVENTO",n,n,n,n,B.aA,n,n)
x=y.p
r=A.a([A.f(f.d,n,n,n,n,B.kO,n,n)],x)
q=f.e
if(q!=null)r.push(new A.I(B.oA,A.f(B.c_[A.d6(q)-1]+" "+A.as(q)+" "+B.aJ[A.ag(q)-1],n,n,n,n,B.H,n,n),n))
r.push(B.ag)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.IP("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.IP("Pessoas",A.o(p),n,n))
q.push(new C.IP("Chegada",n,v?new C.xJ("Registada \xe0s "+C.dkn(w),!0,n):D.afB,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.xJ(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.cyt
p=v?new C.xJ("Registada \xe0s "+C.dkn(w),!0,n):D.afB
B.e.n(r,A.a([new C.IP("Bilhete",n,q,n),new C.IP("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.I(B.ki,A.f(t,n,n,n,n,B.kL,n,n),n))
i=A.a([B.bu,i,B.am,new C.ao0(A.x(r,B.C,B.h,B.i),n)],x)
if(s||k)i.push(B.R)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cLv(o,e,f):n
if(r===m)r=B.Ag
else r=A.f(k?"Registar chegada":"Registar entrada",n,n,n,n,B.jV,n,n)
t.push(A.T(A.aB(new A.aq(A.bE(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.af)
x.push(A.T(A.aB(new A.aq(A.fF(D.ckb,new C.cLw(o),A.fu(n,n,B.u,n,n,n,n,n,n,B.z,n,n,n,n,B.aj,B.bd,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.z(t,B.r,B.h,B.i,0,n))
return i}}
C.xJ.prototype={
t(d){var x=null,w=this.d,v=w?B.e9:B.f6,u=A.X(999)
return A.v(x,A.f(this.c,x,x,x,x,A.aJ(x,x,w?B.eb:B.cd,x,x,x,x,x,x,x,x,12,x,x,B.B,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.m,x,x,new A.L(v,x,x,u,x,x,B.x),x,x,x,B.ee,x,x,x)}}
C.xv.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.lX:A.f(x.c,w,w,w,w,B.fh,w,w)
if(x.e)v=new A.aq(A.fF(u,x.d,A.fu(w,w,B.u,w,w,w,w,w,w,B.z,w,w,w,w,B.aj,B.bd,w,w,w,w)),w)
else{v=v?new C.bUV():x.d
v=new A.aq(A.bE(u,v,A.c9(B.P,B.z.cv(0.35),B.u,B.u,w,w,B.aj,w,w,w)),w)}return A.aB(v,52,1/0)}}
C.EU.prototype={
R(){return new C.afS(new A.aP(B.ax,$.ad()))}}
C.afS.prototype={
q(){this.Xz()
var x=this.e
x.a_$=$.ad()
x.X$=0
this.a7()},
Xz(){var x,w=this,v=w.y
if(v!=null){x=$.P().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.yY(v)}w.y=null
v=w.z
if(v!=null)v.av(0)
v=w.Q
if(v!=null)v.av(0)},
bml(d){this.m(new C.bX3(this,d))},
TM(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$TM=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.m(new C.bWX(u))
t=B.f.C(u.e.a.a)
s=u.d
x=3
return A.d(C.d0R(s,t.length===0?null:t),$async$TM)
case 3:r=e
if(u.c==null){x=1
break}u.m(new C.bWY(u))
q=r.b
if(q==null){s=r.a
v=u.brR(s==null?"error":s)
x=1
break}u.m(new C.bWZ(u,q))
u.bvZ(q)
case 1:return A.l(v,w)}})
return A.m($async$TM,w)},
bvZ(d){var x=this
x.Xz()
x.y=C.e99(d.a,x.gbhN())
x.z=A.qO(B.hG,new C.bXa(x,d))
x.Q=A.qO(B.w8,new C.bXb(x,d))},
a7Y(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.m(new C.bX2(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.av(0)
x=w.Q
if(x!=null)x.av(0)}},
brR(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hv(!0,new C.bX8(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.S(y.q).f.a2(A.c7(w,w,w,w,w,B.y,w,A.f(x,w,w,w,w,w,w,w),w,B.X,w,w,w,w,w,w,w,w,w,w))},
Ex(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Ex=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.hv(!0,new C.bWV(),t,y.x),$async$Ex)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.d_S(s.a),$async$Ex)
case 6:if(u.c==null){x=1
break}case 4:u.Xz()
u.m(new C.bWW(u))
case 1:return A.l(v,w)}})
return A.m($async$Ex,w)},
at0(){this.Xz()
this.m(new C.bX1(this))},
aoS(){var x,w=this
if(w.r!=null)if(w.w==="open")w.Ex()
else w.at0()
else{x=w.c
x.toString
A.ai(x,!1).j0()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.iZ(B.lo,!1,x.gb58(),"Voltar"),s=A.f(u?"Cobrar":"QR para pagar",w,w,w,w,B.fL,w,w)
return A.aBQ(u,A.cw(w,B.bs,A.bM(!0,new A.I(K.Ev,A.x(A.a([new A.d0(B.b6,w,w,t,w),B.R,s,B.bu,A.T(u?x.be2():x.bmT(v),1)],y.p),B.C,B.h,B.i),w),w,B.a4,!0),!0,w),new C.bXc(x),y.K)},
be2(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bX_(o),j=$.deI(),i=y.p
j=A.v(n,A.x(A.a([A.f(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.H,B.a6,n),B.ag,A.bk(n,n,n,A.f(E.d1h(m),n,n,n,n,D.c7M,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.aa,n)],i),B.r,B.h,B.i),B.m,n,n,j,n,n,n,D.avk,n,n,n)
m=A.X(999)
x=A.aX(B.bf,B.K,0.5)
m=A.a([j,B.ag,A.v(n,A.z(A.a([D.cfO,B.af,A.T(A.cz(n,B.ad,!1,n,!0,B.y,n,A.cB(),o.e,n,n,n,n,n,2,D.aIY,B.a2,!0,n,!0,n,!1,n,B.aG,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ar,n,n,n,n,n,n,n,n,n,n,n,B.kM,!0,B.aB,n,B.i5,n,n,n,n),1)],i),B.r,B.h,B.i,0,n),B.m,n,n,new A.L(B.u,n,x,m,n,n,B.x),n,44,n,B.co,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bG5[w]
x=B.e.gI(v)==="1"?16:10
u=A.a([],i)
for(t=A.cm(v,0,j),s=J.ab(t.a),r=t.b,t=new A.aS(s,r,A.w(t).i("aS<1>"));t.p();){q=t.c
q=q>=0?new A.S(r+q,s.gB(s)):A.af(A.bo())
p=A.a([],i)
if(q.a>0)p.push(B.af)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bG(n,x,n,n),A.z(u,B.r,B.h,B.i,0,n)],i))}m=A.T(A.d5(m,n,B.a4,n,!1,!1),1)
j=o.f
return A.x(A.a([m,B.R,new C.xv("Mostrar o QR para pagar",l?o.gaoT():n,!1,j,n)],i),B.C,B.h,B.i)},
bmT(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.ca(new A.a9(Date.now(),0,!1)).a
x=h<0?0:B.k.aQ(h,1e6)
w=""+B.k.aQ(x,60)+":"+B.f.aI(B.k.k(B.k.az(x,60)),2,"0")
v=B.f.C(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.S("Pago \xe0s "+C.dkn(h==null?new A.a9(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bWa
break
case"cancelled":h=D.bW1
break
default:h=D.bXB
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bX5()
q=j.c
q.toString
q=A.mZ(q,!1).V(0,$.bc(),y.D).b
p=q==null?i:q.x
q=$.deI()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.C(p).length!==0)n.push(A.f(B.f.C(p),i,i,i,i,B.kO,B.a6,i))
n.push(new A.I(B.oA,A.f(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.H,B.a6,i),i))
n.push(B.R)
if(g)n.push(D.c2p)
else{m=A.X(16)
l=A.aX(B.bf,B.K,0.5)
k=f?1:0.15
n.push(A.v(i,A.eJ(A.byd(B.u,A.kI("/pagar/"+d.b),B.zC,B.zD,B.a4,"QR para pagar "+E.d1h(j.d),186),k),B.m,i,i,new A.L(B.u,i,l,m,i,i,B.x),i,i,i,B.cB,i,i,i))}n.push(B.R)
n.push(A.f(E.d1h(j.d),i,i,i,i,B.fL,i,i))
n.push(B.an)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.f(m,i,i,i,i,B.H,B.a6,i))
if(f)B.e.n(n,A.a([B.ag,D.cyu],o))
q=A.v(i,A.x(n,B.r,B.h,B.i),B.m,i,i,q,i,i,i,B.cB,i,i,i)
n=A.bk(i,i,i,h.$2("Estado",new C.xJ(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.aa,i)
h=A.a([A.T(A.d5(A.a([q,B.aC,n,h.$2("Expira em",A.f(f?w:"\u2014",i,i,i,i,B.bp,i,i))],o),i,B.a4,i,!1,!1),1),B.R],o)
if(f)h.push(new C.xv("Cancelar cobran\xe7a",j.gb59(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.xv("Nova cobran\xe7a",j.gbgb(),!1,!1,i),B.ag,new C.xv("Fechar",new C.bX4(j),!0,!1,i)],o))
else h.push(new C.xv("Mostrar outro QR",j.gaoT(),!1,j.f,i))
return A.x(h,B.C,B.h,B.i)}}
C.H2.prototype={
R(){return new C.ak0()}}
C.ak0.prototype={
ad(){this.ap()
this.Ku()},
Ku(){var x=0,w=A.n(y.H),v=this,u
var $async$Ku=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.m(new C.czG(v))
x=2
return A.d(C.d6K(v.a.c),$async$Ku)
case 2:u=e
if(v.c!=null)v.m(new C.czH(v,u))
return A.l(null,w)}})
return A.m($async$Ku,w)},
aYU(d){var x=null,w=d.e,v=w==null?x:B.f.C(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.pe("",d.c,"pay_request",d.d/100,x,x,new C.czE(this),!1,new C.czF(d),B.Y4,x,w,C.e7w(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.Xa(this.aYU(t),u)
x=s?"Pagar":C.e_b(t.a)
if(s)s=D.aMk
else{s=t.a
w=y.p
v=A.a([A.c0(A.Bj(s==="paid"?B.fS:B.oH,3,u,120),u,u),B.R,A.f(C.e_a(s),u,u,u,u,B.jR,B.a6,u),B.bc],w)
if(s==="error")B.e.n(v,A.a([new C.xv("Tentar outra vez",this.gb5a(),!1,!1,u),B.ag,new C.xv("Fechar",new C.czI(d),!0,!1,u)],w))
else v.push(new C.xv("OK",new C.czJ(d),!1,!1,u))
s=v}return new C.aVo(x,s,u)}}
C.aVo.prototype={
t(d){var x=null,w=A.aL(d,x,y.w).w,v=A.T(A.cY(B.bA,x,B.a2,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cO6(d),x,x,x,x,x,x,!1,B.aQ),1),u=y.p,t=A.a([A.c0(A.v(x,x,B.m,x,x,new A.L(F.NY,x,x,A.X(3),x,x,B.x),x,5,x,x,x,x,40),x,x),B.aC,A.z(A.a([A.T(A.f(this.c,x,x,x,x,B.aS,x,x),1),A.iZ(B.hf,!1,new C.cO7(d),"Fechar")],u),B.r,B.h,B.i,0,x),B.Y],u)
B.e.n(t,this.d)
return A.i9(!1,B.aO,!0,x,A.x(A.a([v,A.v(x,A.x(t,B.C,B.h,B.J),B.m,x,x,F.MM,x,x,x,new A.a_(20,10,20,20+w.r.d),x,x,1/0)],u),B.r,B.jE,B.i),B.m,x,0,x,x,x,x,x,B.hm)}}
var z=a.updateTypes(["E<~>()","~()","F(N,lC<HF>)","~(c)","c(c)"])
C.d3a.prototype={
$1(d){return this.a.$1(A.o(d.e.h(0,"status")))},
$S:154}
C.cLt.prototype={
$0(){var x=this.a
return x.f=x.a7c(0,this.b)},
$S:0}
C.cLu.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a7c(0,this.b),this.c)},
$S:0}
C.cLB.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.c3g
x=y.p
w=A.a([A.z(A.a([A.iZ(B.lo,!1,new C.cLA(d),"Voltar")],x),B.r,B.h,B.i,0,null)],x)
v=u.a==="ok"
if(v)B.e.n(w,A.a([B.R,D.cpv,B.bu],x))
else w.push(B.Y)
x=this.a
if(!v)B.e.n(w,x.bmq(u))
else B.e.n(w,x.b5b(u))
return A.d5(w,null,B.PX,null,!1,!1)},
$S:z+2}
C.cLA.prototype={
$0(){return A.ai(this.a,!1).j0()},
$S:0}
C.cLz.prototype={
$0(){var x=this.a
return x.m(new C.cLy(x))},
$S:0}
C.cLy.prototype={
$0(){var x=this.a
return x.d=x.MU()},
$S:0}
C.cLx.prototype={
$0(){var x=this.a.c
x.toString
return A.ac(x).ag("/u/"+A.o(this.b.r),null,y.X)},
$S:0}
C.cLv.prototype={
$0(){return this.a.TL(this.b,this.c)},
$S:0}
C.cLw.prototype={
$0(){var x=this.a.c
x.toString
return A.ac(x).ag("/cobrar",null,y.X)},
$S:0}
C.bUV.prototype={
$0(){},
$S:0}
C.bX3.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.k.aQ(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dv(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bWX.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bWY.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bWZ.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bXa.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.fh(new A.a9(Date.now(),0,!1)))x.a7Y("expired")
else x.m(new C.bX9())},
$S:56}
C.bX9.prototype={
$0(){},
$S:0}
C.bXb.prototype={
$1(d){return this.aJR(d)},
aJR(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.apX(A.U(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.q(J.i(t,"state"),"paid"))s.a7Y("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:510}
C.bX2.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.a9(Date.now(),0,!1)},
$S:0}
C.bX8.prototype={
$1(d){var x=null
return new A.fh(D.cg4,D.cjM,A.a([new A.aq(A.d2(B.nJ,x,x,new C.bX6(d),x,x),x),new A.aq(A.bE(D.chm,new C.bX7(this.a,d),x),x)],y.p),x)},
$S:21}
C.bX6.prototype={
$0(){return A.ai(this.a,!1).bg()},
$S:0}
C.bX7.prototype={
$0(){A.ai(this.b,!1).bg()
var x=this.a.c
x.toString
A.ac(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
C.bWV.prototype={
$1(d){var x=null
return new A.fh(D.cjq,D.ciK,A.a([new A.aq(A.d2(D.cjL,x,x,new C.bWT(d),x,x),x),new A.aq(A.bE(D.chi,new C.bWU(d),x),x)],y.p),x)},
$S:21}
C.bWT.prototype={
$0(){return A.ai(this.a,!1).af(!1)},
$S:0}
C.bWU.prototype={
$0(){return A.ai(this.a,!1).af(!0)},
$S:0}
C.bWW.prototype={
$0(){return this.a.r=null},
$S:0}
C.bX1.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.iO(0,B.jO)},
$S:0}
C.bXc.prototype={
$2(d,e){if(!d)this.a.aoS()},
$S:139}
C.bX_.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.X(16),t=A.X(16)
return A.T(A.bk(x,!0,x,A.i9(!1,B.aO,!0,x,A.fM(!1,t,!0,A.aB(A.c0(w?D.aHN:A.f(d,x,x,x,x,B.nI,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bX0(this.a,d),x,x,x,x,x,x,x),B.m,B.u,0,x,x,new A.fY(u,D.Ms),x,x,B.dB),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.aa,x),1)},
$S:131}
C.bX0.prototype={
$0(){return this.a.bml(this.b)},
$S:0}
C.bX5.prototype={
$2(d,e){var x=null
return A.v(x,A.z(A.a([A.T(A.f(d,x,x,x,x,B.c2,x,x),1),e],y.p),B.r,B.h,B.i,0,x),B.m,x,x,D.MH,x,x,x,B.bZ,x,x,x)},
$S:1466}
C.bX4.prototype={
$0(){var x=this.a.c
x.toString
return A.ai(x,!1).j0()},
$S:0}
C.czG.prototype={
$0(){return this.a.d=null},
$S:0}
C.czH.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.czE.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aK9(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aK9(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.apX(A.U(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a7(s)
if(J.q(r.h(s,"state"),"paid"))throw A.t(D.amD)
t=r.h(s,"error")
if(t!=null)throw A.t(A.b6W(A.o(t)))
v=A.d6L(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:159}
C.czF.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.q0
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.apX(A.U(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.S(r.q(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1467}
C.czI.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.czJ.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cO6.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cO7.prototype={
$0(){return A.i2(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"e7w","e_9",4)
var u
w(u=C.afS.prototype,"gaoT","TM",0)
v(u,"gbhN","a7Y",3)
w(u,"gb59","Ex",0)
w(u,"gbgb","at0",1)
w(u,"gb58","aoS",1)
w(C.ak0.prototype,"gb5a","Ku",0)})();(function inheritance(){var x=a.inheritMany
x(A.O,[C.aB7,C.a9x,C.aDZ,C.HF])
x(A.bu,[C.d3a,C.bXa,C.bXb,C.bX8,C.bWV,C.bX_,C.czE])
x(A.F,[C.ao0,C.IP,C.xJ,C.xv,C.aVo])
x(A.K,[C.HG,C.EU,C.H2])
x(A.a0,[C.aUG,C.afS,C.ak0])
x(A.bN,[C.cLt,C.cLu,C.cLA,C.cLz,C.cLy,C.cLx,C.cLv,C.cLw,C.bUV,C.bX3,C.bWX,C.bWY,C.bWZ,C.bX9,C.bX2,C.bX6,C.bX7,C.bWT,C.bWU,C.bWW,C.bX1,C.bX0,C.bX4,C.czG,C.czH,C.czF,C.czI,C.czJ,C.cO6,C.cO7])
x(A.cj,[C.cLB,C.bXc,C.bX5])})()
A.bw(b.typeUniverse,JSON.parse('{"ao0":{"F":[],"e":[],"h":[]},"IP":{"F":[],"e":[],"h":[]},"HG":{"K":[],"e":[],"h":[]},"aUG":{"a0":["HG"]},"xJ":{"F":[],"e":[],"h":[]},"xv":{"F":[],"e":[],"h":[]},"EU":{"K":[],"e":[],"h":[]},"afS":{"a0":["EU"]},"H2":{"K":[],"e":[],"h":[]},"ak0":{"a0":["H2"]},"aVo":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cJ"),E:x("p<aDZ>"),s:x("p<c>"),p:x("p<e>"),P:x("a2<c,@>"),f:x("a2<@,@>"),w:x("dx"),K:x("O"),y:x("a9x"),m:x("pf"),k:x("+(c,bm)"),R:x("+at,result(a9?,c)"),u:x("+error,request(c?,aB7?)"),A:x("HF"),N:x("c"),v:x("aQ<HF>"),q:x("dk"),x:x("C"),z:x("@"),g:x("r<@>?"),X:x("O?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Ms=new A.bf(B.bf,0.5,B.K,-1)
D.aih=new A.dA(D.Ms,B.a8,B.a8,B.a8)
D.MH=new A.L(null,null,D.aih,null,null,null,B.x)
D.amD=new A.EZ("invalid_state")
D.avk=new A.a_(14,18,14,18)
D.aFt=new A.b7(57483,"HeroiconsSolid",null,!1)
D.aHN=new A.b0(D.aFt,22,B.z,null,null,null)
D.aIY=new A.dJ(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aM,null,null,B.aM,B.aM,!0,null,null,null,null)
D.c2V=new A.lt(40,40,20,B.u,0,null)
D.c2O=new A.lt(null,32,12,B.u,1,null)
D.aDa=new A.b8(1,B.ac,D.c2O,null)
D.bAw=x([D.c2V,B.a3,D.aDa],y.p)
D.bZH=new A.kZ(B.bC,B.h,B.i,B.r,null,B.bS,null,0,D.bAw,null)
D.c2P=new A.lt(null,120,22,B.u,1,null)
D.c2U=new A.lt(null,56,22,B.u,2,null)
D.c2X=new A.lt(null,52,26,B.u,2,null)
D.aMk=x([D.bZH,B.bu,D.c2P,B.R,D.c2U,B.Y,D.c2X],y.p)
D.bBl=x(["1","2","3"],y.s)
D.bA3=x(["4","5","6"],y.s)
D.bxL=x(["7","8","9"],y.s)
D.baD=x(["00","0","del"],y.s)
D.bG5=x([D.bBl,D.bA3,D.bxL,D.baD],A.B("p<r<c>>"))
D.a4y=new C.a9x("error",null,"",0,null)
D.bW1=new A.S("Cancelado",!1)
D.bWa=new A.S("Expirou",!1)
D.bXB=new A.S("\xc0 espera\u2026",!1)
D.bYb=new A.bV(I.lv,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bYB=new A.bV(B.he,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bYQ=new A.bV(B.p4,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bYT=new A.bV(B.FI,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bDd=x([],y.E)
D.J7=new C.HF("error",null,null,null,D.bDd,"entry",null)
D.axE=new A.nu(B.fS,150,3,null,null)
D.ame=new A.ek(B.E,null,null,D.axE,null)
D.c2p=new A.bG(null,214,D.ame,null)
D.c3g=new A.zQ(!1,3,null)
D.c7M=new A.Q(!0,B.z,null,null,null,null,44,B.B,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cch=new A.Q(!0,B.z,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfy=new A.A("Leste o QR agora",null,B.H,null,null,null,null,null,null,null)
D.cfO=new A.A("O qu\xea",null,B.H,null,null,null,null,null,null,null)
D.cg4=new A.A("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.cgb=new A.A("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.j5,null,null,null,null,null,null,null)
D.chi=new A.A("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.chm=new A.A("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.cie=new A.A("Ver perfil",null,B.qk,null,null,null,null,null,null,null)
D.ciK=new A.A("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cjq=new A.A("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cjL=new A.A("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cjM=new A.A("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.ckb=new A.A("Cobrar",null,B.jV,null,null,null,null,null,null,null)
D.cpv=new A.A("Quem \xe9",null,B.fL,null,null,null,null,null,null,null)
D.cys=new C.xJ("Verificado",!0,null)
D.afB=new C.xJ("Por registar",!1,null)
D.cyt=new C.xJ("Sem bilhete pago",!1,null)
D.cyu=new C.xJ("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"ej8","deI",()=>{var w=A.X(16)
return A.dLN(A.aX(B.bf,B.K,0.5),w,null,B.u,null,null,B.x)})})()};
(a=>{a["1ol4EZ7bet8iH9Fv5DQZbYLUfts="]=a.current})($__dart_deferred_initializers__);