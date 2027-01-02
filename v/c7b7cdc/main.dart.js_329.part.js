((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,E,B={
e4e(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
dly(d){var x
A:{if(C.a9i===d){x="fotografia"
break A}if(C.J4===d){x="coment\xe1rio"
break A}if(C.J5===d||C.tY===d){x="mensagem"
break A}x=null}return x},
xT(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$xT=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.V(0,$.bc(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.C(h).length===0?"esta pessoa":D.f.C(h)
x=3
return A.d(A.bA(null,new B.dec(i,f,g,u),!1,d,!0,!1,null,y.w),$async$xT)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.b0v(d,i,j),$async$xT)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(G.b08(d,e,g,u),$async$xT)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$xT,w)},
b0v(d,e,f){return B.e6e(d,e,f)},
e6e(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$b0v=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bA(null,new B.d_v(e),!1,d,!0,!1,null,o),$async$b0v)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.O().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aD("report_content",A.U(["p_kind",B.e4e(e),"p_target",f,"p_reason",n],o,q),q),$async$b0v)
case 8:s="Obrigado. A equipa vai rever esta "+B.dly(e)+" em menos de 24 horas."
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
return A.m($async$b0v,w)},
Y0:function Y0(d,e){this.a=d
this.b=e},
dec:function dec(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
de9:function de9(d){this.a=d},
dea:function dea(d){this.a=d},
deb:function deb(d){this.a=d},
d_v:function d_v(d){this.a=d},
d_u:function d_u(d,e){this.a=d
this.b=e}},C,F,G
A=c[0]
D=c[2]
E=c[469]
B=a.updateHolder(c[178],B)
C=c[260]
F=c[305]
G=c[188]
B.Y0.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.dec.prototype={
$1(d){var x=this,w=null,v=A.a([A.k8(!1,w,w,w,!0,w,w,w,!0,w,C.Ry,w,w,w,w,new B.de9(d),!1,w,w,w,w,w,w,w,A.f("Denunciar "+B.dly(x.a),w,w,w,w,C.ccZ,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.k8(!1,w,w,w,!0,w,w,w,!0,w,C.aGY,w,w,w,w,new B.dea(d),!1,w,w,w,w,w,C.cg0,w,A.f("Bloquear "+x.d,w,w,w,w,D.hx,w,w),w,w,w))
v.push(A.k8(!1,w,w,w,!0,w,w,w,!0,w,C.aGB,w,w,w,w,new B.deb(d),!1,w,w,w,w,w,w,w,D.dm,w,w,w))
return A.bM(!0,new A.I(D.c_,A.x(v,D.r,D.h,D.I),w),w,D.a4,!0)},
$S:32}
B.de9.prototype={
$0(){return A.ah(this.a,!1).af("report")},
$S:0}
B.dea.prototype={
$0(){return A.ah(this.a,!1).af("block")},
$S:0}
B.deb.prototype={
$0(){return A.ah(this.a,!1).bg()},
$S:0}
B.d_v.prototype={
$1(d){var x,w,v=null,u=A.a([new A.I(C.awC,A.f("Porque queres denunciar esta "+B.dly(this.a)+"?",v,v,v,v,F.ad_,v,v),v),C.bQt],y.u)
for(x=0;x<6;++x){w=C.byJ[x]
u.push(A.k8(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.d_u(d,w),!1,v,v,v,v,v,v,v,A.f(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bM(!0,new A.I(D.c_,A.x(u,D.C,D.h,D.I),v),v,D.a4,!0)},
$S:32}
B.d_u.prototype={
$0(){return A.ah(this.a,!1).af(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Y0,A.fe)
w(A.bs,[B.dec,B.d_v])
w(A.bN,[B.de9,B.dea,B.deb,B.d_u])})()
var y={e:A.B("cJ"),u:A.B("p<e>"),w:A.B("c"),q:A.B("dh"),b:A.B("@"),v:A.B("~")};(function constants(){var x=a.makeConstList
C.Ps=new A.Z(0,0,0,2)
C.awC=new A.Z(20,8,20,4)
C.Ry=new A.b0(E.wQ,null,D.hG,null,null,null)
C.aGB=new A.b0(D.hi,null,null,null,null,null)
C.aGY=new A.b0(D.p8,null,D.z,null,null,null)
C.bY5=new A.S("offensive","Ofensivo ou \xf3dio")
C.bX_=new A.S("harassment","Ass\xe9dio ou amea\xe7as")
C.bWo=new A.S("sexual","Conte\xfado sexual")
C.bXW=new A.S("violence","Viol\xeancia")
C.bXu=new A.S("spam","Spam ou burla")
C.bWW=new A.S("other","Outro motivo")
C.byJ=x([C.bY5,C.bX_,C.bWo,C.bXW,C.bXu,C.bWW],A.B("p<+(c,c)>"))
C.aw1=new A.Z(20,0,20,6)
C.cmV=new A.A("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.cz,null,null,null,null,null,null,null)
C.bQt=new A.I(C.aw1,C.cmV,null)
C.a9i=new B.Y0(0,"galleryPhoto")
C.J4=new B.Y0(1,"galleryComment")
C.J5=new B.Y0(2,"groupMessage")
C.tY=new B.Y0(3,"message")
C.ccZ=new A.Q(!0,D.hG,null,null,null,null,null,D.B,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.cg0=new A.A("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["yxNN9BWZjC4+/PyRdxyDy3t/uGc="]=a.current})($__dart_deferred_initializers__);