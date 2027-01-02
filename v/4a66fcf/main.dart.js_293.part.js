((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dHV(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d0l(d){var x
A:{if(C.a6T===d){x="fotografia"
break A}if(C.H4===d){x="coment\xe1rio"
break A}if(C.H5===d||C.ry===d){x="mensagem"
break A}x=null}return x},
wA(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wA=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a_(0,$.bd(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bO(null,new B.cUB(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wA)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aVi(d,i,j),$async$wA)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aUZ(d,e,g,u),$async$wA)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wA,w)},
aVi(d,e,f){return B.dJT(d,e,f)},
dJT(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aVi=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bO(null,new B.cHw(e),!1,d,!0,!1,null,o),$async$aVi)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aE("report_content",A.R(["p_kind",B.dHV(e),"p_target",f,"p_reason",n],o,q),q),$async$aVi)
case 8:s="Obrigado. A equipa vai rever esta "+B.d0l(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.O(y.q).f.a3(A.c7(null,null,null,null,null,D.x,null,A.h(s,null,null,null,null,null,null,null),null,D.T,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aVi,w)},
Vt:function Vt(d,e){this.a=d
this.b=e},
cUB:function cUB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cUy:function cUy(d){this.a=d},
cUz:function cUz(d){this.a=d},
cUA:function cUA(d){this.a=d},
cHw:function cHw(d){this.a=d},
cHv:function cHv(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[155],B)
C=c[231]
E=c[267]
F=c[163]
G=c[406]
B.Vt.prototype={
I(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cUB.prototype={
$1(d){var x=this,w=null,v=A.a([A.jp(!1,w,w,w,!0,w,w,w,!0,w,C.Ph,w,w,w,w,new B.cUy(d),!1,w,w,w,w,w,w,w,A.h("Denunciar "+B.d0l(x.a),w,w,w,w,C.c6e,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jp(!1,w,w,w,!0,w,w,w,!0,w,C.aDu,w,w,w,w,new B.cUz(d),!1,w,w,w,w,w,C.c91,w,A.h("Bloquear "+x.d,w,w,w,w,D.fX,w,w),w,w,w))
v.push(A.jp(!1,w,w,w,!0,w,w,w,!0,w,C.aD5,w,w,w,w,new B.cUA(d),!1,w,w,w,w,w,w,w,D.cY,w,w,w))
return A.bF(!0,new A.O(D.cr,A.w(v,D.u,D.h,D.I),w),w,D.Y,!0)},
$S:29}
B.cUy.prototype={
$0(){return A.ao(this.a,!1).ao("report")},
$S:0}
B.cUz.prototype={
$0(){return A.ao(this.a,!1).ao("block")},
$S:0}
B.cUA.prototype={
$0(){return A.ao(this.a,!1).bu()},
$S:0}
B.cHw.prototype={
$1(d){var x,w,v=null,u=A.a([new A.O(C.ato,A.h("Porque queres denunciar esta "+B.d0l(this.a)+"?",v,v,v,v,E.aau,v,v),v),C.bLo],y.u)
for(x=0;x<6;++x){w=C.buA[x]
u.push(A.jp(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cHv(d,w),!1,v,v,v,v,v,v,v,A.h(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bF(!0,new A.O(D.cr,A.w(u,D.E,D.h,D.I),v),v,D.Y,!0)},
$S:29}
B.cHv.prototype={
$0(){return A.ao(this.a,!1).ao(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Vt,A.fj)
w(A.bx,[B.cUB,B.cHw])
w(A.bS,[B.cUy,B.cUz,B.cUA,B.cHv])})()
var y={e:A.B("cI"),u:A.B("r<e>"),w:A.B("c"),q:A.B("dk"),b:A.B("@"),v:A.B("~")};(function constants(){var x=a.makeConstList
C.Nc=new A.a_(0,0,0,2)
C.ato=new A.a_(20,8,20,4)
C.Ph=new A.b0(G.vv,null,D.h4,null,null,null)
C.aD5=new A.b0(D.hg,null,null,null,null,null)
C.aDu=new A.b0(D.o2,null,D.y,null,null,null)
C.bSw=new A.V("offensive","Ofensivo ou \xf3dio")
C.bRF=new A.V("harassment","Ass\xe9dio ou amea\xe7as")
C.bR4=new A.V("sexual","Conte\xfado sexual")
C.bSp=new A.V("violence","Viol\xeancia")
C.bS1=new A.V("spam","Spam ou burla")
C.bRC=new A.V("other","Outro motivo")
C.buA=x([C.bSw,C.bRF,C.bR4,C.bSp,C.bS1,C.bRC],A.B("r<+(c,c)>"))
C.asN=new A.a_(20,0,20,6)
C.ceN=new A.F("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.lc,null,null,null,null,null,null,null)
C.bLo=new A.O(C.asN,C.ceN,null)
C.a6T=new B.Vt(0,"galleryPhoto")
C.H4=new B.Vt(1,"galleryComment")
C.H5=new B.Vt(2,"groupMessage")
C.ry=new B.Vt(3,"message")
C.c6e=new A.P(!0,D.h4,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.c91=new A.F("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["rbhQH45wQcnydBy3L0BfIZ9k+xM="]=a.current})($__dart_deferred_initializers__);