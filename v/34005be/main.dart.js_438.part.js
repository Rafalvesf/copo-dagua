((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,H,B={cOy:function cOy(){},cOx:function cOx(){},
dxx(){return new B.Fi(null)},
Fi:function Fi(d){this.a=d},
aLb:function aLb(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
ciw:function ciw(d){this.a=d},
civ:function civ(){},
cit:function cit(){},
cis:function cis(d){this.a=d},
cii:function cii(d){this.a=d},
cir:function cir(d,e,f){this.a=d
this.b=e
this.c=f},
cij:function cij(){},
cik:function cik(d){this.a=d},
cil:function cil(){},
cim:function cim(){},
cin:function cin(){},
ciu:function ciu(){},
cio:function cio(d){this.a=d},
cih:function cih(d){this.a=d},
cip:function cip(d){this.a=d},
cig:function cig(d){this.a=d},
ciq:function ciq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dOD(d){var x,w,v
if(d==null)return 2
x=d.cP()
w=new A.aa(Date.now(),0,!1)
v=C.j.aK(A.bp(A.aA(w),A.ap(w),A.av(w)).c1(A.bp(A.aA(x),A.ap(x),A.av(x))).a,864e8)
if(v<=0)return 0
if(v<7)return 1
return 2}},D,E,F,I
J=c[1]
A=c[0]
C=c[2]
G=c[162]
H=c[220]
B=a.updateHolder(c[36],B)
D=c[356]
E=c[79]
F=c[219]
I=c[118]
B.Fi.prototype={
R(){return new B.aLb(new A.aK(C.as,$.ab()))}}
B.aLb.prototype={
ag(){this.aq()
this.w.am(0,new B.ciw(this))},
m(){var x=this.w
x.a0$=$.ab()
x.X$=0
this.a8()},
t(d){var x=this,w=null,v=x.gP().F($.d45(),y.m),u=x.w,t=C.f.B(u.a.a),s=y.u
return A.cO(w,C.jD,A.bH(C.at,A.a([A.bG(!1,new A.nZ(A.a([A.aB(w,A.aP(d,C.b3,y.x).w.r.b,w),D.bLG,new A.O(C.dZ,new G.Bl(u,"Pesquisar conversas",!0,w),w),F.a9B],s),A.hV(v,new B.cir(x,t.toLowerCase(),d),new B.cis(x),new B.cit(),!1,!0,!1),w),w,C.Y,!1),D.bPA],s),C.x,C.ay,w),!0,w)}}
var z=a.updateTypes([])
B.cOy.prototype={
$1(d){return this.aGB(d)},
aGB(d){var x=0,w=A.n(y.p),v,u,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A.CE(d)
t=$.Q().b
t===$&&A.b()
s=J
x=3
return A.d(t.S("conversations").aj(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").W("partner_id",u).cC(0,"last_message_at",!1),$async$$1)
case 3:v=s.ds(f,new B.cOx(),y.g).bw(0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1461}
B.cOx.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="wedding_id",h="last_message_at"
y.y.a(d)
x=J.a6(d)
w=y.A.a(x.h(d,"events"))
v=w==null
u=A.x(v?j:J.i(w,"partner_name_1"))
t=A.x(v?j:J.i(w,"partner_name_2"))
if(u==null||u.length===0)s="Cliente"
else s=t==null||t.length===0?u:u+" & "+t
r=A.Y(x.h(d,"id"))
q=A.Y(x.h(d,i))
p=A.Y(x.h(d,"partner_id"))
o=A.Y(x.h(d,i))
n=A.d0w(w,j)
m=A.x(x.h(d,"last_message"))
x=x.h(d,h)==null?j:A.db(A.Y(x.h(d,h)))
l=A.x(v?j:J.i(w,"owner_id"))
k=A.xm(A.x(v?j:J.i(w,"event_type")))
v=v?j:J.i(w,"wedding_date")
return new A.eB(r,s,o,n,q,p,m,x,0,l,I.cKG(k,A.cM(A.p(v==null?"":v))),C.is)},
$S:1462}
B.ciw.prototype={
$0(){return this.a.p(new B.civ())},
$S:0}
B.civ.prototype={
$0(){},
$S:0}
B.cit.prototype={
$0(){return C.ft},
$S:55}
B.cis.prototype={
$2(d,e){return new A.ji("N\xe3o foi poss\xedvel carregar.",new B.cii(this.a),null)},
$S:50}
B.cii.prototype={
$0(){return this.a.gP().ak($.d45())},
$S:0}
B.cir.prototype={
$1(a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=E.di3(a5,new B.cij()),a4=a1.b
if(a4.length===0)x=a3
else{w=A.a8(a3).i("a7<1>")
x=A.W(new A.a7(a3,new B.cik(a4),w),w.i("z.E"))}if(a3.length===0)return D.aEz
if(x.length===0)return A.bW(A.h('Sem conversas para "'+C.f.B(a1.a.w.a.a)+'".',a2,a2,a2,a2,a2,a2,a2),a2,a2)
v=new A.a7(a3,new B.cil(),A.a8(a3).i("a7<1>")).gA(0)
a4=a1.a
if(a4.x){w=A.a8(x).i("a7<1>")
u=A.W(new A.a7(x,new B.cim(),w),w.i("z.E"))}else u=x
t=A.F(y.e,y.p)
for(w=u.length,s=0;s<u.length;u.length===w||(0,A.H)(u),++s){r=u[s]
J.bf(t.bL(0,B.dOD(r.w),new B.cin()),r)}q=new B.ciu()
w=y.u
a4=A.a([new A.O(C.v3,A.I(A.a([q.$3("Todas",!a4.x,new B.cio(a4)),C.ac,q.$4$count("N\xe3o lidas",a4.x,new B.cip(a4),v)],w),C.u,C.h,C.k,0,a2),a2)],w)
for(p=[0,1,2],o=p.length,n=a1.c,s=0;s<o;++s){m=p[s]
if(t.h(0,m)!=null){l=A.y(a2,A.h(D.bBs[m],a2,a2,a2,a2,C.aF,a2,a2),C.r,a2,a2,D.age,a2,a2,D.at5,C.iY,a2,a2,a2)
k=A.a([],w)
j=0
for(;;){i=t.h(0,m)
i.toString
if(!(j<J.aS(i)))break
i=t.h(0,m)
i.toString
i=J.i(i,j)
h=t.h(0,m)
h.toString
h=J.i(h,j)
g=t.h(0,m)
g.toString
g=J.i(g,j)
f=t.h(0,m)
f.toString
f=E.cMT(J.i(f,j).w)
e=t.h(0,m)
e.toString
e=J.i(e,j).r
if(e==null)e="Sem mensagens ainda."
d=t.h(0,m)
d.toString
d=J.i(d,j)
a0=t.h(0,m)
a0.toString
k.push(new E.a54(new A.cc(i.b,52,h.d,!1,!0,a2),g.b,f,e,a2,d.x,F.Ft,new B.ciq(n,t,m,j),j===J.aS(a0)-1,!1,!1,a2));++j}C.e.n(a4,A.a([l,new A.O(C.bx,A.w(k,C.u,C.h,C.k),a2)],w))}}return A.d8(a4,a2,H.qd,a2,!1,!1)},
$S:1463}
B.cij.prototype={
$1(d){return d.y},
$S:274}
B.cik.prototype={
$1(d){return C.f.u(d.b.toLowerCase(),this.a)},
$S:137}
B.cil.prototype={
$1(d){return d.x>0},
$S:137}
B.cim.prototype={
$1(d){return d.x>0},
$S:137}
B.cin.prototype={
$0(){return A.a([],y.B)},
$S:511}
B.ciu.prototype={
$4$count(d,e,f,g){var x,w,v=null,u=e?$.ay:C.t,t=A.a5(19),s=y.u,r=A.a([A.h(d,v,v,v,v,A.aM(v,v,e?C.t:C.y,v,v,v,v,v,v,v,v,14,v,v,C.F,v,v,!0,v,v,v,v,v,v,v,v),v,v)],s)
if(g!=null&&g>0){x=e?C.t:C.y
w=A.a5(10)
C.e.n(r,A.a([C.b5,A.y(C.H,A.h(A.p(g),v,v,v,v,A.aM(v,v,e?$.ay:C.t,v,v,v,v,v,v,v,v,11,v,v,C.F,v,v,!0,v,v,v,v,v,v,v,v),v,v),C.r,v,C.lz,new A.S(x,v,v,w,v,v,C.z),v,20,v,C.kH,v,v,v)],s))}return A.aH(A.y(v,A.I(r,C.u,C.h,C.I,0,v),C.r,v,v,new A.S(u,v,v,t,v,v,C.z),v,38,v,C.cw,v,v,v),f,v)},
$3(d,e,f){return this.$4$count(d,e,f,null)},
$S:1464}
B.cio.prototype={
$0(){var x=this.a
return x.p(new B.cih(x))},
$S:0}
B.cih.prototype={
$0(){return this.a.x=!1},
$S:0}
B.cip.prototype={
$0(){var x=this.a
return x.p(new B.cig(x))},
$S:0}
B.cig.prototype={
$0(){return this.a.x=!0},
$S:0}
B.ciq.prototype={
$0(){var x,w=this,v=w.b,u=w.c,t=v.h(0,u)
t.toString
x=w.d
t=J.i(t,x)
u=v.h(0,u)
u.toString
x=J.i(u,x)
return A.ae(w.a).ad("/partner-messages/"+t.a,x,y.q)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bu,[B.cOy,B.cOx,B.cir,B.cij,B.cik,B.cil,B.cim,B.ciu])
w(B.Fi,A.dE)
w(B.aLb,A.dx)
x(A.bS,[B.ciw,B.civ,B.cit,B.cii,B.cin,B.cio,B.cih,B.cip,B.cig,B.ciq])
w(B.cis,A.cC)})()
A.bF(b.typeUniverse,JSON.parse('{"Fi":{"J":[],"e":[],"f":[]},"aLb":{"a2":["Fi"]}}'))
var y=(function rtii(){var x=A.B
return{m:x("ax<t<eB>>"),g:x("eB"),B:x("r<eB>"),u:x("r<e>"),p:x("t<eB>"),y:x("a4<c,@>"),x:x("dI"),e:x("v"),A:x("a4<c,@>?"),q:x("N?")}})();(function constants(){var x=a.makeConstList
D.afG=new A.dD(C.Ko,C.a9,C.a9,C.a9)
D.age=new A.S(null,null,D.afG,null,null,null,C.z)
D.at5=new A.a_(20,16,20,4)
D.aEz=new E.a3T(C.Gg,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bBs=x(["HOJE","ESTA SEMANA","ANTES"],A.B("r<c>"))
D.bLG=new A.lP("Mensagens",null,!1,null,20,!1,null)
D.bLY=new A.LB(C.a2b,null)
D.bPA=new A.eH(0,null,0,0,null,null,D.bLY,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e1A","d45",()=>A.et(new B.cOy(),null,!1,null,null,y.p))})()};
(a=>{a["cFo8lBYfEAYgAvavddXrx26zECY="]=a.current})($__dart_deferred_initializers__);