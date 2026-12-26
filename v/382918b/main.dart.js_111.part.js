((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dUj(d){var x,w,v=A.aV("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fw(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aOI(w,x)},
cPn(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cPn=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.hI("partner_today",y.z),$async$cPn)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.ag(o==null?C.aj:o)
while(o.q()){q=o.gD(o)
if(p.b(q)){n=J.i(q,"event")
n=A.o(n==null?"Evento":n)
m=A.y(J.i(q,"booking_number"))
l=A.ay(J.i(q,"people"))
l=l==null?null:C.l.G(l)
k=A.ay(J.i(q,"arrived"))
k=k==null?null:C.l.G(k)
if(k==null)k=0
J.bc(r,new A.aPb([k,n,m,l]))}}p=A.ay(J.i(s,"charged_cents"))
p=p==null?null:C.l.G(p)
if(p==null)p=0
o=A.ay(J.i(s,"charged_count"))
o=o==null?null:C.l.G(o)
if(o==null)o=0
v=new B.axm(r,p,o)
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
return A.m($async$cPn,w)},
axm:function axm(d,e,f){this.a=d
this.b=e
this.c=f},
dBM(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d),i=j.h(d,"ticket"),h=A.o(j.h(d,"event_id")),g=j.h(d,"event")
g=A.o(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cR(A.o(x==null?"":x))
w=A.y(j.h(d,"location"))
v=J.p(j.h(d,"role"),"organizer")
u=J.p(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.y(J.i(i,"status")):k
if(s){s=A.ay(J.i(i,"quantity"))
s=s==null?k:C.l.G(s)
if(s==null)s=1}else s=1
q=A.ay(j.h(d,"table"))
q=q==null?k:C.l.G(q)
p=j.h(d,"checked_in_at")
p=A.cR(A.o(p==null?"":p))
p=p==null?k:p.cZ()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.ag(j==null?C.aj:j)
while(j.q()){n=j.gD(j)
if(t.b(n)&&A.cR(A.o(J.i(n,"at")))!=null){m=J.a7(n)
l=m.h(n,"partner")
l=A.o(l==null?"Parceiro":l)
o.push(new A.aOv(A.d6(A.o(m.h(n,"at"))).cZ(),l))}}return new B.US(h,g,x,w,v,u,r,s,q,p,o)},
cPl(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cPl=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.hI("my_entries",y.z),$async$cPl)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ag(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bc(r,B.dBM(q))}v=r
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
return A.m($async$cPl,w)},
dTC(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbo().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cQy(w)
u=u.ch
u===$&&A.b()
return u.ML(0,"entries-"+w,C.yS).OE(new B.cQv(d),C.Hm,x.$1("user_id"),v,"event_checkins").OE(new B.cQw(d),C.Hm,x.$1("user_id"),v,"booking_arrivals").OE(new B.cQx(d),C.Hn,x.$1("buyer_id"),v,"event_tickets").Qs(0)},
US:function US(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cQy:function cQy(d){this.a=d},
cQv:function cQv(d){this.a=d},
cQw:function cQw(d){this.a=d},
cQx:function cQx(d){this.a=d},
dyk(){return new B.JR(null)},
dkc(d){return C.f.aP(C.k.k(A.fZ(d)),2,"0")+":"+C.f.aP(C.k.k(A.fH(d)),2,"0")},
JR:function JR(d){this.a=d},
b7r:function b7r(){},
agk:function agk(d){this.a=d},
agl:function agl(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
cdJ:function cdJ(d){this.a=d},
cdI:function cdI(d){this.a=d},
cdF:function cdF(d,e){this.a=d
this.b=e},
cdH:function cdH(d){this.a=d},
cdG:function cdG(d,e){this.a=d
this.b=e},
ah1:function ah1(d){this.a=d},
ah2:function ah2(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
ck4:function ck4(d,e){this.a=d
this.b=e},
ck5:function ck5(d){this.a=d},
aer:function aer(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bWU:function bWU(d){this.a=d},
afr:function afr(d,e){this.c=d
this.a=e},
aiT:function aiT(d,e){this.c=d
this.a=e},
aky:function aky(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
akg:function akg(d,e,f){this.c=d
this.d=e
this.a=f},
aIc:function aIc(d,e){this.c=d
this.a=e},
acB:function acB(d){this.a=d},
acC:function acC(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bJC:function bJC(d){this.a=d},
bJB:function bJB(){},
bJA:function bJA(d,e){this.a=d
this.b=e},
aV_:function aV_(){},
aVl:function aVl(){},
aVq:function aVq(){},
VQ:function VQ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ahX:function ahX(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.ec$=e
_.bG$=f
_.c=_.a=null},
cv0:function cv0(){},
cv_:function cv_(d,e){this.a=d
this.b=e},
cv1:function cv1(d){this.a=d},
Yb:function Yb(d){this.a=d},
aGE:function aGE(d){this.a=d},
aVu:function aVu(){},
alV:function alV(){},
arg:function arg(d,e,f){this.c=d
this.a=e
this.b=f},
dBC(d,e){},
a5Q:function a5Q(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aLf:function aLf(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cdh:function cdh(d){this.a=d},
cdg:function cdg(d,e){this.a=d
this.b=e},
aVj:function aVj(){},
dBz(d,e){var x=null,w=d===D.ar5?250:0
return new B.a5T(d,w,e,new A.lA(x,x,y.J),new B.ya(x,C.BK,x,!1,!1,C.aW,C.jB,1),$.ac())},
a5T:function a5T(d,e,f,g,h,i){var _=this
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
bkp:function bkp(d){this.a=d},
bkq:function bkq(d){this.a=d},
bkr:function bkr(d){this.a=d},
bks:function bks(d){this.a=d},
ya:function ya(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aAi:function aAi(d){this.a=d},
bDo:function bDo(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bDp:function bDp(){}},D,F,E,G,H,I,K,L,M
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[13],B)
D=c[272]
F=c[84]
E=c[277]
G=c[274]
H=c[124]
I=c[227]
K=c[275]
L=c[273]
M=c[276]
B.axm.prototype={}
B.US.prototype={}
B.JR.prototype={
b8(d,e){var x=y.E
return e.F(A.cB($.b8(),new B.b7r(),y.D,x),x)===C.dp?D.crA:D.crk}}
B.agk.prototype={
P(){return new B.agl()}}
B.agl.prototype={
af(){var x=this
x.ar()
$.aC.b0$.push(x)
x.kk()
x.r=B.dTC(new B.cdJ(x))},
m(){var x,w,v=this
$.aC.iw(v)
x=v.w
if(x!=null)x.aL(0)
x=v.r
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yf(x)}v.a8()},
nh(d){if(d===C.eJ)this.kk()},
DB(d){return this.b8H(d)},
kk(){return this.DB(!1)},
b8H(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$DB=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.H(y.N,y.Y)
o=u.e
o=J.ag(o==null?D.bA1:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cPl(),$async$DB)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.cdF(u,s))
if(!d||s==null){x=1
break}for(o=J.ag(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga6(t).b:null}if(q!=null){p=u.c.O(y.q).f
o=A.f(q,null,null,null,null,null,null,null)
p.a3(new A.bJ(o,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$DB,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gDA(),n=q.d,m=n?1:0
if(n)n=D.bge
else{n=y.p
x=A.a([D.co5,C.jt,D.aeT,C.ax],n)
w=p==null
if(w&&!q.f)x.push(L.a9r)
else if(w)x.push(new B.aiT(o,null))
else if(J.dw(p))x.push(D.bLv)
else{w=A.a([],n)
for(v=A.cZ(p,0,y.Y),u=J.ag(v.a),t=v.b,v=new A.b9(u,t,A.v(v).i("b9<1>"));v.q();){s=v.c
s=s>=0?new A.T(t+s,u.gD(u)):A.ai(A.bF())
r=A.a([],n)
if(s.a>0)r.push(D.v9)
r.push(new B.aIc(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.aer(o,D.bxY,m,new B.cdH(q),n,null)}}
B.ah1.prototype={
P(){return new B.ah2()}}
B.ah2.prototype={
af(){this.ar()
$.aC.b0$.push(this)
this.kk()},
m(){$.aC.iw(this)
this.a8()},
nh(d){if(d===C.eJ)this.kk()},
kk(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cPn(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.ck4(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
Rd(){var x=0,w=A.n(y.H),v=this,u
var $async$Rd=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ad(u).ag("/cobrar",null,y.X),$async$Rd)
case 2:if(v.c!=null)v.kk()
return A.l(null,w)}})
return A.m($async$Rd,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gDA(),k=y.p,j=A.a([D.cqa,C.V,new B.VQ(290,!1,l,n),C.jt,D.aeQ,C.ax],k),i=m==null
if(i&&!o.e)j.push(G.a9o)
else if(i)j.push(new B.aiT(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bLX)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u].a
s=t[1]
r=A.a([],v)
q=t[2]
if(q!=null)r.push(q)
q=t[3]
if(q!=null)r.push(q===1?"1 pessoa":A.o(q)+" pessoas")
r=C.e.Z(r,", ")
q=t[3]
if(q!=null){t=t[0]
q=A.o(q)
q=t>0?""+t+" de "+q+" chegaram":"0 de "+q
p=q
q=t
t=p}else{t=t[0]
q=t===1?"1 chegou":""+t+" chegaram"
p=q
q=t
t=p}C.e.n(i,A.a([D.v9,new B.aky(s,r,t,q>0,n,n)],k))}i.push(D.v9)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.aky("Cobrado hoje",k,n,!1,F.cOI(m.b),n))
i.push(D.v9)
C.e.n(j,i)}return new B.aer(l,D.byy,0,new B.ck5(o),j,n)}}
B.aer.prototype={
t(d){var x=this,w=null,v=A.aO(d,C.aU,y.w).w
return A.cE(w,C.br,A.bK(!0,A.Bu(A.d7(A.a([new A.N(C.iv,new A.df(C.bc,w,w,A.iY(C.fz,!1,new B.bWU(d),"Voltar"),w),w),D.bM6,C.ae,new A.nV(x.d,x.e,x.f,20,!1,w),C.bk,new A.N(C.bL,A.w(x.r,C.C,C.h,C.j),w)],y.p),w,new A.Y(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a2,!1),!0,w)}}
B.afr.prototype={
t(d){var x=null
return A.f(this.c,x,x,x,x,C.J,x,x)}}
B.aiT.prototype={
t(d){var x=null
return new A.N(C.qG,A.w(A.a([D.caV,new A.ap(A.cW(C.tB,x,x,this.c,x,x),x)],y.p),C.t,C.h,C.j),x)}}
B.aky.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.f(x.c,w,w,w,w,C.a3,w,w)],v),t=x.d
if(t.length!==0)u.push(A.f(t,w,w,w,w,C.J,w,w))
v=A.a([A.W(A.w(u,C.G,C.h,C.j),1),C.af],v)
u=x.e
if(u!=null){t=x.f?$.aI:C.y
v.push(A.x(w,A.f(u,w,w,w,w,C.pt,w,w),C.q,t,w,w,w,w,w,C.dT,w,w,w))}u=x.r
if(u!=null)v.push(A.f(u,w,w,w,w,C.a3,w,w))
return new A.N(C.cm,A.G(v,C.t,C.h,C.j,0,w),w)}}
B.akg.prototype={
t(d){var x=null,w=this.d?$.aI:C.y
return A.x(x,A.f(this.c,x,x,x,x,C.pt,x,x),C.q,w,x,x,x,x,x,C.dT,x,x,x)}}
B.aIc.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.cd[A.dW(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.o(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.Z(k,", ")
k=m.z
t=k.length===0?n:C.e.ga6(k)
k=m.y
if(k!=null)s=new A.T("Entrou \xe0s "+B.dkc(k),!0)
else if(t!=null){k=new A.T("Chegou \xe0s "+B.dkc(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bTX
else if(x)k=D.bSJ
else k=m.f?D.bSd:D.bTv
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.x(C.H,j?D.aEu:A.w(A.a([A.f(""+A.aw(l),n,n,n,n,D.c4Y,n,n),C.aC,A.f(C.b_[A.ak(l)-1].toUpperCase(),n,n,n,n,C.pA,n,n)],y.p),C.t,C.h,C.I),C.q,C.ah,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.f(m.b,n,n,n,n,C.a3,n,n)],x)
if(u.length!==0)w.push(new A.N(K.NU,A.f(u,n,n,n,n,C.J,n,n),n))
return new A.N(C.cH,A.G(A.a([k,C.dl,A.W(A.w(w,C.G,C.h,C.j),1),C.af,new B.akg(o,q,n)],x),C.t,C.h,C.j,0,n),n)}}
B.acB.prototype={
P(){return new B.acC(new A.aa(Date.now(),0,!1),C.m2)}}
B.acC.prototype={
af(){var x=this
x.ar()
$.aC.b0$.push(x)
x.kk()
x.as=A.q8(C.hV,new B.bJC(x))},
m(){var x,w=this
$.aC.iw(w)
x=w.Q
if(x!=null)x.aL(0)
x=w.as
if(x!=null)x.aL(0)
w.a8()},
nh(d){var x
if(d===C.eJ)this.kk()
else if(d===C.nk){x=this.Q
if(x!=null)x.aL(0)}},
kk(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aL(0)
x=3
return A.d(A.aXq(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bJA(u,t))
s=t==null?null:t.b
if(s==null)s=C.kP
u.Q=A.di(s,u.gDA())
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gR().F($.b8(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.cf(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.l.eE(C.k.aM(x,1000)/1000)
u=C.l.ac(C.k.aM(x,1000)/C.k.aM(q.z.a,1000),0,1)
t=C.l.ac(A.aO(d,C.dD,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.G(A.a([new A.cd(x,52,s,!1,!0,p),C.a6,A.W(A.w(A.a([A.f(w,1,C.N,p,p,C.bY,p,p),D.cke],r),C.G,C.h,C.j),1)],r),C.t,C.h,C.j,0,p)
m=!m
if(m)x=A.bs0(C.u,A.jV("/q/"+n.a),C.yI,C.yJ,C.a2,"C\xf3digo QR da conta",t)
else x=q.x?A.BO(0,t,0,t):A.c2(A.w(A.a([C.aEF,C.ax,D.cih,new A.ap(A.cW(C.tB,p,p,q.gDA(),p,p),p)],r),C.t,C.h,C.I),p,p)
x=A.a([s,C.bk,A.c2(A.aB(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.bu,A.x(C.bc,A.asY(C.H,A.x(p,p,C.q,C.nJ,p,p,p,p,p,p,p,p,p),p,u),C.q,C.bi,p,p,p,4,p,p,p,p,p),C.M,A.G(A.a([A.W(A.f("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c8p,p,p),1),D.csV],r),C.t,C.h,C.j,0,p)],r))
return A.w(x,C.C,C.h,C.j)}}
B.aV_.prototype={}
B.aVl.prototype={}
B.aVq.prototype={}
B.VQ.prototype={
P(){return new B.ahX(B.dBz(D.ar4,D.bt1),null,null)}}
B.ahX.prototype={
gL7(){var x,w=this,v=w.e
if(v===$){x=A.cv(null,M.NG,null,null,w)
w.e!==$&&A.b0()
w.e=x
v=x}return v},
af(){this.ar()
$.aC.b0$.push(this)},
c_(){var x,w,v=this
v.dL()
x=v.c
x.toString
if(A.aO(x,null,y.w).w.ax)v.gL7().d_(0)
else{x=v.gL7()
w=x.r
if(!(w!=null&&w.a!=null))x.aDE(0,!0)}},
nh(d){if(this.f)return
if(d===C.eJ)this.d.jC(0)
else if(d===C.nk)this.d.d_(0)},
m(){var x=this
$.aC.iw(x)
x.gL7().m()
x.d.m()
x.aR1()},
E9(d){return this.baE(d)},
baE(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$E9=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dUj(t)
if(p==null){s=u.c.O(y.q).f
s.YD()
s.a3(D.c0f)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.d_(0),$async$E9)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ad(r).ag(m,null,y.X),$async$E9)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jC(0),$async$E9)
case 5:case 1:return A.l(v,w)}})
return A.m($async$E9,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a4(16),s=x.d,r=y.p,q=A.c2(A.aB(A.bz(C.ao,A.a([D.bQG,A.eX(x.gL7(),new B.cv_(x,u),w)],r),C.x,C.ay,w),u,u),w,w),p=A.a4(999)
r=A.a([A.hU(t,A.aB(A.bz(C.ao,A.a([C.hk,new B.a5Q(s,x.gbaD(),new B.cv0(),w),q,A.c8(16,A.c2(A.x(w,D.ciG,C.q,w,w,new A.R(C.u,w,A.aX(C.bi,1),p,w,w,C.z),w,w,w,C.dT,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.d9,w),v,w))],r)
if(x.a.d)r.push(new A.jy(s,new B.cv1(x),w,w,y.n))
return A.w(r,C.C,C.h,C.j)}}
B.Yb.prototype={
t(d){return D.apE}}
B.aGE.prototype={
aZ(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aE(),m=A.bb()
m.r=C.u.gu(0)
m.b=C.bM
m.c=4
m.d=C.jv
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cN(n,C.aO,o,o,A.a([],v))
u.ap(new A.f9(2,44))
u.ap(new A.cV(2,16))
u.Ax(D.bK6,C.li)
u.ap(new A.cV(44,2))
d.dG(u,m)
u=new A.cN(n,C.aO,o,o,A.a([],v))
t=x-44
u.ap(new A.f9(t,2))
s=x-16
u.ap(new A.cV(s,2))
r=x-2
u.Ax(new A.M(r,16),C.li)
u.ap(new A.cV(r,44))
d.dG(u,m)
u=new A.cN(n,C.aO,o,o,A.a([],v))
q=w-44
u.ap(new A.f9(r,q))
p=w-16
u.ap(new A.cV(r,p))
r=w-2
u.Ax(new A.M(s,r),C.li)
u.ap(new A.cV(t,r))
d.dG(u,m)
v=new A.cN(n,C.aO,o,o,A.a([],v))
v.ap(new A.f9(44,r))
v.ap(new A.cV(16,r))
v.Ax(new A.M(2,p),C.li)
v.ap(new A.cV(2,q))
d.dG(v,m)},
e3(d){return!1}}
B.aVu.prototype={}
B.alV.prototype={
m(){var x=this,w=x.bG$
if(w!=null)w.a1(0,x.gh4())
x.bG$=null
x.a8()},
bU(){this.cw()
this.cS()
this.h5()}}
B.arg.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a5Q.prototype={
P(){return new B.aLf()}}
B.aLf.prototype={
b9v(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.jy(x,new B.cdh(this),null,null,y.n)},
YN(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$YN=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hf(t,A.v(t).i("hf<1>")).Z0(s.d,!1,B.dTW())
x=2
return A.d(u.jC(0),$async$YN)
case 2:return A.l(null,w)}})
return A.m($async$YN,w)},
No(){var x=0,w=A.n(y.H),v=this,u
var $async$No=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aL(0)
x=2
return A.d(y.r.b(u)?u:A.e9(u,y.H),$async$No)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.d_(0),$async$No)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$No,w)},
af(){var x,w=this
w.ar()
x=w.a.c
w.d!==$&&A.bE()
w.d=x
w.YN()},
m(){this.a8()
this.No()},
nh(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.yg}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jC(0)
break
case 2:w.d_(0)
break}}}
B.aVj.prototype={}
B.a5T.prototype={
bkq(){var x=this
x.CW=$.Iq().gawJ().Z0(new B.bkp(x),!1,new B.bkq(x))
x.cx=$.Iq().gaEd().le(new B.bkr(x))
x.cy=$.Iq().gaFh().le(new B.bks(x))},
b9Q(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aL(0)
w=x.cx
if(w!=null)w.aL(0)
w=x.cy
if(w!=null)w.aL(0)
x.cy=x.cx=x.CW=null
w=x.a
x.su(0,w.btj(!1,w.r===C.jB?C.jB:C.ac2))
return!0},
jC(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jC=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.y9(C.yf,A.y8(null,null,C.yf.gev(0))))
if(s.a.e){x=1
break}r=C.BK
q=new B.bDo(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bkq()
x=7
return A.d($.Iq().ln(0,q),$async$jC)
case 7:p=f
if(!s.db)s.su(0,s.a.btF(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tI){o=m
if(!s.db)s.su(0,s.a.btH(C.BK,o,!0,!1,C.aW,C.jB,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jC,w)},
d_(d){var x=0,w=A.n(y.H),v=this
var $async$d_=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b9Q()?2:3
break
case 2:x=4
return A.d($.Iq().d_(0),$async$d_)
case 4:case 3:return A.l(null,w)}})
return A.m($async$d_,w)},
tN(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tN=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ai(A.y9(C.a2_,A.y8(null,null,C.a2_.gev(0))))
if(u.db)A.ai(A.y9(C.yf,A.y8(null,null,C.yf.gev(0))))
if(!t.e){x=1
break}if(t.r===C.jB){x=1
break}x=3
return A.d($.Iq().tN(),$async$tN)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tN,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.hg()
x=3
return A.d($.Iq().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.ya.prototype={
N0(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.ya(w,v,f,u,t,s,r,k==null?x.w:k)},
btj(d,e){var x=null
return this.N0(x,x,x,x,d,x,e,x)},
btF(d,e,f,g,h,i){return this.N0(d,e,null,f,g,h,i,null)},
btH(d,e,f,g,h,i,j){return this.N0(null,d,e,f,g,h,i,j)},
bt3(d){var x=null
return this.N0(x,x,x,x,x,x,x,d)},
bsY(d){var x=null
return this.N0(x,x,x,x,x,x,d,x)}}
B.aAi.prototype={
t(d){var x=null,w=A.a([D.bLd],y.p)
w.push(A.f(C.kb.gev(0),x,x,x,x,C.aaM,x,x))
return A.jH(A.c2(A.w(w,C.t,C.h,C.I),x,x),C.as,!0)}}
B.bDo.prototype={
a_D(){var x,w,v=this,u=A.H(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("am<1,u>")
x=A.V(new A.am(x,new B.bDp(),w),w.i("aP.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:B})","E<~>(mP)","Yb(K,tI,e?)","cp(K,ya,e?)","e(K,ya,e?)","~(P,cj)"])
B.cQy.prototype={
$1(d){return new H.FV(I.yD,d,this.a)},
$S:1446}
B.cQv.prototype={
$1(d){return this.a.$0()},
$S:146}
B.cQw.prototype={
$1(d){return this.a.$0()},
$S:146}
B.cQx.prototype={
$1(d){return this.a.$0()},
$S:146}
B.b7r.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:133}
B.cdJ.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aL(0)
x.w=A.di(C.e5,new B.cdI(x))},
$S:0}
B.cdI.prototype={
$0(){return this.a.DB(!0)},
$S:0}
B.cdF.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.cdH.prototype={
$1(d){var x=this.a
return x.p(new B.cdG(x,d))},
$S:11}
B.cdG.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.ck4.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.ck5.prototype={
$1(d){if(d===1)this.a.Rd()},
$S:11}
B.bWU.prototype={
$0(){return A.hP(this.a,!1)},
$S:0}
B.bJC.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bJB())},
$S:53}
B.bJB.prototype={
$0(){},
$S:0}
B.bJA.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).dj(v)
u.z=v>3e7?x:C.m2}},
$S:0}
B.cv0.prototype={
$3(d,e,f){return D.cok},
$S:z+3}
B.cv_.prototype={
$2(d,e){var x=null,w=this.a.gL7().x
w===$&&A.b()
return A.c8(x,A.x(x,x,C.q,C.nJ,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:299}
B.cv1.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jB)return C.a8
x=t===C.ac3
t=x?C.dO:C.eN
w=A.a4(999)
v=x?"Ligada":"Desligada"
return new A.N(D.asw,A.bs(u,!0,u,A.fx(!1,u,!0,A.x(u,A.G(A.a([D.aAP,A.x(u,A.f(v,u,u,u,u,A.aK(u,u,x?C.dQ:C.ca,u,u,u,u,u,u,u,u,12,u,u,C.D,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.q,u,u,new A.R(t,u,u,w,u,u,C.z),u,u,u,C.dT,u,u,u)],y.p),C.t,C.h,C.j,0,u),C.q,u,C.iX,E.Ld,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbFa(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a9,u),u)},
$S:z+4}
B.cdh.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.apF}x=e.c
if(x!=null){w=new B.aAi(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jo(new B.cdg(this.a,e))},
$S:z+5}
B.cdg.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b9v(u,e)
v.a.toString
x=u.f
v=A.aj(1/0,e.a,e.b)
u=A.aj(1/0,e.c,e.d)
w=A.qC(A.GC(A.tj(C.H,A.aB($.Iq().awO(),x.b,x.a),C.q,C.bf),new A.ah(v,u)),C.x,null)
return w},
$S:98}
B.bkp.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1447}
B.bkq.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xj(d)},
$S:76}
B.bkr.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bsY(d))},
$S:1448}
B.bks.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bt3(d))},
$S:75}
B.bDp.prototype={
$1(d){return d.c},
$S:1449};(function aliases(){var x=B.alV.prototype
x.aR1=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.agl.prototype,"gDA",0,0,null,["$1$announce","$0"],["DB","kk"],1,0,0)
w(B.ah2.prototype,"gDA","kk",0)
w(B.acC.prototype,"gDA","kk",0)
v(B.ahX.prototype,"gbaD","E9",2)
u(B,"dTW","dBC",6)
var t
w(t=B.a5T.prototype,"gbFa","tN",0)
w(t,"geJ","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.P,[B.axm,B.US,B.ya,B.bDo])
v(A.bA,[B.cQy,B.cQv,B.cQw,B.cQx,B.b7r,B.cdH,B.ck5,B.bJC,B.cv0,B.cv1,B.cdh,B.bkp,B.bkq,B.bkr,B.bks,B.bDp])
u(B.JR,A.eS)
v(A.I,[B.agk,B.ah1,B.VQ,B.a5Q])
v(A.Z,[B.aVl,B.aVq,B.aVu,B.aVj])
u(B.agl,B.aVl)
v(A.bQ,[B.cdJ,B.cdI,B.cdF,B.cdG,B.ck4,B.bWU,B.bJB,B.bJA])
u(B.ah2,B.aVq)
v(A.F,[B.aer,B.afr,B.aiT,B.aky,B.akg,B.aIc,B.Yb,B.aAi])
u(B.acB,A.dI)
u(B.aV_,A.dB)
u(B.acC,B.aV_)
u(B.alV,B.aVu)
u(B.ahX,B.alV)
v(A.cz,[B.cv_,B.cdg])
u(B.aGE,A.v8)
u(B.arg,A.fs)
u(B.aLf,B.aVj)
u(B.a5T,A.d8)
x(B.aV_,A.ev)
x(B.aVl,A.ev)
x(B.aVq,A.ev)
x(B.aVu,A.ev)
w(B.alV,A.i1)
x(B.aVj,A.ev)})()
A.bD(b.typeUniverse,JSON.parse('{"agk":{"I":[],"e":[],"h":[]},"ah1":{"I":[],"e":[],"h":[]},"acB":{"I":[],"e":[],"h":[]},"JR":{"I":[],"e":[],"h":[]},"agl":{"Z":["agk"],"ev":[]},"ah2":{"Z":["ah1"],"ev":[]},"aer":{"F":[],"e":[],"h":[]},"afr":{"F":[],"e":[],"h":[]},"aiT":{"F":[],"e":[],"h":[]},"aky":{"F":[],"e":[],"h":[]},"akg":{"F":[],"e":[],"h":[]},"aIc":{"F":[],"e":[],"h":[]},"acC":{"Z":["acB"],"ev":[]},"VQ":{"I":[],"e":[],"h":[]},"Yb":{"F":[],"e":[],"h":[]},"ahX":{"Z":["VQ"],"ev":[]},"aGE":{"b_":[]},"a5Q":{"I":[],"e":[],"h":[]},"aLf":{"Z":["a5Q"],"ev":[]},"a5T":{"d8":["ya"],"b_":[]},"aAi":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cM"),r:x("E<~>"),k:x("r<kO>"),x:x("r<ex>"),G:x("r<US>"),v:x("r<fY>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(u,c,c?,u?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a5<@,@>"),w:x("dE"),Y:x("US"),N:x("c"),n:x("jy<ya>"),J:x("lA<mP>"),q:x("dj"),z:x("@"),t:x("t<US>?"),g:x("t<@>?"),X:x("P?"),u:x("axm?"),E:x("rE?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aeQ=new A.li("Hoje",22,null)
D.aeT=new A.li("D\xe1 entrada em",22,null)
D.c7q=new A.O(!0,C.u,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cdM=new A.D("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c7q,C.a4,null,null,null,null,null,null)
D.bLB=new A.N(C.ix,D.cdM,null)
D.ak7=new A.eq(C.H,null,null,D.bLB,null)
D.apE=new A.lQ(C.ca,!0,D.ak7,null)
D.apF=new A.lQ(C.as,!0,null,null)
D.ar4=new B.arg(0,0,"noDuplicates")
D.ar5=new B.arg(1,1,"normal")
D.v9=new A.k_(0.5,0.5,null,null,C.bi,null)
D.asw=new A.Y(0,14,0,0)
D.cjB=new A.D("Lanterna",null,C.bW,null,null,null,null,null,null,null)
D.aAP=new A.bt(1,C.ak,D.cjB,null)
D.aEu=new A.aY(C.l2,22,C.y,null,null,null)
D.cq9=new B.afr("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bRi=new B.VQ(420,!0,null,null)
D.bge=x([D.cq9,C.V,D.bRi],y.p)
D.bt1=x([C.u7],y.k)
D.aJf=new A.ex("O meu QR",0)
D.QC=new A.ex("Scannear",0)
D.bxY=x([D.aJf,D.QC],y.x)
D.aJc=new A.ex("Cobrar",0)
D.byy=x([D.QC,D.aJc],y.x)
D.ctE=x([],y.k)
D.bA1=x([],y.G)
D.bK6=new A.M(16,2)
D.aDc=new A.b5(57911,"MaterialIcons",null,!1)
D.aDB=new A.aY(D.aDc,null,C.u,null,null,null)
D.bLd=new A.N(C.NR,D.aDB,null)
D.cg3=new A.D("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bW,null,null,null,null,null,null,null)
D.bLv=new A.N(C.qG,D.cg3,null)
D.cku=new A.D("Sem marca\xe7\xf5es para hoje.",null,C.bW,null,null,null,null,null,null,null)
D.bLX=new A.N(C.cH,D.cku,null)
D.cdU=new A.D("Entrada",null,C.hN,null,null,null,null,null,null,null)
D.bM6=new A.N(E.Om,D.cdU,null)
D.cp9=new B.aGE(null)
D.aqE=new A.t9(D.cp9,null,C.aW,null,null)
D.bQG=new A.eA(0,0,0,0,null,null,D.aqE,null)
D.bSd=new A.T("Bilhete",!1)
D.bSJ=new A.T("Organizas",!1)
D.bTv=new A.T("Por entrar",!1)
D.bTX=new A.T("Sem bilhete pago",!1)
D.cc1=new A.D("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c0f=new A.bJ(D.cc1,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)
D.c4Y=new A.O(!0,C.y,null,null,null,null,20,C.D,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c8p=new A.O(!0,C.a_,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.cJ,null,null)
D.caV=new A.D("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bW,C.a4,null,null,null,null,null,null)
D.cih=new A.D("Sem liga\xe7\xe3o",null,C.J,null,null,null,null,null,null,null)
D.ciG=new A.D("\xc0 procura de um QR\u2026",null,C.ie,null,null,null,null,null,null,null)
D.cke=new A.D("Um QR para todos os eventos",null,C.J,null,null,null,null,null,null,null)
D.co5=new B.acB(null)
D.cok=new B.Yb(null)
D.cqa=new B.afr("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.crk=new B.agk(null)
D.crA=new B.ah1(null)
D.csV=new B.akg("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["mpsTV4993lK5lHqDqyA2qELZByU="]=a.current})($__dart_deferred_initializers__);