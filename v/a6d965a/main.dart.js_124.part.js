((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
d1x(d,e){return C.e8a(d,e)},
e8a(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$d1x=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.O().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aD("create_pay_request",A.U(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$d1x)
case 7:s=g
r=y.f
if(r.b(s)&&J.r(J.i(s,"result"),"ok")){r=A.o(J.i(s,"id"))
q=A.o(J.i(s,"code"))
p=A.cp(A.o(J.i(s,"expires_at")))
p=p==null?null:p.c6()
if(p==null)p=new A.a9(Date.now(),0,!1).cq(6e8)
v=new A.a0O(null,new C.aBg(r,q,p))
x=1
break}r=r.b(s)?A.o(J.i(s,"result")):"error"
v=new A.a0O(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.a0O("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$d1x,w)},
d0x(d){return C.e7r(d)},
e7r(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$d0x=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.O().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aD("cancel_pay_request",A.U(["p_id",d],y.N,s),s),$async$d0x)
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
return A.m($async$d0x,w)},
eah(d,e){var x=$.O().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.Og(0,"pay-request-"+d,B.zM).Qf(new C.d3T(e),B.IN,new G.Hj(H.zB,"id",d),"public","pay_requests").S4(0)},
d7t(d){return C.ebA(d)},
ebA(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$d7t=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.O().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aD("pay_request_info",A.U(["p_code",d],y.N,q),q),$async$d7t)
case 7:s=f
if(!y.f.b(s)){v=D.a4D
x=1
break}r=A.o(J.i(s,"result"))
q=A.y(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.o(p==null?"":p)
o=A.az(J.i(s,"amount_cents"))
o=o==null?null:B.j.H(o)
if(o==null)o=0
n=A.y(J.i(s,"description"))
v=new C.a9D(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a4D
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$d7t,w)},
aq4(d){return C.e8B(d)},
e8B(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$aq4=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.O().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f5("event-pay",d),$async$aq4)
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
if(o instanceof A.p2){q=o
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
return A.m($async$aq4,w)},
aBg:function aBg(d,e,f){this.a=d
this.b=e
this.c=f},
d3T:function d3T(d){this.a=d},
a9D:function a9D(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dcH(d){return C.ecp(d)},
ecp(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$dcH=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aD("scan_qr",A.U(["p_token",b0],y.N,o),o),$async$dcH)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.J9
x=1
break}o=A.o(J.i(s,"result"))
n=A.y(J.i(s,"scan_id"))
m=A.y(J.i(s,"name"))
l=A.y(J.i(s,"avatar_url"))
r=A.a([],y.E)
k=y.g
j=k.a(J.i(s,"items"))
j=J.ab(j==null?B.ak:j)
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
a1=A.cp(A.o(a1==null?"":a1))
a2=A.y(h.h(i,"booking_number"))
a3=A.az(h.h(i,"people"))
a3=a3==null?null:B.j.H(a3)
a4=J.r(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.y(J.i(g,"status")):null
if(a5){a5=A.az(J.i(g,"quantity"))
a5=a5==null?null:B.j.H(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cp(A.o(a7==null?"":a7))
a7=a7==null?null:a7.c6()
J.r(h.h(i,"can_charge"),!0)
J.b4(r,new C.aE7(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.y(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dV(p)
p=p===!0?"entry":"profile"}k=A.y(J.i(s,"profile_id"))
v=new C.HK(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.aa(a9) instanceof A.cP){v=D.J9
x=1
break}else{v=D.J9
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$dcH,w)},
b1E(d,e){return C.eco(d,e)},
eco(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$b1E=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.O().b
p===$&&A.b()
x=10
return A.d(p.aD("scan_booking_arrival",A.U(["p_scan",d,"p_booking",e.c],r,q),q),$async$b1E)
case 10:o=g
x=8
break
case 9:p=$.O().b
p===$&&A.b()
x=11
return A.d(p.aD("scan_check_in",A.U(["p_scan",d,"p_wedding",e.b],r,q),q),$async$b1E)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.a0M(null,"error")
x=1
break}r=A.o(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cp(A.o(q==null?"":q))
q=q==null?null:q.c6()
v=new A.a0M(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.a0M(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$b1E,w)},
aE7:function aE7(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
HK:function HK(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dli(d){return B.f.aJ(B.k.k(A.f7(d)),2,"0")+":"+B.f.aJ(B.k.k(A.f2(d)),2,"0")},
dvS(d){return new C.HL(d,null)},
dN6(){return new C.EX(null)},
dU1(d){return new C.H7(d,null)},
e0g(d){var x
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
default:x=A.b1a(d)
break}return x},
e0i(d){var x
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
e0h(d){var x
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
ao8:function ao8(d,e){this.c=d
this.a=e},
IV:function IV(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
HL:function HL(d,e){this.c=d
this.a=e},
aUL:function aUL(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cM2:function cM2(d,e){this.a=d
this.b=e},
cM3:function cM3(d,e,f){this.a=d
this.b=e
this.c=f},
cMa:function cMa(d){this.a=d},
cM9:function cM9(d){this.a=d},
cM8:function cM8(d){this.a=d},
cM7:function cM7(d){this.a=d},
cM6:function cM6(d,e){this.a=d
this.b=e},
cM4:function cM4(d,e,f){this.a=d
this.b=e
this.c=f},
cM5:function cM5(d){this.a=d},
xJ:function xJ(d,e,f){this.c=d
this.d=e
this.a=f},
xw:function xw(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bV3:function bV3(){},
EX:function EX(d){this.a=d},
ag_:function ag_(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bXc:function bXc(d,e){this.a=d
this.b=e},
bX5:function bX5(d){this.a=d},
bX6:function bX6(d){this.a=d},
bX7:function bX7(d,e){this.a=d
this.b=e},
bXj:function bXj(d,e){this.a=d
this.b=e},
bXi:function bXi(){},
bXk:function bXk(d,e){this.a=d
this.b=e},
bXb:function bXb(d,e){this.a=d
this.b=e},
bXh:function bXh(d){this.a=d},
bXf:function bXf(d){this.a=d},
bXg:function bXg(d,e){this.a=d
this.b=e},
bX3:function bX3(){},
bX1:function bX1(d){this.a=d},
bX2:function bX2(d){this.a=d},
bX4:function bX4(d){this.a=d},
bXa:function bXa(d){this.a=d},
bXl:function bXl(d){this.a=d},
bX8:function bX8(d){this.a=d},
bX9:function bX9(d,e){this.a=d
this.b=e},
bXe:function bXe(){},
bXd:function bXd(d){this.a=d},
H7:function H7(d,e){this.c=d
this.a=e},
ak9:function ak9(){this.c=this.a=this.d=null},
cAm:function cAm(d){this.a=d},
cAn:function cAn(d,e){this.a=d
this.b=e},
cAk:function cAk(d){this.a=d},
cAl:function cAl(d){this.a=d},
cAo:function cAo(d){this.a=d},
cAp:function cAp(d){this.a=d},
aVt:function aVt(d,e,f){this.c=d
this.d=e
this.a=f},
cOG:function cOG(d){this.a=d},
cOH:function cOH(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[94]
G=c[137]
H=c[262]
C=a.updateHolder(c[14],C)
D=c[317]
I=c[251]
K=c[318]
L=c[62]
F=c[319]
C.aBg.prototype={}
C.a9D.prototype={}
C.aE7.prototype={}
C.HK.prototype={
gau(d){return this.c}}
C.ao8.prototype={
t(d){var x=null
return A.v(x,this.c,B.m,x,x,$.dfE(),x,x,x,B.cJ,x,x,x)}}
C.IV.prototype={
t(d){var x=null,w=A.a([A.T(A.f(this.c,x,x,x,x,B.c2,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.f(v,x,x,x,x,B.bq,x,x))
v=this.e
if(v!=null)w.push(v)
return A.v(x,A.z(w,B.r,x,B.h,B.i,0,x),B.m,x,x,D.MJ,x,x,x,B.eD,x,x,x)}}
C.HL.prototype={
P(){return new C.aUL(A.J(y.N,y.R))}}
C.aUL.prototype={
MY(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$MY=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.dcH(u.a.c),$async$MY)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ac(t).yW("/u/"+A.o(s),null,y.X)
v=new A.aQ($.aZ,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$MY,w)},
a7j(d,e){var x=e.c
return x==null?"e"+e.b:x},
TL(d,e){return this.b0L(d,e)},
b0L(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$TL=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.m(new C.cM2(u,e))
t=d.b
t.toString
x=3
return A.d(C.b1E(t,e),$async$TL)
case 3:s=g
if(u.c==null){x=1
break}u.m(new C.cM3(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$TL,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.MY()
return A.cx(null,B.bu,A.bN(!0,A.awJ(new C.cMa(x),w,y.A),null,B.a4,!0),!0,null)},
bmR(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bYr
break
case"own_code":x=D.bYG
break
case"not_found":x=D.bY1
break
default:x=D.bYJ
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
q=A.a([B.lZ,A.b3(r,o?B.a1:B.hE,p,p,96),B.Z,A.f(v,p,p,p,p,B.fO,B.a5,p),B.O,A.f(u,p,p,p,p,D.cc3,B.a5,p)],x)
if(o)B.e.n(q,A.a([B.cj,new A.aq(A.bH(B.ux,new C.cM8(this),p),p)],x))
return q},
b5q(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.z(A.a([new A.cn(r,44,d.d,!1,!0,s),B.a3,A.T(A.x(A.a([A.f(r,s,s,s,s,B.kR,s,s),D.cfi],x),B.A,s,B.h,B.i),1),B.a7,D.cyl],x),B.r,s,B.h,B.i,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.R,new A.cX(B.b9,s,s,A.aA(new A.aq(A.fG(D.chY,new C.cM6(this,d),A.fu(s,s,B.u,s,s,s,s,s,s,B.z,s,s,B.cp,s,B.al,B.b7,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ao8(A.x(w,B.C,s,B.h,B.i),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bs,D.cfW],x))
else for(t=0;t<v.length;v.length===u||(0,A.G)(v),++t)B.e.n(w,this.beb(0,d,v[t]))
return w},
beb(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a7j(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
r=A.a([A.f(f.d,n,n,n,n,B.kR,n,n)],x)
q=f.e
if(q!=null)r.push(new A.I(B.jq,A.f(B.c_[A.d7(q)-1]+" "+A.au(q)+" "+B.aJ[A.aj(q)-1],n,n,n,n,B.G,n,n),n))
r.push(B.ag)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.IV("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.IV("Pessoas",A.o(p),n,n))
q.push(new C.IV("Chegada",n,v?new C.xJ("Registada \xe0s "+C.dli(w),!0,n):D.afE,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.xJ(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.cym
p=v?new C.xJ("Registada \xe0s "+C.dli(w),!0,n):D.afE
B.e.n(r,A.a([new C.IV("Bilhete",n,q,n),new C.IV("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.I(B.ki,A.f(t,n,n,n,n,B.kO,n,n),n))
i=A.a([B.bs,i,B.am,new C.ao8(A.x(r,B.C,n,B.h,B.i),n)],x)
if(s||k)i.push(B.R)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cM4(o,e,f):n
if(r===m)r=B.Ag
else r=A.f(k?"Registar chegada":"Registar entrada",n,n,n,n,B.jU,n,n)
t.push(A.T(A.aA(new A.aq(A.bH(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.af)
x.push(A.T(A.aA(new A.aq(A.fG(D.cjZ,new C.cM5(o),A.fu(n,n,B.u,n,n,n,n,n,n,B.z,n,n,n,n,B.al,B.b7,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.z(t,B.r,n,B.h,B.i,0,n))
return i}}
C.xJ.prototype={
t(d){var x=null,w=this.d,v=w?B.ea:B.f8,u=A.X(999)
return A.v(x,A.f(this.c,x,x,x,x,A.aG(x,x,w?B.ec:B.cg,x,x,x,x,x,x,x,x,12,x,x,B.B,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.m,x,x,new A.L(v,x,x,u,x,x,B.x),x,x,x,B.ep,x,x,x)}}
C.xw.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.lY:A.f(x.c,w,w,w,w,B.fj,w,w)
if(x.e)v=new A.aq(A.fG(u,x.d,A.fu(w,w,B.u,w,w,w,w,w,w,B.z,w,w,w,w,B.al,B.b7,w,w,w,w)),w)
else{v=v?new C.bV3():x.d
v=new A.aq(A.bH(u,v,A.ca(B.P,B.z.cC(0.35),B.u,B.u,w,w,B.al,w,w,w)),w)}return A.aA(v,52,1/0)}}
C.EX.prototype={
P(){return new C.ag_(new A.aO(B.aw,$.ae()))}}
C.ag_.prototype={
q(){this.XE()
var x=this.e
x.a_$=$.ae()
x.W$=0
this.a8()},
XE(){var x,w=this,v=w.y
if(v!=null){x=$.O().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.yZ(v)}w.y=null
v=w.z
if(v!=null)v.av(0)
v=w.Q
if(v!=null)v.av(0)},
bmM(d){this.m(new C.bXc(this,d))},
TM(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$TM=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.m(new C.bX5(u))
t=B.f.C(u.e.a.a)
s=u.d
x=3
return A.d(C.d1x(s,t.length===0?null:t),$async$TM)
case 3:r=e
if(u.c==null){x=1
break}u.m(new C.bX6(u))
q=r.b
if(q==null){s=r.a
v=u.bse(s==null?"error":s)
x=1
break}u.m(new C.bX7(u,q))
u.bwl(q)
case 1:return A.l(v,w)}})
return A.m($async$TM,w)},
bwl(d){var x=this
x.XE()
x.y=C.eah(d.a,x.gbie())
x.z=A.qS(B.hI,new C.bXj(x,d))
x.Q=A.qS(B.wb,new C.bXk(x,d))},
a84(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.m(new C.bXb(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.av(0)
x=w.Q
if(x!=null)x.av(0)}},
bse(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hw(!0,new C.bXh(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.S(y.q).f.a2(A.c3(w,w,w,w,w,B.y,w,A.f(x,w,w,w,w,w,w,w),w,B.W,w,w,w,w,w,w,w,w,w,w))},
Ez(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Ez=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.hw(!0,new C.bX3(),t,y.x),$async$Ez)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.d0x(s.a),$async$Ez)
case 6:if(u.c==null){x=1
break}case 4:u.XE()
u.m(new C.bX4(u))
case 1:return A.l(v,w)}})
return A.m($async$Ez,w)},
ate(){this.XE()
this.m(new C.bXa(this))},
ap1(){var x,w=this
if(w.r!=null)if(w.w==="open")w.Ez()
else w.ate()
else{x=w.c
x.toString
A.ah(x,!1).j0()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.j_(B.ee,!1,x.gb5n(),"Voltar"),s=A.f(u?"Cobrar":"QR para pagar",w,w,w,w,B.fO,w,w)
return A.aBY(u,A.cx(w,B.bu,A.bN(!0,new A.I(K.Ev,A.x(A.a([new A.cX(B.b9,w,w,t,w),B.R,s,B.bs,A.T(u?x.bem():x.bnj(v),1)],y.p),B.C,w,B.h,B.i),w),w,B.a4,!0),!0,w),new C.bXl(x),y.K)},
bem(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bX8(o),j=$.dfE(),i=y.p
j=A.v(n,A.x(A.a([A.f(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.G,B.a5,n),B.ag,A.bk(n,n,n,A.f(E.d1Y(m),n,n,n,n,D.c7A,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a9,n)],i),B.r,n,B.h,B.i),B.m,n,n,j,n,n,n,D.avh,n,n,n)
m=A.X(999)
x=A.aX(B.bf,B.K,0.5)
m=A.a([j,B.ag,A.v(n,A.z(A.a([D.cfy,B.af,A.T(A.cv(n,B.ae,!1,n,!0,B.y,n,A.cz(),o.e,n,n,n,n,n,2,D.aIP,B.a2,!0,n,!0,n,!1,n,B.aF,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ar,n,n,n,n,n,n,n,n,n,n,n,B.kP,!0,B.aC,n,B.i3,n,n,n,n),1)],i),B.r,n,B.h,B.i,0,n),B.m,n,n,new A.L(B.u,n,x,m,n,n,B.x),n,44,n,B.cp,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bFW[w]
x=B.e.gI(v)==="1"?16:10
u=A.a([],i)
for(t=A.cq(v,0,j),s=J.ab(t.a),r=t.b,t=new A.aS(s,r,A.w(t).i("aS<1>"));t.p();){q=t.c
q=q>=0?new A.S(r+q,s.gB(s)):A.af(A.bp())
p=A.a([],i)
if(q.a>0)p.push(B.af)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bF(n,x,n,n),A.z(u,B.r,n,B.h,B.i,0,n)],i))}m=A.T(A.d6(m,n,B.a4,n,!1,!1),1)
j=o.f
return A.x(A.a([m,B.R,new C.xw("Mostrar o QR para pagar",l?o.gap2():n,!1,j,n)],i),B.C,n,B.h,B.i)},
bnj(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.cm(new A.a9(Date.now(),0,!1)).a
x=h<0?0:B.k.aQ(h,1e6)
w=""+B.k.aQ(x,60)+":"+B.f.aJ(B.k.k(B.k.az(x,60)),2,"0")
v=B.f.C(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.S("Pago \xe0s "+C.dli(h==null?new A.a9(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bW0
break
case"cancelled":h=D.bVS
break
default:h=D.bXr
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bXe()
q=j.c
q.toString
q=A.n_(q,!1).X(0,$.bb(),y.D).b
p=q==null?i:q.x
q=$.dfE()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.C(p).length!==0)n.push(A.f(B.f.C(p),i,i,i,i,B.kR,B.a5,i))
n.push(new A.I(B.jq,A.f(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.G,B.a5,i),i))
n.push(B.R)
if(g)n.push(D.c2d)
else{m=A.X(16)
l=A.aX(B.bf,B.K,0.5)
k=f?1:0.15
n.push(A.v(i,A.e8(A.aCl(B.u,A.jA("/pagar/"+d.b),B.tU,B.tV,B.a4,"QR para pagar "+E.d1Y(j.d),186),k),B.m,i,i,new A.L(B.u,i,l,m,i,i,B.x),i,i,i,B.cJ,i,i,i))}n.push(B.R)
n.push(A.f(E.d1Y(j.d),i,i,i,i,B.fO,i,i))
n.push(B.an)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.f(m,i,i,i,i,B.G,B.a5,i))
if(f)B.e.n(n,A.a([B.ag,D.cyn],o))
q=A.v(i,A.x(n,B.r,i,B.h,B.i),B.m,i,i,q,i,i,i,B.cJ,i,i,i)
n=A.bk(i,i,i,h.$2("Estado",new C.xJ(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a9,i)
h=A.a([A.T(A.d6(A.a([q,B.aB,n,h.$2("Expira em",A.f(f?w:"\u2014",i,i,i,i,B.bq,i,i))],o),i,B.a4,i,!1,!1),1),B.R],o)
if(f)h.push(new C.xw("Cancelar cobran\xe7a",j.gb5o(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.xw("Nova cobran\xe7a",j.gbgD(),!1,!1,i),B.ag,new C.xw("Fechar",new C.bXd(j),!0,!1,i)],o))
else h.push(new C.xw("Mostrar outro QR",j.gap2(),!1,j.f,i))
return A.x(h,B.C,i,B.h,B.i)}}
C.H7.prototype={
P(){return new C.ak9()}}
C.ak9.prototype={
ac(){this.an()
this.Ku()},
Ku(){var x=0,w=A.n(y.H),v=this,u
var $async$Ku=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.m(new C.cAm(v))
x=2
return A.d(C.d7t(v.a.c),$async$Ku)
case 2:u=e
if(v.c!=null)v.m(new C.cAn(v,u))
return A.l(null,w)}})
return A.m($async$Ku,w)},
aZ9(d){var x=null,w=d.e,v=w==null?x:B.f.C(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.pd("",d.c,"pay_request",d.d/100,x,x,new C.cAk(this),!1,new C.cAl(d),B.Y8,x,w,C.e8E(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.Xf(this.aZ9(t),u)
x=s?"Pagar":C.e0i(t.a)
if(s)s=D.aMb
else{s=t.a
w=y.p
v=A.a([A.bY(A.yG(s==="paid"?B.fU:B.mI,3,u,120),u,u),B.R,A.f(C.e0h(s),u,u,u,u,B.jQ,B.a5,u),B.bd],w)
if(s==="error")B.e.n(v,A.a([new C.xw("Tentar outra vez",this.gb5p(),!1,!1,u),B.ag,new C.xw("Fechar",new C.cAo(d),!0,!1,u)],w))
else v.push(new C.xw("OK",new C.cAp(d),!1,!1,u))
s=v}return new C.aVt(x,s,u)}}
C.aVt.prototype={
t(d){var x=null,w=A.aJ(d,x,y.w).w,v=A.T(A.cZ(B.bA,x,B.a2,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cOG(d),x,x,x,x,x,x,!1,B.aS),1),u=y.p,t=A.a([A.bY(A.v(x,x,B.m,x,x,new A.L(F.O0,x,x,A.X(3),x,x,B.x),x,5,x,x,x,x,40),x,x),B.aB,A.z(A.a([A.T(A.f(this.c,x,x,x,x,B.aP,x,x),1),A.j_(B.hg,!1,new C.cOH(d),"Fechar")],u),B.r,x,B.h,B.i,0,x),B.Z],u)
B.e.n(t,this.d)
return A.ia(!1,B.aO,!0,x,A.x(A.a([v,A.v(x,A.x(t,B.C,x,B.h,B.I),B.m,x,x,F.MO,x,x,x,new A.Z(20,10,20,20+w.r.d),x,x,1/0)],u),B.r,x,B.jD,B.i),B.m,x,0,x,x,x,x,x,B.ho)}}
var z=a.updateTypes(["E<~>()","~()","F(N,lB<HK>)","~(c)","c(c)"])
C.d3T.prototype={
$1(d){return this.a.$1(A.o(d.e.h(0,"status")))},
$S:164}
C.cM2.prototype={
$0(){var x=this.a
return x.f=x.a7j(0,this.b)},
$S:0}
C.cM3.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a7j(0,this.b),this.c)},
$S:0}
C.cMa.prototype={
$2(d,e){var x,w,v,u=null,t=e.b
if(t==null)return D.c32
x=y.p
w=A.a([A.z(A.a([A.j_(B.ee,!1,new C.cM9(d),"Voltar")],x),B.r,u,B.h,B.i,0,u)],x)
v=t.a==="ok"
if(v)B.e.n(w,A.a([B.R,D.cps,B.bs],x))
else w.push(B.Z)
x=this.a
if(!v)B.e.n(w,x.bmR(t))
else B.e.n(w,x.b5q(t))
return A.d6(w,u,B.PY,u,!1,!1)},
$S:z+2}
C.cM9.prototype={
$0(){return A.ah(this.a,!1).j0()},
$S:0}
C.cM8.prototype={
$0(){var x=this.a
return x.m(new C.cM7(x))},
$S:0}
C.cM7.prototype={
$0(){var x=this.a
return x.d=x.MY()},
$S:0}
C.cM6.prototype={
$0(){var x=this.a.c
x.toString
return A.ac(x).ag("/u/"+A.o(this.b.r),null,y.X)},
$S:0}
C.cM4.prototype={
$0(){return this.a.TL(this.b,this.c)},
$S:0}
C.cM5.prototype={
$0(){var x=this.a.c
x.toString
return A.ac(x).ag("/cobrar",null,y.X)},
$S:0}
C.bV3.prototype={
$0(){},
$S:0}
C.bXc.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.k.aQ(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dF(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bX5.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bX6.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bX7.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bXj.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.fg(new A.a9(Date.now(),0,!1)))x.a84("expired")
else x.m(new C.bXi())},
$S:61}
C.bXi.prototype={
$0(){},
$S:0}
C.bXk.prototype={
$1(d){return this.aK3(d)},
aK3(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.aq4(A.U(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.r(J.i(t,"state"),"paid"))s.a84("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:514}
C.bXb.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.a9(Date.now(),0,!1)},
$S:0}
C.bXh.prototype={
$1(d){var x=null
return new A.fh(D.cfP,D.cjx,A.a([new A.aq(A.d2(B.nJ,x,x,new C.bXf(d),x,x),x),new A.aq(A.bH(D.ch6,new C.bXg(this.a,d),x),x)],y.p),x)},
$S:21}
C.bXf.prototype={
$0(){return A.ah(this.a,!1).bf()},
$S:0}
C.bXg.prototype={
$0(){A.ah(this.b,!1).bf()
var x=this.a.c
x.toString
A.ac(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
C.bX3.prototype={
$1(d){var x=null
return new A.fh(D.cj9,D.cit,A.a([new A.aq(A.d2(D.cjw,x,x,new C.bX1(d),x,x),x),new A.aq(A.bH(D.ch2,new C.bX2(d),x),x)],y.p),x)},
$S:21}
C.bX1.prototype={
$0(){return A.ah(this.a,!1).ah(!1)},
$S:0}
C.bX2.prototype={
$0(){return A.ah(this.a,!1).ah(!0)},
$S:0}
C.bX4.prototype={
$0(){return this.a.r=null},
$S:0}
C.bXa.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.iv(0,B.j1)},
$S:0}
C.bXl.prototype={
$2(d,e){if(!d)this.a.ap1()},
$S:168}
C.bX8.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.X(16),t=A.X(16)
return A.T(A.bk(x,!0,x,A.ia(!1,B.aO,!0,x,A.fO(!1,t,!0,A.aA(A.bY(w?D.aHE:A.f(d,x,x,x,x,B.nH,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bX9(this.a,d),x,x,x,x,x,x,x),B.m,B.u,0,x,x,new A.fY(u,D.Mu),x,x,B.dy),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a9,x),1)},
$S:123}
C.bX9.prototype={
$0(){return this.a.bmM(this.b)},
$S:0}
C.bXe.prototype={
$2(d,e){var x=null
return A.v(x,A.z(A.a([A.T(A.f(d,x,x,x,x,B.c2,x,x),1),e],y.p),B.r,x,B.h,B.i,0,x),B.m,x,x,D.MJ,x,x,x,B.bZ,x,x,x)},
$S:1469}
C.bXd.prototype={
$0(){var x=this.a.c
x.toString
return A.ah(x,!1).j0()},
$S:0}
C.cAm.prototype={
$0(){return this.a.d=null},
$S:0}
C.cAn.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cAk.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aKm(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aKm(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.aq4(A.U(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a7(s)
if(J.r(r.h(s,"state"),"paid"))throw A.t(D.amF)
t=r.h(s,"error")
if(t!=null)throw A.t(A.b73(A.o(t)))
v=A.d7u(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:167}
C.cAl.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.q0
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.aq4(A.U(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.S(r.r(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1470}
C.cAo.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cAp.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cOG.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cOH.prototype={
$0(){return A.i2(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"e8E","e0g",4)
var u
w(u=C.ag_.prototype,"gap2","TM",0)
v(u,"gbie","a84",3)
w(u,"gb5o","Ez",0)
w(u,"gbgD","ate",1)
w(u,"gb5n","ap1",1)
w(C.ak9.prototype,"gb5p","Ku",0)})();(function inheritance(){var x=a.inheritMany
x(A.P,[C.aBg,C.a9D,C.aE7,C.HK])
x(A.bs,[C.d3T,C.bXj,C.bXk,C.bXh,C.bX3,C.bX8,C.cAk])
x(A.F,[C.ao8,C.IV,C.xJ,C.xw,C.aVt])
x(A.K,[C.HL,C.EX,C.H7])
x(A.a1,[C.aUL,C.ag_,C.ak9])
x(A.bM,[C.cM2,C.cM3,C.cM9,C.cM8,C.cM7,C.cM6,C.cM4,C.cM5,C.bV3,C.bXc,C.bX5,C.bX6,C.bX7,C.bXi,C.bXb,C.bXf,C.bXg,C.bX1,C.bX2,C.bX4,C.bXa,C.bX9,C.bXd,C.cAm,C.cAn,C.cAl,C.cAo,C.cAp,C.cOG,C.cOH])
x(A.cj,[C.cMa,C.bXl,C.bXe])})()
A.bt(b.typeUniverse,JSON.parse('{"ao8":{"F":[],"e":[],"h":[]},"IV":{"F":[],"e":[],"h":[]},"HL":{"K":[],"e":[],"h":[]},"aUL":{"a1":["HL"]},"xJ":{"F":[],"e":[],"h":[]},"xw":{"F":[],"e":[],"h":[]},"EX":{"K":[],"e":[],"h":[]},"ag_":{"a1":["EX"]},"H7":{"K":[],"e":[],"h":[]},"ak9":{"a1":["H7"]},"aVt":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cI"),E:x("p<aE7>"),s:x("p<c>"),p:x("p<e>"),P:x("a2<c,@>"),f:x("a2<@,@>"),w:x("dw"),K:x("P"),y:x("a9D"),m:x("pe"),k:x("+(c,bm)"),R:x("+at,result(a9?,c)"),u:x("+error,request(c?,aBg?)"),A:x("HK"),N:x("c"),v:x("aQ<HK>"),q:x("dh"),x:x("C"),z:x("@"),g:x("q<@>?"),X:x("P?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Mu=new A.be(B.bf,0.5,B.K,-1)
D.aik=new A.dz(D.Mu,B.aa,B.aa,B.aa)
D.MJ=new A.L(null,null,D.aik,null,null,null,B.x)
D.amF=new A.F1("invalid_state")
D.avh=new A.Z(14,18,14,18)
D.aFo=new A.b8(57483,"HeroiconsSolid",null,!1)
D.aHE=new A.b0(D.aFo,22,B.z,null,null,null)
D.aIP=new A.dI(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aK,null,null,B.aK,B.aK,!0,null,null,null,null)
D.c2H=new A.ls(40,40,20,B.u,0,null)
D.c2A=new A.ls(null,32,12,B.u,1,null)
D.aD5=new A.b7(1,B.ad,D.c2A,null)
D.bAl=x([D.c2H,B.a3,D.aD5],y.p)
D.bZx=new A.kZ(B.bC,B.h,B.i,B.r,null,B.bY,null,0,D.bAl,null)
D.c2B=new A.ls(null,120,22,B.u,1,null)
D.c2G=new A.ls(null,56,22,B.u,2,null)
D.c2J=new A.ls(null,52,26,B.u,2,null)
D.aMb=x([D.bZx,B.bs,D.c2B,B.R,D.c2G,B.Z,D.c2J],y.p)
D.bBa=x(["1","2","3"],y.s)
D.bzT=x(["4","5","6"],y.s)
D.bxB=x(["7","8","9"],y.s)
D.bau=x(["00","0","del"],y.s)
D.bFW=x([D.bBa,D.bzT,D.bxB,D.bau],A.B("p<q<c>>"))
D.a4D=new C.a9D("error",null,"",0,null)
D.bVS=new A.S("Cancelado",!1)
D.bW0=new A.S("Expirou",!1)
D.bXr=new A.S("\xc0 espera\u2026",!1)
D.bY1=new A.bV(I.lx,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bYr=new A.bV(B.hO,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bYG=new A.bV(B.p3,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bYJ=new A.bV(B.FH,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bD4=x([],y.E)
D.J9=new C.HK("error",null,null,null,D.bD4,"entry",null)
D.axB=new A.nv(B.fU,150,3,null,null)
D.amg=new A.ej(B.E,null,null,D.axB,null)
D.c2d=new A.bF(null,214,D.amg,null)
D.c32=new A.zQ(!1,3,null)
D.c7A=new A.R(!0,B.z,null,null,null,null,44,B.B,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cc3=new A.R(!0,B.z,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfi=new A.A("Leste o QR agora",null,B.G,null,null,null,null,null,null,null)
D.cfy=new A.A("O qu\xea",null,B.G,null,null,null,null,null,null,null)
D.cfP=new A.A("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.cfW=new A.A("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.j4,null,null,null,null,null,null,null)
D.ch2=new A.A("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.ch6=new A.A("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.chY=new A.A("Ver perfil",null,B.ql,null,null,null,null,null,null,null)
D.cit=new A.A("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cj9=new A.A("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cjw=new A.A("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cjx=new A.A("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cjZ=new A.A("Cobrar",null,B.jU,null,null,null,null,null,null,null)
D.cps=new A.A("Quem \xe9",null,B.fO,null,null,null,null,null,null,null)
D.cyl=new C.xJ("Verificado",!0,null)
D.afE=new C.xJ("Por registar",!1,null)
D.cym=new C.xJ("Sem bilhete pago",!1,null)
D.cyn=new C.xJ("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eki","dfE",()=>{var w=A.X(16)
return A.dMR(A.aX(B.bf,B.K,0.5),w,null,B.u,null,null,B.x)})})()};
(a=>{a["L08QTG+H6AUpfSPYpJASbBJJJ7k="]=a.current})($__dart_deferred_initializers__);