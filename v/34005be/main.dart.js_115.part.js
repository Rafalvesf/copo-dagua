((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,B={
dP1(d){var x,w,v=A.aT("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fo(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aNl(w,x)},
cLa(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cLa=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.hW("partner_today",y.z),$async$cLa)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.ak(o==null?C.ai:o)
while(o.q()){q=o.gD(o)
if(p.b(q)){n=J.i(q,"event")
n=A.p(n==null?"Evento":n)
m=A.x(J.i(q,"booking_number"))
l=A.aC(J.i(q,"people"))
l=l==null?null:C.l.G(l)
k=A.aC(J.i(q,"arrived"))
k=k==null?null:C.l.G(k)
if(k==null)k=0
J.bf(r,new A.aNN([k,n,m,l]))}}p=A.aC(J.i(s,"charged_cents"))
p=p==null?null:C.l.G(p)
if(p==null)p=0
o=A.aC(J.i(s,"charged_count"))
o=o==null?null:C.l.G(o)
if(o==null)o=0
v=new B.aw9(r,p,o)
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
return A.m($async$cLa,w)},
aw9:function aw9(d,e,f){this.a=d
this.b=e
this.c=f},
dwJ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
g=A.p(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cM(A.p(x==null?"":x))
w=A.x(j.h(d,"location"))
v=J.o(j.h(d,"role"),"organizer")
u=J.o(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.x(J.i(i,"status")):k
if(s){s=A.aC(J.i(i,"quantity"))
s=s==null?k:C.l.G(s)
if(s==null)s=1}else s=1
q=A.aC(j.h(d,"table"))
q=q==null?k:C.l.G(q)
p=j.h(d,"checked_in_at")
p=A.cM(A.p(p==null?"":p))
p=p==null?k:p.cP()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.ak(j==null?C.ai:j)
while(j.q()){n=j.gD(j)
if(t.b(n)&&A.cM(A.p(J.i(n,"at")))!=null){m=J.a6(n)
l=m.h(n,"partner")
l=A.p(l==null?"Parceiro":l)
o.push(new A.aN9(A.db(A.p(m.h(n,"at"))).cP(),l))}}return new B.Ue(h,g,x,w,v,u,r,s,q,p,o)},
cL8(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cL8=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.hW("my_entries",y.z),$async$cL8)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ak(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bf(r,B.dwJ(q))}v=r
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
return A.m($async$cL8,w)},
dOj(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbr().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cMl(w)
u=u.ch
u===$&&A.b()
return u.M_(0,"entries-"+w,C.yB).NS(new B.cMi(d),C.GT,x.$1("user_id"),v,"event_checkins").NS(new B.cMj(d),C.GT,x.$1("user_id"),v,"booking_arrivals").NS(new B.cMk(d),C.GU,x.$1("buyer_id"),v,"event_tickets").PG(0)},
Ue:function Ue(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cMl:function cMl(d){this.a=d},
cMi:function cMi(d){this.a=d},
cMj:function cMj(d){this.a=d},
cMk:function cMk(d){this.a=d},
dth(){return new B.Jy(null)},
dfx(d){return C.f.aP(C.j.k(A.ho(d)),2,"0")+":"+C.f.aP(C.j.k(A.ha(d)),2,"0")},
Jy:function Jy(d){this.a=d},
b5G:function b5G(){},
afl:function afl(d){this.a=d},
afm:function afm(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
cbZ:function cbZ(d){this.a=d},
cbY:function cbY(d){this.a=d},
cbV:function cbV(d,e){this.a=d
this.b=e},
cbX:function cbX(d){this.a=d},
cbW:function cbW(d,e){this.a=d
this.b=e},
afZ:function afZ(d){this.a=d},
ag_:function ag_(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
chJ:function chJ(d,e){this.a=d
this.b=e},
chK:function chK(d){this.a=d},
adB:function adB(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bVZ:function bVZ(d){this.a=d},
aew:function aew(d,e){this.c=d
this.a=e},
ahN:function ahN(d,e){this.c=d
this.a=e},
ajt:function ajt(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ajb:function ajb(d,e,f){this.c=d
this.d=e
this.a=f},
aH_:function aH_(d,e){this.c=d
this.a=e},
abR:function abR(d){this.a=d},
abS:function abS(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bId:function bId(d){this.a=d},
bIc:function bIc(){},
bIb:function bIb(d,e){this.a=d
this.b=e},
aTt:function aTt(){},
aTP:function aTP(){},
aTU:function aTU(){},
Vc:function Vc(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agR:function agR(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.eb$=e
_.bD$=f
_.c=_.a=null},
crO:function crO(){},
crN:function crN(d,e){this.a=d
this.b=e},
crP:function crP(d){this.a=d},
Xz:function Xz(d){this.a=d},
aFs:function aFs(d){this.a=d},
aTY:function aTY(){},
akP:function akP(){},
aq4:function aq4(d,e,f){this.c=d
this.a=e
this.b=f},
dwz(d,e){},
a56:function a56(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aJY:function aJY(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cbx:function cbx(d){this.a=d},
cbw:function cbw(d,e){this.a=d
this.b=e},
aTN:function aTN(){},
dww(d,e){var x=null,w=d===D.aqj?250:0
return new B.a59(d,w,e,new A.lp(x,x,y.J),new B.xY(x,C.Bo,x,!1,!1,C.aV,C.jx,1),$.ab())},
a59:function a59(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.X$=0
_.a0$=i
_.aG$=_.bu$=0},
biK:function biK(d){this.a=d},
biL:function biL(d){this.a=d},
biM:function biM(d){this.a=d},
biN:function biN(d){this.a=d},
xY:function xY(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
az6:function az6(d){this.a=d},
bC0:function bC0(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bC1:function bC1(){}},D,G,E,H,I,K,L,M,N,O
J=c[1]
A=c[0]
C=c[2]
F=c[276]
B=a.updateHolder(c[13],B)
D=c[273]
G=c[85]
E=c[279]
H=c[193]
I=c[275]
K=c[122]
L=c[233]
M=c[277]
N=c[274]
O=c[278]
B.aw9.prototype={}
B.Ue.prototype={}
B.Jy.prototype={
b8(d,e){var x=y.E
return e.F(A.cz($.bd(),new B.b5G(),y.D,x),x)===C.dp?D.cor:D.coc}}
B.afl.prototype={
R(){return new B.afm()}}
B.afm.prototype={
ag(){var x=this
x.aq()
$.az.b3$.push(x)
x.kg()
x.r=B.dOj(new B.cbZ(x))},
m(){var x,w,v=this
$.az.iv(v)
x=v.w
if(x!=null)x.aJ(0)
x=v.r
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.y4(x)}v.a8()},
nc(d){if(d===C.ey)this.kg()},
D2(d){return this.b74(d)},
kg(){return this.D2(!1)},
b74(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$D2=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.F(y.N,y.Y)
o=u.e
o=J.ak(o==null?D.byR:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cL8(),$async$D2)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.cbV(u,s))
if(!d||s==null){x=1
break}for(o=J.ak(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga5(t).b:null}if(q!=null){p=u.c.O(y.q).f
o=A.h(q,null,null,null,null,null,null,null)
p.a3(new A.bK(o,null,null,null,null,null,null,null,null,null,null,null,null,C.S,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$D2,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gD1(),n=q.d,m=n?1:0
if(n)n=D.bfa
else{n=y.p
x=A.a([D.cll,C.jl,D.aed,C.aD],n)
w=p==null
if(w&&!q.f)x.push(N.a8N)
else if(w)x.push(new B.ahN(o,null))
else if(J.dB(p))x.push(D.bKn)
else{w=A.a([],n)
for(v=A.d5(p,0,y.Y),u=J.ak(v.a),t=v.b,v=new A.bg(u,t,A.u(v).i("bg<1>"));v.q();){s=v.c
s=s>=0?new A.V(t+s,u.gD(u)):A.ag(A.bI())
r=A.a([],n)
if(s.a>0)r.push(D.uS)
r.push(new B.aH_(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.adB(o,D.bwR,m,new B.cbX(q),n,null)}}
B.afZ.prototype={
R(){return new B.ag_()}}
B.ag_.prototype={
ag(){this.aq()
$.az.b3$.push(this)
this.kg()},
m(){$.az.iv(this)
this.a8()},
nc(d){if(d===C.ey)this.kg()},
kg(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kg=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cLa(),$async$kg)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.chJ(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kg,w)},
Qs(){var x=0,w=A.n(y.H),v=this,u
var $async$Qs=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ae(u).ad("/cobrar",null,y.X),$async$Qs)
case 2:if(v.c!=null)v.kg()
return A.l(null,w)}})
return A.m($async$Qs,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gD1(),k=y.p,j=A.a([D.cn6,C.V,new B.Vc(290,!1,l,n),C.jl,D.aeb,C.aD],k),i=m==null
if(i&&!o.e)j.push(I.a8K)
else if(i)j.push(new B.ahN(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bKQ)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.H)(x),++u){t=x[u].a
s=t[1]
r=A.a([],v)
q=t[2]
if(q!=null)r.push(q)
q=t[3]
if(q!=null)r.push(q===1?"1 pessoa":A.p(q)+" pessoas")
r=C.e.a1(r,", ")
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
t=p}C.e.n(i,A.a([D.uS,new B.ajt(s,r,t,q>0,n,n)],k))}i.push(D.uS)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.ajt("Cobrado hoje",k,n,!1,G.cKx(m.b),n))
i.push(D.uS)
C.e.n(j,i)}return new B.adB(l,D.bxr,0,new B.chK(o),j,n)}}
B.adB.prototype={
t(d){var x=this,w=null,v=A.aP(d,C.b3,y.w).w
return A.cO(w,C.bv,A.bG(!0,A.FZ(A.d8(A.a([new A.O(C.ic,new A.dt(C.bl,w,w,A.kA(C.fn,!1,new B.bVZ(d),"Voltar"),w),w),D.bL_,C.ae,A.a4I(x.f,x.e,x.d),C.bn,new A.O(C.bx,A.w(x.r,C.E,C.h,C.k),w)],y.p),w,new A.a_(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.Y,!1),!0,w)}}
B.aew.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.L,x,x)}}
B.ahN.prototype={
t(d){var x=null
return new A.O(C.qg,A.w(A.a([D.c8L,new A.an(A.cT(C.tf,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.k),x)}}
B.ajt.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.h(x.c,w,w,w,w,C.a5,w,w)],v),t=x.d
if(t.length!==0)u.push(A.h(t,w,w,w,w,C.L,w,w))
v=A.a([A.X(A.w(u,C.G,C.h,C.k),1),C.ad],v)
u=x.e
if(u!=null){t=x.f?$.ay:C.y
v.push(A.y(w,A.h(u,w,w,w,w,C.zk,w,w),C.r,t,w,w,w,w,w,C.dP,w,w,w))}u=x.r
if(u!=null)v.push(A.h(u,w,w,w,w,C.a5,w,w))
return new A.O(C.cr,A.I(v,C.u,C.h,C.k,0,w),w)}}
B.ajb.prototype={
t(d){var x=null,w=this.d?$.ay:C.y
return A.y(x,A.h(this.c,x,x,x,x,C.zk,x,x),C.r,w,x,x,x,x,x,C.dP,x,x,x)}}
B.aH_.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.ck[A.e3(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.p(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.a1(k,", ")
k=m.z
t=k.length===0?n:C.e.ga5(k)
k=m.y
if(k!=null)s=new A.V("Entrou \xe0s "+B.dfx(k),!0)
else if(t!=null){k=new A.V("Chegou \xe0s "+B.dfx(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bSu
else if(x)k=D.bRq
else k=m.f?D.bQW:D.bS5
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.y(C.H,j?D.aDB:A.w(A.a([A.h(""+A.av(l),n,n,n,n,D.c2Y,n,n),C.aN,A.h(C.b8[A.ap(l)-1].toUpperCase(),n,n,n,n,F.td,n,n)],y.p),C.u,C.h,C.I),C.r,C.al,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.h(m.b,n,n,n,n,C.a5,n,n)],x)
if(u.length!==0)w.push(new A.O(M.CO,A.h(u,n,n,n,n,C.L,n,n),n))
return new A.O(C.ep,A.I(A.a([k,C.di,A.X(A.w(w,C.G,C.h,C.k),1),C.ad,new B.ajb(o,q,n)],x),C.u,C.h,C.k,0,n),n)}}
B.abR.prototype={
R(){return new B.abS(new A.aa(Date.now(),0,!1),C.lL)}}
B.abS.prototype={
ag(){var x=this
x.aq()
$.az.b3$.push(x)
x.kg()
x.as=A.rr(C.hH,new B.bId(x))},
m(){var x,w=this
$.az.iv(w)
x=w.Q
if(x!=null)x.aJ(0)
x=w.as
if(x!=null)x.aJ(0)
w.a8()},
nc(d){var x
if(d===C.ey)this.kg()
else if(d===C.mY){x=this.Q
if(x!=null)x.aJ(0)}},
kg(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kg=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aJ(0)
x=3
return A.d(A.aVP(),$async$kg)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bIb(u,t))
s=t==null?null:t.b
if(s==null)s=C.kD
u.Q=A.dj(s,u.gD1())
case 1:return A.l(v,w)}})
return A.m($async$kg,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gP().F($.bd(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.c1(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.l.eD(C.j.aK(x,1000)/1000)
u=C.l.ah(C.j.aK(x,1000)/C.j.aK(q.z.a,1000),0,1)
t=C.l.ah(A.aP(d,C.dr,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.I(A.a([new A.cc(x,52,s,!1,!0,p),C.ag,A.X(A.w(A.a([A.h(w,1,C.R,p,p,C.cc,p,p),D.chA],r),C.G,C.h,C.k),1)],r),C.u,C.h,C.k,0,p)
m=!m
if(m)x=A.axj(C.t,A.jV("/q/"+n.a),C.yr,C.ys,C.Y,"C\xf3digo QR da conta",t)
else x=q.x?A.Bs(0,t,0,t):A.bW(A.w(A.a([C.aDM,C.aD,D.cfL,new A.an(A.cT(C.tf,p,p,q.gD1(),p,p),p)],r),C.u,C.h,C.I),p,p)
x=A.a([s,C.bn,A.bW(A.aB(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.bO,A.y(C.bl,A.arP(C.H,A.y(p,p,C.r,C.up,p,p,p,p,p,p,p,p,p),p,u),C.r,C.bg,p,p,p,4,p,p,p,p,p),C.M,A.I(A.a([A.X(A.h("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c6g,p,p),1),D.cpF],r),C.u,C.h,C.k,0,p)],r))
return A.w(x,C.E,C.h,C.k)}}
B.aTt.prototype={}
B.aTP.prototype={}
B.aTU.prototype={}
B.Vc.prototype={
R(){return new B.agR(B.dww(D.aqi,D.brW),null,null)}}
B.agR.prototype={
gKn(){var x,w=this,v=w.e
if(v===$){x=A.cG(null,O.N5,null,null,w)
w.e!==$&&A.b2()
w.e=x
v=x}return v},
ag(){this.aq()
$.az.b3$.push(this)},
bX(){var x,w,v=this
v.dF()
x=v.c
x.toString
if(A.aP(x,null,y.w).w.ax)v.gKn().cX(0)
else{x=v.gKn()
w=x.r
if(!(w!=null&&w.a!=null))x.aCu(0,!0)}},
nc(d){if(this.f)return
if(d===C.ey)this.d.jz(0)
else if(d===C.mY)this.d.cX(0)},
m(){var x=this
$.az.iv(x)
x.gKn().m()
x.d.m()
x.aPB()},
DB(d){return this.b92(d)},
b92(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$DB=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dP1(t)
if(p==null){s=u.c.O(y.q).f
s.XT()
s.a3(D.bZs)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cX(0),$async$DB)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ae(r).ad(m,null,y.X),$async$DB)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jz(0),$async$DB)
case 5:case 1:return A.l(v,w)}})
return A.m($async$DB,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a5(16),s=x.d,r=y.p,q=A.bW(A.aB(A.bH(C.at,A.a([D.bPv,A.f_(x.gKn(),new B.crN(x,u),w)],r),C.x,C.ay,w),u,u),w,w),p=A.a5(999)
r=A.a([A.i6(t,A.aB(A.bH(C.at,A.a([C.iT,new B.a56(s,x.gb91(),new B.crO(),w),q,A.ca(16,A.bW(A.y(w,D.cg6,C.r,w,w,new A.S(C.t,w,A.b_(C.bg,1),p,w,w,C.z),w,w,w,C.dP,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.dS,w),v,w))],r)
if(x.a.d)r.push(new A.jz(s,new B.crP(x),w,w,y.n))
return A.w(r,C.E,C.h,C.k)}}
B.Xz.prototype={
t(d){return D.aoX}}
B.aFs.prototype={
b2(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aE(),m=A.be()
m.r=C.t.gv(0)
m.b=C.bT
m.c=4
m.d=C.jq
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cP(n,C.aS,o,o,A.a([],v))
u.ar(new A.fa(2,44))
u.ar(new A.cW(2,16))
u.Ah(D.bIY,C.l_)
u.ar(new A.cW(44,2))
d.e_(u,m)
u=new A.cP(n,C.aS,o,o,A.a([],v))
t=x-44
u.ar(new A.fa(t,2))
s=x-16
u.ar(new A.cW(s,2))
r=x-2
u.Ah(new A.L(r,16),C.l_)
u.ar(new A.cW(r,44))
d.e_(u,m)
u=new A.cP(n,C.aS,o,o,A.a([],v))
q=w-44
u.ar(new A.fa(r,q))
p=w-16
u.ar(new A.cW(r,p))
r=w-2
u.Ah(new A.L(s,r),C.l_)
u.ar(new A.cW(t,r))
d.e_(u,m)
v=new A.cP(n,C.aS,o,o,A.a([],v))
v.ar(new A.fa(44,r))
v.ar(new A.cW(16,r))
v.Ah(new A.L(2,p),C.l_)
v.ar(new A.cW(2,q))
d.e_(v,m)},
dZ(d){return!1}}
B.aTY.prototype={}
B.akP.prototype={
m(){var x=this,w=x.bD$
if(w!=null)w.a2(0,x.gfY())
x.bD$=null
x.a8()},
bT(){this.ct()
this.cO()
this.fZ()}}
B.aq4.prototype={
I(){return"DetectionSpeed."+this.b}}
B.a56.prototype={
R(){return new B.aJY()}}
B.aJY.prototype={
b7T(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.jz(x,new B.cbx(this),null,null,y.n)},
Y2(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$Y2=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.he(t,A.u(t).i("he<1>")).Yf(s.d,!1,B.dOE())
x=2
return A.d(u.jz(0),$async$Y2)
case 2:return A.l(null,w)}})
return A.m($async$Y2,w)},
MD(){var x=0,w=A.n(y.H),v=this,u
var $async$MD=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aJ(0)
x=2
return A.d(y.r.b(u)?u:A.ea(u,y.H),$async$MD)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cX(0),$async$MD)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$MD,w)},
ag(){var x,w=this
w.aq()
x=w.a.c
w.d!==$&&A.bB()
w.d=x
w.Y2()},
m(){this.a8()
this.MD()},
nc(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.xW}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jz(0)
break
case 2:w.cX(0)
break}}}
B.aTN.prototype={}
B.a59.prototype={
biK(){var x=this
x.CW=$.I9().gavz().Yf(new B.biK(x),!1,new B.biL(x))
x.cx=$.I9().gaD3().lb(new B.biM(x))
x.cy=$.I9().gaE8().lb(new B.biN(x))},
b8d(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aJ(0)
w=x.cx
if(w!=null)w.aJ(0)
w=x.cy
if(w!=null)w.aJ(0)
x.cy=x.cx=x.CW=null
w=x.a
x.sv(0,w.brk(!1,w.r===C.jx?C.jx:C.abs))
return!0},
jz(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jz=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.xX(C.xV,A.xW(null,null,C.xV.geR(0))))
if(s.a.e){x=1
break}r=C.Bo
q=new B.bC0(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.biK()
x=7
return A.d($.I9().ll(0,q),$async$jz)
case 7:p=f
if(!s.db)s.sv(0,s.a.brF(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tB){o=m
if(!s.db)s.sv(0,s.a.brH(C.Bo,o,!0,!1,C.aV,C.jx,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jz,w)},
cX(d){var x=0,w=A.n(y.H),v=this
var $async$cX=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b8d()?2:3
break
case 2:x=4
return A.d($.I9().cX(0),$async$cX)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cX,w)},
tH(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tH=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ag(A.xX(C.a1t,A.xW(null,null,C.a1t.geR(0))))
if(u.db)A.ag(A.xX(C.xV,A.xW(null,null,C.xV.geR(0))))
if(!t.e){x=1
break}if(t.r===C.jx){x=1
break}x=3
return A.d($.I9().tH(),$async$tH)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tH,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.hb()
x=3
return A.d($.I9().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.xY.prototype={
Mf(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.xY(w,v,f,u,t,s,r,k==null?x.w:k)},
brk(d,e){var x=null
return this.Mf(x,x,x,x,d,x,e,x)},
brF(d,e,f,g,h,i){return this.Mf(d,e,null,f,g,h,i,null)},
brH(d,e,f,g,h,i,j){return this.Mf(null,d,e,f,g,h,i,j)},
br4(d){var x=null
return this.Mf(x,x,x,x,x,x,x,d)},
br_(d){var x=null
return this.Mf(x,x,x,x,x,x,d,x)}}
B.az6.prototype={
t(d){var x=null,w=A.a([D.bK9],y.p)
w.push(A.h(C.k6.geR(0),x,x,x,x,C.aa6,x,x))
return A.k0(A.bW(A.w(w,C.u,C.h,C.I),x,x),C.ap,!0)}}
B.bC0.prototype={
ZU(){var x,w,v=this,u=A.F(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("am<1,v>")
x=A.W(new A.am(x,new B.bC1(),w),w.i("aV.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["D<~>()","D<~>({announce:C})","D<~>(mH)","Xz(M,tB,e?)","cm(M,xY,e?)","e(M,xY,e?)","~(N,cf)"])
B.cMl.prototype={
$1(d){return new K.FH(L.ym,d,this.a)},
$S:1391}
B.cMi.prototype={
$1(d){return this.a.$0()},
$S:159}
B.cMj.prototype={
$1(d){return this.a.$0()},
$S:159}
B.cMk.prototype={
$1(d){return this.a.$0()},
$S:159}
B.b5G.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:134}
B.cbZ.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aJ(0)
x.w=A.dj(C.eo,new B.cbY(x))},
$S:0}
B.cbY.prototype={
$0(){return this.a.D2(!0)},
$S:0}
B.cbV.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.cbX.prototype={
$1(d){var x=this.a
return x.p(new B.cbW(x,d))},
$S:11}
B.cbW.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.chJ.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.chK.prototype={
$1(d){if(d===1)this.a.Qs()},
$S:11}
B.bVZ.prototype={
$0(){return A.i3(this.a,!1)},
$S:0}
B.bId.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bIc())},
$S:57}
B.bIc.prototype={
$0(){},
$S:0}
B.bIb.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).dL(v)
u.z=v>3e7?x:C.lL}},
$S:0}
B.crO.prototype={
$3(d,e,f){return D.clu},
$S:z+3}
B.crN.prototype={
$2(d,e){var x=null,w=this.a.gKn().x
w===$&&A.b()
return A.ca(x,A.y(x,x,C.r,C.up,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:219}
B.crP.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jx)return C.aa
x=t===C.abt
t=x?C.dv:C.eB
w=A.a5(999)
v=x?"Ligada":"Desligada"
return new A.O(D.arI,A.bq(u,!0,u,A.fz(!1,u,!0,A.y(u,A.I(A.a([D.azT,A.y(u,A.h(v,u,u,u,u,A.aM(u,u,x?C.dM:C.cb,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.r,u,u,new A.S(t,u,u,w,u,u,C.z),u,u,u,C.dP,u,u,u)],y.p),C.u,C.h,C.k,0,u),C.r,u,H.ly,E.KG,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbD2(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a6,u),u)},
$S:z+4}
B.cbx.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.aoY}x=e.c
if(x!=null){w=new B.az6(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jo(new B.cbw(this.a,e))},
$S:z+5}
B.cbw.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b7T(u,e)
v.a.toString
x=u.f
v=A.al(1/0,e.a,e.b)
u=A.al(1/0,e.c,e.d)
w=A.qp(A.Gr(A.E1(C.H,A.aB($.I9().avE(),x.b,x.a),C.r,C.bm),new A.ah(v,u)),C.x,null)
return w},
$S:99}
B.biK.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1392}
B.biL.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.x8(d)},
$S:72}
B.biM.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.br_(d))},
$S:1393}
B.biN.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.br4(d))},
$S:118}
B.bC1.prototype={
$1(d){return d.c},
$S:1394};(function aliases(){var x=B.akP.prototype
x.aPB=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.afm.prototype,"gD1",0,0,null,["$1$announce","$0"],["D2","kg"],1,0,0)
w(B.ag_.prototype,"gD1","kg",0)
w(B.abS.prototype,"gD1","kg",0)
v(B.agR.prototype,"gb91","DB",2)
u(B,"dOE","dwz",6)
var t
w(t=B.a59.prototype,"gbD2","tH",0)
w(t,"geE","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.N,[B.aw9,B.Ue,B.xY,B.bC0])
v(A.bu,[B.cMl,B.cMi,B.cMj,B.cMk,B.b5G,B.cbX,B.chK,B.bId,B.crO,B.crP,B.cbx,B.biK,B.biL,B.biM,B.biN,B.bC1])
u(B.Jy,A.eV)
v(A.J,[B.afl,B.afZ,B.Vc,B.a56])
v(A.a2,[B.aTP,B.aTU,B.aTY,B.aTN])
u(B.afm,B.aTP)
v(A.bS,[B.cbZ,B.cbY,B.cbV,B.cbW,B.chJ,B.bVZ,B.bIc,B.bIb])
u(B.ag_,B.aTU)
v(A.G,[B.adB,B.aew,B.ahN,B.ajt,B.ajb,B.aH_,B.Xz,B.az6])
u(B.abR,A.dE)
u(B.aTt,A.dx)
u(B.abS,B.aTt)
u(B.akP,B.aTY)
u(B.agR,B.akP)
v(A.cC,[B.crN,B.cbw])
u(B.aFs,A.uZ)
u(B.aq4,A.fl)
u(B.aJY,B.aTN)
u(B.a59,A.d3)
x(B.aTt,A.ew)
x(B.aTP,A.ew)
x(B.aTU,A.ew)
x(B.aTY,A.ew)
w(B.akP,A.i1)
x(B.aTN,A.ew)})()
A.bF(b.typeUniverse,JSON.parse('{"afl":{"J":[],"e":[],"f":[]},"afZ":{"J":[],"e":[],"f":[]},"abR":{"J":[],"e":[],"f":[]},"Jy":{"J":[],"e":[],"f":[]},"afm":{"a2":["afl"],"ew":[]},"ag_":{"a2":["afZ"],"ew":[]},"adB":{"G":[],"e":[],"f":[]},"aew":{"G":[],"e":[],"f":[]},"ahN":{"G":[],"e":[],"f":[]},"ajt":{"G":[],"e":[],"f":[]},"ajb":{"G":[],"e":[],"f":[]},"aH_":{"G":[],"e":[],"f":[]},"abS":{"a2":["abR"],"ew":[]},"Vc":{"J":[],"e":[],"f":[]},"Xz":{"G":[],"e":[],"f":[]},"agR":{"a2":["Vc"],"ew":[]},"aFs":{"aY":[]},"a56":{"J":[],"e":[],"f":[]},"aJY":{"a2":["a56"],"ew":[]},"a59":{"d3":["xY"],"aY":[]},"az6":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cI"),r:x("D<~>"),k:x("r<kK>"),x:x("r<ic>"),G:x("r<Ue>"),v:x("r<fW>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(v,c,c?,v?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dI"),Y:x("Ue"),N:x("c"),n:x("jz<xY>"),J:x("lp<mH>"),q:x("df"),z:x("@"),t:x("t<Ue>?"),g:x("t<@>?"),X:x("N?"),u:x("aw9?"),E:x("u9?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aeb=new A.rQ("Hoje",22,null)
D.aed=new A.rQ("D\xe1 entrada em",22,null)
D.c5l=new A.P(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cbu=new A.E("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c5l,C.a4,null,null,null,null,null,null)
D.bKt=new A.O(C.ig,D.cbu,null)
D.aj9=new A.eK(C.H,null,null,D.bKt,null)
D.aoX=new A.nD(C.cb,!0,D.aj9,null)
D.aoY=new A.nD(C.ap,!0,null,null)
D.aqi=new B.aq4(0,0,"noDuplicates")
D.aqj=new B.aq4(1,1,"normal")
D.uS=new A.k2(0.5,0.5,null,null,C.bg,null)
D.arI=new A.a_(0,14,0,0)
D.cgX=new A.E("Lanterna",null,C.bW,null,null,null,null,null,null,null)
D.azT=new A.bD(1,C.an,D.cgX,null)
D.aDB=new A.b0(C.kN,22,C.y,null,null,null)
D.cn5=new B.aew("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bQ7=new B.Vc(420,!0,null,null)
D.bfa=x([D.cn5,C.V,D.bQ7],y.p)
D.brW=x([C.tO],y.k)
D.aIk=new A.ic("O meu QR",0)
D.Q7=new A.ic("Scannear",0)
D.bwR=x([D.aIk,D.Q7],y.x)
D.aIj=new A.ic("Cobrar",0)
D.bxr=x([D.Q7,D.aIj],y.x)
D.cql=x([],y.k)
D.byR=x([],y.G)
D.bIY=new A.L(16,2)
D.aCp=new A.b3(57911,"MaterialIcons",null,!1)
D.aCO=new A.b0(D.aCp,null,C.t,null,null,null)
D.bK9=new A.O(C.Ng,D.aCO,null)
D.cdC=new A.E("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bW,null,null,null,null,null,null,null)
D.bKn=new A.O(C.qg,D.cdC,null)
D.chP=new A.E("Sem marca\xe7\xf5es para hoje.",null,C.bW,null,null,null,null,null,null,null)
D.bKQ=new A.O(C.ep,D.chP,null)
D.cbB=new A.E("Entrada",null,C.hx,null,null,null,null,null,null,null)
D.bL_=new A.O(E.NM,D.cbB,null)
D.cm7=new B.aFs(null)
D.apT=new A.t3(D.cm7,null,C.aV,null,null)
D.bPv=new A.eH(0,0,0,0,null,null,D.apT,null)
D.bQW=new A.V("Bilhete",!1)
D.bRq=new A.V("Organizas",!1)
D.bS5=new A.V("Por entrar",!1)
D.bSu=new A.V("Sem bilhete pago",!1)
D.c9M=new A.E("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.bZs=new A.bK(D.c9M,null,null,null,null,null,null,null,null,null,null,null,null,C.S,!1,null,null,null,C.x,null)
D.c2Y=new A.P(!0,C.y,null,null,null,null,20,C.F,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c6g=new A.P(!0,C.a_,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.eH,null,null)
D.c8L=new A.E("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bW,C.a4,null,null,null,null,null,null)
D.cfL=new A.E("Sem liga\xe7\xe3o",null,C.L,null,null,null,null,null,null,null)
D.cg6=new A.E("\xc0 procura de um QR\u2026",null,C.iD,null,null,null,null,null,null,null)
D.chA=new A.E("Um QR para todos os eventos",null,C.L,null,null,null,null,null,null,null)
D.cll=new B.abR(null)
D.clu=new B.Xz(null)
D.cn6=new B.aew("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.coc=new B.afl(null)
D.cor=new B.afZ(null)
D.cpF=new B.ajb("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["EmN7jihx7eSsBvW+B7Nn2i+zJd0="]=a.current})($__dart_deferred_initializers__);