((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dvD(d){return new A.F4(d,null)},
dbZ(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dbY(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.iI||x===C.ko
case 1:x=d.y
return x===C.hy||x===C.dU
case 2:return d.y===C.fx}},
H4:function H4(d,e){this.a=d
this.b=e},
cFR:function cFR(){},
F4:function F4(d,e){this.d=d
this.a=e},
afF:function afF(){var _=this
_.d=_.w=$
_.c=_.a=null},
ceJ:function ceJ(d,e,f){this.a=d
this.b=e
this.c=f},
ceC:function ceC(d){this.a=d},
ceD:function ceD(d,e,f){this.a=d
this.b=e
this.c=f},
ceE:function ceE(){},
ceF:function ceF(){},
ceG:function ceG(d,e,f){this.a=d
this.b=e
this.c=f},
ceH:function ceH(){},
ceI:function ceI(){},
ceT:function ceT(d){this.a=d},
ceU:function ceU(d){this.a=d},
ceP:function ceP(d,e){this.a=d
this.b=e},
ceO:function ceO(d,e){this.a=d
this.b=e},
ceS:function ceS(){},
ceR:function ceR(d){this.a=d},
ceK:function ceK(d){this.a=d},
ceQ:function ceQ(d,e){this.a=d
this.b=e},
ceL:function ceL(){},
ceM:function ceM(){},
ceN:function ceN(){}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[181]
A=a.updateHolder(c[33],A)
D=c[349]
F=c[103]
A.H4.prototype={
I(){return"_BookingSegment."+this.b}}
A.F4.prototype={
P(){return new A.afF()}}
A.afF.prototype={
Uf(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.H)(f),++w){v=f[w]
u.push(new F.Vl(v,new A.ceJ(this,e,v),!0,null))}return B.eV(u,0)},
aTx(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gR(),l=m.G($.dme(),y.w),k=l.gv(l)
if(k==null)k=C.m8
m=m.G($.p6().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.oj
w=B.a([],y.p)
for(m=J.al(k),l=J.c7(x);m.q();){v=m.gD(m)
u=J.a6(v)
t=u.h(v,"booking_id")
s=B.eU(l.cg(x,new A.ceC(B.x(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new B.E3(new B.cm(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.ceD(this,d,s),C.j.aL(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.c5("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b_e(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzE()===D.zH?h.aTx(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dbZ(h.gzE())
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
return B.a([new B.c5(x,g,B.a([B.E1(C.eb,C.ea,v,w)],u),16,g)],u)}switch(h.gzE().a){case 0:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
t=B.W(new B.a7(e,new A.ceE(),x),w)
s=B.W(new B.a7(e,new A.ceF(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.H)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.aw(m)+" "+C.ba[B.ap(m)-1]+" "+B.az(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new B.E3(new B.cm(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a2(l,", "),"Responder",new A.ceG(h,d,o),C.j.aL(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.c5("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.c5("Proposta enviada ("+v+")",g,B.a([h.Uf(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
j=B.W(new B.a7(e,new A.ceH(),x),w)
i=B.W(new B.a7(e,new A.ceI(),x),w)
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
if(w===$){switch(this.a.d){case"confirmados":x=D.abH
break
case"concluidos":x=D.abI
break
default:x=D.zH
break}w=this.w=x}return w},
b7g(d){return A.dbY(d,this.gzE())},
t(d){var x,w,v,u,t=this,s=null,r=t.gR().G($.p6().$1(s),y.T),q=r.gv(r),p=new A.ceT(q==null?C.oj:q),o=B.aR(d,C.b3,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.brM[x]
v=A.dbZ(w)
u=w===D.zH?p.$1(w):s
n.push(new B.eE(v,t.gzE()===w,u,new A.ceP(t,w),s))}v=y.p
n=B.a([D.bXa,new E.n2(n,16,!1,s)],v)
C.e.n(n,B.hS(r,new A.ceQ(t,d),new A.ceR(t),new A.ceS(),!1,!0,!1))
return B.cO(s,C.cO,B.bH(C.au,B.a([B.d5(n,s,new B.Z(20,o.r.b+12,20,140),s,!1,!1),D.bP9],v),C.x,C.ay,s),!0,s)}}
var z=a.updateTypes(["C(eG)","v(H4)"])
A.cFR.prototype={
$1(d){return this.aEM(d)},
aEM(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").aj(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").V("status","open").Bl("requested_by_role","partner").cB(0,"created_at",!1),$async$$1)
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
v=C.m8
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1515}
A.ceJ.prototype={
$0(){var x=this.c
return B.ad(this.b).ac("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ceC.prototype={
$1(d){return d.a===this.a},
$S:35}
A.ceD.prototype={
$0(){var x=this.c
return B.ad(this.b).ac("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ceE.prototype={
$1(d){return!d.ax},
$S:35}
A.ceF.prototype={
$1(d){return d.ax},
$S:35}
A.ceG.prototype={
$0(){var x=this.c
return B.ad(this.b).ac("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ceH.prototype={
$1(d){return d.y===C.hy},
$S:35}
A.ceI.prototype={
$1(d){return d.y===C.dU},
$S:35}
A.ceT.prototype={
$1(d){return J.dN(this.a,new A.ceU(d)).gA(0)},
$S:z+1}
A.ceU.prototype={
$1(d){return A.dbY(d,this.a)},
$S:35}
A.ceP.prototype={
$0(){var x=this.a
return x.p(new A.ceO(x,this.b))},
$S:0}
A.ceO.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.ceS.prototype={
$0(){return D.buS},
$S:74}
A.ceR.prototype={
$2(d,e){return B.a([new B.jh("N\xe3o foi poss\xedvel carregar.",new A.ceK(this.a),null)],y.p)},
$S:1516}
A.ceK.prototype={
$0(){return this.a.gR().ak($.p6().$1(null))},
$S:0}
A.ceQ.prototype={
$1(d){var x,w=null,v=this.a,u=J.c7(d),t=u.cg(d,v.gb7f()),s=B.W(t,t.$ti.i("z.E")),r=u.cg(d,new A.ceL()).gA(0),q=u.cg(d,new A.ceM()).gA(0),p=u.cg(d,new A.ceN()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.xK(new B.Q(C.iV,B.es(C.bl,B.a([new B.dY(""+q+" por responder",C.ik,w),new B.dY(""+p+" "+t,C.dc,w)],x),C.r,C.bs,8,8),w),w,"Pedidos recebidos",C.iq,w,u,""+r)],x)
C.e.n(x,v.b_e(this.b,s))
return x},
$S:1517}
A.ceL.prototype={
$1(d){return d.at},
$S:35}
A.ceM.prototype={
$1(d){return d.y===C.iI&&!d.ax},
$S:35}
A.ceN.prototype={
$1(d){return d.ax&&d.y===C.ko},
$S:35};(function installTearOffs(){var x=a._instance_1u
x(A.afF.prototype,"gb7f","b7g",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.H4,B.fi)
w(B.bx,[A.cFR,A.ceC,A.ceE,A.ceF,A.ceH,A.ceI,A.ceT,A.ceU,A.ceQ,A.ceL,A.ceM,A.ceN])
x(A.F4,B.dF)
x(A.afF,B.dB)
w(B.bS,[A.ceJ,A.ceD,A.ceG,A.ceP,A.ceO,A.ceS,A.ceK])
x(A.ceR,B.cI)})()
B.bF(b.typeUniverse,JSON.parse('{"F4":{"I":[],"e":[],"f":[]},"afF":{"a2":["F4"]}}'))
var y=(function rtii(){var x=B.B
return{T:x("ax<t<eG>>"),w:x("ax<t<a4<c,@>>>"),E:x("r<eE>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dP"),N:x("c"),z:x("@"),X:x("M?")}})();(function constants(){var x=a.makeConstList
D.zH=new A.H4(0,"recebidos")
D.abH=new A.H4(1,"confirmados")
D.abI=new A.H4(2,"concluidos")
D.brM=x([D.zH,D.abH,D.abI],B.B("r<H4>"))
D.buS=x([C.a1D],y.p)
D.bLD=new B.Lu(C.a1T,null)
D.bP9=new B.eK(0,null,0,0,null,null,D.bLD,null)
D.c8l=new B.F("Pedidos",null,C.hu,null,null,null,null,null,null,null)
D.ad1=new B.di(C.bj,null,null,D.c8l,null)
D.bXa=new B.bR(null,44,D.ad1,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dXz","dme",()=>C.bw.$1$1(new A.cFR(),y.D))})()};
(a=>{a["4lEyePvpzlOnp2B2rfi56d30ais="]=a.current})($__dart_deferred_initializers__);