((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cJ9(d,e){return C.dL8(d,e)},
dL8(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cJ9=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aE("create_pay_request",A.S(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cJ9)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.cU(A.p(J.i(s,"expires_at")))
p=p==null?null:p.dH()
if(p==null)p=new A.aa(Date.now(),0,!1).e8(6e8)
v=new A.Zk(null,new C.awe(r,q,p))
x=1
break}r=r.b(s)?A.p(J.i(s,"result")):"error"
v=new A.Zk(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.Zk("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cJ9,w)},
cIk(d){return C.dKs(d)},
dKs(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cIk=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.P().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aE("cancel_pay_request",A.S(["p_id",d],y.N,s),s),$async$cIk)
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
return A.m($async$cIk,w)},
dN3(d,e){var x=$.P().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.M_(0,"pay-request-"+d,B.ys).NU(new C.cLk(e),B.GU,new G.FC(H.ye,"id",d),"public","pay_requests").PK(0)},
cOd(d){return C.dOg(d)},
dOg(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cOd=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aE("pay_request_info",A.S(["p_code",d],y.N,q),q),$async$cOd)
case 7:s=f
if(!y.f.b(s)){v=D.a27
x=1
break}r=A.p(J.i(s,"result"))
q=A.w(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.p(p==null?"":p)
o=A.aE(J.i(s,"amount_cents"))
o=o==null?null:B.k.F(o)
if(o==null)o=0
n=A.w(J.i(s,"description"))
v=new C.a6C(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a27
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cOd,w)},
alH(d){return C.dLw(d)},
dLw(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$alH=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.P().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f3("event-pay",d),$async$alH)
case 7:s=f
r=s.a
o=y.N
n=y.z
o=y.f.b(r)?J.h2(r,o,n):A.S(["error","unknown_error"],o,n)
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
o=y.f.b(p)?J.h2(p,o,n):A.S(["error","unknown_error"],o,n)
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
return A.m($async$alH,w)},
awe:function awe(d,e,f){this.a=d
this.b=e
this.c=f},
cLk:function cLk(d){this.a=d},
a6C:function a6C(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cSQ(d){return C.dOX(d)},
dOX(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cSQ=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aE("scan_qr",A.S(["p_token",b0],y.N,o),o),$async$cSQ)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.Hd
x=1
break}o=A.p(J.i(s,"result"))
n=A.w(J.i(s,"scan_id"))
m=A.w(J.i(s,"name"))
l=A.w(J.i(s,"avatar_url"))
r=A.a([],y.E)
k=y.g
j=k.a(J.i(s,"items"))
j=J.an(j==null?B.ah:j)
while(j.q()){q=j.gD(j)
if(p.b(q)){i=q
h=J.a6(i)
g=h.h(i,"ticket")
f=A.p(h.h(i,"kind"))
e=A.p(h.h(i,"wedding_id"))
d=A.w(h.h(i,"booking_id"))
a0=h.h(i,"event")
a0=A.p(a0==null?"Evento":a0)
a1=h.h(i,"date")
a1=A.cU(A.p(a1==null?"":a1))
a2=A.w(h.h(i,"booking_number"))
a3=A.aE(h.h(i,"people"))
a3=a3==null?null:B.k.F(a3)
a4=J.o(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.w(J.i(g,"status")):null
if(a5){a5=A.aE(J.i(g,"quantity"))
a5=a5==null?null:B.k.F(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cU(A.p(a7==null?"":a7))
a7=a7==null?null:a7.dH()
J.o(h.h(i,"can_charge"),!0)
J.bk(r,new C.az2(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.w(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dO(p)
p=p===!0?"entry":"profile"}k=A.w(J.i(s,"profile_id"))
v=new C.G5(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cP){v=D.Hd
x=1
break}else{v=D.Hd
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cSQ,w)},
aWr(d,e){return C.dOW(d,e)},
dOW(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aWr=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.P().b
p===$&&A.b()
x=10
return A.d(p.aE("scan_booking_arrival",A.S(["p_scan",d,"p_booking",e.c],r,q),q),$async$aWr)
case 10:o=g
x=8
break
case 9:p=$.P().b
p===$&&A.b()
x=11
return A.d(p.aE("scan_check_in",A.S(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aWr)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.Zi(null,"error")
x=1
break}r=A.p(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cU(A.p(q==null?"":q))
q=q==null?null:q.dH()
v=new A.Zi(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.Zi(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aWr,w)},
az2:function az2(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
d_J(d){return B.f.aO(B.j.k(A.hZ(d)),2,"0")+":"+B.f.aO(B.j.k(A.hN(d)),2,"0")},
d9J(d){return new C.G6(d,null)},
dpV(){return new C.Dj(null)},
dwy(d){return new C.Fo(d,null)},
dDE(d){var x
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
default:x=A.aWa(d)
break}return x},
dDG(d){var x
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
dDF(d){var x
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
ajZ:function ajZ(d,e){this.c=d
this.a=e},
Hc:function Hc(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
G6:function G6(d,e){this.c=d
this.a=e},
aP5:function aP5(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cwm:function cwm(d,e){this.a=d
this.b=e},
cwn:function cwn(d,e,f){this.a=d
this.b=e
this.c=f},
cwu:function cwu(d){this.a=d},
cwt:function cwt(d){this.a=d},
cws:function cws(d){this.a=d},
cwr:function cwr(d){this.a=d},
cwq:function cwq(d,e){this.a=d
this.b=e},
cwo:function cwo(d,e,f){this.a=d
this.b=e
this.c=f},
cwp:function cwp(d){this.a=d},
wo:function wo(d,e,f){this.c=d
this.d=e
this.a=f},
wd:function wd(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bN4:function bN4(){},
Dj:function Dj(d){this.a=d},
acz:function acz(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bP9:function bP9(d,e){this.a=d
this.b=e},
bP2:function bP2(d){this.a=d},
bP3:function bP3(d){this.a=d},
bP4:function bP4(d,e){this.a=d
this.b=e},
bPg:function bPg(d,e){this.a=d
this.b=e},
bPf:function bPf(){},
bPh:function bPh(d,e){this.a=d
this.b=e},
bP8:function bP8(d,e){this.a=d
this.b=e},
bPe:function bPe(d){this.a=d},
bPc:function bPc(d){this.a=d},
bPd:function bPd(d,e){this.a=d
this.b=e},
bP0:function bP0(){},
bOZ:function bOZ(d){this.a=d},
bP_:function bP_(d){this.a=d},
bP1:function bP1(d){this.a=d},
bP7:function bP7(d){this.a=d},
bPi:function bPi(d){this.a=d},
bP5:function bP5(d){this.a=d},
bP6:function bP6(d,e){this.a=d
this.b=e},
bPb:function bPb(){},
bPa:function bPa(d){this.a=d},
Fo:function Fo(d,e){this.c=d
this.a=e},
agl:function agl(){this.c=this.a=this.d=null},
clZ:function clZ(d){this.a=d},
cm_:function cm_(d,e){this.a=d
this.b=e},
clX:function clX(d){this.a=d},
clY:function clY(d){this.a=d},
cm0:function cm0(d){this.a=d},
cm1:function cm1(d){this.a=d},
aPO:function aPO(d,e,f){this.c=d
this.d=e
this.a=f},
cy6:function cy6(d){this.a=d},
cy7:function cy7(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[86]
G=c[124]
H=c[236]
C=a.updateHolder(c[14],C)
D=c[283]
I=c[227]
K=c[284]
L=c[56]
F=c[285]
C.awe.prototype={}
C.a6C.prototype={}
C.az2.prototype={}
C.G5.prototype={
gap(d){return this.c}}
C.ajZ.prototype={
t(d){var x=null
return A.y(x,this.c,B.r,x,x,$.cVh(),x,x,x,B.cW,x,x,x)}}
C.Hc.prototype={
t(d){var x=null,w=A.a([A.a3(A.h(this.c,x,x,x,x,B.c1,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.h(v,x,x,x,x,B.bC,x,x))
v=this.e
if(v!=null)w.push(v)
return A.y(x,A.L(w,B.u,B.h,B.l,0,x),B.r,x,x,D.Kz,x,x,x,B.ek,x,x,x)}}
C.G6.prototype={
P(){return new C.aP5(A.F(y.N,y.R))}}
C.aP5.prototype={
KM(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$KM=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cSQ(u.a.c),$async$KM)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ae(t).Gi("/u/"+A.p(s),null,y.X)
v=new A.aR($.aW,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$KM,w)},
a4a(d,e){var x=e.c
return x==null?"e"+e.b:x},
Rp(d,e){return this.aUV(d,e)},
aUV(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Rp=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cwm(u,e))
t=d.b
t.toString
x=3
return A.d(C.aWr(t,e),$async$Rp)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cwn(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$Rp,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.KM()
return A.cN(null,B.by,A.bF(!0,A.b8P(new C.cwu(x),w,y.A),null,B.Z,!0),!0,null)},
bdG(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bTh
break
case"own_code":x=D.bTw
break
case"not_found":x=D.bSS
break
default:x=D.bTz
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
q=A.a([B.l_,A.aY(r,o?B.Y:B.h0,p,p,96),B.a0,A.h(v,p,p,p,p,B.hu,B.a3,p),B.M,A.h(u,p,p,p,p,D.c5F,B.a3,p)],x)
if(o)B.e.n(q,A.a([B.dP,new A.am(A.bE(B.tb,new C.cws(this),p),p)],x))
return q},
bcS(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.L(A.a([new A.cg(r,44,d.d,!1,!0,s),B.ai,A.a3(A.x(A.a([A.h(r,s,s,s,s,B.js,s,s),D.c8H],x),B.G,B.h,B.l),1),B.ac,D.cpB],x),B.u,B.h,B.l,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.U,new A.dc(B.bl,s,s,A.aG(new A.am(A.hu(D.cb_,new C.cwq(this,d),A.fY(s,s,B.t,s,s,s,s,s,s,B.y,s,s,B.cb,s,B.ab,B.bj,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ajZ(A.x(w,B.E,B.h,B.l),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bU,D.c9d],x))
else for(t=0;t<v.length;v.length===u||(0,A.I)(v),++t)B.e.n(w,this.b6r(0,d,v[t]))
return w},
b6r(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a4a(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
r=A.a([A.h(f.d,n,n,n,n,B.js,n,n)],x)
q=f.e
if(q!=null)r.push(new A.Q(B.nw,A.h(B.cr[A.ek(q)-1]+" "+A.av(q)+" "+B.be[A.ao(q)-1],n,n,n,n,B.L,n,n),n))
r.push(B.ad)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.Hc("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.Hc("Pessoas",A.p(p),n,n))
q.push(new C.Hc("Chegada",n,v?new C.wo("Registada \xe0s "+C.d_J(w),!0,n):D.ad0,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wo(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.cpC
p=v?new C.wo("Registada \xe0s "+C.d_J(w),!0,n):D.ad0
B.e.n(r,A.a([new C.Hc("Bilhete",n,q,n),new C.Hc("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.Q(B.iT,A.h(t,n,n,n,n,B.ki,n,n),n))
i=A.a([B.bU,i,B.av,new C.ajZ(A.x(r,B.E,B.h,B.l),n)],x)
if(s||k)i.push(B.U)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cwo(o,e,f):n
if(r===m)r=B.yT
else r=A.h(k?"Registar chegada":"Registar entrada",n,n,n,n,B.l9,n,n)
t.push(A.a3(A.aG(new A.am(A.bE(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.ag)
x.push(A.a3(A.aG(new A.am(A.hu(D.ccH,new C.cwp(o),A.fY(n,n,B.t,n,n,n,n,n,n,B.y,n,n,n,n,B.ab,B.bj,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.L(t,B.u,B.h,B.l,0,n))
return i}}
C.wo.prototype={
t(d){var x=null,w=this.d,v=w?B.dq:B.ex,u=A.a5(999)
return A.y(x,A.h(this.c,x,x,x,x,A.aI(x,x,w?B.dr:B.cD,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.r,x,x,new A.R(v,x,x,u,x,x,B.z),x,x,x,B.dK,x,x,x)}}
C.wd.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.mr:A.h(x.c,w,w,w,w,B.eK,w,w)
if(x.e)v=new A.am(A.hu(u,x.d,A.fY(w,w,B.t,w,w,w,w,w,w,B.y,w,w,w,w,B.ab,B.bj,w,w,w,w)),w)
else{v=v?new C.bN4():x.d
v=new A.am(A.bE(u,v,A.cc(B.a4,B.y.c3(0.35),B.t,B.t,w,w,B.ab,w,w,w)),w)}return A.aG(v,52,1/0)}}
C.Dj.prototype={
P(){return new C.acz(new A.aH(B.ap,$.ab()))}}
C.acz.prototype={
m(){this.UP()
var x=this.e
x.a_$=$.ab()
x.X$=0
this.a7()},
UP(){var x,w=this,v=w.y
if(v!=null){x=$.P().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.y3(v)}w.y=null
v=w.z
if(v!=null)v.aJ(0)
v=w.Q
if(v!=null)v.aJ(0)},
bdB(d){this.p(new C.bP9(this,d))},
Rq(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$Rq=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bP2(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cJ9(s,t.length===0?null:t),$async$Rq)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bP3(u))
q=r.b
if(q==null){s=r.a
v=u.biW(s==null?"error":s)
x=1
break}u.p(new C.bP4(u,q))
u.bmr(q)
case 1:return A.l(v,w)}})
return A.m($async$Rq,w)},
bmr(d){var x=this
x.UP()
x.y=C.dN3(d.a,x.gb9y())
x.z=A.ro(B.hE,new C.bPg(x,d))
x.Q=A.ro(B.uS,new C.bPh(x,d))},
a4S(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bP8(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aJ(0)
x=w.Q
if(x!=null)x.aJ(0)}},
biW(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hf(!0,new C.bPe(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.O(y.q).f.a3(A.c7(w,w,w,w,w,B.x,w,A.h(x,w,w,w,w,w,w,w),w,B.S,w,w,w,w,w,w,w,w,w,w))},
D7(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$D7=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.hf(!0,new C.bP0(),t,y.x),$async$D7)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cIk(s.a),$async$D7)
case 6:if(u.c==null){x=1
break}case 4:u.UP()
u.p(new C.bP1(u))
case 1:return A.l(v,w)}})
return A.m($async$D7,w)},
aor(){this.UP()
this.p(new C.bP7(this))},
akG(){var x,w=this
if(w.r!=null)if(w.w==="open")w.D7()
else w.aor()
else{x=w.c
x.toString
A.ap(x,!1).jy()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.l_(B.lO,!1,x.gaZh(),"Voltar"),s=A.h(u?"Cobrar":"QR para pagar",w,w,w,w,B.hu,w,w)
return A.cYs(u,A.cN(w,B.by,A.bF(!0,new A.Q(K.ND,A.x(A.a([new A.dc(B.bl,w,w,t,w),B.U,s,B.bU,A.a3(u?x.b6A():x.be3(v),1)],y.p),B.E,B.h,B.l),w),w,B.Z,!0),!0,w),new C.bPi(x),y.K)},
b6A(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bP5(o),j=$.cVh(),i=y.p
j=A.y(n,A.x(A.a([A.h(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.L,B.a3,n),B.ad,A.bl(n,n,n,A.h(E.cJu(m),n,n,n,n,D.c1x,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a5,n)],i),B.u,B.h,B.l),B.r,n,n,j,n,n,n,D.asu,n,n,n)
m=A.a5(999)
x=A.aV(B.bf,0.5)
m=A.a([j,B.ad,A.y(n,A.L(A.a([D.c8U,B.ag,A.a3(A.cs(n,B.aa,!1,n,!0,B.x,n,A.cv(),o.e,n,n,n,n,n,2,D.aFM,B.a1,!0,n,!0,n,!1,n,B.aD,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.al,n,n,n,n,n,n,n,n,n,n,n,B.mz,!0,B.ay,n,B.fT,n,n,n,n),1)],i),B.u,B.h,B.l,0,n),B.r,n,n,new A.R(B.t,n,x,m,n,n,B.z),n,44,n,B.cb,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bCh[w]
x=B.e.gJ(v)==="1"?16:10
u=A.a([],i)
for(t=A.e_(v,0,j),s=J.an(t.a),r=t.b,t=new A.bG(s,r,A.u(t).i("bG<1>"));t.q();){q=t.c
q=q>=0?new A.W(r+q,s.gD(s)):A.ak(A.bR())
p=A.a([],i)
if(q.a>0)p.push(B.ag)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bS(n,x,n,n),A.L(u,B.u,B.h,B.l,0,n)],i))}m=A.a3(A.cX(m,n,B.Z,n,n,!1,!1),1)
j=o.f
return A.x(A.a([m,B.U,new C.wd("Mostrar o QR para pagar",l?o.gakH():n,!1,j,n)],i),B.E,B.h,B.l)},
be3(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.cd(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.j.aL(h,1e6)
w=""+B.j.aL(x,60)+":"+B.f.aO(B.j.k(B.j.aD(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.W("Pago \xe0s "+C.d_J(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bRi
break
case"cancelled":h=D.bRa
break
default:h=D.bSr
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bPb()
q=j.c
q.toString
q=A.n6(q,!1).a0(0,$.bc(),y.D).b
p=q==null?i:q.x
q=$.cVh()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.h(B.f.B(p),i,i,i,i,B.js,B.a3,i))
n.push(new A.Q(B.nw,A.h(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.L,B.a3,i),i))
n.push(B.U)
if(g)n.push(D.bXO)
else{m=A.a5(16)
l=A.aV(B.bf,0.5)
k=f?1:0.15
n.push(A.y(i,A.fB(A.bqX(B.t,A.kH("/pagar/"+d.b),B.GW,B.GX,B.Z,"QR para pagar "+E.cJu(j.d),186),k),B.r,i,i,new A.R(B.t,i,l,m,i,i,B.z),i,i,i,B.cW,i,i,i))}n.push(B.U)
n.push(A.h(E.cJu(j.d),i,i,i,i,B.hu,i,i))
n.push(B.aQ)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.h(m,i,i,i,i,B.L,B.a3,i))
if(f)B.e.n(n,A.a([B.ad,D.cpD],o))
q=A.y(i,A.x(n,B.u,B.h,B.l),B.r,i,i,q,i,i,i,B.cW,i,i,i)
n=A.bl(i,i,i,h.$2("Estado",new C.wo(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a5,i)
h=A.a([A.a3(A.cX(A.a([q,B.aE,n,h.$2("Expira em",A.h(f?w:"\u2014",i,i,i,i,B.bC,i,i))],o),i,B.Z,i,i,!1,!1),1),B.U],o)
if(f)h.push(new C.wd("Cancelar cobran\xe7a",j.gaZi(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wd("Nova cobran\xe7a",j.gb8s(),!1,!1,i),B.ad,new C.wd("Fechar",new C.bPa(j),!0,!1,i)],o))
else h.push(new C.wd("Mostrar outro QR",j.gakH(),!1,j.f,i))
return A.x(h,B.E,B.h,B.l)}}
C.Fo.prototype={
P(){return new C.agl()}}
C.agl.prototype={
ae(){this.ar()
this.Iz()},
Iz(){var x=0,w=A.n(y.H),v=this,u
var $async$Iz=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.clZ(v))
x=2
return A.d(C.cOd(v.a.c),$async$Iz)
case 2:u=e
if(v.c!=null)v.p(new C.cm_(v,u))
return A.l(null,w)}})
return A.m($async$Iz,w)},
aSu(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.nT("",d.c,"pay_request",d.d/100,x,x,new C.clX(this),!1,new C.clY(d),B.VT,x,w,C.dLz(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.UP(this.aSu(t),u)
x=s?"Pagar":C.dDG(t.a)
if(s)s=D.aIO
else{s=t.a
w=y.p
v=A.a([A.bY(A.JB(s==="paid"?B.h7:B.qc,3,u,120),u,u),B.U,A.h(C.dDF(s),u,u,u,u,B.jp,B.a3,u),B.br],w)
if(s==="error")B.e.n(v,A.a([new C.wd("Tentar outra vez",this.gaZj(),!1,!1,u),B.ad,new C.wd("Fechar",new C.cm0(d),!0,!1,u)],w))
else v.push(new C.wd("OK",new C.cm1(d),!1,!1,u))
s=v}return new C.aPO(x,s,u)}}
C.aPO.prototype={
t(d){var x=null,w=A.aS(d,x,y.w).w,v=A.a3(A.d4(B.bB,x,B.a1,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cy6(d),x,x,x,x,x,x,!1,B.b_),1),u=y.p,t=A.a([A.bY(A.y(x,x,B.r,x,x,new A.R(F.LO,x,x,A.a5(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aE,A.L(A.a([A.a3(A.h(this.c,x,x,x,x,B.b6,x,x),1),A.l_(B.hg,!1,new C.cy7(d),"Fechar")],u),B.u,B.h,B.l,0,x),B.a0],u)
B.e.n(t,this.d)
return A.hs(!1,B.aN,!0,x,A.x(A.a([v,A.y(x,A.x(t,B.E,B.h,B.J),B.r,x,x,F.KC,x,x,x,new A.a1(20,10,20,20+w.r.d),x,x,1/0)],u),B.u,B.k2,B.l),B.r,x,0,x,x,x,x,x,B.fn)}}
var z=a.updateTypes(["D<~>()","~()","G(M,m4<G5>)","~(c)","c(c)"])
C.cLk.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:136}
C.cwm.prototype={
$0(){var x=this.a
return x.f=x.a4a(0,this.b)},
$S:0}
C.cwn.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a4a(0,this.b),this.c)},
$S:0}
C.cwu.prototype={
$2(d,e){var x,w,v,u=null,t=e.b
if(t==null)return D.bYw
x=y.p
w=A.a([A.L(A.a([A.l_(B.lO,!1,new C.cwt(d),"Voltar")],x),B.u,B.h,B.l,0,u)],x)
v=t.a==="ok"
if(v)B.e.n(w,A.a([B.U,D.chj,B.bU],x))
else w.push(B.a0)
x=this.a
if(!v)B.e.n(w,x.bdG(t))
else B.e.n(w,x.bcS(t))
return A.cX(w,u,B.NF,u,u,!1,!1)},
$S:z+2}
C.cwt.prototype={
$0(){return A.ap(this.a,!1).jy()},
$S:0}
C.cws.prototype={
$0(){var x=this.a
return x.p(new C.cwr(x))},
$S:0}
C.cwr.prototype={
$0(){var x=this.a
return x.d=x.KM()},
$S:0}
C.cwq.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cwo.prototype={
$0(){return this.a.Rp(this.b,this.c)},
$S:0}
C.cwp.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/cobrar",null,y.X)},
$S:0}
C.bN4.prototype={
$0(){},
$S:0}
C.bP9.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.j.aL(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dm(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bP2.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bP3.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bP4.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bPg.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.h2(new A.aa(Date.now(),0,!1)))x.a4S("expired")
else x.p(new C.bPf())},
$S:62}
C.bPf.prototype={
$0(){},
$S:0}
C.bPh.prototype={
$1(d){return this.aEt(d)},
aEt(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.alH(A.S(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.i(t,"state"),"paid"))s.a4S("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:493}
C.bP8.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bPe.prototype={
$1(d){var x=null
return new A.f1(D.c97,D.cck,A.a([new A.am(A.cR(B.mB,x,x,new C.bPc(d),x,x),x),new A.am(A.bE(D.caf,new C.bPd(this.a,d),x),x)],y.p),x)},
$S:19}
C.bPc.prototype={
$0(){return A.ap(this.a,!1).bz()},
$S:0}
C.bPd.prototype={
$0(){A.ap(this.b,!1).bz()
var x=this.a.c
x.toString
A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
C.bP0.prototype={
$1(d){var x=null
return new A.f1(D.cc_,D.cbu,A.a([new A.am(A.cR(D.ccj,x,x,new C.bOZ(d),x,x),x),new A.am(A.bE(D.cab,new C.bP_(d),x),x)],y.p),x)},
$S:19}
C.bOZ.prototype={
$0(){return A.ap(this.a,!1).ao(!1)},
$S:0}
C.bP_.prototype={
$0(){return A.ap(this.a,!1).ao(!0)},
$S:0}
C.bP1.prototype={
$0(){return this.a.r=null},
$S:0}
C.bP7.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kP(0,B.ke)},
$S:0}
C.bPi.prototype={
$2(d,e){if(!d)this.a.akG()},
$S:266}
C.bP5.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a5(16),t=A.a5(16)
return A.a3(A.bl(x,!0,x,A.hs(!1,B.aN,!0,x,A.f8(!1,t,!0,A.aG(A.bY(w?D.aEA:A.h(d,x,x,x,x,B.p5,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bP6(this.a,d),x,x,x,x,x,x,x),B.r,B.t,0,x,x,new A.eX(u,D.Km),x,x,B.cY),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a5,x),1)},
$S:278}
C.bP6.prototype={
$0(){return this.a.bdB(this.b)},
$S:0}
C.bPb.prototype={
$2(d,e){var x=null
return A.y(x,A.L(A.a([A.a3(A.h(d,x,x,x,x,B.c1,x,x),1),e],y.p),B.u,B.h,B.l,0,x),B.r,x,x,D.Kz,x,x,x,B.cm,x,x,x)},
$S:1375}
C.bPa.prototype={
$0(){var x=this.a.c
x.toString
return A.ap(x,!1).jy()},
$S:0}
C.clZ.prototype={
$0(){return this.a.d=null},
$S:0}
C.cm_.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.clX.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aEL(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aEL(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.alH(A.S(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a6(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.ajI)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b0K(A.p(t)))
v=A.cOe(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:143}
C.clY.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.oJ
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.alH(A.S(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.W(r.o(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1376}
C.cm0.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cm1.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cy6.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cy7.prototype={
$0(){return A.i2(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dLz","dDE",4)
var u
w(u=C.acz.prototype,"gakH","Rq",0)
v(u,"gb9y","a4S",3)
w(u,"gaZi","D7",0)
w(u,"gb8s","aor",1)
w(u,"gaZh","akG",1)
w(C.agl.prototype,"gaZj","Iz",0)})();(function inheritance(){var x=a.inheritMany
x(A.N,[C.awe,C.a6C,C.az2,C.G5])
x(A.bx,[C.cLk,C.bPg,C.bPh,C.bPe,C.bP0,C.bP5,C.clX])
x(A.G,[C.ajZ,C.Hc,C.wo,C.wd,C.aPO])
x(A.H,[C.G6,C.Dj,C.Fo])
x(A.a_,[C.aP5,C.acz,C.agl])
x(A.bQ,[C.cwm,C.cwn,C.cwt,C.cws,C.cwr,C.cwq,C.cwo,C.cwp,C.bN4,C.bP9,C.bP2,C.bP3,C.bP4,C.bPf,C.bP8,C.bPc,C.bPd,C.bOZ,C.bP_,C.bP1,C.bP7,C.bP6,C.bPa,C.clZ,C.cm_,C.clY,C.cm0,C.cm1,C.cy6,C.cy7])
x(A.cJ,[C.cwu,C.bPi,C.bPb])})()
A.bD(b.typeUniverse,JSON.parse('{"ajZ":{"G":[],"e":[],"f":[]},"Hc":{"G":[],"e":[],"f":[]},"G6":{"H":[],"e":[],"f":[]},"aP5":{"a_":["G6"]},"wo":{"G":[],"e":[],"f":[]},"wd":{"G":[],"e":[],"f":[]},"Dj":{"H":[],"e":[],"f":[]},"acz":{"a_":["Dj"]},"Fo":{"H":[],"e":[],"f":[]},"agl":{"a_":["Fo"]},"aPO":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cH"),E:x("r<az2>"),s:x("r<c>"),p:x("r<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dT"),K:x("N"),y:x("a6C"),m:x("ov"),k:x("+(c,bn)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,awe?)"),A:x("G5"),N:x("c"),v:x("aR<G5>"),q:x("dk"),x:x("C"),z:x("@"),g:x("t<@>?"),X:x("N?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Km=new A.ba(B.bf,0.5,B.af,-1)
D.aff=new A.dw(D.Km,B.ae,B.ae,B.ae)
D.Kz=new A.R(null,null,D.aff,null,null,null,B.z)
D.ajI=new A.Dp("invalid_state")
D.asu=new A.a1(14,18,14,18)
D.aCx=new A.b2(57483,"HeroiconsSolid",null,!1)
D.aEA=new A.b3(D.aCx,22,B.y,null,null,null)
D.aFM=new A.dH(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aR,null,null,B.aR,B.aR,!0,null,null,null,null)
D.bYa=new A.kW(40,40,20,B.t,0,null)
D.bY3=new A.kW(null,32,12,B.t,1,null)
D.aAa=new A.bJ(1,B.as,D.bY3,null)
D.bwR=x([D.bYa,B.ai,D.aAa],y.p)
D.bUj=new A.na(B.bJ,B.h,B.l,B.u,null,B.cc,null,0,D.bwR,null)
D.bY4=new A.kW(null,120,22,B.t,1,null)
D.bY9=new A.kW(null,56,22,B.t,2,null)
D.bYc=new A.kW(null,52,26,B.t,2,null)
D.aIO=x([D.bUj,B.bU,D.bY4,B.U,D.bY9,B.a0,D.bYc],y.p)
D.bxF=x(["1","2","3"],y.s)
D.bwn=x(["4","5","6"],y.s)
D.buc=x(["7","8","9"],y.s)
D.b73=x(["00","0","del"],y.s)
D.bCh=x([D.bxF,D.bwn,D.buc,D.b73],A.B("r<t<c>>"))
D.a27=new C.a6C("error",null,"",0,null)
D.bRa=new A.W("Cancelado",!1)
D.bRi=new A.W("Expirou",!1)
D.bSr=new A.W("\xc0 espera\u2026",!1)
D.bSS=new A.bU(I.kI,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bTh=new A.bU(B.fk,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bTw=new A.bU(B.lU,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bTz=new A.bU(B.Ed,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bzj=x([],y.E)
D.Hd=new C.G5("error",null,null,null,D.bzj,"entry",null)
D.auP=new A.ok(B.h7,150,3,null,null)
D.ajl=new A.eU(B.H,null,null,D.auP,null)
D.bXO=new A.bS(null,214,D.ajl,null)
D.bYw=new A.vU(!1,3,!1,null)
D.c1x=new A.O(!0,B.y,null,null,null,null,44,B.F,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c5F=new A.O(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c8H=new A.E("Leste o QR agora",null,B.L,null,null,null,null,null,null,null)
D.c8U=new A.E("O qu\xea",null,B.L,null,null,null,null,null,null,null)
D.c97=new A.E("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.c9d=new A.E("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.kh,null,null,null,null,null,null,null)
D.cab=new A.E("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.caf=new A.E("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.cb_=new A.E("Ver perfil",null,B.t1,null,null,null,null,null,null,null)
D.cbu=new A.E("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cc_=new A.E("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.ccj=new A.E("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cck=new A.E("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.ccH=new A.E("Cobrar",null,B.l9,null,null,null,null,null,null,null)
D.chj=new A.E("Quem \xe9",null,B.hu,null,null,null,null,null,null,null)
D.cpB=new C.wo("Verificado",!0,null)
D.ad0=new C.wo("Por registar",!1,null)
D.cpC=new C.wo("Sem bilhete pago",!1,null)
D.cpD=new C.wo("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dWy","cVh",()=>{var w=A.a5(16)
return A.dpE(A.aV(B.bf,0.5),w,null,B.t,null,null,B.z)})})()};
(a=>{a["G1tMKhmaq0W47OLrOk+dUs17dIw="]=a.current})($__dart_deferred_initializers__);