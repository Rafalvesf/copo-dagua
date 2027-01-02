((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,E,B={
e3U(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
dl9(d){var x
A:{if(C.a9h===d){x="fotografia"
break A}if(C.J1===d){x="coment\xe1rio"
break A}if(C.J2===d||C.tX===d){x="mensagem"
break A}x=null}return x},
xT(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$xT=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.X(0,$.bb(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.C(h).length===0?"esta pessoa":D.f.C(h)
x=3
return A.d(A.bB(null,new B.ddQ(i,f,g,u),!1,d,!0,!1,null,y.w),$async$xT)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.b0g(d,i,j),$async$xT)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(G.b_U(d,e,g,u),$async$xT)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$xT,w)},
b0g(d,e,f){return B.e5U(d,e,f)},
e5U(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$b0g=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bB(null,new B.d_9(e),!1,d,!0,!1,null,o),$async$b0g)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.O().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aD("report_content",A.U(["p_kind",B.e3U(e),"p_target",f,"p_reason",n],o,q),q),$async$b0g)
case 8:s="Obrigado. A equipa vai rever esta "+B.dl9(e)+" em menos de 24 horas."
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
return A.m($async$b0g,w)},
XY:function XY(d,e){this.a=d
this.b=e},
ddQ:function ddQ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ddN:function ddN(d){this.a=d},
ddO:function ddO(d){this.a=d},
ddP:function ddP(d){this.a=d},
d_9:function d_9(d){this.a=d},
d_8:function d_8(d,e){this.a=d
this.b=e}},C,F,G
A=c[0]
D=c[2]
E=c[469]
B=a.updateHolder(c[178],B)
C=c[260]
F=c[303]
G=c[188]
B.XY.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.ddQ.prototype={
$1(d){var x=this,w=null,v=A.a([A.k7(!1,w,w,w,!0,w,w,w,!0,w,C.Rw,w,w,w,w,new B.ddN(d),!1,w,w,w,w,w,w,w,A.f("Denunciar "+B.dl9(x.a),w,w,w,w,C.ccA,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.k7(!1,w,w,w,!0,w,w,w,!0,w,C.aGJ,w,w,w,w,new B.ddO(d),!1,w,w,w,w,w,C.cfB,w,A.f("Bloquear "+x.d,w,w,w,w,D.hv,w,w),w,w,w))
v.push(A.k7(!1,w,w,w,!0,w,w,w,!0,w,C.aGn,w,w,w,w,new B.ddP(d),!1,w,w,w,w,w,w,w,D.dl,w,w,w))
return A.bN(!0,new A.I(D.bZ,A.x(v,D.r,w,D.h,D.I),w),w,D.a4,!0)},
$S:31}
B.ddN.prototype={
$0(){return A.ah(this.a,!1).ah("report")},
$S:0}
B.ddO.prototype={
$0(){return A.ah(this.a,!1).ah("block")},
$S:0}
B.ddP.prototype={
$0(){return A.ah(this.a,!1).bf()},
$S:0}
B.d_9.prototype={
$1(d){var x,w,v=null,u=A.a([new A.I(C.awt,A.f("Porque queres denunciar esta "+B.dl9(this.a)+"?",v,v,v,v,F.acY,v,v),v),C.bQa],y.u)
for(x=0;x<6;++x){w=C.byt[x]
u.push(A.k7(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.d_8(d,w),!1,v,v,v,v,v,v,v,A.f(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bN(!0,new A.I(D.bZ,A.x(u,D.C,v,D.h,D.I),v),v,D.a4,!0)},
$S:31}
B.d_8.prototype={
$0(){return A.ah(this.a,!1).ah(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.XY,A.ff)
w(A.bs,[B.ddQ,B.d_9])
w(A.bM,[B.ddN,B.ddO,B.ddP,B.d_8])})()
var y={e:A.B("cI"),u:A.B("p<e>"),w:A.B("c"),q:A.B("dh"),b:A.B("@"),v:A.B("~")};(function constants(){var x=a.makeConstList
C.Pp=new A.Z(0,0,0,2)
C.awt=new A.Z(20,8,20,4)
C.Rw=new A.b0(E.wP,null,D.hE,null,null,null)
C.aGn=new A.b0(D.hg,null,null,null,null,null)
C.aGJ=new A.b0(D.p4,null,D.z,null,null,null)
C.bXN=new A.S("offensive","Ofensivo ou \xf3dio")
C.bWH=new A.S("harassment","Ass\xe9dio ou amea\xe7as")
C.bW5=new A.S("sexual","Conte\xfado sexual")
C.bXD=new A.S("violence","Viol\xeancia")
C.bXb=new A.S("spam","Spam ou burla")
C.bWD=new A.S("other","Outro motivo")
C.byt=x([C.bXN,C.bWH,C.bW5,C.bXD,C.bXb,C.bWD],A.B("p<+(c,c)>"))
C.avT=new A.Z(20,0,20,6)
C.cmu=new A.A("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.cA,null,null,null,null,null,null,null)
C.bQa=new A.I(C.avT,C.cmu,null)
C.a9h=new B.XY(0,"galleryPhoto")
C.J1=new B.XY(1,"galleryComment")
C.J2=new B.XY(2,"groupMessage")
C.tX=new B.XY(3,"message")
C.ccA=new A.R(!0,D.hE,null,null,null,null,null,D.B,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.cfB=new A.A("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["E7wdIzYVJqfQIZFlZCpaVHsx1Z8="]=a.current})($__dart_deferred_initializers__);