((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cK9(d,e){return C.dMu(d,e)},
dMu(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cK9=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("create_pay_request",A.R(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cK9)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.cP(A.p(J.i(s,"expires_at")))
p=p==null?null:p.cY()
if(p==null)p=new A.aa(Date.now(),0,!1).dO(6e8)
v=new A.Zd(null,new C.awm(r,q,p))
x=1
break}r=r.b(s)?A.p(J.i(s,"result")):"error"
v=new A.Zd(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.Zd("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cK9,w)},
cJl(d){return C.dLO(d)},
dLO(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cJl=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.Q().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aF("cancel_pay_request",A.R(["p_id",d],y.N,s),s),$async$cJl)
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
return A.m($async$cJl,w)},
dOr(d,e){var x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.Mt(0,"pay-request-"+d,B.yw).On(new C.cMl(e),B.H3,new G.FC(H.yh,"id",d),"public","pay_requests").Qb(0)},
cPp(d){return C.dPG(d)},
dPG(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cPp=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("pay_request_info",A.R(["p_code",d],y.N,q),q),$async$cPp)
case 7:s=f
if(!y.f.b(s)){v=D.a2n
x=1
break}r=A.p(J.i(s,"result"))
q=A.y(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.p(p==null?"":p)
o=A.az(J.i(s,"amount_cents"))
o=o==null?null:B.l.F(o)
if(o==null)o=0
n=A.y(J.i(s,"description"))
v=new C.a6A(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a2n
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cPp,w)},
alL(d){return C.dMT(d)},
dMT(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$alL=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f8("event-pay",d),$async$alL)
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
if(o instanceof A.pq){q=o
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
return A.m($async$alL,w)},
awm:function awm(d,e,f){this.a=d
this.b=e
this.c=f},
cMl:function cMl(d){this.a=d},
a6A:function a6A(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cU2(d){return C.dQn(d)},
dQn(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cU2=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aF("scan_qr",A.R(["p_token",b0],y.N,o),o),$async$cU2)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.Hn
x=1
break}o=A.p(J.i(s,"result"))
n=A.y(J.i(s,"scan_id"))
m=A.y(J.i(s,"name"))
l=A.y(J.i(s,"avatar_url"))
r=A.a([],y.E)
k=y.g
j=k.a(J.i(s,"items"))
j=J.am(j==null?B.ai:j)
while(j.q()){q=j.gD(j)
if(p.b(q)){i=q
h=J.a6(i)
g=h.h(i,"ticket")
f=A.p(h.h(i,"kind"))
e=A.p(h.h(i,"wedding_id"))
d=A.y(h.h(i,"booking_id"))
a0=h.h(i,"event")
a0=A.p(a0==null?"Evento":a0)
a1=h.h(i,"date")
a1=A.cP(A.p(a1==null?"":a1))
a2=A.y(h.h(i,"booking_number"))
a3=A.az(h.h(i,"people"))
a3=a3==null?null:B.l.F(a3)
a4=J.o(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.y(J.i(g,"status")):null
if(a5){a5=A.az(J.i(g,"quantity"))
a5=a5==null?null:B.l.F(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cP(A.p(a7==null?"":a7))
a7=a7==null?null:a7.cY()
J.o(h.h(i,"can_charge"),!0)
J.bh(r,new C.azd(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.y(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dI(p)
p=p===!0?"entry":"profile"}k=A.y(J.i(s,"profile_id"))
v=new C.G5(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cQ){v=D.Hn
x=1
break}else{v=D.Hn
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cU2,w)},
aWw(d,e){return C.dQm(d,e)},
dQm(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aWw=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.Q().b
p===$&&A.b()
x=10
return A.d(p.aF("scan_booking_arrival",A.R(["p_scan",d,"p_booking",e.c],r,q),q),$async$aWw)
case 10:o=g
x=8
break
case 9:p=$.Q().b
p===$&&A.b()
x=11
return A.d(p.aF("scan_check_in",A.R(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aWw)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.Zb(null,"error")
x=1
break}r=A.p(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cP(A.p(q==null?"":q))
q=q==null?null:q.cY()
v=new A.Zb(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.Zb(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aWw,w)},
azd:function azd(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
G5:function G5(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d1_(d){return B.f.aP(B.j.k(A.hn(d)),2,"0")+":"+B.f.aP(B.j.k(A.hb(d)),2,"0")},
daW(d){return new C.G6(d,null)},
drb(){return new C.Dn(null)},
dxQ(d){return new C.Fo(d,null)},
dEY(d){var x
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
default:x=A.aWf(d)
break}return x},
dF_(d){var x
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
dEZ(d){var x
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
ak_:function ak_(d,e){this.c=d
this.a=e},
Hd:function Hd(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
G6:function G6(d,e){this.c=d
this.a=e},
aP7:function aP7(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cx0:function cx0(d,e){this.a=d
this.b=e},
cx1:function cx1(d,e,f){this.a=d
this.b=e
this.c=f},
cx8:function cx8(d){this.a=d},
cx7:function cx7(d){this.a=d},
cx6:function cx6(d){this.a=d},
cx5:function cx5(d){this.a=d},
cx4:function cx4(d,e){this.a=d
this.b=e},
cx2:function cx2(d,e,f){this.a=d
this.b=e
this.c=f},
cx3:function cx3(d){this.a=d},
wo:function wo(d,e,f){this.c=d
this.d=e
this.a=f},
wd:function wd(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bMB:function bMB(){},
Dn:function Dn(d){this.a=d},
acA:function acA(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bOH:function bOH(d,e){this.a=d
this.b=e},
bOA:function bOA(d){this.a=d},
bOB:function bOB(d){this.a=d},
bOC:function bOC(d,e){this.a=d
this.b=e},
bOO:function bOO(d,e){this.a=d
this.b=e},
bON:function bON(){},
bOP:function bOP(d,e){this.a=d
this.b=e},
bOG:function bOG(d,e){this.a=d
this.b=e},
bOM:function bOM(d){this.a=d},
bOK:function bOK(d){this.a=d},
bOL:function bOL(d,e){this.a=d
this.b=e},
bOy:function bOy(){},
bOw:function bOw(d){this.a=d},
bOx:function bOx(d){this.a=d},
bOz:function bOz(d){this.a=d},
bOF:function bOF(d){this.a=d},
bOQ:function bOQ(d){this.a=d},
bOD:function bOD(d){this.a=d},
bOE:function bOE(d,e){this.a=d
this.b=e},
bOJ:function bOJ(){},
bOI:function bOI(d){this.a=d},
Fo:function Fo(d,e){this.c=d
this.a=e},
agj:function agj(){this.c=this.a=this.d=null},
cmx:function cmx(d){this.a=d},
cmy:function cmy(d,e){this.a=d
this.b=e},
cmv:function cmv(d){this.a=d},
cmw:function cmw(d){this.a=d},
cmz:function cmz(d){this.a=d},
cmA:function cmA(d){this.a=d},
aPP:function aPP(d,e,f){this.c=d
this.d=e
this.a=f},
cyL:function cyL(d){this.a=d},
cyM:function cyM(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[82]
G=c[118]
H=c[218]
C=a.updateHolder(c[14],C)
D=c[270]
I=c[209]
K=c[271]
L=c[55]
F=c[272]
C.awm.prototype={}
C.a6A.prototype={}
C.azd.prototype={}
C.G5.prototype={
gaq(d){return this.c}}
C.ak_.prototype={
t(d){var x=null
return A.x(x,this.c,B.r,x,x,$.cWz(),x,x,x,B.d7,x,x,x)}}
C.Hd.prototype={
t(d){var x=null,w=A.a([A.X(A.h(this.c,x,x,x,x,B.bX,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.h(v,x,x,x,x,B.bK,x,x))
v=this.e
if(v!=null)w.push(v)
return A.x(x,A.G(w,B.u,B.h,B.k,0,x),B.r,x,x,D.KM,x,x,x,B.eD,x,x,x)}}
C.G6.prototype={
P(){return new C.aP7(A.F(y.N,y.R))}}
C.aP7.prototype={
Lf(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$Lf=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cU2(u.a.c),$async$Lf)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ae(t).GI("/u/"+A.p(s),null,y.X)
v=new A.aV($.aX,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Lf,w)},
a4F(d,e){var x=e.c
return x==null?"e"+e.b:x},
RR(d,e){return this.aW_(d,e)},
aW_(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$RR=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cx0(u,e))
t=d.b
t.toString
x=3
return A.d(C.aWw(t,e),$async$RR)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cx1(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$RR,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.Lf()
return A.cS(null,B.bv,A.bG(!0,A.b8N(new C.cx8(x),w,y.A),null,B.a_,!0),!0,null)},
beS(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bTM
break
case"own_code":x=D.bU0
break
case"not_found":x=D.bTm
break
default:x=D.bU3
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
q=A.a([B.lc,A.b1(r,o?B.Z:B.h7,p,p,96),B.a0,A.h(v,p,p,p,p,B.fZ,B.a4,p),B.M,A.h(u,p,p,p,p,D.c6q,B.a4,p)],x)
if(o)B.e.n(q,A.a([B.dt,new A.an(A.bA(B.tk,new C.cx6(this),p),p)],x))
return q},
b_k(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.G(A.a([new A.ce(r,44,d.d,!1,!0,s),B.ag,A.X(A.w(A.a([A.h(r,s,s,s,s,B.jt,s,s),D.c9v],x),B.G,B.h,B.k),1),B.ab,D.cqC],x),B.u,B.h,B.k,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.V,new A.dv(B.bj,s,s,A.aC(new A.an(A.ha(D.cbQ,new C.cx4(this,d),A.fX(s,s,B.t,s,s,s,s,s,s,B.y,s,s,B.cd,s,B.ae,B.b7,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ak_(A.w(w,B.E,B.h,B.k),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bJ,D.ca2],x))
else for(t=0;t<v.length;v.length===u||(0,A.I)(v),++t)B.e.n(w,this.b7w(0,d,v[t]))
return w},
b7w(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a4F(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
s=i}i=A.h(k?"A TUA MARCA\xc7\xc3O":"ENTRADA NO TEU EVENTO",n,n,n,n,B.aF,n,n)
x=y.p
r=A.a([A.h(f.d,n,n,n,n,B.jt,n,n)],x)
q=f.e
if(q!=null)r.push(new A.P(B.nK,A.h(B.ck[A.e2(q)-1]+" "+A.aw(q)+" "+B.ba[A.ap(q)-1],n,n,n,n,B.L,n,n),n))
r.push(B.ad)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.Hd("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.Hd("Pessoas",A.p(p),n,n))
q.push(new C.Hd("Chegada",n,v?new C.wo("Registada \xe0s "+C.d1_(w),!0,n):D.adm,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wo(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.cqD
p=v?new C.wo("Registada \xe0s "+C.d1_(w),!0,n):D.adm
B.e.n(r,A.a([new C.Hd("Bilhete",n,q,n),new C.Hd("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.P(B.jQ,A.h(t,n,n,n,n,B.ki,n,n),n))
i=A.a([B.bJ,i,B.aw,new C.ak_(A.w(r,B.E,B.h,B.k),n)],x)
if(s||k)i.push(B.V)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cx2(o,e,f):n
if(r===m)r=B.yZ
else r=A.h(k?"Registar chegada":"Registar entrada",n,n,n,n,B.ln,n,n)
t.push(A.X(A.aC(new A.an(A.bA(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.af)
x.push(A.X(A.aC(new A.an(A.ha(D.cdw,new C.cx3(o),A.fX(n,n,B.t,n,n,n,n,n,n,B.y,n,n,n,n,B.ae,B.b7,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.G(t,B.u,B.h,B.k,0,n))
return i}}
C.wo.prototype={
t(d){var x=null,w=this.d,v=w?B.dA:B.eA,u=A.a5(999)
return A.x(x,A.h(this.c,x,x,x,x,A.aL(x,x,w?B.dM:B.cc,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.r,x,x,new A.S(v,x,x,u,x,x,B.z),x,x,x,B.dO,x,x,x)}}
C.wd.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.lb:A.h(x.c,w,w,w,w,B.eL,w,w)
if(x.e)v=new A.an(A.ha(u,x.d,A.fX(w,w,B.t,w,w,w,w,w,w,B.y,w,w,w,w,B.ae,B.b7,w,w,w,w)),w)
else{v=v?new C.bMB():x.d
v=new A.an(A.bA(u,v,A.c7(B.Y,B.y.cf(0.35),B.t,B.t,w,w,B.ae,w,w,w)),w)}return A.aC(v,52,1/0)}}
C.Dn.prototype={
P(){return new C.acA(new A.aJ(B.as,$.ab()))}}
C.acA.prototype={
m(){this.Vk()
var x=this.e
x.Z$=$.ab()
x.X$=0
this.a9()},
Vk(){var x,w=this,v=w.y
if(v!=null){x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.yc(v)}w.y=null
v=w.z
if(v!=null)v.aL(0)
v=w.Q
if(v!=null)v.aL(0)},
beN(d){this.p(new C.bOH(this,d))},
RS(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$RS=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bOA(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cK9(s,t.length===0?null:t),$async$RS)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bOB(u))
q=r.b
if(q==null){s=r.a
v=u.bk8(s==null?"error":s)
x=1
break}u.p(new C.bOC(u,q))
u.bnT(q)
case 1:return A.l(v,w)}})
return A.m($async$RS,w)},
bnT(d){var x=this
x.Vk()
x.y=C.dOr(d.a,x.gbaK())
x.z=A.rt(B.hJ,new C.bOO(x,d))
x.Q=A.rt(B.uW,new C.bOP(x,d))},
a5o(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bOG(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aL(0)
x=w.Q
if(x!=null)x.aL(0)}},
bk8(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.h1(!0,new C.bOM(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.O(y.q).f.a3(A.c0(w,w,w,w,w,B.x,w,A.h(x,w,w,w,w,w,w,w),w,B.T,w,w,w,w,w,w,w,w,w,w))},
Dq(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Dq=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.h1(!0,new C.bOy(),t,y.x),$async$Dq)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cJl(s.a),$async$Dq)
case 6:if(u.c==null){x=1
break}case 4:u.Vk()
u.p(new C.bOz(u))
case 1:return A.l(v,w)}})
return A.m($async$Dq,w)},
ap5(){this.Vk()
this.p(new C.bOF(this))},
alj(){var x,w=this
if(w.r!=null)if(w.w==="open")w.Dq()
else w.ap5()
else{x=w.c
x.toString
A.ao(x,!1).ji()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.ky(B.m8,!1,x.gb_h(),"Voltar"),s=A.h(u?"Cobrar":"QR para pagar",w,w,w,w,B.fZ,w,w)
return A.cZJ(u,A.cS(w,B.bv,A.bG(!0,new A.P(K.O_,A.w(A.a([new A.dv(B.bj,w,w,t,w),B.V,s,B.bJ,A.X(u?x.b7G():x.bff(v),1)],y.p),B.E,B.h,B.k),w),w,B.a_,!0),!0,w),new C.bOQ(x),y.K)},
b7G(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bOD(o),j=$.cWz(),i=y.p
j=A.x(n,A.w(A.a([A.h(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.L,B.a4,n),B.ad,A.bq(n,n,n,A.h(E.cKw(m),n,n,n,n,D.c2h,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a9,n)],i),B.u,B.h,B.k),B.r,n,n,j,n,n,n,D.asD,n,n,n)
m=A.a5(999)
x=A.aZ(B.be,0.5)
m=A.a([j,B.ad,A.x(n,A.G(A.a([D.c9J,B.af,A.X(A.cv(n,B.ac,!1,n,!0,B.x,n,A.cx(),o.e,n,n,n,n,n,2,D.aFW,B.a2,!0,n,!0,n,!1,n,B.aE,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ap,n,n,n,n,n,n,n,n,n,n,n,B.ll,!0,B.az,n,B.hy,n,n,n,n),1)],i),B.u,B.h,B.k,0,n),B.r,n,n,new A.S(B.t,n,x,m,n,n,B.z),n,44,n,B.cd,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bCh[w]
x=B.e.gJ(v)==="1"?16:10
u=A.a([],i)
for(t=A.d2(v,0,j),s=J.am(t.a),r=t.b,t=new A.be(s,r,A.u(t).i("be<1>"));t.q();){q=t.c
q=q>=0?new A.T(r+q,s.gD(s)):A.ah(A.bF())
p=A.a([],i)
if(q.a>0)p.push(B.af)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bK(n,x,n,n),A.G(u,B.u,B.h,B.k,0,n)],i))}m=A.X(A.db(m,n,B.a_,n,!1,!1),1)
j=o.f
return A.w(A.a([m,B.V,new C.wd("Mostrar o QR para pagar",l?o.galk():n,!1,j,n)],i),B.E,B.h,B.k)},
bff(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.c9(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.j.aM(h,1e6)
w=""+B.j.aM(x,60)+":"+B.f.aP(B.j.k(B.j.aD(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.T("Pago \xe0s "+C.d1_(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bRv
break
case"cancelled":h=D.bRm
break
default:h=D.bSS
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bOJ()
q=j.c
q.toString
q=A.mm(q,!1).a_(0,$.bd(),y.D).b
p=q==null?i:q.x
q=$.cWz()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.h(B.f.B(p),i,i,i,i,B.jt,B.a4,i))
n.push(new A.P(B.nK,A.h(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.L,B.a4,i),i))
n.push(B.V)
if(g)n.push(D.bYs)
else{m=A.a5(16)
l=A.aZ(B.be,0.5)
k=f?1:0.15
n.push(A.x(i,A.fp(A.axq(B.t,A.jV("/pagar/"+d.b),B.ym,B.yn,B.a_,"QR para pagar "+E.cKw(j.d),186),k),B.r,i,i,new A.S(B.t,i,l,m,i,i,B.z),i,i,i,B.d7,i,i,i))}n.push(B.V)
n.push(A.h(E.cKw(j.d),i,i,i,i,B.fZ,i,i))
n.push(B.aP)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.h(m,i,i,i,i,B.L,B.a4,i))
if(f)B.e.n(n,A.a([B.ad,D.cqE],o))
q=A.x(i,A.w(n,B.u,B.h,B.k),B.r,i,i,q,i,i,i,B.d7,i,i,i)
n=A.bq(i,i,i,h.$2("Estado",new C.wo(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a9,i)
h=A.a([A.X(A.db(A.a([q,B.aD,n,h.$2("Expira em",A.h(f?w:"\u2014",i,i,i,i,B.bK,i,i))],o),i,B.a_,i,!1,!1),1),B.V],o)
if(f)h.push(new C.wd("Cancelar cobran\xe7a",j.gb_i(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wd("Nova cobran\xe7a",j.gb9D(),!1,!1,i),B.ad,new C.wd("Fechar",new C.bOI(j),!0,!1,i)],o))
else h.push(new C.wd("Mostrar outro QR",j.galk(),!1,j.f,i))
return A.w(h,B.E,B.h,B.k)}}
C.Fo.prototype={
P(){return new C.agj()}}
C.agj.prototype={
af(){this.av()
this.J_()},
J_(){var x=0,w=A.n(y.H),v=this,u
var $async$J_=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.cmx(v))
x=2
return A.d(C.cPp(v.a.c),$async$J_)
case 2:u=e
if(v.c!=null)v.p(new C.cmy(v,u))
return A.l(null,w)}})
return A.m($async$J_,w)},
aTx(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.ot("",d.c,"pay_request",d.d/100,x,x,new C.cmv(this),!1,new C.cmw(d),B.W8,x,w,C.dMW(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.UT(this.aTx(t),u)
x=s?"Pagar":C.dF_(t.a)
if(s)s=D.aIY
else{s=t.a
w=y.p
v=A.a([A.bU(A.DM(s==="paid"?B.hd:B.qv,3,u,120),u,u),B.V,A.h(C.dEZ(s),u,u,u,u,B.jq,B.a4,u),B.bo],w)
if(s==="error")B.e.n(v,A.a([new C.wd("Tentar outra vez",this.gb_j(),!1,!1,u),B.ad,new C.wd("Fechar",new C.cmz(d),!0,!1,u)],w))
else v.push(new C.wd("OK",new C.cmA(d),!1,!1,u))
s=v}return new C.aPP(x,s,u)}}
C.aPP.prototype={
t(d){var x=null,w=A.aP(d,x,y.w).w,v=A.X(A.d5(B.bE,x,B.a2,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cyL(d),x,x,x,x,x,x,!1,B.b2),1),u=y.p,t=A.a([A.bU(A.x(x,x,B.r,x,x,new A.S(F.M3,x,x,A.a5(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aD,A.G(A.a([A.X(A.h(this.c,x,x,x,x,B.b0,x,x),1),A.ky(B.hl,!1,new C.cyM(d),"Fechar")],u),B.u,B.h,B.k,0,x),B.a0],u)
B.e.n(t,this.d)
return A.hW(!1,B.aT,!0,x,A.w(A.a([v,A.x(x,A.w(t,B.E,B.h,B.I),B.r,x,x,F.KQ,x,x,x,new A.a0(20,10,20,20+w.r.d),x,x,1/0)],u),B.u,B.k4,B.k),B.r,x,0,x,x,x,x,x,B.fT)}}
var z=a.updateTypes(["E<~>()","~()","H(M,m2<G5>)","~(c)","c(c)"])
C.cMl.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:151}
C.cx0.prototype={
$0(){var x=this.a
return x.f=x.a4F(0,this.b)},
$S:0}
C.cx1.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a4F(0,this.b),this.c)},
$S:0}
C.cx8.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.bZa
x=y.p
w=A.a([A.G(A.a([A.ky(B.m8,!1,new C.cx7(d),"Voltar")],x),B.u,B.h,B.k,0,null)],x)
v=u.a==="ok"
if(v)B.e.n(w,A.a([B.V,D.cih,B.bJ],x))
else w.push(B.a0)
x=this.a
if(!v)B.e.n(w,x.beS(u))
else B.e.n(w,x.b_k(u))
return A.db(w,null,B.O1,null,!1,!1)},
$S:z+2}
C.cx7.prototype={
$0(){return A.ao(this.a,!1).ji()},
$S:0}
C.cx6.prototype={
$0(){var x=this.a
return x.p(new C.cx5(x))},
$S:0}
C.cx5.prototype={
$0(){var x=this.a
return x.d=x.Lf()},
$S:0}
C.cx4.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ah("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cx2.prototype={
$0(){return this.a.RR(this.b,this.c)},
$S:0}
C.cx3.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ah("/cobrar",null,y.X)},
$S:0}
C.bMB.prototype={
$0(){},
$S:0}
C.bOH.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.j.aM(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dg(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bOA.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bOB.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bOC.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bOO.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.h8(new A.aa(Date.now(),0,!1)))x.a5o("expired")
else x.p(new C.bON())},
$S:60}
C.bON.prototype={
$0(){},
$S:0}
C.bOP.prototype={
$1(d){return this.aFi(d)},
aFi(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.alL(A.R(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.i(t,"state"),"paid"))s.a5o("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:491}
C.bOG.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bOM.prototype={
$1(d){var x=null
return new A.eV(D.c9X,D.cd9,A.a([new A.an(A.cT(B.mX,x,x,new C.bOK(d),x,x),x),new A.an(A.bA(D.cb5,new C.bOL(this.a,d),x),x)],y.p),x)},
$S:19}
C.bOK.prototype={
$0(){return A.ao(this.a,!1).bt()},
$S:0}
C.bOL.prototype={
$0(){A.ao(this.b,!1).bt()
var x=this.a.c
x.toString
A.ae(x).ah("/partner-payments/setup",null,y.X)},
$S:0}
C.bOy.prototype={
$1(d){var x=null
return new A.eV(D.ccQ,D.ccj,A.a([new A.an(A.cT(D.cd8,x,x,new C.bOw(d),x,x),x),new A.an(A.bA(D.cb1,new C.bOx(d),x),x)],y.p),x)},
$S:19}
C.bOw.prototype={
$0(){return A.ao(this.a,!1).ao(!1)},
$S:0}
C.bOx.prototype={
$0(){return A.ao(this.a,!1).ao(!0)},
$S:0}
C.bOz.prototype={
$0(){return this.a.r=null},
$S:0}
C.bOF.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kP(0,B.kf)},
$S:0}
C.bOQ.prototype={
$2(d,e){if(!d)this.a.alj()},
$S:268}
C.bOD.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a5(16),t=A.a5(16)
return A.X(A.bq(x,!0,x,A.hW(!1,B.aT,!0,x,A.fx(!1,t,!0,A.aC(A.bU(w?D.aEJ:A.h(d,x,x,x,x,B.mW,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bOE(this.a,d),x,x,x,x,x,x,x),B.r,B.t,0,x,x,new A.fK(u,D.Kz),x,x,B.db),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a9,x),1)},
$S:133}
C.bOE.prototype={
$0(){return this.a.beN(this.b)},
$S:0}
C.bOJ.prototype={
$2(d,e){var x=null
return A.x(x,A.G(A.a([A.X(A.h(d,x,x,x,x,B.bX,x,x),1),e],y.p),B.u,B.h,B.k,0,x),B.r,x,x,D.KM,x,x,x,B.cs,x,x,x)},
$S:1400}
C.bOI.prototype={
$0(){var x=this.a.c
x.toString
return A.ao(x,!1).ji()},
$S:0}
C.cmx.prototype={
$0(){return this.a.d=null},
$S:0}
C.cmy.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cmv.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aFz(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aFz(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.alL(A.R(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a6(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.ajP)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b0R(A.p(t)))
v=A.cPq(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:141}
C.cmw.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.oZ
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.alL(A.R(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.T(r.o(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1401}
C.cmz.prototype={
$0(){return A.i1(this.a,!0)},
$S:0}
C.cmA.prototype={
$0(){return A.i1(this.a,!0)},
$S:0}
C.cyL.prototype={
$0(){return A.i1(this.a,!0)},
$S:0}
C.cyM.prototype={
$0(){return A.i1(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dMW","dEY",4)
var u
w(u=C.acA.prototype,"galk","RS",0)
v(u,"gbaK","a5o",3)
w(u,"gb_i","Dq",0)
w(u,"gb9D","ap5",1)
w(u,"gb_h","alj",1)
w(C.agj.prototype,"gb_j","J_",0)})();(function inheritance(){var x=a.inheritMany
x(A.N,[C.awm,C.a6A,C.azd,C.G5])
x(A.bE,[C.cMl,C.bOO,C.bOP,C.bOM,C.bOy,C.bOD,C.cmv])
x(A.H,[C.ak_,C.Hd,C.wo,C.wd,C.aPP])
x(A.J,[C.G6,C.Dn,C.Fo])
x(A.a2,[C.aP7,C.acA,C.agj])
x(A.bY,[C.cx0,C.cx1,C.cx7,C.cx6,C.cx5,C.cx4,C.cx2,C.cx3,C.bMB,C.bOH,C.bOA,C.bOB,C.bOC,C.bON,C.bOG,C.bOK,C.bOL,C.bOw,C.bOx,C.bOz,C.bOF,C.bOE,C.bOI,C.cmx,C.cmy,C.cmw,C.cmz,C.cmA,C.cyL,C.cyM])
x(A.cM,[C.cx8,C.bOQ,C.bOJ])})()
A.bI(b.typeUniverse,JSON.parse('{"ak_":{"H":[],"e":[],"f":[]},"Hd":{"H":[],"e":[],"f":[]},"G6":{"J":[],"e":[],"f":[]},"aP7":{"a2":["G6"]},"wo":{"H":[],"e":[],"f":[]},"wd":{"H":[],"e":[],"f":[]},"Dn":{"J":[],"e":[],"f":[]},"acA":{"a2":["Dn"]},"Fo":{"J":[],"e":[],"f":[]},"agj":{"a2":["Fo"]},"aPP":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cJ"),E:x("r<azd>"),s:x("r<c>"),p:x("r<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dL"),K:x("N"),y:x("a6A"),m:x("ou"),k:x("+(c,bp)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,awm?)"),A:x("G5"),N:x("c"),v:x("aV<G5>"),q:x("dl"),x:x("B"),z:x("@"),g:x("t<@>?"),X:x("N?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Kz=new A.bb(B.be,0.5,B.ah,-1)
D.afP=new A.dD(D.Kz,B.a6,B.a6,B.a6)
D.KM=new A.S(null,null,D.afP,null,null,null,B.z)
D.ajP=new A.Ds("invalid_state")
D.asD=new A.a0(14,18,14,18)
D.aCD=new A.b3(57483,"HeroiconsSolid",null,!1)
D.aEJ=new A.b0(D.aCD,22,B.y,null,null,null)
D.aFW=new A.dK(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aM,null,null,B.aM,B.aM,!0,null,null,null,null)
D.bYP=new A.kY(40,40,20,B.t,0,null)
D.bYI=new A.kY(null,32,12,B.t,1,null)
D.aAi=new A.by(1,B.al,D.bYI,null)
D.bwT=x([D.bYP,B.ag,D.aAi],y.p)
D.bUQ=new A.kV(B.by,B.h,B.k,B.u,null,B.c6,null,0,D.bwT,null)
D.bYJ=new A.kY(null,120,22,B.t,1,null)
D.bYO=new A.kY(null,56,22,B.t,2,null)
D.bYR=new A.kY(null,52,26,B.t,2,null)
D.aIY=x([D.bUQ,B.bJ,D.bYJ,B.V,D.bYO,B.a0,D.bYR],y.p)
D.bxI=x(["1","2","3"],y.s)
D.bwr=x(["4","5","6"],y.s)
D.buf=x(["7","8","9"],y.s)
D.b7d=x(["00","0","del"],y.s)
D.bCh=x([D.bxI,D.bwr,D.buf,D.b7d],A.C("r<t<c>>"))
D.a2n=new C.a6A("error",null,"",0,null)
D.bRm=new A.T("Cancelado",!1)
D.bRv=new A.T("Expirou",!1)
D.bSS=new A.T("\xc0 espera\u2026",!1)
D.bTm=new A.bV(I.kR,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bTM=new A.bV(B.fJ,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bU0=new A.bV(B.od,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bU3=new A.bV(B.Ek,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bzq=x([],y.E)
D.Hn=new C.G5("error",null,null,null,D.bzq,"entry",null)
D.auW=new A.pj(B.hd,150,3,null,null)
D.ajt=new A.eK(B.H,null,null,D.auW,null)
D.bYs=new A.bK(null,214,D.ajt,null)
D.bZa=new A.yn(!1,3,null)
D.c2h=new A.O(!0,B.y,null,null,null,null,44,B.F,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c6q=new A.O(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c9v=new A.D("Leste o QR agora",null,B.L,null,null,null,null,null,null,null)
D.c9J=new A.D("O qu\xea",null,B.L,null,null,null,null,null,null,null)
D.c9X=new A.D("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.ca2=new A.D("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.kh,null,null,null,null,null,null,null)
D.cb1=new A.D("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.cb5=new A.D("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.cbQ=new A.D("Ver perfil",null,B.ta,null,null,null,null,null,null,null)
D.ccj=new A.D("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.ccQ=new A.D("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cd8=new A.D("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cd9=new A.D("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cdw=new A.D("Cobrar",null,B.ln,null,null,null,null,null,null,null)
D.cih=new A.D("Quem \xe9",null,B.fZ,null,null,null,null,null,null,null)
D.cqC=new C.wo("Verificado",!0,null)
D.adm=new C.wo("Por registar",!1,null)
D.cqD=new C.wo("Sem bilhete pago",!1,null)
D.cqE=new C.wo("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dY_","cWz",()=>{var w=A.a5(16)
return A.dqX(A.aZ(B.be,0.5),w,null,B.t,null,null,B.z)})})()};
(a=>{a["O5JWN1N9sOv5yKaT63i+juBky2Y="]=a.current})($__dart_deferred_initializers__);