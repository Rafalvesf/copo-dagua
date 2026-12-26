((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,B={
dTs(d){var x,w,v=A.aV("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fv(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aOq(w,x)},
cOG(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cOG=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.iw("partner_today",y.z),$async$cOG)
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
l=A.az(J.i(q,"people"))
l=l==null?null:C.l.G(l)
k=A.az(J.i(q,"arrived"))
k=k==null?null:C.l.G(k)
if(k==null)k=0
J.ba(r,new A.aOR([k,n,m,l]))}}p=A.az(J.i(s,"charged_cents"))
p=p==null?null:C.l.G(p)
if(p==null)p=0
o=A.az(J.i(s,"charged_count"))
o=o==null?null:C.l.G(o)
if(o==null)o=0
v=new B.ax2(r,p,o)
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
return A.m($async$cOG,w)},
ax2:function ax2(d,e,f){this.a=d
this.b=e
this.c=f},
dAX(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d),i=j.h(d,"ticket"),h=A.o(j.h(d,"event_id")),g=j.h(d,"event")
g=A.o(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cQ(A.o(x==null?"":x))
w=A.y(j.h(d,"location"))
v=J.p(j.h(d,"role"),"organizer")
u=J.p(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.y(J.i(i,"status")):k
if(s){s=A.az(J.i(i,"quantity"))
s=s==null?k:C.l.G(s)
if(s==null)s=1}else s=1
q=A.az(j.h(d,"table"))
q=q==null?k:C.l.G(q)
p=j.h(d,"checked_in_at")
p=A.cQ(A.o(p==null?"":p))
p=p==null?k:p.cY()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.ag(j==null?C.aj:j)
while(j.q()){n=j.gD(j)
if(t.b(n)&&A.cQ(A.o(J.i(n,"at")))!=null){m=J.a7(n)
l=m.h(n,"partner")
l=A.o(l==null?"Parceiro":l)
o.push(new A.aOd(A.d6(A.o(m.h(n,"at"))).cY(),l))}}return new B.UI(h,g,x,w,v,u,r,s,q,p,o)},
cOE(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cOE=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.iw("my_entries",y.z),$async$cOE)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ag(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.ba(r,B.dAX(q))}v=r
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
return A.m($async$cOE,w)},
dSK(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbr().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cPR(w)
u=u.ch
u===$&&A.b()
return u.MC(0,"entries-"+w,C.yM).Ow(new B.cPO(d),C.Hh,x.$1("user_id"),v,"event_checkins").Ow(new B.cPP(d),C.Hh,x.$1("user_id"),v,"booking_arrivals").Ow(new B.cPQ(d),C.Hi,x.$1("buyer_id"),v,"event_tickets").Qk(0)},
UI:function UI(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cPR:function cPR(d){this.a=d},
cPO:function cPO(d){this.a=d},
cPP:function cPP(d){this.a=d},
cPQ:function cPQ(d){this.a=d},
dxv(){return new B.JL(null)},
djs(d){return C.f.aP(C.k.k(A.h_(d)),2,"0")+":"+C.f.aP(C.k.k(A.fK(d)),2,"0")},
JL:function JL(d){this.a=d},
b73:function b73(){},
ag1:function ag1(d){this.a=d},
ag2:function ag2(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
cdk:function cdk(d){this.a=d},
cdj:function cdj(d){this.a=d},
cdg:function cdg(d,e){this.a=d
this.b=e},
cdi:function cdi(d){this.a=d},
cdh:function cdh(d,e){this.a=d
this.b=e},
agJ:function agJ(d){this.a=d},
agK:function agK(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cjG:function cjG(d,e){this.a=d
this.b=e},
cjH:function cjH(d){this.a=d},
aeb:function aeb(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bWG:function bWG(d){this.a=d},
af9:function af9(d,e){this.c=d
this.a=e},
aiw:function aiw(d,e){this.c=d
this.a=e},
akb:function akb(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ajU:function ajU(d,e,f){this.c=d
this.d=e
this.a=f},
aHS:function aHS(d,e){this.c=d
this.a=e},
acn:function acn(d){this.a=d},
aco:function aco(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bJd:function bJd(d){this.a=d},
bJc:function bJc(){},
bJb:function bJb(d,e){this.a=d
this.b=e},
aUF:function aUF(){},
aV0:function aV0(){},
aV5:function aV5(){},
VG:function VG(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ahB:function ahB(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.ec$=e
_.bG$=f
_.c=_.a=null},
cuk:function cuk(){},
cuj:function cuj(d,e){this.a=d
this.b=e},
cul:function cul(d){this.a=d},
Y0:function Y0(d){this.a=d},
aGj:function aGj(d){this.a=d},
aV9:function aV9(){},
aly:function aly(){},
aqT:function aqT(d,e,f){this.c=d
this.a=e
this.b=f},
dAN(d,e){},
a5D:function a5D(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aKV:function aKV(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
ccU:function ccU(d){this.a=d},
ccT:function ccT(d,e){this.a=d
this.b=e},
aUZ:function aUZ(){},
dAK(d,e){var x=null,w=d===D.arh?250:0
return new B.a5G(d,w,e,new A.lz(x,x,y.J),new B.y3(x,C.BF,x,!1,!1,C.aV,C.jy,1),$.ac())},
a5G:function a5G(d,e,f,g,h,i){var _=this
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
bk1:function bk1(d){this.a=d},
bk2:function bk2(d){this.a=d},
bk3:function bk3(d){this.a=d},
bk4:function bk4(d){this.a=d},
y3:function y3(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
azZ:function azZ(d){this.a=d},
bD_:function bD_(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bD0:function bD0(){}},D,G,E,H,I,K,L,M,N
J=c[1]
A=c[0]
C=c[2]
F=c[279]
B=a.updateHolder(c[13],B)
D=c[276]
G=c[84]
E=c[282]
H=c[278]
I=c[125]
K=c[230]
L=c[280]
M=c[277]
N=c[281]
B.ax2.prototype={}
B.UI.prototype={}
B.JL.prototype={
b8(d,e){var x=y.E
return e.F(A.cG($.bc(),new B.b73(),y.D,x),x)===C.dr?D.cr5:D.cqQ}}
B.ag1.prototype={
P(){return new B.ag2()}}
B.ag2.prototype={
af(){var x=this
x.ar()
$.ay.b0$.push(x)
x.kk()
x.r=B.dSK(new B.cdk(x))},
m(){var x,w,v=this
$.ay.iv(v)
x=v.w
if(x!=null)x.aM(0)
x=v.r
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yh(x)}v.a8()},
ng(d){if(d===C.eB)this.kk()},
Dy(d){return this.b8v(d)},
kk(){return this.Dy(!1)},
b8v(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$Dy=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.G(y.N,y.Y)
o=u.e
o=J.ag(o==null?D.bAd:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cOE(),$async$Dy)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.cdg(u,s))
if(!d||s==null){x=1
break}for(o=J.ag(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga6(t).b:null}if(q!=null){p=u.c.O(y.q).f
o=A.h(q,null,null,null,null,null,null,null)
p.a3(new A.bM(o,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$Dy,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gDx(),n=q.d,m=n?1:0
if(n)n=D.bgt
else{n=y.p
x=A.a([D.cnW,C.jp,D.aeN,C.aB],n)
w=p==null
if(w&&!q.f)x.push(M.a9j)
else if(w)x.push(new B.aiw(o,null))
else if(J.dL(p))x.push(D.bLI)
else{w=A.a([],n)
for(v=A.d_(p,0,y.Y),u=J.ag(v.a),t=v.b,v=new A.b8(u,t,A.v(v).i("b8<1>"));v.q();){s=v.c
s=s>=0?new A.T(t+s,u.gD(u)):A.ai(A.bE())
r=A.a([],n)
if(s.a>0)r.push(D.v7)
r.push(new B.aHS(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.aeb(o,D.byb,m,new B.cdi(q),n,null)}}
B.agJ.prototype={
P(){return new B.agK()}}
B.agK.prototype={
af(){this.ar()
$.ay.b0$.push(this)
this.kk()},
m(){$.ay.iv(this)
this.a8()},
ng(d){if(d===C.eB)this.kk()},
kk(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cOG(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.cjG(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
R4(){var x=0,w=A.n(y.H),v=this,u
var $async$R4=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.af(u).ah("/cobrar",null,y.X),$async$R4)
case 2:if(v.c!=null)v.kk()
return A.l(null,w)}})
return A.m($async$R4,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gDx(),k=y.p,j=A.a([D.cpK,C.V,new B.VG(290,!1,l,n),C.jp,D.aeK,C.aB],k),i=m==null
if(i&&!o.e)j.push(H.a9g)
else if(i)j.push(new B.aiw(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bM8)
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
t=p}C.e.n(i,A.a([D.v7,new B.akb(s,r,t,q>0,n,n)],k))}i.push(D.v7)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.akb("Cobrado hoje",k,n,!1,G.cO0(m.b),n))
i.push(D.v7)
C.e.n(j,i)}return new B.aeb(l,D.byM,0,new B.cjH(o),j,n)}}
B.aeb.prototype={
t(d){var x=this,w=null,v=A.aP(d,C.b1,y.w).w
return A.cS(w,C.bt,A.bI(!0,A.Bq(A.db(A.a([new A.N(C.it,new A.dj(C.bi,w,w,A.jU(C.fv,!1,new B.bWG(d),"Voltar"),w),w),D.bMh,C.ae,new A.ox(x.d,x.e,x.f,20,!1,w),C.bm,new A.N(C.bE,A.w(x.r,C.D,C.h,C.j),w)],y.p),w,new A.Y(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a0,!1),!0,w)}}
B.af9.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.J,x,x)}}
B.aiw.prototype={
t(d){var x=null
return new A.N(C.qC,A.w(A.a([D.caS,new A.ap(A.cY(C.tz,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.j),x)}}
B.akb.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.h(x.c,w,w,w,w,C.a3,w,w)],v),t=x.d
if(t.length!==0)u.push(A.h(t,w,w,w,w,C.J,w,w))
v=A.a([A.X(A.w(u,C.G,C.h,C.j),1),C.af],v)
u=x.e
if(u!=null){t=x.f?$.aG:C.y
v.push(A.x(w,A.h(u,w,w,w,w,C.ts,w,w),C.q,t,w,w,w,w,w,C.dU,w,w,w))}u=x.r
if(u!=null)v.push(A.h(u,w,w,w,w,C.a3,w,w))
return new A.N(C.cm,A.H(v,C.u,C.h,C.j,0,w),w)}}
B.ajU.prototype={
t(d){var x=null,w=this.d?$.aG:C.y
return A.x(x,A.h(this.c,x,x,x,x,C.ts,x,x),C.q,w,x,x,x,x,x,C.dU,x,x,x)}}
B.aHS.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.cd[A.dV(l)-1])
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
if(k!=null)s=new A.T("Entrou \xe0s "+B.djs(k),!0)
else if(t!=null){k=new A.T("Chegou \xe0s "+B.djs(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bU7
else if(x)k=D.bSV
else k=m.f?D.bSo:D.bTG
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.x(C.H,j?D.aEJ:A.w(A.a([A.h(""+A.aw(l),n,n,n,n,D.c4X,n,n),C.aE,A.h(C.b5[A.an(l)-1].toUpperCase(),n,n,n,n,F.tx,n,n)],y.p),C.u,C.h,C.I),C.q,C.ai,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.h(m.b,n,n,n,n,C.a3,n,n)],x)
if(u.length!==0)w.push(new A.N(L.NJ,A.h(u,n,n,n,n,C.J,n,n),n))
return new A.N(C.d2,A.H(A.a([k,C.dk,A.X(A.w(w,C.G,C.h,C.j),1),C.af,new B.ajU(o,q,n)],x),C.u,C.h,C.j,0,n),n)}}
B.acn.prototype={
P(){return new B.aco(new A.aa(Date.now(),0,!1),C.m2)}}
B.aco.prototype={
af(){var x=this
x.ar()
$.ay.b0$.push(x)
x.kk()
x.as=A.q6(C.hR,new B.bJd(x))},
m(){var x,w=this
$.ay.iv(w)
x=w.Q
if(x!=null)x.aM(0)
x=w.as
if(x!=null)x.aM(0)
w.a8()},
ng(d){var x
if(d===C.eB)this.kk()
else if(d===C.nn){x=this.Q
if(x!=null)x.aM(0)}},
kk(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aM(0)
x=3
return A.d(A.aX6(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bJb(u,t))
s=t==null?null:t.b
if(s==null)s=C.kQ
u.Q=A.dg(s,u.gDx())
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gR().F($.bc(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.c4(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.l.eD(C.k.aJ(x,1000)/1000)
u=C.l.ad(C.k.aJ(x,1000)/C.k.aJ(q.z.a,1000),0,1)
t=C.l.ad(A.aP(d,C.dv,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.H(A.a([new A.cd(x,52,s,!1,!0,p),C.a7,A.X(A.w(A.a([A.h(w,1,C.N,p,p,C.bZ,p,p),D.ck4],r),C.G,C.h,C.j),1)],r),C.u,C.h,C.j,0,p)
m=!m
if(m)x=A.ayc(C.t,A.jW("/q/"+n.a),C.yC,C.yD,C.a0,"C\xf3digo QR da conta",t)
else x=q.x?A.BK(0,t,0,t):A.c7(A.w(A.a([C.aEU,C.aB,D.ci7,new A.ap(A.cY(C.tz,p,p,q.gDx(),p,p),p)],r),C.u,C.h,C.I),p,p)
x=A.a([s,C.bm,A.c7(A.aC(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.bz,A.x(C.bi,A.asC(C.H,A.x(p,p,C.q,C.nN,p,p,p,p,p,p,p,p,p),p,u),C.q,C.bb,p,p,p,4,p,p,p,p,p),C.M,A.H(A.a([A.X(A.h("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c8n,p,p),1),D.css],r),C.u,C.h,C.j,0,p)],r))
return A.w(x,C.D,C.h,C.j)}}
B.aUF.prototype={}
B.aV0.prototype={}
B.aV5.prototype={}
B.VG.prototype={
P(){return new B.ahB(B.dAK(D.arg,D.btg),null,null)}}
B.ahB.prototype={
gL0(){var x,w=this,v=w.e
if(v===$){x=A.cv(null,N.Nv,null,null,w)
w.e!==$&&A.b0()
w.e=x
v=x}return v},
af(){this.ar()
$.ay.b0$.push(this)},
c_(){var x,w,v=this
v.dL()
x=v.c
x.toString
if(A.aP(x,null,y.w).w.ax)v.gL0().d_(0)
else{x=v.gL0()
w=x.r
if(!(w!=null&&w.a!=null))x.aDx(0,!0)}},
ng(d){if(this.f)return
if(d===C.eB)this.d.jC(0)
else if(d===C.nn)this.d.d_(0)},
m(){var x=this
$.ay.iv(x)
x.gL0().m()
x.d.m()
x.aQQ()},
E6(d){return this.bar(d)},
bar(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$E6=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dTs(t)
if(p==null){s=u.c.O(y.q).f
s.Yw()
s.a3(D.c0i)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.d_(0),$async$E6)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.af(r).ah(m,null,y.X),$async$E6)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jC(0),$async$E6)
case 5:case 1:return A.l(v,w)}})
return A.m($async$E6,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a5(16),s=x.d,r=y.p,q=A.c7(A.aC(A.bH(C.as,A.a([D.bQQ,A.eY(x.gL0(),new B.cuj(x,u),w)],r),C.x,C.az,w),u,u),w,w),p=A.a5(999)
r=A.a([A.i9(t,A.aC(A.bH(C.as,A.a([C.hh,new B.a5D(s,x.gbaq(),new B.cuk(),w),q,A.c9(16,A.c7(A.x(w,D.ciw,C.q,w,w,new A.R(C.t,w,A.aX(C.bb,1),p,w,w,C.z),w,w,w,C.dU,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.dm,w),v,w))],r)
if(x.a.d)r.push(new A.jx(s,new B.cul(x),w,w,y.n))
return A.w(r,C.D,C.h,C.j)}}
B.Y0.prototype={
t(d){return D.apQ}}
B.aGj.prototype={
aZ(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aD(),m=A.bb()
m.r=C.t.gv(0)
m.b=C.bM
m.c=4
m.d=C.jr
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cL(n,C.aO,o,o,A.a([],v))
u.ao(new A.fb(2,44))
u.ao(new A.cW(2,16))
u.Ax(D.bKh,C.li)
u.ao(new A.cW(44,2))
d.dG(u,m)
u=new A.cL(n,C.aO,o,o,A.a([],v))
t=x-44
u.ao(new A.fb(t,2))
s=x-16
u.ao(new A.cW(s,2))
r=x-2
u.Ax(new A.M(r,16),C.li)
u.ao(new A.cW(r,44))
d.dG(u,m)
u=new A.cL(n,C.aO,o,o,A.a([],v))
q=w-44
u.ao(new A.fb(r,q))
p=w-16
u.ao(new A.cW(r,p))
r=w-2
u.Ax(new A.M(s,r),C.li)
u.ao(new A.cW(t,r))
d.dG(u,m)
v=new A.cL(n,C.aO,o,o,A.a([],v))
v.ao(new A.fb(44,r))
v.ao(new A.cW(16,r))
v.Ax(new A.M(2,p),C.li)
v.ao(new A.cW(2,q))
d.dG(v,m)},
e3(d){return!1}}
B.aV9.prototype={}
B.aly.prototype={
m(){var x=this,w=x.bG$
if(w!=null)w.a1(0,x.gh4())
x.bG$=null
x.a8()},
bU(){this.cw()
this.cS()
this.h5()}}
B.aqT.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a5D.prototype={
P(){return new B.aKV()}}
B.aKV.prototype={
b9j(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.jx(x,new B.ccU(this),null,null,y.n)},
YG(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$YG=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hg(t,A.v(t).i("hg<1>")).YU(s.d,!1,B.dT4())
x=2
return A.d(u.jC(0),$async$YG)
case 2:return A.l(null,w)}})
return A.m($async$YG,w)},
Nf(){var x=0,w=A.n(y.H),v=this,u
var $async$Nf=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aM(0)
x=2
return A.d(y.r.b(u)?u:A.e8(u,y.H),$async$Nf)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.d_(0),$async$Nf)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$Nf,w)},
af(){var x,w=this
w.ar()
x=w.a.c
w.d!==$&&A.bD()
w.d=x
w.YG()},
m(){this.a8()
this.Nf()},
ng(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.yb}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jC(0)
break
case 2:w.d_(0)
break}}}
B.aUZ.prototype={}
B.a5G.prototype={
bk9(){var x=this
x.CW=$.Ij().gawB().YU(new B.bk1(x),!1,new B.bk2(x))
x.cx=$.Ij().gaE6().le(new B.bk3(x))
x.cy=$.Ij().gaFa().le(new B.bk4(x))},
bln(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aM(0)
w=x.cx
if(w!=null)w.aM(0)
w=x.cy
if(w!=null)w.aM(0)
x.cy=x.cx=x.CW=null
w=x.a
x.sv(0,w.bt0(!1,w.r===C.jy?C.jy:C.abX))
return!0},
jC(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jC=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.y2(C.ya,A.y1(null,null,C.ya.gf4(0))))
if(s.a.e){x=1
break}r=C.BF
q=new B.bD_(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bk9()
x=7
return A.d($.Ij().ln(0,q),$async$jC)
case 7:p=f
if(!s.db)s.sv(0,s.a.btm(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tF){o=m
if(!s.db)s.sv(0,s.a.bto(C.BF,o,!0,!1,C.aV,C.jy,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jC,w)},
d_(d){var x=0,w=A.n(y.H),v=this
var $async$d_=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.bln()?2:3
break
case 2:x=4
return A.d($.Ij().d_(0),$async$d_)
case 4:case 3:return A.l(null,w)}})
return A.m($async$d_,w)},
tO(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tO=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ai(A.y2(C.a1R,A.y1(null,null,C.a1R.gf4(0))))
if(u.db)A.ai(A.y2(C.ya,A.y1(null,null,C.ya.gf4(0))))
if(!t.e){x=1
break}if(t.r===C.jy){x=1
break}x=3
return A.d($.Ij().tO(),$async$tO)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tO,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.hg()
x=3
return A.d($.Ij().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.y3.prototype={
MS(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.y3(w,v,f,u,t,s,r,k==null?x.w:k)},
bt0(d,e){var x=null
return this.MS(x,x,x,x,d,x,e,x)},
btm(d,e,f,g,h,i){return this.MS(d,e,null,f,g,h,i,null)},
bto(d,e,f,g,h,i,j){return this.MS(null,d,e,f,g,h,i,j)},
bsL(d){var x=null
return this.MS(x,x,x,x,x,x,x,d)},
bsF(d){var x=null
return this.MS(x,x,x,x,x,x,d,x)}}
B.azZ.prototype={
t(d){var x=null,w=A.a([D.bLt],y.p)
w.push(A.h(C.k9.gf4(0),x,x,x,x,C.aaF,x,x))
return A.k0(A.c7(A.w(w,C.u,C.h,C.I),x,x),C.ar,!0)}}
B.bD_.prototype={
a_w(){var x,w,v=this,u=A.G(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("ak<1,u>")
x=A.V(new A.ak(x,new B.bD0(),w),w.i("aO.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:C})","E<~>(mP)","Y0(K,tF,e?)","cq(K,y3,e?)","e(K,y3,e?)","~(O,ck)"])
B.cPR.prototype={
$1(d){return new I.FP(K.yx,d,this.a)},
$S:1434}
B.cPO.prototype={
$1(d){return this.a.$0()},
$S:160}
B.cPP.prototype={
$1(d){return this.a.$0()},
$S:160}
B.cPQ.prototype={
$1(d){return this.a.$0()},
$S:160}
B.b73.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:119}
B.cdk.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aM(0)
x.w=A.dg(C.e2,new B.cdj(x))},
$S:0}
B.cdj.prototype={
$0(){return this.a.Dy(!0)},
$S:0}
B.cdg.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.cdi.prototype={
$1(d){var x=this.a
return x.p(new B.cdh(x,d))},
$S:10}
B.cdh.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.cjG.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.cjH.prototype={
$1(d){if(d===1)this.a.R4()},
$S:10}
B.bWG.prototype={
$0(){return A.hQ(this.a,!1)},
$S:0}
B.bJd.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bJc())},
$S:54}
B.bJc.prototype={
$0(){},
$S:0}
B.bJb.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).di(v)
u.z=v>3e7?x:C.m2}},
$S:0}
B.cuk.prototype={
$3(d,e,f){return D.co7},
$S:z+3}
B.cuj.prototype={
$2(d,e){var x=null,w=this.a.gL0().x
w===$&&A.b()
return A.c9(x,A.x(x,x,C.q,C.nN,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:221}
B.cul.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jy)return C.a6
x=t===C.abY
t=x?C.dQ:C.eY
w=A.a5(999)
v=x?"Ligada":"Desligada"
return new A.N(D.asI,A.bs(u,!0,u,A.fy(!1,u,!0,A.x(u,A.H(A.a([D.aB1,A.x(u,A.h(v,u,u,u,u,A.aM(u,u,x?C.dS:C.ca,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.q,u,u,new A.R(t,u,u,w,u,u,C.z),u,u,u,C.dU,u,u,u)],y.p),C.u,C.h,C.j,0,u),C.q,u,C.kB,E.L5,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbES(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.aa,u),u)},
$S:z+4}
B.ccU.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.apR}x=e.c
if(x!=null){w=new B.azZ(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jo(new B.ccT(this.a,e))},
$S:z+5}
B.ccT.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b9j(u,e)
v.a.toString
x=u.f
v=A.aj(1/0,e.a,e.b)
u=A.aj(1/0,e.c,e.d)
w=A.qz(A.Gw(A.tf(C.H,A.aC($.Ij().awG(),x.b,x.a),C.q,C.bj),new A.ah(v,u)),C.x,null)
return w},
$S:110}
B.bk1.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1435}
B.bk2.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xl(d)},
$S:76}
B.bk3.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bsF(d))},
$S:1436}
B.bk4.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bsL(d))},
$S:75}
B.bD0.prototype={
$1(d){return d.c},
$S:1437};(function aliases(){var x=B.aly.prototype
x.aQQ=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.ag2.prototype,"gDx",0,0,null,["$1$announce","$0"],["Dy","kk"],1,0,0)
w(B.agK.prototype,"gDx","kk",0)
w(B.aco.prototype,"gDx","kk",0)
v(B.ahB.prototype,"gbaq","E6",2)
u(B,"dT4","dAN",6)
var t
w(t=B.a5G.prototype,"gbES","tO",0)
w(t,"geI","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.O,[B.ax2,B.UI,B.y3,B.bD_])
v(A.bx,[B.cPR,B.cPO,B.cPP,B.cPQ,B.b73,B.cdi,B.cjH,B.bJd,B.cuk,B.cul,B.ccU,B.bk1,B.bk2,B.bk3,B.bk4,B.bD0])
u(B.JL,A.eR)
v(A.I,[B.ag1,B.agJ,B.VG,B.a5D])
v(A.Z,[B.aV0,B.aV5,B.aV9,B.aUZ])
u(B.ag2,B.aV0)
v(A.bR,[B.cdk,B.cdj,B.cdg,B.cdh,B.cjG,B.bWG,B.bJc,B.bJb])
u(B.agK,B.aV5)
v(A.F,[B.aeb,B.af9,B.aiw,B.akb,B.ajU,B.aHS,B.Y0,B.azZ])
u(B.acn,A.dG)
u(B.aUF,A.dz)
u(B.aco,B.aUF)
u(B.aly,B.aV9)
u(B.ahB,B.aly)
v(A.cz,[B.cuj,B.ccT])
u(B.aGj,A.v4)
u(B.aqT,A.fm)
u(B.aKV,B.aUZ)
u(B.a5G,A.d7)
x(B.aUF,A.ew)
x(B.aV0,A.ew)
x(B.aV5,A.ew)
x(B.aV9,A.ew)
w(B.aly,A.i2)
x(B.aUZ,A.ew)})()
A.bC(b.typeUniverse,JSON.parse('{"ag1":{"I":[],"e":[],"f":[]},"agJ":{"I":[],"e":[],"f":[]},"acn":{"I":[],"e":[],"f":[]},"JL":{"I":[],"e":[],"f":[]},"ag2":{"Z":["ag1"],"ew":[]},"agK":{"Z":["agJ"],"ew":[]},"aeb":{"F":[],"e":[],"f":[]},"af9":{"F":[],"e":[],"f":[]},"aiw":{"F":[],"e":[],"f":[]},"akb":{"F":[],"e":[],"f":[]},"ajU":{"F":[],"e":[],"f":[]},"aHS":{"F":[],"e":[],"f":[]},"aco":{"Z":["acn"],"ew":[]},"VG":{"I":[],"e":[],"f":[]},"Y0":{"F":[],"e":[],"f":[]},"ahB":{"Z":["VG"],"ew":[]},"aGj":{"b_":[]},"a5D":{"I":[],"e":[],"f":[]},"aKV":{"Z":["a5D"],"ew":[]},"a5G":{"d7":["y3"],"b_":[]},"azZ":{"F":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.A
return{D:x("cD"),r:x("E<~>"),k:x("r<kP>"),x:x("r<eM>"),G:x("r<UI>"),v:x("r<fZ>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(u,c,c?,u?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dI"),Y:x("UI"),N:x("c"),n:x("jx<y3>"),J:x("lz<mP>"),q:x("dh"),z:x("@"),t:x("t<UI>?"),g:x("t<@>?"),X:x("O?"),u:x("ax2?"),E:x("rC?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aeK=new A.lh("Hoje",22,null)
D.aeN=new A.lh("D\xe1 entrada em",22,null)
D.c7o=new A.P(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cdB=new A.D("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c7o,C.a4,null,null,null,null,null,null)
D.bLO=new A.N(C.iu,D.cdB,null)
D.ajZ=new A.eE(C.H,null,null,D.bLO,null)
D.apQ=new A.mh(C.ca,!0,D.ajZ,null)
D.apR=new A.mh(C.ar,!0,null,null)
D.arg=new B.aqT(0,0,"noDuplicates")
D.arh=new B.aqT(1,1,"normal")
D.v7=new A.k2(0.5,0.5,null,null,C.bb,null)
D.asI=new A.Y(0,14,0,0)
D.cjq=new A.D("Lanterna",null,C.bX,null,null,null,null,null,null,null)
D.aB1=new A.bu(1,C.ak,D.cjq,null)
D.aEJ=new A.aZ(C.l1,22,C.y,null,null,null)
D.cpJ=new B.af9("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bRu=new B.VG(420,!0,null,null)
D.bgt=x([D.cpJ,C.V,D.bRu],y.p)
D.btg=x([C.u4],y.k)
D.aJu=new A.eM("O meu QR",0)
D.Qt=new A.eM("Scannear",0)
D.byb=x([D.aJu,D.Qt],y.x)
D.aJr=new A.eM("Cobrar",0)
D.byM=x([D.Qt,D.aJr],y.x)
D.ctb=x([],y.k)
D.bAd=x([],y.G)
D.bKh=new A.M(16,2)
D.aDs=new A.b5(57911,"MaterialIcons",null,!1)
D.aDR=new A.aZ(D.aDs,null,C.t,null,null,null)
D.bLt=new A.N(C.NG,D.aDR,null)
D.cfS=new A.D("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bX,null,null,null,null,null,null,null)
D.bLI=new A.N(C.qC,D.cfS,null)
D.ckk=new A.D("Sem marca\xe7\xf5es para hoje.",null,C.bX,null,null,null,null,null,null,null)
D.bM8=new A.N(C.d2,D.ckk,null)
D.cdJ=new A.D("Entrada",null,C.h4,null,null,null,null,null,null,null)
D.bMh=new A.N(E.Oc,D.cdJ,null)
D.coM=new B.aGj(null)
D.aqQ=new A.t5(D.coM,null,C.aV,null,null)
D.bQQ=new A.ey(0,0,0,0,null,null,D.aqQ,null)
D.bSo=new A.T("Bilhete",!1)
D.bSV=new A.T("Organizas",!1)
D.bTG=new A.T("Por entrar",!1)
D.bU7=new A.T("Sem bilhete pago",!1)
D.cbV=new A.D("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c0i=new A.bM(D.cbV,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.x,null)
D.c4X=new A.P(!0,C.y,null,null,null,null,20,C.F,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c8n=new A.P(!0,C.a_,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.d4,null,null)
D.caS=new A.D("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bX,C.a4,null,null,null,null,null,null)
D.ci7=new A.D("Sem liga\xe7\xe3o",null,C.J,null,null,null,null,null,null,null)
D.ciw=new A.D("\xc0 procura de um QR\u2026",null,C.ib,null,null,null,null,null,null,null)
D.ck4=new A.D("Um QR para todos os eventos",null,C.J,null,null,null,null,null,null,null)
D.cnW=new B.acn(null)
D.co7=new B.Y0(null)
D.cpK=new B.af9("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cqQ=new B.ag1(null)
D.cr5=new B.agJ(null)
D.css=new B.ajU("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["OVVX6qP1f0v8t0CnmVMNtd5P+Dg="]=a.current})($__dart_deferred_initializers__);