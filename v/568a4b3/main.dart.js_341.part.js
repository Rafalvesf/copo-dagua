((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
e71(d){var x,w=d.as
A:{if("awaiting_deposit"===w){x=D.bYF
break A}if("confirmed"===w){x=new A.bV("Em vigor",C.kc,$.aL)
break A}if("completed"===w){x=d.Q+0.009>=d.y?new A.bV("Conclu\xeddo",C.kc,$.aL):D.bYT
break A}if("cancelled_by_couple"===w||"cancelled_by_partner"===w){x=D.bYm
break A}if("expired"===w){x=D.bYE
break A}x=D.bYi
break A}return x},
e4W(d){var x,w,v,u=J.bP(d),t=u.bK(d,new B.cYT())
t=A.X(t,t.$ti.i("D.E"))
x=u.bK(d,new B.cYU())
x=A.X(x,x.$ti.i("D.E"))
w=u.bK(d,new B.cYV())
w=A.X(w,w.$ti.i("D.E"))
v=u.bK(d,new B.cYW())
v=A.X(v,v.$ti.i("D.E"))
u=u.bK(d,new B.cYX())
u=A.X(u,u.$ti.i("D.E"))
return A.a([new A.S("Aguardam o sinal",t),new A.S("Em vigor",x),new A.S("Conclu\xeddos",w),new A.S("Cancelados",v),new A.S("Outros",u)],y.D)},
dUf(){return new B.NA(null)},
cYT:function cYT(){},
cYU:function cYU(){},
cYV:function cYV(){},
cYW:function cYW(){},
cYX:function cYX(){},
NA:function NA(d){this.a=d},
buL:function buL(){},
buK:function buK(d){this.a=d},
buG:function buG(d){this.a=d},
buJ:function buJ(d){this.a=d},
buI:function buI(d){this.a=d},
buH:function buH(d){this.a=d},
buE:function buE(){},
buF:function buF(){},
aKs:function aKs(d,e){this.c=d
this.a=e},
c_c:function c_c(d,e){this.a=d
this.b=e},
aMc:function aMc(d){this.a=d},
c3t:function c3t(d){this.a=d}},D,F,G
J=c[1]
A=c[0]
C=c[2]
E=c[103]
B=a.updateHolder(c[26],B)
D=c[402]
F=c[115]
G=c[254]
B.NA.prototype={
b8(d,e){var x=null,w=e.E($.arg(),y.d)
return A.cx(x,C.bu,A.bN(!0,new A.ps(A.a([A.aA(x,A.aE(d,C.aH,y.A).w.r.b,x),D.bQs],y.u),A.iO(w,new B.buJ(e),new B.buK(e),new B.buL(),!1,!0,!1),x),x,C.a5,!1),!0,x)}}
B.aKs.prototype={
t(d){var x=null,w=this.c,v=B.e71(w),u=w.y,t=u<=0?0:C.j.a6(w.Q/u,0,1),s=w.c,r=A.T(A.f(s,x,x,x,x,x,C.Q,x,x),1),q=A.W(999),p=y.u
q=A.z(A.a([new A.co(s,44,w.d,!1,!0,x),C.a3,r,A.v(x,A.f(v.a,x,x,x,x,x,A.aH(x,x,v.c,x,x,x,x,x,x,x,x,12,x,x,C.C,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.m,x,x,new A.L(v.b,x,x,q,x,x,C.x),x,x,x,C.hL,x,x,x)],p),C.r,x,C.h,C.i,0,x)
r=A.a([w.r],y.x)
s=w.e
if(s!=null)r.push(A.SG(s))
return A.ar(A.v(x,A.x(A.a([q,C.an,A.f(C.e.Z(r,", "),x,x,x,x,x,C.G,x,x),C.R,new A.jB(t,5,x,C.bO,x),C.av,A.f("Recebido "+A.at(w.Q,!0)+" de "+A.at(u,!0),x,x,x,x,x,C.bK,x,x)],p),C.A,x,C.h,C.i),C.m,C.az,x,x,x,x,x,x,x,x,x),new B.c_c(d,w),x)}}
B.aMc.prototype={
t(d){var x=null
return A.bY(new A.I(C.bt,A.x(A.a([D.c60,C.ck,D.cny,C.O,D.cfF,C.be,E.dye("Ver pedidos",new B.c3t(d))],y.u),C.r,x,C.h,C.I),x),x,x)}}
var z=a.updateTypes(["C(hZ)","V(V,hZ)","e(q<hZ>)"])
B.cYT.prototype={
$1(d){return d.as==="awaiting_deposit"},
$S:z+0}
B.cYU.prototype={
$1(d){var x=d.as
if(x!=="confirmed")x=x==="completed"&&d.Q+0.009<d.y
else x=!0
return x},
$S:z+0}
B.cYV.prototype={
$1(d){return d.as==="completed"&&d.Q+0.009>=d.y},
$S:z+0}
B.cYW.prototype={
$1(d){var x=d.as
return C.f.aM(x,"cancelled")||x==="expired"},
$S:z+0}
B.cYX.prototype={
$1(d){var x=d.as
return!C.e.v(D.bBO,x)&&!C.f.aM(x,"cancelled")},
$S:z+0}
B.buL.prototype={
$0(){return C.hu},
$S:74}
B.buK.prototype={
$2(d,e){return new A.k0("N\xe3o foi poss\xedvel carregar.",new B.buG(this.a),null)},
$S:75}
B.buG.prototype={
$0(){return this.a.aa($.arg())},
$S:0}
B.buJ.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(J.di(d))x=D.cvk
else{x=y.u
w=A.a([new A.f9(new B.buH(d),j)],x)
for(v=B.e4W(d),u=y.r,t=0;t<5;++t){s=v[t]
r=s.b
q=J.a7(r)
if(q.gbH(r)){q=q.gA(r)
p=A.a([],x)
for(o=A.cm(r,0,u),n=J.ab(o.a),m=o.b,o=new A.aQ(n,m,A.w(o).i("aQ<1>"));o.p();){l=o.c
l=l>=0?new A.S(m+l,n.gB(n)):A.af(A.bo())
k=A.a([],x)
if(l.a>0)k.push(D.atI)
k.push(new B.aKs(l.b,j))
C.e.n(p,k)}w.push(new A.cL(s.a+" ("+q+")",j,p,16,j))}}w.push(D.aEz)
x=A.CL(A.d6(w,j,D.aw6,j,!1,!1),j,new B.buI(this.a))}return x},
$S:z+2}
B.buI.prototype={
$0(){var x=0,w=A.n(y.v),v,u=this
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v=u.a.aa($.arg())
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
B.buH.prototype={
$1(d){var x=null,w=this.a,v=J.bP(w),u=v.bW(w,0,new B.buE()),t=v.bW(w,0,new B.buF()),s=A.W(22),r=A.aX(C.ba,C.K,1),q=A.f(A.at(u,!1),x,x,x,x,x,C.qo,x,x),p=v.gA(w)
w=v.gA(w)===1?"contrato":"contratos"
w=A.f(""+p+" "+w,x,x,x,x,x,C.G,x,x)
v=u<=0?0:t/u
p=y.u
return A.v(x,A.x(A.a([D.clr,q,w,C.ag,new A.jB(v,10,x,x,x),C.ag,A.eG(C.bs,A.a([new A.f_("Recebido "+A.at(t,!1),C.et,x),new A.f_("Falta "+A.at(C.j.a6(u-t,0,1/0),!1),C.eu,x)],p),C.m,C.bF,6,6)],p),C.A,x,C.h,C.i),C.m,x,x,new A.L(C.u,x,r,s,x,x,C.x),x,x,x,C.di,x,x,x)},
$S:1621}
B.buE.prototype={
$2(d,e){return d+e.y},
$S:z+1}
B.buF.prototype={
$2(d,e){return d+e.Q},
$S:z+1}
B.c_c.prototype={
$0(){return F.dG6(this.a,this.b)},
$S:0}
B.c3t.prototype={
$0(){return A.ac(this.a).bO(0,"/partner-requests",null)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bs,[B.cYT,B.cYU,B.cYV,B.cYW,B.cYX,B.buJ,B.buH])
w(B.NA,A.ex)
x(A.bO,[B.buL,B.buG,B.buI,B.c_c,B.c3t])
x(A.ck,[B.buK,B.buE,B.buF])
x(A.F,[B.aKs,B.aMc])})()
A.bt(b.typeUniverse,JSON.parse('{"NA":{"K":[],"e":[],"h":[]},"aKs":{"F":[],"e":[],"h":[]},"aMc":{"F":[],"e":[],"h":[]}}'))
var y={d:A.B("as<q<hZ>>"),D:A.B("p<+(c,q<hZ>)>"),x:A.B("p<c>"),u:A.B("p<e>"),A:A.B("dx"),r:A.B("hZ"),v:A.B("~")};(function constants(){var x=a.makeConstList
D.atI=new A.kl(20,null,null,null,C.ba,null)
D.aw6=new A.Z(20,12,20,40)
D.aEz=new A.iX("Toca num contrato para ver o valor, o sinal, as condi\xe7\xf5es e falar com o cliente.",16,null)
D.bBO=x(["awaiting_deposit","confirmed","completed","expired"],y.x)
D.bQs=new A.mY("Contratos",null,null,20,!0,null)
D.bYi=new A.bV("Em an\xe1lise",C.ab,C.a_)
D.bYm=new A.bV("Cancelado",C.ab,C.a_)
D.bYE=new A.bV("Expirado",C.ab,C.a_)
D.Of=new A.a6(1,0.984313725490196,0.9372549019607843,0.8274509803921568,C.J)
D.bYF=new A.bV("Aguarda sinal",D.Of,C.ic)
D.bYT=new A.bV("Falta o restante",D.Of,C.ic)
D.c60=new A.YR(C.p1,-0.016,96,null)
D.cfF=new A.A("Quando um cliente aceitar uma proposta tua, o contrato aparece aqui com o valor, as condi\xe7\xf5es e os pagamentos.",null,G.Ks,C.a4,null,null,null,null,null,null)
D.clr=new A.A("CONTRATADO",null,C.aA,null,null,null,null,null,null,null)
D.cny=new A.A("Ainda sem contratos",null,C.aP,C.a4,null,null,null,null,null,null)
D.cvk=new B.aMc(null)})()};
(a=>{a["HNYACtN1gJdesyfajaVeVUO7KZo="]=a.current})($__dart_deferred_initializers__);