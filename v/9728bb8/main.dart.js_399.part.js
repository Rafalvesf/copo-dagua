((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dJs(d){return new A.Gb(d,null)},
dp5(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dp4(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.hT||x===C.jP
case 1:x=d.y
return x===C.hf||x===C.dG
case 2:return d.y===C.eQ}},
Id:function Id(d,e){this.a=d
this.b=e},
cRk:function cRk(){},
Gb:function Gb(d,e){this.d=d
this.a=e},
aiv:function aiv(){var _=this
_.d=_.w=$
_.c=_.a=null},
cn9:function cn9(d,e,f){this.a=d
this.b=e
this.c=f},
cn2:function cn2(d){this.a=d},
cn3:function cn3(d,e,f){this.a=d
this.b=e
this.c=f},
cn4:function cn4(){},
cn5:function cn5(){},
cn6:function cn6(d,e,f){this.a=d
this.b=e
this.c=f},
cn7:function cn7(){},
cn8:function cn8(){},
cnk:function cnk(d){this.a=d},
cnl:function cnl(d){this.a=d},
cnf:function cnf(d){this.a=d},
cng:function cng(d,e){this.a=d
this.b=e},
cne:function cne(d,e){this.a=d
this.b=e},
cnj:function cnj(){},
cni:function cni(d){this.a=d},
cna:function cna(d){this.a=d},
cnh:function cnh(d,e){this.a=d
this.b=e},
cnb:function cnb(){},
cnc:function cnc(){},
cnd:function cnd(){}},D,G,F
J=c[1]
B=c[0]
C=c[2]
E=c[185]
A=a.updateHolder(c[34],A)
D=c[365]
G=c[106]
F=c[99]
A.Id.prototype={
J(){return"_BookingSegment."+this.b}}
A.Gb.prototype={
O(){return new A.aiv()}}
A.aiv.prototype={
UR(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.K)(f),++w){v=f[w]
u.push(new G.X5(v,new A.cn9(this,e,v),!0,null))}return B.hg(u,0)},
aXS(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gP(),l=m.F($.dzI(),y.w),k=l.gu(l)
if(k==null)k=C.mM
m=m.F($.nS().$1(n),y.T)
x=m.gu(m)
if(x==null)x=C.p2
w=B.a([],y.p)
for(m=J.ah(k),l=J.c3(x);m.q();){v=m.gD(m)
u=J.a7(v)
t=u.h(v,"booking_id")
s=B.et(l.bQ(x,new A.cn2(B.y(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new F.Un(new B.cn(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cn3(this,d,s),C.l.aO(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.cx("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b3K(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gAk()===D.AI?h.aXS(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dp5(h.gAk())
switch(h.gAk().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gAk().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.cx(x,g,B.a([B.Um(C.eI,C.en,v,w)],u),16,g)],u)}switch(h.gAk().a){case 0:x=B.a8(e).i("a5<1>")
w=x.i("z.E")
t=B.W(new B.a5(e,new A.cn4(),x),w)
s=B.W(new B.a5(e,new A.cn5(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.K)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.aw(m)+" "+C.aU[B.aj(m)-1]+" "+B.aA(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new F.Un(new B.cn(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a_(l,", "),"Responder",new A.cn6(h,d,o),C.l.aO(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.cx("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.cx("Proposta enviada ("+v+")",g,B.a([h.UR(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a5<1>")
w=x.i("z.E")
j=B.W(new B.a5(e,new A.cn7(),x),w)
i=B.W(new B.a5(e,new A.cn8(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.cx("\xc0 espera do sinal ("+v+")",g,B.a([h.UR(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.cx("Confirmadas ("+v+")",g,B.a([h.UR(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.cx("Conclu\xeddos ("+e.length+")",g,B.a([h.UR(0,d,e)],x),16,g)],x)}},
gAk(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.adu
break
case"concluidos":x=D.adv
break
default:x=D.AI
break}w=this.w=x}return w},
bca(d){return A.dp4(d,this.gAk())},
t(d){var x,w,v,u,t=this,s=null,r=t.gP().F($.nS().$1(s),y.T),q=r.gu(r),p=new A.cnk(q==null?C.p2:q),o=B.aN(d,C.aT,y.l).w,n=B.iU(C.l6,!1,new A.cnf(d),"Voltar"),m=B.a([],y.E)
for(x=0;x<3;++x){w=D.buu[x]
v=A.dp5(w)
u=w===D.AI?p.$1(w):s
m.push(new E.ik(v,t.gAk()===w,u,new A.cng(t,w),s))}v=y.p
m=B.a([new B.d9(C.ba,s,s,n,s),C.N,D.ccR,C.V,E.FK(m,16)],v)
C.e.n(m,B.iv(r,new A.cnh(t,d),new A.cni(t),new A.cnj(),!1,!0,!1))
return B.cv(s,C.cD,B.bu(C.al,B.a([B.dc(m,s,new B.Z(20,o.r.b+12,20,140),s,!1,!1),C.a7p],v),C.x,C.av,s),!0,s)}}
var z=a.updateTypes(["A(fz)","u(Id)"])
A.cRk.prototype={
$1(d){return this.aIr(d)},
aIr(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.R().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").an(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").U("status","open").Cg("requested_by_role","partner").cP(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.ah(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gD(p)
J.be(r,B.e5(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.mM
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1581}
A.cn9.prototype={
$0(){var x=this.c
return B.ad(this.b).ah("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cn2.prototype={
$1(d){return d.a===this.a},
$S:33}
A.cn3.prototype={
$0(){var x=this.c
return B.ad(this.b).ah("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cn4.prototype={
$1(d){return!d.ax},
$S:33}
A.cn5.prototype={
$1(d){return d.ax},
$S:33}
A.cn6.prototype={
$0(){var x=this.c
return B.ad(this.b).ah("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cn7.prototype={
$1(d){return d.y===C.hf},
$S:33}
A.cn8.prototype={
$1(d){return d.y===C.dG},
$S:33}
A.cnk.prototype={
$1(d){return J.dw(this.a,new A.cnl(d)).gA(0)},
$S:z+1}
A.cnl.prototype={
$1(d){return A.dp4(d,this.a)},
$S:33}
A.cnf.prototype={
$0(){return B.hW(this.a,!1)},
$S:0}
A.cng.prototype={
$0(){var x=this.a
return x.p(new A.cne(x,this.b))},
$S:0}
A.cne.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cnj.prototype={
$0(){return D.bxC},
$S:61}
A.cni.prototype={
$2(d,e){return B.a([new B.jR("N\xe3o foi poss\xedvel carregar.",new A.cna(this.a),null)],y.p)},
$S:304}
A.cna.prototype={
$0(){return this.a.gP().aj($.nS().$1(null))},
$S:0}
A.cnh.prototype={
$1(d){var x,w=null,v=this.a,u=J.c3(d),t=u.bQ(d,v.gbc9()),s=B.W(t,t.$ti.i("z.E")),r=u.bQ(d,new A.cnb()).gA(0),q=u.bQ(d,new A.cnc()).gA(0),p=u.bQ(d,new A.cnd()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.LY(new B.M(C.hX,B.eE(C.bq,B.a([new B.eL(""+q+" por responder",C.kb,w),new B.eL(""+p+" "+t,C.eg,w)],x),C.n,C.bB,8,8),w),w,"Pedidos recebidos",C.lo,w,u,""+r)],x)
C.e.n(x,v.b3K(this.b,s))
return x},
$S:1582}
A.cnb.prototype={
$1(d){return d.at},
$S:33}
A.cnc.prototype={
$1(d){return d.y===C.hT&&!d.ax},
$S:33}
A.cnd.prototype={
$1(d){return d.ax&&d.y===C.jP},
$S:33};(function installTearOffs(){var x=a._instance_1u
x(A.aiv.prototype,"gbc9","bca",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Id,B.fi)
w(B.bA,[A.cRk,A.cn2,A.cn4,A.cn5,A.cn7,A.cn8,A.cnk,A.cnl,A.cnh,A.cnb,A.cnc,A.cnd])
x(A.Gb,B.dD)
x(A.aiv,B.dx)
w(B.bQ,[A.cn9,A.cn3,A.cn6,A.cnf,A.cng,A.cne,A.cnj,A.cna])
x(A.cni,B.cs)})()
B.bz(b.typeUniverse,JSON.parse('{"Gb":{"I":[],"e":[],"h":[]},"aiv":{"Y":["Gb"]}}'))
var y=(function rtii(){var x=B.B
return{T:x("av<t<fz>>"),w:x("av<t<a3<c,@>>>"),E:x("r<ik>"),t:x("r<a3<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a3<c,@>>"),f:x("a3<@,@>"),l:x("dI"),N:x("c"),z:x("@"),X:x("O?")}})();(function constants(){var x=a.makeConstList
D.AI=new A.Id(0,"recebidos")
D.adu=new A.Id(1,"confirmados")
D.adv=new A.Id(2,"concluidos")
D.buu=x([D.AI,D.adu,D.adv],B.B("r<Id>"))
D.bxC=x([C.a3x],y.p)
D.ccR=new B.D("Pedidos",null,C.hP,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"ebk","dzI",()=>C.bp.$1$1(new A.cRk(),y.D))})()};
(a=>{a["+bz+It5CWosHWGjkb9kDeVqlD7k="]=a.current})($__dart_deferred_initializers__);