((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dve(d){return new A.EZ(d,null)},
dbG(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dbF(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.mP||x===C.tF
case 1:x=d.y
return x===C.jB||x===C.eM
case 2:return d.y===C.hp}},
H2:function H2(d,e){this.a=d
this.b=e},
cFE:function cFE(){},
EZ:function EZ(d,e){this.d=d
this.a=e},
afR:function afR(){var _=this
_.d=_.w=$
_.c=_.a=null},
ceU:function ceU(d,e,f){this.a=d
this.b=e
this.c=f},
ceN:function ceN(d){this.a=d},
ceO:function ceO(d,e,f){this.a=d
this.b=e
this.c=f},
ceP:function ceP(){},
ceQ:function ceQ(){},
ceR:function ceR(d,e,f){this.a=d
this.b=e
this.c=f},
ceS:function ceS(){},
ceT:function ceT(){},
cf3:function cf3(d){this.a=d},
cf4:function cf4(d){this.a=d},
cf_:function cf_(d,e){this.a=d
this.b=e},
ceZ:function ceZ(d,e){this.a=d
this.b=e},
cf2:function cf2(){},
cf1:function cf1(d){this.a=d},
ceV:function ceV(d){this.a=d},
cf0:function cf0(d,e){this.a=d
this.b=e},
ceW:function ceW(){},
ceX:function ceX(){},
ceY:function ceY(){}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[183]
A=a.updateHolder(c[33],A)
D=c[354]
F=c[104]
A.H2.prototype={
I(){return"_BookingSegment."+this.b}}
A.EZ.prototype={
P(){return new A.afR()}}
A.afR.prototype={
Ui(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.I)(f),++w){v=f[w]
u.push(new F.Vp(v,new A.ceU(this,e,v),!0,null))}return B.eQ(u,0)},
aTG(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gS(),l=m.G($.dlR(),y.w),k=l.gv(l)
if(k==null)k=C.lY
m=m.G($.p8().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.of
w=B.a([],y.p)
for(m=J.an(k),l=J.cb(x);m.q();){v=m.gE(m)
u=J.a6(v)
t=u.h(v,"booking_id")
s=B.f8(l.ce(x,new A.ceN(B.w(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new B.te(new B.cg(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.ceO(this,d,s),C.j.aL(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.c1("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b_s(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzI()===D.zD?h.aTG(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dbG(h.gzI())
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
return B.a([new B.c1(x,g,B.a([B.JT(C.en,C.eT,v,w)],u),16,g)],u)}switch(h.gzI().a){case 0:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
t=B.U(new B.a7(e,new A.ceP(),x),w)
s=B.U(new B.a7(e,new A.ceQ(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.I)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.aw(m)+" "+C.bc[B.aq(m)-1]+" "+B.aC(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new B.te(new B.cg(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a1(l,", "),"Responder",new A.ceR(h,d,o),C.j.aL(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.c1("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.c1("Proposta enviada ("+v+")",g,B.a([h.Ui(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
j=B.U(new B.a7(e,new A.ceS(),x),w)
i=B.U(new B.a7(e,new A.ceT(),x),w)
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
if(w===$){switch(this.a.d){case"confirmados":x=D.abN
break
case"concluidos":x=D.abO
break
default:x=D.zD
break}w=this.w=x}return w},
b7r(d){return A.dbF(d,this.gzI())},
t(d){var x,w,v,u,t=this,s=null,r=t.gS().G($.p8().$1(s),y.T),q=r.gv(r),p=new A.cf3(q==null?C.of:q),o=B.aT(d,C.b4,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.brO[x]
v=A.dbG(w)
u=w===D.zD?p.$1(w):s
n.push(new B.eq(v,t.gzI()===w,u,new A.cf_(t,w),s))}v=y.p
n=B.a([D.bWO,new E.mf(n,16,!1,s)],v)
C.e.n(n,B.hA(r,new A.cf0(t,d),new A.cf1(t),new A.cf2(),!1,!0,!1))
return B.cO(s,C.cS,new B.bC(C.av,s,C.aD,C.y,B.a([B.d2(n,s,new B.a3(20,o.r.b+12,20,140),s,s,!1,!1),D.bP_],v),s),!0,s)}}
var z=a.updateTypes(["C(eK)","v(H2)"])
A.cFE.prototype={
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
A.ceU.prototype={
$0(){var x=this.c
return B.ae(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ceN.prototype={
$1(d){return d.a===this.a},
$S:36}
A.ceO.prototype={
$0(){var x=this.c
return B.ae(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ceP.prototype={
$1(d){return!d.ax},
$S:36}
A.ceQ.prototype={
$1(d){return d.ax},
$S:36}
A.ceR.prototype={
$0(){var x=this.c
return B.ae(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ceS.prototype={
$1(d){return d.y===C.jB},
$S:36}
A.ceT.prototype={
$1(d){return d.y===C.eM},
$S:36}
A.cf3.prototype={
$1(d){return J.dQ(this.a,new A.cf4(d)).gA(0)},
$S:z+1}
A.cf4.prototype={
$1(d){return A.dbF(d,this.a)},
$S:36}
A.cf_.prototype={
$0(){var x=this.a
return x.p(new A.ceZ(x,this.b))},
$S:0}
A.ceZ.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cf2.prototype={
$0(){return D.buW},
$S:75}
A.cf1.prototype={
$2(d,e){return B.a([new B.ji("N\xe3o foi poss\xedvel carregar.",new A.ceV(this.a),null)],y.p)},
$S:1525}
A.ceV.prototype={
$0(){return this.a.gS().ak($.p8().$1(null))},
$S:0}
A.cf0.prototype={
$1(d){var x,w=null,v=this.a,u=J.cb(d),t=u.ce(d,v.gb7q()),s=B.U(t,t.$ti.i("z.E")),r=u.ce(d,new A.ceW()).gA(0),q=u.ce(d,new A.ceX()).gA(0),p=u.ce(d,new A.ceY()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.vl(new B.S(C.jP,B.em(C.bl,B.a([new B.dX(""+q+" por responder",C.hI,w),new B.dX(""+p+" "+t,C.db,w)],x),C.r,C.bq,8,8),w),w,"Pedidos recebidos",C.hK,w,u,""+r)],x)
C.e.n(x,v.b_s(this.b,s))
return x},
$S:1526}
A.ceW.prototype={
$1(d){return d.at},
$S:36}
A.ceX.prototype={
$1(d){return d.y===C.mP&&!d.ax},
$S:36}
A.ceY.prototype={
$1(d){return d.ax&&d.y===C.tF},
$S:36};(function installTearOffs(){var x=a._instance_1u
x(A.afR.prototype,"gb7q","b7r",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.H2,B.fj)
w(B.bz,[A.cFE,A.ceN,A.ceP,A.ceQ,A.ceS,A.ceT,A.cf3,A.cf4,A.cf0,A.ceW,A.ceX,A.ceY])
x(A.EZ,B.dB)
x(A.afR,B.dx)
w(B.bM,[A.ceU,A.ceO,A.ceR,A.cf_,A.ceZ,A.cf2,A.ceV])
x(A.cf1,B.cL)})()
B.bt(b.typeUniverse,JSON.parse('{"EZ":{"G":[],"e":[],"f":[]},"afR":{"Y":["EZ"]}}'))
var y=(function rtii(){var x=B.B
return{T:x("ax<t<eK>>"),w:x("ax<t<a5<c,@>>>"),E:x("r<eq>"),t:x("r<a5<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a5<c,@>>"),f:x("a5<@,@>"),l:x("dC"),N:x("c"),z:x("@"),X:x("L?")}})();(function constants(){var x=a.makeConstList
D.zD=new A.H2(0,"recebidos")
D.abN=new A.H2(1,"confirmados")
D.abO=new A.H2(2,"concluidos")
D.brO=x([D.zD,D.abN,D.abO],B.B("r<H2>"))
D.buW=x([C.a1N],y.p)
D.bLt=new B.Lq(C.a2_,null)
D.bP_=new B.eV(0,null,0,0,null,null,D.bLt,null)
D.c81=new B.E("Pedidos",null,C.hW,null,null,null,null,null,null,null)
D.ad5=new B.db(C.bj,null,null,D.c81,null)
D.bWO=new B.bT(null,44,D.ad5,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dWX","dlR",()=>C.bG.$1$1(new A.cFE(),y.D))})()};
(a=>{a["inpZw0G45HXUTYdpYJktPMdOjiE="]=a.current})($__dart_deferred_initializers__);