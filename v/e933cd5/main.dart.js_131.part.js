((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cJL(d,e){return C.dLU(d,e)},
dLU(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cJL=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.O().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aE("create_pay_request",A.S(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cJL)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.cR(A.p(J.i(s,"expires_at")))
p=p==null?null:p.d6()
if(p==null)p=new A.aa(Date.now(),0,!1).dB(6e8)
v=new A.Zl(null,new C.awj(r,q,p))
x=1
break}r=r.b(s)?A.p(J.i(s,"result")):"error"
v=new A.Zl(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.Zl("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cJL,w)},
cIW(d){return C.dLd(d)},
dLd(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cIW=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.O().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aE("cancel_pay_request",A.S(["p_id",d],y.N,s),s),$async$cIW)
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
return A.m($async$cIW,w)},
dNP(d,e){var x=$.O().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.M_(0,"pay-request-"+d,B.yw).NV(new C.cLW(e),B.GY,new G.FH(H.yi,"id",d),"public","pay_requests").PL(0)},
cOT(d){return C.dP1(d)},
dP1(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cOT=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.O().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aE("pay_request_info",A.S(["p_code",d],y.N,q),q),$async$cOT)
case 7:s=f
if(!y.f.b(s)){v=D.a2c
x=1
break}r=A.p(J.i(s,"result"))
q=A.w(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.p(p==null?"":p)
o=A.aC(J.i(s,"amount_cents"))
o=o==null?null:B.l.G(o)
if(o==null)o=0
n=A.w(J.i(s,"description"))
v=new C.a6D(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a2c
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cOT,w)},
alK(d){return C.dMh(d)},
dMh(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$alK=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.O().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f3("event-pay",d),$async$alK)
case 7:s=f
r=s.a
o=y.N
n=y.z
o=y.f.b(r)?J.h1(r,o,n):A.S(["error","unknown_error"],o,n)
v=o
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.a9(l)
if(o instanceof A.ps){q=o
p=q.b
o=y.N
n=y.z
o=y.f.b(p)?J.h1(p,o,n):A.S(["error","unknown_error"],o,n)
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
return A.m($async$alK,w)},
awj:function awj(d,e,f){this.a=d
this.b=e
this.c=f},
cLW:function cLW(d){this.a=d},
a6D:function a6D(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cTv(d){return C.dPI(d)},
dPI(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cTv=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aE("scan_qr",A.S(["p_token",b0],y.N,o),o),$async$cTv)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.Hh
x=1
break}o=A.p(J.i(s,"result"))
n=A.w(J.i(s,"scan_id"))
m=A.w(J.i(s,"name"))
l=A.w(J.i(s,"avatar_url"))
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
d=A.w(h.h(i,"booking_id"))
a0=h.h(i,"event")
a0=A.p(a0==null?"Evento":a0)
a1=h.h(i,"date")
a1=A.cR(A.p(a1==null?"":a1))
a2=A.w(h.h(i,"booking_number"))
a3=A.aC(h.h(i,"people"))
a3=a3==null?null:B.l.G(a3)
a4=J.o(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.w(J.i(g,"status")):null
if(a5){a5=A.aC(J.i(g,"quantity"))
a5=a5==null?null:B.l.G(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cR(A.p(a7==null?"":a7))
a7=a7==null?null:a7.d6()
J.o(h.h(i,"can_charge"),!0)
J.bg(r,new C.az8(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.w(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dP(p)
p=p===!0?"entry":"profile"}k=A.w(J.i(s,"profile_id"))
v=new C.Ga(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cP){v=D.Hh
x=1
break}else{v=D.Hh
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cTv,w)},
aWz(d,e){return C.dPH(d,e)},
dPH(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aWz=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.O().b
p===$&&A.b()
x=10
return A.d(p.aE("scan_booking_arrival",A.S(["p_scan",d,"p_booking",e.c],r,q),q),$async$aWz)
case 10:o=g
x=8
break
case 9:p=$.O().b
p===$&&A.b()
x=11
return A.d(p.aE("scan_check_in",A.S(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aWz)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.Zj(null,"error")
x=1
break}r=A.p(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cR(A.p(q==null?"":q))
q=q==null?null:q.d6()
v=new A.Zj(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.Zj(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aWz,w)},
az8:function az8(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Ga:function Ga(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d0r(d){return B.f.aP(B.j.k(A.hZ(d)),2,"0")+":"+B.f.aP(B.j.k(A.hN(d)),2,"0")},
daq(d){return new C.Gb(d,null)},
dqE(){return new C.Do(null)},
dxh(d){return new C.Ft(d,null)},
dEn(d){var x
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
default:x=A.aWi(d)
break}return x},
dEp(d){var x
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
dEo(d){var x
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
ak1:function ak1(d,e){this.c=d
this.a=e},
Hh:function Hh(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Gb:function Gb(d,e){this.c=d
this.a=e},
aPf:function aPf(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cwL:function cwL(d,e){this.a=d
this.b=e},
cwM:function cwM(d,e,f){this.a=d
this.b=e
this.c=f},
cwT:function cwT(d){this.a=d},
cwS:function cwS(d){this.a=d},
cwR:function cwR(d){this.a=d},
cwQ:function cwQ(d){this.a=d},
cwP:function cwP(d,e){this.a=d
this.b=e},
cwN:function cwN(d,e,f){this.a=d
this.b=e
this.c=f},
cwO:function cwO(d){this.a=d},
wr:function wr(d,e,f){this.c=d
this.d=e
this.a=f},
wf:function wf(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bNb:function bNb(){},
Do:function Do(d){this.a=d},
acB:function acB(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bPg:function bPg(d,e){this.a=d
this.b=e},
bP9:function bP9(d){this.a=d},
bPa:function bPa(d){this.a=d},
bPb:function bPb(d,e){this.a=d
this.b=e},
bPn:function bPn(d,e){this.a=d
this.b=e},
bPm:function bPm(){},
bPo:function bPo(d,e){this.a=d
this.b=e},
bPf:function bPf(d,e){this.a=d
this.b=e},
bPl:function bPl(d){this.a=d},
bPj:function bPj(d){this.a=d},
bPk:function bPk(d,e){this.a=d
this.b=e},
bP7:function bP7(){},
bP5:function bP5(d){this.a=d},
bP6:function bP6(d){this.a=d},
bP8:function bP8(d){this.a=d},
bPe:function bPe(d){this.a=d},
bPp:function bPp(d){this.a=d},
bPc:function bPc(d){this.a=d},
bPd:function bPd(d,e){this.a=d
this.b=e},
bPi:function bPi(){},
bPh:function bPh(d){this.a=d},
Ft:function Ft(d,e){this.c=d
this.a=e},
agl:function agl(){this.c=this.a=this.d=null},
cmk:function cmk(d){this.a=d},
cml:function cml(d,e){this.a=d
this.b=e},
cmi:function cmi(d){this.a=d},
cmj:function cmj(d){this.a=d},
cmm:function cmm(d){this.a=d},
cmn:function cmn(d){this.a=d},
aPX:function aPX(d,e,f){this.c=d
this.d=e
this.a=f},
cyv:function cyv(d){this.a=d},
cyw:function cyw(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[87]
G=c[125]
H=c[238]
C=a.updateHolder(c[14],C)
D=c[285]
I=c[230]
K=c[286]
L=c[56]
F=c[287]
C.awj.prototype={}
C.a6D.prototype={}
C.az8.prototype={}
C.Ga.prototype={
gao(d){return this.c}}
C.ak1.prototype={
t(d){var x=null
return A.y(x,this.c,B.r,x,x,$.cVX(),x,x,x,B.cW,x,x,x)}}
C.Hh.prototype={
t(d){var x=null,w=A.a([A.a2(A.h(this.c,x,x,x,x,B.bY,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.h(v,x,x,x,x,B.bC,x,x))
v=this.e
if(v!=null)w.push(v)
return A.y(x,A.K(w,B.u,B.h,B.k,0,x),B.r,x,x,D.KD,x,x,x,B.dY,x,x,x)}}
C.Gb.prototype={
P(){return new C.aPf(A.F(y.N,y.R))}}
C.aPf.prototype={
KL(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$KL=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cTv(u.a.c),$async$KL)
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
return A.m($async$KL,w)},
a4a(d,e){var x=e.c
return x==null?"e"+e.b:x},
Rq(d,e){return this.aUZ(d,e)},
aUZ(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Rq=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cwL(u,e))
t=d.b
t.toString
x=3
return A.d(C.aWz(t,e),$async$Rq)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cwM(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$Rq,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.KL()
return A.cN(null,B.bz,A.bG(!0,A.b8X(new C.cwT(x),w,y.A),null,B.Z,!0),!0,null)},
bdL(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bTJ
break
case"own_code":x=D.bTY
break
case"not_found":x=D.bTj
break
default:x=D.bU0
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
q=A.a([B.l3,A.aZ(r,o?B.Y:B.h3,p,p,96),B.a_,A.h(v,p,p,p,p,B.hv,B.a3,p),B.M,A.h(u,p,p,p,p,D.c69,B.a3,p)],x)
if(o)B.e.n(q,A.a([B.dk,new A.an(A.bF(B.tg,new C.cwR(this),p),p)],x))
return q},
bcX(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.K(A.a([new A.cl(r,44,d.d,!1,!0,s),B.ah,A.a2(A.x(A.a([A.h(r,s,s,s,s,B.jw,s,s),D.c9a],x),B.G,B.h,B.k),1),B.ab,D.cq2],x),B.u,B.h,B.k,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.S,new A.dd(B.bk,s,s,A.aF(new A.an(A.hu(D.cbs,new C.cwP(this,d),A.h9(s,s,B.t,s,s,s,s,s,s,B.y,s,s,B.cc,s,B.ad,B.bj,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ak1(A.x(w,B.E,B.h,B.k),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bU,D.c9H],x))
else for(t=0;t<v.length;v.length===u||(0,A.I)(v),++t)B.e.n(w,this.b6w(0,d,v[t]))
return w},
b6w(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a4a(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
r=A.a([A.h(f.d,n,n,n,n,B.jw,n,n)],x)
q=f.e
if(q!=null)r.push(new A.Q(B.nD,A.h(B.cp[A.ec(q)-1]+" "+A.av(q)+" "+B.b9[A.ao(q)-1],n,n,n,n,B.L,n,n),n))
r.push(B.ac)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.Hh("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.Hh("Pessoas",A.p(p),n,n))
q.push(new C.Hh("Chegada",n,v?new C.wr("Registada \xe0s "+C.d0r(w),!0,n):D.ad8,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wr(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.cq3
p=v?new C.wr("Registada \xe0s "+C.d0r(w),!0,n):D.ad8
B.e.n(r,A.a([new C.Hh("Bilhete",n,q,n),new C.Hh("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.Q(B.iX,A.h(t,n,n,n,n,B.jv,n,n),n))
i=A.a([B.bU,i,B.aw,new C.ak1(A.x(r,B.E,B.h,B.k),n)],x)
if(s||k)i.push(B.S)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cwN(o,e,f):n
if(r===m)r=B.yW
else r=A.h(k?"Registar chegada":"Registar entrada",n,n,n,n,B.lc,n,n)
t.push(A.a2(A.aF(new A.an(A.bF(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.af)
x.push(A.a2(A.aF(new A.an(A.hu(D.cd8,new C.cwO(o),A.h9(n,n,B.t,n,n,n,n,n,n,B.y,n,n,n,n,B.ad,B.bj,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.K(t,B.u,B.h,B.k,0,n))
return i}}
C.wr.prototype={
t(d){var x=null,w=this.d,v=w?B.dt:B.eA,u=A.a5(999)
return A.y(x,A.h(this.c,x,x,x,x,A.aI(x,x,w?B.dv:B.cr,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.r,x,x,new A.R(v,x,x,u,x,x,B.z),x,x,x,B.dN,x,x,x)}}
C.wf.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.l2:A.h(x.c,w,w,w,w,B.eM,w,w)
if(x.e)v=new A.an(A.hu(u,x.d,A.h9(w,w,B.t,w,w,w,w,w,w,B.y,w,w,w,w,B.ad,B.bj,w,w,w,w)),w)
else{v=v?new C.bNb():x.d
v=new A.an(A.bF(u,v,A.cc(B.a4,B.y.c3(0.35),B.t,B.t,w,w,B.ad,w,w,w)),w)}return A.aF(v,52,1/0)}}
C.Do.prototype={
P(){return new C.acB(new A.aJ(B.aq,$.ab()))}}
C.acB.prototype={
m(){this.UQ()
var x=this.e
x.a0$=$.ab()
x.X$=0
this.a7()},
UQ(){var x,w=this,v=w.y
if(v!=null){x=$.O().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.y3(v)}w.y=null
v=w.z
if(v!=null)v.aJ(0)
v=w.Q
if(v!=null)v.aJ(0)},
bdG(d){this.p(new C.bPg(this,d))},
Rr(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$Rr=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bP9(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cJL(s,t.length===0?null:t),$async$Rr)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bPa(u))
q=r.b
if(q==null){s=r.a
v=u.bj0(s==null?"error":s)
x=1
break}u.p(new C.bPb(u,q))
u.bmw(q)
case 1:return A.l(v,w)}})
return A.m($async$Rr,w)},
bmw(d){var x=this
x.UQ()
x.y=C.dNP(d.a,x.gb9D())
x.z=A.rq(B.hF,new C.bPn(x,d))
x.Q=A.rq(B.uW,new C.bPo(x,d))},
a4S(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bPf(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aJ(0)
x=w.Q
if(x!=null)x.aJ(0)}},
bj0(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.he(!0,new C.bPl(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.O(y.q).f.a3(A.c8(w,w,w,w,w,B.x,w,A.h(x,w,w,w,w,w,w,w),w,B.U,w,w,w,w,w,w,w,w,w,w))},
D6(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$D6=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.he(!0,new C.bP7(),t,y.x),$async$D6)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cIW(s.a),$async$D6)
case 6:if(u.c==null){x=1
break}case 4:u.UQ()
u.p(new C.bP8(u))
case 1:return A.l(v,w)}})
return A.m($async$D6,w)},
aos(){this.UQ()
this.p(new C.bPe(this))},
akH(){var x,w=this
if(w.r!=null)if(w.w==="open")w.D6()
else w.aos()
else{x=w.c
x.toString
A.ap(x,!1).jy()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.kD(B.lU,!1,x.gaZk(),"Voltar"),s=A.h(u?"Cobrar":"QR para pagar",w,w,w,w,B.hv,w,w)
return A.cZ7(u,A.cN(w,B.bz,A.bG(!0,new A.Q(K.NJ,A.x(A.a([new A.dd(B.bk,w,w,t,w),B.S,s,B.bU,A.a2(u?x.b6F():x.be8(v),1)],y.p),B.E,B.h,B.k),w),w,B.Z,!0),!0,w),new C.bPp(x),y.K)},
b6F(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bPc(o),j=$.cVX(),i=y.p
j=A.y(n,A.x(A.a([A.h(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.L,B.a3,n),B.ac,A.bl(n,n,n,A.h(E.cK5(m),n,n,n,n,D.c20,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a5,n)],i),B.u,B.h,B.k),B.r,n,n,j,n,n,n,D.asF,n,n,n)
m=A.a5(999)
x=A.aV(B.bg,0.5)
m=A.a([j,B.ac,A.y(n,A.K(A.a([D.c9n,B.af,A.a2(A.cr(n,B.aa,!1,n,!0,B.x,n,A.cv(),o.e,n,n,n,n,n,2,D.aG2,B.a1,!0,n,!0,n,!1,n,B.aC,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.al,n,n,n,n,n,n,n,n,n,n,n,B.mG,!0,B.ay,n,B.fV,n,n,n,n),1)],i),B.u,B.h,B.k,0,n),B.r,n,n,new A.R(B.t,n,x,m,n,n,B.z),n,44,n,B.cc,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bCF[w]
x=B.e.gJ(v)==="1"?16:10
u=A.a([],i)
for(t=A.dw(v,0,j),s=J.am(t.a),r=t.b,t=new A.bq(s,r,A.u(t).i("bq<1>"));t.q();){q=t.c
q=q>=0?new A.W(r+q,s.gD(s)):A.ah(A.bJ())
p=A.a([],i)
if(q.a>0)p.push(B.af)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bS(n,x,n,n),A.K(u,B.u,B.h,B.k,0,n)],i))}m=A.a2(A.d_(m,n,B.Z,n,n,!1,!1),1)
j=o.f
return A.x(A.a([m,B.S,new C.wf("Mostrar o QR para pagar",l?o.gakI():n,!1,j,n)],i),B.E,B.h,B.k)},
be8(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.cd(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.j.aM(h,1e6)
w=""+B.j.aM(x,60)+":"+B.f.aP(B.j.k(B.j.aD(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.W("Pago \xe0s "+C.d0r(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bRK
break
case"cancelled":h=D.bRC
break
default:h=D.bST
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bPi()
q=j.c
q.toString
q=A.n9(q,!1).a_(0,$.bc(),y.D).b
p=q==null?i:q.x
q=$.cVX()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.h(B.f.B(p),i,i,i,i,B.jw,B.a3,i))
n.push(new A.Q(B.nD,A.h(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.L,B.a3,i),i))
n.push(B.S)
if(g)n.push(D.bYh)
else{m=A.a5(16)
l=A.aV(B.bg,0.5)
k=f?1:0.15
n.push(A.y(i,A.fB(A.br3(B.t,A.kI("/pagar/"+d.b),B.H_,B.H0,B.Z,"QR para pagar "+E.cK5(j.d),186),k),B.r,i,i,new A.R(B.t,i,l,m,i,i,B.z),i,i,i,B.cW,i,i,i))}n.push(B.S)
n.push(A.h(E.cK5(j.d),i,i,i,i,B.hv,i,i))
n.push(B.aN)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.h(m,i,i,i,i,B.L,B.a3,i))
if(f)B.e.n(n,A.a([B.ac,D.cq4],o))
q=A.y(i,A.x(n,B.u,B.h,B.k),B.r,i,i,q,i,i,i,B.cW,i,i,i)
n=A.bl(i,i,i,h.$2("Estado",new C.wr(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a5,i)
h=A.a([A.a2(A.d_(A.a([q,B.aE,n,h.$2("Expira em",A.h(f?w:"\u2014",i,i,i,i,B.bC,i,i))],o),i,B.Z,i,i,!1,!1),1),B.S],o)
if(f)h.push(new C.wf("Cancelar cobran\xe7a",j.gaZl(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wf("Nova cobran\xe7a",j.gb8x(),!1,!1,i),B.ac,new C.wf("Fechar",new C.bPh(j),!0,!1,i)],o))
else h.push(new C.wf("Mostrar outro QR",j.gakI(),!1,j.f,i))
return A.x(h,B.E,B.h,B.k)}}
C.Ft.prototype={
P(){return new C.agl()}}
C.agl.prototype={
af(){this.ar()
this.IB()},
IB(){var x=0,w=A.n(y.H),v=this,u
var $async$IB=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.cmk(v))
x=2
return A.d(C.cOT(v.a.c),$async$IB)
case 2:u=e
if(v.c!=null)v.p(new C.cml(v,u))
return A.l(null,w)}})
return A.m($async$IB,w)},
aSx(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.ow("",d.c,"pay_request",d.d/100,x,x,new C.cmi(this),!1,new C.cmj(d),B.VY,x,w,C.dMk(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.UQ(this.aSx(t),u)
x=s?"Pagar":C.dEp(t.a)
if(s)s=D.aJ6
else{s=t.a
w=y.p
v=A.a([A.bX(A.JG(s==="paid"?B.h8:B.qh,3,u,120),u,u),B.S,A.h(C.dEo(s),u,u,u,u,B.jt,B.a3,u),B.bq],w)
if(s==="error")B.e.n(v,A.a([new C.wf("Tentar outra vez",this.gaZm(),!1,!1,u),B.ac,new C.wf("Fechar",new C.cmm(d),!0,!1,u)],w))
else v.push(new C.wf("OK",new C.cmn(d),!1,!1,u))
s=v}return new C.aPX(x,s,u)}}
C.aPX.prototype={
t(d){var x=null,w=A.aS(d,x,y.w).w,v=A.a2(A.d5(B.bB,x,B.a1,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cyv(d),x,x,x,x,x,x,!1,B.b_),1),u=y.p,t=A.a([A.bX(A.y(x,x,B.r,x,x,new A.R(F.LT,x,x,A.a5(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aE,A.K(A.a([A.a2(A.h(this.c,x,x,x,x,B.b7,x,x),1),A.kD(B.hh,!1,new C.cyw(d),"Fechar")],u),B.u,B.h,B.k,0,x),B.a_],u)
B.e.n(t,this.d)
return A.hs(!1,B.aO,!0,x,A.x(A.a([v,A.y(x,A.x(t,B.E,B.h,B.J),B.r,x,x,F.KH,x,x,x,new A.a1(20,10,20,20+w.r.d),x,x,1/0)],u),B.u,B.k8,B.k),B.r,x,0,x,x,x,x,x,B.fl)}}
var z=a.updateTypes(["D<~>()","~()","G(N,m5<Ga>)","~(c)","c(c)"])
C.cLW.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:145}
C.cwL.prototype={
$0(){var x=this.a
return x.f=x.a4a(0,this.b)},
$S:0}
C.cwM.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a4a(0,this.b),this.c)},
$S:0}
C.cwT.prototype={
$2(d,e){var x,w,v,u=null,t=e.b
if(t==null)return D.bZ_
x=y.p
w=A.a([A.K(A.a([A.kD(B.lU,!1,new C.cwS(d),"Voltar")],x),B.u,B.h,B.k,0,u)],x)
v=t.a==="ok"
if(v)B.e.n(w,A.a([B.S,D.chM,B.bU],x))
else w.push(B.a_)
x=this.a
if(!v)B.e.n(w,x.bdL(t))
else B.e.n(w,x.bcX(t))
return A.d_(w,u,B.NL,u,u,!1,!1)},
$S:z+2}
C.cwS.prototype={
$0(){return A.ap(this.a,!1).jy()},
$S:0}
C.cwR.prototype={
$0(){var x=this.a
return x.p(new C.cwQ(x))},
$S:0}
C.cwQ.prototype={
$0(){var x=this.a
return x.d=x.KL()},
$S:0}
C.cwP.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ad("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cwN.prototype={
$0(){return this.a.Rq(this.b,this.c)},
$S:0}
C.cwO.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ad("/cobrar",null,y.X)},
$S:0}
C.bNb.prototype={
$0(){},
$S:0}
C.bPg.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.j.aM(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dl(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bP9.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bPa.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bPb.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bPn.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.fN(new A.aa(Date.now(),0,!1)))x.a4S("expired")
else x.p(new C.bPm())},
$S:58}
C.bPm.prototype={
$0(){},
$S:0}
C.bPo.prototype={
$1(d){return this.aEu(d)},
aEu(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.alK(A.S(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.i(t,"state"),"paid"))s.a4S("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:484}
C.bPf.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bPl.prototype={
$1(d){var x=null
return new A.f2(D.c9B,D.ccM,A.a([new A.an(A.cT(B.mI,x,x,new C.bPj(d),x,x),x),new A.an(A.bF(D.caI,new C.bPk(this.a,d),x),x)],y.p),x)},
$S:19}
C.bPj.prototype={
$0(){return A.ap(this.a,!1).bz()},
$S:0}
C.bPk.prototype={
$0(){A.ap(this.b,!1).bz()
var x=this.a.c
x.toString
A.ae(x).ad("/partner-payments/setup",null,y.X)},
$S:0}
C.bP7.prototype={
$1(d){var x=null
return new A.f2(D.ccr,D.cbW,A.a([new A.an(A.cT(D.ccL,x,x,new C.bP5(d),x,x),x),new A.an(A.bF(D.caE,new C.bP6(d),x),x)],y.p),x)},
$S:19}
C.bP5.prototype={
$0(){return A.ap(this.a,!1).ap(!1)},
$S:0}
C.bP6.prototype={
$0(){return A.ap(this.a,!1).ap(!0)},
$S:0}
C.bP8.prototype={
$0(){return this.a.r=null},
$S:0}
C.bPe.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kP(0,B.kj)},
$S:0}
C.bPp.prototype={
$2(d,e){if(!d)this.a.akH()},
$S:279}
C.bPc.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a5(16),t=A.a5(16)
return A.a2(A.bl(x,!0,x,A.hs(!1,B.aO,!0,x,A.f9(!1,t,!0,A.aF(A.bX(w?D.aEQ:A.h(d,x,x,x,x,B.pa,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bPd(this.a,d),x,x,x,x,x,x,x),B.r,B.t,0,x,x,new A.eX(u,D.Kr),x,x,B.cY),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a5,x),1)},
$S:248}
C.bPd.prototype={
$0(){return this.a.bdG(this.b)},
$S:0}
C.bPi.prototype={
$2(d,e){var x=null
return A.y(x,A.K(A.a([A.a2(A.h(d,x,x,x,x,B.bY,x,x),1),e],y.p),B.u,B.h,B.k,0,x),B.r,x,x,D.KD,x,x,x,B.cs,x,x,x)},
$S:1379}
C.bPh.prototype={
$0(){var x=this.a.c
x.toString
return A.ap(x,!1).jy()},
$S:0}
C.cmk.prototype={
$0(){return this.a.d=null},
$S:0}
C.cml.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cmi.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aEM(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aEM(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.alK(A.S(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a6(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.ajT)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b0S(A.p(t)))
v=A.cOU(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:129}
C.cmj.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.oP
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.alK(A.S(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.W(r.o(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1380}
C.cmm.prototype={
$0(){return A.i3(this.a,!0)},
$S:0}
C.cmn.prototype={
$0(){return A.i3(this.a,!0)},
$S:0}
C.cyv.prototype={
$0(){return A.i3(this.a,!0)},
$S:0}
C.cyw.prototype={
$0(){return A.i3(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dMk","dEn",4)
var u
w(u=C.acB.prototype,"gakI","Rr",0)
v(u,"gb9D","a4S",3)
w(u,"gaZl","D6",0)
w(u,"gb8x","aos",1)
w(u,"gaZk","akH",1)
w(C.agl.prototype,"gaZm","IB",0)})();(function inheritance(){var x=a.inheritMany
x(A.M,[C.awj,C.a6D,C.az8,C.Ga])
x(A.bw,[C.cLW,C.bPn,C.bPo,C.bPl,C.bP7,C.bPc,C.cmi])
x(A.G,[C.ak1,C.Hh,C.wr,C.wf,C.aPX])
x(A.H,[C.Gb,C.Do,C.Ft])
x(A.a_,[C.aPf,C.acB,C.agl])
x(A.bQ,[C.cwL,C.cwM,C.cwS,C.cwR,C.cwQ,C.cwP,C.cwN,C.cwO,C.bNb,C.bPg,C.bP9,C.bPa,C.bPb,C.bPm,C.bPf,C.bPj,C.bPk,C.bP5,C.bP6,C.bP8,C.bPe,C.bPd,C.bPh,C.cmk,C.cml,C.cmj,C.cmm,C.cmn,C.cyv,C.cyw])
x(A.cJ,[C.cwT,C.bPp,C.bPi])})()
A.bE(b.typeUniverse,JSON.parse('{"ak1":{"G":[],"e":[],"f":[]},"Hh":{"G":[],"e":[],"f":[]},"Gb":{"H":[],"e":[],"f":[]},"aPf":{"a_":["Gb"]},"wr":{"G":[],"e":[],"f":[]},"wf":{"G":[],"e":[],"f":[]},"Do":{"H":[],"e":[],"f":[]},"acB":{"a_":["Do"]},"Ft":{"H":[],"e":[],"f":[]},"agl":{"a_":["Ft"]},"aPX":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cH"),E:x("r<az8>"),s:x("r<c>"),p:x("r<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dU"),K:x("M"),y:x("a6D"),m:x("ox"),k:x("+(c,bn)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,awj?)"),A:x("Ga"),N:x("c"),v:x("aR<Ga>"),q:x("dj"),x:x("C"),z:x("@"),g:x("t<@>?"),X:x("M?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Kr=new A.ba(B.bg,0.5,B.ag,-1)
D.afp=new A.dx(D.Kr,B.ae,B.ae,B.ae)
D.KD=new A.R(null,null,D.afp,null,null,null,B.z)
D.ajT=new A.Du("invalid_state")
D.asF=new A.a1(14,18,14,18)
D.aCK=new A.b3(57483,"HeroiconsSolid",null,!1)
D.aEQ=new A.b0(D.aCK,22,B.y,null,null,null)
D.aG2=new A.dI(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aR,null,null,B.aR,B.aR,!0,null,null,null,null)
D.bYE=new A.kX(40,40,20,B.t,0,null)
D.bYx=new A.kX(null,32,12,B.t,1,null)
D.aAl=new A.bH(1,B.ap,D.bYx,null)
D.bxc=x([D.bYE,B.ah,D.aAl],y.p)
D.bUM=new A.lW(B.bD,B.h,B.k,B.u,null,B.c6,null,0,D.bxc,null)
D.bYy=new A.kX(null,120,22,B.t,1,null)
D.bYD=new A.kX(null,56,22,B.t,2,null)
D.bYG=new A.kX(null,52,26,B.t,2,null)
D.aJ6=x([D.bUM,B.bU,D.bYy,B.S,D.bYD,B.a_,D.bYG],y.p)
D.by0=x(["1","2","3"],y.s)
D.bwJ=x(["4","5","6"],y.s)
D.buw=x(["7","8","9"],y.s)
D.b7n=x(["00","0","del"],y.s)
D.bCF=x([D.by0,D.bwJ,D.buw,D.b7n],A.B("r<t<c>>"))
D.a2c=new C.a6D("error",null,"",0,null)
D.bRC=new A.W("Cancelado",!1)
D.bRK=new A.W("Expirou",!1)
D.bST=new A.W("\xc0 espera\u2026",!1)
D.bTj=new A.bY(I.kL,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bTJ=new A.bY(B.fi,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bTY=new A.bY(B.m_,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bU0=new A.bY(B.Eh,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bzI=x([],y.E)
D.Hh=new C.Ga("error",null,null,null,D.bzI,"entry",null)
D.auZ=new A.om(B.h8,150,3,null,null)
D.ajw=new A.eU(B.H,null,null,D.auZ,null)
D.bYh=new A.bS(null,214,D.ajw,null)
D.bZ_=new A.vW(!1,3,!1,null)
D.c20=new A.P(!0,B.y,null,null,null,null,44,B.F,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c69=new A.P(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c9a=new A.E("Leste o QR agora",null,B.L,null,null,null,null,null,null,null)
D.c9n=new A.E("O qu\xea",null,B.L,null,null,null,null,null,null,null)
D.c9B=new A.E("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.c9H=new A.E("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.kl,null,null,null,null,null,null,null)
D.caE=new A.E("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.caI=new A.E("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.cbs=new A.E("Ver perfil",null,B.t7,null,null,null,null,null,null,null)
D.cbW=new A.E("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.ccr=new A.E("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.ccL=new A.E("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.ccM=new A.E("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cd8=new A.E("Cobrar",null,B.lc,null,null,null,null,null,null,null)
D.chM=new A.E("Quem \xe9",null,B.hv,null,null,null,null,null,null,null)
D.cq2=new C.wr("Verificado",!0,null)
D.ad8=new C.wr("Por registar",!1,null)
D.cq3=new C.wr("Sem bilhete pago",!1,null)
D.cq4=new C.wr("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dXj","cVX",()=>{var w=A.a5(16)
return A.dqn(A.aV(B.bg,0.5),w,null,B.t,null,null,B.z)})})()};
(a=>{a["dXQlsBk546/6UsjvtJf50aA8LQ0="]=a.current})($__dart_deferred_initializers__);