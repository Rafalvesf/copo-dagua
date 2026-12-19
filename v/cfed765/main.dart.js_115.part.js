((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,B={
dPJ(d){var x,w,v=A.aU("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fu(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aNz(w,x)},
cLF(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cLF=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i1("partner_today",y.z),$async$cLF)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.al(o==null?C.ai:o)
while(o.q()){q=o.gD(o)
if(p.b(q)){n=J.i(q,"event")
n=A.p(n==null?"Evento":n)
m=A.y(J.i(q,"booking_number"))
l=A.az(J.i(q,"people"))
l=l==null?null:C.l.G(l)
k=A.az(J.i(q,"arrived"))
k=k==null?null:C.l.G(k)
if(k==null)k=0
J.bf(r,new A.aO0([k,n,m,l]))}}p=A.az(J.i(s,"charged_cents"))
p=p==null?null:C.l.G(p)
if(p==null)p=0
o=A.az(J.i(s,"charged_count"))
o=o==null?null:C.l.G(o)
if(o==null)o=0
v=new B.awo(r,p,o)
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
return A.m($async$cLF,w)},
awo:function awo(d,e,f){this.a=d
this.b=e
this.c=f},
dxp(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
g=A.p(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cP(A.p(x==null?"":x))
w=A.y(j.h(d,"location"))
v=J.o(j.h(d,"role"),"organizer")
u=J.o(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.y(J.i(i,"status")):k
if(s){s=A.az(J.i(i,"quantity"))
s=s==null?k:C.l.G(s)
if(s==null)s=1}else s=1
q=A.az(j.h(d,"table"))
q=q==null?k:C.l.G(q)
p=j.h(d,"checked_in_at")
p=A.cP(A.p(p==null?"":p))
p=p==null?k:p.cY()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.al(j==null?C.ai:j)
while(j.q()){n=j.gD(j)
if(t.b(n)&&A.cP(A.p(J.i(n,"at")))!=null){m=J.a6(n)
l=m.h(n,"partner")
l=A.p(l==null?"Parceiro":l)
o.push(new A.aNn(A.da(A.p(m.h(n,"at"))).cY(),l))}}return new B.Un(h,g,x,w,v,u,r,s,q,p,o)},
cLD(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cLD=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i1("my_entries",y.z),$async$cLD)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.al(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bf(r,B.dxp(q))}v=r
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
return A.m($async$cLD,w)},
dP0(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbv().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cMQ(w)
u=u.ch
u===$&&A.b()
return u.Mv(0,"entries-"+w,C.yw).Op(new B.cMN(d),C.H4,x.$1("user_id"),v,"event_checkins").Op(new B.cMO(d),C.H4,x.$1("user_id"),v,"booking_arrivals").Op(new B.cMP(d),C.H5,x.$1("buyer_id"),v,"event_tickets").Qc(0)},
Un:function Un(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cMQ:function cMQ(d){this.a=d},
cMN:function cMN(d){this.a=d},
cMO:function cMO(d){this.a=d},
cMP:function cMP(d){this.a=d},
dtY(){return new B.JB(null)},
dga(d){return C.f.aP(C.j.k(A.ho(d)),2,"0")+":"+C.f.aP(C.j.k(A.hb(d)),2,"0")},
JB:function JB(d){this.a=d},
b6_:function b6_(){},
afv:function afv(d){this.a=d},
afw:function afw(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
cbV:function cbV(d){this.a=d},
cbU:function cbU(d){this.a=d},
cbR:function cbR(d,e){this.a=d
this.b=e},
cbT:function cbT(d){this.a=d},
cbS:function cbS(d,e){this.a=d
this.b=e},
aga:function aga(d){this.a=d},
agb:function agb(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
chS:function chS(d,e){this.a=d
this.b=e},
chT:function chT(d){this.a=d},
adK:function adK(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bVN:function bVN(d){this.a=d},
aeF:function aeF(d,e){this.c=d
this.a=e},
ahY:function ahY(d,e){this.c=d
this.a=e},
ajE:function ajE(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ajm:function ajm(d,e,f){this.c=d
this.d=e
this.a=f},
aHb:function aHb(d,e){this.c=d
this.a=e},
abZ:function abZ(d){this.a=d},
ac_:function ac_(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bIC:function bIC(d){this.a=d},
bIB:function bIB(){},
bIA:function bIA(d,e){this.a=d
this.b=e},
aTJ:function aTJ(){},
aU4:function aU4(){},
aU9:function aU9(){},
Vm:function Vm(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ah2:function ah2(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.eb$=e
_.bF$=f
_.c=_.a=null},
cs8:function cs8(){},
cs7:function cs7(d,e){this.a=d
this.b=e},
cs9:function cs9(d){this.a=d},
XI:function XI(d){this.a=d},
aFE:function aFE(d){this.a=d},
aUd:function aUd(){},
al_:function al_(){},
aqe:function aqe(d,e,f){this.c=d
this.a=e
this.b=f},
dxf(d,e){},
a5f:function a5f(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aKa:function aKa(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cbt:function cbt(d){this.a=d},
cbs:function cbs(d,e){this.a=d
this.b=e},
aU2:function aU2(){},
dxc(d,e){var x=null,w=d===D.aqM?250:0
return new B.a5i(d,w,e,new A.lp(x,x,y.J),new B.xW(x,C.Bs,x,!1,!1,C.aV,C.jv,1),$.ab())},
a5i:function a5i(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.X$=0
_.Z$=i
_.aE$=_.b7$=0},
biY:function biY(d){this.a=d},
biZ:function biZ(d){this.a=d},
bj_:function bj_(d){this.a=d},
bj0:function bj0(d){this.a=d},
xW:function xW(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
azm:function azm(d){this.a=d},
bCp:function bCp(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bCq:function bCq(){}},D,G,E,H,I,K,L,M,N
J=c[1]
A=c[0]
C=c[2]
F=c[267]
B=a.updateHolder(c[13],B)
D=c[264]
G=c[82]
E=c[270]
H=c[266]
I=c[119]
K=c[219]
L=c[268]
M=c[265]
N=c[269]
B.awo.prototype={}
B.Un.prototype={}
B.JB.prototype={
bc(d,e){var x=y.E
return e.F(A.cO($.bd(),new B.b6_(),y.D,x),x)===C.dy?D.cpv:D.cpg}}
B.afv.prototype={
R(){return new B.afw()}}
B.afw.prototype={
ag(){var x=this
x.av()
$.ay.b_$.push(x)
x.kl()
x.r=B.dP0(new B.cbV(x))},
m(){var x,w,v=this
$.ay.ix(v)
x=v.w
if(x!=null)x.aL(0)
x=v.r
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.ye(x)}v.a9()},
ne(d){if(d===C.ex)this.kl()},
Dq(d){return this.b89(d)},
kl(){return this.Dq(!1)},
b89(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$Dq=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.F(y.N,y.Y)
o=u.e
o=J.al(o==null?D.bzi:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cLD(),$async$Dq)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.cbR(u,s))
if(!d||s==null){x=1
break}for(o=J.al(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga6(t).b:null}if(q!=null){p=u.c.O(y.q).f
o=A.h(q,null,null,null,null,null,null,null)
p.a3(new A.bL(o,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$Dq,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gDp(),n=q.d,m=n?1:0
if(n)n=D.bfD
else{n=y.p
x=A.a([D.cmm,C.jk,D.aev,C.aB],n)
w=p==null
if(w&&!q.f)x.push(M.a96)
else if(w)x.push(new B.ahY(o,null))
else if(J.dB(p))x.push(D.bKO)
else{w=A.a([],n)
for(v=A.d3(p,0,y.Y),u=J.al(v.a),t=v.b,v=new A.be(u,t,A.u(v).i("be<1>"));v.q();){s=v.c
s=s>=0?new A.T(t+s,u.gD(u)):A.ah(A.bF())
r=A.a([],n)
if(s.a>0)r.push(D.uS)
r.push(new B.aHb(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.adK(o,D.bxj,m,new B.cbT(q),n,null)}}
B.aga.prototype={
R(){return new B.agb()}}
B.agb.prototype={
ag(){this.av()
$.ay.b_$.push(this)
this.kl()},
m(){$.ay.ix(this)
this.a9()},
ne(d){if(d===C.ex)this.kl()},
kl(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kl=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cLF(),$async$kl)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.chS(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kl,w)},
QX(){var x=0,w=A.n(y.H),v=this,u
var $async$QX=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ad(u).ad("/cobrar",null,y.X),$async$QX)
case 2:if(v.c!=null)v.kl()
return A.l(null,w)}})
return A.m($async$QX,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gDp(),k=y.p,j=A.a([D.coa,C.V,new B.Vm(290,!1,l,n),C.jk,D.aet,C.aB],k),i=m==null
if(i&&!o.e)j.push(H.a93)
else if(i)j.push(new B.ahY(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bLf)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u].a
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
t=p}C.e.n(i,A.a([D.uS,new B.ajE(s,r,t,q>0,n,n)],k))}i.push(D.uS)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.ajE("Cobrado hoje",k,n,!1,G.cL1(m.b),n))
i.push(D.uS)
C.e.n(j,i)}return new B.adK(l,D.bxU,0,new B.chT(o),j,n)}}
B.adK.prototype={
t(d){var x=this,w=null,v=A.aP(d,C.b4,y.w).w
return A.cS(w,C.bv,A.bG(!0,A.FU(A.db(A.a([new A.O(C.ij,new A.dv(C.bj,w,w,A.kz(C.fm,!1,new B.bVN(d),"Voltar"),w),w),D.bLp,C.ad,A.a4R(x.f,x.e,x.d),C.bo,new A.O(C.bx,A.w(x.r,C.E,C.h,C.k),w)],y.p),w,new A.a0(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a0,!1),!0,w)}}
B.aeF.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.L,x,x)}}
B.ahY.prototype={
t(d){var x=null
return new A.O(C.qq,A.w(A.a([D.c9z,new A.an(A.cT(C.tk,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.k),x)}}
B.ajE.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.h(x.c,w,w,w,w,C.a5,w,w)],v),t=x.d
if(t.length!==0)u.push(A.h(t,w,w,w,w,C.L,w,w))
v=A.a([A.X(A.w(u,C.G,C.h,C.k),1),C.af],v)
u=x.e
if(u!=null){t=x.f?$.aC:C.y
v.push(A.x(w,A.h(u,w,w,w,w,C.zk,w,w),C.r,t,w,w,w,w,w,C.dP,w,w,w))}u=x.r
if(u!=null)v.push(A.h(u,w,w,w,w,C.a5,w,w))
return new A.O(C.cn,A.G(v,C.u,C.h,C.k,0,w),w)}}
B.ajm.prototype={
t(d){var x=null,w=this.d?$.aC:C.y
return A.x(x,A.h(this.c,x,x,x,x,C.zk,x,x),C.r,w,x,x,x,x,x,C.dP,x,x,x)}}
B.aHb.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.ck[A.e2(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.p(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.a1(k,", ")
k=m.z
t=k.length===0?n:C.e.ga6(k)
k=m.y
if(k!=null)s=new A.T("Entrou \xe0s "+B.dga(k),!0)
else if(t!=null){k=new A.T("Chegou \xe0s "+B.dga(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bT6
else if(x)k=D.bRX
else k=m.f?D.bRq:D.bSG
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.x(C.H,j?D.aE4:A.w(A.a([A.h(""+A.av(l),n,n,n,n,D.c3F,n,n),C.aK,A.h(C.b9[A.ap(l)-1].toUpperCase(),n,n,n,n,F.th,n,n)],y.p),C.u,C.h,C.I),C.r,C.am,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.h(m.b,n,n,n,n,C.a5,n,n)],x)
if(u.length!==0)w.push(new A.O(L.CT,A.h(u,n,n,n,n,C.L,n,n),n))
return new A.O(C.ep,A.G(A.a([k,C.de,A.X(A.w(w,C.G,C.h,C.k),1),C.af,new B.ajm(o,q,n)],x),C.u,C.h,C.k,0,n),n)}}
B.abZ.prototype={
R(){return new B.ac_(new A.aa(Date.now(),0,!1),C.lV)}}
B.ac_.prototype={
ag(){var x=this
x.av()
$.ay.b_$.push(x)
x.kl()
x.as=A.rv(C.hJ,new B.bIC(x))},
m(){var x,w=this
$.ay.ix(w)
x=w.Q
if(x!=null)x.aL(0)
x=w.as
if(x!=null)x.aL(0)
w.a9()},
ne(d){var x
if(d===C.ex)this.kl()
else if(d===C.nc){x=this.Q
if(x!=null)x.aL(0)}},
kl(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kl=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aL(0)
x=3
return A.d(A.aW7(),$async$kl)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bIA(u,t))
s=t==null?null:t.b
if(s==null)s=C.kI
u.Q=A.df(s,u.gDp())
case 1:return A.l(v,w)}})
return A.m($async$kl,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gP().F($.bd(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.c2(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.l.eC(C.j.aM(x,1000)/1000)
u=C.l.ah(C.j.aM(x,1000)/C.j.aM(q.z.a,1000),0,1)
t=C.l.ah(A.aP(d,C.dk,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.G(A.a([new A.ce(x,52,s,!1,!0,p),C.ag,A.X(A.w(A.a([A.h(w,1,C.R,p,p,C.cb,p,p),D.ciy],r),C.G,C.h,C.k),1)],r),C.u,C.h,C.k,0,p)
m=!m
if(m)x=A.axy(C.t,A.jV("/q/"+n.a),C.ym,C.yn,C.a0,"C\xf3digo QR da conta",t)
else x=q.x?A.Bw(0,t,0,t):A.bV(A.w(A.a([C.aEg,C.aB,D.cgG,new A.an(A.cT(C.tk,p,p,q.gDp(),p,p),p)],r),C.u,C.h,C.I),p,p)
x=A.a([s,C.bo,A.bV(A.aD(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.bJ,A.x(C.bj,A.arY(C.H,A.x(p,p,C.r,C.uq,p,p,p,p,p,p,p,p,p),p,u),C.r,C.be,p,p,p,4,p,p,p,p,p),C.M,A.G(A.a([A.X(A.h("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c72,p,p),1),D.cqO],r),C.u,C.h,C.k,0,p)],r))
return A.w(x,C.E,C.h,C.k)}}
B.aTJ.prototype={}
B.aU4.prototype={}
B.aU9.prototype={}
B.Vm.prototype={
R(){return new B.ah2(B.dxc(D.aqL,D.bsq),null,null)}}
B.ah2.prototype={
gKT(){var x,w=this,v=w.e
if(v===$){x=A.cs(null,N.Nj,null,null,w)
w.e!==$&&A.aZ()
w.e=x
v=x}return v},
ag(){this.av()
$.ay.b_$.push(this)},
bY(){var x,w,v=this
v.dK()
x=v.c
x.toString
if(A.aP(x,null,y.w).w.ax)v.gKT().cZ(0)
else{x=v.gKT()
w=x.r
if(!(w!=null&&w.a!=null))x.aDg(0,!0)}},
ne(d){if(this.f)return
if(d===C.ex)this.d.jC(0)
else if(d===C.nc)this.d.cZ(0)},
m(){var x=this
$.ay.ix(x)
x.gKT().m()
x.d.m()
x.aQw()},
E_(d){return this.ba7(d)},
ba7(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$E_=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dPJ(t)
if(p==null){s=u.c.O(y.q).f
s.Yn()
s.a3(D.c_8)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cZ(0),$async$E_)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ad(r).ad(m,null,y.X),$async$E_)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jC(0),$async$E_)
case 5:case 1:return A.l(v,w)}})
return A.m($async$E_,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a5(16),s=x.d,r=y.p,q=A.bV(A.aD(A.bH(C.at,A.a([D.bPX,A.eY(x.gKT(),new B.cs7(x,u),w)],r),C.x,C.ay,w),u,u),w,w),p=A.a5(999)
r=A.a([A.ij(t,A.aD(A.bH(C.at,A.a([C.ig,new B.a5f(s,x.gba6(),new B.cs8(),w),q,A.cc(16,A.bV(A.x(w,D.ch2,C.r,w,w,new A.S(C.t,w,A.b_(C.be,1),p,w,w,C.z),w,w,w,C.dP,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.dU,w),v,w))],r)
if(x.a.d)r.push(new A.jy(s,new B.cs9(x),w,w,y.n))
return A.w(r,C.E,C.h,C.k)}}
B.XI.prototype={
t(d){return D.app}}
B.aFE.prototype={
aZ(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aB(),m=A.b8()
m.r=C.t.gv(0)
m.b=C.bL
m.c=4
m.d=C.jo
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cH(n,C.aO,o,o,A.a([],v))
u.an(new A.f7(2,44))
u.an(new A.cV(2,16))
u.As(D.bJp,C.l6)
u.an(new A.cV(44,2))
d.dF(u,m)
u=new A.cH(n,C.aO,o,o,A.a([],v))
t=x-44
u.an(new A.f7(t,2))
s=x-16
u.an(new A.cV(s,2))
r=x-2
u.As(new A.L(r,16),C.l6)
u.an(new A.cV(r,44))
d.dF(u,m)
u=new A.cH(n,C.aO,o,o,A.a([],v))
q=w-44
u.an(new A.f7(r,q))
p=w-16
u.an(new A.cV(r,p))
r=w-2
u.As(new A.L(s,r),C.l6)
u.an(new A.cV(t,r))
d.dF(u,m)
v=new A.cH(n,C.aO,o,o,A.a([],v))
v.an(new A.f7(44,r))
v.an(new A.cV(16,r))
v.As(new A.L(2,p),C.l6)
v.an(new A.cV(2,q))
d.dF(v,m)},
e2(d){return!1}}
B.aUd.prototype={}
B.al_.prototype={
m(){var x=this,w=x.bF$
if(w!=null)w.a0(0,x.gh4())
x.bF$=null
x.a9()},
bS(){this.cu()
this.cR()
this.h5()}}
B.aqe.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a5f.prototype={
R(){return new B.aKa()}}
B.aKa.prototype={
b8Y(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.jy(x,new B.cbt(this),null,null,y.n)},
Yx(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$Yx=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hg(t,A.u(t).i("hg<1>")).YL(s.d,!1,B.dPl())
x=2
return A.d(u.jC(0),$async$Yx)
case 2:return A.l(null,w)}})
return A.m($async$Yx,w)},
N8(){var x=0,w=A.n(y.H),v=this,u
var $async$N8=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aL(0)
x=2
return A.d(y.r.b(u)?u:A.e6(u,y.H),$async$N8)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cZ(0),$async$N8)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$N8,w)},
ag(){var x,w=this
w.av()
x=w.a.c
w.d!==$&&A.bC()
w.d=x
w.Yx()},
m(){this.a9()
this.N8()},
ne(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.xW}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jC(0)
break
case 2:w.cZ(0)
break}}}
B.aU2.prototype={}
B.a5i.prototype={
bjP(){var x=this
x.CW=$.Ia().gawk().YL(new B.biY(x),!1,new B.biZ(x))
x.cx=$.Ia().gaDQ().le(new B.bj_(x))
x.cy=$.Ia().gaEV().le(new B.bj0(x))},
b9i(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aL(0)
w=x.cx
if(w!=null)w.aL(0)
w=x.cy
if(w!=null)w.aL(0)
x.cy=x.cx=x.CW=null
w=x.a
x.sv(0,w.bsH(!1,w.r===C.jv?C.jv:C.abJ))
return!0},
jC(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jC=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.xV(C.xV,A.xU(null,null,C.xV.geX(0))))
if(s.a.e){x=1
break}r=C.Bs
q=new B.bCp(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bjP()
x=7
return A.d($.Ia().lo(0,q),$async$jC)
case 7:p=f
if(!s.db)s.sv(0,s.a.bt2(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tB){o=m
if(!s.db)s.sv(0,s.a.bt4(C.Bs,o,!0,!1,C.aV,C.jv,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jC,w)},
cZ(d){var x=0,w=A.n(y.H),v=this
var $async$cZ=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b9i()?2:3
break
case 2:x=4
return A.d($.Ia().cZ(0),$async$cZ)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cZ,w)},
tN(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tN=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ah(A.xV(C.a1H,A.xU(null,null,C.a1H.geX(0))))
if(u.db)A.ah(A.xV(C.xV,A.xU(null,null,C.xV.geX(0))))
if(!t.e){x=1
break}if(t.r===C.jv){x=1
break}x=3
return A.d($.Ia().tN(),$async$tN)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tN,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.hf()
x=3
return A.d($.Ia().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.xW.prototype={
ML(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.xW(w,v,f,u,t,s,r,k==null?x.w:k)},
bsH(d,e){var x=null
return this.ML(x,x,x,x,d,x,e,x)},
bt2(d,e,f,g,h,i){return this.ML(d,e,null,f,g,h,i,null)},
bt4(d,e,f,g,h,i,j){return this.ML(null,d,e,f,g,h,i,j)},
bsr(d){var x=null
return this.ML(x,x,x,x,x,x,x,d)},
bsl(d){var x=null
return this.ML(x,x,x,x,x,x,d,x)}}
B.azm.prototype={
t(d){var x=null,w=A.a([D.bKA],y.p)
w.push(A.h(C.k8.geX(0),x,x,x,x,C.aaq,x,x))
return A.km(A.bV(A.w(w,C.u,C.h,C.I),x,x),C.ao,!0)}}
B.bCp.prototype={
a_m(){var x,w,v=this,u=A.F(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("am<1,v>")
x=A.V(new A.am(x,new B.bCq(),w),w.i("aV.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:B})","E<~>(mF)","XI(M,tB,e?)","cm(M,xW,e?)","e(M,xW,e?)","~(N,ci)"])
B.cMQ.prototype={
$1(d){return new I.FD(K.yh,d,this.a)},
$S:1403}
B.cMN.prototype={
$1(d){return this.a.$0()},
$S:150}
B.cMO.prototype={
$1(d){return this.a.$0()},
$S:150}
B.cMP.prototype={
$1(d){return this.a.$0()},
$S:150}
B.b6_.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:134}
B.cbV.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aL(0)
x.w=A.df(C.en,new B.cbU(x))},
$S:0}
B.cbU.prototype={
$0(){return this.a.Dq(!0)},
$S:0}
B.cbR.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.cbT.prototype={
$1(d){var x=this.a
return x.p(new B.cbS(x,d))},
$S:11}
B.cbS.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.chS.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.chT.prototype={
$1(d){if(d===1)this.a.QX()},
$S:11}
B.bVN.prototype={
$0(){return A.i2(this.a,!1)},
$S:0}
B.bIC.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bIB())},
$S:58}
B.bIB.prototype={
$0(){},
$S:0}
B.bIA.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).dL(v)
u.z=v>3e7?x:C.lV}},
$S:0}
B.cs8.prototype={
$3(d,e,f){return D.cmy},
$S:z+3}
B.cs7.prototype={
$2(d,e){var x=null,w=this.a.gKT().x
w===$&&A.b()
return A.cc(x,A.x(x,x,C.r,C.uq,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:219}
B.cs9.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jv)return C.a7
x=t===C.abK
t=x?C.dB:C.eA
w=A.a5(999)
v=x?"Ligada":"Desligada"
return new A.O(D.asa,A.br(u,!0,u,A.fx(!1,u,!0,A.x(u,A.G(A.a([D.aAo,A.x(u,A.h(v,u,u,u,u,A.aL(u,u,x?C.dN:C.c7,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.r,u,u,new A.S(t,u,u,w,u,u,C.z),u,u,u,C.dP,u,u,u)],y.p),C.u,C.h,C.k,0,u),C.r,u,C.kw,E.KR,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbEy(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.ab,u),u)},
$S:z+4}
B.cbt.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.apq}x=e.c
if(x!=null){w=new B.azm(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jo(new B.cbs(this.a,e))},
$S:z+5}
B.cbs.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b8Y(u,e)
v.a.toString
x=u.f
v=A.aj(1/0,e.a,e.b)
u=A.aj(1/0,e.c,e.d)
w=A.qv(A.Go(A.tc(C.H,A.aD($.Ia().awp(),x.b,x.a),C.r,C.bk),new A.ag(v,u)),C.x,null)
return w},
$S:102}
B.biY.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1404}
B.biZ.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xj(d)},
$S:73}
B.bj_.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bsl(d))},
$S:1405}
B.bj0.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bsr(d))},
$S:68}
B.bCq.prototype={
$1(d){return d.c},
$S:1406};(function aliases(){var x=B.al_.prototype
x.aQw=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.afw.prototype,"gDp",0,0,null,["$1$announce","$0"],["Dq","kl"],1,0,0)
w(B.agb.prototype,"gDp","kl",0)
w(B.ac_.prototype,"gDp","kl",0)
v(B.ah2.prototype,"gba6","E_",2)
u(B,"dPl","dxf",6)
var t
w(t=B.a5i.prototype,"gbEy","tN",0)
w(t,"geH","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.N,[B.awo,B.Un,B.xW,B.bCp])
v(A.bD,[B.cMQ,B.cMN,B.cMO,B.cMP,B.b6_,B.cbT,B.chT,B.bIC,B.cs8,B.cs9,B.cbt,B.biY,B.biZ,B.bj_,B.bj0,B.bCq])
u(B.JB,A.eU)
v(A.J,[B.afv,B.aga,B.Vm,B.a5f])
v(A.a2,[B.aU4,B.aU9,B.aUd,B.aU2])
u(B.afw,B.aU4)
v(A.bZ,[B.cbV,B.cbU,B.cbR,B.cbS,B.chS,B.bVN,B.bIB,B.bIA])
u(B.agb,B.aU9)
v(A.H,[B.adK,B.aeF,B.ahY,B.ajE,B.ajm,B.aHb,B.XI,B.azm])
u(B.abZ,A.dK)
u(B.aTJ,A.dE)
u(B.ac_,B.aTJ)
u(B.al_,B.aUd)
u(B.ah2,B.al_)
v(A.cM,[B.cs7,B.cbs])
u(B.aFE,A.uY)
u(B.aqe,A.fs)
u(B.aKa,B.aU2)
u(B.a5i,A.d4)
x(B.aTJ,A.ew)
x(B.aU4,A.ew)
x(B.aU9,A.ew)
x(B.aUd,A.ew)
w(B.al_,A.i0)
x(B.aU2,A.ew)})()
A.bI(b.typeUniverse,JSON.parse('{"afv":{"J":[],"e":[],"f":[]},"aga":{"J":[],"e":[],"f":[]},"abZ":{"J":[],"e":[],"f":[]},"JB":{"J":[],"e":[],"f":[]},"afw":{"a2":["afv"],"ew":[]},"agb":{"a2":["aga"],"ew":[]},"adK":{"H":[],"e":[],"f":[]},"aeF":{"H":[],"e":[],"f":[]},"ahY":{"H":[],"e":[],"f":[]},"ajE":{"H":[],"e":[],"f":[]},"ajm":{"H":[],"e":[],"f":[]},"aHb":{"H":[],"e":[],"f":[]},"ac_":{"a2":["abZ"],"ew":[]},"Vm":{"J":[],"e":[],"f":[]},"XI":{"H":[],"e":[],"f":[]},"ah2":{"a2":["Vm"],"ew":[]},"aFE":{"aY":[]},"a5f":{"J":[],"e":[],"f":[]},"aKa":{"a2":["a5f"],"ew":[]},"a5i":{"d4":["xW"],"aY":[]},"azm":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cJ"),r:x("E<~>"),k:x("r<kL>"),x:x("r<i9>"),G:x("r<Un>"),v:x("r<fY>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(v,c,c?,v?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dM"),Y:x("Un"),N:x("c"),n:x("jy<xW>"),J:x("lp<mF>"),q:x("dl"),z:x("@"),t:x("t<Un>?"),g:x("t<@>?"),X:x("N?"),u:x("awo?"),E:x("u7?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aet=new A.qr("Hoje",22,null)
D.aev=new A.qr("D\xe1 entrada em",22,null)
D.c64=new A.P(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ccj=new A.D("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c64,C.a4,null,null,null,null,null,null)
D.bKU=new A.O(C.il,D.ccj,null)
D.ajC=new A.eC(C.H,null,null,D.bKU,null)
D.app=new A.mK(C.c7,!0,D.ajC,null)
D.apq=new A.mK(C.ao,!0,null,null)
D.aqL=new B.aqe(0,0,"noDuplicates")
D.aqM=new B.aqe(1,1,"normal")
D.uS=new A.k_(0.5,0.5,null,null,C.be,null)
D.asa=new A.a0(0,14,0,0)
D.chV=new A.D("Lanterna",null,C.bX,null,null,null,null,null,null,null)
D.aAo=new A.bw(1,C.ak,D.chV,null)
D.aE4=new A.b0(C.k0,22,C.y,null,null,null)
D.co9=new B.aeF("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bQz=new B.Vm(420,!0,null,null)
D.bfD=x([D.co9,C.V,D.bQz],y.p)
D.bsq=x([C.tR],y.k)
D.aIN=new A.i9("O meu QR",0)
D.Qm=new A.i9("Scannear",0)
D.bxj=x([D.aIN,D.Qm],y.x)
D.aIM=new A.i9("Cobrar",0)
D.bxU=x([D.Qm,D.aIM],y.x)
D.cru=x([],y.k)
D.bzi=x([],y.G)
D.bJp=new A.L(16,2)
D.aCT=new A.b3(57911,"MaterialIcons",null,!1)
D.aDh=new A.b0(D.aCT,null,C.t,null,null,null)
D.bKA=new A.O(C.Nu,D.aDh,null)
D.cet=new A.D("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bX,null,null,null,null,null,null,null)
D.bKO=new A.O(C.qq,D.cet,null)
D.ciN=new A.D("Sem marca\xe7\xf5es para hoje.",null,C.bX,null,null,null,null,null,null,null)
D.bLf=new A.O(C.ep,D.ciN,null)
D.ccq=new A.D("Entrada",null,C.h0,null,null,null,null,null,null,null)
D.bLp=new A.O(E.O1,D.ccq,null)
D.cnb=new B.aFE(null)
D.aql=new A.t2(D.cnb,null,C.aV,null,null)
D.bPX=new A.eI(0,0,0,0,null,null,D.aql,null)
D.bRq=new A.T("Bilhete",!1)
D.bRX=new A.T("Organizas",!1)
D.bSG=new A.T("Por entrar",!1)
D.bT6=new A.T("Sem bilhete pago",!1)
D.caB=new A.D("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c_8=new A.bL(D.caB,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)
D.c3F=new A.P(!0,C.y,null,null,null,null,20,C.F,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c72=new A.P(!0,C.Z,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.dq,null,null)
D.c9z=new A.D("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bX,C.a4,null,null,null,null,null,null)
D.cgG=new A.D("Sem liga\xe7\xe3o",null,C.L,null,null,null,null,null,null,null)
D.ch2=new A.D("\xc0 procura de um QR\u2026",null,C.iF,null,null,null,null,null,null,null)
D.ciy=new A.D("Um QR para todos os eventos",null,C.L,null,null,null,null,null,null,null)
D.cmm=new B.abZ(null)
D.cmy=new B.XI(null)
D.coa=new B.aeF("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cpg=new B.afv(null)
D.cpv=new B.aga(null)
D.cqO=new B.ajm("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["ovyKW1bkesnyG5TR/RbHNlqE1p4="]=a.current})($__dart_deferred_initializers__);