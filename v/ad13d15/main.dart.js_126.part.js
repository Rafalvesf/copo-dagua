((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,C={
cL9(d,e){return C.dND(d,e)},
dND(d,e){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$cL9=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("create_pay_request",A.R(["p_amount_cents",d,"p_description",e],y.N,q),q),$async$cL9)
case 7:s=g
r=y.f
if(r.b(s)&&J.o(J.i(s,"result"),"ok")){r=A.p(J.i(s,"id"))
q=A.p(J.i(s,"code"))
p=A.cP(A.p(J.i(s,"expires_at")))
p=p==null?null:p.cY()
if(p==null)p=new A.aa(Date.now(),0,!1).dO(6e8)
v=new A.Zf(null,new C.awz(r,q,p))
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
return A.m($async$cL9,w)},
cKk(d){return C.dMV(d)},
dMV(d){var x=0,w=A.n(y.H),v=1,u=[],t,s,r,q
var $async$cKk=A.j(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
t=$.Q().b
t===$&&A.b()
s=y.z
x=6
return A.d(t.aF("cancel_pay_request",A.R(["p_id",d],y.N,s),s),$async$cKk)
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
return A.m($async$cKk,w)},
dPB(d,e){var x=$.Q().b
x===$&&A.b()
x=x.ch
x===$&&A.b()
return x.Mz(0,"pay-request-"+d,B.yw).Ot(new C.cNm(e),B.H5,new G.FC(H.yh,"id",d),"public","pay_requests").Qh(0)},
cQq(d){return C.dQP(d)},
dQP(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$cQq=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
q=y.z
x=7
return A.d(r.aF("pay_request_info",A.R(["p_code",d],y.N,q),q),$async$cQq)
case 7:s=f
if(!y.f.b(s)){v=D.a2r
x=1
break}r=A.p(J.i(s,"result"))
q=A.y(J.i(s,"id"))
p=J.i(s,"merchant")
p=A.p(p==null?"":p)
o=A.ay(J.i(s,"amount_cents"))
o=o==null?null:B.l.G(o)
if(o==null)o=0
n=A.y(J.i(s,"description"))
v=new C.a6D(r,q,p,o,n)
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=D.a2r
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cQq,w)},
alT(d){return C.dO1(d)},
dO1(d){var x=0,w=A.n(y.P),v,u=2,t=[],s,r,q,p,o,n,m,l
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
if(o instanceof A.pt){q=o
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
return A.m($async$alT,w)},
awz:function awz(d,e,f){this.a=d
this.b=e
this.c=f},
cNm:function cNm(d){this.a=d},
a6D:function a6D(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cV7(d){return C.dRy(d)},
dRy(b0){var x=0,w=A.n(y.A),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$cV7=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aF("scan_qr",A.R(["p_token",b0],y.N,o),o),$async$cV7)
case 7:s=b2
p=y.f
if(!p.b(s)){v=D.Hp
x=1
break}o=A.p(J.i(s,"result"))
n=A.y(J.i(s,"scan_id"))
m=A.y(J.i(s,"name"))
l=A.y(J.i(s,"avatar_url"))
r=A.a([],y.E)
k=y.g
j=k.a(J.i(s,"items"))
j=J.aj(j==null?B.ai:j)
while(j.q()){q=j.gD(j)
if(p.b(q)){i=q
h=J.a6(i)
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
a7=a7==null?null:a7.cY()
J.o(h.h(i,"can_charge"),!0)
J.bf(r,new C.azo(f,e,d,a0,a1,a2,a3,a4,a6,a5,a7))}}p=A.y(J.i(s,"mode"))
if(p==null){p=k.a(J.i(s,"items"))
p=p==null?null:J.dI(p)
p=p===!0?"entry":"profile"}k=A.y(J.i(s,"profile_id"))
v=new C.G4(o,n,m,l,r,p,k)
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
if(A.a9(a9) instanceof A.cN){v=D.Hp
x=1
break}else{v=D.Hp
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cV7,w)},
aWM(d,e){return C.dRx(d,e)},
dRx(d,e){var x=0,w=A.n(y.R),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aWM=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
r=y.N
q=y.z
x=e.a==="booking"?7:9
break
case 7:p=$.Q().b
p===$&&A.b()
x=10
return A.d(p.aF("scan_booking_arrival",A.R(["p_scan",d,"p_booking",e.c],r,q),q),$async$aWM)
case 10:o=g
x=8
break
case 9:p=$.Q().b
p===$&&A.b()
x=11
return A.d(p.aF("scan_check_in",A.R(["p_scan",d,"p_wedding",e.b],r,q),q),$async$aWM)
case 11:o=g
case 8:s=o
if(!y.f.b(s)){v=new A.Zd(null,"error")
x=1
break}r=A.p(J.i(s,"result"))
q=J.i(s,"arrived_at")
if(q==null)q=J.i(s,"checked_in_at")
q=A.cP(A.p(q==null?"":q))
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
return A.m($async$aWM,w)},
azo:function azo(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
G4:function G4(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d27(d){return B.f.aP(B.j.k(A.hp(d)),2,"0")+":"+B.f.aP(B.j.k(A.hc(d)),2,"0")},
dbZ(d){return new C.G5(d,null)},
dsi(){return new C.Dq(null)},
dyX(d){return new C.Fo(d,null)},
dG4(d){var x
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
default:x=A.aWv(d)
break}return x},
dG6(d){var x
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
dG5(d){var x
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
ak6:function ak6(d,e){this.c=d
this.a=e},
Hc:function Hc(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
G5:function G5(d,e){this.c=d
this.a=e},
aPl:function aPl(d){var _=this
_.d=$
_.e=d
_.c=_.a=_.f=null},
cxW:function cxW(d,e){this.a=d
this.b=e},
cxX:function cxX(d,e,f){this.a=d
this.b=e
this.c=f},
cy3:function cy3(d){this.a=d},
cy2:function cy2(d){this.a=d},
cy1:function cy1(d){this.a=d},
cy0:function cy0(d){this.a=d},
cy_:function cy_(d,e){this.a=d
this.b=e},
cxY:function cxY(d,e,f){this.a=d
this.b=e
this.c=f},
cxZ:function cxZ(d){this.a=d},
wt:function wt(d,e,f){this.c=d
this.d=e
this.a=f},
wh:function wh(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bMP:function bMP(){},
Dq:function Dq(d){this.a=d},
acE:function acE(d){var _=this
_.d=0
_.e=d
_.f=!1
_.r=null
_.w="open"
_.c=_.a=_.Q=_.z=_.y=_.x=null},
bOV:function bOV(d,e){this.a=d
this.b=e},
bOO:function bOO(d){this.a=d},
bOP:function bOP(d){this.a=d},
bOQ:function bOQ(d,e){this.a=d
this.b=e},
bP1:function bP1(d,e){this.a=d
this.b=e},
bP0:function bP0(){},
bP2:function bP2(d,e){this.a=d
this.b=e},
bOU:function bOU(d,e){this.a=d
this.b=e},
bP_:function bP_(d){this.a=d},
bOY:function bOY(d){this.a=d},
bOZ:function bOZ(d,e){this.a=d
this.b=e},
bOM:function bOM(){},
bOK:function bOK(d){this.a=d},
bOL:function bOL(d){this.a=d},
bON:function bON(d){this.a=d},
bOT:function bOT(d){this.a=d},
bP3:function bP3(d){this.a=d},
bOR:function bOR(d){this.a=d},
bOS:function bOS(d,e){this.a=d
this.b=e},
bOX:function bOX(){},
bOW:function bOW(d){this.a=d},
Fo:function Fo(d,e){this.c=d
this.a=e},
agr:function agr(){this.c=this.a=this.d=null},
cnm:function cnm(d){this.a=d},
cnn:function cnn(d,e){this.a=d
this.b=e},
cnk:function cnk(d){this.a=d},
cnl:function cnl(d){this.a=d},
cno:function cno(d){this.a=d},
cnp:function cnp(d){this.a=d},
aQ2:function aQ2(d,e,f){this.c=d
this.d=e
this.a=f},
czG:function czG(d){this.a=d},
czH:function czH(d){this.a=d}},D,I,K,L,F
J=c[1]
A=c[0]
B=c[2]
E=c[82]
G=c[119]
H=c[219]
C=a.updateHolder(c[14],C)
D=c[270]
I=c[209]
K=c[271]
L=c[55]
F=c[272]
C.awz.prototype={}
C.a6D.prototype={}
C.azo.prototype={}
C.G4.prototype={
gaq(d){return this.c}}
C.ak6.prototype={
t(d){var x=null
return A.x(x,this.c,B.q,x,x,$.cXF(),x,x,x,B.d_,x,x,x)}}
C.Hc.prototype={
t(d){var x=null,w=A.a([A.X(A.h(this.c,x,x,x,x,B.bX,x,x),1)],y.p),v=this.d
if(v!=null)w.push(A.h(v,x,x,x,x,B.bI,x,x))
v=this.e
if(v!=null)w.push(v)
return A.x(x,A.G(w,B.u,B.h,B.k,0,x),B.q,x,x,D.KP,x,x,x,B.eD,x,x,x)}}
C.G5.prototype={
P(){return new C.aPl(A.F(y.N,y.R))}}
C.aPl.prototype={
Ll(){var x=0,w=A.n(y.A),v,u=this,t,s,r
var $async$Ll=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(C.cV7(u.a.c),$async$Ll)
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
RX(d,e){return this.aW9(d,e)},
aW9(d,e){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$RX=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:u.p(new C.cxW(u,e))
t=d.b
t.toString
x=3
return A.d(C.aWM(t,e),$async$RX)
case 3:s=g
if(u.c==null){x=1
break}u.p(new C.cxX(u,e,s))
case 1:return A.l(v,w)}})
return A.m($async$RX,w)},
t(d){var x=this,w=x.d
if(w===$)w=x.d=x.Ll()
return A.cT(null,B.bv,A.bG(!0,A.b9_(new C.cy3(x),w,y.A),null,B.a_,!0),!0,null)},
bf3(d){var x,w,v,u,t,s,r,q,p=null,o=d.a
switch(o){case"expired":x=D.bU8
break
case"own_code":x=D.bUn
break
case"not_found":x=D.bTJ
break
default:x=D.bUq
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
q=A.a([B.lk,A.b1(r,o?B.Z:B.h7,p,p,96),B.a0,A.h(v,p,p,p,p,B.fY,B.a5,p),B.M,A.h(u,p,p,p,p,D.c6U,B.a5,p)],x)
if(o)B.e.n(q,A.a([B.du,new A.ao(A.bA(B.tn,new C.cy1(this),p),p)],x))
return q},
b_u(d){var x,w,v,u,t,s=null,r=d.c
if(r==null)r="Convidado"
x=y.p
w=A.a([A.G(A.a([new A.cd(r,44,d.d,!1,!0,s),B.ae,A.X(A.w(A.a([A.h(r,s,s,s,s,B.jw,s,s),D.ca0],x),B.G,B.h,B.k),1),B.a8,D.cre],x),B.u,B.h,B.k,0,s)],x)
if(d.r!=null)B.e.n(w,A.a([B.V,new A.dn(B.bk,s,s,A.aA(new A.ao(A.hb(D.ccl,new C.cy_(this,d),A.fZ(s,s,B.t,s,s,s,s,s,s,B.y,s,s,B.cd,s,B.af,B.ba,s,s,s,s)),s),36,s),s)],x))
w=A.a([new C.ak6(A.w(w,B.E,B.h,B.k),s)],x)
v=d.e
u=v.length
if(u===0)B.e.n(w,A.a([B.by,D.cay],x))
else for(t=0;t<v.length;v.length===u||(0,A.I)(v),++t)B.e.n(w,this.b7G(0,d,v[t]))
return w},
b7G(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a4J(0,f),l=o.e.h(0,m),k=f.a==="booking",j=!k&&f.w&&f.x!=="paid",i=l==null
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
if(q!=null)r.push(new A.O(B.nP,A.h(B.cl[A.e2(q)-1]+" "+A.av(q)+" "+B.b8[A.ap(q)-1],n,n,n,n,B.K,n,n),n))
r.push(B.ac)
if(k){q=A.a([],x)
p=f.f
if(p!=null)q.push(new C.Hc("Marca\xe7\xe3o",p,n,n))
p=f.r
if(p!=null)q.push(new C.Hc("Pessoas",A.p(p),n,n))
q.push(new C.Hc("Chegada",n,v?new C.wt("Registada \xe0s "+C.d27(w),!0,n):D.adr,n))
B.e.n(r,q)}else{if(f.x==="paid"){q=f.y
q=new C.wt(q===1?"Pago, 1 pessoa":"Pago, "+q+" pessoas",!0,n)}else q=D.crf
p=v?new C.wt("Registada \xe0s "+C.d27(w),!0,n):D.adr
B.e.n(r,A.a([new C.Hc("Bilhete",n,q,n),new C.Hc("Entrada",n,p,n)],x))}if(t!=null)r.push(new A.O(B.iZ,A.h(t,n,n,n,n,B.kk,n,n),n))
i=A.a([B.by,i,B.aw,new C.ak6(A.w(r,B.E,B.h,B.k),n)],x)
if(s||k)i.push(B.V)
t=A.a([],x)
if(s){r=o.f
q=r==null?new C.cxY(o,e,f):n
if(r===m)r=B.yZ
else r=A.h(k?"Registar chegada":"Registar entrada",n,n,n,n,B.lt,n,n)
t.push(A.X(A.aA(new A.ao(A.bA(r,q,n),n),44,n),1))}if(k){x=A.a([],x)
if(s)x.push(B.ag)
x.push(A.X(A.aA(new A.ao(A.hb(D.ce3,new C.cxZ(o),A.fZ(n,n,B.t,n,n,n,n,n,n,B.y,n,n,n,n,B.af,B.ba,n,n,n,n)),n),44,n),1))
B.e.n(t,x)}i.push(A.G(t,B.u,B.h,B.k,0,n))
return i}}
C.wt.prototype={
t(d){var x=null,w=this.d,v=w?B.dB:B.ez,u=A.a5(999)
return A.x(x,A.h(this.c,x,x,x,x,A.aL(x,x,w?B.dQ:B.cc,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.q,x,x,new A.S(v,x,x,u,x,x,B.z),x,x,x,B.dS,x,x,x)}}
C.wh.prototype={
t(d){var x=this,w=null,v=x.f,u=v?B.lj:A.h(x.c,w,w,w,w,B.eO,w,w)
if(x.e)v=new A.ao(A.hb(u,x.d,A.fZ(w,w,B.t,w,w,w,w,w,w,B.y,w,w,w,w,B.af,B.ba,w,w,w,w)),w)
else{v=v?new C.bMP():x.d
v=new A.ao(A.bA(u,v,A.c8(B.W,B.y.cg(0.35),B.t,B.t,w,w,B.af,w,w,w)),w)}return A.aA(v,52,1/0)}}
C.Dq.prototype={
P(){return new C.acE(new A.aJ(B.as,$.ab()))}}
C.acE.prototype={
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
beZ(d){this.p(new C.bOV(this,d))},
RY(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q
var $async$RY=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.d<50||u.f){x=1
break}u.p(new C.bOO(u))
t=B.f.B(u.e.a.a)
s=u.d
x=3
return A.d(C.cL9(s,t.length===0?null:t),$async$RY)
case 3:r=e
if(u.c==null){x=1
break}u.p(new C.bOP(u))
q=r.b
if(q==null){s=r.a
v=u.bkj(s==null?"error":s)
x=1
break}u.p(new C.bOQ(u,q))
u.bo4(q)
case 1:return A.l(v,w)}})
return A.m($async$RY,w)},
bo4(d){var x=this
x.Vp()
x.y=C.dPB(d.a,x.gbaT())
x.z=A.ru(B.hK,new C.bP1(x,d))
x.Q=A.ru(B.uZ,new C.bP2(x,d))},
a5s(d){var x,w=this
if(w.c!=null){x=w.w
x=d===x||x==="paid"}else x=!0
if(x)return
w.p(new C.bOU(w,d))
if(d!=="open"){x=w.z
if(x!=null)x.aL(0)
x=w.Q
if(x!=null)x.aL(0)}},
bkj(d){var x,w=null
if(d==="not_onboarded"){x=this.c
x.toString
A.h2(!0,new C.bP_(this),x,y.H)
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
return A.d(A.h2(!0,new C.bOM(),t,y.x),$async$Dw)
case 5:if(e!==!0||u.c==null){x=1
break}x=6
return A.d(C.cKk(s.a),$async$Dw)
case 6:if(u.c==null){x=1
break}case 4:u.Vp()
u.p(new C.bON(u))
case 1:return A.l(v,w)}})
return A.m($async$Dw,w)},
apb(){this.Vp()
this.p(new C.bOT(this))},
alp(){var x,w=this
if(w.r!=null)if(w.w==="open")w.Dw()
else w.apb()
else{x=w.c
x.toString
A.an(x,!1).jg()}},
t(d){var x=this,w=null,v=x.r,u=v==null,t=A.kb(B.kR,!1,x.gb_r(),"Voltar"),s=A.h(u?"Cobrar":"QR para pagar",w,w,w,w,B.fY,w,w)
return A.bpy(u,A.cT(w,B.bv,A.bG(!0,new A.O(K.O2,A.w(A.a([new A.dn(B.bk,w,w,t,w),B.V,s,B.by,A.X(u?x.b7Q():x.bfr(v),1)],y.p),B.E,B.h,B.k),w),w,B.a_,!0),!0,w),new C.bP3(x),y.K)},
b7Q(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m>=50,k=new C.bOR(o),j=$.cXF(),i=y.p
j=A.x(n,A.w(A.a([A.h(l?"Quem paga escolhe como paga quando ler o QR":"M\xednimo 0,50 \u20ac",n,n,n,n,B.K,B.a5,n),B.ac,A.br(n,n,n,A.h(E.cLw(m),n,n,n,n,D.c2H,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.ab,n)],i),B.u,B.h,B.k),B.q,n,n,j,n,n,n,D.asN,n,n,n)
m=A.a5(999)
x=A.b_(B.be,0.5)
m=A.a([j,B.ac,A.x(n,A.G(A.a([D.cae,B.ag,A.X(A.cx(n,B.ad,!1,n,!0,B.x,n,A.cA(),o.e,n,n,n,n,n,2,D.aGb,B.a2,!0,n,!0,n,!1,n,B.aE,n,n,n,n,n,n,80,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,B.ap,n,n,n,n,n,n,n,n,n,n,n,B.lr,!0,B.az,n,B.hA,n,n,n,n),1)],i),B.u,B.h,B.k,0,n),B.q,n,n,new A.S(B.t,n,x,m,n,n,B.z),n,44,n,B.cd,n,n,n)],i)
for(j=y.N,w=0;w<4;++w){v=D.bCC[w]
x=B.e.gI(v)==="1"?16:10
u=A.a([],i)
for(t=A.cZ(v,0,j),s=J.aj(t.a),r=t.b,t=new A.bb(s,r,A.u(t).i("bb<1>"));t.q();){q=t.c
q=q>=0?new A.T(r+q,s.gD(s)):A.ah(A.bE())
p=A.a([],i)
if(q.a>0)p.push(B.ag)
p.push(k.$1(q.b))
B.e.n(u,p)}B.e.n(m,A.a([new A.bK(n,x,n,n),A.G(u,B.u,B.h,B.k,0,n)],i))}m=A.X(A.db(m,n,B.a_,n,!1,!1),1)
j=o.f
return A.w(A.a([m,B.V,new C.wh("Mostrar o QR para pagar",l?o.galq():n,!1,j,n)],i),B.E,B.h,B.k)},
bfr(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.w,g=h==="paid",f=h==="open"
h=d.c.c9(new A.aa(Date.now(),0,!1)).a
x=h<0?0:B.j.aM(h,1e6)
w=""+B.j.aM(x,60)+":"+B.f.aP(B.j.k(B.j.aC(x,60)),2,"0")
v=B.f.B(j.e.a.a)
switch(j.w){case"paid":h=j.x
h=new A.T("Pago \xe0s "+C.d27(h==null?new A.aa(Date.now(),0,!1):h),!0)
break
case"expired":h=D.bRP
break
case"cancelled":h=D.bRG
break
default:h=D.bTc
break}u=h.a
t=i
s=h.b
t=s
r=u
h=new C.bOX()
q=j.c
q.toString
q=A.mn(q,!1).a0(0,$.be(),y.D).b
p=q==null?i:q.x
q=$.cXF()
o=y.p
n=A.a([],o)
if(p!=null&&B.f.B(p).length!==0)n.push(A.h(B.f.B(p),i,i,i,i,B.jw,B.a5,i))
n.push(new A.O(B.nP,A.h(v.length===0?"Pagamento no balc\xe3o":v,i,i,i,i,B.K,B.a5,i),i))
n.push(B.V)
if(g)n.push(D.bYP)
else{m=A.a5(16)
l=A.b_(B.be,0.5)
k=f?1:0.15
n.push(A.x(i,A.fr(A.axD(B.t,A.jV("/pagar/"+d.b),B.ym,B.yn,B.a_,"QR para pagar "+E.cLw(j.d),186),k),B.q,i,i,new A.S(B.t,i,l,m,i,i,B.z),i,i,i,B.d_,i,i,i))}n.push(B.V)
n.push(A.h(E.cLw(j.d),i,i,i,i,B.fY,i,i))
n.push(B.aJ)
if(g)m="O dinheiro vai para a tua conta de pagamentos."
else m=f?"Pede ao cliente para ler este QR com a app \xc0 Nossa!":"Este QR j\xe1 n\xe3o funciona."
n.push(A.h(m,i,i,i,i,B.K,B.a5,i))
if(f)B.e.n(n,A.a([B.ac,D.crg],o))
q=A.x(i,A.w(n,B.u,B.h,B.k),B.q,i,i,q,i,i,i,B.d_,i,i,i)
n=A.br(i,i,i,h.$2("Estado",new C.wt(r,t,i)),!1,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.ab,i)
h=A.a([A.X(A.db(A.a([q,B.aB,n,h.$2("Expira em",A.h(f?w:"\u2014",i,i,i,i,B.bI,i,i))],o),i,B.a_,i,!1,!1),1),B.V],o)
if(f)h.push(new C.wh("Cancelar cobran\xe7a",j.gb_s(),!0,!1,i))
else if(g)B.e.n(h,A.a([new C.wh("Nova cobran\xe7a",j.gb9M(),!1,!1,i),B.ac,new C.wh("Fechar",new C.bOW(j),!0,!1,i)],o))
else h.push(new C.wh("Mostrar outro QR",j.galq(),!1,j.f,i))
return A.w(h,B.E,B.h,B.k)}}
C.Fo.prototype={
P(){return new C.agr()}}
C.agr.prototype={
ah(){this.av()
this.J4()},
J4(){var x=0,w=A.n(y.H),v=this,u
var $async$J4=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(v.d!=null)v.p(new C.cnm(v))
x=2
return A.d(C.cQq(v.a.c),$async$J4)
case 2:u=e
if(v.c!=null)v.p(new C.cnn(v,u))
return A.l(null,w)}})
return A.m($async$J4,w)},
aTH(d){var x=null,w=d.e,v=w==null?x:B.f.B(w)
if(v==null)v=""
w=v.length===0?"Pagamento no balc\xe3o":v
return new A.ot("",d.c,"pay_request",d.d/100,x,x,new C.cnk(this),!1,new C.cnl(d),B.Wa,x,w,C.dO4(),x,x)},
t(d){var x,w,v,u=null,t=this.d,s=t==null
if(!s&&t.a==="ok")return new L.UU(this.aTH(t),u)
x=s?"Pagar":C.dG6(t.a)
if(s)s=D.aJj
else{s=t.a
w=y.p
v=A.a([A.c9(A.v5(s==="paid"?B.hd:B.qx,3,u,120),u,u),B.V,A.h(C.dG5(s),u,u,u,u,B.jt,B.a5,u),B.bn],w)
if(s==="error")B.e.n(v,A.a([new C.wh("Tentar outra vez",this.gb_t(),!1,!1,u),B.ac,new C.wh("Fechar",new C.cno(d),!0,!1,u)],w))
else v.push(new C.wh("OK",new C.cnp(d),!1,!1,u))
s=v}return new C.aQ2(x,s,u)}}
C.aQ2.prototype={
t(d){var x=null,w=A.aP(d,x,y.w).w,v=A.X(A.d5(B.bE,x,B.a2,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.czG(d),x,x,x,x,x,x,!1,B.b4),1),u=y.p,t=A.a([A.c9(A.x(x,x,B.q,x,x,new A.S(F.M6,x,x,A.a5(3),x,x,B.z),x,5,x,x,x,x,40),x,x),B.aB,A.G(A.a([A.X(A.h(this.c,x,x,x,x,B.b1,x,x),1),A.kb(B.hn,!1,new C.czH(d),"Fechar")],u),B.u,B.h,B.k,0,x),B.a0],u)
B.e.n(t,this.d)
return A.hY(!1,B.aS,!0,x,A.w(A.a([v,A.x(x,A.w(t,B.E,B.h,B.I),B.q,x,x,F.KT,x,x,x,new A.Y(20,10,20,20+w.r.d),x,x,1/0)],u),B.u,B.k4,B.k),B.q,x,0,x,x,x,x,x,B.fS)}}
var z=a.updateTypes(["E<~>()","~()","H(M,m3<G4>)","~(c)","c(c)"])
C.cNm.prototype={
$1(d){return this.a.$1(A.p(d.e.h(0,"status")))},
$S:145}
C.cxW.prototype={
$0(){var x=this.a
return x.f=x.a4J(0,this.b)},
$S:0}
C.cxX.prototype={
$0(){var x=this.a
x.f=null
x.e.j(0,x.a4J(0,this.b),this.c)},
$S:0}
C.cy3.prototype={
$2(d,e){var x,w,v,u=e.b
if(u==null)return D.bZy
x=y.p
w=A.a([A.G(A.a([A.kb(B.kR,!1,new C.cy2(d),"Voltar")],x),B.u,B.h,B.k,0,null)],x)
v=u.a==="ok"
if(v)B.e.n(w,A.a([B.V,D.ciQ,B.by],x))
else w.push(B.a0)
x=this.a
if(!v)B.e.n(w,x.bf3(u))
else B.e.n(w,x.b_u(u))
return A.db(w,null,B.O4,null,!1,!1)},
$S:z+2}
C.cy2.prototype={
$0(){return A.an(this.a,!1).jg()},
$S:0}
C.cy1.prototype={
$0(){var x=this.a
return x.p(new C.cy0(x))},
$S:0}
C.cy0.prototype={
$0(){var x=this.a
return x.d=x.Ll()},
$S:0}
C.cy_.prototype={
$0(){var x=this.a.c
x.toString
return A.ac(x).ae("/u/"+A.p(this.b.r),null,y.X)},
$S:0}
C.cxY.prototype={
$0(){return this.a.RX(this.b,this.c)},
$S:0}
C.cxZ.prototype={
$0(){var x=this.a.c
x.toString
return A.ac(x).ae("/cobrar",null,y.X)},
$S:0}
C.bMP.prototype={
$0(){},
$S:0}
C.bOV.prototype={
$0(){var x=this.b,w=this.a,v=w.d
switch(x){case"del":x=B.j.aM(v,10)
break
case"00":x=v*100
break
default:x=v*10+A.dg(x,null)
break}if(x<=999999)w.d=x},
$S:0}
C.bOO.prototype={
$0(){return this.a.f=!0},
$S:0}
C.bOP.prototype={
$0(){return this.a.f=!1},
$S:0}
C.bOQ.prototype={
$0(){var x=this.a
x.r=this.b
x.w="open"
x.x=null},
$S:0}
C.bP1.prototype={
$1(d){var x=this.a
if(x.c==null)return
if(x.w==="open"&&!this.b.c.h9(new A.aa(Date.now(),0,!1)))x.a5s("expired")
else x.p(new C.bP0())},
$S:62}
C.bP0.prototype={
$0(){},
$S:0}
C.bP2.prototype={
$1(d){return this.aFq(d)},
aFq(d){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=u.a
if(s.w!=="open"){x=1
break}x=3
return A.d(C.alT(A.R(["action","sync","id",u.b.a],y.N,y.z)),$async$$1)
case 3:t=f
if(s.c!=null&&J.o(J.i(t,"state"),"paid"))s.a5s("paid")
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:510}
C.bOU.prototype={
$0(){var x=this.a,w=this.b
x.w=w
if(w==="paid")x.x=new A.aa(Date.now(),0,!1)},
$S:0}
C.bP_.prototype={
$1(d){var x=null
return new A.eV(D.cas,D.cdH,A.a([new A.ao(A.cU(B.n2,x,x,new C.bOY(d),x,x),x),new A.ao(A.bA(D.cbB,new C.bOZ(this.a,d),x),x)],y.p),x)},
$S:19}
C.bOY.prototype={
$0(){return A.an(this.a,!1).bv()},
$S:0}
C.bOZ.prototype={
$0(){A.an(this.b,!1).bv()
var x=this.a.c
x.toString
A.ac(x).ae("/partner-payments/setup",null,y.X)},
$S:0}
C.bOM.prototype={
$1(d){var x=null
return new A.eV(D.cdl,D.ccP,A.a([new A.ao(A.cU(D.cdG,x,x,new C.bOK(d),x,x),x),new A.ao(A.bA(D.cbx,new C.bOL(d),x),x)],y.p),x)},
$S:19}
C.bOK.prototype={
$0(){return A.an(this.a,!1).an(!1)},
$S:0}
C.bOL.prototype={
$0(){return A.an(this.a,!1).an(!0)},
$S:0}
C.bON.prototype={
$0(){return this.a.r=null},
$S:0}
C.bOT.prototype={
$0(){var x=this.a
x.r=null
x.d=0
x.e.kO(0,B.kh)},
$S:0}
C.bP3.prototype={
$2(d,e){if(!d)this.a.alp()},
$S:183}
C.bOR.prototype={
$1(d){var x=null,w=d==="del",v=w?"Apagar":d,u=A.a5(16),t=A.a5(16)
return A.X(A.br(x,!0,x,A.hY(!1,B.aS,!0,x,A.fx(!1,t,!0,A.aA(A.c9(w?D.aEZ:A.h(d,x,x,x,x,B.n1,x,x),x,x),60,x),x,!0,x,x,x,x,x,x,x,x,new C.bOS(this.a,d),x,x,x,x,x,x,x),B.q,B.t,0,x,x,new A.fM(u,D.KC),x,x,B.dd),!1,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.ab,x),1)},
$S:136}
C.bOS.prototype={
$0(){return this.a.beZ(this.b)},
$S:0}
C.bOX.prototype={
$2(d,e){var x=null
return A.x(x,A.G(A.a([A.X(A.h(d,x,x,x,x,B.bX,x,x),1),e],y.p),B.u,B.h,B.k,0,x),B.q,x,x,D.KP,x,x,x,B.ck,x,x,x)},
$S:1403}
C.bOW.prototype={
$0(){var x=this.a.c
x.toString
return A.an(x,!1).jg()},
$S:0}
C.cnm.prototype={
$0(){return this.a.d=null},
$S:0}
C.cnn.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cnk.prototype={
$3$paymentMethodId$phone(d,e,f){return this.aFH(d,e,f)},
$1(d){return this.$3$paymentMethodId$phone(d,null,null)},
$2$phone(d,e){return this.$3$paymentMethodId$phone(d,null,e)},
$2$paymentMethodId(d,e){return this.$3$paymentMethodId$phone(d,e,null)},
aFH(d,e,f){var x=0,w=A.n(y.m),v,u=this,t,s,r
var $async$$3$paymentMethodId$phone=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:x=3
return A.d(C.alT(A.R(["action","intent","code",u.a.a.c,"method",d.c],y.N,y.z)),$async$$3$paymentMethodId$phone)
case 3:s=h
r=J.a6(s)
if(J.o(r.h(s,"state"),"paid"))throw A.q(D.ajX)
t=r.h(s,"error")
if(t!=null)throw A.q(A.b13(A.p(t)))
v=A.cQr(s)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$3$paymentMethodId$phone,w)},
$S:130}
C.cnl.prototype={
$0(){var x=0,w=A.n(y.k),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a.b
if(t==null){v=B.p_
x=1
break}s=A
r=J
q=J
x=3
return A.d(C.alT(A.R(["action","sync","id",t],y.N,y.z)),$async$$0)
case 3:v=new s.T(r.o(q.i(e,"state"),"paid")?"paid":"open",null)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1404}
C.cno.prototype={
$0(){return A.i4(this.a,!0)},
$S:0}
C.cnp.prototype={
$0(){return A.i4(this.a,!0)},
$S:0}
C.czG.prototype={
$0(){return A.i4(this.a,!0)},
$S:0}
C.czH.prototype={
$0(){return A.i4(this.a,!0)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"dO4","dG4",4)
var u
w(u=C.acE.prototype,"galq","RY",0)
v(u,"gbaT","a5s",3)
w(u,"gb_s","Dw",0)
w(u,"gb9M","apb",1)
w(u,"gb_r","alp",1)
w(C.agr.prototype,"gb_t","J4",0)})();(function inheritance(){var x=a.inheritMany
x(A.P,[C.awz,C.a6D,C.azo,C.G4])
x(A.bF,[C.cNm,C.bP1,C.bP2,C.bP_,C.bOM,C.bOR,C.cnk])
x(A.H,[C.ak6,C.Hc,C.wt,C.wh,C.aQ2])
x(A.J,[C.G5,C.Dq,C.Fo])
x(A.a2,[C.aPl,C.acE,C.agr])
x(A.bY,[C.cxW,C.cxX,C.cy2,C.cy1,C.cy0,C.cy_,C.cxY,C.cxZ,C.bMP,C.bOV,C.bOO,C.bOP,C.bOQ,C.bP0,C.bOU,C.bOY,C.bOZ,C.bOK,C.bOL,C.bON,C.bOT,C.bOS,C.bOW,C.cnm,C.cnn,C.cnl,C.cno,C.cnp,C.czG,C.czH])
x(A.cS,[C.cy3,C.bP3,C.bOX])})()
A.bI(b.typeUniverse,JSON.parse('{"ak6":{"H":[],"e":[],"f":[]},"Hc":{"H":[],"e":[],"f":[]},"G5":{"J":[],"e":[],"f":[]},"aPl":{"a2":["G5"]},"wt":{"H":[],"e":[],"f":[]},"wh":{"H":[],"e":[],"f":[]},"Dq":{"J":[],"e":[],"f":[]},"acE":{"a2":["Dq"]},"Fo":{"J":[],"e":[],"f":[]},"agr":{"a2":["Fo"]},"aQ2":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.D
return{D:x("cJ"),E:x("r<azo>"),s:x("r<c>"),p:x("r<e>"),P:x("a4<c,@>"),f:x("a4<@,@>"),w:x("dL"),K:x("P"),y:x("a6D"),m:x("ou"),k:x("+(c,bp)"),R:x("+at,result(aa?,c)"),u:x("+error,request(c?,awz?)"),A:x("G4"),N:x("c"),v:x("aW<G4>"),q:x("dl"),x:x("B"),z:x("@"),g:x("t<@>?"),X:x("P?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.KC=new A.bc(B.be,0.5,B.ah,-1)
D.afV=new A.dD(D.KC,B.a6,B.a6,B.a6)
D.KP=new A.S(null,null,D.afV,null,null,null,B.z)
D.ajX=new A.Dv("invalid_state")
D.asN=new A.Y(14,18,14,18)
D.aCS=new A.b3(57483,"HeroiconsSolid",null,!1)
D.aEZ=new A.b0(D.aCS,22,B.y,null,null,null)
D.aGb=new A.dK(null,null,null,null,null,null,null,null,null,null,"2 gin t\xf3nico (opcional)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,"",null,null,!1,null,null,null,null,B.aN,null,null,B.aN,B.aN,!0,null,null,null,null)
D.bZc=new A.kZ(40,40,20,B.t,0,null)
D.bZ5=new A.kZ(null,32,12,B.t,1,null)
D.aAw=new A.bw(1,B.ak,D.bZ5,null)
D.bxe=x([D.bZc,B.ae,D.aAw],y.p)
D.bVc=new A.lj(B.bK,B.h,B.k,B.u,null,B.cb,null,0,D.bxe,null)
D.bZ6=new A.kZ(null,120,22,B.t,1,null)
D.bZb=new A.kZ(null,56,22,B.t,2,null)
D.bZe=new A.kZ(null,52,26,B.t,2,null)
D.aJj=x([D.bVc,B.by,D.bZ6,B.V,D.bZb,B.a0,D.bZe],y.p)
D.by3=x(["1","2","3"],y.s)
D.bwM=x(["4","5","6"],y.s)
D.buB=x(["7","8","9"],y.s)
D.b7z=x(["00","0","del"],y.s)
D.bCC=x([D.by3,D.bwM,D.buB,D.b7z],A.D("r<t<c>>"))
D.a2r=new C.a6D("error",null,"",0,null)
D.bRG=new A.T("Cancelado",!1)
D.bRP=new A.T("Expirou",!1)
D.bTc=new A.T("\xc0 espera\u2026",!1)
D.bTJ=new A.bV(I.kX,"QR inv\xe1lido","Este c\xf3digo n\xe3o \xe9 um QR da \xc0 Nossa! v\xe1lido.")
D.bU8=new A.bV(B.fL,"QR expirado","Este QR j\xe1 mudou. Pede para mostrar o QR outra vez e l\xea de novo.")
D.bUn=new A.bV(B.oh,"\xc9 o teu QR","Este \xe9 o teu pr\xf3prio QR.")
D.bUq=new A.bV(B.Ek,"N\xe3o foi poss\xedvel ler","Verifica a liga\xe7\xe3o e tenta outra vez.")
D.bzM=x([],y.E)
D.Hp=new C.G4("error",null,null,null,D.bzM,"entry",null)
D.ava=new A.pl(B.hd,150,3,null,null)
D.ajB=new A.eC(B.H,null,null,D.ava,null)
D.bYP=new A.bK(null,214,D.ajB,null)
D.bZy=new A.ys(!1,3,null)
D.c2H=new A.N(!0,B.y,null,null,null,null,44,B.F,null,-0.5,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c6U=new A.N(!0,B.y,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ca0=new A.C("Leste o QR agora",null,B.K,null,null,null,null,null,null,null)
D.cae=new A.C("O qu\xea",null,B.K,null,null,null,null,null,null,null)
D.cas=new A.C("Ativa os pagamentos",null,null,null,null,null,null,null,null,null)
D.cay=new A.C("Esta pessoa n\xe3o tem marca\xe7\xf5es contigo nem entradas em eventos que organizas.",null,B.kj,null,null,null,null,null,null,null)
D.cbx=new A.C("Cancelar cobran\xe7a",null,null,null,null,null,null,null,null,null)
D.cbB=new A.C("Ativar pagamentos",null,null,null,null,null,null,null,null,null)
D.ccl=new A.C("Ver perfil",null,B.td,null,null,null,null,null,null,null)
D.ccP=new A.C("O QR deixa de funcionar e o cliente j\xe1 n\xe3o consegue pagar com ele.",null,null,null,null,null,null,null,null,null)
D.cdl=new A.C("Cancelar a cobran\xe7a?",null,null,null,null,null,null,null,null,null)
D.cdG=new A.C("Continuar \xe0 espera",null,null,null,null,null,null,null,null,null)
D.cdH=new A.C("Para cobrar com QR tens de ativar os pagamentos na app (Stripe). \xc9 para l\xe1 que vai o dinheiro que recebes.",null,null,null,null,null,null,null,null,null)
D.ce3=new A.C("Cobrar",null,B.lt,null,null,null,null,null,null,null)
D.ciQ=new A.C("Quem \xe9",null,B.fY,null,null,null,null,null,null,null)
D.cre=new C.wt("Verificado",!0,null)
D.adr=new C.wt("Por registar",!1,null)
D.crf=new C.wt("Sem bilhete pago",!1,null)
D.crg=new C.wt("Uso \xfanico, s\xf3 uma pessoa pode pagar",!0,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dZa","cXF",()=>{var w=A.a5(16)
return A.ds3(A.b_(B.be,0.5),w,null,B.t,null,null,B.z)})})()};
(a=>{a["JFOTtewX7uFypATvVhFDLjI2gZM="]=a.current})($__dart_deferred_initializers__);