((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dCW(d){return new A.Fs(d,null)},
diW(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
diV(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.hR||x===C.jK
case 1:x=d.y
return x===C.ha||x===C.dF
case 2:return d.y===C.eL}},
Hv:function Hv(d,e){this.a=d
this.b=e},
cLO:function cLO(){},
Fs:function Fs(d,e){this.d=d
this.a=e},
ah3:function ah3(){var _=this
_.d=_.w=$
_.c=_.a=null},
ciq:function ciq(d,e,f){this.a=d
this.b=e
this.c=f},
cij:function cij(d){this.a=d},
cik:function cik(d,e,f){this.a=d
this.b=e
this.c=f},
cil:function cil(){},
cim:function cim(){},
cin:function cin(d,e,f){this.a=d
this.b=e
this.c=f},
cio:function cio(){},
cip:function cip(){},
ciB:function ciB(d){this.a=d},
ciC:function ciC(d){this.a=d},
ciw:function ciw(d){this.a=d},
cix:function cix(d,e){this.a=d
this.b=e},
civ:function civ(d,e){this.a=d
this.b=e},
ciA:function ciA(){},
ciz:function ciz(d){this.a=d},
cir:function cir(d){this.a=d},
ciy:function ciy(d,e){this.a=d
this.b=e},
cis:function cis(){},
cit:function cit(){},
ciu:function ciu(){}},D,G,F
J=c[1]
B=c[0]
C=c[2]
E=c[177]
A=a.updateHolder(c[34],A)
D=c[346]
G=c[102]
F=c[96]
A.Hv.prototype={
J(){return"_BookingSegment."+this.b}}
A.Fs.prototype={
P(){return new A.ah3()}}
A.ah3.prototype={
Ub(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.J)(f),++w){v=f[w]
u.push(new G.Wd(v,new A.ciq(this,e,v),!0,null))}return B.h9(u,0)},
aVu(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gR(),l=m.F($.dtm(),y.w),k=l.gu(l)
if(k==null)k=C.mz
m=m.F($.nD().$1(n),y.T)
x=m.gu(m)
if(x==null)x=C.oN
w=B.a([],y.p)
for(m=J.ag(k),l=J.c1(x);m.q();){v=m.gD(m)
u=J.a7(v)
t=u.h(v,"booking_id")
s=B.eK(l.bS(x,new A.cij(B.y(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new F.TC(new B.cf(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cik(this,d,s),C.k.aO(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.cv("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b1d(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzZ()===D.Aj?h.aVu(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.diW(h.gzZ())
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
return B.a([new B.cv(x,g,B.a([B.TB(C.eD,C.em,v,w)],u),16,g)],u)}switch(h.gzZ().a){case 0:x=B.a8(e).i("a6<1>")
w=x.i("z.E")
t=B.W(new B.a6(e,new A.cil(),x),w)
s=B.W(new B.a6(e,new A.cim(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.J)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.aw(m)+" "+C.aX[B.aj(m)-1]+" "+B.aA(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new F.TC(new B.cf(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.Z(l,", "),"Responder",new A.cin(h,d,o),C.k.aO(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.cv("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.cv("Proposta enviada ("+v+")",g,B.a([h.Ub(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a6<1>")
w=x.i("z.E")
j=B.W(new B.a6(e,new A.cio(),x),w)
i=B.W(new B.a6(e,new A.cip(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.cv("\xc0 espera do sinal ("+v+")",g,B.a([h.Ub(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.cv("Confirmadas ("+v+")",g,B.a([h.Ub(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.cv("Conclu\xeddos ("+e.length+")",g,B.a([h.Ub(0,d,e)],x),16,g)],x)}},
gzZ(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.acG
break
case"concluidos":x=D.acH
break
default:x=D.Aj
break}w=this.w=x}return w},
b9j(d){return A.diV(d,this.gzZ())},
t(d){var x,w,v,u,t=this,s=null,r=t.gR().F($.nD().$1(s),y.T),q=r.gu(r),p=new A.ciB(q==null?C.oN:q),o=B.aO(d,C.aU,y.l).w,n=B.j0(C.k2,!1,new A.ciw(d),"Voltar"),m=B.a([],y.E)
for(x=0;x<3;++x){w=D.btj[x]
v=A.diW(w)
u=w===D.Aj?p.$1(w):s
m.push(new E.ic(v,t.gzZ()===w,u,new A.cix(t,w),s))}v=y.p
m=B.a([new B.d8(C.ba,s,s,n,s),C.M,D.cbn,C.T,E.F0(m,16)],v)
C.e.m(m,B.i8(r,new A.ciy(t,d),new A.ciz(t),new A.ciA(),!1,!0,!1))
return B.cr(s,C.cB,B.bu(C.an,B.a([B.d6(m,s,new B.Y(20,o.r.b+12,20,140),s,!1,!1),C.a6D],v),C.x,C.ay,s),!0,s)}}
var z=a.updateTypes(["B(fv)","u(Hv)"])
A.cLO.prototype={
$1(d){return this.aGk(d)},
aGk(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").ak(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").U("status","open").BQ("requested_by_role","partner").cJ(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.ag(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gD(p)
J.bd(r,B.e1(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.mz
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1562}
A.ciq.prototype={
$0(){var x=this.c
return B.af(this.b).ai("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cij.prototype={
$1(d){return d.a===this.a},
$S:29}
A.cik.prototype={
$0(){var x=this.c
return B.af(this.b).ai("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cil.prototype={
$1(d){return!d.ax},
$S:29}
A.cim.prototype={
$1(d){return d.ax},
$S:29}
A.cin.prototype={
$0(){var x=this.c
return B.af(this.b).ai("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cio.prototype={
$1(d){return d.y===C.ha},
$S:29}
A.cip.prototype={
$1(d){return d.y===C.dF},
$S:29}
A.ciB.prototype={
$1(d){return J.dG(this.a,new A.ciC(d)).gA(0)},
$S:z+1}
A.ciC.prototype={
$1(d){return A.diV(d,this.a)},
$S:29}
A.ciw.prototype={
$0(){return B.hQ(this.a,!1)},
$S:0}
A.cix.prototype={
$0(){var x=this.a
return x.p(new A.civ(x,this.b))},
$S:0}
A.civ.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.ciA.prototype={
$0(){return D.bwq},
$S:62}
A.ciz.prototype={
$2(d,e){return B.a([new B.jj("N\xe3o foi poss\xedvel carregar.",new A.cir(this.a),null)],y.p)},
$S:294}
A.cir.prototype={
$0(){return this.a.gR().ah($.nD().$1(null))},
$S:0}
A.ciy.prototype={
$1(d){var x,w=null,v=this.a,u=J.c1(d),t=u.bS(d,v.gb9i()),s=B.W(t,t.$ti.i("z.E")),r=u.bS(d,new A.cis()).gA(0),q=u.bS(d,new A.cit()).gA(0),p=u.bS(d,new A.ciu()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.L9(new B.N(C.iu,B.ex(C.bq,B.a([new B.eD(""+q+" por responder",C.k9,w),new B.eD(""+p+" "+t,C.eb,w)],x),C.p,C.bz,8,8),w),w,"Pedidos recebidos",C.lc,w,u,""+r)],x)
C.e.m(x,v.b1d(this.b,s))
return x},
$S:1563}
A.cis.prototype={
$1(d){return d.at},
$S:29}
A.cit.prototype={
$1(d){return d.y===C.hR&&!d.ax},
$S:29}
A.ciu.prototype={
$1(d){return d.ax&&d.y===C.jK},
$S:29};(function installTearOffs(){var x=a._instance_1u
x(A.ah3.prototype,"gb9i","b9j",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Hv,B.fn)
w(B.bz,[A.cLO,A.cij,A.cil,A.cim,A.cio,A.cip,A.ciB,A.ciC,A.ciy,A.cis,A.cit,A.ciu])
x(A.Fs,B.dI)
x(A.ah3,B.dB)
w(B.bQ,[A.ciq,A.cik,A.cin,A.ciw,A.cix,A.civ,A.ciA,A.cir])
x(A.ciz,B.cy)})()
B.bD(b.typeUniverse,JSON.parse('{"Fs":{"I":[],"e":[],"h":[]},"ah3":{"Z":["Fs"]}}'))
var y=(function rtii(){var x=B.D
return{T:x("av<t<fv>>"),w:x("av<t<a4<c,@>>>"),E:x("r<ic>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dK"),N:x("c"),z:x("@"),X:x("O?")}})();(function constants(){var x=a.makeConstList
D.Aj=new A.Hv(0,"recebidos")
D.acG=new A.Hv(1,"confirmados")
D.acH=new A.Hv(2,"concluidos")
D.btj=x([D.Aj,D.acG,D.acH],B.D("r<Hv>"))
D.bwq=x([C.a2x],y.p)
D.cbn=new B.C("Pedidos",null,C.hN,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e4m","dtm",()=>C.bp.$1$1(new A.cLO(),y.D))})()};
(a=>{a["Gtdip9mAyUmXgG/4qoVeH433CN4="]=a.current})($__dart_deferred_initializers__);