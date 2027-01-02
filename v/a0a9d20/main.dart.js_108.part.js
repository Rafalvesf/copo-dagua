((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
e1r(d){var x,w,v=A.aX("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fI(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aR6(w,x)},
cVU(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cVU=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.R().b
p===$&&A.b()
x=7
return A.d(p.i5("partner_today",y.z),$async$cVU)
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
l=l==null?null:C.k.G(l)
k=A.az(J.i(q,"arrived"))
k=k==null?null:C.k.G(k)
if(k==null)k=0
J.ba(r,new A.aRB([k,n,m,l]))}}p=A.az(J.i(s,"charged_cents"))
p=p==null?null:C.k.G(p)
if(p==null)p=0
o=A.az(J.i(s,"charged_count"))
o=o==null?null:C.k.G(o)
if(o==null)o=0
v=new B.azB(r,p,o)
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
return A.m($async$cVU,w)},
azB:function azB(d,e,f){this.a=d
this.b=e
this.c=f},
dJu(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d),i=j.h(d,"ticket"),h=A.o(j.h(d,"event_id")),g=j.h(d,"event")
g=A.o(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cU(A.o(x==null?"":x))
w=A.y(j.h(d,"location"))
v=J.p(j.h(d,"role"),"organizer")
u=J.p(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.y(J.i(i,"status")):k
if(s){s=A.az(J.i(i,"quantity"))
s=s==null?k:C.k.G(s)
if(s==null)s=1}else s=1
q=A.az(j.h(d,"table"))
q=q==null?k:C.k.G(q)
p=j.h(d,"checked_in_at")
p=A.cU(A.o(p==null?"":p))
p=p==null?k:p.cW()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.ag(j==null?C.aj:j)
while(j.q()){n=j.gD(j)
if(t.b(n)&&A.cU(A.o(J.i(n,"at")))!=null){m=J.a7(n)
l=m.h(n,"partner")
l=A.o(l==null?"Parceiro":l)
o.push(new A.aQT(A.dg(A.o(m.h(n,"at"))).cW(),l))}}return new B.VN(h,g,x,w,v,u,r,s,q,p,o)},
cVS(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cVS=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.R().b
p===$&&A.b()
x=7
return A.d(p.i5("my_entries",y.z),$async$cVS)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ag(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.ba(r,B.dJu(q))}v=r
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
return A.m($async$cVS,w)},
e0I(d){var x,w,v="public",u=$.R().b
u===$&&A.b()
x=u.gbo().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cX4(w)
u=u.ch
u===$&&A.b()
return u.Nv(0,"entries-"+w,C.zm).Pr(new B.cX1(d),C.If,x.$1("user_id"),v,"event_checkins").Pr(new B.cX2(d),C.If,x.$1("user_id"),v,"booking_arrivals").Pr(new B.cX3(d),C.Ig,x.$1("buyer_id"),v,"event_tickets").Rg(0)},
VN:function VN(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cX4:function cX4(d){this.a=d},
cX1:function cX1(d){this.a=d},
cX2:function cX2(d){this.a=d},
cX3:function cX3(d){this.a=d},
dFX(){return new B.KO(null)},
drF(d){return C.f.aQ(C.l.k(A.fT(d)),2,"0")+":"+C.f.aQ(C.l.k(A.fO(d)),2,"0")},
KO:function KO(d){this.a=d},
ba4:function ba4(){},
ahV:function ahV(d){this.a=d},
ahW:function ahW(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
ciT:function ciT(d){this.a=d},
ciS:function ciS(d){this.a=d},
ciP:function ciP(d,e){this.a=d
this.b=e},
ciR:function ciR(d){this.a=d},
ciQ:function ciQ(d,e){this.a=d
this.b=e},
aiD:function aiD(d){this.a=d},
aiE:function aiE(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cpf:function cpf(d,e){this.a=d
this.b=e},
cpg:function cpg(d){this.a=d},
afX:function afX(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
c0f:function c0f(d){this.a=d},
ah_:function ah_(d,e){this.c=d
this.a=e},
aky:function aky(d,e){this.c=d
this.a=e},
aml:function aml(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
am0:function am0(d,e,f){this.c=d
this.d=e
this.a=f},
aKt:function aKt(d,e){this.c=d
this.a=e},
ae_:function ae_(d){this.a=d},
ae0:function ae0(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bNQ:function bNQ(d){this.a=d},
bNP:function bNP(){},
bNO:function bNO(d,e){this.a=d
this.b=e},
aXr:function aXr(){},
aXN:function aXN(){},
aXT:function aXT(){},
WQ:function WQ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ajC:function ajC(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.ep$=e
_.bH$=f
_.c=_.a=null},
cAU:function cAU(){},
cAT:function cAT(d,e){this.a=d
this.b=e},
cAV:function cAV(d){this.a=d},
Zh:function Zh(d){this.a=d},
aIW:function aIW(d){this.a=d},
aXX:function aXX(){},
anN:function anN(){},
ate:function ate(d,e,f){this.c=d
this.a=e
this.b=f},
dJk(d,e){},
a7c:function a7c(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aND:function aND(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cir:function cir(d){this.a=d},
ciq:function ciq(d,e){this.a=d
this.b=e},
aXL:function aXL(){},
dJh(d,e){var x=null,w=d===D.asg?250:0
return new B.a7f(d,w,e,new A.kU(x,x,y.J),new B.yW(x,C.Ch,x,!1,!1,C.aW,C.jI,1),$.ab())},
a7f:function a7f(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.X$=0
_.a0$=i
_.aF$=_.ba$=0},
bnB:function bnB(d){this.a=d},
bnC:function bnC(d){this.a=d},
bnD:function bnD(d){this.a=d},
bnE:function bnE(d){this.a=d},
yW:function yW(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aCy:function aCy(d){this.a=d},
bGV:function bGV(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bGW:function bGW(){}},D,F,E,G,H,I,K,L,M,N
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[13],B)
D=c[285]
F=c[87]
E=c[291]
G=c[287]
H=c[288]
I=c[124]
K=c[240]
L=c[289]
M=c[286]
N=c[290]
B.azB.prototype={}
B.VN.prototype={}
B.KO.prototype={
b8(d,e){var x=y.E
return e.F(A.cF($.b9(),new B.ba4(),y.D,x),x)===C.dw?D.ctC:D.ctn}}
B.ahV.prototype={
O(){return new B.ahW()}}
B.ahW.prototype={
ad(){var x=this
x.aq()
$.aC.b3$.push(x)
x.kA()
x.r=B.e0I(new B.ciT(x))},
m(){var x,w,v=this
$.aC.iE(v)
x=v.w
if(x!=null)x.au(0)
x=v.r
if(x!=null){w=$.R().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yD(x)}v.a8()},
nr(d){if(d===C.eP)this.kA()},
E4(d){return this.bbG(d)},
kA(){return this.E4(!1)},
bbG(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$E4=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.H(y.N,y.Y)
o=u.e
o=J.ag(o==null?D.bBw:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cVS(),$async$E4)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.ciP(u,s))
if(!d||s==null){x=1
break}for(o=J.ag(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga6(t).b:null}if(q!=null){p=u.c.R(y.q).f
o=A.f(q,null,null,null,null,null,null,null)
p.a2(new A.bK(o,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$E4,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gE3(),n=q.d,m=n?1:0
if(n)n=D.bhD
else{n=y.p
x=A.a([D.cq4,C.jA,D.afY,C.ax],n)
w=p==null
if(w&&!q.f)x.push(M.aav)
else if(w)x.push(new B.aky(o,null))
else if(J.dN(p))x.push(D.bN6)
else{w=A.a([],n)
for(v=A.d2(p,0,y.Y),u=J.ag(v.a),t=v.b,v=new A.b8(u,t,A.v(v).i("b8<1>"));v.q();){s=v.c
s=s>=0?new A.T(t+s,u.gD(u)):A.ah(A.bI())
r=A.a([],n)
if(s.a>0)r.push(D.vC)
r.push(new B.aKt(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.afX(o,D.bhj,m,new B.ciR(q),n,null)}}
B.aiD.prototype={
O(){return new B.aiE()}}
B.aiE.prototype={
ad(){this.aq()
$.aC.b3$.push(this)
this.kA()},
m(){$.aC.iE(this)
this.a8()},
nr(d){if(d===C.eP)this.kA()},
kA(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kA=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cVU(),$async$kA)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.cpf(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kA,w)},
S_(){var x=0,w=A.n(y.H),v=this,u
var $async$S_=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ad(u).ah("/cobrar",null,y.X),$async$S_)
case 2:if(v.c!=null)v.kA()
return A.l(null,w)}})
return A.m($async$S_,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gE3(),k=y.p,j=A.a([D.csd,C.V,new B.WQ(290,!1,l,n),C.jA,G.LF,C.ax],k),i=m==null
if(i&&!o.e)j.push(H.aas)
else if(i)j.push(new B.aky(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bNz)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.K)(x),++u){t=x[u].a
s=t[1]
r=A.a([],v)
q=t[2]
if(q!=null)r.push(q)
q=t[3]
if(q!=null)r.push(q===1?"1 pessoa":A.o(q)+" pessoas")
r=C.e.Y(r,", ")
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
t=p}C.e.n(i,A.a([D.vC,new B.aml(s,r,t,q>0,n,n)],k))}i.push(D.vC)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.aml("Cobrado hoje",k,n,!1,F.cVf(m.b),n))
i.push(D.vC)
C.e.n(j,i)}return new B.afX(l,D.bFL,0,new B.cpg(o),j,n)}}
B.afX.prototype={
t(d){var x=this,w=null,v=A.aN(d,C.aO,y.w).w
return A.cw(w,C.bt,A.bL(!0,A.Ce(A.d9(A.a([new A.M(C.iC,new A.d6(C.b9,w,w,A.iU(C.fC,!1,new B.c0f(d),"Voltar"),w),w),D.bNI,C.ad,A.oS(!1,32,20,x.f,x.e,x.d),C.ba,new A.M(C.bH,A.x(x.r,C.B,C.h,C.i),w)],y.p),w,new A.a_(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a4,!1),!0,w)}}
B.ah_.prototype={
t(d){var x=null
return A.f(this.c,x,x,x,x,C.J,x,x)}}
B.aky.prototype={
t(d){var x=null
return new A.M(C.r7,A.x(A.a([D.ccK,new A.ap(A.d0(C.u3,x,x,this.c,x,x),x)],y.p),C.t,C.h,C.i),x)}}
B.aml.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.f(x.c,w,w,w,w,C.Z,w,w)],v),t=x.d
if(t.length!==0)u.push(A.f(t,w,w,w,w,C.J,w,w))
v=A.a([A.U(A.x(u,C.F,C.h,C.i),1),C.ag],v)
u=x.e
if(u!=null){t=x.f?$.aJ:C.z
v.push(A.w(w,A.f(u,w,w,w,w,C.nn,w,w),C.n,t,w,w,w,w,w,C.e3,w,w,w))}u=x.r
if(u!=null)v.push(A.f(u,w,w,w,w,C.Z,w,w))
return new A.M(C.ch,A.E(v,C.t,C.h,C.i,0,w),w)}}
B.am0.prototype={
t(d){var x=null,w=this.d?$.aJ:C.z
return A.w(x,A.f(this.c,x,x,x,x,C.nn,x,x),C.n,w,x,x,x,x,x,C.e3,x,x,x)}}
B.aKt.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.c1[A.dp(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.o(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.Y(k,", ")
k=m.z
t=k.length===0?n:C.e.ga6(k)
k=m.y
if(k!=null)s=new A.T("Entrou \xe0s "+B.drF(k),!0)
else if(t!=null){k=new A.T("Chegou \xe0s "+B.drF(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bVA
else if(x)k=D.bUm
else k=m.f?D.bTS:D.bV8
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.w(C.E,j?D.aFJ:A.x(A.a([A.f(""+A.aw(l),n,n,n,n,D.c6I,n,n),C.az,A.f(C.aN[A.ai(l)-1].toUpperCase(),n,n,n,n,C.q2,n,n)],y.p),C.t,C.h,C.I),C.n,C.ah,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.f(m.b,n,n,n,n,C.Z,n,n)],x)
if(u.length!==0)w.push(new A.M(L.OW,A.f(u,n,n,n,n,C.J,n,n),n))
return new A.M(C.cH,A.E(A.a([k,C.dt,A.U(A.x(w,C.F,C.h,C.i),1),C.ag,new B.am0(o,q,n)],x),C.t,C.h,C.i,0,n),n)}}
B.ae_.prototype={
O(){return new B.ae0(new A.aa(Date.now(),0,!1),C.mk)}}
B.ae0.prototype={
ad(){var x=this
x.aq()
$.aC.b3$.push(x)
x.kA()
x.as=A.qx(C.hr,new B.bNQ(x))},
m(){var x,w=this
$.aC.iE(w)
x=w.Q
if(x!=null)x.au(0)
x=w.as
if(x!=null)x.au(0)
w.a8()},
nr(d){var x
if(d===C.eP)this.kA()
else if(d===C.nF){x=this.Q
if(x!=null)x.au(0)}},
kA(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kA=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.au(0)
x=3
return A.d(A.aZX(),$async$kA)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bNO(u,t))
s=t==null?null:t.b
if(s==null)s=C.kX
u.Q=A.de(s,u.gE3())
case 1:return A.l(v,w)}})
return A.m($async$kA,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gP().F($.b9(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.cc(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.k.ei(C.l.aO(x,1000)/1000)
u=C.k.aa(C.l.aO(x,1000)/C.l.aO(q.z.a,1000),0,1)
t=C.k.aa(A.aN(d,C.dG,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.E(A.a([new A.cm(x,52,s,!1,!0,p),C.a7,A.U(A.x(A.a([A.f(w,1,C.O,p,p,C.bW,p,p),D.cmc],r),C.F,C.h,C.i),1)],r),C.t,C.h,C.i,0,p)
m=!m
if(m)x=A.bvw(C.u,A.kz("/q/"+n.a),C.zc,C.zd,C.a4,"C\xf3digo QR da conta",t)
else x=q.x?A.zp(0,t,0,t):A.c7(A.x(A.a([C.aFV,C.ax,D.ckf,new A.ap(A.d0(C.u3,p,p,q.gE3(),p,p),p)],r),C.t,C.h,C.I),p,p)
x=A.a([s,C.ba,A.c7(A.aA(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.br,A.w(C.b9,A.bcD(C.E,A.w(p,p,C.n,C.o4,p,p,p,p,p,p,p,p,p),u),C.n,C.be,p,p,p,4,p,p,p,p,p),C.N,A.E(A.a([A.U(A.f("Novo c\xf3digo em "+v+" s",p,p,p,p,D.cac,p,p),1),D.cuW],r),C.t,C.h,C.i,0,p)],r))
return A.x(x,C.B,C.h,C.i)}}
B.aXr.prototype={}
B.aXN.prototype={}
B.aXT.prototype={}
B.WQ.prototype={
O(){return new B.ajC(B.dJh(D.asf,D.bur),null,null)}}
B.ajC.prototype={
gLO(){var x,w=this,v=w.e
if(v===$){x=A.ci(null,N.OI,null,null,w)
w.e!==$&&A.b0()
w.e=x
v=x}return v},
ad(){this.aq()
$.aC.b3$.push(this)},
bZ(){var x,w,v=this
v.dN()
x=v.c
x.toString
if(A.aN(x,null,y.w).w.ax)v.gLO().cR(0)
else{x=v.gLO()
w=x.r
if(!(w!=null&&w.a!=null))x.aFI(0,!0)}},
nr(d){if(this.f)return
if(d===C.eP)this.d.jx(0)
else if(d===C.nF)this.d.cR(0)},
m(){var x=this
$.aC.iE(x)
x.gLO().m()
x.d.m()
x.aTt()},
EE(d){return this.bdL(d)},
bdL(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$EE=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.e1r(t)
if(p==null){s=u.c.R(y.q).f
s.Zv()
s.a2(D.c1S)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cR(0),$async$EE)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ad(r).ah(m,null,y.X),$async$EE)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jx(0),$async$EE)
case 5:case 1:return A.l(v,w)}})
return A.m($async$EE,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.Y(16),s=x.d,r=y.p,q=A.c7(A.aA(A.br(C.al,A.a([D.bSk,A.eU(x.gLO(),new B.cAT(x,u),w)],r),C.x,C.au,w),u,u),w,w),p=A.Y(999)
r=A.a([A.fv(t,A.aA(A.br(C.al,A.a([C.j9,new B.a7c(s,x.gbdK(),new B.cAU(),w),q,A.bW(16,A.c7(A.w(w,D.ckG,C.n,w,w,new A.P(C.u,w,A.aY(C.be,C.K,1),p,w,w,C.y),w,w,w,C.e3,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.d5,w),v,w))],r)
if(x.a.d)r.push(new A.is(s,new B.cAV(x),w,w,y.n))
return A.x(r,C.B,C.h,C.i)}}
B.Zh.prototype={
t(d){return D.aqL}}
B.aIW.prototype={
aY(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aE(),m=A.bb()
m.r=C.u.gu(0)
m.b=C.bM
m.c=4
m.d=C.jC
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cI(n,C.aQ,o,o,A.a([],v))
u.ar(new A.eV(2,44))
u.ar(new A.cS(2,16))
u.B2(D.bLG,C.lx)
u.ar(new A.cS(44,2))
d.dG(u,m)
u=new A.cI(n,C.aQ,o,o,A.a([],v))
t=x-44
u.ar(new A.eV(t,2))
s=x-16
u.ar(new A.cS(s,2))
r=x-2
u.B2(new A.J(r,16),C.lx)
u.ar(new A.cS(r,44))
d.dG(u,m)
u=new A.cI(n,C.aQ,o,o,A.a([],v))
q=w-44
u.ar(new A.eV(r,q))
p=w-16
u.ar(new A.cS(r,p))
r=w-2
u.B2(new A.J(s,r),C.lx)
u.ar(new A.cS(t,r))
d.dG(u,m)
v=new A.cI(n,C.aQ,o,o,A.a([],v))
v.ar(new A.eV(44,r))
v.ar(new A.cS(16,r))
v.B2(new A.J(2,p),C.lx)
v.ar(new A.cS(2,q))
d.dG(v,m)},
e3(d){return!1}}
B.aXX.prototype={}
B.anN.prototype={
m(){var x=this,w=x.bH$
if(w!=null)w.Z(0,x.gh8())
x.bH$=null
x.a8()},
bT(){this.cn()
this.cC()
this.h9()}}
B.ate.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a7c.prototype={
O(){return new B.aND()}}
B.aND.prototype={
bcy(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.is(x,new B.cir(this),null,null,y.n)},
ZF(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$ZF=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.fI(t,A.v(t).i("fI<1>")).ZU(s.d,!1,B.e12())
x=2
return A.d(u.jx(0),$async$ZF)
case 2:return A.l(null,w)}})
return A.m($async$ZF,w)},
O9(){var x=0,w=A.n(y.H),v=this,u
var $async$O9=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.au(0)
x=2
return A.d(y.r.b(u)?u:A.e_(u,y.H),$async$O9)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cR(0),$async$O9)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$O9,w)},
ad(){var x,w=this
w.aq()
x=w.a.c
w.d!==$&&A.bG()
w.d=x
w.ZF()},
m(){this.a8()
this.O9()},
nr(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.yN}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jx(0)
break
case 2:w.cR(0)
break}}}
B.aXL.prototype={}
B.a7f.prototype={
bok(){var x=this
x.CW=$.Jm().gayE().ZU(new B.bnB(x),!1,new B.bnC(x))
x.cx=$.Jm().gaGm().hf(new B.bnD(x))
x.cy=$.Jm().gaHt().hf(new B.bnE(x))},
bcT(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.au(0)
w=x.cx
if(w!=null)w.au(0)
w=x.cy
if(w!=null)w.au(0)
x.cy=x.cx=x.CW=null
w=x.a
x.su(0,w.bxy(!1,w.r===C.jI?C.jI:C.ad3))
return!0},
jx(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jx=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.yV(C.yM,A.yU(null,null,C.yM.geE(0))))
if(s.a.e){x=1
break}r=C.Ch
q=new B.bGV(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bok()
x=7
return A.d($.Jm().lz(0,q),$async$jx)
case 7:p=f
if(!s.db)s.su(0,s.a.bxU(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.uc){o=m
if(!s.db)s.su(0,s.a.bxW(C.Ch,o,!0,!1,C.aW,C.jI,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jx,w)},
cR(d){var x=0,w=A.n(y.H),v=this
var $async$cR=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.bcT()?2:3
break
case 2:x=4
return A.d($.Jm().cR(0),$async$cR)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cR,w)},
uf(){var x=0,w=A.n(y.H),v,u=this,t
var $async$uf=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ah(A.yV(C.a39,A.yU(null,null,C.a39.geE(0))))
if(u.db)A.ah(A.yV(C.yM,A.yU(null,null,C.yM.geE(0))))
if(!t.e){x=1
break}if(t.r===C.jI){x=1
break}x=3
return A.d($.Jm().uf(),$async$uf)
case 3:case 1:return A.l(v,w)}})
return A.m($async$uf,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aK(0)
u.fN()
x=3
return A.d($.Jm().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.yW.prototype={
NL(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.yW(w,v,f,u,t,s,r,k==null?x.w:k)},
bxy(d,e){var x=null
return this.NL(x,x,x,x,d,x,e,x)},
bxU(d,e,f,g,h,i){return this.NL(d,e,null,f,g,h,i,null)},
bxW(d,e,f,g,h,i,j){return this.NL(null,d,e,f,g,h,i,j)},
bxi(d){var x=null
return this.NL(x,x,x,x,x,x,x,d)},
bxc(d){var x=null
return this.NL(x,x,x,x,x,x,d,x)}}
B.aCy.prototype={
t(d){var x=null,w=A.a([D.bMO],y.p)
w.push(A.f(C.kg.geE(0),x,x,x,x,C.abN,x,x))
return A.iw(A.c7(A.x(w,C.t,C.h,C.I),x,x),C.ap,!0)}}
B.bGV.prototype={
a0y(){var x,w,v=this,u=A.H(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("al<1,u>")
x=A.W(new A.al(x,new B.bGW(),w),w.i("aS.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["G<~>()","G<~>({announce:B})","G<~>(na)","Zh(L,uc,e?)","cu(L,yW,e?)","e(L,yW,e?)","~(O,cb)"])
B.cX4.prototype={
$1(d){return new I.GL(K.z9,d,this.a)},
$S:1457}
B.cX1.prototype={
$1(d){return this.a.$0()},
$S:164}
B.cX2.prototype={
$1(d){return this.a.$0()},
$S:164}
B.cX3.prototype={
$1(d){return this.a.$0()},
$S:164}
B.ba4.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:126}
B.ciT.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.au(0)
x.w=A.de(C.ef,new B.ciS(x))},
$S:0}
B.ciS.prototype={
$0(){return this.a.E4(!0)},
$S:0}
B.ciP.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.ciR.prototype={
$1(d){var x=this.a
return x.p(new B.ciQ(x,d))},
$S:10}
B.ciQ.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.cpf.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.cpg.prototype={
$1(d){if(d===1)this.a.S_()},
$S:10}
B.c0f.prototype={
$0(){return A.hX(this.a,!1)},
$S:0}
B.bNQ.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bNP())},
$S:56}
B.bNP.prototype={
$0(){},
$S:0}
B.bNO.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).dj(v)
u.z=v>3e7?x:C.mk}},
$S:0}
B.cAU.prototype={
$3(d,e,f){return D.cqj},
$S:z+3}
B.cAT.prototype={
$2(d,e){var x=null,w=this.a.gLO().x
w===$&&A.b()
return A.bW(x,A.w(x,x,C.n,C.o4,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:228}
B.cAV.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jI)return C.aa
x=t===C.ad4
t=x?C.dZ:C.eU
w=A.Y(999)
v=x?"Ligada":"Desligada"
return new A.M(D.atG,A.bv(u,!0,u,A.fD(!1,u,!0,A.w(u,A.E(A.a([D.aBZ,A.w(u,A.f(v,u,u,u,u,A.aL(u,u,x?C.e0:C.c9,u,u,u,u,u,u,u,u,12,u,u,C.D,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.n,u,u,new A.P(t,u,u,w,u,u,C.y),u,u,u,C.e3,u,u,u)],y.p),C.t,C.h,C.i,0,u),C.n,u,C.j1,E.Md,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbJF(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.ac,u),u)},
$S:z+4}
B.cir.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.aqM}x=e.c
if(x!=null){w=new B.aCy(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jA(new B.ciq(this.a,e))},
$S:z+5}
B.ciq.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.bcy(u,e)
v.a.toString
x=u.f
v=A.ao(1/0,e.a,e.b)
u=A.ao(1/0,e.c,e.d)
w=A.r4(A.Hu(A.ri(C.E,A.aA($.Jm().ayJ(),x.b,x.a),C.n,C.bh),new A.aj(v,u)),C.x,null)
return w},
$S:123}
B.bnB.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1458}
B.bnC.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.pm(d)},
$S:75}
B.bnD.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bxc(d))},
$S:1459}
B.bnE.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bxi(d))},
$S:80}
B.bGW.prototype={
$1(d){return d.c},
$S:1460};(function aliases(){var x=B.anN.prototype
x.aTt=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.ahW.prototype,"gE3",0,0,null,["$1$announce","$0"],["E4","kA"],1,0,0)
w(B.aiE.prototype,"gE3","kA",0)
w(B.ae0.prototype,"gE3","kA",0)
v(B.ajC.prototype,"gbdK","EE",2)
u(B,"e12","dJk",6)
var t
w(t=B.a7f.prototype,"gbJF","uf",0)
w(t,"geO","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.O,[B.azB,B.VN,B.yW,B.bGV])
v(A.by,[B.cX4,B.cX1,B.cX2,B.cX3,B.ba4,B.ciR,B.cpg,B.bNQ,B.cAU,B.cAV,B.cir,B.bnB,B.bnC,B.bnD,B.bnE,B.bGW])
u(B.KO,A.eF)
v(A.I,[B.ahV,B.aiD,B.WQ,B.a7c])
v(A.Z,[B.aXN,B.aXT,B.aXX,B.aXL])
u(B.ahW,B.aXN)
v(A.bP,[B.ciT,B.ciS,B.ciP,B.ciQ,B.cpf,B.c0f,B.bNP,B.bNO])
u(B.aiE,B.aXT)
v(A.F,[B.afX,B.ah_,B.aky,B.aml,B.am0,B.aKt,B.Zh,B.aCy])
u(B.ae_,A.dD)
u(B.aXr,A.dy)
u(B.ae0,B.aXr)
u(B.anN,B.aXX)
u(B.ajC,B.anN)
v(A.cr,[B.cAT,B.ciq])
u(B.aIW,A.tH)
u(B.ate,A.fi)
u(B.aND,B.aXL)
u(B.a7f,A.cP)
x(B.aXr,A.eE)
x(B.aXN,A.eE)
x(B.aXT,A.eE)
x(B.aXX,A.eE)
w(B.anN,A.ia)
x(B.aXL,A.eE)})()
A.bA(b.typeUniverse,JSON.parse('{"ahV":{"I":[],"e":[],"h":[]},"aiD":{"I":[],"e":[],"h":[]},"ae_":{"I":[],"e":[],"h":[]},"KO":{"I":[],"e":[],"h":[]},"ahW":{"Z":["ahV"],"eE":[]},"aiE":{"Z":["aiD"],"eE":[]},"afX":{"F":[],"e":[],"h":[]},"ah_":{"F":[],"e":[],"h":[]},"aky":{"F":[],"e":[],"h":[]},"aml":{"F":[],"e":[],"h":[]},"am0":{"F":[],"e":[],"h":[]},"aKt":{"F":[],"e":[],"h":[]},"ae0":{"Z":["ae_"],"eE":[]},"WQ":{"I":[],"e":[],"h":[]},"Zh":{"F":[],"e":[],"h":[]},"ajC":{"Z":["WQ"],"eE":[]},"aIW":{"b_":[]},"a7c":{"I":[],"e":[],"h":[]},"aND":{"Z":["a7c"],"eE":[]},"a7f":{"cP":["yW"],"b_":[]},"aCy":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.A
return{D:x("cH"),r:x("G<~>"),k:x("r<l2>"),x:x("r<e3>"),G:x("r<VN>"),v:x("r<fS>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(u,c,c?,u?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a3<@,@>"),w:x("dF"),Y:x("VN"),N:x("c"),n:x("is<yW>"),J:x("kU<na>"),q:x("dm"),z:x("@"),t:x("t<VN>?"),g:x("t<@>?"),X:x("O?"),u:x("azB?"),E:x("t8?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.afY=new A.my("D\xe1 entrada em",null)
D.c9e=new A.Q(!0,C.u,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfF=new A.C("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c9e,C.a5,null,null,null,null,null,null)
D.bNc=new A.M(C.jg,D.cfF,null)
D.alq=new A.eg(C.E,null,null,D.bNc,null)
D.aqL=new A.mB(C.c9,!0,D.alq,null)
D.aqM=new A.mB(C.ap,!0,null,null)
D.asf=new B.ate(0,0,"noDuplicates")
D.asg=new B.ate(1,1,"normal")
D.vC=new A.ke(0.5,0.5,null,null,C.be,null)
D.atG=new A.a_(0,14,0,0)
D.cly=new A.C("Lanterna",null,C.bY,null,null,null,null,null,null,null)
D.aBZ=new A.bt(1,C.ai,D.cly,null)
D.aFJ=new A.aZ(C.ld,22,C.z,null,null,null)
D.aKA=new A.e3("O meu QR",0,!1,!1)
D.RJ=new A.e3("Scannear",0,!1,!1)
D.bhj=x([D.aKA,D.RJ],y.x)
D.csc=new B.ah_("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bSU=new B.WQ(420,!0,null,null)
D.bhD=x([D.csc,C.V,D.bSU],y.p)
D.bur=x([C.uA],y.k)
D.cvI=x([],y.k)
D.bBw=x([],y.G)
D.aKB=new A.e3("Cobrar",0,!1,!1)
D.bFL=x([D.RJ,D.aKB],y.x)
D.bLG=new A.J(16,2)
D.aEp=new A.b5(57911,"MaterialIcons",null,!1)
D.aEQ=new A.aZ(D.aEp,null,C.u,null,null,null)
D.bMO=new A.M(C.OT,D.aEQ,null)
D.ci0=new A.C("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bY,null,null,null,null,null,null,null)
D.bN6=new A.M(C.r7,D.ci0,null)
D.cmu=new A.C("Sem marca\xe7\xf5es para hoje.",null,C.bY,null,null,null,null,null,null,null)
D.bNz=new A.M(C.cH,D.cmu,null)
D.cfN=new A.C("Entrada",null,C.hg,null,null,null,null,null,null,null)
D.bNI=new A.M(E.Pp,D.cfN,null)
D.cra=new B.aIW(null)
D.arN=new A.tG(D.cra,null,C.aW,null,null)
D.bSk=new A.ep(0,0,0,0,null,null,D.arN,null)
D.bTS=new A.T("Bilhete",!1)
D.bUm=new A.T("Organizas",!1)
D.bV8=new A.T("Por entrar",!1)
D.bVA=new A.T("Sem bilhete pago",!1)
D.cdU=new A.C("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c1S=new A.bK(D.cdU,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.x,null)
D.c6I=new A.Q(!0,C.z,null,null,null,null,20,C.D,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cac=new A.Q(!0,C.a0,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.cz,null,null)
D.ccK=new A.C("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bY,C.a5,null,null,null,null,null,null)
D.ckf=new A.C("Sem liga\xe7\xe3o",null,C.J,null,null,null,null,null,null,null)
D.ckG=new A.C("\xc0 procura de um QR\u2026",null,C.hf,null,null,null,null,null,null,null)
D.cmc=new A.C("Um QR para todos os eventos",null,C.J,null,null,null,null,null,null,null)
D.cq4=new B.ae_(null)
D.cqj=new B.Zh(null)
D.csd=new B.ah_("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.ctn=new B.ahV(null)
D.ctC=new B.aiD(null)
D.cuW=new B.am0("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["EnLjrFQirWdO16cyOsRtFJU4TFQ="]=a.current})($__dart_deferred_initializers__);