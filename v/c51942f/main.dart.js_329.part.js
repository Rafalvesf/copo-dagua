((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
e2N(d){var x,w=d.as
A:{if("awaiting_deposit"===w){x=D.bXU
break A}if("confirmed"===w){x=new A.bV("Em vigor",C.k5,$.aJ)
break A}if("completed"===w){x=d.Q+0.009>=d.y?new A.bV("Conclu\xeddo",C.k5,$.aJ):D.bY7
break A}if("cancelled_by_couple"===w||"cancelled_by_partner"===w){x=D.bXB
break A}if("expired"===w){x=D.bXT
break A}x=D.bXx
break A}return x},
e0H(d){var x,w,v,u=J.bR(d),t=u.bP(d,new B.cVs())
t=A.W(t,t.$ti.i("D.E"))
x=u.bP(d,new B.cVt())
x=A.W(x,x.$ti.i("D.E"))
w=u.bP(d,new B.cVu())
w=A.W(w,w.$ti.i("D.E"))
v=u.bP(d,new B.cVv())
v=A.W(v,v.$ti.i("D.E"))
u=u.bP(d,new B.cVw())
u=A.W(u,u.$ti.i("D.E"))
return A.a([new A.S("Aguardam o sinal",t),new A.S("Em vigor",x),new A.S("Conclu\xeddos",w),new A.S("Cancelados",v),new A.S("Outros",u)],y.D)},
dQ5(){return new B.Nn(null)},
cVs:function cVs(){},
cVt:function cVt(){},
cVu:function cVu(){},
cVv:function cVv(){},
cVw:function cVw(){},
Nn:function Nn(d){this.a=d},
btV:function btV(){},
btU:function btU(d){this.a=d},
btQ:function btQ(d){this.a=d},
btT:function btT(d){this.a=d},
btS:function btS(d){this.a=d},
btR:function btR(d){this.a=d},
btO:function btO(){},
btP:function btP(){},
aJF:function aJF(d,e){this.c=d
this.a=e},
bZe:function bZe(d,e){this.a=d
this.b=e},
aLq:function aLq(d){this.a=d},
c2p:function c2p(d){this.a=d}},D,F,G
J=c[1]
A=c[0]
C=c[2]
E=c[101]
B=a.updateHolder(c[25],B)
D=c[391]
F=c[111]
G=c[248]
B.Nn.prototype={
b8(d,e){var x=null,w=e.E($.aqH(),y.d)
return A.cu(x,C.br,A.bM(!0,new A.pn(A.a([A.aB(x,A.aN(d,C.aO,y.A).w.r.b,x),D.bPH],y.u),A.iN(w,new B.btT(e),new B.btU(e),new B.btV(),!1,!0,!1),x),x,C.a3,!1),!0,x)}}
B.aJF.prototype={
t(d){var x=null,w=this.c,v=B.e2N(w),u=w.y,t=u<=0?0:C.j.aa(w.Q/u,0,1),s=w.c,r=A.U(A.f(s,x,x,x,x,C.S,x,x),1),q=A.Y(999),p=y.u
q=A.B(A.a([new A.co(s,44,w.d,!1,!0,x),C.a5,r,A.v(x,A.f(v.a,x,x,x,x,A.aK(x,x,v.c,x,x,x,x,x,x,x,x,12,x,x,C.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.m,x,x,new A.N(v.b,x,x,q,x,x,C.y),x,x,x,C.i7,x,x,x)],p),C.t,C.h,C.i,0,x)
r=A.a([w.r],y.x)
s=w.e
if(s!=null)r.push(A.Sp(s))
return A.aw(A.v(x,A.x(A.a([q,C.ay,A.f(C.e.Z(r,", "),x,x,x,x,C.J,x,x),C.V,new A.jU(t,5,x,C.bT,x),C.av,A.f("Recebido "+A.ay(w.Q,!0)+" de "+A.ay(u,!0),x,x,x,x,C.bF,x,x)],p),C.A,C.h,C.i),C.m,C.az,x,x,x,x,x,x,x,x,x),new B.bZe(d,w),x)}}
B.aLq.prototype={
t(d){return A.c3(new A.M(C.bI,A.x(A.a([D.c5b,C.cC,D.cmi,C.N,D.ceN,C.bb,E.dua("Ver pedidos",new B.c2p(d))],y.u),C.t,C.h,C.I),null),null,null)}}
var z=a.updateTypes(["z(hV)","V(V,hV)","e(r<hV>)"])
B.cVs.prototype={
$1(d){return d.as==="awaiting_deposit"},
$S:z+0}
B.cVt.prototype={
$1(d){var x=d.as
if(x!=="confirmed")x=x==="completed"&&d.Q+0.009<d.y
else x=!0
return x},
$S:z+0}
B.cVu.prototype={
$1(d){return d.as==="completed"&&d.Q+0.009>=d.y},
$S:z+0}
B.cVv.prototype={
$1(d){var x=d.as
return C.f.aM(x,"cancelled")||x==="expired"},
$S:z+0}
B.cVw.prototype={
$1(d){var x=d.as
return!C.e.v(D.bBd,x)&&!C.f.aM(x,"cancelled")},
$S:z+0}
B.btV.prototype={
$0(){return C.hl},
$S:73}
B.btU.prototype={
$2(d,e){return new A.jV("N\xe3o foi poss\xedvel carregar.",new B.btQ(this.a),null)},
$S:77}
B.btQ.prototype={
$0(){return this.a.ac($.aqH())},
$S:0}
B.btT.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(J.dx(d))x=D.ctW
else{x=y.u
w=A.a([new A.f4(new B.btR(d),j)],x)
for(v=B.e0H(d),u=y.r,t=0;t<5;++t){s=v[t]
r=s.b
q=J.a7(r)
if(q.gbF(r)){q=q.gA(r)
p=A.a([],x)
for(o=A.cH(r,0,u),n=J.ab(o.a),m=o.b,o=new A.b1(n,m,A.w(o).i("b1<1>"));o.q();){l=o.c
l=l>=0?new A.S(m+l,n.gC(n)):A.af(A.by())
k=A.a([],x)
if(l.a>0)k.push(D.atf)
k.push(new B.aJF(l.b,j))
C.e.m(p,k)}w.push(new A.cN(s.a+" ("+q+")",j,p,16,j))}}w.push(D.aE1)
x=A.CA(A.db(w,j,D.avE,j,!1,!1),j,new B.btS(this.a))}return x},
$S:z+2}
B.btS.prototype={
$0(){var x=0,w=A.n(y.v),v,u=this
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v=u.a.ac($.aqH())
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:1}
B.btR.prototype={
$1(d){var x=null,w=this.a,v=J.bR(w),u=v.c9(w,0,new B.btO()),t=v.c9(w,0,new B.btP()),s=A.Y(22),r=A.aX(C.be,C.K,1),q=A.f(A.ay(u,!1),x,x,x,x,C.qf,x,x),p=v.gA(w)
w=v.gA(w)===1?"contrato":"contratos"
w=A.f(""+p+" "+w,x,x,x,x,C.J,x,x)
v=u<=0?0:t/u
p=y.u
return A.v(x,A.x(A.a([D.ckl,q,w,C.af,new A.jU(v,10,x,x,x),C.af,A.eC(C.bq,A.a([new A.eV("Recebido "+A.ay(t,!1),C.en,x),new A.eV("Falta "+A.ay(C.j.aa(u-t,0,1/0),!1),C.eo,x)],p),C.m,C.bD,6,6)],p),C.A,C.h,C.i),C.m,x,x,new A.N(C.u,x,r,s,x,x,C.y),x,x,x,C.dc,x,x,x)},
$S:1610}
B.btO.prototype={
$2(d,e){return d+e.y},
$S:z+1}
B.btP.prototype={
$2(d,e){return d+e.Q},
$S:z+1}
B.bZe.prototype={
$0(){return F.dBY(this.a,this.b)},
$S:0}
B.c2p.prototype={
$0(){return A.ac(this.a).bR(0,"/partner-requests",null)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bt,[B.cVs,B.cVt,B.cVu,B.cVv,B.cVw,B.btT,B.btR])
w(B.Nn,A.eu)
x(A.bN,[B.btV,B.btQ,B.btS,B.bZe,B.c2p])
x(A.cj,[B.btU,B.btO,B.btP])
x(A.F,[B.aJF,B.aLq])})()
A.bw(b.typeUniverse,JSON.parse('{"Nn":{"J":[],"e":[],"h":[]},"aJF":{"F":[],"e":[],"h":[]},"aLq":{"F":[],"e":[],"h":[]}}'))
var y={d:A.A("ar<r<hV>>"),D:A.A("q<+(c,r<hV>)>"),x:A.A("q<c>"),u:A.A("q<e>"),A:A.A("dz"),r:A.A("hV"),v:A.A("~")};(function constants(){var x=a.makeConstList
D.atf=new A.kk(20,null,null,null,C.be,null)
D.avE=new A.a1(20,12,20,40)
D.aE1=new A.iW("Toca num contrato para ver o valor, o sinal, as condi\xe7\xf5es e falar com o cliente.",16,null)
D.bBd=x(["awaiting_deposit","confirmed","completed","expired"],y.x)
D.bPH=new A.mU("Contratos",null,null,20,!0,null)
D.bXx=new A.bV("Em an\xe1lise",C.ab,C.Z)
D.bXB=new A.bV("Cancelado",C.ab,C.Z)
D.bXT=new A.bV("Expirado",C.ab,C.Z)
D.NZ=new A.a6(1,0.984313725490196,0.9372549019607843,0.8274509803921568,C.H)
D.bXU=new A.bV("Aguarda sinal",D.NZ,C.l4)
D.bY7=new A.bV("Falta o restante",D.NZ,C.l4)
D.c5b=new A.YD(C.oX,-0.016,96,null)
D.ceN=new A.C("Quando um cliente aceitar uma proposta tua, o contrato aparece aqui com o valor, as condi\xe7\xf5es e os pagamentos.",null,G.Kd,C.a6,null,null,null,null,null,null)
D.ckl=new A.C("CONTRATADO",null,C.aE,null,null,null,null,null,null,null)
D.cmi=new A.C("Ainda sem contratos",null,C.aY,C.a6,null,null,null,null,null,null)
D.ctW=new B.aLq(null)})()};
(a=>{a["pm6kXCorIVO4eSeAxlk4dwYVjvQ="]=a.current})($__dart_deferred_initializers__);