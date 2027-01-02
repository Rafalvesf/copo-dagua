((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cOS(d,e){return C.dSq(d,e)},
dSq(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cOS=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aG("create_pay_request",A.S(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cOS)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.cS(A.p(J.i(s,"expires_at")))
p=p==null?null:p.d2()
if(p==null)p=new A.aa(Date.now(),0,!1).dv(6e8)
v=new A.ZU(null,new C.axK(r,q,p))
x=1
break}r=r.b(s)?A.p(J.i(s,"result")):"error"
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
return A.m($async$cOS,w)},
cO2(d){return C.dRI(d)},
dRI(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cO2=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.Q().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aG("cancel_pay_request",A.S(["p_id",d],y.N,s),s),$async$cO2)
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
return A.m($async$cO2,w)},
dUs(d,e){var x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.MR(0,"pay-request-"+d,B.yT).OK(new C.cRa(e),B.Ho,new G.G2(H.yG,"id",d),"public","pay_requests").Qy(0)},
cUm(d){return C.dVG(d)},
dVG(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cUm=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aG("pay_request_info",A.S(["p_code",d],y.N,q),q),$async$cUm)
case 7:s=f
if(!y.f.b(s)){v=D.a2Q
x=1
break}r=A.p(J.i(s,"result"))
q=A.y(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.p(p==null?"":p)
o=A.aB(J.i(s,"amount_cents"))
o=o==null?null:B.l.G(o)
if(o==null)o=0
n=A.y(J.i(s,"description"))
v=new C.a7o(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a2Q
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cUm,w)},
an2(d){return C.dSR(d)},
dSR(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$an2=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f5("event-pay",d),$async$an2)
case 7:s=f
r=s.a
o=y.N
n=y.z
o=y.f.b(r)?J.h0(r,o,n):A.S(["error","unknown_error"],o,n)
v=o
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.a9(l)
if(o instanceof A.ot){q=o
p=q.b
o=y.N
n=y.z
o=y.f.b(p)?J.h0(p,o,n):A.S(["error","unknown_error"],o,n)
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
return A.m($async$an2,w)},
axK:function axK(d,e,f){this.a=d
this.b=e
this.c=f},
cRa:function cRa(d){this.a=d},
a7o:function a7o(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cZf(d){return C.dWs(d)},
dWs(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cZf=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aG("scan_qr",A.S(["p_token",b0],y.N,o),o),$async$cZf)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.HK
x=1
break}o=A.p(J.i(s,"result"))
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
f=A.p(h.h(i,"kind"))
e=A.p(h.h(i,"wedding_id"))
d=A.y(h.h(i,"booking_id"))
a0=h.h(i,"event")
a0=A.p(a0==null?"Evento":a0)
a1=h.h(i,"date")
a1=A.cS(A.p(a1==null?"":a1))
a2=A.y(h.h(i,"booking_number"))
a3=A.aB(h.h(i,"people"))
a3=a3==null?null:B.l.G(a3)
a4=J.o(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.y(J.i(g,"status")):null
if(a5){a5=A.aB(J.i(g,"quantity"))
a5=a5==null?null:B.l.G(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cS(A.p(a7==null?"":a7))
a7=a7==null?null:a7.d2()
J.o(h.h(i,"can_charge"),!0)
J.bd(r,new C.aAx(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.y(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dG(p)
p=p===!0?"entry":"profile"}k=A.y(J.i(s,"profile_id"))
v=new C.Gt(o,n,m,l,r,p,k)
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
return A.m($async$cZf,w)},
aYg(d,e){return C.dWr(d,e)},
dWr(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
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
break}r=A.p(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cS(A.p(q==null?"":q))
q=q==null?null:q.d2()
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
aAx:function aAx(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Gt:function Gt(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d6n(d){return B.f.aP(B.k.k(A.hb(d)),2,"0")+":"+B.f.aP(B.k.k(A.fX(d)),2,"0")},
dgj(d){return new C.Gu(d,null)},
dwT(){return new C.DN(null)},
dDA(d){return new C.FQ(d,null)},
dKI(d){var x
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
default:x=A.aXW(d)
break}return x},
dKK(d){var x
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
dKJ(d){var x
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
alb:function alb(d,e){this.c=d
this.a=e},
HC:function HC(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Gu:function Gu(d,e){this.c=d
this.a=e},
aQH:function aQH(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cB2:function cB2(d,e){this.a=d
this.b=e},
cB3:function cB3(d,e,f){this.a=d
this.b=e
this.c=f},
cBa:function cBa(d){this.a=d},
cB9:function cB9(d){this.a=d},
cB8:function cB8(d){this.a=d},
cB7:function cB7(d){this.a=d},
cB6:function cB6(d,e){this.a=d
this.b=e},
cB4:function cB4(d,e,f){this.a=d
this.b=e
this.c=f},
cB5:function cB5(d){this.a=d},
wM:function wM(d,e,f){this.c=d
this.d=e
this.a=f},
wz:function wz(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bNX:function bNX(){},
DN:function DN(d){this.a=d},
adt:function adt(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bQ3:function bQ3(d,e){this.a=d
this.b=e},
bPX:function bPX(d){this.a=d},
bPY:function bPY(d){this.a=d},
bPZ:function bPZ(d,e){this.a=d
this.b=e},
bQa:function bQa(d,e){this.a=d
this.b=e},
bQ9:function bQ9(){},
bQb:function bQb(d,e){this.a=d
this.b=e},
bQ2:function bQ2(d,e){this.a=d
this.b=e},
bQ8:function bQ8(d){this.a=d},
bQ6:function bQ6(d){this.a=d},
bQ7:function bQ7(d,e){this.a=d
this.b=e},
bPV:function bPV(){},
bPT:function bPT(d){this.a=d},
bPU:function bPU(d){this.a=d},
bPW:function bPW(d){this.a=d},
bQ1:function bQ1(d){this.a=d},
bQc:function bQc(d){this.a=d},
bQ_:function bQ_(d){this.a=d},
bQ0:function bQ0(d,e){this.a=d
this.b=e},
bQ5:function bQ5(){},
bQ4:function bQ4(d){this.a=d},
FQ:function FQ(d,e){this.c=d
this.a=e},
aht:function aht(){this.c=this.a=this.d=null},
cqd:function cqd(d){this.a=d},
cqe:function cqe(d,e){this.a=d
this.b=e},
cqb:function cqb(d){this.a=d},
cqc:function cqc(d){this.a=d},
cqf:function cqf(d){this.a=d},
cqg:function cqg(d){this.a=d},
aRp:function aRp(d,e,f){this.c=d
this.d=e
this.a=f},
cCP:function cCP(d){this.a=d},
cCQ:function cCQ(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[84]
G=c[121]
H=c[228]
C=a.updateHolder(c[14],C)
D=c[280]
I=c[217]
K=c[281]
L=c[56]
F=c[282]
C.axK.prototype={}
C.a7o.prototype={}
C.aAx.prototype={}
C.Gt.prototype={
gaq(d){return this.c}}
C.alb.prototype={
t(d){var x=null
return A.x(x,this.c,B.p,x,x,$.d0U(),x,x,x,B.cu,x,x,x)}}
C.HC.prototype={
t(d){var x=null,w=A.a([A.V(A.f(this.c,x,x,x,x,B.bW,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.f(v,x,x,x,x,B.bI,x,x))
v=this.e
if(v!=null)w.push(v)
return A.x(x,A.F(w,B.t,B.h,B.j,0,x),B.p,x,x,D.Lg,x,x,x,B.ex,x,x,x)}}
C.Gu.prototype={
O(){return new C.aQH(A.H(y.N,y.R))}}
C.aQH.prototype={
LB(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$LB=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cZf(u.a.c),$async$LB)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.af(t).ye("/u/"+A.p(s),null,y.X)
v=new A.aW($.aZ,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$LB,w)},
a5_(d,e){var x=e.c
return x==null?"e"+e.b:x},
Se(d,e){return this.aWB(d,e)},
aWB(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Se=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cB2(u,e))
t=d.b
t.toString
x=3
return A.d(C.aYg(t,e),$async$Se)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cB3(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$Se,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.LB()
return A.cq(null,B.bs,A.bK(!0,A.att(new C.cBa(x),w,y.A),null,B.a3,!0),!0,null)},
bfC(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bUZ
break
case"own_code":x=D.bVd
break
case"not_found":x=D.bUz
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
q=A.a([B.lx,A.b2(r,o?B.Z:B.hg,p,p,96),B.a_,A.f(v,p,p,p,p,B.hM,B.a4,p),B.M,A.f(u,p,p,p,p,D.c89,B.a4,p)],x)
if(o)B.e.n(q,A.a([B.d0,new A.ap(A.bH(B.tG,new C.cB8(this),p),p)],x))
return q},
b_X(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.F(A.a([new A.ch(r,44,d.d,!1,!0,s),B.a6,A.V(A.w(A.a([A.f(r,s,s,s,s,B.kq,s,s),D.cbi],x),B.G,B.h,B.j),1),B.aa,D.ctd],x),B.t,B.h,B.j,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.V,new A.d8(B.b9,s,s,A.aC(new A.ap(A.hA(D.cdM,new C.cB6(this,d),A.hm(s,s,B.u,s,s,s,s,s,s,B.y,s,s,B.ch,s,B.ag,B.ba,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.alb(A.w(w,B.C,B.h,B.j),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.br,D.cbS],x))
else for(t=0;t<v.length;v.length===u||(0,A.J)(v),++t)B.e.n(w,this.b89(0,d,v[t]))
return w},
b89(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a5_(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
if(q!=null)r.push(new A.N(B.mc,A.f(B.cd[A.dP(q)-1]+" "+A.aw(q)+" "+B.aX[A.aj(q)-1],n,n,n,n,B.J,n,n),n))
r.push(B.ac)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.HC("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.HC("Pessoas",A.p(p),n,n))
q.push(new C.HC("Chegada",n,v?new C.wM("Registada \xe0s "+C.d6n(w),!0,n):D.adO,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wM(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.cte
p=v?new C.wM("Registada \xe0s "+C.d6n(w),!0,n):D.adO
B.e.n(r,A.a([new C.HC("Bilhete",n,q,n),new C.HC("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.N(B.jX,A.f(t,n,n,n,n,B.kp,n,n),n))
i=A.a([B.br,i,B.ao,new C.alb(A.w(r,B.C,B.h,B.j),n)],x)
if(s||k)i.push(B.V)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cB4(o,e,f):n
if(r===m)r=B.zk
else r=A.f(k?"Registar chegada":"Registar entrada",n,n,n,n,B.lG,n,n)
t.push(A.V(A.aC(new A.ap(A.bH(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.af)
x.push(A.V(A.aC(new A.ap(A.hA(D.cfz,new C.cB5(o),A.hm(n,n,B.u,n,n,n,n,n,n,B.y,n,n,n,n,B.ag,B.ba,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.F(t,B.t,B.h,B.j,0,n))
return i}}
C.wM.prototype={
t(d){var x=null,w=this.d,v=w?B.dT:B.eO,u=A.a2(999)
return A.x(x,A.f(this.c,x,x,x,x,A.aK(x,x,w?B.dV:B.c9,x,x,x,x,x,x,x,x,12,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.p,x,x,new A.R(v,x,x,u,x,x,B.z),x,x,x,B.dX,x,x,x)}}
C.wz.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.lw:A.f(x.c,w,w,w,w,B.f0,w,w)
if(x.e)v=new A.ap(A.hA(u,x.d,A.hm(w,w,B.u,w,w,w,w,w,w,B.y,w,w,w,w,B.ag,B.ba,w,w,w,w)),w)
else{v=v?new C.bNX():x.d
v=new A.ap(A.bH(u,v,A.cc(B.S,B.y.ck(0.35),B.u,B.u,w,w,B.ag,w,w,w)),w)}return A.aC(v,52,1/0)}}
C.DN.prototype={
O(){return new C.adt(new A.aJ(B.at,$.ab()))}}
C.adt.prototype={
m(){this.VH()
var x=this.e
x.a_$=$.ab()
x.X$=0
this.a9()},
VH(){var x,w=this,v=w.y
if(v!=null){x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.yi(v)}w.y=null
v=w.z
if(v!=null)v.aL(0)
v=w.Q
if(v!=null)v.aL(0)},
bfx(d){this.p(new C.bQ3(this,d))},
Sf(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$Sf=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bPX(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cOS(s,t.length===0?null:t),$async$Sf)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bPY(u))
q=r.b
if(q==null){s=r.a
v=u.bkT(s==null?"error":s)
x=1
break}u.p(new C.bPZ(u,q))
u.boF(q)
case 1:return A.l(v,w)}})
return A.m($async$Sf,w)},
boF(d){var x=this
x.VH()
x.y=C.dUs(d.a,x.gbbn())
x.z=A.q9(B.hU,new C.bQa(x,d))
x.Q=A.q9(B.vg,new C.bQb(x,d))},
a5H(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bQ2(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aL(0)
x=w.Q
if(x!=null)x.aL(0)}},
bkT(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hh(!0,new C.bQ8(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.P(y.q).f.a3(A.c0(w,w,w,w,w,B.x,w,A.f(x,w,w,w,w,w,w,w),w,B.U,w,w,w,w,w,w,w,w,w,w))},
DI(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$DI=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.hh(!0,new C.bPV(),t,y.x),$async$DI)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cO2(s.a),$async$DI)
case 6:if(u.c==null){x=1
break}case 4:u.VH()
u.p(new C.bPW(u))
case 1:return A.l(v,w)}})
return A.m($async$DI,w)},
apy(){this.VH()
this.p(new C.bQ1(this))},
alL(){var x,w=this
if(w.r!=null)if(w.w==="open")w.DI()
else w.apy()
else{x=w.c
x.toString
A.al(x,!1).iP()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.j1(B.kZ,!1,x.gb_U(),"Voltar"),s=A.f(u?"Cobrar":"QR para pagar",w,w,w,w,B.hM,w,w)
return A.bqy(u,A.cq(w,B.bs,A.bK(!0,new A.N(K.Dk,A.w(A.a([new A.d8(B.b9,w,w,t,w),B.V,s,B.br,A.V(u?x.b8j():x.bg0(v),1)],y.p),B.C,B.h,B.j),w),w,B.a3,!0),!0,w),new C.bQc(x),y.K)},
b8j(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bQ_(o),j=$.d0U(),i=y.p
j=A.x(n,A.w(A.a([A.f(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.J,B.a4,n),B.ac,A.br(n,n,n,A.f(E.cPk(m),n,n,n,n,D.c3P,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a9,n)],i),B.t,B.h,B.j),B.p,n,n,j,n,n,n,D.atb,n,n,n)
m=A.a2(999)
x=A.aX(B.bg,0.5)
m=A.a([j,B.ac,A.x(n,A.F(A.a([D.cby,B.af,A.V(A.cw(n,B.a7,!1,n,!0,B.x,n,A.cC(),o.e,n,n,n,n,n,2,D.aGy,B.a2,!0,n,!0,n,!1,n,B.aF,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.aq,n,n,n,n,n,n,n,n,n,n,n,B.lF,!0,B.az,n,B.hK,n,n,n,n),1)],i),B.t,B.h,B.j,0,n),B.p,n,n,new A.R(B.u,n,x,m,n,n,B.z),n,44,n,B.ch,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bDl[w]
x=B.e.gI(v)==="1"?16:10
u=A.a([],i)
for(t=A.d_(v,0,j),s=J.ag(t.a),r=t.b,t=new A.b8(s,r,A.v(t).i("b8<1>"));t.q();){q=t.c
q=q>=0?new A.T(r+q,s.gD(s)):A.ai(A.bF())
p=A.a([],i)
if(q.a>0)p.push(B.af)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bI(n,x,n,n),A.F(u,B.t,B.h,B.j,0,n)],i))}m=A.V(A.d7(m,n,B.a3,n,!1,!1),1)
j=o.f
return A.w(A.a([m,B.V,new C.wz("Mostrar o QR para pagar",l?o.galM():n,!1,j,n)],i),B.C,B.h,B.j)},
bg0(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.ce(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.k.aO(h,1e6)
w=""+B.k.aO(x,60)+":"+B.f.aP(B.k.k(B.k.aE(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.T("Pago \xe0s "+C.d6n(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bSB
break
case"cancelled":h=D.bSs
break
default:h=D.bU_
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bQ5()
q=j.c
q.toString
q=A.my(q,!1).a0(0,$.ba(),y.D).b
p=q==null?i:q.x
q=$.d0U()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.f(B.f.B(p),i,i,i,i,B.kq,B.a4,i))
n.push(new A.N(B.mc,A.f(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.J,B.a4,i),i))
n.push(B.V)
if(g)n.push(D.bZI)
else{m=A.a2(16)
l=A.aX(B.bg,0.5)
k=f?1:0.15
n.push(A.x(i,A.fb(A.bsa(B.u,A.km("/pagar/"+d.b),B.yJ,B.yK,B.a3,"QR para pagar "+E.cPk(j.d),186),k),B.p,i,i,new A.R(B.u,i,l,m,i,i,B.z),i,i,i,B.cu,i,i,i))}n.push(B.V)
n.push(A.f(E.cPk(j.d),i,i,i,i,B.hM,i,i))
n.push(B.aB)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.f(m,i,i,i,i,B.J,B.a4,i))
if(f)B.e.n(n,A.a([B.ac,D.ctf],o))
q=A.x(i,A.w(n,B.t,B.h,B.j),B.p,i,i,q,i,i,i,B.cu,i,i,i)
n=A.br(i,i,i,h.$2("Estado",new C.wM(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a9,i)
h=A.a([A.V(A.d7(A.a([q,B.aE,n,h.$2("Expira em",A.f(f?w:"\u2014",i,i,i,i,B.bI,i,i))],o),i,B.a3,i,!1,!1),1),B.V],o)
if(f)h.push(new C.wz("Cancelar cobran\xe7a",j.gb_V(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wz("Nova cobran\xe7a",j.gbaf(),!1,!1,i),B.ac,new C.wz("Fechar",new C.bQ4(j),!0,!1,i)],o))
else h.push(new C.wz("Mostrar outro QR",j.galM(),!1,j.f,i))
return A.w(h,B.C,B.h,B.j)}}
C.FQ.prototype={
O(){return new C.aht()}}
C.aht.prototype={
af(){this.ar()
this.Jh()},
Jh(){var x=0,w=A.n(y.H),v=this,u
var $async$Jh=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.cqd(v))
x=2
return A.d(C.cUm(v.a.c),$async$Jh)
case 2:u=e
if(v.c!=null)v.p(new C.cqe(v,u))
return A.l(null,w)}})
return A.m($async$Jh,w)},
aU8(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.oB("",d.c,"pay_request",d.d/100,x,x,new C.cqb(this),!1,new C.cqc(d),B.Wx,x,w,C.dSU(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.Vv(this.aU8(t),u)
x=s?"Pagar":C.dKK(t.a)
if(s)s=D.aJR
else{s=t.a
w=y.p
v=A.a([A.c2(A.Ee(s==="paid"?B.fR:B.o6,3,u,120),u,u),B.V,A.f(C.dKJ(s),u,u,u,u,B.jx,B.a4,u),B.bd],w)
if(s==="error")B.e.n(v,A.a([new C.wz("Tentar outra vez",this.gb_W(),!1,!1,u),B.ac,new C.wz("Fechar",new C.cqf(d),!0,!1,u)],w))
else v.push(new C.wz("OK",new C.cqg(d),!1,!1,u))
s=v}return new C.aRp(x,s,u)}}
C.aRp.prototype={
t(d){var x=null,w=A.aO(d,x,y.w).w,v=A.V(A.d0(B.bv,x,B.a2,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cCP(d),x,x,x,x,x,x,!1,B.b_),1),u=y.p,t=A.a([A.c2(A.x(x,x,B.p,x,x,new A.R(F.Mx,x,x,A.a2(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aE,A.F(A.a([A.V(A.f(this.c,x,x,x,x,B.b0,x,x),1),A.j1(B.hw,!1,new C.cCQ(d),"Fechar")],u),B.t,B.h,B.j,0,x),B.a_],u)
B.e.n(t,this.d)
return A.i_(!1,B.aS,!0,x,A.w(A.a([v,A.x(x,A.w(t,B.C,B.h,B.I),B.p,x,x,F.Ll,x,x,x,new A.Z(20,10,20,20+w.r.d),x,x,1/0)],u),B.t,B.jk,B.j),B.p,x,0,x,x,x,x,x,B.h_)}}
var z=a.updateTypes(["E<~>()","~()","G(K,lf<Gt>)","~(c)","c(c)"])
C.cRa.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:152}
C.cB2.prototype={
$0(){var x=this.a
return x.f=x.a5_(0,this.b)},
$S:0}
C.cB3.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a5_(0,this.b),this.c)},
$S:0}
C.cBa.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.c_w
x=y.p
w=A.a([A.F(A.a([A.j1(B.kZ,!1,new C.cB9(d),"Voltar")],x),B.t,B.h,B.j,0,null)],x)
v=u.a==="ok"
if(v)B.e.n(w,A.a([B.V,D.cko,B.br],x))
else w.push(B.a_)
x=this.a
if(!v)B.e.n(w,x.bfC(u))
else B.e.n(w,x.b_X(u))
return A.d7(w,null,B.Ov,null,!1,!1)},
$S:z+2}
C.cB9.prototype={
$0(){return A.al(this.a,!1).iP()},
$S:0}
C.cB8.prototype={
$0(){var x=this.a
return x.p(new C.cB7(x))},
$S:0}
C.cB7.prototype={
$0(){var x=this.a
return x.d=x.LB()},
$S:0}
C.cB6.prototype={
$0(){var x=this.a.c
x.toString
return A.af(x).ai("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cB4.prototype={
$0(){return this.a.Se(this.b,this.c)},
$S:0}
C.cB5.prototype={
$0(){var x=this.a.c
x.toString
return A.af(x).ai("/cobrar",null,y.X)},
$S:0}
C.bNX.prototype={
$0(){},
$S:0}
C.bQ3.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.k.aO(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dk(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bPX.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bPY.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bPZ.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bQa.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.fW(new A.aa(Date.now(),0,!1)))x.a5H("expired")
else x.p(new C.bQ9())},
$S:55}
C.bQ9.prototype={
$0(){},
$S:0}
C.bQb.prototype={
$1(d){return this.aFK(d)},
aFK(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.an2(A.S(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.i(t,"state"),"paid"))s.a5H("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:515}
C.bQ2.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bQ8.prototype={
$1(d){var x=null
return new A.f3(D.cbM,D.cfb,A.a([new A.ap(A.cX(B.nc,x,x,new C.bQ6(d),x,x),x),new A.ap(A.bH(D.ccZ,new C.bQ7(this.a,d),x),x)],y.p),x)},
$S:20}
C.bQ6.prototype={
$0(){return A.al(this.a,!1).bo()},
$S:0}
C.bQ7.prototype={
$0(){A.al(this.b,!1).bo()
var x=this.a.c
x.toString
A.af(x).ai("/partner-payments/setup",null,y.X)},
$S:0}
C.bPV.prototype={
$1(d){var x=null
return new A.f3(D.ceQ,D.ceg,A.a([new A.ap(A.cX(D.cfa,x,x,new C.bPT(d),x,x),x),new A.ap(A.bH(D.ccV,new C.bPU(d),x),x)],y.p),x)},
$S:20}
C.bPT.prototype={
$0(){return A.al(this.a,!1).an(!1)},
$S:0}
C.bPU.prototype={
$0(){return A.al(this.a,!1).an(!0)},
$S:0}
C.bPW.prototype={
$0(){return this.a.r=null},
$S:0}
C.bQ1.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kP(0,B.km)},
$S:0}
C.bQc.prototype={
$2(d,e){if(!d)this.a.alL()},
$S:180}
C.bQ_.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a2(16),t=A.a2(16)
return A.V(A.br(x,!0,x,A.i_(!1,B.aS,!0,x,A.fx(!1,t,!0,A.aC(A.c2(w?D.aFl:A.f(d,x,x,x,x,B.nb,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bQ0(this.a,d),x,x,x,x,x,x,x),B.p,B.u,0,x,x,new A.fJ(u,D.L2),x,x,B.dj),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a9,x),1)},
$S:116}
C.bQ0.prototype={
$0(){return this.a.bfx(this.b)},
$S:0}
C.bQ5.prototype={
$2(d,e){var x=null
return A.x(x,A.F(A.a([A.V(A.f(d,x,x,x,x,B.bW,x,x),1),e],y.p),B.t,B.h,B.j,0,x),B.p,x,x,D.Lg,x,x,x,B.cg,x,x,x)},
$S:1440}
C.bQ4.prototype={
$0(){var x=this.a.c
x.toString
return A.al(x,!1).iP()},
$S:0}
C.cqd.prototype={
$0(){return this.a.d=null},
$S:0}
C.cqe.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cqb.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aG0(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aG0(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.an2(A.S(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a7(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.akv)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b2z(A.p(t)))
v=A.cUn(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:147}
C.cqc.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.pd
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.an2(A.S(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.T(r.o(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1441}
C.cqf.prototype={
$0(){return A.hR(this.a,!0)},
$S:0}
C.cqg.prototype={
$0(){return A.hR(this.a,!0)},
$S:0}
C.cCP.prototype={
$0(){return A.hR(this.a,!0)},
$S:0}
C.cCQ.prototype={
$0(){return A.hR(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dSU","dKI",4)
var u
w(u=C.adt.prototype,"galM","Sf",0)
v(u,"gbbn","a5H",3)
w(u,"gb_V","DI",0)
w(u,"gbaf","apy",1)
w(u,"gb_U","alL",1)
w(C.aht.prototype,"gb_W","Jh",0)})();(function inheritance(){var x=a.inheritMany
x(A.P,[C.axK,C.a7o,C.aAx,C.Gt])
x(A.bz,[C.cRa,C.bQa,C.bQb,C.bQ8,C.bPV,C.bQ_,C.cqb])
x(A.G,[C.alb,C.HC,C.wM,C.wz,C.aRp])
x(A.I,[C.Gu,C.DN,C.FQ])
x(A.Y,[C.aQH,C.adt,C.aht])
x(A.bQ,[C.cB2,C.cB3,C.cB9,C.cB8,C.cB7,C.cB6,C.cB4,C.cB5,C.bNX,C.bQ3,C.bPX,C.bPY,C.bPZ,C.bQ9,C.bQ2,C.bQ6,C.bQ7,C.bPT,C.bPU,C.bPW,C.bQ1,C.bQ0,C.bQ4,C.cqd,C.cqe,C.cqc,C.cqf,C.cqg,C.cCP,C.cCQ])
x(A.cy,[C.cBa,C.bQc,C.bQ5])})()
A.bD(b.typeUniverse,JSON.parse('{"alb":{"G":[],"e":[],"h":[]},"HC":{"G":[],"e":[],"h":[]},"Gu":{"I":[],"e":[],"h":[]},"aQH":{"Y":["Gu"]},"wM":{"G":[],"e":[],"h":[]},"wz":{"G":[],"e":[],"h":[]},"DN":{"I":[],"e":[],"h":[]},"adt":{"Y":["DN"]},"FQ":{"I":[],"e":[],"h":[]},"aht":{"Y":["FQ"]},"aRp":{"G":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{D:x("cE"),E:x("r<aAx>"),s:x("r<c>"),p:x("r<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dL"),K:x("P"),y:x("a7o"),m:x("oC"),k:x("+(c,bq)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,axK?)"),A:x("Gt"),N:x("c"),v:x("aW<Gt>"),q:x("di"),x:x("B"),z:x("@"),g:x("t<@>?"),X:x("P?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.L2=new A.be(B.bg,0.5,B.ai,-1)
D.ago=new A.dN(D.L2,B.ab,B.ab,B.ab)
D.Lg=new A.R(null,null,D.ago,null,null,null,B.z)
D.akv=new A.DS("invalid_state")
D.atb=new A.Z(14,18,14,18)
D.aDb=new A.b6(57483,"HeroiconsSolid",null,!1)
D.aFl=new A.aY(D.aDb,22,B.y,null,null,null)
D.aGy=new A.dC(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aJ,null,null,B.aJ,B.aJ,!0,null,null,null,null)
D.c_a=new A.l2(40,40,20,B.u,0,null)
D.c_3=new A.l2(null,32,12,B.u,1,null)
D.aAX=new A.bs(1,B.ak,D.c_3,null)
D.bxQ=x([D.c_a,B.a6,D.aAX],y.p)
D.bW1=new A.kB(B.bA,B.h,B.j,B.t,null,B.c0,null,0,D.bxQ,null)
D.c_4=new A.l2(null,120,22,B.u,1,null)
D.c_9=new A.l2(null,56,22,B.u,2,null)
D.c_c=new A.l2(null,52,26,B.u,2,null)
D.aJR=x([D.bW1,B.br,D.c_4,B.V,D.c_9,B.a_,D.c_c],y.p)
D.byF=x(["1","2","3"],y.s)
D.bxn=x(["4","5","6"],y.s)
D.bvb=x(["7","8","9"],y.s)
D.b86=x(["00","0","del"],y.s)
D.bDl=x([D.byF,D.bxn,D.bvb,D.b86],A.D("r<t<c>>"))
D.a2Q=new C.a7o("error",null,"",0,null)
D.bSs=new A.T("Cancelado",!1)
D.bSB=new A.T("Expirou",!1)
D.bU_=new A.T("\xc0 espera\u2026",!1)
D.bUz=new A.c_(I.l5,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bUZ=new A.c_(B.fU,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bVd=new A.c_(B.ot,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bVg=new A.c_(B.Ez,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bAt=x([],y.E)
D.HK=new C.Gt("error",null,null,null,D.bAt,"entry",null)
D.avy=new A.mZ(B.fR,150,3,null,null)
D.ak7=new A.em(B.H,null,null,D.avy,null)
D.bZI=new A.bI(null,214,D.ak7,null)
D.c_w=new A.yN(!1,3,null)
D.c3P=new A.O(!0,B.y,null,null,null,null,44,B.D,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c89=new A.O(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cbi=new A.C("Leste o QR agora",null,B.J,null,null,null,null,null,null,null)
D.cby=new A.C("O qu\xea",null,B.J,null,null,null,null,null,null,null)
D.cbM=new A.C("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.cbS=new A.C("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.jz,null,null,null,null,null,null,null)
D.ccV=new A.C("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.ccZ=new A.C("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.cdM=new A.C("Ver perfil",null,B.tx,null,null,null,null,null,null,null)
D.ceg=new A.C("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.ceQ=new A.C("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cfa=new A.C("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cfb=new A.C("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cfz=new A.C("Cobrar",null,B.lG,null,null,null,null,null,null,null)
D.cko=new A.C("Quem \xe9",null,B.hM,null,null,null,null,null,null,null)
D.ctd=new C.wM("Verificado",!0,null)
D.adO=new C.wM("Por registar",!1,null)
D.cte=new C.wM("Sem bilhete pago",!1,null)
D.ctf=new C.wM("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e36","d0U",()=>{var w=A.a2(16)
return A.dwE(A.aX(B.bg,0.5),w,null,B.u,null,null,B.z)})})()};
(a=>{a["HtT4rSp5PkUhUJQmzvezkqNKoE0="]=a.current})($__dart_deferred_initializers__);