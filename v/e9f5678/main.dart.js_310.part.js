((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dP8(d){var x,w=d.as
A:{if("awaiting_deposit"===w){x=D.bUn
break A}if("confirmed"===w){x=new A.bQ("Em vigor",C.jM,$.aH)
break A}if("completed"===w){x=d.Q+0.009>=d.y?new A.bQ("Conclu\xeddo",C.jM,$.aH):D.bUD
break A}if("cancelled_by_couple"===w||"cancelled_by_partner"===w){x=D.bU3
break A}if("expired"===w){x=D.bUm
break A}x=D.bU_
break A}return x},
dN4(d){var x,w,v,u=J.c0(d),t=u.bP(d,new B.cJB())
t=A.V(t,t.$ti.i("z.E"))
x=u.bP(d,new B.cJC())
x=A.V(x,x.$ti.i("z.E"))
w=u.bP(d,new B.cJD())
w=A.V(w,w.$ti.i("z.E"))
v=u.bP(d,new B.cJE())
v=A.V(v,v.$ti.i("z.E"))
u=u.bP(d,new B.cJF())
u=A.V(u,u.$ti.i("z.E"))
return A.a([new A.T("Aguardam o sinal",t),new A.T("Em vigor",x),new A.T("Conclu\xeddos",w),new A.T("Cancelados",v),new A.T("Outros",u)],y.D)},
dBG(){return new B.LS(null)},
cJB:function cJB(){},
cJC:function cJC(){},
cJD:function cJD(){},
cJE:function cJE(){},
cJF:function cJF(){},
LS:function LS(d){this.a=d},
bnY:function bnY(){},
bnX:function bnX(d){this.a=d},
bnT:function bnT(d){this.a=d},
bnW:function bnW(d){this.a=d},
bnV:function bnV(d){this.a=d},
bnU:function bnU(d){this.a=d},
bnR:function bnR(){},
bnS:function bnS(){},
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
G=c[222]
B.LS.prototype={
b8(d,e){var x=null,w=e.F($.anq(),y.d)
return A.cP(x,C.bt,A.bI(!0,new A.oM(A.a([A.aA(x,A.aO(d,C.aW,y.A).w.r.b,x),D.bMo],y.u),A.i8(w,new B.bnW(e),new B.bnX(e),new B.bnY(),!1,!0,!1),x),x,C.a0,!1),!0,x)}}
B.aG1.prototype={
t(d){var x=null,w=this.c,v=B.dP8(w),u=w.y,t=u<=0?0:C.l.ad(w.Q/u,0,1),s=w.c,r=A.X(A.h(s,x,x,x,x,C.a3,x,x),1),q=A.a5(999),p=y.u
q=A.H(A.a([new A.cc(s,44,w.d,!1,!0,x),C.a7,r,A.x(x,A.h(v.a,x,x,x,x,A.aM(x,x,v.c,x,x,x,x,x,x,x,x,12,x,x,C.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.q,x,x,new A.R(v.b,x,x,q,x,x,C.z),x,x,x,C.jU,x,x,x)],p),C.u,C.h,C.j,0,x)
r=A.a([w.r],y.x)
s=w.e
if(s!=null)r.push(A.QJ(s))
return A.aB(A.x(x,A.w(A.a([q,C.aE,A.h(C.e.Z(r,", "),x,x,x,x,C.J,x,x),C.V,new A.jG(t,5,x,C.c5,x),C.aB,A.h("Recebido "+A.aI(w.Q,!0)+" de "+A.aI(u,!0),x,x,x,x,C.bF,x,x)],p),C.G,C.h,C.j),C.q,C.av,x,x,x,x,x,x,x,x,x),new B.bSi(d,w),x)}}
B.aHM.prototype={
t(d){return A.c7(new A.N(C.bL,A.w(A.a([D.c1m,C.dl,D.chn,C.M,D.cay,C.bl,E.dgt("Ver pedidos",new B.bWE(d))],y.u),C.u,C.h,C.I),null),null,null)}}
var z=a.updateTypes(["C(hN)","U(U,hN)","e(t<hN>)"])
B.cJB.prototype={
$1(d){return d.as==="awaiting_deposit"},
$S:z+0}
B.cJC.prototype={
$1(d){var x=d.as
if(x!=="confirmed")x=x==="completed"&&d.Q+0.009<d.y
else x=!0
return x},
$S:z+0}
B.cJD.prototype={
$1(d){return d.as==="completed"&&d.Q+0.009>=d.y},
$S:z+0}
B.cJE.prototype={
$1(d){var x=d.as
return C.f.b_(x,"cancelled")||x==="expired"},
$S:z+0}
B.cJF.prototype={
$1(d){var x=d.as
return!C.e.v(D.byz,x)&&!C.f.b_(x,"cancelled")},
$S:z+0}
B.bnY.prototype={
$0(){return C.fE},
$S:66}
B.bnX.prototype={
$2(d,e){return new A.jk("N\xe3o foi poss\xedvel carregar.",new B.bnT(this.a),null)},
$S:57}
B.bnT.prototype={
$0(){return this.a.ai($.anq())},
$S:0}
B.bnW.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(J.dL(d))x=D.coD
else{x=y.u
w=A.a([new A.f0(new B.bnU(d),j)],x)
for(v=B.dN4(d),u=y.r,t=0;t<5;++t){s=v[t]
r=s.b
q=J.a7(r)
if(q.gbE(r)){q=q.gA(r)
p=A.a([],x)
for(o=A.cZ(r,0,u),n=J.ag(o.a),m=o.b,o=new A.b8(n,m,A.v(o).i("b8<1>"));o.q();){l=o.c
l=l>=0?new A.T(m+l,n.gD(n)):A.ai(A.bF())
k=A.a([],x)
if(l.a>0)k.push(D.arg)
k.push(new B.aG1(l.b,j))
C.e.n(p,k)}w.push(new A.cl(s.a+" ("+q+")",j,p,16,j))}}w.push(D.aBS)
x=A.Bq(A.d7(w,j,D.atF,j,!1,!1),j,new B.bnV(this.a))}return x},
$S:z+2}
B.bnV.prototype={
$0(){var x=0,w=A.n(y.v),v,u=this
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v=u.a.ai($.anq())
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
B.bnU.prototype={
$1(d){var x=null,w=this.a,v=J.c0(w),u=v.cg(w,0,new B.bnR()),t=v.cg(w,0,new B.bnS()),s=A.a5(22),r=A.aX(C.bd,1),q=A.h(A.aI(u,!1),x,x,x,x,C.pw,x,x),p=v.gA(w)
w=v.gA(w)===1?"contrato":"contratos"
w=A.h(""+p+" "+w,x,x,x,x,C.J,x,x)
v=u<=0?0:t/u
p=y.u
return A.x(x,A.w(A.a([D.cfx,q,w,C.ae,new A.jG(v,10,x,x,x),C.ae,A.eC(C.bq,A.a([new A.er("Recebido "+A.aI(t,!1),C.dh,x),new A.er("Falta "+A.aI(C.l.ad(u-t,0,1/0),!1),C.e6,x)],p),C.q,C.bG,6,6)],p),C.G,C.h,C.j),C.q,x,x,new A.R(C.t,x,r,s,x,x,C.z),x,x,x,C.cM,x,x,x)},
$S:1553}
B.bnR.prototype={
$2(d,e){return d+e.y},
$S:z+1}
B.bnS.prototype={
$2(d,e){return d+e.Q},
$S:z+1}
B.bSi.prototype={
$0(){return F.dnW(this.a,this.b)},
$S:0}
B.bWE.prototype={
$0(){return A.af(this.a).bR(0,"/partner-requests",null)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.by,[B.cJB,B.cJC,B.cJD,B.cJE,B.cJF,B.bnW,B.bnU])
w(B.LS,A.eR)
x(A.bR,[B.bnY,B.bnT,B.bnV,B.bSi,B.bWE])
x(A.cz,[B.bnX,B.bnR,B.bnS])
x(A.F,[B.aG1,B.aHM])})()
A.bB(b.typeUniverse,JSON.parse('{"LS":{"I":[],"e":[],"f":[]},"aG1":{"F":[],"e":[],"f":[]},"aHM":{"F":[],"e":[],"f":[]}}'))
var y={d:A.B("av<t<hN>>"),D:A.B("r<+(c,t<hN>)>"),x:A.B("r<c>"),u:A.B("r<e>"),A:A.B("dI"),r:A.B("hN"),v:A.B("~")};(function constants(){var x=a.makeConstList
D.arg=new A.k1(20,null,null,null,C.bd,null)
D.atF=new A.Y(20,12,20,40)
D.aBS=new A.iH("Toca num contrato para ver o valor, o sinal, as condi\xe7\xf5es e falar com o cliente.",16,null)
D.byz=x(["awaiting_deposit","confirmed","completed","expired"],y.x)
D.bMo=new A.mt("Contratos",null,null,20,!0,null)
D.bU_=new A.bQ("Em an\xe1lise",C.ai,C.a_)
D.bU3=new A.bQ("Cancelado",C.ai,C.a_)
D.bUm=new A.bQ("Expirado",C.ai,C.a_)
D.Mx=new A.a2(1,0.984313725490196,0.9372549019607843,0.8274509803921568,C.E)
D.bUn=new A.bQ("Aguarda sinal",D.Mx,C.uJ)
D.bUD=new A.bQ("Falta o restante",D.Mx,C.uJ)
D.c1m=new A.WP(C.or,-0.016,96,null)
D.cay=new A.D("Quando um cliente aceitar uma proposta tua, o contrato aparece aqui com o valor, as condi\xe7\xf5es e os pagamentos.",null,G.IZ,C.a4,null,null,null,null,null,null)
D.cfx=new A.D("CONTRATADO",null,C.aH,null,null,null,null,null,null,null)
D.chn=new A.D("Ainda sem contratos",null,C.b0,C.a4,null,null,null,null,null,null)
D.coD=new B.aHM(null)})()};
(a=>{a["p1MlxPlKLCU4sx2zPfLSUZaPA+8="]=a.current})($__dart_deferred_initializers__);