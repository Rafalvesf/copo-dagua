((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dNP(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d5T(d){var x
A:{if(C.a7B===d){x="fotografia"
break A}if(C.HB===d){x="coment\xe1rio"
break A}if(C.HC===d||C.t2===d){x="mensagem"
break A}x=null}return x},
wS(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wS=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a_(0,$.ba(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bM(null,new B.cZU(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wS)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aX0(d,i,j),$async$wS)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aWG(d,e,g,u),$async$wS)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wS,w)},
aX0(d,e,f){return B.dPP(d,e,f)},
dPP(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aX0=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bM(null,new B.cMj(e),!1,d,!0,!1,null,o),$async$aX0)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aG("report_content",A.S(["p_kind",B.dNP(e),"p_target",f,"p_reason",n],o,q),q),$async$aX0)
case 8:s="Obrigado. A equipa vai rever esta "+B.d5T(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.O(y.q).f.a3(A.c0(null,null,null,null,null,D.x,null,A.f(s,null,null,null,null,null,null,null),null,D.T,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aX0,w)},
Wa:function Wa(d,e){this.a=d
this.b=e},
cZU:function cZU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cZR:function cZR(d){this.a=d},
cZS:function cZS(d){this.a=d},
cZT:function cZT(d){this.a=d},
cMj:function cMj(d){this.a=d},
cMi:function cMi(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[157],B)
C=c[226]
E=c[269]
F=c[167]
G=c[413]
B.Wa.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cZU.prototype={
$1(d){var x=this,w=null,v=A.a([A.jO(!1,w,w,w,!0,w,w,w,!0,w,C.PW,w,w,w,w,new B.cZR(d),!1,w,w,w,w,w,w,w,A.f("Denunciar "+B.d5T(x.a),w,w,w,w,C.c8x,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jO(!1,w,w,w,!0,w,w,w,!0,w,C.aEt,w,w,w,w,new B.cZS(d),!1,w,w,w,w,w,C.cbq,w,A.f("Bloquear "+x.d,w,w,w,w,D.h5,w,w),w,w,w))
v.push(A.jO(!1,w,w,w,!0,w,w,w,!0,w,C.aE3,w,w,w,w,new B.cZT(d),!1,w,w,w,w,w,w,w,D.d3,w,w,w))
return A.bJ(!0,new A.N(D.cm,A.w(v,D.t,D.h,D.I),w),w,D.a3,!0)},
$S:30}
B.cZR.prototype={
$0(){return A.al(this.a,!1).an("report")},
$S:0}
B.cZS.prototype={
$0(){return A.al(this.a,!1).an("block")},
$S:0}
B.cZT.prototype={
$0(){return A.al(this.a,!1).bs()},
$S:0}
B.cMj.prototype={
$1(d){var x,w,v=null,u=A.a([new A.N(C.aul,A.f("Porque queres denunciar esta "+B.d5T(this.a)+"?",v,v,v,v,E.abf,v,v),v),C.bMM],y.u)
for(x=0;x<6;++x){w=C.bvT[x]
u.push(A.jO(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cMi(d,w),!1,v,v,v,v,v,v,v,A.f(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bJ(!0,new A.N(D.cm,A.w(u,D.C,D.h,D.I),v),v,D.a3,!0)},
$S:30}
B.cMi.prototype={
$0(){return A.al(this.a,!1).an(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Wa,A.fn)
w(A.bz,[B.cZU,B.cMj])
w(A.bQ,[B.cZR,B.cZS,B.cZT,B.cMi])})()
var y={e:A.D("cE"),u:A.D("r<e>"),w:A.D("c"),q:A.D("di"),b:A.D("@"),v:A.D("~")};(function constants(){var x=a.makeConstList
C.NW=new A.Z(0,0,0,2)
C.aul=new A.Z(20,8,20,4)
C.PW=new A.aY(G.vV,null,D.hg,null,null,null)
C.aE3=new A.aY(D.hx,null,null,null,null,null)
C.aEt=new A.aY(D.ot,null,D.y,null,null,null)
C.bUd=new A.T("offensive","Ofensivo ou \xf3dio")
C.bTa=new A.T("harassment","Ass\xe9dio ou amea\xe7as")
C.bSz=new A.T("sexual","Conte\xfado sexual")
C.bU4=new A.T("violence","Viol\xeancia")
C.bTE=new A.T("spam","Spam ou burla")
C.bT6=new A.T("other","Outro motivo")
C.bvT=x([C.bUd,C.bTa,C.bSz,C.bU4,C.bTE,C.bT6],A.D("r<+(c,c)>"))
C.atH=new A.Z(20,0,20,6)
C.chv=new A.C("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.lz,null,null,null,null,null,null,null)
C.bMM=new A.N(C.atH,C.chv,null)
C.a7B=new B.Wa(0,"galleryPhoto")
C.HB=new B.Wa(1,"galleryComment")
C.HC=new B.Wa(2,"groupMessage")
C.t2=new B.Wa(3,"message")
C.c8x=new A.P(!0,D.hg,null,null,null,null,null,D.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.cbq=new A.C("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["zQyraeaAq7kjDEMFWAinMy0C98g="]=a.current})($__dart_deferred_initializers__);