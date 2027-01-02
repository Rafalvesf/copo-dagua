((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dQN(d){var x,w=d.as
A:{if("awaiting_deposit"===w){x=D.bV8
break A}if("confirmed"===w){x=new A.c_("Em vigor",C.jP,$.aI)
break A}if("completed"===w){x=d.Q+0.009>=d.y?new A.c_("Conclu\xeddo",C.jP,$.aI):D.bVm
break A}if("cancelled_by_couple"===w||"cancelled_by_partner"===w){x=D.bUQ
break A}if("expired"===w){x=D.bV7
break A}x=D.bUM
break A}return x},
dOI(d){var x,w,v,u=J.c1(d),t=u.bS(d,new B.cKW())
t=A.W(t,t.$ti.i("z.E"))
x=u.bS(d,new B.cKX())
x=A.W(x,x.$ti.i("z.E"))
w=u.bS(d,new B.cKY())
w=A.W(w,w.$ti.i("z.E"))
v=u.bS(d,new B.cKZ())
v=A.W(v,v.$ti.i("z.E"))
u=u.bS(d,new B.cL_())
u=A.W(u,u.$ti.i("z.E"))
return A.a([new A.T("Aguardam o sinal",t),new A.T("Em vigor",x),new A.T("Conclu\xeddos",w),new A.T("Cancelados",v),new A.T("Outros",u)],y.D)},
dDh(){return new B.M2(null)},
cKW:function cKW(){},
cKX:function cKX(){},
cKY:function cKY(){},
cKZ:function cKZ(){},
cL_:function cL_(){},
M2:function M2(d){this.a=d},
boy:function boy(){},
box:function box(d){this.a=d},
bot:function bot(d){this.a=d},
bow:function bow(d){this.a=d},
bov:function bov(d){this.a=d},
bou:function bou(d){this.a=d},
bor:function bor(){},
bos:function bos(){},
aGC:function aGC(d,e){this.c=d
this.a=e},
bSU:function bSU(d,e){this.a=d
this.b=e},
aIn:function aIn(d){this.a=d},
bXd:function bXd(d){this.a=d}},D,F,G
J=c[1]
A=c[0]
C=c[2]
E=c[94]
B=a.updateHolder(c[25],B)
D=c[351]
F=c[103]
G=c[220]
B.M2.prototype={
ba(d,e){var x=null,w=e.F($.ao5(),y.d)
return A.cq(x,C.bs,A.bK(!0,new A.oO(A.a([A.aC(x,A.aO(d,C.aU,y.A).w.r.b,x),D.bN6],y.u),A.i8(w,new B.bow(e),new B.box(e),new B.boy(),!1,!0,!1),x),x,C.a3,!1),!0,x)}}
B.aGC.prototype={
t(d){var x=null,w=this.c,v=B.dQN(w),u=w.y,t=u<=0?0:C.l.ad(w.Q/u,0,1),s=w.c,r=A.V(A.f(s,x,x,x,x,C.a0,x,x),1),q=A.a2(999),p=y.u
q=A.F(A.a([new A.ch(s,44,w.d,!1,!0,x),C.a6,r,A.x(x,A.f(v.a,x,x,x,x,A.aK(x,x,v.c,x,x,x,x,x,x,x,x,12,x,x,C.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.p,x,x,new A.R(v.b,x,x,q,x,x,C.z),x,x,x,C.ix,x,x,x)],p),C.t,C.h,C.j,0,x)
r=A.a([w.r],y.x)
s=w.e
if(s!=null)r.push(A.QY(s))
return A.ay(A.x(x,A.w(A.a([q,C.aB,A.f(C.e.Y(r,", "),x,x,x,x,C.J,x,x),C.V,new A.jH(t,5,x,C.ca,x),C.ax,A.f("Recebido "+A.aD(w.Q,!0)+" de "+A.aD(u,!0),x,x,x,x,C.by,x,x)],p),C.G,C.h,C.j),C.p,C.av,x,x,x,x,x,x,x,x,x),new B.bSU(d,w),x)}}
B.aIn.prototype={
t(d){return A.c2(new A.N(C.bL,A.w(A.a([D.c2e,C.d0,D.ciz,C.M,D.cbz,C.bd,E.di4("Ver pedidos",new B.bXd(d))],y.u),C.t,C.h,C.I),null),null,null)}}
var z=a.updateTypes(["B(hN)","U(U,hN)","e(t<hN>)"])
B.cKW.prototype={
$1(d){return d.as==="awaiting_deposit"},
$S:z+0}
B.cKX.prototype={
$1(d){var x=d.as
if(x!=="confirmed")x=x==="completed"&&d.Q+0.009<d.y
else x=!0
return x},
$S:z+0}
B.cKY.prototype={
$1(d){return d.as==="completed"&&d.Q+0.009>=d.y},
$S:z+0}
B.cKZ.prototype={
$1(d){var x=d.as
return C.f.b0(x,"cancelled")||x==="expired"},
$S:z+0}
B.cL_.prototype={
$1(d){var x=d.as
return!C.e.v(D.bz9,x)&&!C.f.b0(x,"cancelled")},
$S:z+0}
B.boy.prototype={
$0(){return C.h3},
$S:71}
B.box.prototype={
$2(d,e){return new A.jl("N\xe3o foi poss\xedvel carregar.",new B.bot(this.a),null)},
$S:67}
B.bot.prototype={
$0(){return this.a.ah($.ao5())},
$S:0}
B.bow.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(J.dF(d))x=D.cq3
else{x=y.u
w=A.a([new A.f0(new B.bou(d),j)],x)
for(v=B.dOI(d),u=y.r,t=0;t<5;++t){s=v[t]
r=s.b
q=J.a7(r)
if(q.gbE(r)){q=q.gA(r)
p=A.a([],x)
for(o=A.d_(r,0,u),n=J.ag(o.a),m=o.b,o=new A.b8(n,m,A.v(o).i("b8<1>"));o.q();){l=o.c
l=l>=0?new A.T(m+l,n.gD(n)):A.ai(A.bF())
k=A.a([],x)
if(l.a>0)k.push(D.arE)
k.push(new B.aGC(l.b,j))
C.e.n(p,k)}w.push(new A.ct(s.a+" ("+q+")",j,p,16,j))}}w.push(D.aCh)
x=A.By(A.d7(w,j,D.au_,j,!1,!1),j,new B.bov(this.a))}return x},
$S:z+2}
B.bov.prototype={
$0(){var x=0,w=A.n(y.v),v,u=this
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v=u.a.ah($.ao5())
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
B.bou.prototype={
$1(d){var x=null,w=this.a,v=J.c1(w),u=v.cf(w,0,new B.bor()),t=v.cf(w,0,new B.bos()),s=A.a2(22),r=A.aX(C.bg,1),q=A.f(A.aD(u,!1),x,x,x,x,C.pz,x,x),p=v.gA(w)
w=v.gA(w)===1?"contrato":"contratos"
w=A.f(""+p+" "+w,x,x,x,x,C.J,x,x)
v=u<=0?0:t/u
p=y.u
return A.x(x,A.w(A.a([D.cgJ,q,w,C.ac,new A.jH(v,10,x,x,x),C.ac,A.ey(C.bq,A.a([new A.eE("Recebido "+A.aD(t,!1),C.e_,x),new A.eE("Falta "+A.aD(C.l.ad(u-t,0,1/0),!1),C.ec,x)],p),C.p,C.bz,6,6)],p),C.G,C.h,C.j),C.p,x,x,new A.R(C.u,x,r,s,x,x,C.z),x,x,x,C.cX,x,x,x)},
$S:1567}
B.bor.prototype={
$2(d,e){return d+e.y},
$S:z+1}
B.bos.prototype={
$2(d,e){return d+e.Q},
$S:z+1}
B.bSU.prototype={
$0(){return F.dpw(this.a,this.b)},
$S:0}
B.bXd.prototype={
$0(){return A.af(this.a).bQ(0,"/partner-requests",null)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bz,[B.cKW,B.cKX,B.cKY,B.cKZ,B.cL_,B.bow,B.bou])
w(B.M2,A.eT)
x(A.bQ,[B.boy,B.bot,B.bov,B.bSU,B.bXd])
x(A.cx,[B.box,B.bor,B.bos])
x(A.G,[B.aGC,B.aIn])})()
A.bD(b.typeUniverse,JSON.parse('{"M2":{"I":[],"e":[],"h":[]},"aGC":{"G":[],"e":[],"h":[]},"aIn":{"G":[],"e":[],"h":[]}}'))
var y={d:A.D("av<t<hN>>"),D:A.D("r<+(c,t<hN>)>"),x:A.D("r<c>"),u:A.D("r<e>"),A:A.D("dL"),r:A.D("hN"),v:A.D("~")};(function constants(){var x=a.makeConstList
D.arE=new A.k0(20,null,null,null,C.bg,null)
D.au_=new A.Z(20,12,20,40)
D.aCh=new A.j6("Toca num contrato para ver o valor, o sinal, as condi\xe7\xf5es e falar com o cliente.",16,null)
D.bz9=x(["awaiting_deposit","confirmed","completed","expired"],y.x)
D.bN6=new A.mu("Contratos",null,null,20,!0,null)
D.bUM=new A.c_("Em an\xe1lise",C.ah,C.Z)
D.bUQ=new A.c_("Cancelado",C.ah,C.Z)
D.bV7=new A.c_("Expirado",C.ah,C.Z)
D.MN=new A.a3(1,0.984313725490196,0.9372549019607843,0.8274509803921568,C.F)
D.bV8=new A.c_("Aguarda sinal",D.MN,C.qo)
D.bVm=new A.c_("Falta o restante",D.MN,C.qo)
D.c2e=new A.X6(C.os,-0.016,96,null)
D.cbz=new A.C("Quando um cliente aceitar uma proposta tua, o contrato aparece aqui com o valor, as condi\xe7\xf5es e os pagamentos.",null,G.IZ,C.a4,null,null,null,null,null,null)
D.cgJ=new A.C("CONTRATADO",null,C.aI,null,null,null,null,null,null,null)
D.ciz=new A.C("Ainda sem contratos",null,C.b0,C.a4,null,null,null,null,null,null)
D.cq3=new B.aIn(null)})()};
(a=>{a["vbxMo5Gy0dUjKf1Sg0khZTY8t84="]=a.current})($__dart_deferred_initializers__);