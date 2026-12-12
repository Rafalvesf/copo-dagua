((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dNn(d){var x,w,v=A.aU("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fA(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aNg(w,x)},
cJT(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cJT=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
x=7
return A.d(p.hY("partner_today",y.z),$async$cJT)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.an(o==null?C.ah:o)
while(o.q()){q=o.gD(o)
if(p.b(q)){n=J.i(q,"event")
n=A.p(n==null?"Evento":n)
m=A.w(J.i(q,"booking_number"))
l=A.aF(J.i(q,"people"))
l=l==null?null:C.k.F(l)
k=A.aF(J.i(q,"arrived"))
k=k==null?null:C.k.F(k)
if(k==null)k=0
J.bo(r,new A.aNH([k,n,m,l]))}}p=A.aF(J.i(s,"charged_cents"))
p=p==null?null:C.k.F(p)
if(p==null)p=0
o=A.aF(J.i(s,"charged_count"))
o=o==null?null:C.k.F(o)
if(o==null)o=0
v=new B.aw4(r,p,o)
x=1
break
u=2
x=6
break
case 4:u=3
i=t.pop()
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cJT,w)},
aw4:function aw4(d,e,f){this.a=d
this.b=e
this.c=f},
dvd(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
g=A.p(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cV(A.p(x==null?"":x))
w=A.w(j.h(d,"location"))
v=J.o(j.h(d,"role"),"organizer")
u=J.o(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.w(J.i(i,"status")):k
if(s){s=A.aF(J.i(i,"quantity"))
s=s==null?k:C.k.F(s)
if(s==null)s=1}else s=1
q=A.aF(j.h(d,"table"))
q=q==null?k:C.k.F(q)
p=j.h(d,"checked_in_at")
p=A.cV(A.p(p==null?"":p))
p=p==null?k:p.dH()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.an(j==null?C.ah:j)
while(j.q()){n=j.gD(j)
if(t.b(n)&&A.cV(A.p(J.i(n,"at")))!=null){m=J.a6(n)
l=m.h(n,"partner")
l=A.p(l==null?"Parceiro":l)
o.push(new A.aN3(A.da(A.p(m.h(n,"at"))).dH(),l))}}return new B.Ud(h,g,x,w,v,u,r,s,q,p,o)},
cJR(){var x=0,w=A.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cJR=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
x=7
return A.d(p.hY("my_entries",y.z),$async$cJR)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.an(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bo(r,B.dvd(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cJR,w)},
dMG(d){var x,w,v="public",u=$.P().b
u===$&&A.b()
x=u.gbs().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cL2(w)
u=u.ch
u===$&&A.b()
return u.M_(0,"entries-"+w,C.yt).NU(new B.cL_(d),C.GS,x.$1("user_id"),v,"event_checkins").NU(new B.cL0(d),C.GS,x.$1("user_id"),v,"booking_arrivals").NU(new B.cL1(d),C.GT,x.$1("buyer_id"),v,"event_tickets").PK(0)},
Ud:function Ud(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cL2:function cL2(d){this.a=d},
cL_:function cL_(d){this.a=d},
cL0:function cL0(d){this.a=d},
cL1:function cL1(d){this.a=d},
drM(){return new B.Js(null)},
de5(d){return C.f.aO(C.j.k(A.hZ(d)),2,"0")+":"+C.f.aO(C.j.k(A.hN(d)),2,"0")},
Js:function Js(d){this.a=d},
b5E:function b5E(){},
afp:function afp(d){this.a=d},
afq:function afq(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
cbe:function cbe(d){this.a=d},
cbd:function cbd(d){this.a=d},
cb8:function cb8(d,e){this.a=d
this.b=e},
cbb:function cbb(d){this.a=d},
cba:function cba(d){this.a=d},
cbc:function cbc(d){this.a=d},
cb9:function cb9(d){this.a=d},
ag2:function ag2(d){this.a=d},
ag3:function ag3(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cgN:function cgN(d,e){this.a=d
this.b=e},
cgO:function cgO(){},
adI:function adI(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bWa:function bWa(d){this.a=d},
Pr:function Pr(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aeB:function aeB(d,e){this.c=d
this.a=e},
acr:function acr(d,e){this.c=d
this.a=e},
ahQ:function ahQ(d,e){this.c=d
this.a=e},
aju:function aju(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ajd:function ajd(d,e,f){this.c=d
this.d=e
this.a=f},
aGW:function aGW(d,e){this.c=d
this.a=e},
abQ:function abQ(d){this.a=d},
abR:function abR(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bI7:function bI7(d){this.a=d},
bI6:function bI6(){},
bI5:function bI5(d,e){this.a=d
this.b=e},
aTq:function aTq(){},
aTM:function aTM(){},
aTR:function aTR(){},
Vc:function Vc(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agU:function agU(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.ec$=e
_.bE$=f
_.c=_.a=null},
cqN:function cqN(){},
cqM:function cqM(d,e){this.a=d
this.b=e},
cqO:function cqO(d){this.a=d},
XC:function XC(d){this.a=d},
aFl:function aFl(d){this.a=d},
aTV:function aTV(){},
akQ:function akQ(){},
aq3:function aq3(d,e,f){this.c=d
this.a=e
this.b=f},
dv3(d,e){},
a5c:function a5c(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aJT:function aJT(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
caL:function caL(d){this.a=d},
caK:function caK(d,e){this.a=d
this.b=e},
aTK:function aTK(){},
dv0(d,e){var x=null,w=d===D.aqo?250:0
return new B.a5f(d,w,e,new A.ls(x,x,y.J),new B.xR(x,C.Bl,x,!1,!1,C.aR,C.jq,1),$.ab())},
a5f:function a5f(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.X$=0
_.a_$=i
_.aG$=_.bt$=0},
biL:function biL(d){this.a=d},
biM:function biM(d){this.a=d},
biN:function biN(d){this.a=d},
biO:function biO(d){this.a=d},
xR:function xR(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
ayZ:function ayZ(d){this.a=d},
bBW:function bBW(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bBX:function bBX(){}},D,E,F,G,H,I,K,L,M
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[13],B)
D=c[280]
E=c[87]
F=c[193]
G=c[282]
H=c[125]
I=c[239]
K=c[283]
L=c[281]
M=c[284]
B.aw4.prototype={}
B.Ud.prototype={}
B.Js.prototype={
b9(d,e){var x=y.E
return e.G(A.cB($.bc(),new B.b5E(),y.D,x),x)===C.dn?D.cnS:D.cnC}}
B.afp.prototype={
P(){return new B.afq()}}
B.afq.prototype={
ae(){var x=this
x.ar()
$.aB.b3$.push(x)
x.kl()
x.r=B.dMG(new B.cbe(x))},
m(){var x,w,v=this
$.aB.ie(v)
x=v.w
if(x!=null)x.aJ(0)
x=v.r
if(x!=null){w=$.P().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.y3(x)}v.a7()},
nj(d){if(d===C.eu)this.kl()},
D5(d){return this.b6Y(d)},
kl(){return this.D5(!1)},
b6Y(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$D5=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.E(y.N,y.Y)
o=u.e
o=J.an(o==null?D.byP:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cJR(),$async$D5)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.cb8(u,s))
if(!d||s==null){x=1
break}for(o=J.an(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga5(t).b:null}if(q!=null){p=u.c.O(y.q).f
o=A.h(q,null,null,null,null,null,null,null)
p.a4(new A.bH(o,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.y,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$D5,w)},
t(d){var x,w,v,u=this,t=null,s=u.e,r=u.gD4(),q=u.d,p=y.p
q=A.a([new B.Pr("QR code",C.qo,!q,new B.cbb(u),t),new B.Pr("Scannear",C.vy,q,new B.cbc(u),t)],p)
if(u.d)p=D.bfd
else{x=A.a([D.ckI,C.S,D.ajd,C.bS,D.clh,C.ar],p)
w=s==null
if(w&&!u.f)x.push(L.a8A)
else if(w)x.push(new B.ahQ(r,t))
else{w=J.a6(s)
if(w.gY(s))x.push(D.bKo)
else{v=A.a([],p)
for(w=w.gW(s);w.q();)C.e.n(v,A.a([D.pX,new B.aGW(w.gD(w),t)],p))
v.push(D.pX)
C.e.n(x,v)}}p=x}return new B.adI(r,q,p,t)}}
B.ag2.prototype={
P(){return new B.ag3()}}
B.ag3.prototype={
ae(){this.ar()
$.aB.b3$.push(this)
this.kl()},
m(){$.aB.ie(this)
this.a7()},
nj(d){if(d===C.eu)this.kl()},
kl(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kl=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cJT(),$async$kl)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.cgN(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kl,w)},
Qw(){var x=0,w=A.n(y.H),v=this,u
var $async$Qw=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ae(u).ag("/cobrar",null,y.X),$async$Qw)
case 2:if(v.c!=null)v.kl()
return A.l(null,w)}})
return A.m($async$Qw,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gD4(),k=y.p,j=A.a([new B.Pr("Scannear",C.vy,!0,new B.cgO(),n),new B.Pr("Cobrar",C.kH,!1,o.gaTL(),n)],k),i=A.a([D.cmx,C.S,new B.Vc(290,!1,l,n),C.bS,D.cli,C.ar],k),h=m==null
if(h&&!o.e)i.push(G.a8x)
else if(h)i.push(new B.ahQ(l,n))
else{h=A.a([],k)
x=m.a
if(x.length===0)h.push(D.bKR)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u].a
s=t[1]
r=A.a([],v)
q=t[2]
if(q!=null)r.push(q)
q=t[3]
if(q!=null)r.push(q===1?"1 pessoa":A.p(q)+" pessoas")
r=C.e.a2(r,", ")
q=t[3]
if(q!=null){t=t[0]
q=A.p(q)
q=t>0?""+t+" de "+q+" chegaram":"0 de "+q
p=q
q=t
t=p}else{t=t[0]
q=t===1?"1 chegou":""+t+" chegaram"
p=q
q=t
t=p}C.e.n(h,A.a([D.pX,new B.aju(s,r,t,q>0,n,n)],k))}h.push(D.pX)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
h.push(new B.aju("Cobrado hoje",k,n,!1,E.cJe(m.b),n))
h.push(D.pX)
C.e.n(i,h)}return new B.adI(l,j,i,n)}}
B.adI.prototype={
t(d){var x=null,w=C.D0.C(0,new A.a1(0,A.aS(d,C.b3,y.w).w.r.b,0,0)),v=A.a([new A.dc(C.bl,x,x,A.l_(C.kF,!1,new B.bWa(d),"Voltar"),x),C.S,D.cb0,C.aD,A.ek(C.bk,this.d,C.r,C.bp,8,8),C.aD],y.p)
C.e.n(v,this.e)
return A.cN(x,C.bx,A.bF(!0,A.B3(A.cX(v,x,w,x,x,!1,!1),x,this.c),x,C.Z,!1),!0,x)}}
B.Pr.prototype={
t(d){var x=this,w=null,v=x.e,u=v?C.t:C.x,t=v?$.ay:C.t
return A.bj(w,!0,w,A.hj(!1,C.aK,!0,w,A.f1(!1,w,!0,A.aG(new A.Q(C.c7,A.L(A.a([A.aY(x.d,u,w,w,16),C.bf,A.h(x.c,w,w,w,w,A.aH(w,w,u,w,w,w,w,w,w,w,w,14,w,w,C.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],y.p),C.u,C.h,C.J,0,w),w),38,w),C.aa,!0,w,w,w,w,w,w,w,w,x.f,w,w,w,w,w,w,w),C.r,t,0,w,w,C.aa,w,w,C.cV),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,v,w,w,w,w,w,w,C.a4,w)}}
B.aeB.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.L,x,x)}}
B.acr.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.aG,x,x)}}
B.ahQ.prototype={
t(d){var x=null
return new A.Q(C.q4,A.x(A.a([D.c8a,new A.am(A.cR(C.td,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.l),x)}}
B.aju.prototype={
t(d){var x,w,v=this,u=null,t=y.p,s=A.a([A.h(v.c,u,u,u,u,C.a5,u,u)],t),r=v.d
if(r.length!==0)s.push(A.h(r,u,u,u,u,C.L,u,u))
t=A.a([A.a3(A.x(s,C.G,C.h,C.l),1),C.af],t)
s=v.e
if(s!=null){r=v.f
x=r?C.d4:C.e5
w=A.a5(999)
t.push(A.y(u,A.h(s,u,u,u,u,A.aH(u,u,r?C.d5:C.cr,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.r,u,u,new A.R(x,u,u,w,u,u,C.z),u,u,u,C.dI,u,u,u))}s=v.r
if(s!=null)t.push(A.h(s,u,u,u,u,C.a5,u,u))
return new A.Q(C.ck,A.L(t,C.u,C.h,C.l,0,u),u)}}
B.ajd.prototype={
t(d){var x=null,w=this.d,v=w?C.d4:C.e5,u=A.a5(999)
return A.y(x,A.h(this.c,x,x,x,x,A.aH(x,x,w?C.d5:C.cr,x,x,x,x,x,x,x,x,12,x,x,C.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.r,x,x,new A.R(v,x,x,u,x,x,C.z),x,x,x,C.dI,x,x,x)}}
B.aGW.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s)
if(l!=null)k.push(C.cs[A.ej(l)-1]+" "+A.aw(l)+" "+C.be[A.ap(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.p(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.a2(k,", ")
k=m.z
t=k.length===0?n:C.e.ga5(k)
k=m.y
if(k!=null)s=new A.Y("Entrou \xe0s "+B.de5(k),!0)
else if(t!=null){k=new A.Y("Chegou \xe0s "+B.de5(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bSb
else if(x)k=D.bRg
else k=m.f?D.bQP:D.bRP
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=y.p
x=A.a([A.h(m.b,n,n,n,n,C.a5,n,n)],k)
if(u.length!==0)x.push(new A.Q(K.CM,A.h(u,n,n,n,n,C.L,n,n),n))
return new A.Q(C.ck,A.L(A.a([A.a3(A.x(x,C.G,C.h,C.l),1),C.af,new B.ajd(o,q,n)],k),C.G,C.h,C.l,0,n),n)}}
B.abQ.prototype={
P(){return new B.abR(new A.aa(Date.now(),0,!1),C.lD)}}
B.abR.prototype={
ae(){var x=this
x.ar()
$.aB.b3$.push(x)
x.kl()
x.as=A.rn(C.hE,new B.bI7(x))},
m(){var x,w=this
$.aB.ie(w)
x=w.Q
if(x!=null)x.aJ(0)
x=w.as
if(x!=null)x.aJ(0)
w.a7()},
nj(d){var x
if(d===C.eu)this.kl()
else if(d===C.mO){x=this.Q
if(x!=null)x.aJ(0)}},
kl(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kl=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aJ(0)
x=3
return A.d(A.aVL(),$async$kl)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bI5(u,t))
s=t==null?null:t.b
if(s==null)s=C.kA
u.Q=A.dh(s,u.gD4())
case 1:return A.l(v,w)}})
return A.m($async$kl,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.gS().G($.bc(),y.D).b,l=o.w,k=l==null
if(k)x=n
else{x=l.c
x=x==null?n:C.f.B(x).length!==0}if(x===!0){x=l.c
x.toString
w=C.f.B(x)}else{x=m==null?n:m.b
w=x==null?"":x}x=o.y.cd(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.k.eE(C.j.aL(x,1000)/1000)
u=C.k.ah(C.j.aL(x,1000)/C.j.aL(o.z.a,1000),0,1)
x=A.a5(16)
t=A.aV(C.bc,0.5)
s=A.a5(16)
r=A.aV(C.bc,0.5)
k=!k
if(k)q=A.bqL(C.t,A.kI("/q/"+l.a),C.GV,C.GW,C.Z,"C\xf3digo QR da conta",186)
else q=o.x?D.bXG:A.bZ(A.x(A.a([C.aDV,C.aB,D.cf5,new A.am(A.cR(C.td,n,n,o.gD4(),n,n),n)],y.p),C.u,C.h,C.J),n,n)
p=y.p
s=A.a([A.y(n,A.aG(q,186,186),C.r,n,n,new A.R(C.t,n,r,s,n,n,C.z),n,n,n,C.cM,n,n,214)],p)
if(k){k=A.a5(2)
C.e.n(s,A.a([C.ac,A.y(C.bl,A.arM(C.H,A.y(n,n,C.r,n,n,new A.R(C.ug,n,n,A.a5(2),n,n,C.z),n,n,n,n,n,n,n),n,u),C.r,n,n,new A.R(C.bc,n,n,k,n,n,C.z),n,4,n,n,n,n,214),C.aB,A.bj(n,n,n,A.h("Novo c\xf3digo em "+v+" s",n,n,n,n,C.L,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,C.a4,n)],p))}s.push(C.S)
k=w.length===0?"?":w
r=m==null?n:m.go
s.push(A.L(A.a([new A.ci(k,32,r,!1,!0,n),C.af,new A.d6(1,C.b4,A.x(A.a([A.h(w,n,n,n,n,C.a5,n,n),D.cgW],p),C.G,C.h,C.l),n)],p),C.u,C.bU,C.l,0,n))
return A.y(n,A.x(s,C.u,C.h,C.l),C.r,n,n,new A.R(C.t,n,t,x,n,n,C.z),n,n,n,C.cM,n,n,n)}}
B.aTq.prototype={}
B.aTM.prototype={}
B.aTR.prototype={}
B.Vc.prototype={
P(){return new B.agU(B.dv0(D.aqn,D.bs0),null,null)}}
B.agU.prototype={
gKn(){var x,w=this,v=w.e
if(v===$){x=A.cF(null,M.MZ,null,null,w)
w.e!==$&&A.b1()
w.e=x
v=x}return v},
ae(){this.ar()
$.aB.b3$.push(this)},
bX(){var x,w,v=this
v.dI()
x=v.c
x.toString
if(A.aS(x,null,y.w).w.ax)v.gKn().cZ(0)
else{x=v.gKn()
w=x.r
if(!(w!=null&&w.a!=null))x.aCr(0,!0)}},
nj(d){if(this.f)return
if(d===C.eu)this.d.jX(0)
else if(d===C.mO)this.d.cZ(0)},
m(){var x=this
$.aB.ie(x)
x.gKn().m()
x.d.m()
x.aPt()},
DF(d){return this.b8R(d)},
b8R(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$DF=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dNn(t)
if(p==null){s=u.c.O(y.q).f
s.XR()
s.a4(D.bZ_)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cZ(0),$async$DF)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ae(r).ag(m,null,y.X),$async$DF)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jX(0),$async$DF)
case 5:case 1:return A.l(v,w)}})
return A.m($async$DF,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a5(16),s=x.d,r=y.p,q=A.bZ(A.aG(new A.br(C.av,w,C.aA,C.y,A.a([D.bPt,A.eZ(x.gKn(),new B.cqM(x,u),w)],r),w),u,u),w,w),p=A.a5(999)
r=A.a([A.hV(t,A.aG(new A.br(C.av,w,C.dO,C.y,A.a([C.iL,new B.a5c(s,x.gb8Q(),new B.cqN(),w),q,A.cf(16,A.bZ(A.y(w,D.cfq,C.r,w,w,new A.R(C.t,w,A.aV(C.bc,1),p,w,w,C.z),w,w,w,C.dI,w,w,w),w,w),w,w,0,0,w,w)],r),w),v,w),C.bh)],r)
if(x.a.d)r.push(new A.ke(s,new B.cqO(x),w,w,y.n))
return A.x(r,C.E,C.h,C.l)}}
B.XC.prototype={
t(d){return D.ap1}}
B.aFl.prototype={
aZ(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aD(),m=A.be()
m.r=C.t.gv(0)
m.b=C.bR
m.c=4
m.d=C.jj
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cO(n,C.aQ,o,o,A.a([],v))
u.au(new A.fa(2,44))
u.au(new A.cW(2,16))
u.Ai(D.bJ2,D.yk)
u.au(new A.cW(44,2))
d.e0(u,m)
u=new A.cO(n,C.aQ,o,o,A.a([],v))
t=x-44
u.au(new A.fa(t,2))
s=x-16
u.au(new A.cW(s,2))
r=x-2
u.Ai(new A.K(r,16),D.yk)
u.au(new A.cW(r,44))
d.e0(u,m)
u=new A.cO(n,C.aQ,o,o,A.a([],v))
q=w-44
u.au(new A.fa(r,q))
p=w-16
u.au(new A.cW(r,p))
r=w-2
u.Ai(new A.K(s,r),D.yk)
u.au(new A.cW(t,r))
d.e0(u,m)
v=new A.cO(n,C.aQ,o,o,A.a([],v))
v.au(new A.fa(44,r))
v.au(new A.cW(16,r))
v.Ai(new A.K(2,p),D.yk)
v.au(new A.cW(2,q))
d.e0(v,m)},
dU(d){return!1}}
B.aTV.prototype={}
B.akQ.prototype={
m(){var x=this,w=x.bE$
if(w!=null)w.a1(0,x.gfV())
x.bE$=null
x.a7()},
bT(){this.cu()
this.cQ()
this.fW()}}
B.aq3.prototype={
I(){return"DetectionSpeed."+this.b}}
B.a5c.prototype={
P(){return new B.aJT()}}
B.aJT.prototype={
b7L(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.ke(x,new B.caL(this),null,null,y.n)},
Y_(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$Y_=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hd(t,A.u(t).i("hd<1>")).Yc(s.d,!1,B.dN0())
x=2
return A.d(u.jX(0),$async$Y_)
case 2:return A.l(null,w)}})
return A.m($async$Y_,w)},
MF(){var x=0,w=A.n(y.H),v=this,u
var $async$MF=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aJ(0)
x=2
return A.d(y.x.b(u)?u:A.e9(u,y.H),$async$MF)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cZ(0),$async$MF)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$MF,w)},
ae(){var x,w=this
w.ar()
x=w.a.c
w.d!==$&&A.bx()
w.d=x
w.Y_()},
m(){this.a7()
this.MF()},
nj(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.xQ}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jX(0)
break
case 2:w.cZ(0)
break}}}
B.aTK.prototype={}
B.a5f.prototype={
biw(){var x=this
x.CW=$.I0().gavx().Yc(new B.biL(x),!1,new B.biM(x))
x.cx=$.I0().gaD0().li(new B.biN(x))
x.cy=$.I0().gaE4().li(new B.biO(x))},
b82(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aJ(0)
w=x.cx
if(w!=null)w.aJ(0)
w=x.cy
if(w!=null)w.aJ(0)
x.cy=x.cx=x.CW=null
w=x.a
x.sv(0,w.br3(!1,w.r===C.jq?C.jq:C.abb))
return!0},
jX(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jX=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.xQ(C.xP,A.xP(null,null,C.xP.geT(0))))
if(s.a.e){x=1
break}r=C.Bl
q=new B.bBW(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.biw()
x=7
return A.d($.I0().ls(0,q),$async$jX)
case 7:p=f
if(!s.db)s.sv(0,s.a.brp(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tz){o=m
if(!s.db)s.sv(0,s.a.brr(C.Bl,o,!0,!1,C.aR,C.jq,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jX,w)},
cZ(d){var x=0,w=A.n(y.H),v=this
var $async$cZ=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b82()?2:3
break
case 2:x=4
return A.d($.I0().cZ(0),$async$cZ)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cZ,w)},
tL(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tL=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ak(A.xQ(C.a1e,A.xP(null,null,C.a1e.geT(0))))
if(u.db)A.ak(A.xQ(C.xP,A.xP(null,null,C.xP.geT(0))))
if(!t.e){x=1
break}if(t.r===C.jq){x=1
break}x=3
return A.d($.I0().tL(),$async$tL)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tL,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.ha()
x=3
return A.d($.I0().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.xR.prototype={
Me(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.xR(w,v,f,u,t,s,r,k==null?x.w:k)},
br3(d,e){var x=null
return this.Me(x,x,x,x,d,x,e,x)},
brp(d,e,f,g,h,i){return this.Me(d,e,null,f,g,h,i,null)},
brr(d,e,f,g,h,i,j){return this.Me(null,d,e,f,g,h,i,j)},
bqO(d){var x=null
return this.Me(x,x,x,x,x,x,x,d)},
bqJ(d){var x=null
return this.Me(x,x,x,x,x,x,d,x)}}
B.ayZ.prototype={
t(d){var x=null,w=A.a([D.bKc],y.p)
w.push(A.h(C.k4.geT(0),x,x,x,x,C.a9T,x,x))
return A.jZ(A.bZ(A.x(w,C.u,C.h,C.J),x,x),C.am,!0)}}
B.bBW.prototype={
ZR(){var x,w,v=this,u=A.E(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("al<1,v>")
x=A.V(new A.al(x,new B.bBX(),w),w.i("b_.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["D<~>()","D<~>({announce:C})","D<~>(mE)","XC(N,tz,e?)","ch(N,xR,e?)","e(N,xR,e?)","~(M,c6)"])
B.cL2.prototype={
$1(d){return new H.Fy(I.yf,d,this.a)},
$S:1372}
B.cL_.prototype={
$1(d){return this.a.$0()},
$S:135}
B.cL0.prototype={
$1(d){return this.a.$0()},
$S:135}
B.cL1.prototype={
$1(d){return this.a.$0()},
$S:135}
B.b5E.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:141}
B.cbe.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aJ(0)
x.w=A.dh(C.ej,new B.cbd(x))},
$S:0}
B.cbd.prototype={
$0(){return this.a.D5(!0)},
$S:0}
B.cb8.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.cbb.prototype={
$0(){var x=this.a
return x.p(new B.cba(x))},
$S:0}
B.cba.prototype={
$0(){return this.a.d=!1},
$S:0}
B.cbc.prototype={
$0(){var x=this.a
return x.p(new B.cb9(x))},
$S:0}
B.cb9.prototype={
$0(){return this.a.d=!0},
$S:0}
B.cgN.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.cgO.prototype={
$0(){},
$S:0}
B.bWa.prototype={
$0(){return A.ao(this.a,!1).jh()},
$S:0}
B.bI7.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bI6())},
$S:60}
B.bI6.prototype={
$0(){},
$S:0}
B.bI5.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).e8(v)
u.z=v>3e7?x:C.lD}},
$S:0}
B.cqN.prototype={
$3(d,e,f){return D.ckR},
$S:z+3}
B.cqM.prototype={
$2(d,e){var x=null,w=this.a.gKn().x
w===$&&A.b()
return A.cf(x,A.y(x,x,C.r,C.ug,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:291}
B.cqO.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jq)return C.a9
x=t===C.abc
t=x?C.d4:C.e5
w=A.a5(999)
v=x?"Ligada":"Desligada"
return new A.Q(D.arQ,A.bj(u,!0,u,A.f1(!1,u,!0,A.y(u,A.L(A.a([D.aA1,A.y(u,A.h(v,u,u,u,u,A.aH(u,u,x?C.d5:C.cr,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.r,u,u,new A.R(t,u,u,w,u,u,C.z),u,u,u,C.dI,u,u,u)],y.p),C.u,C.h,C.l,0,u),C.r,u,F.kq,D.afW,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbCK(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a4,u),u)},
$S:z+4}
B.caL.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.ap2}x=e.c
if(x!=null){w=new B.ayZ(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jL(new B.caK(this.a,e))},
$S:z+5}
B.caK.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b7L(u,e)
v.a.toString
x=u.f
v=A.aj(1/0,e.a,e.b)
u=A.aj(1/0,e.c,e.d)
w=A.rT(A.Gj(A.DV(C.H,A.aG($.I0().avC(),x.b,x.a),C.r,C.bq),new A.af(v,u)),C.y,null)
return w},
$S:115}
B.biL.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1373}
B.biM.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xd(d)},
$S:72}
B.biN.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqJ(d))},
$S:1374}
B.biO.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqO(d))},
$S:113}
B.bBX.prototype={
$1(d){return d.c},
$S:1375};(function aliases(){var x=B.akQ.prototype
x.aPt=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.afq.prototype,"gD4",0,0,null,["$1$announce","$0"],["D5","kl"],1,0,0)
var t
w(t=B.ag3.prototype,"gD4","kl",0)
w(t,"gaTL","Qw",0)
w(B.abR.prototype,"gD4","kl",0)
v(B.agU.prototype,"gb8Q","DF",2)
u(B,"dN0","dv3",6)
w(t=B.a5f.prototype,"gbCK","tL",0)
w(t,"geF","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.M,[B.aw4,B.Ud,B.xR,B.bBW])
v(A.bv,[B.cL2,B.cL_,B.cL0,B.cL1,B.b5E,B.bI7,B.cqN,B.cqO,B.caL,B.biL,B.biM,B.biN,B.biO,B.bBX])
u(B.Js,A.eQ)
v(A.H,[B.afp,B.ag2,B.Vc,B.a5c])
v(A.Z,[B.aTM,B.aTR,B.aTV,B.aTK])
u(B.afq,B.aTM)
v(A.bU,[B.cbe,B.cbd,B.cb8,B.cbb,B.cba,B.cbc,B.cb9,B.cgN,B.cgO,B.bWa,B.bI6,B.bI5])
u(B.ag3,B.aTR)
v(A.G,[B.adI,B.Pr,B.aeB,B.acr,B.ahQ,B.aju,B.ajd,B.aGW,B.XC,B.ayZ])
u(B.abQ,A.dN)
u(B.aTq,A.dD)
u(B.abR,B.aTq)
u(B.akQ,B.aTV)
u(B.agU,B.akQ)
v(A.cL,[B.cqM,B.caK])
u(B.aFl,A.t_)
u(B.aq3,A.fm)
u(B.aJT,B.aTK)
u(B.a5f,A.d_)
x(B.aTq,A.eq)
x(B.aTM,A.eq)
x(B.aTR,A.eq)
x(B.aTV,A.eq)
w(B.akQ,A.i0)
x(B.aTK,A.eq)})()
A.bD(b.typeUniverse,JSON.parse('{"afp":{"H":[],"e":[],"f":[]},"ag2":{"H":[],"e":[],"f":[]},"abQ":{"H":[],"e":[],"f":[]},"Js":{"H":[],"e":[],"f":[]},"afq":{"Z":["afp"],"eq":[]},"ag3":{"Z":["ag2"],"eq":[]},"adI":{"G":[],"e":[],"f":[]},"Pr":{"G":[],"e":[],"f":[]},"aeB":{"G":[],"e":[],"f":[]},"acr":{"G":[],"e":[],"f":[]},"ahQ":{"G":[],"e":[],"f":[]},"aju":{"G":[],"e":[],"f":[]},"ajd":{"G":[],"e":[],"f":[]},"aGW":{"G":[],"e":[],"f":[]},"abR":{"Z":["abQ"],"eq":[]},"Vc":{"H":[],"e":[],"f":[]},"XC":{"G":[],"e":[],"f":[]},"agU":{"Z":["Vc"],"eq":[]},"aFl":{"aX":[]},"a5c":{"H":[],"e":[],"f":[]},"aJT":{"Z":["a5c"],"eq":[]},"a5f":{"d_":["xR"],"aX":[]},"ayZ":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cH"),x:x("D<~>"),k:x("r<kN>"),G:x("r<Ud>"),v:x("r<fZ>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(v,c,c?,v?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dS"),Y:x("Ud"),N:x("c"),n:x("ke<xR>"),J:x("ls<mE>"),q:x("dr"),z:x("@"),r:x("t<Ud>?"),g:x("t<@>?"),X:x("M?"),t:x("aw4?"),E:x("u9?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.afa=new A.dA(C.mU,C.ad,C.mU,C.ad)
D.afW=new A.R(null,null,D.afa,null,null,null,C.z)
D.cp9=new B.ajd("S\xf3 funciona na tua conta",!0,null)
D.ajd=new A.eP(C.H,null,null,D.cp9,null)
D.c4N=new A.O(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.caS=new A.F("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c4N,C.a3,null,null,null,null,null,null)
D.bKu=new A.Q(C.ib,D.caS,null)
D.ajh=new A.eP(C.H,null,null,D.bKu,null)
D.ap1=new A.nz(C.cr,!0,D.ajh,null)
D.ap2=new A.nz(C.am,!0,null,null)
D.aqn=new B.aq3(0,0,"noDuplicates")
D.aqo=new B.aq3(1,1,"normal")
D.pX=new A.ku(0.5,0.5,null,null,C.bc,null)
D.arQ=new A.a1(0,14,0,0)
D.cgj=new A.F("Lanterna",null,C.c1,null,null,null,null,null,null,null)
D.aA1=new A.bI(1,C.at,D.cgj,null)
D.cmw=new B.aeB("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bQ5=new B.Vc(420,!0,null,null)
D.bfd=x([D.cmw,C.S,D.bQ5],y.p)
D.bs0=x([C.tL],y.k)
D.cpQ=x([],y.k)
D.byP=x([],y.G)
D.bJ2=new A.K(16,2)
D.aCz=new A.b2(57911,"MaterialIcons",null,!1)
D.aCY=new A.b3(D.aCz,null,C.t,null,null,null)
D.bKc=new A.Q(C.N7,D.aCY,null)
D.cd_=new A.F("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.c1,null,null,null,null,null,null,null)
D.bKo=new A.Q(C.q4,D.cd_,null)
D.cha=new A.F("Sem marca\xe7\xf5es para hoje.",null,C.c1,null,null,null,null,null,null,null)
D.bKR=new A.Q(C.h2,D.cha,null)
D.clw=new B.aFl(null)
D.apY=new A.rZ(D.clw,null,C.aR,null,null)
D.bPt=new A.eT(0,0,0,0,null,null,D.apY,null)
D.yk=new A.b8(14,14)
D.bQP=new A.Y("Bilhete",!1)
D.bRg=new A.Y("Organizas",!1)
D.bRP=new A.Y("Por entrar",!1)
D.bSb=new A.Y("Sem bilhete pago",!1)
D.bXG=new A.kA(186,186,8,C.fy,0,null)
D.c98=new A.F("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.bZ_=new A.bH(D.c98,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.y,null)
D.c8a=new A.F("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.c1,C.a3,null,null,null,null,null,null)
D.cb0=new A.F("Entrada",null,C.hu,null,null,null,null,null,null,null)
D.cf5=new A.F("Sem liga\xe7\xe3o",null,C.L,null,null,null,null,null,null,null)
D.cfq=new A.F("\xc0 procura de um QR\u2026",null,C.jo,null,null,null,null,null,null,null)
D.cgW=new A.F("Um QR para todos os eventos",null,C.L,null,null,null,null,null,null,null)
D.ckI=new B.abQ(null)
D.ckR=new B.XC(null)
D.clh=new B.acr("D\xc1 ENTRADA EM",null)
D.cli=new B.acr("HOJE",null)
D.cmx=new B.aeB("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cnC=new B.afp(null)
D.cnS=new B.ag2(null)})()};
(a=>{a["t3FtncD4xDXwKlBaJnTg9za/rQs="]=a.current})($__dart_deferred_initializers__);