((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,H,B={cMV:function cMV(){},cMU:function cMU(){},
dvK(){return new B.F8(null)},
F8:function F8(d){this.a=d},
aL4:function aL4(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cht:function cht(d){this.a=d},
chs:function chs(){},
chq:function chq(){},
chp:function chp(d){this.a=d},
chf:function chf(d){this.a=d},
cho:function cho(d,e,f){this.a=d
this.b=e
this.c=f},
chg:function chg(){},
chh:function chh(d){this.a=d},
chi:function chi(){},
chj:function chj(){},
chk:function chk(){},
chr:function chr(){},
chl:function chl(d){this.a=d},
che:function che(d){this.a=d},
chm:function chm(d){this.a=d},
chd:function chd(d){this.a=d},
chn:function chn(d,e,f,g){var _=this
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
P(){return new B.aL4(new A.aI(C.an,$.aa()))}}
B.aL4.prototype={
ae(){this.aq()
this.w.am(0,new B.cht(this))},
m(){var x=this.w
x.a_$=$.aa()
x.X$=0
this.a7()},
t(d){var x=this,w=null,v=x.gS().G($.d2m(),y.m),u=x.w,t=C.f.B(u.a.a),s=y.u
return A.cO(w,C.jw,new A.bx(C.av,w,C.aB,C.y,A.a([A.bF(!1,new A.nc(A.a([A.aG(w,A.aS(d,C.b3,y.x).w.r.b,w),D.bLh,new A.S(C.e7,new G.G4(u,"Pesquisar conversas",!0,w),w),F.a9u],s),A.hA(v,new B.cho(x,t.toLowerCase(),d),new B.chp(x),new B.chq(),!1,!0,!1),w),w,C.Y,!1),D.bPb],s),w),!0,w)}}
var z=a.updateTypes([])
B.cMV.prototype={
$1(d){return this.aGw(d)},
aGw(d){var x=0,w=A.n(y.p),v,u,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A.Cw(d)
t=$.P().b
t===$&&A.b()
s=J
x=3
return A.d(t.R("conversations").al(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").V("partner_id",u).cL(0,"last_message_at",!1),$async$$1)
case 3:v=s.dn(f,new B.cMU(),y.g).bs(0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1460}
B.cMU.prototype={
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
n=A.cZQ(w,j)
m=A.w(x.h(d,"last_message"))
x=x.h(d,h)==null?j:A.d9(A.Z(x.h(d,h)))
l=A.w(v?j:J.i(w,"owner_id"))
k=A.xn(A.w(v?j:J.i(w,"event_type")))
v=v?j:J.i(w,"wedding_date")
return new A.eC(r,s,o,n,q,p,m,x,0,l,I.cJc(k,A.cV(A.p(v==null?"":v))),C.j3)},
$S:1461}
B.cht.prototype={
$0(){return this.a.p(new B.chs())},
$S:0}
B.chs.prototype={
$0(){},
$S:0}
B.chq.prototype={
$0(){return C.f4},
$S:60}
B.chp.prototype={
$2(d,e){return new A.jk("N\xe3o foi poss\xedvel carregar.",new B.chf(this.a),null)},
$S:49}
B.chf.prototype={
$0(){return this.a.gS().ak($.d2m())},
$S:0}
B.cho.prototype={
$1(a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=E.dgm(a5,new B.chg()),a4=a1.b
if(a4.length===0)x=a3
else{w=A.a8(a3).i("a7<1>")
x=A.U(new A.a7(a3,new B.chh(a4),w),w.i("A.E"))}if(a3.length===0)return D.aEj
if(x.length===0)return A.bY(A.h('Sem conversas para "'+C.f.B(a1.a.w.a.a)+'".',a2,a2,a2,a2,a2,a2,a2),a2,a2)
v=new A.a7(a3,new B.chi(),A.a8(a3).i("a7<1>")).gA(0)
a4=a1.a
if(a4.x){w=A.a8(x).i("a7<1>")
u=A.U(new A.a7(x,new B.chj(),w),w.i("A.E"))}else u=x
t=A.E(y.e,y.p)
for(w=u.length,s=0;s<u.length;u.length===w||(0,A.I)(u),++s){r=u[s]
J.bo(t.bK(0,E.dgn(r.w),new B.chk()),r)}q=new B.chr()
w=y.u
a4=A.a([new A.S(K.Nv,A.L(A.a([q.$3("Todas",!a4.x,new B.chl(a4)),C.ab,q.$4$count("N\xe3o lidas",a4.x,new B.chm(a4),v)],w),C.u,C.h,C.l,0,a2),a2)],w)
for(p=[0,1,2],o=p.length,n=a1.c,s=0;s<o;++s){m=p[s]
if(t.h(0,m)!=null){l=A.z(a2,A.h(C.FD[m],a2,a2,a2,a2,C.aG,a2,a2),C.r,a2,a2,F.Kx,a2,a2,F.Nz,C.hC,a2,a2,a2)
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
f=E.cLl(J.i(f,j).w)
e=t.h(0,m)
e.toString
e=J.i(e,j).r
if(e==null)e="Sem mensagens ainda."
d=t.h(0,m)
d.toString
d=J.i(d,j)
a0=t.h(0,m)
a0.toString
k.push(new E.a57(new A.ci(i.b,52,h.d,!1,!0,a2),g.b,f,e,a2,d.x,F.Fl,new B.chn(n,t,m,j),j===J.aT(a0)-1,!1,!1,a2));++j}C.e.n(a4,A.a([l,new A.S(C.bx,A.x(k,C.u,C.h,C.l),a2)],w))}}return A.cX(a4,a2,H.kB,a2,a2,!1,!1)},
$S:1462}
B.chg.prototype={
$1(d){return d.y},
$S:268}
B.chh.prototype={
$1(d){return C.f.u(d.b.toLowerCase(),this.a)},
$S:124}
B.chi.prototype={
$1(d){return d.x>0},
$S:124}
B.chj.prototype={
$1(d){return d.x>0},
$S:124}
B.chk.prototype={
$0(){return A.a([],y.B)},
$S:480}
B.chr.prototype={
$4$count(d,e,f,g){var x,w,v=null,u=e?$.ay:C.t,t=A.a2(19),s=y.u,r=A.a([A.h(d,v,v,v,v,A.aH(v,v,e?C.t:C.x,v,v,v,v,v,v,v,v,14,v,v,C.F,v,v,!0,v,v,v,v,v,v,v,v),v,v)],s)
if(g!=null&&g>0){x=e?C.t:C.x
w=A.a2(10)
C.e.n(r,A.a([C.bf,A.z(C.J,A.h(A.p(g),v,v,v,v,A.aH(v,v,e?$.ay:C.t,v,v,v,v,v,v,v,v,11,v,v,C.F,v,v,!0,v,v,v,v,v,v,v,v),v,v),C.r,v,C.lp,new A.Q(x,v,v,w,v,v,C.z),v,20,v,C.kC,v,v,v)],s))}return A.aO(A.z(v,A.L(r,C.u,C.h,C.I,0,v),C.r,v,v,new A.Q(u,v,v,t,v,v,C.z),v,38,v,C.cz,v,v,v),f,v)},
$3(d,e,f){return this.$4$count(d,e,f,null)},
$S:1463}
B.chl.prototype={
$0(){var x=this.a
return x.p(new B.che(x))},
$S:0}
B.che.prototype={
$0(){return this.a.x=!1},
$S:0}
B.chm.prototype={
$0(){var x=this.a
return x.p(new B.chd(x))},
$S:0}
B.chd.prototype={
$0(){return this.a.x=!0},
$S:0}
B.chn.prototype={
$0(){var x,w=this,v=w.b,u=w.c,t=v.h(0,u)
t.toString
x=w.d
t=J.i(t,x)
u=v.h(0,u)
u.toString
x=J.i(u,x)
return A.ae(w.a).ag("/partner-messages/"+t.a,x,y.q)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bt,[B.cMV,B.cMU,B.cho,B.chg,B.chh,B.chi,B.chj,B.chr])
w(B.F8,A.dF)
w(B.aL4,A.dA)
x(A.bU,[B.cht,B.chs,B.chq,B.chf,B.chk,B.chl,B.che,B.chm,B.chd,B.chn])
w(B.chp,A.cJ)})()
A.bD(b.typeUniverse,JSON.parse('{"F8":{"H":[],"e":[],"f":[]},"aL4":{"a0":["F8"]}}'))
var y=(function rtii(){var x=A.B
return{m:x("ax<t<eC>>"),g:x("eC"),B:x("r<eC>"),u:x("r<e>"),p:x("t<eC>"),y:x("a4<c,@>"),x:x("dS"),e:x("v"),A:x("a4<c,@>?"),q:x("M?")}})();(function constants(){D.aEj=new E.a3Y(C.Gb,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bLh=new A.lm("Mensagens",null,!1,null,20,!1,null)
D.bLz=new A.Ls(C.a24,null)
D.bPb=new A.eV(0,null,0,0,null,null,D.bLz,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_z","d2m",()=>A.ez(new B.cMV(),null,!1,null,null,y.p))})()};
(a=>{a["NzHiIXumF1Jm253EMBMa/aPFpG0="]=a.current})($__dart_deferred_initializers__);