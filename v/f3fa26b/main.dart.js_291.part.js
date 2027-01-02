((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dOJ(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d6J(d){var x
A:{if(C.a7T===d){x="fotografia"
break A}if(C.HI===d){x="coment\xe1rio"
break A}if(C.HJ===d||C.t5===d){x="mensagem"
break A}x=null}return x},
wW(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wW=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a0(0,$.b9(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bM(null,new B.d_K(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wW)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aX9(d,i,j),$async$wW)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aWP(d,e,g,u),$async$wW)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wW,w)},
aX9(d,e,f){return B.dQJ(d,e,f)},
dQJ(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aX9=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bM(null,new B.cN7(e),!1,d,!0,!1,null,o),$async$aX9)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aG("report_content",A.S(["p_kind",B.dOJ(e),"p_target",f,"p_reason",n],o,q),q),$async$aX9)
case 8:s="Obrigado. A equipa vai rever esta "+B.d6J(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.P(y.q).f.a3(A.c2(null,null,null,null,null,D.x,null,A.f(s,null,null,null,null,null,null,null),null,D.U,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aX9,w)},
We:function We(d,e){this.a=d
this.b=e},
d_K:function d_K(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d_H:function d_H(d){this.a=d},
d_I:function d_I(d){this.a=d},
d_J:function d_J(d){this.a=d},
cN7:function cN7(d){this.a=d},
cN6:function cN6(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[157],B)
C=c[227]
E=c[270]
F=c[167]
G=c[414]
B.We.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.d_K.prototype={
$1(d){var x=this,w=null,v=A.a([A.jQ(!1,w,w,w,!0,w,w,w,!0,w,C.Q7,w,w,w,w,new B.d_H(d),!1,w,w,w,w,w,w,w,A.f("Denunciar "+B.d6J(x.a),w,w,w,w,C.c96,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jQ(!1,w,w,w,!0,w,w,w,!0,w,C.aEX,w,w,w,w,new B.d_I(d),!1,w,w,w,w,w,C.cc_,w,A.f("Bloquear "+x.d,w,w,w,w,D.h6,w,w),w,w,w))
v.push(A.jQ(!1,w,w,w,!0,w,w,w,!0,w,C.aEy,w,w,w,w,new B.d_J(d),!1,w,w,w,w,w,w,w,D.d4,w,w,w))
return A.bJ(!0,new A.M(D.cf,A.w(v,D.t,D.h,D.I),w),w,D.a3,!0)},
$S:29}
B.d_H.prototype={
$0(){return A.ak(this.a,!1).am("report")},
$S:0}
B.d_I.prototype={
$0(){return A.ak(this.a,!1).am("block")},
$S:0}
B.d_J.prototype={
$0(){return A.ak(this.a,!1).bo()},
$S:0}
B.cN7.prototype={
$1(d){var x,w,v=null,u=A.a([new A.M(C.auN,A.f("Porque queres denunciar esta "+B.d6J(this.a)+"?",v,v,v,v,E.abx,v,v),v),C.bNi],y.u)
for(x=0;x<6;++x){w=C.bwo[x]
u.push(A.jQ(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cN6(d,w),!1,v,v,v,v,v,v,v,A.f(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bJ(!0,new A.M(D.cf,A.w(u,D.B,D.h,D.I),v),v,D.a3,!0)},
$S:29}
B.cN6.prototype={
$0(){return A.ak(this.a,!1).am(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.We,A.fo)
w(A.bz,[B.d_K,B.cN7])
w(A.bQ,[B.d_H,B.d_I,B.d_J,B.cN6])})()
var y={e:A.D("cF"),u:A.D("r<e>"),w:A.D("c"),q:A.D("di"),b:A.D("@"),v:A.D("~")};(function constants(){var x=a.makeConstList
C.O7=new A.Z(0,0,0,2)
C.auN=new A.Z(20,8,20,4)
C.Q7=new A.aY(G.vX,null,D.hh,null,null,null)
C.aEy=new A.aY(D.hx,null,null,null,null,null)
C.aEX=new A.aY(D.ox,null,D.y,null,null,null)
C.bUK=new A.T("offensive","Ofensivo ou \xf3dio")
C.bTH=new A.T("harassment","Ass\xe9dio ou amea\xe7as")
C.bT5=new A.T("sexual","Conte\xfado sexual")
C.bUB=new A.T("violence","Viol\xeancia")
C.bUa=new A.T("spam","Spam ou burla")
C.bTD=new A.T("other","Outro motivo")
C.bwo=x([C.bUK,C.bTH,C.bT5,C.bUB,C.bUa,C.bTD],A.D("r<+(c,c)>"))
C.aua=new A.Z(20,0,20,6)
C.ci6=new A.C("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.lC,null,null,null,null,null,null,null)
C.bNi=new A.M(C.aua,C.ci6,null)
C.a7T=new B.We(0,"galleryPhoto")
C.HI=new B.We(1,"galleryComment")
C.HJ=new B.We(2,"groupMessage")
C.t5=new B.We(3,"message")
C.c96=new A.O(!0,D.hh,null,null,null,null,null,D.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.cc_=new A.C("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["hZpS+zM5TN8Jc1gGu/9Z3K/2eUE="]=a.current})($__dart_deferred_initializers__);