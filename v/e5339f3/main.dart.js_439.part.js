((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,H,I,B={cNa:function cNa(){},cN9:function cN9(){},
dw0(){return new B.F9(null)},
F9:function F9(d){this.a=d},
aL7:function aL7(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
chA:function chA(d){this.a=d},
chz:function chz(){},
chx:function chx(){},
chw:function chw(d){this.a=d},
chm:function chm(d){this.a=d},
chv:function chv(d,e,f){this.a=d
this.b=e
this.c=f},
chn:function chn(){},
cho:function cho(d){this.a=d},
chp:function chp(){},
chq:function chq(){},
chr:function chr(){},
chy:function chy(){},
chs:function chs(d){this.a=d},
chl:function chl(d){this.a=d},
cht:function cht(d){this.a=d},
chk:function chk(d){this.a=d},
chu:function chu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dN_(d){var x,w,v
if(d==null)return 2
x=d.dH()
w=new A.aa(Date.now(),0,!1)
v=C.j.aL(A.bq(A.az(w),A.ap(w),A.aw(w),0,0).cd(A.bq(A.az(x),A.ap(x),A.aw(x),0,0)).a,864e8)
if(v<=0)return 0
if(v<7)return 1
return 2}},D,E,F,K
J=c[1]
A=c[0]
C=c[2]
G=c[153]
H=c[290]
I=c[205]
B=a.updateHolder(c[36],B)
D=c[363]
E=c[81]
F=c[225]
K=c[121]
B.F9.prototype={
P(){return new B.aL7(new A.aI(C.ao,$.ab()))}}
B.aL7.prototype={
ae(){this.ar()
this.w.am(0,new B.chA(this))},
m(){var x=this.w
x.a_$=$.ab()
x.X$=0
this.a7()},
t(d){var x=this,w=null,v=x.gS().G($.d2C(),y.m),u=x.w,t=C.f.B(u.a.a),s=y.u
return A.cN(w,C.jw,new A.br(C.av,w,C.aA,C.y,A.a([A.bF(!1,new A.na(A.a([A.aG(w,A.aS(d,C.b3,y.x).w.r.b,w),D.bLE,new A.Q(C.dJ,new G.G5(u,"Pesquisar conversas",!0,w),w),F.a9o],s),A.hB(v,new B.chv(x,t.toLowerCase(),d),new B.chw(x),new B.chx(),!1,!0,!1),w),w,C.Z,!1),D.bPy],s),w),!0,w)}}
var z=a.updateTypes([])
B.cNa.prototype={
$1(d){return this.aGw(d)},
aGw(d){var x=0,w=A.n(y.p),v,u,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A.Cv(d)
t=$.P().b
t===$&&A.b()
s=J
x=3
return A.d(t.R("conversations").al(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").V("partner_id",u).cK(0,"last_message_at",!1),$async$$1)
case 3:v=s.dl(f,new B.cN9(),y.g).bv(0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1462}
B.cN9.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="wedding_id",h="last_message_at"
y.y.a(d)
x=J.a6(d)
w=y.A.a(x.h(d,"events"))
v=w==null
u=A.w(v?j:J.i(w,"partner_name_1"))
t=A.w(v?j:J.i(w,"partner_name_2"))
if(u==null||u.length===0)s="Cliente"
else s=t==null||t.length===0?u:u+" & "+t
r=A.a_(x.h(d,"id"))
q=A.a_(x.h(d,i))
p=A.a_(x.h(d,"partner_id"))
o=A.a_(x.h(d,i))
n=A.d_5(w,j)
m=A.w(x.h(d,"last_message"))
x=x.h(d,h)==null?j:A.da(A.a_(x.h(d,h)))
l=A.w(v?j:J.i(w,"owner_id"))
k=A.xj(A.w(v?j:J.i(w,"event_type")))
v=v?j:J.i(w,"wedding_date")
return new A.eC(r,s,o,n,q,p,m,x,0,l,K.cJo(k,A.cV(A.p(v==null?"":v))),C.j4)},
$S:1463}
B.chA.prototype={
$0(){return this.a.p(new B.chz())},
$S:0}
B.chz.prototype={
$0(){},
$S:0}
B.chx.prototype={
$0(){return C.f4},
$S:62}
B.chw.prototype={
$2(d,e){return new A.jk("N\xe3o foi poss\xedvel carregar.",new B.chm(this.a),null)},
$S:55}
B.chm.prototype={
$0(){return this.a.gS().ak($.d2C())},
$S:0}
B.chv.prototype={
$1(a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=E.dgD(a5,new B.chn()),a4=a1.b
if(a4.length===0)x=a3
else{w=A.a8(a3).i("a7<1>")
x=A.V(new A.a7(a3,new B.cho(a4),w),w.i("A.E"))}if(a3.length===0)return D.aEA
if(x.length===0)return A.bZ(A.h('Sem conversas para "'+C.f.B(a1.a.w.a.a)+'".',a2,a2,a2,a2,a2,a2,a2),a2,a2)
v=new A.a7(a3,new B.chp(),A.a8(a3).i("a7<1>")).gA(0)
a4=a1.a
if(a4.x){w=A.a8(x).i("a7<1>")
u=A.V(new A.a7(x,new B.chq(),w),w.i("A.E"))}else u=x
t=A.E(y.e,y.p)
for(w=u.length,s=0;s<u.length;u.length===w||(0,A.I)(u),++s){r=u[s]
J.bo(t.bL(0,B.dN_(r.w),new B.chr()),r)}q=new B.chy()
w=y.u
a4=A.a([new A.Q(H.CX,A.L(A.a([q.$3("Todas",!a4.x,new B.chs(a4)),C.ab,q.$4$count("N\xe3o lidas",a4.x,new B.cht(a4),v)],w),C.u,C.h,C.l,0,a2),a2)],w)
for(p=[0,1,2],o=p.length,n=a1.c,s=0;s<o;++s){m=p[s]
if(t.h(0,m)!=null){l=A.y(a2,A.h(C.Ws[m],a2,a2,a2,a2,C.aG,a2,a2),C.r,a2,a2,D.afQ,a2,a2,D.at9,C.i8,a2,a2,a2)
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
f=E.cLB(J.i(f,j).w)
e=t.h(0,m)
e.toString
e=J.i(e,j).r
if(e==null)e="Sem mensagens ainda."
d=t.h(0,m)
d.toString
d=J.i(d,j)
a0=t.h(0,m)
a0.toString
k.push(new E.a5a(new A.ci(i.b,52,h.d,!1,!0,a2),g.b,f,e,a2,d.x,F.Fr,new B.chu(n,t,m,j),j===J.aT(a0)-1,!1,!1,a2));++j}C.e.n(a4,A.a([l,new A.Q(C.bs,A.x(k,C.u,C.h,C.l),a2)],w))}}return A.cX(a4,a2,I.kC,a2,a2,!1,!1)},
$S:1464}
B.chn.prototype={
$1(d){return d.y},
$S:204}
B.cho.prototype={
$1(d){return C.f.u(d.b.toLowerCase(),this.a)},
$S:139}
B.chp.prototype={
$1(d){return d.x>0},
$S:139}
B.chq.prototype={
$1(d){return d.x>0},
$S:139}
B.chr.prototype={
$0(){return A.a([],y.B)},
$S:500}
B.chy.prototype={
$4$count(d,e,f,g){var x,w,v=null,u=e?$.ay:C.t,t=A.a5(19),s=y.u,r=A.a([A.h(d,v,v,v,v,A.aH(v,v,e?C.t:C.x,v,v,v,v,v,v,v,v,14,v,v,C.F,v,v,!0,v,v,v,v,v,v,v,v),v,v)],s)
if(g!=null&&g>0){x=e?C.t:C.x
w=A.a5(10)
C.e.n(r,A.a([C.bf,A.y(C.H,A.h(A.p(g),v,v,v,v,A.aH(v,v,e?$.ay:C.t,v,v,v,v,v,v,v,v,11,v,v,C.F,v,v,!0,v,v,v,v,v,v,v,v),v,v),C.r,v,C.lq,new A.R(x,v,v,w,v,v,C.z),v,20,v,C.kD,v,v,v)],s))}return A.aM(A.y(v,A.L(r,C.u,C.h,C.J,0,v),C.r,v,v,new A.R(u,v,v,t,v,v,C.z),v,38,v,C.cz,v,v,v),f,v)},
$3(d,e,f){return this.$4$count(d,e,f,null)},
$S:1465}
B.chs.prototype={
$0(){var x=this.a
return x.p(new B.chl(x))},
$S:0}
B.chl.prototype={
$0(){return this.a.x=!1},
$S:0}
B.cht.prototype={
$0(){var x=this.a
return x.p(new B.chk(x))},
$S:0}
B.chk.prototype={
$0(){return this.a.x=!0},
$S:0}
B.chu.prototype={
$0(){var x,w=this,v=w.b,u=w.c,t=v.h(0,u)
t.toString
x=w.d
t=J.i(t,x)
u=v.h(0,u)
u.toString
x=J.i(u,x)
return A.ae(w.a).ag("/partner-messages/"+t.a,x,y.q)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bv,[B.cNa,B.cN9,B.chv,B.chn,B.cho,B.chp,B.chq,B.chy])
w(B.F9,A.dN)
w(B.aL7,A.dD)
x(A.bU,[B.chA,B.chz,B.chx,B.chm,B.chr,B.chs,B.chl,B.cht,B.chk,B.chu])
w(B.chw,A.cL)})()
A.bD(b.typeUniverse,JSON.parse('{"F9":{"H":[],"e":[],"f":[]},"aL7":{"Z":["F9"]}}'))
var y=(function rtii(){var x=A.B
return{m:x("ax<t<eC>>"),g:x("eC"),B:x("r<eC>"),u:x("r<e>"),p:x("t<eC>"),y:x("a4<c,@>"),x:x("dS"),e:x("v"),A:x("a4<c,@>?"),q:x("M?")}})();(function constants(){D.afd=new A.dA(C.Kk,C.ad,C.ad,C.ad)
D.afQ=new A.R(null,null,D.afd,null,null,null,C.z)
D.at9=new A.a1(20,16,20,4)
D.aEA=new E.a40(C.Gf,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bLE=new A.lQ("Mensagens",null,!1,null,20,!1,null)
D.bLW=new A.Ly(C.a1Z,null)
D.bPy=new A.eT(0,null,0,0,null,null,D.bLW,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_U","d2C",()=>A.ez(new B.cNa(),null,!1,null,null,y.p))})()};
(a=>{a["+Y7qswf41HF1y4WxOQ9JgZZ13CM="]=a.current})($__dart_deferred_initializers__);