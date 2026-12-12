((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dGh(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
cZU(d){var x
A:{if(C.a6S===d){x="fotografia"
break A}if(C.H1===d){x="coment\xe1rio"
break A}if(C.H2===d||C.ru===d){x="mensagem"
break A}x=null}return x},
wx(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wx=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a0(0,$.bc(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.C(h).length===0?"esta pessoa":D.f.C(h)
x=3
return A.d(A.bO(null,new B.cT6(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wx)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aV1(d,i,j),$async$wx)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.al3(d,e,g,u),$async$wx)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wx,w)},
aV1(d,e,f){return B.dIf(d,e,f)},
dIf(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aV1=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bO(null,new B.cGh(e),!1,d,!0,!1,null,o),$async$aV1)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.P().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aF("report_content",A.R(["p_kind",B.dGh(e),"p_target",f,"p_reason",n],o,q),q),$async$aV1)
case 8:s="Obrigado. A equipa vai rever esta "+B.cZU(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.O(y.q).f.a4(A.c7(null,null,null,null,null,D.y,null,A.h(s,null,null,null,null,null,null,null),null,D.U,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aV1,w)},
Vo:function Vo(d,e){this.a=d
this.b=e},
cT6:function cT6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cT3:function cT3(d){this.a=d},
cT4:function cT4(d){this.a=d},
cT5:function cT5(d){this.a=d},
cGh:function cGh(d){this.a=d},
cGg:function cGg(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[155],B)
C=c[237]
E=c[275]
F=c[162]
G=c[413]
B.Vo.prototype={
I(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cT6.prototype={
$1(d){var x=this,w=null,v=A.a([A.jo(!1,w,w,w,!0,w,w,w,!0,w,C.Ph,w,w,w,w,new B.cT3(d),!1,w,w,w,w,w,w,w,A.h("Denunciar "+B.cZU(x.a),w,w,w,w,C.c5j,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jo(!1,w,w,w,!0,w,w,w,!0,w,C.aDl,w,w,w,w,new B.cT4(d),!1,w,w,w,w,w,C.c86,w,A.h("Bloquear "+x.d,w,w,w,w,D.hW,w,w),w,w,w))
v.push(A.jo(!1,w,w,w,!0,w,w,w,!0,w,C.aD5,w,w,w,w,new B.cT5(d),!1,w,w,w,w,w,w,w,D.d1,w,w,w))
return A.bF(!0,new A.S(D.cm,A.x(v,D.u,D.h,D.I),w),w,D.Y,!0)},
$S:33}
B.cT3.prototype={
$0(){return A.an(this.a,!1).ao("report")},
$S:0}
B.cT4.prototype={
$0(){return A.an(this.a,!1).ao("block")},
$S:0}
B.cT5.prototype={
$0(){return A.an(this.a,!1).by()},
$S:0}
B.cGh.prototype={
$1(d){var x,w,v=null,u=A.a([new A.S(C.ato,A.h("Porque queres denunciar esta "+B.cZU(this.a)+"?",v,v,v,v,E.aaq,v,v),v),C.bKY],y.u)
for(x=0;x<6;++x){w=C.bur[x]
u.push(A.jo(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cGg(d,w),!1,v,v,v,v,v,v,v,A.h(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bF(!0,new A.S(D.cm,A.x(u,D.E,D.h,D.I),v),v,D.Y,!0)},
$S:33}
B.cGg.prototype={
$0(){return A.an(this.a,!1).ao(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Vo,A.fj)
w(A.bt,[B.cT6,B.cGh])
w(A.bT,[B.cT3,B.cT4,B.cT5,B.cGg])})()
var y={e:A.B("cH"),u:A.B("r<e>"),w:A.B("c"),q:A.B("dj"),b:A.B("@"),v:A.B("~")};(function constants(){var x=a.makeConstList
C.N5=new A.a2(0,0,0,2)
C.ato=new A.a2(20,8,20,4)
C.Ph=new A.b8(G.vo,null,D.fX,null,null,null)
C.aD5=new A.b8(D.hb,null,null,null,null,null)
C.aDl=new A.b8(D.nV,null,D.x,null,null,null)
C.bRT=new A.Y("offensive","Ofensivo ou \xf3dio")
C.bR3=new A.Y("harassment","Ass\xe9dio ou amea\xe7as")
C.bQB=new A.Y("sexual","Conte\xfado sexual")
C.bRM=new A.Y("violence","Viol\xeancia")
C.bRq=new A.Y("spam","Spam ou burla")
C.bR2=new A.Y("other","Outro motivo")
C.bur=x([C.bRT,C.bR3,C.bQB,C.bRM,C.bRq,C.bR2],A.B("r<+(c,c)>"))
C.asQ=new A.a2(20,0,20,6)
C.cdN=new A.F("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.kf,null,null,null,null,null,null,null)
C.bKY=new A.S(C.asQ,C.cdN,null)
C.a6S=new B.Vo(0,"galleryPhoto")
C.H1=new B.Vo(1,"galleryComment")
C.H2=new B.Vo(2,"groupMessage")
C.ru=new B.Vo(3,"message")
C.c5j=new A.O(!0,D.fX,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.c86=new A.F("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["QS+PKOKBph8GtG3ULNXUILeszpI="]=a.current})($__dart_deferred_initializers__);