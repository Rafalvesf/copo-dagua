((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
e6z(d){var x,w=d.as
A:{if("awaiting_deposit"===w){x=D.bYI
break A}if("confirmed"===w){x=new A.bV("Em vigor",C.kb,$.aL)
break A}if("completed"===w){x=d.Q+0.009>=d.y?new A.bV("Conclu\xeddo",C.kb,$.aL):D.bYW
break A}if("cancelled_by_couple"===w||"cancelled_by_partner"===w){x=D.bYp
break A}if("expired"===w){x=D.bYH
break A}x=D.bYl
break A}return x},
e4t(d){var x,w,v,u=J.bP(d),t=u.bK(d,new B.cYB())
t=A.X(t,t.$ti.i("D.E"))
x=u.bK(d,new B.cYC())
x=A.X(x,x.$ti.i("D.E"))
w=u.bK(d,new B.cYD())
w=A.X(w,w.$ti.i("D.E"))
v=u.bK(d,new B.cYE())
v=A.X(v,v.$ti.i("D.E"))
u=u.bK(d,new B.cYF())
u=A.X(u,u.$ti.i("D.E"))
return A.a([new A.S("Aguardam o sinal",t),new A.S("Em vigor",x),new A.S("Conclu\xeddos",w),new A.S("Cancelados",v),new A.S("Outros",u)],y.D)},
dTO(){return new B.Ny(null)},
cYB:function cYB(){},
cYC:function cYC(){},
cYD:function cYD(){},
cYE:function cYE(){},
cYF:function cYF(){},
Ny:function Ny(d){this.a=d},
buK:function buK(){},
buJ:function buJ(d){this.a=d},
buF:function buF(d){this.a=d},
buI:function buI(d){this.a=d},
buH:function buH(d){this.a=d},
buG:function buG(d){this.a=d},
buD:function buD(){},
buE:function buE(){},
aKo:function aKo(d,e){this.c=d
this.a=e},
c_a:function c_a(d,e){this.a=d
this.b=e},
aMa:function aMa(d){this.a=d},
c3l:function c3l(d){this.a=d}},D,F,G
J=c[1]
A=c[0]
C=c[2]
E=c[103]
B=a.updateHolder(c[26],B)
D=c[403]
F=c[115]
G=c[254]
B.Ny.prototype={
b8(d,e){var x=null,w=e.E($.arh(),y.d)
return A.cx(x,C.bt,A.bM(!0,new A.pt(A.a([A.aB(x,A.aK(d,C.aI,y.A).w.r.b,x),D.bQv],y.u),A.iO(w,new B.buI(e),new B.buJ(e),new B.buK(),!1,!0,!1),x),x,C.a4,!1),!0,x)}}
B.aKo.prototype={
t(d){var x=null,w=this.c,v=B.e6z(w),u=w.y,t=u<=0?0:C.j.a8(w.Q/u,0,1),s=w.c,r=A.T(A.f(s,x,x,x,x,C.Q,x,x),1),q=A.W(999),p=y.u
q=A.z(A.a([new A.cm(s,44,w.d,!1,!0,x),C.a3,r,A.v(x,A.f(v.a,x,x,x,x,A.aG(x,x,v.c,x,x,x,x,x,x,x,x,12,x,x,C.B,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.m,x,x,new A.L(v.b,x,x,q,x,x,C.x),x,x,x,C.hN,x,x,x)],p),C.r,C.h,C.i,0,x)
r=A.a([w.r],y.x)
s=w.e
if(s!=null)r.push(A.SF(s))
return A.ar(A.v(x,A.x(A.a([q,C.an,A.f(C.e.Z(r,", "),x,x,x,x,C.G,x,x),C.R,new A.jA(t,5,x,C.bL,x),C.au,A.f("Recebido "+A.au(w.Q,!0)+" de "+A.au(u,!0),x,x,x,x,C.bG,x,x)],p),C.A,C.h,C.i),C.m,C.az,x,x,x,x,x,x,x,x,x),new B.c_a(d,w),x)}}
B.aMa.prototype={
t(d){return A.bY(new A.I(C.bu,A.x(A.a([D.c64,C.ck,D.cnF,C.N,D.cfP,C.bd,E.dxQ("Ver pedidos",new B.c3l(d))],y.u),C.r,C.h,C.I),null),null,null)}}
var z=a.updateTypes(["C(hX)","V(V,hX)","e(r<hX>)"])
B.cYB.prototype={
$1(d){return d.as==="awaiting_deposit"},
$S:z+0}
B.cYC.prototype={
$1(d){var x=d.as
if(x!=="confirmed")x=x==="completed"&&d.Q+0.009<d.y
else x=!0
return x},
$S:z+0}
B.cYD.prototype={
$1(d){return d.as==="completed"&&d.Q+0.009>=d.y},
$S:z+0}
B.cYE.prototype={
$1(d){var x=d.as
return C.f.aL(x,"cancelled")||x==="expired"},
$S:z+0}
B.cYF.prototype={
$1(d){var x=d.as
return!C.e.v(D.bBL,x)&&!C.f.aL(x,"cancelled")},
$S:z+0}
B.buK.prototype={
$0(){return C.hv},
$S:73}
B.buJ.prototype={
$2(d,e){return new A.k_("N\xe3o foi poss\xedvel carregar.",new B.buF(this.a),null)},
$S:74}
B.buF.prototype={
$0(){return this.a.ab($.arh())},
$S:0}
B.buI.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(J.dq(d))x=D.cvu
else{x=y.u
w=A.a([new A.f6(new B.buG(d),j)],x)
for(v=B.e4t(d),u=y.r,t=0;t<5;++t){s=v[t]
r=s.b
q=J.a7(r)
if(q.gbH(r)){q=q.gA(r)
p=A.a([],x)
for(o=A.cp(r,0,u),n=J.ab(o.a),m=o.b,o=new A.aS(n,m,A.w(o).i("aS<1>"));o.p();){l=o.c
l=l>=0?new A.S(m+l,n.gB(n)):A.af(A.bp())
k=A.a([],x)
if(l.a>0)k.push(D.atJ)
k.push(new B.aKo(l.b,j))
C.e.n(p,k)}w.push(new A.cK(s.a+" ("+q+")",j,p,16,j))}}w.push(D.aEx)
x=A.CJ(A.d6(w,j,D.aw7,j,!1,!1),j,new B.buH(this.a))}return x},
$S:z+2}
B.buH.prototype={
$0(){var x=0,w=A.n(y.v),v,u=this
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v=u.a.ab($.arh())
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
B.buG.prototype={
$1(d){var x=null,w=this.a,v=J.bP(w),u=v.bW(w,0,new B.buD()),t=v.bW(w,0,new B.buE()),s=A.W(22),r=A.aX(C.bf,C.K,1),q=A.f(A.au(u,!1),x,x,x,x,C.qp,x,x),p=v.gA(w)
w=v.gA(w)===1?"contrato":"contratos"
w=A.f(""+p+" "+w,x,x,x,x,C.G,x,x)
v=u<=0?0:t/u
p=y.u
return A.v(x,A.x(A.a([D.clA,q,w,C.ag,new A.jA(v,10,x,x,x),C.ag,A.eD(C.br,A.a([new A.eX("Recebido "+A.au(t,!1),C.et,x),new A.eX("Falta "+A.au(C.j.a8(u-t,0,1/0),!1),C.eu,x)],p),C.m,C.bF,6,6)],p),C.A,C.h,C.i),C.m,x,x,new A.L(C.u,x,r,s,x,x,C.x),x,x,x,C.d6,x,x,x)},
$S:1615}
B.buD.prototype={
$2(d,e){return d+e.y},
$S:z+1}
B.buE.prototype={
$2(d,e){return d+e.Q},
$S:z+1}
B.c_a.prototype={
$0(){return F.dFG(this.a,this.b)},
$S:0}
B.c3l.prototype={
$0(){return A.ac(this.a).bN(0,"/partner-requests",null)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bs,[B.cYB,B.cYC,B.cYD,B.cYE,B.cYF,B.buI,B.buG])
w(B.Ny,A.ev)
x(A.bN,[B.buK,B.buF,B.buH,B.c_a,B.c3l])
x(A.ci,[B.buJ,B.buD,B.buE])
x(A.F,[B.aKo,B.aMa])})()
A.bt(b.typeUniverse,JSON.parse('{"Ny":{"K":[],"e":[],"h":[]},"aKo":{"F":[],"e":[],"h":[]},"aMa":{"F":[],"e":[],"h":[]}}'))
var y={d:A.B("as<r<hX>>"),D:A.B("p<+(c,r<hX>)>"),x:A.B("p<c>"),u:A.B("p<e>"),A:A.B("dv"),r:A.B("hX"),v:A.B("~")};(function constants(){var x=a.makeConstList
D.atJ=new A.kn(20,null,null,null,C.bf,null)
D.aw7=new A.Z(20,12,20,40)
D.aEx=new A.iX("Toca num contrato para ver o valor, o sinal, as condi\xe7\xf5es e falar com o cliente.",16,null)
D.bBL=x(["awaiting_deposit","confirmed","completed","expired"],y.x)
D.bQv=new A.mX("Contratos",null,null,20,!0,null)
D.bYl=new A.bV("Em an\xe1lise",C.ab,C.a_)
D.bYp=new A.bV("Cancelado",C.ab,C.a_)
D.bYH=new A.bV("Expirado",C.ab,C.a_)
D.Oc=new A.a5(1,0.984313725490196,0.9372549019607843,0.8274509803921568,C.J)
D.bYI=new A.bV("Aguarda sinal",D.Oc,C.ie)
D.bYW=new A.bV("Falta o restante",D.Oc,C.ie)
D.c64=new A.YR(C.p5,-0.016,96,null)
D.cfP=new A.A("Quando um cliente aceitar uma proposta tua, o contrato aparece aqui com o valor, as condi\xe7\xf5es e os pagamentos.",null,G.Ko,C.a5,null,null,null,null,null,null)
D.clA=new A.A("CONTRATADO",null,C.aA,null,null,null,null,null,null,null)
D.cnF=new A.A("Ainda sem contratos",null,C.aP,C.a5,null,null,null,null,null,null)
D.cvu=new B.aMa(null)})()};
(a=>{a["swT53GkWwW7Y5nIrWwbWvxQc9UM="]=a.current})($__dart_deferred_initializers__);