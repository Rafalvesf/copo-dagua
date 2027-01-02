((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dNr(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d5y(d){var x
A:{if(C.a7w===d){x="fotografia"
break A}if(C.HD===d){x="coment\xe1rio"
break A}if(C.HE===d||C.t0===d){x="mensagem"
break A}x=null}return x},
wO(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wO=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a_(0,$.b8(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bM(null,new B.cZD(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wO)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aWT(d,i,j),$async$wO)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aWy(d,e,g,u),$async$wO)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wO,w)},
aWT(d,e,f){return B.dPr(d,e,f)},
dPr(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aWT=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bM(null,new B.cM1(e),!1,d,!0,!1,null,o),$async$aWT)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aG("report_content",A.S(["p_kind",B.dNr(e),"p_target",f,"p_reason",n],o,q),q),$async$aWT)
case 8:s="Obrigado. A equipa vai rever esta "+B.d5y(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.O(y.q).f.a3(A.c1(null,null,null,null,null,D.x,null,A.f(s,null,null,null,null,null,null,null),null,D.T,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aWT,w)},
W6:function W6(d,e){this.a=d
this.b=e},
cZD:function cZD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cZA:function cZA(d){this.a=d},
cZB:function cZB(d){this.a=d},
cZC:function cZC(d){this.a=d},
cM1:function cM1(d){this.a=d},
cM0:function cM0(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[157],B)
C=c[225]
E=c[267]
F=c[167]
G=c[410]
B.W6.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cZD.prototype={
$1(d){var x=this,w=null,v=A.a([A.jN(!1,w,w,w,!0,w,w,w,!0,w,C.PS,w,w,w,w,new B.cZA(d),!1,w,w,w,w,w,w,w,A.f("Denunciar "+B.d5y(x.a),w,w,w,w,C.c8u,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jN(!1,w,w,w,!0,w,w,w,!0,w,C.aEs,w,w,w,w,new B.cZB(d),!1,w,w,w,w,w,C.cbl,w,A.f("Bloquear "+x.d,w,w,w,w,D.h6,w,w),w,w,w))
v.push(A.jN(!1,w,w,w,!0,w,w,w,!0,w,C.aE3,w,w,w,w,new B.cZC(d),!1,w,w,w,w,w,w,w,D.d3,w,w,w))
return A.bK(!0,new A.N(D.cm,A.w(v,D.t,D.h,D.I),w),w,D.a2,!0)},
$S:30}
B.cZA.prototype={
$0(){return A.ao(this.a,!1).an("report")},
$S:0}
B.cZB.prototype={
$0(){return A.ao(this.a,!1).an("block")},
$S:0}
B.cZC.prototype={
$0(){return A.ao(this.a,!1).bt()},
$S:0}
B.cM1.prototype={
$1(d){var x,w,v=null,u=A.a([new A.N(C.aum,A.f("Porque queres denunciar esta "+B.d5y(this.a)+"?",v,v,v,v,E.abc,v,v),v),C.bMF],y.u)
for(x=0;x<6;++x){w=C.bvO[x]
u.push(A.jN(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cM0(d,w),!1,v,v,v,v,v,v,v,A.f(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bK(!0,new A.N(D.cm,A.w(u,D.C,D.h,D.I),v),v,D.a2,!0)},
$S:30}
B.cM0.prototype={
$0(){return A.ao(this.a,!1).an(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.W6,A.fs)
w(A.bA,[B.cZD,B.cM1])
w(A.bQ,[B.cZA,B.cZB,B.cZC,B.cM0])})()
var y={e:A.C("cM"),u:A.C("r<e>"),w:A.C("c"),q:A.C("dj"),b:A.C("@"),v:A.C("~")};(function constants(){var x=a.makeConstList
C.NS=new A.Y(0,0,0,2)
C.aum=new A.Y(20,8,20,4)
C.PS=new A.aY(G.vT,null,D.hh,null,null,null)
C.aE3=new A.aY(D.hy,null,null,null,null,null)
C.aEs=new A.aY(D.or,null,D.y,null,null,null)
C.bU7=new A.T("offensive","Ofensivo ou \xf3dio")
C.bT4=new A.T("harassment","Ass\xe9dio ou amea\xe7as")
C.bSt=new A.T("sexual","Conte\xfado sexual")
C.bTZ=new A.T("violence","Viol\xeancia")
C.bTy=new A.T("spam","Spam ou burla")
C.bT0=new A.T("other","Outro motivo")
C.bvO=x([C.bU7,C.bT4,C.bSt,C.bTZ,C.bTy,C.bT0],A.C("r<+(c,c)>"))
C.atI=new A.Y(20,0,20,6)
C.cho=new A.D("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.lx,null,null,null,null,null,null,null)
C.bMF=new A.N(C.atI,C.cho,null)
C.a7w=new B.W6(0,"galleryPhoto")
C.HD=new B.W6(1,"galleryComment")
C.HE=new B.W6(2,"groupMessage")
C.t0=new B.W6(3,"message")
C.c8u=new A.O(!0,D.hh,null,null,null,null,null,D.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.cbl=new A.D("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["0+jR9Hpmx0z9eBLDob1z+wQFYio="]=a.current})($__dart_deferred_initializers__);