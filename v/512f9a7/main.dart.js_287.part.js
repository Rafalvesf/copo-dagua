((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dOd(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d6f(d){var x
A:{if(C.a7I===d){x="fotografia"
break A}if(C.HF===d){x="coment\xe1rio"
break A}if(C.HG===d||C.t4===d){x="mensagem"
break A}x=null}return x},
wV(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wV=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a0(0,$.ba(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bM(null,new B.d_g(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wV)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aX5(d,i,j),$async$wV)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aWL(d,e,g,u),$async$wV)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wV,w)},
aX5(d,e,f){return B.dQd(d,e,f)},
dQd(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aX5=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bM(null,new B.cMF(e),!1,d,!0,!1,null,o),$async$aX5)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aG("report_content",A.S(["p_kind",B.dOd(e),"p_target",f,"p_reason",n],o,q),q),$async$aX5)
case 8:s="Obrigado. A equipa vai rever esta "+B.d6f(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.P(y.q).f.a3(A.c0(null,null,null,null,null,D.x,null,A.f(s,null,null,null,null,null,null,null),null,D.U,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aX5,w)},
Wd:function Wd(d,e){this.a=d
this.b=e},
d_g:function d_g(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d_d:function d_d(d){this.a=d},
d_e:function d_e(d){this.a=d},
d_f:function d_f(d){this.a=d},
cMF:function cMF(d){this.a=d},
cME:function cME(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[157],B)
C=c[226]
E=c[269]
F=c[167]
G=c[413]
B.Wd.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.d_g.prototype={
$1(d){var x=this,w=null,v=A.a([A.jQ(!1,w,w,w,!0,w,w,w,!0,w,C.Q0,w,w,w,w,new B.d_d(d),!1,w,w,w,w,w,w,w,A.f("Denunciar "+B.d6f(x.a),w,w,w,w,C.c8S,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jQ(!1,w,w,w,!0,w,w,w,!0,w,C.aEG,w,w,w,w,new B.d_e(d),!1,w,w,w,w,w,C.cbL,w,A.f("Bloquear "+x.d,w,w,w,w,D.h6,w,w),w,w,w))
v.push(A.jQ(!1,w,w,w,!0,w,w,w,!0,w,C.aEh,w,w,w,w,new B.d_f(d),!1,w,w,w,w,w,w,w,D.d4,w,w,w))
return A.bK(!0,new A.N(D.cg,A.w(v,D.t,D.h,D.I),w),w,D.a3,!0)},
$S:29}
B.d_d.prototype={
$0(){return A.al(this.a,!1).an("report")},
$S:0}
B.d_e.prototype={
$0(){return A.al(this.a,!1).an("block")},
$S:0}
B.d_f.prototype={
$0(){return A.al(this.a,!1).bo()},
$S:0}
B.cMF.prototype={
$1(d){var x,w,v=null,u=A.a([new A.N(C.auy,A.f("Porque queres denunciar esta "+B.d6f(this.a)+"?",v,v,v,v,E.abm,v,v),v),C.bN4],y.u)
for(x=0;x<6;++x){w=C.bw9[x]
u.push(A.jQ(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cME(d,w),!1,v,v,v,v,v,v,v,A.f(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bK(!0,new A.N(D.cg,A.w(u,D.B,D.h,D.I),v),v,D.a3,!0)},
$S:29}
B.cME.prototype={
$0(){return A.al(this.a,!1).an(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Wd,A.fo)
w(A.bz,[B.d_g,B.cMF])
w(A.bQ,[B.d_d,B.d_e,B.d_f,B.cME])})()
var y={e:A.D("cE"),u:A.D("r<e>"),w:A.D("c"),q:A.D("di"),b:A.D("@"),v:A.D("~")};(function constants(){var x=a.makeConstList
C.O2=new A.Z(0,0,0,2)
C.auy=new A.Z(20,8,20,4)
C.Q0=new A.aY(G.vW,null,D.hg,null,null,null)
C.aEh=new A.aY(D.hw,null,null,null,null,null)
C.aEG=new A.aY(D.ou,null,D.y,null,null,null)
C.bUw=new A.T("offensive","Ofensivo ou \xf3dio")
C.bTt=new A.T("harassment","Ass\xe9dio ou amea\xe7as")
C.bSS=new A.T("sexual","Conte\xfado sexual")
C.bUn=new A.T("violence","Viol\xeancia")
C.bTX=new A.T("spam","Spam ou burla")
C.bTp=new A.T("other","Outro motivo")
C.bw9=x([C.bUw,C.bTt,C.bSS,C.bUn,C.bTX,C.bTp],A.D("r<+(c,c)>"))
C.atU=new A.Z(20,0,20,6)
C.chR=new A.C("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.lB,null,null,null,null,null,null,null)
C.bN4=new A.N(C.atU,C.chR,null)
C.a7I=new B.Wd(0,"galleryPhoto")
C.HF=new B.Wd(1,"galleryComment")
C.HG=new B.Wd(2,"groupMessage")
C.t4=new B.Wd(3,"message")
C.c8S=new A.O(!0,D.hg,null,null,null,null,null,D.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.cbL=new A.C("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["5subfUxKxe9+HbYuAnictif0Q9I="]=a.current})($__dart_deferred_initializers__);