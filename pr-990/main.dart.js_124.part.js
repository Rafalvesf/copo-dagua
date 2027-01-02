((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cW5(d,e){return C.dZO(d,e)},
dZO(d,e){var x=0,w=A.m(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cW5=A.i(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.M().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.az("create_pay_request",A.U(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cW5)
case 7:s=g
r=y.f
if(r.b(s)&&J.p(J.h(s,"result"),"ok")){r=A.n(J.h(s,"id"))
q=A.n(J.h(s,"code"))
p=A.co(A.n(J.h(s,"expires_at")))
p=p==null?null:p.c1()
if(p==null)p=new A.a8(Date.now(),0,!1).cr(6e8)
v=new A.a_h(null,new C.ayB(r,q,p))
x=1
break}r=r.b(s)?A.n(J.h(s,"result")):"error"
v=new A.a_h(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.a_h("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$cW5,w)},
cV5(d){return C.dZ5(d)},
dZ5(d){var x=0,w=A.m(y.H),v=1,u=[],t,s,r,q
var $async$cV5=A.i(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.M().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.az("cancel_pay_request",A.U(["p_id",d],y.N,s),s),$async$cV5)
case 6:v=1
x=5
break
case 3:v=2
q=u.pop()
x=5
break
case 2:x=1
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$cV5,w)},
e0Q(d,e){var x=$.M().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.Nh(0,"pay-request-"+d,B.zv).Pg(new C.cYr(e),B.Io,new G.GA(H.zk,"id",d),"public","pay_requests").R1(0)},
d0Y(d){return C.e27(d)},
e27(d){var x=0,w=A.m(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$d0Y=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.M().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.az("pay_request_info",A.U(["p_code",d],y.N,q),q),$async$d0Y)
case 7:s=f
if(!y.f.b(s)){v=D.a44
x=1
break}r=A.n(J.h(s,"result"))
q=A.x(J.h(s,"id"))
p=J.h(s,"merchant")
p=A.n(p==null?"":p)
o=A.az(J.h(s,"amount_cents"))
o=o==null?null:B.j.G(o)
if(o==null)o=0
n=A.x(J.h(s,"description"))
v=new C.a80(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a44
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$d0Y,w)},
aoi(d){return C.e_d(d)},
e_d(d){var x=0,w=A.m(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$aoi=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.M().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.eY("event-pay",d),$async$aoi)
case 7:s=f
r=s.a
o=y.N
n=y.z
o=y.f.b(r)?J.h9(r,o,n):A.U(["error","unknown_error"],o,n)
v=o
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.af(l)
if(o instanceof A.oA){q=o
p=q.b
o=y.N
n=y.z
o=y.f.b(p)?J.h9(p,o,n):A.U(["error","unknown_error"],o,n)
v=o
x=1
break}else{o=A.U(["error","network"],y.N,y.z)
v=o
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$aoi,w)},
ayB:function ayB(d,e,f){this.a=d
this.b=e
this.c=f},
cYr:function cYr(d){this.a=d},
a80:function a80(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
d69(d){return C.e2W(d)},
e2W(b0){var x=0,w=A.m(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$d69=A.i(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.M().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.az("scan_qr",A.U(["p_token",b0],y.N,o),o),$async$d69)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.IL
x=1
break}o=A.n(J.h(s,"result"))
n=A.x(J.h(s,"scan_id"))
m=A.x(J.h(s,"name"))
l=A.x(J.h(s,"avatar_url"))
r=A.a([],y.E)
k=y.g
j=k.a(J.h(s,"items"))
j=J.a9(j==null?B.al:j)
while(j.q()){q=j.gB(j)
if(p.b(q)){i=q
h=J.a6(i)
g=h.h(i,"ticket")
f=A.n(h.h(i,"kind"))
e=A.n(h.h(i,"wedding_id"))
d=A.x(h.h(i,"booking_id"))
a0=h.h(i,"event")
a0=A.n(a0==null?"Evento":a0)
a1=h.h(i,"date")
a1=A.co(A.n(a1==null?"":a1))
a2=A.x(h.h(i,"booking_number"))
a3=A.az(h.h(i,"people"))
a3=a3==null?null:B.j.G(a3)
a4=J.p(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.x(J.h(g,"status")):null
if(a5){a5=A.az(J.h(g,"quantity"))
a5=a5==null?null:B.j.G(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.co(A.n(a7==null?"":a7))
a7=a7==null?null:a7.c1()
J.p(h.h(i,"can_charge"),!0)
J.b4(r,new C.aBn(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.x(J.h(s,"mode"))
if(p==null){p=k.a(J.h(s,"items"))
p=p==null?null:J.eb(p)
p=p===!0?"entry":"profile"}k=A.x(J.h(s,"profile_id"))
v=new C.H0(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.af(a9) instanceof A.cK){v=D.IL
x=1
break}else{v=D.IL
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$d69,w)},
aZs(d,e){return C.e2V(d,e)},
e2V(d,e){var x=0,w=A.m(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aZs=A.i(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.M().b
p===$&&A.b()
x=10
return A.d(p.az("scan_booking_arrival",A.U(["p_scan",d,"p_booking",e.c],r,q),q),$async$aZs)
case 10:o=g
x=8
break
case 9:p=$.M().b
p===$&&A.b()
x=11
return A.d(p.az("scan_check_in",A.U(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aZs)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.a_f(null,"error")
x=1
break}r=A.n(J.h(s,"result"))
q=J.h(s,"arrived_at")
if(q==null)q=J.h(s,"checked_in_at")
q=A.co(A.n(q==null?"":q))
q=q==null?null:q.c1()
v=new A.a_f(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.a_f(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$aZs,w)},
aBn:function aBn(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
H0:function H0(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
deh(d){return B.f.aF(B.l.j(A.f1(d)),2,"0")+":"+B.f.aF(B.l.j(A.eX(d)),2,"0")},
doG(d){return new C.H1(d,null)},
dEJ(){return new C.Eh(null)},
dLj(d){return new C.Gn(d,null)},
dRZ(d){var x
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
default:x=A.aZ_(d)
break}return x},
dS0(d){var x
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
dS_(d){var x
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
amg:function amg(d,e){this.c=d
this.a=e},
I4:function I4(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
H1:function H1(d,e){this.c=d
this.a=e},
aRH:function aRH(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cFy:function cFy(d,e){this.a=d
this.b=e},
cFz:function cFz(d,e,f){this.a=d
this.b=e
this.c=f},
cFG:function cFG(d){this.a=d},
cFF:function cFF(d){this.a=d},
cFE:function cFE(d){this.a=d},
cFD:function cFD(d){this.a=d},
cFC:function cFC(d,e){this.a=d
this.b=e},
cFA:function cFA(d,e,f){this.a=d
this.b=e
this.c=f},
cFB:function cFB(d){this.a=d},
xc:function xc(d,e,f){this.c=d
this.d=e
this.a=f},
x_:function x_(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bOC:function bOC(){},
Eh:function Eh(d){this.a=d},
ae8:function ae8(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bQK:function bQK(d,e){this.a=d
this.b=e},
bQD:function bQD(d){this.a=d},
bQE:function bQE(d){this.a=d},
bQF:function bQF(d,e){this.a=d
this.b=e},
bQR:function bQR(d,e){this.a=d
this.b=e},
bQQ:function bQQ(){},
bQS:function bQS(d,e){this.a=d
this.b=e},
bQJ:function bQJ(d,e){this.a=d
this.b=e},
bQP:function bQP(d){this.a=d},
bQN:function bQN(d){this.a=d},
bQO:function bQO(d,e){this.a=d
this.b=e},
bQB:function bQB(){},
bQz:function bQz(d){this.a=d},
bQA:function bQA(d){this.a=d},
bQC:function bQC(d){this.a=d},
bQI:function bQI(d){this.a=d},
bQT:function bQT(d){this.a=d},
bQG:function bQG(d){this.a=d},
bQH:function bQH(d,e){this.a=d
this.b=e},
bQM:function bQM(){},
bQL:function bQL(d){this.a=d},
Gn:function Gn(d,e){this.c=d
this.a=e},
aij:function aij(){this.c=this.a=this.d=null},
ctT:function ctT(d){this.a=d},
ctU:function ctU(d,e){this.a=d
this.b=e},
ctR:function ctR(d){this.a=d},
ctS:function ctS(d){this.a=d},
ctV:function ctV(d){this.a=d},
ctW:function ctW(d){this.a=d},
aSl:function aSl(d,e,f){this.c=d
this.d=e
this.a=f},
cIb:function cIb(d){this.a=d},
cIc:function cIc(d){this.a=d}},D,I,K,L,F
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
C.ayB.prototype={}
C.a80.prototype={}
C.aBn.prototype={}
C.H0.prototype={}
C.amg.prototype={
t(d){var x=null
return A.t(x,this.c,B.m,x,x,$.d90(),x,x,x,B.cI,x,x,x)}}
C.I4.prototype={
t(d){var x=null,w=A.a([A.S(A.f(this.c,x,x,x,x,x,B.c0,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.f(v,x,x,x,x,x,B.bn,x,x))
v=this.e
if(v!=null)w.push(v)
return A.t(x,A.y(w,B.r,x,B.h,B.i,0,x),B.m,x,x,D.Mh,x,x,x,B.eA,x,x,x)}}
C.H1.prototype={
R(){return new C.aRH(A.P(y.N,y.R))}}
C.aRH.prototype={
M1(){var x=0,w=A.m(y.A),v,u=this,t,s,r
var $async$M1=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.d69(u.a.c),$async$M1)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.aa(t).yn("/u/"+A.n(s),null,y.X)
v=new A.aT($.b0,y.v)
x=1
break}v=r
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$M1,w)},
a62(d,e){var x=e.c
return x==null?"e"+e.b:x},
SM(d,e){return this.aZ7(d,e)},
aZ7(d,e){var x=0,w=A.m(y.H),v,u=this,t,s
var $async$SM=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:u.m(new C.cFy(u,e))
t=d.b
t.toString
x=3
return A.d(C.aZs(t,e),$async$SM)
case 3:s=g
if(u.c==null){x=1
break}u.m(new C.cFz(u,e,s))
case 1:return A.k(v,w)}})
return A.l($async$SM,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.M1()
return A.cu(null,B.bu,A.bL(!0,A.auw(new C.cFG(x),w,y.A),null,B.a5,!0),!0,null)},
bjF(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bXG
break
case"own_code":x=D.bXV
break
case"not_found":x=D.bXg
break
default:x=D.bXY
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
q=A.a([B.lP,A.b_(r,o?B.a_:B.hz,p,p,96),B.Y,A.f(v,p,p,p,p,p,B.fJ,B.a4,p),B.O,A.f(u,p,p,p,p,p,D.cbk,B.a4,p)],x)
if(o)B.e.n(q,A.a([B.cj,new A.ao(A.bF(B.uj,new C.cFE(this),p),p)],x))
return q},
b2A(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.y(A.a([new A.cm(r,44,d.d,!1,!0,s),B.a0,A.S(A.u(A.a([A.f(r,s,s,s,s,s,B.kJ,s,s),D.cez],x),B.A,s,B.h,B.i),1),B.a7,D.cxx],x),B.r,s,B.h,B.i,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.R,new A.cT(B.bb,s,s,A.ay(new A.ao(A.fp(D.chg,new C.cFC(this,d),A.fj(s,s,B.u,s,s,s,s,s,s,B.z,s,s,B.ch,s,B.am,B.b4,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.amg(A.u(w,B.B,s,B.h,B.i),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bp,D.cfc],x))
else for(t=0;t<v.length;v.length===u||(0,A.G)(v),++t)B.e.n(w,this.bb6(0,d,v[t]))
return w},
bb6(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a62(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
s=i}i=A.f(k?"A TUA MARCA\xc7\xc3O":"ENTRADA NO TEU EVENTO",n,n,n,n,n,B.aA,n,n)
x=y.p
r=A.a([A.f(f.d,n,n,n,n,n,B.kJ,n,n)],x)
q=f.e
if(q!=null)r.push(new A.H(B.jm,A.f(B.bY[A.d5(q)-1]+" "+A.as(q)+" "+B.aJ[A.ah(q)-1],n,n,n,n,n,B.G,n,n),n))
r.push(B.ag)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.I4("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.I4("Pessoas",A.n(p),n,n))
q.push(new C.I4("Chegada",n,v?new C.xc("Registada \xe0s "+C.deh(w),!0,n):D.af1,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.xc(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.cxy
p=v?new C.xc("Registada \xe0s "+C.deh(w),!0,n):D.af1
B.e.n(r,A.a([new C.I4("Bilhete",n,q,n),new C.I4("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.H(B.kc,A.f(t,n,n,n,n,n,B.kG,n,n),n))
i=A.a([B.bp,i,B.ak,new C.amg(A.u(r,B.B,n,B.h,B.i),n)],x)
if(s||k)i.push(B.R)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cFA(o,e,f):n
if(r===m)r=B.A_
else r=A.f(k?"Registar chegada":"Registar entrada",n,n,n,n,n,B.jQ,n,n)
t.push(A.S(A.ay(new A.ao(A.bF(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.af)
x.push(A.S(A.ay(new A.ao(A.fp(D.cjh,new C.cFB(o),A.fj(n,n,B.u,n,n,n,n,n,n,B.z,n,n,n,n,B.am,B.b4,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.y(t,B.r,n,B.h,B.i,0,n))
return i}}
C.xc.prototype={
t(d){var x=null,w=this.d,v=w?B.e5:B.f3,u=A.V(999)
return A.t(x,A.f(this.c,x,x,x,x,x,A.aF(x,x,w?B.e7:B.ce,x,x,x,x,x,x,x,x,12,x,x,B.C,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.m,x,x,new A.J(v,x,x,u,x,x,B.y),x,x,x,B.em,x,x,x)}}
C.x_.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.lO:A.f(x.c,w,w,w,w,w,B.fd,w,w)
if(x.e)v=new A.ao(A.fp(u,x.d,A.fj(w,w,B.u,w,w,w,w,w,w,B.z,w,w,w,w,B.am,B.b4,w,w,w,w)),w)
else{v=v?new C.bOC():x.d
v=new A.ao(A.bF(u,v,A.c9(B.P,B.z.cl(0.35),B.u,B.u,w,w,B.am,w,w,w)),w)}return A.ay(v,52,1/0)}}
C.Eh.prototype={
R(){return new C.ae8(new A.aK(B.ax,$.ac()))}}
C.ae8.prototype={
p(){this.WH()
var x=this.e
x.U$=$.ac()
x.X$=0
this.a8()},
WH(){var x,w=this,v=w.y
if(v!=null){x=$.M().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.yq(v)}w.y=null
v=w.z
if(v!=null)v.aA(0)
v=w.Q
if(v!=null)v.aA(0)},
bjz(d){this.m(new C.bQK(this,d))},
SN(){var x=0,w=A.m(y.H),v,u=this,t,s,r,q
var $async$SN=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.m(new C.bQD(u))
t=B.f.C(u.e.a.a)
s=u.d
x=3
return A.d(C.cW5(s,t.length===0?null:t),$async$SN)
case 3:r=e
if(u.c==null){x=1
break}u.m(new C.bQE(u))
q=r.b
if(q==null){s=r.a
v=u.boW(s==null?"error":s)
x=1
break}u.m(new C.bQF(u,q))
u.bsW(q)
case 1:return A.k(v,w)}})
return A.l($async$SN,w)},
bsW(d){var x=this
x.WH()
x.y=C.e0Q(d.a,x.gbf3())
x.z=A.qt(B.hC,new C.bQR(x,d))
x.Q=A.qt(B.vV,new C.bQS(x,d))},
a6L(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.m(new C.bQJ(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aA(0)
x=w.Q
if(x!=null)x.aA(0)}},
boW(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hl(!0,new C.bQP(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.T(y.q).f.a2(A.c2(w,w,w,w,w,B.x,w,A.f(x,w,w,w,w,w,w,w,w),w,B.W,w,w,w,w,w,w,w,w,w,w))},
DV(){var x=0,w=A.m(y.H),v,u=this,t,s
var $async$DV=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.hl(!0,new C.bQB(),t,y.x),$async$DV)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cV5(s.a),$async$DV)
case 6:if(u.c==null){x=1
break}case 4:u.WH()
u.m(new C.bQC(u))
case 1:return A.k(v,w)}})
return A.l($async$DV,w)},
ark(){this.WH()
this.m(new C.bQI(this))},
and(){var x,w=this
if(w.r!=null)if(w.w==="open")w.DV()
else w.ark()
else{x=w.c
x.toString
A.ag(x,!1).iJ()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.iM(B.dR,!1,x.gb2x(),"Voltar"),s=A.f(u?"Cobrar":"QR para pagar",w,w,w,w,w,B.fJ,w,w)
return A.azd(u,A.cu(w,B.bu,A.bL(!0,new A.H(K.E7,A.u(A.a([new A.cT(B.bb,w,w,t,w),B.R,s,B.bp,A.S(u?x.bbh():x.bk6(v),1)],y.p),B.B,w,B.h,B.i),w),w,B.a5,!0),!0,w),new C.bQT(x),y.K)},
bbh(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bQG(o),j=$.d90(),i=y.p
j=A.t(n,A.u(A.a([A.f(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,n,B.G,B.a4,n),B.ag,A.bf(n,n,n,A.f(E.cWx(m),n,n,n,n,n,D.c6S,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a9,n)],i),B.r,n,B.h,B.i),B.m,n,n,j,n,n,n,D.auy,n,n,n)
m=A.V(999)
x=A.aO(B.b9,B.K,0.5)
m=A.a([j,B.ag,A.t(n,A.y(A.a([D.ceP,B.af,A.S(A.ct(n,B.ae,!1,n,!0,B.x,n,A.cw(),o.e,n,n,n,n,n,2,D.aIa,B.a3,!0,n,!0,n,!1,n,B.aF,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ar,n,n,n,n,n,n,n,n,n,n,n,B.kH,!0,B.aC,n,B.hZ,n,n,n,n),1)],i),B.r,n,B.h,B.i,0,n),B.m,n,n,new A.J(B.u,n,x,m,n,n,B.y),n,44,n,B.ch,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bFl[w]
x=B.e.gI(v)==="1"?16:10
u=A.a([],i)
for(t=A.ch(v,0,j),s=J.a9(t.a),r=t.b,t=new A.aN(s,r,A.v(t).i("aN<1>"));t.q();){q=t.c
q=q>=0?new A.Q(r+q,s.gB(s)):A.ad(A.bk())
p=A.a([],i)
if(q.a>0)p.push(B.af)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bz(n,x,n,n),A.y(u,B.r,n,B.h,B.i,0,n)],i))}m=A.S(A.d3(m,n,B.a5,n,!1,!1),1)
j=o.f
return A.u(A.a([m,B.R,new C.x_("Mostrar o QR para pagar",l?o.gane():n,!1,j,n)],i),B.B,n,B.h,B.i)},
bk6(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.cp(new A.a8(Date.now(),0,!1)).a
x=h<0?0:B.l.aM(h,1e6)
w=""+B.l.aM(x,60)+":"+B.f.aF(B.l.j(B.l.av(x,60)),2,"0")
v=B.f.C(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.Q("Pago \xe0s "+C.deh(h==null?new A.a8(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bVf
break
case"cancelled":h=D.bV6
break
default:h=D.bWG
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bQM()
q=j.c
q.toString
q=A.mC(q,!1).Y(0,$.b8(),y.D).b
p=q==null?i:q.x
q=$.d90()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.C(p).length!==0)n.push(A.f(B.f.C(p),i,i,i,i,i,B.kJ,B.a4,i))
n.push(new A.H(B.jm,A.f(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,i,B.G,B.a4,i),i))
n.push(B.R)
if(g)n.push(D.c1s)
else{m=A.V(16)
l=A.aO(B.b9,B.K,0.5)
k=f?1:0.15
n.push(A.t(i,A.dj(A.azC(B.u,A.jp("/pagar/"+d.b),B.tF,B.tG,B.a5,"QR para pagar "+E.cWx(j.d),186),k),B.m,i,i,new A.J(B.u,i,l,m,i,i,B.y),i,i,i,B.cI,i,i,i))}n.push(B.R)
n.push(A.f(E.cWx(j.d),i,i,i,i,i,B.fJ,i,i))
n.push(B.an)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.f(m,i,i,i,i,i,B.G,B.a4,i))
if(f)B.e.n(n,A.a([B.ag,D.cxz],o))
q=A.t(i,A.u(n,B.r,i,B.h,B.i),B.m,i,i,q,i,i,i,B.cI,i,i,i)
n=A.bf(i,i,i,h.$2("Estado",new C.xc(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a9,i)
h=A.a([A.S(A.d3(A.a([q,B.aB,n,h.$2("Expira em",A.f(f?w:"\u2014",i,i,i,i,i,B.bn,i,i))],o),i,B.a5,i,!1,!1),1),B.R],o)
if(f)h.push(new C.x_("Cancelar cobran\xe7a",j.gb2y(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.x_("Nova cobran\xe7a",j.gbdv(),!1,!1,i),B.ag,new C.x_("Fechar",new C.bQL(j),!0,!1,i)],o))
else h.push(new C.x_("Mostrar outro QR",j.gane(),!1,j.f,i))
return A.u(h,B.B,i,B.h,B.i)}}
C.Gn.prototype={
R(){return new C.aij()}}
C.aij.prototype={
aa(){this.am()
this.JA()},
JA(){var x=0,w=A.m(y.H),v=this,u
var $async$JA=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.m(new C.ctT(v))
x=2
return A.d(C.d0Y(v.a.c),$async$JA)
case 2:u=e
if(v.c!=null)v.m(new C.ctU(v,u))
return A.k(null,w)}})
return A.l($async$JA,w)},
aWs(d){var x=null,w=d.e,v=w==null?x:B.f.C(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.oL("",d.c,"pay_request",d.d/100,x,x,new C.ctR(this),!1,new C.ctS(d),B.XD,x,w,C.e_g(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.VT(this.aWs(t),u)
x=s?"Pagar":C.dS0(t.a)
if(s)s=D.aLx
else{s=t.a
w=y.p
v=A.a([A.bX(A.y8(s==="paid"?B.fQ:B.ld,3,u,120),u,u),B.R,A.f(C.dS_(s),u,u,u,u,u,B.jM,B.a4,u),B.bd],w)
if(s==="error")B.e.n(v,A.a([new C.x_("Tentar outra vez",this.gb2z(),!1,!1,u),B.ag,new C.x_("Fechar",new C.ctV(d),!0,!1,u)],w))
else v.push(new C.x_("OK",new C.ctW(d),!1,!1,u))
s=v}return new C.aSl(x,s,u)}}
C.aSl.prototype={
t(d){var x=null,w=A.aE(d,x,y.w).w,v=A.S(A.cU(B.bz,x,B.a3,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cIb(d),x,x,x,x,x,x,!1,B.aS),1),u=y.p,t=A.a([A.bX(A.t(x,x,B.m,x,x,new A.J(F.Ny,x,x,A.V(3),x,x,B.y),x,5,x,x,x,x,40),x,x),B.aB,A.y(A.a([A.S(A.f(this.c,x,x,x,x,x,B.aP,x,x),1),A.iM(B.hb,!1,new C.cIc(d),"Fechar")],u),B.r,x,B.h,B.i,0,x),B.Y],u)
B.e.n(t,this.d)
return A.i2(!1,B.aO,!0,x,A.u(A.a([v,A.t(x,A.u(t,B.B,x,B.h,B.I),B.m,x,x,F.Mm,x,x,x,new A.Y(20,10,20,20+w.r.d),x,x,1/0)],u),B.r,x,B.jz,B.i),B.m,x,0,x,x,x,x,x,B.hj)}}
var z=a.updateTypes(["F<~>()","~()","C(L,lp<H0>)","~(c)","c(c)"])
C.cYr.prototype={
$1(d){return this.a.$1(A.n(d.e.h(0,"status")))},
$S:164}
C.cFy.prototype={
$0(){var x=this.a
return x.f=x.a62(0,this.b)},
$S:0}
C.cFz.prototype={
$0(){var x=this.a
x.f=null
x.e.k(0,x.a62(0,this.b),this.c)},
$S:0}
C.cFG.prototype={
$2(d,e){var x,w,v,u=null,t=e.b
if(t==null)return D.c2j
x=y.p
w=A.a([A.y(A.a([A.iM(B.dR,!1,new C.cFF(d),"Voltar")],x),B.r,u,B.h,B.i,0,u)],x)
v=t.a==="ok"
if(v)B.e.n(w,A.a([B.R,D.coM,B.bp],x))
else w.push(B.Y)
x=this.a
if(!v)B.e.n(w,x.bjF(t))
else B.e.n(w,x.b2A(t))
return A.d3(w,u,B.Pu,u,!1,!1)},
$S:z+2}
C.cFF.prototype={
$0(){return A.ag(this.a,!1).iJ()},
$S:0}
C.cFE.prototype={
$0(){var x=this.a
return x.m(new C.cFD(x))},
$S:0}
C.cFD.prototype={
$0(){var x=this.a
return x.d=x.M1()},
$S:0}
C.cFC.prototype={
$0(){var x=this.a.c
x.toString
return A.aa(x).ae("/u/"+A.n(this.b.r),null,y.X)},
$S:0}
C.cFA.prototype={
$0(){return this.a.SM(this.b,this.c)},
$S:0}
C.cFB.prototype={
$0(){var x=this.a.c
x.toString
return A.aa(x).ae("/cobrar",null,y.X)},
$S:0}
C.bOC.prototype={
$0(){},
$S:0}
C.bQK.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.l.aM(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.ed(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bQD.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bQE.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bQF.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bQR.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.fN(new A.a8(Date.now(),0,!1)))x.a6L("expired")
else x.m(new C.bQQ())},
$S:57}
C.bQQ.prototype={
$0(){},
$S:0}
C.bQS.prototype={
$1(d){return this.aHE(d)},
aHE(d){var x=0,w=A.m(y.H),v,u=this,t,s
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.aoi(A.U(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.p(J.h(t,"state"),"paid"))s.a6L("paid")
case 1:return A.k(v,w)}})
return A.l($async$$1,w)},
$S:400}
C.bQJ.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.a8(Date.now(),0,!1)},
$S:0}
C.bQP.prototype={
$1(d){var x=null
return new A.fb(D.cf5,D.ciQ,A.a([new A.ao(A.cY(B.ny,x,x,new C.bQN(d),x,x),x),new A.ao(A.bF(D.cgo,new C.bQO(this.a,d),x),x)],y.p),x)},
$S:20}
C.bQN.prototype={
$0(){return A.ag(this.a,!1).b9()},
$S:0}
C.bQO.prototype={
$0(){A.ag(this.b,!1).b9()
var x=this.a.c
x.toString
A.aa(x).ae("/partner-payments/setup",null,y.X)},
$S:0}
C.bQB.prototype={
$1(d){var x=null
return new A.fb(D.cis,D.chM,A.a([new A.ao(A.cY(D.ciP,x,x,new C.bQz(d),x,x),x),new A.ao(A.bF(D.cgk,new C.bQA(d),x),x)],y.p),x)},
$S:20}
C.bQz.prototype={
$0(){return A.ag(this.a,!1).ad(!1)},
$S:0}
C.bQA.prototype={
$0(){return A.ag(this.a,!1).ad(!0)},
$S:0}
C.bQC.prototype={
$0(){return this.a.r=null},
$S:0}
C.bQI.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.ij(0,B.iY)},
$S:0}
C.bQT.prototype={
$2(d,e){if(!d)this.a.and()},
$S:161}
C.bQG.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.V(16),t=A.V(16)
return A.S(A.bf(x,!0,x,A.i2(!1,B.aO,!0,x,A.fH(!1,t,!0,A.ay(A.bX(w?D.aGZ:A.f(d,x,x,x,x,x,B.nw,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bQH(this.a,d),x,x,x,x,x,x,x),B.m,B.u,0,x,x,new A.fU(u,D.M2),x,x,B.ds),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a9,x),1)},
$S:123}
C.bQH.prototype={
$0(){return this.a.bjz(this.b)},
$S:0}
C.bQM.prototype={
$2(d,e){var x=null
return A.t(x,A.y(A.a([A.S(A.f(d,x,x,x,x,x,B.c0,x,x),1),e],y.p),B.r,x,B.h,B.i,0,x),B.m,x,x,D.Mh,x,x,x,B.bX,x,x,x)},
$S:1396}
C.bQL.prototype={
$0(){var x=this.a.c
x.toString
return A.ag(x,!1).iJ()},
$S:0}
C.ctT.prototype={
$0(){return this.a.d=null},
$S:0}
C.ctU.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.ctR.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aHX(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aHX(d,e,f){var x=0,w=A.m(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.i(function(g,h){if(g===1)return A.j(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.aoi(A.U(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a6(s)
if(J.p(r.h(s,"state"),"paid"))throw A.q(D.alZ)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b3I(A.n(t)))
v=A.d0Z(s)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$3$paymentMethodId$phone,w)},
$S:165}
C.ctS.prototype={
$0(){var x=0,w=A.m(y.k),v,u=this,t,s,r,q
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.pP
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.aoi(A.U(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.Q(r.p(q.h(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$0,w)},
$S:1397}
C.ctV.prototype={
$0(){return A.hT(this.a,!0)},
$S:0}
C.ctW.prototype={
$0(){return A.hT(this.a,!0)},
$S:0}
C.cIb.prototype={
$0(){return A.hT(this.a,!0)},
$S:0}
C.cIc.prototype={
$0(){return A.hT(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"e_g","dRZ",4)
var u
w(u=C.ae8.prototype,"gane","SN",0)
v(u,"gbf3","a6L",3)
w(u,"gb2y","DV",0)
w(u,"gbdv","ark",1)
w(u,"gb2x","and",1)
w(C.aij.prototype,"gb2z","JA",0)})();(function inheritance(){var x=a.inheritMany
x(A.R,[C.ayB,C.a80,C.aBn,C.H0])
x(A.bo,[C.cYr,C.bQR,C.bQS,C.bQP,C.bQB,C.bQG,C.ctR])
x(A.C,[C.amg,C.I4,C.xc,C.x_,C.aSl])
x(A.I,[C.H1,C.Eh,C.Gn])
x(A.a_,[C.aRH,C.ae8,C.aij])
x(A.bN,[C.cFy,C.cFz,C.cFF,C.cFE,C.cFD,C.cFC,C.cFA,C.cFB,C.bOC,C.bQK,C.bQD,C.bQE,C.bQF,C.bQQ,C.bQJ,C.bQN,C.bQO,C.bQz,C.bQA,C.bQC,C.bQI,C.bQH,C.bQL,C.ctT,C.ctU,C.ctS,C.ctV,C.ctW,C.cIb,C.cIc])
x(A.cf,[C.cFG,C.bQT,C.bQM])})()
A.bp(b.typeUniverse,JSON.parse('{"amg":{"C":[],"e":[]},"I4":{"C":[],"e":[]},"H1":{"I":[],"e":[]},"aRH":{"a_":["H1"]},"xc":{"C":[],"e":[]},"x_":{"C":[],"e":[]},"Eh":{"I":[],"e":[]},"ae8":{"a_":["Eh"]},"Gn":{"I":[],"e":[]},"aij":{"a_":["Gn"]},"aSl":{"C":[],"e":[]}}'))
var y=(function rtii(){var x=A.A
return{D:x("cG"),E:x("o<aBn>"),s:x("o<c>"),p:x("o<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dr"),K:x("R"),y:x("a80"),m:x("oM"),k:x("+(c,bt)"),R:x("+at,result(a8?,c)"),u:x("+error,request(c?,ayB?)"),A:x("H0"),N:x("c"),v:x("aT<H0>"),q:x("de"),x:x("B"),z:x("@"),g:x("r<@>?"),X:x("R?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.M2=new A.bc(B.b9,0.5,B.K,-1)
D.ahJ=new A.dw(D.M2,B.aa,B.aa,B.aa)
D.Mh=new A.J(null,null,D.ahJ,null,null,null,B.y)
D.alZ=new A.Em("invalid_state")
D.auy=new A.Y(14,18,14,18)
D.aEH=new A.b1(57483,"HeroiconsSolid",null,!1)
D.aGZ=new A.aU(D.aEH,22,B.z,null,null,null)
D.aIa=new A.dE(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aK,null,null,B.aK,B.aK,!0,null,null,null,null)
D.c1Y=new A.lg(40,40,20,B.u,0,null)
D.c1R=new A.lg(null,32,12,B.u,1,null)
D.aCp=new A.b3(1,B.ad,D.c1R,null)
D.bzL=x([D.c1Y,B.a0,D.aCp],y.p)
D.bYM=new A.kL(B.bB,B.h,B.i,B.r,null,B.bV,null,0,D.bzL,null)
D.c1S=new A.lg(null,120,22,B.u,1,null)
D.c1X=new A.lg(null,56,22,B.u,2,null)
D.c2_=new A.lg(null,52,26,B.u,2,null)
D.aLx=x([D.bYM,B.bp,D.c1S,B.R,D.c1X,B.Y,D.c2_],y.p)
D.bAA=x(["1","2","3"],y.s)
D.bzh=x(["4","5","6"],y.s)
D.bwY=x(["7","8","9"],y.s)
D.b9Q=x(["00","0","del"],y.s)
D.bFl=x([D.bAA,D.bzh,D.bwY,D.b9Q],A.A("o<r<c>>"))
D.a44=new C.a80("error",null,"",0,null)
D.bV6=new A.Q("Cancelado",!1)
D.bVf=new A.Q("Expirou",!1)
D.bWG=new A.Q("\xc0 espera\u2026",!1)
D.bXg=new A.bU(I.lo,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bXG=new A.bU(B.hJ,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bXV=new A.bU(B.oR,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bXY=new A.bU(B.Fj,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bCy=x([],y.E)
D.IL=new C.H0("error",null,null,null,D.bCy,"entry",null)
D.awU=new A.mr(B.fQ,150,3,null,null)
D.alA=new A.e6(B.E,null,null,D.awU,null)
D.c1s=new A.bz(null,214,D.alA,null)
D.c2j=new A.ze(!1,3,null)
D.c6S=new A.N(!0,B.z,null,null,null,null,44,B.C,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cbk=new A.N(!0,B.z,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cez=new A.z("Leste o QR agora",null,B.G,null,null,null,null,null,null,null)
D.ceP=new A.z("O qu\xea",null,B.G,null,null,null,null,null,null,null)
D.cf5=new A.z("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.cfc=new A.z("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.j0,null,null,null,null,null,null,null)
D.cgk=new A.z("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.cgo=new A.z("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.chg=new A.z("Ver perfil",null,B.q9,null,null,null,null,null,null,null)
D.chM=new A.z("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cis=new A.z("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.ciP=new A.z("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.ciQ=new A.z("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cjh=new A.z("Cobrar",null,B.jQ,null,null,null,null,null,null,null)
D.coM=new A.z("Quem \xe9",null,B.fJ,null,null,null,null,null,null,null)
D.cxx=new C.xc("Verificado",!0,null)
D.af1=new C.xc("Por registar",!1,null)
D.cxy=new C.xc("Sem bilhete pago",!1,null)
D.cxz=new C.xc("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eak","d90",()=>{var w=A.V(16)
return A.dEt(A.aO(B.b9,B.K,0.5),w,null,B.u,null,null,B.y)})})()};
(a=>{a["pFXZtkbD5cEwSdr9M9K6bGVrSZU="]=a.current})($__dart_deferred_initializers__);