((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,E,B={
e4z(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
dlJ(d){var x
A:{if(C.a9p===d){x="fotografia"
break A}if(C.J7===d){x="coment\xe1rio"
break A}if(C.J8===d||C.tY===d){x="mensagem"
break A}x=null}return x},
xU(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$xU=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.X(0,$.bb(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.C(h).length===0?"esta pessoa":D.f.C(h)
x=3
return A.d(A.bB(null,new B.deo(i,f,g,u),!1,d,!0,!1,null,y.w),$async$xU)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.b0s(d,i,j),$async$xU)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(G.b05(d,e,g,u),$async$xU)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$xU,w)},
b0s(d,e,f){return B.e6z(d,e,f)},
e6z(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$b0s=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bB(null,new B.d_I(e),!1,d,!0,!1,null,o),$async$b0s)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.O().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aD("report_content",A.U(["p_kind",B.e4z(e),"p_target",f,"p_reason",n],o,q),q),$async$b0s)
case 8:s="Obrigado. A equipa vai rever esta "+B.dlJ(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.S(y.q).f.a2(A.c4(null,null,null,null,null,D.x,null,A.f(s,null,null,null,null,null,null,null,null),null,D.W,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$b0s,w)},
Y_:function Y_(d,e){this.a=d
this.b=e},
deo:function deo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
del:function del(d){this.a=d},
dem:function dem(d){this.a=d},
den:function den(d){this.a=d},
d_I:function d_I(d){this.a=d},
d_H:function d_H(d,e){this.a=d
this.b=e}},C,F,G
A=c[0]
D=c[2]
E=c[470]
B=a.updateHolder(c[178],B)
C=c[260]
F=c[303]
G=c[188]
B.Y_.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.deo.prototype={
$1(d){var x=this,w=null,v=A.a([A.k8(!1,w,w,w,!0,w,w,w,!0,w,C.RD,w,w,w,w,new B.del(d),!1,w,w,w,w,w,w,w,A.f("Denunciar "+B.dlJ(x.a),w,w,w,w,w,C.ccX,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.k8(!1,w,w,w,!0,w,w,w,!0,w,C.aH0,w,w,w,w,new B.dem(d),!1,w,w,w,w,w,C.cfY,w,A.f("Bloquear "+x.d,w,w,w,w,w,D.hw,w,w),w,w,w))
v.push(A.k8(!1,w,w,w,!0,w,w,w,!0,w,C.aGF,w,w,w,w,new B.den(d),!1,w,w,w,w,w,w,w,D.dm,w,w,w))
return A.bN(!0,new A.I(D.bZ,A.w(v,D.r,w,D.h,D.I),w),w,D.a5,!0)},
$S:28}
B.del.prototype={
$0(){return A.ah(this.a,!1).ag("report")},
$S:0}
B.dem.prototype={
$0(){return A.ah(this.a,!1).ag("block")},
$S:0}
B.den.prototype={
$0(){return A.ah(this.a,!1).bd()},
$S:0}
B.d_I.prototype={
$1(d){var x,w,v=null,u=A.a([new A.I(C.awI,A.f("Porque queres denunciar esta "+B.dlJ(this.a)+"?",v,v,v,v,v,F.ad6,v,v),v),C.bQu],y.u)
for(x=0;x<6;++x){w=C.byO[x]
u.push(A.k8(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.d_H(d,w),!1,v,v,v,v,v,v,v,A.f(w.b,v,v,v,v,v,v,v,v),v,v,v))}return A.bN(!0,new A.I(D.bZ,A.w(u,D.B,v,D.h,D.I),v),v,D.a5,!0)},
$S:28}
B.d_H.prototype={
$0(){return A.ah(this.a,!1).ag(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Y_,A.ff)
w(A.bt,[B.deo,B.d_I])
w(A.bO,[B.del,B.dem,B.den,B.d_H])})()
var y={e:A.B("cK"),u:A.B("p<e>"),w:A.B("c"),q:A.B("di"),b:A.B("@"),v:A.B("~")};(function constants(){var x=a.makeConstList
C.Px=new A.Z(0,0,0,2)
C.awI=new A.Z(20,8,20,4)
C.RD=new A.b0(E.wV,null,D.hF,null,null,null)
C.aGF=new A.b0(D.hh,null,null,null,null,null)
C.aH0=new A.b0(D.p5,null,D.z,null,null,null)
C.bY6=new A.S("offensive","Ofensivo ou \xf3dio")
C.bX0=new A.S("harassment","Ass\xe9dio ou amea\xe7as")
C.bWp=new A.S("sexual","Conte\xfado sexual")
C.bXX=new A.S("violence","Viol\xeancia")
C.bXv=new A.S("spam","Spam ou burla")
C.bWX=new A.S("other","Outro motivo")
C.byO=x([C.bY6,C.bX0,C.bWp,C.bXX,C.bXv,C.bWX],A.B("p<+(c,c)>"))
C.aw5=new A.Z(20,0,20,6)
C.cmS=new A.A("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.cu,null,null,null,null,null,null,null)
C.bQu=new A.I(C.aw5,C.cmS,null)
C.a9p=new B.Y_(0,"galleryPhoto")
C.J7=new B.Y_(1,"galleryComment")
C.J8=new B.Y_(2,"groupMessage")
C.tY=new B.Y_(3,"message")
C.ccX=new A.Q(!0,D.hF,null,null,null,null,null,D.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.cfY=new A.A("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["nyp680lhQoxnl4yry2Qmsfr5b20="]=a.current})($__dart_deferred_initializers__);