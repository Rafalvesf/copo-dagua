((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dDF(d){return new A.Fw(d,null)},
djI(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
djH(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.hR||x===C.jK
case 1:x=d.y
return x===C.hc||x===C.dF
case 2:return d.y===C.eN}},
HA:function HA(d,e){this.a=d
this.b=e},
cMs:function cMs(){},
Fw:function Fw(d,e){this.d=d
this.a=e},
ah7:function ah7(){var _=this
_.d=_.w=$
_.c=_.a=null},
cj2:function cj2(d,e,f){this.a=d
this.b=e
this.c=f},
ciW:function ciW(d){this.a=d},
ciX:function ciX(d,e,f){this.a=d
this.b=e
this.c=f},
ciY:function ciY(){},
ciZ:function ciZ(){},
cj_:function cj_(d,e,f){this.a=d
this.b=e
this.c=f},
cj0:function cj0(){},
cj1:function cj1(){},
cjd:function cjd(d){this.a=d},
cje:function cje(d){this.a=d},
cj8:function cj8(d){this.a=d},
cj9:function cj9(d,e){this.a=d
this.b=e},
cj7:function cj7(d,e){this.a=d
this.b=e},
cjc:function cjc(){},
cjb:function cjb(d){this.a=d},
cj3:function cj3(d){this.a=d},
cja:function cja(d,e){this.a=d
this.b=e},
cj4:function cj4(){},
cj5:function cj5(){},
cj6:function cj6(){}},D,G,F
J=c[1]
B=c[0]
C=c[2]
E=c[180]
A=a.updateHolder(c[34],A)
D=c[357]
G=c[104]
F=c[98]
A.HA.prototype={
J(){return"_BookingSegment."+this.b}}
A.Fw.prototype={
P(){return new A.ah7()}}
A.ah7.prototype={
Uc(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.J)(f),++w){v=f[w]
u.push(new G.Wf(v,new A.cj2(this,e,v),!0,null))}return B.h9(u,0)},
aVq(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gO(),l=m.F($.du6(),y.w),k=l.gu(l)
if(k==null)k=C.mF
m=m.F($.nE().$1(n),y.T)
x=m.gu(m)
if(x==null)x=C.oS
w=B.a([],y.p)
for(m=J.ag(k),l=J.c_(x);m.q();){v=m.gD(m)
u=J.a7(v)
t=u.h(v,"booking_id")
s=B.ew(l.bR(x,new A.ciW(B.y(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new F.TE(new B.cj(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.ciX(this,d,s),C.k.aN(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.cu("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b19(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzY()===D.Ag?h.aVq(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.djI(h.gzY())
switch(h.gzY().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gzY().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.cu(x,g,B.a([B.TD(C.eF,C.em,v,w)],u),16,g)],u)}switch(h.gzY().a){case 0:x=B.a8(e).i("a6<1>")
w=x.i("z.E")
t=B.W(new B.a6(e,new A.ciY(),x),w)
s=B.W(new B.a6(e,new A.ciZ(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.J)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.av(m)+" "+C.aT[B.aj(m)-1]+" "+B.az(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new F.TE(new B.cj(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.Z(l,", "),"Responder",new A.cj_(h,d,o),C.k.aN(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.cu("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.cu("Proposta enviada ("+v+")",g,B.a([h.Uc(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a6<1>")
w=x.i("z.E")
j=B.W(new B.a6(e,new A.cj0(),x),w)
i=B.W(new B.a6(e,new A.cj1(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.cu("\xc0 espera do sinal ("+v+")",g,B.a([h.Uc(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.cu("Confirmadas ("+v+")",g,B.a([h.Uc(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.cu("Conclu\xeddos ("+e.length+")",g,B.a([h.Uc(0,d,e)],x),16,g)],x)}},
gzY(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.acV
break
case"concluidos":x=D.acW
break
default:x=D.Ag
break}w=this.w=x}return w},
b9e(d){return A.djH(d,this.gzY())},
t(d){var x,w,v,u,t=this,s=null,r=t.gO().F($.nE().$1(s),y.T),q=r.gu(r),p=new A.cjd(q==null?C.oS:q),o=B.aO(d,C.aV,y.l).w,n=B.iM(C.l0,!1,new A.cj8(d),"Voltar"),m=B.a([],y.E)
for(x=0;x<3;++x){w=D.btL[x]
v=A.djI(w)
u=w===D.Ag?p.$1(w):s
m.push(new E.ic(v,t.gzY()===w,u,new A.cj9(t,w),s))}v=y.p
m=B.a([new B.d8(C.b9,s,s,n,s),C.M,D.cbP,C.U,E.F3(m,16)],v)
C.e.m(m,B.im(r,new A.cja(t,d),new A.cjb(t),new A.cjc(),!1,!0,!1))
return B.cr(s,C.cD,B.bu(C.an,B.a([B.db(m,s,new B.Z(20,o.r.b+12,20,140),s,!1,!1),C.a6U],v),C.x,C.ay,s),!0,s)}}
var z=a.updateTypes(["B(fv)","u(HA)"])
A.cMs.prototype={
$1(d){return this.aGl(d)},
aGl(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").ak(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").U("status","open").BP("requested_by_role","partner").cJ(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.ag(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gD(p)
J.bd(r,B.e1(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.mF
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1564}
A.cj2.prototype={
$0(){var x=this.c
return B.ad(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ciW.prototype={
$1(d){return d.a===this.a},
$S:30}
A.ciX.prototype={
$0(){var x=this.c
return B.ad(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ciY.prototype={
$1(d){return!d.ax},
$S:30}
A.ciZ.prototype={
$1(d){return d.ax},
$S:30}
A.cj_.prototype={
$0(){var x=this.c
return B.ad(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cj0.prototype={
$1(d){return d.y===C.hc},
$S:30}
A.cj1.prototype={
$1(d){return d.y===C.dF},
$S:30}
A.cjd.prototype={
$1(d){return J.ds(this.a,new A.cje(d)).gA(0)},
$S:z+1}
A.cje.prototype={
$1(d){return A.djH(d,this.a)},
$S:30}
A.cj8.prototype={
$0(){return B.hR(this.a,!1)},
$S:0}
A.cj9.prototype={
$0(){var x=this.a
return x.p(new A.cj7(x,this.b))},
$S:0}
A.cj7.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cjc.prototype={
$0(){return D.bwT},
$S:65}
A.cjb.prototype={
$2(d,e){return B.a([new B.jH("N\xe3o foi poss\xedvel carregar.",new A.cj3(this.a),null)],y.p)},
$S:295}
A.cj3.prototype={
$0(){return this.a.gO().ai($.nE().$1(null))},
$S:0}
A.cja.prototype={
$1(d){var x,w=null,v=this.a,u=J.c_(d),t=u.bR(d,v.gb9d()),s=B.W(t,t.$ti.i("z.E")),r=u.bR(d,new A.cj4()).gA(0),q=u.bR(d,new A.cj5()).gA(0),p=u.bR(d,new A.cj6()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.Lf(new B.M(C.hW,B.ez(C.bq,B.a([new B.eF(""+q+" por responder",C.k8,w),new B.eF(""+p+" "+t,C.ed,w)],x),C.o,C.bA,8,8),w),w,"Pedidos recebidos",C.lh,w,u,""+r)],x)
C.e.m(x,v.b19(this.b,s))
return x},
$S:1565}
A.cj4.prototype={
$1(d){return d.at},
$S:30}
A.cj5.prototype={
$1(d){return d.y===C.hR&&!d.ax},
$S:30}
A.cj6.prototype={
$1(d){return d.ax&&d.y===C.jK},
$S:30};(function installTearOffs(){var x=a._instance_1u
x(A.ah7.prototype,"gb9d","b9e",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.HA,B.fo)
w(B.bw,[A.cMs,A.ciW,A.ciY,A.ciZ,A.cj0,A.cj1,A.cjd,A.cje,A.cja,A.cj4,A.cj5,A.cj6])
x(A.Fw,B.dE)
x(A.ah7,B.dy)
w(B.bP,[A.cj2,A.ciX,A.cj_,A.cj8,A.cj9,A.cj7,A.cjc,A.cj3])
x(A.cjb,B.cq)})()
B.bz(b.typeUniverse,JSON.parse('{"Fw":{"I":[],"e":[],"h":[]},"ah7":{"Y":["Fw"]}}'))
var y=(function rtii(){var x=B.A
return{T:x("au<t<fv>>"),w:x("au<t<a4<c,@>>>"),E:x("r<ic>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dN"),N:x("c"),z:x("@"),X:x("O?")}})();(function constants(){var x=a.makeConstList
D.Ag=new A.HA(0,"recebidos")
D.acV=new A.HA(1,"confirmados")
D.acW=new A.HA(2,"concluidos")
D.btL=x([D.Ag,D.acV,D.acW],B.A("r<HA>"))
D.bwT=x([C.a2Q],y.p)
D.cbP=new B.D("Pedidos",null,C.hN,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e55","du6",()=>C.bp.$1$1(new A.cMs(),y.D))})()};
(a=>{a["S4Lbcqkf8LAP+FGW9ydJRg4gOM8="]=a.current})($__dart_deferred_initializers__);