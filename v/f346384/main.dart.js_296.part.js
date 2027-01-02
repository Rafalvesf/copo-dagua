((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dMA(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d4H(d){var x
A:{if(C.a7p===d){x="fotografia"
break A}if(C.Hw===d){x="coment\xe1rio"
break A}if(C.Hx===d||C.t_===d){x="mensagem"
break A}x=null}return x},
wF(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wF=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a_(0,$.bc(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bN(null,new B.cYM(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wF)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aWy(d,i,j),$async$wF)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aWc(d,e,g,u),$async$wF)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wF,w)},
aWy(d,e,f){return B.dOz(d,e,f)},
dOz(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aWy=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bN(null,new B.cLi(e),!1,d,!0,!1,null,o),$async$aWy)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aG("report_content",A.S(["p_kind",B.dMA(e),"p_target",f,"p_reason",n],o,q),q),$async$aWy)
case 8:s="Obrigado. A equipa vai rever esta "+B.d4H(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.O(y.q).f.a3(A.c3(null,null,null,null,null,D.x,null,A.h(s,null,null,null,null,null,null,null),null,D.U,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aWy,w)},
VX:function VX(d,e){this.a=d
this.b=e},
cYM:function cYM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cYJ:function cYJ(d){this.a=d},
cYK:function cYK(d){this.a=d},
cYL:function cYL(d){this.a=d},
cLi:function cLi(d){this.a=d},
cLh:function cLh(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[159],B)
C=c[228]
E=c[271]
F=c[169]
G=c[415]
B.VX.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cYM.prototype={
$1(d){var x=this,w=null,v=A.a([A.jL(!1,w,w,w,!0,w,w,w,!0,w,C.PJ,w,w,w,w,new B.cYJ(d),!1,w,w,w,w,w,w,w,A.h("Denunciar "+B.d4H(x.a),w,w,w,w,C.c8s,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jL(!1,w,w,w,!0,w,w,w,!0,w,C.aEH,w,w,w,w,new B.cYK(d),!1,w,w,w,w,w,C.cbf,w,A.h("Bloquear "+x.d,w,w,w,w,D.h2,w,w),w,w,w))
v.push(A.jL(!1,w,w,w,!0,w,w,w,!0,w,C.aEh,w,w,w,w,new B.cYL(d),!1,w,w,w,w,w,w,w,D.d8,w,w,w))
return A.bI(!0,new A.N(D.cm,A.w(v,D.u,D.h,D.I),w),w,D.a0,!0)},
$S:30}
B.cYJ.prototype={
$0(){return A.ao(this.a,!1).ap("report")},
$S:0}
B.cYK.prototype={
$0(){return A.ao(this.a,!1).ap("block")},
$S:0}
B.cYL.prototype={
$0(){return A.ao(this.a,!1).bt()},
$S:0}
B.cLi.prototype={
$1(d){var x,w,v=null,u=A.a([new A.N(C.auA,A.h("Porque queres denunciar esta "+B.d4H(this.a)+"?",v,v,v,v,E.ab7,v,v),v),C.bMQ],y.u)
for(x=0;x<6;++x){w=C.bw1[x]
u.push(A.jL(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cLh(d,w),!1,v,v,v,v,v,v,v,A.h(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bI(!0,new A.N(D.cm,A.w(u,D.D,D.h,D.I),v),v,D.a0,!0)},
$S:30}
B.cLh.prototype={
$0(){return A.ao(this.a,!1).ap(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.VX,A.fm)
w(A.bx,[B.cYM,B.cLi])
w(A.bR,[B.cYJ,B.cYK,B.cYL,B.cLh])})()
var y={e:A.A("cD"),u:A.A("r<e>"),w:A.A("c"),q:A.A("dh"),b:A.A("@"),v:A.A("~")};(function constants(){var x=a.makeConstList
C.NH=new A.Y(0,0,0,2)
C.auA=new A.Y(20,8,20,4)
C.PJ=new A.aZ(G.vO,null,D.he,null,null,null)
C.aEh=new A.aZ(D.hu,null,null,null,null,null)
C.aEH=new A.aZ(D.ot,null,D.y,null,null,null)
C.bUh=new A.T("offensive","Ofensivo ou \xf3dio")
C.bTg=new A.T("harassment","Ass\xe9dio ou amea\xe7as")
C.bSE=new A.T("sexual","Conte\xfado sexual")
C.bU9=new A.T("violence","Viol\xeancia")
C.bTJ=new A.T("spam","Spam ou burla")
C.bTc=new A.T("other","Outro motivo")
C.bw1=x([C.bUh,C.bTg,C.bSE,C.bU9,C.bTJ,C.bTc],A.A("r<+(c,c)>"))
C.atV=new A.Y(20,0,20,6)
C.che=new A.D("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.lv,null,null,null,null,null,null,null)
C.bMQ=new A.N(C.atV,C.che,null)
C.a7p=new B.VX(0,"galleryPhoto")
C.Hw=new B.VX(1,"galleryComment")
C.Hx=new B.VX(2,"groupMessage")
C.t_=new B.VX(3,"message")
C.c8s=new A.P(!0,D.he,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.cbf=new A.D("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["vjfcwWJiyeda8X7jL5j2nfr6PmA="]=a.current})($__dart_deferred_initializers__);