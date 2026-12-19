((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cLq(d,e){return C.dO5(d,e)},
dO5(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cLq=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("create_pay_request",A.R(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cLq)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.cQ(A.p(J.i(s,"expires_at")))
p=p==null?null:p.cY()
if(p==null)p=new A.aa(Date.now(),0,!1).dO(6e8)
v=new A.Zf(null,new C.awF(r,q,p))
x=1
break}r=r.b(s)?A.p(J.i(s,"result")):"error"
v=new A.Zf(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.Zf("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cLq,w)},
cKB(d){return C.dNn(d)},
dNn(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cKB=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.Q().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aF("cancel_pay_request",A.R(["p_id",d],y.N,s),s),$async$cKB)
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
return A.m($async$cKB,w)},
dQ3(d,e){var x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.Mz(0,"pay-request-"+d,B.yC).Ot(new C.cND(e),B.H9,new G.FD(H.yn,"id",d),"public","pay_requests").Qh(0)},
cQJ(d){return C.dRh(d)},
dRh(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cQJ=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("pay_request_info",A.R(["p_code",d],y.N,q),q),$async$cQJ)
case 7:s=f
if(!y.f.b(s)){v=D.a2x
x=1
break}r=A.p(J.i(s,"result"))
q=A.x(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.p(p==null?"":p)
o=A.ay(J.i(s,"amount_cents"))
o=o==null?null:B.l.G(o)
if(o==null)o=0
n=A.x(J.i(s,"description"))
v=new C.a6F(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a2x
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cQJ,w)},
alX(d){return C.dOu(d)},
dOu(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$alX=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f9("event-pay",d),$async$alX)
case 7:s=f
r=s.a
o=y.N
n=y.z
o=y.f.b(r)?J.h3(r,o,n):A.R(["error","unknown_error"],o,n)
v=o
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.a9(l)
if(o instanceof A.pv){q=o
p=q.b
o=y.N
n=y.z
o=y.f.b(p)?J.h3(p,o,n):A.R(["error","unknown_error"],o,n)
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
return A.m($async$alX,w)},
awF:function awF(d,e,f){this.a=d
this.b=e
this.c=f},
cND:function cND(d){this.a=d},
a6F:function a6F(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cVq(d){return C.dS1(d)},
dS1(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cVq=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aF("scan_qr",A.R(["p_token",b0],y.N,o),o),$async$cVq)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.Ht
x=1
break}o=A.p(J.i(s,"result"))
n=A.x(J.i(s,"scan_id"))
m=A.x(J.i(s,"name"))
l=A.x(J.i(s,"avatar_url"))
r=A.a([],y.E)
k=y.g
j=k.a(J.i(s,"items"))
j=J.ai(j==null?B.ai:j)
while(j.q()){q=j.gD(j)
if(p.b(q)){i=q
h=J.a7(i)
g=h.h(i,"ticket")
f=A.p(h.h(i,"kind"))
e=A.p(h.h(i,"wedding_id"))
d=A.x(h.h(i,"booking_id"))
a0=h.h(i,"event")
a0=A.p(a0==null?"Evento":a0)
a1=h.h(i,"date")
a1=A.cQ(A.p(a1==null?"":a1))
a2=A.x(h.h(i,"booking_number"))
a3=A.ay(h.h(i,"people"))
a3=a3==null?null:B.l.G(a3)
a4=J.o(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.x(J.i(g,"status")):null
if(a5){a5=A.ay(J.i(g,"quantity"))
a5=a5==null?null:B.l.G(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cQ(A.p(a7==null?"":a7))
a7=a7==null?null:a7.cY()
J.o(h.h(i,"can_charge"),!0)
J.bf(r,new C.azu(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.x(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dI(p)
p=p===!0?"entry":"profile"}k=A.x(J.i(s,"profile_id"))
v=new C.G5(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cP){v=D.Ht
x=1
break}else{v=D.Ht
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cVq,w)},
aWV(d,e){return C.dS0(d,e)},
dS0(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aWV=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.Q().b
p===$&&A.b()
x=10
return A.d(p.aF("scan_booking_arrival",A.R(["p_scan",d,"p_booking",e.c],r,q),q),$async$aWV)
case 10:o=g
x=8
break
case 9:p=$.Q().b
p===$&&A.b()
x=11
return A.d(p.aF("scan_check_in",A.R(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aWV)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.Zd(null,"error")
x=1
break}r=A.p(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cQ(A.p(q==null?"":q))
q=q==null?null:q.cY()
v=new A.Zd(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.Zd(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aWV,w)},
azu:function azu(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
d2q(d){return B.f.aP(B.j.k(A.hp(d)),2,"0")+":"+B.f.aP(B.j.k(A.hc(d)),2,"0")},
dcj(d){return new C.G6(d,null)},
dsK(){return new C.Dr(null)},
dzo(d){return new C.Fp(d,null)},
dGv(d){var x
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
default:x=A.aWE(d)
break}return x},
dGx(d){var x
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
dGw(d){var x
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
ak9:function ak9(d,e){this.c=d
this.a=e},
Hd:function Hd(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
G6:function G6(d,e){this.c=d
this.a=e},
aPu:function aPu(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cyb:function cyb(d,e){this.a=d
this.b=e},
cyc:function cyc(d,e,f){this.a=d
this.b=e
this.c=f},
cyj:function cyj(d){this.a=d},
cyi:function cyi(d){this.a=d},
cyh:function cyh(d){this.a=d},
cyg:function cyg(d){this.a=d},
cyf:function cyf(d,e){this.a=d
this.b=e},
cyd:function cyd(d,e,f){this.a=d
this.b=e
this.c=f},
cye:function cye(d){this.a=d},
wv:function wv(d,e,f){this.c=d
this.d=e
this.a=f},
wj:function wj(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bN0:function bN0(){},
Dr:function Dr(d){this.a=d},
acH:function acH(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bP6:function bP6(d,e){this.a=d
this.b=e},
bP_:function bP_(d){this.a=d},
bP0:function bP0(d){this.a=d},
bP1:function bP1(d,e){this.a=d
this.b=e},
bPd:function bPd(d,e){this.a=d
this.b=e},
bPc:function bPc(){},
bPe:function bPe(d,e){this.a=d
this.b=e},
bP5:function bP5(d,e){this.a=d
this.b=e},
bPb:function bPb(d){this.a=d},
bP9:function bP9(d){this.a=d},
bPa:function bPa(d,e){this.a=d
this.b=e},
bOY:function bOY(){},
bOW:function bOW(d){this.a=d},
bOX:function bOX(d){this.a=d},
bOZ:function bOZ(d){this.a=d},
bP4:function bP4(d){this.a=d},
bPf:function bPf(d){this.a=d},
bP2:function bP2(d){this.a=d},
bP3:function bP3(d,e){this.a=d
this.b=e},
bP8:function bP8(){},
bP7:function bP7(d){this.a=d},
Fp:function Fp(d,e){this.c=d
this.a=e},
agu:function agu(){this.c=this.a=this.d=null},
cnC:function cnC(d){this.a=d},
cnD:function cnD(d,e){this.a=d
this.b=e},
cnA:function cnA(d){this.a=d},
cnB:function cnB(d){this.a=d},
cnE:function cnE(d){this.a=d},
cnF:function cnF(d){this.a=d},
aQb:function aQb(d,e,f){this.c=d
this.d=e
this.a=f},
czW:function czW(d){this.a=d},
czX:function czX(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[82]
G=c[119]
H=c[219]
C=a.updateHolder(c[14],C)
D=c[271]
I=c[209]
K=c[272]
L=c[55]
F=c[273]
C.awF.prototype={}
C.a6F.prototype={}
C.azu.prototype={}
C.G5.prototype={
gaq(d){return this.c}}
C.ak9.prototype={
t(d){var x=null
return A.y(x,this.c,B.q,x,x,$.cXY(),x,x,x,B.d0,x,x,x)}}
C.Hd.prototype={
t(d){var x=null,w=A.a([A.Y(A.h(this.c,x,x,x,x,B.bX,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.h(v,x,x,x,x,B.bI,x,x))
v=this.e
if(v!=null)w.push(v)
return A.y(x,A.H(w,B.u,B.h,B.k,0,x),B.q,x,x,D.KV,x,x,x,B.eD,x,x,x)}}
C.G6.prototype={
P(){return new C.aPu(A.F(y.N,y.R))}}
C.aPu.prototype={
Ll(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$Ll=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cVq(u.a.c),$async$Ll)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ac(t).GM("/u/"+A.p(s),null,y.X)
v=new A.aW($.aX,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Ll,w)},
a4J(d,e){var x=e.c
return x==null?"e"+e.b:x},
RX(d,e){return this.aWb(d,e)},
aWb(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$RX=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cyb(u,e))
t=d.b
t.toString
x=3
return A.d(C.aWV(t,e),$async$RX)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cyc(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$RX,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.Ll()
return A.cT(null,B.bw,A.bG(!0,A.asj(new C.cyj(x),w,y.A),null,B.a_,!0),!0,null)},
bf5(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bUs
break
case"own_code":x=D.bUH
break
case"not_found":x=D.bU2
break
default:x=D.bUK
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
q=A.a([B.lk,A.b1(r,o?B.Z:B.h7,p,p,96),B.a0,A.h(v,p,p,p,p,B.fY,B.a5,p),B.M,A.h(u,p,p,p,p,D.c7e,B.a5,p)],x)
if(o)B.e.n(q,A.a([B.dw,new A.ao(A.bA(B.tp,new C.cyh(this),p),p)],x))
return q},
b_w(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.H(A.a([new A.cd(r,44,d.d,!1,!0,s),B.ae,A.Y(A.w(A.a([A.h(r,s,s,s,s,B.jw,s,s),D.cal],x),B.G,B.h,B.k),1),B.a9,D.crA],x),B.u,B.h,B.k,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.V,new A.dn(B.bk,s,s,A.aA(new A.ao(A.hb(D.ccG,new C.cyf(this,d),A.fZ(s,s,B.t,s,s,s,s,s,s,B.y,s,s,B.cd,s,B.af,B.ba,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ak9(A.w(w,B.E,B.h,B.k),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.by,D.caT],x))
else for(t=0;t<v.length;v.length===u||(0,A.I)(v),++t)B.e.n(w,this.b7I(0,d,v[t]))
return w},
b7I(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a4J(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
r=A.a([A.h(f.d,n,n,n,n,B.jw,n,n)],x)
q=f.e
if(q!=null)r.push(new A.P(B.nP,A.h(B.cl[A.e2(q)-1]+" "+A.aw(q)+" "+B.b8[A.ap(q)-1],n,n,n,n,B.K,n,n),n))
r.push(B.ad)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.Hd("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.Hd("Pessoas",A.p(p),n,n))
q.push(new C.Hd("Chegada",n,v?new C.wv("Registada \xe0s "+C.d2q(w),!0,n):D.adw,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wv(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.crB
p=v?new C.wv("Registada \xe0s "+C.d2q(w),!0,n):D.adw
B.e.n(r,A.a([new C.Hd("Bilhete",n,q,n),new C.Hd("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.P(B.iZ,A.h(t,n,n,n,n,B.kk,n,n),n))
i=A.a([B.by,i,B.aw,new C.ak9(A.w(r,B.E,B.h,B.k),n)],x)
if(s||k)i.push(B.V)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cyd(o,e,f):n
if(r===m)r=B.z4
else r=A.h(k?"Registar chegada":"Registar entrada",n,n,n,n,B.lt,n,n)
t.push(A.Y(A.aA(new A.ao(A.bA(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.ag)
x.push(A.Y(A.aA(new A.ao(A.hb(D.cep,new C.cye(o),A.fZ(n,n,B.t,n,n,n,n,n,n,B.y,n,n,n,n,B.af,B.ba,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.H(t,B.u,B.h,B.k,0,n))
return i}}
C.wv.prototype={
t(d){var x=null,w=this.d,v=w?B.dE:B.ez,u=A.a5(999)
return A.y(x,A.h(this.c,x,x,x,x,A.aL(x,x,w?B.dQ:B.c8,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.q,x,x,new A.S(v,x,x,u,x,x,B.z),x,x,x,B.dS,x,x,x)}}
C.wj.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.lj:A.h(x.c,w,w,w,w,B.eO,w,w)
if(x.e)v=new A.ao(A.hb(u,x.d,A.fZ(w,w,B.t,w,w,w,w,w,w,B.y,w,w,w,w,B.af,B.ba,w,w,w,w)),w)
else{v=v?new C.bN0():x.d
v=new A.ao(A.bA(u,v,A.c8(B.W,B.y.cg(0.35),B.t,B.t,w,w,B.af,w,w,w)),w)}return A.aA(v,52,1/0)}}
C.Dr.prototype={
P(){return new C.acH(new A.aJ(B.at,$.ab()))}}
C.acH.prototype={
m(){this.Vp()
var x=this.e
x.Z$=$.ab()
x.X$=0
this.a9()},
Vp(){var x,w=this,v=w.y
if(v!=null){x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.yg(v)}w.y=null
v=w.z
if(v!=null)v.aL(0)
v=w.Q
if(v!=null)v.aL(0)},
bf0(d){this.p(new C.bP6(this,d))},
RY(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$RY=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bP_(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cLq(s,t.length===0?null:t),$async$RY)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bP0(u))
q=r.b
if(q==null){s=r.a
v=u.bkl(s==null?"error":s)
x=1
break}u.p(new C.bP1(u,q))
u.bo6(q)
case 1:return A.l(v,w)}})
return A.m($async$RY,w)},
bo6(d){var x=this
x.Vp()
x.y=C.dQ3(d.a,x.gbaV())
x.z=A.rv(B.hK,new C.bPd(x,d))
x.Q=A.rv(B.v0,new C.bPe(x,d))},
a5s(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bP5(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aL(0)
x=w.Q
if(x!=null)x.aL(0)}},
bkl(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.h2(!0,new C.bPb(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.O(y.q).f.a3(A.c0(w,w,w,w,w,B.x,w,A.h(x,w,w,w,w,w,w,w),w,B.T,w,w,w,w,w,w,w,w,w,w))},
Dw(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Dw=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.h2(!0,new C.bOY(),t,y.x),$async$Dw)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cKB(s.a),$async$Dw)
case 6:if(u.c==null){x=1
break}case 4:u.Vp()
u.p(new C.bOZ(u))
case 1:return A.l(v,w)}})
return A.m($async$Dw,w)},
apb(){this.Vp()
this.p(new C.bP4(this))},
alp(){var x,w=this
if(w.r!=null)if(w.w==="open")w.Dw()
else w.apb()
else{x=w.c
x.toString
A.an(x,!1).jg()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.kb(B.kR,!1,x.gb_t(),"Voltar"),s=A.h(u?"Cobrar":"QR para pagar",w,w,w,w,B.fY,w,w)
return A.bpH(u,A.cT(w,B.bw,A.bG(!0,new A.P(K.O7,A.w(A.a([new A.dn(B.bk,w,w,t,w),B.V,s,B.by,A.Y(u?x.b7S():x.bft(v),1)],y.p),B.E,B.h,B.k),w),w,B.a_,!0),!0,w),new C.bPf(x),y.K)},
b7S(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bP2(o),j=$.cXY(),i=y.p
j=A.y(n,A.w(A.a([A.h(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.K,B.a5,n),B.ad,A.bq(n,n,n,A.h(E.cLN(m),n,n,n,n,D.c30,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a8,n)],i),B.u,B.h,B.k),B.q,n,n,j,n,n,n,D.at0,n,n,n)
m=A.a5(999)
x=A.b0(B.be,0.5)
m=A.a([j,B.ad,A.y(n,A.H(A.a([D.caz,B.ag,A.Y(A.cx(n,B.ac,!1,n,!0,B.x,n,A.cA(),o.e,n,n,n,n,n,2,D.aGq,B.a2,!0,n,!0,n,!1,n,B.aE,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ap,n,n,n,n,n,n,n,n,n,n,n,B.lr,!0,B.az,n,B.hB,n,n,n,n),1)],i),B.u,B.h,B.k,0,n),B.q,n,n,new A.S(B.t,n,x,m,n,n,B.z),n,44,n,B.cd,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bCU[w]
x=B.e.gI(v)==="1"?16:10
u=A.a([],i)
for(t=A.cZ(v,0,j),s=J.ai(t.a),r=t.b,t=new A.bb(s,r,A.u(t).i("bb<1>"));t.q();){q=t.c
q=q>=0?new A.T(r+q,s.gD(s)):A.ah(A.bF())
p=A.a([],i)
if(q.a>0)p.push(B.ag)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bK(n,x,n,n),A.H(u,B.u,B.h,B.k,0,n)],i))}m=A.Y(A.db(m,n,B.a_,n,!1,!1),1)
j=o.f
return A.w(A.a([m,B.V,new C.wj("Mostrar o QR para pagar",l?o.galq():n,!1,j,n)],i),B.E,B.h,B.k)},
bft(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.c9(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.j.aM(h,1e6)
w=""+B.j.aM(x,60)+":"+B.f.aP(B.j.k(B.j.aC(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.T("Pago \xe0s "+C.d2q(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bS8
break
case"cancelled":h=D.bS_
break
default:h=D.bTw
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bP8()
q=j.c
q.toString
q=A.mn(q,!1).a0(0,$.be(),y.D).b
p=q==null?i:q.x
q=$.cXY()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.h(B.f.B(p),i,i,i,i,B.jw,B.a5,i))
n.push(new A.P(B.nP,A.h(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.K,B.a5,i),i))
n.push(B.V)
if(g)n.push(D.bZ8)
else{m=A.a5(16)
l=A.b0(B.be,0.5)
k=f?1:0.15
n.push(A.y(i,A.fr(A.axJ(B.t,A.jV("/pagar/"+d.b),B.ys,B.yt,B.a_,"QR para pagar "+E.cLN(j.d),186),k),B.q,i,i,new A.S(B.t,i,l,m,i,i,B.z),i,i,i,B.d0,i,i,i))}n.push(B.V)
n.push(A.h(E.cLN(j.d),i,i,i,i,B.fY,i,i))
n.push(B.aJ)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.h(m,i,i,i,i,B.K,B.a5,i))
if(f)B.e.n(n,A.a([B.ad,D.crC],o))
q=A.y(i,A.w(n,B.u,B.h,B.k),B.q,i,i,q,i,i,i,B.d0,i,i,i)
n=A.bq(i,i,i,h.$2("Estado",new C.wv(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a8,i)
h=A.a([A.Y(A.db(A.a([q,B.aB,n,h.$2("Expira em",A.h(f?w:"\u2014",i,i,i,i,B.bI,i,i))],o),i,B.a_,i,!1,!1),1),B.V],o)
if(f)h.push(new C.wj("Cancelar cobran\xe7a",j.gb_u(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wj("Nova cobran\xe7a",j.gb9O(),!1,!1,i),B.ad,new C.wj("Fechar",new C.bP7(j),!0,!1,i)],o))
else h.push(new C.wj("Mostrar outro QR",j.galq(),!1,j.f,i))
return A.w(h,B.E,B.h,B.k)}}
C.Fp.prototype={
P(){return new C.agu()}}
C.agu.prototype={
ah(){this.av()
this.J4()},
J4(){var x=0,w=A.n(y.H),v=this,u
var $async$J4=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.cnC(v))
x=2
return A.d(C.cQJ(v.a.c),$async$J4)
case 2:u=e
if(v.c!=null)v.p(new C.cnD(v,u))
return A.l(null,w)}})
return A.m($async$J4,w)},
aTJ(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.ou("",d.c,"pay_request",d.d/100,x,x,new C.cnA(this),!1,new C.cnB(d),B.Wg,x,w,C.dOx(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.UU(this.aTJ(t),u)
x=s?"Pagar":C.dGx(t.a)
if(s)s=D.aJz
else{s=t.a
w=y.p
v=A.a([A.c9(A.v6(s==="paid"?B.he:B.qz,3,u,120),u,u),B.V,A.h(C.dGw(s),u,u,u,u,B.jt,B.a5,u),B.bn],w)
if(s==="error")B.e.n(v,A.a([new C.wj("Tentar outra vez",this.gb_v(),!1,!1,u),B.ad,new C.wj("Fechar",new C.cnE(d),!0,!1,u)],w))
else v.push(new C.wj("OK",new C.cnF(d),!1,!1,u))
s=v}return new C.aQb(x,s,u)}}
C.aQb.prototype={
t(d){var x=null,w=A.aP(d,x,y.w).w,v=A.Y(A.d5(B.bE,x,B.a2,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.czW(d),x,x,x,x,x,x,!1,B.b4),1),u=y.p,t=A.a([A.c9(A.y(x,x,B.q,x,x,new A.S(F.Mb,x,x,A.a5(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aB,A.H(A.a([A.Y(A.h(this.c,x,x,x,x,B.b1,x,x),1),A.kb(B.ho,!1,new C.czX(d),"Fechar")],u),B.u,B.h,B.k,0,x),B.a0],u)
B.e.n(t,this.d)
return A.hY(!1,B.aS,!0,x,A.w(A.a([v,A.y(x,A.w(t,B.E,B.h,B.I),B.q,x,x,F.KZ,x,x,x,new A.a_(20,10,20,20+w.r.d),x,x,1/0)],u),B.u,B.k4,B.k),B.q,x,0,x,x,x,x,x,B.fS)}}
var z=a.updateTypes(["E<~>()","~()","G(M,lc<G5>)","~(c)","c(c)"])
C.cND.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:157}
C.cyb.prototype={
$0(){var x=this.a
return x.f=x.a4J(0,this.b)},
$S:0}
C.cyc.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a4J(0,this.b),this.c)},
$S:0}
C.cyj.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.bZS
x=y.p
w=A.a([A.H(A.a([A.kb(B.kR,!1,new C.cyi(d),"Voltar")],x),B.u,B.h,B.k,0,null)],x)
v=u.a==="ok"
if(v)B.e.n(w,A.a([B.V,D.cjb,B.by],x))
else w.push(B.a0)
x=this.a
if(!v)B.e.n(w,x.bf5(u))
else B.e.n(w,x.b_w(u))
return A.db(w,null,B.O9,null,!1,!1)},
$S:z+2}
C.cyi.prototype={
$0(){return A.an(this.a,!1).jg()},
$S:0}
C.cyh.prototype={
$0(){var x=this.a
return x.p(new C.cyg(x))},
$S:0}
C.cyg.prototype={
$0(){var x=this.a
return x.d=x.Ll()},
$S:0}
C.cyf.prototype={
$0(){var x=this.a.c
x.toString
return A.ac(x).ad("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cyd.prototype={
$0(){return this.a.RX(this.b,this.c)},
$S:0}
C.cye.prototype={
$0(){var x=this.a.c
x.toString
return A.ac(x).ad("/cobrar",null,y.X)},
$S:0}
C.bN0.prototype={
$0(){},
$S:0}
C.bP6.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.j.aM(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dg(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bP_.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bP0.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bP1.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bPd.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.h9(new A.aa(Date.now(),0,!1)))x.a5s("expired")
else x.p(new C.bPc())},
$S:61}
C.bPc.prototype={
$0(){},
$S:0}
C.bPe.prototype={
$1(d){return this.aFr(d)},
aFr(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.alX(A.R(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.i(t,"state"),"paid"))s.a5s("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:357}
C.bP5.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bPb.prototype={
$1(d){var x=null
return new A.eV(D.caN,D.ce2,A.a([new A.ao(A.cU(B.n2,x,x,new C.bP9(d),x,x),x),new A.ao(A.bA(D.cbW,new C.bPa(this.a,d),x),x)],y.p),x)},
$S:19}
C.bP9.prototype={
$0(){return A.an(this.a,!1).bv()},
$S:0}
C.bPa.prototype={
$0(){A.an(this.b,!1).bv()
var x=this.a.c
x.toString
A.ac(x).ad("/partner-payments/setup",null,y.X)},
$S:0}
C.bOY.prototype={
$1(d){var x=null
return new A.eV(D.cdH,D.cd9,A.a([new A.ao(A.cU(D.ce1,x,x,new C.bOW(d),x,x),x),new A.ao(A.bA(D.cbS,new C.bOX(d),x),x)],y.p),x)},
$S:19}
C.bOW.prototype={
$0(){return A.an(this.a,!1).an(!1)},
$S:0}
C.bOX.prototype={
$0(){return A.an(this.a,!1).an(!0)},
$S:0}
C.bOZ.prototype={
$0(){return this.a.r=null},
$S:0}
C.bP4.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kP(0,B.kh)},
$S:0}
C.bPf.prototype={
$2(d,e){if(!d)this.a.alp()},
$S:187}
C.bP2.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a5(16),t=A.a5(16)
return A.Y(A.bq(x,!0,x,A.hY(!1,B.aS,!0,x,A.fx(!1,t,!0,A.aA(A.c9(w?D.aFd:A.h(d,x,x,x,x,B.n1,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bP3(this.a,d),x,x,x,x,x,x,x),B.q,B.t,0,x,x,new A.fM(u,D.KI),x,x,B.dd),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a8,x),1)},
$S:139}
C.bP3.prototype={
$0(){return this.a.bf0(this.b)},
$S:0}
C.bP8.prototype={
$2(d,e){var x=null
return A.y(x,A.H(A.a([A.Y(A.h(d,x,x,x,x,B.bX,x,x),1),e],y.p),B.u,B.h,B.k,0,x),B.q,x,x,D.KV,x,x,x,B.ck,x,x,x)},
$S:1404}
C.bP7.prototype={
$0(){var x=this.a.c
x.toString
return A.an(x,!1).jg()},
$S:0}
C.cnC.prototype={
$0(){return this.a.d=null},
$S:0}
C.cnD.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cnA.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aFI(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aFI(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.alX(A.R(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a7(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.ak7)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b1d(A.p(t)))
v=A.cQK(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:145}
C.cnB.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.p0
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.alX(A.R(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.T(r.o(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1405}
C.cnE.prototype={
$0(){return A.i4(this.a,!0)},
$S:0}
C.cnF.prototype={
$0(){return A.i4(this.a,!0)},
$S:0}
C.czW.prototype={
$0(){return A.i4(this.a,!0)},
$S:0}
C.czX.prototype={
$0(){return A.i4(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dOx","dGv",4)
var u
w(u=C.acH.prototype,"galq","RY",0)
v(u,"gbaV","a5s",3)
w(u,"gb_u","Dw",0)
w(u,"gb9O","apb",1)
w(u,"gb_t","alp",1)
w(C.agu.prototype,"gb_v","J4",0)})();(function inheritance(){var x=a.inheritMany
x(A.O,[C.awF,C.a6F,C.azu,C.G5])
x(A.bE,[C.cND,C.bPd,C.bPe,C.bPb,C.bOY,C.bP2,C.cnA])
x(A.G,[C.ak9,C.Hd,C.wv,C.wj,C.aQb])
x(A.J,[C.G6,C.Dr,C.Fp])
x(A.a1,[C.aPu,C.acH,C.agu])
x(A.bU,[C.cyb,C.cyc,C.cyi,C.cyh,C.cyg,C.cyf,C.cyd,C.cye,C.bN0,C.bP6,C.bP_,C.bP0,C.bP1,C.bPc,C.bP5,C.bP9,C.bPa,C.bOW,C.bOX,C.bOZ,C.bP4,C.bP3,C.bP7,C.cnC,C.cnD,C.cnB,C.cnE,C.cnF,C.czW,C.czX])
x(A.cN,[C.cyj,C.bPf,C.bP8])})()
A.bI(b.typeUniverse,JSON.parse('{"ak9":{"G":[],"e":[],"f":[]},"Hd":{"G":[],"e":[],"f":[]},"G6":{"J":[],"e":[],"f":[]},"aPu":{"a1":["G6"]},"wv":{"G":[],"e":[],"f":[]},"wj":{"G":[],"e":[],"f":[]},"Dr":{"J":[],"e":[],"f":[]},"acH":{"a1":["Dr"]},"Fp":{"J":[],"e":[],"f":[]},"agu":{"a1":["Fp"]},"aQb":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cH"),E:x("r<azu>"),s:x("r<c>"),p:x("r<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dL"),K:x("O"),y:x("a6F"),m:x("ov"),k:x("+(c,bp)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,awF?)"),A:x("G5"),N:x("c"),v:x("aW<G5>"),q:x("dl"),x:x("B"),z:x("@"),g:x("t<@>?"),X:x("O?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.KI=new A.bc(B.be,0.5,B.ah,-1)
D.ag3=new A.dD(D.KI,B.a6,B.a6,B.a6)
D.KV=new A.S(null,null,D.ag3,null,null,null,B.z)
D.ak7=new A.Dw("invalid_state")
D.at0=new A.a_(14,18,14,18)
D.aD5=new A.b3(57483,"HeroiconsSolid",null,!1)
D.aFd=new A.aZ(D.aD5,22,B.y,null,null,null)
D.aGq=new A.dK(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aN,null,null,B.aN,B.aN,!0,null,null,null,null)
D.bZw=new A.kZ(40,40,20,B.t,0,null)
D.bZp=new A.kZ(null,32,12,B.t,1,null)
D.aAK=new A.bw(1,B.ak,D.bZp,null)
D.bxu=x([D.bZw,B.ae,D.aAK],y.p)
D.bVw=new A.lk(B.bK,B.h,B.k,B.u,null,B.cc,null,0,D.bxu,null)
D.bZq=new A.kZ(null,120,22,B.t,1,null)
D.bZv=new A.kZ(null,56,22,B.t,2,null)
D.bZy=new A.kZ(null,52,26,B.t,2,null)
D.aJz=x([D.bVw,B.by,D.bZq,B.V,D.bZv,B.a0,D.bZy],y.p)
D.byj=x(["1","2","3"],y.s)
D.bx1=x(["4","5","6"],y.s)
D.buR=x(["7","8","9"],y.s)
D.b7P=x(["00","0","del"],y.s)
D.bCU=x([D.byj,D.bx1,D.buR,D.b7P],A.C("r<t<c>>"))
D.a2x=new C.a6F("error",null,"",0,null)
D.bS_=new A.T("Cancelado",!1)
D.bS8=new A.T("Expirou",!1)
D.bTw=new A.T("\xc0 espera\u2026",!1)
D.bU2=new A.bW(I.kX,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bUs=new A.bW(B.fL,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bUH=new A.bW(B.oh,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bUK=new A.bW(B.Eo,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bA4=x([],y.E)
D.Ht=new C.G5("error",null,null,null,D.bA4,"entry",null)
D.avo=new A.pn(B.he,150,3,null,null)
D.ajM=new A.eC(B.H,null,null,D.avo,null)
D.bZ8=new A.bK(null,214,D.ajM,null)
D.bZS=new A.yu(!1,3,null)
D.c30=new A.N(!0,B.y,null,null,null,null,44,B.F,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c7e=new A.N(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cal=new A.D("Leste o QR agora",null,B.K,null,null,null,null,null,null,null)
D.caz=new A.D("O qu\xea",null,B.K,null,null,null,null,null,null,null)
D.caN=new A.D("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.caT=new A.D("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.kj,null,null,null,null,null,null,null)
D.cbS=new A.D("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.cbW=new A.D("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.ccG=new A.D("Ver perfil",null,B.tf,null,null,null,null,null,null,null)
D.cd9=new A.D("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cdH=new A.D("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.ce1=new A.D("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.ce2=new A.D("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cep=new A.D("Cobrar",null,B.lt,null,null,null,null,null,null,null)
D.cjb=new A.D("Quem \xe9",null,B.fY,null,null,null,null,null,null,null)
D.crA=new C.wv("Verificado",!0,null)
D.adw=new C.wv("Por registar",!1,null)
D.crB=new C.wv("Sem bilhete pago",!1,null)
D.crC=new C.wv("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dZE","cXY",()=>{var w=A.a5(16)
return A.dsv(A.b0(B.be,0.5),w,null,B.t,null,null,B.z)})})()};
(a=>{a["16iOrF9JUM8L4lvvMfjPTvHJQV4="]=a.current})($__dart_deferred_initializers__);