((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,E,B={
e4r(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
dlB(d){var x
A:{if(C.a9l===d){x="fotografia"
break A}if(C.J5===d){x="coment\xe1rio"
break A}if(C.J6===d||C.tY===d){x="mensagem"
break A}x=null}return x},
xU(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$xU=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.X(0,$.bb(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.C(h).length===0?"esta pessoa":D.f.C(h)
x=3
return A.d(A.bA(null,new B.deg(i,f,g,u),!1,d,!0,!1,null,y.w),$async$xU)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.b0o(d,i,j),$async$xU)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(G.b01(d,e,g,u),$async$xU)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$xU,w)},
b0o(d,e,f){return B.e6r(d,e,f)},
e6r(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$b0o=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bA(null,new B.d_A(e),!1,d,!0,!1,null,o),$async$b0o)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.O().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aD("report_content",A.U(["p_kind",B.e4r(e),"p_target",f,"p_reason",n],o,q),q),$async$b0o)
case 8:s="Obrigado. A equipa vai rever esta "+B.dlB(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.S(y.q).f.a2(A.c4(null,null,null,null,null,D.y,null,A.f(s,null,null,null,null,null,null,null,null),null,D.W,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$b0o,w)},
XY:function XY(d,e){this.a=d
this.b=e},
deg:function deg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ded:function ded(d){this.a=d},
dee:function dee(d){this.a=d},
def:function def(d){this.a=d},
d_A:function d_A(d){this.a=d},
d_z:function d_z(d,e){this.a=d
this.b=e}},C,F,G
A=c[0]
D=c[2]
E=c[470]
B=a.updateHolder(c[178],B)
C=c[260]
F=c[303]
G=c[188]
B.XY.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.deg.prototype={
$1(d){var x=this,w=null,v=A.a([A.k7(!1,w,w,w,!0,w,w,w,!0,w,C.RB,w,w,w,w,new B.ded(d),!1,w,w,w,w,w,w,w,A.f("Denunciar "+B.dlB(x.a),w,w,w,w,w,C.ccQ,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.k7(!1,w,w,w,!0,w,w,w,!0,w,C.aGW,w,w,w,w,new B.dee(d),!1,w,w,w,w,w,C.cfQ,w,A.f("Bloquear "+x.d,w,w,w,w,w,D.hw,w,w),w,w,w))
v.push(A.k7(!1,w,w,w,!0,w,w,w,!0,w,C.aGA,w,w,w,w,new B.def(d),!1,w,w,w,w,w,w,w,D.dm,w,w,w))
return A.bN(!0,new A.I(D.bZ,A.x(v,D.r,w,D.h,D.I),w),w,D.a5,!0)},
$S:27}
B.ded.prototype={
$0(){return A.ah(this.a,!1).ag("report")},
$S:0}
B.dee.prototype={
$0(){return A.ah(this.a,!1).ag("block")},
$S:0}
B.def.prototype={
$0(){return A.ah(this.a,!1).bd()},
$S:0}
B.d_A.prototype={
$1(d){var x,w,v=null,u=A.a([new A.I(C.awC,A.f("Porque queres denunciar esta "+B.dlB(this.a)+"?",v,v,v,v,v,F.ad2,v,v),v),C.bQp],y.u)
for(x=0;x<6;++x){w=C.byJ[x]
u.push(A.k7(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.d_z(d,w),!1,v,v,v,v,v,v,v,A.f(w.b,v,v,v,v,v,v,v,v),v,v,v))}return A.bN(!0,new A.I(D.bZ,A.x(u,D.B,v,D.h,D.I),v),v,D.a5,!0)},
$S:27}
B.d_z.prototype={
$0(){return A.ah(this.a,!1).ag(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.XY,A.ff)
w(A.bs,[B.deg,B.d_A])
w(A.bO,[B.ded,B.dee,B.def,B.d_z])})()
var y={e:A.B("cK"),u:A.B("p<e>"),w:A.B("c"),q:A.B("dh"),b:A.B("@"),v:A.B("~")};(function constants(){var x=a.makeConstList
C.Pv=new A.Z(0,0,0,2)
C.awC=new A.Z(20,8,20,4)
C.RB=new A.b0(E.wU,null,D.hF,null,null,null)
C.aGA=new A.b0(D.hh,null,null,null,null,null)
C.aGW=new A.b0(D.p3,null,D.z,null,null,null)
C.bY1=new A.S("offensive","Ofensivo ou \xf3dio")
C.bWW=new A.S("harassment","Ass\xe9dio ou amea\xe7as")
C.bWk=new A.S("sexual","Conte\xfado sexual")
C.bXS=new A.S("violence","Viol\xeancia")
C.bXq=new A.S("spam","Spam ou burla")
C.bWS=new A.S("other","Outro motivo")
C.byJ=x([C.bY1,C.bWW,C.bWk,C.bXS,C.bXq,C.bWS],A.B("p<+(c,c)>"))
C.aw_=new A.Z(20,0,20,6)
C.cmL=new A.A("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.cu,null,null,null,null,null,null,null)
C.bQp=new A.I(C.aw_,C.cmL,null)
C.a9l=new B.XY(0,"galleryPhoto")
C.J5=new B.XY(1,"galleryComment")
C.J6=new B.XY(2,"groupMessage")
C.tY=new B.XY(3,"message")
C.ccQ=new A.R(!0,D.hF,null,null,null,null,null,D.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.cfQ=new A.A("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["N1FFroeAI5Z6xqbDKiky0+8PQBs="]=a.current})($__dart_deferred_initializers__);