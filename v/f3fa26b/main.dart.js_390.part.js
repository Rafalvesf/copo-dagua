((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dDH(d){return new A.Fu(d,null)},
djI(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
djH(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.hR||x===C.jK
case 1:x=d.y
return x===C.hb||x===C.dG
case 2:return d.y===C.eO}},
Hx:function Hx(d,e){this.a=d
this.b=e},
cMw:function cMw(){},
Fu:function Fu(d,e){this.d=d
this.a=e},
ahb:function ahb(){var _=this
_.d=_.w=$
_.c=_.a=null},
cj7:function cj7(d,e,f){this.a=d
this.b=e
this.c=f},
cj0:function cj0(d){this.a=d},
cj1:function cj1(d,e,f){this.a=d
this.b=e
this.c=f},
cj2:function cj2(){},
cj3:function cj3(){},
cj4:function cj4(d,e,f){this.a=d
this.b=e
this.c=f},
cj5:function cj5(){},
cj6:function cj6(){},
cji:function cji(d){this.a=d},
cjj:function cjj(d){this.a=d},
cjd:function cjd(d){this.a=d},
cje:function cje(d,e){this.a=d
this.b=e},
cjc:function cjc(d,e){this.a=d
this.b=e},
cjh:function cjh(){},
cjg:function cjg(d){this.a=d},
cj8:function cj8(d){this.a=d},
cjf:function cjf(d,e){this.a=d
this.b=e},
cj9:function cj9(){},
cja:function cja(){},
cjb:function cjb(){}},D,G,F
J=c[1]
B=c[0]
C=c[2]
E=c[177]
A=a.updateHolder(c[34],A)
D=c[350]
G=c[102]
F=c[96]
A.Hx.prototype={
J(){return"_BookingSegment."+this.b}}
A.Fu.prototype={
O(){return new A.ahb()}}
A.ahb.prototype={
Ud(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.J)(f),++w){v=f[w]
u.push(new G.Wf(v,new A.cj7(this,e,v),!0,null))}return B.h9(u,0)},
aVA(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gR(),l=m.F($.du7(),y.w),k=l.gu(l)
if(k==null)k=C.mE
m=m.F($.nE().$1(n),y.T)
x=m.gu(m)
if(x==null)x=C.oQ
w=B.a([],y.p)
for(m=J.ag(k),l=J.c0(x);m.q();){v=m.gD(m)
u=J.a7(v)
t=u.h(v,"booking_id")
s=B.eD(l.bS(x,new A.cj0(B.y(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new F.TD(new B.ch(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cj1(this,d,s),C.k.aO(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.ct("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b1j(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzZ()===D.Ah?h.aVA(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.djI(h.gzZ())
switch(h.gzZ().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gzZ().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.ct(x,g,B.a([B.TC(C.eF,C.en,v,w)],u),16,g)],u)}switch(h.gzZ().a){case 0:x=B.a8(e).i("a6<1>")
w=x.i("z.E")
t=B.W(new B.a6(e,new A.cj2(),x),w)
s=B.W(new B.a6(e,new A.cj3(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.J)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.aw(m)+" "+C.aV[B.aj(m)-1]+" "+B.aC(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new F.TD(new B.ch(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.Y(l,", "),"Responder",new A.cj4(h,d,o),C.k.aO(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.ct("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.ct("Proposta enviada ("+v+")",g,B.a([h.Ud(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a6<1>")
w=x.i("z.E")
j=B.W(new B.a6(e,new A.cj5(),x),w)
i=B.W(new B.a6(e,new A.cj6(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.ct("\xc0 espera do sinal ("+v+")",g,B.a([h.Ud(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.ct("Confirmadas ("+v+")",g,B.a([h.Ud(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.ct("Conclu\xeddos ("+e.length+")",g,B.a([h.Ud(0,d,e)],x),16,g)],x)}},
gzZ(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.acV
break
case"concluidos":x=D.acW
break
default:x=D.Ah
break}w=this.w=x}return w},
b9p(d){return A.djH(d,this.gzZ())},
t(d){var x,w,v,u,t=this,s=null,r=t.gR().F($.nE().$1(s),y.T),q=r.gu(r),p=new A.cji(q==null?C.oQ:q),o=B.aO(d,C.aU,y.l).w,n=B.j2(C.l_,!1,new A.cjd(d),"Voltar"),m=B.a([],y.E)
for(x=0;x<3;++x){w=D.btM[x]
v=A.djI(w)
u=w===D.Ah?p.$1(w):s
m.push(new E.ic(v,t.gzZ()===w,u,new A.cje(t,w),s))}v=y.p
m=B.a([new B.d8(C.b9,s,s,n,s),C.M,D.cbR,C.V,E.F1(m,16)],v)
C.e.n(m,B.i8(r,new A.cjf(t,d),new A.cjg(t),new A.cjh(),!1,!0,!1))
return B.cq(s,C.cD,B.bu(C.an,B.a([B.d7(m,s,new B.Z(20,o.r.b+12,20,140),s,!1,!1),C.a6T],v),C.x,C.ay,s),!0,s)}}
var z=a.updateTypes(["B(fv)","u(Hx)"])
A.cMw.prototype={
$1(d){return this.aGr(d)},
aGr(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").ak(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").U("status","open").BR("requested_by_role","partner").cJ(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.ag(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gD(p)
J.bd(r,B.e2(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.mE
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1564}
A.cj7.prototype={
$0(){var x=this.c
return B.af(this.b).ai("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cj0.prototype={
$1(d){return d.a===this.a},
$S:32}
A.cj1.prototype={
$0(){var x=this.c
return B.af(this.b).ai("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cj2.prototype={
$1(d){return!d.ax},
$S:32}
A.cj3.prototype={
$1(d){return d.ax},
$S:32}
A.cj4.prototype={
$0(){var x=this.c
return B.af(this.b).ai("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cj5.prototype={
$1(d){return d.y===C.hb},
$S:32}
A.cj6.prototype={
$1(d){return d.y===C.dG},
$S:32}
A.cji.prototype={
$1(d){return J.dy(this.a,new A.cjj(d)).gA(0)},
$S:z+1}
A.cjj.prototype={
$1(d){return A.djH(d,this.a)},
$S:32}
A.cjd.prototype={
$0(){return B.hS(this.a,!1)},
$S:0}
A.cje.prototype={
$0(){var x=this.a
return x.p(new A.cjc(x,this.b))},
$S:0}
A.cjc.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cjh.prototype={
$0(){return D.bwU},
$S:61}
A.cjg.prototype={
$2(d,e){return B.a([new B.jl("N\xe3o foi poss\xedvel carregar.",new A.cj8(this.a),null)],y.p)},
$S:294}
A.cj8.prototype={
$0(){return this.a.gR().ah($.nE().$1(null))},
$S:0}
A.cjf.prototype={
$1(d){var x,w=null,v=this.a,u=J.c0(d),t=u.bS(d,v.gb9o()),s=B.W(t,t.$ti.i("z.E")),r=u.bS(d,new A.cj9()).gA(0),q=u.bS(d,new A.cja()).gA(0),p=u.bS(d,new A.cjb()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.Ld(new B.M(C.hW,B.ey(C.bq,B.a([new B.eE(""+q+" por responder",C.k8,w),new B.eE(""+p+" "+t,C.ed,w)],x),C.o,C.bA,8,8),w),w,"Pedidos recebidos",C.lg,w,u,""+r)],x)
C.e.n(x,v.b1j(this.b,s))
return x},
$S:1565}
A.cj9.prototype={
$1(d){return d.at},
$S:32}
A.cja.prototype={
$1(d){return d.y===C.hR&&!d.ax},
$S:32}
A.cjb.prototype={
$1(d){return d.ax&&d.y===C.jK},
$S:32};(function installTearOffs(){var x=a._instance_1u
x(A.ahb.prototype,"gb9o","b9p",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Hx,B.fo)
w(B.bz,[A.cMw,A.cj0,A.cj2,A.cj3,A.cj5,A.cj6,A.cji,A.cjj,A.cjf,A.cj9,A.cja,A.cjb])
x(A.Fu,B.dK)
x(A.ahb,B.dB)
w(B.bQ,[A.cj7,A.cj1,A.cj4,A.cjd,A.cje,A.cjc,A.cjh,A.cj8])
x(A.cjg,B.cx)})()
B.bC(b.typeUniverse,JSON.parse('{"Fu":{"I":[],"e":[],"h":[]},"ahb":{"Y":["Fu"]}}'))
var y=(function rtii(){var x=B.D
return{T:x("av<t<fv>>"),w:x("av<t<a4<c,@>>>"),E:x("r<ic>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dM"),N:x("c"),z:x("@"),X:x("P?")}})();(function constants(){var x=a.makeConstList
D.Ah=new A.Hx(0,"recebidos")
D.acV=new A.Hx(1,"confirmados")
D.acW=new A.Hx(2,"concluidos")
D.btM=x([D.Ah,D.acV,D.acW],B.D("r<Hx>"))
D.bwU=x([C.a2O],y.p)
D.cbR=new B.C("Pedidos",null,C.hN,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e57","du7",()=>C.bp.$1$1(new A.cMw(),y.D))})()};
(a=>{a["7Ktvs2++fOyIPIQb/kOn0WmPQNs="]=a.current})($__dart_deferred_initializers__);