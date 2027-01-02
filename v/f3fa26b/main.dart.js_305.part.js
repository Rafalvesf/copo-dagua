((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dRi(d){var x,w=d.as
A:{if("awaiting_deposit"===w){x=D.bVn
break A}if("confirmed"===w){x=new A.bT("Em vigor",C.jP,$.aI)
break A}if("completed"===w){x=d.Q+0.009>=d.y?new A.bT("Conclu\xeddo",C.jP,$.aI):D.bVB
break A}if("cancelled_by_couple"===w||"cancelled_by_partner"===w){x=D.bV4
break A}if("expired"===w){x=D.bVm
break A}x=D.bV0
break A}return x},
dPd(d){var x,w,v,u=J.c0(d),t=u.bS(d,new B.cLo())
t=A.W(t,t.$ti.i("z.E"))
x=u.bS(d,new B.cLp())
x=A.W(x,x.$ti.i("z.E"))
w=u.bS(d,new B.cLq())
w=A.W(w,w.$ti.i("z.E"))
v=u.bS(d,new B.cLr())
v=A.W(v,v.$ti.i("z.E"))
u=u.bS(d,new B.cLs())
u=A.W(u,u.$ti.i("z.E"))
return A.a([new A.T("Aguardam o sinal",t),new A.T("Em vigor",x),new A.T("Conclu\xeddos",w),new A.T("Cancelados",v),new A.T("Outros",u)],y.D)},
dDN(){return new B.M5(null)},
cLo:function cLo(){},
cLp:function cLp(){},
cLq:function cLq(){},
cLr:function cLr(){},
cLs:function cLs(){},
M5:function M5(d){this.a=d},
boE:function boE(){},
boD:function boD(d){this.a=d},
boz:function boz(d){this.a=d},
boC:function boC(d){this.a=d},
boB:function boB(d){this.a=d},
boA:function boA(d){this.a=d},
box:function box(){},
boy:function boy(){},
aGG:function aGG(d,e){this.c=d
this.a=e},
bT0:function bT0(d,e){this.a=d
this.b=e},
aIr:function aIr(d){this.a=d},
bXk:function bXk(d){this.a=d}},D,F,G
J=c[1]
A=c[0]
C=c[2]
E=c[94]
B=a.updateHolder(c[25],B)
D=c[353]
F=c[103]
G=c[221]
B.M5.prototype={
ba(d,e){var x=null,w=e.F($.aoc(),y.d)
return A.cq(x,C.bs,A.bJ(!0,new A.oN(A.a([A.az(x,A.aO(d,C.aU,y.A).w.r.b,x),D.bNl],y.u),A.i8(w,new B.boC(e),new B.boD(e),new B.boE(),!1,!0,!1),x),x,C.a3,!1),!0,x)}}
B.aGG.prototype={
t(d){var x=null,w=this.c,v=B.dRi(w),u=w.y,t=u<=0?0:C.l.ad(w.Q/u,0,1),s=w.c,r=A.U(A.f(s,x,x,x,x,C.a0,x,x),1),q=A.a1(999),p=y.u
q=A.F(A.a([new A.ch(s,44,w.d,!1,!0,x),C.a6,r,A.x(x,A.f(v.a,x,x,x,x,A.aK(x,x,v.c,x,x,x,x,x,x,x,x,12,x,x,C.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.o,x,x,new A.R(v.b,x,x,q,x,x,C.z),x,x,x,C.ix,x,x,x)],p),C.t,C.h,C.j,0,x)
r=A.a([w.r],y.x)
s=w.e
if(s!=null)r.push(A.R_(s))
return A.ay(A.x(x,A.w(A.a([q,C.aB,A.f(C.e.Y(r,", "),x,x,x,x,C.J,x,x),C.V,new A.jH(t,5,x,C.c6,x),C.ax,A.f("Recebido "+A.aD(w.Q,!0)+" de "+A.aD(u,!0),x,x,x,x,C.bz,x,x)],p),C.H,C.h,C.j),C.o,C.av,x,x,x,x,x,x,x,x,x),new B.bT0(d,w),x)}}
B.aIr.prototype={
t(d){return A.c1(new A.M(C.bM,A.w(A.a([D.c2u,C.cS,D.ciQ,C.M,D.cbP,C.bd,E.diz("Ver pedidos",new B.bXk(d))],y.u),C.t,C.h,C.I),null),null,null)}}
var z=a.updateTypes(["B(hO)","V(V,hO)","e(t<hO>)"])
B.cLo.prototype={
$1(d){return d.as==="awaiting_deposit"},
$S:z+0}
B.cLp.prototype={
$1(d){var x=d.as
if(x!=="confirmed")x=x==="completed"&&d.Q+0.009<d.y
else x=!0
return x},
$S:z+0}
B.cLq.prototype={
$1(d){return d.as==="completed"&&d.Q+0.009>=d.y},
$S:z+0}
B.cLr.prototype={
$1(d){var x=d.as
return C.f.b0(x,"cancelled")||x==="expired"},
$S:z+0}
B.cLs.prototype={
$1(d){var x=d.as
return!C.e.v(D.bzn,x)&&!C.f.b0(x,"cancelled")},
$S:z+0}
B.boE.prototype={
$0(){return C.h3},
$S:70}
B.boD.prototype={
$2(d,e){return new A.jl("N\xe3o foi poss\xedvel carregar.",new B.boz(this.a),null)},
$S:68}
B.boz.prototype={
$0(){return this.a.ah($.aoc())},
$S:0}
B.boC.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(J.dH(d))x=D.cqj
else{x=y.u
w=A.a([new A.f0(new B.boA(d),j)],x)
for(v=B.dPd(d),u=y.r,t=0;t<5;++t){s=v[t]
r=s.b
q=J.a7(r)
if(q.gbE(r)){q=q.gA(r)
p=A.a([],x)
for(o=A.d_(r,0,u),n=J.ag(o.a),m=o.b,o=new A.b8(n,m,A.v(o).i("b8<1>"));o.q();){l=o.c
l=l>=0?new A.T(m+l,n.gD(n)):A.ah(A.bE())
k=A.a([],x)
if(l.a>0)k.push(D.arW)
k.push(new B.aGG(l.b,j))
C.e.n(p,k)}w.push(new A.ct(s.a+" ("+q+")",j,p,16,j))}}w.push(D.aCz)
x=A.By(A.d7(w,j,D.auh,j,!1,!1),j,new B.boB(this.a))}return x},
$S:z+2}
B.boB.prototype={
$0(){var x=0,w=A.n(y.v),v,u=this
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v=u.a.ah($.aoc())
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
B.boA.prototype={
$1(d){var x=null,w=this.a,v=J.c0(w),u=v.cf(w,0,new B.box()),t=v.cf(w,0,new B.boy()),s=A.a1(22),r=A.aX(C.bg,1),q=A.f(A.aD(u,!1),x,x,x,x,C.pA,x,x),p=v.gA(w)
w=v.gA(w)===1?"contrato":"contratos"
w=A.f(""+p+" "+w,x,x,x,x,C.J,x,x)
v=u<=0?0:t/u
p=y.u
return A.x(x,A.w(A.a([D.ch_,q,w,C.ac,new A.jH(v,10,x,x,x),C.ac,A.ey(C.bq,A.a([new A.eE("Recebido "+A.aD(t,!1),C.e1,x),new A.eE("Falta "+A.aD(C.l.ad(u-t,0,1/0),!1),C.ed,x)],p),C.o,C.bA,6,6)],p),C.H,C.h,C.j),C.o,x,x,new A.R(C.u,x,r,s,x,x,C.z),x,x,x,C.cZ,x,x,x)},
$S:1566}
B.box.prototype={
$2(d,e){return d+e.y},
$S:z+1}
B.boy.prototype={
$2(d,e){return d+e.Q},
$S:z+1}
B.bT0.prototype={
$0(){return F.dq0(this.a,this.b)},
$S:0}
B.bXk.prototype={
$0(){return A.af(this.a).bQ(0,"/partner-requests",null)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bz,[B.cLo,B.cLp,B.cLq,B.cLr,B.cLs,B.boC,B.boA])
w(B.M5,A.eQ)
x(A.bQ,[B.boE,B.boz,B.boB,B.bT0,B.bXk])
x(A.cx,[B.boD,B.box,B.boy])
x(A.G,[B.aGG,B.aIr])})()
A.bC(b.typeUniverse,JSON.parse('{"M5":{"I":[],"e":[],"h":[]},"aGG":{"G":[],"e":[],"h":[]},"aIr":{"G":[],"e":[],"h":[]}}'))
var y={d:A.D("av<t<hO>>"),D:A.D("r<+(c,t<hO>)>"),x:A.D("r<c>"),u:A.D("r<e>"),A:A.D("dM"),r:A.D("hO"),v:A.D("~")};(function constants(){var x=a.makeConstList
D.arW=new A.k0(20,null,null,null,C.bg,null)
D.auh=new A.Z(20,12,20,40)
D.aCz=new A.j7("Toca num contrato para ver o valor, o sinal, as condi\xe7\xf5es e falar com o cliente.",16,null)
D.bzn=x(["awaiting_deposit","confirmed","completed","expired"],y.x)
D.bNl=new A.mu("Contratos",null,null,20,!0,null)
D.bV0=new A.bT("Em an\xe1lise",C.ag,C.Z)
D.bV4=new A.bT("Cancelado",C.ag,C.Z)
D.bVm=new A.bT("Expirado",C.ag,C.Z)
D.MS=new A.a3(1,0.984313725490196,0.9372549019607843,0.8274509803921568,C.G)
D.bVn=new A.bT("Aguarda sinal",D.MS,C.qo)
D.bVB=new A.bT("Falta o restante",D.MS,C.qo)
D.c2u=new A.X7(C.ov,-0.016,96,null)
D.cbP=new A.C("Quando um cliente aceitar uma proposta tua, o contrato aparece aqui com o valor, as condi\xe7\xf5es e os pagamentos.",null,G.J3,C.a4,null,null,null,null,null,null)
D.ch_=new A.C("CONTRATADO",null,C.aG,null,null,null,null,null,null,null)
D.ciQ=new A.C("Ainda sem contratos",null,C.aY,C.a4,null,null,null,null,null,null)
D.cqj=new B.aIr(null)})()};
(a=>{a["w7h2M1eImpY2RoNO8VjjPq02mBY="]=a.current})($__dart_deferred_initializers__);