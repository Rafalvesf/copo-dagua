((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dO3(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d64(d){var x
A:{if(C.a7C===d){x="fotografia"
break A}if(C.HF===d){x="coment\xe1rio"
break A}if(C.HG===d||C.t3===d){x="mensagem"
break A}x=null}return x},
wS(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wS=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a_(0,$.b8(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bM(null,new B.d_5(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wS)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aX3(d,i,j),$async$wS)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aWJ(d,e,g,u),$async$wS)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wS,w)},
aX3(d,e,f){return B.dQ3(d,e,f)},
dQ3(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aX3=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bM(null,new B.cMr(e),!1,d,!0,!1,null,o),$async$aX3)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aG("report_content",A.S(["p_kind",B.dO3(e),"p_target",f,"p_reason",n],o,q),q),$async$aX3)
case 8:s="Obrigado. A equipa vai rever esta "+B.d64(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.O(y.q).f.a3(A.c0(null,null,null,null,null,D.x,null,A.f(s,null,null,null,null,null,null,null),null,D.U,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aX3,w)},
Wd:function Wd(d,e){this.a=d
this.b=e},
d_5:function d_5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d_2:function d_2(d){this.a=d},
d_3:function d_3(d){this.a=d},
d_4:function d_4(d){this.a=d},
cMr:function cMr(d){this.a=d},
cMq:function cMq(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[157],B)
C=c[225]
E=c[267]
F=c[167]
G=c[411]
B.Wd.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.d_5.prototype={
$1(d){var x=this,w=null,v=A.a([A.jO(!1,w,w,w,!0,w,w,w,!0,w,C.PW,w,w,w,w,new B.d_2(d),!1,w,w,w,w,w,w,w,A.f("Denunciar "+B.d64(x.a),w,w,w,w,C.c8D,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jO(!1,w,w,w,!0,w,w,w,!0,w,C.aEw,w,w,w,w,new B.d_3(d),!1,w,w,w,w,w,C.cbx,w,A.f("Bloquear "+x.d,w,w,w,w,D.h5,w,w),w,w,w))
v.push(A.jO(!1,w,w,w,!0,w,w,w,!0,w,C.aE6,w,w,w,w,new B.d_4(d),!1,w,w,w,w,w,w,w,D.d3,w,w,w))
return A.bJ(!0,new A.N(D.cm,A.w(v,D.t,D.h,D.I),w),w,D.a3,!0)},
$S:31}
B.d_2.prototype={
$0(){return A.al(this.a,!1).an("report")},
$S:0}
B.d_3.prototype={
$0(){return A.al(this.a,!1).an("block")},
$S:0}
B.d_4.prototype={
$0(){return A.al(this.a,!1).bs()},
$S:0}
B.cMr.prototype={
$1(d){var x,w,v=null,u=A.a([new A.N(C.auo,A.f("Porque queres denunciar esta "+B.d64(this.a)+"?",v,v,v,v,E.abg,v,v),v),C.bMQ],y.u)
for(x=0;x<6;++x){w=C.bvW[x]
u.push(A.jO(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cMq(d,w),!1,v,v,v,v,v,v,v,A.f(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bJ(!0,new A.N(D.cm,A.w(u,D.C,D.h,D.I),v),v,D.a3,!0)},
$S:31}
B.cMq.prototype={
$0(){return A.al(this.a,!1).an(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Wd,A.fn)
w(A.bz,[B.d_5,B.cMr])
w(A.bQ,[B.d_2,B.d_3,B.d_4,B.cMq])})()
var y={e:A.D("cF"),u:A.D("r<e>"),w:A.D("c"),q:A.D("di"),b:A.D("@"),v:A.D("~")};(function constants(){var x=a.makeConstList
C.NY=new A.Y(0,0,0,2)
C.auo=new A.Y(20,8,20,4)
C.PW=new A.aY(G.vX,null,D.hg,null,null,null)
C.aE6=new A.aY(D.hx,null,null,null,null,null)
C.aEw=new A.aY(D.os,null,D.y,null,null,null)
C.bUi=new A.T("offensive","Ofensivo ou \xf3dio")
C.bTf=new A.T("harassment","Ass\xe9dio ou amea\xe7as")
C.bSE=new A.T("sexual","Conte\xfado sexual")
C.bU9=new A.T("violence","Viol\xeancia")
C.bTJ=new A.T("spam","Spam ou burla")
C.bTb=new A.T("other","Outro motivo")
C.bvW=x([C.bUi,C.bTf,C.bSE,C.bU9,C.bTJ,C.bTb],A.D("r<+(c,c)>"))
C.atK=new A.Y(20,0,20,6)
C.chD=new A.C("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.lz,null,null,null,null,null,null,null)
C.bMQ=new A.N(C.atK,C.chD,null)
C.a7C=new B.Wd(0,"galleryPhoto")
C.HF=new B.Wd(1,"galleryComment")
C.HG=new B.Wd(2,"groupMessage")
C.t3=new B.Wd(3,"message")
C.c8D=new A.P(!0,D.hg,null,null,null,null,null,D.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.cbx=new A.C("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["Sbr2iTx3hOT/9el5D3T8HP6nmqE="]=a.current})($__dart_deferred_initializers__);