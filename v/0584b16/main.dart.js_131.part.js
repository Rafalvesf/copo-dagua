((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cJR(d,e){return C.dM_(d,e)},
dM_(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cJR=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.O().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aE("create_pay_request",A.S(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cJR)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.cR(A.p(J.i(s,"expires_at")))
p=p==null?null:p.d6()
if(p==null)p=new A.aa(Date.now(),0,!1).dB(6e8)
v=new A.Zm(null,new C.awl(r,q,p))
x=1
break}r=r.b(s)?A.p(J.i(s,"result")):"error"
v=new A.Zm(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.Zm("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cJR,w)},
cJ1(d){return C.dLj(d)},
dLj(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cJ1=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.O().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aE("cancel_pay_request",A.S(["p_id",d],y.N,s),s),$async$cJ1)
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
return A.m($async$cJ1,w)},
dNV(d,e){var x=$.O().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.LZ(0,"pay-request-"+d,B.yy).NU(new C.cM1(e),B.GY,new G.FH(H.yk,"id",d),"public","pay_requests").PK(0)},
cOZ(d){return C.dP7(d)},
dP7(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cOZ=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.O().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aE("pay_request_info",A.S(["p_code",d],y.N,q),q),$async$cOZ)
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
v=new C.a6E(r,q,p,o,n)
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
return A.m($async$cOZ,w)},
alM(d){return C.dMn(d)},
dMn(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$alM=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.O().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f3("event-pay",d),$async$alM)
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
if(o instanceof A.pu){q=o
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
return A.m($async$alM,w)},
awl:function awl(d,e,f){this.a=d
this.b=e
this.c=f},
cM1:function cM1(d){this.a=d},
a6E:function a6E(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cTB(d){return C.dPO(d)},
dPO(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cTB=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aE("scan_qr",A.S(["p_token",b0],y.N,o),o),$async$cTB)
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
J.bg(r,new C.aza(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.w(J.i(s,"mode"))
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
return A.m($async$cTB,w)},
aWB(d,e){return C.dPN(d,e)},
dPN(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aWB=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.O().b
p===$&&A.b()
x=10
return A.d(p.aE("scan_booking_arrival",A.S(["p_scan",d,"p_booking",e.c],r,q),q),$async$aWB)
case 10:o=g
x=8
break
case 9:p=$.O().b
p===$&&A.b()
x=11
return A.d(p.aE("scan_check_in",A.S(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aWB)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.Zk(null,"error")
x=1
break}r=A.p(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cR(A.p(q==null?"":q))
q=q==null?null:q.d6()
v=new A.Zk(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.Zk(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aWB,w)},
aza:function aza(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
d0u(d){return B.f.aP(B.j.k(A.hy(d)),2,"0")+":"+B.f.aP(B.j.k(A.hl(d)),2,"0")},
dau(d){return new C.Gb(d,null)},
dqJ(){return new C.Do(null)},
dxm(d){return new C.Ft(d,null)},
dEs(d){var x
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
default:x=A.aWk(d)
break}return x},
dEu(d){var x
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
dEt(d){var x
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
ak2:function ak2(d,e){this.c=d
this.a=e},
Hh:function Hh(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Gb:function Gb(d,e){this.c=d
this.a=e},
aPi:function aPi(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cwS:function cwS(d,e){this.a=d
this.b=e},
cwT:function cwT(d,e,f){this.a=d
this.b=e
this.c=f},
cx_:function cx_(d){this.a=d},
cwZ:function cwZ(d){this.a=d},
cwY:function cwY(d){this.a=d},
cwX:function cwX(d){this.a=d},
cwW:function cwW(d,e){this.a=d
this.b=e},
cwU:function cwU(d,e,f){this.a=d
this.b=e
this.c=f},
cwV:function cwV(d){this.a=d},
wq:function wq(d,e,f){this.c=d
this.d=e
this.a=f},
wf:function wf(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bNe:function bNe(){},
Do:function Do(d){this.a=d},
acC:function acC(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bPj:function bPj(d,e){this.a=d
this.b=e},
bPc:function bPc(d){this.a=d},
bPd:function bPd(d){this.a=d},
bPe:function bPe(d,e){this.a=d
this.b=e},
bPq:function bPq(d,e){this.a=d
this.b=e},
bPp:function bPp(){},
bPr:function bPr(d,e){this.a=d
this.b=e},
bPi:function bPi(d,e){this.a=d
this.b=e},
bPo:function bPo(d){this.a=d},
bPm:function bPm(d){this.a=d},
bPn:function bPn(d,e){this.a=d
this.b=e},
bPa:function bPa(){},
bP8:function bP8(d){this.a=d},
bP9:function bP9(d){this.a=d},
bPb:function bPb(d){this.a=d},
bPh:function bPh(d){this.a=d},
bPs:function bPs(d){this.a=d},
bPf:function bPf(d){this.a=d},
bPg:function bPg(d,e){this.a=d
this.b=e},
bPl:function bPl(){},
bPk:function bPk(d){this.a=d},
Ft:function Ft(d,e){this.c=d
this.a=e},
agm:function agm(){this.c=this.a=this.d=null},
cmr:function cmr(d){this.a=d},
cms:function cms(d,e){this.a=d
this.b=e},
cmp:function cmp(d){this.a=d},
cmq:function cmq(d){this.a=d},
cmt:function cmt(d){this.a=d},
cmu:function cmu(d){this.a=d},
aQ_:function aQ_(d,e,f){this.c=d
this.d=e
this.a=f},
cyC:function cyC(d){this.a=d},
cyD:function cyD(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[86]
G=c[124]
H=c[239]
C=a.updateHolder(c[14],C)
D=c[285]
I=c[231]
K=c[286]
L=c[56]
F=c[287]
C.awl.prototype={}
C.a6E.prototype={}
C.aza.prototype={}
C.Ga.prototype={
gao(d){return this.c}}
C.ak2.prototype={
t(d){var x=null
return A.y(x,this.c,B.r,x,x,$.cW2(),x,x,x,B.cW,x,x,x)}}
C.Hh.prototype={
t(d){var x=null,w=A.a([A.a2(A.h(this.c,x,x,x,x,B.bY,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.h(v,x,x,x,x,B.bz,x,x))
v=this.e
if(v!=null)w.push(v)
return A.y(x,A.J(w,B.u,B.h,B.k,0,x),B.r,x,x,D.KE,x,x,x,B.dZ,x,x,x)}}
C.Gb.prototype={
P(){return new C.aPi(A.F(y.N,y.R))}}
C.aPi.prototype={
KK(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$KK=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cTB(u.a.c),$async$KK)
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
return A.m($async$KK,w)},
a4a(d,e){var x=e.c
return x==null?"e"+e.b:x},
Rq(d,e){return this.aUY(d,e)},
aUY(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Rq=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cwS(u,e))
t=d.b
t.toString
x=3
return A.d(C.aWB(t,e),$async$Rq)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cwT(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$Rq,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.KK()
return A.cN(null,B.bA,A.bF(!0,A.b9_(new C.cx_(x),w,y.A),null,B.Z,!0),!0,null)},
bdL(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bTH
break
case"own_code":x=D.bTW
break
case"not_found":x=D.bTh
break
default:x=D.bTZ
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
q=A.a([B.l4,A.aZ(r,o?B.Y:B.h2,p,p,96),B.a_,A.h(v,p,p,p,p,B.hv,B.a3,p),B.M,A.h(u,p,p,p,p,D.c66,B.a3,p)],x)
if(o)B.e.n(q,A.a([B.dl,new A.an(A.bE(B.tf,new C.cwY(this),p),p)],x))
return q},
bcX(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.J(A.a([new A.cl(r,44,d.d,!1,!0,s),B.ah,A.a2(A.x(A.a([A.h(r,s,s,s,s,B.jw,s,s),D.c97],x),B.G,B.h,B.k),1),B.ab,D.cq_],x),B.u,B.h,B.k,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.S,new A.dn(B.bn,s,s,A.aF(new A.an(A.hv(D.cbp,new C.cwW(this,d),A.ha(s,s,B.t,s,s,s,s,s,s,B.y,s,s,B.cc,s,B.ad,B.bj,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ak2(A.x(w,B.E,B.h,B.k),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bU,D.c9E],x))
else for(t=0;t<v.length;v.length===u||(0,A.H)(v),++t)B.e.n(w,this.b6v(0,d,v[t]))
return w},
b6v(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a4a(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
if(q!=null)r.push(new A.Q(B.nC,A.h(B.cp[A.ec(q)-1]+" "+A.av(q)+" "+B.b9[A.ap(q)-1],n,n,n,n,B.L,n,n),n))
r.push(B.ac)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.Hh("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.Hh("Pessoas",A.p(p),n,n))
q.push(new C.Hh("Chegada",n,v?new C.wq("Registada \xe0s "+C.d0u(w),!0,n):D.ad8,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wq(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.cq0
p=v?new C.wq("Registada \xe0s "+C.d0u(w),!0,n):D.ad8
B.e.n(r,A.a([new C.Hh("Bilhete",n,q,n),new C.Hh("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.Q(B.iZ,A.h(t,n,n,n,n,B.kk,n,n),n))
i=A.a([B.bU,i,B.aw,new C.ak2(A.x(r,B.E,B.h,B.k),n)],x)
if(s||k)i.push(B.S)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cwU(o,e,f):n
if(r===m)r=B.yY
else r=A.h(k?"Registar chegada":"Registar entrada",n,n,n,n,B.le,n,n)
t.push(A.a2(A.aF(new A.an(A.bE(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.af)
x.push(A.a2(A.aF(new A.an(A.hv(D.cd5,new C.cwV(o),A.ha(n,n,B.t,n,n,n,n,n,n,B.y,n,n,n,n,B.ad,B.bj,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.J(t,B.u,B.h,B.k,0,n))
return i}}
C.wq.prototype={
t(d){var x=null,w=this.d,v=w?B.du:B.eA,u=A.a5(999)
return A.y(x,A.h(this.c,x,x,x,x,A.aI(x,x,w?B.dw:B.cE,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.r,x,x,new A.R(v,x,x,u,x,x,B.z),x,x,x,B.dN,x,x,x)}}
C.wf.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.l3:A.h(x.c,w,w,w,w,B.eM,w,w)
if(x.e)v=new A.an(A.hv(u,x.d,A.ha(w,w,B.t,w,w,w,w,w,w,B.y,w,w,w,w,B.ad,B.bj,w,w,w,w)),w)
else{v=v?new C.bNe():x.d
v=new A.an(A.bE(u,v,A.cc(B.a4,B.y.c3(0.35),B.t,B.t,w,w,B.ad,w,w,w)),w)}return A.aF(v,52,1/0)}}
C.Do.prototype={
P(){return new C.acC(new A.aJ(B.aq,$.ab()))}}
C.acC.prototype={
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
bdG(d){this.p(new C.bPj(this,d))},
Rr(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$Rr=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bPc(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cJR(s,t.length===0?null:t),$async$Rr)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bPd(u))
q=r.b
if(q==null){s=r.a
v=u.bj0(s==null?"error":s)
x=1
break}u.p(new C.bPe(u,q))
u.bmw(q)
case 1:return A.l(v,w)}})
return A.m($async$Rr,w)},
bmw(d){var x=this
x.UQ()
x.y=C.dNV(d.a,x.gb9D())
x.z=A.rr(B.hF,new C.bPq(x,d))
x.Q=A.rr(B.uW,new C.bPr(x,d))},
a4S(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bPi(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aJ(0)
x=w.Q
if(x!=null)x.aJ(0)}},
bj0(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hf(!0,new C.bPo(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.O(y.q).f.a3(A.c8(w,w,w,w,w,B.x,w,A.h(x,w,w,w,w,w,w,w),w,B.T,w,w,w,w,w,w,w,w,w,w))},
D6(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$D6=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.hf(!0,new C.bPa(),t,y.x),$async$D6)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cJ1(s.a),$async$D6)
case 6:if(u.c==null){x=1
break}case 4:u.UQ()
u.p(new C.bPb(u))
case 1:return A.l(v,w)}})
return A.m($async$D6,w)},
aos(){this.UQ()
this.p(new C.bPh(this))},
akH(){var x,w=this
if(w.r!=null)if(w.w==="open")w.D6()
else w.aos()
else{x=w.c
x.toString
A.ao(x,!1).jh()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.kC(B.lU,!1,x.gaZj(),"Voltar"),s=A.h(u?"Cobrar":"QR para pagar",w,w,w,w,B.hv,w,w)
return A.cZc(u,A.cN(w,B.bA,A.bF(!0,new A.Q(K.NJ,A.x(A.a([new A.dn(B.bn,w,w,t,w),B.S,s,B.bU,A.a2(u?x.b6E():x.be8(v),1)],y.p),B.E,B.h,B.k),w),w,B.Z,!0),!0,w),new C.bPs(x),y.K)},
b6E(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bPf(o),j=$.cW2(),i=y.p
j=A.y(n,A.x(A.a([A.h(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.L,B.a3,n),B.ac,A.bl(n,n,n,A.h(E.cKb(m),n,n,n,n,D.c1Y,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a5,n)],i),B.u,B.h,B.k),B.r,n,n,j,n,n,n,D.asG,n,n,n)
m=A.a5(999)
x=A.aV(B.bg,0.5)
m=A.a([j,B.ac,A.y(n,A.J(A.a([D.c9k,B.af,A.a2(A.cr(n,B.aa,!1,n,!0,B.x,n,A.cv(),o.e,n,n,n,n,n,2,D.aG3,B.a1,!0,n,!0,n,!1,n,B.aC,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.al,n,n,n,n,n,n,n,n,n,n,n,B.mG,!0,B.ay,n,B.fV,n,n,n,n),1)],i),B.u,B.h,B.k,0,n),B.r,n,n,new A.R(B.t,n,x,m,n,n,B.z),n,44,n,B.cc,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bCE[w]
x=B.e.gJ(v)==="1"?16:10
u=A.a([],i)
for(t=A.dx(v,0,j),s=J.am(t.a),r=t.b,t=new A.bs(s,r,A.u(t).i("bs<1>"));t.q();){q=t.c
q=q>=0?new A.W(r+q,s.gD(s)):A.ai(A.bK())
p=A.a([],i)
if(q.a>0)p.push(B.af)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bS(n,x,n,n),A.J(u,B.u,B.h,B.k,0,n)],i))}m=A.a2(A.cZ(m,n,B.Z,n,n,!1,!1),1)
j=o.f
return A.x(A.a([m,B.S,new C.wf("Mostrar o QR para pagar",l?o.gakI():n,!1,j,n)],i),B.E,B.h,B.k)},
be8(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.cd(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.j.aM(h,1e6)
w=""+B.j.aM(x,60)+":"+B.f.aP(B.j.k(B.j.aD(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.W("Pago \xe0s "+C.d0u(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bRI
break
case"cancelled":h=D.bRA
break
default:h=D.bSR
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bPl()
q=j.c
q.toString
q=A.n8(q,!1).a_(0,$.bc(),y.D).b
p=q==null?i:q.x
q=$.cW2()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.h(B.f.B(p),i,i,i,i,B.jw,B.a3,i))
n.push(new A.Q(B.nC,A.h(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.L,B.a3,i),i))
n.push(B.S)
if(g)n.push(D.bYe)
else{m=A.a5(16)
l=A.aV(B.bg,0.5)
k=f?1:0.15
n.push(A.y(i,A.fB(A.br6(B.t,A.kH("/pagar/"+d.b),B.H_,B.H0,B.Z,"QR para pagar "+E.cKb(j.d),186),k),B.r,i,i,new A.R(B.t,i,l,m,i,i,B.z),i,i,i,B.cW,i,i,i))}n.push(B.S)
n.push(A.h(E.cKb(j.d),i,i,i,i,B.hv,i,i))
n.push(B.aN)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.h(m,i,i,i,i,B.L,B.a3,i))
if(f)B.e.n(n,A.a([B.ac,D.cq1],o))
q=A.y(i,A.x(n,B.u,B.h,B.k),B.r,i,i,q,i,i,i,B.cW,i,i,i)
n=A.bl(i,i,i,h.$2("Estado",new C.wq(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a5,i)
h=A.a([A.a2(A.cZ(A.a([q,B.aE,n,h.$2("Expira em",A.h(f?w:"\u2014",i,i,i,i,B.bz,i,i))],o),i,B.Z,i,i,!1,!1),1),B.S],o)
if(f)h.push(new C.wf("Cancelar cobran\xe7a",j.gaZk(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wf("Nova cobran\xe7a",j.gb8x(),!1,!1,i),B.ac,new C.wf("Fechar",new C.bPk(j),!0,!1,i)],o))
else h.push(new C.wf("Mostrar outro QR",j.gakI(),!1,j.f,i))
return A.x(h,B.E,B.h,B.k)}}
C.Ft.prototype={
P(){return new C.agm()}}
C.agm.prototype={
af(){this.ar()
this.IA()},
IA(){var x=0,w=A.n(y.H),v=this,u
var $async$IA=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.cmr(v))
x=2
return A.d(C.cOZ(v.a.c),$async$IA)
case 2:u=e
if(v.c!=null)v.p(new C.cms(v,u))
return A.l(null,w)}})
return A.m($async$IA,w)},
aSx(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.ox("",d.c,"pay_request",d.d/100,x,x,new C.cmp(this),!1,new C.cmq(d),B.VY,x,w,C.dMq(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.UR(this.aSx(t),u)
x=s?"Pagar":C.dEu(t.a)
if(s)s=D.aJ7
else{s=t.a
w=y.p
v=A.a([A.bX(A.JH(s==="paid"?B.h8:B.qi,3,u,120),u,u),B.S,A.h(C.dEt(s),u,u,u,u,B.ju,B.a3,u),B.br],w)
if(s==="error")B.e.n(v,A.a([new C.wf("Tentar outra vez",this.gaZl(),!1,!1,u),B.ac,new C.wf("Fechar",new C.cmt(d),!0,!1,u)],w))
else v.push(new C.wf("OK",new C.cmu(d),!1,!1,u))
s=v}return new C.aQ_(x,s,u)}}
C.aQ_.prototype={
t(d){var x=null,w=A.aS(d,x,y.w).w,v=A.a2(A.d5(B.bC,x,B.a1,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cyC(d),x,x,x,x,x,x,!1,B.b_),1),u=y.p,t=A.a([A.bX(A.y(x,x,B.r,x,x,new A.R(F.LU,x,x,A.a5(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aE,A.J(A.a([A.a2(A.h(this.c,x,x,x,x,B.b6,x,x),1),A.kC(B.hg,!1,new C.cyD(d),"Fechar")],u),B.u,B.h,B.k,0,x),B.a_],u)
B.e.n(t,this.d)
return A.ht(!1,B.aO,!0,x,A.x(A.a([v,A.y(x,A.x(t,B.E,B.h,B.I),B.r,x,x,F.KI,x,x,x,new A.a0(20,10,20,20+w.r.d),x,x,1/0)],u),B.u,B.k5,B.k),B.r,x,0,x,x,x,x,x,B.fl)}}
var z=a.updateTypes(["D<~>()","~()","G(N,m3<Ga>)","~(c)","c(c)"])
C.cM1.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:149}
C.cwS.prototype={
$0(){var x=this.a
return x.f=x.a4a(0,this.b)},
$S:0}
C.cwT.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a4a(0,this.b),this.c)},
$S:0}
C.cx_.prototype={
$2(d,e){var x,w,v,u=null,t=e.b
if(t==null)return D.bYX
x=y.p
w=A.a([A.J(A.a([A.kC(B.lU,!1,new C.cwZ(d),"Voltar")],x),B.u,B.h,B.k,0,u)],x)
v=t.a==="ok"
if(v)B.e.n(w,A.a([B.S,D.chK,B.bU],x))
else w.push(B.a_)
x=this.a
if(!v)B.e.n(w,x.bdL(t))
else B.e.n(w,x.bcX(t))
return A.cZ(w,u,B.NL,u,u,!1,!1)},
$S:z+2}
C.cwZ.prototype={
$0(){return A.ao(this.a,!1).jh()},
$S:0}
C.cwY.prototype={
$0(){var x=this.a
return x.p(new C.cwX(x))},
$S:0}
C.cwX.prototype={
$0(){var x=this.a
return x.d=x.KK()},
$S:0}
C.cwW.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ad("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cwU.prototype={
$0(){return this.a.Rq(this.b,this.c)},
$S:0}
C.cwV.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ad("/cobrar",null,y.X)},
$S:0}
C.bNe.prototype={
$0(){},
$S:0}
C.bPj.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.j.aM(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dk(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bPc.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bPd.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bPe.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bPq.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.fO(new A.aa(Date.now(),0,!1)))x.a4S("expired")
else x.p(new C.bPp())},
$S:61}
C.bPp.prototype={
$0(){},
$S:0}
C.bPr.prototype={
$1(d){return this.aEu(d)},
aEu(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.alM(A.S(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.i(t,"state"),"paid"))s.a4S("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:484}
C.bPi.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bPo.prototype={
$1(d){var x=null
return new A.f2(D.c9y,D.ccJ,A.a([new A.an(A.cT(B.mI,x,x,new C.bPm(d),x,x),x),new A.an(A.bE(D.caF,new C.bPn(this.a,d),x),x)],y.p),x)},
$S:19}
C.bPm.prototype={
$0(){return A.ao(this.a,!1).bz()},
$S:0}
C.bPn.prototype={
$0(){A.ao(this.b,!1).bz()
var x=this.a.c
x.toString
A.ae(x).ad("/partner-payments/setup",null,y.X)},
$S:0}
C.bPa.prototype={
$1(d){var x=null
return new A.f2(D.cco,D.cbT,A.a([new A.an(A.cT(D.ccI,x,x,new C.bP8(d),x,x),x),new A.an(A.bE(D.caB,new C.bP9(d),x),x)],y.p),x)},
$S:19}
C.bP8.prototype={
$0(){return A.ao(this.a,!1).ap(!1)},
$S:0}
C.bP9.prototype={
$0(){return A.ao(this.a,!1).ap(!0)},
$S:0}
C.bPb.prototype={
$0(){return this.a.r=null},
$S:0}
C.bPh.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kP(0,B.kg)},
$S:0}
C.bPs.prototype={
$2(d,e){if(!d)this.a.akH()},
$S:275}
C.bPf.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a5(16),t=A.a5(16)
return A.a2(A.bl(x,!0,x,A.ht(!1,B.aO,!0,x,A.f9(!1,t,!0,A.aF(A.bX(w?D.aES:A.h(d,x,x,x,x,B.pa,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bPg(this.a,d),x,x,x,x,x,x,x),B.r,B.t,0,x,x,new A.eY(u,D.Kr),x,x,B.cY),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a5,x),1)},
$S:211}
C.bPg.prototype={
$0(){return this.a.bdG(this.b)},
$S:0}
C.bPl.prototype={
$2(d,e){var x=null
return A.y(x,A.J(A.a([A.a2(A.h(d,x,x,x,x,B.bY,x,x),1),e],y.p),B.u,B.h,B.k,0,x),B.r,x,x,D.KE,x,x,x,B.cr,x,x,x)},
$S:1379}
C.bPk.prototype={
$0(){var x=this.a.c
x.toString
return A.ao(x,!1).jh()},
$S:0}
C.cmr.prototype={
$0(){return this.a.d=null},
$S:0}
C.cms.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cmp.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aEM(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aEM(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.alM(A.S(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a6(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.ajS)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b0U(A.p(t)))
v=A.cP_(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:158}
C.cmq.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.oP
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.alM(A.S(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.W(r.o(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1380}
C.cmt.prototype={
$0(){return A.i3(this.a,!0)},
$S:0}
C.cmu.prototype={
$0(){return A.i3(this.a,!0)},
$S:0}
C.cyC.prototype={
$0(){return A.i3(this.a,!0)},
$S:0}
C.cyD.prototype={
$0(){return A.i3(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dMq","dEs",4)
var u
w(u=C.acC.prototype,"gakI","Rr",0)
v(u,"gb9D","a4S",3)
w(u,"gaZk","D6",0)
w(u,"gb8x","aos",1)
w(u,"gaZj","akH",1)
w(C.agm.prototype,"gaZl","IA",0)})();(function inheritance(){var x=a.inheritMany
x(A.M,[C.awl,C.a6E,C.aza,C.Ga])
x(A.bw,[C.cM1,C.bPq,C.bPr,C.bPo,C.bPa,C.bPf,C.cmp])
x(A.G,[C.ak2,C.Hh,C.wq,C.wf,C.aQ_])
x(A.I,[C.Gb,C.Do,C.Ft])
x(A.a_,[C.aPi,C.acC,C.agm])
x(A.bR,[C.cwS,C.cwT,C.cwZ,C.cwY,C.cwX,C.cwW,C.cwU,C.cwV,C.bNe,C.bPj,C.bPc,C.bPd,C.bPe,C.bPp,C.bPi,C.bPm,C.bPn,C.bP8,C.bP9,C.bPb,C.bPh,C.bPg,C.bPk,C.cmr,C.cms,C.cmq,C.cmt,C.cmu,C.cyC,C.cyD])
x(A.cG,[C.cx_,C.bPs,C.bPl])})()
A.bG(b.typeUniverse,JSON.parse('{"ak2":{"G":[],"e":[],"f":[]},"Hh":{"G":[],"e":[],"f":[]},"Gb":{"I":[],"e":[],"f":[]},"aPi":{"a_":["Gb"]},"wq":{"G":[],"e":[],"f":[]},"wf":{"G":[],"e":[],"f":[]},"Do":{"I":[],"e":[],"f":[]},"acC":{"a_":["Do"]},"Ft":{"I":[],"e":[],"f":[]},"agm":{"a_":["Ft"]},"aQ_":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cI"),E:x("r<aza>"),s:x("r<c>"),p:x("r<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dU"),K:x("M"),y:x("a6E"),m:x("oy"),k:x("+(c,bn)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,awl?)"),A:x("Ga"),N:x("c"),v:x("aR<Ga>"),q:x("di"),x:x("B"),z:x("@"),g:x("t<@>?"),X:x("M?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Kr=new A.ba(B.bg,0.5,B.ag,-1)
D.afp=new A.du(D.Kr,B.ae,B.ae,B.ae)
D.KE=new A.R(null,null,D.afp,null,null,null,B.z)
D.ajS=new A.Du("invalid_state")
D.asG=new A.a0(14,18,14,18)
D.aCL=new A.b3(57483,"HeroiconsSolid",null,!1)
D.aES=new A.b0(D.aCL,22,B.y,null,null,null)
D.aG3=new A.dI(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aR,null,null,B.aR,B.aR,!0,null,null,null,null)
D.bYB=new A.kW(40,40,20,B.t,0,null)
D.bYu=new A.kW(null,32,12,B.t,1,null)
D.aAm=new A.bH(1,B.ap,D.bYu,null)
D.bxb=x([D.bYB,B.ah,D.aAm],y.p)
D.bUK=new A.mp(B.bI,B.h,B.k,B.u,null,B.c9,null,0,D.bxb,null)
D.bYv=new A.kW(null,120,22,B.t,1,null)
D.bYA=new A.kW(null,56,22,B.t,2,null)
D.bYD=new A.kW(null,52,26,B.t,2,null)
D.aJ7=x([D.bUK,B.bU,D.bYv,B.S,D.bYA,B.a_,D.bYD],y.p)
D.by_=x(["1","2","3"],y.s)
D.bwJ=x(["4","5","6"],y.s)
D.bux=x(["7","8","9"],y.s)
D.b7o=x(["00","0","del"],y.s)
D.bCE=x([D.by_,D.bwJ,D.bux,D.b7o],A.C("r<t<c>>"))
D.a2c=new C.a6E("error",null,"",0,null)
D.bRA=new A.W("Cancelado",!1)
D.bRI=new A.W("Expirou",!1)
D.bSR=new A.W("\xc0 espera\u2026",!1)
D.bTh=new A.bY(I.kM,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bTH=new A.bY(B.fi,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bTW=new A.bY(B.m_,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bTZ=new A.bY(B.Eh,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bzH=x([],y.E)
D.Hh=new C.Ga("error",null,null,null,D.bzH,"entry",null)
D.av_=new A.ol(B.h8,150,3,null,null)
D.ajv=new A.eT(B.H,null,null,D.av_,null)
D.bYe=new A.bS(null,214,D.ajv,null)
D.bYX=new A.vW(!1,3,!1,null)
D.c1Y=new A.P(!0,B.y,null,null,null,null,44,B.F,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c66=new A.P(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c97=new A.E("Leste o QR agora",null,B.L,null,null,null,null,null,null,null)
D.c9k=new A.E("O qu\xea",null,B.L,null,null,null,null,null,null,null)
D.c9y=new A.E("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.c9E=new A.E("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.ki,null,null,null,null,null,null,null)
D.caB=new A.E("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.caF=new A.E("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.cbp=new A.E("Ver perfil",null,B.t6,null,null,null,null,null,null,null)
D.cbT=new A.E("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cco=new A.E("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.ccI=new A.E("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.ccJ=new A.E("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cd5=new A.E("Cobrar",null,B.le,null,null,null,null,null,null,null)
D.chK=new A.E("Quem \xe9",null,B.hv,null,null,null,null,null,null,null)
D.cq_=new C.wq("Verificado",!0,null)
D.ad8=new C.wq("Por registar",!1,null)
D.cq0=new C.wq("Sem bilhete pago",!1,null)
D.cq1=new C.wq("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dXp","cW2",()=>{var w=A.a5(16)
return A.dqs(A.aV(B.bg,0.5),w,null,B.t,null,null,B.z)})})()};
(a=>{a["y1EbBDWYhyCq8+GkpI+NXVv2hmc="]=a.current})($__dart_deferred_initializers__);