((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dvt(d){return new A.F1(d,null)},
dbR(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dbQ(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.iF||x===C.kp
case 1:x=d.y
return x===C.hw||x===C.dV
case 2:return d.y===C.fx}},
H1:function H1(d,e){this.a=d
this.b=e},
cFG:function cFG(){},
F1:function F1(d,e){this.d=d
this.a=e},
afG:function afG(){var _=this
_.d=_.w=$
_.c=_.a=null},
cez:function cez(d,e,f){this.a=d
this.b=e
this.c=f},
ces:function ces(d){this.a=d},
cet:function cet(d,e,f){this.a=d
this.b=e
this.c=f},
ceu:function ceu(){},
cev:function cev(){},
cew:function cew(d,e,f){this.a=d
this.b=e
this.c=f},
cex:function cex(){},
cey:function cey(){},
ceJ:function ceJ(d){this.a=d},
ceK:function ceK(d){this.a=d},
ceF:function ceF(d,e){this.a=d
this.b=e},
ceE:function ceE(d,e){this.a=d
this.b=e},
ceI:function ceI(){},
ceH:function ceH(d){this.a=d},
ceA:function ceA(d){this.a=d},
ceG:function ceG(d,e){this.a=d
this.b=e},
ceB:function ceB(){},
ceC:function ceC(){},
ceD:function ceD(){}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[179]
A=a.updateHolder(c[33],A)
D=c[349]
F=c[103]
A.H1.prototype={
I(){return"_BookingSegment."+this.b}}
A.F1.prototype={
R(){return new A.afG()}}
A.afG.prototype={
Uf(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.H)(f),++w){v=f[w]
u.push(new F.Vk(v,new A.cez(this,e,v),!0,null))}return B.eV(u,0)},
aTu(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gP(),l=m.G($.dm4(),y.w),k=l.gv(l)
if(k==null)k=C.m6
m=m.G($.p7().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.ok
w=B.a([],y.p)
for(m=J.al(k),l=J.c7(x);m.q();){v=m.gD(m)
u=J.a6(v)
t=u.h(v,"booking_id")
s=B.eU(l.cg(x,new A.ces(B.w(t==null?u.h(v,"quote_request_id"):t))))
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
break}r=B.w(u.h(v,"from_value"))
q=r==null?n:C.f.B(r)
if(q==null)q=""
v=B.w(u.h(v,"to_value"))
p=v==null?n:C.f.B(v)
if(p==null)p=""
v=s.d
u=s.as
r=s.Q
t+=": "
t=q.length===0?t+p:t+q+" \u2192 "+p
o=s.f
w.push(new B.xs(new B.cn(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cet(this,d,s),C.j.aL(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.c5("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b_c(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzE()===D.zE?h.aTu(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dbR(h.gzE())
switch(h.gzE().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gzE().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.c5(x,g,B.a([B.xr(C.eb,C.dO,v,w)],u),16,g)],u)}switch(h.gzE().a){case 0:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
t=B.V(new B.a7(e,new A.ceu(),x),w)
s=B.V(new B.a7(e,new A.cev(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.H)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.aw(m)+" "+C.b8[B.ao(m)-1]+" "+B.az(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new B.xs(new B.cn(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a2(l,", "),"Responder",new A.cew(h,d,o),C.j.aL(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.c5("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.c5("Proposta enviada ("+v+")",g,B.a([h.Uf(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
j=B.V(new B.a7(e,new A.cex(),x),w)
i=B.V(new B.a7(e,new A.cey(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.c5("\xc0 espera do sinal ("+v+")",g,B.a([h.Uf(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.c5("Confirmadas ("+v+")",g,B.a([h.Uf(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.c5("Conclu\xeddos ("+e.length+")",g,B.a([h.Uf(0,d,e)],x),16,g)],x)}},
gzE(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.abz
break
case"concluidos":x=D.abA
break
default:x=D.zE
break}w=this.w=x}return w},
b7d(d){return A.dbQ(d,this.gzE())},
t(d){var x,w,v,u,t=this,s=null,r=t.gP().G($.p7().$1(s),y.T),q=r.gv(r),p=new A.ceJ(q==null?C.ok:q),o=B.aR(d,C.b3,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.brI[x]
v=A.dbR(w)
u=w===D.zE?p.$1(w):s
n.push(new B.eE(v,t.gzE()===w,u,new A.ceF(t,w),s))}v=y.p
n=B.a([D.bX1,new E.n2(n,16,!1,s)],v)
C.e.n(n,B.hS(r,new A.ceG(t,d),new A.ceH(t),new A.ceI(),!1,!0,!1))
return B.cO(s,C.cP,B.bH(C.at,B.a([B.d5(n,s,new B.Z(20,o.r.b+12,20,140),s,!1,!1),D.bP3],v),C.x,C.ay,s),!0,s)}}
var z=a.updateTypes(["B(eG)","v(H1)"])
A.cFG.prototype={
$1(d){return this.aEJ(d)},
aEJ(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").aj(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").V("status","open").Bk("requested_by_role","partner").cB(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.al(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gD(p)
J.bf(r,B.dZ(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.m6
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1514}
A.cez.prototype={
$0(){var x=this.c
return B.ae(this.b).ac("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ces.prototype={
$1(d){return d.a===this.a},
$S:35}
A.cet.prototype={
$0(){var x=this.c
return B.ae(this.b).ac("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ceu.prototype={
$1(d){return!d.ax},
$S:35}
A.cev.prototype={
$1(d){return d.ax},
$S:35}
A.cew.prototype={
$0(){var x=this.c
return B.ae(this.b).ac("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cex.prototype={
$1(d){return d.y===C.hw},
$S:35}
A.cey.prototype={
$1(d){return d.y===C.dV},
$S:35}
A.ceJ.prototype={
$1(d){return J.dN(this.a,new A.ceK(d)).gA(0)},
$S:z+1}
A.ceK.prototype={
$1(d){return A.dbQ(d,this.a)},
$S:35}
A.ceF.prototype={
$0(){var x=this.a
return x.p(new A.ceE(x,this.b))},
$S:0}
A.ceE.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.ceI.prototype={
$0(){return D.buP},
$S:74}
A.ceH.prototype={
$2(d,e){return B.a([new B.jh("N\xe3o foi poss\xedvel carregar.",new A.ceA(this.a),null)],y.p)},
$S:1515}
A.ceA.prototype={
$0(){return this.a.gP().ak($.p7().$1(null))},
$S:0}
A.ceG.prototype={
$1(d){var x,w=null,v=this.a,u=J.c7(d),t=u.cg(d,v.gb7c()),s=B.V(t,t.$ti.i("z.E")),r=u.cg(d,new A.ceB()).gA(0),q=u.cg(d,new A.ceC()).gA(0),p=u.cg(d,new A.ceD()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.xK(new B.Q(C.iR,B.es(C.bl,B.a([new B.dY(""+q+" por responder",C.ii,w),new B.dY(""+p+" "+t,C.dc,w)],x),C.r,C.br,8,8),w),w,"Pedidos recebidos",C.im,w,u,""+r)],x)
C.e.n(x,v.b_c(this.b,s))
return x},
$S:1516}
A.ceB.prototype={
$1(d){return d.at},
$S:35}
A.ceC.prototype={
$1(d){return d.y===C.iF&&!d.ax},
$S:35}
A.ceD.prototype={
$1(d){return d.ax&&d.y===C.kp},
$S:35};(function installTearOffs(){var x=a._instance_1u
x(A.afG.prototype,"gb7c","b7d",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.H1,B.fi)
w(B.bx,[A.cFG,A.ces,A.ceu,A.cev,A.cex,A.cey,A.ceJ,A.ceK,A.ceG,A.ceB,A.ceC,A.ceD])
x(A.F1,B.dF)
x(A.afG,B.dB)
w(B.bS,[A.cez,A.cet,A.cew,A.ceF,A.ceE,A.ceI,A.ceA])
x(A.ceH,B.cJ)})()
B.bF(b.typeUniverse,JSON.parse('{"F1":{"I":[],"e":[],"f":[]},"afG":{"a2":["F1"]}}'))
var y=(function rtii(){var x=B.C
return{T:x("ax<t<eG>>"),w:x("ax<t<a4<c,@>>>"),E:x("r<eE>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dS"),N:x("c"),z:x("@"),X:x("M?")}})();(function constants(){var x=a.makeConstList
D.zE=new A.H1(0,"recebidos")
D.abz=new A.H1(1,"confirmados")
D.abA=new A.H1(2,"concluidos")
D.brI=x([D.zE,D.abz,D.abA],B.C("r<H1>"))
D.buP=x([C.a1x],y.p)
D.bLx=new B.Lu(C.a1N,null)
D.bP3=new B.eK(0,null,0,0,null,null,D.bLx,null)
D.c88=new B.F("Pedidos",null,C.hs,null,null,null,null,null,null,null)
D.acU=new B.di(C.bj,null,null,D.c88,null)
D.bX1=new B.bR(null,44,D.acU,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dXn","dm4",()=>C.bw.$1$1(new A.cFG(),y.D))})()};
(a=>{a["UVl6P0sgN1pth7qTI/jq/kcWmFA="]=a.current})($__dart_deferred_initializers__);