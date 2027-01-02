((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dRf(d){var x,w=d.as
A:{if("awaiting_deposit"===w){x=D.bVl
break A}if("confirmed"===w){x=new A.bT("Em vigor",C.jP,$.aI)
break A}if("completed"===w){x=d.Q+0.009>=d.y?new A.bT("Conclu\xeddo",C.jP,$.aI):D.bVz
break A}if("cancelled_by_couple"===w||"cancelled_by_partner"===w){x=D.bV2
break A}if("expired"===w){x=D.bVk
break A}x=D.bUZ
break A}return x},
dPa(d){var x,w,v,u=J.c_(d),t=u.bR(d,new B.cLk())
t=A.W(t,t.$ti.i("z.E"))
x=u.bR(d,new B.cLl())
x=A.W(x,x.$ti.i("z.E"))
w=u.bR(d,new B.cLm())
w=A.W(w,w.$ti.i("z.E"))
v=u.bR(d,new B.cLn())
v=A.W(v,v.$ti.i("z.E"))
u=u.bR(d,new B.cLo())
u=A.W(u,u.$ti.i("z.E"))
return A.a([new A.T("Aguardam o sinal",t),new A.T("Em vigor",x),new A.T("Conclu\xeddos",w),new A.T("Cancelados",v),new A.T("Outros",u)],y.D)},
dDL(){return new B.M7(null)},
cLk:function cLk(){},
cLl:function cLl(){},
cLm:function cLm(){},
cLn:function cLn(){},
cLo:function cLo(){},
M7:function M7(d){this.a=d},
boA:function boA(){},
boz:function boz(d){this.a=d},
bov:function bov(d){this.a=d},
boy:function boy(d){this.a=d},
box:function box(d){this.a=d},
bow:function bow(d){this.a=d},
bot:function bot(){},
bou:function bou(){},
aGC:function aGC(d,e){this.c=d
this.a=e},
bSX:function bSX(d,e){this.a=d
this.b=e},
aIl:function aIl(d){this.a=d},
bXa:function bXa(d){this.a=d}},D,F,G
J=c[1]
A=c[0]
C=c[2]
E=c[96]
B=a.updateHolder(c[25],B)
D=c[360]
F=c[105]
G=c[225]
B.M7.prototype={
ba(d,e){var x=null,w=e.F($.aoa(),y.d)
return A.cr(x,C.bs,A.bK(!0,new A.oN(A.a([A.aA(x,A.aO(d,C.aV,y.A).w.r.b,x),D.bNk],y.u),A.im(w,new B.boy(e),new B.boz(e),new B.boA(),!1,!0,!1),x),x,C.a3,!1),!0,x)}}
B.aGC.prototype={
t(d){var x=null,w=this.c,v=B.dRf(w),u=w.y,t=u<=0?0:C.l.ad(w.Q/u,0,1),s=w.c,r=A.U(A.f(s,x,x,x,x,C.a0,x,x),1),q=A.a1(999),p=y.u
q=A.F(A.a([new A.cj(s,44,w.d,!1,!0,x),C.a6,r,A.x(x,A.f(v.a,x,x,x,x,A.aK(x,x,v.c,x,x,x,x,x,x,x,x,12,x,x,C.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.o,x,x,new A.R(v.b,x,x,q,x,x,C.z),x,x,x,C.ix,x,x,x)],p),C.t,C.h,C.i,0,x)
r=A.a([w.r],y.x)
s=w.e
if(s!=null)r.push(A.R_(s))
return A.ay(A.x(x,A.w(A.a([q,C.aB,A.f(C.e.Z(r,", "),x,x,x,x,C.J,x,x),C.U,new A.jG(t,5,x,C.c8,x),C.ax,A.f("Recebido "+A.aD(w.Q,!0)+" de "+A.aD(u,!0),x,x,x,x,C.bz,x,x)],p),C.H,C.h,C.i),C.o,C.av,x,x,x,x,x,x,x,x,x),new B.bSX(d,w),x)}}
B.aIl.prototype={
t(d){return A.c2(new A.M(C.bL,A.w(A.a([D.c2s,C.cT,D.ciO,C.M,D.cbN,C.bd,E.diA("Ver pedidos",new B.bXa(d))],y.u),C.t,C.h,C.I),null),null,null)}}
var z=a.updateTypes(["B(hN)","V(V,hN)","e(t<hN>)"])
B.cLk.prototype={
$1(d){return d.as==="awaiting_deposit"},
$S:z+0}
B.cLl.prototype={
$1(d){var x=d.as
if(x!=="confirmed")x=x==="completed"&&d.Q+0.009<d.y
else x=!0
return x},
$S:z+0}
B.cLm.prototype={
$1(d){return d.as==="completed"&&d.Q+0.009>=d.y},
$S:z+0}
B.cLn.prototype={
$1(d){var x=d.as
return C.f.b0(x,"cancelled")||x==="expired"},
$S:z+0}
B.cLo.prototype={
$1(d){var x=d.as
return!C.e.v(D.bzm,x)&&!C.f.b0(x,"cancelled")},
$S:z+0}
B.boA.prototype={
$0(){return C.h5},
$S:72}
B.boz.prototype={
$2(d,e){return new A.jH("N\xe3o foi poss\xedvel carregar.",new B.bov(this.a),null)},
$S:71}
B.bov.prototype={
$0(){return this.a.ai($.aoa())},
$S:0}
B.boy.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(J.dJ(d))x=D.cql
else{x=y.u
w=A.a([new A.f1(new B.bow(d),j)],x)
for(v=B.dPa(d),u=y.r,t=0;t<5;++t){s=v[t]
r=s.b
q=J.a7(r)
if(q.gbC(r)){q=q.gA(r)
p=A.a([],x)
for(o=A.cZ(r,0,u),n=J.ag(o.a),m=o.b,o=new A.b9(n,m,A.v(o).i("b9<1>"));o.q();){l=o.c
l=l>=0?new A.T(m+l,n.gD(n)):A.ai(A.bG())
k=A.a([],x)
if(l.a>0)k.push(D.arX)
k.push(new B.aGC(l.b,j))
C.e.m(p,k)}w.push(new A.cu(s.a+" ("+q+")",j,p,16,j))}}w.push(D.aCx)
x=A.Bz(A.db(w,j,D.auh,j,!1,!1),j,new B.box(this.a))}return x},
$S:z+2}
B.box.prototype={
$0(){var x=0,w=A.n(y.v),v,u=this
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v=u.a.ai($.aoa())
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
B.bow.prototype={
$1(d){var x=null,w=this.a,v=J.c_(w),u=v.cf(w,0,new B.bot()),t=v.cf(w,0,new B.bou()),s=A.a1(22),r=A.aX(C.bg,1),q=A.f(A.aD(u,!1),x,x,x,x,C.pD,x,x),p=v.gA(w)
w=v.gA(w)===1?"contrato":"contratos"
w=A.f(""+p+" "+w,x,x,x,x,C.J,x,x)
v=u<=0?0:t/u
p=y.u
return A.x(x,A.w(A.a([D.cgY,q,w,C.ae,new A.jG(v,10,x,x,x),C.ae,A.ez(C.bq,A.a([new A.eF("Recebido "+A.aD(t,!1),C.e1,x),new A.eF("Falta "+A.aD(C.l.ad(u-t,0,1/0),!1),C.ed,x)],p),C.o,C.bA,6,6)],p),C.H,C.h,C.i),C.o,x,x,new A.R(C.u,x,r,s,x,x,C.z),x,x,x,C.cZ,x,x,x)},
$S:1566}
B.bot.prototype={
$2(d,e){return d+e.y},
$S:z+1}
B.bou.prototype={
$2(d,e){return d+e.Q},
$S:z+1}
B.bSX.prototype={
$0(){return F.dq_(this.a,this.b)},
$S:0}
B.bXa.prototype={
$0(){return A.ad(this.a).bP(0,"/partner-requests",null)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bw,[B.cLk,B.cLl,B.cLm,B.cLn,B.cLo,B.boy,B.bow])
w(B.M7,A.eE)
x(A.bP,[B.boA,B.bov,B.box,B.bSX,B.bXa])
x(A.cq,[B.boz,B.bot,B.bou])
x(A.G,[B.aGC,B.aIl])})()
A.bz(b.typeUniverse,JSON.parse('{"M7":{"I":[],"e":[],"h":[]},"aGC":{"G":[],"e":[],"h":[]},"aIl":{"G":[],"e":[],"h":[]}}'))
var y={d:A.A("au<t<hN>>"),D:A.A("r<+(c,t<hN>)>"),x:A.A("r<c>"),u:A.A("r<e>"),A:A.A("dN"),r:A.A("hN"),v:A.A("~")};(function constants(){var x=a.makeConstList
D.arX=new A.k0(20,null,null,null,C.bg,null)
D.auh=new A.Z(20,12,20,40)
D.aCx=new A.j7("Toca num contrato para ver o valor, o sinal, as condi\xe7\xf5es e falar com o cliente.",16,null)
D.bzm=x(["awaiting_deposit","confirmed","completed","expired"],y.x)
D.bNk=new A.mv("Contratos",null,null,20,!0,null)
D.bUZ=new A.bT("Em an\xe1lise",C.ag,C.Z)
D.bV2=new A.bT("Cancelado",C.ag,C.Z)
D.bVk=new A.bT("Expirado",C.ag,C.Z)
D.MT=new A.a3(1,0.984313725490196,0.9372549019607843,0.8274509803921568,C.G)
D.bVl=new A.bT("Aguarda sinal",D.MT,C.qr)
D.bVz=new A.bT("Falta o restante",D.MT,C.qr)
D.c2s=new A.X7(C.ow,-0.016,96,null)
D.cbN=new A.D("Quando um cliente aceitar uma proposta tua, o contrato aparece aqui com o valor, as condi\xe7\xf5es e os pagamentos.",null,G.J6,C.a4,null,null,null,null,null,null)
D.cgY=new A.D("CONTRATADO",null,C.aG,null,null,null,null,null,null,null)
D.ciO=new A.D("Ainda sem contratos",null,C.aY,C.a4,null,null,null,null,null,null)
D.cql=new B.aIl(null)})()};
(a=>{a["R4CFyUQZp37PkEeclUbuDpo5r6g="]=a.current})($__dart_deferred_initializers__);