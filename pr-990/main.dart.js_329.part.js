((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,E,B={
dVv(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
dea(d){var x
A:{if(C.a8J===d){x="fotografia"
break A}if(C.ID===d){x="coment\xe1rio"
break A}if(C.IE===d||C.tI===d){x="mensagem"
break A}x=null}return x},
xm(d,e,f,g,h,i,j){var x=0,w=A.m(y.v),v,u,t,s,r
var $async$xm=A.i(function(k,l){if(k===1)return A.j(l,w)
for(;;)switch(x){case 0:s=e.Y(0,$.b8(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.C(h).length===0?"esta pessoa":D.f.C(h)
x=3
return A.d(A.bx(null,new B.d7h(i,f,g,u),!1,d,!0,!1,null,y.w),$async$xm)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aY6(d,i,j),$async$xm)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(G.aXK(d,e,g,u),$async$xm)
case 9:case 8:case 1:return A.k(v,w)}})
return A.l($async$xm,w)},
aY6(d,e,f){return B.dXv(d,e,f)},
dXv(d,e,f){var x=0,w=A.m(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aY6=A.i(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bx(null,new B.cTI(e),!1,d,!0,!1,null,o),$async$aY6)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.M().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.az("report_content",A.U(["p_kind",B.dVv(e),"p_target",f,"p_reason",n],o,q),q),$async$aY6)
case 8:s="Obrigado. A equipa vai rever esta "+B.dea(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.T(y.q).f.a2(A.c2(null,null,null,null,null,D.x,null,A.f(s,null,null,null,null,null,null,null,null),null,D.W,null,null,null,null,null,null,null,null,null,null))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$aY6,w)},
WB:function WB(d,e){this.a=d
this.b=e},
d7h:function d7h(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d7e:function d7e(d){this.a=d},
d7f:function d7f(d){this.a=d},
d7g:function d7g(d){this.a=d},
cTI:function cTI(d){this.a=d},
cTH:function cTH(d,e){this.a=d
this.b=e}},C,F,G
A=c[0]
D=c[2]
E=c[469]
B=a.updateHolder(c[178],B)
C=c[260]
F=c[303]
G=c[188]
B.WB.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.d7h.prototype={
$1(d){var x=this,w=null,v=A.a([A.jW(!1,w,w,w,!0,w,w,w,!0,w,C.R0,w,w,w,w,new B.d7e(d),!1,w,w,w,w,w,w,w,A.f("Denunciar "+B.dea(x.a),w,w,w,w,w,C.cbR,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jW(!1,w,w,w,!0,w,w,w,!0,w,C.aG2,w,w,w,w,new B.d7f(d),!1,w,w,w,w,w,C.ceS,w,A.f("Bloquear "+x.d,w,w,w,w,w,D.hq,w,w),w,w,w))
v.push(A.jW(!1,w,w,w,!0,w,w,w,!0,w,C.aFH,w,w,w,w,new B.d7g(d),!1,w,w,w,w,w,w,w,D.dh,w,w,w))
return A.bL(!0,new A.H(D.bX,A.u(v,D.r,w,D.h,D.I),w),w,D.a5,!0)},
$S:27}
B.d7e.prototype={
$0(){return A.ag(this.a,!1).ad("report")},
$S:0}
B.d7f.prototype={
$0(){return A.ag(this.a,!1).ad("block")},
$S:0}
B.d7g.prototype={
$0(){return A.ag(this.a,!1).b9()},
$S:0}
B.cTI.prototype={
$1(d){var x,w,v=null,u=A.a([new A.H(C.avL,A.f("Porque queres denunciar esta "+B.dea(this.a)+"?",v,v,v,v,v,F.acm,v,v),v),C.bPp],y.u)
for(x=0;x<6;++x){w=C.bxQ[x]
u.push(A.jW(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cTH(d,w),!1,v,v,v,v,v,v,v,A.f(w.b,v,v,v,v,v,v,v,v),v,v,v))}return A.bL(!0,new A.H(D.bX,A.u(u,D.B,v,D.h,D.I),v),v,D.a5,!0)},
$S:27}
B.cTH.prototype={
$0(){return A.ag(this.a,!1).ad(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.WB,A.f9)
w(A.bo,[B.d7h,B.cTI])
w(A.bN,[B.d7e,B.d7f,B.d7g,B.cTH])})()
var y={e:A.A("cG"),u:A.A("o<e>"),w:A.A("c"),q:A.A("de"),b:A.A("@"),v:A.A("~")};(function constants(){var x=a.makeConstList
C.OX=new A.Y(0,0,0,2)
C.avL=new A.Y(20,8,20,4)
C.R0=new A.aU(E.wz,null,D.hz,null,null,null)
C.aFH=new A.aU(D.hb,null,null,null,null,null)
C.aG2=new A.aU(D.oS,null,D.z,null,null,null)
C.bX1=new A.Q("offensive","Ofensivo ou \xf3dio")
C.bVW=new A.Q("harassment","Ass\xe9dio ou amea\xe7as")
C.bVk=new A.Q("sexual","Conte\xfado sexual")
C.bWS=new A.Q("violence","Viol\xeancia")
C.bWq=new A.Q("spam","Spam ou burla")
C.bVS=new A.Q("other","Outro motivo")
C.bxQ=x([C.bX1,C.bVW,C.bVk,C.bWS,C.bWq,C.bVS],A.A("o<+(c,c)>"))
C.av9=new A.Y(20,0,20,6)
C.clN=new A.z("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.cE,null,null,null,null,null,null,null)
C.bPp=new A.H(C.av9,C.clN,null)
C.a8J=new B.WB(0,"galleryPhoto")
C.ID=new B.WB(1,"galleryComment")
C.IE=new B.WB(2,"groupMessage")
C.tI=new B.WB(3,"message")
C.cbR=new A.N(!0,D.hz,null,null,null,null,null,D.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ceS=new A.z("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["7it86JRmlEwsZTV7BT0nDkse5jU="]=a.current})($__dart_deferred_initializers__);