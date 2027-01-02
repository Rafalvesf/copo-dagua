((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dXQ(d){var x,w=d.as
A:{if("awaiting_deposit"===w){x=D.bWo
break A}if("confirmed"===w){x=new A.bY("Em vigor",C.jW,$.aJ)
break A}if("completed"===w){x=d.Q+0.009>=d.y?new A.bY("Conclu\xeddo",C.jW,$.aJ):D.bWC
break A}if("cancelled_by_couple"===w||"cancelled_by_partner"===w){x=D.bW5
break A}if("expired"===w){x=D.bWn
break A}x=D.bW1
break A}return x},
dVK(d){var x,w,v,u=J.c4(d),t=u.bQ(d,new B.cQK())
t=A.W(t,t.$ti.i("z.E"))
x=u.bQ(d,new B.cQL())
x=A.W(x,x.$ti.i("z.E"))
w=u.bQ(d,new B.cQM())
w=A.W(w,w.$ti.i("z.E"))
v=u.bQ(d,new B.cQN())
v=A.W(v,v.$ti.i("z.E"))
u=u.bQ(d,new B.cQO())
u=A.W(u,u.$ti.i("z.E"))
return A.a([new A.T("Aguardam o sinal",t),new A.T("Em vigor",x),new A.T("Conclu\xeddos",w),new A.T("Cancelados",v),new A.T("Outros",u)],y.D)},
dKa(){return new B.MU(null)},
cQK:function cQK(){},
cQL:function cQL(){},
cQM:function cQM(){},
cQN:function cQN(){},
cQO:function cQO(){},
MU:function MU(d){this.a=d},
brO:function brO(){},
brN:function brN(d){this.a=d},
brJ:function brJ(d){this.a=d},
brM:function brM(d){this.a=d},
brL:function brL(d){this.a=d},
brK:function brK(d){this.a=d},
brH:function brH(){},
brI:function brI(){},
aIF:function aIF(d,e){this.c=d
this.a=e},
bWX:function bWX(d,e){this.a=d
this.b=e},
aKo:function aKo(d){this.a=d},
c0c:function c0c(d){this.a=d}},D,F,G
J=c[1]
A=c[0]
C=c[2]
E=c[96]
B=a.updateHolder(c[25],B)
D=c[370]
F=c[106]
G=c[232]
B.MU.prototype={
ba(d,e){var x=null,w=e.F($.apN(),y.d)
return A.cw(x,C.bt,A.bL(!0,new A.p9(A.a([A.aA(x,A.aN(d,C.aR,y.A).w.r.b,x),D.bOj],y.u),A.iJ(w,new B.brM(e),new B.brN(e),new B.brO(),!1,!0,!1),x),x,C.a4,!1),!0,x)}}
B.aIF.prototype={
t(d){var x=null,w=this.c,v=B.dXQ(w),u=w.y,t=u<=0?0:C.k.aa(w.Q/u,0,1),s=w.c,r=A.V(A.f(s,x,x,x,x,C.Z,x,x),1),q=A.Z(999),p=y.u
q=A.E(A.a([new A.cn(s,44,w.d,!1,!0,x),C.a7,r,A.w(x,A.f(v.a,x,x,x,x,A.aL(x,x,v.c,x,x,x,x,x,x,x,x,12,x,x,C.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.n,x,x,new A.P(v.b,x,x,q,x,x,C.y),x,x,x,C.iD,x,x,x)],p),C.t,C.h,C.i,0,x)
r=A.a([w.r],y.x)
s=w.e
if(s!=null)r.push(A.RQ(s))
return A.ax(A.w(x,A.x(A.a([q,C.az,A.f(C.e.Y(r,", "),x,x,x,x,C.J,x,x),C.V,new A.jR(t,5,x,C.bV,x),C.ax,A.f("Recebido "+A.aD(w.Q,!0)+" de "+A.aD(u,!0),x,x,x,x,C.bC,x,x)],p),C.F,C.h,C.i),C.n,C.aw,x,x,x,x,x,x,x,x,x),new B.bWX(d,w),x)}}
B.aKo.prototype={
t(d){return A.c7(new A.M(C.bH,A.x(A.a([D.c3y,C.cX,D.ck3,C.N,D.cd_,C.bc,E.doz("Ver pedidos",new B.c0c(d))],y.u),C.t,C.h,C.I),null),null,null)}}
var z=a.updateTypes(["B(hS)","U(U,hS)","e(t<hS>)"])
B.cQK.prototype={
$1(d){return d.as==="awaiting_deposit"},
$S:z+0}
B.cQL.prototype={
$1(d){var x=d.as
if(x!=="confirmed")x=x==="completed"&&d.Q+0.009<d.y
else x=!0
return x},
$S:z+0}
B.cQM.prototype={
$1(d){return d.as==="completed"&&d.Q+0.009>=d.y},
$S:z+0}
B.cQN.prototype={
$1(d){var x=d.as
return C.f.aZ(x,"cancelled")||x==="expired"},
$S:z+0}
B.cQO.prototype={
$1(d){var x=d.as
return!C.e.v(D.bAe,x)&&!C.f.aZ(x,"cancelled")},
$S:z+0}
B.brO.prototype={
$0(){return C.ha},
$S:75}
B.brN.prototype={
$2(d,e){return new A.jS("N\xe3o foi poss\xedvel carregar.",new B.brJ(this.a),null)},
$S:73}
B.brJ.prototype={
$0(){return this.a.ah($.apN())},
$S:0}
B.brM.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(J.dN(d))x=D.crD
else{x=y.u
w=A.a([new A.f7(new B.brK(d),j)],x)
for(v=B.dVK(d),u=y.r,t=0;t<5;++t){s=v[t]
r=s.b
q=J.a7(r)
if(q.gbF(r)){q=q.gA(r)
p=A.a([],x)
for(o=A.d2(r,0,u),n=J.ag(o.a),m=o.b,o=new A.b8(n,m,A.v(o).i("b8<1>"));o.q();){l=o.c
l=l>=0?new A.T(m+l,n.gD(n)):A.ah(A.bI())
k=A.a([],x)
if(l.a>0)k.push(D.asz)
k.push(new B.aIF(l.b,j))
C.e.n(p,k)}w.push(new A.cy(s.a+" ("+q+")",j,p,16,j))}}w.push(D.aDc)
x=A.Cf(A.d9(w,j,D.auW,j,!1,!1),j,new B.brL(this.a))}return x},
$S:z+2}
B.brL.prototype={
$0(){var x=0,w=A.n(y.v),v,u=this
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v=u.a.ah($.apN())
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
B.brK.prototype={
$1(d){var x=null,w=this.a,v=J.c4(w),u=v.cd(w,0,new B.brH()),t=v.cd(w,0,new B.brI()),s=A.Z(22),r=A.aY(C.be,C.K,1),q=A.f(A.aD(u,!1),x,x,x,x,C.pX,x,x),p=v.gA(w)
w=v.gA(w)===1?"contrato":"contratos"
w=A.f(""+p+" "+w,x,x,x,x,C.J,x,x)
v=u<=0?0:t/u
p=y.u
return A.w(x,A.x(A.a([D.cid,q,w,C.af,new A.jR(v,10,x,x,x),C.af,A.eA(C.bq,A.a([new A.eL("Recebido "+A.aD(t,!1),C.e4,x),new A.eL("Falta "+A.aD(C.k.aa(u-t,0,1/0),!1),C.ej,x)],p),C.n,C.bA,6,6)],p),C.F,C.h,C.i),C.n,x,x,new A.P(C.u,x,r,s,x,x,C.y),x,x,x,C.d2,x,x,x)},
$S:1583}
B.brH.prototype={
$2(d,e){return d+e.y},
$S:z+1}
B.brI.prototype={
$2(d,e){return d+e.Q},
$S:z+1}
B.bWX.prototype={
$0(){return F.dw7(this.a,this.b)},
$S:0}
B.c0c.prototype={
$0(){return A.ad(this.a).bR(0,"/partner-requests",null)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bz,[B.cQK,B.cQL,B.cQM,B.cQN,B.cQO,B.brM,B.brK])
w(B.MU,A.eF)
x(A.bP,[B.brO,B.brJ,B.brL,B.bWX,B.c0c])
x(A.cr,[B.brN,B.brH,B.brI])
x(A.F,[B.aIF,B.aKo])})()
A.bx(b.typeUniverse,JSON.parse('{"MU":{"I":[],"e":[],"h":[]},"aIF":{"F":[],"e":[],"h":[]},"aKo":{"F":[],"e":[],"h":[]}}'))
var y={d:A.A("au<t<hS>>"),D:A.A("r<+(c,t<hS>)>"),x:A.A("r<c>"),u:A.A("r<e>"),A:A.A("dJ"),r:A.A("hS"),v:A.A("~")};(function constants(){var x=a.makeConstList
D.asz=new A.ke(20,null,null,null,C.be,null)
D.auW=new A.a_(20,12,20,40)
D.aDc=new A.jc("Toca num contrato para ver o valor, o sinal, as condi\xe7\xf5es e falar com o cliente.",16,null)
D.bAe=x(["awaiting_deposit","confirmed","completed","expired"],y.x)
D.bOj=new A.mM("Contratos",null,null,20,!0,null)
D.bW1=new A.bY("Em an\xe1lise",C.ah,C.a0)
D.bW5=new A.bY("Cancelado",C.ah,C.a0)
D.bWn=new A.bY("Expirado",C.ah,C.a0)
D.NF=new A.a6(1,0.984313725490196,0.9372549019607843,0.8274509803921568,C.H)
D.bWo=new A.bY("Aguarda sinal",D.NF,C.qO)
D.bWC=new A.bY("Falta o restante",D.NF,C.qO)
D.c3y=new A.Y_(C.oM,-0.016,96,null)
D.cd_=new A.C("Quando um cliente aceitar uma proposta tua, o contrato aparece aqui com o valor, as condi\xe7\xf5es e os pagamentos.",null,G.JT,C.a5,null,null,null,null,null,null)
D.cid=new A.C("CONTRATADO",null,C.aF,null,null,null,null,null,null,null)
D.ck3=new A.C("Ainda sem contratos",null,C.aZ,C.a5,null,null,null,null,null,null)
D.crD=new B.aKo(null)})()};
(a=>{a["W7PZbODjs6iZQsV7fupZiFHzALY="]=a.current})($__dart_deferred_initializers__);