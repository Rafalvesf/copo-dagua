((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,B={
dP9(d){var x,w,v=A.aU("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fu(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aNo(w,x)},
cL9(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cL9=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i1("partner_today",y.z),$async$cL9)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.am(o==null?C.ai:o)
while(o.q()){q=o.gD(o)
if(p.b(q)){n=J.i(q,"event")
n=A.p(n==null?"Evento":n)
m=A.y(J.i(q,"booking_number"))
l=A.az(J.i(q,"people"))
l=l==null?null:C.l.F(l)
k=A.az(J.i(q,"arrived"))
k=k==null?null:C.l.F(k)
if(k==null)k=0
J.bh(r,new A.aNQ([k,n,m,l]))}}p=A.az(J.i(s,"charged_cents"))
p=p==null?null:C.l.F(p)
if(p==null)p=0
o=A.az(J.i(s,"charged_count"))
o=o==null?null:C.l.F(o)
if(o==null)o=0
v=new B.awg(r,p,o)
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
return A.m($async$cL9,w)},
awg:function awg(d,e,f){this.a=d
this.b=e
this.c=f},
dwP(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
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
s=s==null?k:C.l.F(s)
if(s==null)s=1}else s=1
q=A.az(j.h(d,"table"))
q=q==null?k:C.l.F(q)
p=j.h(d,"checked_in_at")
p=A.cP(A.p(p==null?"":p))
p=p==null?k:p.cY()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.am(j==null?C.ai:j)
while(j.q()){n=j.gD(j)
if(t.b(n)&&A.cP(A.p(J.i(n,"at")))!=null){m=J.a6(n)
l=m.h(n,"partner")
l=A.p(l==null?"Parceiro":l)
o.push(new A.aNc(A.da(A.p(m.h(n,"at"))).cY(),l))}}return new B.Uj(h,g,x,w,v,u,r,s,q,p,o)},
cL7(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cL7=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i1("my_entries",y.z),$async$cL7)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.am(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bh(r,B.dwP(q))}v=r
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
return A.m($async$cL7,w)},
dOq(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbv().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cMk(w)
u=u.ch
u===$&&A.b()
return u.Mt(0,"entries-"+w,C.yw).On(new B.cMh(d),C.H2,x.$1("user_id"),v,"event_checkins").On(new B.cMi(d),C.H2,x.$1("user_id"),v,"booking_arrivals").On(new B.cMj(d),C.H3,x.$1("buyer_id"),v,"event_tickets").Qb(0)},
Uj:function Uj(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cMk:function cMk(d){this.a=d},
cMh:function cMh(d){this.a=d},
cMi:function cMi(d){this.a=d},
cMj:function cMj(d){this.a=d},
dtn(){return new B.Jz(null)},
dfD(d){return C.f.aP(C.j.k(A.hn(d)),2,"0")+":"+C.f.aP(C.j.k(A.hb(d)),2,"0")},
Jz:function Jz(d){this.a=d},
b5R:function b5R(){},
afq:function afq(d){this.a=d},
afr:function afr(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
cbx:function cbx(d){this.a=d},
cbw:function cbw(d){this.a=d},
cbt:function cbt(d,e){this.a=d
this.b=e},
cbv:function cbv(d){this.a=d},
cbu:function cbu(d,e){this.a=d
this.b=e},
ag4:function ag4(d){this.a=d},
ag5:function ag5(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
chq:function chq(d,e){this.a=d
this.b=e},
chr:function chr(d){this.a=d},
adG:function adG(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bVC:function bVC(d){this.a=d},
aeB:function aeB(d,e){this.c=d
this.a=e},
ahT:function ahT(d,e){this.c=d
this.a=e},
ajz:function ajz(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ajh:function ajh(d,e,f){this.c=d
this.d=e
this.a=f},
aH3:function aH3(d,e){this.c=d
this.a=e},
abX:function abX(d){this.a=d},
abY:function abY(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bIt:function bIt(d){this.a=d},
bIs:function bIs(){},
bIr:function bIr(d,e){this.a=d
this.b=e},
aTy:function aTy(){},
aTU:function aTU(){},
aTZ:function aTZ(){},
Vi:function Vi(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agX:function agX(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.eb$=e
_.bF$=f
_.c=_.a=null},
crE:function crE(){},
crD:function crD(d,e){this.a=d
this.b=e},
crF:function crF(d){this.a=d},
XE:function XE(d){this.a=d},
aFw:function aFw(d){this.a=d},
aU2:function aU2(){},
akV:function akV(){},
aq8:function aq8(d,e,f){this.c=d
this.a=e
this.b=f},
dwF(d,e){},
a5d:function a5d(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aK0:function aK0(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cb5:function cb5(d){this.a=d},
cb4:function cb4(d,e){this.a=d
this.b=e},
aTS:function aTS(){},
dwC(d,e){var x=null,w=d===D.aqE?250:0
return new B.a5g(d,w,e,new A.lo(x,x,y.J),new B.xT(x,C.Br,x,!1,!1,C.aV,C.ju,1),$.ab())},
a5g:function a5g(d,e,f,g,h,i){var _=this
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
biP:function biP(d){this.a=d},
biQ:function biQ(d){this.a=d},
biR:function biR(d){this.a=d},
biS:function biS(d){this.a=d},
xT:function xT(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aze:function aze(d){this.a=d},
bCg:function bCg(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bCh:function bCh(){}},D,G,E,H,I,K,L,M,N
J=c[1]
A=c[0]
C=c[2]
F=c[266]
B=a.updateHolder(c[13],B)
D=c[263]
G=c[82]
E=c[269]
H=c[265]
I=c[118]
K=c[218]
L=c[267]
M=c[264]
N=c[268]
B.awg.prototype={}
B.Uj.prototype={}
B.Jz.prototype={
bd(d,e){var x=y.E
return e.G(A.cO($.bd(),new B.b5R(),y.D,x),x)===C.dx?D.cpj:D.cp4}}
B.afq.prototype={
P(){return new B.afr()}}
B.afr.prototype={
af(){var x=this
x.av()
$.ay.b_$.push(x)
x.kl()
x.r=B.dOq(new B.cbx(x))},
m(){var x,w,v=this
$.ay.ix(v)
x=v.w
if(x!=null)x.aL(0)
x=v.r
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yc(x)}v.a9()},
ne(d){if(d===C.ex)this.kl()},
Do(d){return this.b87(d)},
kl(){return this.Do(!1)},
b87(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$Do=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.F(y.N,y.Y)
o=u.e
o=J.am(o==null?D.bzb:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cL7(),$async$Do)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.cbt(u,s))
if(!d||s==null){x=1
break}for(o=J.am(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga6(t).b:null}if(q!=null){p=u.c.O(y.q).f
o=A.h(q,null,null,null,null,null,null,null)
p.a3(new A.bL(o,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$Do,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gDn(),n=q.d,m=n?1:0
if(n)n=D.bfv
else{n=y.p
x=A.a([D.cmb,C.jj,D.aer,C.aB],n)
w=p==null
if(w&&!q.f)x.push(M.a92)
else if(w)x.push(new B.ahT(o,null))
else if(J.dB(p))x.push(D.bKH)
else{w=A.a([],n)
for(v=A.d2(p,0,y.Y),u=J.am(v.a),t=v.b,v=new A.be(u,t,A.u(v).i("be<1>"));v.q();){s=v.c
s=s>=0?new A.T(t+s,u.gD(u)):A.ah(A.bF())
r=A.a([],n)
if(s.a>0)r.push(D.uS)
r.push(new B.aH3(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.adG(o,D.bxc,m,new B.cbv(q),n,null)}}
B.ag4.prototype={
P(){return new B.ag5()}}
B.ag5.prototype={
af(){this.av()
$.ay.b_$.push(this)
this.kl()},
m(){$.ay.ix(this)
this.a9()},
ne(d){if(d===C.ex)this.kl()},
kl(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kl=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cL9(),$async$kl)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.chq(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kl,w)},
QW(){var x=0,w=A.n(y.H),v=this,u
var $async$QW=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ae(u).ah("/cobrar",null,y.X),$async$QW)
case 2:if(v.c!=null)v.kl()
return A.l(null,w)}})
return A.m($async$QW,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gDn(),k=y.p,j=A.a([D.cnZ,C.V,new B.Vi(290,!1,l,n),C.jj,D.aep,C.aB],k),i=m==null
if(i&&!o.e)j.push(H.a9_)
else if(i)j.push(new B.ahT(l,n))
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
t=p}C.e.n(i,A.a([D.uS,new B.ajz(s,r,t,q>0,n,n)],k))}i.push(D.uS)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.ajz("Cobrado hoje",k,n,!1,G.cKw(m.b),n))
i.push(D.uS)
C.e.n(j,i)}return new B.adG(l,D.bxN,0,new B.chr(o),j,n)}}
B.adG.prototype={
t(d){var x=this,w=null,v=A.aP(d,C.b3,y.w).w
return A.cS(w,C.bv,A.bG(!0,A.FT(A.db(A.a([new A.P(C.ii,new A.dv(C.bj,w,w,A.ky(C.fm,!1,new B.bVC(d),"Voltar"),w),w),D.bLi,C.ad,A.a4P(x.f,x.e,x.d),C.bo,new A.P(C.bx,A.w(x.r,C.E,C.h,C.k),w)],y.p),w,new A.a0(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a_,!1),!0,w)}}
B.aeB.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.L,x,x)}}
B.ahT.prototype={
t(d){var x=null
return new A.P(C.qq,A.w(A.a([D.c9o,new A.an(A.cT(C.tk,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.k),x)}}
B.ajz.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.h(x.c,w,w,w,w,C.a5,w,w)],v),t=x.d
if(t.length!==0)u.push(A.h(t,w,w,w,w,C.L,w,w))
v=A.a([A.X(A.w(u,C.G,C.h,C.k),1),C.af],v)
u=x.e
if(u!=null){t=x.f?$.aA:C.y
v.push(A.x(w,A.h(u,w,w,w,w,C.zk,w,w),C.r,t,w,w,w,w,w,C.dO,w,w,w))}u=x.r
if(u!=null)v.push(A.h(u,w,w,w,w,C.a5,w,w))
return new A.P(C.cs,A.G(v,C.u,C.h,C.k,0,w),w)}}
B.ajh.prototype={
t(d){var x=null,w=this.d?$.aA:C.y
return A.x(x,A.h(this.c,x,x,x,x,C.zk,x,x),C.r,w,x,x,x,x,x,C.dO,x,x,x)}}
B.aH3.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.ck[A.e2(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.p(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.a2(k,", ")
k=m.z
t=k.length===0?n:C.e.ga6(k)
k=m.y
if(k!=null)s=new A.T("Entrou \xe0s "+B.dfD(k),!0)
else if(t!=null){k=new A.T("Chegou \xe0s "+B.dfD(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bT0
else if(x)k=D.bRR
else k=m.f?D.bRk:D.bSA
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.x(C.H,j?D.aDX:A.w(A.a([A.h(""+A.aw(l),n,n,n,n,D.c3y,n,n),C.aP,A.h(C.ba[A.ap(l)-1].toUpperCase(),n,n,n,n,F.th,n,n)],y.p),C.u,C.h,C.I),C.r,C.am,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.h(m.b,n,n,n,n,C.a5,n,n)],x)
if(u.length!==0)w.push(new A.P(L.CS,A.h(u,n,n,n,n,C.L,n,n),n))
return new A.P(C.ep,A.G(A.a([k,C.ds,A.X(A.w(w,C.G,C.h,C.k),1),C.af,new B.ajh(o,q,n)],x),C.u,C.h,C.k,0,n),n)}}
B.abX.prototype={
P(){return new B.abY(new A.aa(Date.now(),0,!1),C.lR)}}
B.abY.prototype={
af(){var x=this
x.av()
$.ay.b_$.push(x)
x.kl()
x.as=A.rt(C.hJ,new B.bIt(x))},
m(){var x,w=this
$.ay.ix(w)
x=w.Q
if(x!=null)x.aL(0)
x=w.as
if(x!=null)x.aL(0)
w.a9()},
ne(d){var x
if(d===C.ex)this.kl()
else if(d===C.n8){x=this.Q
if(x!=null)x.aL(0)}},
kl(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kl=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aL(0)
x=3
return A.d(A.aVX(),$async$kl)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bIr(u,t))
s=t==null?null:t.b
if(s==null)s=C.kG
u.Q=A.df(s,u.gDn())
case 1:return A.l(v,w)}})
return A.m($async$kl,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gR().G($.bd(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.c9(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.l.eC(C.j.aM(x,1000)/1000)
u=C.l.ag(C.j.aM(x,1000)/C.j.aM(q.z.a,1000),0,1)
t=C.l.ag(A.aP(d,C.dj,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.G(A.a([new A.ce(x,52,s,!1,!0,p),C.ag,A.X(A.w(A.a([A.h(w,1,C.R,p,p,C.cb,p,p),D.cio],r),C.G,C.h,C.k),1)],r),C.u,C.h,C.k,0,p)
m=!m
if(m)x=A.axq(C.t,A.jV("/q/"+n.a),C.ym,C.yn,C.a_,"C\xf3digo QR da conta",t)
else x=q.x?A.Bv(0,t,0,t):A.bU(A.w(A.a([C.aE7,C.aB,D.cgw,new A.an(A.cT(C.tk,p,p,q.gDn(),p,p),p)],r),C.u,C.h,C.I),p,p)
x=A.a([s,C.bo,A.bU(A.aC(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.bJ,A.x(C.bj,A.arS(C.H,A.x(p,p,C.r,C.uq,p,p,p,p,p,p,p,p,p),p,u),C.r,C.be,p,p,p,4,p,p,p,p,p),C.M,A.G(A.a([A.X(A.h("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c6T,p,p),1),D.cqB],r),C.u,C.h,C.k,0,p)],r))
return A.w(x,C.E,C.h,C.k)}}
B.aTy.prototype={}
B.aTU.prototype={}
B.aTZ.prototype={}
B.Vi.prototype={
P(){return new B.agX(B.dwC(D.aqD,D.bsi),null,null)}}
B.agX.prototype={
gKR(){var x,w=this,v=w.e
if(v===$){x=A.cs(null,N.Ng,null,null,w)
w.e!==$&&A.b_()
w.e=x
v=x}return v},
af(){this.av()
$.ay.b_$.push(this)},
bY(){var x,w,v=this
v.dK()
x=v.c
x.toString
if(A.aP(x,null,y.w).w.ax)v.gKR().cZ(0)
else{x=v.gKR()
w=x.r
if(!(w!=null&&w.a!=null))x.aDg(0,!0)}},
ne(d){if(this.f)return
if(d===C.ex)this.d.jC(0)
else if(d===C.n8)this.d.cZ(0)},
m(){var x=this
$.ay.ix(x)
x.gKR().m()
x.d.m()
x.aQu()},
DX(d){return this.ba5(d)},
ba5(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$DX=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dP9(t)
if(p==null){s=u.c.O(y.q).f
s.Yn()
s.a3(D.c_2)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cZ(0),$async$DX)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ae(r).ah(m,null,y.X),$async$DX)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jC(0),$async$DX)
case 5:case 1:return A.l(v,w)}})
return A.m($async$DX,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a5(16),s=x.d,r=y.p,q=A.bU(A.aC(A.bH(C.at,A.a([D.bPR,A.eX(x.gKR(),new B.crD(x,u),w)],r),C.x,C.ay,w),u,u),w,w),p=A.a5(999)
r=A.a([A.ij(t,A.aC(A.bH(C.at,A.a([C.iT,new B.a5d(s,x.gba4(),new B.crE(),w),q,A.cc(16,A.bU(A.x(w,D.cgT,C.r,w,w,new A.S(C.t,w,A.aZ(C.be,1),p,w,w,C.z),w,w,w,C.dO,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.dT,w),v,w))],r)
if(x.a.d)r.push(new A.jy(s,new B.crF(x),w,w,y.n))
return A.w(r,C.E,C.h,C.k)}}
B.XE.prototype={
t(d){return D.aph}}
B.aFw.prototype={
aZ(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aB(),m=A.b8()
m.r=C.t.gv(0)
m.b=C.bL
m.c=4
m.d=C.jn
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cG(n,C.aN,o,o,A.a([],v))
u.an(new A.f7(2,44))
u.an(new A.cV(2,16))
u.Aq(D.bJi,C.l3)
u.an(new A.cV(44,2))
d.dF(u,m)
u=new A.cG(n,C.aN,o,o,A.a([],v))
t=x-44
u.an(new A.f7(t,2))
s=x-16
u.an(new A.cV(s,2))
r=x-2
u.Aq(new A.L(r,16),C.l3)
u.an(new A.cV(r,44))
d.dF(u,m)
u=new A.cG(n,C.aN,o,o,A.a([],v))
q=w-44
u.an(new A.f7(r,q))
p=w-16
u.an(new A.cV(r,p))
r=w-2
u.Aq(new A.L(s,r),C.l3)
u.an(new A.cV(t,r))
d.dF(u,m)
v=new A.cG(n,C.aN,o,o,A.a([],v))
v.an(new A.f7(44,r))
v.an(new A.cV(16,r))
v.Aq(new A.L(2,p),C.l3)
v.an(new A.cV(2,q))
d.dF(v,m)},
e2(d){return!1}}
B.aU2.prototype={}
B.akV.prototype={
m(){var x=this,w=x.bF$
if(w!=null)w.a0(0,x.gh3())
x.bF$=null
x.a9()},
bS(){this.cu()
this.cR()
this.h4()}}
B.aq8.prototype={
I(){return"DetectionSpeed."+this.b}}
B.a5d.prototype={
P(){return new B.aK0()}}
B.aK0.prototype={
b8W(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.jy(x,new B.cb5(this),null,null,y.n)},
Yx(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$Yx=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hf(t,A.u(t).i("hf<1>")).YL(s.d,!1,B.dOL())
x=2
return A.d(u.jC(0),$async$Yx)
case 2:return A.l(null,w)}})
return A.m($async$Yx,w)},
N6(){var x=0,w=A.n(y.H),v=this,u
var $async$N6=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aL(0)
x=2
return A.d(y.r.b(u)?u:A.e6(u,y.H),$async$N6)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cZ(0),$async$N6)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$N6,w)},
af(){var x,w=this
w.av()
x=w.a.c
w.d!==$&&A.bC()
w.d=x
w.Yx()},
m(){this.a9()
this.N6()},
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
B.aTS.prototype={}
B.a5g.prototype={
bjN(){var x=this
x.CW=$.I8().gawk().YL(new B.biP(x),!1,new B.biQ(x))
x.cx=$.I8().gaDQ().le(new B.biR(x))
x.cy=$.I8().gaEV().le(new B.biS(x))},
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
x.sv(0,w.bsE(!1,w.r===C.ju?C.ju:C.abF))
return!0},
jC(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jC=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.xS(C.xV,A.xR(null,null,C.xV.geV(0))))
if(s.a.e){x=1
break}r=C.Br
q=new B.bCg(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bjN()
x=7
return A.d($.I8().lo(0,q),$async$jC)
case 7:p=f
if(!s.db)s.sv(0,s.a.bt_(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tz){o=m
if(!s.db)s.sv(0,s.a.bt1(C.Br,o,!0,!1,C.aV,C.ju,1))}else throw l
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
tN(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tN=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ah(A.xS(C.a1D,A.xR(null,null,C.a1D.geV(0))))
if(u.db)A.ah(A.xS(C.xV,A.xR(null,null,C.xV.geV(0))))
if(!t.e){x=1
break}if(t.r===C.ju){x=1
break}x=3
return A.d($.I8().tN(),$async$tN)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tN,w)},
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
B.xT.prototype={
MJ(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.xT(w,v,f,u,t,s,r,k==null?x.w:k)},
bsE(d,e){var x=null
return this.MJ(x,x,x,x,d,x,e,x)},
bt_(d,e,f,g,h,i){return this.MJ(d,e,null,f,g,h,i,null)},
bt1(d,e,f,g,h,i,j){return this.MJ(null,d,e,f,g,h,i,j)},
bso(d){var x=null
return this.MJ(x,x,x,x,x,x,x,d)},
bsi(d){var x=null
return this.MJ(x,x,x,x,x,x,d,x)}}
B.aze.prototype={
t(d){var x=null,w=A.a([D.bKt],y.p)
w.push(A.h(C.k6.geV(0),x,x,x,x,C.aam,x,x))
return A.kL(A.bU(A.w(w,C.u,C.h,C.I),x,x),C.ao,!0)}}
B.bCg.prototype={
a_m(){var x,w,v=this,u=A.F(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("al<1,v>")
x=A.V(new A.al(x,new B.bCh(),w),w.i("aW.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:B})","E<~>(mF)","XE(M,tz,e?)","cm(M,xT,e?)","e(M,xT,e?)","~(N,ci)"])
B.cMk.prototype={
$1(d){return new I.FC(K.yh,d,this.a)},
$S:1402}
B.cMh.prototype={
$1(d){return this.a.$0()},
$S:151}
B.cMi.prototype={
$1(d){return this.a.$0()},
$S:151}
B.cMj.prototype={
$1(d){return this.a.$0()},
$S:151}
B.b5R.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:129}
B.cbx.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aL(0)
x.w=A.df(C.en,new B.cbw(x))},
$S:0}
B.cbw.prototype={
$0(){return this.a.Do(!0)},
$S:0}
B.cbt.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.cbv.prototype={
$1(d){var x=this.a
return x.p(new B.cbu(x,d))},
$S:11}
B.cbu.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.chq.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.chr.prototype={
$1(d){if(d===1)this.a.QW()},
$S:11}
B.bVC.prototype={
$0(){return A.i1(this.a,!1)},
$S:0}
B.bIt.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bIs())},
$S:60}
B.bIs.prototype={
$0(){},
$S:0}
B.bIr.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).dO(v)
u.z=v>3e7?x:C.lR}},
$S:0}
B.crE.prototype={
$3(d,e,f){return D.cmm},
$S:z+3}
B.crD.prototype={
$2(d,e){var x=null,w=this.a.gKR().x
w===$&&A.b()
return A.cc(x,A.x(x,x,C.r,C.uq,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:263}
B.crF.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.ju)return C.aa
x=t===C.abG
t=x?C.dA:C.eA
w=A.a5(999)
v=x?"Ligada":"Desligada"
return new A.P(D.as2,A.bq(u,!0,u,A.fx(!1,u,!0,A.x(u,A.G(A.a([D.aAh,A.x(u,A.h(v,u,u,u,u,A.aL(u,u,x?C.dM:C.cc,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.r,u,u,new A.S(t,u,u,w,u,u,C.z),u,u,u,C.dO,u,u,u)],y.p),C.u,C.h,C.k,0,u),C.r,u,C.ku,E.KO,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbEv(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a9,u),u)},
$S:z+4}
B.cb5.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.api}x=e.c
if(x!=null){w=new B.aze(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jo(new B.cb4(this.a,e))},
$S:z+5}
B.cb4.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b8W(u,e)
v.a.toString
x=u.f
v=A.aj(1/0,e.a,e.b)
u=A.aj(1/0,e.c,e.d)
w=A.qs(A.Gn(A.xl(C.H,A.aC($.I8().awp(),x.b,x.a),C.r,C.bm),new A.ag(v,u)),C.x,null)
return w},
$S:108}
B.biP.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1403}
B.biQ.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xh(d)},
$S:72}
B.biR.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bsi(d))},
$S:1404}
B.biS.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bso(d))},
$S:71}
B.bCh.prototype={
$1(d){return d.c},
$S:1405};(function aliases(){var x=B.akV.prototype
x.aQu=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.afr.prototype,"gDn",0,0,null,["$1$announce","$0"],["Do","kl"],1,0,0)
w(B.ag5.prototype,"gDn","kl",0)
w(B.abY.prototype,"gDn","kl",0)
v(B.agX.prototype,"gba4","DX",2)
u(B,"dOL","dwF",6)
var t
w(t=B.a5g.prototype,"gbEv","tN",0)
w(t,"geH","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.N,[B.awg,B.Uj,B.xT,B.bCg])
v(A.bE,[B.cMk,B.cMh,B.cMi,B.cMj,B.b5R,B.cbv,B.chr,B.bIt,B.crE,B.crF,B.cb5,B.biP,B.biQ,B.biR,B.biS,B.bCh])
u(B.Jz,A.eZ)
v(A.J,[B.afq,B.ag4,B.Vi,B.a5d])
v(A.a2,[B.aTU,B.aTZ,B.aU2,B.aTS])
u(B.afr,B.aTU)
v(A.bY,[B.cbx,B.cbw,B.cbt,B.cbu,B.chq,B.bVC,B.bIs,B.bIr])
u(B.ag5,B.aTZ)
v(A.H,[B.adG,B.aeB,B.ahT,B.ajz,B.ajh,B.aH3,B.XE,B.aze])
u(B.abX,A.dJ)
u(B.aTy,A.dE)
u(B.abY,B.aTy)
u(B.akV,B.aU2)
u(B.agX,B.akV)
v(A.cM,[B.crD,B.cb4])
u(B.aFw,A.uX)
u(B.aq8,A.fs)
u(B.aK0,B.aTS)
u(B.a5g,A.d4)
x(B.aTy,A.ew)
x(B.aTU,A.ew)
x(B.aTZ,A.ew)
x(B.aU2,A.ew)
w(B.akV,A.i_)
x(B.aTS,A.ew)})()
A.bI(b.typeUniverse,JSON.parse('{"afq":{"J":[],"e":[],"f":[]},"ag4":{"J":[],"e":[],"f":[]},"abX":{"J":[],"e":[],"f":[]},"Jz":{"J":[],"e":[],"f":[]},"afr":{"a2":["afq"],"ew":[]},"ag5":{"a2":["ag4"],"ew":[]},"adG":{"H":[],"e":[],"f":[]},"aeB":{"H":[],"e":[],"f":[]},"ahT":{"H":[],"e":[],"f":[]},"ajz":{"H":[],"e":[],"f":[]},"ajh":{"H":[],"e":[],"f":[]},"aH3":{"H":[],"e":[],"f":[]},"abY":{"a2":["abX"],"ew":[]},"Vi":{"J":[],"e":[],"f":[]},"XE":{"H":[],"e":[],"f":[]},"agX":{"a2":["Vi"],"ew":[]},"aFw":{"aY":[]},"a5d":{"J":[],"e":[],"f":[]},"aK0":{"a2":["a5d"],"ew":[]},"a5g":{"d4":["xT"],"aY":[]},"aze":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cJ"),r:x("E<~>"),k:x("r<kK>"),x:x("r<i9>"),G:x("r<Uj>"),v:x("r<fY>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(v,c,c?,v?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dL"),Y:x("Uj"),N:x("c"),n:x("jy<xT>"),J:x("lo<mF>"),q:x("dl"),z:x("@"),t:x("t<Uj>?"),g:x("t<@>?"),X:x("N?"),u:x("awg?"),E:x("u5?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aep=new A.rP("Hoje",22,null)
D.aer=new A.rP("D\xe1 entrada em",22,null)
D.c5X=new A.O(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cc8=new A.D("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c5X,C.a4,null,null,null,null,null,null)
D.bKN=new A.P(C.ik,D.cc8,null)
D.ajv=new A.eK(C.H,null,null,D.bKN,null)
D.aph=new A.nx(C.cc,!0,D.ajv,null)
D.api=new A.nx(C.ao,!0,null,null)
D.aqD=new B.aq8(0,0,"noDuplicates")
D.aqE=new B.aq8(1,1,"normal")
D.uS=new A.k_(0.5,0.5,null,null,C.be,null)
D.as2=new A.a0(0,14,0,0)
D.chL=new A.D("Lanterna",null,C.bX,null,null,null,null,null,null,null)
D.aAh=new A.by(1,C.al,D.chL,null)
D.aDX=new A.b0(C.kQ,22,C.y,null,null,null)
D.cnY=new B.aeB("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bQt=new B.Vi(420,!0,null,null)
D.bfv=x([D.cnY,C.V,D.bQt],y.p)
D.bsi=x([C.tR],y.k)
D.aIF=new A.i9("O meu QR",0)
D.Qi=new A.i9("Scannear",0)
D.bxc=x([D.aIF,D.Qi],y.x)
D.aIE=new A.i9("Cobrar",0)
D.bxN=x([D.Qi,D.aIE],y.x)
D.crh=x([],y.k)
D.bzb=x([],y.G)
D.bJi=new A.L(16,2)
D.aCL=new A.b3(57911,"MaterialIcons",null,!1)
D.aD9=new A.b0(D.aCL,null,C.t,null,null,null)
D.bKt=new A.P(C.Nr,D.aD9,null)
D.cei=new A.D("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bX,null,null,null,null,null,null,null)
D.bKH=new A.P(C.qq,D.cei,null)
D.ciD=new A.D("Sem marca\xe7\xf5es para hoje.",null,C.bX,null,null,null,null,null,null,null)
D.bL8=new A.P(C.ep,D.ciD,null)
D.ccf=new A.D("Entrada",null,C.fZ,null,null,null,null,null,null,null)
D.bLi=new A.P(E.NY,D.ccf,null)
D.cn_=new B.aFw(null)
D.aqd=new A.t1(D.cn_,null,C.aV,null,null)
D.bPR=new A.eH(0,0,0,0,null,null,D.aqd,null)
D.bRk=new A.T("Bilhete",!1)
D.bRR=new A.T("Organizas",!1)
D.bSA=new A.T("Por entrar",!1)
D.bT0=new A.T("Sem bilhete pago",!1)
D.caq=new A.D("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c_2=new A.bL(D.caq,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)
D.c3y=new A.O(!0,C.y,null,null,null,null,20,C.F,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c6T=new A.O(!0,C.Z,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.dD,null,null)
D.c9o=new A.D("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bX,C.a4,null,null,null,null,null,null)
D.cgw=new A.D("Sem liga\xe7\xe3o",null,C.L,null,null,null,null,null,null,null)
D.cgT=new A.D("\xc0 procura de um QR\u2026",null,C.iE,null,null,null,null,null,null,null)
D.cio=new A.D("Um QR para todos os eventos",null,C.L,null,null,null,null,null,null,null)
D.cmb=new B.abX(null)
D.cmm=new B.XE(null)
D.cnZ=new B.aeB("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cp4=new B.afq(null)
D.cpj=new B.ag4(null)
D.cqB=new B.ajh("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["IGLfxlwwQwZSl+htjadwAKEfGwQ="]=a.current})($__dart_deferred_initializers__);