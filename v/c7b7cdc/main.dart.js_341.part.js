((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
e6P(d){var x,w=d.as
A:{if("awaiting_deposit"===w){x=D.bYJ
break A}if("confirmed"===w){x=new A.bV("Em vigor",C.kd,$.aL)
break A}if("completed"===w){x=d.Q+0.009>=d.y?new A.bV("Conclu\xeddo",C.kd,$.aL):D.bYX
break A}if("cancelled_by_couple"===w||"cancelled_by_partner"===w){x=D.bYq
break A}if("expired"===w){x=D.bYI
break A}x=D.bYm
break A}return x},
e4J(d){var x,w,v,u=J.bO(d),t=u.bK(d,new B.cYM())
t=A.X(t,t.$ti.i("D.E"))
x=u.bK(d,new B.cYN())
x=A.X(x,x.$ti.i("D.E"))
w=u.bK(d,new B.cYO())
w=A.X(w,w.$ti.i("D.E"))
v=u.bK(d,new B.cYP())
v=A.X(v,v.$ti.i("D.E"))
u=u.bK(d,new B.cYQ())
u=A.X(u,u.$ti.i("D.E"))
return A.a([new A.S("Aguardam o sinal",t),new A.S("Em vigor",x),new A.S("Conclu\xeddos",w),new A.S("Cancelados",v),new A.S("Outros",u)],y.D)},
dU3(){return new B.Nz(null)},
cYM:function cYM(){},
cYN:function cYN(){},
cYO:function cYO(){},
cYP:function cYP(){},
cYQ:function cYQ(){},
Nz:function Nz(d){this.a=d},
buQ:function buQ(){},
buP:function buP(d){this.a=d},
buL:function buL(d){this.a=d},
buO:function buO(d){this.a=d},
buN:function buN(d){this.a=d},
buM:function buM(d){this.a=d},
buJ:function buJ(){},
buK:function buK(){},
aKv:function aKv(d,e){this.c=d
this.a=e},
c_g:function c_g(d,e){this.a=d
this.b=e},
aMh:function aMh(d){this.a=d},
c3r:function c3r(d){this.a=d}},D,F,G
J=c[1]
A=c[0]
C=c[2]
E=c[103]
B=a.updateHolder(c[26],B)
D=c[403]
F=c[115]
G=c[254]
B.Nz.prototype={
b7(d,e){var x=null,w=e.E($.ark(),y.d)
return A.cx(x,C.bt,A.bM(!0,new A.pt(A.a([A.aB(x,A.aK(d,C.aI,y.A).w.r.b,x),D.bQw],y.u),A.iO(w,new B.buO(e),new B.buP(e),new B.buQ(),!1,!0,!1),x),x,C.a4,!1),!0,x)}}
B.aKv.prototype={
t(d){var x=null,w=this.c,v=B.e6P(w),u=w.y,t=u<=0?0:C.j.a8(w.Q/u,0,1),s=w.c,r=A.T(A.f(s,x,x,x,x,C.Q,x,x),1),q=A.W(999),p=y.u
q=A.z(A.a([new A.cm(s,44,w.d,!1,!0,x),C.a3,r,A.u(x,A.f(v.a,x,x,x,x,A.aG(x,x,v.c,x,x,x,x,x,x,x,x,12,x,x,C.B,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.m,x,x,new A.L(v.b,x,x,q,x,x,C.x),x,x,x,C.hN,x,x,x)],p),C.r,C.h,C.i,0,x)
r=A.a([w.r],y.x)
s=w.e
if(s!=null)r.push(A.SH(s))
return A.ar(A.u(x,A.x(A.a([q,C.an,A.f(C.e.Z(r,", "),x,x,x,x,C.G,x,x),C.R,new A.jA(t,5,x,C.bL,x),C.au,A.f("Recebido "+A.au(w.Q,!0)+" de "+A.au(u,!0),x,x,x,x,C.bG,x,x)],p),C.A,C.h,C.i),C.m,C.az,x,x,x,x,x,x,x,x,x),new B.c_g(d,w),x)}}
B.aMh.prototype={
t(d){return A.bY(new A.I(C.bu,A.x(A.a([D.c65,C.ck,D.cnH,C.N,D.cfQ,C.bd,E.dy3("Ver pedidos",new B.c3r(d))],y.u),C.r,C.h,C.I),null),null,null)}}
var z=a.updateTypes(["C(hX)","V(V,hX)","e(q<hX>)"])
B.cYM.prototype={
$1(d){return d.as==="awaiting_deposit"},
$S:z+0}
B.cYN.prototype={
$1(d){var x=d.as
if(x!=="confirmed")x=x==="completed"&&d.Q+0.009<d.y
else x=!0
return x},
$S:z+0}
B.cYO.prototype={
$1(d){return d.as==="completed"&&d.Q+0.009>=d.y},
$S:z+0}
B.cYP.prototype={
$1(d){var x=d.as
return C.f.aL(x,"cancelled")||x==="expired"},
$S:z+0}
B.cYQ.prototype={
$1(d){var x=d.as
return!C.e.v(D.bBM,x)&&!C.f.aL(x,"cancelled")},
$S:z+0}
B.buQ.prototype={
$0(){return C.hv},
$S:73}
B.buP.prototype={
$2(d,e){return new A.k0("N\xe3o foi poss\xedvel carregar.",new B.buL(this.a),null)},
$S:74}
B.buL.prototype={
$0(){return this.a.ab($.ark())},
$S:0}
B.buO.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(J.dr(d))x=D.cvw
else{x=y.u
w=A.a([new A.f7(new B.buM(d),j)],x)
for(v=B.e4J(d),u=y.r,t=0;t<5;++t){s=v[t]
r=s.b
q=J.a7(r)
if(q.gbH(r)){q=q.gA(r)
p=A.a([],x)
for(o=A.cp(r,0,u),n=J.ab(o.a),m=o.b,o=new A.aS(n,m,A.w(o).i("aS<1>"));o.p();){l=o.c
l=l>=0?new A.S(m+l,n.gB(n)):A.af(A.bp())
k=A.a([],x)
if(l.a>0)k.push(D.atK)
k.push(new B.aKv(l.b,j))
C.e.n(p,k)}w.push(new A.cK(s.a+" ("+q+")",j,p,16,j))}}w.push(D.aEy)
x=A.CK(A.d6(w,j,D.aw8,j,!1,!1),j,new B.buN(this.a))}return x},
$S:z+2}
B.buN.prototype={
$0(){var x=0,w=A.n(y.v),v,u=this
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v=u.a.ab($.ark())
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
B.buM.prototype={
$1(d){var x=null,w=this.a,v=J.bO(w),u=v.bW(w,0,new B.buJ()),t=v.bW(w,0,new B.buK()),s=A.W(22),r=A.aX(C.bf,C.K,1),q=A.f(A.au(u,!1),x,x,x,x,C.qq,x,x),p=v.gA(w)
w=v.gA(w)===1?"contrato":"contratos"
w=A.f(""+p+" "+w,x,x,x,x,C.G,x,x)
v=u<=0?0:t/u
p=y.u
return A.u(x,A.x(A.a([D.clC,q,w,C.ag,new A.jA(v,10,x,x,x),C.ag,A.eD(C.br,A.a([new A.eX("Recebido "+A.au(t,!1),C.et,x),new A.eX("Falta "+A.au(C.j.a8(u-t,0,1/0),!1),C.eu,x)],p),C.m,C.bF,6,6)],p),C.A,C.h,C.i),C.m,x,x,new A.L(C.u,x,r,s,x,x,C.x),x,x,x,C.d7,x,x,x)},
$S:1616}
B.buJ.prototype={
$2(d,e){return d+e.y},
$S:z+1}
B.buK.prototype={
$2(d,e){return d+e.Q},
$S:z+1}
B.c_g.prototype={
$0(){return F.dFV(this.a,this.b)},
$S:0}
B.c3r.prototype={
$0(){return A.ac(this.a).bN(0,"/partner-requests",null)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bs,[B.cYM,B.cYN,B.cYO,B.cYP,B.cYQ,B.buO,B.buM])
w(B.Nz,A.ev)
x(A.bN,[B.buQ,B.buL,B.buN,B.c_g,B.c3r])
x(A.ci,[B.buP,B.buJ,B.buK])
x(A.F,[B.aKv,B.aMh])})()
A.bt(b.typeUniverse,JSON.parse('{"Nz":{"K":[],"e":[],"h":[]},"aKv":{"F":[],"e":[],"h":[]},"aMh":{"F":[],"e":[],"h":[]}}'))
var y={d:A.B("as<q<hX>>"),D:A.B("p<+(c,q<hX>)>"),x:A.B("p<c>"),u:A.B("p<e>"),A:A.B("dv"),r:A.B("hX"),v:A.B("~")};(function constants(){var x=a.makeConstList
D.atK=new A.kn(20,null,null,null,C.bf,null)
D.aw8=new A.Z(20,12,20,40)
D.aEy=new A.iX("Toca num contrato para ver o valor, o sinal, as condi\xe7\xf5es e falar com o cliente.",16,null)
D.bBM=x(["awaiting_deposit","confirmed","completed","expired"],y.x)
D.bQw=new A.mX("Contratos",null,null,20,!0,null)
D.bYm=new A.bV("Em an\xe1lise",C.ab,C.a_)
D.bYq=new A.bV("Cancelado",C.ab,C.a_)
D.bYI=new A.bV("Expirado",C.ab,C.a_)
D.Oe=new A.a5(1,0.984313725490196,0.9372549019607843,0.8274509803921568,C.J)
D.bYJ=new A.bV("Aguarda sinal",D.Oe,C.ie)
D.bYX=new A.bV("Falta o restante",D.Oe,C.ie)
D.c65=new A.YU(C.p6,-0.016,96,null)
D.cfQ=new A.A("Quando um cliente aceitar uma proposta tua, o contrato aparece aqui com o valor, as condi\xe7\xf5es e os pagamentos.",null,G.Kq,C.a5,null,null,null,null,null,null)
D.clC=new A.A("CONTRATADO",null,C.aA,null,null,null,null,null,null,null)
D.cnH=new A.A("Ainda sem contratos",null,C.aP,C.a5,null,null,null,null,null,null)
D.cvw=new B.aMh(null)})()};
(a=>{a["l3cek1py9UPCsQrZkljF85BROiY="]=a.current})($__dart_deferred_initializers__);