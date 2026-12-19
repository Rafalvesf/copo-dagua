((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dvc(d){return new A.F0(d,null)},
dbB(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dbA(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.iE||x===C.kp
case 1:x=d.y
return x===C.hv||x===C.dU
case 2:return d.y===C.fu}},
H1:function H1(d,e){this.a=d
this.b=e},
cFq:function cFq(){},
F0:function F0(d,e){this.d=d
this.a=e},
afA:function afA(){var _=this
_.d=_.w=$
_.c=_.a=null},
cem:function cem(d,e,f){this.a=d
this.b=e
this.c=f},
cef:function cef(d){this.a=d},
ceg:function ceg(d,e,f){this.a=d
this.b=e
this.c=f},
ceh:function ceh(){},
cei:function cei(){},
cej:function cej(d,e,f){this.a=d
this.b=e
this.c=f},
cek:function cek(){},
cel:function cel(){},
cew:function cew(d){this.a=d},
cex:function cex(d){this.a=d},
ces:function ces(d,e){this.a=d
this.b=e},
cer:function cer(d,e){this.a=d
this.b=e},
cev:function cev(){},
ceu:function ceu(d){this.a=d},
cen:function cen(d){this.a=d},
cet:function cet(d,e){this.a=d
this.b=e},
ceo:function ceo(){},
cep:function cep(){},
ceq:function ceq(){}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[179]
A=a.updateHolder(c[33],A)
D=c[349]
F=c[103]
A.H1.prototype={
I(){return"_BookingSegment."+this.b}}
A.F0.prototype={
P(){return new A.afA()}}
A.afA.prototype={
Ue(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.H)(f),++w){v=f[w]
u.push(new F.Vj(v,new A.cem(this,e,v),!0,null))}return B.eO(u,0)},
aTt(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gS(),l=m.G($.dlO(),y.w),k=l.gv(l)
if(k==null)k=C.m3
m=m.G($.p9().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.ok
w=B.a([],y.p)
for(m=J.al(k),l=J.c7(x);m.q();){v=m.gD(m)
u=J.a6(v)
t=u.h(v,"booking_id")
s=B.eV(l.cg(x,new A.cef(B.w(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new B.xr(new B.cj(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.ceg(this,d,s),C.j.aL(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.c5("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b_9(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzB()===D.zE?h.aTt(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dbB(h.gzB())
switch(h.gzB().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gzB().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.c5(x,g,B.a([B.DZ(C.ea,C.ek,v,w)],u),16,g)],u)}switch(h.gzB().a){case 0:x=B.a8(e).i("a7<1>")
w=x.i("A.E")
t=B.V(new B.a7(e,new A.ceh(),x),w)
s=B.V(new B.a7(e,new A.cei(),x),w)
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
u.push(new B.xr(new B.cj(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a2(l,", "),"Responder",new A.cej(h,d,o),C.j.aL(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.c5("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.c5("Proposta enviada ("+v+")",g,B.a([h.Ue(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a7<1>")
w=x.i("A.E")
j=B.V(new B.a7(e,new A.cek(),x),w)
i=B.V(new B.a7(e,new A.cel(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.c5("\xc0 espera do sinal ("+v+")",g,B.a([h.Ue(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.c5("Confirmadas ("+v+")",g,B.a([h.Ue(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.c5("Conclu\xeddos ("+e.length+")",g,B.a([h.Ue(0,d,e)],x),16,g)],x)}},
gzB(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.abz
break
case"concluidos":x=D.abA
break
default:x=D.zE
break}w=this.w=x}return w},
b78(d){return A.dbA(d,this.gzB())},
t(d){var x,w,v,u,t=this,s=null,r=t.gS().G($.p9().$1(s),y.T),q=r.gv(r),p=new A.cew(q==null?C.ok:q),o=B.aR(d,C.b3,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.brw[x]
v=A.dbB(w)
u=w===D.zE?p.$1(w):s
n.push(new B.eE(v,t.gzB()===w,u,new A.ces(t,w),s))}v=y.p
n=B.a([D.bWQ,new E.n0(n,16,!1,s)],v)
C.e.n(n,B.hR(r,new A.cet(t,d),new A.ceu(t),new A.cev(),!1,!0,!1))
return B.cO(s,C.cP,B.bH(C.au,B.a([B.d5(n,s,new B.a_(20,o.r.b+12,20,140),s,!1,!1),D.bOS],v),C.x,C.az,s),!0,s)}}
var z=a.updateTypes(["B(eG)","v(H1)"])
A.cFq.prototype={
$1(d){return this.aEI(d)},
aEI(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&B.b()
x=7
return B.d(p.R("booking_change_requests").aj(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").V("status","open").Bi("requested_by_role","partner").cB(0,"created_at",!1),$async$$1)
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
v=C.m3
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1513}
A.cem.prototype={
$0(){var x=this.c
return B.ae(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cef.prototype={
$1(d){return d.a===this.a},
$S:36}
A.ceg.prototype={
$0(){var x=this.c
return B.ae(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ceh.prototype={
$1(d){return!d.ax},
$S:36}
A.cei.prototype={
$1(d){return d.ax},
$S:36}
A.cej.prototype={
$0(){var x=this.c
return B.ae(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cek.prototype={
$1(d){return d.y===C.hv},
$S:36}
A.cel.prototype={
$1(d){return d.y===C.dU},
$S:36}
A.cew.prototype={
$1(d){return J.dM(this.a,new A.cex(d)).gA(0)},
$S:z+1}
A.cex.prototype={
$1(d){return A.dbA(d,this.a)},
$S:36}
A.ces.prototype={
$0(){var x=this.a
return x.p(new A.cer(x,this.b))},
$S:0}
A.cer.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cev.prototype={
$0(){return D.buD},
$S:76}
A.ceu.prototype={
$2(d,e){return B.a([new B.jg("N\xe3o foi poss\xedvel carregar.",new A.cen(this.a),null)],y.p)},
$S:1514}
A.cen.prototype={
$0(){return this.a.gS().ak($.p9().$1(null))},
$S:0}
A.cet.prototype={
$1(d){var x,w=null,v=this.a,u=J.c7(d),t=u.cg(d,v.gb77()),s=B.V(t,t.$ti.i("A.E")),r=u.cg(d,new A.ceo()).gA(0),q=u.cg(d,new A.cep()).gA(0),p=u.cg(d,new A.ceq()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.xJ(new B.Q(C.iR,B.es(C.bl,B.a([new B.dY(""+q+" por responder",C.ig,w),new B.dY(""+p+" "+t,C.dd,w)],x),C.r,C.br,8,8),w),w,"Pedidos recebidos",C.ik,w,u,""+r)],x)
C.e.n(x,v.b_9(this.b,s))
return x},
$S:1515}
A.ceo.prototype={
$1(d){return d.at},
$S:36}
A.cep.prototype={
$1(d){return d.y===C.iE&&!d.ax},
$S:36}
A.ceq.prototype={
$1(d){return d.ax&&d.y===C.kp},
$S:36};(function installTearOffs(){var x=a._instance_1u
x(A.afA.prototype,"gb77","b78",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.H1,B.fi)
w(B.bx,[A.cFq,A.cef,A.ceh,A.cei,A.cek,A.cel,A.cew,A.cex,A.cet,A.ceo,A.cep,A.ceq])
x(A.F0,B.dF)
x(A.afA,B.dB)
w(B.bS,[A.cem,A.ceg,A.cej,A.ces,A.cer,A.cev,A.cen])
x(A.ceu,B.cJ)})()
B.bF(b.typeUniverse,JSON.parse('{"F0":{"I":[],"e":[],"f":[]},"afA":{"a2":["F0"]}}'))
var y=(function rtii(){var x=B.C
return{T:x("ax<t<eG>>"),w:x("ax<t<a4<c,@>>>"),E:x("r<eE>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dS"),N:x("c"),z:x("@"),X:x("M?")}})();(function constants(){var x=a.makeConstList
D.zE=new A.H1(0,"recebidos")
D.abz=new A.H1(1,"confirmados")
D.abA=new A.H1(2,"concluidos")
D.brw=x([D.zE,D.abz,D.abA],B.C("r<H1>"))
D.buD=x([C.a1x],y.p)
D.bLl=new B.Lu(C.a1N,null)
D.bOS=new B.eK(0,null,0,0,null,null,D.bLl,null)
D.c7X=new B.F("Pedidos",null,C.hr,null,null,null,null,null,null,null)
D.acT=new B.dn(C.bk,null,null,D.c7X,null)
D.bWQ=new B.bR(null,44,D.acT,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dX7","dlO",()=>C.bx.$1$1(new A.cFq(),y.D))})()};
(a=>{a["WSz9nFbZlyy8OVtBSeh8bUxbnJI="]=a.current})($__dart_deferred_initializers__);