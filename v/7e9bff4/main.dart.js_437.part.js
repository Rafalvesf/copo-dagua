((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dTz(d){return new A.GO(d,null)},
dyM(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dyL(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.hB||x===C.k4
case 1:x=d.y
return x===C.hC||x===C.e7
case 2:return d.y===C.f6}},
IO:function IO(d,e){this.a=d
this.b=e},
cZu:function cZu(){},
GO:function GO(d,e){this.d=d
this.a=e},
ajO:function ajO(){var _=this
_.d=_.w=$
_.c=_.a=null},
csT:function csT(d,e,f){this.a=d
this.b=e
this.c=f},
csM:function csM(d){this.a=d},
csN:function csN(d,e,f){this.a=d
this.b=e
this.c=f},
csO:function csO(){},
csP:function csP(){},
csQ:function csQ(d,e,f){this.a=d
this.b=e
this.c=f},
csR:function csR(){},
csS:function csS(){},
ct3:function ct3(d){this.a=d},
ct4:function ct4(d){this.a=d},
csZ:function csZ(d){this.a=d},
ct_:function ct_(d,e){this.a=d
this.b=e},
csY:function csY(d,e){this.a=d
this.b=e},
ct2:function ct2(){},
ct1:function ct1(d){this.a=d},
csU:function csU(d){this.a=d},
ct0:function ct0(d,e){this.a=d
this.b=e},
csV:function csV(){},
csW:function csW(){},
csX:function csX(){}},D,G,F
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
u.push(new G.XZ(v,new A.csT(this,e,v),!0,null))}return B.hr(u,0)},
b_z(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gN(),l=m.E($.dJJ(),y.w),k=l.gu(l)
if(k==null)k=C.n6
m=m.E($.o5().$1(n),y.T)
x=m.gu(m)
if(x==null)x=C.pt
w=B.a([],y.p)
for(m=J.ab(k),l=J.bP(x);m.p();){v=m.gB(m)
u=J.a7(v)
t=u.h(v,"booking_id")
s=B.dB(l.bK(x,new A.csM(B.y(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new F.Vj(new B.cn(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.csN(this,d,s),C.k.aQ(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.cK("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b6N(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gAL()===D.Bc?h.b_z(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dyM(h.gAL())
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
t=B.W(new B.a3(e,new A.csO(),x),w)
s=B.W(new B.a3(e,new A.csP(),x),w)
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
u.push(new F.Vj(new B.cn(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.Z(l,", "),"Responder",new A.csQ(h,d,o),C.k.aQ(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.cK("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.cK("Proposta enviada ("+v+")",g,B.a([h.W0(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a3<1>")
w=x.i("D.E")
j=B.W(new B.a3(e,new A.csR(),x),w)
i=B.W(new B.a3(e,new A.csS(),x),w)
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
if(w===$){switch(this.a.d){case"confirmados":x=D.aeo
break
case"concluidos":x=D.aep
break
default:x=D.Bc
break}w=this.w=x}return w},
bfp(d){return A.dyL(d,this.gAL())},
t(d){var x,w,v,u,t=this,s=null,r=t.gN().E($.o5().$1(s),y.T),q=r.gu(r),p=new A.ct3(q==null?C.pt:q),o=B.aK(d,C.aI,y.l).w,n=B.j_(C.ee,!1,new A.csZ(d),"Voltar"),m=B.a([],y.E)
for(x=0;x<3;++x){w=D.bvL[x]
v=A.dyM(w)
u=w===D.Bc?p.$1(w):s
m.push(new E.iq(v,t.gAL()===w,u,new A.ct_(t,w),s))}v=y.p
m=B.a([new B.cX(C.b9,s,s,n,s),C.O,D.cfs,C.R,E.Gh(m,16)],v)
C.e.n(m,B.iO(r,new A.ct0(t,d),new A.ct1(t),new A.ct2(),!1,!0,!1))
return B.cx(s,C.cI,B.bn(C.aj,B.a([B.d6(m,s,new B.Z(20,o.r.b+12,20,140),s,!1,!1),C.a8g],v),C.y,C.aq,s),!0,s)}}
var z=a.updateTypes(["C(fL)","u(IO)"])
A.cZu.prototype={
$1(d){return this.aKG(d)},
aKG(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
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
A.csT.prototype={
$0(){var x=this.c
return B.ac(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.csM.prototype={
$1(d){return d.a===this.a},
$S:33}
A.csN.prototype={
$0(){var x=this.c
return B.ac(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.csO.prototype={
$1(d){return!d.ax},
$S:33}
A.csP.prototype={
$1(d){return d.ax},
$S:33}
A.csQ.prototype={
$0(){var x=this.c
return B.ac(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.csR.prototype={
$1(d){return d.y===C.hC},
$S:33}
A.csS.prototype={
$1(d){return d.y===C.e7},
$S:33}
A.ct3.prototype={
$1(d){return J.dm(this.a,new A.ct4(d)).gA(0)},
$S:z+1}
A.ct4.prototype={
$1(d){return A.dyL(d,this.a)},
$S:33}
A.csZ.prototype={
$0(){return B.i2(this.a,!1)},
$S:0}
A.ct_.prototype={
$0(){var x=this.a
return x.m(new A.csY(x,this.b))},
$S:0}
A.csY.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.ct2.prototype={
$0(){return D.byY},
$S:64}
A.ct1.prototype={
$2(d,e){return B.a([new B.k_("N\xe3o foi poss\xedvel carregar.",new A.csU(this.a),null)],y.p)},
$S:309}
A.csU.prototype={
$0(){return this.a.gN().aa($.o5().$1(null))},
$S:0}
A.ct0.prototype={
$1(d){var x,w=null,v=this.a,u=J.bP(d),t=u.bK(d,v.gbfo()),s=B.W(t,t.$ti.i("D.E")),r=u.bK(d,new A.csV()).gA(0),q=u.bK(d,new A.csW()).gA(0),p=u.bK(d,new A.csX()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.Wd(new B.I(C.fb,B.eE(C.br,B.a([new B.eY(""+q+" por responder",C.mX,w),new B.eY(""+p+" "+t,C.et,w)],x),C.m,C.bF,8,8),w),w,"Pedidos recebidos",C.n4,w,u,""+r)],x)
C.e.n(x,v.b6N(this.b,s))
return x},
$S:1617}
A.csV.prototype={
$1(d){return d.at},
$S:33}
A.csW.prototype={
$1(d){return d.y===C.hB&&!d.ax},
$S:33}
A.csX.prototype={
$1(d){return d.ax&&d.y===C.k4},
$S:33};(function installTearOffs(){var x=a._instance_1u
x(A.ajO.prototype,"gbfo","bfp",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.IO,B.ff)
w(B.bs,[A.cZu,A.csM,A.csO,A.csP,A.csR,A.csS,A.ct3,A.ct4,A.ct0,A.csV,A.csW,A.csX])
x(A.GO,B.dG)
x(A.ajO,B.dA)
w(B.bM,[A.csT,A.csN,A.csQ,A.csZ,A.ct_,A.csY,A.ct2,A.csU])
x(A.ct1,B.cj)})()
B.bt(b.typeUniverse,JSON.parse('{"GO":{"K":[],"e":[],"h":[]},"ajO":{"a1":["GO"]}}'))
var y=(function rtii(){var x=B.B
return{T:x("ar<q<fL>>"),w:x("ar<q<a2<c,@>>>"),E:x("p<iq>"),t:x("p<a2<c,@>>"),s:x("p<c>"),p:x("p<e>"),D:x("q<a2<c,@>>"),f:x("a2<@,@>"),l:x("dw"),N:x("c"),z:x("@"),X:x("P?")}})();(function constants(){var x=a.makeConstList
D.Bc=new A.IO(0,"recebidos")
D.aeo=new A.IO(1,"confirmados")
D.aep=new A.IO(2,"concluidos")
D.bvL=x([D.Bc,D.aeo,D.aep],B.B("p<IO>"))
D.byY=x([C.a4l],y.p)
D.cfs=new B.A("Pedidos",null,C.fO,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"elN","dJJ",()=>C.bi.$1$1(new A.cZu(),y.D))})()};
(a=>{a["2KF04Tmq7P1oRnyqFIl+8EIvpd0="]=a.current})($__dart_deferred_initializers__);