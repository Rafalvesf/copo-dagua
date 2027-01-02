((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dKo(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d2I(d){var x
A:{if(C.a7l===d){x="fotografia"
break A}if(C.Hp===d){x="coment\xe1rio"
break A}if(C.Hq===d||C.rP===d){x="mensagem"
break A}x=null}return x},
wC(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wC=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a0(0,$.be(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bO(null,new B.cWR(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wC)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aVT(d,i,j),$async$wC)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aVx(d,e,g,u),$async$wC)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wC,w)},
aVT(d,e,f){return B.dMm(d,e,f)},
dMm(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aVT=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bO(null,new B.cJy(e),!1,d,!0,!1,null,o),$async$aVT)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aF("report_content",A.R(["p_kind",B.dKo(e),"p_target",f,"p_reason",n],o,q),q),$async$aVT)
case 8:s="Obrigado. A equipa vai rever esta "+B.d2I(e)+" em menos de 24 horas."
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
return A.m($async$aVT,w)},
VD:function VD(d,e){this.a=d
this.b=e},
cWR:function cWR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cWO:function cWO(d){this.a=d},
cWP:function cWP(d){this.a=d},
cWQ:function cWQ(d){this.a=d},
cJy:function cJy(d){this.a=d},
cJx:function cJx(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[152],B)
C=c[217]
E=c[259]
F=c[161]
G=c[401]
B.VD.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cWR.prototype={
$1(d){var x=this,w=null,v=A.a([A.jK(!1,w,w,w,!0,w,w,w,!0,w,C.PG,w,w,w,w,new B.cWO(d),!1,w,w,w,w,w,w,w,A.h("Denunciar "+B.d2I(x.a),w,w,w,w,C.c7P,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jK(!1,w,w,w,!0,w,w,w,!0,w,C.aEq,w,w,w,w,new B.cWP(d),!1,w,w,w,w,w,C.caE,w,A.h("Bloquear "+x.d,w,w,w,w,D.fY,w,w),w,w,w))
v.push(A.jK(!1,w,w,w,!0,w,w,w,!0,w,C.aE0,w,w,w,w,new B.cWQ(d),!1,w,w,w,w,w,w,w,D.cY,w,w,w))
return A.bG(!0,new A.N(D.ck,A.w(v,D.u,D.h,D.I),w),w,D.a0,!0)},
$S:29}
B.cWO.prototype={
$0(){return A.an(this.a,!1).an("report")},
$S:0}
B.cWP.prototype={
$0(){return A.an(this.a,!1).an("block")},
$S:0}
B.cWQ.prototype={
$0(){return A.an(this.a,!1).bv()},
$S:0}
B.cJy.prototype={
$1(d){var x,w,v=null,u=A.a([new A.N(C.auh,A.h("Porque queres denunciar esta "+B.d2I(this.a)+"?",v,v,v,v,E.ab_,v,v),v),C.bMr],y.u)
for(x=0;x<6;++x){w=C.bvF[x]
u.push(A.jK(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cJx(d,w),!1,v,v,v,v,v,v,v,A.h(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bG(!0,new A.N(D.ck,A.w(u,D.E,D.h,D.I),v),v,D.a0,!0)},
$S:29}
B.cJx.prototype={
$0(){return A.an(this.a,!1).an(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.VD,A.ft)
w(A.bE,[B.cWR,B.cJy])
w(A.bU,[B.cWO,B.cWP,B.cWQ,B.cJx])})()
var y={e:A.C("cH"),u:A.C("r<e>"),w:A.C("c"),q:A.C("dl"),b:A.C("@"),v:A.C("~")};(function constants(){var x=a.makeConstList
C.ND=new A.Y(0,0,0,2)
C.auh=new A.Y(20,8,20,4)
C.PG=new A.aZ(G.vF,null,D.h9,null,null,null)
C.aE0=new A.aZ(D.hp,null,null,null,null,null)
C.aEq=new A.aZ(D.ol,null,D.y,null,null,null)
C.bTS=new A.T("offensive","Ofensivo ou \xf3dio")
C.bSR=new A.T("harassment","Ass\xe9dio ou amea\xe7as")
C.bSe=new A.T("sexual","Conte\xfado sexual")
C.bTK=new A.T("violence","Viol\xeancia")
C.bTj=new A.T("spam","Spam ou burla")
C.bSN=new A.T("other","Outro motivo")
C.bvF=x([C.bTS,C.bSR,C.bSe,C.bTK,C.bTj,C.bSN],A.C("r<+(c,c)>"))
C.atD=new A.Y(20,0,20,6)
C.cgB=new A.D("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.mZ,null,null,null,null,null,null,null)
C.bMr=new A.N(C.atD,C.cgB,null)
C.a7l=new B.VD(0,"galleryPhoto")
C.Hp=new B.VD(1,"galleryComment")
C.Hq=new B.VD(2,"groupMessage")
C.rP=new B.VD(3,"message")
C.c7P=new A.O(!0,D.h9,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.caE=new A.D("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["4bY+RW4PrGboURvpQ8gyg/iutas="]=a.current})($__dart_deferred_initializers__);