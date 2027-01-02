((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dXx(d){var x,w=d.as
A:{if("awaiting_deposit"===w){x=D.bWg
break A}if("confirmed"===w){x=new A.bX("Em vigor",C.jV,$.aJ)
break A}if("completed"===w){x=d.Q+0.009>=d.y?new A.bX("Conclu\xeddo",C.jV,$.aJ):D.bWu
break A}if("cancelled_by_couple"===w||"cancelled_by_partner"===w){x=D.bVY
break A}if("expired"===w){x=D.bWf
break A}x=D.bVU
break A}return x},
dVr(d){var x,w,v,u=J.c4(d),t=u.bQ(d,new B.cQv())
t=A.W(t,t.$ti.i("z.E"))
x=u.bQ(d,new B.cQw())
x=A.W(x,x.$ti.i("z.E"))
w=u.bQ(d,new B.cQx())
w=A.W(w,w.$ti.i("z.E"))
v=u.bQ(d,new B.cQy())
v=A.W(v,v.$ti.i("z.E"))
u=u.bQ(d,new B.cQz())
u=A.W(u,u.$ti.i("z.E"))
return A.a([new A.T("Aguardam o sinal",t),new A.T("Em vigor",x),new A.T("Conclu\xeddos",w),new A.T("Cancelados",v),new A.T("Outros",u)],y.D)},
dJU(){return new B.MS(null)},
cQv:function cQv(){},
cQw:function cQw(){},
cQx:function cQx(){},
cQy:function cQy(){},
cQz:function cQz(){},
MS:function MS(d){this.a=d},
brJ:function brJ(){},
brI:function brI(d){this.a=d},
brE:function brE(d){this.a=d},
brH:function brH(d){this.a=d},
brG:function brG(d){this.a=d},
brF:function brF(d){this.a=d},
brC:function brC(){},
brD:function brD(){},
aIC:function aIC(d,e){this.c=d
this.a=e},
bX_:function bX_(d,e){this.a=d
this.b=e},
aKl:function aKl(d){this.a=d},
c0d:function c0d(d){this.a=d}},D,F,G
J=c[1]
A=c[0]
C=c[2]
E=c[95]
B=a.updateHolder(c[25],B)
D=c[365]
F=c[105]
G=c[228]
B.MS.prototype={
bb(d,e){var x=null,w=e.F($.apN(),y.d)
return A.cv(x,C.bt,A.bK(!0,new A.p5(A.a([A.az(x,A.aN(d,C.aT,y.A).w.r.b,x),D.bOb],y.u),A.iv(w,new B.brH(e),new B.brI(e),new B.brJ(),!1,!0,!1),x),x,C.a4,!1),!0,x)}}
B.aIC.prototype={
t(d){var x=null,w=this.c,v=B.dXx(w),u=w.y,t=u<=0?0:C.k.aa(w.Q/u,0,1),s=w.c,r=A.V(A.f(s,x,x,x,x,C.a1,x,x),1),q=A.Z(999),p=y.u
q=A.G(A.a([new A.co(s,44,w.d,!1,!0,x),C.a7,r,A.x(x,A.f(v.a,x,x,x,x,A.aK(x,x,v.c,x,x,x,x,x,x,x,x,12,x,x,C.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.n,x,x,new A.Q(v.b,x,x,q,x,x,C.z),x,x,x,C.iz,x,x,x)],p),C.t,C.h,C.i,0,x)
r=A.a([w.r],y.x)
s=w.e
if(s!=null)r.push(A.RO(s))
return A.ax(A.x(x,A.w(A.a([q,C.aB,A.f(C.e.Z(r,", "),x,x,x,x,C.K,x,x),C.V,new A.jQ(t,5,x,C.bV,x),C.ay,A.f("Recebido "+A.aD(w.Q,!0)+" de "+A.aD(u,!0),x,x,x,x,C.bB,x,x)],p),C.F,C.h,C.i),C.n,C.aw,x,x,x,x,x,x,x,x,x),new B.bX_(d,w),x)}}
B.aKl.prototype={
t(d){return A.c7(new A.M(C.bL,A.w(A.a([D.c3p,C.cV,D.cjQ,C.N,D.ccP,C.be,E.doi("Ver pedidos",new B.c0d(d))],y.u),C.t,C.h,C.I),null),null,null)}}
var z=a.updateTypes(["A(hS)","U(U,hS)","e(t<hS>)"])
B.cQv.prototype={
$1(d){return d.as==="awaiting_deposit"},
$S:z+0}
B.cQw.prototype={
$1(d){var x=d.as
if(x!=="confirmed")x=x==="completed"&&d.Q+0.009<d.y
else x=!0
return x},
$S:z+0}
B.cQx.prototype={
$1(d){return d.as==="completed"&&d.Q+0.009>=d.y},
$S:z+0}
B.cQy.prototype={
$1(d){var x=d.as
return C.f.aZ(x,"cancelled")||x==="expired"},
$S:z+0}
B.cQz.prototype={
$1(d){var x=d.as
return!C.e.v(D.bA5,x)&&!C.f.aZ(x,"cancelled")},
$S:z+0}
B.brJ.prototype={
$0(){return C.h9},
$S:73}
B.brI.prototype={
$2(d,e){return new A.jR("N\xe3o foi poss\xedvel carregar.",new B.brE(this.a),null)},
$S:76}
B.brE.prototype={
$0(){return this.a.aj($.apN())},
$S:0}
B.brH.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(J.dN(d))x=D.cro
else{x=y.u
w=A.a([new A.f7(new B.brF(d),j)],x)
for(v=B.dVr(d),u=y.r,t=0;t<5;++t){s=v[t]
r=s.b
q=J.a7(r)
if(q.gbF(r)){q=q.gA(r)
p=A.a([],x)
for(o=A.d2(r,0,u),n=J.ah(o.a),m=o.b,o=new A.ba(n,m,A.v(o).i("ba<1>"));o.q();){l=o.c
l=l>=0?new A.T(m+l,n.gD(n)):A.ag(A.bI())
k=A.a([],x)
if(l.a>0)k.push(D.asz)
k.push(new B.aIC(l.b,j))
C.e.n(p,k)}w.push(new A.cx(s.a+" ("+q+")",j,p,16,j))}}w.push(D.aD9)
x=A.Ce(A.dc(w,j,D.auU,j,!1,!1),j,new B.brG(this.a))}return x},
$S:z+2}
B.brG.prototype={
$0(){var x=0,w=A.n(y.v),v,u=this
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v=u.a.aj($.apN())
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
B.brF.prototype={
$1(d){var x=null,w=this.a,v=J.c4(w),u=v.cd(w,0,new B.brC()),t=v.cd(w,0,new B.brD()),s=A.Z(22),r=A.aY(C.bd,C.J,1),q=A.f(A.aD(u,!1),x,x,x,x,C.pV,x,x),p=v.gA(w)
w=v.gA(w)===1?"contrato":"contratos"
w=A.f(""+p+" "+w,x,x,x,x,C.K,x,x)
v=u<=0?0:t/u
p=y.u
return A.x(x,A.w(A.a([D.ci_,q,w,C.af,new A.jQ(v,10,x,x,x),C.af,A.eE(C.bq,A.a([new A.eL("Recebido "+A.aD(t,!1),C.e2,x),new A.eL("Falta "+A.aD(C.k.aa(u-t,0,1/0),!1),C.eh,x)],p),C.n,C.bC,6,6)],p),C.F,C.h,C.i),C.n,x,x,new A.Q(C.u,x,r,s,x,x,C.z),x,x,x,C.d1,x,x,x)},
$S:1583}
B.brC.prototype={
$2(d,e){return d+e.y},
$S:z+1}
B.brD.prototype={
$2(d,e){return d+e.Q},
$S:z+1}
B.bX_.prototype={
$0(){return F.dvQ(this.a,this.b)},
$S:0}
B.c0d.prototype={
$0(){return A.ad(this.a).bR(0,"/partner-requests",null)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bz,[B.cQv,B.cQw,B.cQx,B.cQy,B.cQz,B.brH,B.brF])
w(B.MS,A.eF)
x(A.bQ,[B.brJ,B.brE,B.brG,B.bX_,B.c0d])
x(A.cs,[B.brI,B.brC,B.brD])
x(A.E,[B.aIC,B.aKl])})()
A.bB(b.typeUniverse,JSON.parse('{"MS":{"I":[],"e":[],"h":[]},"aIC":{"E":[],"e":[],"h":[]},"aKl":{"E":[],"e":[],"h":[]}}'))
var y={d:A.B("av<t<hS>>"),D:A.B("r<+(c,t<hS>)>"),x:A.B("r<c>"),u:A.B("r<e>"),A:A.B("dJ"),r:A.B("hS"),v:A.B("~")};(function constants(){var x=a.makeConstList
D.asz=new A.kd(20,null,null,null,C.bd,null)
D.auU=new A.a0(20,12,20,40)
D.aD9=new A.jc("Toca num contrato para ver o valor, o sinal, as condi\xe7\xf5es e falar com o cliente.",16,null)
D.bA5=x(["awaiting_deposit","confirmed","completed","expired"],y.x)
D.bOb=new A.mM("Contratos",null,null,20,!0,null)
D.bVU=new A.bX("Em an\xe1lise",C.ah,C.a_)
D.bVY=new A.bX("Cancelado",C.ah,C.a_)
D.bWf=new A.bX("Expirado",C.ah,C.a_)
D.Nw=new A.a4(1,0.984313725490196,0.9372549019607843,0.8274509803921568,C.H)
D.bWg=new A.bX("Aguarda sinal",D.Nw,C.qL)
D.bWu=new A.bX("Falta o restante",D.Nw,C.qL)
D.c3p=new A.XZ(C.oJ,-0.016,96,null)
D.ccP=new A.D("Quando um cliente aceitar uma proposta tua, o contrato aparece aqui com o valor, as condi\xe7\xf5es e os pagamentos.",null,G.JM,C.a5,null,null,null,null,null,null)
D.ci_=new A.D("CONTRATADO",null,C.aG,null,null,null,null,null,null,null)
D.cjQ=new A.D("Ainda sem contratos",null,C.b0,C.a5,null,null,null,null,null,null)
D.cro=new B.aKl(null)})()};
(a=>{a["ODrxV65f86nFOmPpNL+LgFFtoss="]=a.current})($__dart_deferred_initializers__);