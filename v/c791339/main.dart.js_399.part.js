((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dK4(d){return new A.Gd(d,null)},
dpI(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dpH(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.hW||x===C.jR
case 1:x=d.y
return x===C.hj||x===C.dH
case 2:return d.y===C.eS}},
If:function If(d,e){this.a=d
this.b=e},
cRS:function cRS(){},
Gd:function Gd(d,e){this.d=d
this.a=e},
aiy:function aiy(){var _=this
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
E=c[185]
A=a.updateHolder(c[34],A)
D=c[367]
G=c[105]
F=c[98]
A.If.prototype={
J(){return"_BookingSegment."+this.b}}
A.Gd.prototype={
O(){return new A.aiy()}}
A.aiy.prototype={
UU(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.K)(f),++w){v=f[w]
u.push(new G.X8(v,new A.cnq(this,e,v),!0,null))}return B.hi(u,0)},
aXX(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gP(),l=m.F($.dAl(),y.w),k=l.gu(l)
if(k==null)k=C.mQ
m=m.F($.nS().$1(n),y.T)
x=m.gu(m)
if(x==null)x=C.p7
w=B.a([],y.p)
for(m=J.ag(k),l=J.c4(x);m.q();){v=m.gD(m)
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
w.push(new F.Uq(new B.cn(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cnk(this,d,s),C.l.aO(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.cy("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b3R(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gAl()===D.AL?h.aXX(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dpI(h.gAl())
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
return B.a([new B.cy(x,g,B.a([B.Up(C.ek,C.er,v,w)],u),16,g)],u)}switch(h.gAl().a){case 0:x=B.a8(e).i("a4<1>")
w=x.i("z.E")
t=B.W(new B.a4(e,new A.cnl(),x),w)
s=B.W(new B.a4(e,new A.cnm(),x),w)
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
u.push(new F.Uq(new B.cn(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.Y(l,", "),"Responder",new A.cnn(h,d,o),C.l.aO(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.cy("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.cy("Proposta enviada ("+v+")",g,B.a([h.UU(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a4<1>")
w=x.i("z.E")
j=B.W(new B.a4(e,new A.cno(),x),w)
i=B.W(new B.a4(e,new A.cnp(),x),w)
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
if(w===$){switch(this.a.d){case"confirmados":x=D.adA
break
case"concluidos":x=D.adB
break
default:x=D.AL
break}w=this.w=x}return w},
bch(d){return A.dpH(d,this.gAl())},
t(d){var x,w,v,u,t=this,s=null,r=t.gP().F($.nS().$1(s),y.T),q=r.gu(r),p=new A.cnB(q==null?C.p7:q),o=B.aN(d,C.aR,y.l).w,n=B.iU(C.l7,!1,new A.cnw(d),"Voltar"),m=B.a([],y.E)
for(x=0;x<3;++x){w=D.buA[x]
v=A.dpI(w)
u=w===D.AL?p.$1(w):s
m.push(new E.ik(v,t.gAl()===w,u,new A.cnx(t,w),s))}v=y.p
m=B.a([new B.d6(C.b9,s,s,n,s),C.N,D.cd1,C.V,E.FM(m,16)],v)
C.e.n(m,B.iJ(r,new A.cny(t,d),new A.cnz(t),new A.cnA(),!1,!0,!1))
return B.cw(s,C.cF,B.br(C.al,B.a([B.d9(m,s,new B.a_(20,o.r.b+12,20,140),s,!1,!1),C.a7w],v),C.x,C.au,s),!0,s)}}
var z=a.updateTypes(["B(fA)","u(If)"])
A.cRS.prototype={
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
J.ba(r,B.e4(o.a(q),n,m))}v=r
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
$S:1581}
A.cnq.prototype={
$0(){var x=this.c
return B.ad(this.b).ai("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cnj.prototype={
$1(d){return d.a===this.a},
$S:33}
A.cnk.prototype={
$0(){var x=this.c
return B.ad(this.b).ai("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cnl.prototype={
$1(d){return!d.ax},
$S:33}
A.cnm.prototype={
$1(d){return d.ax},
$S:33}
A.cnn.prototype={
$0(){var x=this.c
return B.ad(this.b).ai("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cno.prototype={
$1(d){return d.y===C.hj},
$S:33}
A.cnp.prototype={
$1(d){return d.y===C.dH},
$S:33}
A.cnB.prototype={
$1(d){return J.dx(this.a,new A.cnC(d)).gA(0)},
$S:z+1}
A.cnC.prototype={
$1(d){return A.dpH(d,this.a)},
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
$0(){return D.bxJ},
$S:63}
A.cnz.prototype={
$2(d,e){return B.a([new B.jS("N\xe3o foi poss\xedvel carregar.",new A.cnr(this.a),null)],y.p)},
$S:308}
A.cnr.prototype={
$0(){return this.a.gP().ah($.nS().$1(null))},
$S:0}
A.cny.prototype={
$1(d){var x,w=null,v=this.a,u=J.c4(d),t=u.bQ(d,v.gbcg()),s=B.W(t,t.$ti.i("z.E")),r=u.bQ(d,new A.cns()).gA(0),q=u.bQ(d,new A.cnt()).gA(0),p=u.bQ(d,new A.cnu()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.M_(new B.M(C.i_,B.eA(C.bq,B.a([new B.eL(""+q+" por responder",C.kc,w),new B.eL(""+p+" "+t,C.ej,w)],x),C.n,C.bA,8,8),w),w,"Pedidos recebidos",C.lp,w,u,""+r)],x)
C.e.n(x,v.b3R(this.b,s))
return x},
$S:1582}
A.cns.prototype={
$1(d){return d.at},
$S:33}
A.cnt.prototype={
$1(d){return d.y===C.hW&&!d.ax},
$S:33}
A.cnu.prototype={
$1(d){return d.ax&&d.y===C.jR},
$S:33};(function installTearOffs(){var x=a._instance_1u
x(A.aiy.prototype,"gbcg","bch",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.If,B.fi)
w(B.bz,[A.cRS,A.cnj,A.cnl,A.cnm,A.cno,A.cnp,A.cnB,A.cnC,A.cny,A.cns,A.cnt,A.cnu])
x(A.Gd,B.dD)
x(A.aiy,B.dy)
w(B.bP,[A.cnq,A.cnk,A.cnn,A.cnw,A.cnx,A.cnv,A.cnA,A.cnr])
x(A.cnz,B.cr)})()
B.bx(b.typeUniverse,JSON.parse('{"Gd":{"I":[],"e":[],"h":[]},"aiy":{"Y":["Gd"]}}'))
var y=(function rtii(){var x=B.A
return{T:x("au<t<fA>>"),w:x("au<t<a3<c,@>>>"),E:x("r<ik>"),t:x("r<a3<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a3<c,@>>"),f:x("a3<@,@>"),l:x("dJ"),N:x("c"),z:x("@"),X:x("O?")}})();(function constants(){var x=a.makeConstList
D.AL=new A.If(0,"recebidos")
D.adA=new A.If(1,"confirmados")
D.adB=new A.If(2,"concluidos")
D.buA=x([D.AL,D.adA,D.adB],B.A("r<If>"))
D.bxJ=x([C.a3E],y.p)
D.cd1=new B.C("Pedidos",null,C.hf,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"ec_","dAl",()=>C.bo.$1$1(new A.cRS(),y.D))})()};
(a=>{a["mcZsNxIXkNh6G60fR1xDS/SHGBs="]=a.current})($__dart_deferred_initializers__);