((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dKR(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d31(d){var x
A:{if(C.a7k===d){x="fotografia"
break A}if(C.Hn===d){x="coment\xe1rio"
break A}if(C.Ho===d||C.rQ===d){x="mensagem"
break A}x=null}return x},
wD(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wD=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.Z(0,$.bf(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bO(null,new B.cX8(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wD)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aW3(d,i,j),$async$wD)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aVI(d,e,g,u),$async$wD)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wD,w)},
aW3(d,e,f){return B.dMP(d,e,f)},
dMP(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aW3=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bO(null,new B.cJN(e),!1,d,!0,!1,null,o),$async$aW3)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aG("report_content",A.R(["p_kind",B.dKR(e),"p_target",f,"p_reason",n],o,q),q),$async$aW3)
case 8:s="Obrigado. A equipa vai rever esta "+B.d31(e)+" em menos de 24 horas."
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
return A.m($async$aW3,w)},
VJ:function VJ(d,e){this.a=d
this.b=e},
cX8:function cX8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cX5:function cX5(d){this.a=d},
cX6:function cX6(d){this.a=d},
cX7:function cX7(d){this.a=d},
cJN:function cJN(d){this.a=d},
cJM:function cJM(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[153],B)
C=c[218]
E=c[261]
F=c[162]
G=c[402]
B.VJ.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cX8.prototype={
$1(d){var x=this,w=null,v=A.a([A.jL(!1,w,w,w,!0,w,w,w,!0,w,C.PF,w,w,w,w,new B.cX5(d),!1,w,w,w,w,w,w,w,A.h("Denunciar "+B.d31(x.a),w,w,w,w,C.c7W,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jL(!1,w,w,w,!0,w,w,w,!0,w,C.aEt,w,w,w,w,new B.cX6(d),!1,w,w,w,w,w,C.caL,w,A.h("Bloquear "+x.d,w,w,w,w,D.fY,w,w),w,w,w))
v.push(A.jL(!1,w,w,w,!0,w,w,w,!0,w,C.aE3,w,w,w,w,new B.cX7(d),!1,w,w,w,w,w,w,w,D.cY,w,w,w))
return A.bG(!0,new A.N(D.ck,A.w(v,D.u,D.h,D.I),w),w,D.a0,!0)},
$S:29}
B.cX5.prototype={
$0(){return A.an(this.a,!1).an("report")},
$S:0}
B.cX6.prototype={
$0(){return A.an(this.a,!1).an("block")},
$S:0}
B.cX7.prototype={
$0(){return A.an(this.a,!1).bv()},
$S:0}
B.cJN.prototype={
$1(d){var x,w,v=null,u=A.a([new A.N(C.auk,A.h("Porque queres denunciar esta "+B.d31(this.a)+"?",v,v,v,v,E.ab_,v,v),v),C.bMy],y.u)
for(x=0;x<6;++x){w=C.bvK[x]
u.push(A.jL(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cJM(d,w),!1,v,v,v,v,v,v,v,A.h(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bG(!0,new A.N(D.ck,A.w(u,D.E,D.h,D.I),v),v,D.a0,!0)},
$S:29}
B.cJM.prototype={
$0(){return A.an(this.a,!1).an(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.VJ,A.fu)
w(A.bF,[B.cX8,B.cJN])
w(A.bU,[B.cX5,B.cX6,B.cX7,B.cJM])})()
var y={e:A.C("cH"),u:A.C("r<e>"),w:A.C("c"),q:A.C("dm"),b:A.C("@"),v:A.C("~")};(function constants(){var x=a.makeConstList
C.NC=new A.X(0,0,0,2)
C.auk=new A.X(20,8,20,4)
C.PF=new A.aZ(G.vE,null,D.h9,null,null,null)
C.aE3=new A.aZ(D.hq,null,null,null,null,null)
C.aEt=new A.aZ(D.ok,null,D.y,null,null,null)
C.bTZ=new A.T("offensive","Ofensivo ou \xf3dio")
C.bSY=new A.T("harassment","Ass\xe9dio ou amea\xe7as")
C.bSl=new A.T("sexual","Conte\xfado sexual")
C.bTR=new A.T("violence","Viol\xeancia")
C.bTq=new A.T("spam","Spam ou burla")
C.bSU=new A.T("other","Outro motivo")
C.bvK=x([C.bTZ,C.bSY,C.bSl,C.bTR,C.bTq,C.bSU],A.C("r<+(c,c)>"))
C.atG=new A.X(20,0,20,6)
C.cgI=new A.D("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.mZ,null,null,null,null,null,null,null)
C.bMy=new A.N(C.atG,C.cgI,null)
C.a7k=new B.VJ(0,"galleryPhoto")
C.Hn=new B.VJ(1,"galleryComment")
C.Ho=new B.VJ(2,"groupMessage")
C.rQ=new B.VJ(3,"message")
C.c7W=new A.O(!0,D.h9,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.caL=new A.D("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["jxLu/MzcbDmmp/6kmbm0yWNtgLY="]=a.current})($__dart_deferred_initializers__);