((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dTC(d){return new A.GO(d,null)},
dyO(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dyN(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.hB||x===C.k4
case 1:x=d.y
return x===C.hC||x===C.e7
case 2:return d.y===C.f6}},
IO:function IO(d,e){this.a=d
this.b=e},
cZy:function cZy(){},
GO:function GO(d,e){this.d=d
this.a=e},
ajO:function ajO(){var _=this
_.d=_.w=$
_.c=_.a=null},
csU:function csU(d,e,f){this.a=d
this.b=e
this.c=f},
csN:function csN(d){this.a=d},
csO:function csO(d,e,f){this.a=d
this.b=e
this.c=f},
csP:function csP(){},
csQ:function csQ(){},
csR:function csR(d,e,f){this.a=d
this.b=e
this.c=f},
csS:function csS(){},
csT:function csT(){},
ct4:function ct4(d){this.a=d},
ct5:function ct5(d){this.a=d},
ct_:function ct_(d){this.a=d},
ct0:function ct0(d,e){this.a=d
this.b=e},
csZ:function csZ(d,e){this.a=d
this.b=e},
ct3:function ct3(){},
ct2:function ct2(d){this.a=d},
csV:function csV(d){this.a=d},
ct1:function ct1(d,e){this.a=d
this.b=e},
csW:function csW(){},
csX:function csX(){},
csY:function csY(){}},D,G,F
J=c[1]
B=c[0]
C=c[2]
E=c[200]
A=a.updateHolder(c[35],A)
D=c[399]
G=c[114]
F=c[105]
A.IO.prototype={
J(){return"_BookingSegment."+this.b}}
A.GO.prototype={
P(){return new A.ajO()}}
A.ajO.prototype={
W0(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.G)(f),++w){v=f[w]
u.push(new G.XZ(v,new A.csU(this,e,v),!0,null))}return B.hr(u,0)},
b_C(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gN(),l=m.E($.dJM(),y.w),k=l.gu(l)
if(k==null)k=C.n6
m=m.E($.o5().$1(n),y.T)
x=m.gu(m)
if(x==null)x=C.pt
w=B.a([],y.p)
for(m=J.ab(k),l=J.bP(x);m.p();){v=m.gB(m)
u=J.a7(v)
t=u.h(v,"booking_id")
s=B.dB(l.bK(x,new A.csN(B.y(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new F.Vj(new B.cn(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.csO(this,d,s),C.k.aQ(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.cK("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b6Q(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gAL()===D.Bc?h.b_C(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dyO(h.gAL())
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
return B.a([new B.cK(x,g,B.a([B.Vi(C.e_,C.eF,v,w)],u),16,g)],u)}switch(h.gAL().a){case 0:x=B.a8(e).i("a3<1>")
w=x.i("D.E")
t=B.W(new B.a3(e,new A.csP(),x),w)
s=B.W(new B.a3(e,new A.csQ(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.G)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.au(m)+" "+C.aJ[B.aj(m)-1]+" "+B.aB(m)],q)
k=o.CW
if(k!=null)l.push(B.o(k)+" pessoas")
u.push(new F.Vj(new B.cn(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.Z(l,", "),"Responder",new A.csR(h,d,o),C.k.aQ(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.cK("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.cK("Proposta enviada ("+v+")",g,B.a([h.W0(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a3<1>")
w=x.i("D.E")
j=B.W(new B.a3(e,new A.csS(),x),w)
i=B.W(new B.a3(e,new A.csT(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.cK("\xc0 espera do sinal ("+v+")",g,B.a([h.W0(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.cK("Confirmadas ("+v+")",g,B.a([h.W0(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.cK("Conclu\xeddos ("+e.length+")",g,B.a([h.W0(0,d,e)],x),16,g)],x)}},
gAL(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.aep
break
case"concluidos":x=D.aeq
break
default:x=D.Bc
break}w=this.w=x}return w},
bft(d){return A.dyN(d,this.gAL())},
t(d){var x,w,v,u,t=this,s=null,r=t.gN().E($.o5().$1(s),y.T),q=r.gu(r),p=new A.ct4(q==null?C.pt:q),o=B.aJ(d,C.aH,y.l).w,n=B.j_(C.ee,!1,new A.ct_(d),"Voltar"),m=B.a([],y.E)
for(x=0;x<3;++x){w=D.bvL[x]
v=A.dyO(w)
u=w===D.Bc?p.$1(w):s
m.push(new E.iq(v,t.gAL()===w,u,new A.ct0(t,w),s))}v=y.p
m=B.a([new B.cX(C.b9,s,s,n,s),C.O,D.cfs,C.R,E.Gh(m,16)],v)
C.e.n(m,B.iO(r,new A.ct1(t,d),new A.ct2(t),new A.ct3(),!1,!0,!1))
return B.cx(s,C.cI,B.bn(C.aj,B.a([B.d6(m,s,new B.Z(20,o.r.b+12,20,140),s,!1,!1),C.a8h],v),C.y,C.aq,s),!0,s)}}
var z=a.updateTypes(["C(fM)","u(IO)"])
A.cZy.prototype={
$1(d){return this.aKJ(d)},
aKJ(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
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
v=C.n6
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1616}
A.csU.prototype={
$0(){var x=this.c
return B.ac(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.csN.prototype={
$1(d){return d.a===this.a},
$S:33}
A.csO.prototype={
$0(){var x=this.c
return B.ac(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.csP.prototype={
$1(d){return!d.ax},
$S:33}
A.csQ.prototype={
$1(d){return d.ax},
$S:33}
A.csR.prototype={
$0(){var x=this.c
return B.ac(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.csS.prototype={
$1(d){return d.y===C.hC},
$S:33}
A.csT.prototype={
$1(d){return d.y===C.e7},
$S:33}
A.ct4.prototype={
$1(d){return J.dn(this.a,new A.ct5(d)).gA(0)},
$S:z+1}
A.ct5.prototype={
$1(d){return A.dyN(d,this.a)},
$S:33}
A.ct_.prototype={
$0(){return B.i2(this.a,!1)},
$S:0}
A.ct0.prototype={
$0(){var x=this.a
return x.m(new A.csZ(x,this.b))},
$S:0}
A.csZ.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.ct3.prototype={
$0(){return D.byY},
$S:68}
A.ct2.prototype={
$2(d,e){return B.a([new B.k_("N\xe3o foi poss\xedvel carregar.",new A.csV(this.a),null)],y.p)},
$S:307}
A.csV.prototype={
$0(){return this.a.gN().aa($.o5().$1(null))},
$S:0}
A.ct1.prototype={
$1(d){var x,w=null,v=this.a,u=J.bP(d),t=u.bK(d,v.gbfs()),s=B.W(t,t.$ti.i("D.E")),r=u.bK(d,new A.csW()).gA(0),q=u.bK(d,new A.csX()).gA(0),p=u.bK(d,new A.csY()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.Wd(new B.I(C.fb,B.eF(C.br,B.a([new B.eY(""+q+" por responder",C.mX,w),new B.eY(""+p+" "+t,C.et,w)],x),C.m,C.bF,8,8),w),w,"Pedidos recebidos",C.n4,w,u,""+r)],x)
C.e.n(x,v.b6Q(this.b,s))
return x},
$S:1617}
A.csW.prototype={
$1(d){return d.at},
$S:33}
A.csX.prototype={
$1(d){return d.y===C.hB&&!d.ax},
$S:33}
A.csY.prototype={
$1(d){return d.ax&&d.y===C.k4},
$S:33};(function installTearOffs(){var x=a._instance_1u
x(A.ajO.prototype,"gbfs","bft",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.IO,B.ff)
w(B.bs,[A.cZy,A.csN,A.csP,A.csQ,A.csS,A.csT,A.ct4,A.ct5,A.ct1,A.csW,A.csX,A.csY])
x(A.GO,B.dG)
x(A.ajO,B.dA)
w(B.bM,[A.csU,A.csO,A.csR,A.ct_,A.ct0,A.csZ,A.ct3,A.csV])
x(A.ct2,B.cj)})()
B.bt(b.typeUniverse,JSON.parse('{"GO":{"K":[],"e":[],"h":[]},"ajO":{"a1":["GO"]}}'))
var y=(function rtii(){var x=B.B
return{T:x("ar<q<fM>>"),w:x("ar<q<a2<c,@>>>"),E:x("p<iq>"),t:x("p<a2<c,@>>"),s:x("p<c>"),p:x("p<e>"),D:x("q<a2<c,@>>"),f:x("a2<@,@>"),l:x("dw"),N:x("c"),z:x("@"),X:x("P?")}})();(function constants(){var x=a.makeConstList
D.Bc=new A.IO(0,"recebidos")
D.aep=new A.IO(1,"confirmados")
D.aeq=new A.IO(2,"concluidos")
D.bvL=x([D.Bc,D.aep,D.aeq],B.B("p<IO>"))
D.byY=x([C.a4m],y.p)
D.cfs=new B.A("Pedidos",null,C.fO,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"elQ","dJM",()=>C.bi.$1$1(new A.cZy(),y.D))})()};
(a=>{a["NFEuKaQzw5ZcSFC75X49HnNCXCU="]=a.current})($__dart_deferred_initializers__);