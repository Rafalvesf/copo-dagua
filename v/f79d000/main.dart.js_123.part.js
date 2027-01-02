((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cOU(d,e){return C.dSt(d,e)},
dSt(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cOU=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aG("create_pay_request",A.S(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cOU)
case 7:s=g
r=y.f
if(r.b(s)&&J.p(J.i(s,"result"),"ok")){r=A.o(J.i(s,"id"))
q=A.o(J.i(s,"code"))
p=A.cR(A.o(J.i(s,"expires_at")))
p=p==null?null:p.cZ()
if(p==null)p=new A.aa(Date.now(),0,!1).dj(6e8)
v=new A.ZU(null,new C.axE(r,q,p))
x=1
break}r=r.b(s)?A.o(J.i(s,"result")):"error"
v=new A.ZU(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.ZU("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cOU,w)},
cO4(d){return C.dRL(d)},
dRL(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cO4=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.Q().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aG("cancel_pay_request",A.S(["p_id",d],y.N,s),s),$async$cO4)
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
return A.m($async$cO4,w)},
dUv(d,e){var x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.MP(0,"pay-request-"+d,B.yX).OI(new C.cRc(e),B.Ho,new G.G3(H.yI,"id",d),"public","pay_requests").Qw(0)},
cUq(d){return C.dVJ(d)},
dVJ(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cUq=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aG("pay_request_info",A.S(["p_code",d],y.N,q),q),$async$cUq)
case 7:s=f
if(!y.f.b(s)){v=D.a2O
x=1
break}r=A.o(J.i(s,"result"))
q=A.y(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.o(p==null?"":p)
o=A.ay(J.i(s,"amount_cents"))
o=o==null?null:B.l.G(o)
if(o==null)o=0
n=A.y(J.i(s,"description"))
v=new C.a7l(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a2O
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cUq,w)},
amX(d){return C.dSU(d)},
dSU(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$amX=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f5("event-pay",d),$async$amX)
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
return A.m($async$amX,w)},
axE:function axE(d,e,f){this.a=d
this.b=e
this.c=f},
cRc:function cRc(d){this.a=d},
a7l:function a7l(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cZi(d){return C.dWv(d)},
dWv(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cZi=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aG("scan_qr",A.S(["p_token",b0],y.N,o),o),$async$cZi)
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
J.bc(r,new C.aAt(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.y(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dL(p)
p=p===!0?"entry":"profile"}k=A.y(J.i(s,"profile_id"))
v=new C.Gu(o,n,m,l,r,p,k)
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
return A.m($async$cZi,w)},
aYg(d,e){return C.dWu(d,e)},
dWu(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aYg=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.Q().b
p===$&&A.b()
x=10
return A.d(p.aG("scan_booking_arrival",A.S(["p_scan",d,"p_booking",e.c],r,q),q),$async$aYg)
case 10:o=g
x=8
break
case 9:p=$.Q().b
p===$&&A.b()
x=11
return A.d(p.aG("scan_check_in",A.S(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aYg)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.ZS(null,"error")
x=1
break}r=A.o(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cR(A.o(q==null?"":q))
q=q==null?null:q.cZ()
v=new A.ZS(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.ZS(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aYg,w)},
aAt:function aAt(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Gu:function Gu(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d6p(d){return B.f.aP(B.k.k(A.fZ(d)),2,"0")+":"+B.f.aP(B.k.k(A.fH(d)),2,"0")},
dgi(d){return new C.Gv(d,null)},
dwV(){return new C.DO(null)},
dDC(d){return new C.FR(d,null)},
dKK(d){var x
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
default:x=A.aXV(d)
break}return x},
dKM(d){var x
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
dKL(d){var x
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
al6:function al6(d,e){this.c=d
this.a=e},
HE:function HE(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Gv:function Gv(d,e){this.c=d
this.a=e},
aQG:function aQG(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cB_:function cB_(d,e){this.a=d
this.b=e},
cB0:function cB0(d,e,f){this.a=d
this.b=e
this.c=f},
cB7:function cB7(d){this.a=d},
cB6:function cB6(d){this.a=d},
cB5:function cB5(d){this.a=d},
cB4:function cB4(d){this.a=d},
cB3:function cB3(d,e){this.a=d
this.b=e},
cB1:function cB1(d,e,f){this.a=d
this.b=e
this.c=f},
cB2:function cB2(d){this.a=d},
wJ:function wJ(d,e,f){this.c=d
this.d=e
this.a=f},
wv:function wv(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bNZ:function bNZ(){},
DO:function DO(d){this.a=d},
adq:function adq(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bQ5:function bQ5(d,e){this.a=d
this.b=e},
bPZ:function bPZ(d){this.a=d},
bQ_:function bQ_(d){this.a=d},
bQ0:function bQ0(d,e){this.a=d
this.b=e},
bQc:function bQc(d,e){this.a=d
this.b=e},
bQb:function bQb(){},
bQd:function bQd(d,e){this.a=d
this.b=e},
bQ4:function bQ4(d,e){this.a=d
this.b=e},
bQa:function bQa(d){this.a=d},
bQ8:function bQ8(d){this.a=d},
bQ9:function bQ9(d,e){this.a=d
this.b=e},
bPX:function bPX(){},
bPV:function bPV(d){this.a=d},
bPW:function bPW(d){this.a=d},
bPY:function bPY(d){this.a=d},
bQ3:function bQ3(d){this.a=d},
bQe:function bQe(d){this.a=d},
bQ1:function bQ1(d){this.a=d},
bQ2:function bQ2(d,e){this.a=d
this.b=e},
bQ7:function bQ7(){},
bQ6:function bQ6(d){this.a=d},
FR:function FR(d,e){this.c=d
this.a=e},
ahp:function ahp(){this.c=this.a=this.d=null},
cqb:function cqb(d){this.a=d},
cqc:function cqc(d,e){this.a=d
this.b=e},
cq9:function cq9(d){this.a=d},
cqa:function cqa(d){this.a=d},
cqd:function cqd(d){this.a=d},
cqe:function cqe(d){this.a=d},
aRo:function aRo(d,e,f){this.c=d
this.d=e
this.a=f},
cCM:function cCM(d){this.a=d},
cCN:function cCN(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[84]
G=c[120]
H=c[226]
C=a.updateHolder(c[14],C)
D=c[277]
I=c[216]
K=c[278]
L=c[56]
F=c[279]
C.axE.prototype={}
C.a7l.prototype={}
C.aAt.prototype={}
C.Gu.prototype={
gaq(d){return this.c}}
C.al6.prototype={
t(d){var x=null
return A.x(x,this.c,B.p,x,x,$.d0X(),x,x,x,B.cu,x,x,x)}}
C.HE.prototype={
t(d){var x=null,w=A.a([A.V(A.f(this.c,x,x,x,x,B.bW,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.f(v,x,x,x,x,B.bz,x,x))
v=this.e
if(v!=null)w.push(v)
return A.x(x,A.G(w,B.t,B.h,B.j,0,x),B.p,x,x,D.Ld,x,x,x,B.ey,x,x,x)}}
C.Gv.prototype={
R(){return new C.aQG(A.H(y.N,y.R))}}
C.aQG.prototype={
Lz(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$Lz=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cZi(u.a.c),$async$Lz)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ad(t).ye("/u/"+A.o(s),null,y.X)
v=new A.aW($.aZ,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Lz,w)},
a4X(d,e){var x=e.c
return x==null?"e"+e.b:x},
Sc(d,e){return this.aWC(d,e)},
aWC(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Sc=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cB_(u,e))
t=d.b
t.toString
x=3
return A.d(C.aYg(t,e),$async$Sc)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cB0(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$Sc,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.Lz()
return A.cC(null,B.bs,A.bL(!0,A.atm(new C.cB7(x),w,y.A),null,B.a3,!0),!0,null)},
bfC(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bUY
break
case"own_code":x=D.bVc
break
case"not_found":x=D.bUw
break
default:x=D.bVg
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
q=A.a([B.lu,A.b2(r,o?B.Z:B.hi,p,p,96),B.a_,A.f(v,p,p,p,p,B.hO,B.a4,p),B.M,A.f(u,p,p,p,p,D.c86,B.a4,p)],x)
if(o)B.e.n(q,A.a([B.cQ,new A.ap(A.bH(B.tE,new C.cB5(this),p),p)],x))
return q},
b_Y(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.G(A.a([new A.ce(r,44,d.d,!1,!0,s),B.a6,A.V(A.w(A.a([A.f(r,s,s,s,s,B.kq,s,s),D.cbh],x),B.F,B.h,B.j),1),B.a9,D.cth],x),B.t,B.h,B.j,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.V,new A.da(B.b9,s,s,A.aB(new A.ap(A.hA(D.cdL,new C.cB3(this,d),A.hm(s,s,B.u,s,s,s,s,s,s,B.y,s,s,B.cg,s,B.ag,B.ba,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.al6(A.w(w,B.B,B.h,B.j),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.br,D.cbR],x))
else for(t=0;t<v.length;v.length===u||(0,A.J)(v),++t)B.e.n(w,this.b8a(0,d,v[t]))
return w},
b8a(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a4X(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
if(q!=null)r.push(new A.N(B.ma,A.f(B.cd[A.dW(q)-1]+" "+A.aw(q)+" "+B.b0[A.ak(q)-1],n,n,n,n,B.J,n,n),n))
r.push(B.ae)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.HE("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.HE("Pessoas",A.o(p),n,n))
q.push(new C.HE("Chegada",n,v?new C.wJ("Registada \xe0s "+C.d6p(w),!0,n):D.adO,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wJ(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.cti
p=v?new C.wJ("Registada \xe0s "+C.d6p(w),!0,n):D.adO
B.e.n(r,A.a([new C.HE("Bilhete",n,q,n),new C.HE("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.N(B.jW,A.f(t,n,n,n,n,B.kp,n,n),n))
i=A.a([B.br,i,B.an,new C.al6(A.w(r,B.B,B.h,B.j),n)],x)
if(s||k)i.push(B.V)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cB1(o,e,f):n
if(r===m)r=B.zo
else r=A.f(k?"Registar chegada":"Registar entrada",n,n,n,n,B.lE,n,n)
t.push(A.V(A.aB(new A.ap(A.bH(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.af)
x.push(A.V(A.aB(new A.ap(A.hA(D.cfy,new C.cB2(o),A.hm(n,n,B.u,n,n,n,n,n,n,B.y,n,n,n,n,B.ag,B.ba,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.G(t,B.t,B.h,B.j,0,n))
return i}}
C.wJ.prototype={
t(d){var x=null,w=this.d,v=w?B.dR:B.eO,u=A.a2(999)
return A.x(x,A.f(this.c,x,x,x,x,A.aK(x,x,w?B.dT:B.ca,x,x,x,x,x,x,x,x,12,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.p,x,x,new A.R(v,x,x,u,x,x,B.z),x,x,x,B.dX,x,x,x)}}
C.wv.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.lt:A.f(x.c,w,w,w,w,B.f0,w,w)
if(x.e)v=new A.ap(A.hA(u,x.d,A.hm(w,w,B.u,w,w,w,w,w,w,B.y,w,w,w,w,B.ag,B.ba,w,w,w,w)),w)
else{v=v?new C.bNZ():x.d
v=new A.ap(A.bH(u,v,A.cc(B.R,B.y.ck(0.35),B.u,B.u,w,w,B.ag,w,w,w)),w)}return A.aB(v,52,1/0)}}
C.DO.prototype={
R(){return new C.adq(new A.aJ(B.at,$.ac()))}}
C.adq.prototype={
m(){this.VE()
var x=this.e
x.a0$=$.ac()
x.X$=0
this.a8()},
VE(){var x,w=this,v=w.y
if(v!=null){x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.yi(v)}w.y=null
v=w.z
if(v!=null)v.aL(0)
v=w.Q
if(v!=null)v.aL(0)},
bfx(d){this.p(new C.bQ5(this,d))},
Sd(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$Sd=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bPZ(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cOU(s,t.length===0?null:t),$async$Sd)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bQ_(u))
q=r.b
if(q==null){s=r.a
v=u.bkT(s==null?"error":s)
x=1
break}u.p(new C.bQ0(u,q))
u.boE(q)
case 1:return A.l(v,w)}})
return A.m($async$Sd,w)},
boE(d){var x=this
x.VE()
x.y=C.dUv(d.a,x.gbbn())
x.z=A.q8(B.hV,new C.bQc(x,d))
x.Q=A.q8(B.vh,new C.bQd(x,d))},
a5E(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bQ4(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aL(0)
x=w.Q
if(x!=null)x.aL(0)}},
bkT(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hh(!0,new C.bQa(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.O(y.q).f.a3(A.c1(w,w,w,w,w,B.x,w,A.f(x,w,w,w,w,w,w,w),w,B.T,w,w,w,w,w,w,w,w,w,w))},
DH(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$DH=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.hh(!0,new C.bPX(),t,y.x),$async$DH)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cO4(s.a),$async$DH)
case 6:if(u.c==null){x=1
break}case 4:u.VE()
u.p(new C.bPY(u))
case 1:return A.l(v,w)}})
return A.m($async$DH,w)},
apt(){this.VE()
this.p(new C.bQ3(this))},
alG(){var x,w=this
if(w.r!=null)if(w.w==="open")w.DH()
else w.apt()
else{x=w.c
x.toString
A.ao(x,!1).iP()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.j0(B.k2,!1,x.gb_V(),"Voltar"),s=A.f(u?"Cobrar":"QR para pagar",w,w,w,w,B.hO,w,w)
return A.bqz(u,A.cC(w,B.bs,A.bL(!0,new A.N(K.Ot,A.w(A.a([new A.da(B.b9,w,w,t,w),B.V,s,B.br,A.V(u?x.b8k():x.bg_(v),1)],y.p),B.B,B.h,B.j),w),w,B.a3,!0),!0,w),new C.bQe(x),y.K)},
b8k(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bQ1(o),j=$.d0X(),i=y.p
j=A.x(n,A.w(A.a([A.f(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.J,B.a4,n),B.ae,A.bs(n,n,n,A.f(E.cPm(m),n,n,n,n,D.c3P,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.ab,n)],i),B.t,B.h,B.j),B.p,n,n,j,n,n,n,D.atb,n,n,n)
m=A.a2(999)
x=A.aX(B.bf,0.5)
m=A.a([j,B.ae,A.x(n,A.G(A.a([D.cbx,B.af,A.V(A.cw(n,B.a7,!1,n,!0,B.x,n,A.cA(),o.e,n,n,n,n,n,2,D.aGx,B.a1,!0,n,!0,n,!1,n,B.aF,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.aq,n,n,n,n,n,n,n,n,n,n,n,B.lD,!0,B.az,n,B.hM,n,n,n,n),1)],i),B.t,B.h,B.j,0,n),B.p,n,n,new A.R(B.u,n,x,m,n,n,B.z),n,44,n,B.cg,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bDi[w]
x=B.e.gI(v)==="1"?16:10
u=A.a([],i)
for(t=A.cZ(v,0,j),s=J.ag(t.a),r=t.b,t=new A.b9(s,r,A.v(t).i("b9<1>"));t.q();){q=t.c
q=q>=0?new A.T(r+q,s.gD(s)):A.ai(A.bF())
p=A.a([],i)
if(q.a>0)p.push(B.af)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bI(n,x,n,n),A.G(u,B.t,B.h,B.j,0,n)],i))}m=A.V(A.d7(m,n,B.a3,n,!1,!1),1)
j=o.f
return A.w(A.a([m,B.V,new C.wv("Mostrar o QR para pagar",l?o.galH():n,!1,j,n)],i),B.B,B.h,B.j)},
bg_(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.cf(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.k.aM(h,1e6)
w=""+B.k.aM(x,60)+":"+B.f.aP(B.k.k(B.k.aD(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.T("Pago \xe0s "+C.d6p(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bSy
break
case"cancelled":h=D.bSp
break
default:h=D.bTX
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bQ7()
q=j.c
q.toString
q=A.mx(q,!1).a_(0,$.b8(),y.D).b
p=q==null?i:q.x
q=$.d0X()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.f(B.f.B(p),i,i,i,i,B.kq,B.a4,i))
n.push(new A.N(B.ma,A.f(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.J,B.a4,i),i))
n.push(B.V)
if(g)n.push(D.bZI)
else{m=A.a2(16)
l=A.aX(B.bf,0.5)
k=f?1:0.15
n.push(A.x(i,A.fi(A.bsb(B.u,A.jV("/pagar/"+d.b),B.yN,B.yO,B.a3,"QR para pagar "+E.cPm(j.d),186),k),B.p,i,i,new A.R(B.u,i,l,m,i,i,B.z),i,i,i,B.cu,i,i,i))}n.push(B.V)
n.push(A.f(E.cPm(j.d),i,i,i,i,B.hO,i,i))
n.push(B.aB)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.f(m,i,i,i,i,B.J,B.a4,i))
if(f)B.e.n(n,A.a([B.ae,D.ctj],o))
q=A.x(i,A.w(n,B.t,B.h,B.j),B.p,i,i,q,i,i,i,B.cu,i,i,i)
n=A.bs(i,i,i,h.$2("Estado",new C.wJ(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.ab,i)
h=A.a([A.V(A.d7(A.a([q,B.aE,n,h.$2("Expira em",A.f(f?w:"\u2014",i,i,i,i,B.bz,i,i))],o),i,B.a3,i,!1,!1),1),B.V],o)
if(f)h.push(new C.wv("Cancelar cobran\xe7a",j.gb_W(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wv("Nova cobran\xe7a",j.gbag(),!1,!1,i),B.ae,new C.wv("Fechar",new C.bQ6(j),!0,!1,i)],o))
else h.push(new C.wv("Mostrar outro QR",j.galH(),!1,j.f,i))
return A.w(h,B.B,B.h,B.j)}}
C.FR.prototype={
R(){return new C.ahp()}}
C.ahp.prototype={
af(){this.ar()
this.Jg()},
Jg(){var x=0,w=A.n(y.H),v=this,u
var $async$Jg=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.cqb(v))
x=2
return A.d(C.cUq(v.a.c),$async$Jg)
case 2:u=e
if(v.c!=null)v.p(new C.cqc(v,u))
return A.l(null,w)}})
return A.m($async$Jg,w)},
aU9(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.oA("",d.c,"pay_request",d.d/100,x,x,new C.cq9(this),!1,new C.cqa(d),B.Wx,x,w,C.dSX(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.Vy(this.aU9(t),u)
x=s?"Pagar":C.dKM(t.a)
if(s)s=D.aJO
else{s=t.a
w=y.p
v=A.a([A.c2(A.Ee(s==="paid"?B.fV:B.o5,3,u,120),u,u),B.V,A.f(C.dKL(s),u,u,u,u,B.jA,B.a4,u),B.bg],w)
if(s==="error")B.e.n(v,A.a([new C.wv("Tentar outra vez",this.gb_X(),!1,!1,u),B.ae,new C.wv("Fechar",new C.cqd(d),!0,!1,u)],w))
else v.push(new C.wv("OK",new C.cqe(d),!1,!1,u))
s=v}return new C.aRo(x,s,u)}}
C.aRo.prototype={
t(d){var x=null,w=A.aO(d,x,y.w).w,v=A.V(A.d_(B.bv,x,B.a1,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cCM(d),x,x,x,x,x,x,!1,B.aX),1),u=y.p,t=A.a([A.c2(A.x(x,x,B.p,x,x,new A.R(F.Mu,x,x,A.a2(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aE,A.G(A.a([A.V(A.f(this.c,x,x,x,x,B.aY,x,x),1),A.j0(B.hz,!1,new C.cCN(d),"Fechar")],u),B.t,B.h,B.j,0,x),B.a_],u)
B.e.n(t,this.d)
return A.hZ(!1,B.aS,!0,x,A.w(A.a([v,A.x(x,A.w(t,B.B,B.h,B.I),B.p,x,x,F.Li,x,x,x,new A.Y(20,10,20,20+w.r.d),x,x,1/0)],u),B.t,B.jn,B.j),B.p,x,0,x,x,x,x,x,B.h3)}}
var z=a.updateTypes(["E<~>()","~()","F(K,lg<Gu>)","~(c)","c(c)"])
C.cRc.prototype={
$1(d){return this.a.$1(A.o(d.e.h(0,"status")))},
$S:150}
C.cB_.prototype={
$0(){var x=this.a
return x.f=x.a4X(0,this.b)},
$S:0}
C.cB0.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a4X(0,this.b),this.c)},
$S:0}
C.cB7.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.c_w
x=y.p
w=A.a([A.G(A.a([A.j0(B.k2,!1,new C.cB6(d),"Voltar")],x),B.t,B.h,B.j,0,null)],x)
v=u.a==="ok"
if(v)B.e.n(w,A.a([B.V,D.ckp,B.br],x))
else w.push(B.a_)
x=this.a
if(!v)B.e.n(w,x.bfC(u))
else B.e.n(w,x.b_Y(u))
return A.d7(w,null,B.Ov,null,!1,!1)},
$S:z+2}
C.cB6.prototype={
$0(){return A.ao(this.a,!1).iP()},
$S:0}
C.cB5.prototype={
$0(){var x=this.a
return x.p(new C.cB4(x))},
$S:0}
C.cB4.prototype={
$0(){var x=this.a
return x.d=x.Lz()},
$S:0}
C.cB3.prototype={
$0(){var x=this.a.c
x.toString
return A.ad(x).ag("/u/"+A.o(this.b.r),null,y.X)},
$S:0}
C.cB1.prototype={
$0(){return this.a.Sc(this.b,this.c)},
$S:0}
C.cB2.prototype={
$0(){var x=this.a.c
x.toString
return A.ad(x).ag("/cobrar",null,y.X)},
$S:0}
C.bNZ.prototype={
$0(){},
$S:0}
C.bQ5.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.k.aM(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dk(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bPZ.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bQ_.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bQ0.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bQc.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.fW(new A.aa(Date.now(),0,!1)))x.a5E("expired")
else x.p(new C.bQb())},
$S:55}
C.bQb.prototype={
$0(){},
$S:0}
C.bQd.prototype={
$1(d){return this.aFJ(d)},
aFJ(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.amX(A.S(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.p(J.i(t,"state"),"paid"))s.a5E("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:518}
C.bQ4.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bQa.prototype={
$1(d){var x=null
return new A.f3(D.cbL,D.cfa,A.a([new A.ap(A.cW(B.nb,x,x,new C.bQ8(d),x,x),x),new A.ap(A.bH(D.ccY,new C.bQ9(this.a,d),x),x)],y.p),x)},
$S:19}
C.bQ8.prototype={
$0(){return A.ao(this.a,!1).bt()},
$S:0}
C.bQ9.prototype={
$0(){A.ao(this.b,!1).bt()
var x=this.a.c
x.toString
A.ad(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
C.bPX.prototype={
$1(d){var x=null
return new A.f3(D.ceP,D.cef,A.a([new A.ap(A.cW(D.cf9,x,x,new C.bPV(d),x,x),x),new A.ap(A.bH(D.ccU,new C.bPW(d),x),x)],y.p),x)},
$S:19}
C.bPV.prototype={
$0(){return A.ao(this.a,!1).an(!1)},
$S:0}
C.bPW.prototype={
$0(){return A.ao(this.a,!1).an(!0)},
$S:0}
C.bPY.prototype={
$0(){return this.a.r=null},
$S:0}
C.bQ3.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kP(0,B.kl)},
$S:0}
C.bQe.prototype={
$2(d,e){if(!d)this.a.alG()},
$S:195}
C.bQ1.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a2(16),t=A.a2(16)
return A.V(A.bs(x,!0,x,A.hZ(!1,B.aS,!0,x,A.fx(!1,t,!0,A.aB(A.c2(w?D.aFl:A.f(d,x,x,x,x,B.na,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bQ2(this.a,d),x,x,x,x,x,x,x),B.p,B.u,0,x,x,new A.fJ(u,D.L0),x,x,B.di),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.ab,x),1)},
$S:121}
C.bQ2.prototype={
$0(){return this.a.bfx(this.b)},
$S:0}
C.bQ7.prototype={
$2(d,e){var x=null
return A.x(x,A.G(A.a([A.V(A.f(d,x,x,x,x,B.bW,x,x),1),e],y.p),B.t,B.h,B.j,0,x),B.p,x,x,D.Ld,x,x,x,B.cm,x,x,x)},
$S:1447}
C.bQ6.prototype={
$0(){var x=this.a.c
x.toString
return A.ao(x,!1).iP()},
$S:0}
C.cqb.prototype={
$0(){return this.a.d=null},
$S:0}
C.cqc.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cq9.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aG_(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aG_(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.amX(A.S(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a7(s)
if(J.p(r.h(s,"state"),"paid"))throw A.q(D.akw)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b2B(A.o(t)))
v=A.cUr(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:147}
C.cqa.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.pb
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.amX(A.S(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.T(r.p(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1448}
C.cqd.prototype={
$0(){return A.hQ(this.a,!0)},
$S:0}
C.cqe.prototype={
$0(){return A.hQ(this.a,!0)},
$S:0}
C.cCM.prototype={
$0(){return A.hQ(this.a,!0)},
$S:0}
C.cCN.prototype={
$0(){return A.hQ(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dSX","dKK",4)
var u
w(u=C.adq.prototype,"galH","Sd",0)
v(u,"gbbn","a5E",3)
w(u,"gb_W","DH",0)
w(u,"gbag","apt",1)
w(u,"gb_V","alG",1)
w(C.ahp.prototype,"gb_X","Jg",0)})();(function inheritance(){var x=a.inheritMany
x(A.P,[C.axE,C.a7l,C.aAt,C.Gu])
x(A.bA,[C.cRc,C.bQc,C.bQd,C.bQa,C.bPX,C.bQ1,C.cq9])
x(A.F,[C.al6,C.HE,C.wJ,C.wv,C.aRo])
x(A.I,[C.Gv,C.DO,C.FR])
x(A.Z,[C.aQG,C.adq,C.ahp])
x(A.bQ,[C.cB_,C.cB0,C.cB6,C.cB5,C.cB4,C.cB3,C.cB1,C.cB2,C.bNZ,C.bQ5,C.bPZ,C.bQ_,C.bQ0,C.bQb,C.bQ4,C.bQ8,C.bQ9,C.bPV,C.bPW,C.bPY,C.bQ3,C.bQ2,C.bQ6,C.cqb,C.cqc,C.cqa,C.cqd,C.cqe,C.cCM,C.cCN])
x(A.cB,[C.cB7,C.bQe,C.bQ7])})()
A.bD(b.typeUniverse,JSON.parse('{"al6":{"F":[],"e":[],"h":[]},"HE":{"F":[],"e":[],"h":[]},"Gv":{"I":[],"e":[],"h":[]},"aQG":{"Z":["Gv"]},"wJ":{"F":[],"e":[],"h":[]},"wv":{"F":[],"e":[],"h":[]},"DO":{"I":[],"e":[],"h":[]},"adq":{"Z":["DO"]},"FR":{"I":[],"e":[],"h":[]},"ahp":{"Z":["FR"]},"aRo":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{D:x("cM"),E:x("r<aAt>"),s:x("r<c>"),p:x("r<e>"),P:x("a5<c,@>"),f:x("a5<@,@>"),w:x("dE"),K:x("P"),y:x("a7l"),m:x("oB"),k:x("+(c,br)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,axE?)"),A:x("Gu"),N:x("c"),v:x("aW<Gu>"),q:x("di"),x:x("B"),z:x("@"),g:x("t<@>?"),X:x("P?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.L0=new A.be(B.bf,0.5,B.ai,-1)
D.agq=new A.dN(D.L0,B.aa,B.aa,B.aa)
D.Ld=new A.R(null,null,D.agq,null,null,null,B.z)
D.akw=new A.DT("invalid_state")
D.atb=new A.Y(14,18,14,18)
D.aD9=new A.b5(57483,"HeroiconsSolid",null,!1)
D.aFl=new A.aY(D.aD9,22,B.y,null,null,null)
D.aGx=new A.dD(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aJ,null,null,B.aJ,B.aJ,!0,null,null,null,null)
D.c_a=new A.l3(40,40,20,B.u,0,null)
D.c_3=new A.l3(null,32,12,B.u,1,null)
D.aAV=new A.bt(1,B.ak,D.c_3,null)
D.bxN=x([D.c_a,B.a6,D.aAV],y.p)
D.bW2=new A.kA(B.bB,B.h,B.j,B.t,null,B.c0,null,0,D.bxN,null)
D.c_4=new A.l3(null,120,22,B.u,1,null)
D.c_9=new A.l3(null,56,22,B.u,2,null)
D.c_c=new A.l3(null,52,26,B.u,2,null)
D.aJO=x([D.bW2,B.br,D.c_4,B.V,D.c_9,B.a_,D.c_c],y.p)
D.byC=x(["1","2","3"],y.s)
D.bxk=x(["4","5","6"],y.s)
D.bv8=x(["7","8","9"],y.s)
D.b84=x(["00","0","del"],y.s)
D.bDi=x([D.byC,D.bxk,D.bv8,D.b84],A.D("r<t<c>>"))
D.a2O=new C.a7l("error",null,"",0,null)
D.bSp=new A.T("Cancelado",!1)
D.bSy=new A.T("Expirou",!1)
D.bTX=new A.T("\xc0 espera\u2026",!1)
D.bUw=new A.bT(I.l4,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bUY=new A.bT(B.fY,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bVc=new A.bT(B.os,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bVg=new A.bT(B.Ey,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bAq=x([],y.E)
D.HL=new C.Gu("error",null,null,null,D.bAq,"entry",null)
D.avy=new A.nK(B.fV,150,3,null,null)
D.ak8=new A.eq(B.H,null,null,D.avy,null)
D.bZI=new A.bI(null,214,D.ak8,null)
D.c_w=new A.yL(!1,3,null)
D.c3P=new A.O(!0,B.y,null,null,null,null,44,B.D,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c86=new A.O(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cbh=new A.C("Leste o QR agora",null,B.J,null,null,null,null,null,null,null)
D.cbx=new A.C("O qu\xea",null,B.J,null,null,null,null,null,null,null)
D.cbL=new A.C("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.cbR=new A.C("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.ko,null,null,null,null,null,null,null)
D.ccU=new A.C("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.ccY=new A.C("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.cdL=new A.C("Ver perfil",null,B.tv,null,null,null,null,null,null,null)
D.cef=new A.C("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.ceP=new A.C("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cf9=new A.C("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cfa=new A.C("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cfy=new A.C("Cobrar",null,B.lE,null,null,null,null,null,null,null)
D.ckp=new A.C("Quem \xe9",null,B.hO,null,null,null,null,null,null,null)
D.cth=new C.wJ("Verificado",!0,null)
D.adO=new C.wJ("Por registar",!1,null)
D.cti=new C.wJ("Sem bilhete pago",!1,null)
D.ctj=new C.wJ("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e39","d0X",()=>{var w=A.a2(16)
return A.dwG(A.aX(B.bf,0.5),w,null,B.u,null,null,B.z)})})()};
(a=>{a["N/IetMcdWv6vNMUlvmIcoWyGLKQ="]=a.current})($__dart_deferred_initializers__);