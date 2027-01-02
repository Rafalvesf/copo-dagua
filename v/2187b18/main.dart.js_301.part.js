((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dQo(d){var x,w=d.as
A:{if("awaiting_deposit"===w){x=D.bUR
break A}if("confirmed"===w){x=new A.c_("Em vigor",C.jO,$.aI)
break A}if("completed"===w){x=d.Q+0.009>=d.y?new A.c_("Conclu\xeddo",C.jO,$.aI):D.bV4
break A}if("cancelled_by_couple"===w||"cancelled_by_partner"===w){x=D.bUy
break A}if("expired"===w){x=D.bUQ
break A}x=D.bUu
break A}return x},
dOj(d){var x,w,v,u=J.c1(d),t=u.bS(d,new B.cKA())
t=A.W(t,t.$ti.i("z.E"))
x=u.bS(d,new B.cKB())
x=A.W(x,x.$ti.i("z.E"))
w=u.bS(d,new B.cKC())
w=A.W(w,w.$ti.i("z.E"))
v=u.bS(d,new B.cKD())
v=A.W(v,v.$ti.i("z.E"))
u=u.bS(d,new B.cKE())
u=A.W(u,u.$ti.i("z.E"))
return A.a([new A.T("Aguardam o sinal",t),new A.T("Em vigor",x),new A.T("Conclu\xeddos",w),new A.T("Cancelados",v),new A.T("Outros",u)],y.D)},
dCT(){return new B.M1(null)},
cKA:function cKA(){},
cKB:function cKB(){},
cKC:function cKC(){},
cKD:function cKD(){},
cKE:function cKE(){},
M1:function M1(d){this.a=d},
bop:function bop(){},
boo:function boo(d){this.a=d},
bok:function bok(d){this.a=d},
bon:function bon(d){this.a=d},
bom:function bom(d){this.a=d},
bol:function bol(d){this.a=d},
boi:function boi(){},
boj:function boj(){},
aGy:function aGy(d,e){this.c=d
this.a=e},
bSM:function bSM(d,e){this.a=d
this.b=e},
aIj:function aIj(d){this.a=d},
bX5:function bX5(d){this.a=d}},D,F,G
J=c[1]
A=c[0]
C=c[2]
E=c[94]
B=a.updateHolder(c[25],B)
D=c[351]
F=c[103]
G=c[220]
B.M1.prototype={
ba(d,e){var x=null,w=e.F($.ao_(),y.d)
return A.cq(x,C.bs,A.bJ(!0,new A.oO(A.a([A.aB(x,A.aO(d,C.aU,y.A).w.r.b,x),D.bMP],y.u),A.i8(w,new B.bon(e),new B.boo(e),new B.bop(),!1,!0,!1),x),x,C.a3,!1),!0,x)}}
B.aGy.prototype={
t(d){var x=null,w=this.c,v=B.dQo(w),u=w.y,t=u<=0?0:C.l.ad(w.Q/u,0,1),s=w.c,r=A.V(A.f(s,x,x,x,x,C.a0,x,x),1),q=A.a3(999),p=y.u
q=A.F(A.a([new A.cf(s,44,w.d,!1,!0,x),C.a7,r,A.x(x,A.f(v.a,x,x,x,x,A.aK(x,x,v.c,x,x,x,x,x,x,x,x,12,x,x,C.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.p,x,x,new A.R(v.b,x,x,q,x,x,C.z),x,x,x,C.iw,x,x,x)],p),C.t,C.h,C.j,0,x)
r=A.a([w.r],y.x)
s=w.e
if(s!=null)r.push(A.QX(s))
return A.ay(A.x(x,A.w(A.a([q,C.aB,A.f(C.e.Z(r,", "),x,x,x,x,C.J,x,x),C.V,new A.jF(t,5,x,C.ca,x),C.ay,A.f("Recebido "+A.aD(w.Q,!0)+" de "+A.aD(u,!0),x,x,x,x,C.by,x,x)],p),C.G,C.h,C.j),C.p,C.av,x,x,x,x,x,x,x,x,x),new B.bSM(d,w),x)}}
B.aIj.prototype={
t(d){return A.c2(new A.N(C.bL,A.w(A.a([D.c1X,C.d_,D.cie,C.M,D.cbf,C.bg,E.dhG("Ver pedidos",new B.bX5(d))],y.u),C.t,C.h,C.I),null),null,null)}}
var z=a.updateTypes(["B(hN)","U(U,hN)","e(t<hN>)"])
B.cKA.prototype={
$1(d){return d.as==="awaiting_deposit"},
$S:z+0}
B.cKB.prototype={
$1(d){var x=d.as
if(x!=="confirmed")x=x==="completed"&&d.Q+0.009<d.y
else x=!0
return x},
$S:z+0}
B.cKC.prototype={
$1(d){return d.as==="completed"&&d.Q+0.009>=d.y},
$S:z+0}
B.cKD.prototype={
$1(d){var x=d.as
return C.f.b0(x,"cancelled")||x==="expired"},
$S:z+0}
B.cKE.prototype={
$1(d){var x=d.as
return!C.e.v(D.byT,x)&&!C.f.b0(x,"cancelled")},
$S:z+0}
B.bop.prototype={
$0(){return C.h2},
$S:71}
B.boo.prototype={
$2(d,e){return new A.jj("N\xe3o foi poss\xedvel carregar.",new B.bok(this.a),null)},
$S:68}
B.bok.prototype={
$0(){return this.a.ah($.ao_())},
$S:0}
B.bon.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(J.dF(d))x=D.cpJ
else{x=y.u
w=A.a([new A.f0(new B.bol(d),j)],x)
for(v=B.dOj(d),u=y.r,t=0;t<5;++t){s=v[t]
r=s.b
q=J.a7(r)
if(q.gbE(r)){q=q.gA(r)
p=A.a([],x)
for(o=A.cZ(r,0,u),n=J.ag(o.a),m=o.b,o=new A.b8(n,m,A.v(o).i("b8<1>"));o.q();){l=o.c
l=l>=0?new A.T(m+l,n.gD(n)):A.ai(A.bF())
k=A.a([],x)
if(l.a>0)k.push(D.ars)
k.push(new B.aGy(l.b,j))
C.e.n(p,k)}w.push(new A.cv(s.a+" ("+q+")",j,p,16,j))}}w.push(D.aC4)
x=A.Bx(A.d6(w,j,D.atO,j,!1,!1),j,new B.bom(this.a))}return x},
$S:z+2}
B.bom.prototype={
$0(){var x=0,w=A.n(y.v),v,u=this
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v=u.a.ah($.ao_())
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
B.bol.prototype={
$1(d){var x=null,w=this.a,v=J.c1(w),u=v.cf(w,0,new B.boi()),t=v.cf(w,0,new B.boj()),s=A.a3(22),r=A.aX(C.bf,1),q=A.f(A.aD(u,!1),x,x,x,x,C.pw,x,x),p=v.gA(w)
w=v.gA(w)===1?"contrato":"contratos"
w=A.f(""+p+" "+w,x,x,x,x,C.J,x,x)
v=u<=0?0:t/u
p=y.u
return A.x(x,A.w(A.a([D.cgo,q,w,C.ac,new A.jF(v,10,x,x,x),C.ac,A.ex(C.bq,A.a([new A.eD("Recebido "+A.aD(t,!1),C.dZ,x),new A.eD("Falta "+A.aD(C.l.ad(u-t,0,1/0),!1),C.eb,x)],p),C.p,C.bz,6,6)],p),C.G,C.h,C.j),C.p,x,x,new A.R(C.u,x,r,s,x,x,C.z),x,x,x,C.cX,x,x,x)},
$S:1563}
B.boi.prototype={
$2(d,e){return d+e.y},
$S:z+1}
B.boj.prototype={
$2(d,e){return d+e.Q},
$S:z+1}
B.bSM.prototype={
$0(){return F.dp7(this.a,this.b)},
$S:0}
B.bX5.prototype={
$0(){return A.af(this.a).bP(0,"/partner-requests",null)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bz,[B.cKA,B.cKB,B.cKC,B.cKD,B.cKE,B.bon,B.bol])
w(B.M1,A.eT)
x(A.bQ,[B.bop,B.bok,B.bom,B.bSM,B.bX5])
x(A.cy,[B.boo,B.boi,B.boj])
x(A.G,[B.aGy,B.aIj])})()
A.bD(b.typeUniverse,JSON.parse('{"M1":{"I":[],"e":[],"h":[]},"aGy":{"G":[],"e":[],"h":[]},"aIj":{"G":[],"e":[],"h":[]}}'))
var y={d:A.D("av<t<hN>>"),D:A.D("r<+(c,t<hN>)>"),x:A.D("r<c>"),u:A.D("r<e>"),A:A.D("dK"),r:A.D("hN"),v:A.D("~")};(function constants(){var x=a.makeConstList
D.ars=new A.k_(20,null,null,null,C.bf,null)
D.atO=new A.Z(20,12,20,40)
D.aC4=new A.j5("Toca num contrato para ver o valor, o sinal, as condi\xe7\xf5es e falar com o cliente.",16,null)
D.byT=x(["awaiting_deposit","confirmed","completed","expired"],y.x)
D.bMP=new A.mt("Contratos",null,null,20,!0,null)
D.bUu=new A.c_("Em an\xe1lise",C.ah,C.Z)
D.bUy=new A.c_("Cancelado",C.ah,C.Z)
D.bUQ=new A.c_("Expirado",C.ah,C.Z)
D.MH=new A.a2(1,0.984313725490196,0.9372549019607843,0.8274509803921568,C.F)
D.bUR=new A.c_("Aguarda sinal",D.MH,C.qm)
D.bV4=new A.c_("Falta o restante",D.MH,C.qm)
D.c1X=new A.X3(C.or,-0.016,96,null)
D.cbf=new A.C("Quando um cliente aceitar uma proposta tua, o contrato aparece aqui com o valor, as condi\xe7\xf5es e os pagamentos.",null,G.IX,C.a4,null,null,null,null,null,null)
D.cgo=new A.C("CONTRATADO",null,C.aI,null,null,null,null,null,null,null)
D.cie=new A.C("Ainda sem contratos",null,C.b1,C.a4,null,null,null,null,null,null)
D.cpJ=new B.aIj(null)})()};
(a=>{a["uy6r3BLoqoZAhHx6juTGMCZdWGM="]=a.current})($__dart_deferred_initializers__);