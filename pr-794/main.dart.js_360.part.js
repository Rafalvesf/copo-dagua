((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
do3(d){return new A.Eh(d,null)},
d5s(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
d5r(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.i0||x===C.jv
case 1:x=d.y
return x===C.fX||x===C.dt
case 2:return d.y===C.eJ}},
Ge:function Ge(d,e){this.a=d
this.b=e},
cAi:function cAi(){},
Eh:function Eh(d,e){this.d=d
this.a=e},
ae8:function ae8(){var _=this
_.d=_.w=$
_.c=_.a=null},
c8W:function c8W(d,e,f){this.a=d
this.b=e
this.c=f},
c8P:function c8P(d){this.a=d},
c8Q:function c8Q(d,e,f){this.a=d
this.b=e
this.c=f},
c8R:function c8R(){},
c8S:function c8S(){},
c8T:function c8T(d,e,f){this.a=d
this.b=e
this.c=f},
c8U:function c8U(){},
c8V:function c8V(){},
c95:function c95(d){this.a=d},
c96:function c96(d){this.a=d},
c91:function c91(d,e){this.a=d
this.b=e},
c90:function c90(d,e){this.a=d
this.b=e},
c94:function c94(){},
c93:function c93(d){this.a=d},
c8X:function c8X(d){this.a=d},
c92:function c92(d,e){this.a=d
this.b=e},
c8Y:function c8Y(){},
c8Z:function c8Z(){},
c9_:function c9_(){}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[175]
A=a.updateHolder(c[33],A)
D=c[341]
F=c[99]
A.Ge.prototype={
K(){return"_BookingSegment."+this.b}}
A.Eh.prototype={
R(){return new A.ae8()}}
A.ae8.prototype={
TL(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.I)(f),++w){v=f[w]
u.push(new F.U4(v,new A.c8W(this,e,v),!0,null))}return B.f2(u,0)},
aS6(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gS(),l=m.F($.df8(),y.w),k=l.gu(l)
if(k==null)k=C.m7
m=m.F($.oJ().$1(n),y.T)
x=m.gu(m)
if(x==null)x=C.on
w=B.a([],y.p)
for(m=J.al(k),l=J.c9(x);m.q();){v=m.gC(m)
u=J.a4(v)
t=u.h(v,"booking_id")
s=B.eD(l.ce(x,new A.c8P(B.x(t==null?u.h(v,"quote_request_id"):t))))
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
q=r==null?n:C.f.B(r)
if(q==null)q=""
v=B.x(u.h(v,"to_value"))
p=v==null?n:C.f.B(v)
if(p==null)p=""
v=s.d
u=s.as
r=s.Q
t+=": "
t=q.length===0?t+p:t+q+" \u2192 "+p
o=s.f
w.push(new B.Dj(new B.cb(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.c8Q(this,d,s),C.j.aK(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.c0("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
aYv(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gz4()===D.zr?h.aS6(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.d5s(h.gz4())
switch(h.gz4().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gz4().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.c0(x,g,B.a([B.RE(C.e7,C.ey,v,w)],u),16,g)],u)}switch(h.gz4().a){case 0:x=B.a7(e).i("a6<1>")
w=x.i("z.E")
t=B.a_(new B.a6(e,new A.c8R(),x),w)
s=B.a_(new B.a6(e,new A.c8S(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.I)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.av(m)+" "+C.b9[B.an(m)-1]+" "+B.aC(m)],q)
k=o.CW
if(k!=null)l.push(B.o(k)+" pessoas")
u.push(new B.Dj(new B.cb(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a3(l,", "),"Responder",new A.c8T(h,d,o),C.j.aK(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.c0("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.c0("Proposta enviada ("+v+")",g,B.a([h.TL(0,d,s)],x),16,g))
return w
case 1:x=B.a7(e).i("a6<1>")
w=x.i("z.E")
j=B.a_(new B.a6(e,new A.c8U(),x),w)
i=B.a_(new B.a6(e,new A.c8V(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.c0("\xc0 espera do sinal ("+v+")",g,B.a([h.TL(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.c0("Confirmadas ("+v+")",g,B.a([h.TL(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.c0("Conclu\xeddos ("+e.length+")",g,B.a([h.TL(0,d,e)],x),16,g)],x)}},
gz4(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.abs
break
case"concluidos":x=D.abt
break
default:x=D.zr
break}w=this.w=x}return w},
b5m(d){return A.d5r(d,this.gz4())},
t(d){var x,w,v,u,t=this,s=null,r=t.gS().F($.oJ().$1(s),y.T),q=r.gu(r),p=new A.c95(q==null?C.on:q),o=B.aM(d,C.b2,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.bru[x]
v=A.d5s(w)
u=w===D.zr?p.$1(w):s
n.push(new B.f3(v,t.gz4()===w,u,new A.c91(t,w),s))}v=y.p
n=B.a([D.bXb,E.uL(n,16)],v)
C.e.p(n,B.hW(r,new A.c92(t,d),new A.c93(t),new A.c94(),!1,!0,!1))
return B.cN(s,C.cY,B.bF(C.at,B.a([B.d6(n,s,new B.Y(20,o.r.b+12,20,140),s,!1,!1),D.bOL],v),C.x,C.ay,s),!0,s)}}
var z=a.updateTypes(["C(ex)","u(Ge)"])
A.cAi.prototype={
$1(d){return this.aDl(d)},
aDl(d){var x=0,w=B.m(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&B.b()
x=7
return B.d(p.T("booking_change_requests").ao(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").X("status","open").AO("requested_by_role","partner").cF(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.al(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gC(p)
J.bf(r,B.eW(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.m7
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$$1,w)},
$S:1454}
A.c8W.prototype={
$0(){var x=this.c
return B.ab(this.b).af("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.c8P.prototype={
$1(d){return d.a===this.a},
$S:36}
A.c8Q.prototype={
$0(){var x=this.c
return B.ab(this.b).af("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.c8R.prototype={
$1(d){return!d.ax},
$S:36}
A.c8S.prototype={
$1(d){return d.ax},
$S:36}
A.c8T.prototype={
$0(){var x=this.c
return B.ab(this.b).af("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.c8U.prototype={
$1(d){return d.y===C.fX},
$S:36}
A.c8V.prototype={
$1(d){return d.y===C.dt},
$S:36}
A.c95.prototype={
$1(d){return J.dR(this.a,new A.c96(d)).gA(0)},
$S:z+1}
A.c96.prototype={
$1(d){return A.d5r(d,this.a)},
$S:36}
A.c91.prototype={
$0(){var x=this.a
return x.n(new A.c90(x,this.b))},
$S:0}
A.c90.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.c94.prototype={
$0(){return D.buA},
$S:73}
A.c93.prototype={
$2(d,e){return B.a([new B.j2("N\xe3o foi poss\xedvel carregar.",new A.c8X(this.a),null)],y.p)},
$S:1455}
A.c8X.prototype={
$0(){return this.a.gS().aj($.oJ().$1(null))},
$S:0}
A.c92.prototype={
$1(d){var x,w=null,v=this.a,u=J.c9(d),t=u.ce(d,v.gb5l()),s=B.a_(t,t.$ti.i("z.E")),r=u.ce(d,new A.c8Y()).gA(0),q=u.ce(d,new A.c8Z()).gA(0),p=u.ce(d,new A.c9_()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.JK(new B.N(C.i8,B.em(C.bk,B.a([new B.e4(""+q+" por responder",C.iZ,w),new B.e4(""+p+" "+t,C.dx,w)],x),C.r,C.bs,8,8),w),w,"Pedidos recebidos",C.kL,w,u,""+r)],x)
C.e.p(x,v.aYv(this.b,s))
return x},
$S:1456}
A.c8Y.prototype={
$1(d){return d.at},
$S:36}
A.c8Z.prototype={
$1(d){return d.y===C.i0&&!d.ax},
$S:36}
A.c9_.prototype={
$1(d){return d.ax&&d.y===C.jv},
$S:36};(function installTearOffs(){var x=a._instance_1u
x(A.ae8.prototype,"gb5l","b5m",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Ge,B.fj)
w(B.bA,[A.cAi,A.c8P,A.c8R,A.c8S,A.c8U,A.c8V,A.c95,A.c96,A.c92,A.c8Y,A.c8Z,A.c9_])
x(A.Eh,B.dA)
x(A.ae8,B.dx)
w(B.bW,[A.c8W,A.c8Q,A.c8T,A.c91,A.c90,A.c94,A.c8X])
x(A.c93,B.cG)})()
B.bH(b.typeUniverse,JSON.parse('{"Eh":{"G":[],"e":[]},"ae8":{"a0":["Eh"]}}'))
var y=(function rtii(){var x=B.A
return{T:x("aw<r<ex>>"),w:x("aw<r<a5<c,@>>>"),E:x("q<f3>"),t:x("q<a5<c,@>>"),s:x("q<c>"),p:x("q<e>"),D:x("r<a5<c,@>>"),f:x("a5<@,@>"),l:x("dC"),N:x("c"),z:x("@"),X:x("O?")}})();(function constants(){var x=a.makeConstList
D.zr=new A.Ge(0,"recebidos")
D.abs=new A.Ge(1,"confirmados")
D.abt=new A.Ge(2,"concluidos")
D.bru=x([D.zr,D.abs,D.abt],B.A("q<Ge>"))
D.buA=x([C.a1p],y.p)
D.bLd=new B.Kx(C.a1D,null)
D.bOL=new B.ew(0,null,0,0,null,null,D.bLd,null)
D.c8z=new B.B("Pedidos",null,C.fT,null,null,null,null,null,null,null)
D.acL=new B.dm(C.bi,null,null,D.c8z,null)
D.bXb=new B.bJ(null,44,D.acL,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dOD","df8",()=>C.bv.$1$1(new A.cAi(),y.D))})()};
(a=>{a["f6CqkEboLU5ynwK94FAvjSBxW+I="]=a.current})($__dart_deferred_initializers__);