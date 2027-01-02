((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dJQ(d){return new A.Gc(d,null)},
dpu(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dpt(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.hT||x===C.jR
case 1:x=d.y
return x===C.hg||x===C.dH
case 2:return d.y===C.eR}},
Ie:function Ie(d,e){this.a=d
this.b=e},
cRE:function cRE(){},
Gc:function Gc(d,e){this.d=d
this.a=e},
aiz:function aiz(){var _=this
_.d=_.w=$
_.c=_.a=null},
cnq:function cnq(d,e,f){this.a=d
this.b=e
this.c=f},
cnj:function cnj(d){this.a=d},
cnk:function cnk(d,e,f){this.a=d
this.b=e
this.c=f},
cnl:function cnl(){},
cnm:function cnm(){},
cnn:function cnn(d,e,f){this.a=d
this.b=e
this.c=f},
cno:function cno(){},
cnp:function cnp(){},
cnB:function cnB(d){this.a=d},
cnC:function cnC(d){this.a=d},
cnw:function cnw(d){this.a=d},
cnx:function cnx(d,e){this.a=d
this.b=e},
cnv:function cnv(d,e){this.a=d
this.b=e},
cnA:function cnA(){},
cnz:function cnz(d){this.a=d},
cnr:function cnr(d){this.a=d},
cny:function cny(d,e){this.a=d
this.b=e},
cns:function cns(){},
cnt:function cnt(){},
cnu:function cnu(){}},D,G,F
J=c[1]
B=c[0]
C=c[2]
E=c[183]
A=a.updateHolder(c[34],A)
D=c[362]
G=c[104]
F=c[97]
A.Ie.prototype={
J(){return"_BookingSegment."+this.b}}
A.Gc.prototype={
O(){return new A.aiz()}}
A.aiz.prototype={
UT(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.K)(f),++w){v=f[w]
u.push(new G.X7(v,new A.cnq(this,e,v),!0,null))}return B.hg(u,0)},
aXV(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gP(),l=m.F($.dA6(),y.w),k=l.gu(l)
if(k==null)k=C.mO
m=m.F($.nS().$1(n),y.T)
x=m.gu(m)
if(x==null)x=C.p5
w=B.a([],y.p)
for(m=J.ah(k),l=J.c4(x);m.q();){v=m.gD(m)
u=J.a7(v)
t=u.h(v,"booking_id")
s=B.et(l.bQ(x,new A.cnj(B.y(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new F.Uo(new B.co(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cnk(this,d,s),C.l.aO(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.cx("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b3P(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gAl()===D.AJ?h.aXV(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dpu(h.gAl())
switch(h.gAl().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gAl().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.cx(x,g,B.a([B.Un(C.ej,C.eq,v,w)],u),16,g)],u)}switch(h.gAl().a){case 0:x=B.a8(e).i("a5<1>")
w=x.i("z.E")
t=B.W(new B.a5(e,new A.cnl(),x),w)
s=B.W(new B.a5(e,new A.cnm(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.K)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.aw(m)+" "+C.aU[B.aj(m)-1]+" "+B.aA(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new F.Uo(new B.co(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a_(l,", "),"Responder",new A.cnn(h,d,o),C.l.aO(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.cx("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.cx("Proposta enviada ("+v+")",g,B.a([h.UT(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a5<1>")
w=x.i("z.E")
j=B.W(new B.a5(e,new A.cno(),x),w)
i=B.W(new B.a5(e,new A.cnp(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.cx("\xc0 espera do sinal ("+v+")",g,B.a([h.UT(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.cx("Confirmadas ("+v+")",g,B.a([h.UT(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.cx("Conclu\xeddos ("+e.length+")",g,B.a([h.UT(0,d,e)],x),16,g)],x)}},
gAl(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.adt
break
case"concluidos":x=D.adu
break
default:x=D.AJ
break}w=this.w=x}return w},
bcf(d){return A.dpt(d,this.gAl())},
t(d){var x,w,v,u,t=this,s=null,r=t.gP().F($.nS().$1(s),y.T),q=r.gu(r),p=new A.cnB(q==null?C.p5:q),o=B.aN(d,C.aT,y.l).w,n=B.iU(C.l7,!1,new A.cnw(d),"Voltar"),m=B.a([],y.E)
for(x=0;x<3;++x){w=D.buu[x]
v=A.dpu(w)
u=w===D.AJ?p.$1(w):s
m.push(new E.ik(v,t.gAl()===w,u,new A.cnx(t,w),s))}v=y.p
m=B.a([new B.d5(C.ba,s,s,n,s),C.N,D.ccS,C.V,E.FL(m,16)],v)
C.e.n(m,B.iv(r,new A.cny(t,d),new A.cnz(t),new A.cnA(),!1,!0,!1))
return B.cv(s,C.cF,B.bs(C.al,B.a([B.dc(m,s,new B.a0(20,o.r.b+12,20,140),s,!1,!1),C.a7p],v),C.x,C.au,s),!0,s)}}
var z=a.updateTypes(["A(fz)","u(Ie)"])
A.cRE.prototype={
$1(d){return this.aIt(d)},
aIt(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.R().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").al(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").U("status","open").Ch("requested_by_role","partner").cP(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.ah(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gD(p)
J.bc(r,B.e5(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.mO
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1581}
A.cnq.prototype={
$0(){var x=this.c
return B.ad(this.b).ah("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cnj.prototype={
$1(d){return d.a===this.a},
$S:33}
A.cnk.prototype={
$0(){var x=this.c
return B.ad(this.b).ah("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cnl.prototype={
$1(d){return!d.ax},
$S:33}
A.cnm.prototype={
$1(d){return d.ax},
$S:33}
A.cnn.prototype={
$0(){var x=this.c
return B.ad(this.b).ah("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cno.prototype={
$1(d){return d.y===C.hg},
$S:33}
A.cnp.prototype={
$1(d){return d.y===C.dH},
$S:33}
A.cnB.prototype={
$1(d){return J.dw(this.a,new A.cnC(d)).gA(0)},
$S:z+1}
A.cnC.prototype={
$1(d){return A.dpt(d,this.a)},
$S:33}
A.cnw.prototype={
$0(){return B.hW(this.a,!1)},
$S:0}
A.cnx.prototype={
$0(){var x=this.a
return x.p(new A.cnv(x,this.b))},
$S:0}
A.cnv.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cnA.prototype={
$0(){return D.bxC},
$S:61}
A.cnz.prototype={
$2(d,e){return B.a([new B.jR("N\xe3o foi poss\xedvel carregar.",new A.cnr(this.a),null)],y.p)},
$S:306}
A.cnr.prototype={
$0(){return this.a.gP().aj($.nS().$1(null))},
$S:0}
A.cny.prototype={
$1(d){var x,w=null,v=this.a,u=J.c4(d),t=u.bQ(d,v.gbce()),s=B.W(t,t.$ti.i("z.E")),r=u.bQ(d,new A.cns()).gA(0),q=u.bQ(d,new A.cnt()).gA(0),p=u.bQ(d,new A.cnu()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.LY(new B.M(C.hX,B.eE(C.bq,B.a([new B.eL(""+q+" por responder",C.kc,w),new B.eL(""+p+" "+t,C.ei,w)],x),C.n,C.bC,8,8),w),w,"Pedidos recebidos",C.lp,w,u,""+r)],x)
C.e.n(x,v.b3P(this.b,s))
return x},
$S:1582}
A.cns.prototype={
$1(d){return d.at},
$S:33}
A.cnt.prototype={
$1(d){return d.y===C.hT&&!d.ax},
$S:33}
A.cnu.prototype={
$1(d){return d.ax&&d.y===C.jR},
$S:33};(function installTearOffs(){var x=a._instance_1u
x(A.aiz.prototype,"gbce","bcf",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Ie,B.fi)
w(B.bz,[A.cRE,A.cnj,A.cnl,A.cnm,A.cno,A.cnp,A.cnB,A.cnC,A.cny,A.cns,A.cnt,A.cnu])
x(A.Gc,B.dD)
x(A.aiz,B.dx)
w(B.bQ,[A.cnq,A.cnk,A.cnn,A.cnw,A.cnx,A.cnv,A.cnA,A.cnr])
x(A.cnz,B.cs)})()
B.bB(b.typeUniverse,JSON.parse('{"Gc":{"I":[],"e":[],"h":[]},"aiz":{"Y":["Gc"]}}'))
var y=(function rtii(){var x=B.B
return{T:x("av<t<fz>>"),w:x("av<t<a3<c,@>>>"),E:x("r<ik>"),t:x("r<a3<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a3<c,@>>"),f:x("a3<@,@>"),l:x("dJ"),N:x("c"),z:x("@"),X:x("O?")}})();(function constants(){var x=a.makeConstList
D.AJ=new A.Ie(0,"recebidos")
D.adt=new A.Ie(1,"confirmados")
D.adu=new A.Ie(2,"concluidos")
D.buu=x([D.AJ,D.adt,D.adu],B.B("r<Ie>"))
D.bxC=x([C.a3x],y.p)
D.ccS=new B.D("Pedidos",null,C.hP,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"ebJ","dA6",()=>C.bp.$1$1(new A.cRE(),y.D))})()};
(a=>{a["hkXK3irvh8JJOPJxkPJ81Y7ztYY="]=a.current})($__dart_deferred_initializers__);