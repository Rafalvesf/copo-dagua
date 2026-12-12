((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,H,I,B={cN6:function cN6(){},cN5:function cN5(){},
dvY(){return new B.Fb(null)},
Fb:function Fb(d){this.a=d},
aL5:function aL5(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
chw:function chw(d){this.a=d},
chv:function chv(){},
cht:function cht(){},
chs:function chs(d){this.a=d},
chi:function chi(d){this.a=d},
chr:function chr(d,e,f){this.a=d
this.b=e
this.c=f},
chj:function chj(){},
chk:function chk(d){this.a=d},
chl:function chl(){},
chm:function chm(){},
chn:function chn(){},
chu:function chu(){},
cho:function cho(d){this.a=d},
chh:function chh(d){this.a=d},
chp:function chp(d){this.a=d},
chg:function chg(d){this.a=d},
chq:function chq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dMX(d){var x,w,v
if(d==null)return 2
x=d.dH()
w=new A.aa(Date.now(),0,!1)
v=C.j.aL(A.bq(A.az(w),A.ao(w),A.aw(w),0,0).cd(A.bq(A.az(x),A.ao(x),A.aw(x),0,0)).a,864e8)
if(v<=0)return 0
if(v<7)return 1
return 2}},D,E,F,K
J=c[1]
A=c[0]
C=c[2]
G=c[154]
H=c[294]
I=c[206]
B=a.updateHolder(c[36],B)
D=c[367]
E=c[80]
F=c[226]
K=c[121]
B.Fb.prototype={
P(){return new B.aL5(new A.aI(C.ap,$.ab()))}}
B.aL5.prototype={
ae(){this.ar()
this.w.am(0,new B.chw(this))},
m(){var x=this.w
x.a_$=$.ab()
x.X$=0
this.a7()},
t(d){var x=this,w=null,v=x.gS().G($.d2y(),y.m),u=x.w,t=C.f.B(u.a.a),s=y.u
return A.cN(w,C.jx,new A.br(C.aw,w,C.aB,C.x,A.a([A.bF(!1,new A.na(A.a([A.aG(w,A.aS(d,C.b4,y.x).w.r.b,w),D.bLN,new A.Q(C.dK,new G.G7(u,"Pesquisar conversas",!0,w),w),F.a9s],s),A.hB(v,new B.chr(x,t.toLowerCase(),d),new B.chs(x),new B.cht(),!1,!0,!1),w),w,C.Z,!1),D.bPH],s),w),!0,w)}}
var z=a.updateTypes([])
B.cN6.prototype={
$1(d){return this.aGw(d)},
aGw(d){var x=0,w=A.n(y.p),v,u,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A.Cy(d)
t=$.P().b
t===$&&A.b()
s=J
x=3
return A.d(t.R("conversations").al(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").V("partner_id",u).cK(0,"last_message_at",!1),$async$$1)
case 3:v=s.dl(f,new B.cN5(),y.g).bv(0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1462}
B.cN5.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="wedding_id",h="last_message_at"
y.y.a(d)
x=J.a6(d)
w=y.A.a(x.h(d,"events"))
v=w==null
u=A.x(v?j:J.i(w,"partner_name_1"))
t=A.x(v?j:J.i(w,"partner_name_2"))
if(u==null||u.length===0)s="Cliente"
else s=t==null||t.length===0?u:u+" & "+t
r=A.a_(x.h(d,"id"))
q=A.a_(x.h(d,i))
p=A.a_(x.h(d,"partner_id"))
o=A.a_(x.h(d,i))
n=A.d_1(w,j)
m=A.x(x.h(d,"last_message"))
x=x.h(d,h)==null?j:A.d9(A.a_(x.h(d,h)))
l=A.x(v?j:J.i(w,"owner_id"))
k=A.xk(A.x(v?j:J.i(w,"event_type")))
v=v?j:J.i(w,"wedding_date")
return new A.eC(r,s,o,n,q,p,m,x,0,l,K.cJk(k,A.cV(A.p(v==null?"":v))),C.j4)},
$S:1463}
B.chw.prototype={
$0(){return this.a.p(new B.chv())},
$S:0}
B.chv.prototype={
$0(){},
$S:0}
B.cht.prototype={
$0(){return C.f4},
$S:62}
B.chs.prototype={
$2(d,e){return new A.jk("N\xe3o foi poss\xedvel carregar.",new B.chi(this.a),null)},
$S:55}
B.chi.prototype={
$0(){return this.a.gS().ak($.d2y())},
$S:0}
B.chr.prototype={
$1(a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=E.dgA(a5,new B.chj()),a4=a1.b
if(a4.length===0)x=a3
else{w=A.a8(a3).i("a7<1>")
x=A.V(new A.a7(a3,new B.chk(a4),w),w.i("A.E"))}if(a3.length===0)return D.aEE
if(x.length===0)return A.bY(A.h('Sem conversas para "'+C.f.B(a1.a.w.a.a)+'".',a2,a2,a2,a2,a2,a2,a2),a2,a2)
v=new A.a7(a3,new B.chl(),A.a8(a3).i("a7<1>")).gA(0)
a4=a1.a
if(a4.x){w=A.a8(x).i("a7<1>")
u=A.V(new A.a7(x,new B.chm(),w),w.i("A.E"))}else u=x
t=A.E(y.e,y.p)
for(w=u.length,s=0;s<u.length;u.length===w||(0,A.I)(u),++s){r=u[s]
J.bo(t.bL(0,B.dMX(r.w),new B.chn()),r)}q=new B.chu()
w=y.u
a4=A.a([new A.Q(H.CX,A.L(A.a([q.$3("Todas",!a4.x,new B.cho(a4)),C.ab,q.$4$count("N\xe3o lidas",a4.x,new B.chp(a4),v)],w),C.u,C.h,C.l,0,a2),a2)],w)
for(p=[0,1,2],o=p.length,n=a1.c,s=0;s<o;++s){m=p[s]
if(t.h(0,m)!=null){l=A.z(a2,A.h(C.Wv[m],a2,a2,a2,a2,C.aH,a2,a2),C.r,a2,a2,D.afV,a2,a2,D.atd,C.i8,a2,a2,a2)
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
f=E.cLx(J.i(f,j).w)
e=t.h(0,m)
e.toString
e=J.i(e,j).r
if(e==null)e="Sem mensagens ainda."
d=t.h(0,m)
d.toString
d=J.i(d,j)
a0=t.h(0,m)
a0.toString
k.push(new E.a59(new A.ci(i.b,52,h.d,!1,!0,a2),g.b,f,e,a2,d.x,F.Fq,new B.chq(n,t,m,j),j===J.aT(a0)-1,!1,!1,a2));++j}C.e.n(a4,A.a([l,new A.Q(C.br,A.w(k,C.u,C.h,C.l),a2)],w))}}return A.cX(a4,a2,I.kD,a2,a2,!1,!1)},
$S:1464}
B.chj.prototype={
$1(d){return d.y},
$S:204}
B.chk.prototype={
$1(d){return C.f.u(d.b.toLowerCase(),this.a)},
$S:139}
B.chl.prototype={
$1(d){return d.x>0},
$S:139}
B.chm.prototype={
$1(d){return d.x>0},
$S:139}
B.chn.prototype={
$0(){return A.a([],y.B)},
$S:500}
B.chu.prototype={
$4$count(d,e,f,g){var x,w,v=null,u=e?$.ay:C.t,t=A.a5(19),s=y.u,r=A.a([A.h(d,v,v,v,v,A.aH(v,v,e?C.t:C.y,v,v,v,v,v,v,v,v,14,v,v,C.F,v,v,!0,v,v,v,v,v,v,v,v),v,v)],s)
if(g!=null&&g>0){x=e?C.t:C.y
w=A.a5(10)
C.e.n(r,A.a([C.bg,A.z(C.H,A.h(A.p(g),v,v,v,v,A.aH(v,v,e?$.ay:C.t,v,v,v,v,v,v,v,v,11,v,v,C.F,v,v,!0,v,v,v,v,v,v,v,v),v,v),C.r,v,C.lp,new A.R(x,v,v,w,v,v,C.z),v,20,v,C.kE,v,v,v)],s))}return A.aM(A.z(v,A.L(r,C.u,C.h,C.J,0,v),C.r,v,v,new A.R(u,v,v,t,v,v,C.z),v,38,v,C.cy,v,v,v),f,v)},
$3(d,e,f){return this.$4$count(d,e,f,null)},
$S:1465}
B.cho.prototype={
$0(){var x=this.a
return x.p(new B.chh(x))},
$S:0}
B.chh.prototype={
$0(){return this.a.x=!1},
$S:0}
B.chp.prototype={
$0(){var x=this.a
return x.p(new B.chg(x))},
$S:0}
B.chg.prototype={
$0(){return this.a.x=!0},
$S:0}
B.chq.prototype={
$0(){var x,w=this,v=w.b,u=w.c,t=v.h(0,u)
t.toString
x=w.d
t=J.i(t,x)
u=v.h(0,u)
u.toString
x=J.i(u,x)
return A.ae(w.a).ag("/partner-messages/"+t.a,x,y.q)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bv,[B.cN6,B.cN5,B.chr,B.chj,B.chk,B.chl,B.chm,B.chu])
w(B.Fb,A.dN)
w(B.aL5,A.dF)
x(A.bQ,[B.chw,B.chv,B.cht,B.chi,B.chn,B.cho,B.chh,B.chp,B.chg,B.chq])
w(B.chs,A.cL)})()
A.bC(b.typeUniverse,JSON.parse('{"Fb":{"H":[],"e":[],"f":[]},"aL5":{"Z":["Fb"]}}'))
var y=(function rtii(){var x=A.B
return{m:x("ax<t<eC>>"),g:x("eC"),B:x("r<eC>"),u:x("r<e>"),p:x("t<eC>"),y:x("a4<c,@>"),x:x("dS"),e:x("v"),A:x("a4<c,@>?"),q:x("M?")}})();(function constants(){D.afi=new A.dA(C.Kj,C.ae,C.ae,C.ae)
D.afV=new A.R(null,null,D.afi,null,null,null,C.z)
D.atd=new A.a1(20,16,20,4)
D.aEE=new E.a4_(C.Ge,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bLN=new A.lQ("Mensagens",null,!1,null,20,!1,null)
D.bM4=new A.Ly(C.a21,null)
D.bPH=new A.eS(0,null,0,0,null,null,D.bM4,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_R","d2y",()=>A.ez(new B.cN6(),null,!1,null,null,y.p))})()};
(a=>{a["A+iKi5cNTW/NdiJNo/MNOtvNbwo="]=a.current})($__dart_deferred_initializers__);