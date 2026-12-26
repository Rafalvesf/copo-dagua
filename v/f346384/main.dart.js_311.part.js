((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dP8(d){var x,w=d.as
A:{if("awaiting_deposit"===w){x=D.bUY
break A}if("confirmed"===w){x=new A.bK("Em vigor",C.jL,$.aG)
break A}if("completed"===w){x=d.Q+0.009>=d.y?new A.bK("Conclu\xeddo",C.jL,$.aG):D.bVe
break A}if("cancelled_by_couple"===w||"cancelled_by_partner"===w){x=D.bUB
break A}if("expired"===w){x=D.bUX
break A}x=D.bUx
break A}return x},
dN4(d){var x,w,v,u=J.c0(d),t=u.bP(d,new B.cJA())
t=A.V(t,t.$ti.i("z.E"))
x=u.bP(d,new B.cJB())
x=A.V(x,x.$ti.i("z.E"))
w=u.bP(d,new B.cJC())
w=A.V(w,w.$ti.i("z.E"))
v=u.bP(d,new B.cJD())
v=A.V(v,v.$ti.i("z.E"))
u=u.bP(d,new B.cJE())
u=A.V(u,u.$ti.i("z.E"))
return A.a([new A.T("Aguardam o sinal",t),new A.T("Em vigor",x),new A.T("Conclu\xeddos",w),new A.T("Cancelados",v),new A.T("Outros",u)],y.D)},
dBG(){return new B.LT(null)},
cJA:function cJA(){},
cJB:function cJB(){},
cJC:function cJC(){},
cJD:function cJD(){},
cJE:function cJE(){},
LT:function LT(d){this.a=d},
bnZ:function bnZ(){},
bnY:function bnY(d){this.a=d},
bnU:function bnU(d){this.a=d},
bnX:function bnX(d){this.a=d},
bnW:function bnW(d){this.a=d},
bnV:function bnV(d){this.a=d},
bnS:function bnS(){},
bnT:function bnT(){},
aG1:function aG1(d,e){this.c=d
this.a=e},
bSi:function bSi(d,e){this.a=d
this.b=e},
aHM:function aHM(d){this.a=d},
bWE:function bWE(d){this.a=d}},D,F,G
J=c[1]
A=c[0]
C=c[2]
E=c[96]
B=a.updateHolder(c[25],B)
D=c[355]
F=c[105]
G=c[223]
B.LT.prototype={
b8(d,e){var x=null,w=e.F($.anq(),y.d)
return A.cS(x,C.bt,A.bI(!0,new A.o1(A.a([A.aC(x,A.aP(d,C.b1,y.A).w.r.b,x),D.bN4],y.u),A.i8(w,new B.bnX(e),new B.bnY(e),new B.bnZ(),!1,!0,!1),x),x,C.a0,!1),!0,x)}}
B.aG1.prototype={
t(d){var x=null,w=this.c,v=B.dP8(w),u=w.y,t=u<=0?0:C.l.ad(w.Q/u,0,1),s=w.c,r=A.X(A.h(s,x,x,x,x,C.a3,x,x),1),q=A.a5(999),p=y.u
q=A.H(A.a([new A.cd(s,44,w.d,!1,!0,x),C.a7,r,A.x(x,A.h(v.a,x,x,x,x,A.aM(x,x,v.c,x,x,x,x,x,x,x,x,12,x,x,C.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.q,x,x,new A.R(v.b,x,x,q,x,x,C.z),x,x,x,C.jS,x,x,x)],p),C.u,C.h,C.j,0,x)
r=A.a([w.r],y.x)
s=w.e
if(s!=null)r.push(A.QK(s))
return A.aA(A.x(x,A.w(A.a([q,C.aE,A.h(C.e.Z(r,", "),x,x,x,x,C.J,x,x),C.V,new A.jZ(t,5,x,C.c5,x),C.aB,A.h("Recebido "+A.aI(w.Q,!0)+" de "+A.aI(u,!0),x,x,x,x,C.bu,x,x)],p),C.G,C.h,C.j),C.q,C.at,x,x,x,x,x,x,x,x,x),new B.bSi(d,w),x)}}
B.aHM.prototype={
t(d){return A.c7(new A.N(C.bE,A.w(A.a([D.c1Y,C.dl,D.chY,C.M,D.cb6,C.bm,E.dgv("Ver pedidos",new B.bWE(d))],y.u),C.u,C.h,C.I),null),null,null)}}
var z=a.updateTypes(["C(hN)","U(U,hN)","e(t<hN>)"])
B.cJA.prototype={
$1(d){return d.as==="awaiting_deposit"},
$S:z+0}
B.cJB.prototype={
$1(d){var x=d.as
if(x!=="confirmed")x=x==="completed"&&d.Q+0.009<d.y
else x=!0
return x},
$S:z+0}
B.cJC.prototype={
$1(d){return d.as==="completed"&&d.Q+0.009>=d.y},
$S:z+0}
B.cJD.prototype={
$1(d){var x=d.as
return C.f.b_(x,"cancelled")||x==="expired"},
$S:z+0}
B.cJE.prototype={
$1(d){var x=d.as
return!C.e.u(D.bz1,x)&&!C.f.b_(x,"cancelled")},
$S:z+0}
B.bnZ.prototype={
$0(){return C.fD},
$S:57}
B.bnY.prototype={
$2(d,e){return new A.ji("N\xe3o foi poss\xedvel carregar.",new B.bnU(this.a),null)},
$S:53}
B.bnU.prototype={
$0(){return this.a.ai($.anq())},
$S:0}
B.bnX.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(J.dL(d))x=D.cpd
else{x=y.u
w=A.a([new A.f0(new B.bnV(d),j)],x)
for(v=B.dN4(d),u=y.r,t=0;t<5;++t){s=v[t]
r=s.b
q=J.a7(r)
if(q.gbE(r)){q=q.gA(r)
p=A.a([],x)
for(o=A.d_(r,0,u),n=J.ag(o.a),m=o.b,o=new A.b8(n,m,A.v(o).i("b8<1>"));o.q();){l=o.c
l=l>=0?new A.T(m+l,n.gD(n)):A.ai(A.bE())
k=A.a([],x)
if(l.a>0)k.push(D.arE)
k.push(new B.aG1(l.b,j))
C.e.n(p,k)}w.push(new A.cf(s.a+" ("+q+")",j,p,16,j))}}w.push(D.aCh)
x=A.Bq(A.db(w,j,D.au1,j,!1,!1),j,new B.bnW(this.a))}return x},
$S:z+2}
B.bnW.prototype={
$0(){var x=0,w=A.n(y.v),v,u=this
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v=u.a.ai($.anq())
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
B.bnV.prototype={
$1(d){var x=null,w=this.a,v=J.c0(w),u=v.cg(w,0,new B.bnS()),t=v.cg(w,0,new B.bnT()),s=A.a5(22),r=A.aX(C.bb,1),q=A.h(A.aI(u,!1),x,x,x,x,C.pu,x,x),p=v.gA(w)
w=v.gA(w)===1?"contrato":"contratos"
w=A.h(""+p+" "+w,x,x,x,x,C.J,x,x)
v=u<=0?0:t/u
p=y.u
return A.x(x,A.w(A.a([D.cg5,q,w,C.ae,new A.jZ(v,10,x,x,x),C.ae,A.eB(C.bp,A.a([new A.er("Recebido "+A.aI(t,!1),C.dg,x),new A.er("Falta "+A.aI(C.l.ad(u-t,0,1/0),!1),C.e6,x)],p),C.q,C.bH,6,6)],p),C.G,C.h,C.j),C.q,x,x,new A.R(C.t,x,r,s,x,x,C.z),x,x,x,C.cM,x,x,x)},
$S:1554}
B.bnS.prototype={
$2(d,e){return d+e.y},
$S:z+1}
B.bnT.prototype={
$2(d,e){return d+e.Q},
$S:z+1}
B.bSi.prototype={
$0(){return F.dnX(this.a,this.b)},
$S:0}
B.bWE.prototype={
$0(){return A.af(this.a).bR(0,"/partner-requests",null)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bx,[B.cJA,B.cJB,B.cJC,B.cJD,B.cJE,B.bnX,B.bnV])
w(B.LT,A.eR)
x(A.bR,[B.bnZ,B.bnU,B.bnW,B.bSi,B.bWE])
x(A.cz,[B.bnY,B.bnS,B.bnT])
x(A.F,[B.aG1,B.aHM])})()
A.bC(b.typeUniverse,JSON.parse('{"LT":{"I":[],"e":[],"f":[]},"aG1":{"F":[],"e":[],"f":[]},"aHM":{"F":[],"e":[],"f":[]}}'))
var y={d:A.A("av<t<hN>>"),D:A.A("r<+(c,t<hN>)>"),x:A.A("r<c>"),u:A.A("r<e>"),A:A.A("dI"),r:A.A("hN"),v:A.A("~")};(function constants(){var x=a.makeConstList
D.arE=new A.k2(20,null,null,null,C.bb,null)
D.au1=new A.Y(20,12,20,40)
D.aCh=new A.id("Toca num contrato para ver o valor, o sinal, as condi\xe7\xf5es e falar com o cliente.",16,null)
D.bz1=x(["awaiting_deposit","confirmed","completed","expired"],y.x)
D.bN4=new A.m_("Contratos",null,!0,null,20,!0,null)
D.bUx=new A.bK("Em an\xe1lise",C.ai,C.a_)
D.bUB=new A.bK("Cancelado",C.ai,C.a_)
D.bUX=new A.bK("Expirado",C.ai,C.a_)
D.Mu=new A.a_(1,0.984313725490196,0.9372549019607843,0.8274509803921568,C.B)
D.bUY=new A.bK("Aguarda sinal",D.Mu,C.uI)
D.bVe=new A.bK("Falta o restante",D.Mu,C.uI)
D.c1Y=new A.WP(C.or,-0.016,96,null)
D.cb6=new A.D("Quando um cliente aceitar uma proposta tua, o contrato aparece aqui com o valor, as condi\xe7\xf5es e os pagamentos.",null,G.IU,C.a4,null,null,null,null,null,null)
D.cg5=new A.D("CONTRATADO",null,C.aH,null,null,null,null,null,null,null)
D.chY=new A.D("Ainda sem contratos",null,C.b_,C.a4,null,null,null,null,null,null)
D.cpd=new B.aHM(null)})()};
(a=>{a["YYL2y5DJsOqCehFj0xVwvicBtJ8="]=a.current})($__dart_deferred_initializers__);