((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dKU(d){return new A.G3(d,null)},
drc(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
drb(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.hw||x===C.jZ
case 1:x=d.y
return x===C.hx||x===C.e3
case 2:return d.y===C.f0}},
HX:function HX(d,e){this.a=d
this.b=e},
cT6:function cT6(){},
G3:function G3(d,e){this.d=d
this.a=e},
ahY:function ahY(){var _=this
_.d=_.w=$
_.c=_.a=null},
cmn:function cmn(d,e,f){this.a=d
this.b=e
this.c=f},
cmg:function cmg(d){this.a=d},
cmh:function cmh(d,e,f){this.a=d
this.b=e
this.c=f},
cmi:function cmi(){},
cmj:function cmj(){},
cmk:function cmk(d,e,f){this.a=d
this.b=e
this.c=f},
cml:function cml(){},
cmm:function cmm(){},
cmy:function cmy(d){this.a=d},
cmz:function cmz(d){this.a=d},
cmt:function cmt(d){this.a=d},
cmu:function cmu(d,e){this.a=d
this.b=e},
cms:function cms(d,e){this.a=d
this.b=e},
cmx:function cmx(){},
cmw:function cmw(d){this.a=d},
cmo:function cmo(d){this.a=d},
cmv:function cmv(d,e){this.a=d
this.b=e},
cmp:function cmp(){},
cmq:function cmq(){},
cmr:function cmr(){}},D,G,F
J=c[1]
B=c[0]
C=c[2]
E=c[200]
A=a.updateHolder(c[35],A)
D=c[398]
G=c[114]
F=c[105]
A.HX.prototype={
J(){return"_BookingSegment."+this.b}}
A.G3.prototype={
R(){return new A.ahY()}}
A.ahY.prototype={
V5(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.G)(f),++w){v=f[w]
u.push(new G.WC(v,new A.cmn(this,e,v),!0,null))}return B.hh(u,0)},
aY_(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gO(),l=m.E($.dBA(),y.w),k=l.gu(l)
if(k==null)k=C.mT
m=m.E($.nG().$1(n),y.T)
x=m.gu(m)
if(x==null)x=C.pf
w=B.a([],y.p)
for(m=J.a9(k),l=J.bP(x);m.q();){v=m.gB(m)
u=J.a6(v)
t=u.h(v,"booking_id")
s=B.dy(l.bI(x,new A.cmg(B.x(t==null?u.h(v,"quote_request_id"):t))))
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
break}r=B.x(u.h(v,"from_value"))
q=r==null?n:C.f.C(r)
if(q==null)q=""
v=B.x(u.h(v,"to_value"))
p=v==null?n:C.f.C(v)
if(p==null)p=""
v=s.d
u=s.as
r=s.Q
t+=": "
t=q.length===0?t+p:t+q+" \u2192 "+p
o=s.f
w.push(new F.U4(new B.cm(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cmh(this,d,s),C.l.aM(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.cH("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b3X(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gA9()===D.AU?h.aY_(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.drc(h.gA9())
switch(h.gA9().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gA9().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.cH(x,g,B.a([B.U3(C.dG,C.eB,v,w)],u),16,g)],u)}switch(h.gA9().a){case 0:x=B.a7(e).i("a2<1>")
w=x.i("D.E")
t=B.Z(new B.a2(e,new A.cmi(),x),w)
s=B.Z(new B.a2(e,new A.cmj(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.G)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.as(m)+" "+C.aJ[B.ah(m)-1]+" "+B.aA(m)],q)
k=o.CW
if(k!=null)l.push(B.n(k)+" pessoas")
u.push(new F.U4(new B.cm(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a_(l,", "),"Responder",new A.cmk(h,d,o),C.l.aM(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.cH("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.cH("Proposta enviada ("+v+")",g,B.a([h.V5(0,d,s)],x),16,g))
return w
case 1:x=B.a7(e).i("a2<1>")
w=x.i("D.E")
j=B.Z(new B.a2(e,new A.cml(),x),w)
i=B.Z(new B.a2(e,new A.cmm(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.cH("\xc0 espera do sinal ("+v+")",g,B.a([h.V5(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.cH("Confirmadas ("+v+")",g,B.a([h.V5(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.cH("Conclu\xeddos ("+e.length+")",g,B.a([h.V5(0,d,e)],x),16,g)],x)}},
gA9(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.adP
break
case"concluidos":x=D.adQ
break
default:x=D.AU
break}w=this.w=x}return w},
bcn(d){return A.drb(d,this.gA9())},
t(d){var x,w,v,u,t=this,s=null,r=t.gO().E($.nG().$1(s),y.T),q=r.gu(r),p=new A.cmy(q==null?C.pf:q),o=B.aE(d,C.aI,y.l).w,n=B.iM(C.dR,!1,new A.cmt(d),"Voltar"),m=B.a([],y.E)
for(x=0;x<3;++x){w=D.bv6[x]
v=A.drc(w)
u=w===D.AU?p.$1(w):s
m.push(new E.ib(v,t.gA9()===w,u,new A.cmu(t,w),s))}v=y.p
m=B.a([new B.cT(C.bb,s,s,n,s),C.O,D.ceJ,C.R,E.Fy(m,16)],v)
C.e.n(m,B.ix(r,new A.cmv(t,d),new A.cmw(t),new A.cmx(),!1,!0,!1))
return B.cu(s,C.cG,B.bb(C.aj,B.a([B.d3(m,s,new B.Y(20,o.r.b+12,20,140),s,!1,!1),C.a7J],v),C.x,C.ao,s),!0,s)}}
var z=a.updateTypes(["B(fF)","w(HX)"])
A.cT6.prototype={
$1(d){return this.aIj(d)},
aIj(d){var x=0,w=B.m(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.M().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").ai(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").V("status","open").C1("requested_by_role","partner").ck(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.a9(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gB(p)
J.b4(r,B.f_(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.mT
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$$1,w)},
$S:1543}
A.cmn.prototype={
$0(){var x=this.c
return B.aa(this.b).ae("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cmg.prototype={
$1(d){return d.a===this.a},
$S:32}
A.cmh.prototype={
$0(){var x=this.c
return B.aa(this.b).ae("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cmi.prototype={
$1(d){return!d.ax},
$S:32}
A.cmj.prototype={
$1(d){return d.ax},
$S:32}
A.cmk.prototype={
$0(){var x=this.c
return B.aa(this.b).ae("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cml.prototype={
$1(d){return d.y===C.hx},
$S:32}
A.cmm.prototype={
$1(d){return d.y===C.e3},
$S:32}
A.cmy.prototype={
$1(d){return J.dl(this.a,new A.cmz(d)).gA(0)},
$S:z+1}
A.cmz.prototype={
$1(d){return A.drb(d,this.a)},
$S:32}
A.cmt.prototype={
$0(){return B.hT(this.a,!1)},
$S:0}
A.cmu.prototype={
$0(){var x=this.a
return x.m(new A.cms(x,this.b))},
$S:0}
A.cms.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cmx.prototype={
$0(){return D.byl},
$S:67}
A.cmw.prototype={
$2(d,e){return B.a([new B.jN("N\xe3o foi poss\xedvel carregar.",new A.cmo(this.a),null)],y.p)},
$S:236}
A.cmo.prototype={
$0(){return this.a.gO().a9($.nG().$1(null))},
$S:0}
A.cmv.prototype={
$1(d){var x,w=null,v=this.a,u=J.bP(d),t=u.bI(d,v.gbcm()),s=B.Z(t,t.$ti.i("D.E")),r=u.bI(d,new A.cmp()).gA(0),q=u.bI(d,new A.cmq()).gA(0),p=u.bI(d,new A.cmr()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.UX(new B.H(C.f5,B.ez(C.br,B.a([new B.eT(""+q+" por responder",C.mL,w),new B.eT(""+p+" "+t,C.eq,w)],x),C.m,C.bE,8,8),w),w,"Pedidos recebidos",C.mU,w,u,""+r)],x)
C.e.n(x,v.b3X(this.b,s))
return x},
$S:1544}
A.cmp.prototype={
$1(d){return d.at},
$S:32}
A.cmq.prototype={
$1(d){return d.y===C.hw&&!d.ax},
$S:32}
A.cmr.prototype={
$1(d){return d.ax&&d.y===C.jZ},
$S:32};(function installTearOffs(){var x=a._instance_1u
x(A.ahY.prototype,"gbcm","bcn",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.HX,B.f9)
w(B.bo,[A.cT6,A.cmg,A.cmi,A.cmj,A.cml,A.cmm,A.cmy,A.cmz,A.cmv,A.cmp,A.cmq,A.cmr])
x(A.G3,B.dC)
x(A.ahY,B.dx)
w(B.bN,[A.cmn,A.cmh,A.cmk,A.cmt,A.cmu,A.cms,A.cmx,A.cmo])
x(A.cmw,B.cf)})()
B.bp(b.typeUniverse,JSON.parse('{"G3":{"I":[],"e":[]},"ahY":{"a_":["G3"]}}'))
var y=(function rtii(){var x=B.A
return{T:x("aq<r<fF>>"),w:x("aq<r<a4<c,@>>>"),E:x("o<ib>"),t:x("o<a4<c,@>>"),s:x("o<c>"),p:x("o<e>"),D:x("r<a4<c,@>>"),f:x("a4<@,@>"),l:x("dr"),N:x("c"),z:x("@"),X:x("R?")}})();(function constants(){var x=a.makeConstList
D.AU=new A.HX(0,"recebidos")
D.adP=new A.HX(1,"confirmados")
D.adQ=new A.HX(2,"concluidos")
D.bv6=x([D.AU,D.adP,D.adQ],B.A("o<HX>"))
D.byl=x([C.a3O],y.p)
D.ceJ=new B.z("Pedidos",null,C.fJ,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"ebJ","dBA",()=>C.bh.$1$1(new A.cT6(),y.D))})()};
(a=>{a["VTyqvcop4oAIXSYuoa+TDS286KM="]=a.current})($__dart_deferred_initializers__);