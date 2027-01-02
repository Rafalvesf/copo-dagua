((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cOm(d,e){return C.dRQ(d,e)},
dRQ(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cOm=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aG("create_pay_request",A.S(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cOm)
case 7:s=g
r=y.f
if(r.b(s)&&J.p(J.i(s,"result"),"ok")){r=A.o(J.i(s,"id"))
q=A.o(J.i(s,"code"))
p=A.cR(A.o(J.i(s,"expires_at")))
p=p==null?null:p.cZ()
if(p==null)p=new A.aa(Date.now(),0,!1).dj(6e8)
v=new A.ZO(null,new C.axx(r,q,p))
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
return A.m($async$cOm,w)},
cNx(d){return C.dR7(d)},
dR7(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cNx=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.Q().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aG("cancel_pay_request",A.S(["p_id",d],y.N,s),s),$async$cNx)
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
return A.m($async$cNx,w)},
dTS(d,e){var x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.MM(0,"pay-request-"+d,B.yS).OF(new C.cQF(e),B.Ho,new G.FY(H.yD,"id",d),"public","pay_requests").Qt(0)},
cTT(d){return C.dV5(d)},
dV5(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cTT=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aG("pay_request_info",A.S(["p_code",d],y.N,q),q),$async$cTT)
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
return A.m($async$cTT,w)},
amT(d){return C.dSg(d)},
dSg(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$amT=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f5("event-pay",d),$async$amT)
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
return A.m($async$amT,w)},
axx:function axx(d,e,f){this.a=d
this.b=e
this.c=f},
cQF:function cQF(d){this.a=d},
a7h:function a7h(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cYH(d){return C.dVS(d)},
dVS(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cYH=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aG("scan_qr",A.S(["p_token",b0],y.N,o),o),$async$cYH)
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
J.bc(r,new C.aAm(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.y(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dL(p)
p=p===!0?"entry":"profile"}k=A.y(J.i(s,"profile_id"))
v=new C.Go(o,n,m,l,r,p,k)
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
return A.m($async$cYH,w)},
aY8(d,e){return C.dVR(d,e)},
dVR(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aY8=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.Q().b
p===$&&A.b()
x=10
return A.d(p.aG("scan_booking_arrival",A.S(["p_scan",d,"p_booking",e.c],r,q),q),$async$aY8)
case 10:o=g
x=8
break
case 9:p=$.Q().b
p===$&&A.b()
x=11
return A.d(p.aG("scan_check_in",A.S(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aY8)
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
return A.m($async$aY8,w)},
aAm:function aAm(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Go:function Go(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d5Q(d){return B.f.aP(B.k.k(A.fZ(d)),2,"0")+":"+B.f.aP(B.k.k(A.fH(d)),2,"0")},
dfJ(d){return new C.Gp(d,null)},
dwm(){return new C.DK(null)},
dD1(d){return new C.FL(d,null)},
dK8(d){var x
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
default:x=A.aXN(d)
break}return x},
dKa(d){var x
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
dK9(d){var x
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
al2:function al2(d,e){this.c=d
this.a=e},
Hy:function Hy(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Gp:function Gp(d,e){this.c=d
this.a=e},
aQz:function aQz(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cAr:function cAr(d,e){this.a=d
this.b=e},
cAs:function cAs(d,e,f){this.a=d
this.b=e
this.c=f},
cAz:function cAz(d){this.a=d},
cAy:function cAy(d){this.a=d},
cAx:function cAx(d){this.a=d},
cAw:function cAw(d){this.a=d},
cAv:function cAv(d,e){this.a=d
this.b=e},
cAt:function cAt(d,e,f){this.a=d
this.b=e
this.c=f},
cAu:function cAu(d){this.a=d},
wH:function wH(d,e,f){this.c=d
this.d=e
this.a=f},
wu:function wu(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bNR:function bNR(){},
DK:function DK(d){this.a=d},
adm:function adm(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bPY:function bPY(d,e){this.a=d
this.b=e},
bPR:function bPR(d){this.a=d},
bPS:function bPS(d){this.a=d},
bPT:function bPT(d,e){this.a=d
this.b=e},
bQ4:function bQ4(d,e){this.a=d
this.b=e},
bQ3:function bQ3(){},
bQ5:function bQ5(d,e){this.a=d
this.b=e},
bPX:function bPX(d,e){this.a=d
this.b=e},
bQ2:function bQ2(d){this.a=d},
bQ0:function bQ0(d){this.a=d},
bQ1:function bQ1(d,e){this.a=d
this.b=e},
bPP:function bPP(){},
bPN:function bPN(d){this.a=d},
bPO:function bPO(d){this.a=d},
bPQ:function bPQ(d){this.a=d},
bPW:function bPW(d){this.a=d},
bQ6:function bQ6(d){this.a=d},
bPU:function bPU(d){this.a=d},
bPV:function bPV(d,e){this.a=d
this.b=e},
bQ_:function bQ_(){},
bPZ:function bPZ(d){this.a=d},
FL:function FL(d,e){this.c=d
this.a=e},
ahl:function ahl(){this.c=this.a=this.d=null},
cpD:function cpD(d){this.a=d},
cpE:function cpE(d,e){this.a=d
this.b=e},
cpB:function cpB(d){this.a=d},
cpC:function cpC(d){this.a=d},
cpF:function cpF(d){this.a=d},
cpG:function cpG(d){this.a=d},
aRh:function aRh(d,e,f){this.c=d
this.d=e
this.a=f},
cCd:function cCd(d){this.a=d},
cCe:function cCe(d){this.a=d}},D,I,K,L,F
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
C.axx.prototype={}
C.a7h.prototype={}
C.aAm.prototype={}
C.Go.prototype={
gaq(d){return this.c}}
C.al2.prototype={
t(d){var x=null
return A.x(x,this.c,B.p,x,x,$.d0m(),x,x,x,B.cJ,x,x,x)}}
C.Hy.prototype={
t(d){var x=null,w=A.a([A.W(A.f(this.c,x,x,x,x,B.bW,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.f(v,x,x,x,x,B.bz,x,x))
v=this.e
if(v!=null)w.push(v)
return A.x(x,A.G(w,B.t,B.h,B.j,0,x),B.p,x,x,D.Lb,x,x,x,B.ex,x,x,x)}}
C.Gp.prototype={
P(){return new C.aQz(A.H(y.N,y.R))}}
C.aQz.prototype={
Lx(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$Lx=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cYH(u.a.c),$async$Lx)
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
for(;;)switch(x){case 0:u.p(new C.cAr(u,e))
t=d.b
t.toString
x=3
return A.d(C.aY8(t,e),$async$S9)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cAs(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$S9,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.Lx()
return A.cE(null,B.br,A.bK(!0,A.atf(new C.cAz(x),w,y.A),null,B.a2,!0),!0,null)},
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
q=A.a([B.ls,A.b2(r,o?B.Z:B.hh,p,p,96),B.a_,A.f(v,p,p,p,p,B.hN,B.a4,p),B.M,A.f(u,p,p,p,p,D.c7X,B.a4,p)],x)
if(o)B.e.n(q,A.a([B.cQ,new A.ap(A.bH(B.tB,new C.cAx(this),p),p)],x))
return q},
b_W(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.G(A.a([new A.cd(r,44,d.d,!1,!0,s),B.a6,A.W(A.w(A.a([A.f(r,s,s,s,s,B.kq,s,s),D.cb6],x),B.G,B.h,B.j),1),B.aa,D.ct_],x),B.t,B.h,B.j,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.V,new A.df(B.bc,s,s,A.aB(new A.ap(A.hA(D.cdy,new C.cAv(this,d),A.hm(s,s,B.u,s,s,s,s,s,s,B.y,s,s,B.cg,s,B.ag,B.b9,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.al2(A.w(w,B.C,B.h,B.j),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bv,D.cbF],x))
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
if(q!=null)r.push(new A.N(B.m8,A.f(B.cd[A.dW(q)-1]+" "+A.aw(q)+" "+B.b0[A.ak(q)-1],n,n,n,n,B.J,n,n),n))
r.push(B.ae)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.Hy("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.Hy("Pessoas",A.o(p),n,n))
q.push(new C.Hy("Chegada",n,v?new C.wH("Registada \xe0s "+C.d5Q(w),!0,n):D.adK,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wH(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.ct0
p=v?new C.wH("Registada \xe0s "+C.d5Q(w),!0,n):D.adK
B.e.n(r,A.a([new C.Hy("Bilhete",n,q,n),new C.Hy("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.N(B.jV,A.f(t,n,n,n,n,B.kp,n,n),n))
i=A.a([B.bv,i,B.an,new C.al2(A.w(r,B.C,B.h,B.j),n)],x)
if(s||k)i.push(B.V)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cAt(o,e,f):n
if(r===m)r=B.zj
else r=A.f(k?"Registar chegada":"Registar entrada",n,n,n,n,B.lC,n,n)
t.push(A.W(A.aB(new A.ap(A.bH(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.af)
x.push(A.W(A.aB(new A.ap(A.hA(D.cfl,new C.cAu(o),A.hm(n,n,B.u,n,n,n,n,n,n,B.y,n,n,n,n,B.ag,B.b9,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.G(t,B.t,B.h,B.j,0,n))
return i}}
C.wH.prototype={
t(d){var x=null,w=this.d,v=w?B.dO:B.eN,u=A.a4(999)
return A.x(x,A.f(this.c,x,x,x,x,A.aJ(x,x,w?B.dQ:B.ca,x,x,x,x,x,x,x,x,12,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.p,x,x,new A.R(v,x,x,u,x,x,B.z),x,x,x,B.dT,x,x,x)}}
C.wu.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.lr:A.f(x.c,w,w,w,w,B.f_,w,w)
if(x.e)v=new A.ap(A.hA(u,x.d,A.hm(w,w,B.u,w,w,w,w,w,w,B.y,w,w,w,w,B.ag,B.b9,w,w,w,w)),w)
else{v=v?new C.bNR():x.d
v=new A.ap(A.bH(u,v,A.cc(B.R,B.y.ck(0.35),B.u,B.u,w,w,B.ag,w,w,w)),w)}return A.aB(v,52,1/0)}}
C.DK.prototype={
P(){return new C.adm(new A.aM(B.av,$.ac()))}}
C.adm.prototype={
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
x.yg(v)}w.y=null
v=w.z
if(v!=null)v.aL(0)
v=w.Q
if(v!=null)v.aL(0)},
bfs(d){this.p(new C.bPY(this,d))},
Sa(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$Sa=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bPR(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cOm(s,t.length===0?null:t),$async$Sa)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bPS(u))
q=r.b
if(q==null){s=r.a
v=u.bkO(s==null?"error":s)
x=1
break}u.p(new C.bPT(u,q))
u.boz(q)
case 1:return A.l(v,w)}})
return A.m($async$Sa,w)},
boz(d){var x=this
x.VC()
x.y=C.dTS(d.a,x.gbbl())
x.z=A.q8(B.hV,new C.bQ4(x,d))
x.Q=A.q8(B.vd,new C.bQ5(x,d))},
a5C(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bPX(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aL(0)
x=w.Q
if(x!=null)x.aL(0)}},
bkO(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hh(!0,new C.bQ2(this),x,y.H)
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
return A.d(A.hh(!0,new C.bPP(),t,y.x),$async$DF)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cNx(s.a),$async$DF)
case 6:if(u.c==null){x=1
break}case 4:u.VC()
u.p(new C.bPQ(u))
case 1:return A.l(v,w)}})
return A.m($async$DF,w)},
apr(){this.VC()
this.p(new C.bPW(this))},
alF(){var x,w=this
if(w.r!=null)if(w.w==="open")w.DF()
else w.apr()
else{x=w.c
x.toString
A.ao(x,!1).iP()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.j_(B.k1,!1,x.gb_T(),"Voltar"),s=A.f(u?"Cobrar":"QR para pagar",w,w,w,w,B.hN,w,w)
return A.bqr(u,A.cE(w,B.br,A.bK(!0,new A.N(K.Op,A.w(A.a([new A.df(B.bc,w,w,t,w),B.V,s,B.bv,A.W(u?x.b8i():x.bfV(v),1)],y.p),B.C,B.h,B.j),w),w,B.a2,!0),!0,w),new C.bQ6(x),y.K)},
b8i(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bPU(o),j=$.d0m(),i=y.p
j=A.x(n,A.w(A.a([A.f(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.J,B.a4,n),B.ae,A.bs(n,n,n,A.f(E.cOP(m),n,n,n,n,D.c3F,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a9,n)],i),B.t,B.h,B.j),B.p,n,n,j,n,n,n,D.at7,n,n,n)
m=A.a4(999)
x=A.aX(B.bi,0.5)
m=A.a([j,B.ae,A.x(n,A.G(A.a([D.cbl,B.af,A.W(A.cu(n,B.a7,!1,n,!0,B.x,n,A.cz(),o.e,n,n,n,n,n,2,D.aGr,B.a1,!0,n,!0,n,!1,n,B.aF,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.aq,n,n,n,n,n,n,n,n,n,n,n,B.lB,!0,B.az,n,B.hL,n,n,n,n),1)],i),B.t,B.h,B.j,0,n),B.p,n,n,new A.R(B.u,n,x,m,n,n,B.z),n,44,n,B.cg,n,n,n)],i)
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
h=new A.T("Pago \xe0s "+C.d5Q(h==null?new A.aa(Date.now(),0,!1):h),!0)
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
h=new C.bQ_()
q=j.c
q.toString
q=A.mx(q,!1).a_(0,$.b8(),y.D).b
p=q==null?i:q.x
q=$.d0m()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.f(B.f.B(p),i,i,i,i,B.kq,B.a4,i))
n.push(new A.N(B.m8,A.f(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.J,B.a4,i),i))
n.push(B.V)
if(g)n.push(D.bZy)
else{m=A.a4(16)
l=A.aX(B.bi,0.5)
k=f?1:0.15
n.push(A.x(i,A.fh(A.bs3(B.u,A.jV("/pagar/"+d.b),B.yI,B.yJ,B.a2,"QR para pagar "+E.cOP(j.d),186),k),B.p,i,i,new A.R(B.u,i,l,m,i,i,B.z),i,i,i,B.cJ,i,i,i))}n.push(B.V)
n.push(A.f(E.cOP(j.d),i,i,i,i,B.hN,i,i))
n.push(B.aB)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.f(m,i,i,i,i,B.J,B.a4,i))
if(f)B.e.n(n,A.a([B.ae,D.ct1],o))
q=A.x(i,A.w(n,B.t,B.h,B.j),B.p,i,i,q,i,i,i,B.cJ,i,i,i)
n=A.bs(i,i,i,h.$2("Estado",new C.wH(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a9,i)
h=A.a([A.W(A.d7(A.a([q,B.aE,n,h.$2("Expira em",A.f(f?w:"\u2014",i,i,i,i,B.bz,i,i))],o),i,B.a2,i,!1,!1),1),B.V],o)
if(f)h.push(new C.wu("Cancelar cobran\xe7a",j.gb_U(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wu("Nova cobran\xe7a",j.gbae(),!1,!1,i),B.ae,new C.wu("Fechar",new C.bPZ(j),!0,!1,i)],o))
else h.push(new C.wu("Mostrar outro QR",j.galG(),!1,j.f,i))
return A.w(h,B.C,B.h,B.j)}}
C.FL.prototype={
P(){return new C.ahl()}}
C.ahl.prototype={
af(){this.ar()
this.Jf()},
Jf(){var x=0,w=A.n(y.H),v=this,u
var $async$Jf=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.cpD(v))
x=2
return A.d(C.cTT(v.a.c),$async$Jf)
case 2:u=e
if(v.c!=null)v.p(new C.cpE(v,u))
return A.l(null,w)}})
return A.m($async$Jf,w)},
aU8(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.oA("",d.c,"pay_request",d.d/100,x,x,new C.cpB(this),!1,new C.cpC(d),B.Wt,x,w,C.dSj(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.Vs(this.aU8(t),u)
x=s?"Pagar":C.dKa(t.a)
if(s)s=D.aJG
else{s=t.a
w=y.p
v=A.a([A.c2(A.Ea(s==="paid"?B.fT:B.o3,3,u,120),u,u),B.V,A.f(C.dK9(s),u,u,u,u,B.jy,B.a4,u),B.bk],w)
if(s==="error")B.e.n(v,A.a([new C.wu("Tentar outra vez",this.gb_V(),!1,!1,u),B.ae,new C.wu("Fechar",new C.cpF(d),!0,!1,u)],w))
else v.push(new C.wu("OK",new C.cpG(d),!1,!1,u))
s=v}return new C.aRh(x,s,u)}}
C.aRh.prototype={
t(d){var x=null,w=A.aO(d,x,y.w).w,v=A.W(A.d_(B.bu,x,B.a1,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cCd(d),x,x,x,x,x,x,!1,B.aX),1),u=y.p,t=A.a([A.c2(A.x(x,x,B.p,x,x,new A.R(F.Ms,x,x,A.a4(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aE,A.G(A.a([A.W(A.f(this.c,x,x,x,x,B.aY,x,x),1),A.j_(B.hy,!1,new C.cCe(d),"Fechar")],u),B.t,B.h,B.j,0,x),B.a_],u)
B.e.n(t,this.d)
return A.hY(!1,B.aS,!0,x,A.w(A.a([v,A.x(x,A.w(t,B.C,B.h,B.I),B.p,x,x,F.Lg,x,x,x,new A.Y(20,10,20,20+w.r.d),x,x,1/0)],u),B.t,B.jl,B.j),B.p,x,0,x,x,x,x,x,B.h1)}}
var z=a.updateTypes(["E<~>()","~()","F(K,lg<Go>)","~(c)","c(c)"])
C.cQF.prototype={
$1(d){return this.a.$1(A.o(d.e.h(0,"status")))},
$S:144}
C.cAr.prototype={
$0(){var x=this.a
return x.f=x.a4V(0,this.b)},
$S:0}
C.cAs.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a4V(0,this.b),this.c)},
$S:0}
C.cAz.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.c_m
x=y.p
w=A.a([A.G(A.a([A.j_(B.k1,!1,new C.cAy(d),"Voltar")],x),B.t,B.h,B.j,0,null)],x)
v=u.a==="ok"
if(v)B.e.n(w,A.a([B.V,D.ckb,B.bv],x))
else w.push(B.a_)
x=this.a
if(!v)B.e.n(w,x.bfx(u))
else B.e.n(w,x.b_W(u))
return A.d7(w,null,B.Or,null,!1,!1)},
$S:z+2}
C.cAy.prototype={
$0(){return A.ao(this.a,!1).iP()},
$S:0}
C.cAx.prototype={
$0(){var x=this.a
return x.p(new C.cAw(x))},
$S:0}
C.cAw.prototype={
$0(){var x=this.a
return x.d=x.Lx()},
$S:0}
C.cAv.prototype={
$0(){var x=this.a.c
x.toString
return A.ad(x).ag("/u/"+A.o(this.b.r),null,y.X)},
$S:0}
C.cAt.prototype={
$0(){return this.a.S9(this.b,this.c)},
$S:0}
C.cAu.prototype={
$0(){var x=this.a.c
x.toString
return A.ad(x).ag("/cobrar",null,y.X)},
$S:0}
C.bNR.prototype={
$0(){},
$S:0}
C.bPY.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.k.aM(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dk(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bPR.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bPS.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bPT.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bQ4.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.fW(new A.aa(Date.now(),0,!1)))x.a5C("expired")
else x.p(new C.bQ3())},
$S:53}
C.bQ3.prototype={
$0(){},
$S:0}
C.bQ5.prototype={
$1(d){return this.aFI(d)},
aFI(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.amT(A.S(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.p(J.i(t,"state"),"paid"))s.a5C("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:506}
C.bPX.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bQ2.prototype={
$1(d){var x=null
return new A.f3(D.cbz,D.ceY,A.a([new A.ap(A.cW(B.n9,x,x,new C.bQ0(d),x,x),x),new A.ap(A.bH(D.ccL,new C.bQ1(this.a,d),x),x)],y.p),x)},
$S:19}
C.bQ0.prototype={
$0(){return A.ao(this.a,!1).bt()},
$S:0}
C.bQ1.prototype={
$0(){A.ao(this.b,!1).bt()
var x=this.a.c
x.toString
A.ad(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
C.bPP.prototype={
$1(d){var x=null
return new A.f3(D.ceC,D.ce2,A.a([new A.ap(A.cW(D.ceX,x,x,new C.bPN(d),x,x),x),new A.ap(A.bH(D.ccH,new C.bPO(d),x),x)],y.p),x)},
$S:19}
C.bPN.prototype={
$0(){return A.ao(this.a,!1).an(!1)},
$S:0}
C.bPO.prototype={
$0(){return A.ao(this.a,!1).an(!0)},
$S:0}
C.bPQ.prototype={
$0(){return this.a.r=null},
$S:0}
C.bPW.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kP(0,B.kl)},
$S:0}
C.bQ6.prototype={
$2(d,e){if(!d)this.a.alF()},
$S:171}
C.bPU.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a4(16),t=A.a4(16)
return A.W(A.bs(x,!0,x,A.hY(!1,B.aS,!0,x,A.fx(!1,t,!0,A.aB(A.c2(w?D.aFf:A.f(d,x,x,x,x,B.n8,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bPV(this.a,d),x,x,x,x,x,x,x),B.p,B.u,0,x,x,new A.fJ(u,D.KZ),x,x,B.di),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a9,x),1)},
$S:121}
C.bPV.prototype={
$0(){return this.a.bfs(this.b)},
$S:0}
C.bQ_.prototype={
$2(d,e){var x=null
return A.x(x,A.G(A.a([A.W(A.f(d,x,x,x,x,B.bW,x,x),1),e],y.p),B.t,B.h,B.j,0,x),B.p,x,x,D.Lb,x,x,x,B.cm,x,x,x)},
$S:1445}
C.bPZ.prototype={
$0(){var x=this.a.c
x.toString
return A.ao(x,!1).iP()},
$S:0}
C.cpD.prototype={
$0(){return this.a.d=null},
$S:0}
C.cpE.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cpB.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aFZ(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aFZ(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.amT(A.S(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a7(s)
if(J.p(r.h(s,"state"),"paid"))throw A.q(D.aks)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b2t(A.o(t)))
v=A.cTU(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:152}
C.cpC.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.pa
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.amT(A.S(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.T(r.p(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1446}
C.cpF.prototype={
$0(){return A.hP(this.a,!0)},
$S:0}
C.cpG.prototype={
$0(){return A.hP(this.a,!0)},
$S:0}
C.cCd.prototype={
$0(){return A.hP(this.a,!0)},
$S:0}
C.cCe.prototype={
$0(){return A.hP(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dSj","dK8",4)
var u
w(u=C.adm.prototype,"galG","Sa",0)
v(u,"gbbl","a5C",3)
w(u,"gb_U","DF",0)
w(u,"gbae","apr",1)
w(u,"gb_T","alF",1)
w(C.ahl.prototype,"gb_V","Jf",0)})();(function inheritance(){var x=a.inheritMany
x(A.P,[C.axx,C.a7h,C.aAm,C.Go])
x(A.bA,[C.cQF,C.bQ4,C.bQ5,C.bQ2,C.bPP,C.bPU,C.cpB])
x(A.F,[C.al2,C.Hy,C.wH,C.wu,C.aRh])
x(A.I,[C.Gp,C.DK,C.FL])
x(A.Z,[C.aQz,C.adm,C.ahl])
x(A.bQ,[C.cAr,C.cAs,C.cAy,C.cAx,C.cAw,C.cAv,C.cAt,C.cAu,C.bNR,C.bPY,C.bPR,C.bPS,C.bPT,C.bQ3,C.bPX,C.bQ0,C.bQ1,C.bPN,C.bPO,C.bPQ,C.bPW,C.bPV,C.bPZ,C.cpD,C.cpE,C.cpC,C.cpF,C.cpG,C.cCd,C.cCe])
x(A.cA,[C.cAz,C.bQ6,C.bQ_])})()
A.bC(b.typeUniverse,JSON.parse('{"al2":{"F":[],"e":[],"h":[]},"Hy":{"F":[],"e":[],"h":[]},"Gp":{"I":[],"e":[],"h":[]},"aQz":{"Z":["Gp"]},"wH":{"F":[],"e":[],"h":[]},"wu":{"F":[],"e":[],"h":[]},"DK":{"I":[],"e":[],"h":[]},"adm":{"Z":["DK"]},"FL":{"I":[],"e":[],"h":[]},"ahl":{"Z":["FL"]},"aRh":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{D:x("cM"),E:x("r<aAm>"),s:x("r<c>"),p:x("r<e>"),P:x("a5<c,@>"),f:x("a5<@,@>"),w:x("dE"),K:x("P"),y:x("a7h"),m:x("oB"),k:x("+(c,br)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,axx?)"),A:x("Go"),N:x("c"),v:x("aW<Go>"),q:x("di"),x:x("B"),z:x("@"),g:x("t<@>?"),X:x("P?"),H:x("~")}})();(function constants(){var x=a.makeConstList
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
D.aJG=x([D.bVT,B.bv,D.bZV,B.V,D.c__,B.a_,D.c_2],y.p)
D.byt=x(["1","2","3"],y.s)
D.bxb=x(["4","5","6"],y.s)
D.bv_=x(["7","8","9"],y.s)
D.b7W=x(["00","0","del"],y.s)
D.bD9=x([D.byt,D.bxb,D.bv_,D.b7W],A.D("r<t<c>>"))
D.a2J=new C.a7h("error",null,"",0,null)
D.bSf=new A.T("Cancelado",!1)
D.bSo=new A.T("Expirou",!1)
D.bTN=new A.T("\xc0 espera\u2026",!1)
D.bUm=new A.bT(I.l3,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bUO=new A.bT(B.fW,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bV2=new A.bT(B.oq,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bV6=new A.bT(B.Ex,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bAh=x([],y.E)
D.HL=new C.Go("error",null,null,null,D.bAh,"entry",null)
D.avu=new A.nK(B.fT,150,3,null,null)
D.ak4=new A.eq(B.H,null,null,D.avu,null)
D.bZy=new A.bI(null,214,D.ak4,null)
D.c_m=new A.yI(!1,3,null)
D.c3F=new A.O(!0,B.y,null,null,null,null,44,B.D,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c7X=new A.O(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cb6=new A.C("Leste o QR agora",null,B.J,null,null,null,null,null,null,null)
D.cbl=new A.C("O qu\xea",null,B.J,null,null,null,null,null,null,null)
D.cbz=new A.C("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.cbF=new A.C("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.ko,null,null,null,null,null,null,null)
D.ccH=new A.C("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.ccL=new A.C("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.cdy=new A.C("Ver perfil",null,B.tt,null,null,null,null,null,null,null)
D.ce2=new A.C("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.ceC=new A.C("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.ceX=new A.C("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.ceY=new A.C("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cfl=new A.C("Cobrar",null,B.lC,null,null,null,null,null,null,null)
D.ckb=new A.C("Quem \xe9",null,B.hN,null,null,null,null,null,null,null)
D.ct_=new C.wH("Verificado",!0,null)
D.adK=new C.wH("Por registar",!1,null)
D.ct0=new C.wH("Sem bilhete pago",!1,null)
D.ct1=new C.wH("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e2w","d0m",()=>{var w=A.a4(16)
return A.dw7(A.aX(B.bi,0.5),w,null,B.u,null,null,B.z)})})()};
(a=>{a["wldsys560T1/rbDxBhf1PdYW9oQ="]=a.current})($__dart_deferred_initializers__);