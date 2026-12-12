((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,H,B={cO5:function cO5(){},cO4:function cO4(){},
dx5(){return new B.Fi(null)},
Fi:function Fi(d){this.a=d},
aLk:function aLk(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cia:function cia(d){this.a=d},
ci9:function ci9(){},
ci7:function ci7(){},
ci6:function ci6(d){this.a=d},
chX:function chX(d){this.a=d},
ci5:function ci5(d,e,f){this.a=d
this.b=e
this.c=f},
chY:function chY(){},
chZ:function chZ(d){this.a=d},
ci_:function ci_(){},
ci0:function ci0(){},
ci1:function ci1(){},
ci8:function ci8(){},
ci2:function ci2(d){this.a=d},
chW:function chW(d){this.a=d},
ci3:function ci3(d){this.a=d},
chV:function chV(d){this.a=d},
ci4:function ci4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dO7(d){var x,w,v
if(d==null)return 2
x=d.d6()
w=new A.aa(Date.now(),0,!1)
v=C.j.aM(A.bp(A.az(w),A.ao(w),A.av(w),0,0).cd(A.bp(A.az(x),A.ao(x),A.av(x),0,0)).a,864e8)
if(v<=0)return 0
if(v<7)return 1
return 2}},D,E,F,I
J=c[1]
A=c[0]
C=c[2]
G=c[153]
H=c[225]
B=a.updateHolder(c[36],B)
D=c[361]
E=c[81]
F=c[224]
I=c[121]
B.Fi.prototype={
P(){return new B.aLk(new A.aJ(C.aq,$.ab()))}}
B.aLk.prototype={
af(){this.ar()
this.w.am(0,new B.cia(this))},
m(){var x=this.w
x.a0$=$.ab()
x.X$=0
this.a7()},
t(d){var x=this,w=null,v=x.gS().F($.d3G(),y.m),u=x.w,t=C.f.B(u.a.a),s=y.u
return A.cN(w,C.jD,new A.br(C.au,w,C.az,C.x,A.a([A.bG(!1,new A.nd(A.a([A.aF(w,A.aS(d,C.b3,y.x).w.r.b,w),D.bMo,new A.Q(C.dZ,new G.Gf(u,"Pesquisar conversas",!0,w),w),F.a9A],s),A.hB(v,new B.ci5(x,t.toLowerCase(),d),new B.ci6(x),new B.ci7(),!1,!0,!1),w),w,C.Z,!1),D.bQi],s),w),!0,w)}}
var z=a.updateTypes([])
B.cO5.prototype={
$1(d){return this.aGC(d)},
aGC(d){var x=0,w=A.n(y.p),v,u,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A.CE(d)
t=$.O().b
t===$&&A.b()
s=J
x=3
return A.d(t.R("conversations").aj(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").V("partner_id",u).cG(0,"last_message_at",!1),$async$$1)
case 3:v=s.dm(f,new B.cO4(),y.g).bt(0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1470}
B.cO4.prototype={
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
n=A.d03(w,j)
m=A.w(x.h(d,"last_message"))
x=x.h(d,h)==null?j:A.da(A.X(x.h(d,h)))
l=A.w(v?j:J.i(w,"owner_id"))
k=A.xp(A.w(v?j:J.i(w,"event_type")))
v=v?j:J.i(w,"wedding_date")
return new A.eC(r,s,o,n,q,p,m,x,0,l,I.cKf(k,A.cR(A.p(v==null?"":v))),C.j9)},
$S:1471}
B.cia.prototype={
$0(){return this.a.p(new B.ci9())},
$S:0}
B.ci9.prototype={
$0(){},
$S:0}
B.ci7.prototype={
$0(){return C.fo},
$S:60}
B.ci6.prototype={
$2(d,e){return new A.jm("N\xe3o foi poss\xedvel carregar.",new B.chX(this.a),null)},
$S:52}
B.chX.prototype={
$0(){return this.a.gS().ak($.d3G())},
$S:0}
B.ci5.prototype={
$1(a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=E.dhF(a5,new B.chY()),a4=a1.b
if(a4.length===0)x=a3
else{w=A.a8(a3).i("a7<1>")
x=A.V(new A.a7(a3,new B.chZ(a4),w),w.i("A.E"))}if(a3.length===0)return D.aF1
if(x.length===0)return A.bX(A.h('Sem conversas para "'+C.f.B(a1.a.w.a.a)+'".',a2,a2,a2,a2,a2,a2,a2),a2,a2)
v=new A.a7(a3,new B.ci_(),A.a8(a3).i("a7<1>")).gA(0)
a4=a1.a
if(a4.x){w=A.a8(x).i("a7<1>")
u=A.V(new A.a7(x,new B.ci0(),w),w.i("A.E"))}else u=x
t=A.F(y.e,y.p)
for(w=u.length,s=0;s<u.length;u.length===w||(0,A.I)(u),++s){r=u[s]
J.bg(t.bL(0,B.dO7(r.w),new B.ci1()),r)}q=new B.ci8()
w=y.u
a4=A.a([new A.Q(C.v2,A.K(A.a([q.$3("Todas",!a4.x,new B.ci2(a4)),C.ab,q.$4$count("N\xe3o lidas",a4.x,new B.ci3(a4),v)],w),C.u,C.h,C.k,0,a2),a2)],w)
for(p=[0,1,2],o=p.length,n=a1.c,s=0;s<o;++s){m=p[s]
if(t.h(0,m)!=null){l=A.y(a2,A.h(D.bC7[m],a2,a2,a2,a2,C.aH,a2,a2),C.r,a2,a2,D.ag7,a2,a2,D.att,C.i8,a2,a2,a2)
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
f=E.cMs(J.i(f,j).w)
e=t.h(0,m)
e.toString
e=J.i(e,j).r
if(e==null)e="Sem mensagens ainda."
d=t.h(0,m)
d.toString
d=J.i(d,j)
a0=t.h(0,m)
a0.toString
k.push(new E.a5g(new A.cl(i.b,52,h.d,!1,!0,a2),g.b,f,e,a2,d.x,F.Fv,new B.ci4(n,t,m,j),j===J.aT(a0)-1,!1,!1,a2));++j}C.e.n(a4,A.a([l,new A.Q(C.bx,A.x(k,C.u,C.h,C.k),a2)],w))}}return A.d_(a4,a2,H.q4,a2,a2,!1,!1)},
$S:1472}
B.chY.prototype={
$1(d){return d.y},
$S:205}
B.chZ.prototype={
$1(d){return C.f.u(d.b.toLowerCase(),this.a)},
$S:148}
B.ci_.prototype={
$1(d){return d.x>0},
$S:148}
B.ci0.prototype={
$1(d){return d.x>0},
$S:148}
B.ci1.prototype={
$0(){return A.a([],y.B)},
$S:506}
B.ci8.prototype={
$4$count(d,e,f,g){var x,w,v=null,u=e?$.ay:C.t,t=A.a5(19),s=y.u,r=A.a([A.h(d,v,v,v,v,A.aI(v,v,e?C.t:C.y,v,v,v,v,v,v,v,v,14,v,v,C.F,v,v,!0,v,v,v,v,v,v,v,v),v,v)],s)
if(g!=null&&g>0){x=e?C.t:C.y
w=A.a5(10)
C.e.n(r,A.a([C.b6,A.y(C.H,A.h(A.p(g),v,v,v,v,A.aI(v,v,e?$.ay:C.t,v,v,v,v,v,v,v,v,11,v,v,C.F,v,v,!0,v,v,v,v,v,v,v,v),v,v),C.r,v,C.n_,new A.R(x,v,v,w,v,v,C.z),v,20,v,C.kI,v,v,v)],s))}return A.aM(A.y(v,A.K(r,C.u,C.h,C.J,0,v),C.r,v,v,new A.R(u,v,v,t,v,v,C.z),v,38,v,C.cz,v,v,v),f,v)},
$3(d,e,f){return this.$4$count(d,e,f,null)},
$S:1473}
B.ci2.prototype={
$0(){var x=this.a
return x.p(new B.chW(x))},
$S:0}
B.chW.prototype={
$0(){return this.a.x=!1},
$S:0}
B.ci3.prototype={
$0(){var x=this.a
return x.p(new B.chV(x))},
$S:0}
B.chV.prototype={
$0(){return this.a.x=!0},
$S:0}
B.ci4.prototype={
$0(){var x,w=this,v=w.b,u=w.c,t=v.h(0,u)
t.toString
x=w.d
t=J.i(t,x)
u=v.h(0,u)
u.toString
x=J.i(u,x)
return A.ae(w.a).ad("/partner-messages/"+t.a,x,y.q)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bw,[B.cO5,B.cO4,B.ci5,B.chY,B.chZ,B.ci_,B.ci0,B.ci8])
w(B.Fi,A.dH)
w(B.aLk,A.dC)
x(A.bQ,[B.cia,B.ci9,B.ci7,B.chX,B.ci1,B.ci2,B.chW,B.ci3,B.chV,B.ci4])
w(B.ci6,A.cJ)})()
A.bE(b.typeUniverse,JSON.parse('{"Fi":{"H":[],"e":[],"f":[]},"aLk":{"a_":["Fi"]}}'))
var y=(function rtii(){var x=A.B
return{m:x("ax<t<eC>>"),g:x("eC"),B:x("r<eC>"),u:x("r<e>"),p:x("t<eC>"),y:x("a4<c,@>"),x:x("dU"),e:x("v"),A:x("a4<c,@>?"),q:x("M?")}})();(function constants(){var x=a.makeConstList
D.afw=new A.dx(C.Kp,C.ae,C.ae,C.ae)
D.ag7=new A.R(null,null,D.afw,null,null,null,C.z)
D.att=new A.a1(20,16,20,4)
D.aF1=new E.a45(C.Gk,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bC7=x(["HOJE","ESTA SEMANA","ANTES"],A.B("r<c>"))
D.bMo=new A.lR("Mensagens",null,!1,null,20,!1,null)
D.bMG=new A.LD(C.a29,null)
D.bQi=new A.eN(0,null,0,0,null,null,D.bMG,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e15","d3G",()=>A.ev(new B.cO5(),null,!1,null,null,y.p))})()};
(a=>{a["0NajL72Ldtgvvmmdb8IbeRJODLk="]=a.current})($__dart_deferred_initializers__);