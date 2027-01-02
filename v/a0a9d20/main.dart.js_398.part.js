((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dK8(d){return new A.Gd(d,null)},
dpN(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dpM(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.hY||x===C.jR
case 1:x=d.y
return x===C.hk||x===C.dH
case 2:return d.y===C.eR}},
Ie:function Ie(d,e){this.a=d
this.b=e},
cRW:function cRW(){},
Gd:function Gd(d,e){this.d=d
this.a=e},
aiz:function aiz(){var _=this
_.d=_.w=$
_.c=_.a=null},
cnu:function cnu(d,e,f){this.a=d
this.b=e
this.c=f},
cnn:function cnn(d){this.a=d},
cno:function cno(d,e,f){this.a=d
this.b=e
this.c=f},
cnp:function cnp(){},
cnq:function cnq(){},
cnr:function cnr(d,e,f){this.a=d
this.b=e
this.c=f},
cns:function cns(){},
cnt:function cnt(){},
cnF:function cnF(d){this.a=d},
cnG:function cnG(d){this.a=d},
cnA:function cnA(d){this.a=d},
cnB:function cnB(d,e){this.a=d
this.b=e},
cnz:function cnz(d,e){this.a=d
this.b=e},
cnE:function cnE(){},
cnD:function cnD(d){this.a=d},
cnv:function cnv(d){this.a=d},
cnC:function cnC(d,e){this.a=d
this.b=e},
cnw:function cnw(){},
cnx:function cnx(){},
cny:function cny(){}},D,G,F
J=c[1]
B=c[0]
C=c[2]
E=c[185]
A=a.updateHolder(c[34],A)
D=c[366]
G=c[105]
F=c[98]
A.Ie.prototype={
J(){return"_BookingSegment."+this.b}}
A.Gd.prototype={
O(){return new A.aiz()}}
A.aiz.prototype={
UU(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.K)(f),++w){v=f[w]
u.push(new G.X8(v,new A.cnu(this,e,v),!0,null))}return B.hi(u,0)},
aXX(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gP(),l=m.F($.dAq(),y.w),k=l.gu(l)
if(k==null)k=C.mQ
m=m.F($.nS().$1(n),y.T)
x=m.gu(m)
if(x==null)x=C.p7
w=B.a([],y.p)
for(m=J.ag(k),l=J.c3(x);m.q();){v=m.gD(m)
u=J.a7(v)
t=u.h(v,"booking_id")
s=B.et(l.bQ(x,new A.cnn(B.y(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new F.Ur(new B.cm(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cno(this,d,s),C.l.aO(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.cy("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b3R(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gAl()===D.AL?h.aXX(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dpN(h.gAl())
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
return B.a([new B.cy(x,g,B.a([B.Uq(C.ek,C.er,v,w)],u),16,g)],u)}switch(h.gAl().a){case 0:x=B.a8(e).i("a4<1>")
w=x.i("z.E")
t=B.W(new B.a4(e,new A.cnp(),x),w)
s=B.W(new B.a4(e,new A.cnq(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.K)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.aw(m)+" "+C.aN[B.ai(m)-1]+" "+B.aB(m)],q)
k=o.CW
if(k!=null)l.push(B.o(k)+" pessoas")
u.push(new F.Ur(new B.cm(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.Y(l,", "),"Responder",new A.cnr(h,d,o),C.l.aO(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.cy("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.cy("Proposta enviada ("+v+")",g,B.a([h.UU(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a4<1>")
w=x.i("z.E")
j=B.W(new B.a4(e,new A.cns(),x),w)
i=B.W(new B.a4(e,new A.cnt(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.cy("\xc0 espera do sinal ("+v+")",g,B.a([h.UU(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.cy("Confirmadas ("+v+")",g,B.a([h.UU(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.cy("Conclu\xeddos ("+e.length+")",g,B.a([h.UU(0,d,e)],x),16,g)],x)}},
gAl(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.adE
break
case"concluidos":x=D.adF
break
default:x=D.AL
break}w=this.w=x}return w},
bch(d){return A.dpM(d,this.gAl())},
t(d){var x,w,v,u,t=this,s=null,r=t.gP().F($.nS().$1(s),y.T),q=r.gu(r),p=new A.cnF(q==null?C.p7:q),o=B.aN(d,C.aO,y.l).w,n=B.iU(C.l7,!1,new A.cnA(d),"Voltar"),m=B.a([],y.E)
for(x=0;x<3;++x){w=D.buC[x]
v=A.dpN(w)
u=w===D.AL?p.$1(w):s
m.push(new E.ik(v,t.gAl()===w,u,new A.cnB(t,w),s))}v=y.p
m=B.a([new B.d6(C.b9,s,s,n,s),C.N,D.cd2,C.V,E.FM(m,16)],v)
C.e.n(m,B.iJ(r,new A.cnC(t,d),new A.cnD(t),new A.cnE(),!1,!0,!1))
return B.cw(s,C.cF,B.br(C.al,B.a([B.d9(m,s,new B.a_(20,o.r.b+12,20,140),s,!1,!1),C.a7y],v),C.x,C.au,s),!0,s)}}
var z=a.updateTypes(["B(fB)","u(Ie)"])
A.cRW.prototype={
$1(d){return this.aIu(d)},
aIu(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.R().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").am(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").U("status","open").Ch("requested_by_role","partner").cL(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.ag(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gD(p)
J.ba(r,B.e5(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.mQ
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1583}
A.cnu.prototype={
$0(){var x=this.c
return B.ad(this.b).ah("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cnn.prototype={
$1(d){return d.a===this.a},
$S:33}
A.cno.prototype={
$0(){var x=this.c
return B.ad(this.b).ah("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cnp.prototype={
$1(d){return!d.ax},
$S:33}
A.cnq.prototype={
$1(d){return d.ax},
$S:33}
A.cnr.prototype={
$0(){var x=this.c
return B.ad(this.b).ah("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cns.prototype={
$1(d){return d.y===C.hk},
$S:33}
A.cnt.prototype={
$1(d){return d.y===C.dH},
$S:33}
A.cnF.prototype={
$1(d){return J.dx(this.a,new A.cnG(d)).gA(0)},
$S:z+1}
A.cnG.prototype={
$1(d){return A.dpM(d,this.a)},
$S:33}
A.cnA.prototype={
$0(){return B.hX(this.a,!1)},
$S:0}
A.cnB.prototype={
$0(){var x=this.a
return x.p(new A.cnz(x,this.b))},
$S:0}
A.cnz.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cnE.prototype={
$0(){return D.bxL},
$S:61}
A.cnD.prototype={
$2(d,e){return B.a([new B.jS("N\xe3o foi poss\xedvel carregar.",new A.cnv(this.a),null)],y.p)},
$S:306}
A.cnv.prototype={
$0(){return this.a.gP().ai($.nS().$1(null))},
$S:0}
A.cnC.prototype={
$1(d){var x,w=null,v=this.a,u=J.c3(d),t=u.bQ(d,v.gbcg()),s=B.W(t,t.$ti.i("z.E")),r=u.bQ(d,new A.cnw()).gA(0),q=u.bQ(d,new A.cnx()).gA(0),p=u.bQ(d,new A.cny()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.LZ(new B.M(C.ht,B.eA(C.bq,B.a([new B.eL(""+q+" por responder",C.kc,w),new B.eL(""+p+" "+t,C.ej,w)],x),C.n,C.bA,8,8),w),w,"Pedidos recebidos",C.lp,w,u,""+r)],x)
C.e.n(x,v.b3R(this.b,s))
return x},
$S:1584}
A.cnw.prototype={
$1(d){return d.at},
$S:33}
A.cnx.prototype={
$1(d){return d.y===C.hY&&!d.ax},
$S:33}
A.cny.prototype={
$1(d){return d.ax&&d.y===C.jR},
$S:33};(function installTearOffs(){var x=a._instance_1u
x(A.aiz.prototype,"gbcg","bch",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Ie,B.fi)
w(B.by,[A.cRW,A.cnn,A.cnp,A.cnq,A.cns,A.cnt,A.cnF,A.cnG,A.cnC,A.cnw,A.cnx,A.cny])
x(A.Gd,B.dD)
x(A.aiz,B.dy)
w(B.bP,[A.cnu,A.cno,A.cnr,A.cnA,A.cnB,A.cnz,A.cnE,A.cnv])
x(A.cnD,B.cr)})()
B.bA(b.typeUniverse,JSON.parse('{"Gd":{"I":[],"e":[],"h":[]},"aiz":{"Z":["Gd"]}}'))
var y=(function rtii(){var x=B.A
return{T:x("au<t<fB>>"),w:x("au<t<a3<c,@>>>"),E:x("r<ik>"),t:x("r<a3<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a3<c,@>>"),f:x("a3<@,@>"),l:x("dF"),N:x("c"),z:x("@"),X:x("O?")}})();(function constants(){var x=a.makeConstList
D.AL=new A.Ie(0,"recebidos")
D.adE=new A.Ie(1,"confirmados")
D.adF=new A.Ie(2,"concluidos")
D.buC=x([D.AL,D.adE,D.adF],B.A("r<Ie>"))
D.bxL=x([C.a3F],y.p)
D.cd2=new B.C("Pedidos",null,C.hg,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"ec3","dAq",()=>C.bo.$1$1(new A.cRW(),y.D))})()};
(a=>{a["Khl/xRGyWO2L2h7DBEmLAOWVoKA="]=a.current})($__dart_deferred_initializers__);