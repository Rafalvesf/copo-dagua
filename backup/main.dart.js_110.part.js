((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
ebA(d){var x,w,v=A.aW("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fn(C.f.C(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aT1(w,x)},
d34(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$d34=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&A.b()
x=7
return A.d(p.hM("partner_today",y.z),$async$d34)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.ab(o==null?C.al:o)
while(o.p()){q=o.gB(o)
if(p.b(q)){n=J.i(q,"event")
n=A.o(n==null?"Evento":n)
m=A.y(J.i(q,"booking_number"))
l=A.az(J.i(q,"people"))
l=l==null?null:C.j.H(l)
k=A.az(J.i(q,"arrived"))
k=k==null?null:C.j.H(k)
if(k==null)k=0
J.b4(r,new A.aTy([k,n,m,l]))}}p=A.az(J.i(s,"charged_cents"))
p=p==null?null:C.j.H(p)
if(p==null)p=0
o=A.az(J.i(s,"charged_count"))
o=o==null?null:C.j.H(o)
if(o==null)o=0
v=new B.aBf(r,p,o)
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
return A.m($async$d34,w)},
aBf:function aBf(d,e,f){this.a=d
this.b=e
this.c=f},
dTv(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d),i=j.h(d,"ticket"),h=A.o(j.h(d,"event_id")),g=j.h(d,"event")
g=A.o(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cq(A.o(x==null?"":x))
w=A.y(j.h(d,"location"))
v=J.r(j.h(d,"role"),"organizer")
u=J.r(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.y(J.i(i,"status")):k
if(s){s=A.az(J.i(i,"quantity"))
s=s==null?k:C.j.H(s)
if(s==null)s=1}else s=1
q=A.az(j.h(d,"table"))
q=q==null?k:C.j.H(q)
p=j.h(d,"checked_in_at")
p=A.cq(A.o(p==null?"":p))
p=p==null?k:p.c6()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.ab(j==null?C.al:j)
while(j.p()){n=j.gB(j)
if(t.b(n)&&A.cq(A.o(J.i(n,"at")))!=null){m=J.a7(n)
l=m.h(n,"partner")
l=A.o(l==null?"Parceiro":l)
o.push(new A.aSO(A.dr(A.o(m.h(n,"at"))).c6(),l))}}return new B.WE(h,g,x,w,v,u,r,s,q,p,o)},
d32(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$d32=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&A.b()
x=7
return A.d(p.hM("my_entries",y.z),$async$d32)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ab(s),o=y.f;p.p();){q=p.gB(p)
if(o.b(q))J.b4(r,B.dTv(q))}v=r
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
return A.m($async$d32,w)},
eaO(d){var x,w,v="public",u=$.O().b
u===$&&A.b()
x=u.gbh().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.d4i(w)
u=u.ch
u===$&&A.b()
return u.Oj(0,"entries-"+w,C.zR).Qi(new B.d4f(d),C.IQ,x.$1("user_id"),v,"event_checkins").Qi(new B.d4g(d),C.IQ,x.$1("user_id"),v,"booking_arrivals").Qi(new B.d4h(d),C.IR,x.$1("buyer_id"),v,"event_tickets").S8(0)},
WE:function WE(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
d4i:function d4i(d){this.a=d},
d4f:function d4f(d){this.a=d},
d4g:function d4g(d){this.a=d},
d4h:function d4h(d){this.a=d},
dPT(){return new B.Lr(null)},
dBh(d){return C.f.aJ(C.k.k(A.f7(d)),2,"0")+":"+C.f.aJ(C.k.k(A.f3(d)),2,"0")},
Lr:function Lr(d){this.a=d},
bcA:function bcA(){},
ajb:function ajb(d){this.a=d},
ajc:function ajc(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
co9:function co9(d){this.a=d},
co8:function co8(d){this.a=d},
co5:function co5(d,e){this.a=d
this.b=e},
co7:function co7(d){this.a=d},
co6:function co6(d,e){this.a=d
this.b=e},
ajV:function ajV(d){this.a=d},
ajW:function ajW(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cv7:function cv7(d,e){this.a=d
this.b=e},
cv8:function cv8(d){this.a=d},
ah9:function ah9(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
c3v:function c3v(d){this.a=d},
aia:function aia(d,e){this.c=d
this.a=e},
alR:function alR(d,e){this.c=d
this.a=e},
anI:function anI(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ano:function ano(d,e,f){this.c=d
this.d=e
this.a=f},
aMi:function aMi(d,e){this.c=d
this.a=e},
afb:function afb(d){this.a=d},
afc:function afc(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bR_:function bR_(d){this.a=d},
bQZ:function bQZ(){},
bQY:function bQY(d,e){this.a=d
this.b=e},
aZt:function aZt(){},
aZP:function aZP(){},
aZV:function aZV(){},
XG:function XG(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
akT:function akT(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.ed$=e
_.bC$=f
_.c=_.a=null},
cGu:function cGu(){},
cGt:function cGt(d,e){this.a=d
this.b=e},
cGv:function cGv(d){this.a=d},
a_8:function a_8(d){this.a=d},
aKK:function aKK(d){this.a=d},
aZZ:function aZZ(){},
apd:function apd(){},
auT:function auT(d,e,f){this.c=d
this.a=e
this.b=f},
dTl(d,e){},
a8f:function a8f(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aPx:function aPx(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cnH:function cnH(d){this.a=d},
cnG:function cnG(d,e){this.a=d
this.b=e},
aZN:function aZN(){},
dTi(d,e){var x=null,w=d===D.atl?250:0
return new B.a8i(d,w,e,new A.l6(x,x,y.J),new B.zk(x,C.CM,x,!1,!1,C.aX,C.jZ,1),$.ae())},
a8i:function a8i(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.W$=0
_.a0$=i
_.aH$=_.ba$=0},
bqx:function bqx(d){this.a=d},
bqy:function bqy(d){this.a=d},
bqz:function bqz(d){this.a=d},
bqA:function bqA(d){this.a=d},
zk:function zk(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aEe:function aEe(d){this.a=d},
bK_:function bK_(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bK0:function bK0(){}},D,E,F,G,H,I,K,L,M,N,O,P
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[13],B)
D=c[309]
E=c[94]
F=c[316]
G=c[300]
H=c[315]
I=c[311]
K=c[312]
L=c[137]
M=c[262]
N=c[313]
O=c[310]
P=c[314]
B.aBf.prototype={}
B.WE.prototype={}
B.Lr.prototype={
b8(d,e){var x=y.E
return e.E(A.cF($.bb(),new B.bcA(),y.D,x),x)===C.dE?D.cxg:D.cx1}}
B.ajb.prototype={
P(){return new B.ajc()}}
B.ajc.prototype={
ac(){var x=this
x.an()
$.aD.b3$.push(x)
x.kF()
x.r=B.eaO(new B.co9(x))},
q(){var x,w,v=this
$.aD.iI(v)
x=v.w
if(x!=null)x.av(0)
x=v.r
if(x!=null){w=$.O().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.z0(x)}v.a8()},
nw(d){if(d===C.f4)this.kF()},
EA(d){return this.bf2(d)},
kF(){return this.EA(!1)},
bf2(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$EA=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.J(y.N,y.Y)
o=u.e
o=J.ab(o==null?D.bD7:o)
while(o.p()){t=o.gB(o)
p.j(0,t.a,t)}x=3
return A.d(B.d32(),$async$EA)
case 3:s=f
if(u.c==null){x=1
break}u.m(new B.co5(u,s))
if(!d||s==null){x=1
break}for(o=J.ab(s);o.p();){t=o.gB(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga4(t).b:null}if(q!=null){p=u.c.S(y.q).f
o=A.f(q,null,null,null,null,null,null,null,null)
p.a2(new A.bM(o,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.y,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$EA,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gEz(),n=q.d,m=n?1:0
if(n)n=D.bj2
else{n=y.p
x=A.a([D.ctN,C.jP,D.agV,C.av],n)
w=p==null
if(w&&!q.f)x.push(O.abi)
else if(w)x.push(new B.alR(o,null))
else if(J.di(p))x.push(D.bP_)
else{w=A.a([],n)
for(v=A.cm(p,0,y.Y),u=J.ab(v.a),t=v.b,v=new A.aQ(u,t,A.w(v).i("aQ<1>"));v.p();){s=v.c
s=s>=0?new A.S(t+s,u.gB(u)):A.af(A.bo())
r=A.a([],n)
if(s.a>0)r.push(D.wc)
r.push(new B.aMi(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.ah9(o,D.biJ,m,new B.co7(q),n,null)}}
B.ajV.prototype={
P(){return new B.ajW()}}
B.ajW.prototype={
ac(){this.an()
$.aD.b3$.push(this)
this.kF()},
q(){$.aD.iI(this)
this.a8()},
nw(d){if(d===C.f4)this.kF()},
kF(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kF=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.d34(),$async$kF)
case 3:t=e
if(u.c==null){x=1
break}u.m(new B.cv7(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kF,w)},
SS(){var x=0,w=A.n(y.H),v=this,u
var $async$SS=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ac(u).ah("/cobrar",null,y.X),$async$SS)
case 2:if(v.c!=null)v.kF()
return A.l(null,w)}})
return A.m($async$SS,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gEz(),k=y.p,j=A.a([D.cvR,C.R,new B.XG(290,!1,l,n),C.jP,I.Mh,C.av],k),i=m==null
if(i&&!o.e)j.push(K.abf)
else if(i)j.push(new B.alR(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bPB)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.G)(x),++u){t=x[u].a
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
t=p}C.e.n(i,A.a([D.wc,new B.anI(s,r,t,q>0,n,n)],k))}i.push(D.wc)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.anI("Cobrado hoje",k,n,!1,E.d2o(m.b),n))
i.push(D.wc)
C.e.n(j,i)}return new B.ah9(l,D.bHn,0,new B.cv8(o),j,n)}}
B.ah9.prototype={
t(d){var x=this,w=null,v=A.aE(d,C.aH,y.w).w
return A.cx(w,C.bu,A.bN(!0,A.CL(A.d6(A.a([new A.I(C.iS,new A.cX(C.bb,w,w,A.j0(C.dW,!1,new B.c3v(d),"Voltar"),w),w),D.bPL,C.ag,A.mn(!1,32,20,x.f,x.e,x.d),C.be,new A.I(C.bt,A.x(x.r,C.B,w,C.h,C.i),w)],y.p),w,new A.Z(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a5,!1),!0,w)}}
B.aia.prototype={
t(d){var x=null
return A.f(this.c,x,x,x,x,x,C.G,x,x)}}
B.alR.prototype={
t(d){var x=null
return new A.I(C.rw,A.x(A.a([D.cfn,new A.aq(A.d2(C.uz,x,x,this.c,x,x),x)],y.p),C.r,x,C.h,C.i),x)}}
B.anI.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.f(x.c,w,w,w,w,w,C.Q,w,w)],v),t=x.d
if(t.length!==0)u.push(A.f(t,w,w,w,w,w,C.G,w,w))
v=A.a([A.T(A.x(u,C.A,w,C.h,C.i),1),C.af],v)
u=x.e
if(u!=null){t=x.f?$.aL:C.z
v.push(A.v(w,A.f(u,w,w,w,w,w,C.ql,w,w),C.m,t,w,w,w,w,w,C.eq,w,w,w))}u=x.r
if(u!=null)v.push(A.f(u,w,w,w,w,w,C.Q,w,w))
return new A.I(C.bZ,A.z(v,C.r,w,C.h,C.i,0,w),w)}}
B.ano.prototype={
t(d){var x=null,w=this.d?$.aL:C.z
return A.v(x,A.f(this.c,x,x,x,x,x,C.ql,x,x),C.m,w,x,x,x,x,x,C.eq,x,x,x)}}
B.aMi.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.c_[A.d7(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.o(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.Z(k,", ")
k=m.z
t=k.length===0?n:C.e.ga4(k)
k=m.y
if(k!=null)s=new A.S("Entrou \xe0s "+B.dBh(k),!0)
else if(t!=null){k=new A.S("Chegou \xe0s "+B.dBh(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bXQ
else if(x)k=D.bWA
else k=m.f?D.bW4:D.bXn
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.v(C.E,j?D.aGY:A.x(A.a([A.f(""+A.au(l),n,n,n,n,n,D.c9e,n,n),C.an,A.f(C.aJ[A.aj(l)-1].toUpperCase(),n,n,n,n,n,C.qt,n,n)],y.p),C.r,n,C.h,C.I),C.m,C.ab,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.f(m.b,n,n,n,n,n,C.Q,n,n)],x)
if(u.length!==0)w.push(new A.I(N.Eg,A.f(u,n,n,n,n,n,C.G,n,n),n))
return new A.I(C.bP,A.z(A.a([k,C.dB,A.T(A.x(w,C.A,n,C.h,C.i),1),C.af,new B.ano(o,q,n)],x),C.r,n,C.h,C.i,0,n),n)}}
B.afb.prototype={
P(){return new B.afc(new A.a9(Date.now(),0,!1),C.mB)}}
B.afc.prototype={
ac(){var x=this
x.an()
$.aD.b3$.push(x)
x.kF()
x.as=A.qT(C.hJ,new B.bR_(x))},
q(){var x,w=this
$.aD.iI(w)
x=w.Q
if(x!=null)x.av(0)
x=w.as
if(x!=null)x.av(0)
w.a8()},
nw(d){var x
if(d===C.f4)this.kF()
else if(d===C.nW){x=this.Q
if(x!=null)x.av(0)}},
kF(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kF=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.av(0)
x=3
return A.d(A.b1_(),$async$kF)
case 3:t=e
if(u.c==null){x=1
break}u.m(new B.bQY(u,t))
s=t==null?null:t.b
if(s==null)s=C.lg
u.Q=A.dn(s,u.gEz())
case 1:return A.l(v,w)}})
return A.m($async$kF,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gN().E($.bb(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.C(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.C(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.cn(new A.a9(Date.now(),0,!1)).a
v=x<0?0:C.j.eo(C.k.aQ(x,1000)/1000)
u=C.j.a6(C.k.aQ(x,1000)/C.k.aQ(q.z.a,1000),0,1)
t=C.j.a6(A.aE(d,C.dH,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.z(A.a([new A.co(x,52,s,!1,!0,p),C.a3,A.T(A.x(A.a([A.f(w,p,1,C.M,p,p,C.c0,p,p),D.cpS],r),C.A,p,C.h,C.i),1)],r),C.r,p,C.h,C.i,0,p)
m=!m
if(m)x=A.aCq(C.u,A.jA("/q/"+n.a),C.tV,C.tW,C.a5,"C\xf3digo QR da conta",t)
else x=q.x?A.zP(0,t,0,t):A.bY(A.x(A.a([C.aH8,C.av,D.cnK,new A.aq(A.d2(C.uz,p,p,q.gEz(),p,p),p)],r),C.r,p,C.h,C.I),p,p)
x=A.a([s,C.be,A.bY(A.aA(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.br,A.v(C.bb,A.awC(C.E,A.v(p,p,C.m,C.oo,p,p,p,p,p,p,p,p,p),u),C.m,C.ba,p,p,p,4,p,p,p,p,p),C.O,A.z(A.a([A.T(A.f("Novo c\xf3digo em "+v+" s",p,p,p,p,p,D.ccL,p,p),1),D.cyB],r),C.r,p,C.h,C.i,0,p)],r))
return A.x(x,C.B,p,C.h,C.i)}}
B.aZt.prototype={}
B.aZP.prototype={}
B.aZV.prototype={}
B.XG.prototype={
P(){return new B.akT(B.dTi(D.atk,D.bvP),null,null)}}
B.akT.prototype={
gMA(){var x,w=this,v=w.e
if(v===$){x=A.ci(null,P.Pk,null,null,w)
w.e!==$&&A.aZ()
w.e=x
v=x}return v},
ac(){this.an()
$.aD.b3$.push(this)},
c0(){var x,w,v=this
v.dP()
x=v.c
x.toString
if(A.aE(x,null,y.w).w.ax)v.gMA().cX(0)
else{x=v.gMA()
w=x.r
if(!(w!=null&&w.a!=null))x.aI_(0,!0)}},
nw(d){if(this.f)return
if(d===C.f4)this.d.jA(0)
else if(d===C.nW)this.d.cX(0)},
q(){var x=this
$.aD.iI(x)
x.gMA().q()
x.d.q()
x.aW8()},
Fc(d){return this.bhs(d)},
bhs(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$Fc=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.ebA(t)
if(p==null){s=u.c.S(y.q).f
s.a_N()
s.a2(D.c4d)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cX(0),$async$Fc)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ac(r).ah(m,null,y.X),$async$Fc)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jA(0),$async$Fc)
case 5:case 1:return A.l(v,w)}})
return A.m($async$Fc,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.W(16),s=x.d,r=y.p,q=A.bY(A.aA(A.bi(C.aj,A.a([D.bUt,A.ep(x.gMA(),new B.cGt(x,u),w)],r),C.y,C.ao,w),u,u),w,w),p=A.W(999)
r=A.a([A.eV(t,A.aA(A.bi(C.aj,A.a([C.kd,new B.a8f(s,x.gbhr(),new B.cGu(),w),q,A.bB(16,A.bY(A.v(w,D.cob,C.m,w,w,new A.L(C.u,w,A.aX(C.ba,C.K,1),p,w,w,C.x),w,w,w,C.eq,w,w,w),w,w),w,w,0,0,w,w)],r),C.y,C.db,w),v,w))],r)
if(x.a.d)r.push(new A.iy(s,new B.cGv(x),w,w,y.n))
return A.x(r,C.B,w,C.h,C.i)}}
B.a_8.prototype={
t(d){return D.arJ}}
B.aKK.prototype={
b0(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aF(),m=A.bf()
m.r=C.u.gu(0)
m.b=C.bQ
m.c=4
m.d=C.jR
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cV(n,C.aU,o,o,A.a([],v))
u.aw(new A.f1(2,44))
u.aw(new A.cW(2,16))
u.Bu(D.bNv,C.lR)
u.aw(new A.cW(44,2))
d.dM(u,m)
u=new A.cV(n,C.aU,o,o,A.a([],v))
t=x-44
u.aw(new A.f1(t,2))
s=x-16
u.aw(new A.cW(s,2))
r=x-2
u.Bu(new A.M(r,16),C.lR)
u.aw(new A.cW(r,44))
d.dM(u,m)
u=new A.cV(n,C.aU,o,o,A.a([],v))
q=w-44
u.aw(new A.f1(r,q))
p=w-16
u.aw(new A.cW(r,p))
r=w-2
u.Bu(new A.M(s,r),C.lR)
u.aw(new A.cW(t,r))
d.dM(u,m)
v=new A.cV(n,C.aU,o,o,A.a([],v))
v.aw(new A.f1(44,r))
v.aw(new A.cW(16,r))
v.Bu(new A.M(2,p),C.lR)
v.aw(new A.cW(2,q))
d.dM(v,m)},
ej(d){return!1}}
B.aZZ.prototype={}
B.apd.prototype={
q(){var x=this,w=x.bC$
if(w!=null)w.a_(0,x.gfH())
x.bC$=null
x.a8()},
bT(){this.cl()
this.cz()
this.fI()}}
B.auT.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a8f.prototype={
P(){return new B.aPx()}}
B.aPx.prototype={
bfX(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.iy(x,new B.cnH(this),null,null,y.n)},
a_Y(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$a_Y=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.fV(t,A.w(t).i("fV<1>")).a0c(s.d,!1,B.eb8())
x=2
return A.d(u.jA(0),$async$a_Y)
case 2:return A.l(null,w)}})
return A.m($async$a_Y,w)},
OZ(){var x=0,w=A.n(y.H),v=this,u
var $async$OZ=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.av(0)
x=2
return A.d(y.r.b(u)?u:A.dV(u,y.H),$async$OZ)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cX(0),$async$OZ)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$OZ,w)},
ac(){var x,w=this
w.an()
x=w.a.c
w.d!==$&&A.bK()
w.d=x
w.a_Y()},
q(){this.a8()
this.OZ()},
nw(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.zj}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jA(0)
break
case 2:w.cX(0)
break}}}
B.aZN.prototype={}
B.a8i.prototype={
bsb(){var x=this
x.CW=$.JU().gaAS().a0c(new B.bqx(x),!1,new B.bqy(x))
x.cx=$.JU().gaIE().hg(new B.bqz(x))
x.cy=$.JU().gaJL().hg(new B.bqA(x))},
bgs(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.av(0)
w=x.cx
if(w!=null)w.av(0)
w=x.cy
if(w!=null)w.av(0)
x.cy=x.cx=x.CW=null
w=x.a
x.su(0,w.bBH(!1,w.r===C.jZ?C.jZ:C.adT))
return!0},
jA(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jA=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.t(A.zj(C.zi,A.zi(null,null,C.zi.geI(0))))
if(s.a.e){x=1
break}r=C.CM
q=new B.bK_(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bsb()
x=7
return A.d($.JU().lH(0,q),$async$jA)
case 7:p=f
if(!s.db)s.su(0,s.a.bC2(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.aa(l)
if(m instanceof A.uE){o=m
if(!s.db)s.su(0,s.a.bC4(C.CM,o,!0,!1,C.aX,C.jZ,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jA,w)},
cX(d){var x=0,w=A.n(y.H),v=this
var $async$cX=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.bgs()?2:3
break
case 2:x=4
return A.d($.JU().cX(0),$async$cX)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cX,w)},
uo(){var x=0,w=A.n(y.H),v,u=this,t
var $async$uo=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.af(A.zj(C.a3W,A.zi(null,null,C.a3W.geI(0))))
if(u.db)A.af(A.zj(C.zi,A.zi(null,null,C.zi.geI(0))))
if(!t.e){x=1
break}if(t.r===C.jZ){x=1
break}x=3
return A.d($.JU().uo(),$async$uo)
case 3:case 1:return A.l(v,w)}})
return A.m($async$uo,w)},
q(){var x=0,w=A.n(y.H),v,u=this
var $async$q=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aN(0)
u.fQ()
x=3
return A.d($.JU().q(),$async$q)
case 3:case 1:return A.l(v,w)}})
return A.m($async$q,w)}}
B.zk.prototype={
Oz(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.zk(w,v,f,u,t,s,r,k==null?x.w:k)},
bBH(d,e){var x=null
return this.Oz(x,x,x,x,d,x,e,x)},
bC2(d,e,f,g,h,i){return this.Oz(d,e,null,f,g,h,i,null)},
bC4(d,e,f,g,h,i,j){return this.Oz(null,d,e,f,g,h,i,j)},
bBq(d){var x=null
return this.Oz(x,x,x,x,x,x,x,d)},
bBk(d){var x=null
return this.Oz(x,x,x,x,x,x,d,x)}}
B.aEe.prototype={
t(d){var x=null,w=A.a([D.bOD],y.p)
w.push(A.f(C.kC.geI(0),x,x,x,x,x,C.acy,x,x))
return A.hM(A.bY(A.x(w,C.r,x,C.h,C.I),x,x),C.at,!0)}}
B.bK_.prototype={
a1Q(){var x,w,v=this,u=A.J(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("am<1,u>")
x=A.X(new A.am(x,new B.bK0(),w),w.i("aS.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:C})","E<~>(nn)","a_8(N,uE,e?)","cy(N,zk,e?)","e(N,zk,e?)","~(P,cf)"])
B.d4i.prototype={
$1(d){return new L.Hl(M.zG,d,this.a)},
$S:1474}
B.d4f.prototype={
$1(d){return this.a.$0()},
$S:150}
B.d4g.prototype={
$1(d){return this.a.$0()},
$S:150}
B.d4h.prototype={
$1(d){return this.a.$0()},
$S:150}
B.bcA.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:133}
B.co9.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.av(0)
x.w=A.dn(C.ep,new B.co8(x))},
$S:0}
B.co8.prototype={
$0(){return this.a.EA(!0)},
$S:0}
B.co5.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.co7.prototype={
$1(d){var x=this.a
return x.m(new B.co6(x,d))},
$S:8}
B.co6.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.cv7.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.cv8.prototype={
$1(d){if(d===1)this.a.SS()},
$S:8}
B.c3v.prototype={
$0(){return A.i2(this.a,!1)},
$S:0}
B.bR_.prototype={
$1(d){var x=this.a
if(x.c!=null)x.m(new B.bQZ())},
$S:57}
B.bQZ.prototype={
$0(){},
$S:0}
B.bQY.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.a9(w,0,!1).cq(v)
u.z=v>3e7?x:C.mB}},
$S:0}
B.cGu.prototype={
$3(d,e,f){return D.cu_},
$S:z+3}
B.cGt.prototype={
$2(d,e){var x=null,w=this.a.gMA().x
w===$&&A.b()
return A.bB(x,A.v(x,x,C.m,C.oo,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:262}
B.cGv.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jZ)return C.ac
x=t===C.adU
t=x?C.ec:C.f9
w=A.W(999)
v=x?"Ligada":"Desligada"
return new A.I(G.Pw,A.bk(u,!0,u,A.fP(!1,u,!0,A.v(u,A.z(A.a([D.aDf,A.v(u,A.f(v,u,u,u,u,u,A.aH(u,u,x?C.ee:C.cg,u,u,u,u,u,u,u,u,12,u,u,C.C,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.m,u,u,new A.L(t,u,u,w,u,u,C.x),u,u,u,C.eq,u,u,u)],y.p),C.r,u,C.h,C.i,0,u),C.m,u,C.iH,H.ve,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbNT(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a9,u),u)},
$S:z+4}
B.cnH.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.arK}x=e.c
if(x!=null){w=new B.aEe(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jm(new B.cnG(this.a,e))},
$S:z+5}
B.cnG.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.bfX(u,e)
v.a.toString
x=u.f
v=A.ap(1/0,e.a,e.b)
u=A.ap(1/0,e.c,e.d)
w=A.rs(A.I4(A.rF(C.E,A.aA($.JU().aAX(),x.b,x.a),C.m,C.b6),new A.ak(v,u)),C.y,null)
return w},
$S:125}
B.bqx.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.D(0,d)},
$S:1475}
B.bqy.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.pu(d)},
$S:80}
B.bqz.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bBk(d))},
$S:1476}
B.bqA.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bBq(d))},
$S:77}
B.bK0.prototype={
$1(d){return d.c},
$S:1477};(function aliases(){var x=B.apd.prototype
x.aW8=x.q})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.ajc.prototype,"gEz",0,0,null,["$1$announce","$0"],["EA","kF"],1,0,0)
w(B.ajW.prototype,"gEz","kF",0)
w(B.afc.prototype,"gEz","kF",0)
v(B.akT.prototype,"gbhr","Fc",2)
u(B,"eb8","dTl",6)
var t
w(t=B.a8i.prototype,"gbNT","uo",0)
w(t,"geQ","q",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.P,[B.aBf,B.WE,B.zk,B.bK_])
v(A.bs,[B.d4i,B.d4f,B.d4g,B.d4h,B.bcA,B.co7,B.cv8,B.bR_,B.cGu,B.cGv,B.cnH,B.bqx,B.bqy,B.bqz,B.bqA,B.bK0])
u(B.Lr,A.ex)
v(A.K,[B.ajb,B.ajV,B.XG,B.a8f])
v(A.a0,[B.aZP,B.aZV,B.aZZ,B.aZN])
u(B.ajc,B.aZP)
v(A.bO,[B.co9,B.co8,B.co5,B.co6,B.cv7,B.c3v,B.bQZ,B.bQY])
u(B.ajW,B.aZV)
v(A.F,[B.ah9,B.aia,B.alR,B.anI,B.ano,B.aMi,B.a_8,B.aEe])
u(B.afb,A.dH)
u(B.aZt,A.dB)
u(B.afc,B.aZt)
u(B.apd,B.aZZ)
u(B.akT,B.apd)
v(A.ck,[B.cGt,B.cnG])
u(B.aKK,A.ub)
u(B.auT,A.ff)
u(B.aPx,B.aZN)
u(B.a8i,A.cM)
x(B.aZt,A.eL)
x(B.aZP,A.eL)
x(B.aZV,A.eL)
x(B.aZZ,A.eL)
w(B.apd,A.hG)
x(B.aZN,A.eL)})()
A.bt(b.typeUniverse,JSON.parse('{"ajb":{"K":[],"e":[],"h":[]},"ajV":{"K":[],"e":[],"h":[]},"afb":{"K":[],"e":[],"h":[]},"Lr":{"K":[],"e":[],"h":[]},"ajc":{"a0":["ajb"],"eL":[]},"ajW":{"a0":["ajV"],"eL":[]},"ah9":{"F":[],"e":[],"h":[]},"aia":{"F":[],"e":[],"h":[]},"alR":{"F":[],"e":[],"h":[]},"anI":{"F":[],"e":[],"h":[]},"ano":{"F":[],"e":[],"h":[]},"aMi":{"F":[],"e":[],"h":[]},"afc":{"a0":["afb"],"eL":[]},"XG":{"K":[],"e":[],"h":[]},"a_8":{"F":[],"e":[],"h":[]},"akT":{"a0":["XG"],"eL":[]},"aKK":{"b1":[]},"a8f":{"K":[],"e":[],"h":[]},"aPx":{"a0":["a8f"],"eL":[]},"a8i":{"cM":["zk"],"b1":[]},"aEe":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cK"),r:x("E<~>"),k:x("p<ld>"),x:x("p<e7>"),G:x("p<WE>"),v:x("p<h3>"),S:x("p<+at,partner(a9,c)>"),I:x("p<+arrived,event,number,people(u,c,c?,u?)>"),s:x("p<c>"),p:x("p<e>"),j:x("q<@>"),f:x("a2<@,@>"),w:x("dx"),Y:x("WE"),N:x("c"),n:x("iy<zk>"),J:x("l6<nn>"),q:x("dh"),z:x("@"),t:x("q<WE>?"),g:x("q<@>?"),X:x("P?"),u:x("aBf?"),E:x("tA?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.agV=new A.lD("D\xe1 entrada em",null)
D.cbO=new A.R(!0,C.u,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.civ=new A.A("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.cbO,C.a4,null,null,null,null,null,null)
D.bP8=new A.I(C.jv,D.civ,null)
D.amr=new A.eg(C.E,null,null,D.bP8,null)
D.arJ=new A.kS(C.cg,!0,D.amr,null)
D.arK=new A.kS(C.at,!0,null,null)
D.atk=new B.auT(0,0,"noDuplicates")
D.atl=new B.auT(1,1,"normal")
D.wc=new A.kl(0.5,0.5,null,null,C.ba,null)
D.cpa=new A.A("Lanterna",null,C.c2,null,null,null,null,null,null,null)
D.aDf=new A.b8(1,C.ad,D.cpa,null)
D.aGY=new A.b0(C.ly,22,C.z,null,null,null)
D.aLZ=new A.e7("O meu QR",0,!1,!1)
D.Sn=new A.e7("Scannear",0,!1,!1)
D.biJ=x([D.aLZ,D.Sn],y.x)
D.cvQ=new B.aia("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bV2=new B.XG(420,!0,null,null)
D.bj2=x([D.cvQ,C.R,D.bV2],y.p)
D.bvP=x([C.v5],y.k)
D.czm=x([],y.k)
D.bD7=x([],y.G)
D.aM_=new A.e7("Cobrar",0,!1,!1)
D.bHn=x([D.Sn,D.aM_],y.x)
D.bNv=new A.M(16,2)
D.aFK=new A.b5(57911,"MaterialIcons",null,!1)
D.aG7=new A.b0(D.aFK,null,C.u,null,null,null)
D.bOD=new A.I(C.Pu,D.aG7,null)
D.clc=new A.A("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.c2,null,null,null,null,null,null,null)
D.bP_=new A.I(C.rw,D.clc,null)
D.cqa=new A.A("Sem marca\xe7\xf5es para hoje.",null,C.c2,null,null,null,null,null,null,null)
D.bPB=new A.I(C.bP,D.cqa,null)
D.ciD=new A.A("Entrada",null,C.fO,null,null,null,null,null,null,null)
D.bPL=new A.I(F.PZ,D.ciD,null)
D.cuR=new B.aKK(null)
D.asS=new A.ua(D.cuR,null,C.aX,null,null)
D.bUt=new A.em(0,0,0,0,null,null,D.asS,null)
D.bW4=new A.S("Bilhete",!1)
D.bWA=new A.S("Organizas",!1)
D.bXn=new A.S("Por entrar",!1)
D.bXQ=new A.S("Sem bilhete pago",!1)
D.cgE=new A.A("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c4d=new A.bM(D.cgE,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.y,null)
D.c9e=new A.R(!0,C.z,null,null,null,null,20,C.C,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ccL=new A.R(!0,C.a_,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.cr,null,null)
D.cfn=new A.A("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.c2,C.a4,null,null,null,null,null,null)
D.cnK=new A.A("Sem liga\xe7\xe3o",null,C.G,null,null,null,null,null,null,null)
D.cob=new A.A("\xc0 procura de um QR\u2026",null,C.hy,null,null,null,null,null,null,null)
D.cpS=new A.A("Um QR para todos os eventos",null,C.G,null,null,null,null,null,null,null)
D.ctN=new B.afb(null)
D.cu_=new B.a_8(null)
D.cvR=new B.aia("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cx1=new B.ajb(null)
D.cxg=new B.ajV(null)
D.cyB=new B.ano("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["w5vShBKh1Q0ZF9TbBEwU69uFPIk="]=a.current})($__dart_deferred_initializers__);