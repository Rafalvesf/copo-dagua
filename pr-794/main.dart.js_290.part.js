((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dyh(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
cUd(d){var x
A:{if(C.a6s===d){x="fotografia"
break A}if(C.GM===d){x="coment\xe1rio"
break A}if(C.GN===d||C.ru===d){x="mensagem"
break A}x=null}return x},
vV(d,e,f,g,h,i,j){var x=0,w=A.m(y.v),v,u,t,s,r
var $async$vV=A.i(function(k,l){if(k===1)return A.j(l,w)
for(;;)switch(x){case 0:s=e.a0(0,$.b8(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bM(null,new B.cNR(i,f,g,u),!1,d,!0,!1,null,y.w),$async$vV)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aS3(d,i,j),$async$vV)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aRI(d,e,g,u),$async$vV)
case 9:case 8:case 1:return A.k(v,w)}})
return A.l($async$vV,w)},
aS3(d,e,f){return B.dAf(d,e,f)},
dAf(d,e,f){var x=0,w=A.m(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aS3=A.i(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bM(null,new B.cAS(e),!1,d,!0,!1,null,o),$async$aS3)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.P().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aB("report_content",A.T(["p_kind",B.dyh(e),"p_target",f,"p_reason",n],o,q),q),$async$aS3)
case 8:s="Obrigado. A equipa vai rever esta "+B.cUd(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.P(y.q).f.a2(A.bY(null,null,null,null,null,D.x,null,A.f(s,null,null,null,null,null,null,null),null,D.T,null,null,null,null,null,null,null,null,null,null))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$aS3,w)},
U3:function U3(d,e){this.a=d
this.b=e},
cNR:function cNR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cNO:function cNO(d){this.a=d},
cNP:function cNP(d){this.a=d},
cNQ:function cNQ(d){this.a=d},
cAS:function cAS(d){this.a=d},
cAR:function cAR(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[151],B)
C=c[216]
E=c[258]
F=c[160]
G=c[399]
B.U3.prototype={
K(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cNR.prototype={
$1(d){var x=this,w=null,v=A.a([A.ju(!1,w,w,w,!0,w,w,w,!0,w,C.OW,w,w,w,w,new B.cNO(d),!1,w,w,w,w,w,w,w,A.f("Denunciar "+B.cUd(x.a),w,w,w,w,C.c5T,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.ju(!1,w,w,w,!0,w,w,w,!0,w,C.aCY,w,w,w,w,new B.cNP(d),!1,w,w,w,w,w,C.c8H,w,A.f("Bloquear "+x.d,w,w,w,w,D.fR,w,w),w,w,w))
v.push(A.ju(!1,w,w,w,!0,w,w,w,!0,w,C.aCz,w,w,w,w,new B.cNQ(d),!1,w,w,w,w,w,w,w,D.cS,w,w,w))
return A.bE(!0,new A.N(D.cp,A.v(v,D.u,D.h,D.I),w),w,D.a_,!0)},
$S:29}
B.cNO.prototype={
$0(){return A.am(this.a,!1).an("report")},
$S:0}
B.cNP.prototype={
$0(){return A.am(this.a,!1).an("block")},
$S:0}
B.cNQ.prototype={
$0(){return A.am(this.a,!1).bo()},
$S:0}
B.cAS.prototype={
$1(d){var x,w,v=null,u=A.a([new A.N(C.asS,A.f("Porque queres denunciar esta "+B.cUd(this.a)+"?",v,v,v,v,E.aa4,v,v),v),C.bKK],y.u)
for(x=0;x<6;++x){w=C.bu5[x]
u.push(A.ju(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cAR(d,w),!1,v,v,v,v,v,v,v,A.f(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bE(!0,new A.N(D.cp,A.v(u,D.E,D.h,D.I),v),v,D.a_,!0)},
$S:29}
B.cAR.prototype={
$0(){return A.am(this.a,!1).an(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.U3,A.fj)
w(A.bA,[B.cNR,B.cAS])
w(A.bW,[B.cNO,B.cNP,B.cNQ,B.cAR])})()
var y={e:A.A("cF"),u:A.A("q<e>"),w:A.A("c"),q:A.A("dh"),b:A.A("@"),v:A.A("~")};(function constants(){var x=a.makeConstList
C.MS=new A.Y(0,0,0,2)
C.asS=new A.Y(20,8,20,4)
C.OW=new A.aT(G.vb,null,D.h1,null,null,null)
C.aCz=new A.aT(D.he,null,null,null,null,null)
C.aCY=new A.aT(D.o0,null,D.y,null,null,null)
C.bS5=new A.S("offensive","Ofensivo ou \xf3dio")
C.bR8=new A.S("harassment","Ass\xe9dio ou amea\xe7as")
C.bQv=new A.S("sexual","Conte\xfado sexual")
C.bRZ=new A.S("violence","Viol\xeancia")
C.bRz=new A.S("spam","Spam ou burla")
C.bR4=new A.S("other","Outro motivo")
C.bu5=x([C.bS5,C.bR8,C.bQv,C.bRZ,C.bRz,C.bR4],A.A("q<+(c,c)>"))
C.ash=new A.Y(20,0,20,6)
C.ceB=new A.B("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.l5,null,null,null,null,null,null,null)
C.bKK=new A.N(C.ash,C.ceB,null)
C.a6s=new B.U3(0,"galleryPhoto")
C.GM=new B.U3(1,"galleryComment")
C.GN=new B.U3(2,"groupMessage")
C.ru=new B.U3(3,"message")
C.c5T=new A.M(!0,D.h1,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.c8H=new A.B("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["NDM3jfc6HUOZie+bO5rV06meDa8="]=a.current})($__dart_deferred_initializers__);