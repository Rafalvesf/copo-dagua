((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dY5(d){var x,w=d.as
A:{if("awaiting_deposit"===w){x=D.bXF
break A}if("confirmed"===w){x=new A.bU("Em vigor",C.k3,$.aJ)
break A}if("completed"===w){x=d.Q+0.009>=d.y?new A.bU("Conclu\xeddo",C.k3,$.aJ):D.bXT
break A}if("cancelled_by_couple"===w||"cancelled_by_partner"===w){x=D.bXm
break A}if("expired"===w){x=D.bXE
break A}x=D.bXi
break A}return x},
dVZ(d){var x,w,v,u=J.bP(d),t=u.bI(d,new B.cS0())
t=A.Z(t,t.$ti.i("D.E"))
x=u.bI(d,new B.cS1())
x=A.Z(x,x.$ti.i("D.E"))
w=u.bI(d,new B.cS2())
w=A.Z(w,w.$ti.i("D.E"))
v=u.bI(d,new B.cS3())
v=A.Z(v,v.$ti.i("D.E"))
u=u.bI(d,new B.cS4())
u=A.Z(u,u.$ti.i("D.E"))
return A.a([new A.Q("Aguardam o sinal",t),new A.Q("Em vigor",x),new A.Q("Conclu\xeddos",w),new A.Q("Cancelados",v),new A.Q("Outros",u)],y.D)},
dL_(){return new B.Mt(null)},
cS0:function cS0(){},
cS1:function cS1(){},
cS2:function cS2(){},
cS3:function cS3(){},
cS4:function cS4(){},
Mt:function Mt(d){this.a=d},
bqe:function bqe(){},
bqd:function bqd(d){this.a=d},
bq9:function bq9(d){this.a=d},
bqc:function bqc(d){this.a=d},
bqb:function bqb(d){this.a=d},
bqa:function bqa(d){this.a=d},
bq7:function bq7(){},
bq8:function bq8(){},
aHh:function aHh(d,e){this.c=d
this.a=e},
bTA:function bTA(d,e){this.a=d
this.b=e},
aJ1:function aJ1(d){this.a=d},
bXQ:function bXQ(d){this.a=d}},D,F,G
J=c[1]
A=c[0]
C=c[2]
E=c[103]
B=a.updateHolder(c[26],B)
D=c[401]
F=c[115]
G=c[254]
B.Mt.prototype={
b3(d,e){var x=null,w=e.E($.apo(),y.d)
return A.cu(x,C.bu,A.bL(!0,new A.p1(A.a([A.ay(x,A.aE(d,C.aI,y.A).w.r.b,x),D.bPs],y.u),A.ix(w,new B.bqc(e),new B.bqd(e),new B.bqe(),!1,!0,!1),x),x,C.a5,!1),!0,x)}}
B.aHh.prototype={
t(d){var x=null,w=this.c,v=B.dY5(w),u=w.y,t=u<=0?0:C.j.a5(w.Q/u,0,1),s=w.c,r=A.S(A.f(s,x,x,x,x,x,C.Q,x,x),1),q=A.V(999),p=y.u
q=A.y(A.a([new A.cm(s,44,w.d,!1,!0,x),C.a0,r,A.t(x,A.f(v.a,x,x,x,x,x,A.aF(x,x,v.c,x,x,x,x,x,x,x,x,12,x,x,C.C,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.m,x,x,new A.J(v.b,x,x,q,x,x,C.y),x,x,x,C.hF,x,x,x)],p),C.r,x,C.h,C.i,0,x)
r=A.a([w.r],y.x)
s=w.e
if(s!=null)r.push(A.Rw(s))
return A.ap(A.t(x,A.u(A.a([q,C.an,A.f(C.e.a_(r,", "),x,x,x,x,x,C.G,x,x),C.R,new A.jq(t,5,x,C.bO,x),C.av,A.f("Recebido "+A.ar(w.Q,!0)+" de "+A.ar(u,!0),x,x,x,x,x,C.bJ,x,x)],p),C.A,x,C.h,C.i),C.m,C.az,x,x,x,x,x,x,x,x,x),new B.bTA(d,w),x)}}
B.aJ1.prototype={
t(d){var x=null
return A.bX(new A.H(C.bs,A.u(A.a([D.c50,C.cj,D.cmB,C.O,D.ceH,C.bd,E.dq4("Ver pedidos",new B.bXQ(d))],y.u),C.r,x,C.h,C.I),x),x,x)}}
var z=a.updateTypes(["B(hO)","T(T,hO)","e(r<hO>)"])
B.cS0.prototype={
$1(d){return d.as==="awaiting_deposit"},
$S:z+0}
B.cS1.prototype={
$1(d){var x=d.as
if(x!=="confirmed")x=x==="completed"&&d.Q+0.009<d.y
else x=!0
return x},
$S:z+0}
B.cS2.prototype={
$1(d){return d.as==="completed"&&d.Q+0.009>=d.y},
$S:z+0}
B.cS3.prototype={
$1(d){var x=d.as
return C.f.aS(x,"cancelled")||x==="expired"},
$S:z+0}
B.cS4.prototype={
$1(d){var x=d.as
return!C.e.v(D.bAV,x)&&!C.f.aS(x,"cancelled")},
$S:z+0}
B.bqe.prototype={
$0(){return C.ho},
$S:74}
B.bqd.prototype={
$2(d,e){return new A.jN("N\xe3o foi poss\xedvel carregar.",new B.bq9(this.a),null)},
$S:75}
B.bq9.prototype={
$0(){return this.a.a9($.apo())},
$S:0}
B.bqc.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(J.df(d))x=D.cuh
else{x=y.u
w=A.a([new A.f2(new B.bqa(d),j)],x)
for(v=B.dVZ(d),u=y.r,t=0;t<5;++t){s=v[t]
r=s.b
q=J.a6(r)
if(q.gbG(r)){q=q.gA(r)
p=A.a([],x)
for(o=A.ch(r,0,u),n=J.a9(o.a),m=o.b,o=new A.aN(n,m,A.v(o).i("aN<1>"));o.q();){l=o.c
l=l>=0?new A.Q(m+l,n.gB(n)):A.ad(A.bk())
k=A.a([],x)
if(l.a>0)k.push(D.asR)
k.push(new B.aHh(l.b,j))
C.e.n(p,k)}w.push(new A.cH(s.a+" ("+q+")",j,p,16,j))}}w.push(D.aDG)
x=A.C9(A.d3(w,j,D.avg,j,!1,!1),j,new B.bqb(this.a))}return x},
$S:z+2}
B.bqb.prototype={
$0(){var x=0,w=A.m(y.v),v,u=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:v=u.a.a9($.apo())
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$0,w)},
$S:1}
B.bqa.prototype={
$1(d){var x=null,w=this.a,v=J.bP(w),u=v.bT(w,0,new B.bq7()),t=v.bT(w,0,new B.bq8()),s=A.V(22),r=A.aO(C.b9,C.K,1),q=A.f(A.ar(u,!1),x,x,x,x,x,C.qd,x,x),p=v.gA(w)
w=v.gA(w)===1?"contrato":"contratos"
w=A.f(""+p+" "+w,x,x,x,x,x,C.G,x,x)
v=u<=0?0:t/u
p=y.u
return A.t(x,A.u(A.a([D.cku,q,w,C.ag,new A.jq(v,10,x,x,x),C.ag,A.ez(C.br,A.a([new A.eT("Recebido "+A.ar(t,!1),C.ep,x),new A.eT("Falta "+A.ar(C.j.a5(u-t,0,1/0),!1),C.eq,x)],p),C.m,C.bE,6,6)],p),C.A,x,C.h,C.i),C.m,x,x,new A.J(C.u,x,r,s,x,x,C.y),x,x,x,C.de,x,x,x)},
$S:1545}
B.bq7.prototype={
$2(d,e){return d+e.y},
$S:z+1}
B.bq8.prototype={
$2(d,e){return d+e.Q},
$S:z+1}
B.bTA.prototype={
$0(){return F.dxK(this.a,this.b)},
$S:0}
B.bXQ.prototype={
$0(){return A.aa(this.a).bK(0,"/partner-requests",null)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bo,[B.cS0,B.cS1,B.cS2,B.cS3,B.cS4,B.bqc,B.bqa])
w(B.Mt,A.eq)
x(A.bN,[B.bqe,B.bq9,B.bqb,B.bTA,B.bXQ])
x(A.cf,[B.bqd,B.bq7,B.bq8])
x(A.C,[B.aHh,B.aJ1])})()
A.bp(b.typeUniverse,JSON.parse('{"Mt":{"I":[],"e":[]},"aHh":{"C":[],"e":[]},"aJ1":{"C":[],"e":[]}}'))
var y={d:A.A("aq<r<hO>>"),D:A.A("o<+(c,r<hO>)>"),x:A.A("o<c>"),u:A.A("o<e>"),A:A.A("dr"),r:A.A("hO"),v:A.A("~")};(function constants(){var x=a.makeConstList
D.asR=new A.k9(20,null,null,null,C.b9,null)
D.avg=new A.Y(20,12,20,40)
D.aDG=new A.iG("Toca num contrato para ver o valor, o sinal, as condi\xe7\xf5es e falar com o cliente.",16,null)
D.bAV=x(["awaiting_deposit","confirmed","completed","expired"],y.x)
D.bPs=new A.mA("Contratos",null,null,20,!0,null)
D.bXi=new A.bU("Em an\xe1lise",C.ab,C.a_)
D.bXm=new A.bU("Cancelado",C.ab,C.a_)
D.bXE=new A.bU("Expirado",C.ab,C.a_)
D.NJ=new A.a5(1,0.984313725490196,0.9372549019607843,0.8274509803921568,C.J)
D.bXF=new A.bU("Aguarda sinal",D.NJ,C.i5)
D.bXT=new A.bU("Falta o restante",D.NJ,C.i5)
D.c50=new A.Xo(C.oQ,-0.016,96,null)
D.ceH=new A.z("Quando um cliente aceitar uma proposta tua, o contrato aparece aqui com o valor, as condi\xe7\xf5es e os pagamentos.",null,G.JX,C.a4,null,null,null,null,null,null)
D.cku=new A.z("CONTRATADO",null,C.aA,null,null,null,null,null,null,null)
D.cmB=new A.z("Ainda sem contratos",null,C.aP,C.a4,null,null,null,null,null,null)
D.cuh=new B.aJ1(null)})()};
(a=>{a["Guglox6FIuWGtbzgNXRncX9KtJE="]=a.current})($__dart_deferred_initializers__);