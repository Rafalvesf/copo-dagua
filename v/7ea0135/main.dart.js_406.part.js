((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,H,B={cMH:function cMH(){},cMG:function cMG(){},
dvr(){return new B.F6(null)},
F6:function F6(d){this.a=d},
aKW:function aKW(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
chf:function chf(d){this.a=d},
che:function che(){},
chc:function chc(){},
chb:function chb(d){this.a=d},
ch1:function ch1(d){this.a=d},
cha:function cha(d,e,f){this.a=d
this.b=e
this.c=f},
ch2:function ch2(){},
ch3:function ch3(d){this.a=d},
ch4:function ch4(){},
ch5:function ch5(){},
ch6:function ch6(){},
chd:function chd(){},
ch7:function ch7(d){this.a=d},
ch0:function ch0(d){this.a=d},
ch8:function ch8(d){this.a=d},
ch_:function ch_(d){this.a=d},
ch9:function ch9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D,E,F,I,K
J=c[1]
A=c[0]
C=c[2]
G=c[148]
H=c[197]
B=a.updateHolder(c[36],B)
D=c[346]
E=c[80]
F=c[217]
I=c[119]
K=c[347]
B.F6.prototype={
P(){return new B.aKW(new A.aI(C.ao,$.ab()))}}
B.aKW.prototype={
ae(){this.aq()
this.w.am(0,new B.chf(this))},
m(){var x=this.w
x.a_$=$.ab()
x.X$=0
this.a7()},
t(d){var x=this,w=null,v=x.gS().F($.d25(),y.m),u=x.w,t=C.f.C(u.a.a),s=y.u
return A.cO(w,C.jw,new A.bA(C.av,w,C.aD,C.y,A.a([A.bF(!1,new A.nc(A.a([A.aG(w,A.aT(d,C.b5,y.x).w.r.b,w),D.bLi,new A.S(C.ek,new G.G3(u,"Pesquisar conversas",!0,w),w),F.a9q],s),A.hA(v,new B.cha(x,t.toLowerCase(),d),new B.chb(x),new B.chc(),!1,!0,!1),w),w,C.Y,!1),D.bPc],s),w),!0,w)}}
var z=a.updateTypes([])
B.cMH.prototype={
$1(d){return this.aGu(d)},
aGu(d){var x=0,w=A.n(y.p),v,u,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A.Cu(d)
t=$.P().b
t===$&&A.b()
s=J
x=3
return A.d(t.R("conversations").al(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").V("partner_id",u).cL(0,"last_message_at",!1),$async$$1)
case 3:v=s.dl(f,new B.cMG(),y.g).bx(0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1472}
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
r=A.Z(x.h(d,"id"))
q=A.Z(x.h(d,i))
p=A.Z(x.h(d,"partner_id"))
o=A.Z(x.h(d,i))
n=A.cZz(w,j)
m=A.w(x.h(d,"last_message"))
x=x.h(d,h)==null?j:A.d9(A.Z(x.h(d,h)))
l=A.w(v?j:J.i(w,"owner_id"))
k=A.zO(A.w(v?j:J.i(w,"event_type")))
v=v?j:J.i(w,"wedding_date")
return new A.eC(r,s,o,n,q,p,m,x,0,l,I.cIZ(k,A.cV(A.p(v==null?"":v))),C.j3)},
$S:1473}
B.chf.prototype={
$0(){return this.a.p(new B.che())},
$S:0}
B.che.prototype={
$0(){},
$S:0}
B.chc.prototype={
$0(){return C.f2},
$S:60}
B.chb.prototype={
$2(d,e){return new A.ji("N\xe3o foi poss\xedvel carregar.",new B.ch1(this.a),null)},
$S:52}
B.ch1.prototype={
$0(){return this.a.gS().ak($.d25())},
$S:0}
B.cha.prototype={
$1(a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=E.dg3(a5,new B.ch2()),a4=a1.b
if(a4.length===0)x=a3
else{w=A.a8(a3).i("a7<1>")
x=A.U(new A.a7(a3,new B.ch3(a4),w),w.i("z.E"))}if(a3.length===0)return D.aEg
if(x.length===0)return A.bZ(A.h('Sem conversas para "'+C.f.C(a1.a.w.a.a)+'".',a2,a2,a2,a2,a2,a2,a2),a2,a2)
v=new A.a7(a3,new B.ch4(),A.a8(a3).i("a7<1>")).gA(0)
a4=a1.a
if(a4.x){w=A.a8(x).i("a7<1>")
u=A.U(new A.a7(x,new B.ch5(),w),w.i("z.E"))}else u=x
t=A.E(y.e,y.p)
for(w=u.length,s=0;s<u.length;u.length===w||(0,A.I)(u),++s){r=u[s]
J.bo(t.bK(0,E.dg4(r.w),new B.ch6()),r)}q=new B.chd()
w=y.u
a4=A.a([new A.S(K.Nq,A.N(A.a([q.$3("Todas",!a4.x,new B.ch7(a4)),C.a9,q.$4$count("N\xe3o lidas",a4.x,new B.ch8(a4),v)],w),C.u,C.h,C.l,0,a2),a2)],w)
for(p=[0,1,2],o=p.length,n=a1.c,s=0;s<o;++s){m=p[s]
if(t.h(0,m)!=null){l=A.A(a2,A.h(C.FD[m],a2,a2,a2,a2,C.aH,a2,a2),C.r,a2,a2,F.Kw,a2,a2,F.Nu,C.hA,a2,a2,a2)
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
k.push(new E.a56(new A.cg(i.b,52,h.d,!1,!0,a2),g.b,f,e,a2,d.x,F.Fm,new B.ch9(n,t,m,j),j===J.aS(a0)-1,!1,!1,a2));++j}C.e.n(a4,A.a([l,new A.S(C.by,A.x(k,C.u,C.h,C.l),a2)],w))}}return A.cZ(a4,a2,H.kC,a2,a2,!1,!1)},
$S:1474}
B.ch2.prototype={
$1(d){return d.y},
$S:263}
B.ch3.prototype={
$1(d){return C.f.u(d.b.toLowerCase(),this.a)},
$S:126}
B.ch4.prototype={
$1(d){return d.x>0},
$S:126}
B.ch5.prototype={
$1(d){return d.x>0},
$S:126}
B.ch6.prototype={
$0(){return A.a([],y.B)},
$S:375}
B.chd.prototype={
$4$count(d,e,f,g){var x,w,v=null,u=e?$.ax:C.t,t=A.a2(19),s=y.u,r=A.a([A.h(d,v,v,v,v,A.aH(v,v,e?C.t:C.x,v,v,v,v,v,v,v,v,14,v,v,C.F,v,v,!0,v,v,v,v,v,v,v,v),v,v)],s)
if(g!=null&&g>0){x=e?C.t:C.x
w=A.a2(10)
C.e.n(r,A.a([C.bh,A.A(C.J,A.h(A.p(g),v,v,v,v,A.aH(v,v,e?$.ax:C.t,v,v,v,v,v,v,v,v,11,v,v,C.F,v,v,!0,v,v,v,v,v,v,v,v),v,v),C.r,v,C.lp,new A.Q(x,v,v,w,v,v,C.z),v,20,v,C.kD,v,v,v)],s))}return A.aO(A.A(v,A.N(r,C.u,C.h,C.I,0,v),C.r,v,v,new A.Q(u,v,v,t,v,v,C.z),v,38,v,C.cF,v,v,v),f,v)},
$3(d,e,f){return this.$4$count(d,e,f,null)},
$S:1475}
B.ch7.prototype={
$0(){var x=this.a
return x.p(new B.ch0(x))},
$S:0}
B.ch0.prototype={
$0(){return this.a.x=!1},
$S:0}
B.ch8.prototype={
$0(){var x=this.a
return x.p(new B.ch_(x))},
$S:0}
B.ch_.prototype={
$0(){return this.a.x=!0},
$S:0}
B.ch9.prototype={
$0(){var x,w=this,v=w.b,u=w.c,t=v.h(0,u)
t.toString
x=w.d
t=J.i(t,x)
u=v.h(0,u)
u.toString
x=J.i(u,x)
return A.ae(w.a).ag("/partner-messages/"+t.a,x,y.q)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bC,[B.cMH,B.cMG,B.cha,B.ch2,B.ch3,B.ch4,B.ch5,B.chd])
w(B.F6,A.dD)
w(B.aKW,A.dz)
x(A.bX,[B.chf,B.che,B.chc,B.ch1,B.ch6,B.ch7,B.ch0,B.ch8,B.ch_,B.ch9])
w(B.chb,A.cM)})()
A.bE(b.typeUniverse,JSON.parse('{"F6":{"G":[],"e":[],"f":[]},"aKW":{"a0":["F6"]}}'))
var y=(function rtii(){var x=A.C
return{m:x("ay<t<eC>>"),g:x("eC"),B:x("r<eC>"),u:x("r<e>"),p:x("t<eC>"),y:x("a5<c,@>"),x:x("dS"),e:x("v"),A:x("a5<c,@>?"),q:x("M?")}})();(function constants(){D.aEg=new E.a3W(C.Gb,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bLi=new A.ln("Mensagens",null,!1,null,20,!1,null)
D.bLA=new A.Lp(C.a2_,null)
D.bPc=new A.eV(0,null,0,0,null,null,D.bLA,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_g","d25",()=>A.ey(new B.cMH(),null,!1,null,null,y.p))})()};
(a=>{a["iyhT8jR1XAiAcjBbcl/ALSP5Dpk="]=a.current})($__dart_deferred_initializers__);