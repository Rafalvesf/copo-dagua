((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cOg(d,e){return C.dRF(d,e)},
dRF(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cOg=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aG("create_pay_request",A.S(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cOg)
case 7:s=g
r=y.f
if(r.b(s)&&J.p(J.i(s,"result"),"ok")){r=A.o(J.i(s,"id"))
q=A.o(J.i(s,"code"))
p=A.cR(A.o(J.i(s,"expires_at")))
p=p==null?null:p.cZ()
if(p==null)p=new A.aa(Date.now(),0,!1).dj(6e8)
v=new A.ZM(null,new C.axu(r,q,p))
x=1
break}r=r.b(s)?A.o(J.i(s,"result")):"error"
v=new A.ZM(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.ZM("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cOg,w)},
cNr(d){return C.dQX(d)},
dQX(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cNr=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.Q().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aG("cancel_pay_request",A.S(["p_id",d],y.N,s),s),$async$cNr)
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
return A.m($async$cNr,w)},
dTH(d,e){var x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.ML(0,"pay-request-"+d,B.yS).OE(new C.cQz(e),B.Hn,new G.FV(H.yD,"id",d),"public","pay_requests").Qs(0)},
cTM(d){return C.dUV(d)},
dUV(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cTM=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aG("pay_request_info",A.S(["p_code",d],y.N,q),q),$async$cTM)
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
v=new C.a7f(r,q,p,o,n)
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
return A.m($async$cTM,w)},
amQ(d){return C.dS5(d)},
dS5(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$amQ=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f5("event-pay",d),$async$amQ)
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
return A.m($async$amQ,w)},
axu:function axu(d,e,f){this.a=d
this.b=e
this.c=f},
cQz:function cQz(d){this.a=d},
a7f:function a7f(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cYA(d){return C.dVH(d)},
dVH(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cYA=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aG("scan_qr",A.S(["p_token",b0],y.N,o),o),$async$cYA)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.HK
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
J.bc(r,new C.aAj(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.y(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dL(p)
p=p===!0?"entry":"profile"}k=A.y(J.i(s,"profile_id"))
v=new C.Gl(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cH){v=D.HK
x=1
break}else{v=D.HK
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cYA,w)},
aY6(d,e){return C.dVG(d,e)},
dVG(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aY6=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.Q().b
p===$&&A.b()
x=10
return A.d(p.aG("scan_booking_arrival",A.S(["p_scan",d,"p_booking",e.c],r,q),q),$async$aY6)
case 10:o=g
x=8
break
case 9:p=$.Q().b
p===$&&A.b()
x=11
return A.d(p.aG("scan_check_in",A.S(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aY6)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.ZK(null,"error")
x=1
break}r=A.o(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cR(A.o(q==null?"":q))
q=q==null?null:q.cZ()
v=new A.ZK(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.ZK(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aY6,w)},
aAj:function aAj(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Gl:function Gl(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d5J(d){return B.f.aP(B.k.k(A.fZ(d)),2,"0")+":"+B.f.aP(B.k.k(A.fH(d)),2,"0")},
dfz(d){return new C.Gm(d,null)},
dwb(){return new C.DI(null)},
dCR(d){return new C.FI(d,null)},
dJY(d){var x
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
default:x=A.aXL(d)
break}return x},
dK_(d){var x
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
dJZ(d){var x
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
al_:function al_(d,e){this.c=d
this.a=e},
Hv:function Hv(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Gm:function Gm(d,e){this.c=d
this.a=e},
aQw:function aQw(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cAn:function cAn(d,e){this.a=d
this.b=e},
cAo:function cAo(d,e,f){this.a=d
this.b=e
this.c=f},
cAv:function cAv(d){this.a=d},
cAu:function cAu(d){this.a=d},
cAt:function cAt(d){this.a=d},
cAs:function cAs(d){this.a=d},
cAr:function cAr(d,e){this.a=d
this.b=e},
cAp:function cAp(d,e,f){this.a=d
this.b=e
this.c=f},
cAq:function cAq(d){this.a=d},
wG:function wG(d,e,f){this.c=d
this.d=e
this.a=f},
wt:function wt(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bNO:function bNO(){},
DI:function DI(d){this.a=d},
adj:function adj(d){var _=this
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
FI:function FI(d,e){this.c=d
this.a=e},
ahi:function ahi(){this.c=this.a=this.d=null},
cpz:function cpz(d){this.a=d},
cpA:function cpA(d,e){this.a=d
this.b=e},
cpx:function cpx(d){this.a=d},
cpy:function cpy(d){this.a=d},
cpB:function cpB(d){this.a=d},
cpC:function cpC(d){this.a=d},
aRe:function aRe(d,e,f){this.c=d
this.d=e
this.a=f},
cC9:function cC9(d){this.a=d},
cCa:function cCa(d){this.a=d}},D,I,K,L,F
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
C.axu.prototype={}
C.a7f.prototype={}
C.aAj.prototype={}
C.Gl.prototype={
gaq(d){return this.c}}
C.al_.prototype={
t(d){var x=null
return A.x(x,this.c,B.p,x,x,$.d0f(),x,x,x,B.cI,x,x,x)}}
C.Hv.prototype={
t(d){var x=null,w=A.a([A.W(A.f(this.c,x,x,x,x,B.bW,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.f(v,x,x,x,x,B.bz,x,x))
v=this.e
if(v!=null)w.push(v)
return A.x(x,A.G(w,B.t,B.h,B.j,0,x),B.p,x,x,D.La,x,x,x,B.ex,x,x,x)}}
C.Gm.prototype={
P(){return new C.aQw(A.H(y.N,y.R))}}
C.aQw.prototype={
Lw(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$Lw=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cYA(u.a.c),$async$Lw)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ad(t).GV("/u/"+A.o(s),null,y.X)
v=new A.aW($.aZ,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Lw,w)},
a4U(d,e){var x=e.c
return x==null?"e"+e.b:x},
S8(d,e){return this.aWz(d,e)},
aWz(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$S8=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cAn(u,e))
t=d.b
t.toString
x=3
return A.d(C.aY6(t,e),$async$S8)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cAo(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$S8,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.Lw()
return A.cE(null,B.br,A.bK(!0,A.atc(new C.cAv(x),w,y.A),null,B.a2,!0),!0,null)},
bfv(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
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
q=A.a([B.ls,A.b2(r,o?B.Z:B.hh,p,p,96),B.a_,A.f(v,p,p,p,p,B.hN,B.a4,p),B.M,A.f(u,p,p,p,p,D.c7V,B.a4,p)],x)
if(o)B.e.n(q,A.a([B.cQ,new A.ap(A.bH(B.tB,new C.cAt(this),p),p)],x))
return q},
b_U(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.G(A.a([new A.cd(r,44,d.d,!1,!0,s),B.a6,A.W(A.w(A.a([A.f(r,s,s,s,s,B.kq,s,s),D.cb4],x),B.G,B.h,B.j),1),B.aa,D.csX],x),B.t,B.h,B.j,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.V,new A.df(B.bc,s,s,A.aB(new A.ap(A.hA(D.cdv,new C.cAr(this,d),A.hm(s,s,B.u,s,s,s,s,s,s,B.y,s,s,B.cf,s,B.ag,B.b9,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.al_(A.w(w,B.C,B.h,B.j),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bu,D.cbC],x))
else for(t=0;t<v.length;v.length===u||(0,A.J)(v),++t)B.e.n(w,this.b86(0,d,v[t]))
return w},
b86(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a4U(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
if(q!=null)r.push(new A.N(B.m6,A.f(B.cd[A.dW(q)-1]+" "+A.aw(q)+" "+B.b_[A.ak(q)-1],n,n,n,n,B.J,n,n),n))
r.push(B.ae)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.Hv("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.Hv("Pessoas",A.o(p),n,n))
q.push(new C.Hv("Chegada",n,v?new C.wG("Registada \xe0s "+C.d5J(w),!0,n):D.adK,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wG(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.csY
p=v?new C.wG("Registada \xe0s "+C.d5J(w),!0,n):D.adK
B.e.n(r,A.a([new C.Hv("Bilhete",n,q,n),new C.Hv("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.N(B.jV,A.f(t,n,n,n,n,B.kp,n,n),n))
i=A.a([B.bu,i,B.an,new C.al_(A.w(r,B.C,B.h,B.j),n)],x)
if(s||k)i.push(B.V)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cAp(o,e,f):n
if(r===m)r=B.zj
else r=A.f(k?"Registar chegada":"Registar entrada",n,n,n,n,B.lB,n,n)
t.push(A.W(A.aB(new A.ap(A.bH(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.af)
x.push(A.W(A.aB(new A.ap(A.hA(D.cfh,new C.cAq(o),A.hm(n,n,B.u,n,n,n,n,n,n,B.y,n,n,n,n,B.ag,B.b9,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.G(t,B.t,B.h,B.j,0,n))
return i}}
C.wG.prototype={
t(d){var x=null,w=this.d,v=w?B.dO:B.eN,u=A.a4(999)
return A.x(x,A.f(this.c,x,x,x,x,A.aJ(x,x,w?B.dQ:B.ca,x,x,x,x,x,x,x,x,12,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.p,x,x,new A.R(v,x,x,u,x,x,B.z),x,x,x,B.dT,x,x,x)}}
C.wt.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.lr:A.f(x.c,w,w,w,w,B.eZ,w,w)
if(x.e)v=new A.ap(A.hA(u,x.d,A.hm(w,w,B.u,w,w,w,w,w,w,B.y,w,w,w,w,B.ag,B.b9,w,w,w,w)),w)
else{v=v?new C.bNO():x.d
v=new A.ap(A.bH(u,v,A.cc(B.R,B.y.ck(0.35),B.u,B.u,w,w,B.ag,w,w,w)),w)}return A.aB(v,52,1/0)}}
C.DI.prototype={
P(){return new C.adj(new A.aM(B.av,$.ac()))}}
C.adj.prototype={
m(){this.VB()
var x=this.e
x.a0$=$.ac()
x.X$=0
this.a8()},
VB(){var x,w=this,v=w.y
if(v!=null){x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.yf(v)}w.y=null
v=w.z
if(v!=null)v.aL(0)
v=w.Q
if(v!=null)v.aL(0)},
bfq(d){this.p(new C.bPV(this,d))},
S9(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$S9=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bPO(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cOg(s,t.length===0?null:t),$async$S9)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bPP(u))
q=r.b
if(q==null){s=r.a
v=u.bkM(s==null?"error":s)
x=1
break}u.p(new C.bPQ(u,q))
u.box(q)
case 1:return A.l(v,w)}})
return A.m($async$S9,w)},
box(d){var x=this
x.VB()
x.y=C.dTH(d.a,x.gbbj())
x.z=A.q8(B.hV,new C.bQ1(x,d))
x.Q=A.q8(B.vd,new C.bQ2(x,d))},
a5B(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bPU(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aL(0)
x=w.Q
if(x!=null)x.aL(0)}},
bkM(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hh(!0,new C.bQ_(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.O(y.q).f.a3(A.c1(w,w,w,w,w,B.x,w,A.f(x,w,w,w,w,w,w,w),w,B.T,w,w,w,w,w,w,w,w,w,w))},
DD(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$DD=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.hh(!0,new C.bPM(),t,y.x),$async$DD)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cNr(s.a),$async$DD)
case 6:if(u.c==null){x=1
break}case 4:u.VB()
u.p(new C.bPN(u))
case 1:return A.l(v,w)}})
return A.m($async$DD,w)},
apr(){this.VB()
this.p(new C.bPT(this))},
alE(){var x,w=this
if(w.r!=null)if(w.w==="open")w.DD()
else w.apr()
else{x=w.c
x.toString
A.ao(x,!1).iP()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.iZ(B.k1,!1,x.gb_R(),"Voltar"),s=A.f(u?"Cobrar":"QR para pagar",w,w,w,w,B.hN,w,w)
return A.bqq(u,A.cE(w,B.br,A.bK(!0,new A.N(K.Oo,A.w(A.a([new A.df(B.bc,w,w,t,w),B.V,s,B.bu,A.W(u?x.b8g():x.bfT(v),1)],y.p),B.C,B.h,B.j),w),w,B.a2,!0),!0,w),new C.bQ3(x),y.K)},
b8g(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bPR(o),j=$.d0f(),i=y.p
j=A.x(n,A.w(A.a([A.f(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.J,B.a4,n),B.ae,A.bs(n,n,n,A.f(E.cOI(m),n,n,n,n,D.c3E,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a9,n)],i),B.t,B.h,B.j),B.p,n,n,j,n,n,n,D.at7,n,n,n)
m=A.a4(999)
x=A.aX(B.bi,0.5)
m=A.a([j,B.ae,A.x(n,A.G(A.a([D.cbi,B.af,A.W(A.cu(n,B.a7,!1,n,!0,B.x,n,A.cz(),o.e,n,n,n,n,n,2,D.aGr,B.a1,!0,n,!0,n,!1,n,B.aF,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.aq,n,n,n,n,n,n,n,n,n,n,n,B.lA,!0,B.az,n,B.hL,n,n,n,n),1)],i),B.t,B.h,B.j,0,n),B.p,n,n,new A.R(B.u,n,x,m,n,n,B.z),n,44,n,B.cf,n,n,n)],i)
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
return A.w(A.a([m,B.V,new C.wt("Mostrar o QR para pagar",l?o.galF():n,!1,j,n)],i),B.C,B.h,B.j)},
bfT(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.cf(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.k.aM(h,1e6)
w=""+B.k.aM(x,60)+":"+B.f.aP(B.k.k(B.k.aD(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.T("Pago \xe0s "+C.d5J(h==null?new A.aa(Date.now(),0,!1):h),!0)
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
q=A.my(q,!1).a_(0,$.b8(),y.D).b
p=q==null?i:q.x
q=$.d0f()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.f(B.f.B(p),i,i,i,i,B.kq,B.a4,i))
n.push(new A.N(B.m6,A.f(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.J,B.a4,i),i))
n.push(B.V)
if(g)n.push(D.bZy)
else{m=A.a4(16)
l=A.aX(B.bi,0.5)
k=f?1:0.15
n.push(A.x(i,A.fh(A.bs2(B.u,A.jV("/pagar/"+d.b),B.yI,B.yJ,B.a2,"QR para pagar "+E.cOI(j.d),186),k),B.p,i,i,new A.R(B.u,i,l,m,i,i,B.z),i,i,i,B.cI,i,i,i))}n.push(B.V)
n.push(A.f(E.cOI(j.d),i,i,i,i,B.hN,i,i))
n.push(B.aC)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.f(m,i,i,i,i,B.J,B.a4,i))
if(f)B.e.n(n,A.a([B.ae,D.csZ],o))
q=A.x(i,A.w(n,B.t,B.h,B.j),B.p,i,i,q,i,i,i,B.cI,i,i,i)
n=A.bs(i,i,i,h.$2("Estado",new C.wG(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a9,i)
h=A.a([A.W(A.d7(A.a([q,B.aE,n,h.$2("Expira em",A.f(f?w:"\u2014",i,i,i,i,B.bz,i,i))],o),i,B.a2,i,!1,!1),1),B.V],o)
if(f)h.push(new C.wt("Cancelar cobran\xe7a",j.gb_S(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wt("Nova cobran\xe7a",j.gbac(),!1,!1,i),B.ae,new C.wt("Fechar",new C.bPW(j),!0,!1,i)],o))
else h.push(new C.wt("Mostrar outro QR",j.galF(),!1,j.f,i))
return A.w(h,B.C,B.h,B.j)}}
C.FI.prototype={
P(){return new C.ahi()}}
C.ahi.prototype={
af(){this.ar()
this.Je()},
Je(){var x=0,w=A.n(y.H),v=this,u
var $async$Je=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.cpz(v))
x=2
return A.d(C.cTM(v.a.c),$async$Je)
case 2:u=e
if(v.c!=null)v.p(new C.cpA(v,u))
return A.l(null,w)}})
return A.m($async$Je,w)},
aU6(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.oA("",d.c,"pay_request",d.d/100,x,x,new C.cpx(this),!1,new C.cpy(d),B.Ws,x,w,C.dS8(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.Vq(this.aU6(t),u)
x=s?"Pagar":C.dK_(t.a)
if(s)s=D.aJG
else{s=t.a
w=y.p
v=A.a([A.c2(A.E8(s==="paid"?B.fS:B.o3,3,u,120),u,u),B.V,A.f(C.dJZ(s),u,u,u,u,B.jy,B.a4,u),B.bk],w)
if(s==="error")B.e.n(v,A.a([new C.wt("Tentar outra vez",this.gb_T(),!1,!1,u),B.ae,new C.wt("Fechar",new C.cpB(d),!0,!1,u)],w))
else v.push(new C.wt("OK",new C.cpC(d),!1,!1,u))
s=v}return new C.aRe(x,s,u)}}
C.aRe.prototype={
t(d){var x=null,w=A.aO(d,x,y.w).w,v=A.W(A.d_(B.bw,x,B.a1,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cC9(d),x,x,x,x,x,x,!1,B.b0),1),u=y.p,t=A.a([A.c2(A.x(x,x,B.p,x,x,new A.R(F.Mr,x,x,A.a4(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aE,A.G(A.a([A.W(A.f(this.c,x,x,x,x,B.aX,x,x),1),A.iZ(B.hy,!1,new C.cCa(d),"Fechar")],u),B.t,B.h,B.j,0,x),B.a_],u)
B.e.n(t,this.d)
return A.hY(!1,B.aS,!0,x,A.w(A.a([v,A.x(x,A.w(t,B.C,B.h,B.I),B.p,x,x,F.Lf,x,x,x,new A.Y(20,10,20,20+w.r.d),x,x,1/0)],u),B.t,B.jl,B.j),B.p,x,0,x,x,x,x,x,B.h0)}}
var z=a.updateTypes(["E<~>()","~()","F(K,lh<Gl>)","~(c)","c(c)"])
C.cQz.prototype={
$1(d){return this.a.$1(A.o(d.e.h(0,"status")))},
$S:146}
C.cAn.prototype={
$0(){var x=this.a
return x.f=x.a4U(0,this.b)},
$S:0}
C.cAo.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a4U(0,this.b),this.c)},
$S:0}
C.cAv.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.c_m
x=y.p
w=A.a([A.G(A.a([A.iZ(B.k1,!1,new C.cAu(d),"Voltar")],x),B.t,B.h,B.j,0,null)],x)
v=u.a==="ok"
if(v)B.e.n(w,A.a([B.V,D.ck7,B.bu],x))
else w.push(B.a_)
x=this.a
if(!v)B.e.n(w,x.bfv(u))
else B.e.n(w,x.b_U(u))
return A.d7(w,null,B.Oq,null,!1,!1)},
$S:z+2}
C.cAu.prototype={
$0(){return A.ao(this.a,!1).iP()},
$S:0}
C.cAt.prototype={
$0(){var x=this.a
return x.p(new C.cAs(x))},
$S:0}
C.cAs.prototype={
$0(){var x=this.a
return x.d=x.Lw()},
$S:0}
C.cAr.prototype={
$0(){var x=this.a.c
x.toString
return A.ad(x).ag("/u/"+A.o(this.b.r),null,y.X)},
$S:0}
C.cAp.prototype={
$0(){return this.a.S8(this.b,this.c)},
$S:0}
C.cAq.prototype={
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
if(x.w==="open"&&!this.b.c.fW(new A.aa(Date.now(),0,!1)))x.a5B("expired")
else x.p(new C.bQ0())},
$S:53}
C.bQ0.prototype={
$0(){},
$S:0}
C.bQ2.prototype={
$1(d){return this.aFG(d)},
aFG(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.amQ(A.S(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.p(J.i(t,"state"),"paid"))s.a5B("paid")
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
return new A.f2(D.cbw,D.ceV,A.a([new A.ap(A.cW(B.n8,x,x,new C.bPY(d),x,x),x),new A.ap(A.bH(D.ccI,new C.bPZ(this.a,d),x),x)],y.p),x)},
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
return new A.f2(D.cez,D.ce_,A.a([new A.ap(A.cW(D.ceU,x,x,new C.bPK(d),x,x),x),new A.ap(A.bH(D.ccE,new C.bPL(d),x),x)],y.p),x)},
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
$2(d,e){if(!d)this.a.alE()},
$S:174}
C.bPR.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a4(16),t=A.a4(16)
return A.W(A.bs(x,!0,x,A.hY(!1,B.aS,!0,x,A.fx(!1,t,!0,A.aB(A.c2(w?D.aFf:A.f(d,x,x,x,x,B.n7,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bPS(this.a,d),x,x,x,x,x,x,x),B.p,B.u,0,x,x,new A.fJ(u,D.KY),x,x,B.di),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a9,x),1)},
$S:128}
C.bPS.prototype={
$0(){return this.a.bfq(this.b)},
$S:0}
C.bPX.prototype={
$2(d,e){var x=null
return A.x(x,A.G(A.a([A.W(A.f(d,x,x,x,x,B.bW,x,x),1),e],y.p),B.t,B.h,B.j,0,x),B.p,x,x,D.La,x,x,x,B.cm,x,x,x)},
$S:1444}
C.bPW.prototype={
$0(){var x=this.a.c
x.toString
return A.ao(x,!1).iP()},
$S:0}
C.cpz.prototype={
$0(){return this.a.d=null},
$S:0}
C.cpA.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cpx.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aFX(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aFX(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.amQ(A.S(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a7(s)
if(J.p(r.h(s,"state"),"paid"))throw A.q(D.aks)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b2r(A.o(t)))
v=A.cTN(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:139}
C.cpy.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.pa
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.amQ(A.S(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.T(r.p(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1445}
C.cpB.prototype={
$0(){return A.hP(this.a,!0)},
$S:0}
C.cpC.prototype={
$0(){return A.hP(this.a,!0)},
$S:0}
C.cC9.prototype={
$0(){return A.hP(this.a,!0)},
$S:0}
C.cCa.prototype={
$0(){return A.hP(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dS8","dJY",4)
var u
w(u=C.adj.prototype,"galF","S9",0)
v(u,"gbbj","a5B",3)
w(u,"gb_S","DD",0)
w(u,"gbac","apr",1)
w(u,"gb_R","alE",1)
w(C.ahi.prototype,"gb_T","Je",0)})();(function inheritance(){var x=a.inheritMany
x(A.P,[C.axu,C.a7f,C.aAj,C.Gl])
x(A.bA,[C.cQz,C.bQ1,C.bQ2,C.bQ_,C.bPM,C.bPR,C.cpx])
x(A.F,[C.al_,C.Hv,C.wG,C.wt,C.aRe])
x(A.I,[C.Gm,C.DI,C.FI])
x(A.Z,[C.aQw,C.adj,C.ahi])
x(A.bQ,[C.cAn,C.cAo,C.cAu,C.cAt,C.cAs,C.cAr,C.cAp,C.cAq,C.bNO,C.bPV,C.bPO,C.bPP,C.bPQ,C.bQ0,C.bPU,C.bPY,C.bPZ,C.bPK,C.bPL,C.bPN,C.bPT,C.bPS,C.bPW,C.cpz,C.cpA,C.cpy,C.cpB,C.cpC,C.cC9,C.cCa])
x(A.cA,[C.cAv,C.bQ3,C.bPX])})()
A.bC(b.typeUniverse,JSON.parse('{"al_":{"F":[],"e":[],"h":[]},"Hv":{"F":[],"e":[],"h":[]},"Gm":{"I":[],"e":[],"h":[]},"aQw":{"Z":["Gm"]},"wG":{"F":[],"e":[],"h":[]},"wt":{"F":[],"e":[],"h":[]},"DI":{"I":[],"e":[],"h":[]},"adj":{"Z":["DI"]},"FI":{"I":[],"e":[],"h":[]},"ahi":{"Z":["FI"]},"aRe":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cM"),E:x("r<aAj>"),s:x("r<c>"),p:x("r<e>"),P:x("a5<c,@>"),f:x("a5<@,@>"),w:x("dE"),K:x("P"),y:x("a7f"),m:x("oB"),k:x("+(c,br)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,axu?)"),A:x("Gl"),N:x("c"),v:x("aW<Gl>"),q:x("di"),x:x("B"),z:x("@"),g:x("t<@>?"),X:x("P?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.KY=new A.be(B.bi,0.5,B.ai,-1)
D.agm=new A.dM(D.KY,B.ab,B.ab,B.ab)
D.La=new A.R(null,null,D.agm,null,null,null,B.z)
D.aks=new A.DN("invalid_state")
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
D.a2J=new C.a7f("error",null,"",0,null)
D.bSf=new A.T("Cancelado",!1)
D.bSo=new A.T("Expirou",!1)
D.bTN=new A.T("\xc0 espera\u2026",!1)
D.bUm=new A.bT(I.l3,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bUO=new A.bT(B.fV,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bV2=new A.bT(B.oq,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bV6=new A.bT(B.Ex,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bAg=x([],y.E)
D.HK=new C.Gl("error",null,null,null,D.bAg,"entry",null)
D.avu=new A.nJ(B.fS,150,3,null,null)
D.ak4=new A.eq(B.H,null,null,D.avu,null)
D.bZy=new A.bI(null,214,D.ak4,null)
D.c_m=new A.yH(!1,3,null)
D.c3E=new A.O(!0,B.y,null,null,null,null,44,B.D,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c7V=new A.O(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cb4=new A.D("Leste o QR agora",null,B.J,null,null,null,null,null,null,null)
D.cbi=new A.D("O qu\xea",null,B.J,null,null,null,null,null,null,null)
D.cbw=new A.D("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.cbC=new A.D("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.ko,null,null,null,null,null,null,null)
D.ccE=new A.D("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.ccI=new A.D("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.cdv=new A.D("Ver perfil",null,B.tt,null,null,null,null,null,null,null)
D.ce_=new A.D("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cez=new A.D("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.ceU=new A.D("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.ceV=new A.D("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cfh=new A.D("Cobrar",null,B.lB,null,null,null,null,null,null,null)
D.ck7=new A.D("Quem \xe9",null,B.hN,null,null,null,null,null,null,null)
D.csX=new C.wG("Verificado",!0,null)
D.adK=new C.wG("Por registar",!1,null)
D.csY=new C.wG("Sem bilhete pago",!1,null)
D.csZ=new C.wG("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e2l","d0f",()=>{var w=A.a4(16)
return A.dvX(A.aX(B.bi,0.5),w,null,B.u,null,null,B.z)})})()};
(a=>{a["WvipG6Ani88A620VhhVjoyk5L9A="]=a.current})($__dart_deferred_initializers__);