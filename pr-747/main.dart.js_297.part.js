((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dwA(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
cSF(d){var x
A:{if(C.a66===d){x="fotografia"
break A}if(C.GD===d){x="coment\xe1rio"
break A}if(C.GE===d||C.rh===d){x="mensagem"
break A}x=null}return x},
vY(d,e,f,g,h,i,j){var x=0,w=A.m(y.v),v,u,t,s,r
var $async$vY=A.i(function(k,l){if(k===1)return A.j(l,w)
for(;;)switch(x){case 0:s=e.a0(0,$.b6(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bO(null,new B.cMh(i,f,g,u),!1,d,!0,!1,null,y.w),$async$vY)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aRS(d,i,j),$async$vY)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aRA(d,e,g,u),$async$vY)
case 9:case 8:case 1:return A.k(v,w)}})
return A.l($async$vY,w)},
aRS(d,e,f){return B.dyy(d,e,f)},
dyy(d,e,f){var x=0,w=A.m(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aRS=A.i(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bO(null,new B.czw(e),!1,d,!0,!1,null,o),$async$aRS)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.O().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aB("report_content",A.T(["p_kind",B.dwA(e),"p_target",f,"p_reason",n],o,q),q),$async$aRS)
case 8:s="Obrigado. A equipa vai rever esta "+B.cSF(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.P(y.q).f.a4(A.c5(null,null,null,null,null,D.y,null,A.f(s,null,null,null,null,null,null,null),null,D.T,null,null,null,null,null,null,null,null,null,null))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$aRS,w)},
U_:function U_(d,e){this.a=d
this.b=e},
cMh:function cMh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cMe:function cMe(d){this.a=d},
cMf:function cMf(d){this.a=d},
cMg:function cMg(d){this.a=d},
czw:function czw(d){this.a=d},
czv:function czv(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[156],B)
C=c[237]
E=c[276]
F=c[164]
G=c[415]
B.U_.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cMh.prototype={
$1(d){var x=this,w=null,v=A.a([A.j9(!1,w,w,w,!0,w,w,w,!0,w,C.Oy,w,w,w,w,new B.cMe(d),!1,w,w,w,w,w,w,w,A.f("Denunciar "+B.cSF(x.a),w,w,w,w,C.c4F,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.j9(!1,w,w,w,!0,w,w,w,!0,w,C.aCK,w,w,w,w,new B.cMf(d),!1,w,w,w,w,w,C.c7s,w,A.f("Bloquear "+x.d,w,w,w,w,D.hk,w,w),w,w,w))
v.push(A.j9(!1,w,w,w,!0,w,w,w,!0,w,C.aCm,w,w,w,w,new B.cMg(d),!1,w,w,w,w,w,w,w,D.cW,w,w,w))
return A.bE(!0,new A.P(D.ch,A.v(v,D.u,D.h,D.J),w),w,D.Z,!0)},
$S:31}
B.cMe.prototype={
$0(){return A.al(this.a,!1).an("report")},
$S:0}
B.cMf.prototype={
$0(){return A.al(this.a,!1).an("block")},
$S:0}
B.cMg.prototype={
$0(){return A.al(this.a,!1).bv()},
$S:0}
B.czw.prototype={
$1(d){var x,w,v=null,u=A.a([new A.P(C.asF,A.f("Porque queres denunciar esta "+B.cSF(this.a)+"?",v,v,v,v,E.a9F,v,v),v),C.bKn],y.u)
for(x=0;x<6;++x){w=C.btS[x]
u.push(A.j9(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.czv(d,w),!1,v,v,v,v,v,v,v,A.f(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bE(!0,new A.P(D.ch,A.v(u,D.E,D.h,D.J),v),v,D.Z,!0)},
$S:31}
B.czv.prototype={
$0(){return A.al(this.a,!1).an(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.U_,A.fe)
w(A.br,[B.cMh,B.czw])
w(A.bR,[B.cMe,B.cMf,B.cMg,B.czv])})()
var y={e:A.z("cD"),u:A.z("q<e>"),w:A.z("c"),q:A.z("dj"),b:A.z("@"),v:A.z("~")};(function constants(){var x=a.makeConstList
C.My=new A.a_(0,0,0,2)
C.asF=new A.a_(20,8,20,4)
C.Oy=new A.aY(G.v6,null,D.fS,null,null,null)
C.aCm=new A.aY(D.h8,null,null,null,null,null)
C.aCK=new A.aY(D.nK,null,D.x,null,null,null)
C.bRf=new A.Y("offensive","Ofensivo ou \xf3dio")
C.bQq=new A.Y("harassment","Ass\xe9dio ou amea\xe7as")
C.bPY=new A.Y("sexual","Conte\xfado sexual")
C.bR8=new A.Y("violence","Viol\xeancia")
C.bQN=new A.Y("spam","Spam ou burla")
C.bQp=new A.Y("other","Outro motivo")
C.btS=x([C.bRf,C.bQq,C.bPY,C.bR8,C.bQN,C.bQp],A.z("q<+(c,c)>"))
C.as2=new A.a_(20,0,20,6)
C.cdb=new A.C("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.k5,null,null,null,null,null,null,null)
C.bKn=new A.P(C.as2,C.cdb,null)
C.a66=new B.U_(0,"galleryPhoto")
C.GD=new B.U_(1,"galleryComment")
C.GE=new B.U_(2,"groupMessage")
C.rh=new B.U_(3,"message")
C.c4F=new A.N(!0,D.fS,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.c7s=new A.C("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["Y4rBkN0T+oAPj9VEOQvFxZBFpz0="]=a.current})($__dart_deferred_initializers__);