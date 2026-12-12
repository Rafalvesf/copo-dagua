((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,H,B={
dNk(d){var x,w,v=A.aU("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fA(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aNe(w,x)},
cJP(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cJP=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
x=7
return A.d(p.hY("partner_today",y.z),$async$cJP)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.an(o==null?C.ai:o)
while(o.q()){q=o.gD(o)
if(p.b(q)){n=J.i(q,"event")
n=A.p(n==null?"Evento":n)
m=A.x(J.i(q,"booking_number"))
l=A.aF(J.i(q,"people"))
l=l==null?null:C.k.F(l)
k=A.aF(J.i(q,"arrived"))
k=k==null?null:C.k.F(k)
if(k==null)k=0
J.bo(r,new A.aNF([k,n,m,l]))}}p=A.aF(J.i(s,"charged_cents"))
p=p==null?null:C.k.F(p)
if(p==null)p=0
o=A.aF(J.i(s,"charged_count"))
o=o==null?null:C.k.F(o)
if(o==null)o=0
v=new B.aw2(r,p,o)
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
return A.m($async$cJP,w)},
aw2:function aw2(d,e,f){this.a=d
this.b=e
this.c=f},
dva(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
g=A.p(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cV(A.p(x==null?"":x))
w=A.x(j.h(d,"location"))
v=J.o(j.h(d,"role"),"organizer")
u=J.o(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.x(J.i(i,"status")):k
if(s){s=A.aF(J.i(i,"quantity"))
s=s==null?k:C.k.F(s)
if(s==null)s=1}else s=1
q=A.aF(j.h(d,"table"))
q=q==null?k:C.k.F(q)
p=j.h(d,"checked_in_at")
p=A.cV(A.p(p==null?"":p))
p=p==null?k:p.dH()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.an(j==null?C.ai:j)
while(j.q()){n=j.gD(j)
if(t.b(n)&&A.cV(A.p(J.i(n,"at")))!=null){m=J.a6(n)
l=m.h(n,"partner")
l=A.p(l==null?"Parceiro":l)
o.push(new A.aN1(A.d9(A.p(m.h(n,"at"))).dH(),l))}}return new B.Uc(h,g,x,w,v,u,r,s,q,p,o)},
cJN(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cJN=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
x=7
return A.d(p.hY("my_entries",y.z),$async$cJN)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.an(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bo(r,B.dva(q))}v=r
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
return A.m($async$cJN,w)},
dMD(d){var x,w,v="public",u=$.P().b
u===$&&A.b()
x=u.gbs().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cKZ(w)
u=u.ch
u===$&&A.b()
return u.M_(0,"entries-"+w,C.ys).NU(new B.cKW(d),C.GR,x.$1("user_id"),v,"event_checkins").NU(new B.cKX(d),C.GR,x.$1("user_id"),v,"booking_arrivals").NU(new B.cKY(d),C.GS,x.$1("buyer_id"),v,"event_tickets").PK(0)},
Uc:function Uc(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cKZ:function cKZ(d){this.a=d},
cKW:function cKW(d){this.a=d},
cKX:function cKX(d){this.a=d},
cKY:function cKY(d){this.a=d},
drJ(){return new B.Js(null)},
de2(d){return C.f.aO(C.j.k(A.hZ(d)),2,"0")+":"+C.f.aO(C.j.k(A.hN(d)),2,"0")},
Js:function Js(d){this.a=d},
b5C:function b5C(){},
afn:function afn(d){this.a=d},
afo:function afo(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
cba:function cba(d){this.a=d},
cb9:function cb9(d){this.a=d},
cb6:function cb6(d,e){this.a=d
this.b=e},
cb8:function cb8(d){this.a=d},
cb7:function cb7(d,e){this.a=d
this.b=e},
ag0:function ag0(d){this.a=d},
ag1:function ag1(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cgJ:function cgJ(d,e){this.a=d
this.b=e},
cgK:function cgK(d){this.a=d},
adG:function adG(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bW8:function bW8(d){this.a=d},
aez:function aez(d,e){this.c=d
this.a=e},
ahO:function ahO(d,e){this.c=d
this.a=e},
ajs:function ajs(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ajb:function ajb(d,e,f){this.c=d
this.d=e
this.a=f},
aGU:function aGU(d,e){this.c=d
this.a=e},
abP:function abP(d){this.a=d},
abQ:function abQ(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bI5:function bI5(d){this.a=d},
bI4:function bI4(){},
bI3:function bI3(d,e){this.a=d
this.b=e},
aTo:function aTo(){},
aTK:function aTK(){},
aTP:function aTP(){},
Vb:function Vb(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agS:function agS(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.ec$=e
_.bE$=f
_.c=_.a=null},
cqJ:function cqJ(){},
cqI:function cqI(d,e){this.a=d
this.b=e},
cqK:function cqK(d){this.a=d},
XB:function XB(d){this.a=d},
aFj:function aFj(d){this.a=d},
aTT:function aTT(){},
akO:function akO(){},
aq1:function aq1(d,e,f){this.c=d
this.a=e
this.b=f},
dv0(d,e){},
a5b:function a5b(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aJR:function aJR(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
caJ:function caJ(d){this.a=d},
caI:function caI(d,e){this.a=d
this.b=e},
aTI:function aTI(){},
duY(d,e){var x=null,w=d===D.aqs?250:0
return new B.a5e(d,w,e,new A.ls(x,x,y.J),new B.xS(x,C.Bl,x,!1,!1,C.aT,C.jr,1),$.ab())},
a5e:function a5e(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.X$=0
_.a_$=i
_.aG$=_.bt$=0},
biJ:function biJ(d){this.a=d},
biK:function biK(d){this.a=d},
biL:function biL(d){this.a=d},
biM:function biM(d){this.a=d},
xS:function xS(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
ayX:function ayX(d){this.a=d},
bBU:function bBU(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bBV:function bBV(){}},D,I,E,K,L,F,G,M,N,O,P,Q,R
J=c[1]
A=c[0]
C=c[2]
H=c[285]
B=a.updateHolder(c[13],B)
D=c[282]
I=c[87]
E=c[86]
K=c[288]
L=c[194]
F=c[279]
G=c[125]
M=c[284]
N=c[126]
O=c[240]
P=c[286]
Q=c[283]
R=c[287]
B.aw2.prototype={}
B.Uc.prototype={}
B.Js.prototype={
b9(d,e){var x=y.E
return e.G(A.cB($.bc(),new B.b5C(),y.D,x),x)===C.dl?D.co_:D.cnK}}
B.afn.prototype={
P(){return new B.afo()}}
B.afo.prototype={
ae(){var x=this
x.ar()
$.aB.b3$.push(x)
x.kl()
x.r=B.dMD(new B.cba(x))},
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
nj(d){if(d===C.et)this.kl()},
D5(d){return this.b6X(d)},
kl(){return this.D5(!1)},
b6X(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$D5=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.E(y.N,y.Y)
o=u.e
o=J.an(o==null?D.byX:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cJN(),$async$D5)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.cb6(u,s))
if(!d||s==null){x=1
break}for(o=J.an(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga5(t).b:null}if(q!=null){p=u.c.O(y.q).f
o=A.h(q,null,null,null,null,null,null,null)
p.a4(new A.bI(o,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$D5,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gD4(),n=q.d,m=n?1:0
if(n)n=D.bfj
else{n=y.p
x=A.a([D.ckS,C.jf,D.adP,C.aC],n)
w=p==null
if(w&&!q.f)x.push(Q.a8E)
else if(w)x.push(new B.ahO(o,null))
else if(J.dE(p))x.push(D.bKw)
else{w=A.a([],n)
for(v=A.e3(p,0,y.Y),u=J.an(v.a),t=v.b,v=new A.bH(u,t,A.u(v).i("bH<1>"));v.q();){s=v.c
s=s>=0?new A.Y(t+s,u.gD(u)):A.ak(A.bW())
r=A.a([],n)
if(s.a>0)r.push(D.uO)
r.push(new B.aGU(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.adG(o,D.bx3,m,new B.cb8(q),n,null)}}
B.ag0.prototype={
P(){return new B.ag1()}}
B.ag1.prototype={
ae(){this.ar()
$.aB.b3$.push(this)
this.kl()},
m(){$.aB.ie(this)
this.a7()},
nj(d){if(d===C.et)this.kl()},
kl(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kl=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cJP(),$async$kl)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.cgJ(u,t))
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
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gD4(),k=y.p,j=A.a([D.cmF,C.T,new B.Vb(290,!1,l,n),C.jf,D.adN,C.aC],k),i=m==null
if(i&&!o.e)j.push(M.a8B)
else if(i)j.push(new B.ahO(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bKZ)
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
t=p}C.e.n(i,A.a([D.uO,new B.ajs(s,r,t,q>0,n,n)],k))}i.push(D.uO)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.ajs("Cobrado hoje",k,n,!1,I.cJa(m.b),n))
i.push(D.uO)
C.e.n(j,i)}return new B.adG(l,D.bxD,0,new B.cgK(o),j,n)}}
B.adG.prototype={
t(d){var x=this,w=null,v=A.aS(d,C.b4,y.w).w
return A.cN(w,C.by,A.bF(!0,A.B5(A.cX(A.a([new A.Q(C.i9,new A.dc(C.bl,w,w,A.l_(C.fi,!1,new B.bW8(d),"Voltar"),w),w),D.bL7,C.ad,E.d7_(x.f,x.e,x.d),C.bq,new A.Q(C.br,A.w(x.r,C.E,C.h,C.l),w)],y.p),w,new A.a1(0,v.r.b+6,0,40),w,w,!1,!1),w,x.c),w,C.Z,!1),!0,w)}}
B.aez.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.L,x,x)}}
B.ahO.prototype={
t(d){var x=null
return new A.Q(C.q2,A.w(A.a([D.c8k,new A.am(A.cR(C.tb,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.l),x)}}
B.ajs.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.h(x.c,w,w,w,w,C.a6,w,w)],v),t=x.d
if(t.length!==0)u.push(A.h(t,w,w,w,w,C.L,w,w))
v=A.a([A.a2(A.w(u,C.G,C.h,C.l),1),C.ag],v)
u=x.e
if(u!=null){t=x.f?$.ay:C.y
v.push(A.z(w,A.h(u,w,w,w,w,F.zc,w,w),C.r,t,w,w,w,w,w,C.dJ,w,w,w))}u=x.r
if(u!=null)v.push(A.h(u,w,w,w,w,C.a6,w,w))
return new A.Q(C.cm,A.L(v,C.u,C.h,C.l,0,w),w)}}
B.ajb.prototype={
t(d){var x=null,w=this.d?$.ay:C.y
return A.z(x,A.h(this.c,x,x,x,x,F.zc,x,x),C.r,w,x,x,x,x,x,C.dJ,x,x,x)}}
B.aGU.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.cr[A.ej(l)-1])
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
if(k!=null)s=new A.Y("Entrou \xe0s "+B.de2(k),!0)
else if(t!=null){k=new A.Y("Chegou \xe0s "+B.de2(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bSk
else if(x)k=D.bRp
else k=m.f?D.bQY:D.bRY
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.z(C.H,j?D.aDN:A.w(A.a([A.h(""+A.aw(l),n,n,n,n,D.c2w,n,n),C.aQ,A.h(C.be[A.ao(l)-1].toUpperCase(),n,n,n,n,H.t9,n,n)],y.p),C.u,C.h,C.J),C.r,C.an,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.h(m.b,n,n,n,n,C.a6,n,n)],x)
if(u.length!==0)w.push(new A.Q(P.CM,A.h(u,n,n,n,n,C.L,n,n),n))
return new A.Q(C.fA,A.L(A.a([k,C.e0,A.a2(A.w(w,C.G,C.h,C.l),1),C.ag,new B.ajb(o,q,n)],x),C.u,C.h,C.l,0,n),n)}}
B.abP.prototype={
P(){return new B.abQ(new A.aa(Date.now(),0,!1),C.lC)}}
B.abQ.prototype={
ae(){var x=this
x.ar()
$.aB.b3$.push(x)
x.kl()
x.as=A.rn(C.hE,new B.bI5(x))},
m(){var x,w=this
$.aB.ie(w)
x=w.Q
if(x!=null)x.aJ(0)
x=w.as
if(x!=null)x.aJ(0)
w.a7()},
nj(d){var x
if(d===C.et)this.kl()
else if(d===C.mO){x=this.Q
if(x!=null)x.aJ(0)}},
kl(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kl=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aJ(0)
x=3
return A.d(A.aVJ(),$async$kl)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bI3(u,t))
s=t==null?null:t.b
if(s==null)s=C.kB
u.Q=A.dh(s,u.gD4())
case 1:return A.l(v,w)}})
return A.m($async$kl,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gS().G($.bc(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.cd(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.k.eE(C.j.aL(x,1000)/1000)
u=C.k.ah(C.j.aL(x,1000)/C.j.aL(q.z.a,1000),0,1)
t=C.k.ah(A.aS(d,C.dC,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.L(A.a([new A.ci(x,52,s,!1,!0,p),C.aj,A.a2(A.w(A.a([A.h(w,1,C.Y,p,p,C.cd,p,p),D.ch5],r),C.G,C.h,C.l),1)],r),C.u,C.h,C.l,0,p)
m=!m
if(m)x=A.bqJ(C.t,A.kH("/q/"+n.a),C.GU,C.GV,C.Z,"C\xf3digo QR da conta",t)
else x=q.x?A.Bo(0,t,0,t):A.bY(A.w(A.a([C.aE_,C.aC,D.cff,new A.am(A.cR(C.tb,p,p,q.gD4(),p,p),p)],r),C.u,C.h,C.J),p,p)
x=A.a([s,C.bq,A.bY(A.aG(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.bT,A.z(C.bl,A.arK(C.H,A.z(p,p,C.r,C.ue,p,p,p,p,p,p,p,p,p),p,u),C.r,C.bf,p,p,p,4,p,p,p,p,p),C.M,A.L(A.a([A.a2(A.h("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c5P,p,p),1),D.cpg],r),C.u,C.h,C.l,0,p)],r))
return A.w(x,C.E,C.h,C.l)}}
B.aTo.prototype={}
B.aTK.prototype={}
B.aTP.prototype={}
B.Vb.prototype={
P(){return new B.agS(B.duY(D.aqr,D.bs6),null,null)}}
B.agS.prototype={
gKn(){var x,w=this,v=w.e
if(v===$){x=A.cF(null,R.MY,null,null,w)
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
if(!(w!=null&&w.a!=null))x.aCr(0,!0)}},
nj(d){if(this.f)return
if(d===C.et)this.d.jX(0)
else if(d===C.mO)this.d.cZ(0)},
m(){var x=this
$.aB.ie(x)
x.gKn().m()
x.d.m()
x.aPt()},
DF(d){return this.b8Q(d)},
b8Q(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$DF=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dNk(t)
if(p==null){s=u.c.O(y.q).f
s.XR()
s.a4(D.bZ7)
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
return A.d(s.jX(0),$async$DF)
case 5:case 1:return A.l(v,w)}})
return A.m($async$DF,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a5(16),s=x.d,r=y.p,q=A.bY(A.aG(new A.br(C.aw,w,C.aB,C.x,A.a([D.bPC,A.eZ(x.gKn(),new B.cqI(x,u),w)],r),w),u,u),w,w),p=A.a5(999)
r=A.a([A.hV(t,A.aG(new A.br(C.aw,w,C.dP,C.x,A.a([C.iN,new B.a5b(s,x.gb8P(),new B.cqJ(),w),q,A.cf(16,A.bY(A.z(w,D.cfA,C.r,w,w,new A.R(C.t,w,A.aV(C.bf,1),p,w,w,C.z),w,w,w,C.dJ,w,w,w),w,w),w,w,0,0,w,w)],r),w),v,w),C.bi)],r)
if(x.a.d)r.push(new A.ke(s,new B.cqK(x),w,w,y.n))
return A.w(r,C.E,C.h,C.l)}}
B.XB.prototype={
t(d){return D.ap5}}
B.aFj.prototype={
aZ(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aD(),m=A.be()
m.r=C.t.gv(0)
m.b=C.bR
m.c=4
m.d=C.jk
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cO(n,C.aS,o,o,A.a([],v))
u.au(new A.fa(2,44))
u.au(new A.cW(2,16))
u.Ai(D.bJa,D.yj)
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
B.aTT.prototype={}
B.akO.prototype={
m(){var x=this,w=x.bE$
if(w!=null)w.a1(0,x.gfV())
x.bE$=null
x.a7()},
bT(){this.cu()
this.cQ()
this.fW()}}
B.aq1.prototype={
I(){return"DetectionSpeed."+this.b}}
B.a5b.prototype={
P(){return new B.aJR()}}
B.aJR.prototype={
b7K(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.ke(x,new B.caJ(this),null,null,y.n)},
Y_(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$Y_=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hd(t,A.u(t).i("hd<1>")).Yc(s.d,!1,B.dMY())
x=2
return A.d(u.jX(0),$async$Y_)
case 2:return A.l(null,w)}})
return A.m($async$Y_,w)},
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
w.d!==$&&A.bx()
w.d=x
w.Y_()},
m(){this.a7()
this.MF()},
nj(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.xP}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jX(0)
break
case 2:w.cZ(0)
break}}}
B.aTI.prototype={}
B.a5e.prototype={
biv(){var x=this
x.CW=$.I1().gavx().Yc(new B.biJ(x),!1,new B.biK(x))
x.cx=$.I1().gaD0().li(new B.biL(x))
x.cy=$.I1().gaE4().li(new B.biM(x))},
b81(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aJ(0)
w=x.cx
if(w!=null)w.aJ(0)
w=x.cy
if(w!=null)w.aJ(0)
x.cy=x.cx=x.CW=null
w=x.a
x.sv(0,w.br2(!1,w.r===C.jr?C.jr:C.abe))
return!0},
jX(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jX=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.xR(C.xO,A.xQ(null,null,C.xO.geT(0))))
if(s.a.e){x=1
break}r=C.Bl
q=new B.bBU(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.biv()
x=7
return A.d($.I1().ls(0,q),$async$jX)
case 7:p=f
if(!s.db)s.sv(0,s.a.bro(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tA){o=m
if(!s.db)s.sv(0,s.a.brq(C.Bl,o,!0,!1,C.aT,C.jr,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jX,w)},
cZ(d){var x=0,w=A.n(y.H),v=this
var $async$cZ=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b81()?2:3
break
case 2:x=4
return A.d($.I1().cZ(0),$async$cZ)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cZ,w)},
tL(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tL=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ak(A.xR(C.a1h,A.xQ(null,null,C.a1h.geT(0))))
if(u.db)A.ak(A.xR(C.xO,A.xQ(null,null,C.xO.geT(0))))
if(!t.e){x=1
break}if(t.r===C.jr){x=1
break}x=3
return A.d($.I1().tL(),$async$tL)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tL,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.ha()
x=3
return A.d($.I1().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.xS.prototype={
Me(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.xS(w,v,f,u,t,s,r,k==null?x.w:k)},
br2(d,e){var x=null
return this.Me(x,x,x,x,d,x,e,x)},
bro(d,e,f,g,h,i){return this.Me(d,e,null,f,g,h,i,null)},
brq(d,e,f,g,h,i,j){return this.Me(null,d,e,f,g,h,i,j)},
bqN(d){var x=null
return this.Me(x,x,x,x,x,x,x,d)},
bqI(d){var x=null
return this.Me(x,x,x,x,x,x,d,x)}}
B.ayX.prototype={
t(d){var x=null,w=A.a([D.bKk],y.p)
w.push(A.h(C.k5.geT(0),x,x,x,x,C.a9X,x,x))
return A.jZ(A.bY(A.w(w,C.u,C.h,C.J),x,x),C.ao,!0)}}
B.bBU.prototype={
ZR(){var x,w,v=this,u=A.E(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("al<1,v>")
x=A.V(new A.al(x,new B.bBV(),w),w.i("b_.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["D<~>()","D<~>({announce:C})","D<~>(mE)","XB(N,tA,e?)","ch(N,xS,e?)","e(N,xS,e?)","~(M,c6)"])
B.cKZ.prototype={
$1(d){return new N.FA(O.ye,d,this.a)},
$S:1372}
B.cKW.prototype={
$1(d){return this.a.$0()},
$S:135}
B.cKX.prototype={
$1(d){return this.a.$0()},
$S:135}
B.cKY.prototype={
$1(d){return this.a.$0()},
$S:135}
B.b5C.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:141}
B.cba.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aJ(0)
x.w=A.dh(C.ei,new B.cb9(x))},
$S:0}
B.cb9.prototype={
$0(){return this.a.D5(!0)},
$S:0}
B.cb6.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.cb8.prototype={
$1(d){var x=this.a
return x.p(new B.cb7(x,d))},
$S:13}
B.cb7.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.cgJ.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.cgK.prototype={
$1(d){if(d===1)this.a.Qw()},
$S:13}
B.bW8.prototype={
$0(){return A.i2(this.a,!1)},
$S:0}
B.bI5.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bI4())},
$S:60}
B.bI4.prototype={
$0(){},
$S:0}
B.bI3.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).e8(v)
u.z=v>3e7?x:C.lC}},
$S:0}
B.cqJ.prototype={
$3(d,e,f){return D.cl0},
$S:z+3}
B.cqI.prototype={
$2(d,e){var x=null,w=this.a.gKn().x
w===$&&A.b()
return A.cf(x,A.z(x,x,C.r,C.ue,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:291}
B.cqK.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jr)return C.aa
x=t===C.abf
t=x?C.dp:C.ew
w=A.a5(999)
v=x?"Ligada":"Desligada"
return new A.Q(D.arU,A.bk(u,!0,u,A.f8(!1,u,!0,A.z(u,A.L(A.a([D.aA4,A.z(u,A.h(v,u,u,u,u,A.aH(u,u,x?C.dq:C.cE,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.r,u,u,new A.R(t,u,u,w,u,u,C.z),u,u,u,C.dJ,u,u,u)],y.p),C.u,C.h,C.l,0,u),C.r,u,L.kr,D.ag0,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbCJ(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a5,u),u)},
$S:z+4}
B.caJ.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.ap6}x=e.c
if(x!=null){w=new B.ayX(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jL(new B.caI(this.a,e))},
$S:z+5}
B.caI.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b7K(u,e)
v.a.toString
x=u.f
v=A.aj(1/0,e.a,e.b)
u=A.aj(1/0,e.c,e.d)
w=A.rT(A.Gl(A.DY(C.H,A.aG($.I1().avC(),x.b,x.a),C.r,C.bs),new A.af(v,u)),C.x,null)
return w},
$S:115}
B.biJ.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1373}
B.biK.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xd(d)},
$S:72}
B.biL.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqI(d))},
$S:1374}
B.biM.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqN(d))},
$S:113}
B.bBV.prototype={
$1(d){return d.c},
$S:1375};(function aliases(){var x=B.akO.prototype
x.aPt=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.afo.prototype,"gD4",0,0,null,["$1$announce","$0"],["D5","kl"],1,0,0)
w(B.ag1.prototype,"gD4","kl",0)
w(B.abQ.prototype,"gD4","kl",0)
v(B.agS.prototype,"gb8P","DF",2)
u(B,"dMY","dv0",6)
var t
w(t=B.a5e.prototype,"gbCJ","tL",0)
w(t,"geF","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.M,[B.aw2,B.Uc,B.xS,B.bBU])
v(A.bv,[B.cKZ,B.cKW,B.cKX,B.cKY,B.b5C,B.cb8,B.cgK,B.bI5,B.cqJ,B.cqK,B.caJ,B.biJ,B.biK,B.biL,B.biM,B.bBV])
u(B.Js,A.eP)
v(A.H,[B.afn,B.ag0,B.Vb,B.a5b])
v(A.Z,[B.aTK,B.aTP,B.aTT,B.aTI])
u(B.afo,B.aTK)
v(A.bQ,[B.cba,B.cb9,B.cb6,B.cb7,B.cgJ,B.bW8,B.bI4,B.bI3])
u(B.ag1,B.aTP)
v(A.G,[B.adG,B.aez,B.ahO,B.ajs,B.ajb,B.aGU,B.XB,B.ayX])
u(B.abP,A.dN)
u(B.aTo,A.dF)
u(B.abQ,B.aTo)
u(B.akO,B.aTT)
u(B.agS,B.akO)
v(A.cL,[B.cqI,B.caI])
u(B.aFj,A.t_)
u(B.aq1,A.fm)
u(B.aJR,B.aTI)
u(B.a5e,A.d_)
x(B.aTo,A.ep)
x(B.aTK,A.ep)
x(B.aTP,A.ep)
x(B.aTT,A.ep)
w(B.akO,A.i0)
x(B.aTI,A.ep)})()
A.bC(b.typeUniverse,JSON.parse('{"afn":{"H":[],"e":[],"f":[]},"ag0":{"H":[],"e":[],"f":[]},"abP":{"H":[],"e":[],"f":[]},"Js":{"H":[],"e":[],"f":[]},"afo":{"Z":["afn"],"ep":[]},"ag1":{"Z":["ag0"],"ep":[]},"adG":{"G":[],"e":[],"f":[]},"aez":{"G":[],"e":[],"f":[]},"ahO":{"G":[],"e":[],"f":[]},"ajs":{"G":[],"e":[],"f":[]},"ajb":{"G":[],"e":[],"f":[]},"aGU":{"G":[],"e":[],"f":[]},"abQ":{"Z":["abP"],"ep":[]},"Vb":{"H":[],"e":[],"f":[]},"XB":{"G":[],"e":[],"f":[]},"agS":{"Z":["Vb"],"ep":[]},"aFj":{"aX":[]},"a5b":{"H":[],"e":[],"f":[]},"aJR":{"Z":["a5b"],"ep":[]},"a5e":{"d_":["xS"],"aX":[]},"ayX":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cH"),r:x("D<~>"),k:x("r<kM>"),x:x("r<ts>"),G:x("r<Uc>"),v:x("r<fZ>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(v,c,c?,v?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dS"),Y:x("Uc"),N:x("c"),n:x("ke<xS>"),J:x("ls<mE>"),q:x("dr"),z:x("@"),t:x("t<Uc>?"),g:x("t<@>?"),X:x("M?"),u:x("aw2?"),E:x("ua?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.adN=new G.zu("Hoje",22,null)
D.adP=new G.zu("D\xe1 entrada em",22,null)
D.aff=new A.dA(C.mU,C.ae,C.mU,C.ae)
D.ag0=new A.R(null,null,D.aff,null,null,null,C.z)
D.c4W=new A.O(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cb1=new A.F("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c4W,C.a3,null,null,null,null,null,null)
D.bKC=new A.Q(C.ic,D.cb1,null)
D.ajl=new A.eU(C.H,null,null,D.bKC,null)
D.ap5=new A.nz(C.cE,!0,D.ajl,null)
D.ap6=new A.nz(C.ao,!0,null,null)
D.aqr=new B.aq1(0,0,"noDuplicates")
D.aqs=new B.aq1(1,1,"normal")
D.uO=new A.ku(0.5,0.5,null,null,C.bf,null)
D.arU=new A.a1(0,14,0,0)
D.cgt=new A.F("Lanterna",null,C.c1,null,null,null,null,null,null,null)
D.aA4=new A.bJ(1,C.at,D.cgt,null)
D.aDN=new A.b3(C.kH,22,C.y,null,null,null)
D.cmE=new B.aez("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bQe=new B.Vb(420,!0,null,null)
D.bfj=x([D.cmE,C.T,D.bQe],y.p)
D.bs6=x([C.tJ],y.k)
D.aIp=new E.ts("O meu QR",0)
D.Q0=new E.ts("Scannear",0)
D.bx3=x([D.aIp,D.Q0],y.x)
D.aIo=new E.ts("Cobrar",0)
D.bxD=x([D.Q0,D.aIo],y.x)
D.cpX=x([],y.k)
D.byX=x([],y.G)
D.bJa=new A.K(16,2)
D.aCC=new A.b2(57911,"MaterialIcons",null,!1)
D.aD0=new A.b3(D.aCC,null,C.t,null,null,null)
D.bKk=new A.Q(C.N6,D.aD0,null)
D.cd9=new A.F("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.c1,null,null,null,null,null,null,null)
D.bKw=new A.Q(C.q2,D.cd9,null)
D.chk=new A.F("Sem marca\xe7\xf5es para hoje.",null,C.c1,null,null,null,null,null,null,null)
D.bKZ=new A.Q(C.fA,D.chk,null)
D.cba=new A.F("Entrada",null,C.hu,null,null,null,null,null,null,null)
D.bL7=new A.Q(K.NA,D.cba,null)
D.clE=new B.aFj(null)
D.aq1=new A.rZ(D.clE,null,C.aT,null,null)
D.bPC=new A.eS(0,0,0,0,null,null,D.aq1,null)
D.yj=new A.b8(14,14)
D.bQY=new A.Y("Bilhete",!1)
D.bRp=new A.Y("Organizas",!1)
D.bRY=new A.Y("Por entrar",!1)
D.bSk=new A.Y("Sem bilhete pago",!1)
D.c9i=new A.F("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.bZ7=new A.bI(D.c9i,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.x,null)
D.c2w=new A.O(!0,C.y,null,null,null,null,20,C.F,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c5P=new A.O(!0,C.X,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.ik,null,null)
D.c8k=new A.F("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.c1,C.a3,null,null,null,null,null,null)
D.cff=new A.F("Sem liga\xe7\xe3o",null,C.L,null,null,null,null,null,null,null)
D.cfA=new A.F("\xc0 procura de um QR\u2026",null,C.jp,null,null,null,null,null,null,null)
D.ch5=new A.F("Um QR para todos os eventos",null,C.L,null,null,null,null,null,null,null)
D.ckS=new B.abP(null)
D.cl0=new B.XB(null)
D.cmF=new B.aez("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cnK=new B.afn(null)
D.co_=new B.ag0(null)
D.cpg=new B.ajb("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["MNV7KwoNKZA49FDPhK/AASgcwSg="]=a.current})($__dart_deferred_initializers__);