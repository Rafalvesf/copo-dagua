((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cOi(d,e){return C.dRM(d,e)},
dRM(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cOi=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aG("create_pay_request",A.S(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cOi)
case 7:s=g
r=y.f
if(r.b(s)&&J.p(J.i(s,"result"),"ok")){r=A.o(J.i(s,"id"))
q=A.o(J.i(s,"code"))
p=A.cR(A.o(J.i(s,"expires_at")))
p=p==null?null:p.cZ()
if(p==null)p=new A.aa(Date.now(),0,!1).dj(6e8)
v=new A.ZO(null,new C.axw(r,q,p))
x=1
break}r=r.b(s)?A.o(J.i(s,"result")):"error"
v=new A.ZO(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.ZO("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cOi,w)},
cNt(d){return C.dR3(d)},
dR3(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cNt=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.Q().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aG("cancel_pay_request",A.S(["p_id",d],y.N,s),s),$async$cNt)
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
return A.m($async$cNt,w)},
dTO(d,e){var x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.MM(0,"pay-request-"+d,B.yS).OF(new C.cQB(e),B.Ho,new G.FX(H.yD,"id",d),"public","pay_requests").Qt(0)},
cTP(d){return C.dV1(d)},
dV1(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cTP=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aG("pay_request_info",A.S(["p_code",d],y.N,q),q),$async$cTP)
case 7:s=f
if(!y.f.b(s)){v=D.a2J
x=1
break}r=A.o(J.i(s,"result"))
q=A.y(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.o(p==null?"":p)
o=A.ay(J.i(s,"amount_cents"))
o=o==null?null:B.l.G(o)
if(o==null)o=0
n=A.y(J.i(s,"description"))
v=new C.a7h(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a2J
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cTP,w)},
amS(d){return C.dSc(d)},
dSc(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$amS=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f5("event-pay",d),$async$amS)
case 7:s=f
r=s.a
o=y.N
n=y.z
o=y.f.b(r)?J.fO(r,o,n):A.S(["error","unknown_error"],o,n)
v=o
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.a9(l)
if(o instanceof A.or){q=o
p=q.b
o=y.N
n=y.z
o=y.f.b(p)?J.fO(p,o,n):A.S(["error","unknown_error"],o,n)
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
return A.m($async$amS,w)},
axw:function axw(d,e,f){this.a=d
this.b=e
this.c=f},
cQB:function cQB(d){this.a=d},
a7h:function a7h(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cYD(d){return C.dVO(d)},
dVO(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cYD=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aG("scan_qr",A.S(["p_token",b0],y.N,o),o),$async$cYD)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.HL
x=1
break}o=A.o(J.i(s,"result"))
n=A.y(J.i(s,"scan_id"))
m=A.y(J.i(s,"name"))
l=A.y(J.i(s,"avatar_url"))
r=A.a([],y.E)
k=y.g
j=k.a(J.i(s,"items"))
j=J.ag(j==null?B.aj:j)
while(j.q()){q=j.gD(j)
if(p.b(q)){i=q
h=J.a7(i)
g=h.h(i,"ticket")
f=A.o(h.h(i,"kind"))
e=A.o(h.h(i,"wedding_id"))
d=A.y(h.h(i,"booking_id"))
a0=h.h(i,"event")
a0=A.o(a0==null?"Evento":a0)
a1=h.h(i,"date")
a1=A.cR(A.o(a1==null?"":a1))
a2=A.y(h.h(i,"booking_number"))
a3=A.ay(h.h(i,"people"))
a3=a3==null?null:B.l.G(a3)
a4=J.p(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.y(J.i(g,"status")):null
if(a5){a5=A.ay(J.i(g,"quantity"))
a5=a5==null?null:B.l.G(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cR(A.o(a7==null?"":a7))
a7=a7==null?null:a7.cZ()
J.p(h.h(i,"can_charge"),!0)
J.bc(r,new C.aAl(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.y(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dL(p)
p=p===!0?"entry":"profile"}k=A.y(J.i(s,"profile_id"))
v=new C.Gn(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cH){v=D.HL
x=1
break}else{v=D.HL
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cYD,w)},
aY7(d,e){return C.dVN(d,e)},
dVN(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aY7=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.Q().b
p===$&&A.b()
x=10
return A.d(p.aG("scan_booking_arrival",A.S(["p_scan",d,"p_booking",e.c],r,q),q),$async$aY7)
case 10:o=g
x=8
break
case 9:p=$.Q().b
p===$&&A.b()
x=11
return A.d(p.aG("scan_check_in",A.S(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aY7)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.ZM(null,"error")
x=1
break}r=A.o(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cR(A.o(q==null?"":q))
q=q==null?null:q.cZ()
v=new A.ZM(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.ZM(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aY7,w)},
aAl:function aAl(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Gn:function Gn(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d5M(d){return B.f.aP(B.k.k(A.fZ(d)),2,"0")+":"+B.f.aP(B.k.k(A.fH(d)),2,"0")},
dfF(d){return new C.Go(d,null)},
dwi(){return new C.DK(null)},
dCY(d){return new C.FK(d,null)},
dK4(d){var x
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
default:x=A.aXM(d)
break}return x},
dK6(d){var x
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
dK5(d){var x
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
al1:function al1(d,e){this.c=d
this.a=e},
Hx:function Hx(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Go:function Go(d,e){this.c=d
this.a=e},
aQy:function aQy(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cAo:function cAo(d,e){this.a=d
this.b=e},
cAp:function cAp(d,e,f){this.a=d
this.b=e
this.c=f},
cAw:function cAw(d){this.a=d},
cAv:function cAv(d){this.a=d},
cAu:function cAu(d){this.a=d},
cAt:function cAt(d){this.a=d},
cAs:function cAs(d,e){this.a=d
this.b=e},
cAq:function cAq(d,e,f){this.a=d
this.b=e
this.c=f},
cAr:function cAr(d){this.a=d},
wH:function wH(d,e,f){this.c=d
this.d=e
this.a=f},
wu:function wu(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bNO:function bNO(){},
DK:function DK(d){this.a=d},
adl:function adl(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bPV:function bPV(d,e){this.a=d
this.b=e},
bPO:function bPO(d){this.a=d},
bPP:function bPP(d){this.a=d},
bPQ:function bPQ(d,e){this.a=d
this.b=e},
bQ1:function bQ1(d,e){this.a=d
this.b=e},
bQ0:function bQ0(){},
bQ2:function bQ2(d,e){this.a=d
this.b=e},
bPU:function bPU(d,e){this.a=d
this.b=e},
bQ_:function bQ_(d){this.a=d},
bPY:function bPY(d){this.a=d},
bPZ:function bPZ(d,e){this.a=d
this.b=e},
bPM:function bPM(){},
bPK:function bPK(d){this.a=d},
bPL:function bPL(d){this.a=d},
bPN:function bPN(d){this.a=d},
bPT:function bPT(d){this.a=d},
bQ3:function bQ3(d){this.a=d},
bPR:function bPR(d){this.a=d},
bPS:function bPS(d,e){this.a=d
this.b=e},
bPX:function bPX(){},
bPW:function bPW(d){this.a=d},
FK:function FK(d,e){this.c=d
this.a=e},
ahk:function ahk(){this.c=this.a=this.d=null},
cpA:function cpA(d){this.a=d},
cpB:function cpB(d,e){this.a=d
this.b=e},
cpy:function cpy(d){this.a=d},
cpz:function cpz(d){this.a=d},
cpC:function cpC(d){this.a=d},
cpD:function cpD(d){this.a=d},
aRg:function aRg(d,e,f){this.c=d
this.d=e
this.a=f},
cCa:function cCa(d){this.a=d},
cCb:function cCb(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[84]
G=c[121]
H=c[227]
C=a.updateHolder(c[14],C)
D=c[278]
I=c[217]
K=c[279]
L=c[56]
F=c[280]
C.axw.prototype={}
C.a7h.prototype={}
C.aAl.prototype={}
C.Gn.prototype={
gaq(d){return this.c}}
C.al1.prototype={
t(d){var x=null
return A.x(x,this.c,B.p,x,x,$.d0i(),x,x,x,B.cI,x,x,x)}}
C.Hx.prototype={
t(d){var x=null,w=A.a([A.W(A.f(this.c,x,x,x,x,B.bW,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.f(v,x,x,x,x,B.bz,x,x))
v=this.e
if(v!=null)w.push(v)
return A.x(x,A.G(w,B.t,B.h,B.j,0,x),B.p,x,x,D.Lb,x,x,x,B.ex,x,x,x)}}
C.Go.prototype={
R(){return new C.aQy(A.H(y.N,y.R))}}
C.aQy.prototype={
Lx(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$Lx=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cYD(u.a.c),$async$Lx)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ad(t).GW("/u/"+A.o(s),null,y.X)
v=new A.aW($.aZ,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Lx,w)},
a4V(d,e){var x=e.c
return x==null?"e"+e.b:x},
S9(d,e){return this.aWB(d,e)},
aWB(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$S9=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cAo(u,e))
t=d.b
t.toString
x=3
return A.d(C.aY7(t,e),$async$S9)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cAp(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$S9,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.Lx()
return A.cE(null,B.br,A.bK(!0,A.ate(new C.cAw(x),w,y.A),null,B.a2,!0),!0,null)},
bfx(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bUO
break
case"own_code":x=D.bV2
break
case"not_found":x=D.bUm
break
default:x=D.bV6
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
q=A.a([B.ls,A.b2(r,o?B.Z:B.hh,p,p,96),B.a_,A.f(v,p,p,p,p,B.hN,B.a4,p),B.M,A.f(u,p,p,p,p,D.c7W,B.a4,p)],x)
if(o)B.e.n(q,A.a([B.cQ,new A.ap(A.bH(B.tB,new C.cAu(this),p),p)],x))
return q},
b_W(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.G(A.a([new A.cd(r,44,d.d,!1,!0,s),B.a6,A.W(A.w(A.a([A.f(r,s,s,s,s,B.kq,s,s),D.cb5],x),B.G,B.h,B.j),1),B.aa,D.csY],x),B.t,B.h,B.j,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.V,new A.df(B.bc,s,s,A.aB(new A.ap(A.hA(D.cdw,new C.cAs(this,d),A.hm(s,s,B.u,s,s,s,s,s,s,B.y,s,s,B.cf,s,B.ag,B.b9,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.al1(A.w(w,B.C,B.h,B.j),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bu,D.cbD],x))
else for(t=0;t<v.length;v.length===u||(0,A.J)(v),++t)B.e.n(w,this.b88(0,d,v[t]))
return w},
b88(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a4V(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
s=i}i=A.f(k?"A TUA MARCA\xc7\xc3O":"ENTRADA NO TEU EVENTO",n,n,n,n,B.aI,n,n)
x=y.p
r=A.a([A.f(f.d,n,n,n,n,B.kq,n,n)],x)
q=f.e
if(q!=null)r.push(new A.N(B.m7,A.f(B.cd[A.dW(q)-1]+" "+A.aw(q)+" "+B.b_[A.ak(q)-1],n,n,n,n,B.J,n,n),n))
r.push(B.ae)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.Hx("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.Hx("Pessoas",A.o(p),n,n))
q.push(new C.Hx("Chegada",n,v?new C.wH("Registada \xe0s "+C.d5M(w),!0,n):D.adK,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wH(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.csZ
p=v?new C.wH("Registada \xe0s "+C.d5M(w),!0,n):D.adK
B.e.n(r,A.a([new C.Hx("Bilhete",n,q,n),new C.Hx("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.N(B.jV,A.f(t,n,n,n,n,B.kp,n,n),n))
i=A.a([B.bu,i,B.an,new C.al1(A.w(r,B.C,B.h,B.j),n)],x)
if(s||k)i.push(B.V)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cAq(o,e,f):n
if(r===m)r=B.zj
else r=A.f(k?"Registar chegada":"Registar entrada",n,n,n,n,B.lC,n,n)
t.push(A.W(A.aB(new A.ap(A.bH(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.af)
x.push(A.W(A.aB(new A.ap(A.hA(D.cfj,new C.cAr(o),A.hm(n,n,B.u,n,n,n,n,n,n,B.y,n,n,n,n,B.ag,B.b9,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.G(t,B.t,B.h,B.j,0,n))
return i}}
C.wH.prototype={
t(d){var x=null,w=this.d,v=w?B.dO:B.eN,u=A.a4(999)
return A.x(x,A.f(this.c,x,x,x,x,A.aJ(x,x,w?B.dQ:B.ca,x,x,x,x,x,x,x,x,12,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.p,x,x,new A.R(v,x,x,u,x,x,B.z),x,x,x,B.dT,x,x,x)}}
C.wu.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.lr:A.f(x.c,w,w,w,w,B.f_,w,w)
if(x.e)v=new A.ap(A.hA(u,x.d,A.hm(w,w,B.u,w,w,w,w,w,w,B.y,w,w,w,w,B.ag,B.b9,w,w,w,w)),w)
else{v=v?new C.bNO():x.d
v=new A.ap(A.bH(u,v,A.cc(B.R,B.y.ck(0.35),B.u,B.u,w,w,B.ag,w,w,w)),w)}return A.aB(v,52,1/0)}}
C.DK.prototype={
R(){return new C.adl(new A.aM(B.av,$.ac()))}}
C.adl.prototype={
m(){this.VC()
var x=this.e
x.a0$=$.ac()
x.X$=0
this.a8()},
VC(){var x,w=this,v=w.y
if(v!=null){x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.yh(v)}w.y=null
v=w.z
if(v!=null)v.aL(0)
v=w.Q
if(v!=null)v.aL(0)},
bfs(d){this.p(new C.bPV(this,d))},
Sa(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$Sa=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bPO(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cOi(s,t.length===0?null:t),$async$Sa)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bPP(u))
q=r.b
if(q==null){s=r.a
v=u.bkO(s==null?"error":s)
x=1
break}u.p(new C.bPQ(u,q))
u.boz(q)
case 1:return A.l(v,w)}})
return A.m($async$Sa,w)},
boz(d){var x=this
x.VC()
x.y=C.dTO(d.a,x.gbbl())
x.z=A.q8(B.hV,new C.bQ1(x,d))
x.Q=A.q8(B.vd,new C.bQ2(x,d))},
a5C(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bPU(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aL(0)
x=w.Q
if(x!=null)x.aL(0)}},
bkO(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hh(!0,new C.bQ_(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.O(y.q).f.a3(A.c1(w,w,w,w,w,B.x,w,A.f(x,w,w,w,w,w,w,w),w,B.T,w,w,w,w,w,w,w,w,w,w))},
DF(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$DF=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.hh(!0,new C.bPM(),t,y.x),$async$DF)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cNt(s.a),$async$DF)
case 6:if(u.c==null){x=1
break}case 4:u.VC()
u.p(new C.bPN(u))
case 1:return A.l(v,w)}})
return A.m($async$DF,w)},
apr(){this.VC()
this.p(new C.bPT(this))},
alF(){var x,w=this
if(w.r!=null)if(w.w==="open")w.DF()
else w.apr()
else{x=w.c
x.toString
A.ao(x,!1).iP()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.j_(B.k1,!1,x.gb_T(),"Voltar"),s=A.f(u?"Cobrar":"QR para pagar",w,w,w,w,B.hN,w,w)
return A.bqq(u,A.cE(w,B.br,A.bK(!0,new A.N(K.Op,A.w(A.a([new A.df(B.bc,w,w,t,w),B.V,s,B.bu,A.W(u?x.b8i():x.bfV(v),1)],y.p),B.C,B.h,B.j),w),w,B.a2,!0),!0,w),new C.bQ3(x),y.K)},
b8i(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bPR(o),j=$.d0i(),i=y.p
j=A.x(n,A.w(A.a([A.f(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.J,B.a4,n),B.ae,A.bs(n,n,n,A.f(E.cOL(m),n,n,n,n,D.c3F,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a9,n)],i),B.t,B.h,B.j),B.p,n,n,j,n,n,n,D.at7,n,n,n)
m=A.a4(999)
x=A.aX(B.bi,0.5)
m=A.a([j,B.ae,A.x(n,A.G(A.a([D.cbj,B.af,A.W(A.cu(n,B.a7,!1,n,!0,B.x,n,A.cz(),o.e,n,n,n,n,n,2,D.aGr,B.a1,!0,n,!0,n,!1,n,B.aF,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.aq,n,n,n,n,n,n,n,n,n,n,n,B.lB,!0,B.az,n,B.hL,n,n,n,n),1)],i),B.t,B.h,B.j,0,n),B.p,n,n,new A.R(B.u,n,x,m,n,n,B.z),n,44,n,B.cf,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bD9[w]
x=B.e.gI(v)==="1"?16:10
u=A.a([],i)
for(t=A.cZ(v,0,j),s=J.ag(t.a),r=t.b,t=new A.b9(s,r,A.v(t).i("b9<1>"));t.q();){q=t.c
q=q>=0?new A.T(r+q,s.gD(s)):A.ai(A.bF())
p=A.a([],i)
if(q.a>0)p.push(B.af)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bI(n,x,n,n),A.G(u,B.t,B.h,B.j,0,n)],i))}m=A.W(A.d7(m,n,B.a2,n,!1,!1),1)
j=o.f
return A.w(A.a([m,B.V,new C.wu("Mostrar o QR para pagar",l?o.galG():n,!1,j,n)],i),B.C,B.h,B.j)},
bfV(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.cf(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.k.aM(h,1e6)
w=""+B.k.aM(x,60)+":"+B.f.aP(B.k.k(B.k.aD(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.T("Pago \xe0s "+C.d5M(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bSo
break
case"cancelled":h=D.bSf
break
default:h=D.bTN
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bPX()
q=j.c
q.toString
q=A.mx(q,!1).a_(0,$.b8(),y.D).b
p=q==null?i:q.x
q=$.d0i()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.f(B.f.B(p),i,i,i,i,B.kq,B.a4,i))
n.push(new A.N(B.m7,A.f(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.J,B.a4,i),i))
n.push(B.V)
if(g)n.push(D.bZy)
else{m=A.a4(16)
l=A.aX(B.bi,0.5)
k=f?1:0.15
n.push(A.x(i,A.fh(A.bs2(B.u,A.jV("/pagar/"+d.b),B.yI,B.yJ,B.a2,"QR para pagar "+E.cOL(j.d),186),k),B.p,i,i,new A.R(B.u,i,l,m,i,i,B.z),i,i,i,B.cI,i,i,i))}n.push(B.V)
n.push(A.f(E.cOL(j.d),i,i,i,i,B.hN,i,i))
n.push(B.aC)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.f(m,i,i,i,i,B.J,B.a4,i))
if(f)B.e.n(n,A.a([B.ae,D.ct_],o))
q=A.x(i,A.w(n,B.t,B.h,B.j),B.p,i,i,q,i,i,i,B.cI,i,i,i)
n=A.bs(i,i,i,h.$2("Estado",new C.wH(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a9,i)
h=A.a([A.W(A.d7(A.a([q,B.aE,n,h.$2("Expira em",A.f(f?w:"\u2014",i,i,i,i,B.bz,i,i))],o),i,B.a2,i,!1,!1),1),B.V],o)
if(f)h.push(new C.wu("Cancelar cobran\xe7a",j.gb_U(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wu("Nova cobran\xe7a",j.gbae(),!1,!1,i),B.ae,new C.wu("Fechar",new C.bPW(j),!0,!1,i)],o))
else h.push(new C.wu("Mostrar outro QR",j.galG(),!1,j.f,i))
return A.w(h,B.C,B.h,B.j)}}
C.FK.prototype={
R(){return new C.ahk()}}
C.ahk.prototype={
af(){this.ar()
this.Jf()},
Jf(){var x=0,w=A.n(y.H),v=this,u
var $async$Jf=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.cpA(v))
x=2
return A.d(C.cTP(v.a.c),$async$Jf)
case 2:u=e
if(v.c!=null)v.p(new C.cpB(v,u))
return A.l(null,w)}})
return A.m($async$Jf,w)},
aU8(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.oA("",d.c,"pay_request",d.d/100,x,x,new C.cpy(this),!1,new C.cpz(d),B.Wt,x,w,C.dSf(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.Vs(this.aU8(t),u)
x=s?"Pagar":C.dK6(t.a)
if(s)s=D.aJG
else{s=t.a
w=y.p
v=A.a([A.c2(A.Ea(s==="paid"?B.fS:B.o3,3,u,120),u,u),B.V,A.f(C.dK5(s),u,u,u,u,B.jy,B.a4,u),B.bk],w)
if(s==="error")B.e.n(v,A.a([new C.wu("Tentar outra vez",this.gb_V(),!1,!1,u),B.ae,new C.wu("Fechar",new C.cpC(d),!0,!1,u)],w))
else v.push(new C.wu("OK",new C.cpD(d),!1,!1,u))
s=v}return new C.aRg(x,s,u)}}
C.aRg.prototype={
t(d){var x=null,w=A.aO(d,x,y.w).w,v=A.W(A.d_(B.bw,x,B.a1,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cCa(d),x,x,x,x,x,x,!1,B.b0),1),u=y.p,t=A.a([A.c2(A.x(x,x,B.p,x,x,new A.R(F.Ms,x,x,A.a4(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aE,A.G(A.a([A.W(A.f(this.c,x,x,x,x,B.aX,x,x),1),A.j_(B.hy,!1,new C.cCb(d),"Fechar")],u),B.t,B.h,B.j,0,x),B.a_],u)
B.e.n(t,this.d)
return A.hY(!1,B.aS,!0,x,A.w(A.a([v,A.x(x,A.w(t,B.C,B.h,B.I),B.p,x,x,F.Lg,x,x,x,new A.Y(20,10,20,20+w.r.d),x,x,1/0)],u),B.t,B.jl,B.j),B.p,x,0,x,x,x,x,x,B.h0)}}
var z=a.updateTypes(["E<~>()","~()","F(K,lg<Gn>)","~(c)","c(c)"])
C.cQB.prototype={
$1(d){return this.a.$1(A.o(d.e.h(0,"status")))},
$S:143}
C.cAo.prototype={
$0(){var x=this.a
return x.f=x.a4V(0,this.b)},
$S:0}
C.cAp.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a4V(0,this.b),this.c)},
$S:0}
C.cAw.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.c_m
x=y.p
w=A.a([A.G(A.a([A.j_(B.k1,!1,new C.cAv(d),"Voltar")],x),B.t,B.h,B.j,0,null)],x)
v=u.a==="ok"
if(v)B.e.n(w,A.a([B.V,D.ck9,B.bu],x))
else w.push(B.a_)
x=this.a
if(!v)B.e.n(w,x.bfx(u))
else B.e.n(w,x.b_W(u))
return A.d7(w,null,B.Or,null,!1,!1)},
$S:z+2}
C.cAv.prototype={
$0(){return A.ao(this.a,!1).iP()},
$S:0}
C.cAu.prototype={
$0(){var x=this.a
return x.p(new C.cAt(x))},
$S:0}
C.cAt.prototype={
$0(){var x=this.a
return x.d=x.Lx()},
$S:0}
C.cAs.prototype={
$0(){var x=this.a.c
x.toString
return A.ad(x).ag("/u/"+A.o(this.b.r),null,y.X)},
$S:0}
C.cAq.prototype={
$0(){return this.a.S9(this.b,this.c)},
$S:0}
C.cAr.prototype={
$0(){var x=this.a.c
x.toString
return A.ad(x).ag("/cobrar",null,y.X)},
$S:0}
C.bNO.prototype={
$0(){},
$S:0}
C.bPV.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.k.aM(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dk(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bPO.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bPP.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bPQ.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bQ1.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.fW(new A.aa(Date.now(),0,!1)))x.a5C("expired")
else x.p(new C.bQ0())},
$S:53}
C.bQ0.prototype={
$0(){},
$S:0}
C.bQ2.prototype={
$1(d){return this.aFI(d)},
aFI(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.amS(A.S(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.p(J.i(t,"state"),"paid"))s.a5C("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:506}
C.bPU.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bQ_.prototype={
$1(d){var x=null
return new A.f3(D.cbx,D.ceW,A.a([new A.ap(A.cW(B.n8,x,x,new C.bPY(d),x,x),x),new A.ap(A.bH(D.ccJ,new C.bPZ(this.a,d),x),x)],y.p),x)},
$S:19}
C.bPY.prototype={
$0(){return A.ao(this.a,!1).bt()},
$S:0}
C.bPZ.prototype={
$0(){A.ao(this.b,!1).bt()
var x=this.a.c
x.toString
A.ad(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
C.bPM.prototype={
$1(d){var x=null
return new A.f3(D.ceA,D.ce0,A.a([new A.ap(A.cW(D.ceV,x,x,new C.bPK(d),x,x),x),new A.ap(A.bH(D.ccF,new C.bPL(d),x),x)],y.p),x)},
$S:19}
C.bPK.prototype={
$0(){return A.ao(this.a,!1).an(!1)},
$S:0}
C.bPL.prototype={
$0(){return A.ao(this.a,!1).an(!0)},
$S:0}
C.bPN.prototype={
$0(){return this.a.r=null},
$S:0}
C.bPT.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kP(0,B.kl)},
$S:0}
C.bQ3.prototype={
$2(d,e){if(!d)this.a.alF()},
$S:171}
C.bPR.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a4(16),t=A.a4(16)
return A.W(A.bs(x,!0,x,A.hY(!1,B.aS,!0,x,A.fx(!1,t,!0,A.aB(A.c2(w?D.aFf:A.f(d,x,x,x,x,B.n7,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bPS(this.a,d),x,x,x,x,x,x,x),B.p,B.u,0,x,x,new A.fJ(u,D.KZ),x,x,B.di),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a9,x),1)},
$S:122}
C.bPS.prototype={
$0(){return this.a.bfs(this.b)},
$S:0}
C.bPX.prototype={
$2(d,e){var x=null
return A.x(x,A.G(A.a([A.W(A.f(d,x,x,x,x,B.bW,x,x),1),e],y.p),B.t,B.h,B.j,0,x),B.p,x,x,D.Lb,x,x,x,B.cm,x,x,x)},
$S:1445}
C.bPW.prototype={
$0(){var x=this.a.c
x.toString
return A.ao(x,!1).iP()},
$S:0}
C.cpA.prototype={
$0(){return this.a.d=null},
$S:0}
C.cpB.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cpy.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aFZ(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aFZ(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.amS(A.S(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a7(s)
if(J.p(r.h(s,"state"),"paid"))throw A.q(D.aks)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b2s(A.o(t)))
v=A.cTQ(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:152}
C.cpz.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.pa
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.amS(A.S(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.T(r.p(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1446}
C.cpC.prototype={
$0(){return A.hP(this.a,!0)},
$S:0}
C.cpD.prototype={
$0(){return A.hP(this.a,!0)},
$S:0}
C.cCa.prototype={
$0(){return A.hP(this.a,!0)},
$S:0}
C.cCb.prototype={
$0(){return A.hP(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dSf","dK4",4)
var u
w(u=C.adl.prototype,"galG","Sa",0)
v(u,"gbbl","a5C",3)
w(u,"gb_U","DF",0)
w(u,"gbae","apr",1)
w(u,"gb_T","alF",1)
w(C.ahk.prototype,"gb_V","Jf",0)})();(function inheritance(){var x=a.inheritMany
x(A.O,[C.axw,C.a7h,C.aAl,C.Gn])
x(A.bA,[C.cQB,C.bQ1,C.bQ2,C.bQ_,C.bPM,C.bPR,C.cpy])
x(A.F,[C.al1,C.Hx,C.wH,C.wu,C.aRg])
x(A.I,[C.Go,C.DK,C.FK])
x(A.Z,[C.aQy,C.adl,C.ahk])
x(A.bQ,[C.cAo,C.cAp,C.cAv,C.cAu,C.cAt,C.cAs,C.cAq,C.cAr,C.bNO,C.bPV,C.bPO,C.bPP,C.bPQ,C.bQ0,C.bPU,C.bPY,C.bPZ,C.bPK,C.bPL,C.bPN,C.bPT,C.bPS,C.bPW,C.cpA,C.cpB,C.cpz,C.cpC,C.cpD,C.cCa,C.cCb])
x(A.cA,[C.cAw,C.bQ3,C.bPX])})()
A.bC(b.typeUniverse,JSON.parse('{"al1":{"F":[],"e":[],"h":[]},"Hx":{"F":[],"e":[],"h":[]},"Go":{"I":[],"e":[],"h":[]},"aQy":{"Z":["Go"]},"wH":{"F":[],"e":[],"h":[]},"wu":{"F":[],"e":[],"h":[]},"DK":{"I":[],"e":[],"h":[]},"adl":{"Z":["DK"]},"FK":{"I":[],"e":[],"h":[]},"ahk":{"Z":["FK"]},"aRg":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cM"),E:x("r<aAl>"),s:x("r<c>"),p:x("r<e>"),P:x("a5<c,@>"),f:x("a5<@,@>"),w:x("dE"),K:x("O"),y:x("a7h"),m:x("oB"),k:x("+(c,br)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,axw?)"),A:x("Gn"),N:x("c"),v:x("aW<Gn>"),q:x("di"),x:x("B"),z:x("@"),g:x("t<@>?"),X:x("O?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.KZ=new A.be(B.bi,0.5,B.ai,-1)
D.agm=new A.dM(D.KZ,B.ab,B.ab,B.ab)
D.Lb=new A.R(null,null,D.agm,null,null,null,B.z)
D.aks=new A.DP("invalid_state")
D.at7=new A.Y(14,18,14,18)
D.aD4=new A.b5(57483,"HeroiconsSolid",null,!1)
D.aFf=new A.aY(D.aD4,22,B.y,null,null,null)
D.aGr=new A.dD(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aJ,null,null,B.aJ,B.aJ,!0,null,null,null,null)
D.c_0=new A.l3(40,40,20,B.u,0,null)
D.bZU=new A.l3(null,32,12,B.u,1,null)
D.aAQ=new A.bt(1,B.ak,D.bZU,null)
D.bxE=x([D.c_0,B.a6,D.aAQ],y.p)
D.bVT=new A.kz(B.bB,B.h,B.j,B.t,null,B.c5,null,0,D.bxE,null)
D.bZV=new A.l3(null,120,22,B.u,1,null)
D.c__=new A.l3(null,56,22,B.u,2,null)
D.c_2=new A.l3(null,52,26,B.u,2,null)
D.aJG=x([D.bVT,B.bu,D.bZV,B.V,D.c__,B.a_,D.c_2],y.p)
D.byt=x(["1","2","3"],y.s)
D.bxb=x(["4","5","6"],y.s)
D.bv_=x(["7","8","9"],y.s)
D.b7W=x(["00","0","del"],y.s)
D.bD9=x([D.byt,D.bxb,D.bv_,D.b7W],A.C("r<t<c>>"))
D.a2J=new C.a7h("error",null,"",0,null)
D.bSf=new A.T("Cancelado",!1)
D.bSo=new A.T("Expirou",!1)
D.bTN=new A.T("\xc0 espera\u2026",!1)
D.bUm=new A.bT(I.l3,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bUO=new A.bT(B.fV,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bV2=new A.bT(B.oq,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bV6=new A.bT(B.Ex,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bAh=x([],y.E)
D.HL=new C.Gn("error",null,null,null,D.bAh,"entry",null)
D.avu=new A.nK(B.fS,150,3,null,null)
D.ak4=new A.eq(B.H,null,null,D.avu,null)
D.bZy=new A.bI(null,214,D.ak4,null)
D.c_m=new A.yI(!1,3,null)
D.c3F=new A.P(!0,B.y,null,null,null,null,44,B.D,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c7W=new A.P(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cb5=new A.D("Leste o QR agora",null,B.J,null,null,null,null,null,null,null)
D.cbj=new A.D("O qu\xea",null,B.J,null,null,null,null,null,null,null)
D.cbx=new A.D("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.cbD=new A.D("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.ko,null,null,null,null,null,null,null)
D.ccF=new A.D("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.ccJ=new A.D("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.cdw=new A.D("Ver perfil",null,B.tt,null,null,null,null,null,null,null)
D.ce0=new A.D("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.ceA=new A.D("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.ceV=new A.D("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.ceW=new A.D("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cfj=new A.D("Cobrar",null,B.lC,null,null,null,null,null,null,null)
D.ck9=new A.D("Quem \xe9",null,B.hN,null,null,null,null,null,null,null)
D.csY=new C.wH("Verificado",!0,null)
D.adK=new C.wH("Por registar",!1,null)
D.csZ=new C.wH("Sem bilhete pago",!1,null)
D.ct_=new C.wH("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e2s","d0i",()=>{var w=A.a4(16)
return A.dw3(A.aX(B.bi,0.5),w,null,B.u,null,null,B.z)})})()};
(a=>{a["bXz0u28Pv5OS8qD+FIHCfK766AI="]=a.current})($__dart_deferred_initializers__);