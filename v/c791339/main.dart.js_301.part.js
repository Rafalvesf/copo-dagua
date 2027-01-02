((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dVf(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
dcs(d){var x
A:{if(C.a8w===d){x="fotografia"
break A}if(C.Iv===d){x="coment\xe1rio"
break A}if(C.Iw===d||C.tq===d){x="mensagem"
break A}x=null}return x},
xy(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$xy=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a1(0,$.b9(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bN(null,new B.d5g(i,f,g,u),!1,d,!0,!1,null,y.w),$async$xy)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aZk(d,i,j),$async$xy)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aZ_(d,e,g,u),$async$xy)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$xy,w)},
aZk(d,e,f){return B.dXf(d,e,f)},
dXf(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aZk=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bN(null,new B.cSt(e),!1,d,!0,!1,null,o),$async$aZk)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.R().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aH("report_content",A.S(["p_kind",B.dVf(e),"p_target",f,"p_reason",n],o,q),q),$async$aZk)
case 8:s="Obrigado. A equipa vai rever esta "+B.dcs(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.R(y.q).f.a2(A.c5(null,null,null,null,null,D.x,null,A.f(s,null,null,null,null,null,null,null),null,D.W,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aZk,w)},
X7:function X7(d,e){this.a=d
this.b=e},
d5g:function d5g(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d5d:function d5d(d){this.a=d},
d5e:function d5e(d){this.a=d},
d5f:function d5f(d){this.a=d},
cSt:function cSt(d){this.a=d},
cSs:function cSs(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[164],B)
C=c[238]
E=c[281]
F=c[174]
G=c[434]
B.X7.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.d5g.prototype={
$1(d){var x=this,w=null,v=A.a([A.k_(!1,w,w,w,!0,w,w,w,!0,w,C.QW,w,w,w,w,new B.d5d(d),!1,w,w,w,w,w,w,w,A.f("Denunciar "+B.dcs(x.a),w,w,w,w,C.cag,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.k_(!1,w,w,w,!0,w,w,w,!0,w,C.aFE,w,w,w,w,new B.d5e(d),!1,w,w,w,w,w,C.cda,w,A.f("Bloquear "+x.d,w,w,w,w,D.hc,w,w),w,w,w))
v.push(A.k_(!1,w,w,w,!0,w,w,w,!0,w,C.aFg,w,w,w,w,new B.d5f(d),!1,w,w,w,w,w,w,w,D.da,w,w,w))
return A.bL(!0,new A.M(D.ch,A.x(v,D.t,D.h,D.I),w),w,D.a4,!0)},
$S:32}
B.d5d.prototype={
$0(){return A.ak(this.a,!1).al("report")},
$S:0}
B.d5e.prototype={
$0(){return A.ak(this.a,!1).al("block")},
$S:0}
B.d5f.prototype={
$0(){return A.ak(this.a,!1).bl()},
$S:0}
B.cSt.prototype={
$1(d){var x,w,v=null,u=A.a([new A.M(C.avq,A.f("Porque queres denunciar esta "+B.dcs(this.a)+"?",v,v,v,v,E.ac9,v,v),v),C.bOg],y.u)
for(x=0;x<6;++x){w=C.bxd[x]
u.push(A.k_(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cSs(d,w),!1,v,v,v,v,v,v,v,A.f(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bL(!0,new A.M(D.ch,A.x(u,D.B,D.h,D.I),v),v,D.a4,!0)},
$S:32}
B.cSs.prototype={
$0(){return A.ak(this.a,!1).al(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.X7,A.fi)
w(A.bz,[B.d5g,B.cSt])
w(A.bP,[B.d5d,B.d5e,B.d5f,B.cSs])})()
var y={e:A.A("cH"),u:A.A("r<e>"),w:A.A("c"),q:A.A("dm"),b:A.A("@"),v:A.A("~")};(function constants(){var x=a.makeConstList
C.OV=new A.a_(0,0,0,2)
C.avq=new A.a_(20,8,20,4)
C.QW=new A.aZ(G.wi,null,D.hm,null,null,null)
C.aFg=new A.aZ(D.hB,null,null,null,null,null)
C.aFE=new A.aZ(D.oO,null,D.z,null,null,null)
C.bVL=new A.T("offensive","Ofensivo ou \xf3dio")
C.bUI=new A.T("harassment","Ass\xe9dio ou amea\xe7as")
C.bU7=new A.T("sexual","Conte\xfado sexual")
C.bVC=new A.T("violence","Viol\xeancia")
C.bVb=new A.T("spam","Spam ou burla")
C.bUE=new A.T("other","Outro motivo")
C.bxd=x([C.bVL,C.bUI,C.bU7,C.bVC,C.bVb,C.bUE],A.A("r<+(c,c)>"))
C.auP=new A.a_(20,0,20,6)
C.cjj=new A.C("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.lK,null,null,null,null,null,null,null)
C.bOg=new A.M(C.auP,C.cjj,null)
C.a8w=new B.X7(0,"galleryPhoto")
C.Iv=new B.X7(1,"galleryComment")
C.Iw=new B.X7(2,"groupMessage")
C.tq=new B.X7(3,"message")
C.cag=new A.Q(!0,D.hm,null,null,null,null,null,D.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.cda=new A.C("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["c9lkaERGO1iDTmDcI7ax5BivvAM="]=a.current})($__dart_deferred_initializers__);