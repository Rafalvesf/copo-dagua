((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,H,B={cMP:function cMP(){},cMO:function cMO(){},
dvB(){return new B.F8(null)},
F8:function F8(d){this.a=d},
aL_:function aL_(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cho:function cho(d){this.a=d},
chn:function chn(){},
chl:function chl(){},
chk:function chk(d){this.a=d},
cha:function cha(d){this.a=d},
chj:function chj(d,e,f){this.a=d
this.b=e
this.c=f},
chb:function chb(){},
chc:function chc(d){this.a=d},
chd:function chd(){},
che:function che(){},
chf:function chf(){},
chm:function chm(){},
chg:function chg(d){this.a=d},
ch9:function ch9(d){this.a=d},
chh:function chh(d){this.a=d},
ch8:function ch8(d){this.a=d},
chi:function chi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D,E,F,I,K
J=c[1]
A=c[0]
C=c[2]
G=c[152]
H=c[204]
B=a.updateHolder(c[36],B)
D=c[360]
E=c[80]
F=c[225]
I=c[120]
K=c[361]
B.F8.prototype={
P(){return new B.aL_(new A.aI(C.an,$.aa()))}}
B.aL_.prototype={
ae(){this.aq()
this.w.am(0,new B.cho(this))},
m(){var x=this.w
x.a_$=$.aa()
x.X$=0
this.a7()},
t(d){var x=this,w=null,v=x.gS().G($.d2e(),y.m),u=x.w,t=C.f.C(u.a.a),s=y.u
return A.cO(w,C.jy,new A.bx(C.av,w,C.aB,C.y,A.a([A.bF(!1,new A.nc(A.a([A.aG(w,A.aS(d,C.b3,y.x).w.r.b,w),D.bLb,new A.S(C.ek,new G.G4(u,"Pesquisar conversas",!0,w),w),F.a9t],s),A.hA(v,new B.chj(x,t.toLowerCase(),d),new B.chk(x),new B.chl(),!1,!0,!1),w),w,C.Y,!1),D.bP5],s),w),!0,w)}}
var z=a.updateTypes([])
B.cMP.prototype={
$1(d){return this.aGw(d)},
aGw(d){var x=0,w=A.n(y.p),v,u,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A.Cv(d)
t=$.P().b
t===$&&A.b()
s=J
x=3
return A.d(t.R("conversations").al(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").V("partner_id",u).cL(0,"last_message_at",!1),$async$$1)
case 3:v=s.dm(f,new B.cMO(),y.g).bx(0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1460}
B.cMO.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="wedding_id",h="last_message_at"
y.y.a(d)
x=J.a6(d)
w=y.A.a(x.h(d,"events"))
v=w==null
u=A.w(v?j:J.i(w,"partner_name_1"))
t=A.w(v?j:J.i(w,"partner_name_2"))
if(u==null||u.length===0)s="Cliente"
else s=t==null||t.length===0?u:u+" & "+t
r=A.Z(x.h(d,"id"))
q=A.Z(x.h(d,i))
p=A.Z(x.h(d,"partner_id"))
o=A.Z(x.h(d,i))
n=A.cZI(w,j)
m=A.w(x.h(d,"last_message"))
x=x.h(d,h)==null?j:A.d9(A.Z(x.h(d,h)))
l=A.w(v?j:J.i(w,"owner_id"))
k=A.zP(A.w(v?j:J.i(w,"event_type")))
v=v?j:J.i(w,"wedding_date")
return new A.eC(r,s,o,n,q,p,m,x,0,l,I.cJ6(k,A.cV(A.p(v==null?"":v))),C.j4)},
$S:1461}
B.cho.prototype={
$0(){return this.a.p(new B.chn())},
$S:0}
B.chn.prototype={
$0(){},
$S:0}
B.chl.prototype={
$0(){return C.f3},
$S:60}
B.chk.prototype={
$2(d,e){return new A.jj("N\xe3o foi poss\xedvel carregar.",new B.cha(this.a),null)},
$S:49}
B.cha.prototype={
$0(){return this.a.gS().ak($.d2e())},
$S:0}
B.chj.prototype={
$1(a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=E.dge(a5,new B.chb()),a4=a1.b
if(a4.length===0)x=a3
else{w=A.a8(a3).i("a7<1>")
x=A.U(new A.a7(a3,new B.chc(a4),w),w.i("z.E"))}if(a3.length===0)return D.aEd
if(x.length===0)return A.bZ(A.h('Sem conversas para "'+C.f.C(a1.a.w.a.a)+'".',a2,a2,a2,a2,a2,a2,a2),a2,a2)
v=new A.a7(a3,new B.chd(),A.a8(a3).i("a7<1>")).gA(0)
a4=a1.a
if(a4.x){w=A.a8(x).i("a7<1>")
u=A.U(new A.a7(x,new B.che(),w),w.i("z.E"))}else u=x
t=A.E(y.e,y.p)
for(w=u.length,s=0;s<u.length;u.length===w||(0,A.I)(u),++s){r=u[s]
J.bo(t.bK(0,E.dgf(r.w),new B.chf()),r)}q=new B.chm()
w=y.u
a4=A.a([new A.S(K.Nu,A.M(A.a([q.$3("Todas",!a4.x,new B.chg(a4)),C.ab,q.$4$count("N\xe3o lidas",a4.x,new B.chh(a4),v)],w),C.u,C.h,C.l,0,a2),a2)],w)
for(p=[0,1,2],o=p.length,n=a1.c,s=0;s<o;++s){m=p[s]
if(t.h(0,m)!=null){l=A.A(a2,A.h(C.FC[m],a2,a2,a2,a2,C.aH,a2,a2),C.r,a2,a2,F.Kv,a2,a2,F.Ny,C.hC,a2,a2,a2)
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
f=E.cLf(J.i(f,j).w)
e=t.h(0,m)
e.toString
e=J.i(e,j).r
if(e==null)e="Sem mensagens ainda."
d=t.h(0,m)
d.toString
d=J.i(d,j)
a0=t.h(0,m)
a0.toString
k.push(new E.a57(new A.cg(i.b,52,h.d,!1,!0,a2),g.b,f,e,a2,d.x,F.Fk,new B.chi(n,t,m,j),j===J.aT(a0)-1,!1,!1,a2));++j}C.e.n(a4,A.a([l,new A.S(C.bC,A.x(k,C.u,C.h,C.l),a2)],w))}}return A.cX(a4,a2,H.kB,a2,a2,!1,!1)},
$S:1462}
B.chb.prototype={
$1(d){return d.y},
$S:268}
B.chc.prototype={
$1(d){return C.f.u(d.b.toLowerCase(),this.a)},
$S:125}
B.chd.prototype={
$1(d){return d.x>0},
$S:125}
B.che.prototype={
$1(d){return d.x>0},
$S:125}
B.chf.prototype={
$0(){return A.a([],y.B)},
$S:480}
B.chm.prototype={
$4$count(d,e,f,g){var x,w,v=null,u=e?$.ay:C.t,t=A.a4(19),s=y.u,r=A.a([A.h(d,v,v,v,v,A.aH(v,v,e?C.t:C.x,v,v,v,v,v,v,v,v,14,v,v,C.F,v,v,!0,v,v,v,v,v,v,v,v),v,v)],s)
if(g!=null&&g>0){x=e?C.t:C.x
w=A.a4(10)
C.e.n(r,A.a([C.bf,A.A(C.J,A.h(A.p(g),v,v,v,v,A.aH(v,v,e?$.ay:C.t,v,v,v,v,v,v,v,v,11,v,v,C.F,v,v,!0,v,v,v,v,v,v,v,v),v,v),C.r,v,C.lo,new A.Q(x,v,v,w,v,v,C.z),v,20,v,C.kC,v,v,v)],s))}return A.aO(A.A(v,A.M(r,C.u,C.h,C.I,0,v),C.r,v,v,new A.Q(u,v,v,t,v,v,C.z),v,38,v,C.cF,v,v,v),f,v)},
$3(d,e,f){return this.$4$count(d,e,f,null)},
$S:1463}
B.chg.prototype={
$0(){var x=this.a
return x.p(new B.ch9(x))},
$S:0}
B.ch9.prototype={
$0(){return this.a.x=!1},
$S:0}
B.chh.prototype={
$0(){var x=this.a
return x.p(new B.ch8(x))},
$S:0}
B.ch8.prototype={
$0(){return this.a.x=!0},
$S:0}
B.chi.prototype={
$0(){var x,w=this,v=w.b,u=w.c,t=v.h(0,u)
t.toString
x=w.d
t=J.i(t,x)
u=v.h(0,u)
u.toString
x=J.i(u,x)
return A.ae(w.a).ag("/partner-messages/"+t.a,x,y.q)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bt,[B.cMP,B.cMO,B.chj,B.chb,B.chc,B.chd,B.che,B.chm])
w(B.F8,A.dE)
w(B.aL_,A.dA)
x(A.bT,[B.cho,B.chn,B.chl,B.cha,B.chf,B.chg,B.ch9,B.chh,B.ch8,B.chi])
w(B.chk,A.cJ)})()
A.bD(b.typeUniverse,JSON.parse('{"F8":{"H":[],"e":[],"f":[]},"aL_":{"a0":["F8"]}}'))
var y=(function rtii(){var x=A.B
return{m:x("ax<t<eC>>"),g:x("eC"),B:x("r<eC>"),u:x("r<e>"),p:x("t<eC>"),y:x("a3<c,@>"),x:x("dS"),e:x("v"),A:x("a3<c,@>?"),q:x("L?")}})();(function constants(){D.aEd=new E.a3X(C.Ga,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bLb=new A.lm("Mensagens",null,!1,null,20,!1,null)
D.bLt=new A.Ls(C.a22,null)
D.bP5=new A.eV(0,null,0,0,null,null,D.bLt,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_q","d2e",()=>A.ey(new B.cMP(),null,!1,null,null,y.p))})()};
(a=>{a["G+VeDxAJ8245SICaLMwoV2ySJDM="]=a.current})($__dart_deferred_initializers__);