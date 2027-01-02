((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
d1Y(d,e){return C.e8I(d,e)},
e8I(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$d1Y=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.O().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aD("create_pay_request",A.U(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$d1Y)
case 7:s=g
r=y.f
if(r.b(s)&&J.r(J.i(s,"result"),"ok")){r=A.o(J.i(s,"id"))
q=A.o(J.i(s,"code"))
p=A.cq(A.o(J.i(s,"expires_at")))
p=p==null?null:p.c6()
if(p==null)p=new A.a9(Date.now(),0,!1).cq(6e8)
v=new A.a0P(null,new C.aBl(r,q,p))
x=1
break}r=r.b(s)?A.o(J.i(s,"result")):"error"
v=new A.a0P(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.a0P("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$d1Y,w)},
d0Y(d){return C.e7Z(d)},
e7Z(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$d0Y=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.O().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aD("cancel_pay_request",A.U(["p_id",d],y.N,s),s),$async$d0Y)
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
return A.m($async$d0Y,w)},
eaP(d,e){var x=$.O().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.Oj(0,"pay-request-"+d,B.zR).Qi(new C.d4j(e),B.IR,new G.Hl(H.zG,"id",d),"public","pay_requests").S8(0)},
d7U(d){return C.ec7(d)},
ec7(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$d7U=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.O().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aD("pay_request_info",A.U(["p_code",d],y.N,q),q),$async$d7U)
case 7:s=f
if(!y.f.b(s)){v=D.a4H
x=1
break}r=A.o(J.i(s,"result"))
q=A.y(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.o(p==null?"":p)
o=A.az(J.i(s,"amount_cents"))
o=o==null?null:B.j.H(o)
if(o==null)o=0
n=A.y(J.i(s,"description"))
v=new C.a9E(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a4H
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$d7U,w)},
aq9(d){return C.e98(d)},
e98(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$aq9=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.O().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f5("event-pay",d),$async$aq9)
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
return A.m($async$aq9,w)},
aBl:function aBl(d,e,f){this.a=d
this.b=e
this.c=f},
d4j:function d4j(d){this.a=d},
a9E:function a9E(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dd7(d){return C.ecX(d)},
ecX(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$dd7=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aD("scan_qr",A.U(["p_token",b0],y.N,o),o),$async$dd7)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.Jd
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
a4=J.r(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.y(J.i(g,"status")):null
if(a5){a5=A.az(J.i(g,"quantity"))
a5=a5==null?null:B.j.H(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cq(A.o(a7==null?"":a7))
a7=a7==null?null:a7.c6()
J.r(h.h(i,"can_charge"),!0)
J.b4(r,new C.aEd(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.y(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dP(p)
p=p===!0?"entry":"profile"}k=A.y(J.i(s,"profile_id"))
v=new C.HM(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.aa(a9) instanceof A.cP){v=D.Jd
x=1
break}else{v=D.Jd
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$dd7,w)},
b1M(d,e){return C.ecW(d,e)},
ecW(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$b1M=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.O().b
p===$&&A.b()
x=10
return A.d(p.aD("scan_booking_arrival",A.U(["p_scan",d,"p_booking",e.c],r,q),q),$async$b1M)
case 10:o=g
x=8
break
case 9:p=$.O().b
p===$&&A.b()
x=11
return A.d(p.aD("scan_check_in",A.U(["p_scan",d,"p_wedding",e.b],r,q),q),$async$b1M)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.a0N(null,"error")
x=1
break}r=A.o(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cq(A.o(q==null?"":q))
q=q==null?null:q.c6()
v=new A.a0N(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.a0N(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$b1M,w)},
aEd:function aEd(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
HM:function HM(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dlK(d){return B.f.aJ(B.k.k(A.f7(d)),2,"0")+":"+B.f.aJ(B.k.k(A.f3(d)),2,"0")},
dwr(d){return new C.HN(d,null)},
dNF(){return new C.F_(null)},
dUz(d){return new C.H8(d,null)},
e0O(d){var x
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
default:x=A.b1i(d)
break}return x},
e0Q(d){var x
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
e0P(d){var x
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
aob:function aob(d,e){this.c=d
this.a=e},
IW:function IW(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
HN:function HN(d,e){this.c=d
this.a=e},
aUT:function aUT(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cMl:function cMl(d,e){this.a=d
this.b=e},
cMm:function cMm(d,e,f){this.a=d
this.b=e
this.c=f},
cMt:function cMt(d){this.a=d},
cMs:function cMs(d){this.a=d},
cMr:function cMr(d){this.a=d},
cMq:function cMq(d){this.a=d},
cMp:function cMp(d,e){this.a=d
this.b=e},
cMn:function cMn(d,e,f){this.a=d
this.b=e
this.c=f},
cMo:function cMo(d){this.a=d},
xK:function xK(d,e,f){this.c=d
this.d=e
this.a=f},
xx:function xx(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bVd:function bVd(){},
F_:function F_(d){this.a=d},
ag0:function ag0(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bXm:function bXm(d,e){this.a=d
this.b=e},
bXf:function bXf(d){this.a=d},
bXg:function bXg(d){this.a=d},
bXh:function bXh(d,e){this.a=d
this.b=e},
bXt:function bXt(d,e){this.a=d
this.b=e},
bXs:function bXs(){},
bXu:function bXu(d,e){this.a=d
this.b=e},
bXl:function bXl(d,e){this.a=d
this.b=e},
bXr:function bXr(d){this.a=d},
bXp:function bXp(d){this.a=d},
bXq:function bXq(d,e){this.a=d
this.b=e},
bXd:function bXd(){},
bXb:function bXb(d){this.a=d},
bXc:function bXc(d){this.a=d},
bXe:function bXe(d){this.a=d},
bXk:function bXk(d){this.a=d},
bXv:function bXv(d){this.a=d},
bXi:function bXi(d){this.a=d},
bXj:function bXj(d,e){this.a=d
this.b=e},
bXo:function bXo(){},
bXn:function bXn(d){this.a=d},
H8:function H8(d,e){this.c=d
this.a=e},
akc:function akc(){this.c=this.a=this.d=null},
cAF:function cAF(d){this.a=d},
cAG:function cAG(d,e){this.a=d
this.b=e},
cAD:function cAD(d){this.a=d},
cAE:function cAE(d){this.a=d},
cAH:function cAH(d){this.a=d},
cAI:function cAI(d){this.a=d},
aVB:function aVB(d,e,f){this.c=d
this.d=e
this.a=f},
cOZ:function cOZ(d){this.a=d},
cP_:function cP_(d){this.a=d}},D,I,K,L,F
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
C.aBl.prototype={}
C.a9E.prototype={}
C.aEd.prototype={}
C.HM.prototype={
gau(d){return this.c}}
C.aob.prototype={
t(d){var x=null
return A.v(x,this.c,B.m,x,x,$.dg4(),x,x,x,B.cK,x,x,x)}}
C.IW.prototype={
t(d){var x=null,w=A.a([A.T(A.f(this.c,x,x,x,x,x,B.c2,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.f(v,x,x,x,x,x,B.bp,x,x))
v=this.e
if(v!=null)w.push(v)
return A.v(x,A.z(w,B.r,x,B.h,B.i,0,x),B.m,x,x,D.MN,x,x,x,B.eG,x,x,x)}}
C.HN.prototype={
P(){return new C.aUT(A.J(y.N,y.R))}}
C.aUT.prototype={
N_(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$N_=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.dd7(u.a.c),$async$N_)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ac(t).yY("/u/"+A.o(s),null,y.X)
v=new A.aR($.b_,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$N_,w)},
a7q(d,e){var x=e.c
return x==null?"e"+e.b:x},
TQ(d,e){return this.b0V(d,e)},
b0V(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$TQ=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.m(new C.cMl(u,e))
t=d.b
t.toString
x=3
return A.d(C.b1M(t,e),$async$TQ)
case 3:s=g
if(u.c==null){x=1
break}u.m(new C.cMm(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$TQ,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.N_()
return A.cx(null,B.bu,A.bN(!0,A.awO(new C.cMt(x),w,y.A),null,B.a5,!0),!0,null)},
bn8(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bYG
break
case"own_code":x=D.bYV
break
case"not_found":x=D.bYg
break
default:x=D.bYY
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
q=A.a([B.m0,A.b3(r,o?B.a_:B.hF,p,p,96),B.Y,A.f(v,p,p,p,p,p,B.fO,B.a4,p),B.O,A.f(u,p,p,p,p,p,D.ccj,B.a4,p)],x)
if(o)B.e.n(q,A.a([B.ck,new A.aq(A.bI(B.uz,new C.cMr(this),p),p)],x))
return q},
b5D(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.z(A.a([new A.co(r,44,d.d,!1,!0,s),B.a3,A.T(A.x(A.a([A.f(r,s,s,s,s,s,B.kT,s,s),D.cfx],x),B.A,s,B.h,B.i),1),B.a7,D.cyC],x),B.r,s,B.h,B.i,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.R,new A.cX(B.bb,s,s,A.aA(new A.aq(A.fv(D.cid,new C.cMp(this,d),A.fp(s,s,B.u,s,s,s,s,s,s,B.z,s,s,B.co,s,B.am,B.b5,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.aob(A.x(w,B.B,s,B.h,B.i),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.br,D.cga],x))
else for(t=0;t<v.length;v.length===u||(0,A.G)(v),++t)B.e.n(w,this.beo(0,d,v[t]))
return w},
beo(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a7q(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
r=A.a([A.f(f.d,n,n,n,n,n,B.kT,n,n)],x)
q=f.e
if(q!=null)r.push(new A.I(B.jt,A.f(B.c_[A.d7(q)-1]+" "+A.au(q)+" "+B.aJ[A.aj(q)-1],n,n,n,n,n,B.G,n,n),n))
r.push(B.ag)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.IW("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.IW("Pessoas",A.o(p),n,n))
q.push(new C.IW("Chegada",n,v?new C.xK("Registada \xe0s "+C.dlK(w),!0,n):D.afJ,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.xK(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.cyD
p=v?new C.xK("Registada \xe0s "+C.dlK(w),!0,n):D.afJ
B.e.n(r,A.a([new C.IW("Bilhete",n,q,n),new C.IW("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.I(B.kl,A.f(t,n,n,n,n,n,B.kQ,n,n),n))
i=A.a([B.br,i,B.ak,new C.aob(A.x(r,B.B,n,B.h,B.i),n)],x)
if(s||k)i.push(B.R)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cMn(o,e,f):n
if(r===m)r=B.Al
else r=A.f(k?"Registar chegada":"Registar entrada",n,n,n,n,n,B.jY,n,n)
t.push(A.T(A.aA(new A.aq(A.bI(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.af)
x.push(A.T(A.aA(new A.aq(A.fv(D.cke,new C.cMo(o),A.fp(n,n,B.u,n,n,n,n,n,n,B.z,n,n,n,n,B.am,B.b5,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.z(t,B.r,n,B.h,B.i,0,n))
return i}}
C.xK.prototype={
t(d){var x=null,w=this.d,v=w?B.ec:B.f9,u=A.W(999)
return A.v(x,A.f(this.c,x,x,x,x,x,A.aH(x,x,w?B.ee:B.cg,x,x,x,x,x,x,x,x,12,x,x,B.C,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.m,x,x,new A.L(v,x,x,u,x,x,B.x),x,x,x,B.eq,x,x,x)}}
C.xx.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.m_:A.f(x.c,w,w,w,w,w,B.fk,w,w)
if(x.e)v=new A.aq(A.fv(u,x.d,A.fp(w,w,B.u,w,w,w,w,w,w,B.z,w,w,w,w,B.am,B.b5,w,w,w,w)),w)
else{v=v?new C.bVd():x.d
v=new A.aq(A.bI(u,v,A.cb(B.P,B.z.cs(0.35),B.u,B.u,w,w,B.am,w,w,w)),w)}return A.aA(v,52,1/0)}}
C.F_.prototype={
P(){return new C.ag0(new A.aO(B.ax,$.ae()))}}
C.ag0.prototype={
q(){this.XJ()
var x=this.e
x.a0$=$.ae()
x.W$=0
this.a8()},
XJ(){var x,w=this,v=w.y
if(v!=null){x=$.O().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.z0(v)}w.y=null
v=w.z
if(v!=null)v.av(0)
v=w.Q
if(v!=null)v.av(0)},
bn3(d){this.m(new C.bXm(this,d))},
TR(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$TR=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.m(new C.bXf(u))
t=B.f.C(u.e.a.a)
s=u.d
x=3
return A.d(C.d1Y(s,t.length===0?null:t),$async$TR)
case 3:r=e
if(u.c==null){x=1
break}u.m(new C.bXg(u))
q=r.b
if(q==null){s=r.a
v=u.bsw(s==null?"error":s)
x=1
break}u.m(new C.bXh(u,q))
u.bwD(q)
case 1:return A.l(v,w)}})
return A.m($async$TR,w)},
bwD(d){var x=this
x.XJ()
x.y=C.eaP(d.a,x.gbix())
x.z=A.qT(B.hJ,new C.bXt(x,d))
x.Q=A.qT(B.wf,new C.bXu(x,d))},
a8c(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.m(new C.bXl(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.av(0)
x=w.Q
if(x!=null)x.av(0)}},
bsw(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hx(!0,new C.bXr(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.S(y.q).f.a2(A.c4(w,w,w,w,w,B.y,w,A.f(x,w,w,w,w,w,w,w,w),w,B.W,w,w,w,w,w,w,w,w,w,w))},
EC(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$EC=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.hx(!0,new C.bXd(),t,y.x),$async$EC)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.d0Y(s.a),$async$EC)
case 6:if(u.c==null){x=1
break}case 4:u.XJ()
u.m(new C.bXe(u))
case 1:return A.l(v,w)}})
return A.m($async$EC,w)},
atk(){this.XJ()
this.m(new C.bXk(this))},
ap8(){var x,w=this
if(w.r!=null)if(w.w==="open")w.EC()
else w.atk()
else{x=w.c
x.toString
A.ah(x,!1).j0()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.j0(B.dW,!1,x.gb5A(),"Voltar"),s=A.f(u?"Cobrar":"QR para pagar",w,w,w,w,w,B.fO,w,w)
return A.aC2(u,A.cx(w,B.bu,A.bN(!0,new A.I(K.Ey,A.x(A.a([new A.cX(B.bb,w,w,t,w),B.R,s,B.br,A.T(u?x.bez():x.bnB(v),1)],y.p),B.B,w,B.h,B.i),w),w,B.a5,!0),!0,w),new C.bXv(x),y.K)},
bez(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bXi(o),j=$.dg4(),i=y.p
j=A.v(n,A.x(A.a([A.f(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,n,B.G,B.a4,n),B.ag,A.bk(n,n,n,A.f(E.d2o(m),n,n,n,n,n,D.c7R,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a9,n)],i),B.r,n,B.h,B.i),B.m,n,n,j,n,n,n,D.avo,n,n,n)
m=A.W(999)
x=A.aX(B.ba,B.K,0.5)
m=A.a([j,B.ag,A.v(n,A.z(A.a([D.cfN,B.af,A.T(A.cv(n,B.ae,!1,n,!0,B.y,n,A.cz(),o.e,n,n,n,n,n,2,D.aJ3,B.a2,!0,n,!0,n,!1,n,B.aF,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ar,n,n,n,n,n,n,n,n,n,n,n,B.kR,!0,B.aC,n,B.i4,n,n,n,n),1)],i),B.r,n,B.h,B.i,0,n),B.m,n,n,new A.L(B.u,n,x,m,n,n,B.x),n,44,n,B.co,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bGe[w]
x=B.e.gI(v)==="1"?16:10
u=A.a([],i)
for(t=A.cm(v,0,j),s=J.ab(t.a),r=t.b,t=new A.aQ(s,r,A.w(t).i("aQ<1>"));t.p();){q=t.c
q=q>=0?new A.S(r+q,s.gB(s)):A.af(A.bo())
p=A.a([],i)
if(q.a>0)p.push(B.af)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bE(n,x,n,n),A.z(u,B.r,n,B.h,B.i,0,n)],i))}m=A.T(A.d6(m,n,B.a5,n,!1,!1),1)
j=o.f
return A.x(A.a([m,B.R,new C.xx("Mostrar o QR para pagar",l?o.gap9():n,!1,j,n)],i),B.B,n,B.h,B.i)},
bnB(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.cn(new A.a9(Date.now(),0,!1)).a
x=h<0?0:B.k.aQ(h,1e6)
w=""+B.k.aQ(x,60)+":"+B.f.aJ(B.k.k(B.k.az(x,60)),2,"0")
v=B.f.C(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.S("Pago \xe0s "+C.dlK(h==null?new A.a9(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bWf
break
case"cancelled":h=D.bW6
break
default:h=D.bXG
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bXo()
q=j.c
q.toString
q=A.n0(q,!1).X(0,$.bb(),y.D).b
p=q==null?i:q.x
q=$.dg4()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.C(p).length!==0)n.push(A.f(B.f.C(p),i,i,i,i,i,B.kT,B.a4,i))
n.push(new A.I(B.jt,A.f(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,i,B.G,B.a4,i),i))
n.push(B.R)
if(g)n.push(D.c2t)
else{m=A.W(16)
l=A.aX(B.ba,B.K,0.5)
k=f?1:0.15
n.push(A.v(i,A.dm(A.aCq(B.u,A.jA("/pagar/"+d.b),B.tV,B.tW,B.a5,"QR para pagar "+E.d2o(j.d),186),k),B.m,i,i,new A.L(B.u,i,l,m,i,i,B.x),i,i,i,B.cK,i,i,i))}n.push(B.R)
n.push(A.f(E.d2o(j.d),i,i,i,i,i,B.fO,i,i))
n.push(B.an)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.f(m,i,i,i,i,i,B.G,B.a4,i))
if(f)B.e.n(n,A.a([B.ag,D.cyE],o))
q=A.v(i,A.x(n,B.r,i,B.h,B.i),B.m,i,i,q,i,i,i,B.cK,i,i,i)
n=A.bk(i,i,i,h.$2("Estado",new C.xK(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a9,i)
h=A.a([A.T(A.d6(A.a([q,B.aB,n,h.$2("Expira em",A.f(f?w:"\u2014",i,i,i,i,i,B.bp,i,i))],o),i,B.a5,i,!1,!1),1),B.R],o)
if(f)h.push(new C.xx("Cancelar cobran\xe7a",j.gb5B(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.xx("Nova cobran\xe7a",j.gbgT(),!1,!1,i),B.ag,new C.xx("Fechar",new C.bXn(j),!0,!1,i)],o))
else h.push(new C.xx("Mostrar outro QR",j.gap9(),!1,j.f,i))
return A.x(h,B.B,i,B.h,B.i)}}
C.H8.prototype={
P(){return new C.akc()}}
C.akc.prototype={
ac(){this.an()
this.Kw()},
Kw(){var x=0,w=A.n(y.H),v=this,u
var $async$Kw=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.m(new C.cAF(v))
x=2
return A.d(C.d7U(v.a.c),$async$Kw)
case 2:u=e
if(v.c!=null)v.m(new C.cAG(v,u))
return A.l(null,w)}})
return A.m($async$Kw,w)},
aZh(d){var x=null,w=d.e,v=w==null?x:B.f.C(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.pd("",d.c,"pay_request",d.d/100,x,x,new C.cAD(this),!1,new C.cAE(d),B.Yc,x,w,C.e9b(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.Xf(this.aZh(t),u)
x=s?"Pagar":C.e0Q(t.a)
if(s)s=D.aMq
else{s=t.a
w=y.p
v=A.a([A.bY(A.yH(s==="paid"?B.fU:B.lo,3,u,120),u,u),B.R,A.f(C.e0P(s),u,u,u,u,u,B.jU,B.a4,u),B.be],w)
if(s==="error")B.e.n(v,A.a([new C.xx("Tentar outra vez",this.gb5C(),!1,!1,u),B.ag,new C.xx("Fechar",new C.cAH(d),!0,!1,u)],w))
else v.push(new C.xx("OK",new C.cAI(d),!1,!1,u))
s=v}return new C.aVB(x,s,u)}}
C.aVB.prototype={
t(d){var x=null,w=A.aE(d,x,y.w).w,v=A.T(A.cZ(B.bA,x,B.a2,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cOZ(d),x,x,x,x,x,x,!1,B.aS),1),u=y.p,t=A.a([A.bY(A.v(x,x,B.m,x,x,new A.L(F.O4,x,x,A.W(3),x,x,B.x),x,5,x,x,x,x,40),x,x),B.aB,A.z(A.a([A.T(A.f(this.c,x,x,x,x,x,B.aP,x,x),1),A.j0(B.hh,!1,new C.cP_(d),"Fechar")],u),B.r,x,B.h,B.i,0,x),B.Y],u)
B.e.n(t,this.d)
return A.ia(!1,B.aO,!0,x,A.x(A.a([v,A.v(x,A.x(t,B.B,x,B.h,B.I),B.m,x,x,F.MS,x,x,x,new A.Z(20,10,20,20+w.r.d),x,x,1/0)],u),B.r,x,B.jG,B.i),B.m,x,0,x,x,x,x,x,B.hp)}}
var z=a.updateTypes(["E<~>()","~()","F(N,lC<HM>)","~(c)","c(c)"])
C.d4j.prototype={
$1(d){return this.a.$1(A.o(d.e.h(0,"status")))},
$S:150}
C.cMl.prototype={
$0(){var x=this.a
return x.f=x.a7q(0,this.b)},
$S:0}
C.cMm.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a7q(0,this.b),this.c)},
$S:0}
C.cMt.prototype={
$2(d,e){var x,w,v,u=null,t=e.b
if(t==null)return D.c3j
x=y.p
w=A.a([A.z(A.a([A.j0(B.dW,!1,new C.cMs(d),"Voltar")],x),B.r,u,B.h,B.i,0,u)],x)
v=t.a==="ok"
if(v)B.e.n(w,A.a([B.R,D.cpJ,B.br],x))
else w.push(B.Y)
x=this.a
if(!v)B.e.n(w,x.bn8(t))
else B.e.n(w,x.b5D(t))
return A.d6(w,u,B.Q2,u,!1,!1)},
$S:z+2}
C.cMs.prototype={
$0(){return A.ah(this.a,!1).j0()},
$S:0}
C.cMr.prototype={
$0(){var x=this.a
return x.m(new C.cMq(x))},
$S:0}
C.cMq.prototype={
$0(){var x=this.a
return x.d=x.N_()},
$S:0}
C.cMp.prototype={
$0(){var x=this.a.c
x.toString
return A.ac(x).ah("/u/"+A.o(this.b.r),null,y.X)},
$S:0}
C.cMn.prototype={
$0(){return this.a.TQ(this.b,this.c)},
$S:0}
C.cMo.prototype={
$0(){var x=this.a.c
x.toString
return A.ac(x).ah("/cobrar",null,y.X)},
$S:0}
C.bVd.prototype={
$0(){},
$S:0}
C.bXm.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.k.aQ(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dG(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bXf.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bXg.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bXh.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bXt.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.fh(new A.a9(Date.now(),0,!1)))x.a8c("expired")
else x.m(new C.bXs())},
$S:57}
C.bXs.prototype={
$0(){},
$S:0}
C.bXu.prototype={
$1(d){return this.aK9(d)},
aK9(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.aq9(A.U(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.r(J.i(t,"state"),"paid"))s.a8c("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:515}
C.bXl.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.a9(Date.now(),0,!1)},
$S:0}
C.bXr.prototype={
$1(d){var x=null
return new A.fh(D.cg3,D.cjN,A.a([new A.aq(A.d2(B.nK,x,x,new C.bXp(d),x,x),x),new A.aq(A.bI(D.chm,new C.bXq(this.a,d),x),x)],y.p),x)},
$S:21}
C.bXp.prototype={
$0(){return A.ah(this.a,!1).bd()},
$S:0}
C.bXq.prototype={
$0(){A.ah(this.b,!1).bd()
var x=this.a.c
x.toString
A.ac(x).ah("/partner-payments/setup",null,y.X)},
$S:0}
C.bXd.prototype={
$1(d){var x=null
return new A.fh(D.cjp,D.ciJ,A.a([new A.aq(A.d2(D.cjM,x,x,new C.bXb(d),x,x),x),new A.aq(A.bI(D.chi,new C.bXc(d),x),x)],y.p),x)},
$S:21}
C.bXb.prototype={
$0(){return A.ah(this.a,!1).ag(!1)},
$S:0}
C.bXc.prototype={
$0(){return A.ah(this.a,!1).ag(!0)},
$S:0}
C.bXe.prototype={
$0(){return this.a.r=null},
$S:0}
C.bXk.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.iv(0,B.j3)},
$S:0}
C.bXv.prototype={
$2(d,e){if(!d)this.a.ap8()},
$S:138}
C.bXi.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.W(16),t=A.W(16)
return A.T(A.bk(x,!0,x,A.ia(!1,B.aO,!0,x,A.fP(!1,t,!0,A.aA(A.bY(w?D.aHS:A.f(d,x,x,x,x,x,B.nI,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bXj(this.a,d),x,x,x,x,x,x,x),B.m,B.u,0,x,x,new A.fZ(u,D.My),x,x,B.dy),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a9,x),1)},
$S:128}
C.bXj.prototype={
$0(){return this.a.bn3(this.b)},
$S:0}
C.bXo.prototype={
$2(d,e){var x=null
return A.v(x,A.z(A.a([A.T(A.f(d,x,x,x,x,x,B.c2,x,x),1),e],y.p),B.r,x,B.h,B.i,0,x),B.m,x,x,D.MN,x,x,x,B.bZ,x,x,x)},
$S:1472}
C.bXn.prototype={
$0(){var x=this.a.c
x.toString
return A.ah(x,!1).j0()},
$S:0}
C.cAF.prototype={
$0(){return this.a.d=null},
$S:0}
C.cAG.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cAD.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aKs(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aKs(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.aq9(A.U(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a7(s)
if(J.r(r.h(s,"state"),"paid"))throw A.t(D.amM)
t=r.h(s,"error")
if(t!=null)throw A.t(A.b7b(A.o(t)))
v=A.d7V(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:148}
C.cAE.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.q_
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.aq9(A.U(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.S(r.r(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1473}
C.cAH.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cAI.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cOZ.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cP_.prototype={
$0(){return A.i2(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"e9b","e0O",4)
var u
w(u=C.ag0.prototype,"gap9","TR",0)
v(u,"gbix","a8c",3)
w(u,"gb5B","EC",0)
w(u,"gbgT","atk",1)
w(u,"gb5A","ap8",1)
w(C.akc.prototype,"gb5C","Kw",0)})();(function inheritance(){var x=a.inheritMany
x(A.P,[C.aBl,C.a9E,C.aEd,C.HM])
x(A.bs,[C.d4j,C.bXt,C.bXu,C.bXr,C.bXd,C.bXi,C.cAD])
x(A.F,[C.aob,C.IW,C.xK,C.xx,C.aVB])
x(A.K,[C.HN,C.F_,C.H8])
x(A.a0,[C.aUT,C.ag0,C.akc])
x(A.bO,[C.cMl,C.cMm,C.cMs,C.cMr,C.cMq,C.cMp,C.cMn,C.cMo,C.bVd,C.bXm,C.bXf,C.bXg,C.bXh,C.bXs,C.bXl,C.bXp,C.bXq,C.bXb,C.bXc,C.bXe,C.bXk,C.bXj,C.bXn,C.cAF,C.cAG,C.cAE,C.cAH,C.cAI,C.cOZ,C.cP_])
x(A.ck,[C.cMt,C.bXv,C.bXo])})()
A.bt(b.typeUniverse,JSON.parse('{"aob":{"F":[],"e":[],"h":[]},"IW":{"F":[],"e":[],"h":[]},"HN":{"K":[],"e":[],"h":[]},"aUT":{"a0":["HN"]},"xK":{"F":[],"e":[],"h":[]},"xx":{"F":[],"e":[],"h":[]},"F_":{"K":[],"e":[],"h":[]},"ag0":{"a0":["F_"]},"H8":{"K":[],"e":[],"h":[]},"akc":{"a0":["H8"]},"aVB":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cK"),E:x("p<aEd>"),s:x("p<c>"),p:x("p<e>"),P:x("a2<c,@>"),f:x("a2<@,@>"),w:x("dx"),K:x("P"),y:x("a9E"),m:x("pe"),k:x("+(c,bn)"),R:x("+at,result(a9?,c)"),u:x("+error,request(c?,aBl?)"),A:x("HM"),N:x("c"),v:x("aR<HM>"),q:x("dh"),x:x("C"),z:x("@"),g:x("q<@>?"),X:x("P?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.My=new A.be(B.ba,0.5,B.K,-1)
D.aiq=new A.dA(D.My,B.aa,B.aa,B.aa)
D.MN=new A.L(null,null,D.aiq,null,null,null,B.x)
D.amM=new A.F4("invalid_state")
D.avo=new A.Z(14,18,14,18)
D.aFA=new A.b5(57483,"HeroiconsSolid",null,!1)
D.aHS=new A.b0(D.aFA,22,B.z,null,null,null)
D.aJ3=new A.dJ(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aK,null,null,B.aK,B.aK,!0,null,null,null,null)
D.c2Y=new A.lt(40,40,20,B.u,0,null)
D.c2R=new A.lt(null,32,12,B.u,1,null)
D.aDg=new A.b8(1,B.ad,D.c2R,null)
D.bAE=x([D.c2Y,B.a3,D.aDg],y.p)
D.bZM=new A.l_(B.bC,B.h,B.i,B.r,null,B.bX,null,0,D.bAE,null)
D.c2S=new A.lt(null,120,22,B.u,1,null)
D.c2X=new A.lt(null,56,22,B.u,2,null)
D.c3_=new A.lt(null,52,26,B.u,2,null)
D.aMq=x([D.bZM,B.br,D.c2S,B.R,D.c2X,B.Y,D.c3_],y.p)
D.bBt=x(["1","2","3"],y.s)
D.bAa=x(["4","5","6"],y.s)
D.bxR=x(["7","8","9"],y.s)
D.baJ=x(["00","0","del"],y.s)
D.bGe=x([D.bBt,D.bAa,D.bxR,D.baJ],A.B("p<q<c>>"))
D.a4H=new C.a9E("error",null,"",0,null)
D.bW6=new A.S("Cancelado",!1)
D.bWf=new A.S("Expirou",!1)
D.bXG=new A.S("\xc0 espera\u2026",!1)
D.bYg=new A.bV(I.lz,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bYG=new A.bV(B.hP,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bYV=new A.bV(B.p2,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bYY=new A.bV(B.FK,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bDn=x([],y.E)
D.Jd=new C.HM("error",null,null,null,D.bDn,"entry",null)
D.axL=new A.mN(B.fU,150,3,null,null)
D.amn=new A.eg(B.E,null,null,D.axL,null)
D.c2t=new A.bE(null,214,D.amn,null)
D.c3j=new A.zR(!1,3,null)
D.c7R=new A.R(!0,B.z,null,null,null,null,44,B.C,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ccj=new A.R(!0,B.z,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfx=new A.A("Leste o QR agora",null,B.G,null,null,null,null,null,null,null)
D.cfN=new A.A("O qu\xea",null,B.G,null,null,null,null,null,null,null)
D.cg3=new A.A("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.cga=new A.A("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.j6,null,null,null,null,null,null,null)
D.chi=new A.A("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.chm=new A.A("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.cid=new A.A("Ver perfil",null,B.qk,null,null,null,null,null,null,null)
D.ciJ=new A.A("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cjp=new A.A("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cjM=new A.A("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cjN=new A.A("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cke=new A.A("Cobrar",null,B.jY,null,null,null,null,null,null,null)
D.cpJ=new A.A("Quem \xe9",null,B.fO,null,null,null,null,null,null,null)
D.cyC=new C.xK("Verificado",!0,null)
D.afJ=new C.xK("Por registar",!1,null)
D.cyD=new C.xK("Sem bilhete pago",!1,null)
D.cyE=new C.xK("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"ekQ","dg4",()=>{var w=A.W(16)
return A.dNp(A.aX(B.ba,B.K,0.5),w,null,B.u,null,null,B.x)})})()};
(a=>{a["hg0j2/PIduwTWMhsWOUf6C8KQsE="]=a.current})($__dart_deferred_initializers__);