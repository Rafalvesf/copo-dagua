((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cIE(d,e){return C.dKF(d,e)},
dKF(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cIE=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aE("create_pay_request",A.S(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cIE)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.h(s,"result"),"ok")){r=A.p(J.h(s,"id"))
q=A.p(J.h(s,"code"))
p=A.cM(A.p(J.h(s,"expires_at")))
p=p==null?null:p.cW()
if(p==null)p=new A.aa(Date.now(),0,!1).dK(6e8)
v=new A.YZ(null,new C.avW(r,q,p))
x=1
break}r=r.b(s)?A.p(J.h(s,"result")):"error"
v=new A.YZ(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.YZ("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cIE,w)},
cHQ(d){return C.dJZ(d)},
dJZ(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cHQ=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.P().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aE("cancel_pay_request",A.S(["p_id",d],y.N,s),s),$async$cHQ)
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
return A.m($async$cHQ,w)},
dMB(d,e){var x=$.P().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.LU(0,"pay-request-"+d,B.yv).NN(new C.cKN(e),B.GJ,new G.FC(H.yf,"id",d),"public","pay_requests").PC(0)},
cNL(d){return C.dNP(d)},
dNP(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cNL=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aE("pay_request_info",A.S(["p_code",d],y.N,q),q),$async$cNL)
case 7:s=f
if(!y.f.b(s)){v=D.a1V
x=1
break}r=A.p(J.h(s,"result"))
q=A.w(J.h(s,"id"))
p=J.h(s,"merchant")
p=A.p(p==null?"":p)
o=A.aC(J.h(s,"amount_cents"))
o=o==null?null:B.l.F(o)
if(o==null)o=0
n=A.w(J.h(s,"description"))
v=new C.a6f(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a1V
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cNL,w)},
alm(d){return C.dL2(d)},
dL2(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$alm=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.P().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f2("event-pay",d),$async$alm)
case 7:s=f
r=s.a
o=y.N
n=y.z
o=y.f.b(r)?J.h_(r,o,n):A.S(["error","unknown_error"],o,n)
v=o
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.a9(l)
if(o instanceof A.pp){q=o
p=q.b
o=y.N
n=y.z
o=y.f.b(p)?J.h_(p,o,n):A.S(["error","unknown_error"],o,n)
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
return A.m($async$alm,w)},
avW:function avW(d,e,f){this.a=d
this.b=e
this.c=f},
cKN:function cKN(d){this.a=d},
a6f:function a6f(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cSn(d){return C.dOv(d)},
dOv(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cSn=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aE("scan_qr",A.S(["p_token",b0],y.N,o),o),$async$cSn)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.H1
x=1
break}o=A.p(J.h(s,"result"))
n=A.w(J.h(s,"scan_id"))
m=A.w(J.h(s,"name"))
l=A.w(J.h(s,"avatar_url"))
r=A.a([],y.E)
k=y.g
j=k.a(J.h(s,"items"))
j=J.al(j==null?B.ai:j)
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
a1=A.cM(A.p(a1==null?"":a1))
a2=A.w(h.h(i,"booking_number"))
a3=A.aC(h.h(i,"people"))
a3=a3==null?null:B.l.F(a3)
a4=J.o(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.w(J.h(g,"status")):null
if(a5){a5=A.aC(J.h(g,"quantity"))
a5=a5==null?null:B.l.F(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cM(A.p(a7==null?"":a7))
a7=a7==null?null:a7.cW()
J.o(h.h(i,"can_charge"),!0)
J.bf(r,new C.ayM(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.w(J.h(s,"mode"))
if(p==null){p=k.a(J.h(s,"items"))
p=p==null?null:J.dM(p)
p=p===!0?"entry":"profile"}k=A.w(J.h(s,"profile_id"))
v=new C.G5(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cQ){v=D.H1
x=1
break}else{v=D.H1
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cSn,w)},
aW3(d,e){return C.dOu(d,e)},
dOu(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aW3=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.P().b
p===$&&A.b()
x=10
return A.d(p.aE("scan_booking_arrival",A.S(["p_scan",d,"p_booking",e.c],r,q),q),$async$aW3)
case 10:o=g
x=8
break
case 9:p=$.P().b
p===$&&A.b()
x=11
return A.d(p.aE("scan_check_in",A.S(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aW3)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.YX(null,"error")
x=1
break}r=A.p(J.h(s,"result"))
q=J.h(s,"arrived_at")
if(q==null)q=J.h(s,"checked_in_at")
q=A.cM(A.p(q==null?"":q))
q=q==null?null:q.cW()
v=new A.YX(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.YX(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aW3,w)},
ayM:function ayM(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
d_d(d){return B.f.aP(B.j.k(A.hm(d)),2,"0")+":"+B.f.aP(B.j.k(A.h8(d)),2,"0")},
d98(d){return new C.G6(d,null)},
dpm(){return new C.Di(null)},
dw0(d){return new C.Fo(d,null)},
dD7(d){var x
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
default:x=A.aVO(d)
break}return x},
dD9(d){var x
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
dD8(d){var x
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
ajE:function ajE(d,e){this.c=d
this.a=e},
Ha:function Ha(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
G6:function G6(d,e){this.c=d
this.a=e},
aOL:function aOL(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cvF:function cvF(d,e){this.a=d
this.b=e},
cvG:function cvG(d,e,f){this.a=d
this.b=e
this.c=f},
cvN:function cvN(d){this.a=d},
cvM:function cvM(d){this.a=d},
cvL:function cvL(d){this.a=d},
cvK:function cvK(d){this.a=d},
cvJ:function cvJ(d,e){this.a=d
this.b=e},
cvH:function cvH(d,e,f){this.a=d
this.b=e
this.c=f},
cvI:function cvI(d){this.a=d},
wm:function wm(d,e,f){this.c=d
this.d=e
this.a=f},
wb:function wb(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bMr:function bMr(){},
Di:function Di(d){this.a=d},
acg:function acg(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bOw:function bOw(d,e){this.a=d
this.b=e},
bOp:function bOp(d){this.a=d},
bOq:function bOq(d){this.a=d},
bOr:function bOr(d,e){this.a=d
this.b=e},
bOD:function bOD(d,e){this.a=d
this.b=e},
bOC:function bOC(){},
bOE:function bOE(d,e){this.a=d
this.b=e},
bOv:function bOv(d,e){this.a=d
this.b=e},
bOB:function bOB(d){this.a=d},
bOz:function bOz(d){this.a=d},
bOA:function bOA(d,e){this.a=d
this.b=e},
bOn:function bOn(){},
bOl:function bOl(d){this.a=d},
bOm:function bOm(d){this.a=d},
bOo:function bOo(d){this.a=d},
bOu:function bOu(d){this.a=d},
bOF:function bOF(d){this.a=d},
bOs:function bOs(d){this.a=d},
bOt:function bOt(d,e){this.a=d
this.b=e},
bOy:function bOy(){},
bOx:function bOx(d){this.a=d},
Fo:function Fo(d,e){this.c=d
this.a=e},
afY:function afY(){this.c=this.a=this.d=null},
clg:function clg(d){this.a=d},
clh:function clh(d,e){this.a=d
this.b=e},
cle:function cle(d){this.a=d},
clf:function clf(d){this.a=d},
cli:function cli(d){this.a=d},
clj:function clj(d){this.a=d},
aPs:function aPs(d,e,f){this.c=d
this.d=e
this.a=f},
cxp:function cxp(d){this.a=d},
cxq:function cxq(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[85]
G=c[123]
H=c[231]
C=a.updateHolder(c[14],C)
D=c[276]
I=c[223]
K=c[277]
L=c[56]
F=c[278]
C.avW.prototype={}
C.a6f.prototype={}
C.ayM.prototype={}
C.G5.prototype={
gan(d){return this.c}}
C.ajE.prototype={
t(d){var x=null
return A.y(x,this.c,B.r,x,x,$.cUP(),x,x,x,B.d1,x,x,x)}}
C.Ha.prototype={
t(d){var x=null,w=A.a([A.a1(A.i(this.c,x,x,x,x,B.bW,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.i(v,x,x,x,x,B.bF,x,x))
v=this.e
if(v!=null)w.push(v)
return A.y(x,A.K(w,B.u,B.h,B.k,0,x),B.r,x,x,D.Kl,x,x,x,B.eC,x,x,x)}}
C.G6.prototype={
P(){return new C.aOL(A.E(y.N,y.R))}}
C.aOL.prototype={
KG(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$KG=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cSn(u.a.c),$async$KG)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ad(t).Gf("/u/"+A.p(s),null,y.X)
v=new A.aU($.aW,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$KG,w)},
a3Z(d,e){var x=e.c
return x==null?"e"+e.b:x},
Rg(d,e){return this.aUG(d,e)},
aUG(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Rg=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cvF(u,e))
t=d.b
t.toString
x=3
return A.d(C.aW3(t,e),$async$Rg)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cvG(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$Rg,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.KG()
return A.cO(null,B.bv,A.bE(!0,A.b8n(new C.cvN(x),w,y.A),null,B.Y,!0),!0,null)},
bds(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bSJ
break
case"own_code":x=D.bSY
break
case"not_found":x=D.bSj
break
default:x=D.bT0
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
q=A.a([B.l1,A.b_(r,o?B.Z:B.fY,p,p,96),B.a_,A.i(v,p,p,p,p,B.hu,B.a4,p),B.M,A.i(u,p,p,p,p,D.c59,B.a4,p)],x)
if(o)B.e.n(q,A.a([B.dw,new A.an(A.bC(B.t5,new C.cvL(this),p),p)],x))
return q},
bcE(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.K(A.a([new A.cm(r,44,d.d,!1,!0,s),B.ag,A.a1(A.x(A.a([A.i(r,s,s,s,s,B.js,s,s),D.c8a],x),B.G,B.h,B.k),1),B.ab,D.coU],x),B.u,B.h,B.k,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.V,new A.di(B.bj,s,s,A.aB(new A.an(A.hv(D.cas,new C.cvJ(this,d),A.hj(s,s,B.t,s,s,s,s,s,s,B.y,s,s,B.cc,s,B.ad,B.bi,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ajE(A.x(w,B.E,B.h,B.k),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bS,D.c8H],x))
else for(t=0;t<v.length;v.length===u||(0,A.H)(v),++t)B.e.n(w,this.b69(0,d,v[t]))
return w},
b69(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a3Z(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
s=i}i=A.i(k?"A TUA MARCA\xc7\xc3O":"ENTRADA NO TEU EVENTO",n,n,n,n,B.aH,n,n)
x=y.p
r=A.a([A.i(f.d,n,n,n,n,B.js,n,n)],x)
q=f.e
if(q!=null)r.push(new A.Q(B.nx,A.i(B.ci[A.e6(q)-1]+" "+A.aw(q)+" "+B.ba[A.ap(q)-1],n,n,n,n,B.L,n,n),n))
r.push(B.ac)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.Ha("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.Ha("Pessoas",A.p(p),n,n))
q.push(new C.Ha("Chegada",n,v?new C.wm("Registada \xe0s "+C.d_d(w),!0,n):D.acP,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wm(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.coV
p=v?new C.wm("Registada \xe0s "+C.d_d(w),!0,n):D.acP
B.e.n(r,A.a([new C.Ha("Bilhete",n,q,n),new C.Ha("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.Q(B.i9,A.i(t,n,n,n,n,B.kc,n,n),n))
i=A.a([B.bS,i,B.aw,new C.ajE(A.x(r,B.E,B.h,B.k),n)],x)
if(s||k)i.push(B.V)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cvH(o,e,f):n
if(r===m)r=B.yW
else r=A.i(k?"Registar chegada":"Registar entrada",n,n,n,n,B.la,n,n)
t.push(A.a1(A.aB(new A.an(A.bC(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.ae)
x.push(A.a1(A.aB(new A.an(A.hv(D.cc6,new C.cvI(o),A.hj(n,n,B.t,n,n,n,n,n,n,B.y,n,n,n,n,B.ad,B.bi,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.K(t,B.u,B.h,B.k,0,n))
return i}}
C.wm.prototype={
t(d){var x=null,w=this.d,v=w?B.dq:B.ey,u=A.a5(999)
return A.y(x,A.i(this.c,x,x,x,x,A.aM(x,x,w?B.dI:B.cp,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.r,x,x,new A.R(v,x,x,u,x,x,B.z),x,x,x,B.dM,x,x,x)}}
C.wb.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.l0:A.i(x.c,w,w,w,w,B.eJ,w,w)
if(x.e)v=new A.an(A.hv(u,x.d,A.hj(w,w,B.t,w,w,w,w,w,w,B.y,w,w,w,w,B.ad,B.bi,w,w,w,w)),w)
else{v=v?new C.bMr():x.d
v=new A.an(A.bC(u,v,A.cb(B.a2,B.y.cc(0.35),B.t,B.t,w,w,B.ad,w,w,w)),w)}return A.aB(v,52,1/0)}}
C.Di.prototype={
P(){return new C.acg(new A.aL(B.at,$.ab()))}}
C.acg.prototype={
m(){this.UG()
var x=this.e
x.a0$=$.ab()
x.X$=0
this.a9()},
UG(){var x,w=this,v=w.y
if(v!=null){x=$.P().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.y0(v)}w.y=null
v=w.z
if(v!=null)v.aJ(0)
v=w.Q
if(v!=null)v.aJ(0)},
bdn(d){this.p(new C.bOw(this,d))},
Rh(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$Rh=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bOp(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cIE(s,t.length===0?null:t),$async$Rh)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bOq(u))
q=r.b
if(q==null){s=r.a
v=u.biF(s==null?"error":s)
x=1
break}u.p(new C.bOr(u,q))
u.bmc(q)
case 1:return A.l(v,w)}})
return A.m($async$Rh,w)},
bmc(d){var x=this
x.UG()
x.y=C.dMB(d.a,x.gb9j())
x.z=A.rn(B.hC,new C.bOD(x,d))
x.Q=A.rn(B.uN,new C.bOE(x,d))},
a4G(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bOv(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aJ(0)
x=w.Q
if(x!=null)x.aJ(0)}},
biF(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.he(!0,new C.bOB(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.O(y.q).f.a4(A.c6(w,w,w,w,w,B.x,w,A.i(x,w,w,w,w,w,w,w),w,B.T,w,w,w,w,w,w,w,w,w,w))},
D4(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$D4=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.he(!0,new C.bOn(),t,y.x),$async$D4)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cHQ(s.a),$async$D4)
case 6:if(u.c==null){x=1
break}case 4:u.UG()
u.p(new C.bOo(u))
case 1:return A.l(v,w)}})
return A.m($async$D4,w)},
aoc(){this.UG()
this.p(new C.bOu(this))},
akr(){var x,w=this
if(w.r!=null)if(w.w==="open")w.D4()
else w.aoc()
else{x=w.c
x.toString
A.ao(x,!1).jg()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.kx(B.lU,!1,x.gaYY(),"Voltar"),s=A.i(u?"Cobrar":"QR para pagar",w,w,w,w,B.hu,w,w)
return A.cXZ(u,A.cO(w,B.bv,A.bE(!0,new A.Q(K.Nq,A.x(A.a([new A.di(B.bj,w,w,t,w),B.V,s,B.bS,A.a1(u?x.b6j():x.bdQ(v),1)],y.p),B.E,B.h,B.k),w),w,B.Y,!0),!0,w),new C.bOF(x),y.K)},
b6j(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bOs(o),j=$.cUP(),i=y.p
j=A.y(n,A.x(A.a([A.i(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.L,B.a4,n),B.ac,A.bq(n,n,n,A.i(E.cIZ(m),n,n,n,n,D.c12,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a6,n)],i),B.u,B.h,B.k),B.r,n,n,j,n,n,n,D.as_,n,n,n)
m=A.a5(999)
x=A.aV(B.bf,0.5)
m=A.a([j,B.ac,A.y(n,A.K(A.a([D.c8n,B.ae,A.a1(A.cz(n,B.aa,!1,n,!0,B.x,n,A.cD(),o.e,n,n,n,n,n,2,D.aFh,B.a1,!0,n,!0,n,!1,n,B.aD,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ap,n,n,n,n,n,n,n,n,n,n,n,B.mG,!0,B.aA,n,B.hq,n,n,n,n),1)],i),B.u,B.h,B.k,0,n),B.r,n,n,new A.R(B.t,n,x,m,n,n,B.z),n,44,n,B.cc,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bBE[w]
x=B.e.gJ(v)==="1"?16:10
u=A.a([],i)
for(t=A.dk(v,0,j),s=J.al(t.a),r=t.b,t=new A.bn(s,r,A.u(t).i("bn<1>"));t.q();){q=t.c
q=q>=0?new A.V(r+q,s.gD(s)):A.ah(A.bJ())
p=A.a([],i)
if(q.a>0)p.push(B.ae)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bR(n,x,n,n),A.K(u,B.u,B.h,B.k,0,n)],i))}m=A.a1(A.d5(m,n,B.Y,n,!1,!1),1)
j=o.f
return A.x(A.a([m,B.V,new C.wb("Mostrar o QR para pagar",l?o.gaks():n,!1,j,n)],i),B.E,B.h,B.k)},
bdQ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.c6(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.j.aL(h,1e6)
w=""+B.j.aL(x,60)+":"+B.f.aP(B.j.k(B.j.aD(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.V("Pago \xe0s "+C.d_d(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bQH
break
case"cancelled":h=D.bQz
break
default:h=D.bRT
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bOy()
q=j.c
q.toString
q=A.n9(q,!1).a_(0,$.bc(),y.D).b
p=q==null?i:q.x
q=$.cUP()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.i(B.f.B(p),i,i,i,i,B.js,B.a4,i))
n.push(new A.Q(B.nx,A.i(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.L,B.a4,i),i))
n.push(B.V)
if(g)n.push(D.bXi)
else{m=A.a5(16)
l=A.aV(B.bf,0.5)
k=f?1:0.15
n.push(A.y(i,A.fG(A.ax_(B.t,A.kD("/pagar/"+d.b),B.yk,B.yl,B.Y,"QR para pagar "+E.cIZ(j.d),186),k),B.r,i,i,new A.R(B.t,i,l,m,i,i,B.z),i,i,i,B.d1,i,i,i))}n.push(B.V)
n.push(A.i(E.cIZ(j.d),i,i,i,i,B.hu,i,i))
n.push(B.aL)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.i(m,i,i,i,i,B.L,B.a4,i))
if(f)B.e.n(n,A.a([B.ac,D.coW],o))
q=A.y(i,A.x(n,B.u,B.h,B.k),B.r,i,i,q,i,i,i,B.d1,i,i,i)
n=A.bq(i,i,i,h.$2("Estado",new C.wm(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a6,i)
h=A.a([A.a1(A.d5(A.a([q,B.aE,n,h.$2("Expira em",A.i(f?w:"\u2014",i,i,i,i,B.bF,i,i))],o),i,B.Y,i,!1,!1),1),B.V],o)
if(f)h.push(new C.wb("Cancelar cobran\xe7a",j.gaYZ(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wb("Nova cobran\xe7a",j.gb8c(),!1,!1,i),B.ac,new C.wb("Fechar",new C.bOx(j),!0,!1,i)],o))
else h.push(new C.wb("Mostrar outro QR",j.gaks(),!1,j.f,i))
return A.x(h,B.E,B.h,B.k)}}
C.Fo.prototype={
P(){return new C.afY()}}
C.afY.prototype={
ag(){this.au()
this.Iv()},
Iv(){var x=0,w=A.n(y.H),v=this,u
var $async$Iv=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.clg(v))
x=2
return A.d(C.cNL(v.a.c),$async$Iv)
case 2:u=e
if(v.c!=null)v.p(new C.clh(v,u))
return A.l(null,w)}})
return A.m($async$Iv,w)},
aSf(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.os("",d.c,"pay_request",d.d/100,x,x,new C.cle(this),!1,new C.clf(d),B.VG,x,w,C.dL5(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.UC(this.aSf(t),u)
x=s?"Pagar":C.dD9(t.a)
if(s)s=D.aIj
else{s=t.a
w=y.p
v=A.a([A.bY(A.DJ(s==="paid"?B.h3:B.q9,3,u,120),u,u),B.V,A.i(C.dD8(s),u,u,u,u,B.jq,B.a4,u),B.bp],w)
if(s==="error")B.e.n(v,A.a([new C.wb("Tentar outra vez",this.gaZ_(),!1,!1,u),B.ac,new C.wb("Fechar",new C.cli(d),!0,!1,u)],w))
else v.push(new C.wb("OK",new C.clj(d),!1,!1,u))
s=v}return new C.aPs(x,s,u)}}
C.aPs.prototype={
t(d){var x=null,w=A.aR(d,x,y.w).w,v=A.a1(A.d2(B.bC,x,B.a1,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cxp(d),x,x,x,x,x,x,!1,B.b1),1),u=y.p,t=A.a([A.bY(A.y(x,x,B.r,x,x,new A.R(F.Lz,x,x,A.a5(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aE,A.K(A.a([A.a1(A.i(this.c,x,x,x,x,B.b6,x,x),1),A.kx(B.hc,!1,new C.cxq(d),"Fechar")],u),B.u,B.h,B.k,0,x),B.a_],u)
B.e.n(t,this.d)
return A.hV(!1,B.aR,!0,x,A.x(A.a([v,A.y(x,A.x(t,B.E,B.h,B.I),B.r,x,x,F.Kp,x,x,x,new A.Z(20,10,20,20+w.r.d),x,x,1/0)],u),B.u,B.jZ,B.k),B.r,x,0,x,x,x,x,x,B.fO)}}
var z=a.updateTypes(["D<~>()","~()","G(N,m_<G5>)","~(c)","c(c)"])
C.cKN.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:127}
C.cvF.prototype={
$0(){var x=this.a
return x.f=x.a3Z(0,this.b)},
$S:0}
C.cvG.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a3Z(0,this.b),this.c)},
$S:0}
C.cvN.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.bY_
x=y.p
w=A.a([A.K(A.a([A.kx(B.lU,!1,new C.cvM(d),"Voltar")],x),B.u,B.h,B.k,0,null)],x)
v=u.a==="ok"
if(v)B.e.n(w,A.a([B.V,D.cgH,B.bS],x))
else w.push(B.a_)
x=this.a
if(!v)B.e.n(w,x.bds(u))
else B.e.n(w,x.bcE(u))
return A.d5(w,null,B.Ns,null,!1,!1)},
$S:z+2}
C.cvM.prototype={
$0(){return A.ao(this.a,!1).jg()},
$S:0}
C.cvL.prototype={
$0(){var x=this.a
return x.p(new C.cvK(x))},
$S:0}
C.cvK.prototype={
$0(){var x=this.a
return x.d=x.KG()},
$S:0}
C.cvJ.prototype={
$0(){var x=this.a.c
x.toString
return A.ad(x).ac("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cvH.prototype={
$0(){return this.a.Rg(this.b,this.c)},
$S:0}
C.cvI.prototype={
$0(){var x=this.a.c
x.toString
return A.ad(x).ac("/cobrar",null,y.X)},
$S:0}
C.bMr.prototype={
$0(){},
$S:0}
C.bOw.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.j.aL(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dh(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bOp.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bOq.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bOr.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bOD.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.h3(new A.aa(Date.now(),0,!1)))x.a4G("expired")
else x.p(new C.bOC())},
$S:57}
C.bOC.prototype={
$0(){},
$S:0}
C.bOE.prototype={
$1(d){return this.aEd(d)},
aEd(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.alm(A.S(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.h(t,"state"),"paid"))s.a4G("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:498}
C.bOv.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bOB.prototype={
$1(d){var x=null
return new A.f0(D.c8B,D.cbK,A.a([new A.an(A.cT(B.mJ,x,x,new C.bOz(d),x,x),x),new A.an(A.bC(D.c9I,new C.bOA(this.a,d),x),x)],y.p),x)},
$S:19}
C.bOz.prototype={
$0(){return A.ao(this.a,!1).by()},
$S:0}
C.bOA.prototype={
$0(){A.ao(this.b,!1).by()
var x=this.a.c
x.toString
A.ad(x).ac("/partner-payments/setup",null,y.X)},
$S:0}
C.bOn.prototype={
$1(d){var x=null
return new A.f0(D.cbp,D.caV,A.a([new A.an(A.cT(D.cbJ,x,x,new C.bOl(d),x,x),x),new A.an(A.bC(D.c9E,new C.bOm(d),x),x)],y.p),x)},
$S:19}
C.bOl.prototype={
$0(){return A.ao(this.a,!1).ap(!1)},
$S:0}
C.bOm.prototype={
$0(){return A.ao(this.a,!1).ap(!0)},
$S:0}
C.bOo.prototype={
$0(){return this.a.r=null},
$S:0}
C.bOu.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kM(0,B.k8)},
$S:0}
C.bOF.prototype={
$2(d,e){if(!d)this.a.akr()},
$S:267}
C.bOs.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a5(16),t=A.a5(16)
return A.a1(A.bq(x,!0,x,A.hV(!1,B.aR,!0,x,A.fo(!1,t,!0,A.aB(A.bY(w?D.aE5:A.i(d,x,x,x,x,B.p2,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bOt(this.a,d),x,x,x,x,x,x,x),B.r,B.t,0,x,x,new A.eX(u,D.K9),x,x,B.d5),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a6,x),1)},
$S:188}
C.bOt.prototype={
$0(){return this.a.bdn(this.b)},
$S:0}
C.bOy.prototype={
$2(d,e){var x=null
return A.y(x,A.K(A.a([A.a1(A.i(d,x,x,x,x,B.bW,x,x),1),e],y.p),B.u,B.h,B.k,0,x),B.r,x,x,D.Kl,x,x,x,B.cq,x,x,x)},
$S:1380}
C.bOx.prototype={
$0(){var x=this.a.c
x.toString
return A.ao(x,!1).jg()},
$S:0}
C.clg.prototype={
$0(){return this.a.d=null},
$S:0}
C.clh.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cle.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aEu(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aEu(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.alm(A.S(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a6(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.aj7)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b0n(A.p(t)))
v=A.cNM(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:148}
C.clf.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.oI
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.alm(A.S(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.V(r.o(q.h(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1381}
C.cli.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.clj.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cxp.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cxq.prototype={
$0(){return A.i2(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dL5","dD7",4)
var u
w(u=C.acg.prototype,"gaks","Rh",0)
v(u,"gb9j","a4G",3)
w(u,"gaYZ","D4",0)
w(u,"gb8c","aoc",1)
w(u,"gaYY","akr",1)
w(C.afY.prototype,"gaZ_","Iv",0)})();(function inheritance(){var x=a.inheritMany
x(A.M,[C.avW,C.a6f,C.ayM,C.G5])
x(A.bx,[C.cKN,C.bOD,C.bOE,C.bOB,C.bOn,C.bOs,C.cle])
x(A.G,[C.ajE,C.Ha,C.wm,C.wb,C.aPs])
x(A.I,[C.G6,C.Di,C.Fo])
x(A.a2,[C.aOL,C.acg,C.afY])
x(A.bS,[C.cvF,C.cvG,C.cvM,C.cvL,C.cvK,C.cvJ,C.cvH,C.cvI,C.bMr,C.bOw,C.bOp,C.bOq,C.bOr,C.bOC,C.bOv,C.bOz,C.bOA,C.bOl,C.bOm,C.bOo,C.bOu,C.bOt,C.bOx,C.clg,C.clh,C.clf,C.cli,C.clj,C.cxp,C.cxq])
x(A.cI,[C.cvN,C.bOF,C.bOy])})()
A.bF(b.typeUniverse,JSON.parse('{"ajE":{"G":[],"e":[],"f":[]},"Ha":{"G":[],"e":[],"f":[]},"G6":{"I":[],"e":[],"f":[]},"aOL":{"a2":["G6"]},"wm":{"G":[],"e":[],"f":[]},"wb":{"G":[],"e":[],"f":[]},"Di":{"I":[],"e":[],"f":[]},"acg":{"a2":["Di"]},"Fo":{"I":[],"e":[],"f":[]},"afY":{"a2":["Fo"]},"aPs":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cG"),E:x("r<ayM>"),s:x("r<c>"),p:x("r<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dP"),K:x("M"),y:x("a6f"),m:x("ot"),k:x("+(c,bo)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,avW?)"),A:x("G5"),N:x("c"),v:x("aU<G5>"),q:x("df"),x:x("C"),z:x("@"),g:x("t<@>?"),X:x("M?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.K9=new A.ba(B.bf,0.5,B.af,-1)
D.aff=new A.dA(D.K9,B.ah,B.ah,B.ah)
D.Kl=new A.R(null,null,D.aff,null,null,null,B.z)
D.aj7=new A.Do("invalid_state")
D.as_=new A.Z(14,18,14,18)
D.aC2=new A.b3(57483,"HeroiconsSolid",null,!1)
D.aE5=new A.b2(D.aC2,22,B.y,null,null,null)
D.aFh=new A.dS(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aQ,null,null,B.aQ,B.aQ,!0,null,null,null,null)
D.bXE=new A.kT(40,40,20,B.t,0,null)
D.bXx=new A.kT(null,32,12,B.t,1,null)
D.azE=new A.bG(1,B.ao,D.bXx,null)
D.bwc=x([D.bXE,B.ag,D.azE],y.p)
D.bTM=new A.mm(B.bG,B.h,B.k,B.u,null,B.c6,null,0,D.bwc,null)
D.bXy=new A.kT(null,120,22,B.t,1,null)
D.bXD=new A.kT(null,56,22,B.t,2,null)
D.bXG=new A.kT(null,52,26,B.t,2,null)
D.aIj=x([D.bTM,B.bS,D.bXy,B.V,D.bXD,B.a_,D.bXG],y.p)
D.bx0=x(["1","2","3"],y.s)
D.bvK=x(["4","5","6"],y.s)
D.btz=x(["7","8","9"],y.s)
D.b6z=x(["00","0","del"],y.s)
D.bBE=x([D.bx0,D.bvK,D.btz,D.b6z],A.B("r<t<c>>"))
D.a1V=new C.a6f("error",null,"",0,null)
D.bQz=new A.V("Cancelado",!1)
D.bQH=new A.V("Expirou",!1)
D.bRT=new A.V("\xc0 espera\u2026",!1)
D.bSj=new A.bV(I.kJ,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bSJ=new A.bV(B.fG,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bSY=new A.bV(B.m0,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bT0=new A.bV(B.E6,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.byJ=x([],y.E)
D.H1=new C.G5("error",null,null,null,D.byJ,"entry",null)
D.auj=new A.pi(B.h3,150,3,null,null)
D.aiM=new A.eO(B.H,null,null,D.auj,null)
D.bXi=new A.bR(null,214,D.aiM,null)
D.bY_=new A.vR(!1,3,!1,null)
D.c12=new A.O(!0,B.y,null,null,null,null,44,B.F,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c59=new A.O(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c8a=new A.F("Leste o QR agora",null,B.L,null,null,null,null,null,null,null)
D.c8n=new A.F("O qu\xea",null,B.L,null,null,null,null,null,null,null)
D.c8B=new A.F("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.c8H=new A.F("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.ka,null,null,null,null,null,null,null)
D.c9E=new A.F("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.c9I=new A.F("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.cas=new A.F("Ver perfil",null,B.rX,null,null,null,null,null,null,null)
D.caV=new A.F("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cbp=new A.F("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cbJ=new A.F("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cbK=new A.F("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cc6=new A.F("Cobrar",null,B.la,null,null,null,null,null,null,null)
D.cgH=new A.F("Quem \xe9",null,B.hu,null,null,null,null,null,null,null)
D.coU=new C.wm("Verificado",!0,null)
D.acP=new C.wm("Por registar",!1,null)
D.coV=new C.wm("Sem bilhete pago",!1,null)
D.coW=new C.wm("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dW5","cUP",()=>{var w=A.a5(16)
return A.dp6(A.aV(B.bf,0.5),w,null,B.t,null,null,B.z)})})()};
(a=>{a["vQzuvpUrLSTUqqZRMnMqnFM7q2M="]=a.current})($__dart_deferred_initializers__);