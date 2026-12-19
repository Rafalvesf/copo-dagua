((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dGf(d){var x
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
A:{if(C.a6Q===d){x="fotografia"
break A}if(C.H1===d){x="coment\xe1rio"
break A}if(C.H2===d||C.ru===d){x="mensagem"
break A}x=null}return x},
wy(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wy=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a0(0,$.bc(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.C(h).length===0?"esta pessoa":D.f.C(h)
x=3
return A.d(A.bR(null,new B.cT6(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wy)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aV2(d,i,j),$async$wy)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.al2(d,e,g,u),$async$wy)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wy,w)},
aV2(d,e,f){return B.dId(d,e,f)},
dId(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aV2=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bR(null,new B.cGg(e),!1,d,!0,!1,null,o),$async$aV2)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.P().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aF("report_content",A.R(["p_kind",B.dGf(e),"p_target",f,"p_reason",n],o,q),q),$async$aV2)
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
return A.m($async$aV2,w)},
Vn:function Vn(d,e){this.a=d
this.b=e},
cT6:function cT6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cT3:function cT3(d){this.a=d},
cT4:function cT4(d){this.a=d},
cT5:function cT5(d){this.a=d},
cGg:function cGg(d){this.a=d},
cGf:function cGf(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[151],B)
C=c[229]
E=c[265]
F=c[158]
G=c[398]
B.Vn.prototype={
I(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cT6.prototype={
$1(d){var x=this,w=null,v=A.a([A.jo(!1,w,w,w,!0,w,w,w,!0,w,C.Pe,w,w,w,w,new B.cT3(d),!1,w,w,w,w,w,w,w,A.h("Denunciar "+B.cZU(x.a),w,w,w,w,C.c5t,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jo(!1,w,w,w,!0,w,w,w,!0,w,C.aDp,w,w,w,w,new B.cT4(d),!1,w,w,w,w,w,C.c8h,w,A.h("Bloquear "+x.d,w,w,w,w,D.hW,w,w),w,w,w))
v.push(A.jo(!1,w,w,w,!0,w,w,w,!0,w,C.aD9,w,w,w,w,new B.cT5(d),!1,w,w,w,w,w,w,w,D.d3,w,w,w))
return A.bF(!0,new A.S(D.cm,A.x(v,D.u,D.h,D.I),w),w,D.Y,!0)},
$S:32}
B.cT3.prototype={
$0(){return A.an(this.a,!1).ao("report")},
$S:0}
B.cT4.prototype={
$0(){return A.an(this.a,!1).ao("block")},
$S:0}
B.cT5.prototype={
$0(){return A.an(this.a,!1).by()},
$S:0}
B.cGg.prototype={
$1(d){var x,w,v=null,u=A.a([new A.S(C.atr,A.h("Porque queres denunciar esta "+B.cZU(this.a)+"?",v,v,v,v,E.aaq,v,v),v),C.bL5],y.u)
for(x=0;x<6;++x){w=C.buw[x]
u.push(A.jo(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cGf(d,w),!1,v,v,v,v,v,v,v,A.h(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bF(!0,new A.S(D.cm,A.x(u,D.E,D.h,D.I),v),v,D.Y,!0)},
$S:32}
B.cGf.prototype={
$0(){return A.an(this.a,!1).ao(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Vn,A.fj)
w(A.bC,[B.cT6,B.cGg])
w(A.bX,[B.cT3,B.cT4,B.cT5,B.cGf])})()
var y={e:A.C("cL"),u:A.C("r<e>"),w:A.C("c"),q:A.C("dq"),b:A.C("@"),v:A.C("~")};(function constants(){var x=a.makeConstList
C.N3=new A.a2(0,0,0,2)
C.atr=new A.a2(20,8,20,4)
C.Pe=new A.b8(G.vn,null,D.fX,null,null,null)
C.aD9=new A.b8(D.ha,null,null,null,null,null)
C.aDp=new A.b8(D.nT,null,D.x,null,null,null)
C.bS_=new A.Y("offensive","Ofensivo ou \xf3dio")
C.bRa=new A.Y("harassment","Ass\xe9dio ou amea\xe7as")
C.bQI=new A.Y("sexual","Conte\xfado sexual")
C.bRT=new A.Y("violence","Viol\xeancia")
C.bRx=new A.Y("spam","Spam ou burla")
C.bR9=new A.Y("other","Outro motivo")
C.buw=x([C.bS_,C.bRa,C.bQI,C.bRT,C.bRx,C.bR9],A.C("r<+(c,c)>"))
C.asT=new A.a2(20,0,20,6)
C.cdX=new A.F("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.kf,null,null,null,null,null,null,null)
C.bL5=new A.S(C.asT,C.cdX,null)
C.a6Q=new B.Vn(0,"galleryPhoto")
C.H1=new B.Vn(1,"galleryComment")
C.H2=new B.Vn(2,"groupMessage")
C.ru=new B.Vn(3,"message")
C.c5t=new A.O(!0,D.fX,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.c8h=new A.F("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["euaqnAWv+3X6hfxQ4vbA15kHsyw="]=a.current})($__dart_deferred_initializers__);