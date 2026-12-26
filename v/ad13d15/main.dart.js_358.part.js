((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dyA(d){return new A.F4(d,null)},
deQ(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
deP(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.i9||x===C.jH
case 1:x=d.y
return x===C.h1||x===C.dz
case 2:return d.y===C.eS}},
H5:function H5(d,e){this.a=d
this.b=e},
cIj:function cIj(){},
F4:function F4(d,e){this.d=d
this.a=e},
ag8:function ag8(){var _=this
_.d=_.w=$
_.c=_.a=null},
cgz:function cgz(d,e,f){this.a=d
this.b=e
this.c=f},
cgs:function cgs(d){this.a=d},
cgt:function cgt(d,e,f){this.a=d
this.b=e
this.c=f},
cgu:function cgu(){},
cgv:function cgv(){},
cgw:function cgw(d,e,f){this.a=d
this.b=e
this.c=f},
cgx:function cgx(){},
cgy:function cgy(){},
cgJ:function cgJ(d){this.a=d},
cgK:function cgK(d){this.a=d},
cgF:function cgF(d,e){this.a=d
this.b=e},
cgE:function cgE(d,e){this.a=d
this.b=e},
cgI:function cgI(){},
cgH:function cgH(d){this.a=d},
cgA:function cgA(d){this.a=d},
cgG:function cgG(d,e){this.a=d
this.b=e},
cgB:function cgB(){},
cgC:function cgC(){},
cgD:function cgD(){}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[176]
A=a.updateHolder(c[33],A)
D=c[341]
F=c[100]
A.H5.prototype={
J(){return"_BookingSegment."+this.b}}
A.F4.prototype={
P(){return new A.ag8()}}
A.ag8.prototype={
UY(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.I)(f),++w){v=f[w]
u.push(new F.VB(v,new A.cgz(this,e,v),!0,null))}return B.fg(u,0)},
aV0(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gR(),l=m.F($.dp5(),y.w),k=l.gv(l)
if(k==null)k=C.mr
m=m.F($.p7().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.oC
w=B.a([],y.p)
for(m=J.aj(k),l=J.c6(x);m.q();){v=m.gD(m)
u=J.a6(v)
t=u.h(v,"booking_id")
s=B.eM(l.ce(x,new A.cgs(B.y(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new B.E5(new B.cd(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cgt(this,d,s),C.j.aM(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.c2("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b0J(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzU()===D.zS?h.aV0(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.deQ(h.gzU())
switch(h.gzU().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gzU().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.c2(x,g,B.a([B.T0(C.e2,C.eG,v,w)],u),16,g)],u)}switch(h.gzU().a){case 0:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
t=B.V(new B.a7(e,new A.cgu(),x),w)
s=B.V(new B.a7(e,new A.cgv(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.I)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.av(m)+" "+C.b8[B.ap(m)-1]+" "+B.aC(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new B.E5(new B.cd(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a_(l,", "),"Responder",new A.cgw(h,d,o),C.j.aM(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.c2("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.c2("Proposta enviada ("+v+")",g,B.a([h.UY(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
j=B.V(new B.a7(e,new A.cgx(),x),w)
i=B.V(new B.a7(e,new A.cgy(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.c2("\xc0 espera do sinal ("+v+")",g,B.a([h.UY(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.c2("Confirmadas ("+v+")",g,B.a([h.UY(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.c2("Conclu\xeddos ("+e.length+")",g,B.a([h.UY(0,d,e)],x),16,g)],x)}},
gzU(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.aci
break
case"concluidos":x=D.acj
break
default:x=D.zS
break}w=this.w=x}return w},
b8O(d){return A.deP(d,this.gzU())},
t(d){var x,w,v,u,t=this,s=null,r=t.gR().F($.p7().$1(s),y.T),q=r.gv(r),p=new A.cgJ(q==null?C.oC:q),o=B.aP(d,C.b2,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.bsN[x]
v=A.deQ(w)
u=w===D.zS?p.$1(w):s
n.push(new B.f7(v,t.gzU()===w,u,new A.cgF(t,w),s))}v=y.p
n=B.a([D.bYD,E.ts(n,16)],v)
C.e.n(n,B.i7(r,new A.cgG(t,d),new A.cgH(t),new A.cgI(),!1,!0,!1))
return B.cT(s,C.d6,B.bH(C.at,B.a([B.db(n,s,new B.Y(20,o.r.b+12,20,140),s,!1,!1),D.bQ8],v),C.x,C.ay,s),!0,s)}}
var z=a.updateTypes(["B(eK)","v(H5)"])
A.cIj.prototype={
$1(d){return this.aFZ(d)},
aFZ(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").ap(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").W("status","open").BJ("requested_by_role","partner").cO(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.aj(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gD(p)
J.bf(r,B.dZ(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.mr
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1539}
A.cgz.prototype={
$0(){var x=this.c
return B.ac(this.b).ae("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cgs.prototype={
$1(d){return d.a===this.a},
$S:35}
A.cgt.prototype={
$0(){var x=this.c
return B.ac(this.b).ae("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cgu.prototype={
$1(d){return!d.ax},
$S:35}
A.cgv.prototype={
$1(d){return d.ax},
$S:35}
A.cgw.prototype={
$0(){var x=this.c
return B.ac(this.b).ae("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cgx.prototype={
$1(d){return d.y===C.h1},
$S:35}
A.cgy.prototype={
$1(d){return d.y===C.dz},
$S:35}
A.cgJ.prototype={
$1(d){return J.dW(this.a,new A.cgK(d)).gA(0)},
$S:z+1}
A.cgK.prototype={
$1(d){return A.deP(d,this.a)},
$S:35}
A.cgF.prototype={
$0(){var x=this.a
return x.p(new A.cgE(x,this.b))},
$S:0}
A.cgE.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cgI.prototype={
$0(){return D.bvT},
$S:70}
A.cgH.prototype={
$2(d,e){return B.a([new B.jh("N\xe3o foi poss\xedvel carregar.",new A.cgA(this.a),null)],y.p)},
$S:1540}
A.cgA.prototype={
$0(){return this.a.gR().aj($.p7().$1(null))},
$S:0}
A.cgG.prototype={
$1(d){var x,w=null,v=this.a,u=J.c6(d),t=u.ce(d,v.gb8N()),s=B.V(t,t.$ti.i("z.E")),r=u.ce(d,new A.cgB()).gA(0),q=u.ce(d,new A.cgC()).gA(0),p=u.ce(d,new A.cgD()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.KL(new B.O(C.ij,B.ep(C.bl,B.a([new B.ei(""+q+" por responder",C.j8,w),new B.ei(""+p+" "+t,C.dC,w)],x),C.q,C.bt,8,8),w),w,"Pedidos recebidos",C.l3,w,u,""+r)],x)
C.e.n(x,v.b0J(this.b,s))
return x},
$S:1541}
A.cgB.prototype={
$1(d){return d.at},
$S:35}
A.cgC.prototype={
$1(d){return d.y===C.i9&&!d.ax},
$S:35}
A.cgD.prototype={
$1(d){return d.ax&&d.y===C.jH},
$S:35};(function installTearOffs(){var x=a._instance_1u
x(A.ag8.prototype,"gb8N","b8O",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.H5,B.ft)
w(B.bF,[A.cIj,A.cgs,A.cgu,A.cgv,A.cgx,A.cgy,A.cgJ,A.cgK,A.cgG,A.cgB,A.cgC,A.cgD])
x(A.F4,B.dJ)
x(A.ag8,B.dE)
w(B.bY,[A.cgz,A.cgt,A.cgw,A.cgF,A.cgE,A.cgI,A.cgA])
x(A.cgH,B.cS)})()
B.bI(b.typeUniverse,JSON.parse('{"F4":{"J":[],"e":[],"f":[]},"ag8":{"a2":["F4"]}}'))
var y=(function rtii(){var x=B.D
return{T:x("aw<t<eK>>"),w:x("aw<t<a4<c,@>>>"),E:x("r<f7>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dL"),N:x("c"),z:x("@"),X:x("P?")}})();(function constants(){var x=a.makeConstList
D.zS=new A.H5(0,"recebidos")
D.aci=new A.H5(1,"confirmados")
D.acj=new A.H5(2,"concluidos")
D.bsN=x([D.zS,D.aci,D.acj],B.D("r<H5>"))
D.bvT=x([C.a29],y.p)
D.bMB=new B.LF(C.a2n,null)
D.bQ8=new B.eI(0,null,0,0,null,null,D.bMB,null)
D.ca9=new B.C("Pedidos",null,C.fY,null,null,null,null,null,null,null)
D.adD=new B.dn(C.bk,null,null,D.ca9,null)
D.bYD=new B.bK(null,44,D.adD,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_E","dp5",()=>C.bw.$1$1(new A.cIj(),y.D))})()};
(a=>{a["2CsbTv+PRDfpYQDz9Ya/haj8BpM="]=a.current})($__dart_deferred_initializers__);