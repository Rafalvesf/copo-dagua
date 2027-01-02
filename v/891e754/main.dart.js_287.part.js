((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dOf(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d6g(d){var x
A:{if(C.a7B===d){x="fotografia"
break A}if(C.HE===d){x="coment\xe1rio"
break A}if(C.HF===d||C.t1===d){x="mensagem"
break A}x=null}return x},
wT(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wT=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a_(0,$.b8(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bM(null,new B.d_h(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wT)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aX4(d,i,j),$async$wT)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aWK(d,e,g,u),$async$wT)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wT,w)},
aX4(d,e,f){return B.dQf(d,e,f)},
dQf(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aX4=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bM(null,new B.cMD(e),!1,d,!0,!1,null,o),$async$aX4)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aG("report_content",A.S(["p_kind",B.dOf(e),"p_target",f,"p_reason",n],o,q),q),$async$aX4)
case 8:s="Obrigado. A equipa vai rever esta "+B.d6g(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.O(y.q).f.a3(A.c1(null,null,null,null,null,D.x,null,A.f(s,null,null,null,null,null,null,null),null,D.T,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aX4,w)},
Wd:function Wd(d,e){this.a=d
this.b=e},
d_h:function d_h(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d_e:function d_e(d){this.a=d},
d_f:function d_f(d){this.a=d},
d_g:function d_g(d){this.a=d},
cMD:function cMD(d){this.a=d},
cMC:function cMC(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[156],B)
C=c[224]
E=c[266]
F=c[166]
G=c[410]
B.Wd.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.d_h.prototype={
$1(d){var x=this,w=null,v=A.a([A.jN(!1,w,w,w,!0,w,w,w,!0,w,C.PX,w,w,w,w,new B.d_e(d),!1,w,w,w,w,w,w,w,A.f("Denunciar "+B.d6g(x.a),w,w,w,w,C.c8H,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jN(!1,w,w,w,!0,w,w,w,!0,w,C.aEz,w,w,w,w,new B.d_f(d),!1,w,w,w,w,w,C.cbB,w,A.f("Bloquear "+x.d,w,w,w,w,D.h9,w,w),w,w,w))
v.push(A.jN(!1,w,w,w,!0,w,w,w,!0,w,C.aE9,w,w,w,w,new B.d_g(d),!1,w,w,w,w,w,w,w,D.d3,w,w,w))
return A.bK(!0,new A.N(D.cm,A.w(v,D.t,D.h,D.I),w),w,D.a3,!0)},
$S:32}
B.d_e.prototype={
$0(){return A.an(this.a,!1).an("report")},
$S:0}
B.d_f.prototype={
$0(){return A.an(this.a,!1).an("block")},
$S:0}
B.d_g.prototype={
$0(){return A.an(this.a,!1).bt()},
$S:0}
B.cMD.prototype={
$1(d){var x,w,v=null,u=A.a([new A.N(C.aur,A.f("Porque queres denunciar esta "+B.d6g(this.a)+"?",v,v,v,v,E.abh,v,v),v),C.bMQ],y.u)
for(x=0;x<6;++x){w=C.bvY[x]
u.push(A.jN(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cMC(d,w),!1,v,v,v,v,v,v,v,A.f(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bK(!0,new A.N(D.cm,A.w(u,D.C,D.h,D.I),v),v,D.a3,!0)},
$S:32}
B.cMC.prototype={
$0(){return A.an(this.a,!1).an(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Wd,A.fs)
w(A.bA,[B.d_h,B.cMD])
w(A.bQ,[B.d_e,B.d_f,B.d_g,B.cMC])})()
var y={e:A.D("cM"),u:A.D("r<e>"),w:A.D("c"),q:A.D("di"),b:A.D("@"),v:A.D("~")};(function constants(){var x=a.makeConstList
C.NX=new A.Y(0,0,0,2)
C.aur=new A.Y(20,8,20,4)
C.PX=new A.aY(G.vX,null,D.hi,null,null,null)
C.aE9=new A.aY(D.hz,null,null,null,null,null)
C.aEz=new A.aY(D.os,null,D.y,null,null,null)
C.bUi=new A.T("offensive","Ofensivo ou \xf3dio")
C.bTf=new A.T("harassment","Ass\xe9dio ou amea\xe7as")
C.bSE=new A.T("sexual","Conte\xfado sexual")
C.bU9=new A.T("violence","Viol\xeancia")
C.bTJ=new A.T("spam","Spam ou burla")
C.bTb=new A.T("other","Outro motivo")
C.bvY=x([C.bUi,C.bTf,C.bSE,C.bU9,C.bTJ,C.bTb],A.D("r<+(c,c)>"))
C.atN=new A.Y(20,0,20,6)
C.chF=new A.C("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.lA,null,null,null,null,null,null,null)
C.bMQ=new A.N(C.atN,C.chF,null)
C.a7B=new B.Wd(0,"galleryPhoto")
C.HE=new B.Wd(1,"galleryComment")
C.HF=new B.Wd(2,"groupMessage")
C.t1=new B.Wd(3,"message")
C.c8H=new A.O(!0,D.hi,null,null,null,null,null,D.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.cbB=new A.C("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["JLdWxd94G7sC+dsPcoCABcaL6yE="]=a.current})($__dart_deferred_initializers__);