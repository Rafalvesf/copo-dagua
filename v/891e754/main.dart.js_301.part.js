((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dQP(d){var x,w=d.as
A:{if("awaiting_deposit"===w){x=D.bUX
break A}if("confirmed"===w){x=new A.bT("Em vigor",C.jP,$.aI)
break A}if("completed"===w){x=d.Q+0.009>=d.y?new A.bT("Conclu\xeddo",C.jP,$.aI):D.bVb
break A}if("cancelled_by_couple"===w||"cancelled_by_partner"===w){x=D.bUD
break A}if("expired"===w){x=D.bUW
break A}x=D.bUz
break A}return x},
dOK(d){var x,w,v,u=J.c0(d),t=u.bP(d,new B.cKU())
t=A.W(t,t.$ti.i("z.E"))
x=u.bP(d,new B.cKV())
x=A.W(x,x.$ti.i("z.E"))
w=u.bP(d,new B.cKW())
w=A.W(w,w.$ti.i("z.E"))
v=u.bP(d,new B.cKX())
v=A.W(v,v.$ti.i("z.E"))
u=u.bP(d,new B.cKY())
u=A.W(u,u.$ti.i("z.E"))
return A.a([new A.T("Aguardam o sinal",t),new A.T("Em vigor",x),new A.T("Conclu\xeddos",w),new A.T("Cancelados",v),new A.T("Outros",u)],y.D)},
dDi(){return new B.M4(null)},
cKU:function cKU(){},
cKV:function cKV(){},
cKW:function cKW(){},
cKX:function cKX(){},
cKY:function cKY(){},
M4:function M4(d){this.a=d},
box:function box(){},
bow:function bow(d){this.a=d},
bos:function bos(d){this.a=d},
bov:function bov(d){this.a=d},
bou:function bou(d){this.a=d},
bot:function bot(d){this.a=d},
boq:function boq(){},
bor:function bor(){},
aGy:function aGy(d,e){this.c=d
this.a=e},
bSV:function bSV(d,e){this.a=d
this.b=e},
aIi:function aIi(d){this.a=d},
bX4:function bX4(d){this.a=d}},D,F,G
J=c[1]
A=c[0]
C=c[2]
E=c[94]
B=a.updateHolder(c[25],B)
D=c[348]
F=c[103]
G=c[219]
B.M4.prototype={
b8(d,e){var x=null,w=e.F($.anZ(),y.d)
return A.cs(x,C.bs,A.bK(!0,new A.oO(A.a([A.aB(x,A.aP(d,C.aU,y.A).w.r.b,x),D.bMT],y.u),A.i9(w,new B.bov(e),new B.bow(e),new B.box(),!1,!0,!1),x),x,C.a3,!1),!0,x)}}
B.aGy.prototype={
t(d){var x=null,w=this.c,v=B.dQP(w),u=w.y,t=u<=0?0:C.l.ad(w.Q/u,0,1),s=w.c,r=A.V(A.f(s,x,x,x,x,C.a2,x,x),1),q=A.a2(999),p=y.u
q=A.G(A.a([new A.ce(s,44,w.d,!1,!0,x),C.a6,r,A.x(x,A.f(v.a,x,x,x,x,A.aK(x,x,v.c,x,x,x,x,x,x,x,x,12,x,x,C.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.p,x,x,new A.R(v.b,x,x,q,x,x,C.z),x,x,x,C.iy,x,x,x)],p),C.t,C.h,C.j,0,x)
r=A.a([w.r],y.x)
s=w.e
if(s!=null)r.push(A.R_(s))
return A.az(A.x(x,A.w(A.a([q,C.aB,A.f(C.e.Y(r,", "),x,x,x,x,C.J,x,x),C.V,new A.jF(t,5,x,C.c6,x),C.ay,A.f("Recebido "+A.aD(w.Q,!0)+" de "+A.aD(u,!0),x,x,x,x,C.by,x,x)],p),C.F,C.h,C.j),C.p,C.av,x,x,x,x,x,x,x,x,x),new B.bSV(d,w),x)}}
B.aIi.prototype={
t(d){return A.c2(new A.N(C.bL,A.w(A.a([D.c26,C.d9,D.cip,C.M,D.cbq,C.b9,E.di2("Ver pedidos",new B.bX4(d))],y.u),C.t,C.h,C.I),null),null,null)}}
var z=a.updateTypes(["B(hN)","U(U,hN)","e(t<hN>)"])
B.cKU.prototype={
$1(d){return d.as==="awaiting_deposit"},
$S:z+0}
B.cKV.prototype={
$1(d){var x=d.as
if(x!=="confirmed")x=x==="completed"&&d.Q+0.009<d.y
else x=!0
return x},
$S:z+0}
B.cKW.prototype={
$1(d){return d.as==="completed"&&d.Q+0.009>=d.y},
$S:z+0}
B.cKX.prototype={
$1(d){var x=d.as
return C.f.b0(x,"cancelled")||x==="expired"},
$S:z+0}
B.cKY.prototype={
$1(d){var x=d.as
return!C.e.v(D.byY,x)&&!C.f.b0(x,"cancelled")},
$S:z+0}
B.box.prototype={
$0(){return C.h7},
$S:77}
B.bow.prototype={
$2(d,e){return new A.jj("N\xe3o foi poss\xedvel carregar.",new B.bos(this.a),null)},
$S:67}
B.bos.prototype={
$0(){return this.a.ai($.anZ())},
$S:0}
B.bov.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(J.dw(d))x=D.cpV
else{x=y.u
w=A.a([new A.eW(new B.bot(d),j)],x)
for(v=B.dOK(d),u=y.r,t=0;t<5;++t){s=v[t]
r=s.b
q=J.a7(r)
if(q.gbE(r)){q=q.gA(r)
p=A.a([],x)
for(o=A.cZ(r,0,u),n=J.ag(o.a),m=o.b,o=new A.b9(n,m,A.v(o).i("b9<1>"));o.q();){l=o.c
l=l>=0?new A.T(m+l,n.gD(n)):A.ai(A.bF())
k=A.a([],x)
if(l.a>0)k.push(D.arx)
k.push(new B.aGy(l.b,j))
C.e.n(p,k)}w.push(new A.cv(s.a+" ("+q+")",j,p,16,j))}}w.push(D.aC9)
x=A.By(A.d7(w,j,D.atU,j,!1,!1),j,new B.bou(this.a))}return x},
$S:z+2}
B.bou.prototype={
$0(){var x=0,w=A.n(y.v),v,u=this
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v=u.a.ai($.anZ())
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
B.bot.prototype={
$1(d){var x=null,w=this.a,v=J.c0(w),u=v.cj(w,0,new B.boq()),t=v.cj(w,0,new B.bor()),s=A.a2(22),r=A.aX(C.bg,1),q=A.f(A.aD(u,!1),x,x,x,x,C.pv,x,x),p=v.gA(w)
w=v.gA(w)===1?"contrato":"contratos"
w=A.f(""+p+" "+w,x,x,x,x,C.J,x,x)
v=u<=0?0:t/u
p=y.u
return A.x(x,A.w(A.a([D.cgz,q,w,C.ae,new A.jF(v,10,x,x,x),C.ae,A.ex(C.bq,A.a([new A.eE("Recebido "+A.aD(t,!1),C.e0,x),new A.eE("Falta "+A.aD(C.l.ad(u-t,0,1/0),!1),C.ed,x)],p),C.p,C.bA,6,6)],p),C.F,C.h,C.j),C.p,x,x,new A.R(C.u,x,r,s,x,x,C.z),x,x,x,C.cX,x,x,x)},
$S:1566}
B.boq.prototype={
$2(d,e){return d+e.y},
$S:z+1}
B.bor.prototype={
$2(d,e){return d+e.Q},
$S:z+1}
B.bSV.prototype={
$0(){return F.dpw(this.a,this.b)},
$S:0}
B.bX4.prototype={
$0(){return A.ad(this.a).bQ(0,"/partner-requests",null)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bA,[B.cKU,B.cKV,B.cKW,B.cKX,B.cKY,B.bov,B.bot])
w(B.M4,A.eT)
x(A.bQ,[B.box,B.bos,B.bou,B.bSV,B.bX4])
x(A.cC,[B.bow,B.boq,B.bor])
x(A.F,[B.aGy,B.aIi])})()
A.bD(b.typeUniverse,JSON.parse('{"M4":{"I":[],"e":[],"h":[]},"aGy":{"F":[],"e":[],"h":[]},"aIi":{"F":[],"e":[],"h":[]}}'))
var y={d:A.D("au<t<hN>>"),D:A.D("r<+(c,t<hN>)>"),x:A.D("r<c>"),u:A.D("r<e>"),A:A.D("dJ"),r:A.D("hN"),v:A.D("~")};(function constants(){var x=a.makeConstList
D.arx=new A.k_(20,null,null,null,C.bg,null)
D.atU=new A.Y(20,12,20,40)
D.aC9=new A.j5("Toca num contrato para ver o valor, o sinal, as condi\xe7\xf5es e falar com o cliente.",16,null)
D.byY=x(["awaiting_deposit","confirmed","completed","expired"],y.x)
D.bMT=new A.mt("Contratos",null,null,20,!0,null)
D.bUz=new A.bT("Em an\xe1lise",C.ah,C.Z)
D.bUD=new A.bT("Cancelado",C.ah,C.Z)
D.bUW=new A.bT("Expirado",C.ah,C.Z)
D.MI=new A.a3(1,0.984313725490196,0.9372549019607843,0.8274509803921568,C.G)
D.bUX=new A.bT("Aguarda sinal",D.MI,C.ql)
D.bVb=new A.bT("Falta o restante",D.MI,C.ql)
D.c26=new A.X5(C.oq,-0.016,96,null)
D.cbq=new A.C("Quando um cliente aceitar uma proposta tua, o contrato aparece aqui com o valor, as condi\xe7\xf5es e os pagamentos.",null,G.J_,C.a4,null,null,null,null,null,null)
D.cgz=new A.C("CONTRATADO",null,C.aI,null,null,null,null,null,null,null)
D.cip=new A.C("Ainda sem contratos",null,C.b1,C.a4,null,null,null,null,null,null)
D.cpV=new B.aIi(null)})()};
(a=>{a["YLkOjE1BZf0MuWYgrm+IGQS9kSE="]=a.current})($__dart_deferred_initializers__);