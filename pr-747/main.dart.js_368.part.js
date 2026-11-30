((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dmr(d){return new A.Ed(d,null)},
d3W(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
d3V(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.mJ||x===C.tv
case 1:x=d.y
return x===C.js||x===C.eI
case 2:return d.y===C.hq}},
Gb:function Gb(d,e){this.a=d
this.b=e},
cz1:function cz1(){},
Ed:function Ed(d,e){this.d=d
this.a=e},
ae6:function ae6(){var _=this
_.d=_.w=$
_.c=_.a=null},
c8i:function c8i(d,e,f){this.a=d
this.b=e
this.c=f},
c8b:function c8b(d){this.a=d},
c8c:function c8c(d,e,f){this.a=d
this.b=e
this.c=f},
c8d:function c8d(){},
c8e:function c8e(){},
c8f:function c8f(d,e,f){this.a=d
this.b=e
this.c=f},
c8g:function c8g(){},
c8h:function c8h(){},
c8s:function c8s(d){this.a=d},
c8t:function c8t(d){this.a=d},
c8o:function c8o(d,e){this.a=d
this.b=e},
c8n:function c8n(d,e){this.a=d
this.b=e},
c8r:function c8r(){},
c8q:function c8q(d){this.a=d},
c8j:function c8j(d){this.a=d},
c8p:function c8p(d,e){this.a=d
this.b=e},
c8k:function c8k(){},
c8l:function c8l(){},
c8m:function c8m(){}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[183]
A=a.updateHolder(c[33],A)
D=c[359]
F=c[105]
A.Gb.prototype={
J(){return"_BookingSegment."+this.b}}
A.Ed.prototype={
R(){return new A.ae6()}}
A.ae6.prototype={
Te(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.J)(f),++w){v=f[w]
u.push(new F.U0(v,new A.c8i(this,e,v),!0,null))}return B.eE(u,0)},
aQV(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gT(),l=m.F($.ddz(),y.w),k=l.gv(l)
if(k==null)k=C.lP
m=m.F($.oH().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.o5
w=B.a([],y.p)
for(m=J.an(k),l=J.c9(x);m.t();){v=m.gD(m)
u=J.a4(v)
t=u.h(v,"booking_id")
s=B.f1(l.cc(x,new A.c8b(B.w(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new B.rN(new B.cg(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.c8c(this,d,s),C.j.aL(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.c_("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
aXn(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gz0()===D.zj?h.aQV(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.d3W(h.gz0())
switch(h.gz0().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gz0().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.c_(x,g,B.a([B.IZ(C.ey,C.eQ,v,w)],u),16,g)],u)}switch(h.gz0().a){case 0:x=B.a7(e).i("a6<1>")
w=x.i("A.E")
t=B.W(new B.a6(e,new A.c8d(),x),w)
s=B.W(new B.a6(e,new A.c8e(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.J)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.av(m)+" "+C.bd[B.am(m)-1]+" "+B.ay(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new B.rN(new B.cg(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a2(l,", "),"Responder",new A.c8f(h,d,o),C.j.aL(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.c_("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.c_("Proposta enviada ("+v+")",g,B.a([h.Te(0,d,s)],x),16,g))
return w
case 1:x=B.a7(e).i("a6<1>")
w=x.i("A.E")
j=B.W(new B.a6(e,new A.c8g(),x),w)
i=B.W(new B.a6(e,new A.c8h(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.c_("\xc0 espera do sinal ("+v+")",g,B.a([h.Te(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.c_("Confirmadas ("+v+")",g,B.a([h.Te(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.c_("Conclu\xeddos ("+e.length+")",g,B.a([h.Te(0,d,e)],x),16,g)],x)}},
gz0(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.ab_
break
case"concluidos":x=D.ab0
break
default:x=D.zj
break}w=this.w=x}return w},
b4c(d){return A.d3V(d,this.gz0())},
q(d){var x,w,v,u,t=this,s=null,r=t.gT().F($.oH().$1(s),y.T),q=r.gv(r),p=new A.c8s(q==null?C.o5:q),o=B.aO(d,C.b1,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.brc[x]
v=A.d3W(w)
u=w===D.zj?p.$1(w):s
n.push(new B.ek(v,t.gz0()===w,u,new A.c8o(t,w),s))}v=y.p
n=B.a([D.bWb,new E.lQ(n,16,!1,s)],v)
C.e.p(n,B.hq(r,new A.c8p(t,d),new A.c8q(t),new A.c8r(),!1,!0,!1))
return B.cG(s,C.cO,new B.bn(C.av,s,C.aA,C.y,B.a([B.cV(n,s,new B.a_(20,o.r.b+12,20,140),s,s,!1,!1),D.bOn],v),s),!0,s)}}
var z=a.updateTypes(["B(ey)","u(Gb)"])
A.cz1.prototype={
$1(d){return this.aCv(d)},
aCv(d){var x=0,w=B.m(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").aj(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").W("status","open").AF("requested_by_role","partner").cD(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.an(s),o=y.f,n=y.N,m=y.z;p.t();){q=p.gD(p)
J.bl(r,B.eX(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.lP
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$$1,w)},
$S:1443}
A.c8i.prototype={
$0(){var x=this.c
return B.ab(this.b).ac("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.c8b.prototype={
$1(d){return d.a===this.a},
$S:35}
A.c8c.prototype={
$0(){var x=this.c
return B.ab(this.b).ac("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.c8d.prototype={
$1(d){return!d.ax},
$S:35}
A.c8e.prototype={
$1(d){return d.ax},
$S:35}
A.c8f.prototype={
$0(){var x=this.c
return B.ab(this.b).ac("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.c8g.prototype={
$1(d){return d.y===C.js},
$S:35}
A.c8h.prototype={
$1(d){return d.y===C.eI},
$S:35}
A.c8s.prototype={
$1(d){return J.dG(this.a,new A.c8t(d)).gA(0)},
$S:z+1}
A.c8t.prototype={
$1(d){return A.d3V(d,this.a)},
$S:35}
A.c8o.prototype={
$0(){var x=this.a
return x.n(new A.c8n(x,this.b))},
$S:0}
A.c8n.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.c8r.prototype={
$0(){return D.bul},
$S:72}
A.c8q.prototype={
$2(d,e){return B.a([new B.j4("N\xe3o foi poss\xedvel carregar.",new A.c8j(this.a),null)],y.p)},
$S:1444}
A.c8j.prototype={
$0(){return this.a.gT().ai($.oH().$1(null))},
$S:0}
A.c8p.prototype={
$1(d){var x,w=null,v=this.a,u=J.c9(d),t=u.cc(d,v.gb4b()),s=B.W(t,t.$ti.i("A.E")),r=u.cc(d,new A.c8k()).gA(0),q=u.cc(d,new A.c8l()).gA(0),p=u.cc(d,new A.c8m()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.uN(new B.P(C.jD,B.e6(C.bj,B.a([new B.dN(""+q+" por responder",C.hD,w),new B.dN(""+p+" "+t,C.d2,w)],x),C.r,C.bn,8,8),w),w,"Pedidos recebidos",C.hF,w,u,""+r)],x)
C.e.p(x,v.aXn(this.b,s))
return x},
$S:1445}
A.c8k.prototype={
$1(d){return d.at},
$S:35}
A.c8l.prototype={
$1(d){return d.y===C.mJ&&!d.ax},
$S:35}
A.c8m.prototype={
$1(d){return d.ax&&d.y===C.tv},
$S:35};(function installTearOffs(){var x=a._instance_1u
x(A.ae6.prototype,"gb4b","b4c",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Gb,B.fe)
w(B.br,[A.cz1,A.c8b,A.c8d,A.c8e,A.c8g,A.c8h,A.c8s,A.c8t,A.c8p,A.c8k,A.c8l,A.c8m])
x(A.Ed,B.dE)
x(A.ae6,B.du)
w(B.bR,[A.c8i,A.c8c,A.c8f,A.c8o,A.c8n,A.c8r,A.c8j])
x(A.c8q,B.cF)})()
B.bz(b.typeUniverse,JSON.parse('{"Ed":{"E":[],"e":[]},"ae6":{"X":["Ed"]}}'))
var y=(function rtii(){var x=B.z
return{T:x("aw<r<ey>>"),w:x("aw<r<a5<c,@>>>"),E:x("q<ek>"),t:x("q<a5<c,@>>"),s:x("q<c>"),p:x("q<e>"),D:x("r<a5<c,@>>"),f:x("a5<@,@>"),l:x("dJ"),N:x("c"),z:x("@"),X:x("L?")}})();(function constants(){var x=a.makeConstList
D.zj=new A.Gb(0,"recebidos")
D.ab_=new A.Gb(1,"confirmados")
D.ab0=new A.Gb(2,"concluidos")
D.brc=x([D.zj,D.ab_,D.ab0],B.z("q<Gb>"))
D.bul=x([C.a12],y.p)
D.bKR=new B.Ks(C.a1h,null)
D.bOn=new B.eI(0,null,0,0,null,null,D.bKR,null)
D.c7k=new B.C("Pedidos",null,C.hn,null,null,null,null,null,null,null)
D.ach=new B.da(C.bk,null,null,D.c7k,null)
D.bWb=new B.bP(null,44,D.ach,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dMP","ddz",()=>C.bG.$1$1(new A.cz1(),y.D))})()};
(a=>{a["Enf8FZR6i/cH5SVQtllNw5jqg3Q="]=a.current})($__dart_deferred_initializers__);