((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dXb(d){var x,w=d.as
A:{if("awaiting_deposit"===w){x=D.bWh
break A}if("confirmed"===w){x=new A.bX("Em vigor",C.jT,$.aJ)
break A}if("completed"===w){x=d.Q+0.009>=d.y?new A.bX("Conclu\xeddo",C.jT,$.aJ):D.bWv
break A}if("cancelled_by_couple"===w||"cancelled_by_partner"===w){x=D.bVZ
break A}if("expired"===w){x=D.bWg
break A}x=D.bVV
break A}return x},
dV5(d){var x,w,v,u=J.c3(d),t=u.bQ(d,new B.cQc())
t=A.W(t,t.$ti.i("z.E"))
x=u.bQ(d,new B.cQd())
x=A.W(x,x.$ti.i("z.E"))
w=u.bQ(d,new B.cQe())
w=A.W(w,w.$ti.i("z.E"))
v=u.bQ(d,new B.cQf())
v=A.W(v,v.$ti.i("z.E"))
u=u.bQ(d,new B.cQg())
u=A.W(u,u.$ti.i("z.E"))
return A.a([new A.T("Aguardam o sinal",t),new A.T("Em vigor",x),new A.T("Conclu\xeddos",w),new A.T("Cancelados",v),new A.T("Outros",u)],y.D)},
dJy(){return new B.MS(null)},
cQc:function cQc(){},
cQd:function cQd(){},
cQe:function cQe(){},
cQf:function cQf(){},
cQg:function cQg(){},
MS:function MS(d){this.a=d},
brD:function brD(){},
brC:function brC(d){this.a=d},
bry:function bry(d){this.a=d},
brB:function brB(d){this.a=d},
brA:function brA(d){this.a=d},
brz:function brz(d){this.a=d},
brw:function brw(){},
brx:function brx(){},
aIv:function aIv(d,e){this.c=d
this.a=e},
bWU:function bWU(d,e){this.a=d
this.b=e},
aKe:function aKe(d){this.a=d},
c07:function c07(d){this.a=d}},D,F,G
J=c[1]
A=c[0]
C=c[2]
E=c[97]
B=a.updateHolder(c[25],B)
D=c[368]
F=c[107]
G=c[230]
B.MS.prototype={
bb(d,e){var x=null,w=e.F($.apI(),y.d)
return A.cv(x,C.bt,A.bK(!0,new A.p5(A.a([A.az(x,A.aN(d,C.aT,y.A).w.r.b,x),D.bOc],y.u),A.iv(w,new B.brB(e),new B.brC(e),new B.brD(),!1,!0,!1),x),x,C.a4,!1),!0,x)}}
B.aIv.prototype={
t(d){var x=null,w=this.c,v=B.dXb(w),u=w.y,t=u<=0?0:C.k.aa(w.Q/u,0,1),s=w.c,r=A.V(A.f(s,x,x,x,x,C.a1,x,x),1),q=A.a0(999),p=y.u
q=A.G(A.a([new A.cn(s,44,w.d,!1,!0,x),C.a7,r,A.x(x,A.f(v.a,x,x,x,x,A.aK(x,x,v.c,x,x,x,x,x,x,x,x,12,x,x,C.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.n,x,x,new A.Q(v.b,x,x,q,x,x,C.z),x,x,x,C.iA,x,x,x)],p),C.t,C.h,C.i,0,x)
r=A.a([w.r],y.x)
s=w.e
if(s!=null)r.push(A.RN(s))
return A.ax(A.x(x,A.w(A.a([q,C.aB,A.f(C.e.a_(r,", "),x,x,x,x,C.K,x,x),C.V,new A.jQ(t,5,x,C.bV,x),C.ay,A.f("Recebido "+A.aD(w.Q,!0)+" de "+A.aD(u,!0),x,x,x,x,C.bA,x,x)],p),C.F,C.h,C.i),C.n,C.aw,x,x,x,x,x,x,x,x,x),new B.bWU(d,w),x)}}
B.aKe.prototype={
t(d){return A.c7(new A.M(C.bL,A.w(A.a([D.c3q,C.cV,D.cjQ,C.N,D.ccP,C.bd,E.dnX("Ver pedidos",new B.c07(d))],y.u),C.t,C.h,C.I),null),null,null)}}
var z=a.updateTypes(["A(hS)","U(U,hS)","e(t<hS>)"])
B.cQc.prototype={
$1(d){return d.as==="awaiting_deposit"},
$S:z+0}
B.cQd.prototype={
$1(d){var x=d.as
if(x!=="confirmed")x=x==="completed"&&d.Q+0.009<d.y
else x=!0
return x},
$S:z+0}
B.cQe.prototype={
$1(d){return d.as==="completed"&&d.Q+0.009>=d.y},
$S:z+0}
B.cQf.prototype={
$1(d){var x=d.as
return C.f.aZ(x,"cancelled")||x==="expired"},
$S:z+0}
B.cQg.prototype={
$1(d){var x=d.as
return!C.e.v(D.bA6,x)&&!C.f.aZ(x,"cancelled")},
$S:z+0}
B.brD.prototype={
$0(){return C.h8},
$S:73}
B.brC.prototype={
$2(d,e){return new A.jR("N\xe3o foi poss\xedvel carregar.",new B.bry(this.a),null)},
$S:74}
B.bry.prototype={
$0(){return this.a.aj($.apI())},
$S:0}
B.brB.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(J.dM(d))x=D.cro
else{x=y.u
w=A.a([new A.f6(new B.brz(d),j)],x)
for(v=B.dV5(d),u=y.r,t=0;t<5;++t){s=v[t]
r=s.b
q=J.a7(r)
if(q.gbF(r)){q=q.gA(r)
p=A.a([],x)
for(o=A.d1(r,0,u),n=J.ah(o.a),m=o.b,o=new A.ba(n,m,A.v(o).i("ba<1>"));o.q();){l=o.c
l=l>=0?new A.T(m+l,n.gD(n)):A.ag(A.bI())
k=A.a([],x)
if(l.a>0)k.push(D.asA)
k.push(new B.aIv(l.b,j))
C.e.n(p,k)}w.push(new A.cx(s.a+" ("+q+")",j,p,16,j))}}w.push(D.aDa)
x=A.Cd(A.dc(w,j,D.auV,j,!1,!1),j,new B.brA(this.a))}return x},
$S:z+2}
B.brA.prototype={
$0(){var x=0,w=A.n(y.v),v,u=this
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v=u.a.aj($.apI())
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
B.brz.prototype={
$1(d){var x=null,w=this.a,v=J.c3(w),u=v.cd(w,0,new B.brw()),t=v.cd(w,0,new B.brx()),s=A.a0(22),r=A.aY(C.bg,C.J,1),q=A.f(A.aD(u,!1),x,x,x,x,C.pT,x,x),p=v.gA(w)
w=v.gA(w)===1?"contrato":"contratos"
w=A.f(""+p+" "+w,x,x,x,x,C.K,x,x)
v=u<=0?0:t/u
p=y.u
return A.x(x,A.w(A.a([D.ci_,q,w,C.af,new A.jQ(v,10,x,x,x),C.af,A.eE(C.bq,A.a([new A.eL("Recebido "+A.aD(t,!1),C.e1,x),new A.eL("Falta "+A.aD(C.k.aa(u-t,0,1/0),!1),C.eg,x)],p),C.n,C.bB,6,6)],p),C.F,C.h,C.i),C.n,x,x,new A.Q(C.u,x,r,s,x,x,C.z),x,x,x,C.d0,x,x,x)},
$S:1583}
B.brw.prototype={
$2(d,e){return d+e.y},
$S:z+1}
B.brx.prototype={
$2(d,e){return d+e.Q},
$S:z+1}
B.bWU.prototype={
$0(){return F.dvu(this.a,this.b)},
$S:0}
B.c07.prototype={
$0(){return A.ad(this.a).bR(0,"/partner-requests",null)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bA,[B.cQc,B.cQd,B.cQe,B.cQf,B.cQg,B.brB,B.brz])
w(B.MS,A.eF)
x(A.bQ,[B.brD,B.bry,B.brA,B.bWU,B.c07])
x(A.cs,[B.brC,B.brw,B.brx])
x(A.E,[B.aIv,B.aKe])})()
A.bz(b.typeUniverse,JSON.parse('{"MS":{"I":[],"e":[],"h":[]},"aIv":{"E":[],"e":[],"h":[]},"aKe":{"E":[],"e":[],"h":[]}}'))
var y={d:A.B("av<t<hS>>"),D:A.B("r<+(c,t<hS>)>"),x:A.B("r<c>"),u:A.B("r<e>"),A:A.B("dI"),r:A.B("hS"),v:A.B("~")};(function constants(){var x=a.makeConstList
D.asA=new A.kd(20,null,null,null,C.bg,null)
D.auV=new A.Z(20,12,20,40)
D.aDa=new A.jc("Toca num contrato para ver o valor, o sinal, as condi\xe7\xf5es e falar com o cliente.",16,null)
D.bA6=x(["awaiting_deposit","confirmed","completed","expired"],y.x)
D.bOc=new A.mM("Contratos",null,null,20,!0,null)
D.bVV=new A.bX("Em an\xe1lise",C.ah,C.a_)
D.bVZ=new A.bX("Cancelado",C.ah,C.a_)
D.bWg=new A.bX("Expirado",C.ah,C.a_)
D.Nw=new A.a4(1,0.984313725490196,0.9372549019607843,0.8274509803921568,C.H)
D.bWh=new A.bX("Aguarda sinal",D.Nw,C.qJ)
D.bWv=new A.bX("Falta o restante",D.Nw,C.qJ)
D.c3q=new A.XX(C.oH,-0.016,96,null)
D.ccP=new A.D("Quando um cliente aceitar uma proposta tua, o contrato aparece aqui com o valor, as condi\xe7\xf5es e os pagamentos.",null,G.JM,C.a5,null,null,null,null,null,null)
D.ci_=new A.D("CONTRATADO",null,C.aG,null,null,null,null,null,null,null)
D.cjQ=new A.D("Ainda sem contratos",null,C.b0,C.a5,null,null,null,null,null,null)
D.cro=new B.aKe(null)})()};
(a=>{a["/qlhAM0MGeXkigK9QdcUO2JzTM4="]=a.current})($__dart_deferred_initializers__);