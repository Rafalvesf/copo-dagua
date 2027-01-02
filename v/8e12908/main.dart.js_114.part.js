((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,B={
dPB(d){var x,w,v=A.aU("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fu(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aNu(w,x)},
cLx(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cLx=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i_("partner_today",y.z),$async$cLx)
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
J.bf(r,new A.aNW([k,n,m,l]))}}p=A.az(J.i(s,"charged_cents"))
p=p==null?null:C.l.G(p)
if(p==null)p=0
o=A.az(J.i(s,"charged_count"))
o=o==null?null:C.l.G(o)
if(o==null)o=0
v=new B.awl(r,p,o)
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
return A.m($async$cLx,w)},
awl:function awl(d,e,f){this.a=d
this.b=e
this.c=f},
dxi(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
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
o.push(new A.aNi(A.da(A.p(m.h(n,"at"))).cY(),l))}}return new B.Un(h,g,x,w,v,u,r,s,q,p,o)},
cLv(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cLv=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i_("my_entries",y.z),$async$cLv)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.al(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bf(r,B.dxi(q))}v=r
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
return A.m($async$cLv,w)},
dOT(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbt().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cMI(w)
u=u.ch
u===$&&A.b()
return u.Mw(0,"entries-"+w,C.yv).Oq(new B.cMF(d),C.H4,x.$1("user_id"),v,"event_checkins").Oq(new B.cMG(d),C.H4,x.$1("user_id"),v,"booking_arrivals").Oq(new B.cMH(d),C.H5,x.$1("buyer_id"),v,"event_tickets").Qd(0)},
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
cMI:function cMI(d){this.a=d},
cMF:function cMF(d){this.a=d},
cMG:function cMG(d){this.a=d},
cMH:function cMH(d){this.a=d},
dtR(){return new B.JA(null)},
dg1(d){return C.f.aP(C.j.k(A.hp(d)),2,"0")+":"+C.f.aP(C.j.k(A.hc(d)),2,"0")},
JA:function JA(d){this.a=d},
b5U:function b5U(){},
afr:function afr(d){this.a=d},
afs:function afs(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
cbP:function cbP(d){this.a=d},
cbO:function cbO(d){this.a=d},
cbL:function cbL(d,e){this.a=d
this.b=e},
cbN:function cbN(d){this.a=d},
cbM:function cbM(d,e){this.a=d
this.b=e},
ag6:function ag6(d){this.a=d},
ag7:function ag7(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
chM:function chM(d,e){this.a=d
this.b=e},
chN:function chN(d){this.a=d},
adH:function adH(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bVH:function bVH(d){this.a=d},
aeC:function aeC(d,e){this.c=d
this.a=e},
ahU:function ahU(d,e){this.c=d
this.a=e},
ajA:function ajA(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aji:function aji(d,e,f){this.c=d
this.d=e
this.a=f},
aH6:function aH6(d,e){this.c=d
this.a=e},
abW:function abW(d){this.a=d},
abX:function abX(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bIw:function bIw(d){this.a=d},
bIv:function bIv(){},
bIu:function bIu(d,e){this.a=d
this.b=e},
aTE:function aTE(){},
aU_:function aU_(){},
aU4:function aU4(){},
Vm:function Vm(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agZ:function agZ(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.ea$=e
_.bF$=f
_.c=_.a=null},
cs0:function cs0(){},
cs_:function cs_(d,e){this.a=d
this.b=e},
cs1:function cs1(d){this.a=d},
XH:function XH(d){this.a=d},
aFz:function aFz(d){this.a=d},
aU8:function aU8(){},
akW:function akW(){},
aqa:function aqa(d,e,f){this.c=d
this.a=e
this.b=f},
dx8(d,e){},
a5c:function a5c(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aK5:function aK5(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cbn:function cbn(d){this.a=d},
cbm:function cbm(d,e){this.a=d
this.b=e},
aTY:function aTY(){},
dx5(d,e){var x=null,w=d===D.aqK?250:0
return new B.a5f(d,w,e,new A.lp(x,x,y.J),new B.xW(x,C.Br,x,!1,!1,C.aW,C.jv,1),$.ab())},
a5f:function a5f(d,e,f,g,h,i){var _=this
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
biS:function biS(d){this.a=d},
biT:function biT(d){this.a=d},
biU:function biU(d){this.a=d},
biV:function biV(d){this.a=d},
xW:function xW(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
azi:function azi(d){this.a=d},
bCj:function bCj(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bCk:function bCk(){}},D,G,E,H,I,K,L,M,N
J=c[1]
A=c[0]
C=c[2]
F=c[265]
B=a.updateHolder(c[13],B)
D=c[262]
G=c[82]
E=c[268]
H=c[264]
I=c[118]
K=c[218]
L=c[266]
M=c[263]
N=c[267]
B.awl.prototype={}
B.Un.prototype={}
B.JA.prototype={
bb(d,e){var x=y.E
return e.F(A.cO($.bd(),new B.b5U(),y.D,x),x)===C.dy?D.cpx:D.cpi}}
B.afr.prototype={
R(){return new B.afs()}}
B.afs.prototype={
ag(){var x=this
x.av()
$.ay.b_$.push(x)
x.kk()
x.r=B.dOT(new B.cbP(x))},
m(){var x,w,v=this
$.ay.iw(v)
x=v.w
if(x!=null)x.aL(0)
x=v.r
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yg(x)}v.a9()},
ne(d){if(d===C.ew)this.kk()},
Dt(d){return this.b87(d)},
kk(){return this.Dt(!1)},
b87(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$Dt=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.F(y.N,y.Y)
o=u.e
o=J.al(o==null?D.bzm:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cLv(),$async$Dt)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.cbL(u,s))
if(!d||s==null){x=1
break}for(o=J.al(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga6(t).b:null}if(q!=null){p=u.c.O(y.q).f
o=A.h(q,null,null,null,null,null,null,null)
p.a3(new A.bK(o,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$Dt,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gDs(),n=q.d,m=n?1:0
if(n)n=D.bfH
else{n=y.p
x=A.a([D.cmo,C.jk,D.aet,C.aB],n)
w=p==null
if(w&&!q.f)x.push(M.a94)
else if(w)x.push(new B.ahU(o,null))
else if(J.dC(p))x.push(D.bKR)
else{w=A.a([],n)
for(v=A.d3(p,0,y.Y),u=J.al(v.a),t=v.b,v=new A.be(u,t,A.u(v).i("be<1>"));v.q();){s=v.c
s=s>=0?new A.T(t+s,u.gD(u)):A.ah(A.bF())
r=A.a([],n)
if(s.a>0)r.push(D.uS)
r.push(new B.aH6(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.adH(o,D.bxn,m,new B.cbN(q),n,null)}}
B.ag6.prototype={
R(){return new B.ag7()}}
B.ag7.prototype={
ag(){this.av()
$.ay.b_$.push(this)
this.kk()},
m(){$.ay.iw(this)
this.a9()},
ne(d){if(d===C.ew)this.kk()},
kk(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cLx(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.chM(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
QY(){var x=0,w=A.n(y.H),v=this,u
var $async$QY=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ac(u).ad("/cobrar",null,y.X),$async$QY)
case 2:if(v.c!=null)v.kk()
return A.l(null,w)}})
return A.m($async$QY,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gDs(),k=y.p,j=A.a([D.coc,C.V,new B.Vm(290,!1,l,n),C.jk,D.aer,C.aB],k),i=m==null
if(i&&!o.e)j.push(H.a91)
else if(i)j.push(new B.ahU(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bLi)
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
t=p}C.e.n(i,A.a([D.uS,new B.ajA(s,r,t,q>0,n,n)],k))}i.push(D.uS)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.ajA("Cobrado hoje",k,n,!1,G.cKU(m.b),n))
i.push(D.uS)
C.e.n(j,i)}return new B.adH(l,D.bxY,0,new B.chN(o),j,n)}}
B.adH.prototype={
t(d){var x=this,w=null,v=A.aP(d,C.b5,y.w).w
return A.cT(w,C.bv,A.bG(!0,A.FS(A.db(A.a([new A.O(C.ij,new A.dn(C.bj,w,w,A.kx(C.fm,!1,new B.bVH(d),"Voltar"),w),w),D.bLr,C.ac,A.KR(!1,x.f,x.e,x.d),C.bo,new A.O(C.bx,A.w(x.r,C.E,C.h,C.k),w)],y.p),w,new A.a_(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a0,!1),!0,w)}}
B.aeC.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.L,x,x)}}
B.ahU.prototype={
t(d){var x=null
return new A.O(C.qp,A.w(A.a([D.c9C,new A.an(A.cU(C.tj,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.k),x)}}
B.ajA.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.h(x.c,w,w,w,w,C.a5,w,w)],v),t=x.d
if(t.length!==0)u.push(A.h(t,w,w,w,w,C.L,w,w))
v=A.a([A.a0(A.w(u,C.G,C.h,C.k),1),C.ag],v)
u=x.e
if(u!=null){t=x.f?$.aB:C.y
v.push(A.x(w,A.h(u,w,w,w,w,C.zj,w,w),C.r,t,w,w,w,w,w,C.dP,w,w,w))}u=x.r
if(u!=null)v.push(A.h(u,w,w,w,w,C.a5,w,w))
return new A.O(C.cn,A.G(v,C.u,C.h,C.k,0,w),w)}}
B.aji.prototype={
t(d){var x=null,w=this.d?$.aB:C.y
return A.x(x,A.h(this.c,x,x,x,x,C.zj,x,x),C.r,w,x,x,x,x,x,C.dP,x,x,x)}}
B.aH6.prototype={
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
if(k!=null)s=new A.T("Entrou \xe0s "+B.dg1(k),!0)
else if(t!=null){k=new A.T("Chegou \xe0s "+B.dg1(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bT8
else if(x)k=D.bRZ
else k=m.f?D.bRs:D.bSI
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.x(C.H,j?D.aE6:A.w(A.a([A.h(""+A.av(l),n,n,n,n,D.c3I,n,n),C.aK,A.h(C.b7[A.ap(l)-1].toUpperCase(),n,n,n,n,F.tg,n,n)],y.p),C.u,C.h,C.I),C.r,C.am,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.h(m.b,n,n,n,n,C.a5,n,n)],x)
if(u.length!==0)w.push(new A.O(L.Nx,A.h(u,n,n,n,n,C.L,n,n),n))
return new A.O(C.eD,A.G(A.a([k,C.de,A.a0(A.w(w,C.G,C.h,C.k),1),C.ag,new B.aji(o,q,n)],x),C.u,C.h,C.k,0,n),n)}}
B.abW.prototype={
R(){return new B.abX(new A.aa(Date.now(),0,!1),C.lV)}}
B.abX.prototype={
ag(){var x=this
x.av()
$.ay.b_$.push(x)
x.kk()
x.as=A.ru(C.hI,new B.bIw(x))},
m(){var x,w=this
$.ay.iw(w)
x=w.Q
if(x!=null)x.aL(0)
x=w.as
if(x!=null)x.aL(0)
w.a9()},
ne(d){var x
if(d===C.ew)this.kk()
else if(d===C.nc){x=this.Q
if(x!=null)x.aL(0)}},
kk(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aL(0)
x=3
return A.d(A.aW2(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bIu(u,t))
s=t==null?null:t.b
if(s==null)s=C.kJ
u.Q=A.df(s,u.gDs())
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gP().F($.bd(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.c3(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.l.eC(C.j.aM(x,1000)/1000)
u=C.l.ah(C.j.aM(x,1000)/C.j.aM(q.z.a,1000),0,1)
t=C.l.ah(A.aP(d,C.dk,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.G(A.a([new A.cd(x,52,s,!1,!0,p),C.af,A.a0(A.w(A.a([A.h(w,1,C.R,p,p,C.cb,p,p),D.ciA],r),C.G,C.h,C.k),1)],r),C.u,C.h,C.k,0,p)
m=!m
if(m)x=A.axv(C.t,A.jV("/q/"+n.a),C.yl,C.ym,C.a0,"C\xf3digo QR da conta",t)
else x=q.x?A.Bv(0,t,0,t):A.c9(A.w(A.a([C.aEi,C.aB,D.cgI,new A.an(A.cU(C.tj,p,p,q.gDs(),p,p),p)],r),C.u,C.h,C.I),p,p)
x=A.a([s,C.bo,A.c9(A.aD(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.bI,A.x(C.bj,A.arU(C.H,A.x(p,p,C.r,C.up,p,p,p,p,p,p,p,p,p),p,u),C.r,C.be,p,p,p,4,p,p,p,p,p),C.M,A.G(A.a([A.a0(A.h("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c75,p,p),1),D.cqQ],r),C.u,C.h,C.k,0,p)],r))
return A.w(x,C.E,C.h,C.k)}}
B.aTE.prototype={}
B.aU_.prototype={}
B.aU4.prototype={}
B.Vm.prototype={
R(){return new B.agZ(B.dx5(D.aqJ,D.bsu),null,null)}}
B.agZ.prototype={
gKU(){var x,w=this,v=w.e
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
if(A.aP(x,null,y.w).w.ax)v.gKU().cZ(0)
else{x=v.gKU()
w=x.r
if(!(w!=null&&w.a!=null))x.aDf(0,!0)}},
ne(d){if(this.f)return
if(d===C.ew)this.d.jC(0)
else if(d===C.nc)this.d.cZ(0)},
m(){var x=this
$.ay.iw(x)
x.gKU().m()
x.d.m()
x.aQu()},
E1(d){return this.ba5(d)},
ba5(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$E1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dPB(t)
if(p==null){s=u.c.O(y.q).f
s.Ym()
s.a3(D.c_a)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cZ(0),$async$E1)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ac(r).ad(m,null,y.X),$async$E1)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jC(0),$async$E1)
case 5:case 1:return A.l(v,w)}})
return A.m($async$E1,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a5(16),s=x.d,r=y.p,q=A.c9(A.aD(A.bH(C.au,A.a([D.bPZ,A.eX(x.gKU(),new B.cs_(x,u),w)],r),C.x,C.ay,w),u,u),w,w),p=A.a5(999)
r=A.a([A.ij(t,A.aD(A.bH(C.au,A.a([C.ig,new B.a5c(s,x.gba4(),new B.cs0(),w),q,A.cc(16,A.c9(A.x(w,D.ch4,C.r,w,w,new A.S(C.t,w,A.b_(C.be,1),p,w,w,C.z),w,w,w,C.dP,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.dV,w),v,w))],r)
if(x.a.d)r.push(new A.jx(s,new B.cs1(x),w,w,y.n))
return A.w(r,C.E,C.h,C.k)}}
B.XH.prototype={
t(d){return D.apn}}
B.aFz.prototype={
aZ(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aC(),m=A.b9()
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
u.an(new A.cW(2,16))
u.Av(D.bJs,C.l7)
u.an(new A.cW(44,2))
d.dF(u,m)
u=new A.cH(n,C.aO,o,o,A.a([],v))
t=x-44
u.an(new A.f7(t,2))
s=x-16
u.an(new A.cW(s,2))
r=x-2
u.Av(new A.L(r,16),C.l7)
u.an(new A.cW(r,44))
d.dF(u,m)
u=new A.cH(n,C.aO,o,o,A.a([],v))
q=w-44
u.an(new A.f7(r,q))
p=w-16
u.an(new A.cW(r,p))
r=w-2
u.Av(new A.L(s,r),C.l7)
u.an(new A.cW(t,r))
d.dF(u,m)
v=new A.cH(n,C.aO,o,o,A.a([],v))
v.an(new A.f7(44,r))
v.an(new A.cW(16,r))
v.Av(new A.L(2,p),C.l7)
v.an(new A.cW(2,q))
d.dF(v,m)},
e2(d){return!1}}
B.aU8.prototype={}
B.akW.prototype={
m(){var x=this,w=x.bF$
if(w!=null)w.a0(0,x.gh4())
x.bF$=null
x.a9()},
bS(){this.cu()
this.cR()
this.h5()}}
B.aqa.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a5c.prototype={
R(){return new B.aK5()}}
B.aK5.prototype={
b8W(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.jx(x,new B.cbn(this),null,null,y.n)},
Yw(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$Yw=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hh(t,A.u(t).i("hh<1>")).YK(s.d,!1,B.dPd())
x=2
return A.d(u.jC(0),$async$Yw)
case 2:return A.l(null,w)}})
return A.m($async$Yw,w)},
N9(){var x=0,w=A.n(y.H),v=this,u
var $async$N9=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aL(0)
x=2
return A.d(y.r.b(u)?u:A.e6(u,y.H),$async$N9)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cZ(0),$async$N9)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$N9,w)},
ag(){var x,w=this
w.av()
x=w.a.c
w.d!==$&&A.bC()
w.d=x
w.Yw()},
m(){this.a9()
this.N9()},
ne(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.xV}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jC(0)
break
case 2:w.cZ(0)
break}}}
B.aTY.prototype={}
B.a5f.prototype={
bjN(){var x=this
x.CW=$.I8().gawj().YK(new B.biS(x),!1,new B.biT(x))
x.cx=$.I8().gaDP().le(new B.biU(x))
x.cy=$.I8().gaEU().le(new B.biV(x))},
b9g(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aL(0)
w=x.cx
if(w!=null)w.aL(0)
w=x.cy
if(w!=null)w.aL(0)
x.cy=x.cx=x.CW=null
w=x.a
x.sv(0,w.bsF(!1,w.r===C.jv?C.jv:C.abH))
return!0},
jC(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jC=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.xV(C.xU,A.xU(null,null,C.xU.geX(0))))
if(s.a.e){x=1
break}r=C.Br
q=new B.bCj(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bjN()
x=7
return A.d($.I8().ln(0,q),$async$jC)
case 7:p=f
if(!s.db)s.sv(0,s.a.bt0(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tB){o=m
if(!s.db)s.sv(0,s.a.bt2(C.Br,o,!0,!1,C.aW,C.jv,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jC,w)},
cZ(d){var x=0,w=A.n(y.H),v=this
var $async$cZ=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b9g()?2:3
break
case 2:x=4
return A.d($.I8().cZ(0),$async$cZ)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cZ,w)},
tM(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tM=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ah(A.xV(C.a1F,A.xU(null,null,C.a1F.geX(0))))
if(u.db)A.ah(A.xV(C.xU,A.xU(null,null,C.xU.geX(0))))
if(!t.e){x=1
break}if(t.r===C.jv){x=1
break}x=3
return A.d($.I8().tM(),$async$tM)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tM,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.hf()
x=3
return A.d($.I8().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.xW.prototype={
MM(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.xW(w,v,f,u,t,s,r,k==null?x.w:k)},
bsF(d,e){var x=null
return this.MM(x,x,x,x,d,x,e,x)},
bt0(d,e,f,g,h,i){return this.MM(d,e,null,f,g,h,i,null)},
bt2(d,e,f,g,h,i,j){return this.MM(null,d,e,f,g,h,i,j)},
bsp(d){var x=null
return this.MM(x,x,x,x,x,x,x,d)},
bsj(d){var x=null
return this.MM(x,x,x,x,x,x,d,x)}}
B.azi.prototype={
t(d){var x=null,w=A.a([D.bKD],y.p)
w.push(A.h(C.k7.geX(0),x,x,x,x,C.aao,x,x))
return A.kl(A.c9(A.w(w,C.u,C.h,C.I),x,x),C.ao,!0)}}
B.bCj.prototype={
a_l(){var x,w,v=this,u=A.F(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("am<1,v>")
x=A.V(new A.am(x,new B.bCk(),w),w.i("aV.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:B})","E<~>(mG)","XH(M,tB,e?)","cn(M,xW,e?)","e(M,xW,e?)","~(N,ci)"])
B.cMI.prototype={
$1(d){return new I.FB(K.yg,d,this.a)},
$S:1403}
B.cMF.prototype={
$1(d){return this.a.$0()},
$S:135}
B.cMG.prototype={
$1(d){return this.a.$0()},
$S:135}
B.cMH.prototype={
$1(d){return this.a.$0()},
$S:135}
B.b5U.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:140}
B.cbP.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aL(0)
x.w=A.df(C.em,new B.cbO(x))},
$S:0}
B.cbO.prototype={
$0(){return this.a.Dt(!0)},
$S:0}
B.cbL.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.cbN.prototype={
$1(d){var x=this.a
return x.p(new B.cbM(x,d))},
$S:11}
B.cbM.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.chM.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.chN.prototype={
$1(d){if(d===1)this.a.QY()},
$S:11}
B.bVH.prototype={
$0(){return A.i2(this.a,!1)},
$S:0}
B.bIw.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bIv())},
$S:57}
B.bIv.prototype={
$0(){},
$S:0}
B.bIu.prototype={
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
B.cs0.prototype={
$3(d,e,f){return D.cmA},
$S:z+3}
B.cs_.prototype={
$2(d,e){var x=null,w=this.a.gKU().x
w===$&&A.b()
return A.cc(x,A.x(x,x,C.r,C.up,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:244}
B.cs1.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jv)return C.a7
x=t===C.abI
t=x?C.dB:C.ez
w=A.a5(999)
v=x?"Ligada":"Desligada"
return new A.O(D.as9,A.br(u,!0,u,A.fw(!1,u,!0,A.x(u,A.G(A.a([D.aAp,A.x(u,A.h(v,u,u,u,u,A.aL(u,u,x?C.dM:C.c7,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.r,u,u,new A.S(t,u,u,w,u,u,C.z),u,u,u,C.dP,u,u,u)],y.p),C.u,C.h,C.k,0,u),C.r,u,C.kx,E.KR,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbEw(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.ab,u),u)},
$S:z+4}
B.cbn.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.apo}x=e.c
if(x!=null){w=new B.azi(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jJ(new B.cbm(this.a,e))},
$S:z+5}
B.cbm.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b8W(u,e)
v.a.toString
x=u.f
v=A.ai(1/0,e.a,e.b)
u=A.ai(1/0,e.c,e.d)
w=A.qu(A.Gm(A.tc(C.H,A.aD($.I8().awo(),x.b,x.a),C.r,C.bl),new A.ag(v,u)),C.x,null)
return w},
$S:105}
B.biS.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1404}
B.biT.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xk(d)},
$S:72}
B.biU.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bsj(d))},
$S:1405}
B.biV.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bsp(d))},
$S:74}
B.bCk.prototype={
$1(d){return d.c},
$S:1406};(function aliases(){var x=B.akW.prototype
x.aQu=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.afs.prototype,"gDs",0,0,null,["$1$announce","$0"],["Dt","kk"],1,0,0)
w(B.ag7.prototype,"gDs","kk",0)
w(B.abX.prototype,"gDs","kk",0)
v(B.agZ.prototype,"gba4","E1",2)
u(B,"dPd","dx8",6)
var t
w(t=B.a5f.prototype,"gbEw","tM",0)
w(t,"geH","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.N,[B.awl,B.Un,B.xW,B.bCj])
v(A.bD,[B.cMI,B.cMF,B.cMG,B.cMH,B.b5U,B.cbN,B.chN,B.bIw,B.cs0,B.cs1,B.cbn,B.biS,B.biT,B.biU,B.biV,B.bCk])
u(B.JA,A.eT)
v(A.J,[B.afr,B.ag6,B.Vm,B.a5c])
v(A.a2,[B.aU_,B.aU4,B.aU8,B.aTY])
u(B.afs,B.aU_)
v(A.bY,[B.cbP,B.cbO,B.cbL,B.cbM,B.chM,B.bVH,B.bIv,B.bIu])
u(B.ag7,B.aU4)
v(A.H,[B.adH,B.aeC,B.ahU,B.ajA,B.aji,B.aH6,B.XH,B.azi])
u(B.abW,A.dK)
u(B.aTE,A.dF)
u(B.abX,B.aTE)
u(B.akW,B.aU8)
u(B.agZ,B.akW)
v(A.cM,[B.cs_,B.cbm])
u(B.aFz,A.uY)
u(B.aqa,A.fr)
u(B.aK5,B.aTY)
u(B.a5f,A.d4)
x(B.aTE,A.ew)
x(B.aU_,A.ew)
x(B.aU4,A.ew)
x(B.aU8,A.ew)
w(B.akW,A.i0)
x(B.aTY,A.ew)})()
A.bI(b.typeUniverse,JSON.parse('{"afr":{"J":[],"e":[],"f":[]},"ag6":{"J":[],"e":[],"f":[]},"abW":{"J":[],"e":[],"f":[]},"JA":{"J":[],"e":[],"f":[]},"afs":{"a2":["afr"],"ew":[]},"ag7":{"a2":["ag6"],"ew":[]},"adH":{"H":[],"e":[],"f":[]},"aeC":{"H":[],"e":[],"f":[]},"ahU":{"H":[],"e":[],"f":[]},"ajA":{"H":[],"e":[],"f":[]},"aji":{"H":[],"e":[],"f":[]},"aH6":{"H":[],"e":[],"f":[]},"abX":{"a2":["abW"],"ew":[]},"Vm":{"J":[],"e":[],"f":[]},"XH":{"H":[],"e":[],"f":[]},"agZ":{"a2":["Vm"],"ew":[]},"aFz":{"aY":[]},"a5c":{"J":[],"e":[],"f":[]},"aK5":{"a2":["a5c"],"ew":[]},"a5f":{"d4":["xW"],"aY":[]},"azi":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cJ"),r:x("E<~>"),k:x("r<kJ>"),x:x("r<ha>"),G:x("r<Un>"),v:x("r<fY>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(v,c,c?,v?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dM"),Y:x("Un"),N:x("c"),n:x("jx<xW>"),J:x("lp<mG>"),q:x("dl"),z:x("@"),t:x("t<Un>?"),g:x("t<@>?"),X:x("N?"),u:x("awl?"),E:x("u7?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aer=new A.qq("Hoje",22,null)
D.aet=new A.qq("D\xe1 entrada em",22,null)
D.c67=new A.P(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ccl=new A.D("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c67,C.a4,null,null,null,null,null,null)
D.bKX=new A.O(C.il,D.ccl,null)
D.ajA=new A.eC(C.H,null,null,D.bKX,null)
D.apn=new A.mL(C.c7,!0,D.ajA,null)
D.apo=new A.mL(C.ao,!0,null,null)
D.aqJ=new B.aqa(0,0,"noDuplicates")
D.aqK=new B.aqa(1,1,"normal")
D.uS=new A.k_(0.5,0.5,null,null,C.be,null)
D.as9=new A.a_(0,14,0,0)
D.chX=new A.D("Lanterna",null,C.bX,null,null,null,null,null,null,null)
D.aAp=new A.bw(1,C.ak,D.chX,null)
D.aE6=new A.b0(C.k_,22,C.y,null,null,null)
D.cob=new B.aeC("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bQB=new B.Vm(420,!0,null,null)
D.bfH=x([D.cob,C.V,D.bQB],y.p)
D.bsu=x([C.tQ],y.k)
D.aIP=new A.ha("O meu QR",0)
D.Qk=new A.ha("Scannear",0)
D.bxn=x([D.aIP,D.Qk],y.x)
D.aIN=new A.ha("Cobrar",0)
D.bxY=x([D.Qk,D.aIN],y.x)
D.crw=x([],y.k)
D.bzm=x([],y.G)
D.bJs=new A.L(16,2)
D.aCU=new A.b3(57911,"MaterialIcons",null,!1)
D.aDi=new A.b0(D.aCU,null,C.t,null,null,null)
D.bKD=new A.O(C.Nu,D.aDi,null)
D.cev=new A.D("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bX,null,null,null,null,null,null,null)
D.bKR=new A.O(C.qp,D.cev,null)
D.ciP=new A.D("Sem marca\xe7\xf5es para hoje.",null,C.bX,null,null,null,null,null,null,null)
D.bLi=new A.O(C.eD,D.ciP,null)
D.ccs=new A.D("Entrada",null,C.h_,null,null,null,null,null,null,null)
D.bLr=new A.O(E.O0,D.ccs,null)
D.cnd=new B.aFz(null)
D.aqj=new A.t2(D.cnd,null,C.aW,null,null)
D.bPZ=new A.eI(0,0,0,0,null,null,D.aqj,null)
D.bRs=new A.T("Bilhete",!1)
D.bRZ=new A.T("Organizas",!1)
D.bSI=new A.T("Por entrar",!1)
D.bT8=new A.T("Sem bilhete pago",!1)
D.caE=new A.D("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c_a=new A.bK(D.caE,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)
D.c3I=new A.P(!0,C.y,null,null,null,null,20,C.F,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c75=new A.P(!0,C.Z,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.dq,null,null)
D.c9C=new A.D("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bX,C.a4,null,null,null,null,null,null)
D.cgI=new A.D("Sem liga\xe7\xe3o",null,C.L,null,null,null,null,null,null,null)
D.ch4=new A.D("\xc0 procura de um QR\u2026",null,C.iF,null,null,null,null,null,null,null)
D.ciA=new A.D("Um QR para todos os eventos",null,C.L,null,null,null,null,null,null,null)
D.cmo=new B.abW(null)
D.cmA=new B.XH(null)
D.coc=new B.aeC("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cpi=new B.afr(null)
D.cpx=new B.ag6(null)
D.cqQ=new B.aji("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["RVHCaCgDaZ15cKciqdWDM8pXtfk="]=a.current})($__dart_deferred_initializers__);