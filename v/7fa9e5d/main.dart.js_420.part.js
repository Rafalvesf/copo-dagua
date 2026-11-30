((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,H,B={cMH:function cMH(){},cMG:function cMG(){},
dvo(){return new B.F7(null)},
F7:function F7(d){this.a=d},
aKZ:function aKZ(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
chg:function chg(d){this.a=d},
chf:function chf(){},
chd:function chd(){},
chc:function chc(d){this.a=d},
ch2:function ch2(d){this.a=d},
chb:function chb(d,e,f){this.a=d
this.b=e
this.c=f},
ch3:function ch3(){},
ch4:function ch4(d){this.a=d},
ch5:function ch5(){},
ch6:function ch6(){},
ch7:function ch7(){},
che:function che(){},
ch8:function ch8(d){this.a=d},
ch1:function ch1(d){this.a=d},
ch9:function ch9(d){this.a=d},
ch0:function ch0(d){this.a=d},
cha:function cha(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D,E,F,I,K
J=c[1]
A=c[0]
C=c[2]
G=c[153]
H=c[204]
B=a.updateHolder(c[36],B)
D=c[358]
E=c[80]
F=c[225]
I=c[121]
K=c[226]
B.F7.prototype={
P(){return new B.aKZ(new A.aI(C.ao,$.ab()))}}
B.aKZ.prototype={
ad(){this.aq()
this.w.am(0,new B.chg(this))},
m(){var x=this.w
x.a_$=$.ab()
x.X$=0
this.a7()},
t(d){var x=this,w=null,v=x.gS().G($.d23(),y.m),u=x.w,t=C.f.C(u.a.a),s=y.u
return A.cO(w,C.jx,new A.bC(C.av,w,C.aD,C.y,A.a([A.bF(!1,new A.nc(A.a([A.aG(w,A.aT(d,C.b4,y.x).w.r.b,w),D.bLc,new A.S(C.ej,new G.G5(u,"Pesquisar conversas",!0,w),w),F.a9r],s),A.hA(v,new B.chb(x,t.toLowerCase(),d),new B.chc(x),new B.chd(),!1,!0,!1),w),w,C.Y,!1),D.bP6],s),w),!0,w)}}
var z=a.updateTypes([])
B.cMH.prototype={
$1(d){return this.aGv(d)},
aGv(d){var x=0,w=A.n(y.p),v,u,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A.Cv(d)
t=$.P().b
t===$&&A.b()
s=J
x=3
return A.d(t.R("conversations").al(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").V("partner_id",u).cL(0,"last_message_at",!1),$async$$1)
case 3:v=s.dm(f,new B.cMG(),y.g).bx(0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1466}
B.cMG.prototype={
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
n=A.cZx(w,j)
m=A.w(x.h(d,"last_message"))
x=x.h(d,h)==null?j:A.d9(A.a_(x.h(d,h)))
l=A.w(v?j:J.i(w,"owner_id"))
k=A.zQ(A.w(v?j:J.i(w,"event_type")))
v=v?j:J.i(w,"wedding_date")
return new A.eD(r,s,o,n,q,p,m,x,0,l,I.cIZ(k,A.cV(A.p(v==null?"":v))),C.j3)},
$S:1467}
B.chg.prototype={
$0(){return this.a.p(new B.chf())},
$S:0}
B.chf.prototype={
$0(){},
$S:0}
B.chd.prototype={
$0(){return C.f3},
$S:60}
B.chc.prototype={
$2(d,e){return new A.ji("N\xe3o foi poss\xedvel carregar.",new B.ch2(this.a),null)},
$S:54}
B.ch2.prototype={
$0(){return this.a.gS().ak($.d23())},
$S:0}
B.chb.prototype={
$1(a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=E.dg0(a5,new B.ch3()),a4=a1.b
if(a4.length===0)x=a3
else{w=A.a8(a3).i("a7<1>")
x=A.U(new A.a7(a3,new B.ch4(a4),w),w.i("z.E"))}if(a3.length===0)return D.aEc
if(x.length===0)return A.c_(A.h('Sem conversas para "'+C.f.C(a1.a.w.a.a)+'".',a2,a2,a2,a2,a2,a2,a2),a2,a2)
v=new A.a7(a3,new B.ch5(),A.a8(a3).i("a7<1>")).gA(0)
a4=a1.a
if(a4.x){w=A.a8(x).i("a7<1>")
u=A.U(new A.a7(x,new B.ch6(),w),w.i("z.E"))}else u=x
t=A.F(y.e,y.p)
for(w=u.length,s=0;s<u.length;u.length===w||(0,A.I)(u),++s){r=u[s]
J.bo(t.bK(0,E.dg1(r.w),new B.ch7()),r)}q=new B.che()
w=y.u
a4=A.a([new A.S(K.CT,A.N(A.a([q.$3("Todas",!a4.x,new B.ch8(a4)),C.a9,q.$4$count("N\xe3o lidas",a4.x,new B.ch9(a4),v)],w),C.u,C.h,C.l,0,a2),a2)],w)
for(p=[0,1,2],o=p.length,n=a1.c,s=0;s<o;++s){m=p[s]
if(t.h(0,m)!=null){l=A.A(a2,A.h(C.FG[m],a2,a2,a2,a2,C.aG,a2,a2),C.r,a2,a2,F.Ky,a2,a2,F.Nv,C.hz,a2,a2,a2)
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
f=E.cL7(J.i(f,j).w)
e=t.h(0,m)
e.toString
e=J.i(e,j).r
if(e==null)e="Sem mensagens ainda."
d=t.h(0,m)
d.toString
d=J.i(d,j)
a0=t.h(0,m)
a0.toString
k.push(new E.a55(new A.cg(i.b,52,h.d,!1,!0,a2),g.b,f,e,a2,d.x,F.Fp,new B.cha(n,t,m,j),j===J.aS(a0)-1,!1,!1,a2));++j}C.e.n(a4,A.a([l,new A.S(C.by,A.x(k,C.u,C.h,C.l),a2)],w))}}return A.d2(a4,a2,H.kC,a2,a2,!1,!1)},
$S:1468}
B.ch3.prototype={
$1(d){return d.y},
$S:215}
B.ch4.prototype={
$1(d){return C.f.u(d.b.toLowerCase(),this.a)},
$S:126}
B.ch5.prototype={
$1(d){return d.x>0},
$S:126}
B.ch6.prototype={
$1(d){return d.x>0},
$S:126}
B.ch7.prototype={
$0(){return A.a([],y.B)},
$S:502}
B.che.prototype={
$4$count(d,e,f,g){var x,w,v=null,u=e?$.ay:C.t,t=A.a2(19),s=y.u,r=A.a([A.h(d,v,v,v,v,A.aH(v,v,e?C.t:C.x,v,v,v,v,v,v,v,v,14,v,v,C.F,v,v,!0,v,v,v,v,v,v,v,v),v,v)],s)
if(g!=null&&g>0){x=e?C.t:C.x
w=A.a2(10)
C.e.n(r,A.a([C.bg,A.A(C.J,A.h(A.p(g),v,v,v,v,A.aH(v,v,e?$.ay:C.t,v,v,v,v,v,v,v,v,11,v,v,C.F,v,v,!0,v,v,v,v,v,v,v,v),v,v),C.r,v,C.lp,new A.Q(x,v,v,w,v,v,C.z),v,20,v,C.kD,v,v,v)],s))}return A.aO(A.A(v,A.N(r,C.u,C.h,C.I,0,v),C.r,v,v,new A.Q(u,v,v,t,v,v,C.z),v,38,v,C.cF,v,v,v),f,v)},
$3(d,e,f){return this.$4$count(d,e,f,null)},
$S:1469}
B.ch8.prototype={
$0(){var x=this.a
return x.p(new B.ch1(x))},
$S:0}
B.ch1.prototype={
$0(){return this.a.x=!1},
$S:0}
B.ch9.prototype={
$0(){var x=this.a
return x.p(new B.ch0(x))},
$S:0}
B.ch0.prototype={
$0(){return this.a.x=!0},
$S:0}
B.cha.prototype={
$0(){var x,w=this,v=w.b,u=w.c,t=v.h(0,u)
t.toString
x=w.d
t=J.i(t,x)
u=v.h(0,u)
u.toString
x=J.i(u,x)
return A.ae(w.a).ag("/partner-messages/"+t.a,x,y.q)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bz,[B.cMH,B.cMG,B.chb,B.ch3,B.ch4,B.ch5,B.ch6,B.che])
w(B.F7,A.dB)
w(B.aKZ,A.dx)
x(A.bM,[B.chg,B.chf,B.chd,B.ch2,B.ch7,B.ch8,B.ch1,B.ch9,B.ch0,B.cha])
w(B.chc,A.cL)})()
A.bt(b.typeUniverse,JSON.parse('{"F7":{"G":[],"e":[],"f":[]},"aKZ":{"Y":["F7"]}}'))
var y=(function rtii(){var x=A.B
return{m:x("ax<t<eD>>"),g:x("eD"),B:x("r<eD>"),u:x("r<e>"),p:x("t<eD>"),y:x("a5<c,@>"),x:x("dC"),e:x("v"),A:x("a5<c,@>?"),q:x("L?")}})();(function constants(){D.aEc=new E.a3V(C.Ge,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bLc=new A.lQ("Mensagens",null,!1,null,20,!1,null)
D.bLu=new A.Lq(C.a20,null)
D.bP6=new A.eV(0,null,0,0,null,null,D.bLu,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_a","d23",()=>A.ez(new B.cMH(),null,!1,null,null,y.p))})()};
(a=>{a["az1JNRTFNGf2tPBQ+rJjd4z1DI4="]=a.current})($__dart_deferred_initializers__);