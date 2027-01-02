((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
e6k(d){var x,w=d.as
A:{if("awaiting_deposit"===w){x=D.bYq
break A}if("confirmed"===w){x=new A.bV("Em vigor",C.k9,$.aL)
break A}if("completed"===w){x=d.Q+0.009>=d.y?new A.bV("Conclu\xeddo",C.k9,$.aL):D.bYE
break A}if("cancelled_by_couple"===w||"cancelled_by_partner"===w){x=D.bY7
break A}if("expired"===w){x=D.bYp
break A}x=D.bY3
break A}return x},
e4e(d){var x,w,v,u=J.bO(d),t=u.bK(d,new B.cYh())
t=A.X(t,t.$ti.i("D.E"))
x=u.bK(d,new B.cYi())
x=A.X(x,x.$ti.i("D.E"))
w=u.bK(d,new B.cYj())
w=A.X(w,w.$ti.i("D.E"))
v=u.bK(d,new B.cYk())
v=A.X(v,v.$ti.i("D.E"))
u=u.bK(d,new B.cYl())
u=A.X(u,u.$ti.i("D.E"))
return A.a([new A.S("Aguardam o sinal",t),new A.S("Em vigor",x),new A.S("Conclu\xeddos",w),new A.S("Cancelados",v),new A.S("Outros",u)],y.D)},
dTy(){return new B.Ny(null)},
cYh:function cYh(){},
cYi:function cYi(){},
cYj:function cYj(){},
cYk:function cYk(){},
cYl:function cYl(){},
Ny:function Ny(d){this.a=d},
buy:function buy(){},
bux:function bux(d){this.a=d},
but:function but(d){this.a=d},
buw:function buw(d){this.a=d},
buv:function buv(d){this.a=d},
buu:function buu(d){this.a=d},
bur:function bur(){},
bus:function bus(){},
aKk:function aKk(d,e){this.c=d
this.a=e},
bZZ:function bZZ(d,e){this.a=d
this.b=e},
aM4:function aM4(d){this.a=d},
c39:function c39(d){this.a=d}},D,F,G
J=c[1]
A=c[0]
C=c[2]
E=c[103]
B=a.updateHolder(c[26],B)
D=c[402]
F=c[115]
G=c[254]
B.Ny.prototype={
b8(d,e){var x=null,w=e.E($.ara(),y.d)
return A.cx(x,C.bu,A.bN(!0,new A.pt(A.a([A.aA(x,A.aK(d,C.aJ,y.A).w.r.b,x),D.bQe],y.u),A.iO(w,new B.buw(e),new B.bux(e),new B.buy(),!1,!0,!1),x),x,C.a4,!1),!0,x)}}
B.aKk.prototype={
t(d){var x=null,w=this.c,v=B.e6k(w),u=w.y,t=u<=0?0:C.j.a7(w.Q/u,0,1),s=w.c,r=A.T(A.f(s,x,x,x,x,C.Q,x,x),1),q=A.W(999),p=y.u
q=A.z(A.a([new A.cn(s,44,w.d,!1,!0,x),C.a3,r,A.v(x,A.f(v.a,x,x,x,x,A.aI(x,x,v.c,x,x,x,x,x,x,x,x,12,x,x,C.B,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.m,x,x,new A.L(v.b,x,x,q,x,x,C.x),x,x,x,C.hK,x,x,x)],p),C.r,C.h,C.i,0,x)
r=A.a([w.r],y.x)
s=w.e
if(s!=null)r.push(A.SF(s))
return A.as(A.v(x,A.x(A.a([q,C.an,A.f(C.e.Z(r,", "),x,x,x,x,C.G,x,x),C.R,new A.jA(t,5,x,C.bO,x),C.av,A.f("Recebido "+A.at(w.Q,!0)+" de "+A.at(u,!0),x,x,x,x,C.bK,x,x)],p),C.A,C.h,C.i),C.m,C.az,x,x,x,x,x,x,x,x,x),new B.bZZ(d,w),x)}}
B.aM4.prototype={
t(d){return A.bY(new A.I(C.bt,A.x(A.a([D.c5L,C.cj,D.cnj,C.O,D.cfs,C.bd,E.dxw("Ver pedidos",new B.c39(d))],y.u),C.r,C.h,C.I),null),null,null)}}
var z=a.updateTypes(["C(hY)","V(V,hY)","e(q<hY>)"])
B.cYh.prototype={
$1(d){return d.as==="awaiting_deposit"},
$S:z+0}
B.cYi.prototype={
$1(d){var x=d.as
if(x!=="confirmed")x=x==="completed"&&d.Q+0.009<d.y
else x=!0
return x},
$S:z+0}
B.cYj.prototype={
$1(d){return d.as==="completed"&&d.Q+0.009>=d.y},
$S:z+0}
B.cYk.prototype={
$1(d){var x=d.as
return C.f.aL(x,"cancelled")||x==="expired"},
$S:z+0}
B.cYl.prototype={
$1(d){var x=d.as
return!C.e.v(D.bBw,x)&&!C.f.aL(x,"cancelled")},
$S:z+0}
B.buy.prototype={
$0(){return C.ht},
$S:74}
B.bux.prototype={
$2(d,e){return new A.k_("N\xe3o foi poss\xedvel carregar.",new B.but(this.a),null)},
$S:76}
B.but.prototype={
$0(){return this.a.aa($.ara())},
$S:0}
B.buw.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(J.dr(d))x=D.cv5
else{x=y.u
w=A.a([new A.f8(new B.buu(d),j)],x)
for(v=B.e4e(d),u=y.r,t=0;t<5;++t){s=v[t]
r=s.b
q=J.a7(r)
if(q.gbH(r)){q=q.gA(r)
p=A.a([],x)
for(o=A.cq(r,0,u),n=J.ab(o.a),m=o.b,o=new A.aS(n,m,A.w(o).i("aS<1>"));o.p();){l=o.c
l=l>=0?new A.S(m+l,n.gB(n)):A.af(A.bp())
k=A.a([],x)
if(l.a>0)k.push(D.atC)
k.push(new B.aKk(l.b,j))
C.e.n(p,k)}w.push(new A.cJ(s.a+" ("+q+")",j,p,16,j))}}w.push(D.aEo)
x=A.CJ(A.d6(w,j,D.aw0,j,!1,!1),j,new B.buv(this.a))}return x},
$S:z+2}
B.buv.prototype={
$0(){var x=0,w=A.n(y.v),v,u=this
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v=u.a.aa($.ara())
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
B.buu.prototype={
$1(d){var x=null,w=this.a,v=J.bO(w),u=v.bW(w,0,new B.bur()),t=v.bW(w,0,new B.bus()),s=A.W(22),r=A.aX(C.bf,C.K,1),q=A.f(A.at(u,!1),x,x,x,x,C.qp,x,x),p=v.gA(w)
w=v.gA(w)===1?"contrato":"contratos"
w=A.f(""+p+" "+w,x,x,x,x,C.G,x,x)
v=u<=0?0:t/u
p=y.u
return A.v(x,A.x(A.a([D.cld,q,w,C.ag,new A.jA(v,10,x,x,x),C.ag,A.eE(C.br,A.a([new A.eX("Recebido "+A.at(t,!1),C.er,x),new A.eX("Falta "+A.at(C.j.a7(u-t,0,1/0),!1),C.es,x)],p),C.m,C.bF,6,6)],p),C.A,C.h,C.i),C.m,x,x,new A.L(C.u,x,r,s,x,x,C.x),x,x,x,C.dh,x,x,x)},
$S:1616}
B.bur.prototype={
$2(d,e){return d+e.y},
$S:z+1}
B.bus.prototype={
$2(d,e){return d+e.Q},
$S:z+1}
B.bZZ.prototype={
$0(){return F.dFo(this.a,this.b)},
$S:0}
B.c39.prototype={
$0(){return A.ac(this.a).bO(0,"/partner-requests",null)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bs,[B.cYh,B.cYi,B.cYj,B.cYk,B.cYl,B.buw,B.buu])
w(B.Ny,A.ev)
x(A.bM,[B.buy,B.but,B.buv,B.bZZ,B.c39])
x(A.ci,[B.bux,B.bur,B.bus])
x(A.F,[B.aKk,B.aM4])})()
A.bt(b.typeUniverse,JSON.parse('{"Ny":{"K":[],"e":[],"h":[]},"aKk":{"F":[],"e":[],"h":[]},"aM4":{"F":[],"e":[],"h":[]}}'))
var y={d:A.B("ar<q<hY>>"),D:A.B("p<+(c,q<hY>)>"),x:A.B("p<c>"),u:A.B("p<e>"),A:A.B("dw"),r:A.B("hY"),v:A.B("~")};(function constants(){var x=a.makeConstList
D.atC=new A.kl(20,null,null,null,C.bf,null)
D.aw0=new A.Z(20,12,20,40)
D.aEo=new A.iX("Toca num contrato para ver o valor, o sinal, as condi\xe7\xf5es e falar com o cliente.",16,null)
D.bBw=x(["awaiting_deposit","confirmed","completed","expired"],y.x)
D.bQe=new A.mX("Contratos",null,null,20,!0,null)
D.bY3=new A.bV("Em an\xe1lise",C.ab,C.a1)
D.bY7=new A.bV("Cancelado",C.ab,C.a1)
D.bYp=new A.bV("Expirado",C.ab,C.a1)
D.Ob=new A.a6(1,0.984313725490196,0.9372549019607843,0.8274509803921568,C.J)
D.bYq=new A.bV("Aguarda sinal",D.Ob,C.ib)
D.bYE=new A.bV("Falta o restante",D.Ob,C.ib)
D.c5L=new A.YQ(C.p2,-0.016,96,null)
D.cfs=new A.A("Quando um cliente aceitar uma proposta tua, o contrato aparece aqui com o valor, as condi\xe7\xf5es e os pagamentos.",null,G.Ko,C.a5,null,null,null,null,null,null)
D.cld=new A.A("CONTRATADO",null,C.aA,null,null,null,null,null,null,null)
D.cnj=new A.A("Ainda sem contratos",null,C.aP,C.a5,null,null,null,null,null,null)
D.cv5=new B.aM4(null)})()};
(a=>{a["G+z2TH7dq4BZbHRt7Kbn0m3A5jM="]=a.current})($__dart_deferred_initializers__);