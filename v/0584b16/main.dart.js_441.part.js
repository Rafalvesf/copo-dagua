((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,H,B={cOb:function cOb(){},cOa:function cOa(){},
dxa(){return new B.Fi(null)},
Fi:function Fi(d){this.a=d},
aLn:function aLn(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cih:function cih(d){this.a=d},
cig:function cig(){},
cie:function cie(){},
cid:function cid(d){this.a=d},
ci3:function ci3(d){this.a=d},
cic:function cic(d,e,f){this.a=d
this.b=e
this.c=f},
ci4:function ci4(){},
ci5:function ci5(d){this.a=d},
ci6:function ci6(){},
ci7:function ci7(){},
ci8:function ci8(){},
cif:function cif(){},
ci9:function ci9(d){this.a=d},
ci2:function ci2(d){this.a=d},
cia:function cia(d){this.a=d},
ci1:function ci1(d){this.a=d},
cib:function cib(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dOd(d){var x,w,v
if(d==null)return 2
x=d.d6()
w=new A.aa(Date.now(),0,!1)
v=C.j.aM(A.bp(A.az(w),A.ap(w),A.av(w),0,0).cd(A.bp(A.az(x),A.ap(x),A.av(x),0,0)).a,864e8)
if(v<=0)return 0
if(v<7)return 1
return 2}},D,E,F,I
J=c[1]
A=c[0]
C=c[2]
G=c[152]
H=c[226]
B=a.updateHolder(c[36],B)
D=c[361]
E=c[80]
F=c[225]
I=c[120]
B.Fi.prototype={
P(){return new B.aLn(new A.aJ(C.aq,$.ab()))}}
B.aLn.prototype={
af(){this.ar()
this.w.am(0,new B.cih(this))},
m(){var x=this.w
x.a0$=$.ab()
x.X$=0
this.a7()},
t(d){var x=this,w=null,v=x.gS().F($.d3J(),y.m),u=x.w,t=C.f.B(u.a.a),s=y.u
return A.cN(w,C.jD,new A.bq(C.au,w,C.az,C.x,A.a([A.bF(!1,new A.nc(A.a([A.aF(w,A.aS(d,C.b3,y.x).w.r.b,w),D.bMm,new A.Q(C.e_,new G.Gf(u,"Pesquisar conversas",!0,w),w),F.a9A],s),A.hD(v,new B.cic(x,t.toLowerCase(),d),new B.cid(x),new B.cie(),!1,!0,!1),w),w,C.Z,!1),D.bQg],s),w),!0,w)}}
var z=a.updateTypes([])
B.cOb.prototype={
$1(d){return this.aGC(d)},
aGC(d){var x=0,w=A.n(y.p),v,u,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A.CE(d)
t=$.O().b
t===$&&A.b()
s=J
x=3
return A.d(t.R("conversations").aj(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").V("partner_id",u).cG(0,"last_message_at",!1),$async$$1)
case 3:v=s.dl(f,new B.cOa(),y.g).bt(0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1472}
B.cOa.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="wedding_id",h="last_message_at"
y.y.a(d)
x=J.a6(d)
w=y.A.a(x.h(d,"events"))
v=w==null
u=A.w(v?j:J.i(w,"partner_name_1"))
t=A.w(v?j:J.i(w,"partner_name_2"))
if(u==null||u.length===0)s="Cliente"
else s=t==null||t.length===0?u:u+" & "+t
r=A.X(x.h(d,"id"))
q=A.X(x.h(d,i))
p=A.X(x.h(d,"partner_id"))
o=A.X(x.h(d,i))
n=A.d08(w,j)
m=A.w(x.h(d,"last_message"))
x=x.h(d,h)==null?j:A.da(A.X(x.h(d,h)))
l=A.w(v?j:J.i(w,"owner_id"))
k=A.xo(A.w(v?j:J.i(w,"event_type")))
v=v?j:J.i(w,"wedding_date")
return new A.eB(r,s,o,n,q,p,m,x,0,l,I.cKl(k,A.cR(A.p(v==null?"":v))),C.io)},
$S:1473}
B.cih.prototype={
$0(){return this.a.p(new B.cig())},
$S:0}
B.cig.prototype={
$0(){},
$S:0}
B.cie.prototype={
$0(){return C.fo},
$S:55}
B.cid.prototype={
$2(d,e){return new A.jl("N\xe3o foi poss\xedvel carregar.",new B.ci3(this.a),null)},
$S:49}
B.ci3.prototype={
$0(){return this.a.gS().ak($.d3J())},
$S:0}
B.cic.prototype={
$1(a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=E.dhK(a5,new B.ci4()),a4=a1.b
if(a4.length===0)x=a3
else{w=A.a8(a3).i("a7<1>")
x=A.V(new A.a7(a3,new B.ci5(a4),w),w.i("A.E"))}if(a3.length===0)return D.aF2
if(x.length===0)return A.bX(A.h('Sem conversas para "'+C.f.B(a1.a.w.a.a)+'".',a2,a2,a2,a2,a2,a2,a2),a2,a2)
v=new A.a7(a3,new B.ci6(),A.a8(a3).i("a7<1>")).gA(0)
a4=a1.a
if(a4.x){w=A.a8(x).i("a7<1>")
u=A.V(new A.a7(x,new B.ci7(),w),w.i("A.E"))}else u=x
t=A.F(y.e,y.p)
for(w=u.length,s=0;s<u.length;u.length===w||(0,A.H)(u),++s){r=u[s]
J.bg(t.bL(0,B.dOd(r.w),new B.ci8()),r)}q=new B.cif()
w=y.u
a4=A.a([new A.Q(C.v2,A.J(A.a([q.$3("Todas",!a4.x,new B.ci9(a4)),C.ab,q.$4$count("N\xe3o lidas",a4.x,new B.cia(a4),v)],w),C.u,C.h,C.k,0,a2),a2)],w)
for(p=[0,1,2],o=p.length,n=a1.c,s=0;s<o;++s){m=p[s]
if(t.h(0,m)!=null){l=A.y(a2,A.h(D.bC6[m],a2,a2,a2,a2,C.aH,a2,a2),C.r,a2,a2,D.ag7,a2,a2,D.atu,C.i8,a2,a2,a2)
k=A.a([],w)
j=0
for(;;){i=t.h(0,m)
i.toString
if(!(j<J.aT(i)))break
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
f=E.cMy(J.i(f,j).w)
e=t.h(0,m)
e.toString
e=J.i(e,j).r
if(e==null)e="Sem mensagens ainda."
d=t.h(0,m)
d.toString
d=J.i(d,j)
a0=t.h(0,m)
a0.toString
k.push(new E.a5h(new A.cl(i.b,52,h.d,!1,!0,a2),g.b,f,e,a2,d.x,F.Fv,new B.cib(n,t,m,j),j===J.aT(a0)-1,!1,!1,a2));++j}C.e.n(a4,A.a([l,new A.Q(C.bx,A.x(k,C.u,C.h,C.k),a2)],w))}}return A.cZ(a4,a2,H.q5,a2,a2,!1,!1)},
$S:1474}
B.ci4.prototype={
$1(d){return d.y},
$S:260}
B.ci5.prototype={
$1(d){return C.f.u(d.b.toLowerCase(),this.a)},
$S:129}
B.ci6.prototype={
$1(d){return d.x>0},
$S:129}
B.ci7.prototype={
$1(d){return d.x>0},
$S:129}
B.ci8.prototype={
$0(){return A.a([],y.B)},
$S:506}
B.cif.prototype={
$4$count(d,e,f,g){var x,w,v=null,u=e?$.ay:C.t,t=A.a5(19),s=y.u,r=A.a([A.h(d,v,v,v,v,A.aI(v,v,e?C.t:C.y,v,v,v,v,v,v,v,v,14,v,v,C.F,v,v,!0,v,v,v,v,v,v,v,v),v,v)],s)
if(g!=null&&g>0){x=e?C.t:C.y
w=A.a5(10)
C.e.n(r,A.a([C.b7,A.y(C.H,A.h(A.p(g),v,v,v,v,A.aI(v,v,e?$.ay:C.t,v,v,v,v,v,v,v,v,11,v,v,C.F,v,v,!0,v,v,v,v,v,v,v,v),v,v),C.r,v,C.n_,new A.R(x,v,v,w,v,v,C.z),v,20,v,C.kI,v,v,v)],s))}return A.aM(A.y(v,A.J(r,C.u,C.h,C.I,0,v),C.r,v,v,new A.R(u,v,v,t,v,v,C.z),v,38,v,C.cs,v,v,v),f,v)},
$3(d,e,f){return this.$4$count(d,e,f,null)},
$S:1475}
B.ci9.prototype={
$0(){var x=this.a
return x.p(new B.ci2(x))},
$S:0}
B.ci2.prototype={
$0(){return this.a.x=!1},
$S:0}
B.cia.prototype={
$0(){var x=this.a
return x.p(new B.ci1(x))},
$S:0}
B.ci1.prototype={
$0(){return this.a.x=!0},
$S:0}
B.cib.prototype={
$0(){var x,w=this,v=w.b,u=w.c,t=v.h(0,u)
t.toString
x=w.d
t=J.i(t,x)
u=v.h(0,u)
u.toString
x=J.i(u,x)
return A.ae(w.a).ad("/partner-messages/"+t.a,x,y.q)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bw,[B.cOb,B.cOa,B.cic,B.ci4,B.ci5,B.ci6,B.ci7,B.cif])
w(B.Fi,A.dH)
w(B.aLn,A.dC)
x(A.bR,[B.cih,B.cig,B.cie,B.ci3,B.ci8,B.ci9,B.ci2,B.cia,B.ci1,B.cib])
w(B.cid,A.cG)})()
A.bG(b.typeUniverse,JSON.parse('{"Fi":{"I":[],"e":[],"f":[]},"aLn":{"a_":["Fi"]}}'))
var y=(function rtii(){var x=A.C
return{m:x("ax<t<eB>>"),g:x("eB"),B:x("r<eB>"),u:x("r<e>"),p:x("t<eB>"),y:x("a4<c,@>"),x:x("dU"),e:x("v"),A:x("a4<c,@>?"),q:x("M?")}})();(function constants(){var x=a.makeConstList
D.afw=new A.du(C.Kp,C.ae,C.ae,C.ae)
D.ag7=new A.R(null,null,D.afw,null,null,null,C.z)
D.atu=new A.a0(20,16,20,4)
D.aF2=new E.a46(C.Gk,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bC6=x(["HOJE","ESTA SEMANA","ANTES"],A.C("r<c>"))
D.bMm=new A.lQ("Mensagens",null,!1,null,20,!1,null)
D.bME=new A.LE(C.a29,null)
D.bQg=new A.eN(0,null,0,0,null,null,D.bME,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e1b","d3J",()=>A.ev(new B.cOb(),null,!1,null,null,y.p))})()};
(a=>{a["xnWT0aaeiiTq0hMVVz2Ppu0WlKc="]=a.current})($__dart_deferred_initializers__);