((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dOh(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d6i(d){var x
A:{if(C.a7I===d){x="fotografia"
break A}if(C.HE===d){x="coment\xe1rio"
break A}if(C.HF===d||C.t4===d){x="mensagem"
break A}x=null}return x},
wV(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wV=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a0(0,$.ba(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bM(null,new B.d_j(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wV)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aX6(d,i,j),$async$wV)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aWM(d,e,g,u),$async$wV)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wV,w)},
aX6(d,e,f){return B.dQh(d,e,f)},
dQh(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aX6=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bM(null,new B.cMH(e),!1,d,!0,!1,null,o),$async$aX6)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aG("report_content",A.S(["p_kind",B.dOh(e),"p_target",f,"p_reason",n],o,q),q),$async$aX6)
case 8:s="Obrigado. A equipa vai rever esta "+B.d6i(e)+" em menos de 24 horas."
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
return A.m($async$aX6,w)},
Wd:function Wd(d,e){this.a=d
this.b=e},
d_j:function d_j(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d_g:function d_g(d){this.a=d},
d_h:function d_h(d){this.a=d},
d_i:function d_i(d){this.a=d},
cMH:function cMH(d){this.a=d},
cMG:function cMG(d,e){this.a=d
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
B.d_j.prototype={
$1(d){var x=this,w=null,v=A.a([A.jQ(!1,w,w,w,!0,w,w,w,!0,w,C.Q0,w,w,w,w,new B.d_g(d),!1,w,w,w,w,w,w,w,A.f("Denunciar "+B.d6i(x.a),w,w,w,w,C.c8T,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jQ(!1,w,w,w,!0,w,w,w,!0,w,C.aEH,w,w,w,w,new B.d_h(d),!1,w,w,w,w,w,C.cbM,w,A.f("Bloquear "+x.d,w,w,w,w,D.h6,w,w),w,w,w))
v.push(A.jQ(!1,w,w,w,!0,w,w,w,!0,w,C.aEi,w,w,w,w,new B.d_i(d),!1,w,w,w,w,w,w,w,D.d4,w,w,w))
return A.bK(!0,new A.N(D.cg,A.w(v,D.t,D.h,D.I),w),w,D.a3,!0)},
$S:29}
B.d_g.prototype={
$0(){return A.al(this.a,!1).an("report")},
$S:0}
B.d_h.prototype={
$0(){return A.al(this.a,!1).an("block")},
$S:0}
B.d_i.prototype={
$0(){return A.al(this.a,!1).bo()},
$S:0}
B.cMH.prototype={
$1(d){var x,w,v=null,u=A.a([new A.N(C.auy,A.f("Porque queres denunciar esta "+B.d6i(this.a)+"?",v,v,v,v,E.abm,v,v),v),C.bN4],y.u)
for(x=0;x<6;++x){w=C.bwb[x]
u.push(A.jQ(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cMG(d,w),!1,v,v,v,v,v,v,v,A.f(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bK(!0,new A.N(D.cg,A.w(u,D.B,D.h,D.I),v),v,D.a3,!0)},
$S:29}
B.cMG.prototype={
$0(){return A.al(this.a,!1).an(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Wd,A.fo)
w(A.bz,[B.d_j,B.cMH])
w(A.bQ,[B.d_g,B.d_h,B.d_i,B.cMG])})()
var y={e:A.D("cE"),u:A.D("r<e>"),w:A.D("c"),q:A.D("di"),b:A.D("@"),v:A.D("~")};(function constants(){var x=a.makeConstList
C.O2=new A.Z(0,0,0,2)
C.auy=new A.Z(20,8,20,4)
C.Q0=new A.aY(G.vX,null,D.hg,null,null,null)
C.aEi=new A.aY(D.hw,null,null,null,null,null)
C.aEH=new A.aY(D.ou,null,D.y,null,null,null)
C.bUw=new A.T("offensive","Ofensivo ou \xf3dio")
C.bTt=new A.T("harassment","Ass\xe9dio ou amea\xe7as")
C.bSS=new A.T("sexual","Conte\xfado sexual")
C.bUn=new A.T("violence","Viol\xeancia")
C.bTX=new A.T("spam","Spam ou burla")
C.bTp=new A.T("other","Outro motivo")
C.bwb=x([C.bUw,C.bTt,C.bSS,C.bUn,C.bTX,C.bTp],A.D("r<+(c,c)>"))
C.atU=new A.Z(20,0,20,6)
C.chS=new A.C("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.lB,null,null,null,null,null,null,null)
C.bN4=new A.N(C.atU,C.chS,null)
C.a7I=new B.Wd(0,"galleryPhoto")
C.HE=new B.Wd(1,"galleryComment")
C.HF=new B.Wd(2,"groupMessage")
C.t4=new B.Wd(3,"message")
C.c8T=new A.O(!0,D.hg,null,null,null,null,null,D.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.cbM=new A.C("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["Mn1sL7djtXMeetoEf3FaGgsREM8="]=a.current})($__dart_deferred_initializers__);