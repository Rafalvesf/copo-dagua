((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cIU(d,e){return C.dKM(d,e)},
dKM(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cIU=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("create_pay_request",A.S(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cIU)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.cV(A.p(J.i(s,"expires_at")))
p=p==null?null:p.dH()
if(p==null)p=new A.aa(Date.now(),0,!1).e8(6e8)
v=new A.Zg(null,new C.awa(r,q,p))
x=1
break}r=r.b(s)?A.p(J.i(s,"result")):"error"
v=new A.Zg(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.Zg("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cIU,w)},
cI4(d){return C.dK5(d)},
dK5(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cI4=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.P().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aF("cancel_pay_request",A.S(["p_id",d],y.N,s),s),$async$cI4)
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
return A.m($async$cI4,w)},
dMH(d,e){var x=$.P().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.M_(0,"pay-request-"+d,B.yt).NU(new C.cL3(e),B.GT,new G.Fy(H.yf,"id",d),"public","pay_requests").PK(0)},
cNX(d){return C.dNU(d)},
dNU(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cNX=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("pay_request_info",A.S(["p_code",d],y.N,q),q),$async$cNX)
case 7:s=f
if(!y.f.b(s)){v=D.a21
x=1
break}r=A.p(J.i(s,"result"))
q=A.w(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.p(p==null?"":p)
o=A.aF(J.i(s,"amount_cents"))
o=o==null?null:B.k.F(o)
if(o==null)o=0
n=A.w(J.i(s,"description"))
v=new C.a6x(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a21
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cNX,w)},
alC(d){return C.dL9(d)},
dL9(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$alC=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.P().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f2("event-pay",d),$async$alC)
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
return A.m($async$alC,w)},
awa:function awa(d,e,f){this.a=d
this.b=e
this.c=f},
cL3:function cL3(d){this.a=d},
a6x:function a6x(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cSy(d){return C.dOA(d)},
dOA(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cSy=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aF("scan_qr",A.S(["p_token",b0],y.N,o),o),$async$cSy)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.Hc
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
a1=A.cV(A.p(a1==null?"":a1))
a2=A.w(h.h(i,"booking_number"))
a3=A.aF(h.h(i,"people"))
a3=a3==null?null:B.k.F(a3)
a4=J.o(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.w(J.i(g,"status")):null
if(a5){a5=A.aF(J.i(g,"quantity"))
a5=a5==null?null:B.k.F(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cV(A.p(a7==null?"":a7))
a7=a7==null?null:a7.dH()
J.o(h.h(i,"can_charge"),!0)
J.bo(r,new C.ayY(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.w(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dM(p)
p=p===!0?"entry":"profile"}k=A.w(J.i(s,"profile_id"))
v=new C.G0(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cP){v=D.Hc
x=1
break}else{v=D.Hc
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cSy,w)},
aWj(d,e){return C.dOz(d,e)},
dOz(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aWj=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.P().b
p===$&&A.b()
x=10
return A.d(p.aF("scan_booking_arrival",A.S(["p_scan",d,"p_booking",e.c],r,q),q),$async$aWj)
case 10:o=g
x=8
break
case 9:p=$.P().b
p===$&&A.b()
x=11
return A.d(p.aF("scan_check_in",A.S(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aWj)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.Ze(null,"error")
x=1
break}r=A.p(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cV(A.p(q==null?"":q))
q=q==null?null:q.dH()
v=new A.Ze(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.Ze(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aWj,w)},
ayY:function ayY(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
G0:function G0(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d_q(d){return B.f.aO(B.j.k(A.hZ(d)),2,"0")+":"+B.f.aO(B.j.k(A.hN(d)),2,"0")},
d9n(d){return new C.G1(d,null)},
dpz(){return new C.Df(null)},
dwc(d){return new C.Fk(d,null)},
dDh(d){var x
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
default:x=A.aW2(d)
break}return x},
dDj(d){var x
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
dDi(d){var x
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
ajU:function ajU(d,e){this.c=d
this.a=e},
H8:function H8(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
G1:function G1(d,e){this.c=d
this.a=e},
aOZ:function aOZ(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cw6:function cw6(d,e){this.a=d
this.b=e},
cw7:function cw7(d,e,f){this.a=d
this.b=e
this.c=f},
cwe:function cwe(d){this.a=d},
cwd:function cwd(d){this.a=d},
cwc:function cwc(d){this.a=d},
cwb:function cwb(d){this.a=d},
cwa:function cwa(d,e){this.a=d
this.b=e},
cw8:function cw8(d,e,f){this.a=d
this.b=e
this.c=f},
cw9:function cw9(d){this.a=d},
wm:function wm(d,e,f){this.c=d
this.d=e
this.a=f},
wc:function wc(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bMT:function bMT(){},
Df:function Df(d){this.a=d},
acv:function acv(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bOY:function bOY(d,e){this.a=d
this.b=e},
bOR:function bOR(d){this.a=d},
bOS:function bOS(d){this.a=d},
bOT:function bOT(d,e){this.a=d
this.b=e},
bP4:function bP4(d,e){this.a=d
this.b=e},
bP3:function bP3(){},
bP5:function bP5(d,e){this.a=d
this.b=e},
bOX:function bOX(d,e){this.a=d
this.b=e},
bP2:function bP2(d){this.a=d},
bP0:function bP0(d){this.a=d},
bP1:function bP1(d,e){this.a=d
this.b=e},
bOP:function bOP(){},
bON:function bON(d){this.a=d},
bOO:function bOO(d){this.a=d},
bOQ:function bOQ(d){this.a=d},
bOW:function bOW(d){this.a=d},
bP6:function bP6(d){this.a=d},
bOU:function bOU(d){this.a=d},
bOV:function bOV(d,e){this.a=d
this.b=e},
bP_:function bP_(){},
bOZ:function bOZ(d){this.a=d},
Fk:function Fk(d,e){this.c=d
this.a=e},
agh:function agh(){this.c=this.a=this.d=null},
clJ:function clJ(d){this.a=d},
clK:function clK(d,e){this.a=d
this.b=e},
clH:function clH(d){this.a=d},
clI:function clI(d){this.a=d},
clL:function clL(d){this.a=d},
clM:function clM(d){this.a=d},
aPH:function aPH(d,e,f){this.c=d
this.d=e
this.a=f},
cxR:function cxR(d){this.a=d},
cxS:function cxS(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[87]
G=c[125]
H=c[239]
C=a.updateHolder(c[14],C)
D=c[285]
I=c[230]
K=c[286]
L=c[56]
F=c[287]
C.awa.prototype={}
C.a6x.prototype={}
C.ayY.prototype={}
C.G0.prototype={
gaq(d){return this.c}}
C.ajU.prototype={
t(d){var x=null
return A.y(x,this.c,B.r,x,x,$.cV_(),x,x,x,B.cM,x,x,x)}}
C.H8.prototype={
t(d){var x=null,w=A.a([A.a3(A.h(this.c,x,x,x,x,B.c1,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.h(v,x,x,x,x,B.bA,x,x))
v=this.e
if(v!=null)w.push(v)
return A.y(x,A.L(w,B.u,B.h,B.l,0,x),B.r,x,x,D.Kz,x,x,x,B.ek,x,x,x)}}
C.G1.prototype={
P(){return new C.aOZ(A.E(y.N,y.R))}}
C.aOZ.prototype={
KM(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$KM=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cSy(u.a.c),$async$KM)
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
a48(d,e){var x=e.c
return x==null?"e"+e.b:x},
Rp(d,e){return this.aUS(d,e)},
aUS(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Rp=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cw6(u,e))
t=d.b
t.toString
x=3
return A.d(C.aWj(t,e),$async$Rp)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cw7(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$Rp,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.KM()
return A.cN(null,B.bx,A.bF(!0,A.b8F(new C.cwe(x),w,y.A),null,B.Z,!0),!0,null)},
bdC(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bSU
break
case"own_code":x=D.bT8
break
case"not_found":x=D.bSu
break
default:x=D.bTb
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
q=A.a([B.l0,A.aY(r,o?B.X:B.fY,p,p,96),B.a0,A.h(v,p,p,p,p,B.hu,B.a3,p),B.M,A.h(u,p,p,p,p,D.c5f,B.a3,p)],x)
if(o)B.e.n(q,A.a([B.dN,new A.am(A.bE(B.td,new C.cwc(this),p),p)],x))
return q},
bcO(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.L(A.a([new A.ci(r,44,d.d,!1,!0,s),B.aj,A.a3(A.x(A.a([A.h(r,s,s,s,s,B.jp,s,s),D.c8h],x),B.G,B.h,B.l),1),B.ab,D.cp8],x),B.u,B.h,B.l,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.S,new A.dc(B.bl,s,s,A.aG(new A.am(A.hu(D.caz,new C.cwa(this,d),A.fY(s,s,B.t,s,s,s,s,s,s,B.x,s,s,B.c7,s,B.aa,B.bi,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ajU(A.x(w,B.E,B.h,B.l),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bS,D.c8O],x))
else for(t=0;t<v.length;v.length===u||(0,A.I)(v),++t)B.e.n(w,this.b6o(0,d,v[t]))
return w},
b6o(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a48(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
s=i}i=A.h(k?"A TUA MARCA\xc7\xc3O":"ENTRADA NO TEU EVENTO",n,n,n,n,B.aG,n,n)
x=y.p
r=A.a([A.h(f.d,n,n,n,n,B.jp,n,n)],x)
q=f.e
if(q!=null)r.push(new A.Q(B.nv,A.h(B.cs[A.ej(q)-1]+" "+A.aw(q)+" "+B.be[A.ap(q)-1],n,n,n,n,B.L,n,n),n))
r.push(B.ac)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.H8("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.H8("Pessoas",A.p(p),n,n))
q.push(new C.H8("Chegada",n,v?new C.wm("Registada \xe0s "+C.d_q(w),!0,n):D.acU,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wm(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.cpa
p=v?new C.wm("Registada \xe0s "+C.d_q(w),!0,n):D.acU
B.e.n(r,A.a([new C.H8("Bilhete",n,q,n),new C.H8("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.Q(B.jM,A.h(t,n,n,n,n,B.ki,n,n),n))
i=A.a([B.bS,i,B.ar,new C.ajU(A.x(r,B.E,B.h,B.l),n)],x)
if(s||k)i.push(B.S)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cw8(o,e,f):n
if(r===m)r=B.yT
else r=A.h(k?"Registar chegada":"Registar entrada",n,n,n,n,B.l9,n,n)
t.push(A.a3(A.aG(new A.am(A.bE(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.af)
x.push(A.a3(A.aG(new A.am(A.hu(D.ccg,new C.cw9(o),A.fY(n,n,B.t,n,n,n,n,n,n,B.x,n,n,n,n,B.aa,B.bi,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.L(t,B.u,B.h,B.l,0,n))
return i}}
C.wm.prototype={
t(d){var x=null,w=this.d,v=w?B.d4:B.e5,u=A.a5(999)
return A.y(x,A.h(this.c,x,x,x,x,A.aH(x,x,w?B.d5:B.cr,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.r,x,x,new A.R(v,x,x,u,x,x,B.z),x,x,x,B.dI,x,x,x)}}
C.wc.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.ms:A.h(x.c,w,w,w,w,B.eK,w,w)
if(x.e)v=new A.am(A.hu(u,x.d,A.fY(w,w,B.t,w,w,w,w,w,w,B.x,w,w,w,w,B.aa,B.bi,w,w,w,w)),w)
else{v=v?new C.bMT():x.d
v=new A.am(A.bE(u,v,A.cc(B.x,B.x.c3(0.35),B.t,B.t,w,w,B.aa,w,w,w)),w)}return A.aG(v,52,1/0)}}
C.Df.prototype={
P(){return new C.acv(new A.aI(B.ao,$.ab()))}}
C.acv.prototype={
m(){this.UN()
var x=this.e
x.a_$=$.ab()
x.X$=0
this.a7()},
UN(){var x,w=this,v=w.y
if(v!=null){x=$.P().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.y3(v)}w.y=null
v=w.z
if(v!=null)v.aJ(0)
v=w.Q
if(v!=null)v.aJ(0)},
bdx(d){this.p(new C.bOY(this,d))},
Rq(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$Rq=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bOR(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cIU(s,t.length===0?null:t),$async$Rq)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bOS(u))
q=r.b
if(q==null){s=r.a
v=u.biS(s==null?"error":s)
x=1
break}u.p(new C.bOT(u,q))
u.bmm(q)
case 1:return A.l(v,w)}})
return A.m($async$Rq,w)},
bmm(d){var x=this
x.UN()
x.y=C.dMH(d.a,x.gb9u())
x.z=A.rn(B.hE,new C.bP4(x,d))
x.Q=A.rn(B.uU,new C.bP5(x,d))},
a4Q(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bOX(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aJ(0)
x=w.Q
if(x!=null)x.aJ(0)}},
biS(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hf(!0,new C.bP2(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.O(y.q).f.a4(A.c7(w,w,w,w,w,B.y,w,A.h(x,w,w,w,w,w,w,w),w,B.U,w,w,w,w,w,w,w,w,w,w))},
D7(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$D7=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.hf(!0,new C.bOP(),t,y.x),$async$D7)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cI4(s.a),$async$D7)
case 6:if(u.c==null){x=1
break}case 4:u.UN()
u.p(new C.bOQ(u))
case 1:return A.l(v,w)}})
return A.m($async$D7,w)},
aop(){this.UN()
this.p(new C.bOW(this))},
akE(){var x,w=this
if(w.r!=null)if(w.w==="open")w.D7()
else w.aop()
else{x=w.c
x.toString
A.ao(x,!1).jh()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.l_(B.kF,!1,x.gaZe(),"Voltar"),s=A.h(u?"Cobrar":"QR para pagar",w,w,w,w,B.hu,w,w)
return A.cYa(u,A.cN(w,B.bx,A.bF(!0,new A.Q(K.NC,A.x(A.a([new A.dc(B.bl,w,w,t,w),B.S,s,B.bS,A.a3(u?x.b6x():x.be_(v),1)],y.p),B.E,B.h,B.l),w),w,B.Z,!0),!0,w),new C.bP6(x),y.K)},
b6x(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bOU(o),j=$.cV_(),i=y.p
j=A.y(n,A.x(A.a([A.h(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.L,B.a3,n),B.ac,A.bj(n,n,n,A.h(E.cJe(m),n,n,n,n,D.c18,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a4,n)],i),B.u,B.h,B.l),B.r,n,n,j,n,n,n,D.aso,n,n,n)
m=A.a5(999)
x=A.aV(B.bc,0.5)
m=A.a([j,B.ac,A.y(n,A.L(A.a([D.c8u,B.af,A.a3(A.cs(n,B.a8,!1,n,!0,B.y,n,A.cv(),o.e,n,n,n,n,n,2,D.aFB,B.a1,!0,n,!0,n,!1,n,B.aC,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ak,n,n,n,n,n,n,n,n,n,n,n,B.mA,!0,B.ax,n,B.fR,n,n,n,n),1)],i),B.u,B.h,B.l,0,n),B.r,n,n,new A.R(B.t,n,x,m,n,n,B.z),n,44,n,B.c7,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bC_[w]
x=B.e.gJ(v)==="1"?16:10
u=A.a([],i)
for(t=A.e6(v,0,j),s=J.an(t.a),r=t.b,t=new A.bJ(s,r,A.u(t).i("bJ<1>"));t.q();){q=t.c
q=q>=0?new A.Y(r+q,s.gD(s)):A.ak(A.bX())
p=A.a([],i)
if(q.a>0)p.push(B.af)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bQ(n,x,n,n),A.L(u,B.u,B.h,B.l,0,n)],i))}m=A.a3(A.cX(m,n,B.Z,n,n,!1,!1),1)
j=o.f
return A.x(A.a([m,B.S,new C.wc("Mostrar o QR para pagar",l?o.gakF():n,!1,j,n)],i),B.E,B.h,B.l)},
be_(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.cd(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.j.aL(h,1e6)
w=""+B.j.aL(x,60)+":"+B.f.aO(B.j.k(B.j.aD(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.Y("Pago \xe0s "+C.d_q(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bQZ
break
case"cancelled":h=D.bQR
break
default:h=D.bS4
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bP_()
q=j.c
q.toString
q=A.n6(q,!1).a0(0,$.bc(),y.D).b
p=q==null?i:q.x
q=$.cV_()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.h(B.f.B(p),i,i,i,i,B.jp,B.a3,i))
n.push(new A.Q(B.nv,A.h(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.L,B.a3,i),i))
n.push(B.S)
if(g)n.push(D.bXp)
else{m=A.a5(16)
l=A.aV(B.bc,0.5)
k=f?1:0.15
n.push(A.y(i,A.fA(A.bqL(B.t,A.kI("/pagar/"+d.b),B.GV,B.GW,B.Z,"QR para pagar "+E.cJe(j.d),186),k),B.r,i,i,new A.R(B.t,i,l,m,i,i,B.z),i,i,i,B.cM,i,i,i))}n.push(B.S)
n.push(A.h(E.cJe(j.d),i,i,i,i,B.hu,i,i))
n.push(B.aS)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.h(m,i,i,i,i,B.L,B.a3,i))
if(f)B.e.n(n,A.a([B.ac,D.cpb],o))
q=A.y(i,A.x(n,B.u,B.h,B.l),B.r,i,i,q,i,i,i,B.cM,i,i,i)
n=A.bj(i,i,i,h.$2("Estado",new C.wm(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a4,i)
h=A.a([A.a3(A.cX(A.a([q,B.aD,n,h.$2("Expira em",A.h(f?w:"\u2014",i,i,i,i,B.bA,i,i))],o),i,B.Z,i,i,!1,!1),1),B.S],o)
if(f)h.push(new C.wc("Cancelar cobran\xe7a",j.gaZf(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wc("Nova cobran\xe7a",j.gb8o(),!1,!1,i),B.ac,new C.wc("Fechar",new C.bOZ(j),!0,!1,i)],o))
else h.push(new C.wc("Mostrar outro QR",j.gakF(),!1,j.f,i))
return A.x(h,B.E,B.h,B.l)}}
C.Fk.prototype={
P(){return new C.agh()}}
C.agh.prototype={
ae(){this.ar()
this.Iz()},
Iz(){var x=0,w=A.n(y.H),v=this,u
var $async$Iz=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.clJ(v))
x=2
return A.d(C.cNX(v.a.c),$async$Iz)
case 2:u=e
if(v.c!=null)v.p(new C.clK(v,u))
return A.l(null,w)}})
return A.m($async$Iz,w)},
aSq(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.nS("",d.c,"pay_request",d.d/100,x,x,new C.clH(this),!1,new C.clI(d),B.VN,x,w,C.dLc(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.UL(this.aSq(t),u)
x=s?"Pagar":C.dDj(t.a)
if(s)s=D.aIC
else{s=t.a
w=y.p
v=A.a([A.bZ(A.Jx(s==="paid"?B.h4:B.qe,3,u,120),u,u),B.S,A.h(C.dDi(s),u,u,u,u,B.jm,B.a3,u),B.bt],w)
if(s==="error")B.e.n(v,A.a([new C.wc("Tentar outra vez",this.gaZg(),!1,!1,u),B.ac,new C.wc("Fechar",new C.clL(d),!0,!1,u)],w))
else v.push(new C.wc("OK",new C.clM(d),!1,!1,u))
s=v}return new C.aPH(x,s,u)}}
C.aPH.prototype={
t(d){var x=null,w=A.aS(d,x,y.w).w,v=A.a3(A.d4(B.bz,x,B.a1,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cxR(d),x,x,x,x,x,x,!1,B.aZ),1),u=y.p,t=A.a([A.bZ(A.y(x,x,B.r,x,x,new A.R(F.LN,x,x,A.a5(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aD,A.L(A.a([A.a3(A.h(this.c,x,x,x,x,B.b5,x,x),1),A.l_(B.hf,!1,new C.cxS(d),"Fechar")],u),B.u,B.h,B.l,0,x),B.a0],u)
B.e.n(t,this.d)
return A.hj(!1,B.aK,!0,x,A.x(A.a([v,A.y(x,A.x(t,B.E,B.h,B.J),B.r,x,x,F.KB,x,x,x,new A.a1(20,10,20,20+w.r.d),x,x,1/0)],u),B.u,B.k1,B.l),B.r,x,0,x,x,x,x,x,B.fl)}}
var z=a.updateTypes(["D<~>()","~()","G(N,m4<G0>)","~(c)","c(c)"])
C.cL3.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:135}
C.cw6.prototype={
$0(){var x=this.a
return x.f=x.a48(0,this.b)},
$S:0}
C.cw7.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a48(0,this.b),this.c)},
$S:0}
C.cwe.prototype={
$2(d,e){var x,w,v,u=null,t=e.b
if(t==null)return D.bY8
x=y.p
w=A.a([A.L(A.a([A.l_(B.kF,!1,new C.cwd(d),"Voltar")],x),B.u,B.h,B.l,0,u)],x)
v=t.a==="ok"
if(v)B.e.n(w,A.a([B.S,D.cgQ,B.bS],x))
else w.push(B.a0)
x=this.a
if(!v)B.e.n(w,x.bdC(t))
else B.e.n(w,x.bcO(t))
return A.cX(w,u,B.D0,u,u,!1,!1)},
$S:z+2}
C.cwd.prototype={
$0(){return A.ao(this.a,!1).jh()},
$S:0}
C.cwc.prototype={
$0(){var x=this.a
return x.p(new C.cwb(x))},
$S:0}
C.cwb.prototype={
$0(){var x=this.a
return x.d=x.KM()},
$S:0}
C.cwa.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cw8.prototype={
$0(){return this.a.Rp(this.b,this.c)},
$S:0}
C.cw9.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/cobrar",null,y.X)},
$S:0}
C.bMT.prototype={
$0(){},
$S:0}
C.bOY.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.j.aL(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dk(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bOR.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bOS.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bOT.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bP4.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.h1(new A.aa(Date.now(),0,!1)))x.a4Q("expired")
else x.p(new C.bP3())},
$S:60}
C.bP3.prototype={
$0(){},
$S:0}
C.bP5.prototype={
$1(d){return this.aEs(d)},
aEs(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.alC(A.S(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.i(t,"state"),"paid"))s.a4Q("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:478}
C.bOX.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bP2.prototype={
$1(d){var x=null
return new A.f2(D.c8I,D.cbU,A.a([new A.am(A.cR(B.mC,x,x,new C.bP0(d),x,x),x),new A.am(A.bE(D.c9P,new C.bP1(this.a,d),x),x)],y.p),x)},
$S:19}
C.bP0.prototype={
$0(){return A.ao(this.a,!1).bz()},
$S:0}
C.bP1.prototype={
$0(){A.ao(this.b,!1).bz()
var x=this.a.c
x.toString
A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
C.bOP.prototype={
$1(d){var x=null
return new A.f2(D.cbz,D.cb3,A.a([new A.am(A.cR(D.cbT,x,x,new C.bON(d),x,x),x),new A.am(A.bE(D.c9L,new C.bOO(d),x),x)],y.p),x)},
$S:19}
C.bON.prototype={
$0(){return A.ao(this.a,!1).ao(!1)},
$S:0}
C.bOO.prototype={
$0(){return A.ao(this.a,!1).ao(!0)},
$S:0}
C.bOQ.prototype={
$0(){return this.a.r=null},
$S:0}
C.bOW.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kP(0,B.kd)},
$S:0}
C.bP6.prototype={
$2(d,e){if(!d)this.a.akE()},
$S:286}
C.bOU.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a5(16),t=A.a5(16)
return A.a3(A.bj(x,!0,x,A.hj(!1,B.aK,!0,x,A.f1(!1,t,!0,A.aG(A.bZ(w?D.aEp:A.h(d,x,x,x,x,B.p5,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bOV(this.a,d),x,x,x,x,x,x,x),B.r,B.t,0,x,x,new A.eX(u,D.Km),x,x,B.cV),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a4,x),1)},
$S:211}
C.bOV.prototype={
$0(){return this.a.bdx(this.b)},
$S:0}
C.bP_.prototype={
$2(d,e){var x=null
return A.y(x,A.L(A.a([A.a3(A.h(d,x,x,x,x,B.c1,x,x),1),e],y.p),B.u,B.h,B.l,0,x),B.r,x,x,D.Kz,x,x,x,B.ck,x,x,x)},
$S:1370}
C.bOZ.prototype={
$0(){var x=this.a.c
x.toString
return A.ao(x,!1).jh()},
$S:0}
C.clJ.prototype={
$0(){return this.a.d=null},
$S:0}
C.clK.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.clH.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aEK(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aEK(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.alC(A.S(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a6(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.ajB)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b0A(A.p(t)))
v=A.cNY(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:131}
C.clI.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.oI
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.alC(A.S(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.Y(r.o(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1371}
C.clL.prototype={
$0(){return A.ii(this.a,!0)},
$S:0}
C.clM.prototype={
$0(){return A.ii(this.a,!0)},
$S:0}
C.cxR.prototype={
$0(){return A.ii(this.a,!0)},
$S:0}
C.cxS.prototype={
$0(){return A.ii(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dLc","dDh",4)
var u
w(u=C.acv.prototype,"gakF","Rq",0)
v(u,"gb9u","a4Q",3)
w(u,"gaZf","D7",0)
w(u,"gb8o","aop",1)
w(u,"gaZe","akE",1)
w(C.agh.prototype,"gaZg","Iz",0)})();(function inheritance(){var x=a.inheritMany
x(A.M,[C.awa,C.a6x,C.ayY,C.G0])
x(A.bv,[C.cL3,C.bP4,C.bP5,C.bP2,C.bOP,C.bOU,C.clH])
x(A.G,[C.ajU,C.H8,C.wm,C.wc,C.aPH])
x(A.H,[C.G1,C.Df,C.Fk])
x(A.Z,[C.aOZ,C.acv,C.agh])
x(A.bU,[C.cw6,C.cw7,C.cwd,C.cwc,C.cwb,C.cwa,C.cw8,C.cw9,C.bMT,C.bOY,C.bOR,C.bOS,C.bOT,C.bP3,C.bOX,C.bP0,C.bP1,C.bON,C.bOO,C.bOQ,C.bOW,C.bOV,C.bOZ,C.clJ,C.clK,C.clI,C.clL,C.clM,C.cxR,C.cxS])
x(A.cL,[C.cwe,C.bP6,C.bP_])})()
A.bD(b.typeUniverse,JSON.parse('{"ajU":{"G":[],"e":[],"f":[]},"H8":{"G":[],"e":[],"f":[]},"G1":{"H":[],"e":[],"f":[]},"aOZ":{"Z":["G1"]},"wm":{"G":[],"e":[],"f":[]},"wc":{"G":[],"e":[],"f":[]},"Df":{"H":[],"e":[],"f":[]},"acv":{"Z":["Df"]},"Fk":{"H":[],"e":[],"f":[]},"agh":{"Z":["Fk"]},"aPH":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cH"),E:x("r<ayY>"),s:x("r<c>"),p:x("r<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dS"),K:x("M"),y:x("a6x"),m:x("ou"),k:x("+(c,bm)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,awa?)"),A:x("G0"),N:x("c"),v:x("aR<G0>"),q:x("dr"),x:x("C"),z:x("@"),g:x("t<@>?"),X:x("M?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Km=new A.ba(B.bc,0.5,B.ae,-1)
D.af6=new A.dA(D.Km,B.ad,B.ad,B.ad)
D.Kz=new A.R(null,null,D.af6,null,null,null,B.z)
D.ajB=new A.Dl("invalid_state")
D.aso=new A.a1(14,18,14,18)
D.aCp=new A.b2(57483,"HeroiconsSolid",null,!1)
D.aEp=new A.b3(D.aCp,22,B.x,null,null,null)
D.aFB=new A.dE(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aP,null,null,B.aP,B.aP,!0,null,null,null,null)
D.bXN=new A.kA(40,40,20,B.t,0,null)
D.bXF=new A.kA(null,32,12,B.t,1,null)
D.aA2=new A.bI(1,B.at,D.bXF,null)
D.bwE=x([D.bXN,B.aj,D.aA2],y.p)
D.bTV=new A.nW(B.bP,B.h,B.l,B.u,null,B.cd,null,0,D.bwE,null)
D.bXH=new A.kA(null,120,22,B.t,1,null)
D.bXM=new A.kA(null,56,22,B.t,2,null)
D.bXP=new A.kA(null,52,26,B.t,2,null)
D.aIC=x([D.bTV,B.bS,D.bXH,B.S,D.bXM,B.a0,D.bXP],y.p)
D.bxr=x(["1","2","3"],y.s)
D.bwa=x(["4","5","6"],y.s)
D.bu0=x(["7","8","9"],y.s)
D.b6S=x(["00","0","del"],y.s)
D.bC_=x([D.bxr,D.bwa,D.bu0,D.b6S],A.B("r<t<c>>"))
D.a21=new C.a6x("error",null,"",0,null)
D.bQR=new A.Y("Cancelado",!1)
D.bQZ=new A.Y("Expirou",!1)
D.bS4=new A.Y("\xc0 espera\u2026",!1)
D.bSu=new A.bS(I.kI,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bSU=new A.bS(B.fi,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bT8=new A.bS(B.lU,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bTb=new A.bS(B.Ed,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bz3=x([],y.E)
D.Hc=new C.G0("error",null,null,null,D.bz3,"entry",null)
D.auI=new A.oj(B.h4,150,3,null,null)
D.aje=new A.eP(B.H,null,null,D.auI,null)
D.bXp=new A.bQ(null,214,D.aje,null)
D.bY8=new A.vT(!1,3,!1,null)
D.c18=new A.O(!0,B.x,null,null,null,null,44,B.F,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c5f=new A.O(!0,B.x,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c8h=new A.F("Leste o QR agora",null,B.L,null,null,null,null,null,null,null)
D.c8u=new A.F("O qu\xea",null,B.L,null,null,null,null,null,null,null)
D.c8I=new A.F("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.c8O=new A.F("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.kg,null,null,null,null,null,null,null)
D.c9L=new A.F("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.c9P=new A.F("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.caz=new A.F("Ver perfil",null,B.t4,null,null,null,null,null,null,null)
D.cb3=new A.F("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cbz=new A.F("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cbT=new A.F("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cbU=new A.F("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.ccg=new A.F("Cobrar",null,B.l9,null,null,null,null,null,null,null)
D.cgQ=new A.F("Quem \xe9",null,B.hu,null,null,null,null,null,null,null)
D.cp8=new C.wm("Verificado",!0,null)
D.acU=new C.wm("Por registar",!1,null)
D.cpa=new C.wm("Sem bilhete pago",!1,null)
D.cpb=new C.wm("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dWb","cV_",()=>{var w=A.a5(16)
return A.dpi(A.aV(B.bc,0.5),w,null,B.t,null,null,B.z)})})()};
(a=>{a["1UAxSLPy9ly+A4lcsl9T+mmKXUI="]=a.current})($__dart_deferred_initializers__);