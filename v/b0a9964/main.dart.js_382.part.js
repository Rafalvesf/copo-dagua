((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dCt(d){return new A.Fn(d,null)},
dir(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
diq(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.fL||x===C.ik
case 1:x=d.y
return x===C.ft||x===C.d5
case 2:return d.y===C.eh}},
Ho:function Ho(d,e){this.a=d
this.b=e},
cLo:function cLo(){},
Fn:function Fn(d,e){this.d=d
this.a=e},
agY:function agY(){var _=this
_.d=_.w=$
_.c=_.a=null},
cio:function cio(d,e,f){this.a=d
this.b=e
this.c=f},
cih:function cih(d){this.a=d},
cii:function cii(d,e,f){this.a=d
this.b=e
this.c=f},
cij:function cij(){},
cik:function cik(){},
cil:function cil(d,e,f){this.a=d
this.b=e
this.c=f},
cim:function cim(){},
cin:function cin(){},
ciz:function ciz(d){this.a=d},
ciA:function ciA(d){this.a=d},
ciu:function ciu(d){this.a=d},
civ:function civ(d,e){this.a=d
this.b=e},
cit:function cit(d,e){this.a=d
this.b=e},
ciy:function ciy(){},
cix:function cix(d){this.a=d},
cip:function cip(d){this.a=d},
ciw:function ciw(d,e){this.a=d
this.b=e},
ciq:function ciq(){},
cir:function cir(){},
cis:function cis(){}},D,G,F
J=c[1]
B=c[0]
C=c[2]
E=c[177]
A=a.updateHolder(c[34],A)
D=c[346]
G=c[103]
F=c[97]
A.Ho.prototype={
J(){return"_BookingSegment."+this.b}}
A.Fn.prototype={
P(){return new A.agY()}}
A.agY.prototype={
U6(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.J)(f),++w){v=f[w]
u.push(new G.W7(v,new A.cio(this,e,v),!0,null))}return B.ha(u,0)},
aVq(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gR(),l=m.F($.dsU(),y.w),k=l.gu(l)
if(k==null)k=C.mw
m=m.F($.nC().$1(n),y.T)
x=m.gu(m)
if(x==null)x=C.oM
w=B.a([],y.p)
for(m=J.ag(k),l=J.c0(x);m.q();){v=m.gD(m)
u=J.a7(v)
t=u.h(v,"booking_id")
s=B.eJ(l.bP(x,new A.cih(B.y(t==null?u.h(v,"quote_request_id"):t))))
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
q=r==null?n:C.f.B(r)
if(q==null)q=""
v=B.y(u.h(v,"to_value"))
p=v==null?n:C.f.B(v)
if(p==null)p=""
v=s.d
u=s.as
r=s.Q
t+=": "
t=q.length===0?t+p:t+q+" \u2192 "+p
o=s.f
w.push(new F.Tw(new B.cd(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cii(this,d,s),C.k.aM(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.ct("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b18(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzV()===D.Ag?h.aVq(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dir(h.gzV())
switch(h.gzV().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gzV().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.ct(x,g,B.a([B.Tv(C.eD,C.em,v,w)],u),16,g)],u)}switch(h.gzV().a){case 0:x=B.a8(e).i("a6<1>")
w=x.i("z.E")
t=B.V(new B.a6(e,new A.cij(),x),w)
s=B.V(new B.a6(e,new A.cik(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.J)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.aw(m)+" "+C.b_[B.ak(m)-1]+" "+B.aA(m)],q)
k=o.CW
if(k!=null)l.push(B.o(k)+" pessoas")
u.push(new F.Tw(new B.cd(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.Z(l,", "),"Responder",new A.cil(h,d,o),C.k.aM(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.ct("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.ct("Proposta enviada ("+v+")",g,B.a([h.U6(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a6<1>")
w=x.i("z.E")
j=B.V(new B.a6(e,new A.cim(),x),w)
i=B.V(new B.a6(e,new A.cin(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.ct("\xc0 espera do sinal ("+v+")",g,B.a([h.U6(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.ct("Confirmadas ("+v+")",g,B.a([h.U6(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.ct("Conclu\xeddos ("+e.length+")",g,B.a([h.U6(0,d,e)],x),16,g)],x)}},
gzV(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.acB
break
case"concluidos":x=D.acC
break
default:x=D.Ag
break}w=this.w=x}return w},
b9e(d){return A.diq(d,this.gzV())},
t(d){var x,w,v,u,t=this,s=null,r=t.gR().F($.nC().$1(s),y.T),q=r.gu(r),p=new A.ciz(q==null?C.oM:q),o=B.aO(d,C.aU,y.l).w,n=B.iZ(C.k1,!1,new A.ciu(d),"Voltar"),m=B.a([],y.E)
for(x=0;x<3;++x){w=D.btb[x]
v=A.dir(w)
u=w===D.Ag?p.$1(w):s
m.push(new E.ic(v,t.gzV()===w,u,new A.civ(t,w),s))}v=y.p
m=B.a([new B.df(C.bc,s,s,n,s),C.M,D.cbd,C.V,E.EW(m,16)],v)
C.e.n(m,B.i7(r,new A.ciw(t,d),new A.cix(t),new A.ciy(),!1,!0,!1))
return B.cE(s,C.dd,B.bz(C.ao,B.a([B.d7(m,s,new B.Y(20,o.r.b+12,20,140),s,!1,!1),C.a6x],v),C.x,C.ay,s),!0,s)}}
var z=a.updateTypes(["B(fv)","u(Ho)"])
A.cLo.prototype={
$1(d){return this.aGf(d)},
aGf(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").aj(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").U("status","open").BM("requested_by_role","partner").cJ(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.ag(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gD(p)
J.bc(r,B.e1(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.mw
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1561}
A.cio.prototype={
$0(){var x=this.c
return B.ad(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cih.prototype={
$1(d){return d.a===this.a},
$S:28}
A.cii.prototype={
$0(){var x=this.c
return B.ad(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cij.prototype={
$1(d){return!d.ax},
$S:28}
A.cik.prototype={
$1(d){return d.ax},
$S:28}
A.cil.prototype={
$0(){var x=this.c
return B.ad(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cim.prototype={
$1(d){return d.y===C.ft},
$S:28}
A.cin.prototype={
$1(d){return d.y===C.d5},
$S:28}
A.ciz.prototype={
$1(d){return J.dR(this.a,new A.ciA(d)).gA(0)},
$S:z+1}
A.ciA.prototype={
$1(d){return A.diq(d,this.a)},
$S:28}
A.ciu.prototype={
$0(){return B.hP(this.a,!1)},
$S:0}
A.civ.prototype={
$0(){var x=this.a
return x.p(new A.cit(x,this.b))},
$S:0}
A.cit.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.ciy.prototype={
$0(){return D.bwi},
$S:61}
A.cix.prototype={
$2(d,e){return B.a([new B.jj("N\xe3o foi poss\xedvel carregar.",new A.cip(this.a),null)],y.p)},
$S:295}
A.cip.prototype={
$0(){return this.a.gR().ai($.nC().$1(null))},
$S:0}
A.ciw.prototype={
$1(d){var x,w=null,v=this.a,u=J.c0(d),t=u.bP(d,v.gb9d()),s=B.V(t,t.$ti.i("z.E")),r=u.bP(d,new A.ciq()).gA(0),q=u.bP(d,new A.cir()).gA(0),p=u.bP(d,new A.cis()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.L4(new B.N(C.iu,B.ew(C.bq,B.a([new B.eD(""+q+" por responder",C.k7,w),new B.eD(""+p+" "+t,C.e9,w)],x),C.p,C.bA,8,8),w),w,"Pedidos recebidos",C.la,w,u,""+r)],x)
C.e.n(x,v.b18(this.b,s))
return x},
$S:1562}
A.ciq.prototype={
$1(d){return d.at},
$S:28}
A.cir.prototype={
$1(d){return d.y===C.fL&&!d.ax},
$S:28}
A.cis.prototype={
$1(d){return d.ax&&d.y===C.ik},
$S:28};(function installTearOffs(){var x=a._instance_1u
x(A.agY.prototype,"gb9d","b9e",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Ho,B.fs)
w(B.bA,[A.cLo,A.cih,A.cij,A.cik,A.cim,A.cin,A.ciz,A.ciA,A.ciw,A.ciq,A.cir,A.cis])
x(A.Fn,B.dI)
x(A.agY,B.dB)
w(B.bQ,[A.cio,A.cii,A.cil,A.ciu,A.civ,A.cit,A.ciy,A.cip])
x(A.cix,B.cA)})()
B.bC(b.typeUniverse,JSON.parse('{"Fn":{"I":[],"e":[],"h":[]},"agY":{"Z":["Fn"]}}'))
var y=(function rtii(){var x=B.C
return{T:x("au<t<fv>>"),w:x("au<t<a5<c,@>>>"),E:x("r<ic>"),t:x("r<a5<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a5<c,@>>"),f:x("a5<@,@>"),l:x("dE"),N:x("c"),z:x("@"),X:x("P?")}})();(function constants(){var x=a.makeConstList
D.Ag=new A.Ho(0,"recebidos")
D.acB=new A.Ho(1,"confirmados")
D.acC=new A.Ho(2,"concluidos")
D.btb=x([D.Ag,D.acB,D.acC],B.C("r<Ho>"))
D.bwi=x([C.a2s],y.p)
D.cbd=new B.D("Pedidos",null,C.hN,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e3Q","dsU",()=>C.bn.$1$1(new A.cLo(),y.D))})()};
(a=>{a["WpsrJ0COIiWnI42kZV7UJqcwMb0="]=a.current})($__dart_deferred_initializers__);