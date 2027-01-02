((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
e5m(d){var x,w=d.as
A:{if("awaiting_deposit"===w){x=D.bYA
break A}if("confirmed"===w){x=new A.bV("Em vigor",C.k9,$.aK)
break A}if("completed"===w){x=d.Q+0.009>=d.y?new A.bV("Conclu\xeddo",C.k9,$.aK):D.bYO
break A}if("cancelled_by_couple"===w||"cancelled_by_partner"===w){x=D.bYh
break A}if("expired"===w){x=D.bYz
break A}x=D.bYd
break A}return x},
e3g(d){var x,w,v,u=J.bP(d),t=u.bK(d,new B.cXL())
t=A.W(t,t.$ti.i("D.E"))
x=u.bK(d,new B.cXM())
x=A.W(x,x.$ti.i("D.E"))
w=u.bK(d,new B.cXN())
w=A.W(w,w.$ti.i("D.E"))
v=u.bK(d,new B.cXO())
v=A.W(v,v.$ti.i("D.E"))
u=u.bK(d,new B.cXP())
u=A.W(u,u.$ti.i("D.E"))
return A.a([new A.S("Aguardam o sinal",t),new A.S("Em vigor",x),new A.S("Conclu\xeddos",w),new A.S("Cancelados",v),new A.S("Outros",u)],y.D)},
dSD(){return new B.Nu(null)},
cXL:function cXL(){},
cXM:function cXM(){},
cXN:function cXN(){},
cXO:function cXO(){},
cXP:function cXP(){},
Nu:function Nu(d){this.a=d},
but:function but(){},
bus:function bus(d){this.a=d},
buo:function buo(d){this.a=d},
bur:function bur(d){this.a=d},
buq:function buq(d){this.a=d},
bup:function bup(d){this.a=d},
bum:function bum(){},
bun:function bun(){},
aKa:function aKa(d,e){this.c=d
this.a=e},
bZU:function bZU(d,e){this.a=d
this.b=e},
aLX:function aLX(d){this.a=d},
c34:function c34(d){this.a=d}},D,F,G
J=c[1]
A=c[0]
C=c[2]
E=c[102]
B=a.updateHolder(c[25],B)
D=c[398]
F=c[112]
G=c[251]
B.Nu.prototype={
b8(d,e){var x=null,w=e.E($.ar3(),y.d)
return A.cw(x,C.bs,A.bM(!0,new A.pt(A.a([A.aB(x,A.aL(d,C.aI,y.A).w.r.b,x),D.bQn],y.u),A.iO(w,new B.bur(e),new B.bus(e),new B.but(),!1,!0,!1),x),x,C.a4,!1),!0,x)}}
B.aKa.prototype={
t(d){var x=null,w=this.c,v=B.e5m(w),u=w.y,t=u<=0?0:C.j.a9(w.Q/u,0,1),s=w.c,r=A.T(A.f(s,x,x,x,x,C.Q,x,x),1),q=A.X(999),p=y.u
q=A.z(A.a([new A.cp(s,44,w.d,!1,!0,x),C.a3,r,A.v(x,A.f(v.a,x,x,x,x,A.aJ(x,x,v.c,x,x,x,x,x,x,x,x,12,x,x,C.B,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.m,x,x,new A.L(v.b,x,x,q,x,x,C.x),x,x,x,C.hJ,x,x,x)],p),C.r,C.h,C.i,0,x)
r=A.a([w.r],y.x)
s=w.e
if(s!=null)r.push(A.SA(s))
return A.at(A.v(x,A.x(A.a([q,C.an,A.f(C.e.Z(r,", "),x,x,x,x,C.H,x,x),C.R,new A.jw(t,5,x,C.bL,x),C.av,A.f("Recebido "+A.au(w.Q,!0)+" de "+A.au(u,!0),x,x,x,x,C.bG,x,x)],p),C.A,C.h,C.i),C.m,C.az,x,x,x,x,x,x,x,x,x),new B.bZU(d,w),x)}}
B.aLX.prototype={
t(d){return A.c0(new A.I(C.bt,A.x(A.a([D.c5W,C.cs,D.cnp,C.N,D.cfG,C.bc,E.dwG("Ver pedidos",new B.c34(d))],y.u),C.r,C.h,C.J),null),null,null)}}
var z=a.updateTypes(["C(hW)","V(V,hW)","e(r<hW>)"])
B.cXL.prototype={
$1(d){return d.as==="awaiting_deposit"},
$S:z+0}
B.cXM.prototype={
$1(d){var x=d.as
if(x!=="confirmed")x=x==="completed"&&d.Q+0.009<d.y
else x=!0
return x},
$S:z+0}
B.cXN.prototype={
$1(d){return d.as==="completed"&&d.Q+0.009>=d.y},
$S:z+0}
B.cXO.prototype={
$1(d){var x=d.as
return C.f.aM(x,"cancelled")||x==="expired"},
$S:z+0}
B.cXP.prototype={
$1(d){var x=d.as
return!C.e.v(D.bBG,x)&&!C.f.aM(x,"cancelled")},
$S:z+0}
B.but.prototype={
$0(){return C.hr},
$S:80}
B.bus.prototype={
$2(d,e){return new A.jX("N\xe3o foi poss\xedvel carregar.",new B.buo(this.a),null)},
$S:77}
B.buo.prototype={
$0(){return this.a.ab($.ar3())},
$S:0}
B.bur.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(J.dz(d))x=D.cv9
else{x=y.u
w=A.a([new A.f6(new B.bup(d),j)],x)
for(v=B.e3g(d),u=y.r,t=0;t<5;++t){s=v[t]
r=s.b
q=J.a7(r)
if(q.gbH(r)){q=q.gA(r)
p=A.a([],x)
for(o=A.cm(r,0,u),n=J.ab(o.a),m=o.b,o=new A.aS(n,m,A.w(o).i("aS<1>"));o.p();){l=o.c
l=l>=0?new A.S(m+l,n.gB(n)):A.af(A.bo())
k=A.a([],x)
if(l.a>0)k.push(D.atD)
k.push(new B.aKa(l.b,j))
C.e.n(p,k)}w.push(new A.cN(s.a+" ("+q+")",j,p,16,j))}}w.push(D.aEs)
x=A.CG(A.d5(w,j,D.aw1,j,!1,!1),j,new B.buq(this.a))}return x},
$S:z+2}
B.buq.prototype={
$0(){var x=0,w=A.n(y.v),v,u=this
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v=u.a.ab($.ar3())
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
B.bup.prototype={
$1(d){var x=null,w=this.a,v=J.bP(w),u=v.bW(w,0,new B.bum()),t=v.bW(w,0,new B.bun()),s=A.X(22),r=A.aX(C.bf,C.K,1),q=A.f(A.au(u,!1),x,x,x,x,C.qn,x,x),p=v.gA(w)
w=v.gA(w)===1?"contrato":"contratos"
w=A.f(""+p+" "+w,x,x,x,x,C.H,x,x)
v=u<=0?0:t/u
p=y.u
return A.v(x,A.x(A.a([D.clm,q,w,C.ag,new A.jw(v,10,x,x,x),C.ag,A.eD(C.br,A.a([new A.eX("Recebido "+A.au(t,!1),C.eq,x),new A.eX("Falta "+A.au(C.j.a9(u-t,0,1/0),!1),C.er,x)],p),C.m,C.bE,6,6)],p),C.A,C.h,C.i),C.m,x,x,new A.L(C.u,x,r,s,x,x,C.x),x,x,x,C.dh,x,x,x)},
$S:1614}
B.bum.prototype={
$2(d,e){return d+e.y},
$S:z+1}
B.bun.prototype={
$2(d,e){return d+e.Q},
$S:z+1}
B.bZU.prototype={
$0(){return F.dEv(this.a,this.b)},
$S:0}
B.c34.prototype={
$0(){return A.ac(this.a).bS(0,"/partner-requests",null)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bu,[B.cXL,B.cXM,B.cXN,B.cXO,B.cXP,B.bur,B.bup])
w(B.Nu,A.ev)
x(A.bN,[B.but,B.buo,B.buq,B.bZU,B.c34])
x(A.cj,[B.bus,B.bum,B.bun])
x(A.F,[B.aKa,B.aLX])})()
A.bw(b.typeUniverse,JSON.parse('{"Nu":{"K":[],"e":[],"h":[]},"aKa":{"F":[],"e":[],"h":[]},"aLX":{"F":[],"e":[],"h":[]}}'))
var y={d:A.B("ar<r<hW>>"),D:A.B("p<+(c,r<hW>)>"),x:A.B("p<c>"),u:A.B("p<e>"),A:A.B("dx"),r:A.B("hW"),v:A.B("~")};(function constants(){var x=a.makeConstList
D.atD=new A.km(20,null,null,null,C.bf,null)
D.aw1=new A.a_(20,12,20,40)
D.aEs=new A.iX("Toca num contrato para ver o valor, o sinal, as condi\xe7\xf5es e falar com o cliente.",16,null)
D.bBG=x(["awaiting_deposit","confirmed","completed","expired"],y.x)
D.bQn=new A.mW("Contratos",null,null,20,!0,null)
D.bYd=new A.bV("Em an\xe1lise",C.ab,C.a_)
D.bYh=new A.bV("Cancelado",C.ab,C.a_)
D.bYz=new A.bV("Expirado",C.ab,C.a_)
D.O9=new A.a5(1,0.984313725490196,0.9372549019607843,0.8274509803921568,C.I)
D.bYA=new A.bV("Aguarda sinal",D.O9,C.ic)
D.bYO=new A.bV("Falta o restante",D.O9,C.ic)
D.c5W=new A.YN(C.p3,-0.016,96,null)
D.cfG=new A.A("Quando um cliente aceitar uma proposta tua, o contrato aparece aqui com o valor, as condi\xe7\xf5es e os pagamentos.",null,G.Km,C.a6,null,null,null,null,null,null)
D.clm=new A.A("CONTRATADO",null,C.aA,null,null,null,null,null,null,null)
D.cnp=new A.A("Ainda sem contratos",null,C.aS,C.a6,null,null,null,null,null,null)
D.cv9=new B.aLX(null)})()};
(a=>{a["hYS33HKPCLWpzBYtUB16GFZGxZA="]=a.current})($__dart_deferred_initializers__);