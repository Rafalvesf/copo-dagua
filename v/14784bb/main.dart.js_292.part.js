((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dHm(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d_O(d){var x
A:{if(C.a6Q===d){x="fotografia"
break A}if(C.GZ===d){x="coment\xe1rio"
break A}if(C.H_===d||C.rv===d){x="mensagem"
break A}x=null}return x},
wy(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wy=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a_(0,$.bc(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bO(null,new B.cU2(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wy)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aV8(d,i,j),$async$wy)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aUP(d,e,g,u),$async$wy)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wy,w)},
aV8(d,e,f){return B.dJk(d,e,f)},
dJk(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aV8=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bO(null,new B.cH0(e),!1,d,!0,!1,null,o),$async$aV8)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aE("report_content",A.R(["p_kind",B.dHm(e),"p_target",f,"p_reason",n],o,q),q),$async$aV8)
case 8:s="Obrigado. A equipa vai rever esta "+B.d_O(e)+" em menos de 24 horas."
u=2
x=7
break
case 5:u=4
m=t.pop()
s="N\xe3o foi poss\xedvel enviar a den\xfancia. Tenta outra vez."
x=7
break
case 4:x=2
break
case 7:if(d.e!=null)d.O(y.q).f.a3(A.c6(null,null,null,null,null,D.x,null,A.h(s,null,null,null,null,null,null,null),null,D.T,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aV8,w)},
Vs:function Vs(d,e){this.a=d
this.b=e},
cU2:function cU2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cU_:function cU_(d){this.a=d},
cU0:function cU0(d){this.a=d},
cU1:function cU1(d){this.a=d},
cH0:function cH0(d){this.a=d},
cH_:function cH_(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[154],B)
C=c[230]
E=c[265]
F=c[162]
G=c[404]
B.Vs.prototype={
I(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cU2.prototype={
$1(d){var x=this,w=null,v=A.a([A.jo(!1,w,w,w,!0,w,w,w,!0,w,C.Pd,w,w,w,w,new B.cU_(d),!1,w,w,w,w,w,w,w,A.h("Denunciar "+B.d_O(x.a),w,w,w,w,C.c65,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jo(!1,w,w,w,!0,w,w,w,!0,w,C.aDs,w,w,w,w,new B.cU0(d),!1,w,w,w,w,w,C.c8T,w,A.h("Bloquear "+x.d,w,w,w,w,D.fV,w,w),w,w,w))
v.push(A.jo(!1,w,w,w,!0,w,w,w,!0,w,C.aD3,w,w,w,w,new B.cU1(d),!1,w,w,w,w,w,w,w,D.cY,w,w,w))
return A.bF(!0,new A.P(D.cv,A.w(v,D.u,D.h,D.I),w),w,D.Y,!0)},
$S:29}
B.cU_.prototype={
$0(){return A.ao(this.a,!1).ap("report")},
$S:0}
B.cU0.prototype={
$0(){return A.ao(this.a,!1).ap("block")},
$S:0}
B.cU1.prototype={
$0(){return A.ao(this.a,!1).bu()},
$S:0}
B.cH0.prototype={
$1(d){var x,w,v=null,u=A.a([new A.P(C.atl,A.h("Porque queres denunciar esta "+B.d_O(this.a)+"?",v,v,v,v,E.aaq,v,v),v),C.bLm],y.u)
for(x=0;x<6;++x){w=C.bux[x]
u.push(A.jo(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cH_(d,w),!1,v,v,v,v,v,v,v,A.h(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bF(!0,new A.P(D.cv,A.w(u,D.E,D.h,D.I),v),v,D.Y,!0)},
$S:29}
B.cH_.prototype={
$0(){return A.ao(this.a,!1).ap(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Vs,A.fi)
w(A.bx,[B.cU2,B.cH0])
w(A.bS,[B.cU_,B.cU0,B.cU1,B.cH_])})()
var y={e:A.C("cH"),u:A.C("r<e>"),w:A.C("c"),q:A.C("dj"),b:A.C("@"),v:A.C("~")};(function constants(){var x=a.makeConstList
C.N5=new A.Z(0,0,0,2)
C.atl=new A.Z(20,8,20,4)
C.Pd=new A.b0(G.vr,null,D.h1,null,null,null)
C.aD3=new A.b0(D.he,null,null,null,null,null)
C.aDs=new A.b0(D.o_,null,D.y,null,null,null)
C.bSs=new A.W("offensive","Ofensivo ou \xf3dio")
C.bRC=new A.W("harassment","Ass\xe9dio ou amea\xe7as")
C.bR2=new A.W("sexual","Conte\xfado sexual")
C.bSl=new A.W("violence","Viol\xeancia")
C.bRZ=new A.W("spam","Spam ou burla")
C.bRz=new A.W("other","Outro motivo")
C.bux=x([C.bSs,C.bRC,C.bR2,C.bSl,C.bRZ,C.bRz],A.C("r<+(c,c)>"))
C.asK=new A.Z(20,0,20,6)
C.ceE=new A.E("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.l9,null,null,null,null,null,null,null)
C.bLm=new A.P(C.asK,C.ceE,null)
C.a6Q=new B.Vs(0,"galleryPhoto")
C.GZ=new B.Vs(1,"galleryComment")
C.H_=new B.Vs(2,"groupMessage")
C.rv=new B.Vs(3,"message")
C.c65=new A.O(!0,D.h1,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.c8T=new A.E("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["TlanyFew0nNSgsUbh/4F+FlTjSo="]=a.current})($__dart_deferred_initializers__);