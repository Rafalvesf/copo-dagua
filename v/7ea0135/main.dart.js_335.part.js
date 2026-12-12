((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dvh(d){return new A.EY(d,null)},
dbJ(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dbI(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.mN||x===C.tH
case 1:x=d.y
return x===C.jA||x===C.eM
case 2:return d.y===C.hr}},
H0:function H0(d,e){this.a=d
this.b=e},
cFE:function cFE(){},
EY:function EY(d,e){this.d=d
this.a=e},
afQ:function afQ(){var _=this
_.d=_.w=$
_.c=_.a=null},
ceT:function ceT(d,e,f){this.a=d
this.b=e
this.c=f},
ceM:function ceM(d){this.a=d},
ceN:function ceN(d,e,f){this.a=d
this.b=e
this.c=f},
ceO:function ceO(){},
ceP:function ceP(){},
ceQ:function ceQ(d,e,f){this.a=d
this.b=e
this.c=f},
ceR:function ceR(){},
ceS:function ceS(){},
cf2:function cf2(d){this.a=d},
cf3:function cf3(d){this.a=d},
ceZ:function ceZ(d,e){this.a=d
this.b=e},
ceY:function ceY(d,e){this.a=d
this.b=e},
cf1:function cf1(){},
cf0:function cf0(d){this.a=d},
ceU:function ceU(d){this.a=d},
cf_:function cf_(d,e){this.a=d
this.b=e},
ceV:function ceV(){},
ceW:function ceW(){},
ceX:function ceX(){}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[176]
A=a.updateHolder(c[33],A)
D=c[342]
F=c[103]
A.H0.prototype={
I(){return"_BookingSegment."+this.b}}
A.EY.prototype={
P(){return new A.afQ()}}
A.afQ.prototype={
Uh(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.I)(f),++w){v=f[w]
u.push(new F.Vo(v,new A.ceT(this,e,v),!0,null))}return B.eQ(u,0)},
aTF(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gS(),l=m.F($.dlU(),y.w),k=l.gv(l)
if(k==null)k=C.lY
m=m.F($.p9().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.od
w=B.a([],y.p)
for(m=J.ao(k),l=J.cb(x);m.q();){v=m.gE(m)
u=J.a6(v)
t=u.h(v,"booking_id")
s=B.f7(l.ce(x,new A.ceM(B.w(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new B.tb(new B.cg(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.ceN(this,d,s),C.j.aL(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.c1("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b_q(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzI()===D.zz?h.aTF(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dbJ(h.gzI())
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
return B.a([new B.c1(x,g,B.a([B.JR(C.eo,C.eT,v,w)],u),16,g)],u)}switch(h.gzI().a){case 0:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
t=B.U(new B.a7(e,new A.ceO(),x),w)
s=B.U(new B.a7(e,new A.ceP(),x),w)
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
u.push(new B.tb(new B.cg(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a1(l,", "),"Responder",new A.ceQ(h,d,o),C.j.aL(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.c1("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.c1("Proposta enviada ("+v+")",g,B.a([h.Uh(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
j=B.U(new B.a7(e,new A.ceR(),x),w)
i=B.U(new B.a7(e,new A.ceS(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.c1("\xc0 espera do sinal ("+v+")",g,B.a([h.Uh(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.c1("Confirmadas ("+v+")",g,B.a([h.Uh(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.c1("Conclu\xeddos ("+e.length+")",g,B.a([h.Uh(0,d,e)],x),16,g)],x)}},
gzI(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.abM
break
case"concluidos":x=D.abN
break
default:x=D.zz
break}w=this.w=x}return w},
b7p(d){return A.dbI(d,this.gzI())},
t(d){var x,w,v,u,t=this,s=null,r=t.gS().F($.p9().$1(s),y.T),q=r.gv(r),p=new A.cf2(q==null?C.od:q),o=B.aT(d,C.b5,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.brR[x]
v=A.dbJ(w)
u=w===D.zz?p.$1(w):s
n.push(new B.ep(v,t.gzI()===w,u,new A.ceZ(t,w),s))}v=y.p
n=B.a([D.bWW,new E.md(n,16,!1,s)],v)
C.e.n(n,B.hA(r,new A.cf_(t,d),new A.cf0(t),new A.cf1(),!1,!0,!1))
return B.cO(s,C.cS,new B.bA(C.av,s,C.aD,C.y,B.a([B.cZ(n,s,new B.a3(20,o.r.b+12,20,140),s,s,!1,!1),D.bP5],v),s),!0,s)}}
var z=a.updateTypes(["B(eK)","v(H0)"])
A.cFE.prototype={
$1(d){return this.aF_(d)},
aF_(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&B.b()
x=7
return B.d(p.R("booking_change_requests").al(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").V("status","open").Bq("requested_by_role","partner").cL(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.ao(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gE(p)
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
$S:1528}
A.ceT.prototype={
$0(){var x=this.c
return B.ae(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ceM.prototype={
$1(d){return d.a===this.a},
$S:34}
A.ceN.prototype={
$0(){var x=this.c
return B.ae(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ceO.prototype={
$1(d){return!d.ax},
$S:34}
A.ceP.prototype={
$1(d){return d.ax},
$S:34}
A.ceQ.prototype={
$0(){var x=this.c
return B.ae(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ceR.prototype={
$1(d){return d.y===C.jA},
$S:34}
A.ceS.prototype={
$1(d){return d.y===C.eM},
$S:34}
A.cf2.prototype={
$1(d){return J.dP(this.a,new A.cf3(d)).gA(0)},
$S:z+1}
A.cf3.prototype={
$1(d){return A.dbI(d,this.a)},
$S:34}
A.ceZ.prototype={
$0(){var x=this.a
return x.p(new A.ceY(x,this.b))},
$S:0}
A.ceY.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cf1.prototype={
$0(){return D.buZ},
$S:74}
A.cf0.prototype={
$2(d,e){return B.a([new B.ji("N\xe3o foi poss\xedvel carregar.",new A.ceU(this.a),null)],y.p)},
$S:1529}
A.ceU.prototype={
$0(){return this.a.gS().ak($.p9().$1(null))},
$S:0}
A.cf_.prototype={
$1(d){var x,w=null,v=this.a,u=J.cb(d),t=u.ce(d,v.gb7o()),s=B.U(t,t.$ti.i("z.E")),r=u.ce(d,new A.ceV()).gA(0),q=u.ce(d,new A.ceW()).gA(0),p=u.ce(d,new A.ceX()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.vl(new B.S(C.jN,B.em(C.bl,B.a([new B.dX(""+q+" por responder",C.hI,w),new B.dX(""+p+" "+t,C.db,w)],x),C.r,C.bq,8,8),w),w,"Pedidos recebidos",C.hL,w,u,""+r)],x)
C.e.n(x,v.b_q(this.b,s))
return x},
$S:1530}
A.ceV.prototype={
$1(d){return d.at},
$S:34}
A.ceW.prototype={
$1(d){return d.y===C.mN&&!d.ax},
$S:34}
A.ceX.prototype={
$1(d){return d.ax&&d.y===C.tH},
$S:34};(function installTearOffs(){var x=a._instance_1u
x(A.afQ.prototype,"gb7o","b7p",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.H0,B.fi)
w(B.bC,[A.cFE,A.ceM,A.ceO,A.ceP,A.ceR,A.ceS,A.cf2,A.cf3,A.cf_,A.ceV,A.ceW,A.ceX])
x(A.EY,B.dD)
x(A.afQ,B.dz)
w(B.bX,[A.ceT,A.ceN,A.ceQ,A.ceZ,A.ceY,A.cf1,A.ceU])
x(A.cf0,B.cM)})()
B.bE(b.typeUniverse,JSON.parse('{"EY":{"G":[],"e":[],"f":[]},"afQ":{"a0":["EY"]}}'))
var y=(function rtii(){var x=B.C
return{T:x("ay<t<eK>>"),w:x("ay<t<a5<c,@>>>"),E:x("r<ep>"),t:x("r<a5<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a5<c,@>>"),f:x("a5<@,@>"),l:x("dS"),N:x("c"),z:x("@"),X:x("M?")}})();(function constants(){var x=a.makeConstList
D.zz=new A.H0(0,"recebidos")
D.abM=new A.H0(1,"confirmados")
D.abN=new A.H0(2,"concluidos")
D.brR=x([D.zz,D.abM,D.abN],B.C("r<H0>"))
D.buZ=x([C.a1K],y.p)
D.bLz=new B.Lp(C.a1Z,null)
D.bP5=new B.eV(0,null,0,0,null,null,D.bLz,null)
D.c88=new B.F("Pedidos",null,C.hX,null,null,null,null,null,null,null)
D.ad5=new B.da(C.bj,null,null,D.c88,null)
D.bWW=new B.bT(null,44,D.ad5,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dX1","dlU",()=>C.bG.$1$1(new A.cFE(),y.D))})()};
(a=>{a["BRBKzI+ftELrWL2j+ozvpXvvtms="]=a.current})($__dart_deferred_initializers__);