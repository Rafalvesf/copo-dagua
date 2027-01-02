((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dKH(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d2V(d){var x
A:{if(C.a7l===d){x="fotografia"
break A}if(C.Hp===d){x="coment\xe1rio"
break A}if(C.Hq===d||C.rR===d){x="mensagem"
break A}x=null}return x},
wD(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wD=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a_(0,$.bf(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bO(null,new B.cX1(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wD)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aW1(d,i,j),$async$wD)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aVG(d,e,g,u),$async$wD)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wD,w)},
aW1(d,e,f){return B.dMF(d,e,f)},
dMF(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aW1=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bO(null,new B.cJI(e),!1,d,!0,!1,null,o),$async$aW1)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aG("report_content",A.R(["p_kind",B.dKH(e),"p_target",f,"p_reason",n],o,q),q),$async$aW1)
case 8:s="Obrigado. A equipa vai rever esta "+B.d2V(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.O(y.q).f.a3(A.c0(null,null,null,null,null,D.x,null,A.h(s,null,null,null,null,null,null,null),null,D.T,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aW1,w)},
VG:function VG(d,e){this.a=d
this.b=e},
cX1:function cX1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cWZ:function cWZ(d){this.a=d},
cX_:function cX_(d){this.a=d},
cX0:function cX0(d){this.a=d},
cJI:function cJI(d){this.a=d},
cJH:function cJH(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[152],B)
C=c[217]
E=c[260]
F=c[161]
G=c[401]
B.VG.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cX1.prototype={
$1(d){var x=this,w=null,v=A.a([A.jK(!1,w,w,w,!0,w,w,w,!0,w,C.PG,w,w,w,w,new B.cWZ(d),!1,w,w,w,w,w,w,w,A.h("Denunciar "+B.d2V(x.a),w,w,w,w,C.c7U,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jK(!1,w,w,w,!0,w,w,w,!0,w,C.aEu,w,w,w,w,new B.cX_(d),!1,w,w,w,w,w,C.caJ,w,A.h("Bloquear "+x.d,w,w,w,w,D.fY,w,w),w,w,w))
v.push(A.jK(!1,w,w,w,!0,w,w,w,!0,w,C.aE4,w,w,w,w,new B.cX0(d),!1,w,w,w,w,w,w,w,D.cY,w,w,w))
return A.bG(!0,new A.N(D.ck,A.w(v,D.u,D.h,D.I),w),w,D.a0,!0)},
$S:30}
B.cWZ.prototype={
$0(){return A.an(this.a,!1).an("report")},
$S:0}
B.cX_.prototype={
$0(){return A.an(this.a,!1).an("block")},
$S:0}
B.cX0.prototype={
$0(){return A.an(this.a,!1).bv()},
$S:0}
B.cJI.prototype={
$1(d){var x,w,v=null,u=A.a([new A.N(C.aul,A.h("Porque queres denunciar esta "+B.d2V(this.a)+"?",v,v,v,v,E.ab0,v,v),v),C.bMx],y.u)
for(x=0;x<6;++x){w=C.bvJ[x]
u.push(A.jK(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cJH(d,w),!1,v,v,v,v,v,v,v,A.h(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bG(!0,new A.N(D.ck,A.w(u,D.E,D.h,D.I),v),v,D.a0,!0)},
$S:30}
B.cJH.prototype={
$0(){return A.an(this.a,!1).an(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.VG,A.fu)
w(A.bE,[B.cX1,B.cJI])
w(A.bU,[B.cWZ,B.cX_,B.cX0,B.cJH])})()
var y={e:A.C("cH"),u:A.C("r<e>"),w:A.C("c"),q:A.C("dl"),b:A.C("@"),v:A.C("~")};(function constants(){var x=a.makeConstList
C.ND=new A.X(0,0,0,2)
C.aul=new A.X(20,8,20,4)
C.PG=new A.aZ(G.vG,null,D.h9,null,null,null)
C.aE4=new A.aZ(D.hq,null,null,null,null,null)
C.aEu=new A.aZ(D.ol,null,D.y,null,null,null)
C.bTY=new A.T("offensive","Ofensivo ou \xf3dio")
C.bSX=new A.T("harassment","Ass\xe9dio ou amea\xe7as")
C.bSk=new A.T("sexual","Conte\xfado sexual")
C.bTQ=new A.T("violence","Viol\xeancia")
C.bTp=new A.T("spam","Spam ou burla")
C.bST=new A.T("other","Outro motivo")
C.bvJ=x([C.bTY,C.bSX,C.bSk,C.bTQ,C.bTp,C.bST],A.C("r<+(c,c)>"))
C.atH=new A.X(20,0,20,6)
C.cgG=new A.D("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.mZ,null,null,null,null,null,null,null)
C.bMx=new A.N(C.atH,C.cgG,null)
C.a7l=new B.VG(0,"galleryPhoto")
C.Hp=new B.VG(1,"galleryComment")
C.Hq=new B.VG(2,"groupMessage")
C.rR=new B.VG(3,"message")
C.c7U=new A.O(!0,D.h9,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.caJ=new A.D("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["HQDpi7d2OtS117HTP/G88r+q7Mg="]=a.current})($__dart_deferred_initializers__);