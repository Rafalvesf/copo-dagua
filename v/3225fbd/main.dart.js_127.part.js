((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cLb(d,e){return C.dNp(d,e)},
dNp(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cLb=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aG("create_pay_request",A.R(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cLb)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.cO(A.p(J.i(s,"expires_at")))
p=p==null?null:p.cX()
if(p==null)p=new A.aa(Date.now(),0,!1).dP(6e8)
v=new A.Zh(null,new C.awv(r,q,p))
x=1
break}r=r.b(s)?A.p(J.i(s,"result")):"error"
v=new A.Zh(r,null)
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=new A.Zh("error",null)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cLb,w)},
cKn(d){return C.dMJ(d)},
dMJ(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cKn=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.Q().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aG("cancel_pay_request",A.R(["p_id",d],y.N,s),s),$async$cKn)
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
return A.m($async$cKn,w)},
dPm(d,e){var x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.Mu(0,"pay-request-"+d,B.yD).Oo(new C.cNn(e),B.H0,new G.FJ(H.yo,"id",d),"public","pay_requests").Qd(0)},
cQm(d){return C.dQA(d)},
dQA(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cQm=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aG("pay_request_info",A.R(["p_code",d],y.N,q),q),$async$cQm)
case 7:s=f
if(!y.f.b(s)){v=D.a2s
x=1
break}r=A.p(J.i(s,"result"))
q=A.x(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.p(p==null?"":p)
o=A.ay(J.i(s,"amount_cents"))
o=o==null?null:B.l.G(o)
if(o==null)o=0
n=A.x(J.i(s,"description"))
v=new C.a6E(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a2s
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cQm,w)},
alT(d){return C.dNO(d)},
dNO(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$alT=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
x=7
return A.d(o.f8("event-pay",d),$async$alT)
case 7:s=f
r=s.a
o=y.N
n=y.z
o=y.f.b(r)?J.h2(r,o,n):A.R(["error","unknown_error"],o,n)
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
o=y.f.b(p)?J.h2(p,o,n):A.R(["error","unknown_error"],o,n)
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
return A.m($async$alT,w)},
awv:function awv(d,e,f){this.a=d
this.b=e
this.c=f},
cNn:function cNn(d){this.a=d},
a6E:function a6E(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cV0(d){return C.dRg(d)},
dRg(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cV0=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aG("scan_qr",A.R(["p_token",b0],y.N,o),o),$async$cV0)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.Hk
x=1
break}o=A.p(J.i(s,"result"))
n=A.x(J.i(s,"scan_id"))
m=A.x(J.i(s,"name"))
l=A.x(J.i(s,"avatar_url"))
r=A.a([],y.E)
k=y.g
j=k.a(J.i(s,"items"))
j=J.al(j==null?B.ai:j)
while(j.q()){q=j.gD(j)
if(p.b(q)){i=q
h=J.a6(i)
g=h.h(i,"ticket")
f=A.p(h.h(i,"kind"))
e=A.p(h.h(i,"wedding_id"))
d=A.x(h.h(i,"booking_id"))
a0=h.h(i,"event")
a0=A.p(a0==null?"Evento":a0)
a1=h.h(i,"date")
a1=A.cO(A.p(a1==null?"":a1))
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
a7=A.cO(A.p(a7==null?"":a7))
a7=a7==null?null:a7.cX()
J.o(h.h(i,"can_charge"),!0)
J.bg(r,new C.azm(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.x(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dJ(p)
p=p===!0?"entry":"profile"}k=A.x(J.i(s,"profile_id"))
v=new C.Gc(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cR){v=D.Hk
x=1
break}else{v=D.Hk
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cV0,w)},
aWJ(d,e){return C.dRf(d,e)},
dRf(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aWJ=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.Q().b
p===$&&A.b()
x=10
return A.d(p.aG("scan_booking_arrival",A.R(["p_scan",d,"p_booking",e.c],r,q),q),$async$aWJ)
case 10:o=g
x=8
break
case 9:p=$.Q().b
p===$&&A.b()
x=11
return A.d(p.aG("scan_check_in",A.R(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aWJ)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.Zf(null,"error")
x=1
break}r=A.p(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cO(A.p(q==null?"":q))
q=q==null?null:q.cX()
v=new A.Zf(q,r)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=new A.Zf(null,"error")
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aWJ,w)},
azm:function azm(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Gc:function Gc(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d1U(d){return B.f.aP(B.j.k(A.hp(d)),2,"0")+":"+B.f.aP(B.j.k(A.hb(d)),2,"0")},
dbP(d){return new C.Gd(d,null)},
ds6(){return new C.Dp(null)},
dyL(d){return new C.Fv(d,null)},
dFT(d){var x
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
default:x=A.aWs(d)
break}return x},
dFV(d){var x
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
dFU(d){var x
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
ak5:function ak5(d,e){this.c=d
this.a=e},
Hj:function Hj(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Gd:function Gd(d,e){this.c=d
this.a=e},
aPn:function aPn(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cxU:function cxU(d,e){this.a=d
this.b=e},
cxV:function cxV(d,e,f){this.a=d
this.b=e
this.c=f},
cy1:function cy1(d){this.a=d},
cy0:function cy0(d){this.a=d},
cy_:function cy_(d){this.a=d},
cxZ:function cxZ(d){this.a=d},
cxY:function cxY(d,e){this.a=d
this.b=e},
cxW:function cxW(d,e,f){this.a=d
this.b=e
this.c=f},
cxX:function cxX(d){this.a=d},
wt:function wt(d,e,f){this.c=d
this.d=e
this.a=f},
wi:function wi(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bNz:function bNz(){},
Dp:function Dp(d){this.a=d},
acG:function acG(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bPE:function bPE(d,e){this.a=d
this.b=e},
bPx:function bPx(d){this.a=d},
bPy:function bPy(d){this.a=d},
bPz:function bPz(d,e){this.a=d
this.b=e},
bPL:function bPL(d,e){this.a=d
this.b=e},
bPK:function bPK(){},
bPM:function bPM(d,e){this.a=d
this.b=e},
bPD:function bPD(d,e){this.a=d
this.b=e},
bPJ:function bPJ(d){this.a=d},
bPH:function bPH(d){this.a=d},
bPI:function bPI(d,e){this.a=d
this.b=e},
bPv:function bPv(){},
bPt:function bPt(d){this.a=d},
bPu:function bPu(d){this.a=d},
bPw:function bPw(d){this.a=d},
bPC:function bPC(d){this.a=d},
bPN:function bPN(d){this.a=d},
bPA:function bPA(d){this.a=d},
bPB:function bPB(d,e){this.a=d
this.b=e},
bPG:function bPG(){},
bPF:function bPF(d){this.a=d},
Fv:function Fv(d,e){this.c=d
this.a=e},
ago:function ago(){this.c=this.a=this.d=null},
cnq:function cnq(d){this.a=d},
cnr:function cnr(d,e){this.a=d
this.b=e},
cno:function cno(d){this.a=d},
cnp:function cnp(d){this.a=d},
cns:function cns(d){this.a=d},
cnt:function cnt(d){this.a=d},
aQ4:function aQ4(d,e,f){this.c=d
this.d=e
this.a=f},
czE:function czE(d){this.a=d},
czF:function czF(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[85]
G=c[122]
H=c[232]
C=a.updateHolder(c[14],C)
D=c[279]
I=c[223]
K=c[280]
L=c[56]
F=c[281]
C.awv.prototype={}
C.a6E.prototype={}
C.azm.prototype={}
C.Gc.prototype={
gaq(d){return this.c}}
C.ak5.prototype={
t(d){var x=null
return A.y(x,this.c,B.r,x,x,$.cXu(),x,x,x,B.d6,x,x,x)}}
C.Hj.prototype={
t(d){var x=null,w=A.a([A.X(A.h(this.c,x,x,x,x,B.bX,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.h(v,x,x,x,x,B.bI,x,x))
v=this.e
if(v!=null)w.push(v)
return A.y(x,A.I(w,B.u,B.h,B.k,0,x),B.r,x,x,D.KN,x,x,x,B.eF,x,x,x)}}
C.Gd.prototype={
R(){return new C.aPn(A.F(y.N,y.R))}}
C.aPn.prototype={
Lg(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$Lg=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cV0(u.a.c),$async$Lg)
case 3:r=e
if(r.a==="ok"&&r.f==="profile"&&r.r!=null&&u.c!=null){t=u.c
t.toString
s=r.r
A.ad(t).GI("/u/"+A.p(s),null,y.X)
v=new A.aV($.aY,y.v)
x=1
break}v=r
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Lg,w)},
a4J(d,e){var x=e.c
return x==null?"e"+e.b:x},
RU(d,e){return this.aW3(d,e)},
aW3(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$RU=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cxU(u,e))
t=d.b
t.toString
x=3
return A.d(C.aWJ(t,e),$async$RU)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cxV(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$RU,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.Lg()
return A.cQ(null,B.bv,A.bG(!0,A.b96(new C.cy1(x),w,y.A),null,B.Z,!0),!0,null)},
beY(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bTY
break
case"own_code":x=D.bUc
break
case"not_found":x=D.bTy
break
default:x=D.bUf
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
q=A.a([B.lb,A.aX(r,o?B.Y:B.h7,p,p,96),B.a_,A.h(v,p,p,p,p,B.h0,B.a5,p),B.M,A.h(u,p,p,p,p,D.c6G,B.a5,p)],x)
if(o)B.e.n(q,A.a([B.dr,new A.an(A.bD(B.tl,new C.cy_(this),p),p)],x))
return q},
b_p(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.I(A.a([new A.cd(r,44,d.d,!1,!0,s),B.ag,A.X(A.w(A.a([A.h(r,s,s,s,s,B.jw,s,s),D.c9M],x),B.G,B.h,B.k),1),B.ac,D.cqM],x),B.u,B.h,B.k,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.V,new A.dv(B.bl,s,s,A.aC(new A.an(A.hm(D.cc6,new C.cxY(this,d),A.ha(s,s,B.t,s,s,s,s,s,s,B.y,s,s,B.cd,s,B.af,B.ba,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ak5(A.w(w,B.E,B.h,B.k),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.bQ,D.caj],x))
else for(t=0;t<v.length;v.length===u||(0,A.G)(v),++t)B.e.n(w,this.b7B(0,d,v[t]))
return w},
b7B(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a4J(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
if(q!=null)r.push(new A.O(B.nJ,A.h(B.ck[A.e3(q)-1]+" "+A.av(q)+" "+B.b9[A.ap(q)-1],n,n,n,n,B.L,n,n),n))
r.push(B.ad)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.Hj("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.Hj("Pessoas",A.p(p),n,n))
q.push(new C.Hj("Chegada",n,v?new C.wt("Registada \xe0s "+C.d1U(w),!0,n):D.adp,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wt(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.cqN
p=v?new C.wt("Registada \xe0s "+C.d1U(w),!0,n):D.adp
B.e.n(r,A.a([new C.Hj("Bilhete",n,q,n),new C.Hj("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.O(B.j_,A.h(t,n,n,n,n,B.ki,n,n),n))
i=A.a([B.bQ,i,B.av,new C.ak5(A.w(r,B.E,B.h,B.k),n)],x)
if(s||k)i.push(B.V)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cxW(o,e,f):n
if(r===m)r=B.z4
else r=A.h(k?"Registar chegada":"Registar entrada",n,n,n,n,B.lm,n,n)
t.push(A.X(A.aC(new A.an(A.bD(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.ae)
x.push(A.X(A.aC(new A.an(A.hm(D.cdM,new C.cxX(o),A.ha(n,n,B.t,n,n,n,n,n,n,B.y,n,n,n,n,B.af,B.ba,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.I(t,B.u,B.h,B.k,0,n))
return i}}
C.wt.prototype={
t(d){var x=null,w=this.d,v=w?B.dA:B.eC,u=A.a5(999)
return A.y(x,A.h(this.c,x,x,x,x,A.aL(x,x,w?B.dN:B.cb,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.r,x,x,new A.S(v,x,x,u,x,x,B.z),x,x,x,B.dP,x,x,x)}}
C.wi.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.la:A.h(x.c,w,w,w,w,B.eO,w,w)
if(x.e)v=new A.an(A.hm(u,x.d,A.ha(w,w,B.t,w,w,w,w,w,w,B.y,w,w,w,w,B.af,B.ba,w,w,w,w)),w)
else{v=v?new C.bNz():x.d
v=new A.an(A.bD(u,v,A.c8(B.a0,B.y.ce(0.35),B.t,B.t,w,w,B.af,w,w,w)),w)}return A.aC(v,52,1/0)}}
C.Dp.prototype={
R(){return new C.acG(new A.aK(B.as,$.ab()))}}
C.acG.prototype={
m(){this.Vn()
var x=this.e
x.a_$=$.ab()
x.X$=0
this.a9()},
Vn(){var x,w=this,v=w.y
if(v!=null){x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
x.yc(v)}w.y=null
v=w.z
if(v!=null)v.aL(0)
v=w.Q
if(v!=null)v.aL(0)},
beT(d){this.p(new C.bPE(this,d))},
RV(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$RV=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bPx(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cLb(s,t.length===0?null:t),$async$RV)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bPy(u))
q=r.b
if(q==null){s=r.a
v=u.bke(s==null?"error":s)
x=1
break}u.p(new C.bPz(u,q))
u.bnY(q)
case 1:return A.l(v,w)}})
return A.m($async$RV,w)},
bnY(d){var x=this
x.Vn()
x.y=C.dPm(d.a,x.gbaP())
x.z=A.rv(B.hI,new C.bPL(x,d))
x.Q=A.rv(B.uY,new C.bPM(x,d))},
a5s(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bPD(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aL(0)
x=w.Q
if(x!=null)x.aL(0)}},
bke(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.h1(!0,new C.bPJ(this),x,y.H)
return}switch(d){case"not_partner":x="S\xf3 os parceiros podem cobrar com QR."
break
case"invalid_amount":x="O valor n\xe3o \xe9 v\xe1lido."
break
default:x="N\xe3o foi poss\xedvel criar a cobran\xe7a. Verifica a liga\xe7\xe3o e tenta outra vez."
break}this.c.O(y.q).f.a3(A.c0(w,w,w,w,w,B.x,w,A.h(x,w,w,w,w,w,w,w),w,B.T,w,w,w,w,w,w,w,w,w,w))},
Dr(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Dr=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.r
if(s==null){x=1
break}x=u.w==="open"?3:4
break
case 3:t=u.c
t.toString
x=5
return A.d(A.h1(!0,new C.bPv(),t,y.x),$async$Dr)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cKn(s.a),$async$Dr)
case 6:if(u.c==null){x=1
break}case 4:u.Vn()
u.p(new C.bPw(u))
case 1:return A.l(v,w)}})
return A.m($async$Dr,w)},
ap8(){this.Vn()
this.p(new C.bPC(this))},
aln(){var x,w=this
if(w.r!=null)if(w.w==="open")w.Dr()
else w.ap8()
else{x=w.c
x.toString
A.ao(x,!1).ji()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.kA(B.m6,!1,x.gb_m(),"Voltar"),s=A.h(u?"Cobrar":"QR para pagar",w,w,w,w,B.h0,w,w)
return A.d_D(u,A.cQ(w,B.bv,A.bG(!0,new A.O(K.O0,A.w(A.a([new A.dv(B.bl,w,w,t,w),B.V,s,B.bQ,A.X(u?x.b7L():x.bfl(v),1)],y.p),B.E,B.h,B.k),w),w,B.Z,!0),!0,w),new C.bPN(x),y.K)},
b7L(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bPA(o),j=$.cXu(),i=y.p
j=A.y(n,A.w(A.a([A.h(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.L,B.a5,n),B.ad,A.br(n,n,n,A.h(E.cLy(m),n,n,n,n,D.c2w,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.a6,n)],i),B.u,B.h,B.k),B.r,n,n,j,n,n,n,D.asD,n,n,n)
m=A.a5(999)
x=A.b_(B.be,0.5)
m=A.a([j,B.ad,A.y(n,A.I(A.a([D.ca_,B.ae,A.X(A.cx(n,B.ab,!1,n,!0,B.x,n,A.cB(),o.e,n,n,n,n,n,2,D.aFZ,B.a2,!0,n,!0,n,!1,n,B.aE,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ap,n,n,n,n,n,n,n,n,n,n,n,B.lk,!0,B.az,n,B.hw,n,n,n,n),1)],i),B.u,B.h,B.k,0,n),B.r,n,n,new A.S(B.t,n,x,m,n,n,B.z),n,44,n,B.cd,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bCt[w]
x=B.e.gJ(v)==="1"?16:10
u=A.a([],i)
for(t=A.d5(v,0,j),s=J.al(t.a),r=t.b,t=new A.bh(s,r,A.u(t).i("bh<1>"));t.q();){q=t.c
q=q>=0?new A.U(r+q,s.gD(s)):A.ah(A.bI())
p=A.a([],i)
if(q.a>0)p.push(B.ae)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bK(n,x,n,n),A.I(u,B.u,B.h,B.k,0,n)],i))}m=A.X(A.d8(m,n,B.Z,n,!1,!1),1)
j=o.f
return A.w(A.a([m,B.V,new C.wi("Mostrar o QR para pagar",l?o.galo():n,!1,j,n)],i),B.E,B.h,B.k)},
bfl(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.c9(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.j.aM(h,1e6)
w=""+B.j.aM(x,60)+":"+B.f.aP(B.j.k(B.j.aD(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.U("Pago \xe0s "+C.d1U(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bRH
break
case"cancelled":h=D.bRy
break
default:h=D.bT3
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bPG()
q=j.c
q.toString
q=A.mp(q,!1).Z(0,$.be(),y.D).b
p=q==null?i:q.x
q=$.cXu()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.h(B.f.B(p),i,i,i,i,B.jw,B.a5,i))
n.push(new A.O(B.nJ,A.h(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.L,B.a5,i),i))
n.push(B.V)
if(g)n.push(D.bYG)
else{m=A.a5(16)
l=A.b_(B.be,0.5)
k=f?1:0.15
n.push(A.y(i,A.ft(A.axz(B.t,A.jX("/pagar/"+d.b),B.yt,B.yu,B.Z,"QR para pagar "+E.cLy(j.d),186),k),B.r,i,i,new A.S(B.t,i,l,m,i,i,B.z),i,i,i,B.d6,i,i,i))}n.push(B.V)
n.push(A.h(E.cLy(j.d),i,i,i,i,B.h0,i,i))
n.push(B.aP)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.h(m,i,i,i,i,B.L,B.a5,i))
if(f)B.e.n(n,A.a([B.ad,D.cqO],o))
q=A.y(i,A.w(n,B.u,B.h,B.k),B.r,i,i,q,i,i,i,B.d6,i,i,i)
n=A.br(i,i,i,h.$2("Estado",new C.wt(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.a6,i)
h=A.a([A.X(A.d8(A.a([q,B.aD,n,h.$2("Expira em",A.h(f?w:"\u2014",i,i,i,i,B.bI,i,i))],o),i,B.Z,i,!1,!1),1),B.V],o)
if(f)h.push(new C.wi("Cancelar cobran\xe7a",j.gb_n(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wi("Nova cobran\xe7a",j.gb9I(),!1,!1,i),B.ad,new C.wi("Fechar",new C.bPF(j),!0,!1,i)],o))
else h.push(new C.wi("Mostrar outro QR",j.galo(),!1,j.f,i))
return A.w(h,B.E,B.h,B.k)}}
C.Fv.prototype={
R(){return new C.ago()}}
C.ago.prototype={
ag(){this.av()
this.J0()},
J0(){var x=0,w=A.n(y.H),v=this,u
var $async$J0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.cnq(v))
x=2
return A.d(C.cQm(v.a.c),$async$J0)
case 2:u=e
if(v.c!=null)v.p(new C.cnr(v,u))
return A.l(null,w)}})
return A.m($async$J0,w)},
aTB(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.ox("",d.c,"pay_request",d.d/100,x,x,new C.cno(this),!1,new C.cnp(d),B.Wa,x,w,C.dNR(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.UV(this.aTB(t),u)
x=s?"Pagar":C.dFV(t.a)
if(s)s=D.aJ4
else{s=t.a
w=y.p
v=A.a([A.bW(A.DQ(s==="paid"?B.hc:B.qu,3,u,120),u,u),B.V,A.h(C.dFU(s),u,u,u,u,B.jt,B.a5,u),B.bn],w)
if(s==="error")B.e.n(v,A.a([new C.wi("Tentar outra vez",this.gb_o(),!1,!1,u),B.ad,new C.wi("Fechar",new C.cns(d),!0,!1,u)],w))
else v.push(new C.wi("OK",new C.cnt(d),!1,!1,u))
s=v}return new C.aQ4(x,s,u)}}
C.aQ4.prototype={
t(d){var x=null,w=A.aP(d,x,y.w).w,v=A.X(A.d4(B.bE,x,B.a2,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.czE(d),x,x,x,x,x,x,!1,B.b1),1),u=y.p,t=A.a([A.bW(A.y(x,x,B.r,x,x,new A.S(F.M4,x,x,A.a5(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aD,A.I(A.a([A.X(A.h(this.c,x,x,x,x,B.b2,x,x),1),A.kA(B.hk,!1,new C.czF(d),"Fechar")],u),B.u,B.h,B.k,0,x),B.a_],u)
B.e.n(t,this.d)
return A.hY(!1,B.aT,!0,x,A.w(A.a([v,A.y(x,A.w(t,B.E,B.h,B.I),B.r,x,x,F.KR,x,x,x,new A.a0(20,10,20,20+w.r.d),x,x,1/0)],u),B.u,B.k4,B.k),B.r,x,0,x,x,x,x,x,B.fW)}}
var z=a.updateTypes(["D<~>()","~()","H(M,m5<Gc>)","~(c)","c(c)"])
C.cNn.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:158}
C.cxU.prototype={
$0(){var x=this.a
return x.f=x.a4J(0,this.b)},
$S:0}
C.cxV.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a4J(0,this.b),this.c)},
$S:0}
C.cy1.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.bZo
x=y.p
w=A.a([A.I(A.a([A.kA(B.m6,!1,new C.cy0(d),"Voltar")],x),B.u,B.h,B.k,0,null)],x)
v=u.a==="ok"
if(v)B.e.n(w,A.a([B.V,D.cir,B.bQ],x))
else w.push(B.a_)
x=this.a
if(!v)B.e.n(w,x.beY(u))
else B.e.n(w,x.b_p(u))
return A.d8(w,null,B.O2,null,!1,!1)},
$S:z+2}
C.cy0.prototype={
$0(){return A.ao(this.a,!1).ji()},
$S:0}
C.cy_.prototype={
$0(){var x=this.a
return x.p(new C.cxZ(x))},
$S:0}
C.cxZ.prototype={
$0(){var x=this.a
return x.d=x.Lg()},
$S:0}
C.cxY.prototype={
$0(){var x=this.a.c
x.toString
return A.ad(x).ae("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cxW.prototype={
$0(){return this.a.RU(this.b,this.c)},
$S:0}
C.cxX.prototype={
$0(){var x=this.a.c
x.toString
return A.ad(x).ae("/cobrar",null,y.X)},
$S:0}
C.bNz.prototype={
$0(){},
$S:0}
C.bPE.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.j.aM(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dh(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bPx.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bPy.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bPz.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bPL.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.h8(new A.aa(Date.now(),0,!1)))x.a5s("expired")
else x.p(new C.bPK())},
$S:60}
C.bPK.prototype={
$0(){},
$S:0}
C.bPM.prototype={
$1(d){return this.aFm(d)},
aFm(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.alT(A.R(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.i(t,"state"),"paid"))s.a5s("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:503}
C.bPD.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bPJ.prototype={
$1(d){var x=null
return new A.eY(D.cad,D.cdp,A.a([new A.an(A.cT(B.mV,x,x,new C.bPH(d),x,x),x),new A.an(A.bD(D.cbm,new C.bPI(this.a,d),x),x)],y.p),x)},
$S:19}
C.bPH.prototype={
$0(){return A.ao(this.a,!1).br()},
$S:0}
C.bPI.prototype={
$0(){A.ao(this.b,!1).br()
var x=this.a.c
x.toString
A.ad(x).ae("/partner-payments/setup",null,y.X)},
$S:0}
C.bPv.prototype={
$1(d){var x=null
return new A.eY(D.cd5,D.ccA,A.a([new A.an(A.cT(D.cdo,x,x,new C.bPt(d),x,x),x),new A.an(A.bD(D.cbi,new C.bPu(d),x),x)],y.p),x)},
$S:19}
C.bPt.prototype={
$0(){return A.ao(this.a,!1).ap(!1)},
$S:0}
C.bPu.prototype={
$0(){return A.ao(this.a,!1).ap(!0)},
$S:0}
C.bPw.prototype={
$0(){return this.a.r=null},
$S:0}
C.bPC.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kP(0,B.kf)},
$S:0}
C.bPN.prototype={
$2(d,e){if(!d)this.a.aln()},
$S:268}
C.bPA.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a5(16),t=A.a5(16)
return A.X(A.br(x,!0,x,A.hY(!1,B.aT,!0,x,A.fA(!1,t,!0,A.aC(A.bW(w?D.aEL:A.h(d,x,x,x,x,B.pm,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bPB(this.a,d),x,x,x,x,x,x,x),B.r,B.t,0,x,x,new A.fL(u,D.KA),x,x,B.da),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a6,x),1)},
$S:136}
C.bPB.prototype={
$0(){return this.a.beT(this.b)},
$S:0}
C.bPG.prototype={
$2(d,e){var x=null
return A.y(x,A.I(A.a([A.X(A.h(d,x,x,x,x,B.bX,x,x),1),e],y.p),B.u,B.h,B.k,0,x),B.r,x,x,D.KN,x,x,x,B.cn,x,x,x)},
$S:1396}
C.bPF.prototype={
$0(){var x=this.a.c
x.toString
return A.ao(x,!1).ji()},
$S:0}
C.cnq.prototype={
$0(){return this.a.d=null},
$S:0}
C.cnr.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cno.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aFD(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aFD(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.alT(A.R(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a6(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.ajP)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b14(A.p(t)))
v=A.cQn(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:145}
C.cnp.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.oX
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.alT(A.R(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.U(r.o(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1397}
C.cns.prototype={
$0(){return A.i3(this.a,!0)},
$S:0}
C.cnt.prototype={
$0(){return A.i3(this.a,!0)},
$S:0}
C.czE.prototype={
$0(){return A.i3(this.a,!0)},
$S:0}
C.czF.prototype={
$0(){return A.i3(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dNR","dFT",4)
var u
w(u=C.acG.prototype,"galo","RV",0)
v(u,"gbaP","a5s",3)
w(u,"gb_n","Dr",0)
w(u,"gb9I","ap8",1)
w(u,"gb_m","aln",1)
w(C.ago.prototype,"gb_o","J0",0)})();(function inheritance(){var x=a.inheritMany
x(A.N,[C.awv,C.a6E,C.azm,C.Gc])
x(A.by,[C.cNn,C.bPL,C.bPM,C.bPJ,C.bPv,C.bPA,C.cno])
x(A.H,[C.ak5,C.Hj,C.wt,C.wi,C.aQ4])
x(A.J,[C.Gd,C.Dp,C.Fv])
x(A.a2,[C.aPn,C.acG,C.ago])
x(A.bS,[C.cxU,C.cxV,C.cy0,C.cy_,C.cxZ,C.cxY,C.cxW,C.cxX,C.bNz,C.bPE,C.bPx,C.bPy,C.bPz,C.bPK,C.bPD,C.bPH,C.bPI,C.bPt,C.bPu,C.bPw,C.bPC,C.bPB,C.bPF,C.cnq,C.cnr,C.cnp,C.cns,C.cnt,C.czE,C.czF])
x(A.cD,[C.cy1,C.bPN,C.bPG])})()
A.bF(b.typeUniverse,JSON.parse('{"ak5":{"H":[],"e":[],"f":[]},"Hj":{"H":[],"e":[],"f":[]},"Gd":{"J":[],"e":[],"f":[]},"aPn":{"a2":["Gd"]},"wt":{"H":[],"e":[],"f":[]},"wi":{"H":[],"e":[],"f":[]},"Dp":{"J":[],"e":[],"f":[]},"acG":{"a2":["Dp"]},"Fv":{"J":[],"e":[],"f":[]},"ago":{"a2":["Fv"]},"aQ4":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cL"),E:x("r<azm>"),s:x("r<c>"),p:x("r<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dL"),K:x("N"),y:x("a6E"),m:x("oy"),k:x("+(c,bp)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,awv?)"),A:x("Gc"),N:x("c"),v:x("aV<Gc>"),q:x("dg"),x:x("B"),z:x("@"),g:x("t<@>?"),X:x("N?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.KA=new A.bb(B.be,0.5,B.ah,-1)
D.afR=new A.dE(D.KA,B.a9,B.a9,B.a9)
D.KN=new A.S(null,null,D.afR,null,null,null,B.z)
D.ajP=new A.Dv("invalid_state")
D.asD=new A.a0(14,18,14,18)
D.aCF=new A.b3(57483,"HeroiconsSolid",null,!1)
D.aEL=new A.b1(D.aCF,22,B.y,null,null,null)
D.aFZ=new A.dK(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aM,null,null,B.aM,B.aM,!0,null,null,null,null)
D.bZ2=new A.kZ(40,40,20,B.t,0,null)
D.bYW=new A.kZ(null,32,12,B.t,1,null)
D.aAh=new A.bA(1,B.am,D.bYW,null)
D.bx0=x([D.bZ2,B.ag,D.aAh],y.p)
D.bV1=new A.kW(B.by,B.h,B.k,B.u,null,B.c6,null,0,D.bx0,null)
D.bYX=new A.kZ(null,120,22,B.t,1,null)
D.bZ1=new A.kZ(null,56,22,B.t,2,null)
D.bZ4=new A.kZ(null,52,26,B.t,2,null)
D.aJ4=x([D.bV1,B.bQ,D.bYX,B.V,D.bZ1,B.a_,D.bZ4],y.p)
D.bxQ=x(["1","2","3"],y.s)
D.bwy=x(["4","5","6"],y.s)
D.bum=x(["7","8","9"],y.s)
D.b7k=x(["00","0","del"],y.s)
D.bCt=x([D.bxQ,D.bwy,D.bum,D.b7k],A.C("r<t<c>>"))
D.a2s=new C.a6E("error",null,"",0,null)
D.bRy=new A.U("Cancelado",!1)
D.bRH=new A.U("Expirou",!1)
D.bT3=new A.U("\xc0 espera\u2026",!1)
D.bTy=new A.bX(I.kR,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bTY=new A.bX(B.fM,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bUc=new A.bX(B.mb,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bUf=new A.bX(B.En,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bzz=x([],y.E)
D.Hk=new C.Gc("error",null,null,null,D.bzz,"entry",null)
D.auV=new A.pn(B.hc,150,3,null,null)
D.ajt=new A.eL(B.H,null,null,D.auV,null)
D.bYG=new A.bK(null,214,D.ajt,null)
D.bZo=new A.vX(!1,3,!1,null)
D.c2w=new A.P(!0,B.y,null,null,null,null,44,B.F,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c6G=new A.P(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c9M=new A.E("Leste o QR agora",null,B.L,null,null,null,null,null,null,null)
D.ca_=new A.E("O qu\xea",null,B.L,null,null,null,null,null,null,null)
D.cad=new A.E("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.caj=new A.E("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.kh,null,null,null,null,null,null,null)
D.cbi=new A.E("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.cbm=new A.E("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.cc6=new A.E("Ver perfil",null,B.tb,null,null,null,null,null,null,null)
D.ccA=new A.E("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cd5=new A.E("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cdo=new A.E("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cdp=new A.E("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.cdM=new A.E("Cobrar",null,B.lm,null,null,null,null,null,null,null)
D.cir=new A.E("Quem \xe9",null,B.h0,null,null,null,null,null,null,null)
D.cqM=new C.wt("Verificado",!0,null)
D.adp=new C.wt("Por registar",!1,null)
D.cqN=new C.wt("Sem bilhete pago",!1,null)
D.cqO=new C.wt("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dYR","cXu",()=>{var w=A.a5(16)
return A.drR(A.b_(B.be,0.5),w,null,B.t,null,null,B.z)})})()};
(a=>{a["fKS3Gb9c+Mi5GSiPIyMzJO1Yc5U="]=a.current})($__dart_deferred_initializers__);