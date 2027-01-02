((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
e79(d){var x,w=d.as
A:{if("awaiting_deposit"===w){x=D.bYK
break A}if("confirmed"===w){x=new A.bV("Em vigor",C.kc,$.aL)
break A}if("completed"===w){x=d.Q+0.009>=d.y?new A.bV("Conclu\xeddo",C.kc,$.aL):D.bYY
break A}if("cancelled_by_couple"===w||"cancelled_by_partner"===w){x=D.bYr
break A}if("expired"===w){x=D.bYJ
break A}x=D.bYn
break A}return x},
e53(d){var x,w,v,u=J.bP(d),t=u.bK(d,new B.cZ0())
t=A.X(t,t.$ti.i("D.E"))
x=u.bK(d,new B.cZ1())
x=A.X(x,x.$ti.i("D.E"))
w=u.bK(d,new B.cZ2())
w=A.X(w,w.$ti.i("D.E"))
v=u.bK(d,new B.cZ3())
v=A.X(v,v.$ti.i("D.E"))
u=u.bK(d,new B.cZ4())
u=A.X(u,u.$ti.i("D.E"))
return A.a([new A.S("Aguardam o sinal",t),new A.S("Em vigor",x),new A.S("Conclu\xeddos",w),new A.S("Cancelados",v),new A.S("Outros",u)],y.D)},
dUn(){return new B.NC(null)},
cZ0:function cZ0(){},
cZ1:function cZ1(){},
cZ2:function cZ2(){},
cZ3:function cZ3(){},
cZ4:function cZ4(){},
NC:function NC(d){this.a=d},
buP:function buP(){},
buO:function buO(d){this.a=d},
buK:function buK(d){this.a=d},
buN:function buN(d){this.a=d},
buM:function buM(d){this.a=d},
buL:function buL(d){this.a=d},
buI:function buI(){},
buJ:function buJ(){},
aKx:function aKx(d,e){this.c=d
this.a=e},
c_i:function c_i(d,e){this.a=d
this.b=e},
aMh:function aMh(d){this.a=d},
c3z:function c3z(d){this.a=d}},D,F,G
J=c[1]
A=c[0]
C=c[2]
E=c[103]
B=a.updateHolder(c[26],B)
D=c[402]
F=c[115]
G=c[254]
B.NC.prototype={
b8(d,e){var x=null,w=e.E($.ark(),y.d)
return A.cx(x,C.bv,A.bN(!0,new A.ps(A.a([A.az(x,A.aF(d,C.aI,y.A).w.r.b,x),D.bQx],y.u),A.iO(w,new B.buN(e),new B.buO(e),new B.buP(),!1,!0,!1),x),x,C.a5,!1),!0,x)}}
B.aKx.prototype={
t(d){var x=null,w=this.c,v=B.e79(w),u=w.y,t=u<=0?0:C.j.a6(w.Q/u,0,1),s=w.c,r=A.T(A.f(s,x,x,x,x,x,C.Q,x,x),1),q=A.W(999),p=y.u
q=A.z(A.a([new A.co(s,44,w.d,!1,!0,x),C.a0,r,A.v(x,A.f(v.a,x,x,x,x,x,A.aH(x,x,v.c,x,x,x,x,x,x,x,x,12,x,x,C.C,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.m,x,x,new A.L(v.b,x,x,q,x,x,C.y),x,x,x,C.hM,x,x,x)],p),C.r,x,C.h,C.i,0,x)
r=A.a([w.r],y.x)
s=w.e
if(s!=null)r.push(A.SJ(s))
return A.ar(A.v(x,A.w(A.a([q,C.an,A.f(C.e.Z(r,", "),x,x,x,x,x,C.G,x,x),C.R,new A.jD(t,5,x,C.bP,x),C.av,A.f("Recebido "+A.at(w.Q,!0)+" de "+A.at(u,!0),x,x,x,x,x,C.bK,x,x)],p),C.A,x,C.h,C.i),C.m,C.az,x,x,x,x,x,x,x,x,x),new B.c_i(d,w),x)}}
B.aMh.prototype={
t(d){var x=null
return A.bY(new A.I(C.bt,A.w(A.a([D.c66,C.ck,D.cnG,C.O,D.cfN,C.be,E.dyl("Ver pedidos",new B.c3z(d))],y.u),C.r,x,C.h,C.I),x),x,x)}}
var z=a.updateTypes(["C(hZ)","V(V,hZ)","e(q<hZ>)"])
B.cZ0.prototype={
$1(d){return d.as==="awaiting_deposit"},
$S:z+0}
B.cZ1.prototype={
$1(d){var x=d.as
if(x!=="confirmed")x=x==="completed"&&d.Q+0.009<d.y
else x=!0
return x},
$S:z+0}
B.cZ2.prototype={
$1(d){return d.as==="completed"&&d.Q+0.009>=d.y},
$S:z+0}
B.cZ3.prototype={
$1(d){var x=d.as
return C.f.aM(x,"cancelled")||x==="expired"},
$S:z+0}
B.cZ4.prototype={
$1(d){var x=d.as
return!C.e.v(D.bBT,x)&&!C.f.aM(x,"cancelled")},
$S:z+0}
B.buP.prototype={
$0(){return C.hu},
$S:78}
B.buO.prototype={
$2(d,e){return new A.k1("N\xe3o foi poss\xedvel carregar.",new B.buK(this.a),null)},
$S:75}
B.buK.prototype={
$0(){return this.a.aa($.ark())},
$S:0}
B.buN.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(J.dj(d))x=D.cvs
else{x=y.u
w=A.a([new A.f9(new B.buL(d),j)],x)
for(v=B.e53(d),u=y.r,t=0;t<5;++t){s=v[t]
r=s.b
q=J.a7(r)
if(q.gbH(r)){q=q.gA(r)
p=A.a([],x)
for(o=A.cm(r,0,u),n=J.ab(o.a),m=o.b,o=new A.aQ(n,m,A.x(o).i("aQ<1>"));o.p();){l=o.c
l=l>=0?new A.S(m+l,n.gB(n)):A.af(A.bp())
k=A.a([],x)
if(l.a>0)k.push(D.atO)
k.push(new B.aKx(l.b,j))
C.e.n(p,k)}w.push(new A.cL(s.a+" ("+q+")",j,p,16,j))}}w.push(D.aEE)
x=A.CL(A.d5(w,j,D.awc,j,!1,!1),j,new B.buM(this.a))}return x},
$S:z+2}
B.buM.prototype={
$0(){var x=0,w=A.n(y.v),v,u=this
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v=u.a.aa($.ark())
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
B.buL.prototype={
$1(d){var x=null,w=this.a,v=J.bP(w),u=v.bW(w,0,new B.buI()),t=v.bW(w,0,new B.buJ()),s=A.W(22),r=A.aX(C.ba,C.K,1),q=A.f(A.at(u,!1),x,x,x,x,x,C.qq,x,x),p=v.gA(w)
w=v.gA(w)===1?"contrato":"contratos"
w=A.f(""+p+" "+w,x,x,x,x,x,C.G,x,x)
v=u<=0?0:t/u
p=y.u
return A.v(x,A.w(A.a([D.clz,q,w,C.ag,new A.jD(v,10,x,x,x),C.ag,A.eH(C.bs,A.a([new A.f_("Recebido "+A.at(t,!1),C.et,x),new A.f_("Falta "+A.at(C.j.a6(u-t,0,1/0),!1),C.eu,x)],p),C.m,C.bF,6,6)],p),C.A,x,C.h,C.i),C.m,x,x,new A.L(C.u,x,r,s,x,x,C.y),x,x,x,C.di,x,x,x)},
$S:1620}
B.buI.prototype={
$2(d,e){return d+e.y},
$S:z+1}
B.buJ.prototype={
$2(d,e){return d+e.Q},
$S:z+1}
B.c_i.prototype={
$0(){return F.dGd(this.a,this.b)},
$S:0}
B.c3z.prototype={
$0(){return A.ac(this.a).bO(0,"/partner-requests",null)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bt,[B.cZ0,B.cZ1,B.cZ2,B.cZ3,B.cZ4,B.buN,B.buL])
w(B.NC,A.ey)
x(A.bO,[B.buP,B.buK,B.buM,B.c_i,B.c3z])
x(A.ck,[B.buO,B.buI,B.buJ])
x(A.F,[B.aKx,B.aMh])})()
A.bu(b.typeUniverse,JSON.parse('{"NC":{"K":[],"e":[],"h":[]},"aKx":{"F":[],"e":[],"h":[]},"aMh":{"F":[],"e":[],"h":[]}}'))
var y={d:A.B("as<q<hZ>>"),D:A.B("p<+(c,q<hZ>)>"),x:A.B("p<c>"),u:A.B("p<e>"),A:A.B("dx"),r:A.B("hZ"),v:A.B("~")};(function constants(){var x=a.makeConstList
D.atO=new A.km(20,null,null,null,C.ba,null)
D.awc=new A.Z(20,12,20,40)
D.aEE=new A.iX("Toca num contrato para ver o valor, o sinal, as condi\xe7\xf5es e falar com o cliente.",16,null)
D.bBT=x(["awaiting_deposit","confirmed","completed","expired"],y.x)
D.bQx=new A.mY("Contratos",null,null,20,!0,null)
D.bYn=new A.bV("Em an\xe1lise",C.ab,C.a_)
D.bYr=new A.bV("Cancelado",C.ab,C.a_)
D.bYJ=new A.bV("Expirado",C.ab,C.a_)
D.Oh=new A.a6(1,0.984313725490196,0.9372549019607843,0.8274509803921568,C.J)
D.bYK=new A.bV("Aguarda sinal",D.Oh,C.id)
D.bYY=new A.bV("Falta o restante",D.Oh,C.id)
D.c66=new A.YT(C.p3,-0.016,96,null)
D.cfN=new A.A("Quando um cliente aceitar uma proposta tua, o contrato aparece aqui com o valor, as condi\xe7\xf5es e os pagamentos.",null,G.Ku,C.a4,null,null,null,null,null,null)
D.clz=new A.A("CONTRATADO",null,C.aA,null,null,null,null,null,null,null)
D.cnG=new A.A("Ainda sem contratos",null,C.aP,C.a4,null,null,null,null,null,null)
D.cvs=new B.aMh(null)})()};
(a=>{a["MN5jU83bhXIPOcuYXtb50+Nk1K8="]=a.current})($__dart_deferred_initializers__);