((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cJw(d,e){return C.dLC(d,e)},
dLC(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cJw=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aE("create_pay_request",A.S(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cJw)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.cR(A.p(J.i(s,"expires_at")))
p=p==null?null:p.dd()
if(p==null)p=new A.ab(Date.now(),0,!1).dE(6e8)
v=new A.Zl(null,new C.awi(r,q,p))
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
return A.m($async$cJw,w)},
cIH(d){return C.dKW(d)},
dKW(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cIH=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.P().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aE("cancel_pay_request",A.S(["p_id",d],y.N,s),s),$async$cIH)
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
return A.m($async$cIH,w)},
dNx(d,e){var x=$.P().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.M_(0,"pay-request-"+d,B.ys).NV(new C.cLH(e),B.GV,new G.FE(H.ye,"id",d),"public","pay_requests").PL(0)},
cOD(d){return C.dOK(d)},
dOK(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cOD=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aE("pay_request_info",A.S(["p_code",d],y.N,q),q),$async$cOD)
case 7:s=f
if(!y.f.b(s)){v=D.a2b
x=1
break}r=A.p(J.i(s,"result"))
q=A.w(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.p(p==null?"":p)
o=A.aD(J.i(s,"amount_cents"))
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
v=D.a2b
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cOD,w)},
alK(d){return C.dM_(d)},
dM_(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$alK=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.P().b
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
if(o instanceof A.pr){q=o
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
awi:function awi(d,e,f){this.a=d
this.b=e
this.c=f},
cLH:function cLH(d){this.a=d},
a6E:function a6E(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cTf(d){return C.dPq(d)},
dPq(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cTf=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aE("scan_qr",A.S(["p_token",b0],y.N,o),o),$async$cTf)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.He
x=1
break}o=A.p(J.i(s,"result"))
n=A.w(J.i(s,"scan_id"))
m=A.w(J.i(s,"name"))
l=A.w(J.i(s,"avatar_url"))
r=A.a([],y.E)
k=y.g
j=k.a(J.i(s,"items"))
j=J.an(j==null?B.ai:j)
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
a3=A.aD(h.h(i,"people"))
a3=a3==null?null:B.l.G(a3)
a4=J.o(h.h(i,"is_paid"),!0)
a5=p.b(g)
a6=a5?A.w(J.i(g,"status")):null
if(a5){a5=A.aD(J.i(g,"quantity"))
a5=a5==null?null:B.l.G(a5)
if(a5==null)a5=1}else a5=1
a7=h.h(i,"arrived_at")
if(a7==null)a7=h.h(i,"checked_in_at")
a7=A.cR(A.p(a7==null?"":a7))
a7=a7==null?null:a7.dd()
J.o(h.h(i,"can_charge"),!0)
J.bh(r,new C.az6(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.w(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dP(p)
p=p===!0?"entry":"profile"}k=A.w(J.i(s,"profile_id"))
v=new C.G7(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cP){v=D.He
x=1
break}else{v=D.He
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cTf,w)},
aWx(d,e){return C.dPp(d,e)},
dPp(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aWx=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.P().b
p===$&&A.b()
x=10
return A.d(p.aE("scan_booking_arrival",A.S(["p_scan",d,"p_booking",e.c],r,q),q),$async$aWx)
case 10:o=g
x=8
break
case 9:p=$.P().b
p===$&&A.b()
x=11
return A.d(p.aE("scan_check_in",A.S(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aWx)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.Zj(null,"error")
x=1
break}r=A.p(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cR(A.p(q==null?"":q))
q=q==null?null:q.dd()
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
return A.m($async$aWx,w)},
az6:function az6(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
G7:function G7(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d09(d){return B.f.aP(B.j.k(A.hZ(d)),2,"0")+":"+B.f.aP(B.j.k(A.hN(d)),2,"0")},
da8(d){return new C.G8(d,null)},
dqm(){return new C.Dl(null)},
dx_(d){return new C.Fq(d,null)},
dE5(d){var x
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
default:x=A.aWg(d)
break}return x},
dE7(d){var x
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
dE6(d){var x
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
Hf:function Hf(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
G8:function G8(d,e){this.c=d
this.a=e},
aPc:function aPc(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cwE:function cwE(d,e){this.a=d
this.b=e},
cwF:function cwF(d,e,f){this.a=d
this.b=e
this.c=f},
cwM:function cwM(d){this.a=d},
cwL:function cwL(d){this.a=d},
cwK:function cwK(d){this.a=d},
cwJ:function cwJ(d){this.a=d},
cwI:function cwI(d,e){this.a=d
this.b=e},
cwG:function cwG(d,e,f){this.a=d
this.b=e
this.c=f},
cwH:function cwH(d){this.a=d},
wq:function wq(d,e,f){this.c=d
this.d=e
this.a=f},
wf:function wf(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bNb:function bNb(){},
Dl:function Dl(d){this.a=d},
acC:function acC(d){var _=this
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
Fq:function Fq(d,e){this.c=d
this.a=e},
agm:function agm(){this.c=this.a=this.d=null},
cmd:function cmd(d){this.a=d},
cme:function cme(d,e){this.a=d
this.b=e},
cmb:function cmb(d){this.a=d},
cmc:function cmc(d){this.a=d},
cmf:function cmf(d){this.a=d},
cmg:function cmg(d){this.a=d},
aPV:function aPV(d,e,f){this.c=d
this.d=e
this.a=f},
cyo:function cyo(d){this.a=d},
cyp:function cyp(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[86]
G=c[124]
H=c[236]
C=a.updateHolder(c[14],C)
D=c[283]
I=c[228]
K=c[284]
L=c[56]
F=c[285]
C.awi.prototype={}
C.a6E.prototype={}
C.az6.prototype={}
C.G7.prototype={
gao(d){return this.c}}
C.ak1.prototype={
t(d){var x=null
return A.y(x,this.c,B.r,x,x,$.cVH(),x,x,x,B.cW,x,x,x)}}
C.Hf.prototype={
t(d){var x=null,w=A.a([A.a2(A.h(this.c,x,x,x,x,B.c_,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.h(v,x,x,x,x,B.bC,x,x))
v=this.e
if(v!=null)w.push(v)
return A.y(x,A.K(w,B.u,B.h,B.k,0,x),B.r,x,x,D.KB,x,x,x,B.ea,x,x,x)}}
C.G8.prototype={
P(){return new C.aPc(A.F(y.N,y.R))}}
C.aPc.prototype={
KL(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$KL=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cTf(u.a.c),$async$KL)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ae(t).Gh("/u/"+A.p(s),null,y.X)
v=new A.aR($.aW,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$KL,w)},
a4a(d,e){var x=e.c
return x==null?"e"+e.b:x},
Rq(d,e){return this.aUY(d,e)},
aUY(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Rq=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cwE(u,e))
t=d.b
t.toString
x=3
return A.d(C.aWx(t,e),$async$Rq)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cwF(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$Rq,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.KL()
return A.cN(null,B.bz,A.bG(!0,A.b8V(new C.cwM(x),w,y.A),null,B.Z,!0),!0,null)},
bdI(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bTB
break
case"own_code":x=D.bTQ
break
case"not_found":x=D.bTb
break
default:x=D.bTT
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
q=A.a([B.l1,A.aY(r,o?B.Y:B.h3,p,p,96),B.a_,A.h(v,p,p,p,p,B.hv,B.a3,p),B.M,A.h(u,p,p,p,p,D.c60,B.a3,p)],x)
if(o)B.e.n(q,A.a([B.dz,new A.am(A.bF(B.td,new C.cwK(this),p),p)],x))
return q},
bcU(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.K(A.a([new A.cm(r,44,d.d,!1,!0,s),B.ah,A.a2(A.x(A.a([A.h(r,s,s,s,s,B.jw,s,s),D.c91],x),B.G,B.h,B.k),1),B.ab,D.cpV],x),B.u,B.h,B.k,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.S,new A.dd(B.bk,s,s,A.aF(new A.am(A.hu(D.cbj,new C.cwI(this,d),A.h9(s,s,B.t,s,s,s,s,s,s,B.y,s,s,B.cc,s,B.ad,B.bj,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ak1(A.x(w,B.E,B.h,B.k),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bU,D.c9y],x))
else for(t=0;t<v.length;v.length===u||(0,A.I)(v),++t)B.e.n(w,this.b6t(0,d,v[t]))
return w},
b6t(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a4a(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
if(q!=null)r.push(new A.Q(B.nB,A.h(B.cp[A.ec(q)-1]+" "+A.av(q)+" "+B.b8[A.ao(q)-1],n,n,n,n,B.L,n,n),n))
r.push(B.ac)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.Hf("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.Hf("Pessoas",A.p(p),n,n))
q.push(new C.Hf("Chegada",n,v?new C.wq("Registada \xe0s "+C.d09(w),!0,n):D.ad5,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wq(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.cpW
p=v?new C.wq("Registada \xe0s "+C.d09(w),!0,n):D.ad5
B.e.n(r,A.a([new C.Hf("Bilhete",n,q,n),new C.Hf("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.Q(B.iX,A.h(t,n,n,n,n,B.jv,n,n),n))
i=A.a([B.bU,i,B.aw,new C.ak1(A.x(r,B.E,B.h,B.k),n)],x)
if(s||k)i.push(B.S)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cwG(o,e,f):n
if(r===m)r=B.yS
else r=A.h(k?"Registar chegada":"Registar entrada",n,n,n,n,B.lb,n,n)
t.push(A.a2(A.aF(new A.am(A.bF(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.af)
x.push(A.a2(A.aF(new A.am(A.hu(D.cd0,new C.cwH(o),A.h9(n,n,B.t,n,n,n,n,n,n,B.y,n,n,n,n,B.ad,B.bj,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.K(t,B.u,B.h,B.k,0,n))
return i}}
C.wq.prototype={
t(d){var x=null,w=this.d,v=w?B.dr:B.ez,u=A.a5(999)
return A.y(x,A.h(this.c,x,x,x,x,A.aH(x,x,w?B.dt:B.cD,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.r,x,x,new A.R(v,x,x,u,x,x,B.z),x,x,x,B.dN,x,x,x)}}
C.wf.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.l0:A.h(x.c,w,w,w,w,B.eM,w,w)
if(x.e)v=new A.am(A.hu(u,x.d,A.h9(w,w,B.t,w,w,w,w,w,w,B.y,w,w,w,w,B.ad,B.bj,w,w,w,w)),w)
else{v=v?new C.bNb():x.d
v=new A.am(A.bF(u,v,A.cc(B.a4,B.y.c3(0.35),B.t,B.t,w,w,B.ad,w,w,w)),w)}return A.aF(v,52,1/0)}}
C.Dl.prototype={
P(){return new C.acC(new A.aI(B.ap,$.aa()))}}
C.acC.prototype={
m(){this.UQ()
var x=this.e
x.a0$=$.aa()
x.X$=0
this.a7()},
UQ(){var x,w=this,v=w.y
if(v!=null){x=$.P().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.y3(v)}w.y=null
v=w.z
if(v!=null)v.aJ(0)
v=w.Q
if(v!=null)v.aJ(0)},
bdD(d){this.p(new C.bPg(this,d))},
Rr(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$Rr=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bP9(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cJw(s,t.length===0?null:t),$async$Rr)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bPa(u))
q=r.b
if(q==null){s=r.a
v=u.biY(s==null?"error":s)
x=1
break}u.p(new C.bPb(u,q))
u.bmt(q)
case 1:return A.l(v,w)}})
return A.m($async$Rr,w)},
bmt(d){var x=this
x.UQ()
x.y=C.dNx(d.a,x.gb9A())
x.z=A.ro(B.hF,new C.bPn(x,d))
x.Q=A.ro(B.uT,new C.bPo(x,d))},
a4S(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bPf(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aJ(0)
x=w.Q
if(x!=null)x.aJ(0)}},
biY(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.he(!0,new C.bPl(this),x,y.H)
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
return A.d(A.he(!0,new C.bP7(),t,y.x),$async$D6)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cIH(s.a),$async$D6)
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
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.kZ(B.lS,!1,x.gaZj(),"Voltar"),s=A.h(u?"Cobrar":"QR para pagar",w,w,w,w,B.hv,w,w)
return A.cYR(u,A.cN(w,B.bz,A.bG(!0,new A.Q(K.NH,A.x(A.a([new A.dd(B.bk,w,w,t,w),B.S,s,B.bU,A.a2(u?x.b6C():x.be5(v),1)],y.p),B.E,B.h,B.k),w),w,B.Z,!0),!0,w),new C.bPp(x),y.K)},
b6C(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bPc(o),j=$.cVH(),i=y.p
j=A.y(n,A.x(A.a([A.h(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.L,B.a3,n),B.ac,A.bl(n,n,n,A.h(E.cJR(m),n,n,n,n,D.c1S,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a5,n)],i),B.u,B.h,B.k),B.r,n,n,j,n,n,n,D.asD,n,n,n)
m=A.a5(999)
x=A.aV(B.bg,0.5)
m=A.a([j,B.ac,A.y(n,A.K(A.a([D.c9e,B.af,A.a2(A.cr(n,B.aa,!1,n,!0,B.x,n,A.cv(),o.e,n,n,n,n,n,2,D.aFZ,B.a1,!0,n,!0,n,!1,n,B.aC,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.al,n,n,n,n,n,n,n,n,n,n,n,B.mE,!0,B.ay,n,B.fV,n,n,n,n),1)],i),B.u,B.h,B.k,0,n),B.r,n,n,new A.R(B.t,n,x,m,n,n,B.z),n,44,n,B.cc,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bCy[w]
x=B.e.gJ(v)==="1"?16:10
u=A.a([],i)
for(t=A.dD(v,0,j),s=J.an(t.a),r=t.b,t=new A.bu(s,r,A.u(t).i("bu<1>"));t.q();){q=t.c
q=q>=0?new A.W(r+q,s.gD(s)):A.aj(A.bK())
p=A.a([],i)
if(q.a>0)p.push(B.af)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bS(n,x,n,n),A.K(u,B.u,B.h,B.k,0,n)],i))}m=A.a2(A.d3(m,n,B.Z,n,n,!1,!1),1)
j=o.f
return A.x(A.a([m,B.S,new C.wf("Mostrar o QR para pagar",l?o.gakI():n,!1,j,n)],i),B.E,B.h,B.k)},
be5(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.cd(new A.ab(Date.now(),0,!1)).a
x=h<0?0:B.j.aL(h,1e6)
w=""+B.j.aL(x,60)+":"+B.f.aP(B.j.k(B.j.aD(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.W("Pago \xe0s "+C.d09(h==null?new A.ab(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bRC
break
case"cancelled":h=D.bRu
break
default:h=D.bSL
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bPi()
q=j.c
q.toString
q=A.n8(q,!1).a_(0,$.bc(),y.D).b
p=q==null?i:q.x
q=$.cVH()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.h(B.f.B(p),i,i,i,i,B.jw,B.a3,i))
n.push(new A.Q(B.nB,A.h(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.L,B.a3,i),i))
n.push(B.S)
if(g)n.push(D.bY8)
else{m=A.a5(16)
l=A.aV(B.bg,0.5)
k=f?1:0.15
n.push(A.y(i,A.fB(A.br3(B.t,A.kF("/pagar/"+d.b),B.GX,B.GY,B.Z,"QR para pagar "+E.cJR(j.d),186),k),B.r,i,i,new A.R(B.t,i,l,m,i,i,B.z),i,i,i,B.cW,i,i,i))}n.push(B.S)
n.push(A.h(E.cJR(j.d),i,i,i,i,B.hv,i,i))
n.push(B.aN)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.h(m,i,i,i,i,B.L,B.a3,i))
if(f)B.e.n(n,A.a([B.ac,D.cpX],o))
q=A.y(i,A.x(n,B.u,B.h,B.k),B.r,i,i,q,i,i,i,B.cW,i,i,i)
n=A.bl(i,i,i,h.$2("Estado",new C.wq(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a5,i)
h=A.a([A.a2(A.d3(A.a([q,B.aE,n,h.$2("Expira em",A.h(f?w:"\u2014",i,i,i,i,B.bC,i,i))],o),i,B.Z,i,i,!1,!1),1),B.S],o)
if(f)h.push(new C.wf("Cancelar cobran\xe7a",j.gaZk(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wf("Nova cobran\xe7a",j.gb8u(),!1,!1,i),B.ac,new C.wf("Fechar",new C.bPh(j),!0,!1,i)],o))
else h.push(new C.wf("Mostrar outro QR",j.gakI(),!1,j.f,i))
return A.x(h,B.E,B.h,B.k)}}
C.Fq.prototype={
P(){return new C.agm()}}
C.agm.prototype={
ae(){this.ar()
this.IA()},
IA(){var x=0,w=A.n(y.H),v=this,u
var $async$IA=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.cmd(v))
x=2
return A.d(C.cOD(v.a.c),$async$IA)
case 2:u=e
if(v.c!=null)v.p(new C.cme(v,u))
return A.l(null,w)}})
return A.m($async$IA,w)},
aSw(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.ov("",d.c,"pay_request",d.d/100,x,x,new C.cmb(this),!1,new C.cmc(d),B.VW,x,w,C.dM2(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.UR(this.aSw(t),u)
x=s?"Pagar":C.dE7(t.a)
if(s)s=D.aJ1
else{s=t.a
w=y.p
v=A.a([A.bX(A.JF(s==="paid"?B.h8:B.qf,3,u,120),u,u),B.S,A.h(C.dE6(s),u,u,u,u,B.jt,B.a3,u),B.bq],w)
if(s==="error")B.e.n(v,A.a([new C.wf("Tentar outra vez",this.gaZl(),!1,!1,u),B.ac,new C.wf("Fechar",new C.cmf(d),!0,!1,u)],w))
else v.push(new C.wf("OK",new C.cmg(d),!1,!1,u))
s=v}return new C.aPV(x,s,u)}}
C.aPV.prototype={
t(d){var x=null,w=A.aS(d,x,y.w).w,v=A.a2(A.d5(B.bB,x,B.a1,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cyo(d),x,x,x,x,x,x,!1,B.b_),1),u=y.p,t=A.a([A.bX(A.y(x,x,B.r,x,x,new A.R(F.LQ,x,x,A.a5(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aE,A.K(A.a([A.a2(A.h(this.c,x,x,x,x,B.b6,x,x),1),A.kZ(B.hh,!1,new C.cyp(d),"Fechar")],u),B.u,B.h,B.k,0,x),B.a_],u)
B.e.n(t,this.d)
return A.hs(!1,B.aO,!0,x,A.x(A.a([v,A.y(x,A.x(t,B.E,B.h,B.J),B.r,x,x,F.KE,x,x,x,new A.a0(20,10,20,20+w.r.d),x,x,1/0)],u),B.u,B.k6,B.k),B.r,x,0,x,x,x,x,x,B.fl)}}
var z=a.updateTypes(["D<~>()","~()","G(M,m4<G7>)","~(c)","c(c)"])
C.cLH.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:137}
C.cwE.prototype={
$0(){var x=this.a
return x.f=x.a4a(0,this.b)},
$S:0}
C.cwF.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a4a(0,this.b),this.c)},
$S:0}
C.cwM.prototype={
$2(d,e){var x,w,v,u=null,t=e.b
if(t==null)return D.bYR
x=y.p
w=A.a([A.K(A.a([A.kZ(B.lS,!1,new C.cwL(d),"Voltar")],x),B.u,B.h,B.k,0,u)],x)
v=t.a==="ok"
if(v)B.e.n(w,A.a([B.S,D.chD,B.bU],x))
else w.push(B.a_)
x=this.a
if(!v)B.e.n(w,x.bdI(t))
else B.e.n(w,x.bcU(t))
return A.d3(w,u,B.NJ,u,u,!1,!1)},
$S:z+2}
C.cwL.prototype={
$0(){return A.ap(this.a,!1).jy()},
$S:0}
C.cwK.prototype={
$0(){var x=this.a
return x.p(new C.cwJ(x))},
$S:0}
C.cwJ.prototype={
$0(){var x=this.a
return x.d=x.KL()},
$S:0}
C.cwI.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cwG.prototype={
$0(){return this.a.Rq(this.b,this.c)},
$S:0}
C.cwH.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/cobrar",null,y.X)},
$S:0}
C.bNb.prototype={
$0(){},
$S:0}
C.bPg.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.j.aL(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dm(x,null)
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
if(x.w==="open"&&!this.b.c.h2(new A.ab(Date.now(),0,!1)))x.a4S("expired")
else x.p(new C.bPm())},
$S:61}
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
$S:494}
C.bPf.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.ab(Date.now(),0,!1)},
$S:0}
C.bPl.prototype={
$1(d){var x=null
return new A.f1(D.c9s,D.ccE,A.a([new A.am(A.cT(B.mG,x,x,new C.bPj(d),x,x),x),new A.am(A.bF(D.caz,new C.bPk(this.a,d),x),x)],y.p),x)},
$S:19}
C.bPj.prototype={
$0(){return A.ap(this.a,!1).bA()},
$S:0}
C.bPk.prototype={
$0(){A.ap(this.b,!1).bA()
var x=this.a.c
x.toString
A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
C.bP7.prototype={
$1(d){var x=null
return new A.f1(D.ccj,D.cbO,A.a([new A.am(A.cT(D.ccD,x,x,new C.bP5(d),x,x),x),new A.am(A.bF(D.cav,new C.bP6(d),x),x)],y.p),x)},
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
x.e.kP(0,B.kh)},
$S:0}
C.bPp.prototype={
$2(d,e){if(!d)this.a.akH()},
$S:266}
C.bPc.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a5(16),t=A.a5(16)
return A.a2(A.bl(x,!0,x,A.hs(!1,B.aO,!0,x,A.f9(!1,t,!0,A.aF(A.bX(w?D.aEN:A.h(d,x,x,x,x,B.p8,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bPd(this.a,d),x,x,x,x,x,x,x),B.r,B.t,0,x,x,new A.eX(u,D.Ko),x,x,B.cY),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a5,x),1)},
$S:278}
C.bPd.prototype={
$0(){return this.a.bdD(this.b)},
$S:0}
C.bPi.prototype={
$2(d,e){var x=null
return A.y(x,A.K(A.a([A.a2(A.h(d,x,x,x,x,B.c_,x,x),1),e],y.p),B.u,B.h,B.k,0,x),B.r,x,x,D.KB,x,x,x,B.cr,x,x,x)},
$S:1375}
C.bPh.prototype={
$0(){var x=this.a.c
x.toString
return A.ap(x,!1).jy()},
$S:0}
C.cmd.prototype={
$0(){return this.a.d=null},
$S:0}
C.cme.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cmb.prototype={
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
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.ajR)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b0Q(A.p(t)))
v=A.cOE(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:150}
C.cmc.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.oN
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
$S:1376}
C.cmf.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cmg.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cyo.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
C.cyp.prototype={
$0(){return A.i2(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dM2","dE5",4)
var u
w(u=C.acC.prototype,"gakI","Rr",0)
v(u,"gb9A","a4S",3)
w(u,"gaZk","D6",0)
w(u,"gb8u","aos",1)
w(u,"gaZj","akH",1)
w(C.agm.prototype,"gaZl","IA",0)})();(function inheritance(){var x=a.inheritMany
x(A.N,[C.awi,C.a6E,C.az6,C.G7])
x(A.by,[C.cLH,C.bPn,C.bPo,C.bPl,C.bP7,C.bPc,C.cmb])
x(A.G,[C.ak1,C.Hf,C.wq,C.wf,C.aPV])
x(A.H,[C.G8,C.Dl,C.Fq])
x(A.a_,[C.aPc,C.acC,C.agm])
x(A.bR,[C.cwE,C.cwF,C.cwL,C.cwK,C.cwJ,C.cwI,C.cwG,C.cwH,C.bNb,C.bPg,C.bP9,C.bPa,C.bPb,C.bPm,C.bPf,C.bPj,C.bPk,C.bP5,C.bP6,C.bP8,C.bPe,C.bPd,C.bPh,C.cmd,C.cme,C.cmc,C.cmf,C.cmg,C.cyo,C.cyp])
x(A.cJ,[C.cwM,C.bPp,C.bPi])})()
A.bE(b.typeUniverse,JSON.parse('{"ak1":{"G":[],"e":[],"f":[]},"Hf":{"G":[],"e":[],"f":[]},"G8":{"H":[],"e":[],"f":[]},"aPc":{"a_":["G8"]},"wq":{"G":[],"e":[],"f":[]},"wf":{"G":[],"e":[],"f":[]},"Dl":{"H":[],"e":[],"f":[]},"acC":{"a_":["Dl"]},"Fq":{"H":[],"e":[],"f":[]},"agm":{"a_":["Fq"]},"aPV":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cH"),E:x("r<az6>"),s:x("r<c>"),p:x("r<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dU"),K:x("N"),y:x("a6E"),m:x("ow"),k:x("+(c,bn)"),R:x("+at,result(ab?,c)"),u:x("+error,request(c?,awi?)"),A:x("G7"),N:x("c"),v:x("aR<G7>"),q:x("dk"),x:x("B"),z:x("@"),g:x("t<@>?"),X:x("N?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Ko=new A.ba(B.bg,0.5,B.ag,-1)
D.afm=new A.dw(D.Ko,B.ae,B.ae,B.ae)
D.KB=new A.R(null,null,D.afm,null,null,null,B.z)
D.ajR=new A.Dr("invalid_state")
D.asD=new A.a0(14,18,14,18)
D.aCI=new A.b3(57483,"HeroiconsSolid",null,!1)
D.aEN=new A.b2(D.aCI,22,B.y,null,null,null)
D.aFZ=new A.dI(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aR,null,null,B.aR,B.aR,!0,null,null,null,null)
D.bYv=new A.kV(40,40,20,B.t,0,null)
D.bYo=new A.kV(null,32,12,B.t,1,null)
D.aAj=new A.bI(1,B.as,D.bYo,null)
D.bx6=x([D.bYv,B.ah,D.aAj],y.p)
D.bUE=new A.mp(B.bI,B.h,B.k,B.u,null,B.c9,null,0,D.bx6,null)
D.bYp=new A.kV(null,120,22,B.t,1,null)
D.bYu=new A.kV(null,56,22,B.t,2,null)
D.bYx=new A.kV(null,52,26,B.t,2,null)
D.aJ1=x([D.bUE,B.bU,D.bYp,B.S,D.bYu,B.a_,D.bYx],y.p)
D.bxV=x(["1","2","3"],y.s)
D.bwD=x(["4","5","6"],y.s)
D.buq=x(["7","8","9"],y.s)
D.b7h=x(["00","0","del"],y.s)
D.bCy=x([D.bxV,D.bwD,D.buq,D.b7h],A.C("r<t<c>>"))
D.a2b=new C.a6E("error",null,"",0,null)
D.bRu=new A.W("Cancelado",!1)
D.bRC=new A.W("Expirou",!1)
D.bSL=new A.W("\xc0 espera\u2026",!1)
D.bTb=new A.bY(I.kJ,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bTB=new A.bY(B.fi,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bTQ=new A.bY(B.lY,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bTT=new A.bY(B.Ed,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bzB=x([],y.E)
D.He=new C.G7("error",null,null,null,D.bzB,"entry",null)
D.auY=new A.ol(B.h8,150,3,null,null)
D.aju=new A.eU(B.H,null,null,D.auY,null)
D.bY8=new A.bS(null,214,D.aju,null)
D.bYR=new A.vW(!1,3,!1,null)
D.c1S=new A.O(!0,B.y,null,null,null,null,44,B.F,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c60=new A.O(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c91=new A.E("Leste o QR agora",null,B.L,null,null,null,null,null,null,null)
D.c9e=new A.E("O qu\xea",null,B.L,null,null,null,null,null,null,null)
D.c9s=new A.E("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.c9y=new A.E("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.kj,null,null,null,null,null,null,null)
D.cav=new A.E("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.caz=new A.E("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.cbj=new A.E("Ver perfil",null,B.t4,null,null,null,null,null,null,null)
D.cbO=new A.E("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.ccj=new A.E("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.ccD=new A.E("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.ccE=new A.E("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cd0=new A.E("Cobrar",null,B.lb,null,null,null,null,null,null,null)
D.chD=new A.E("Quem \xe9",null,B.hv,null,null,null,null,null,null,null)
D.cpV=new C.wq("Verificado",!0,null)
D.ad5=new C.wq("Por registar",!1,null)
D.cpW=new C.wq("Sem bilhete pago",!1,null)
D.cpX=new C.wq("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dX1","cVH",()=>{var w=A.a5(16)
return A.dq5(A.aV(B.bg,0.5),w,null,B.t,null,null,B.z)})})()};
(a=>{a["bQcvQcLS/zfzWPD9yTFPexkPIOc="]=a.current})($__dart_deferred_initializers__);