((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cIp(d,e){return C.dKp(d,e)},
dKp(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cIp=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aE("create_pay_request",A.S(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cIp)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.h(s,"result"),"ok")){r=A.p(J.h(s,"id"))
q=A.p(J.h(s,"code"))
p=A.cM(A.p(J.h(s,"expires_at")))
p=p==null?null:p.cW()
if(p==null)p=new A.aa(Date.now(),0,!1).dK(6e8)
v=new A.Z_(null,new C.avS(r,q,p))
x=1
break}r=r.b(s)?A.p(J.h(s,"result")):"error"
v=new A.Z_(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.Z_("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cIp,w)},
cHB(d){return C.dJJ(d)},
dJJ(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cHB=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.P().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aE("cancel_pay_request",A.S(["p_id",d],y.N,s),s),$async$cHB)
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
return A.m($async$cHB,w)},
dMk(d,e){var x=$.P().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.LU(0,"pay-request-"+d,B.yv).NN(new C.cKy(e),B.GI,new G.Fz(H.yh,"id",d),"public","pay_requests").PC(0)},
cNw(d){return C.dNy(d)},
dNy(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cNw=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aE("pay_request_info",A.S(["p_code",d],y.N,q),q),$async$cNw)
case 7:s=f
if(!y.f.b(s)){v=D.a1S
x=1
break}r=A.p(J.h(s,"result"))
q=A.w(J.h(s,"id"))
p=J.h(s,"merchant")
p=A.p(p==null?"":p)
o=A.aB(J.h(s,"amount_cents"))
o=o==null?null:B.k.F(o)
if(o==null)o=0
n=A.w(J.h(s,"description"))
v=new C.a6g(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a1S
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cNw,w)},
alj(d){return C.dKN(d)},
dKN(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$alj=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.P().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f3("event-pay",d),$async$alj)
case 7:s=f
r=s.a
o=y.N
n=y.z
o=y.f.b(r)?J.fY(r,o,n):A.S(["error","unknown_error"],o,n)
v=o
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.a9(l)
if(o instanceof A.pr){q=o
p=q.b
o=y.N
n=y.z
o=y.f.b(p)?J.fY(p,o,n):A.S(["error","unknown_error"],o,n)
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
return A.m($async$alj,w)},
avS:function avS(d,e,f){this.a=d
this.b=e
this.c=f},
cKy:function cKy(d){this.a=d},
a6g:function a6g(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cS8(d){return C.dOe(d)},
dOe(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cS8=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aE("scan_qr",A.S(["p_token",b0],y.N,o),o),$async$cS8)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.H2
x=1
break}o=A.p(J.h(s,"result"))
n=A.w(J.h(s,"scan_id"))
m=A.w(J.h(s,"name"))
l=A.w(J.h(s,"avatar_url"))
r=A.a([],y.E)
k=y.g
j=k.a(J.h(s,"items"))
j=J.al(j==null?B.ah:j)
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
a3=A.aB(h.h(i,"people"))
a3=a3==null?null:B.k.F(a3)
a4=J.o(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.w(J.h(g,"status")):null
if(a5){a5=A.aB(J.h(g,"quantity"))
a5=a5==null?null:B.k.F(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cM(A.p(a7==null?"":a7))
a7=a7==null?null:a7.cW()
J.o(h.h(i,"can_charge"),!0)
J.bf(r,new C.ayG(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.w(J.h(s,"mode"))
if(p==null){p=k.a(J.h(s,"items"))
p=p==null?null:J.dM(p)
p=p===!0?"entry":"profile"}k=A.w(J.h(s,"profile_id"))
v=new C.G3(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cQ){v=D.H2
x=1
break}else{v=D.H2
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cS8,w)},
aVW(d,e){return C.dOd(d,e)},
dOd(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aVW=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.P().b
p===$&&A.b()
x=10
return A.d(p.aE("scan_booking_arrival",A.S(["p_scan",d,"p_booking",e.c],r,q),q),$async$aVW)
case 10:o=g
x=8
break
case 9:p=$.P().b
p===$&&A.b()
x=11
return A.d(p.aE("scan_check_in",A.S(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aVW)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.YY(null,"error")
x=1
break}r=A.p(J.h(s,"result"))
q=J.h(s,"arrived_at")
if(q==null)q=J.h(s,"checked_in_at")
q=A.cM(A.p(q==null?"":q))
q=q==null?null:q.cW()
v=new A.YY(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.YY(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aVW,w)},
ayG:function ayG(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
G3:function G3(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d__(d){return B.f.aP(B.j.k(A.hJ(d)),2,"0")+":"+B.f.aP(B.j.k(A.hv(d)),2,"0")},
d8X(d){return new C.G4(d,null)},
dp5(){return new C.Dj(null)},
dvI(d){return new C.Fl(d,null)},
dCP(d){var x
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
default:x=A.aVG(d)
break}return x},
dCR(d){var x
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
dCQ(d){var x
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
ajB:function ajB(d,e){this.c=d
this.a=e},
H9:function H9(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
G4:function G4(d,e){this.c=d
this.a=e},
aOD:function aOD(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cvl:function cvl(d,e){this.a=d
this.b=e},
cvm:function cvm(d,e,f){this.a=d
this.b=e
this.c=f},
cvt:function cvt(d){this.a=d},
cvs:function cvs(d){this.a=d},
cvr:function cvr(d){this.a=d},
cvq:function cvq(d){this.a=d},
cvp:function cvp(d,e){this.a=d
this.b=e},
cvn:function cvn(d,e,f){this.a=d
this.b=e
this.c=f},
cvo:function cvo(d){this.a=d},
wl:function wl(d,e,f){this.c=d
this.d=e
this.a=f},
wa:function wa(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bMo:function bMo(){},
Dj:function Dj(d){this.a=d},
acg:function acg(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bOt:function bOt(d,e){this.a=d
this.b=e},
bOm:function bOm(d){this.a=d},
bOn:function bOn(d){this.a=d},
bOo:function bOo(d,e){this.a=d
this.b=e},
bOA:function bOA(d,e){this.a=d
this.b=e},
bOz:function bOz(){},
bOB:function bOB(d,e){this.a=d
this.b=e},
bOs:function bOs(d,e){this.a=d
this.b=e},
bOy:function bOy(d){this.a=d},
bOw:function bOw(d){this.a=d},
bOx:function bOx(d,e){this.a=d
this.b=e},
bOk:function bOk(){},
bOi:function bOi(d){this.a=d},
bOj:function bOj(d){this.a=d},
bOl:function bOl(d){this.a=d},
bOr:function bOr(d){this.a=d},
bOC:function bOC(d){this.a=d},
bOp:function bOp(d){this.a=d},
bOq:function bOq(d,e){this.a=d
this.b=e},
bOv:function bOv(){},
bOu:function bOu(d){this.a=d},
Fl:function Fl(d,e){this.c=d
this.a=e},
afW:function afW(){this.c=this.a=this.d=null},
ckX:function ckX(d){this.a=d},
ckY:function ckY(d,e){this.a=d
this.b=e},
ckV:function ckV(d){this.a=d},
ckW:function ckW(d){this.a=d},
ckZ:function ckZ(d){this.a=d},
cl_:function cl_(d){this.a=d},
aPk:function aPk(d,e,f){this.c=d
this.d=e
this.a=f},
cx5:function cx5(d){this.a=d},
cx6:function cx6(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[85]
G=c[123]
H=c[229]
C=a.updateHolder(c[14],C)
D=c[275]
I=c[221]
K=c[276]
L=c[56]
F=c[277]
C.avS.prototype={}
C.a6g.prototype={}
C.ayG.prototype={}
C.G3.prototype={
gan(d){return this.c}}
C.ajB.prototype={
t(d){var x=null
return A.y(x,this.c,B.r,x,x,$.cUA(),x,x,x,B.d1,x,x,x)}}
C.H9.prototype={
t(d){var x=null,w=A.a([A.a1(A.i(this.c,x,x,x,x,B.bW,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.i(v,x,x,x,x,B.by,x,x))
v=this.e
if(v!=null)w.push(v)
return A.y(x,A.K(w,B.u,B.h,B.l,0,x),B.r,x,x,D.Kn,x,x,x,B.eC,x,x,x)}}
C.G4.prototype={
P(){return new C.aOD(A.E(y.N,y.R))}}
C.aOD.prototype={
KG(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$KG=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cS8(u.a.c),$async$KG)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ae(t).Gf("/u/"+A.p(s),null,y.X)
v=new A.aU($.aW,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$KG,w)},
a3X(d,e){var x=e.c
return x==null?"e"+e.b:x},
Ri(d,e){return this.aUD(d,e)},
aUD(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Ri=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cvl(u,e))
t=d.b
t.toString
x=3
return A.d(C.aVW(t,e),$async$Ri)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cvm(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$Ri,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.KG()
return A.cO(null,B.bw,A.bE(!0,A.b8f(new C.cvt(x),w,y.A),null,B.Z,!0),!0,null)},
bdm(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bSp
break
case"own_code":x=D.bSE
break
case"not_found":x=D.bS_
break
default:x=D.bSH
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
q=A.a([B.l1,A.b_(r,o?B.Y:B.fZ,p,p,96),B.a0,A.i(v,p,p,p,p,B.hr,B.a4,p),B.M,A.i(u,p,p,p,p,D.c4R,B.a4,p)],x)
if(o)B.e.n(q,A.a([B.di,new A.an(A.bC(B.t6,new C.cvr(this),p),p)],x))
return q},
bcy(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.K(A.a([new A.cj(r,44,d.d,!1,!0,s),B.ai,A.a1(A.x(A.a([A.i(r,s,s,s,s,B.jq,s,s),D.c7Q],x),B.G,B.h,B.l),1),B.ab,D.coA],x),B.u,B.h,B.l,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.U,new A.dp(B.bk,s,s,A.aG(new A.an(A.hs(D.ca6,new C.cvp(this,d),A.hh(s,s,B.t,s,s,s,s,s,s,B.y,s,s,B.cc,s,B.ad,B.bi,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ajB(A.x(w,B.E,B.h,B.l),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bS,D.c8m],x))
else for(t=0;t<v.length;v.length===u||(0,A.H)(v),++t)B.e.n(w,this.b65(0,d,v[t]))
return w},
b65(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a3X(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
r=A.a([A.i(f.d,n,n,n,n,B.jq,n,n)],x)
q=f.e
if(q!=null)r.push(new A.Q(B.nw,A.i(B.cn[A.eb(q)-1]+" "+A.aw(q)+" "+B.b8[A.ao(q)-1],n,n,n,n,B.L,n,n),n))
r.push(B.ac)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.H9("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.H9("Pessoas",A.p(p),n,n))
q.push(new C.H9("Chegada",n,v?new C.wl("Registada \xe0s "+C.d__(w),!0,n):D.acJ,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wl(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.coB
p=v?new C.wl("Registada \xe0s "+C.d__(w),!0,n):D.acJ
B.e.n(r,A.a([new C.H9("Bilhete",n,q,n),new C.H9("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.Q(B.iT,A.i(t,n,n,n,n,B.kd,n,n),n))
i=A.a([B.bS,i,B.aw,new C.ajB(A.x(r,B.E,B.h,B.l),n)],x)
if(s||k)i.push(B.U)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cvn(o,e,f):n
if(r===m)r=B.yV
else r=A.i(k?"Registar chegada":"Registar entrada",n,n,n,n,B.la,n,n)
t.push(A.a1(A.aG(new A.an(A.bC(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.ae)
x.push(A.a1(A.aG(new A.an(A.hs(D.cbM,new C.cvo(o),A.hh(n,n,B.t,n,n,n,n,n,n,B.y,n,n,n,n,B.ad,B.bi,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.K(t,B.u,B.h,B.l,0,n))
return i}}
C.wl.prototype={
t(d){var x=null,w=this.d,v=w?B.ds:B.ex,u=A.a5(999)
return A.y(x,A.i(this.c,x,x,x,x,A.aM(x,x,w?B.du:B.cC,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.r,x,x,new A.R(v,x,x,u,x,x,B.z),x,x,x,B.dN,x,x,x)}}
C.wa.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.l0:A.i(x.c,w,w,w,w,B.eK,w,w)
if(x.e)v=new A.an(A.hs(u,x.d,A.hh(w,w,B.t,w,w,w,w,w,w,B.y,w,w,w,w,B.ad,B.bi,w,w,w,w)),w)
else{v=v?new C.bMo():x.d
v=new A.an(A.bC(u,v,A.cb(B.a3,B.y.cd(0.35),B.t,B.t,w,w,B.ad,w,w,w)),w)}return A.aG(v,52,1/0)}}
C.Dj.prototype={
P(){return new C.acg(new A.aL(B.as,$.ac()))}}
C.acg.prototype={
m(){this.UG()
var x=this.e
x.a0$=$.ac()
x.X$=0
this.a9()},
UG(){var x,w=this,v=w.y
if(v!=null){x=$.P().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.y_(v)}w.y=null
v=w.z
if(v!=null)v.aJ(0)
v=w.Q
if(v!=null)v.aJ(0)},
bdh(d){this.p(new C.bOt(this,d))},
Rj(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$Rj=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bOm(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cIp(s,t.length===0?null:t),$async$Rj)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bOn(u))
q=r.b
if(q==null){s=r.a
v=u.biA(s==null?"error":s)
x=1
break}u.p(new C.bOo(u,q))
u.bm5(q)
case 1:return A.l(v,w)}})
return A.m($async$Rj,w)},
bm5(d){var x=this
x.UG()
x.y=C.dMk(d.a,x.gb9e())
x.z=A.rk(B.hz,new C.bOA(x,d))
x.Q=A.rk(B.uN,new C.bOB(x,d))},
a4E(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bOs(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aJ(0)
x=w.Q
if(x!=null)x.aJ(0)}},
biA(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hd(!0,new C.bOy(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.O(y.q).f.a4(A.c6(w,w,w,w,w,B.x,w,A.i(x,w,w,w,w,w,w,w),w,B.S,w,w,w,w,w,w,w,w,w,w))},
D3(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$D3=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.hd(!0,new C.bOk(),t,y.x),$async$D3)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cHB(s.a),$async$D3)
case 6:if(u.c==null){x=1
break}case 4:u.UG()
u.p(new C.bOl(u))
case 1:return A.l(v,w)}})
return A.m($async$D3,w)},
aoa(){this.UG()
this.p(new C.bOr(this))},
akq(){var x,w=this
if(w.r!=null)if(w.w==="open")w.D3()
else w.aoa()
else{x=w.c
x.toString
A.ap(x,!1).jg()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.kz(B.lR,!1,x.gaYX(),"Voltar"),s=A.i(u?"Cobrar":"QR para pagar",w,w,w,w,B.hr,w,w)
return A.cXK(u,A.cO(w,B.bw,A.bE(!0,new A.Q(K.Np,A.x(A.a([new A.dp(B.bk,w,w,t,w),B.U,s,B.bS,A.a1(u?x.b6e():x.bdK(v),1)],y.p),B.E,B.h,B.l),w),w,B.Z,!0),!0,w),new C.bOC(x),y.K)},
b6e(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bOp(o),j=$.cUA(),i=y.p
j=A.y(n,A.x(A.a([A.i(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.L,B.a4,n),B.ac,A.bo(n,n,n,A.i(E.cIK(m),n,n,n,n,D.c0J,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a6,n)],i),B.u,B.h,B.l),B.r,n,n,j,n,n,n,D.arI,n,n,n)
m=A.a5(999)
x=A.aV(B.bg,0.5)
m=A.a([j,B.ac,A.y(n,A.K(A.a([D.c82,B.ae,A.a1(A.cz(n,B.aa,!1,n,!0,B.x,n,A.cE(),o.e,n,n,n,n,n,2,D.aF1,B.a1,!0,n,!0,n,!1,n,B.aD,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ao,n,n,n,n,n,n,n,n,n,n,n,B.mD,!0,B.aA,n,B.ho,n,n,n,n),1)],i),B.u,B.h,B.l,0,n),B.r,n,n,new A.R(B.t,n,x,m,n,n,B.z),n,44,n,B.cc,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bBo[w]
x=B.e.gJ(v)==="1"?16:10
u=A.a([],i)
for(t=A.du(v,0,j),s=J.al(t.a),r=t.b,t=new A.bq(s,r,A.u(t).i("bq<1>"));t.q();){q=t.c
q=q>=0?new A.W(r+q,s.gD(s)):A.ah(A.bK())
p=A.a([],i)
if(q.a>0)p.push(B.ae)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bR(n,x,n,n),A.K(u,B.u,B.h,B.l,0,n)],i))}m=A.a1(A.d5(m,n,B.Z,n,!1,!1),1)
j=o.f
return A.x(A.a([m,B.U,new C.wa("Mostrar o QR para pagar",l?o.gakr():n,!1,j,n)],i),B.E,B.h,B.l)},
bdK(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.cc(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.j.aL(h,1e6)
w=""+B.j.aL(x,60)+":"+B.f.aP(B.j.k(B.j.aD(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.W("Pago \xe0s "+C.d__(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bQq
break
case"cancelled":h=D.bQi
break
default:h=D.bRz
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bOv()
q=j.c
q.toString
q=A.n9(q,!1).a_(0,$.bc(),y.D).b
p=q==null?i:q.x
q=$.cUA()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.i(B.f.B(p),i,i,i,i,B.jq,B.a4,i))
n.push(new A.Q(B.nw,A.i(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.L,B.a4,i),i))
n.push(B.U)
if(g)n.push(D.bX_)
else{m=A.a5(16)
l=A.aV(B.bg,0.5)
k=f?1:0.15
n.push(A.y(i,A.fy(A.bqg(B.t,A.kE("/pagar/"+d.b),B.GK,B.GL,B.Z,"QR para pagar "+E.cIK(j.d),186),k),B.r,i,i,new A.R(B.t,i,l,m,i,i,B.z),i,i,i,B.d1,i,i,i))}n.push(B.U)
n.push(A.i(E.cIK(j.d),i,i,i,i,B.hr,i,i))
n.push(B.aO)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.i(m,i,i,i,i,B.L,B.a4,i))
if(f)B.e.n(n,A.a([B.ac,D.coC],o))
q=A.y(i,A.x(n,B.u,B.h,B.l),B.r,i,i,q,i,i,i,B.d1,i,i,i)
n=A.bo(i,i,i,h.$2("Estado",new C.wl(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a6,i)
h=A.a([A.a1(A.d5(A.a([q,B.aE,n,h.$2("Expira em",A.i(f?w:"\u2014",i,i,i,i,B.by,i,i))],o),i,B.Z,i,!1,!1),1),B.U],o)
if(f)h.push(new C.wa("Cancelar cobran\xe7a",j.gaYY(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wa("Nova cobran\xe7a",j.gb87(),!1,!1,i),B.ac,new C.wa("Fechar",new C.bOu(j),!0,!1,i)],o))
else h.push(new C.wa("Mostrar outro QR",j.gakr(),!1,j.f,i))
return A.x(h,B.E,B.h,B.l)}}
C.Fl.prototype={
P(){return new C.afW()}}
C.afW.prototype={
ag(){this.av()
this.Iv()},
Iv(){var x=0,w=A.n(y.H),v=this,u
var $async$Iv=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.ckX(v))
x=2
return A.d(C.cNw(v.a.c),$async$Iv)
case 2:u=e
if(v.c!=null)v.p(new C.ckY(v,u))
return A.l(null,w)}})
return A.m($async$Iv,w)},
aSc(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.ou("",d.c,"pay_request",d.d/100,x,x,new C.ckV(this),!1,new C.ckW(d),B.VE,x,w,C.dKQ(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.UC(this.aSc(t),u)
x=s?"Pagar":C.dCR(t.a)
if(s)s=D.aI3
else{s=t.a
w=y.p
v=A.a([A.bY(A.Jx(s==="paid"?B.fA:B.qb,3,u,120),u,u),B.U,A.i(C.dCQ(s),u,u,u,u,B.jo,B.a4,u),B.bp],w)
if(s==="error")B.e.n(v,A.a([new C.wa("Tentar outra vez",this.gaYZ(),!1,!1,u),B.ac,new C.wa("Fechar",new C.ckZ(d),!0,!1,u)],w))
else v.push(new C.wa("OK",new C.cl_(d),!1,!1,u))
s=v}return new C.aPk(x,s,u)}}
C.aPk.prototype={
t(d){var x=null,w=A.aS(d,x,y.w).w,v=A.a1(A.d2(B.bD,x,B.a1,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cx5(d),x,x,x,x,x,x,!1,B.b1),1),u=y.p,t=A.a([A.bY(A.y(x,x,B.r,x,x,new A.R(F.LB,x,x,A.a5(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aE,A.K(A.a([A.a1(A.i(this.c,x,x,x,x,B.ba,x,x),1),A.kz(B.hc,!1,new C.cx6(d),"Fechar")],u),B.u,B.h,B.l,0,x),B.a0],u)
B.e.n(t,this.d)
return A.hU(!1,B.aR,!0,x,A.x(A.a([v,A.y(x,A.x(t,B.E,B.h,B.J),B.r,x,x,F.Kr,x,x,x,new A.a_(20,10,20,20+w.r.d),x,x,1/0)],u),B.u,B.k_,B.l),B.r,x,0,x,x,x,x,x,B.fN)}}
var z=a.updateTypes(["D<~>()","~()","G(N,m_<G3>)","~(c)","c(c)"])
C.cKy.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:127}
C.cvl.prototype={
$0(){var x=this.a
return x.f=x.a3X(0,this.b)},
$S:0}
C.cvm.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a3X(0,this.b),this.c)},
$S:0}
C.cvt.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.bXI
x=y.p
w=A.a([A.K(A.a([A.kz(B.lR,!1,new C.cvs(d),"Voltar")],x),B.u,B.h,B.l,0,null)],x)
v=u.a==="ok"
if(v)B.e.n(w,A.a([B.U,D.cgm,B.bS],x))
else w.push(B.a0)
x=this.a
if(!v)B.e.n(w,x.bdm(u))
else B.e.n(w,x.bcy(u))
return A.d5(w,null,B.Nr,null,!1,!1)},
$S:z+2}
C.cvs.prototype={
$0(){return A.ap(this.a,!1).jg()},
$S:0}
C.cvr.prototype={
$0(){var x=this.a
return x.p(new C.cvq(x))},
$S:0}
C.cvq.prototype={
$0(){var x=this.a
return x.d=x.KG()},
$S:0}
C.cvp.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ad("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cvn.prototype={
$0(){return this.a.Ri(this.b,this.c)},
$S:0}
C.cvo.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ad("/cobrar",null,y.X)},
$S:0}
C.bMo.prototype={
$0(){},
$S:0}
C.bOt.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.j.aL(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dh(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bOm.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bOn.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bOo.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bOA.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.h2(new A.aa(Date.now(),0,!1)))x.a4E("expired")
else x.p(new C.bOz())},
$S:57}
C.bOz.prototype={
$0(){},
$S:0}
C.bOB.prototype={
$1(d){return this.aEa(d)},
aEa(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.alj(A.S(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.h(t,"state"),"paid"))s.a4E("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:498}
C.bOs.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bOy.prototype={
$1(d){var x=null
return new A.f1(D.c8g,D.cbp,A.a([new A.an(A.cT(B.mG,x,x,new C.bOw(d),x,x),x),new A.an(A.bC(D.c9m,new C.bOx(this.a,d),x),x)],y.p),x)},
$S:19}
C.bOw.prototype={
$0(){return A.ap(this.a,!1).bz()},
$S:0}
C.bOx.prototype={
$0(){A.ap(this.b,!1).bz()
var x=this.a.c
x.toString
A.ae(x).ad("/partner-payments/setup",null,y.X)},
$S:0}
C.bOk.prototype={
$1(d){var x=null
return new A.f1(D.cb4,D.caA,A.a([new A.an(A.cT(D.cbo,x,x,new C.bOi(d),x,x),x),new A.an(A.bC(D.c9i,new C.bOj(d),x),x)],y.p),x)},
$S:19}
C.bOi.prototype={
$0(){return A.ap(this.a,!1).ap(!1)},
$S:0}
C.bOj.prototype={
$0(){return A.ap(this.a,!1).ap(!0)},
$S:0}
C.bOl.prototype={
$0(){return this.a.r=null},
$S:0}
C.bOr.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kN(0,B.k9)},
$S:0}
C.bOC.prototype={
$2(d,e){if(!d)this.a.akq()},
$S:266}
C.bOp.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a5(16),t=A.a5(16)
return A.a1(A.bo(x,!0,x,A.hU(!1,B.aR,!0,x,A.fp(!1,t,!0,A.aG(A.bY(w?D.aDQ:A.i(d,x,x,x,x,B.p4,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bOq(this.a,d),x,x,x,x,x,x,x),B.r,B.t,0,x,x,new A.eX(u,D.Kb),x,x,B.d5),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a6,x),1)},
$S:186}
C.bOq.prototype={
$0(){return this.a.bdh(this.b)},
$S:0}
C.bOv.prototype={
$2(d,e){var x=null
return A.y(x,A.K(A.a([A.a1(A.i(d,x,x,x,x,B.bW,x,x),1),e],y.p),B.u,B.h,B.l,0,x),B.r,x,x,D.Kn,x,x,x,B.cv,x,x,x)},
$S:1385}
C.bOu.prototype={
$0(){var x=this.a.c
x.toString
return A.ap(x,!1).jg()},
$S:0}
C.ckX.prototype={
$0(){return this.a.d=null},
$S:0}
C.ckY.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.ckV.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aEr(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aEr(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.alj(A.S(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a6(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.aiS)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b0f(A.p(t)))
v=A.cNx(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:137}
C.ckW.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.oK
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.alj(A.S(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.W(r.o(q.h(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1386}
C.ckZ.prototype={
$0(){return A.i1(this.a,!0)},
$S:0}
C.cl_.prototype={
$0(){return A.i1(this.a,!0)},
$S:0}
C.cx5.prototype={
$0(){return A.i1(this.a,!0)},
$S:0}
C.cx6.prototype={
$0(){return A.i1(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dKQ","dCP",4)
var u
w(u=C.acg.prototype,"gakr","Rj",0)
v(u,"gb9e","a4E",3)
w(u,"gaYY","D3",0)
w(u,"gb87","aoa",1)
w(u,"gaYX","akq",1)
w(C.afW.prototype,"gaYZ","Iv",0)})();(function inheritance(){var x=a.inheritMany
x(A.M,[C.avS,C.a6g,C.ayG,C.G3])
x(A.bx,[C.cKy,C.bOA,C.bOB,C.bOy,C.bOk,C.bOp,C.ckV])
x(A.G,[C.ajB,C.H9,C.wl,C.wa,C.aPk])
x(A.I,[C.G4,C.Dj,C.Fl])
x(A.a2,[C.aOD,C.acg,C.afW])
x(A.bS,[C.cvl,C.cvm,C.cvs,C.cvr,C.cvq,C.cvp,C.cvn,C.cvo,C.bMo,C.bOt,C.bOm,C.bOn,C.bOo,C.bOz,C.bOs,C.bOw,C.bOx,C.bOi,C.bOj,C.bOl,C.bOr,C.bOq,C.bOu,C.ckX,C.ckY,C.ckW,C.ckZ,C.cl_,C.cx5,C.cx6])
x(A.cJ,[C.cvt,C.bOC,C.bOv])})()
A.bF(b.typeUniverse,JSON.parse('{"ajB":{"G":[],"e":[],"f":[]},"H9":{"G":[],"e":[],"f":[]},"G4":{"I":[],"e":[],"f":[]},"aOD":{"a2":["G4"]},"wl":{"G":[],"e":[],"f":[]},"wa":{"G":[],"e":[],"f":[]},"Dj":{"I":[],"e":[],"f":[]},"acg":{"a2":["Dj"]},"Fl":{"I":[],"e":[],"f":[]},"afW":{"a2":["Fl"]},"aPk":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cH"),E:x("r<ayG>"),s:x("r<c>"),p:x("r<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dS"),K:x("M"),y:x("a6g"),m:x("ov"),k:x("+(c,bn)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,avS?)"),A:x("G3"),N:x("c"),v:x("aU<G3>"),q:x("df"),x:x("C"),z:x("@"),g:x("t<@>?"),X:x("M?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Kb=new A.ba(B.bg,0.5,B.af,-1)
D.aeZ=new A.dA(D.Kb,B.ag,B.ag,B.ag)
D.Kn=new A.R(null,null,D.aeZ,null,null,null,B.z)
D.aiS=new A.Dp("invalid_state")
D.arI=new A.a_(14,18,14,18)
D.aBM=new A.b3(57483,"HeroiconsSolid",null,!1)
D.aDQ=new A.b2(D.aBM,22,B.y,null,null,null)
D.aF1=new A.dR(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aP,null,null,B.aP,B.aP,!0,null,null,null,null)
D.bXm=new A.kT(40,40,20,B.t,0,null)
D.bXf=new A.kT(null,32,12,B.t,1,null)
D.azn=new A.bH(1,B.ap,D.bXf,null)
D.bvX=x([D.bXm,B.ai,D.azn],y.p)
D.bTs=new A.ml(B.bG,B.h,B.l,B.u,null,B.c6,null,0,D.bvX,null)
D.bXg=new A.kT(null,120,22,B.t,1,null)
D.bXl=new A.kT(null,56,22,B.t,2,null)
D.bXo=new A.kT(null,52,26,B.t,2,null)
D.aI3=x([D.bTs,B.bS,D.bXg,B.U,D.bXl,B.a0,D.bXo],y.p)
D.bwL=x(["1","2","3"],y.s)
D.bvu=x(["4","5","6"],y.s)
D.btk=x(["7","8","9"],y.s)
D.b6j=x(["00","0","del"],y.s)
D.bBo=x([D.bwL,D.bvu,D.btk,D.b6j],A.B("r<t<c>>"))
D.a1S=new C.a6g("error",null,"",0,null)
D.bQi=new A.W("Cancelado",!1)
D.bQq=new A.W("Expirou",!1)
D.bRz=new A.W("\xc0 espera\u2026",!1)
D.bS_=new A.bV(I.kK,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bSp=new A.bV(B.fF,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bSE=new A.bV(B.lY,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bSH=new A.bV(B.E4,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.byt=x([],y.E)
D.H2=new C.G3("error",null,null,null,D.byt,"entry",null)
D.au2=new A.oi(B.fA,150,3,null,null)
D.aiv=new A.eR(B.H,null,null,D.au2,null)
D.bX_=new A.bR(null,214,D.aiv,null)
D.bXI=new A.vP(!1,3,!1,null)
D.c0J=new A.O(!0,B.y,null,null,null,null,44,B.F,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c4R=new A.O(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c7Q=new A.F("Leste o QR agora",null,B.L,null,null,null,null,null,null,null)
D.c82=new A.F("O qu\xea",null,B.L,null,null,null,null,null,null,null)
D.c8g=new A.F("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.c8m=new A.F("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.kb,null,null,null,null,null,null,null)
D.c9i=new A.F("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.c9m=new A.F("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.ca6=new A.F("Ver perfil",null,B.rY,null,null,null,null,null,null,null)
D.caA=new A.F("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cb4=new A.F("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cbo=new A.F("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cbp=new A.F("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cbM=new A.F("Cobrar",null,B.la,null,null,null,null,null,null,null)
D.cgm=new A.F("Quem \xe9",null,B.hr,null,null,null,null,null,null,null)
D.coA=new C.wl("Verificado",!0,null)
D.acJ=new C.wl("Por registar",!1,null)
D.coB=new C.wl("Sem bilhete pago",!1,null)
D.coC=new C.wl("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dVQ","cUA",()=>{var w=A.a5(16)
return A.doQ(A.aV(B.bg,0.5),w,null,B.t,null,null,B.z)})})()};
(a=>{a["q281XI7dqJ+bcnVvsE7bkFbwPAI="]=a.current})($__dart_deferred_initializers__);