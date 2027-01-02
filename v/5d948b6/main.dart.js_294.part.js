((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dOG(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d6I(d){var x
A:{if(C.a7U===d){x="fotografia"
break A}if(C.HL===d){x="coment\xe1rio"
break A}if(C.HM===d||C.t9===d){x="mensagem"
break A}x=null}return x},
wX(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wX=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a_(0,$.b8(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bM(null,new B.d_I(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wX)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aX5(d,i,j),$async$wX)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aWL(d,e,g,u),$async$wX)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wX,w)},
aX5(d,e,f){return B.dQG(d,e,f)},
dQG(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aX5=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bM(null,new B.cN3(e),!1,d,!0,!1,null,o),$async$aX5)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aF("report_content",A.S(["p_kind",B.dOG(e),"p_target",f,"p_reason",n],o,q),q),$async$aX5)
case 8:s="Obrigado. A equipa vai rever esta "+B.d6I(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.R(y.q).f.a3(A.c1(null,null,null,null,null,D.x,null,A.f(s,null,null,null,null,null,null,null),null,D.V,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aX5,w)},
We:function We(d,e){this.a=d
this.b=e},
d_I:function d_I(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d_F:function d_F(d){this.a=d},
d_G:function d_G(d){this.a=d},
d_H:function d_H(d){this.a=d},
cN3:function cN3(d){this.a=d},
cN2:function cN2(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[160],B)
C=c[231]
E=c[274]
F=c[171]
G=c[420]
B.We.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.d_I.prototype={
$1(d){var x=this,w=null,v=A.a([A.jR(!1,w,w,w,!0,w,w,w,!0,w,C.Qa,w,w,w,w,new B.d_F(d),!1,w,w,w,w,w,w,w,A.f("Denunciar "+B.d6I(x.a),w,w,w,w,C.c94,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jR(!1,w,w,w,!0,w,w,w,!0,w,C.aEV,w,w,w,w,new B.d_G(d),!1,w,w,w,w,w,C.cbY,w,A.f("Bloquear "+x.d,w,w,w,w,D.h7,w,w),w,w,w))
v.push(A.jR(!1,w,w,w,!0,w,w,w,!0,w,C.aEw,w,w,w,w,new B.d_H(d),!1,w,w,w,w,w,w,w,D.d4,w,w,w))
return A.bK(!0,new A.M(D.cf,A.w(v,D.t,D.h,D.I),w),w,D.a3,!0)},
$S:31}
B.d_F.prototype={
$0(){return A.ak(this.a,!1).al("report")},
$S:0}
B.d_G.prototype={
$0(){return A.ak(this.a,!1).al("block")},
$S:0}
B.d_H.prototype={
$0(){return A.ak(this.a,!1).bn()},
$S:0}
B.cN3.prototype={
$1(d){var x,w,v=null,u=A.a([new A.M(C.auM,A.f("Porque queres denunciar esta "+B.d6I(this.a)+"?",v,v,v,v,E.abx,v,v),v),C.bNh],y.u)
for(x=0;x<6;++x){w=C.bwn[x]
u.push(A.jR(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cN2(d,w),!1,v,v,v,v,v,v,v,A.f(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bK(!0,new A.M(D.cf,A.w(u,D.B,D.h,D.I),v),v,D.a3,!0)},
$S:31}
B.cN2.prototype={
$0(){return A.ak(this.a,!1).al(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.We,A.fo)
w(A.bw,[B.d_I,B.cN3])
w(A.bP,[B.d_F,B.d_G,B.d_H,B.cN2])})()
var y={e:A.A("cF"),u:A.A("r<e>"),w:A.A("c"),q:A.A("di"),b:A.A("@"),v:A.A("~")};(function constants(){var x=a.makeConstList
C.O8=new A.Z(0,0,0,2)
C.auM=new A.Z(20,8,20,4)
C.Qa=new A.aY(G.vX,null,D.hh,null,null,null)
C.aEw=new A.aY(D.hx,null,null,null,null,null)
C.aEV=new A.aY(D.oy,null,D.y,null,null,null)
C.bUI=new A.T("offensive","Ofensivo ou \xf3dio")
C.bTF=new A.T("harassment","Ass\xe9dio ou amea\xe7as")
C.bT4=new A.T("sexual","Conte\xfado sexual")
C.bUz=new A.T("violence","Viol\xeancia")
C.bU8=new A.T("spam","Spam ou burla")
C.bTB=new A.T("other","Outro motivo")
C.bwn=x([C.bUI,C.bTF,C.bT4,C.bUz,C.bU8,C.bTB],A.A("r<+(c,c)>"))
C.aua=new A.Z(20,0,20,6)
C.ci4=new A.D("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.lC,null,null,null,null,null,null,null)
C.bNh=new A.M(C.aua,C.ci4,null)
C.a7U=new B.We(0,"galleryPhoto")
C.HL=new B.We(1,"galleryComment")
C.HM=new B.We(2,"groupMessage")
C.t9=new B.We(3,"message")
C.c94=new A.P(!0,D.hh,null,null,null,null,null,D.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.cbY=new A.D("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["9s2MEy+KDNF421RYNkQ7HaapE5s="]=a.current})($__dart_deferred_initializers__);