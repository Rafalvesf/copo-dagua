((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dUZ(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
dcd(d){var x
A:{if(C.a8p===d){x="fotografia"
break A}if(C.Ir===d){x="coment\xe1rio"
break A}if(C.Is===d||C.tp===d){x="mensagem"
break A}x=null}return x},
xv(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$xv=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a1(0,$.b8(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bN(null,new B.d5_(i,f,g,u),!1,d,!0,!1,null,y.w),$async$xv)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aZi(d,i,j),$async$xv)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aYY(d,e,g,u),$async$xv)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$xv,w)},
aZi(d,e,f){return B.dWZ(d,e,f)},
dWZ(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aZi=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bN(null,new B.cSf(e),!1,d,!0,!1,null,o),$async$aZi)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.R().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aI("report_content",A.S(["p_kind",B.dUZ(e),"p_target",f,"p_reason",n],o,q),q),$async$aZi)
case 8:s="Obrigado. A equipa vai rever esta "+B.dcd(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.R(y.q).f.a3(A.c5(null,null,null,null,null,D.x,null,A.f(s,null,null,null,null,null,null,null),null,D.W,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aZi,w)},
X6:function X6(d,e){this.a=d
this.b=e},
d5_:function d5_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d4X:function d4X(d){this.a=d},
d4Y:function d4Y(d){this.a=d},
d4Z:function d4Z(d){this.a=d},
cSf:function cSf(d){this.a=d},
cSe:function cSe(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[162],B)
C=c[234]
E=c[277]
F=c[172]
G=c[425]
B.X6.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.d5_.prototype={
$1(d){var x=this,w=null,v=A.a([A.jZ(!1,w,w,w,!0,w,w,w,!0,w,C.QP,w,w,w,w,new B.d4X(d),!1,w,w,w,w,w,w,w,A.f("Denunciar "+B.dcd(x.a),w,w,w,w,C.ca7,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jZ(!1,w,w,w,!0,w,w,w,!0,w,C.aFz,w,w,w,w,new B.d4Y(d),!1,w,w,w,w,w,C.cd0,w,A.f("Bloquear "+x.d,w,w,w,w,D.hb,w,w),w,w,w))
v.push(A.jZ(!1,w,w,w,!0,w,w,w,!0,w,C.aFb,w,w,w,w,new B.d4Z(d),!1,w,w,w,w,w,w,w,D.d8,w,w,w))
return A.bK(!0,new A.M(D.cf,A.w(v,D.t,D.h,D.I),w),w,D.a4,!0)},
$S:31}
B.d4X.prototype={
$0(){return A.ak(this.a,!1).am("report")},
$S:0}
B.d4Y.prototype={
$0(){return A.ak(this.a,!1).am("block")},
$S:0}
B.d4Z.prototype={
$0(){return A.ak(this.a,!1).bn()},
$S:0}
B.cSf.prototype={
$1(d){var x,w,v=null,u=A.a([new A.M(C.avo,A.f("Porque queres denunciar esta "+B.dcd(this.a)+"?",v,v,v,v,E.ac3,v,v),v),C.bO9],y.u)
for(x=0;x<6;++x){w=C.bx6[x]
u.push(A.jZ(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cSe(d,w),!1,v,v,v,v,v,v,v,A.f(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bK(!0,new A.M(D.cf,A.w(u,D.B,D.h,D.I),v),v,D.a4,!0)},
$S:31}
B.cSe.prototype={
$0(){return A.ak(this.a,!1).am(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.X6,A.fi)
w(A.bz,[B.d5_,B.cSf])
w(A.bQ,[B.d4X,B.d4Y,B.d4Z,B.cSe])})()
var y={e:A.B("cH"),u:A.B("r<e>"),w:A.B("c"),q:A.B("dm"),b:A.B("@"),v:A.B("~")};(function constants(){var x=a.makeConstList
C.ON=new A.a0(0,0,0,2)
C.avo=new A.a0(20,8,20,4)
C.QP=new A.b_(G.wg,null,D.hk,null,null,null)
C.aFb=new A.b_(D.hz,null,null,null,null,null)
C.aFz=new A.b_(D.oM,null,D.y,null,null,null)
C.bVE=new A.T("offensive","Ofensivo ou \xf3dio")
C.bUB=new A.T("harassment","Ass\xe9dio ou amea\xe7as")
C.bU0=new A.T("sexual","Conte\xfado sexual")
C.bVv=new A.T("violence","Viol\xeancia")
C.bV4=new A.T("spam","Spam ou burla")
C.bUx=new A.T("other","Outro motivo")
C.bx6=x([C.bVE,C.bUB,C.bU0,C.bVv,C.bV4,C.bUx],A.B("r<+(c,c)>"))
C.auN=new A.a0(20,0,20,6)
C.cj7=new A.D("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.lK,null,null,null,null,null,null,null)
C.bO9=new A.M(C.auN,C.cj7,null)
C.a8p=new B.X6(0,"galleryPhoto")
C.Ir=new B.X6(1,"galleryComment")
C.Is=new B.X6(2,"groupMessage")
C.tp=new B.X6(3,"message")
C.ca7=new A.P(!0,D.hk,null,null,null,null,null,D.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.cd0=new A.D("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["/CBJeNm3cU3t63BYVfzF1dcixCY="]=a.current})($__dart_deferred_initializers__);