((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dUU(d){var x,w,v=A.aV("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fw(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aOU(w,x)},
cPJ(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cPJ=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.hI("partner_today",y.z),$async$cPJ)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.ag(o==null?C.aj:o)
while(o.q()){q=o.gD(o)
if(p.b(q)){n=J.i(q,"event")
n=A.p(n==null?"Evento":n)
m=A.y(J.i(q,"booking_number"))
l=A.ay(J.i(q,"people"))
l=l==null?null:C.l.G(l)
k=A.ay(J.i(q,"arrived"))
k=k==null?null:C.l.G(k)
if(k==null)k=0
J.bd(r,new A.aPn([k,n,m,l]))}}p=A.ay(J.i(s,"charged_cents"))
p=p==null?null:C.l.G(p)
if(p==null)p=0
o=A.ay(J.i(s,"charged_count"))
o=o==null?null:C.l.G(o)
if(o==null)o=0
v=new B.axA(r,p,o)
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
return A.m($async$cPJ,w)},
axA:function axA(d,e,f){this.a=d
this.b=e
this.c=f},
dCi(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
g=A.p(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cR(A.p(x==null?"":x))
w=A.y(j.h(d,"location"))
v=J.o(j.h(d,"role"),"organizer")
u=J.o(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.y(J.i(i,"status")):k
if(s){s=A.ay(J.i(i,"quantity"))
s=s==null?k:C.l.G(s)
if(s==null)s=1}else s=1
q=A.ay(j.h(d,"table"))
q=q==null?k:C.l.G(q)
p=j.h(d,"checked_in_at")
p=A.cR(A.p(p==null?"":p))
p=p==null?k:p.cZ()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.ag(j==null?C.aj:j)
while(j.q()){n=j.gD(j)
if(t.b(n)&&A.cR(A.p(J.i(n,"at")))!=null){m=J.a7(n)
l=m.h(n,"partner")
l=A.p(l==null?"Parceiro":l)
o.push(new A.aOH(A.de(A.p(m.h(n,"at"))).cZ(),l))}}return new B.UX(h,g,x,w,v,u,r,s,q,p,o)},
cPH(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cPH=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.hI("my_entries",y.z),$async$cPH)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ag(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bd(r,B.dCi(q))}v=r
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
return A.m($async$cPH,w)},
dUc(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbo().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cQU(w)
u=u.ch
u===$&&A.b()
return u.MQ(0,"entries-"+w,C.yY).OJ(new B.cQR(d),C.Hp,x.$1("user_id"),v,"event_checkins").OJ(new B.cQS(d),C.Hp,x.$1("user_id"),v,"booking_arrivals").OJ(new B.cQT(d),C.Hq,x.$1("buyer_id"),v,"event_tickets").Qx(0)},
UX:function UX(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cQU:function cQU(d){this.a=d},
cQR:function cQR(d){this.a=d},
cQS:function cQS(d){this.a=d},
cQT:function cQT(d){this.a=d},
dyR(){return new B.JX(null)},
dkK(d){return C.f.aP(C.k.k(A.hb(d)),2,"0")+":"+C.f.aP(C.k.k(A.fZ(d)),2,"0")},
JX:function JX(d){this.a=d},
b7y:function b7y(){},
agq:function agq(d){this.a=d},
agr:function agr(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
ce0:function ce0(d){this.a=d},
ce_:function ce_(d){this.a=d},
cdX:function cdX(d,e){this.a=d
this.b=e},
cdZ:function cdZ(d){this.a=d},
cdY:function cdY(d,e){this.a=d
this.b=e},
ah7:function ah7(d){this.a=d},
ah8:function ah8(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
ck8:function ck8(d,e){this.a=d
this.b=e},
ck9:function ck9(d){this.a=d},
aez:function aez(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bXb:function bXb(d){this.a=d},
afy:function afy(d,e){this.c=d
this.a=e},
aj0:function aj0(d,e){this.c=d
this.a=e},
akG:function akG(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ako:function ako(d,e,f){this.c=d
this.d=e
this.a=f},
aIr:function aIr(d,e){this.c=d
this.a=e},
acH:function acH(d){this.a=d},
acI:function acI(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bJI:function bJI(d){this.a=d},
bJH:function bJH(){},
bJG:function bJG(d,e){this.a=d
this.b=e},
aVa:function aVa(){},
aVw:function aVw(){},
aVB:function aVB(){},
VW:function VW(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ai4:function ai4(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.ec$=e
_.bG$=f
_.c=_.a=null},
cvp:function cvp(){},
cvo:function cvo(d,e){this.a=d
this.b=e},
cvq:function cvq(d){this.a=d},
Yi:function Yi(d){this.a=d},
aGS:function aGS(d){this.a=d},
aVF:function aVF(){},
am2:function am2(){},
art:function art(d,e,f){this.c=d
this.a=e
this.b=f},
dC8(d,e){},
a5X:function a5X(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aLv:function aLv(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cdz:function cdz(d){this.a=d},
cdy:function cdy(d,e){this.a=d
this.b=e},
aVu:function aVu(){},
dC5(d,e){var x=null,w=d===D.ar7?250:0
return new B.a6_(d,w,e,new A.lz(x,x,y.J),new B.ye(x,C.BO,x,!1,!1,C.aW,C.jB,1),$.ab())},
a6_:function a6_(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.X$=0
_.a0$=i
_.aF$=_.b7$=0},
bku:function bku(d){this.a=d},
bkv:function bkv(d){this.a=d},
bkw:function bkw(d){this.a=d},
bkx:function bkx(d){this.a=d},
ye:function ye(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aAw:function aAw(d){this.a=d},
bDu:function bDu(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bDv:function bDv(){}},D,F,E,G,H,I,K,L,M
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[13],B)
D=c[272]
F=c[84]
E=c[277]
G=c[274]
H=c[121]
I=c[227]
K=c[275]
L=c[273]
M=c[276]
B.axA.prototype={}
B.UX.prototype={}
B.JX.prototype={
ba(d,e){var x=y.E
return e.F(A.cD($.b8(),new B.b7y(),y.D,x),x)===C.dn?D.crM:D.crx}}
B.agq.prototype={
P(){return new B.agr()}}
B.agr.prototype={
af(){var x=this
x.ar()
$.aC.b1$.push(x)
x.kk()
x.r=B.dUc(new B.ce0(x))},
n(){var x,w,v=this
$.aC.iw(v)
x=v.w
if(x!=null)x.aL(0)
x=v.r
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yk(x)}v.a8()},
ni(d){if(d===C.eJ)this.kk()},
DG(d){return this.b8N(d)},
kk(){return this.DG(!1)},
b8N(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$DG=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.H(y.N,y.Y)
o=u.e
o=J.ag(o==null?D.bAa:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cPH(),$async$DG)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.cdX(u,s))
if(!d||s==null){x=1
break}for(o=J.ag(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga6(t).b:null}if(q!=null){p=u.c.O(y.q).f
o=A.f(q,null,null,null,null,null,null,null)
p.a3(new A.bI(o,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$DG,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gDF(),n=q.d,m=n?1:0
if(n)n=D.bgm
else{n=y.p
x=A.a([D.coi,C.jt,D.aeX,C.ax],n)
w=p==null
if(w&&!q.f)x.push(L.a9x)
else if(w)x.push(new B.aj0(o,null))
else if(J.dA(p))x.push(D.bLE)
else{w=A.a([],n)
for(v=A.cZ(p,0,y.Y),u=J.ag(v.a),t=v.b,v=new A.b9(u,t,A.v(v).i("b9<1>"));v.q();){s=v.c
s=s>=0?new A.T(t+s,u.gD(u)):A.ai(A.bF())
r=A.a([],n)
if(s.a>0)r.push(D.vd)
r.push(new B.aIr(s.b,null))
C.e.m(w,r)}C.e.m(x,w)}n=x}return new B.aez(o,D.by5,m,new B.cdZ(q),n,null)}}
B.ah7.prototype={
P(){return new B.ah8()}}
B.ah8.prototype={
af(){this.ar()
$.aC.b1$.push(this)
this.kk()},
n(){$.aC.iw(this)
this.a8()},
ni(d){if(d===C.eJ)this.kk()},
kk(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cPJ(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.ck8(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
Ri(){var x=0,w=A.n(y.H),v=this,u
var $async$Ri=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.af(u).ai("/cobrar",null,y.X),$async$Ri)
case 2:if(v.c!=null)v.kk()
return A.l(null,w)}})
return A.m($async$Ri,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gDF(),k=y.p,j=A.a([D.cqn,C.T,new B.VW(290,!1,l,n),C.jt,D.aeU,C.ax],k),i=m==null
if(i&&!o.e)j.push(G.a9u)
else if(i)j.push(new B.aj0(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bM7)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u].a
s=t[1]
r=A.a([],v)
q=t[2]
if(q!=null)r.push(q)
q=t[3]
if(q!=null)r.push(q===1?"1 pessoa":A.p(q)+" pessoas")
r=C.e.Z(r,", ")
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
t=p}C.e.m(i,A.a([D.vd,new B.akG(s,r,t,q>0,n,n)],k))}i.push(D.vd)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.akG("Cobrado hoje",k,n,!1,F.cP4(m.b),n))
i.push(D.vd)
C.e.m(j,i)}return new B.aez(l,D.byG,0,new B.ck9(o),j,n)}}
B.aez.prototype={
t(d){var x=this,w=null,v=A.aO(d,C.aU,y.w).w
return A.cr(w,C.bs,A.bJ(!0,A.By(A.d6(A.a([new A.N(C.iv,new A.d8(C.ba,w,w,A.j0(C.fw,!1,new B.bXb(d),"Voltar"),w),w),D.bMg,C.ac,new A.oy(x.d,x.e,x.f,20,!1,w),C.bg,new A.N(C.bL,A.w(x.r,C.C,C.h,C.j),w)],y.p),w,new A.Y(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a3,!1),!0,w)}}
B.afy.prototype={
t(d){var x=null
return A.f(this.c,x,x,x,x,C.J,x,x)}}
B.aj0.prototype={
t(d){var x=null
return new A.N(C.qJ,A.w(A.a([D.cb4,new A.ap(A.cW(C.tG,x,x,this.c,x,x),x)],y.p),C.t,C.h,C.j),x)}}
B.akG.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.f(x.c,w,w,w,w,C.a0,w,w)],v),t=x.d
if(t.length!==0)u.push(A.f(t,w,w,w,w,C.J,w,w))
v=A.a([A.V(A.w(u,C.G,C.h,C.j),1),C.af],v)
u=x.e
if(u!=null){t=x.f?$.aI:C.y
v.push(A.x(w,A.f(u,w,w,w,w,C.pv,w,w),C.p,t,w,w,w,w,w,C.dV,w,w,w))}u=x.r
if(u!=null)v.push(A.f(u,w,w,w,w,C.a0,w,w))
return new A.N(C.cm,A.F(v,C.t,C.h,C.j,0,w),w)}}
B.ako.prototype={
t(d){var x=null,w=this.d?$.aI:C.y
return A.x(x,A.f(this.c,x,x,x,x,C.pv,x,x),C.p,w,x,x,x,x,x,C.dV,x,x,x)}}
B.aIr.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.cd[A.dT(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.p(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.Z(k,", ")
k=m.z
t=k.length===0?n:C.e.ga6(k)
k=m.y
if(k!=null)s=new A.T("Entrou \xe0s "+B.dkK(k),!0)
else if(t!=null){k=new A.T("Chegou \xe0s "+B.dkK(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bU7
else if(x)k=D.bSU
else k=m.f?D.bSo:D.bTG
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.x(C.H,j?D.aEy:A.w(A.a([A.f(""+A.aw(l),n,n,n,n,D.c54,n,n),C.aB,A.f(C.aX[A.aj(l)-1].toUpperCase(),n,n,n,n,C.pC,n,n)],y.p),C.t,C.h,C.I),C.p,C.ah,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.f(m.b,n,n,n,n,C.a0,n,n)],x)
if(u.length!==0)w.push(new A.N(K.O_,A.f(u,n,n,n,n,C.J,n,n),n))
return new A.N(C.cD,A.F(A.a([k,C.dk,A.V(A.w(w,C.G,C.h,C.j),1),C.af,new B.ako(o,q,n)],x),C.t,C.h,C.j,0,n),n)}}
B.acH.prototype={
P(){return new B.acI(new A.aa(Date.now(),0,!1),C.m4)}}
B.acI.prototype={
af(){var x=this
x.ar()
$.aC.b1$.push(x)
x.kk()
x.as=A.q8(C.hV,new B.bJI(x))},
n(){var x,w=this
$.aC.iw(w)
x=w.Q
if(x!=null)x.aL(0)
x=w.as
if(x!=null)x.aL(0)
w.a8()},
ni(d){var x
if(d===C.eJ)this.kk()
else if(d===C.nn){x=this.Q
if(x!=null)x.aL(0)}},
kk(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aL(0)
x=3
return A.d(A.aXB(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bJG(u,t))
s=t==null?null:t.b
if(s==null)s=C.kR
u.Q=A.dj(s,u.gDF())
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gR().F($.b8(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.ce(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.l.eE(C.k.aO(x,1000)/1000)
u=C.l.ad(C.k.aO(x,1000)/C.k.aO(q.z.a,1000),0,1)
t=C.l.ad(A.aO(d,C.dN,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.F(A.a([new A.cf(x,52,s,!1,!0,p),C.a7,A.V(A.w(A.a([A.f(w,1,C.N,p,p,C.bY,p,p),D.ckq],r),C.G,C.h,C.j),1)],r),C.t,C.h,C.j,0,p)
m=!m
if(m)x=A.bs6(C.u,A.jX("/q/"+n.a),C.yO,C.yP,C.a3,"C\xf3digo QR da conta",t)
else x=q.x?A.BS(0,t,0,t):A.c2(A.w(A.a([C.aEJ,C.ax,D.ciu,new A.ap(A.cW(C.tG,p,p,q.gDF(),p,p),p)],r),C.t,C.h,C.I),p,p)
x=A.a([s,C.bg,A.c2(A.aB(x,t,t),p,p)],r)
if(m)C.e.m(x,A.a([C.br,A.x(C.ba,A.atb(C.H,A.x(p,p,C.p,C.nM,p,p,p,p,p,p,p,p,p),p,u),C.p,C.bf,p,p,p,4,p,p,p,p,p),C.M,A.F(A.a([A.V(A.f("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c8x,p,p),1),D.ct5],r),C.t,C.h,C.j,0,p)],r))
return A.w(x,C.C,C.h,C.j)}}
B.aVa.prototype={}
B.aVw.prototype={}
B.aVB.prototype={}
B.VW.prototype={
P(){return new B.ai4(B.dC5(D.ar6,D.bt9),null,null)}}
B.ai4.prototype={
gLa(){var x,w=this,v=w.e
if(v===$){x=A.cx(null,M.NM,null,null,w)
w.e!==$&&A.b0()
w.e=x
v=x}return v},
af(){this.ar()
$.aC.b1$.push(this)},
c_(){var x,w,v=this
v.dL()
x=v.c
x.toString
if(A.aO(x,null,y.w).w.ax)v.gLa().d_(0)
else{x=v.gLa()
w=x.r
if(!(w!=null&&w.a!=null))x.aDI(0,!0)}},
ni(d){if(this.f)return
if(d===C.eJ)this.d.jC(0)
else if(d===C.nn)this.d.d_(0)},
n(){var x=this
$.aC.iw(x)
x.gLa().n()
x.d.n()
x.aR6()},
Ee(d){return this.baK(d)},
baK(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$Ee=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dUU(t)
if(p==null){s=u.c.O(y.q).f
s.YI()
s.a3(D.c0l)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.d_(0),$async$Ee)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.af(r).ai(m,null,y.X),$async$Ee)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jC(0),$async$Ee)
case 5:case 1:return A.l(v,w)}})
return A.m($async$Ee,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a2(16),s=x.d,r=y.p,q=A.c2(A.aB(A.bu(C.an,A.a([D.bQR,A.eZ(x.gLa(),new B.cvo(x,u),w)],r),C.x,C.ay,w),u,u),w,w),p=A.a2(999)
r=A.a([A.hV(t,A.aB(A.bu(C.an,A.a([C.hj,new B.a5X(s,x.gbaJ(),new B.cvp(),w),q,A.c9(16,A.c2(A.x(w,D.ciU,C.p,w,w,new A.R(C.u,w,A.aX(C.bf,1),p,w,w,C.z),w,w,w,C.dV,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.da,w),v,w))],r)
if(x.a.d)r.push(new A.jz(s,new B.cvq(x),w,w,y.n))
return A.w(r,C.C,C.h,C.j)}}
B.Yi.prototype={
t(d){return D.apE}}
B.aGS.prototype={
b_(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aE(),m=A.bb()
m.r=C.u.gu(0)
m.b=C.bM
m.c=4
m.d=C.jv
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cM(n,C.aO,o,o,A.a([],v))
u.ap(new A.fb(2,44))
u.ap(new A.cV(2,16))
u.AC(D.bKf,C.ll)
u.ap(new A.cV(44,2))
d.dG(u,m)
u=new A.cM(n,C.aO,o,o,A.a([],v))
t=x-44
u.ap(new A.fb(t,2))
s=x-16
u.ap(new A.cV(s,2))
r=x-2
u.AC(new A.M(r,16),C.ll)
u.ap(new A.cV(r,44))
d.dG(u,m)
u=new A.cM(n,C.aO,o,o,A.a([],v))
q=w-44
u.ap(new A.fb(r,q))
p=w-16
u.ap(new A.cV(r,p))
r=w-2
u.AC(new A.M(s,r),C.ll)
u.ap(new A.cV(t,r))
d.dG(u,m)
v=new A.cM(n,C.aO,o,o,A.a([],v))
v.ap(new A.fb(44,r))
v.ap(new A.cV(16,r))
v.AC(new A.M(2,p),C.ll)
v.ap(new A.cV(2,q))
d.dG(v,m)},
e3(d){return!1}}
B.aVF.prototype={}
B.am2.prototype={
n(){var x=this,w=x.bG$
if(w!=null)w.a1(0,x.gh4())
x.bG$=null
x.a8()},
bU(){this.cw()
this.cS()
this.h5()}}
B.art.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a5X.prototype={
P(){return new B.aLv()}}
B.aLv.prototype={
b9B(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.jz(x,new B.cdz(this),null,null,y.n)},
YS(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$YS=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hf(t,A.v(t).i("hf<1>")).Z5(s.d,!1,B.dUw())
x=2
return A.d(u.jC(0),$async$YS)
case 2:return A.l(null,w)}})
return A.m($async$YS,w)},
Nt(){var x=0,w=A.n(y.H),v=this,u
var $async$Nt=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aL(0)
x=2
return A.d(y.r.b(u)?u:A.dX(u,y.H),$async$Nt)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.d_(0),$async$Nt)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$Nt,w)},
af(){var x,w=this
w.ar()
x=w.a.c
w.d!==$&&A.bE()
w.d=x
w.YS()},
n(){this.a8()
this.Nt()},
ni(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.ym}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jC(0)
break
case 2:w.d_(0)
break}}}
B.aVu.prototype={}
B.a6_.prototype={
bkz(){var x=this
x.CW=$.Iw().gawN().Z5(new B.bku(x),!1,new B.bkv(x))
x.cx=$.Iw().gaEh().le(new B.bkw(x))
x.cy=$.Iw().gaFn().le(new B.bkx(x))},
b9W(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aL(0)
w=x.cx
if(w!=null)w.aL(0)
w=x.cy
if(w!=null)w.aL(0)
x.cy=x.cx=x.CW=null
w=x.a
x.su(0,w.bts(!1,w.r===C.jB?C.jB:C.ac7))
return!0},
jC(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jC=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.yd(C.yl,A.yc(null,null,C.yl.geu(0))))
if(s.a.e){x=1
break}r=C.BO
q=new B.bDu(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bkz()
x=7
return A.d($.Iw().ln(0,q),$async$jC)
case 7:p=f
if(!s.db)s.su(0,s.a.btO(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tL){o=m
if(!s.db)s.su(0,s.a.btQ(C.BO,o,!0,!1,C.aW,C.jB,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jC,w)},
d_(d){var x=0,w=A.n(y.H),v=this
var $async$d_=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b9W()?2:3
break
case 2:x=4
return A.d($.Iw().d_(0),$async$d_)
case 4:case 3:return A.l(null,w)}})
return A.m($async$d_,w)},
tQ(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tQ=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ai(A.yd(C.a23,A.yc(null,null,C.a23.geu(0))))
if(u.db)A.ai(A.yd(C.yl,A.yc(null,null,C.yl.geu(0))))
if(!t.e){x=1
break}if(t.r===C.jB){x=1
break}x=3
return A.d($.Iw().tQ(),$async$tQ)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tQ,w)},
n(){var x=0,w=A.n(y.H),v,u=this
var $async$n=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.hg()
x=3
return A.d($.Iw().n(),$async$n)
case 3:case 1:return A.l(v,w)}})
return A.m($async$n,w)}}
B.ye.prototype={
N5(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.ye(w,v,f,u,t,s,r,k==null?x.w:k)},
bts(d,e){var x=null
return this.N5(x,x,x,x,d,x,e,x)},
btO(d,e,f,g,h,i){return this.N5(d,e,null,f,g,h,i,null)},
btQ(d,e,f,g,h,i,j){return this.N5(null,d,e,f,g,h,i,j)},
btc(d){var x=null
return this.N5(x,x,x,x,x,x,x,d)},
bt6(d){var x=null
return this.N5(x,x,x,x,x,x,d,x)}}
B.aAw.prototype={
t(d){var x=null,w=A.a([D.bLm],y.p)
w.push(A.f(C.kd.geu(0),x,x,x,x,C.aaR,x,x))
return A.jI(A.c2(A.w(w,C.t,C.h,C.I),x,x),C.as,!0)}}
B.bDu.prototype={
a_H(){var x,w,v=this,u=A.H(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("an<1,u>")
x=A.W(new A.an(x,new B.bDv(),w),w.i("aQ.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:B})","E<~>(mQ)","Yi(K,tL,e?)","cp(K,ye,e?)","e(K,ye,e?)","~(O,cj)"])
B.cQU.prototype={
$1(d){return new H.G1(I.yJ,d,this.a)},
$S:1440}
B.cQR.prototype={
$1(d){return this.a.$0()},
$S:157}
B.cQS.prototype={
$1(d){return this.a.$0()},
$S:157}
B.cQT.prototype={
$1(d){return this.a.$0()},
$S:157}
B.b7y.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:121}
B.ce0.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aL(0)
x.w=A.dj(C.e6,new B.ce_(x))},
$S:0}
B.ce_.prototype={
$0(){return this.a.DG(!0)},
$S:0}
B.cdX.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.cdZ.prototype={
$1(d){var x=this.a
return x.p(new B.cdY(x,d))},
$S:11}
B.cdY.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.ck8.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.ck9.prototype={
$1(d){if(d===1)this.a.Ri()},
$S:11}
B.bXb.prototype={
$0(){return A.hQ(this.a,!1)},
$S:0}
B.bJI.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bJH())},
$S:55}
B.bJH.prototype={
$0(){},
$S:0}
B.bJG.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).dv(v)
u.z=v>3e7?x:C.m4}},
$S:0}
B.cvp.prototype={
$3(d,e,f){return D.cox},
$S:z+3}
B.cvo.prototype={
$2(d,e){var x=null,w=this.a.gLa().x
w===$&&A.b()
return A.c9(x,A.x(x,x,C.p,C.nM,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:220}
B.cvq.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jB)return C.a8
x=t===C.ac8
t=x?C.dR:C.eO
w=A.a2(999)
v=x?"Ligada":"Desligada"
return new A.N(D.asy,A.br(u,!0,u,A.fx(!1,u,!0,A.x(u,A.F(A.a([D.aAT,A.x(u,A.f(v,u,u,u,u,A.aJ(u,u,x?C.dT:C.c9,u,u,u,u,u,u,u,u,12,u,u,C.D,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.p,u,u,new A.R(t,u,u,w,u,u,C.z),u,u,u,C.dV,u,u,u)],y.p),C.t,C.h,C.j,0,u),C.p,u,C.iW,E.Li,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbFj(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.ab,u),u)},
$S:z+4}
B.cdz.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.apF}x=e.c
if(x!=null){w=new B.aAw(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jq(new B.cdy(this.a,e))},
$S:z+5}
B.cdy.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b9B(u,e)
v.a.toString
x=u.f
v=A.ak(1/0,e.a,e.b)
u=A.ak(1/0,e.c,e.d)
w=A.qE(A.GL(A.tn(C.H,A.aB($.Iw().awS(),x.b,x.a),C.p,C.bh),new A.ah(v,u)),C.x,null)
return w},
$S:100}
B.bku.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1441}
B.bkv.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xn(d)},
$S:75}
B.bkw.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bt6(d))},
$S:1442}
B.bkx.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.btc(d))},
$S:77}
B.bDv.prototype={
$1(d){return d.c},
$S:1443};(function aliases(){var x=B.am2.prototype
x.aR6=x.n})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.agr.prototype,"gDF",0,0,null,["$1$announce","$0"],["DG","kk"],1,0,0)
w(B.ah8.prototype,"gDF","kk",0)
w(B.acI.prototype,"gDF","kk",0)
v(B.ai4.prototype,"gbaJ","Ee",2)
u(B,"dUw","dC8",6)
var t
w(t=B.a6_.prototype,"gbFj","tQ",0)
w(t,"geJ","n",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.O,[B.axA,B.UX,B.ye,B.bDu])
v(A.bz,[B.cQU,B.cQR,B.cQS,B.cQT,B.b7y,B.cdZ,B.ck9,B.bJI,B.cvp,B.cvq,B.cdz,B.bku,B.bkv,B.bkw,B.bkx,B.bDv])
u(B.JX,A.eT)
v(A.I,[B.agq,B.ah7,B.VW,B.a5X])
v(A.Z,[B.aVw,B.aVB,B.aVF,B.aVu])
u(B.agr,B.aVw)
v(A.bQ,[B.ce0,B.ce_,B.cdX,B.cdY,B.ck8,B.bXb,B.bJH,B.bJG])
u(B.ah8,B.aVB)
v(A.G,[B.aez,B.afy,B.aj0,B.akG,B.ako,B.aIr,B.Yi,B.aAw])
u(B.acH,A.dI)
u(B.aVa,A.dB)
u(B.acI,B.aVa)
u(B.am2,B.aVF)
u(B.ai4,B.am2)
v(A.cy,[B.cvo,B.cdy])
u(B.aGS,A.va)
u(B.art,A.fn)
u(B.aLv,B.aVu)
u(B.a6_,A.d7)
x(B.aVa,A.ew)
x(B.aVw,A.ew)
x(B.aVB,A.ew)
x(B.aVF,A.ew)
w(B.am2,A.i2)
x(B.aVu,A.ew)})()
A.bD(b.typeUniverse,JSON.parse('{"agq":{"I":[],"e":[],"h":[]},"ah7":{"I":[],"e":[],"h":[]},"acH":{"I":[],"e":[],"h":[]},"JX":{"I":[],"e":[],"h":[]},"agr":{"Z":["agq"],"ew":[]},"ah8":{"Z":["ah7"],"ew":[]},"aez":{"G":[],"e":[],"h":[]},"afy":{"G":[],"e":[],"h":[]},"aj0":{"G":[],"e":[],"h":[]},"akG":{"G":[],"e":[],"h":[]},"ako":{"G":[],"e":[],"h":[]},"aIr":{"G":[],"e":[],"h":[]},"acI":{"Z":["acH"],"ew":[]},"VW":{"I":[],"e":[],"h":[]},"Yi":{"G":[],"e":[],"h":[]},"ai4":{"Z":["VW"],"ew":[]},"aGS":{"b_":[]},"a5X":{"I":[],"e":[],"h":[]},"aLv":{"Z":["a5X"],"ew":[]},"a6_":{"d7":["ye"],"b_":[]},"aAw":{"G":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{D:x("cF"),r:x("E<~>"),k:x("r<kQ>"),x:x("r<eP>"),G:x("r<UX>"),v:x("r<fY>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(u,c,c?,u?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dK"),Y:x("UX"),N:x("c"),n:x("jz<ye>"),J:x("lz<mQ>"),q:x("di"),z:x("@"),t:x("t<UX>?"),g:x("t<@>?"),X:x("O?"),u:x("axA?"),E:x("rH?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aeU=new A.lN("Hoje",22,null)
D.aeX=new A.lN("D\xe1 entrada em",22,null)
D.c7z=new A.P(!0,C.u,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cdY=new A.C("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c7z,C.a4,null,null,null,null,null,null)
D.bLK=new A.N(C.ix,D.cdY,null)
D.ak9=new A.eq(C.H,null,null,D.bLK,null)
D.apE=new A.lQ(C.c9,!0,D.ak9,null)
D.apF=new A.lQ(C.as,!0,null,null)
D.ar6=new B.art(0,0,"noDuplicates")
D.ar7=new B.art(1,1,"normal")
D.vd=new A.k1(0.5,0.5,null,null,C.bf,null)
D.asy=new A.Y(0,14,0,0)
D.cjM=new A.C("Lanterna",null,C.bW,null,null,null,null,null,null,null)
D.aAT=new A.bs(1,C.ak,D.cjM,null)
D.aEy=new A.aY(C.l3,22,C.y,null,null,null)
D.cqm=new B.afy("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bRt=new B.VW(420,!0,null,null)
D.bgm=x([D.cqm,C.T,D.bRt],y.p)
D.bt9=x([C.ub],y.k)
D.aJm=new A.eP("O meu QR",0)
D.QG=new A.eP("Scannear",0)
D.by5=x([D.aJm,D.QG],y.x)
D.aJj=new A.eP("Cobrar",0)
D.byG=x([D.QG,D.aJj],y.x)
D.ctP=x([],y.k)
D.bAa=x([],y.G)
D.bKf=new A.M(16,2)
D.aDg=new A.b5(57911,"MaterialIcons",null,!1)
D.aDF=new A.aY(D.aDg,null,C.u,null,null,null)
D.bLm=new A.N(C.NX,D.aDF,null)
D.cgh=new A.C("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bW,null,null,null,null,null,null,null)
D.bLE=new A.N(C.qJ,D.cgh,null)
D.ckI=new A.C("Sem marca\xe7\xf5es para hoje.",null,C.bW,null,null,null,null,null,null,null)
D.bM7=new A.N(C.cD,D.ckI,null)
D.ce5=new A.C("Entrada",null,C.hN,null,null,null,null,null,null,null)
D.bMg=new A.N(E.Or,D.ce5,null)
D.cpm=new B.aGS(null)
D.aqG=new A.td(D.cpm,null,C.aW,null,null)
D.bQR=new A.eA(0,0,0,0,null,null,D.aqG,null)
D.bSo=new A.T("Bilhete",!1)
D.bSU=new A.T("Organizas",!1)
D.bTG=new A.T("Por entrar",!1)
D.bU7=new A.T("Sem bilhete pago",!1)
D.ccd=new A.C("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c0l=new A.bI(D.ccd,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.x,null)
D.c54=new A.P(!0,C.y,null,null,null,null,20,C.D,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c8x=new A.P(!0,C.Z,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.cF,null,null)
D.cb4=new A.C("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bW,C.a4,null,null,null,null,null,null)
D.ciu=new A.C("Sem liga\xe7\xe3o",null,C.J,null,null,null,null,null,null,null)
D.ciU=new A.C("\xc0 procura de um QR\u2026",null,C.ig,null,null,null,null,null,null,null)
D.ckq=new A.C("Um QR para todos os eventos",null,C.J,null,null,null,null,null,null,null)
D.coi=new B.acH(null)
D.cox=new B.Yi(null)
D.cqn=new B.afy("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.crx=new B.agq(null)
D.crM=new B.ah7(null)
D.ct5=new B.ako("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["JWdnv7rlc6LekzkSJxp4a4d0fSo="]=a.current})($__dart_deferred_initializers__);