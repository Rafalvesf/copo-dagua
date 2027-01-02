((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,A={
dBA(d){return new A.Ff(d,null)},
dhC(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dhB(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.h8||x===C.ih
case 1:x=d.y
return x===C.fo||x===C.d1
case 2:return d.y===C.ee}},
Hh:function Hh(d,e){this.a=d
this.b=e},
cKH:function cKH(){},
Ff:function Ff(d,e){this.d=d
this.a=e},
agF:function agF(){var _=this
_.d=_.w=$
_.c=_.a=null},
chY:function chY(d,e,f){this.a=d
this.b=e
this.c=f},
chR:function chR(d){this.a=d},
chS:function chS(d,e,f){this.a=d
this.b=e
this.c=f},
chT:function chT(){},
chU:function chU(){},
chV:function chV(d,e,f){this.a=d
this.b=e
this.c=f},
chW:function chW(){},
chX:function chX(){},
ci8:function ci8(d){this.a=d},
ci9:function ci9(d){this.a=d},
ci3:function ci3(d){this.a=d},
ci4:function ci4(d,e){this.a=d
this.b=e},
ci2:function ci2(d,e){this.a=d
this.b=e},
ci7:function ci7(){},
ci6:function ci6(d){this.a=d},
chZ:function chZ(d){this.a=d},
ci5:function ci5(d,e){this.a=d
this.b=e},
ci_:function ci_(){},
ci0:function ci0(){},
ci1:function ci1(){}},D,G,E
J=c[1]
B=c[0]
C=c[2]
F=c[185]
A=a.updateHolder(c[34],A)
D=c[352]
G=c[104]
E=c[98]
A.Hh.prototype={
J(){return"_BookingSegment."+this.b}}
A.Ff.prototype={
P(){return new A.agF()}}
A.agF.prototype={
V1(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.J)(f),++w){v=f[w]
u.push(new G.VY(v,new A.chY(this,e,v),!0,null))}return B.fG(u,0)},
aVc(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gR(),l=m.F($.ds3(),y.w),k=l.gv(l)
if(k==null)k=C.mz
m=m.F($.oh().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.rl
w=B.a([],y.p)
for(m=J.ag(k),l=J.c0(x);m.q();){v=m.gD(m)
u=J.a7(v)
t=u.h(v,"booking_id")
s=B.eI(l.bP(x,new A.chR(B.y(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new E.Tn(new B.cd(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.chS(this,d,s),C.k.aJ(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.cf("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b0W(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzV()===D.A5?h.aVc(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dhC(h.gzV())
switch(h.gzV().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gzV().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.cf(x,g,B.a([B.Tm(C.e7,C.ei,v,w)],u),16,g)],u)}switch(h.gzV().a){case 0:x=B.a8(e).i("a6<1>")
w=x.i("z.E")
t=B.V(new B.a6(e,new A.chT(),x),w)
s=B.V(new B.a6(e,new A.chU(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.J)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.aw(m)+" "+C.b5[B.an(m)-1]+" "+B.aB(m)],q)
k=o.CW
if(k!=null)l.push(B.o(k)+" pessoas")
u.push(new E.Tn(new B.cd(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.Z(l,", "),"Responder",new A.chV(h,d,o),C.k.aJ(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.cf("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.cf("Proposta enviada ("+v+")",g,B.a([h.V1(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a6<1>")
w=x.i("z.E")
j=B.V(new B.a6(e,new A.chW(),x),w)
i=B.V(new B.a6(e,new A.chX(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.cf("\xc0 espera do sinal ("+v+")",g,B.a([h.V1(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.cf("Confirmadas ("+v+")",g,B.a([h.V1(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.cf("Conclu\xeddos ("+e.length+")",g,B.a([h.V1(0,d,e)],x),16,g)],x)}},
gzV(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.acv
break
case"concluidos":x=D.acw
break
default:x=D.A5
break}w=this.w=x}return w},
b91(d){return A.dhB(d,this.gzV())},
t(d){var x,w,v,u,t=this,s=null,r=t.gR().F($.oh().$1(s),y.T),q=r.gv(r),p=new A.ci8(q==null?C.rl:q),o=B.aP(d,C.b1,y.l).w,n=B.jU(C.k_,!1,new A.ci3(d),"Voltar"),m=B.a([],y.E)
for(x=0;x<3;++x){w=D.btq[x]
v=A.dhC(w)
u=w===D.A5?p.$1(w):s
m.push(new B.fa(v,t.gzV()===w,u,new A.ci4(t,w),s))}v=y.p
m=B.a([new B.dj(C.bi,s,s,n,s),C.M,D.cb8,C.V,F.tw(m,16)],v)
C.e.n(m,B.i8(r,new A.ci5(t,d),new A.ci6(t),new A.ci7(),!1,!0,!1))
return B.cS(s,C.db,B.bH(C.as,B.a([B.db(m,s,new B.Y(20,o.r.b+12,20,140),s,!1,!1),C.a6q],v),C.x,C.az,s),!0,s)}}
var z=a.updateTypes(["C(fE)","u(Hh)"])
A.cKH.prototype={
$1(d){return this.aG7(d)},
aG7(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").ak(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").U("status","open").BL("requested_by_role","partner").cI(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.ag(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gD(p)
J.ba(r,B.e1(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.mz
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1551}
A.chY.prototype={
$0(){var x=this.c
return B.af(this.b).ah("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.chR.prototype={
$1(d){return d.a===this.a},
$S:28}
A.chS.prototype={
$0(){var x=this.c
return B.af(this.b).ah("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.chT.prototype={
$1(d){return!d.ax},
$S:28}
A.chU.prototype={
$1(d){return d.ax},
$S:28}
A.chV.prototype={
$0(){var x=this.c
return B.af(this.b).ah("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.chW.prototype={
$1(d){return d.y===C.fo},
$S:28}
A.chX.prototype={
$1(d){return d.y===C.d1},
$S:28}
A.ci8.prototype={
$1(d){return J.dY(this.a,new A.ci9(d)).gA(0)},
$S:z+1}
A.ci9.prototype={
$1(d){return A.dhB(d,this.a)},
$S:28}
A.ci3.prototype={
$0(){return B.hQ(this.a,!1)},
$S:0}
A.ci4.prototype={
$0(){var x=this.a
return x.p(new A.ci2(x,this.b))},
$S:0}
A.ci2.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.ci7.prototype={
$0(){return D.bww},
$S:74}
A.ci6.prototype={
$2(d,e){return B.a([new B.ji("N\xe3o foi poss\xedvel carregar.",new A.chZ(this.a),null)],y.p)},
$S:1552}
A.chZ.prototype={
$0(){return this.a.gR().ai($.oh().$1(null))},
$S:0}
A.ci5.prototype={
$1(d){var x,w=null,v=this.a,u=J.c0(d),t=u.bP(d,v.gb90()),s=B.V(t,t.$ti.i("z.E")),r=u.bP(d,new A.ci_()).gA(0),q=u.bP(d,new A.ci0()).gA(0),p=u.bP(d,new A.ci1()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.KY(new B.N(C.ir,B.eB(C.bp,B.a([new B.er(""+q+" por responder",C.k5,w),new B.er(""+p+" "+t,C.e6,w)],x),C.q,C.bH,8,8),w),w,"Pedidos recebidos",C.la,w,u,""+r)],x)
C.e.n(x,v.b0W(this.b,s))
return x},
$S:1553}
A.ci_.prototype={
$1(d){return d.at},
$S:28}
A.ci0.prototype={
$1(d){return d.y===C.h8&&!d.ax},
$S:28}
A.ci1.prototype={
$1(d){return d.ax&&d.y===C.ih},
$S:28};(function installTearOffs(){var x=a._instance_1u
x(A.agF.prototype,"gb90","b91",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Hh,B.fm)
w(B.bx,[A.cKH,A.chR,A.chT,A.chU,A.chW,A.chX,A.ci8,A.ci9,A.ci5,A.ci_,A.ci0,A.ci1])
x(A.Ff,B.dG)
x(A.agF,B.dz)
w(B.bR,[A.chY,A.chS,A.chV,A.ci3,A.ci4,A.ci2,A.ci7,A.chZ])
x(A.ci6,B.cz)})()
B.bC(b.typeUniverse,JSON.parse('{"Ff":{"I":[],"e":[],"f":[]},"agF":{"Z":["Ff"]}}'))
var y=(function rtii(){var x=B.A
return{T:x("av<t<fE>>"),w:x("av<t<a4<c,@>>>"),E:x("r<fa>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dI"),N:x("c"),z:x("@"),X:x("O?")}})();(function constants(){var x=a.makeConstList
D.A5=new A.Hh(0,"recebidos")
D.acv=new A.Hh(1,"confirmados")
D.acw=new A.Hh(2,"concluidos")
D.btq=x([D.A5,D.acv,D.acw],B.A("r<Hh>"))
D.bww=x([C.a2j],y.p)
D.cb8=new B.D("Pedidos",null,C.h4,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e2S","ds3",()=>C.bo.$1$1(new A.cKH(),y.D))})()};
(a=>{a["I/2tBtKj6F0Vz+O9V3+fr5OZLlk="]=a.current})($__dart_deferred_initializers__);