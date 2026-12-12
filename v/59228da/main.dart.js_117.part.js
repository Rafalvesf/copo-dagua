((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,B={
dNK(d){var x,w,v=A.aT("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fA(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aNm(w,x)},
cK8(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cK8=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
x=7
return A.d(p.hY("partner_today",y.z),$async$cK8)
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
l=A.aE(J.i(q,"people"))
l=l==null?null:C.k.F(l)
k=A.aE(J.i(q,"arrived"))
k=k==null?null:C.k.F(k)
if(k==null)k=0
J.bk(r,new A.aNO([k,n,m,l]))}}p=A.aE(J.i(s,"charged_cents"))
p=p==null?null:C.k.F(p)
if(p==null)p=0
o=A.aE(J.i(s,"charged_count"))
o=o==null?null:C.k.F(o)
if(o==null)o=0
v=new B.aw8(r,p,o)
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
return A.m($async$cK8,w)},
aw8:function aw8(d,e,f){this.a=d
this.b=e
this.c=f},
dvz(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
g=A.p(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cU(A.p(x==null?"":x))
w=A.w(j.h(d,"location"))
v=J.o(j.h(d,"role"),"organizer")
u=J.o(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.w(J.i(i,"status")):k
if(s){s=A.aE(J.i(i,"quantity"))
s=s==null?k:C.k.F(s)
if(s==null)s=1}else s=1
q=A.aE(j.h(d,"table"))
q=q==null?k:C.k.F(q)
p=j.h(d,"checked_in_at")
p=A.cU(A.p(p==null?"":p))
p=p==null?k:p.dH()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.an(j==null?C.ah:j)
while(j.q()){n=j.gD(j)
if(t.b(n)&&A.cU(A.p(J.i(n,"at")))!=null){m=J.a6(n)
l=m.h(n,"partner")
l=A.p(l==null?"Parceiro":l)
o.push(new A.aN9(A.da(A.p(m.h(n,"at"))).dH(),l))}}return new B.Uh(h,g,x,w,v,u,r,s,q,p,o)},
cK6(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cK6=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
x=7
return A.d(p.hY("my_entries",y.z),$async$cK6)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.an(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bk(r,B.dvz(q))}v=r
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
return A.m($async$cK6,w)},
dN2(d){var x,w,v="public",u=$.P().b
u===$&&A.b()
x=u.gbt().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cLj(w)
u=u.ch
u===$&&A.b()
return u.M_(0,"entries-"+w,C.ys).NU(new B.cLg(d),C.GT,x.$1("user_id"),v,"event_checkins").NU(new B.cLh(d),C.GT,x.$1("user_id"),v,"booking_arrivals").NU(new B.cLi(d),C.GU,x.$1("buyer_id"),v,"event_tickets").PK(0)},
Uh:function Uh(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cLj:function cLj(d){this.a=d},
cLg:function cLg(d){this.a=d},
cLh:function cLh(d){this.a=d},
cLi:function cLi(d){this.a=d},
ds7(){return new B.Jw(null)},
deq(d){return C.f.aO(C.j.k(A.hZ(d)),2,"0")+":"+C.f.aO(C.j.k(A.hN(d)),2,"0")},
Jw:function Jw(d){this.a=d},
b5O:function b5O(){},
aft:function aft(d){this.a=d},
afu:function afu(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
cbt:function cbt(d){this.a=d},
cbs:function cbs(d){this.a=d},
cbp:function cbp(d,e){this.a=d
this.b=e},
cbr:function cbr(d){this.a=d},
cbq:function cbq(d,e){this.a=d
this.b=e},
ag6:function ag6(d){this.a=d},
ag7:function ag7(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
ch1:function ch1(d,e){this.a=d
this.b=e},
ch2:function ch2(d){this.a=d},
adM:function adM(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bWm:function bWm(d){this.a=d},
aeF:function aeF(d,e){this.c=d
this.a=e},
ahV:function ahV(d,e){this.c=d
this.a=e},
ajz:function ajz(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aji:function aji(d,e,f){this.c=d
this.d=e
this.a=f},
aH0:function aH0(d,e){this.c=d
this.a=e},
abV:function abV(d){this.a=d},
abW:function abW(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bIj:function bIj(d){this.a=d},
bIi:function bIi(){},
bIh:function bIh(d,e){this.a=d
this.b=e},
aTx:function aTx(){},
aTT:function aTT(){},
aTY:function aTY(){},
Vg:function Vg(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agY:function agY(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.ed$=e
_.bE$=f
_.c=_.a=null},
cr2:function cr2(){},
cr1:function cr1(d,e){this.a=d
this.b=e},
cr3:function cr3(d){this.a=d},
XG:function XG(d){this.a=d},
aFq:function aFq(d){this.a=d},
aU1:function aU1(){},
akV:function akV(){},
aq7:function aq7(d,e,f){this.c=d
this.a=e
this.b=f},
dvp(d,e){},
a5h:function a5h(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aJZ:function aJZ(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cb1:function cb1(d){this.a=d},
cb0:function cb0(d,e){this.a=d
this.b=e},
aTR:function aTR(){},
dvm(d,e){var x=null,w=d===D.aqv?250:0
return new B.a5k(d,w,e,new A.ls(x,x,y.J),new B.xU(x,C.Bn,x,!1,!1,C.aT,C.jt,1),$.ab())},
a5k:function a5k(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.X$=0
_.a_$=i
_.aG$=_.bu$=0},
biV:function biV(d){this.a=d},
biW:function biW(d){this.a=d},
biX:function biX(d){this.a=d},
biY:function biY(d){this.a=d},
xU:function xU(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
az3:function az3(d){this.a=d},
bC7:function bC7(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bC8:function bC8(){}},D,G,E,H,I,K,L,M,N,O
J=c[1]
A=c[0]
C=c[2]
F=c[279]
B=a.updateHolder(c[13],B)
D=c[276]
G=c[86]
E=c[282]
H=c[190]
I=c[278]
K=c[124]
L=c[236]
M=c[280]
N=c[277]
O=c[281]
B.aw8.prototype={}
B.Uh.prototype={}
B.Jw.prototype={
b8(d,e){var x=y.E
return e.G(A.cB($.bc(),new B.b5O(),y.D,x),x)===C.dm?D.coj:D.co3}}
B.aft.prototype={
P(){return new B.afu()}}
B.afu.prototype={
ae(){var x=this
x.ar()
$.aB.b3$.push(x)
x.kl()
x.r=B.dN2(new B.cbt(x))},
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
D5(d){return this.b70(d)},
kl(){return this.D5(!1)},
b70(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$D5=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.F(y.N,y.Y)
o=u.e
o=J.an(o==null?D.bz4:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cK6(),$async$D5)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.cbp(u,s))
if(!d||s==null){x=1
break}for(o=J.an(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga5(t).b:null}if(q!=null){p=u.c.O(y.q).f
o=A.h(q,null,null,null,null,null,null,null)
p.a3(new A.bI(o,null,null,null,null,null,null,null,null,null,null,null,null,C.S,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$D5,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gD4(),n=q.d,m=n?1:0
if(n)n=D.bfp
else{n=y.p
x=A.a([D.clb,C.jh,D.adT,C.aC],n)
w=p==null
if(w&&!q.f)x.push(N.a8H)
else if(w)x.push(new B.ahV(o,null))
else if(J.dF(p))x.push(D.bKG)
else{w=A.a([],n)
for(v=A.e_(p,0,y.Y),u=J.an(v.a),t=v.b,v=new A.bG(u,t,A.u(v).i("bG<1>"));v.q();){s=v.c
s=s>=0?new A.W(t+s,u.gD(u)):A.ak(A.bR())
r=A.a([],n)
if(s.a>0)r.push(D.uN)
r.push(new B.aH0(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.adM(o,D.bxa,m,new B.cbr(q),n,null)}}
B.ag6.prototype={
P(){return new B.ag7()}}
B.ag7.prototype={
ae(){this.ar()
$.aB.b3$.push(this)
this.kl()},
m(){$.aB.ie(this)
this.a7()},
nj(d){if(d===C.eu)this.kl()},
kl(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kl=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cK8(),$async$kl)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.ch1(u,t))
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
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gD4(),k=y.p,j=A.a([D.cmZ,C.U,new B.Vg(290,!1,l,n),C.jh,D.adR,C.aC],k),i=m==null
if(i&&!o.e)j.push(I.a8E)
else if(i)j.push(new B.ahV(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bL8)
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
t=p}C.e.n(i,A.a([D.uN,new B.ajz(s,r,t,q>0,n,n)],k))}i.push(D.uN)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.ajz("Cobrado hoje",k,n,!1,G.cJu(m.b),n))
i.push(D.uN)
C.e.n(j,i)}return new B.adM(l,D.bxK,0,new B.ch2(o),j,n)}}
B.adM.prototype={
t(d){var x=this,w=null,v=A.aS(d,C.b4,y.w).w
return A.cN(w,C.by,A.bF(!0,A.B6(A.cX(A.a([new A.Q(C.ia,new A.dc(C.bl,w,w,A.l_(C.fj,!1,new B.bWm(d),"Voltar"),w),w),D.bLh,C.ad,A.cXT(x.f,x.e,x.d),C.br,new A.Q(C.bs,A.x(x.r,C.E,C.h,C.l),w)],y.p),w,new A.a1(0,v.r.b+6,0,40),w,w,!1,!1),w,x.c),w,C.Z,!1),!0,w)}}
B.aeF.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.L,x,x)}}
B.ahV.prototype={
t(d){var x=null
return new A.Q(C.q2,A.x(A.a([D.c8A,new A.am(A.cR(C.tb,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.l),x)}}
B.ajz.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.h(x.c,w,w,w,w,C.a6,w,w)],v),t=x.d
if(t.length!==0)u.push(A.h(t,w,w,w,w,C.L,w,w))
v=A.a([A.a3(A.x(u,C.G,C.h,C.l),1),C.ag],v)
u=x.e
if(u!=null){t=x.f?$.ay:C.y
v.push(A.y(w,A.h(u,w,w,w,w,C.zc,w,w),C.r,t,w,w,w,w,w,C.dK,w,w,w))}u=x.r
if(u!=null)v.push(A.h(u,w,w,w,w,C.a6,w,w))
return new A.Q(C.cm,A.L(v,C.u,C.h,C.l,0,w),w)}}
B.aji.prototype={
t(d){var x=null,w=this.d?$.ay:C.y
return A.y(x,A.h(this.c,x,x,x,x,C.zc,x,x),C.r,w,x,x,x,x,x,C.dK,x,x,x)}}
B.aH0.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.cr[A.ek(l)-1])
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
if(k!=null)s=new A.W("Entrou \xe0s "+B.deq(k),!0)
else if(t!=null){k=new A.W("Chegou \xe0s "+B.deq(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bSy
else if(x)k=D.bRA
else k=m.f?D.bR8:D.bSb
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.y(C.H,j?D.aDS:A.x(A.a([A.h(""+A.av(l),n,n,n,n,D.c2N,n,n),C.aQ,A.h(C.be[A.ao(l)-1].toUpperCase(),n,n,n,n,F.t9,n,n)],y.p),C.u,C.h,C.J),C.r,C.ao,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.h(m.b,n,n,n,n,C.a6,n,n)],x)
if(u.length!==0)w.push(new A.Q(M.CP,A.h(u,n,n,n,n,C.L,n,n),n))
return new A.Q(C.fB,A.L(A.a([k,C.dN,A.a3(A.x(w,C.G,C.h,C.l),1),C.ag,new B.aji(o,q,n)],x),C.u,C.h,C.l,0,n),n)}}
B.abV.prototype={
P(){return new B.abW(new A.aa(Date.now(),0,!1),C.lB)}}
B.abW.prototype={
ae(){var x=this
x.ar()
$.aB.b3$.push(x)
x.kl()
x.as=A.ro(C.hE,new B.bIj(x))},
m(){var x,w=this
$.aB.ie(w)
x=w.Q
if(x!=null)x.aJ(0)
x=w.as
if(x!=null)x.aJ(0)
w.a7()},
nj(d){var x
if(d===C.eu)this.kl()
else if(d===C.mN){x=this.Q
if(x!=null)x.aJ(0)}},
kl(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kl=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aJ(0)
x=3
return A.d(A.aVS(),$async$kl)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bIh(u,t))
s=t==null?null:t.b
if(s==null)s=C.kA
u.Q=A.di(s,u.gD4())
case 1:return A.l(v,w)}})
return A.m($async$kl,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gS().G($.bc(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.cd(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.k.eF(C.j.aL(x,1000)/1000)
u=C.k.ah(C.j.aL(x,1000)/C.j.aL(q.z.a,1000),0,1)
t=C.k.ah(A.aS(d,C.dD,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.L(A.a([new A.cg(x,52,s,!1,!0,p),C.ai,A.a3(A.x(A.a([A.h(w,1,C.X,p,p,C.ce,p,p),D.chp],r),C.G,C.h,C.l),1)],r),C.u,C.h,C.l,0,p)
m=!m
if(m)x=A.bqX(C.t,A.kH("/q/"+n.a),C.GW,C.GX,C.Z,"C\xf3digo QR da conta",t)
else x=q.x?A.Bp(0,t,0,t):A.bY(A.x(A.a([C.aE4,C.aC,D.cfz,new A.am(A.cR(C.tb,p,p,q.gD4(),p,p),p)],r),C.u,C.h,C.J),p,p)
x=A.a([s,C.br,A.bY(A.aG(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.bU,A.y(C.bl,A.arQ(C.H,A.y(p,p,C.r,C.ud,p,p,p,p,p,p,p,p,p),p,u),C.r,C.bf,p,p,p,4,p,p,p,p,p),C.M,A.L(A.a([A.a3(A.h("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c65,p,p),1),D.cpA],r),C.u,C.h,C.l,0,p)],r))
return A.x(x,C.E,C.h,C.l)}}
B.aTx.prototype={}
B.aTT.prototype={}
B.aTY.prototype={}
B.Vg.prototype={
P(){return new B.agY(B.dvm(D.aqu,D.bsc),null,null)}}
B.agY.prototype={
gKn(){var x,w=this,v=w.e
if(v===$){x=A.cF(null,O.N_,null,null,w)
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
if(!(w!=null&&w.a!=null))x.aCs(0,!0)}},
nj(d){if(this.f)return
if(d===C.eu)this.d.jY(0)
else if(d===C.mN)this.d.cZ(0)},
m(){var x=this
$.aB.ie(x)
x.gKn().m()
x.d.m()
x.aPx()},
DF(d){return this.b8V(d)},
b8V(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$DF=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dNK(t)
if(p==null){s=u.c.O(y.q).f
s.XT()
s.a3(D.bZo)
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
return A.d(s.jY(0),$async$DF)
case 5:case 1:return A.l(v,w)}})
return A.m($async$DF,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a5(16),s=x.d,r=y.p,q=A.bY(A.aG(new A.br(C.aw,w,C.az,C.x,A.a([D.bPN,A.eZ(x.gKn(),new B.cr1(x,u),w)],r),w),u,u),w,w),p=A.a5(999)
r=A.a([A.hV(t,A.aG(new A.br(C.aw,w,C.dQ,C.x,A.a([C.iN,new B.a5h(s,x.gb8U(),new B.cr2(),w),q,A.ce(16,A.bY(A.y(w,D.cfU,C.r,w,w,new A.R(C.t,w,A.aV(C.bf,1),p,w,w,C.z),w,w,w,C.dK,w,w,w),w,w),w,w,0,0,w,w)],r),w),v,w),C.bi)],r)
if(x.a.d)r.push(new A.ke(s,new B.cr3(x),w,w,y.n))
return A.x(r,C.E,C.h,C.l)}}
B.XG.prototype={
t(d){return D.ap8}}
B.aFq.prototype={
aZ(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aD(),m=A.be()
m.r=C.t.gv(0)
m.b=C.bR
m.c=4
m.d=C.jm
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cO(n,C.aS,o,o,A.a([],v))
u.au(new A.fa(2,44))
u.au(new A.cW(2,16))
u.Ai(D.bJk,D.yj)
u.au(new A.cW(44,2))
d.e0(u,m)
u=new A.cO(n,C.aS,o,o,A.a([],v))
t=x-44
u.au(new A.fa(t,2))
s=x-16
u.au(new A.cW(s,2))
r=x-2
u.Ai(new A.K(r,16),D.yj)
u.au(new A.cW(r,44))
d.e0(u,m)
u=new A.cO(n,C.aS,o,o,A.a([],v))
q=w-44
u.au(new A.fa(r,q))
p=w-16
u.au(new A.cW(r,p))
r=w-2
u.Ai(new A.K(s,r),D.yj)
u.au(new A.cW(t,r))
d.e0(u,m)
v=new A.cO(n,C.aS,o,o,A.a([],v))
v.au(new A.fa(44,r))
v.au(new A.cW(16,r))
v.Ai(new A.K(2,p),D.yj)
v.au(new A.cW(2,q))
d.e0(v,m)},
dU(d){return!1}}
B.aU1.prototype={}
B.akV.prototype={
m(){var x=this,w=x.bE$
if(w!=null)w.a1(0,x.gfW())
x.bE$=null
x.a7()},
bT(){this.cu()
this.cQ()
this.fX()}}
B.aq7.prototype={
I(){return"DetectionSpeed."+this.b}}
B.a5h.prototype={
P(){return new B.aJZ()}}
B.aJZ.prototype={
b7P(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.ke(x,new B.cb1(this),null,null,y.n)},
Y1(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$Y1=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hd(t,A.u(t).i("hd<1>")).Ye(s.d,!1,B.dNn())
x=2
return A.d(u.jY(0),$async$Y1)
case 2:return A.l(null,w)}})
return A.m($async$Y1,w)},
MF(){var x=0,w=A.n(y.H),v=this,u
var $async$MF=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aJ(0)
x=2
return A.d(y.r.b(u)?u:A.e9(u,y.H),$async$MF)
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
w.d!==$&&A.bw()
w.d=x
w.Y1()},
m(){this.a7()
this.MF()},
nj(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.xP}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jY(0)
break
case 2:w.cZ(0)
break}}}
B.aTR.prototype={}
B.a5k.prototype={
biA(){var x=this
x.CW=$.I5().gavy().Ye(new B.biV(x),!1,new B.biW(x))
x.cx=$.I5().gaD1().li(new B.biX(x))
x.cy=$.I5().gaE5().li(new B.biY(x))},
b86(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aJ(0)
w=x.cx
if(w!=null)w.aJ(0)
w=x.cy
if(w!=null)w.aJ(0)
x.cy=x.cx=x.CW=null
w=x.a
x.sv(0,w.br8(!1,w.r===C.jt?C.jt:C.abi))
return!0},
jY(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jY=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.xT(C.xO,A.xS(null,null,C.xO.geT(0))))
if(s.a.e){x=1
break}r=C.Bn
q=new B.bC7(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.biA()
x=7
return A.d($.I5().ls(0,q),$async$jY)
case 7:p=f
if(!s.db)s.sv(0,s.a.bru(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tA){o=m
if(!s.db)s.sv(0,s.a.brw(C.Bn,o,!0,!1,C.aT,C.jt,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jY,w)},
cZ(d){var x=0,w=A.n(y.H),v=this
var $async$cZ=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b86()?2:3
break
case 2:x=4
return A.d($.I5().cZ(0),$async$cZ)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cZ,w)},
tL(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tL=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ak(A.xT(C.a1k,A.xS(null,null,C.a1k.geT(0))))
if(u.db)A.ak(A.xT(C.xO,A.xS(null,null,C.xO.geT(0))))
if(!t.e){x=1
break}if(t.r===C.jt){x=1
break}x=3
return A.d($.I5().tL(),$async$tL)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tL,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.ha()
x=3
return A.d($.I5().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.xU.prototype={
Me(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.xU(w,v,f,u,t,s,r,k==null?x.w:k)},
br8(d,e){var x=null
return this.Me(x,x,x,x,d,x,e,x)},
bru(d,e,f,g,h,i){return this.Me(d,e,null,f,g,h,i,null)},
brw(d,e,f,g,h,i,j){return this.Me(null,d,e,f,g,h,i,j)},
bqT(d){var x=null
return this.Me(x,x,x,x,x,x,x,d)},
bqO(d){var x=null
return this.Me(x,x,x,x,x,x,d,x)}}
B.az3.prototype={
t(d){var x=null,w=A.a([D.bKu],y.p)
w.push(A.h(C.k5.geT(0),x,x,x,x,C.aa_,x,x))
return A.jZ(A.bY(A.x(w,C.u,C.h,C.J),x,x),C.an,!0)}}
B.bC7.prototype={
ZT(){var x,w,v=this,u=A.F(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("al<1,v>")
x=A.V(new A.al(x,new B.bC8(),w),w.i("b_.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["D<~>()","D<~>({announce:C})","D<~>(mE)","XG(M,tA,e?)","ci(M,xU,e?)","e(M,xU,e?)","~(N,c6)"])
B.cLj.prototype={
$1(d){return new K.FC(L.ye,d,this.a)},
$S:1377}
B.cLg.prototype={
$1(d){return this.a.$0()},
$S:136}
B.cLh.prototype={
$1(d){return this.a.$0()},
$S:136}
B.cLi.prototype={
$1(d){return this.a.$0()},
$S:136}
B.b5O.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:139}
B.cbt.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aJ(0)
x.w=A.di(C.ej,new B.cbs(x))},
$S:0}
B.cbs.prototype={
$0(){return this.a.D5(!0)},
$S:0}
B.cbp.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.cbr.prototype={
$1(d){var x=this.a
return x.p(new B.cbq(x,d))},
$S:13}
B.cbq.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.ch1.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.ch2.prototype={
$1(d){if(d===1)this.a.Qw()},
$S:13}
B.bWm.prototype={
$0(){return A.i2(this.a,!1)},
$S:0}
B.bIj.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bIi())},
$S:62}
B.bIi.prototype={
$0(){},
$S:0}
B.bIh.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).e8(v)
u.z=v>3e7?x:C.lB}},
$S:0}
B.cr2.prototype={
$3(d,e,f){return D.clk},
$S:z+3}
B.cr1.prototype={
$2(d,e){var x=null,w=this.a.gKn().x
w===$&&A.b()
return A.ce(x,A.y(x,x,C.r,C.ud,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:217}
B.cr3.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jt)return C.a7
x=t===C.abj
t=x?C.dq:C.ex
w=A.a5(999)
v=x?"Ligada":"Desligada"
return new A.Q(D.arW,A.bl(u,!0,u,A.f8(!1,u,!0,A.y(u,A.L(A.a([D.aA9,A.y(u,A.h(v,u,u,u,u,A.aI(u,u,x?C.dr:C.cD,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.r,u,u,new A.R(t,u,u,w,u,u,C.z),u,u,u,C.dK,u,u,u)],y.p),C.u,C.h,C.l,0,u),C.r,u,H.kq,E.KA,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbCP(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a5,u),u)},
$S:z+4}
B.cb1.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.ap9}x=e.c
if(x!=null){w=new B.az3(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jM(new B.cb0(this.a,e))},
$S:z+5}
B.cb0.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b7P(u,e)
v.a.toString
x=u.f
v=A.aj(1/0,e.a,e.b)
u=A.aj(1/0,e.c,e.d)
w=A.rU(A.Go(A.DZ(C.H,A.aG($.I5().avD(),x.b,x.a),C.r,C.bp),new A.ag(v,u)),C.x,null)
return w},
$S:117}
B.biV.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1378}
B.biW.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xd(d)},
$S:71}
B.biX.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqO(d))},
$S:1379}
B.biY.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqT(d))},
$S:122}
B.bC8.prototype={
$1(d){return d.c},
$S:1380};(function aliases(){var x=B.akV.prototype
x.aPx=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.afu.prototype,"gD4",0,0,null,["$1$announce","$0"],["D5","kl"],1,0,0)
w(B.ag7.prototype,"gD4","kl",0)
w(B.abW.prototype,"gD4","kl",0)
v(B.agY.prototype,"gb8U","DF",2)
u(B,"dNn","dvp",6)
var t
w(t=B.a5k.prototype,"gbCP","tL",0)
w(t,"geG","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.N,[B.aw8,B.Uh,B.xU,B.bC7])
v(A.bx,[B.cLj,B.cLg,B.cLh,B.cLi,B.b5O,B.cbr,B.ch2,B.bIj,B.cr2,B.cr3,B.cb1,B.biV,B.biW,B.biX,B.biY,B.bC8])
u(B.Jw,A.eQ)
v(A.H,[B.aft,B.ag6,B.Vg,B.a5h])
v(A.a_,[B.aTT,B.aTY,B.aU1,B.aTR])
u(B.afu,B.aTT)
v(A.bQ,[B.cbt,B.cbs,B.cbp,B.cbq,B.ch1,B.bWm,B.bIi,B.bIh])
u(B.ag7,B.aTY)
v(A.G,[B.adM,B.aeF,B.ahV,B.ajz,B.aji,B.aH0,B.XG,B.az3])
u(B.abV,A.dG)
u(B.aTx,A.dB)
u(B.abW,B.aTx)
u(B.akV,B.aU1)
u(B.agY,B.akV)
v(A.cJ,[B.cr1,B.cb0])
u(B.aFq,A.t0)
u(B.aq7,A.fn)
u(B.aJZ,B.aTR)
u(B.a5k,A.d_)
x(B.aTx,A.ep)
x(B.aTT,A.ep)
x(B.aTY,A.ep)
x(B.aU1,A.ep)
w(B.akV,A.i0)
x(B.aTR,A.ep)})()
A.bD(b.typeUniverse,JSON.parse('{"aft":{"H":[],"e":[],"f":[]},"ag6":{"H":[],"e":[],"f":[]},"abV":{"H":[],"e":[],"f":[]},"Jw":{"H":[],"e":[],"f":[]},"afu":{"a_":["aft"],"ep":[]},"ag7":{"a_":["ag6"],"ep":[]},"adM":{"G":[],"e":[],"f":[]},"aeF":{"G":[],"e":[],"f":[]},"ahV":{"G":[],"e":[],"f":[]},"ajz":{"G":[],"e":[],"f":[]},"aji":{"G":[],"e":[],"f":[]},"aH0":{"G":[],"e":[],"f":[]},"abW":{"a_":["abV"],"ep":[]},"Vg":{"H":[],"e":[],"f":[]},"XG":{"G":[],"e":[],"f":[]},"agY":{"a_":["Vg"],"ep":[]},"aFq":{"aX":[]},"a5h":{"H":[],"e":[],"f":[]},"aJZ":{"a_":["a5h"],"ep":[]},"a5k":{"d_":["xU"],"aX":[]},"az3":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cH"),r:x("D<~>"),k:x("r<kM>"),x:x("r<pw>"),G:x("r<Uh>"),v:x("r<fZ>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(v,c,c?,v?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dT"),Y:x("Uh"),N:x("c"),n:x("ke<xU>"),J:x("ls<mE>"),q:x("dk"),z:x("@"),t:x("t<Uh>?"),g:x("t<@>?"),X:x("N?"),u:x("aw8?"),E:x("ua?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.adR=new A.wQ("Hoje",22,null)
D.adT=new A.wQ("D\xe1 entrada em",22,null)
D.c5c=new A.O(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cbi=new A.E("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c5c,C.a3,null,null,null,null,null,null)
D.bKM=new A.Q(C.id,D.cbi,null)
D.ajo=new A.eU(C.H,null,null,D.bKM,null)
D.ap8=new A.nA(C.cD,!0,D.ajo,null)
D.ap9=new A.nA(C.an,!0,null,null)
D.aqu=new B.aq7(0,0,"noDuplicates")
D.aqv=new B.aq7(1,1,"normal")
D.uN=new A.ku(0.5,0.5,null,null,C.bf,null)
D.arW=new A.a1(0,14,0,0)
D.cgN=new A.E("Lanterna",null,C.c1,null,null,null,null,null,null,null)
D.aA9=new A.bJ(1,C.as,D.cgN,null)
D.aDS=new A.b3(C.kH,22,C.y,null,null,null)
D.cmY=new B.aeF("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bQp=new B.Vg(420,!0,null,null)
D.bfp=x([D.cmY,C.U,D.bQp],y.p)
D.bsc=x([C.tJ],y.k)
D.aIw=new A.pw("O meu QR",0)
D.Q2=new A.pw("Scannear",0)
D.bxa=x([D.aIw,D.Q2],y.x)
D.aIv=new A.pw("Cobrar",0)
D.bxK=x([D.Q2,D.aIv],y.x)
D.cqg=x([],y.k)
D.bz4=x([],y.G)
D.bJk=new A.K(16,2)
D.aCH=new A.b2(57911,"MaterialIcons",null,!1)
D.aD5=new A.b3(D.aCH,null,C.t,null,null,null)
D.bKu=new A.Q(C.N8,D.aD5,null)
D.cdq=new A.E("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.c1,null,null,null,null,null,null,null)
D.bKG=new A.Q(C.q2,D.cdq,null)
D.chE=new A.E("Sem marca\xe7\xf5es para hoje.",null,C.c1,null,null,null,null,null,null,null)
D.bL8=new A.Q(C.fB,D.chE,null)
D.cbr=new A.E("Entrada",null,C.hu,null,null,null,null,null,null,null)
D.bLh=new A.Q(E.NB,D.cbr,null)
D.clY=new B.aFq(null)
D.aq4=new A.t_(D.clY,null,C.aT,null,null)
D.bPN=new A.eN(0,0,0,0,null,null,D.aq4,null)
D.yj=new A.b8(14,14)
D.bR8=new A.W("Bilhete",!1)
D.bRA=new A.W("Organizas",!1)
D.bSb=new A.W("Por entrar",!1)
D.bSy=new A.W("Sem bilhete pago",!1)
D.c9z=new A.E("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.bZo=new A.bI(D.c9z,null,null,null,null,null,null,null,null,null,null,null,null,C.S,!1,null,null,null,C.x,null)
D.c2N=new A.O(!0,C.y,null,null,null,null,20,C.F,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c65=new A.O(!0,C.Y,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.il,null,null)
D.c8A=new A.E("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.c1,C.a3,null,null,null,null,null,null)
D.cfz=new A.E("Sem liga\xe7\xe3o",null,C.L,null,null,null,null,null,null,null)
D.cfU=new A.E("\xc0 procura de um QR\u2026",null,C.jr,null,null,null,null,null,null,null)
D.chp=new A.E("Um QR para todos os eventos",null,C.L,null,null,null,null,null,null,null)
D.clb=new B.abV(null)
D.clk=new B.XG(null)
D.cmZ=new B.aeF("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.co3=new B.aft(null)
D.coj=new B.ag6(null)
D.cpA=new B.aji("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["cT5TDEr5JZs+yNrBZ3SdvVWtriY="]=a.current})($__dart_deferred_initializers__);