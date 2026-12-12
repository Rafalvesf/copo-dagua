((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dvl(d){return new A.F_(d,null)},
dbN(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dbM(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.mQ||x===C.tC
case 1:x=d.y
return x===C.jy||x===C.eN
case 2:return d.y===C.hn}},
H4:function H4(d,e){this.a=d
this.b=e},
cFJ:function cFJ(){},
F_:function F_(d,e){this.d=d
this.a=e},
afV:function afV(){var _=this
_.d=_.w=$
_.c=_.a=null},
ceZ:function ceZ(d,e,f){this.a=d
this.b=e
this.c=f},
ceS:function ceS(d){this.a=d},
ceT:function ceT(d,e,f){this.a=d
this.b=e
this.c=f},
ceU:function ceU(){},
ceV:function ceV(){},
ceW:function ceW(d,e,f){this.a=d
this.b=e
this.c=f},
ceX:function ceX(){},
ceY:function ceY(){},
cf8:function cf8(d){this.a=d},
cf9:function cf9(d){this.a=d},
cf4:function cf4(d,e){this.a=d
this.b=e},
cf3:function cf3(d,e){this.a=d
this.b=e},
cf7:function cf7(){},
cf6:function cf6(d){this.a=d},
cf_:function cf_(d){this.a=d},
cf5:function cf5(d,e){this.a=d
this.b=e},
cf0:function cf0(){},
cf1:function cf1(){},
cf2:function cf2(){}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[183]
A=a.updateHolder(c[33],A)
D=c[354]
F=c[104]
A.H4.prototype={
I(){return"_BookingSegment."+this.b}}
A.F_.prototype={
P(){return new A.afV()}}
A.afV.prototype={
Ui(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.I)(f),++w){v=f[w]
u.push(new F.Vs(v,new A.ceZ(this,e,v),!0,null))}return B.eQ(u,0)},
aTG(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gS(),l=m.G($.dlY(),y.w),k=l.gv(l)
if(k==null)k=C.lY
m=m.G($.p9().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.of
w=B.a([],y.p)
for(m=J.an(k),l=J.cb(x);m.q();){v=m.gE(m)
u=J.a6(v)
t=u.h(v,"booking_id")
s=B.f9(l.ce(x,new A.ceS(B.w(t==null?u.h(v,"quote_request_id"):t))))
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
q=r==null?n:C.f.C(r)
if(q==null)q=""
v=B.w(u.h(v,"to_value"))
p=v==null?n:C.f.C(v)
if(p==null)p=""
v=s.d
u=s.as
r=s.Q
t+=": "
t=q.length===0?t+p:t+q+" \u2192 "+p
o=s.f
w.push(new B.tf(new B.cg(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.ceT(this,d,s),C.j.aL(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.c1("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b_s(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzI()===D.zA?h.aTG(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dbN(h.gzI())
switch(h.gzI().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gzI().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.c1(x,g,B.a([B.JV(C.eo,C.eU,v,w)],u),16,g)],u)}switch(h.gzI().a){case 0:x=B.a8(e).i("a7<1>")
w=x.i("y.E")
t=B.U(new B.a7(e,new A.ceU(),x),w)
s=B.U(new B.a7(e,new A.ceV(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.I)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.aw(m)+" "+C.bc[B.aq(m)-1]+" "+B.aD(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new B.tf(new B.cg(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a1(l,", "),"Responder",new A.ceW(h,d,o),C.j.aL(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.c1("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.c1("Proposta enviada ("+v+")",g,B.a([h.Ui(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a7<1>")
w=x.i("y.E")
j=B.U(new B.a7(e,new A.ceX(),x),w)
i=B.U(new B.a7(e,new A.ceY(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.c1("\xc0 espera do sinal ("+v+")",g,B.a([h.Ui(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.c1("Confirmadas ("+v+")",g,B.a([h.Ui(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.c1("Conclu\xeddos ("+e.length+")",g,B.a([h.Ui(0,d,e)],x),16,g)],x)}},
gzI(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.abP
break
case"concluidos":x=D.abQ
break
default:x=D.zA
break}w=this.w=x}return w},
b7r(d){return A.dbM(d,this.gzI())},
t(d){var x,w,v,u,t=this,s=null,r=t.gS().G($.p9().$1(s),y.T),q=r.gv(r),p=new A.cf8(q==null?C.of:q),o=B.aT(d,C.b4,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.bs4[x]
v=A.dbN(w)
u=w===D.zA?p.$1(w):s
n.push(new B.eq(v,t.gzI()===w,u,new A.cf4(t,w),s))}v=y.p
n=B.a([D.bXr,new E.mg(n,16,!1,s)],v)
C.e.n(n,B.hA(r,new A.cf5(t,d),new A.cf6(t),new A.cf7(),!1,!0,!1))
return B.cO(s,C.cS,new B.bC(C.av,s,C.aD,C.y,B.a([B.d2(n,s,new B.a3(20,o.r.b+12,20,140),s,s,!1,!1),D.bPk],v),s),!0,s)}}
var z=a.updateTypes(["C(eK)","v(H4)"])
A.cFJ.prototype={
$1(d){return this.aF0(d)},
aF0(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&B.b()
x=7
return B.d(p.R("booking_change_requests").al(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").V("status","open").Bq("requested_by_role","partner").cL(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.an(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gE(p)
J.bo(r,B.dY(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.lY
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1524}
A.ceZ.prototype={
$0(){var x=this.c
return B.ae(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ceS.prototype={
$1(d){return d.a===this.a},
$S:36}
A.ceT.prototype={
$0(){var x=this.c
return B.ae(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ceU.prototype={
$1(d){return!d.ax},
$S:36}
A.ceV.prototype={
$1(d){return d.ax},
$S:36}
A.ceW.prototype={
$0(){var x=this.c
return B.ae(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ceX.prototype={
$1(d){return d.y===C.jy},
$S:36}
A.ceY.prototype={
$1(d){return d.y===C.eN},
$S:36}
A.cf8.prototype={
$1(d){return J.dQ(this.a,new A.cf9(d)).gA(0)},
$S:z+1}
A.cf9.prototype={
$1(d){return A.dbM(d,this.a)},
$S:36}
A.cf4.prototype={
$0(){var x=this.a
return x.p(new A.cf3(x,this.b))},
$S:0}
A.cf3.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cf7.prototype={
$0(){return D.bvc},
$S:75}
A.cf6.prototype={
$2(d,e){return B.a([new B.ji("N\xe3o foi poss\xedvel carregar.",new A.cf_(this.a),null)],y.p)},
$S:1525}
A.cf_.prototype={
$0(){return this.a.gS().ak($.p9().$1(null))},
$S:0}
A.cf5.prototype={
$1(d){var x,w=null,v=this.a,u=J.cb(d),t=u.ce(d,v.gb7q()),s=B.U(t,t.$ti.i("y.E")),r=u.ce(d,new A.cf0()).gA(0),q=u.ce(d,new A.cf1()).gA(0),p=u.ce(d,new A.cf2()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.vn(new B.S(C.jM,B.em(C.bl,B.a([new B.dX(""+q+" por responder",C.hF,w),new B.dX(""+p+" "+t,C.db,w)],x),C.r,C.bq,8,8),w),w,"Pedidos recebidos",C.hH,w,u,""+r)],x)
C.e.n(x,v.b_s(this.b,s))
return x},
$S:1526}
A.cf0.prototype={
$1(d){return d.at},
$S:36}
A.cf1.prototype={
$1(d){return d.y===C.mQ&&!d.ax},
$S:36}
A.cf2.prototype={
$1(d){return d.ax&&d.y===C.tC},
$S:36};(function installTearOffs(){var x=a._instance_1u
x(A.afV.prototype,"gb7q","b7r",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.H4,B.fj)
w(B.bw,[A.cFJ,A.ceS,A.ceU,A.ceV,A.ceX,A.ceY,A.cf8,A.cf9,A.cf5,A.cf0,A.cf1,A.cf2])
x(A.F_,B.dB)
x(A.afV,B.dx)
w(B.bN,[A.ceZ,A.ceT,A.ceW,A.cf4,A.cf3,A.cf7,A.cf_])
x(A.cf6,B.cL)})()
B.br(b.typeUniverse,JSON.parse('{"F_":{"G":[],"e":[],"f":[]},"afV":{"Z":["F_"]}}'))
var y=(function rtii(){var x=B.A
return{T:x("ax<t<eK>>"),w:x("ax<t<a5<c,@>>>"),E:x("r<eq>"),t:x("r<a5<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a5<c,@>>"),f:x("a5<@,@>"),l:x("dC"),N:x("c"),z:x("@"),X:x("L?")}})();(function constants(){var x=a.makeConstList
D.zA=new A.H4(0,"recebidos")
D.abP=new A.H4(1,"confirmados")
D.abQ=new A.H4(2,"concluidos")
D.bs4=x([D.zA,D.abP,D.abQ],B.A("r<H4>"))
D.bvc=x([C.a1O],y.p)
D.bLO=new B.Ls(C.a20,null)
D.bPk=new B.eV(0,null,0,0,null,null,D.bLO,null)
D.c8F=new B.F("Pedidos",null,C.hT,null,null,null,null,null,null,null)
D.ad7=new B.db(C.bj,null,null,D.c8F,null)
D.bXr=new B.bT(null,44,D.ad7,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dX5","dlY",()=>C.bG.$1$1(new A.cFJ(),y.D))})()};
(a=>{a["MxVNdGqDAWILr8vb+AVZOGBE/lA="]=a.current})($__dart_deferred_initializers__);