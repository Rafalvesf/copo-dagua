((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dwL(d){return new A.F7(d,null)},
dd6(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dd5(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.jH||x===C.lq
case 1:x=d.y
return x===C.hy||x===C.e6
case 2:return d.y===C.h_}},
Ha:function Ha(d,e){this.a=d
this.b=e},
cGM:function cGM(){},
F7:function F7(d,e){this.d=d
this.a=e},
ag3:function ag3(){var _=this
_.d=_.w=$
_.c=_.a=null},
cfH:function cfH(d,e,f){this.a=d
this.b=e
this.c=f},
cfA:function cfA(d){this.a=d},
cfB:function cfB(d,e,f){this.a=d
this.b=e
this.c=f},
cfC:function cfC(){},
cfD:function cfD(){},
cfE:function cfE(d,e,f){this.a=d
this.b=e
this.c=f},
cfF:function cfF(){},
cfG:function cfG(){},
cfR:function cfR(d){this.a=d},
cfS:function cfS(d){this.a=d},
cfN:function cfN(d,e){this.a=d
this.b=e},
cfM:function cfM(d,e){this.a=d
this.b=e},
cfQ:function cfQ(){},
cfP:function cfP(d){this.a=d},
cfI:function cfI(d){this.a=d},
cfO:function cfO(d,e){this.a=d
this.b=e},
cfJ:function cfJ(){},
cfK:function cfK(){},
cfL:function cfL(){}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[181]
A=a.updateHolder(c[33],A)
D=c[354]
F=c[104]
A.Ha.prototype={
I(){return"_BookingSegment."+this.b}}
A.F7.prototype={
P(){return new A.ag3()}}
A.ag3.prototype={
Uo(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.I)(f),++w){v=f[w]
u.push(new F.VD(v,new A.cfH(this,e,v),!0,null))}return B.eR(u,0)},
aTQ(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gS(),l=m.F($.dni(),y.w),k=l.gv(l)
if(k==null)k=C.m5
m=m.F($.p7().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.op
w=B.a([],y.p)
for(m=J.am(k),l=J.c5(x);m.q();){v=m.gD(m)
u=J.a6(v)
t=u.h(v,"booking_id")
s=B.f2(l.ce(x,new A.cfA(B.w(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new B.xx(new B.cl(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cfB(this,d,s),C.j.aL(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.c6("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b_A(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzH()===D.zJ?h.aTQ(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dd6(h.gzH())
switch(h.gzH().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gzH().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.c6(x,g,B.a([B.K5(C.ep,C.eE,v,w)],u),16,g)],u)}switch(h.gzH().a){case 0:x=B.a8(e).i("a7<1>")
w=x.i("A.E")
t=B.V(new B.a7(e,new A.cfC(),x),w)
s=B.V(new B.a7(e,new A.cfD(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.I)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.av(m)+" "+C.b8[B.ao(m)-1]+" "+B.az(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new B.xx(new B.cl(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a2(l,", "),"Responder",new A.cfE(h,d,o),C.j.aL(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.c6("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.c6("Proposta enviada ("+v+")",g,B.a([h.Uo(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a7<1>")
w=x.i("A.E")
j=B.V(new B.a7(e,new A.cfF(),x),w)
i=B.V(new B.a7(e,new A.cfG(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.c6("\xc0 espera do sinal ("+v+")",g,B.a([h.Uo(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.c6("Confirmadas ("+v+")",g,B.a([h.Uo(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.c6("Conclu\xeddos ("+e.length+")",g,B.a([h.Uo(0,d,e)],x),16,g)],x)}},
gzH(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.abY
break
case"concluidos":x=D.abZ
break
default:x=D.zJ
break}w=this.w=x}return w},
b7C(d){return A.dd5(d,this.gzH())},
t(d){var x,w,v,u,t=this,s=null,r=t.gS().F($.p7().$1(s),y.T),q=r.gv(r),p=new A.cfR(q==null?C.op:q),o=B.aS(d,C.b3,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.bsB[x]
v=A.dd6(w)
u=w===D.zJ?p.$1(w):s
n.push(new B.eB(v,t.gzH()===w,u,new A.cfN(t,w),s))}v=y.p
n=B.a([D.bY2,new E.n2(n,16,!1,s)],v)
C.e.n(n,B.hB(r,new A.cfO(t,d),new A.cfP(t),new A.cfQ(),!1,!0,!1))
return B.cN(s,C.cQ,new B.bp(C.au,s,C.az,C.x,B.a([B.d_(n,s,new B.a0(20,o.r.b+12,20,140),s,s,!1,!1),D.bQ7],v),s),!0,s)}}
var z=a.updateTypes(["B(eJ)","v(Ha)"])
A.cGM.prototype={
$1(d){return this.aF3(d)},
aF3(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&B.b()
x=7
return B.d(p.R("booking_change_requests").aj(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").V("status","open").Bp("requested_by_role","partner").cG(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.am(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gD(p)
J.bg(r,B.e0(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.m5
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1522}
A.cfH.prototype={
$0(){var x=this.c
return B.ae(this.b).af("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cfA.prototype={
$1(d){return d.a===this.a},
$S:34}
A.cfB.prototype={
$0(){var x=this.c
return B.ae(this.b).af("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cfC.prototype={
$1(d){return!d.ax},
$S:34}
A.cfD.prototype={
$1(d){return d.ax},
$S:34}
A.cfE.prototype={
$0(){var x=this.c
return B.ae(this.b).af("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cfF.prototype={
$1(d){return d.y===C.hy},
$S:34}
A.cfG.prototype={
$1(d){return d.y===C.e6},
$S:34}
A.cfR.prototype={
$1(d){return J.dQ(this.a,new A.cfS(d)).gA(0)},
$S:z+1}
A.cfS.prototype={
$1(d){return A.dd5(d,this.a)},
$S:34}
A.cfN.prototype={
$0(){var x=this.a
return x.p(new A.cfM(x,this.b))},
$S:0}
A.cfM.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cfQ.prototype={
$0(){return D.bvN},
$S:74}
A.cfP.prototype={
$2(d,e){return B.a([new B.jl("N\xe3o foi poss\xedvel carregar.",new A.cfI(this.a),null)],y.p)},
$S:1523}
A.cfI.prototype={
$0(){return this.a.gS().ak($.p7().$1(null))},
$S:0}
A.cfO.prototype={
$1(d){var x,w=null,v=this.a,u=J.c5(d),t=u.ce(d,v.gb7B()),s=B.V(t,t.$ti.i("A.E")),r=u.ce(d,new A.cfJ()).gA(0),q=u.ce(d,new A.cfK()).gA(0),p=u.ce(d,new A.cfL()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.xQ(new B.Q(C.iV,B.eq(C.bn,B.a([new B.e_(""+q+" por responder",C.ik,w),new B.e_(""+p+" "+t,C.df,w)],x),C.r,C.bt,8,8),w),w,"Pedidos recebidos",C.io,w,u,""+r)],x)
C.e.n(x,v.b_A(this.b,s))
return x},
$S:1524}
A.cfJ.prototype={
$1(d){return d.at},
$S:34}
A.cfK.prototype={
$1(d){return d.y===C.jH&&!d.ax},
$S:34}
A.cfL.prototype={
$1(d){return d.ax&&d.y===C.lq},
$S:34};(function installTearOffs(){var x=a._instance_1u
x(A.ag3.prototype,"gb7B","b7C",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Ha,B.fm)
w(B.by,[A.cGM,A.cfA,A.cfC,A.cfD,A.cfF,A.cfG,A.cfR,A.cfS,A.cfO,A.cfJ,A.cfK,A.cfL])
x(A.F7,B.dH)
x(A.ag3,B.dB)
w(B.bR,[A.cfH,A.cfB,A.cfE,A.cfN,A.cfM,A.cfQ,A.cfI])
x(A.cfP,B.cJ)})()
B.bE(b.typeUniverse,JSON.parse('{"F7":{"H":[],"e":[],"f":[]},"ag3":{"a_":["F7"]}}'))
var y=(function rtii(){var x=B.C
return{T:x("ax<t<eJ>>"),w:x("ax<t<a4<c,@>>>"),E:x("r<eB>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dU"),N:x("c"),z:x("@"),X:x("N?")}})();(function constants(){var x=a.makeConstList
D.zJ=new A.Ha(0,"recebidos")
D.abY=new A.Ha(1,"confirmados")
D.abZ=new A.Ha(2,"concluidos")
D.bsB=x([D.zJ,D.abY,D.abZ],B.C("r<Ha>"))
D.bvN=x([C.a1S],y.p)
D.bMB=new B.LE(C.a27,null)
D.bQ7=new B.eN(0,null,0,0,null,null,D.bMB,null)
D.c9c=new B.E("Pedidos",null,C.hv,null,null,null,null,null,null,null)
D.adh=new B.dd(C.bk,null,null,D.c9c,null)
D.bY2=new B.bS(null,44,D.adh,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dYC","dni",()=>C.bu.$1$1(new A.cGM(),y.D))})()};
(a=>{a["HnSRVMSTI/GufZF6Qyw8hXLWaT4="]=a.current})($__dart_deferred_initializers__);