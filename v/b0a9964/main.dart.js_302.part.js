((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dQ2(d){var x,w=d.as
A:{if("awaiting_deposit"===w){x=D.bUM
break A}if("confirmed"===w){x=new A.bT("Em vigor",C.jN,$.aI)
break A}if("completed"===w){x=d.Q+0.009>=d.y?new A.bT("Conclu\xeddo",C.jN,$.aI):D.bV0
break A}if("cancelled_by_couple"===w||"cancelled_by_partner"===w){x=D.bUs
break A}if("expired"===w){x=D.bUL
break A}x=D.bUo
break A}return x},
dNY(d){var x,w,v,u=J.c0(d),t=u.bP(d,new B.cKg())
t=A.V(t,t.$ti.i("z.E"))
x=u.bP(d,new B.cKh())
x=A.V(x,x.$ti.i("z.E"))
w=u.bP(d,new B.cKi())
w=A.V(w,w.$ti.i("z.E"))
v=u.bP(d,new B.cKj())
v=A.V(v,v.$ti.i("z.E"))
u=u.bP(d,new B.cKk())
u=A.V(u,u.$ti.i("z.E"))
return A.a([new A.T("Aguardam o sinal",t),new A.T("Em vigor",x),new A.T("Conclu\xeddos",w),new A.T("Cancelados",v),new A.T("Outros",u)],y.D)},
dCz(){return new B.LY(null)},
cKg:function cKg(){},
cKh:function cKh(){},
cKi:function cKi(){},
cKj:function cKj(){},
cKk:function cKk(){},
LY:function LY(d){this.a=d},
boo:function boo(){},
bon:function bon(d){this.a=d},
boj:function boj(d){this.a=d},
bom:function bom(d){this.a=d},
bol:function bol(d){this.a=d},
bok:function bok(d){this.a=d},
boh:function boh(){},
boi:function boi(){},
aGo:function aGo(d,e){this.c=d
this.a=e},
bSK:function bSK(d,e){this.a=d
this.b=e},
aI8:function aI8(d){this.a=d},
bWU:function bWU(d){this.a=d}},D,F,G
J=c[1]
A=c[0]
C=c[2]
E=c[95]
B=a.updateHolder(c[25],B)
D=c[349]
F=c[104]
G=c[220]
B.LY.prototype={
b8(d,e){var x=null,w=e.F($.anR(),y.d)
return A.cE(x,C.br,A.bK(!0,new A.oN(A.a([A.aB(x,A.aO(d,C.aU,y.A).w.r.b,x),D.bMI],y.u),A.i7(w,new B.bom(e),new B.bon(e),new B.boo(),!1,!0,!1),x),x,C.a2,!1),!0,x)}}
B.aGo.prototype={
t(d){var x=null,w=this.c,v=B.dQ2(w),u=w.y,t=u<=0?0:C.l.ad(w.Q/u,0,1),s=w.c,r=A.W(A.f(s,x,x,x,x,C.a3,x,x),1),q=A.a4(999),p=y.u
q=A.G(A.a([new A.cd(s,44,w.d,!1,!0,x),C.a6,r,A.x(x,A.f(v.a,x,x,x,x,A.aJ(x,x,v.c,x,x,x,x,x,x,x,x,12,x,x,C.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.p,x,x,new A.R(v.b,x,x,q,x,x,C.z),x,x,x,C.iw,x,x,x)],p),C.t,C.h,C.j,0,x)
r=A.a([w.r],y.x)
s=w.e
if(s!=null)r.push(A.QS(s))
return A.az(A.x(x,A.w(A.a([q,C.aC,A.f(C.e.Z(r,", "),x,x,x,x,C.J,x,x),C.V,new A.jF(t,5,x,C.c6,x),C.ax,A.f("Recebido "+A.aE(w.Q,!0)+" de "+A.aE(u,!0),x,x,x,x,C.by,x,x)],p),C.G,C.h,C.j),C.p,C.au,x,x,x,x,x,x,x,x,x),new B.bSK(d,w),x)}}
B.aI8.prototype={
t(d){return A.c2(new A.N(C.bL,A.w(A.a([D.c1V,C.cQ,D.ci8,C.M,D.cbb,C.bk,E.dhj("Ver pedidos",new B.bWU(d))],y.u),C.t,C.h,C.I),null),null,null)}}
var z=a.updateTypes(["B(hM)","U(U,hM)","e(t<hM>)"])
B.cKg.prototype={
$1(d){return d.as==="awaiting_deposit"},
$S:z+0}
B.cKh.prototype={
$1(d){var x=d.as
if(x!=="confirmed")x=x==="completed"&&d.Q+0.009<d.y
else x=!0
return x},
$S:z+0}
B.cKi.prototype={
$1(d){return d.as==="completed"&&d.Q+0.009>=d.y},
$S:z+0}
B.cKj.prototype={
$1(d){var x=d.as
return C.f.b_(x,"cancelled")||x==="expired"},
$S:z+0}
B.cKk.prototype={
$1(d){var x=d.as
return!C.e.v(D.byO,x)&&!C.f.b_(x,"cancelled")},
$S:z+0}
B.boo.prototype={
$0(){return C.h4},
$S:70}
B.bon.prototype={
$2(d,e){return new A.jj("N\xe3o foi poss\xedvel carregar.",new B.boj(this.a),null)},
$S:67}
B.boj.prototype={
$0(){return this.a.ai($.anR())},
$S:0}
B.bom.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(J.dw(d))x=D.cpC
else{x=y.u
w=A.a([new A.f_(new B.bok(d),j)],x)
for(v=B.dNY(d),u=y.r,t=0;t<5;++t){s=v[t]
r=s.b
q=J.a7(r)
if(q.gbE(r)){q=q.gA(r)
p=A.a([],x)
for(o=A.cZ(r,0,u),n=J.ag(o.a),m=o.b,o=new A.b9(n,m,A.v(o).i("b9<1>"));o.q();){l=o.c
l=l>=0?new A.T(m+l,n.gD(n)):A.ai(A.bF())
k=A.a([],x)
if(l.a>0)k.push(D.ars)
k.push(new B.aGo(l.b,j))
C.e.n(p,k)}w.push(new A.ct(s.a+" ("+q+")",j,p,16,j))}}w.push(D.aC3)
x=A.Bu(A.d7(w,j,D.atP,j,!1,!1),j,new B.bol(this.a))}return x},
$S:z+2}
B.bol.prototype={
$0(){var x=0,w=A.n(y.v),v,u=this
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v=u.a.ai($.anR())
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
B.bok.prototype={
$1(d){var x=null,w=this.a,v=J.c0(w),u=v.cg(w,0,new B.boh()),t=v.cg(w,0,new B.boi()),s=A.a4(22),r=A.aX(C.bi,1),q=A.f(A.aE(u,!1),x,x,x,x,C.pv,x,x),p=v.gA(w)
w=v.gA(w)===1?"contrato":"contratos"
w=A.f(""+p+" "+w,x,x,x,x,C.J,x,x)
v=u<=0?0:t/u
p=y.u
return A.x(x,A.w(A.a([D.cgh,q,w,C.ae,new A.jF(v,10,x,x,x),C.ae,A.ew(C.bq,A.a([new A.eD("Recebido "+A.aE(t,!1),C.dW,x),new A.eD("Falta "+A.aE(C.l.ad(u-t,0,1/0),!1),C.e9,x)],p),C.p,C.bA,6,6)],p),C.G,C.h,C.j),C.p,x,x,new A.R(C.u,x,r,s,x,x,C.z),x,x,x,C.cX,x,x,x)},
$S:1563}
B.boh.prototype={
$2(d,e){return d+e.y},
$S:z+1}
B.boi.prototype={
$2(d,e){return d+e.Q},
$S:z+1}
B.bSK.prototype={
$0(){return F.doN(this.a,this.b)},
$S:0}
B.bWU.prototype={
$0(){return A.ad(this.a).bR(0,"/partner-requests",null)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bA,[B.cKg,B.cKh,B.cKi,B.cKj,B.cKk,B.bom,B.bok])
w(B.LY,A.eS)
x(A.bQ,[B.boo,B.boj,B.bol,B.bSK,B.bWU])
x(A.cA,[B.bon,B.boh,B.boi])
x(A.F,[B.aGo,B.aI8])})()
A.bC(b.typeUniverse,JSON.parse('{"LY":{"I":[],"e":[],"h":[]},"aGo":{"F":[],"e":[],"h":[]},"aI8":{"F":[],"e":[],"h":[]}}'))
var y={d:A.C("au<t<hM>>"),D:A.C("r<+(c,t<hM>)>"),x:A.C("r<c>"),u:A.C("r<e>"),A:A.C("dE"),r:A.C("hM"),v:A.C("~")};(function constants(){var x=a.makeConstList
D.ars=new A.k_(20,null,null,null,C.bi,null)
D.atP=new A.Y(20,12,20,40)
D.aC3=new A.j4("Toca num contrato para ver o valor, o sinal, as condi\xe7\xf5es e falar com o cliente.",16,null)
D.byO=x(["awaiting_deposit","confirmed","completed","expired"],y.x)
D.bMI=new A.mu("Contratos",null,null,20,!0,null)
D.bUo=new A.bT("Em an\xe1lise",C.ah,C.Z)
D.bUs=new A.bT("Cancelado",C.ah,C.Z)
D.bUL=new A.bT("Expirado",C.ah,C.Z)
D.MD=new A.a2(1,0.984313725490196,0.9372549019607843,0.8274509803921568,C.F)
D.bUM=new A.bT("Aguarda sinal",D.MD,C.uK)
D.bV0=new A.bT("Falta o restante",D.MD,C.uK)
D.c1V=new A.WZ(C.op,-0.016,96,null)
D.cbb=new A.D("Quando um cliente aceitar uma proposta tua, o contrato aparece aqui com o valor, as condi\xe7\xf5es e os pagamentos.",null,G.IZ,C.a4,null,null,null,null,null,null)
D.cgh=new A.D("CONTRATADO",null,C.aI,null,null,null,null,null,null,null)
D.ci8=new A.D("Ainda sem contratos",null,C.aX,C.a4,null,null,null,null,null,null)
D.cpC=new B.aI8(null)})()};
(a=>{a["GwLsYGWki6Dn6KnBSfr1LKIn9dg="]=a.current})($__dart_deferred_initializers__);