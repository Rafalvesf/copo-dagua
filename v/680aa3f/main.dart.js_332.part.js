((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,E,B={
e41(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
dlm(d){var x
A:{if(C.a9i===d){x="fotografia"
break A}if(C.J2===d){x="coment\xe1rio"
break A}if(C.J3===d||C.tX===d){x="mensagem"
break A}x=null}return x},
xT(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$xT=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.V(0,$.bc(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.C(h).length===0?"esta pessoa":D.f.C(h)
x=3
return A.d(A.bA(null,new B.de1(i,f,g,u),!1,d,!0,!1,null,y.w),$async$xT)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.b0q(d,i,j),$async$xT)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(G.b03(d,e,g,u),$async$xT)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$xT,w)},
b0q(d,e,f){return B.e61(d,e,f)},
e61(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$b0q=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bA(null,new B.d_l(e),!1,d,!0,!1,null,o),$async$b0q)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.O().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aD("report_content",A.U(["p_kind",B.e41(e),"p_target",f,"p_reason",n],o,q),q),$async$b0q)
case 8:s="Obrigado. A equipa vai rever esta "+B.dlm(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.S(y.q).f.a2(A.c3(null,null,null,null,null,D.y,null,A.f(s,null,null,null,null,null,null,null),null,D.W,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$b0q,w)},
XY:function XY(d,e){this.a=d
this.b=e},
de1:function de1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ddZ:function ddZ(d){this.a=d},
de_:function de_(d){this.a=d},
de0:function de0(d){this.a=d},
d_l:function d_l(d){this.a=d},
d_k:function d_k(d,e){this.a=d
this.b=e}},C,F,G
A=c[0]
D=c[2]
E=c[470]
B=a.updateHolder(c[178],B)
C=c[260]
F=c[305]
G=c[188]
B.XY.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.de1.prototype={
$1(d){var x=this,w=null,v=A.a([A.k7(!1,w,w,w,!0,w,w,w,!0,w,C.Ry,w,w,w,w,new B.ddZ(d),!1,w,w,w,w,w,w,w,A.f("Denunciar "+B.dlm(x.a),w,w,w,w,C.ccY,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.k7(!1,w,w,w,!0,w,w,w,!0,w,C.aGX,w,w,w,w,new B.de_(d),!1,w,w,w,w,w,C.cg_,w,A.f("Bloquear "+x.d,w,w,w,w,D.hx,w,w),w,w,w))
v.push(A.k7(!1,w,w,w,!0,w,w,w,!0,w,C.aGA,w,w,w,w,new B.de0(d),!1,w,w,w,w,w,w,w,D.dm,w,w,w))
return A.bM(!0,new A.I(D.c_,A.x(v,D.r,D.h,D.I),w),w,D.a4,!0)},
$S:32}
B.ddZ.prototype={
$0(){return A.ah(this.a,!1).af("report")},
$S:0}
B.de_.prototype={
$0(){return A.ah(this.a,!1).af("block")},
$S:0}
B.de0.prototype={
$0(){return A.ah(this.a,!1).bg()},
$S:0}
B.d_l.prototype={
$1(d){var x,w,v=null,u=A.a([new A.I(C.awB,A.f("Porque queres denunciar esta "+B.dlm(this.a)+"?",v,v,v,v,F.ad_,v,v),v),C.bQs],y.u)
for(x=0;x<6;++x){w=C.byI[x]
u.push(A.k7(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.d_k(d,w),!1,v,v,v,v,v,v,v,A.f(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bM(!0,new A.I(D.c_,A.x(u,D.C,D.h,D.I),v),v,D.a4,!0)},
$S:32}
B.d_k.prototype={
$0(){return A.ah(this.a,!1).af(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.XY,A.fe)
w(A.bs,[B.de1,B.d_l])
w(A.bN,[B.ddZ,B.de_,B.de0,B.d_k])})()
var y={e:A.B("cJ"),u:A.B("p<e>"),w:A.B("c"),q:A.B("dh"),b:A.B("@"),v:A.B("~")};(function constants(){var x=a.makeConstList
C.Ps=new A.Z(0,0,0,2)
C.awB=new A.Z(20,8,20,4)
C.Ry=new A.b0(E.wP,null,D.hG,null,null,null)
C.aGA=new A.b0(D.hi,null,null,null,null,null)
C.aGX=new A.b0(D.p7,null,D.z,null,null,null)
C.bY4=new A.S("offensive","Ofensivo ou \xf3dio")
C.bWZ=new A.S("harassment","Ass\xe9dio ou amea\xe7as")
C.bWn=new A.S("sexual","Conte\xfado sexual")
C.bXV=new A.S("violence","Viol\xeancia")
C.bXt=new A.S("spam","Spam ou burla")
C.bWV=new A.S("other","Outro motivo")
C.byI=x([C.bY4,C.bWZ,C.bWn,C.bXV,C.bXt,C.bWV],A.B("p<+(c,c)>"))
C.aw0=new A.Z(20,0,20,6)
C.cmT=new A.A("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.cz,null,null,null,null,null,null,null)
C.bQs=new A.I(C.aw0,C.cmT,null)
C.a9i=new B.XY(0,"galleryPhoto")
C.J2=new B.XY(1,"galleryComment")
C.J3=new B.XY(2,"groupMessage")
C.tX=new B.XY(3,"message")
C.ccY=new A.Q(!0,D.hG,null,null,null,null,null,D.B,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.cg_=new A.A("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["R+WUnUXK0uHYHRh8YfoT1YqSn+U="]=a.current})($__dart_deferred_initializers__);