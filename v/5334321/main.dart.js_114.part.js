((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,B={
dRH(d){var x,w,v=A.aV("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fv(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aO_(w,x)},
cN2(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cN2=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i0("partner_today",y.z),$async$cN2)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.ai(o==null?C.ai:o)
while(o.q()){q=o.gD(o)
if(p.b(q)){n=J.i(q,"event")
n=A.p(n==null?"Evento":n)
m=A.x(J.i(q,"booking_number"))
l=A.az(J.i(q,"people"))
l=l==null?null:C.l.G(l)
k=A.az(J.i(q,"arrived"))
k=k==null?null:C.l.G(k)
if(k==null)k=0
J.bc(r,new A.aOr([k,n,m,l]))}}p=A.az(J.i(s,"charged_cents"))
p=p==null?null:C.l.G(p)
if(p==null)p=0
o=A.az(J.i(s,"charged_count"))
o=o==null?null:C.l.G(o)
if(o==null)o=0
v=new B.awL(r,p,o)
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
return A.m($async$cN2,w)},
awL:function awL(d,e,f){this.a=d
this.b=e
this.c=f},
dzf(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
g=A.p(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cQ(A.p(x==null?"":x))
w=A.x(j.h(d,"location"))
v=J.o(j.h(d,"role"),"organizer")
u=J.o(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.x(J.i(i,"status")):k
if(s){s=A.az(J.i(i,"quantity"))
s=s==null?k:C.l.G(s)
if(s==null)s=1}else s=1
q=A.az(j.h(d,"table"))
q=q==null?k:C.l.G(q)
p=j.h(d,"checked_in_at")
p=A.cQ(A.p(p==null?"":p))
p=p==null?k:p.cZ()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.ai(j==null?C.ai:j)
while(j.q()){n=j.gD(j)
if(t.b(n)&&A.cQ(A.p(J.i(n,"at")))!=null){m=J.a7(n)
l=m.h(n,"partner")
l=A.p(l==null?"Parceiro":l)
o.push(new A.aNN(A.da(A.p(m.h(n,"at"))).cZ(),l))}}return new B.Us(h,g,x,w,v,u,r,s,q,p,o)},
cN0(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cN0=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i0("my_entries",y.z),$async$cN0)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ai(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bc(r,B.dzf(q))}v=r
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
return A.m($async$cN0,w)},
dQZ(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbr().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cOd(w)
u=u.ch
u===$&&A.b()
return u.MA(0,"entries-"+w,C.yG).Ot(new B.cOa(d),C.Hb,x.$1("user_id"),v,"event_checkins").Ot(new B.cOb(d),C.Hb,x.$1("user_id"),v,"booking_arrivals").Ot(new B.cOc(d),C.Hc,x.$1("buyer_id"),v,"event_tickets").Qh(0)},
Us:function Us(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cOd:function cOd(d){this.a=d},
cOa:function cOa(d){this.a=d},
cOb:function cOb(d){this.a=d},
cOc:function cOc(d){this.a=d},
dvO(){return new B.JE(null)},
dhM(d){return C.f.aP(C.j.k(A.hp(d)),2,"0")+":"+C.f.aP(C.j.k(A.hd(d)),2,"0")},
JE:function JE(d){this.a=d},
b6v:function b6v(){},
afN:function afN(d){this.a=d},
afO:function afO(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
ccP:function ccP(d){this.a=d},
ccO:function ccO(d){this.a=d},
ccL:function ccL(d,e){this.a=d
this.b=e},
ccN:function ccN(d){this.a=d},
ccM:function ccM(d,e){this.a=d
this.b=e},
agt:function agt(d){this.a=d},
agu:function agu(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
ciT:function ciT(d,e){this.a=d
this.b=e},
ciU:function ciU(d){this.a=d},
ae0:function ae0(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bWt:function bWt(d){this.a=d},
aeX:function aeX(d,e){this.c=d
this.a=e},
aig:function aig(d,e){this.c=d
this.a=e},
ajX:function ajX(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ajF:function ajF(d,e,f){this.c=d
this.d=e
this.a=f},
aHA:function aHA(d,e){this.c=d
this.a=e},
acf:function acf(d){this.a=d},
acg:function acg(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bJb:function bJb(d){this.a=d},
bJa:function bJa(){},
bJ9:function bJ9(d,e){this.a=d
this.b=e},
aU9:function aU9(){},
aUv:function aUv(){},
aUA:function aUA(){},
Vr:function Vr(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ahl:function ahl(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.eb$=e
_.bF$=f
_.c=_.a=null},
ctn:function ctn(){},
ctm:function ctm(d,e){this.a=d
this.b=e},
cto:function cto(d){this.a=d},
XO:function XO(d){this.a=d},
aG0:function aG0(d){this.a=d},
aUE:function aUE(){},
ali:function ali(){},
aqC:function aqC(d,e,f){this.c=d
this.a=e
this.b=f},
dz5(d,e){},
a5t:function a5t(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aKB:function aKB(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
ccn:function ccn(d){this.a=d},
ccm:function ccm(d,e){this.a=d
this.b=e},
aUt:function aUt(){},
dz2(d,e){var x=null,w=d===D.ar4?250:0
return new B.a5w(d,w,e,new A.lt(x,x,y.J),new B.y_(x,C.BC,x,!1,!1,C.aW,C.jy,1),$.ab())},
a5w:function a5w(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.X$=0
_.a_$=i
_.aF$=_.b7$=0},
bjs:function bjs(d){this.a=d},
bjt:function bjt(d){this.a=d},
bju:function bju(d){this.a=d},
bjv:function bjv(d){this.a=d},
y_:function y_(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
azH:function azH(d){this.a=d},
bCZ:function bCZ(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bD_:function bD_(){}},D,G,E,H,I,K,L,M,N
J=c[1]
A=c[0]
C=c[2]
F=c[269]
B=a.updateHolder(c[13],B)
D=c[266]
G=c[82]
E=c[272]
H=c[268]
I=c[120]
K=c[220]
L=c[270]
M=c[267]
N=c[271]
B.awL.prototype={}
B.Us.prototype={}
B.JE.prototype={
ba(d,e){var x=y.E
return e.F(A.cL($.bf(),new B.b6v(),y.D,x),x)===C.dj?D.cqr:D.cqc}}
B.afN.prototype={
P(){return new B.afO()}}
B.afO.prototype={
af(){var x=this
x.ar()
$.ay.b_$.push(x)
x.kk()
x.r=B.dQZ(new B.ccP(x))},
m(){var x,w,v=this
$.ay.ix(v)
x=v.w
if(x!=null)x.aL(0)
x=v.r
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yg(x)}v.a9()},
nf(d){if(d===C.ex)this.kk()},
Dw(d){return this.b8l(d)},
kk(){return this.Dw(!1)},
b8l(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$Dw=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.F(y.N,y.Y)
o=u.e
o=J.ai(o==null?D.bzW:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cN0(),$async$Dw)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.ccL(u,s))
if(!d||s==null){x=1
break}for(o=J.ai(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga6(t).b:null}if(q!=null){p=u.c.O(y.q).f
o=A.h(q,null,null,null,null,null,null,null)
p.a3(new A.bL(o,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$Dw,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gDv(),n=q.d,m=n?1:0
if(n)n=D.bgc
else{n=y.p
x=A.a([D.cni,C.jn,D.aeH,C.aC],n)
w=p==null
if(w&&!q.f)x.push(M.a9e)
else if(w)x.push(new B.aig(o,null))
else if(J.dC(p))x.push(D.bLs)
else{w=A.a([],n)
for(v=A.cZ(p,0,y.Y),u=J.ai(v.a),t=v.b,v=new A.b8(u,t,A.u(v).i("b8<1>"));v.q();){s=v.c
s=s>=0?new A.T(t+s,u.gD(u)):A.ah(A.bD())
r=A.a([],n)
if(s.a>0)r.push(D.uZ)
r.push(new B.aHA(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.ae0(o,D.bxV,m,new B.ccN(q),n,null)}}
B.agt.prototype={
P(){return new B.agu()}}
B.agu.prototype={
af(){this.ar()
$.ay.b_$.push(this)
this.kk()},
m(){$.ay.ix(this)
this.a9()},
nf(d){if(d===C.ex)this.kk()},
kk(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cN2(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.ciT(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
R1(){var x=0,w=A.n(y.H),v=this,u
var $async$R1=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ac(u).ad("/cobrar",null,y.X),$async$R1)
case 2:if(v.c!=null)v.kk()
return A.l(null,w)}})
return A.m($async$R1,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gDv(),k=y.p,j=A.a([D.cp6,C.V,new B.Vr(290,!1,l,n),C.jn,D.aeF,C.aC],k),i=m==null
if(i&&!o.e)j.push(H.a9b)
else if(i)j.push(new B.aig(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bLU)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u].a
s=t[1]
r=A.a([],v)
q=t[2]
if(q!=null)r.push(q)
q=t[3]
if(q!=null)r.push(q===1?"1 pessoa":A.p(q)+" pessoas")
r=C.e.a0(r,", ")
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
t=p}C.e.n(i,A.a([D.uZ,new B.ajX(s,r,t,q>0,n,n)],k))}i.push(D.uZ)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.ajX("Cobrado hoje",k,n,!1,G.cMn(m.b),n))
i.push(D.uZ)
C.e.n(j,i)}return new B.ae0(l,D.byv,0,new B.ciU(o),j,n)}}
B.ae0.prototype={
t(d){var x=this,w=null,v=A.aP(d,C.b3,y.w).w
return A.cS(w,C.bv,A.bG(!0,A.FY(A.db(A.a([new A.N(C.im,new A.dh(C.bk,w,w,A.kb(C.fp,!1,new B.bWt(d),"Voltar"),w),w),D.bM2,C.ad,A.EM(!1,x.f,x.e,x.d),C.bo,new A.N(C.bF,A.w(x.r,C.E,C.h,C.k),w)],y.p),w,new A.X(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a0,!1),!0,w)}}
B.aeX.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.K,x,x)}}
B.aig.prototype={
t(d){var x=null
return new A.N(C.qx,A.w(A.a([D.cao,new A.ao(A.cU(C.tr,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.k),x)}}
B.ajX.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.h(x.c,w,w,w,w,C.a3,w,w)],v),t=x.d
if(t.length!==0)u.push(A.h(t,w,w,w,w,C.K,w,w))
v=A.a([A.Z(A.w(u,C.G,C.h,C.k),1),C.ag],v)
u=x.e
if(u!=null){t=x.f?$.aC:C.y
v.push(A.y(w,A.h(u,w,w,w,w,C.zu,w,w),C.q,t,w,w,w,w,w,C.dT,w,w,w))}u=x.r
if(u!=null)v.push(A.h(u,w,w,w,w,C.a3,w,w))
return new A.N(C.ck,A.H(v,C.u,C.h,C.k,0,w),w)}}
B.ajF.prototype={
t(d){var x=null,w=this.d?$.aC:C.y
return A.y(x,A.h(this.c,x,x,x,x,C.zu,x,x),C.q,w,x,x,x,x,x,C.dT,x,x,x)}}
B.aHA.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.cl[A.e2(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.p(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.a0(k,", ")
k=m.z
t=k.length===0?n:C.e.ga6(k)
k=m.y
if(k!=null)s=new A.T("Entrou \xe0s "+B.dhM(k),!0)
else if(t!=null){k=new A.T("Chegou \xe0s "+B.dhM(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bTQ
else if(x)k=D.bSD
else k=m.f?D.bS7:D.bTo
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.y(C.H,j?D.aEw:A.w(A.a([A.h(""+A.aw(l),n,n,n,n,D.c4s,n,n),C.aJ,A.h(C.b8[A.ap(l)-1].toUpperCase(),n,n,n,n,F.to,n,n)],y.p),C.u,C.h,C.I),C.q,C.ak,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.h(m.b,n,n,n,n,C.a3,n,n)],x)
if(u.length!==0)w.push(new A.N(L.NF,A.h(u,n,n,n,n,C.K,n,n),n))
return new A.N(C.eo,A.H(A.a([k,C.d3,A.Z(A.w(w,C.G,C.h,C.k),1),C.ag,new B.ajF(o,q,n)],x),C.u,C.h,C.k,0,n),n)}}
B.acf.prototype={
P(){return new B.acg(new A.aa(Date.now(),0,!1),C.lZ)}}
B.acg.prototype={
af(){var x=this
x.ar()
$.ay.b_$.push(x)
x.kk()
x.as=A.q4(C.hL,new B.bJb(x))},
m(){var x,w=this
$.ay.ix(w)
x=w.Q
if(x!=null)x.aL(0)
x=w.as
if(x!=null)x.aL(0)
w.a9()},
nf(d){var x
if(d===C.ex)this.kk()
else if(d===C.ng){x=this.Q
if(x!=null)x.aL(0)}},
kk(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aL(0)
x=3
return A.d(A.aWB(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bJ9(u,t))
s=t==null?null:t.b
if(s==null)s=C.kM
u.Q=A.df(s,u.gDv())
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gR().F($.bf(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.c9(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.l.eC(C.j.aM(x,1000)/1000)
u=C.l.ag(C.j.aM(x,1000)/C.j.aM(q.z.a,1000),0,1)
t=C.l.ag(A.aP(d,C.dn,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.H(A.a([new A.ce(x,52,s,!1,!0,p),C.ae,A.Z(A.w(A.a([A.h(w,1,C.P,p,p,C.c6,p,p),D.cjt],r),C.G,C.h,C.k),1)],r),C.u,C.h,C.k,0,p)
m=!m
if(m)x=A.axV(C.t,A.jV("/q/"+n.a),C.yw,C.yx,C.a0,"C\xf3digo QR da conta",t)
else x=q.x?A.BD(0,t,0,t):A.cc(A.w(A.a([C.aEH,C.aC,D.chA,new A.ao(A.cU(C.tr,p,p,q.gDv(),p,p),p)],r),C.u,C.h,C.I),p,p)
x=A.a([s,C.bo,A.cc(A.aA(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.bz,A.y(C.bk,A.asl(C.H,A.y(p,p,C.q,C.q9,p,p,p,p,p,p,p,p,p),p,u),C.q,C.be,p,p,p,4,p,p,p,p,p),C.M,A.H(A.a([A.Z(A.h("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c7S,p,p),1),D.crK],r),C.u,C.h,C.k,0,p)],r))
return A.w(x,C.E,C.h,C.k)}}
B.aU9.prototype={}
B.aUv.prototype={}
B.aUA.prototype={}
B.Vr.prototype={
P(){return new B.ahl(B.dz2(D.ar3,D.bt_),null,null)}}
B.ahl.prototype={
gKY(){var x,w=this,v=w.e
if(v===$){x=A.ct(null,N.Nr,null,null,w)
w.e!==$&&A.b0()
w.e=x
v=x}return v},
af(){this.ar()
$.ay.b_$.push(this)},
bZ(){var x,w,v=this
v.dK()
x=v.c
x.toString
if(A.aP(x,null,y.w).w.ax)v.gKY().d_(0)
else{x=v.gKY()
w=x.r
if(!(w!=null&&w.a!=null))x.aDq(0,!0)}},
nf(d){if(this.f)return
if(d===C.ex)this.d.jC(0)
else if(d===C.ng)this.d.d_(0)},
m(){var x=this
$.ay.ix(x)
x.gKY().m()
x.d.m()
x.aQI()},
E4(d){return this.bai(d)},
bai(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$E4=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dRH(t)
if(p==null){s=u.c.O(y.q).f
s.Yr()
s.a3(D.c_V)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.d_(0),$async$E4)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ac(r).ad(m,null,y.X),$async$E4)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jC(0),$async$E4)
case 5:case 1:return A.l(v,w)}})
return A.m($async$E4,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a5(16),s=x.d,r=y.p,q=A.cc(A.aA(A.bH(C.ar,A.a([D.bQC,A.eX(x.gKY(),new B.ctm(x,u),w)],r),C.x,C.ay,w),u,u),w,w),p=A.a5(999)
r=A.a([A.iz(t,A.aA(A.bH(C.ar,A.a([C.hc,new B.a5t(s,x.gbah(),new B.ctn(),w),q,A.c9(16,A.cc(A.y(w,D.chY,C.q,w,w,new A.S(C.t,w,A.b_(C.be,1),p,w,w,C.z),w,w,w,C.dT,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.dh,w),v,w))],r)
if(x.a.d)r.push(new A.jz(s,new B.cto(x),w,w,y.n))
return A.w(r,C.E,C.h,C.k)}}
B.XO.prototype={
t(d){return D.apE}}
B.aG0.prototype={
aZ(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aD(),m=A.ba()
m.r=C.t.gv(0)
m.b=C.bL
m.c=4
m.d=C.jr
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cI(n,C.aO,o,o,A.a([],v))
u.ao(new A.f9(2,44))
u.ao(new A.cW(2,16))
u.Aw(D.bK1,C.le)
u.ao(new A.cW(44,2))
d.dF(u,m)
u=new A.cI(n,C.aO,o,o,A.a([],v))
t=x-44
u.ao(new A.f9(t,2))
s=x-16
u.ao(new A.cW(s,2))
r=x-2
u.Aw(new A.L(r,16),C.le)
u.ao(new A.cW(r,44))
d.dF(u,m)
u=new A.cI(n,C.aO,o,o,A.a([],v))
q=w-44
u.ao(new A.f9(r,q))
p=w-16
u.ao(new A.cW(r,p))
r=w-2
u.Aw(new A.L(s,r),C.le)
u.ao(new A.cW(t,r))
d.dF(u,m)
v=new A.cI(n,C.aO,o,o,A.a([],v))
v.ao(new A.f9(44,r))
v.ao(new A.cW(16,r))
v.Aw(new A.L(2,p),C.le)
v.ao(new A.cW(2,q))
d.dF(v,m)},
e2(d){return!1}}
B.aUE.prototype={}
B.ali.prototype={
m(){var x=this,w=x.bF$
if(w!=null)w.a1(0,x.gh3())
x.bF$=null
x.a9()},
bT(){this.cv()
this.cR()
this.h4()}}
B.aqC.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a5t.prototype={
P(){return new B.aKB()}}
B.aKB.prototype={
b99(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.jz(x,new B.ccn(this),null,null,y.n)},
YB(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$YB=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hh(t,A.u(t).i("hh<1>")).YP(s.d,!1,B.dRj())
x=2
return A.d(u.jC(0),$async$YB)
case 2:return A.l(null,w)}})
return A.m($async$YB,w)},
Nd(){var x=0,w=A.n(y.H),v=this,u
var $async$Nd=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aL(0)
x=2
return A.d(y.r.b(u)?u:A.e6(u,y.H),$async$Nd)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.d_(0),$async$Nd)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$Nd,w)},
af(){var x,w=this
w.ar()
x=w.a.c
w.d!==$&&A.bC()
w.d=x
w.YB()},
m(){this.a9()
this.Nd()},
nf(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.y6}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jC(0)
break
case 2:w.d_(0)
break}}}
B.aUt.prototype={}
B.a5w.prototype={
bk1(){var x=this
x.CW=$.Ic().gawt().YP(new B.bjs(x),!1,new B.bjt(x))
x.cx=$.Ic().gaE_().le(new B.bju(x))
x.cy=$.Ic().gaF4().le(new B.bjv(x))},
b9u(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aL(0)
w=x.cx
if(w!=null)w.aL(0)
w=x.cy
if(w!=null)w.aL(0)
x.cy=x.cx=x.CW=null
w=x.a
x.sv(0,w.bsV(!1,w.r===C.jy?C.jy:C.abR))
return!0},
jC(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jC=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.xZ(C.y5,A.xY(null,null,C.y5.geW(0))))
if(s.a.e){x=1
break}r=C.BC
q=new B.bCZ(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bk1()
x=7
return A.d($.Ic().ln(0,q),$async$jC)
case 7:p=f
if(!s.db)s.sv(0,s.a.btg(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tE){o=m
if(!s.db)s.sv(0,s.a.bti(C.BC,o,!0,!1,C.aW,C.jy,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jC,w)},
d_(d){var x=0,w=A.n(y.H),v=this
var $async$d_=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b9u()?2:3
break
case 2:x=4
return A.d($.Ic().d_(0),$async$d_)
case 4:case 3:return A.l(null,w)}})
return A.m($async$d_,w)},
tO(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tO=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ah(A.xZ(C.a1O,A.xY(null,null,C.a1O.geW(0))))
if(u.db)A.ah(A.xZ(C.y5,A.xY(null,null,C.y5.geW(0))))
if(!t.e){x=1
break}if(t.r===C.jy){x=1
break}x=3
return A.d($.Ic().tO(),$async$tO)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tO,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.hg()
x=3
return A.d($.Ic().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.y_.prototype={
MQ(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.y_(w,v,f,u,t,s,r,k==null?x.w:k)},
bsV(d,e){var x=null
return this.MQ(x,x,x,x,d,x,e,x)},
btg(d,e,f,g,h,i){return this.MQ(d,e,null,f,g,h,i,null)},
bti(d,e,f,g,h,i,j){return this.MQ(null,d,e,f,g,h,i,j)},
bsF(d){var x=null
return this.MQ(x,x,x,x,x,x,x,d)},
bsz(d){var x=null
return this.MQ(x,x,x,x,x,x,d,x)}}
B.azH.prototype={
t(d){var x=null,w=A.a([D.bLd],y.p)
w.push(A.h(C.k7.geW(0),x,x,x,x,C.aaz,x,x))
return A.kn(A.cc(A.w(w,C.u,C.h,C.I),x,x),C.ao,!0)}}
B.bCZ.prototype={
a_q(){var x,w,v=this,u=A.F(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("am<1,v>")
x=A.W(new A.am(x,new B.bD_(),w),w.i("aS.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:B})","E<~>(mK)","XO(M,tE,e?)","cq(M,y_,e?)","e(M,y_,e?)","~(P,cj)"])
B.cOd.prototype={
$1(d){return new I.FI(K.yr,d,this.a)},
$S:1431}
B.cOa.prototype={
$1(d){return this.a.$0()},
$S:159}
B.cOb.prototype={
$1(d){return this.a.$0()},
$S:159}
B.cOc.prototype={
$1(d){return this.a.$0()},
$S:159}
B.b6v.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:119}
B.ccP.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aL(0)
x.w=A.df(C.e1,new B.ccO(x))},
$S:0}
B.ccO.prototype={
$0(){return this.a.Dw(!0)},
$S:0}
B.ccL.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.ccN.prototype={
$1(d){var x=this.a
return x.p(new B.ccM(x,d))},
$S:11}
B.ccM.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.ciT.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.ciU.prototype={
$1(d){if(d===1)this.a.R1()},
$S:11}
B.bWt.prototype={
$0(){return A.i5(this.a,!1)},
$S:0}
B.bJb.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bJa())},
$S:55}
B.bJa.prototype={
$0(){},
$S:0}
B.bJ9.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).dO(v)
u.z=v>3e7?x:C.lZ}},
$S:0}
B.ctn.prototype={
$3(d,e,f){return D.cnu},
$S:z+3}
B.ctm.prototype={
$2(d,e){var x=null,w=this.a.gKY().x
w===$&&A.b()
return A.c9(x,A.y(x,x,C.q,C.q9,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:222}
B.cto.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jy)return C.a8
x=t===C.abS
t=x?C.dF:C.eA
w=A.a5(999)
v=x?"Ligada":"Desligada"
return new A.N(D.asv,A.bq(u,!0,u,A.fy(!1,u,!0,A.y(u,A.H(A.a([D.aAO,A.y(u,A.h(v,u,u,u,u,A.aL(u,u,x?C.dR:C.c8,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.q,u,u,new A.S(t,u,u,w,u,u,C.z),u,u,u,C.dT,u,u,u)],y.p),C.u,C.h,C.k,0,u),C.q,u,C.ky,E.L_,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbEL(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a9,u),u)},
$S:z+4}
B.ccn.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.apF}x=e.c
if(x!=null){w=new B.azH(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jo(new B.ccm(this.a,e))},
$S:z+5}
B.ccm.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b99(u,e)
v.a.toString
x=u.f
v=A.aj(1/0,e.a,e.b)
u=A.aj(1/0,e.c,e.d)
w=A.qy(A.Gs(A.te(C.H,A.aA($.Ic().awy(),x.b,x.a),C.q,C.bj),new A.ag(v,u)),C.x,null)
return w},
$S:102}
B.bjs.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1432}
B.bjt.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xl(d)},
$S:75}
B.bju.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bsz(d))},
$S:1433}
B.bjv.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bsF(d))},
$S:74}
B.bD_.prototype={
$1(d){return d.c},
$S:1434};(function aliases(){var x=B.ali.prototype
x.aQI=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.afO.prototype,"gDv",0,0,null,["$1$announce","$0"],["Dw","kk"],1,0,0)
w(B.agu.prototype,"gDv","kk",0)
w(B.acg.prototype,"gDv","kk",0)
v(B.ahl.prototype,"gbah","E4",2)
u(B,"dRj","dz5",6)
var t
w(t=B.a5w.prototype,"gbEL","tO",0)
w(t,"geH","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.P,[B.awL,B.Us,B.y_,B.bCZ])
v(A.bF,[B.cOd,B.cOa,B.cOb,B.cOc,B.b6v,B.ccN,B.ciU,B.bJb,B.ctn,B.cto,B.ccn,B.bjs,B.bjt,B.bju,B.bjv,B.bD_])
u(B.JE,A.eT)
v(A.J,[B.afN,B.agt,B.Vr,B.a5t])
v(A.a1,[B.aUv,B.aUA,B.aUE,B.aUt])
u(B.afO,B.aUv)
v(A.bU,[B.ccP,B.ccO,B.ccL,B.ccM,B.ciT,B.bWt,B.bJa,B.bJ9])
u(B.agu,B.aUA)
v(A.G,[B.ae0,B.aeX,B.aig,B.ajX,B.ajF,B.aHA,B.XO,B.azH])
u(B.acf,A.dK)
u(B.aU9,A.dF)
u(B.acg,B.aU9)
u(B.ali,B.aUE)
u(B.ahl,B.ali)
v(A.cN,[B.ctm,B.ccm])
u(B.aG0,A.v1)
u(B.aqC,A.fu)
u(B.aKB,B.aUt)
u(B.a5w,A.d5)
x(B.aU9,A.ew)
x(B.aUv,A.ew)
x(B.aUA,A.ew)
x(B.aUE,A.ew)
w(B.ali,A.i1)
x(B.aUt,A.ew)})()
A.bI(b.typeUniverse,JSON.parse('{"afN":{"J":[],"e":[],"f":[]},"agt":{"J":[],"e":[],"f":[]},"acf":{"J":[],"e":[],"f":[]},"JE":{"J":[],"e":[],"f":[]},"afO":{"a1":["afN"],"ew":[]},"agu":{"a1":["agt"],"ew":[]},"ae0":{"G":[],"e":[],"f":[]},"aeX":{"G":[],"e":[],"f":[]},"aig":{"G":[],"e":[],"f":[]},"ajX":{"G":[],"e":[],"f":[]},"ajF":{"G":[],"e":[],"f":[]},"aHA":{"G":[],"e":[],"f":[]},"acg":{"a1":["acf"],"ew":[]},"Vr":{"J":[],"e":[],"f":[]},"XO":{"G":[],"e":[],"f":[]},"ahl":{"a1":["Vr"],"ew":[]},"aG0":{"aY":[]},"a5t":{"J":[],"e":[],"f":[]},"aKB":{"a1":["a5t"],"ew":[]},"a5w":{"d5":["y_"],"aY":[]},"azH":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cH"),r:x("E<~>"),k:x("r<kM>"),x:x("r<fz>"),G:x("r<Us>"),v:x("r<h1>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(v,c,c?,v?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dM"),Y:x("Us"),N:x("c"),n:x("jz<y_>"),J:x("lt<mK>"),q:x("dm"),z:x("@"),t:x("t<Us>?"),g:x("t<@>?"),X:x("P?"),u:x("awL?"),E:x("rA?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aeF=new A.qu("Hoje",22,null)
D.aeH=new A.qu("D\xe1 entrada em",22,null)
D.c6T=new A.O(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cd8=new A.D("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c6T,C.a4,null,null,null,null,null,null)
D.bLy=new A.N(C.io,D.cd8,null)
D.ajQ=new A.eE(C.H,null,null,D.bLy,null)
D.apE=new A.mP(C.c8,!0,D.ajQ,null)
D.apF=new A.mP(C.ao,!0,null,null)
D.ar3=new B.aqC(0,0,"noDuplicates")
D.ar4=new B.aqC(1,1,"normal")
D.uZ=new A.k_(0.5,0.5,null,null,C.be,null)
D.asv=new A.X(0,14,0,0)
D.ciQ=new A.D("Lanterna",null,C.bX,null,null,null,null,null,null,null)
D.aAO=new A.bx(1,C.al,D.ciQ,null)
D.aEw=new A.aZ(C.kY,22,C.y,null,null,null)
D.cp5=new B.aeX("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bRg=new B.Vr(420,!0,null,null)
D.bgc=x([D.cp5,C.V,D.bRg],y.p)
D.bt_=x([C.tX],y.k)
D.aJf=new A.fz("O meu QR",0)
D.Qq=new A.fz("Scannear",0)
D.bxV=x([D.aJf,D.Qq],y.x)
D.aJd=new A.fz("Cobrar",0)
D.byv=x([D.Qq,D.aJd],y.x)
D.csq=x([],y.k)
D.bzW=x([],y.G)
D.bK1=new A.L(16,2)
D.aDh=new A.b3(57911,"MaterialIcons",null,!1)
D.aDG=new A.aZ(D.aDh,null,C.t,null,null,null)
D.bLd=new A.N(C.NC,D.aDG,null)
D.cfm=new A.D("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bX,null,null,null,null,null,null,null)
D.bLs=new A.N(C.qx,D.cfm,null)
D.cjI=new A.D("Sem marca\xe7\xf5es para hoje.",null,C.bX,null,null,null,null,null,null,null)
D.bLU=new A.N(C.eo,D.cjI,null)
D.cdf=new A.D("Entrada",null,C.h_,null,null,null,null,null,null,null)
D.bM2=new A.N(E.O8,D.cdf,null)
D.co7=new B.aG0(null)
D.aqD=new A.t4(D.co7,null,C.aW,null,null)
D.bQC=new A.ez(0,0,0,0,null,null,D.aqD,null)
D.bS7=new A.T("Bilhete",!1)
D.bSD=new A.T("Organizas",!1)
D.bTo=new A.T("Por entrar",!1)
D.bTQ=new A.T("Sem bilhete pago",!1)
D.cbq=new A.D("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c_V=new A.bL(D.cbq,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)
D.c4s=new A.O(!0,C.y,null,null,null,null,20,C.F,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c7S=new A.O(!0,C.a_,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.dt,null,null)
D.cao=new A.D("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bX,C.a4,null,null,null,null,null,null)
D.chA=new A.D("Sem liga\xe7\xe3o",null,C.K,null,null,null,null,null,null,null)
D.chY=new A.D("\xc0 procura de um QR\u2026",null,C.i5,null,null,null,null,null,null,null)
D.cjt=new A.D("Um QR para todos os eventos",null,C.K,null,null,null,null,null,null,null)
D.cni=new B.acf(null)
D.cnu=new B.XO(null)
D.cp6=new B.aeX("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cqc=new B.afN(null)
D.cqr=new B.agt(null)
D.crK=new B.ajF("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["7vV+aa6MkN7k2CtoartIe3/QVB0="]=a.current})($__dart_deferred_initializers__);