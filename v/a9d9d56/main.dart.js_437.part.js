((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dTs(d){return new A.GO(d,null)},
dyF(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dyE(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.hA||x===C.k3
case 1:x=d.y
return x===C.hB||x===C.e7
case 2:return d.y===C.f5}},
IN:function IN(d,e){this.a=d
this.b=e},
cZn:function cZn(){},
GO:function GO(d,e){this.d=d
this.a=e},
ajO:function ajO(){var _=this
_.d=_.w=$
_.c=_.a=null},
csQ:function csQ(d,e,f){this.a=d
this.b=e
this.c=f},
csJ:function csJ(d){this.a=d},
csK:function csK(d,e,f){this.a=d
this.b=e
this.c=f},
csL:function csL(){},
csM:function csM(){},
csN:function csN(d,e,f){this.a=d
this.b=e
this.c=f},
csO:function csO(){},
csP:function csP(){},
ct0:function ct0(d){this.a=d},
ct1:function ct1(d){this.a=d},
csW:function csW(d){this.a=d},
csX:function csX(d,e){this.a=d
this.b=e},
csV:function csV(d,e){this.a=d
this.b=e},
ct_:function ct_(){},
csZ:function csZ(d){this.a=d},
csR:function csR(d){this.a=d},
csY:function csY(d,e){this.a=d
this.b=e},
csS:function csS(){},
csT:function csT(){},
csU:function csU(){}},D,G,F
J=c[1]
B=c[0]
C=c[2]
E=c[199]
A=a.updateHolder(c[35],A)
D=c[399]
G=c[114]
F=c[105]
A.IN.prototype={
J(){return"_BookingSegment."+this.b}}
A.GO.prototype={
P(){return new A.ajO()}}
A.ajO.prototype={
W0(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.G)(f),++w){v=f[w]
u.push(new G.XZ(v,new A.csQ(this,e,v),!0,null))}return B.hr(u,0)},
b_y(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gN(),l=m.E($.dJC(),y.w),k=l.gu(l)
if(k==null)k=C.n7
m=m.E($.o5().$1(n),y.T)
x=m.gu(m)
if(x==null)x=C.pu
w=B.a([],y.p)
for(m=J.ab(k),l=J.bO(x);m.p();){v=m.gB(m)
u=J.a7(v)
t=u.h(v,"booking_id")
s=B.dB(l.bK(x,new A.csJ(B.y(t==null?u.h(v,"quote_request_id"):t))))
if(s==null)continue
switch(u.h(v,"kind")){case"people":t="Pessoas"
break
case"time":t="Hora"
break
case"scope":t="O que inclui"
break
case"date":t="Outro dia"
break
default:t="Outra coisa"
break}r=B.y(u.h(v,"from_value"))
q=r==null?n:C.f.C(r)
if(q==null)q=""
v=B.y(u.h(v,"to_value"))
p=v==null?n:C.f.C(v)
if(p==null)p=""
v=s.d
u=s.as
r=s.Q
t+=": "
t=q.length===0?t+p:t+q+" \u2192 "+p
o=s.f
w.push(new F.Vi(new B.cn(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.csK(this,d,s),C.k.aQ(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.cJ("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b6L(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gAL()===D.Bd?h.b_y(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dyF(h.gAL())
switch(h.gAL().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gAL().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.cJ(x,g,B.a([B.Vh(C.e_,C.eD,v,w)],u),16,g)],u)}switch(h.gAL().a){case 0:x=B.a8(e).i("a3<1>")
w=x.i("D.E")
t=B.W(new B.a3(e,new A.csL(),x),w)
s=B.W(new B.a3(e,new A.csM(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.G)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.au(m)+" "+C.aI[B.aj(m)-1]+" "+B.aB(m)],q)
k=o.CW
if(k!=null)l.push(B.o(k)+" pessoas")
u.push(new F.Vi(new B.cn(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.Z(l,", "),"Responder",new A.csN(h,d,o),C.k.aQ(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.cJ("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.cJ("Proposta enviada ("+v+")",g,B.a([h.W0(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a3<1>")
w=x.i("D.E")
j=B.W(new B.a3(e,new A.csO(),x),w)
i=B.W(new B.a3(e,new A.csP(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.cJ("\xc0 espera do sinal ("+v+")",g,B.a([h.W0(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.cJ("Confirmadas ("+v+")",g,B.a([h.W0(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.cJ("Conclu\xeddos ("+e.length+")",g,B.a([h.W0(0,d,e)],x),16,g)],x)}},
gAL(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.aen
break
case"concluidos":x=D.aeo
break
default:x=D.Bd
break}w=this.w=x}return w},
bfn(d){return A.dyE(d,this.gAL())},
t(d){var x,w,v,u,t=this,s=null,r=t.gN().E($.o5().$1(s),y.T),q=r.gu(r),p=new A.ct0(q==null?C.pu:q),o=B.aK(d,C.aJ,y.l).w,n=B.j_(C.lr,!1,new A.csW(d),"Voltar"),m=B.a([],y.E)
for(x=0;x<3;++x){w=D.bvO[x]
v=A.dyF(w)
u=w===D.Bd?p.$1(w):s
m.push(new E.iq(v,t.gAL()===w,u,new A.csX(t,w),s))}v=y.p
m=B.a([new B.cX(C.b8,s,s,n,s),C.O,D.cfx,C.R,E.Gh(m,16)],v)
C.e.n(m,B.iO(r,new A.csY(t,d),new A.csZ(t),new A.ct_(),!1,!0,!1))
return B.cx(s,C.cI,B.bn(C.aj,B.a([B.d6(m,s,new B.Z(20,o.r.b+12,20,140),s,!1,!1),C.a8f],v),C.y,C.aq,s),!0,s)}}
var z=a.updateTypes(["C(fL)","u(IN)"])
A.cZn.prototype={
$1(d){return this.aKF(d)},
aKF(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&B.b()
x=7
return B.d(p.R("booking_change_requests").aj(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").T("status","open").CH("requested_by_role","partner").cr(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.ab(s),o=y.f,n=y.N,m=y.z;p.p();){q=p.gB(p)
J.b4(r,B.e7(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.n7
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1614}
A.csQ.prototype={
$0(){var x=this.c
return B.ac(this.b).af("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.csJ.prototype={
$1(d){return d.a===this.a},
$S:33}
A.csK.prototype={
$0(){var x=this.c
return B.ac(this.b).af("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.csL.prototype={
$1(d){return!d.ax},
$S:33}
A.csM.prototype={
$1(d){return d.ax},
$S:33}
A.csN.prototype={
$0(){var x=this.c
return B.ac(this.b).af("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.csO.prototype={
$1(d){return d.y===C.hB},
$S:33}
A.csP.prototype={
$1(d){return d.y===C.e7},
$S:33}
A.ct0.prototype={
$1(d){return J.dm(this.a,new A.ct1(d)).gA(0)},
$S:z+1}
A.ct1.prototype={
$1(d){return A.dyE(d,this.a)},
$S:33}
A.csW.prototype={
$0(){return B.i2(this.a,!1)},
$S:0}
A.csX.prototype={
$0(){var x=this.a
return x.m(new A.csV(x,this.b))},
$S:0}
A.csV.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.ct_.prototype={
$0(){return D.bz0},
$S:67}
A.csZ.prototype={
$2(d,e){return B.a([new B.k_("N\xe3o foi poss\xedvel carregar.",new A.csR(this.a),null)],y.p)},
$S:309}
A.csR.prototype={
$0(){return this.a.gN().aa($.o5().$1(null))},
$S:0}
A.csY.prototype={
$1(d){var x,w=null,v=this.a,u=J.bO(d),t=u.bK(d,v.gbfm()),s=B.W(t,t.$ti.i("D.E")),r=u.bK(d,new A.csS()).gA(0),q=u.bK(d,new A.csT()).gA(0),p=u.bK(d,new A.csU()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.Wc(new B.I(C.fa,B.eE(C.br,B.a([new B.eX(""+q+" por responder",C.mY,w),new B.eX(""+p+" "+t,C.er,w)],x),C.m,C.bF,8,8),w),w,"Pedidos recebidos",C.n5,w,u,""+r)],x)
C.e.n(x,v.b6L(this.b,s))
return x},
$S:1615}
A.csS.prototype={
$1(d){return d.at},
$S:33}
A.csT.prototype={
$1(d){return d.y===C.hA&&!d.ax},
$S:33}
A.csU.prototype={
$1(d){return d.ax&&d.y===C.k3},
$S:33};(function installTearOffs(){var x=a._instance_1u
x(A.ajO.prototype,"gbfm","bfn",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.IN,B.fe)
w(B.bs,[A.cZn,A.csJ,A.csL,A.csM,A.csO,A.csP,A.ct0,A.ct1,A.csY,A.csS,A.csT,A.csU])
x(A.GO,B.dG)
x(A.ajO,B.dA)
w(B.bM,[A.csQ,A.csK,A.csN,A.csW,A.csX,A.csV,A.ct_,A.csR])
x(A.csZ,B.ci)})()
B.bt(b.typeUniverse,JSON.parse('{"GO":{"K":[],"e":[],"h":[]},"ajO":{"a1":["GO"]}}'))
var y=(function rtii(){var x=B.B
return{T:x("ar<q<fL>>"),w:x("ar<q<a2<c,@>>>"),E:x("p<iq>"),t:x("p<a2<c,@>>"),s:x("p<c>"),p:x("p<e>"),D:x("q<a2<c,@>>"),f:x("a2<@,@>"),l:x("dw"),N:x("c"),z:x("@"),X:x("P?")}})();(function constants(){var x=a.makeConstList
D.Bd=new A.IN(0,"recebidos")
D.aen=new A.IN(1,"confirmados")
D.aeo=new A.IN(2,"concluidos")
D.bvO=x([D.Bd,D.aen,D.aeo],B.B("p<IN>"))
D.bz0=x([C.a4k],y.p)
D.cfx=new B.A("Pedidos",null,C.fN,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"elG","dJC",()=>C.bi.$1$1(new A.cZn(),y.D))})()};
(a=>{a["xhRAKnEVCEfk8v59iNvqtFbKgWg="]=a.current})($__dart_deferred_initializers__);