((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dG7(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
cZN(d){var x
A:{if(C.a6R===d){x="fotografia"
break A}if(C.H3===d){x="coment\xe1rio"
break A}if(C.H4===d||C.ro===d){x="mensagem"
break A}x=null}return x},
wy(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wy=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a1(0,$.bb(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.C(h).length===0?"esta pessoa":D.f.C(h)
x=3
return A.d(A.bQ(null,new B.cT3(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wy)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aV3(d,i,j),$async$wy)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.al4(d,e,g,u),$async$wy)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wy,w)},
aV3(d,e,f){return B.dI5(d,e,f)},
dI5(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aV3=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bQ(null,new B.cGa(e),!1,d,!0,!1,null,o),$async$aV3)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aF("report_content",A.R(["p_kind",B.dG7(e),"p_target",f,"p_reason",n],o,q),q),$async$aV3)
case 8:s="Obrigado. A equipa vai rever esta "+B.cZN(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.O(y.q).f.a4(A.c7(null,null,null,null,null,D.y,null,A.h(s,null,null,null,null,null,null,null),null,D.U,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aV3,w)},
Vp:function Vp(d,e){this.a=d
this.b=e},
cT3:function cT3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cT0:function cT0(d){this.a=d},
cT1:function cT1(d){this.a=d},
cT2:function cT2(d){this.a=d},
cGa:function cGa(d){this.a=d},
cG9:function cG9(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[156],B)
C=c[239]
E=c[275]
F=c[164]
G=c[412]
B.Vp.prototype={
I(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cT3.prototype={
$1(d){var x=this,w=null,v=A.a([A.jo(!1,w,w,w,!0,w,w,w,!0,w,C.Ph,w,w,w,w,new B.cT0(d),!1,w,w,w,w,w,w,w,A.h("Denunciar "+B.cZN(x.a),w,w,w,w,C.c5Z,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jo(!1,w,w,w,!0,w,w,w,!0,w,C.aDu,w,w,w,w,new B.cT1(d),!1,w,w,w,w,w,C.c8O,w,A.h("Bloquear "+x.d,w,w,w,w,D.hS,w,w),w,w,w))
v.push(A.jo(!1,w,w,w,!0,w,w,w,!0,w,C.aDg,w,w,w,w,new B.cT2(d),!1,w,w,w,w,w,w,w,D.d3,w,w,w))
return A.bF(!0,new A.S(D.co,A.x(v,D.u,D.h,D.I),w),w,D.Y,!0)},
$S:33}
B.cT0.prototype={
$0(){return A.ap(this.a,!1).aq("report")},
$S:0}
B.cT1.prototype={
$0(){return A.ap(this.a,!1).aq("block")},
$S:0}
B.cT2.prototype={
$0(){return A.ap(this.a,!1).by()},
$S:0}
B.cGa.prototype={
$1(d){var x,w,v=null,u=A.a([new A.S(C.ats,A.h("Porque queres denunciar esta "+B.cZN(this.a)+"?",v,v,v,v,E.aar,v,v),v),C.bLk],y.u)
for(x=0;x<6;++x){w=C.buI[x]
u.push(A.jo(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cG9(d,w),!1,v,v,v,v,v,v,v,A.h(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bF(!0,new A.S(D.co,A.x(u,D.E,D.h,D.I),v),v,D.Y,!0)},
$S:33}
B.cG9.prototype={
$0(){return A.ap(this.a,!1).aq(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Vp,A.fj)
w(A.bv,[B.cT3,B.cGa])
w(A.bN,[B.cT0,B.cT1,B.cT2,B.cG9])})()
var y={e:A.A("cH"),u:A.A("r<e>"),w:A.A("c"),q:A.A("dj"),b:A.A("@"),v:A.A("~")};(function constants(){var x=a.makeConstList
C.N_=new A.a3(0,0,0,2)
C.ats=new A.a3(20,8,20,4)
C.Ph=new A.ba(G.E3,null,D.fW,null,null,null)
C.aDg=new A.ba(D.ic,null,null,null,null,null)
C.aDu=new A.ba(D.nV,null,D.x,null,null,null)
C.bSp=new A.W("offensive","Ofensivo ou \xf3dio")
C.bRu=new A.W("harassment","Ass\xe9dio ou amea\xe7as")
C.bQX=new A.W("sexual","Conte\xfado sexual")
C.bSh=new A.W("violence","Viol\xeancia")
C.bRU=new A.W("spam","Spam ou burla")
C.bRt=new A.W("other","Outro motivo")
C.buI=x([C.bSp,C.bRu,C.bQX,C.bSh,C.bRU,C.bRt],A.A("r<+(c,c)>"))
C.asU=new A.a3(20,0,20,6)
C.ces=new A.F("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.kg,null,null,null,null,null,null,null)
C.bLk=new A.S(C.asU,C.ces,null)
C.a6R=new B.Vp(0,"galleryPhoto")
C.H3=new B.Vp(1,"galleryComment")
C.H4=new B.Vp(2,"groupMessage")
C.ro=new B.Vp(3,"message")
C.c5Z=new A.P(!0,D.fW,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.c8O=new A.F("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["VemloVmDAzuFEav15eZjrh9l9l8="]=a.current})($__dart_deferred_initializers__);