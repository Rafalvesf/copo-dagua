((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dKk(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d2E(d){var x
A:{if(C.a7l===d){x="fotografia"
break A}if(C.Hm===d){x="coment\xe1rio"
break A}if(C.Hn===d||C.rP===d){x="mensagem"
break A}x=null}return x},
wC(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wC=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a0(0,$.be(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bO(null,new B.cWO(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wC)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aVS(d,i,j),$async$wC)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aVw(d,e,g,u),$async$wC)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wC,w)},
aVS(d,e,f){return B.dMi(d,e,f)},
dMi(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aVS=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bO(null,new B.cJv(e),!1,d,!0,!1,null,o),$async$aVS)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aF("report_content",A.R(["p_kind",B.dKk(e),"p_target",f,"p_reason",n],o,q),q),$async$aVS)
case 8:s="Obrigado. A equipa vai rever esta "+B.d2E(e)+" em menos de 24 horas."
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
return A.m($async$aVS,w)},
VC:function VC(d,e){this.a=d
this.b=e},
cWO:function cWO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cWL:function cWL(d){this.a=d},
cWM:function cWM(d){this.a=d},
cWN:function cWN(d){this.a=d},
cJv:function cJv(d){this.a=d},
cJu:function cJu(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[152],B)
C=c[217]
E=c[259]
F=c[161]
G=c[401]
B.VC.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cWO.prototype={
$1(d){var x=this,w=null,v=A.a([A.jK(!1,w,w,w,!0,w,w,w,!0,w,C.PG,w,w,w,w,new B.cWL(d),!1,w,w,w,w,w,w,w,A.h("Denunciar "+B.d2E(x.a),w,w,w,w,C.c7O,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jK(!1,w,w,w,!0,w,w,w,!0,w,C.aEq,w,w,w,w,new B.cWM(d),!1,w,w,w,w,w,C.caD,w,A.h("Bloquear "+x.d,w,w,w,w,D.fX,w,w),w,w,w))
v.push(A.jK(!1,w,w,w,!0,w,w,w,!0,w,C.aE0,w,w,w,w,new B.cWN(d),!1,w,w,w,w,w,w,w,D.cY,w,w,w))
return A.bG(!0,new A.N(D.ck,A.w(v,D.u,D.h,D.I),w),w,D.a0,!0)},
$S:29}
B.cWL.prototype={
$0(){return A.an(this.a,!1).an("report")},
$S:0}
B.cWM.prototype={
$0(){return A.an(this.a,!1).an("block")},
$S:0}
B.cWN.prototype={
$0(){return A.an(this.a,!1).bv()},
$S:0}
B.cJv.prototype={
$1(d){var x,w,v=null,u=A.a([new A.N(C.auh,A.h("Porque queres denunciar esta "+B.d2E(this.a)+"?",v,v,v,v,E.ab_,v,v),v),C.bMq],y.u)
for(x=0;x<6;++x){w=C.bvF[x]
u.push(A.jK(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cJu(d,w),!1,v,v,v,v,v,v,v,A.h(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bG(!0,new A.N(D.ck,A.w(u,D.E,D.h,D.I),v),v,D.a0,!0)},
$S:29}
B.cJu.prototype={
$0(){return A.an(this.a,!1).an(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.VC,A.ft)
w(A.bE,[B.cWO,B.cJv])
w(A.bU,[B.cWL,B.cWM,B.cWN,B.cJu])})()
var y={e:A.C("cH"),u:A.C("r<e>"),w:A.C("c"),q:A.C("dl"),b:A.C("@"),v:A.C("~")};(function constants(){var x=a.makeConstList
C.NA=new A.Y(0,0,0,2)
C.auh=new A.Y(20,8,20,4)
C.PG=new A.aZ(G.vC,null,D.h8,null,null,null)
C.aE0=new A.aZ(D.hp,null,null,null,null,null)
C.aEq=new A.aZ(D.oi,null,D.y,null,null,null)
C.bTR=new A.T("offensive","Ofensivo ou \xf3dio")
C.bSQ=new A.T("harassment","Ass\xe9dio ou amea\xe7as")
C.bSd=new A.T("sexual","Conte\xfado sexual")
C.bTJ=new A.T("violence","Viol\xeancia")
C.bTi=new A.T("spam","Spam ou burla")
C.bSM=new A.T("other","Outro motivo")
C.bvF=x([C.bTR,C.bSQ,C.bSd,C.bTJ,C.bTi,C.bSM],A.C("r<+(c,c)>"))
C.atD=new A.Y(20,0,20,6)
C.cgA=new A.D("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.mY,null,null,null,null,null,null,null)
C.bMq=new A.N(C.atD,C.cgA,null)
C.a7l=new B.VC(0,"galleryPhoto")
C.Hm=new B.VC(1,"galleryComment")
C.Hn=new B.VC(2,"groupMessage")
C.rP=new B.VC(3,"message")
C.c7O=new A.O(!0,D.h8,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.caD=new A.D("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["G63LtFbY2yxuzqc6bh5xirNKznw="]=a.current})($__dart_deferred_initializers__);