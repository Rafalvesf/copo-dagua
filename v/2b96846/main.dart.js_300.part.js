((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dQD(d){var x,w=d.as
A:{if("awaiting_deposit"===w){x=D.bUW
break A}if("confirmed"===w){x=new A.c_("Em vigor",C.jO,$.aI)
break A}if("completed"===w){x=d.Q+0.009>=d.y?new A.c_("Conclu\xeddo",C.jO,$.aI):D.bV9
break A}if("cancelled_by_couple"===w||"cancelled_by_partner"===w){x=D.bUD
break A}if("expired"===w){x=D.bUV
break A}x=D.bUz
break A}return x},
dOy(d){var x,w,v,u=J.c1(d),t=u.bS(d,new B.cKI())
t=A.W(t,t.$ti.i("z.E"))
x=u.bS(d,new B.cKJ())
x=A.W(x,x.$ti.i("z.E"))
w=u.bS(d,new B.cKK())
w=A.W(w,w.$ti.i("z.E"))
v=u.bS(d,new B.cKL())
v=A.W(v,v.$ti.i("z.E"))
u=u.bS(d,new B.cKM())
u=A.W(u,u.$ti.i("z.E"))
return A.a([new A.T("Aguardam o sinal",t),new A.T("Em vigor",x),new A.T("Conclu\xeddos",w),new A.T("Cancelados",v),new A.T("Outros",u)],y.D)},
dD7(){return new B.M3(null)},
cKI:function cKI(){},
cKJ:function cKJ(){},
cKK:function cKK(){},
cKL:function cKL(){},
cKM:function cKM(){},
M3:function M3(d){this.a=d},
bos:function bos(){},
bor:function bor(d){this.a=d},
bon:function bon(d){this.a=d},
boq:function boq(d){this.a=d},
bop:function bop(d){this.a=d},
boo:function boo(d){this.a=d},
bol:function bol(){},
bom:function bom(){},
aGB:function aGB(d,e){this.c=d
this.a=e},
bSS:function bSS(d,e){this.a=d
this.b=e},
aIm:function aIm(d){this.a=d},
bXb:function bXb(d){this.a=d}},D,F,G
J=c[1]
A=c[0]
C=c[2]
E=c[94]
B=a.updateHolder(c[25],B)
D=c[349]
F=c[103]
G=c[220]
B.M3.prototype={
ba(d,e){var x=null,w=e.F($.ao1(),y.d)
return A.cr(x,C.bs,A.bJ(!0,new A.oP(A.a([A.aB(x,A.aO(d,C.aU,y.A).w.r.b,x),D.bMT],y.u),A.i8(w,new B.boq(e),new B.bor(e),new B.bos(),!1,!0,!1),x),x,C.a3,!1),!0,x)}}
B.aGB.prototype={
t(d){var x=null,w=this.c,v=B.dQD(w),u=w.y,t=u<=0?0:C.l.ad(w.Q/u,0,1),s=w.c,r=A.V(A.f(s,x,x,x,x,C.a0,x,x),1),q=A.a2(999),p=y.u
q=A.F(A.a([new A.cf(s,44,w.d,!1,!0,x),C.a7,r,A.x(x,A.f(v.a,x,x,x,x,A.aJ(x,x,v.c,x,x,x,x,x,x,x,x,12,x,x,C.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.p,x,x,new A.R(v.b,x,x,q,x,x,C.z),x,x,x,C.iw,x,x,x)],p),C.t,C.h,C.j,0,x)
r=A.a([w.r],y.x)
s=w.e
if(s!=null)r.push(A.R_(s))
return A.az(A.x(x,A.w(A.a([q,C.aB,A.f(C.e.Y(r,", "),x,x,x,x,C.J,x,x),C.T,new A.jG(t,5,x,C.ca,x),C.ax,A.f("Recebido "+A.aD(w.Q,!0)+" de "+A.aD(u,!0),x,x,x,x,C.by,x,x)],p),C.G,C.h,C.j),C.p,C.av,x,x,x,x,x,x,x,x,x),new B.bSS(d,w),x)}}
B.aIm.prototype={
t(d){return A.c2(new A.N(C.bL,A.w(A.a([D.c22,C.d_,D.cim,C.M,D.cbm,C.bg,E.dhT("Ver pedidos",new B.bXb(d))],y.u),C.t,C.h,C.I),null),null,null)}}
var z=a.updateTypes(["B(hN)","U(U,hN)","e(t<hN>)"])
B.cKI.prototype={
$1(d){return d.as==="awaiting_deposit"},
$S:z+0}
B.cKJ.prototype={
$1(d){var x=d.as
if(x!=="confirmed")x=x==="completed"&&d.Q+0.009<d.y
else x=!0
return x},
$S:z+0}
B.cKK.prototype={
$1(d){return d.as==="completed"&&d.Q+0.009>=d.y},
$S:z+0}
B.cKL.prototype={
$1(d){var x=d.as
return C.f.b0(x,"cancelled")||x==="expired"},
$S:z+0}
B.cKM.prototype={
$1(d){var x=d.as
return!C.e.v(D.byW,x)&&!C.f.b0(x,"cancelled")},
$S:z+0}
B.bos.prototype={
$0(){return C.h2},
$S:71}
B.bor.prototype={
$2(d,e){return new A.jj("N\xe3o foi poss\xedvel carregar.",new B.bon(this.a),null)},
$S:67}
B.bon.prototype={
$0(){return this.a.ah($.ao1())},
$S:0}
B.boq.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(J.dw(d))x=D.cpQ
else{x=y.u
w=A.a([new A.f1(new B.boo(d),j)],x)
for(v=B.dOy(d),u=y.r,t=0;t<5;++t){s=v[t]
r=s.b
q=J.a7(r)
if(q.gbE(r)){q=q.gA(r)
p=A.a([],x)
for(o=A.cZ(r,0,u),n=J.ag(o.a),m=o.b,o=new A.b9(n,m,A.v(o).i("b9<1>"));o.q();){l=o.c
l=l>=0?new A.T(m+l,n.gD(n)):A.ai(A.bF())
k=A.a([],x)
if(l.a>0)k.push(D.aru)
k.push(new B.aGB(l.b,j))
C.e.m(p,k)}w.push(new A.cv(s.a+" ("+q+")",j,p,16,j))}}w.push(D.aC7)
x=A.Bz(A.d6(w,j,D.atR,j,!1,!1),j,new B.bop(this.a))}return x},
$S:z+2}
B.bop.prototype={
$0(){var x=0,w=A.n(y.v),v,u=this
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v=u.a.ah($.ao1())
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
B.boo.prototype={
$1(d){var x=null,w=this.a,v=J.c1(w),u=v.cf(w,0,new B.bol()),t=v.cf(w,0,new B.bom()),s=A.a2(22),r=A.aX(C.bf,1),q=A.f(A.aD(u,!1),x,x,x,x,C.px,x,x),p=v.gA(w)
w=v.gA(w)===1?"contrato":"contratos"
w=A.f(""+p+" "+w,x,x,x,x,C.J,x,x)
v=u<=0?0:t/u
p=y.u
return A.x(x,A.w(A.a([D.cgw,q,w,C.ac,new A.jG(v,10,x,x,x),C.ac,A.ex(C.bq,A.a([new A.eD("Recebido "+A.aD(t,!1),C.dZ,x),new A.eD("Falta "+A.aD(C.l.ad(u-t,0,1/0),!1),C.eb,x)],p),C.p,C.bz,6,6)],p),C.G,C.h,C.j),C.p,x,x,new A.R(C.u,x,r,s,x,x,C.z),x,x,x,C.cO,x,x,x)},
$S:1566}
B.bol.prototype={
$2(d,e){return d+e.y},
$S:z+1}
B.bom.prototype={
$2(d,e){return d+e.Q},
$S:z+1}
B.bSS.prototype={
$0(){return F.dpk(this.a,this.b)},
$S:0}
B.bXb.prototype={
$0(){return A.af(this.a).bP(0,"/partner-requests",null)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bz,[B.cKI,B.cKJ,B.cKK,B.cKL,B.cKM,B.boq,B.boo])
w(B.M3,A.eT)
x(A.bQ,[B.bos,B.bon,B.bop,B.bSS,B.bXb])
x(A.cy,[B.bor,B.bol,B.bom])
x(A.G,[B.aGB,B.aIm])})()
A.bD(b.typeUniverse,JSON.parse('{"M3":{"I":[],"e":[],"h":[]},"aGB":{"G":[],"e":[],"h":[]},"aIm":{"G":[],"e":[],"h":[]}}'))
var y={d:A.D("au<t<hN>>"),D:A.D("r<+(c,t<hN>)>"),x:A.D("r<c>"),u:A.D("r<e>"),A:A.D("dK"),r:A.D("hN"),v:A.D("~")};(function constants(){var x=a.makeConstList
D.aru=new A.k1(20,null,null,null,C.bf,null)
D.atR=new A.Y(20,12,20,40)
D.aC7=new A.j5("Toca num contrato para ver o valor, o sinal, as condi\xe7\xf5es e falar com o cliente.",16,null)
D.byW=x(["awaiting_deposit","confirmed","completed","expired"],y.x)
D.bMT=new A.mt("Contratos",null,null,20,!0,null)
D.bUz=new A.c_("Em an\xe1lise",C.ah,C.Z)
D.bUD=new A.c_("Cancelado",C.ah,C.Z)
D.bUV=new A.c_("Expirado",C.ah,C.Z)
D.MJ=new A.a3(1,0.984313725490196,0.9372549019607843,0.8274509803921568,C.F)
D.bUW=new A.c_("Aguarda sinal",D.MJ,C.qn)
D.bV9=new A.c_("Falta o restante",D.MJ,C.qn)
D.c22=new A.X6(C.oq,-0.016,96,null)
D.cbm=new A.C("Quando um cliente aceitar uma proposta tua, o contrato aparece aqui com o valor, as condi\xe7\xf5es e os pagamentos.",null,G.J_,C.a4,null,null,null,null,null,null)
D.cgw=new A.C("CONTRATADO",null,C.aI,null,null,null,null,null,null,null)
D.cim=new A.C("Ainda sem contratos",null,C.b1,C.a4,null,null,null,null,null,null)
D.cpQ=new B.aIm(null)})()};
(a=>{a["Mcp1J6sErmhdlc1LmacL1J8L/E8="]=a.current})($__dart_deferred_initializers__);