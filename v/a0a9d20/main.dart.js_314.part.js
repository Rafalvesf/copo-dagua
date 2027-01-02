((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dXU(d){var x,w=d.as
A:{if("awaiting_deposit"===w){x=D.bWo
break A}if("confirmed"===w){x=new A.bY("Em vigor",C.jW,$.aJ)
break A}if("completed"===w){x=d.Q+0.009>=d.y?new A.bY("Conclu\xeddo",C.jW,$.aJ):D.bWC
break A}if("cancelled_by_couple"===w||"cancelled_by_partner"===w){x=D.bW5
break A}if("expired"===w){x=D.bWn
break A}x=D.bW1
break A}return x},
dVO(d){var x,w,v,u=J.c3(d),t=u.bQ(d,new B.cQO())
t=A.W(t,t.$ti.i("z.E"))
x=u.bQ(d,new B.cQP())
x=A.W(x,x.$ti.i("z.E"))
w=u.bQ(d,new B.cQQ())
w=A.W(w,w.$ti.i("z.E"))
v=u.bQ(d,new B.cQR())
v=A.W(v,v.$ti.i("z.E"))
u=u.bQ(d,new B.cQS())
u=A.W(u,u.$ti.i("z.E"))
return A.a([new A.T("Aguardam o sinal",t),new A.T("Em vigor",x),new A.T("Conclu\xeddos",w),new A.T("Cancelados",v),new A.T("Outros",u)],y.D)},
dKe(){return new B.MU(null)},
cQO:function cQO(){},
cQP:function cQP(){},
cQQ:function cQQ(){},
cQR:function cQR(){},
cQS:function cQS(){},
MU:function MU(d){this.a=d},
brP:function brP(){},
brO:function brO(d){this.a=d},
brK:function brK(d){this.a=d},
brN:function brN(d){this.a=d},
brM:function brM(d){this.a=d},
brL:function brL(d){this.a=d},
brI:function brI(){},
brJ:function brJ(){},
aIE:function aIE(d,e){this.c=d
this.a=e},
bWY:function bWY(d,e){this.a=d
this.b=e},
aKn:function aKn(d){this.a=d},
c0d:function c0d(d){this.a=d}},D,F,G
J=c[1]
A=c[0]
C=c[2]
E=c[96]
B=a.updateHolder(c[25],B)
D=c[369]
F=c[106]
G=c[232]
B.MU.prototype={
b8(d,e){var x=null,w=e.F($.apM(),y.d)
return A.cw(x,C.bt,A.bL(!0,new A.pa(A.a([A.aA(x,A.aN(d,C.aO,y.A).w.r.b,x),D.bOl],y.u),A.iJ(w,new B.brN(e),new B.brO(e),new B.brP(),!1,!0,!1),x),x,C.a4,!1),!0,x)}}
B.aIE.prototype={
t(d){var x=null,w=this.c,v=B.dXU(w),u=w.y,t=u<=0?0:C.k.aa(w.Q/u,0,1),s=w.c,r=A.U(A.f(s,x,x,x,x,C.Z,x,x),1),q=A.Y(999),p=y.u
q=A.E(A.a([new A.cm(s,44,w.d,!1,!0,x),C.a7,r,A.w(x,A.f(v.a,x,x,x,x,A.aL(x,x,v.c,x,x,x,x,x,x,x,x,12,x,x,C.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.n,x,x,new A.P(v.b,x,x,q,x,x,C.y),x,x,x,C.iD,x,x,x)],p),C.t,C.h,C.i,0,x)
r=A.a([w.r],y.x)
s=w.e
if(s!=null)r.push(A.RR(s))
return A.ax(A.w(x,A.x(A.a([q,C.az,A.f(C.e.Y(r,", "),x,x,x,x,C.J,x,x),C.V,new A.jR(t,5,x,C.bV,x),C.ax,A.f("Recebido "+A.aD(w.Q,!0)+" de "+A.aD(u,!0),x,x,x,x,C.bC,x,x)],p),C.F,C.h,C.i),C.n,C.aw,x,x,x,x,x,x,x,x,x),new B.bWY(d,w),x)}}
B.aKn.prototype={
t(d){return A.c7(new A.M(C.bH,A.x(A.a([D.c3A,C.cX,D.ck4,C.N,D.cd0,C.ba,E.doE("Ver pedidos",new B.c0d(d))],y.u),C.t,C.h,C.I),null),null,null)}}
var z=a.updateTypes(["B(hS)","V(V,hS)","e(t<hS>)"])
B.cQO.prototype={
$1(d){return d.as==="awaiting_deposit"},
$S:z+0}
B.cQP.prototype={
$1(d){var x=d.as
if(x!=="confirmed")x=x==="completed"&&d.Q+0.009<d.y
else x=!0
return x},
$S:z+0}
B.cQQ.prototype={
$1(d){return d.as==="completed"&&d.Q+0.009>=d.y},
$S:z+0}
B.cQR.prototype={
$1(d){var x=d.as
return C.f.aZ(x,"cancelled")||x==="expired"},
$S:z+0}
B.cQS.prototype={
$1(d){var x=d.as
return!C.e.v(D.bAg,x)&&!C.f.aZ(x,"cancelled")},
$S:z+0}
B.brP.prototype={
$0(){return C.hb},
$S:74}
B.brO.prototype={
$2(d,e){return new A.jS("N\xe3o foi poss\xedvel carregar.",new B.brK(this.a),null)},
$S:77}
B.brK.prototype={
$0(){return this.a.ai($.apM())},
$S:0}
B.brN.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(J.dN(d))x=D.crE
else{x=y.u
w=A.a([new A.f7(new B.brL(d),j)],x)
for(v=B.dVO(d),u=y.r,t=0;t<5;++t){s=v[t]
r=s.b
q=J.a7(r)
if(q.gbF(r)){q=q.gA(r)
p=A.a([],x)
for(o=A.d2(r,0,u),n=J.ag(o.a),m=o.b,o=new A.b8(n,m,A.v(o).i("b8<1>"));o.q();){l=o.c
l=l>=0?new A.T(m+l,n.gD(n)):A.ah(A.bI())
k=A.a([],x)
if(l.a>0)k.push(D.asD)
k.push(new B.aIE(l.b,j))
C.e.n(p,k)}w.push(new A.cy(s.a+" ("+q+")",j,p,16,j))}}w.push(D.aDf)
x=A.Ce(A.d9(w,j,D.auZ,j,!1,!1),j,new B.brM(this.a))}return x},
$S:z+2}
B.brM.prototype={
$0(){var x=0,w=A.n(y.v),v,u=this
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v=u.a.ai($.apM())
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
B.brL.prototype={
$1(d){var x=null,w=this.a,v=J.c3(w),u=v.cd(w,0,new B.brI()),t=v.cd(w,0,new B.brJ()),s=A.Y(22),r=A.aY(C.be,C.K,1),q=A.f(A.aD(u,!1),x,x,x,x,C.pY,x,x),p=v.gA(w)
w=v.gA(w)===1?"contrato":"contratos"
w=A.f(""+p+" "+w,x,x,x,x,C.J,x,x)
v=u<=0?0:t/u
p=y.u
return A.w(x,A.x(A.a([D.cie,q,w,C.ad,new A.jR(v,10,x,x,x),C.ad,A.eA(C.bq,A.a([new A.eL("Recebido "+A.aD(t,!1),C.e4,x),new A.eL("Falta "+A.aD(C.k.aa(u-t,0,1/0),!1),C.ej,x)],p),C.n,C.bA,6,6)],p),C.F,C.h,C.i),C.n,x,x,new A.P(C.u,x,r,s,x,x,C.y),x,x,x,C.d2,x,x,x)},
$S:1585}
B.brI.prototype={
$2(d,e){return d+e.y},
$S:z+1}
B.brJ.prototype={
$2(d,e){return d+e.Q},
$S:z+1}
B.bWY.prototype={
$0(){return F.dwc(this.a,this.b)},
$S:0}
B.c0d.prototype={
$0(){return A.ad(this.a).bR(0,"/partner-requests",null)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.by,[B.cQO,B.cQP,B.cQQ,B.cQR,B.cQS,B.brN,B.brL])
w(B.MU,A.eF)
x(A.bP,[B.brP,B.brK,B.brM,B.bWY,B.c0d])
x(A.cr,[B.brO,B.brI,B.brJ])
x(A.F,[B.aIE,B.aKn])})()
A.bA(b.typeUniverse,JSON.parse('{"MU":{"I":[],"e":[],"h":[]},"aIE":{"F":[],"e":[],"h":[]},"aKn":{"F":[],"e":[],"h":[]}}'))
var y={d:A.A("au<t<hS>>"),D:A.A("r<+(c,t<hS>)>"),x:A.A("r<c>"),u:A.A("r<e>"),A:A.A("dF"),r:A.A("hS"),v:A.A("~")};(function constants(){var x=a.makeConstList
D.asD=new A.ke(20,null,null,null,C.be,null)
D.auZ=new A.a_(20,12,20,40)
D.aDf=new A.jc("Toca num contrato para ver o valor, o sinal, as condi\xe7\xf5es e falar com o cliente.",16,null)
D.bAg=x(["awaiting_deposit","confirmed","completed","expired"],y.x)
D.bOl=new A.mM("Contratos",null,null,20,!0,null)
D.bW1=new A.bY("Em an\xe1lise",C.ah,C.a0)
D.bW5=new A.bY("Cancelado",C.ah,C.a0)
D.bWn=new A.bY("Expirado",C.ah,C.a0)
D.NE=new A.a6(1,0.984313725490196,0.9372549019607843,0.8274509803921568,C.H)
D.bWo=new A.bY("Aguarda sinal",D.NE,C.qQ)
D.bWC=new A.bY("Falta o restante",D.NE,C.qQ)
D.c3A=new A.Y_(C.oM,-0.016,96,null)
D.cd0=new A.C("Quando um cliente aceitar uma proposta tua, o contrato aparece aqui com o valor, as condi\xe7\xf5es e os pagamentos.",null,G.JR,C.a5,null,null,null,null,null,null)
D.cie=new A.C("CONTRATADO",null,C.aG,null,null,null,null,null,null,null)
D.ck4=new A.C("Ainda sem contratos",null,C.aZ,C.a5,null,null,null,null,null,null)
D.crE=new B.aKn(null)})()};
(a=>{a["bL9jDUR1COjfw/Se57yNzMGsOL8="]=a.current})($__dart_deferred_initializers__);