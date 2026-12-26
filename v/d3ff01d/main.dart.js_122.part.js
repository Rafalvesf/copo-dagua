((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cOE(d,e){return C.dSh(d,e)},
dSh(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cOE=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aG("create_pay_request",A.S(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cOE)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.cP(A.p(J.i(s,"expires_at")))
p=p==null?null:p.cX()
if(p==null)p=new A.aa(Date.now(),0,!1).dv(6e8)
v=new A.ZU(null,new C.axH(r,q,p))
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
return A.m($async$cOE,w)},
cNP(d){return C.dRz(d)},
dRz(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cNP=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.Q().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aG("cancel_pay_request",A.S(["p_id",d],y.N,s),s),$async$cNP)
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
return A.m($async$cNP,w)},
dUj(d,e){var x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.MQ(0,"pay-request-"+d,B.yY).OJ(new C.cQX(e),B.Hq,new G.G2(H.yJ,"id",d),"public","pay_requests").Qx(0)},
cUc(d){return C.dVx(d)},
dVx(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cUc=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aG("pay_request_info",A.S(["p_code",d],y.N,q),q),$async$cUc)
case 7:s=f
if(!y.f.b(s)){v=D.a2P
x=1
break}r=A.p(J.i(s,"result"))
q=A.y(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.p(p==null?"":p)
o=A.ay(J.i(s,"amount_cents"))
o=o==null?null:B.l.G(o)
if(o==null)o=0
n=A.y(J.i(s,"description"))
v=new C.a7m(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a2P
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cUc,w)},
amZ(d){return C.dSI(d)},
dSI(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$amZ=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f5("event-pay",d),$async$amZ)
case 7:s=f
r=s.a
o=y.N
n=y.z
o=y.f.b(r)?J.fG(r,o,n):A.S(["error","unknown_error"],o,n)
v=o
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.a9(l)
if(o instanceof A.os){q=o
p=q.b
o=y.N
n=y.z
o=y.f.b(p)?J.fG(p,o,n):A.S(["error","unknown_error"],o,n)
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
return A.m($async$amZ,w)},
axH:function axH(d,e,f){this.a=d
this.b=e
this.c=f},
cQX:function cQX(d){this.a=d},
a7m:function a7m(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cZ5(d){return C.dWj(d)},
dWj(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cZ5=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aG("scan_qr",A.S(["p_token",b0],y.N,o),o),$async$cZ5)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.HM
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
a1=A.cP(A.p(a1==null?"":a1))
a2=A.y(h.h(i,"booking_number"))
a3=A.ay(h.h(i,"people"))
a3=a3==null?null:B.l.G(a3)
a4=J.o(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.y(J.i(g,"status")):null
if(a5){a5=A.ay(J.i(g,"quantity"))
a5=a5==null?null:B.l.G(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cP(A.p(a7==null?"":a7))
a7=a7==null?null:a7.cX()
J.o(h.h(i,"can_charge"),!0)
J.bd(r,new C.aAw(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.y(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dM(p)
p=p===!0?"entry":"profile"}k=A.y(J.i(s,"profile_id"))
v=new C.Gu(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cI){v=D.HM
x=1
break}else{v=D.HM
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cZ5,w)},
aYe(d,e){return C.dWi(d,e)},
dWi(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aYe=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.Q().b
p===$&&A.b()
x=10
return A.d(p.aG("scan_booking_arrival",A.S(["p_scan",d,"p_booking",e.c],r,q),q),$async$aYe)
case 10:o=g
x=8
break
case 9:p=$.Q().b
p===$&&A.b()
x=11
return A.d(p.aG("scan_check_in",A.S(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aYe)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.ZS(null,"error")
x=1
break}r=A.p(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cP(A.p(q==null?"":q))
q=q==null?null:q.cX()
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
return A.m($async$aYe,w)},
aAw:function aAw(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
d6d(d){return B.f.aP(B.k.k(A.hb(d)),2,"0")+":"+B.f.aP(B.k.k(A.fZ(d)),2,"0")},
dg8(d){return new C.Gv(d,null)},
dwK(){return new C.DO(null)},
dDr(d){return new C.FQ(d,null)},
dKz(d){var x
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
default:x=A.aXU(d)
break}return x},
dKB(d){var x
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
dKA(d){var x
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
al8:function al8(d,e){this.c=d
this.a=e},
HD:function HD(d,e,f,g){var _=this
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
cAO:function cAO(d,e){this.a=d
this.b=e},
cAP:function cAP(d,e,f){this.a=d
this.b=e
this.c=f},
cAW:function cAW(d){this.a=d},
cAV:function cAV(d){this.a=d},
cAU:function cAU(d){this.a=d},
cAT:function cAT(d){this.a=d},
cAS:function cAS(d,e){this.a=d
this.b=e},
cAQ:function cAQ(d,e,f){this.a=d
this.b=e
this.c=f},
cAR:function cAR(d){this.a=d},
wJ:function wJ(d,e,f){this.c=d
this.d=e
this.a=f},
ww:function ww(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bNW:function bNW(){},
DO:function DO(d){this.a=d},
adr:function adr(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bQ2:function bQ2(d,e){this.a=d
this.b=e},
bPW:function bPW(d){this.a=d},
bPX:function bPX(d){this.a=d},
bPY:function bPY(d,e){this.a=d
this.b=e},
bQ9:function bQ9(d,e){this.a=d
this.b=e},
bQ8:function bQ8(){},
bQa:function bQa(d,e){this.a=d
this.b=e},
bQ1:function bQ1(d,e){this.a=d
this.b=e},
bQ7:function bQ7(d){this.a=d},
bQ5:function bQ5(d){this.a=d},
bQ6:function bQ6(d,e){this.a=d
this.b=e},
bPU:function bPU(){},
bPS:function bPS(d){this.a=d},
bPT:function bPT(d){this.a=d},
bPV:function bPV(d){this.a=d},
bQ0:function bQ0(d){this.a=d},
bQb:function bQb(d){this.a=d},
bPZ:function bPZ(d){this.a=d},
bQ_:function bQ_(d,e){this.a=d
this.b=e},
bQ4:function bQ4(){},
bQ3:function bQ3(d){this.a=d},
FQ:function FQ(d,e){this.c=d
this.a=e},
ahr:function ahr(){this.c=this.a=this.d=null},
cq1:function cq1(d){this.a=d},
cq2:function cq2(d,e){this.a=d
this.b=e},
cq_:function cq_(d){this.a=d},
cq0:function cq0(d){this.a=d},
cq3:function cq3(d){this.a=d},
cq4:function cq4(d){this.a=d},
aRo:function aRo(d,e,f){this.c=d
this.d=e
this.a=f},
cCA:function cCA(d){this.a=d},
cCB:function cCB(d){this.a=d}},D,I,K,L,F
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
C.axH.prototype={}
C.a7m.prototype={}
C.aAw.prototype={}
C.Gu.prototype={
gaq(d){return this.c}}
C.al8.prototype={
t(d){var x=null
return A.x(x,this.c,B.p,x,x,$.d0K(),x,x,x,B.cu,x,x,x)}}
C.HD.prototype={
t(d){var x=null,w=A.a([A.V(A.f(this.c,x,x,x,x,B.bW,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.f(v,x,x,x,x,B.bH,x,x))
v=this.e
if(v!=null)w.push(v)
return A.x(x,A.F(w,B.t,B.h,B.j,0,x),B.p,x,x,D.Lf,x,x,x,B.ey,x,x,x)}}
C.Gv.prototype={
P(){return new C.aQG(A.H(y.N,y.R))}}
C.aQG.prototype={
LA(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$LA=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cZ5(u.a.c),$async$LA)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.af(t).yg("/u/"+A.p(s),null,y.X)
v=new A.aW($.aZ,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$LA,w)},
a4Y(d,e){var x=e.c
return x==null?"e"+e.b:x},
Sd(d,e){return this.aWE(d,e)},
aWE(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Sd=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cAO(u,e))
t=d.b
t.toString
x=3
return A.d(C.aYe(t,e),$async$Sd)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cAP(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$Sd,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.LA()
return A.cr(null,B.bs,A.bJ(!0,A.atp(new C.cAW(x),w,y.A),null,B.a3,!0),!0,null)},
bfE(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bUX
break
case"own_code":x=D.bVb
break
case"not_found":x=D.bUx
break
default:x=D.bVe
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
q=A.a([B.lv,A.b2(r,o?B.Z:B.hg,p,p,96),B.a_,A.f(v,p,p,p,p,B.hN,B.a4,p),B.M,A.f(u,p,p,p,p,D.c84,B.a4,p)],x)
if(o)B.e.m(q,A.a([B.d_,new A.ap(A.bH(B.tG,new C.cAU(this),p),p)],x))
return q},
b0_(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.F(A.a([new A.cf(r,44,d.d,!1,!0,s),B.a7,A.V(A.w(A.a([A.f(r,s,s,s,s,B.ks,s,s),D.cbe],x),B.G,B.h,B.j),1),B.a9,D.ct8],x),B.t,B.h,B.j,0,s)],x)
if(d.r!=null)B.e.m(w,A.a([B.T,new A.d8(B.ba,s,s,A.aB(new A.ap(A.hA(D.cdH,new C.cAS(this,d),A.hm(s,s,B.u,s,s,s,s,s,s,B.y,s,s,B.cg,s,B.ag,B.bd,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.al8(A.w(w,B.C,B.h,B.j),s)],x)
v=d.e
u=v.length
if(u===0)B.e.m(w,A.a([B.br,D.cbO],x))
else for(t=0;t<v.length;v.length===u||(0,A.J)(v),++t)B.e.m(w,this.b8c(0,d,v[t]))
return w},
b8c(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a4Y(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
r=A.a([A.f(f.d,n,n,n,n,B.ks,n,n)],x)
q=f.e
if(q!=null)r.push(new A.N(B.m9,A.f(B.cd[A.dT(q)-1]+" "+A.aw(q)+" "+B.aX[A.aj(q)-1],n,n,n,n,B.J,n,n),n))
r.push(B.ac)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.HD("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.HD("Pessoas",A.p(p),n,n))
q.push(new C.HD("Chegada",n,v?new C.wJ("Registada \xe0s "+C.d6d(w),!0,n):D.adP,n))
B.e.m(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wJ(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.ct9
p=v?new C.wJ("Registada \xe0s "+C.d6d(w),!0,n):D.adP
B.e.m(r,A.a([new C.HD("Bilhete",n,q,n),new C.HD("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.N(B.jW,A.f(t,n,n,n,n,B.kr,n,n),n))
i=A.a([B.br,i,B.ao,new C.al8(A.w(r,B.C,B.h,B.j),n)],x)
if(s||k)i.push(B.T)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cAQ(o,e,f):n
if(r===m)r=B.zq
else r=A.f(k?"Registar chegada":"Registar entrada",n,n,n,n,B.lD,n,n)
t.push(A.V(A.aB(new A.ap(A.bH(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.af)
x.push(A.V(A.aB(new A.ap(A.hA(D.cfu,new C.cAR(o),A.hm(n,n,B.u,n,n,n,n,n,n,B.y,n,n,n,n,B.ag,B.bd,n,n,n,n)),n),44,n),1))
B.e.m(t,x)}i.push(A.F(t,B.t,B.h,B.j,0,n))
return i}}
C.wJ.prototype={
t(d){var x=null,w=this.d,v=w?B.dR:B.eO,u=A.a2(999)
return A.x(x,A.f(this.c,x,x,x,x,A.aJ(x,x,w?B.dT:B.c9,x,x,x,x,x,x,x,x,12,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.p,x,x,new A.R(v,x,x,u,x,x,B.z),x,x,x,B.dV,x,x,x)}}
C.ww.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.lu:A.f(x.c,w,w,w,w,B.f0,w,w)
if(x.e)v=new A.ap(A.hA(u,x.d,A.hm(w,w,B.u,w,w,w,w,w,w,B.y,w,w,w,w,B.ag,B.bd,w,w,w,w)),w)
else{v=v?new C.bNW():x.d
v=new A.ap(A.bH(u,v,A.ca(B.S,B.y.ck(0.35),B.u,B.u,w,w,B.ag,w,w,w)),w)}return A.aB(v,52,1/0)}}
C.DO.prototype={
P(){return new C.adr(new A.aK(B.at,$.ab()))}}
C.adr.prototype={
n(){this.VG()
var x=this.e
x.a0$=$.ab()
x.X$=0
this.a8()},
VG(){var x,w=this,v=w.y
if(v!=null){x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.yk(v)}w.y=null
v=w.z
if(v!=null)v.aL(0)
v=w.Q
if(v!=null)v.aL(0)},
bfz(d){this.p(new C.bQ2(this,d))},
Se(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$Se=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bPW(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cOE(s,t.length===0?null:t),$async$Se)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bPX(u))
q=r.b
if(q==null){s=r.a
v=u.bkV(s==null?"error":s)
x=1
break}u.p(new C.bPY(u,q))
u.boG(q)
case 1:return A.l(v,w)}})
return A.m($async$Se,w)},
boG(d){var x=this
x.VG()
x.y=C.dUj(d.a,x.gbbp())
x.z=A.q8(B.hV,new C.bQ9(x,d))
x.Q=A.q8(B.vh,new C.bQa(x,d))},
a5F(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bQ1(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aL(0)
x=w.Q
if(x!=null)x.aL(0)}},
bkV(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.hh(!0,new C.bQ7(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.O(y.q).f.a3(A.c0(w,w,w,w,w,B.x,w,A.f(x,w,w,w,w,w,w,w),w,B.U,w,w,w,w,w,w,w,w,w,w))},
DI(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$DI=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.hh(!0,new C.bPU(),t,y.x),$async$DI)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cNP(s.a),$async$DI)
case 6:if(u.c==null){x=1
break}case 4:u.VG()
u.p(new C.bPV(u))
case 1:return A.l(v,w)}})
return A.m($async$DI,w)},
apw(){this.VG()
this.p(new C.bQ0(this))},
alJ(){var x,w=this
if(w.r!=null)if(w.w==="open")w.DI()
else w.apw()
else{x=w.c
x.toString
A.al(x,!1).iP()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.j0(B.k2,!1,x.gb_X(),"Voltar"),s=A.f(u?"Cobrar":"QR para pagar",w,w,w,w,B.hN,w,w)
return A.bqw(u,A.cr(w,B.bs,A.bJ(!0,new A.N(K.Ot,A.w(A.a([new A.d8(B.ba,w,w,t,w),B.T,s,B.br,A.V(u?x.b8m():x.bg1(v),1)],y.p),B.C,B.h,B.j),w),w,B.a3,!0),!0,w),new C.bQb(x),y.K)},
b8m(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bPZ(o),j=$.d0K(),i=y.p
j=A.x(n,A.w(A.a([A.f(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.J,B.a4,n),B.ac,A.br(n,n,n,A.f(E.cP6(m),n,n,n,n,D.c3M,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.ab,n)],i),B.t,B.h,B.j),B.p,n,n,j,n,n,n,D.at9,n,n,n)
m=A.a2(999)
x=A.aX(B.bf,0.5)
m=A.a([j,B.ac,A.x(n,A.F(A.a([D.cbu,B.af,A.V(A.cw(n,B.a6,!1,n,!0,B.x,n,A.cC(),o.e,n,n,n,n,n,2,D.aGv,B.a2,!0,n,!0,n,!1,n,B.aF,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.aq,n,n,n,n,n,n,n,n,n,n,n,B.lC,!0,B.az,n,B.hL,n,n,n,n),1)],i),B.t,B.h,B.j,0,n),B.p,n,n,new A.R(B.u,n,x,m,n,n,B.z),n,44,n,B.cg,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bDh[w]
x=B.e.gI(v)==="1"?16:10
u=A.a([],i)
for(t=A.cZ(v,0,j),s=J.ag(t.a),r=t.b,t=new A.b9(s,r,A.v(t).i("b9<1>"));t.q();){q=t.c
q=q>=0?new A.T(r+q,s.gD(s)):A.ai(A.bF())
p=A.a([],i)
if(q.a>0)p.push(B.af)
p.push(k.$1(q.b))
B.e.m(u,p)}B.e.m(m,A.a([new A.bK(n,x,n,n),A.F(u,B.t,B.h,B.j,0,n)],i))}m=A.V(A.d6(m,n,B.a3,n,!1,!1),1)
j=o.f
return A.w(A.a([m,B.T,new C.ww("Mostrar o QR para pagar",l?o.galK():n,!1,j,n)],i),B.C,B.h,B.j)},
bg1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.ce(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.k.aO(h,1e6)
w=""+B.k.aO(x,60)+":"+B.f.aP(B.k.k(B.k.aD(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.T("Pago \xe0s "+C.d6d(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bSz
break
case"cancelled":h=D.bSq
break
default:h=D.bTY
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bQ4()
q=j.c
q.toString
q=A.mx(q,!1).a_(0,$.b8(),y.D).b
p=q==null?i:q.x
q=$.d0K()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.f(B.f.B(p),i,i,i,i,B.ks,B.a4,i))
n.push(new A.N(B.m9,A.f(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.J,B.a4,i),i))
n.push(B.T)
if(g)n.push(D.bZG)
else{m=A.a2(16)
l=A.aX(B.bf,0.5)
k=f?1:0.15
n.push(A.x(i,A.fi(A.bs8(B.u,A.jX("/pagar/"+d.b),B.yO,B.yP,B.a3,"QR para pagar "+E.cP6(j.d),186),k),B.p,i,i,new A.R(B.u,i,l,m,i,i,B.z),i,i,i,B.cu,i,i,i))}n.push(B.T)
n.push(A.f(E.cP6(j.d),i,i,i,i,B.hN,i,i))
n.push(B.aB)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.f(m,i,i,i,i,B.J,B.a4,i))
if(f)B.e.m(n,A.a([B.ac,D.cta],o))
q=A.x(i,A.w(n,B.t,B.h,B.j),B.p,i,i,q,i,i,i,B.cu,i,i,i)
n=A.br(i,i,i,h.$2("Estado",new C.wJ(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.ab,i)
h=A.a([A.V(A.d6(A.a([q,B.aE,n,h.$2("Expira em",A.f(f?w:"\u2014",i,i,i,i,B.bH,i,i))],o),i,B.a3,i,!1,!1),1),B.T],o)
if(f)h.push(new C.ww("Cancelar cobran\xe7a",j.gb_Y(),!0,!1,i))
else if(g)B.e.m(h,A.a([new C.ww("Nova cobran\xe7a",j.gbai(),!1,!1,i),B.ac,new C.ww("Fechar",new C.bQ3(j),!0,!1,i)],o))
else h.push(new C.ww("Mostrar outro QR",j.galK(),!1,j.f,i))
return A.w(h,B.C,B.h,B.j)}}
C.FQ.prototype={
P(){return new C.ahr()}}
C.ahr.prototype={
af(){this.ar()
this.Jh()},
Jh(){var x=0,w=A.n(y.H),v=this,u
var $async$Jh=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.cq1(v))
x=2
return A.d(C.cUc(v.a.c),$async$Jh)
case 2:u=e
if(v.c!=null)v.p(new C.cq2(v,u))
return A.l(null,w)}})
return A.m($async$Jh,w)},
aUb(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.oC("",d.c,"pay_request",d.d/100,x,x,new C.cq_(this),!1,new C.cq0(d),B.Ww,x,w,C.dSL(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.Vx(this.aUb(t),u)
x=s?"Pagar":C.dKB(t.a)
if(s)s=D.aJN
else{s=t.a
w=y.p
v=A.a([A.c2(A.Ee(s==="paid"?B.fQ:B.o4,3,u,120),u,u),B.T,A.f(C.dKA(s),u,u,u,u,B.jy,B.a4,u),B.bg],w)
if(s==="error")B.e.m(v,A.a([new C.ww("Tentar outra vez",this.gb_Z(),!1,!1,u),B.ac,new C.ww("Fechar",new C.cq3(d),!0,!1,u)],w))
else v.push(new C.ww("OK",new C.cq4(d),!1,!1,u))
s=v}return new C.aRo(x,s,u)}}
C.aRo.prototype={
t(d){var x=null,w=A.aO(d,x,y.w).w,v=A.V(A.d_(B.bv,x,B.a2,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cCA(d),x,x,x,x,x,x,!1,B.b_),1),u=y.p,t=A.a([A.c2(A.x(x,x,B.p,x,x,new A.R(F.Mv,x,x,A.a2(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aE,A.F(A.a([A.V(A.f(this.c,x,x,x,x,B.b1,x,x),1),A.j0(B.hx,!1,new C.cCB(d),"Fechar")],u),B.t,B.h,B.j,0,x),B.a_],u)
B.e.m(t,this.d)
return A.hZ(!1,B.aS,!0,x,A.w(A.a([v,A.x(x,A.w(t,B.C,B.h,B.I),B.p,x,x,F.Lk,x,x,x,new A.Y(20,10,20,20+w.r.d),x,x,1/0)],u),B.t,B.jl,B.j),B.p,x,0,x,x,x,x,x,B.fZ)}}
var z=a.updateTypes(["E<~>()","~()","G(K,lh<Gu>)","~(c)","c(c)"])
C.cQX.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:152}
C.cAO.prototype={
$0(){var x=this.a
return x.f=x.a4Y(0,this.b)},
$S:0}
C.cAP.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a4Y(0,this.b),this.c)},
$S:0}
C.cAW.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.c_t
x=y.p
w=A.a([A.F(A.a([A.j0(B.k2,!1,new C.cAV(d),"Voltar")],x),B.t,B.h,B.j,0,null)],x)
v=u.a==="ok"
if(v)B.e.m(w,A.a([B.T,D.ckj,B.br],x))
else w.push(B.a_)
x=this.a
if(!v)B.e.m(w,x.bfE(u))
else B.e.m(w,x.b0_(u))
return A.d6(w,null,B.Ov,null,!1,!1)},
$S:z+2}
C.cAV.prototype={
$0(){return A.al(this.a,!1).iP()},
$S:0}
C.cAU.prototype={
$0(){var x=this.a
return x.p(new C.cAT(x))},
$S:0}
C.cAT.prototype={
$0(){var x=this.a
return x.d=x.LA()},
$S:0}
C.cAS.prototype={
$0(){var x=this.a.c
x.toString
return A.af(x).ai("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cAQ.prototype={
$0(){return this.a.Sd(this.b,this.c)},
$S:0}
C.cAR.prototype={
$0(){var x=this.a.c
x.toString
return A.af(x).ai("/cobrar",null,y.X)},
$S:0}
C.bNW.prototype={
$0(){},
$S:0}
C.bQ2.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.k.aO(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dk(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bPW.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bPX.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bPY.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bQ9.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.fK(new A.aa(Date.now(),0,!1)))x.a5F("expired")
else x.p(new C.bQ8())},
$S:56}
C.bQ8.prototype={
$0(){},
$S:0}
C.bQa.prototype={
$1(d){return this.aFL(d)},
aFL(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.amZ(A.S(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.i(t,"state"),"paid"))s.a5F("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:391}
C.bQ1.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bQ7.prototype={
$1(d){var x=null
return new A.f4(D.cbI,D.cf6,A.a([new A.ap(A.cW(B.nb,x,x,new C.bQ5(d),x,x),x),new A.ap(A.bH(D.ccU,new C.bQ6(this.a,d),x),x)],y.p),x)},
$S:19}
C.bQ5.prototype={
$0(){return A.al(this.a,!1).bs()},
$S:0}
C.bQ6.prototype={
$0(){A.al(this.b,!1).bs()
var x=this.a.c
x.toString
A.af(x).ai("/partner-payments/setup",null,y.X)},
$S:0}
C.bPU.prototype={
$1(d){var x=null
return new A.f4(D.ceL,D.ceb,A.a([new A.ap(A.cW(D.cf5,x,x,new C.bPS(d),x,x),x),new A.ap(A.bH(D.ccQ,new C.bPT(d),x),x)],y.p),x)},
$S:19}
C.bPS.prototype={
$0(){return A.al(this.a,!1).an(!1)},
$S:0}
C.bPT.prototype={
$0(){return A.al(this.a,!1).an(!0)},
$S:0}
C.bPV.prototype={
$0(){return this.a.r=null},
$S:0}
C.bQ0.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kP(0,B.kn)},
$S:0}
C.bQb.prototype={
$2(d,e){if(!d)this.a.alJ()},
$S:184}
C.bPZ.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a2(16),t=A.a2(16)
return A.V(A.br(x,!0,x,A.hZ(!1,B.aS,!0,x,A.fx(!1,t,!0,A.aB(A.c2(w?D.aFj:A.f(d,x,x,x,x,B.na,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bQ_(this.a,d),x,x,x,x,x,x,x),B.p,B.u,0,x,x,new A.fK(u,D.L1),x,x,B.dh),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.ab,x),1)},
$S:126}
C.bQ_.prototype={
$0(){return this.a.bfz(this.b)},
$S:0}
C.bQ4.prototype={
$2(d,e){var x=null
return A.x(x,A.F(A.a([A.V(A.f(d,x,x,x,x,B.bW,x,x),1),e],y.p),B.t,B.h,B.j,0,x),B.p,x,x,D.Lf,x,x,x,B.cm,x,x,x)},
$S:1440}
C.bQ3.prototype={
$0(){var x=this.a.c
x.toString
return A.al(x,!1).iP()},
$S:0}
C.cq1.prototype={
$0(){return this.a.d=null},
$S:0}
C.cq2.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cq_.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aG1(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aG1(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.amZ(A.S(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a7(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.aku)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b2x(A.p(t)))
v=A.cUd(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:139}
C.cq0.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.pa
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.amZ(A.S(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.T(r.o(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1441}
C.cq3.prototype={
$0(){return A.hQ(this.a,!0)},
$S:0}
C.cq4.prototype={
$0(){return A.hQ(this.a,!0)},
$S:0}
C.cCA.prototype={
$0(){return A.hQ(this.a,!0)},
$S:0}
C.cCB.prototype={
$0(){return A.hQ(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dSL","dKz",4)
var u
w(u=C.adr.prototype,"galK","Se",0)
v(u,"gbbp","a5F",3)
w(u,"gb_Y","DI",0)
w(u,"gbai","apw",1)
w(u,"gb_X","alJ",1)
w(C.ahr.prototype,"gb_Z","Jh",0)})();(function inheritance(){var x=a.inheritMany
x(A.O,[C.axH,C.a7m,C.aAw,C.Gu])
x(A.bz,[C.cQX,C.bQ9,C.bQa,C.bQ7,C.bPU,C.bPZ,C.cq_])
x(A.G,[C.al8,C.HD,C.wJ,C.ww,C.aRo])
x(A.I,[C.Gv,C.DO,C.FQ])
x(A.Z,[C.aQG,C.adr,C.ahr])
x(A.bQ,[C.cAO,C.cAP,C.cAV,C.cAU,C.cAT,C.cAS,C.cAQ,C.cAR,C.bNW,C.bQ2,C.bPW,C.bPX,C.bPY,C.bQ8,C.bQ1,C.bQ5,C.bQ6,C.bPS,C.bPT,C.bPV,C.bQ0,C.bQ_,C.bQ3,C.cq1,C.cq2,C.cq0,C.cq3,C.cq4,C.cCA,C.cCB])
x(A.cy,[C.cAW,C.bQb,C.bQ4])})()
A.bD(b.typeUniverse,JSON.parse('{"al8":{"G":[],"e":[],"h":[]},"HD":{"G":[],"e":[],"h":[]},"Gv":{"I":[],"e":[],"h":[]},"aQG":{"Z":["Gv"]},"wJ":{"G":[],"e":[],"h":[]},"ww":{"G":[],"e":[],"h":[]},"DO":{"I":[],"e":[],"h":[]},"adr":{"Z":["DO"]},"FQ":{"I":[],"e":[],"h":[]},"ahr":{"Z":["FQ"]},"aRo":{"G":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{D:x("cF"),E:x("r<aAw>"),s:x("r<c>"),p:x("r<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dK"),K:x("O"),y:x("a7m"),m:x("oD"),k:x("+(c,bq)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,axH?)"),A:x("Gu"),N:x("c"),v:x("aW<Gu>"),q:x("di"),x:x("B"),z:x("@"),g:x("t<@>?"),X:x("O?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.L1=new A.be(B.bf,0.5,B.ai,-1)
D.agp=new A.dN(D.L1,B.aa,B.aa,B.aa)
D.Lf=new A.R(null,null,D.agp,null,null,null,B.z)
D.aku=new A.DT("invalid_state")
D.at9=new A.Y(14,18,14,18)
D.aD8=new A.b5(57483,"HeroiconsSolid",null,!1)
D.aFj=new A.aY(D.aD8,22,B.y,null,null,null)
D.aGv=new A.dD(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aJ,null,null,B.aJ,B.aJ,!0,null,null,null,null)
D.c_7=new A.l4(40,40,20,B.u,0,null)
D.c_0=new A.l4(null,32,12,B.u,1,null)
D.aAU=new A.bs(1,B.ak,D.c_0,null)
D.bxM=x([D.c_7,B.a7,D.aAU],y.p)
D.bW0=new A.kB(B.bA,B.h,B.j,B.t,null,B.c0,null,0,D.bxM,null)
D.c_1=new A.l4(null,120,22,B.u,1,null)
D.c_6=new A.l4(null,56,22,B.u,2,null)
D.c_9=new A.l4(null,52,26,B.u,2,null)
D.aJN=x([D.bW0,B.br,D.c_1,B.T,D.c_6,B.a_,D.c_9],y.p)
D.byB=x(["1","2","3"],y.s)
D.bxj=x(["4","5","6"],y.s)
D.bv7=x(["7","8","9"],y.s)
D.b83=x(["00","0","del"],y.s)
D.bDh=x([D.byB,D.bxj,D.bv7,D.b83],A.D("r<t<c>>"))
D.a2P=new C.a7m("error",null,"",0,null)
D.bSq=new A.T("Cancelado",!1)
D.bSz=new A.T("Expirou",!1)
D.bTY=new A.T("\xc0 espera\u2026",!1)
D.bUx=new A.c_(I.l4,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bUX=new A.c_(B.fT,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bVb=new A.c_(B.or,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bVe=new A.c_(B.ED,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bAp=x([],y.E)
D.HM=new C.Gu("error",null,null,null,D.bAp,"entry",null)
D.avx=new A.nK(B.fQ,150,3,null,null)
D.ak6=new A.eq(B.H,null,null,D.avx,null)
D.bZG=new A.bK(null,214,D.ak6,null)
D.c_t=new A.yN(!1,3,null)
D.c3M=new A.P(!0,B.y,null,null,null,null,44,B.D,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c84=new A.P(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cbe=new A.C("Leste o QR agora",null,B.J,null,null,null,null,null,null,null)
D.cbu=new A.C("O qu\xea",null,B.J,null,null,null,null,null,null,null)
D.cbI=new A.C("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.cbO=new A.C("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.kq,null,null,null,null,null,null,null)
D.ccQ=new A.C("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.ccU=new A.C("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.cdH=new A.C("Ver perfil",null,B.tv,null,null,null,null,null,null,null)
D.ceb=new A.C("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.ceL=new A.C("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cf5=new A.C("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cf6=new A.C("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cfu=new A.C("Cobrar",null,B.lD,null,null,null,null,null,null,null)
D.ckj=new A.C("Quem \xe9",null,B.hN,null,null,null,null,null,null,null)
D.ct8=new C.wJ("Verificado",!0,null)
D.adP=new C.wJ("Por registar",!1,null)
D.ct9=new C.wJ("Sem bilhete pago",!1,null)
D.cta=new C.wJ("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e2Y","d0K",()=>{var w=A.a2(16)
return A.dwv(A.aX(B.bf,0.5),w,null,B.u,null,null,B.z)})})()};
(a=>{a["wiUeSyOWdTxmtBuZCBM1wOq89S8="]=a.current})($__dart_deferred_initializers__);