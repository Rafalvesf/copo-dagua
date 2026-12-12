((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dG7(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
cZG(d){var x
A:{if(C.a6D===d){x="fotografia"
break A}if(C.GW===d){x="coment\xe1rio"
break A}if(C.GX===d||C.rr===d){x="mensagem"
break A}x=null}return x},
wt(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wt=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a_(0,$.bc(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bP(null,new B.cSU(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wt)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aUS(d,i,j),$async$wt)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aUz(d,e,g,u),$async$wt)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wt,w)},
aUS(d,e,f){return B.dI6(d,e,f)},
dI6(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aUS=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bP(null,new B.cFW(e),!1,d,!0,!1,null,o),$async$aUS)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.P().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aE("report_content",A.S(["p_kind",B.dG7(e),"p_target",f,"p_reason",n],o,q),q),$async$aUS)
case 8:s="Obrigado. A equipa vai rever esta "+B.cZG(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.O(y.q).f.a4(A.c6(null,null,null,null,null,D.x,null,A.i(s,null,null,null,null,null,null,null),null,D.S,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aUS,w)},
Vi:function Vi(d,e){this.a=d
this.b=e},
cSU:function cSU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cSR:function cSR(d){this.a=d},
cSS:function cSS(d){this.a=d},
cST:function cST(d){this.a=d},
cFW:function cFW(d){this.a=d},
cFV:function cFV(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[154],B)
C=c[228]
E=c[265]
F=c[161]
G=c[407]
B.Vi.prototype={
I(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cSU.prototype={
$1(d){var x=this,w=null,v=A.a([A.jm(!1,w,w,w,!0,w,w,w,!0,w,C.P2,w,w,w,w,new B.cSR(d),!1,w,w,w,w,w,w,w,A.i("Denunciar "+B.cZG(x.a),w,w,w,w,C.c5l,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jm(!1,w,w,w,!0,w,w,w,!0,w,C.aD2,w,w,w,w,new B.cSS(d),!1,w,w,w,w,w,C.c84,w,A.i("Bloquear "+x.d,w,w,w,w,D.fS,w,w),w,w,w))
v.push(A.jm(!1,w,w,w,!0,w,w,w,!0,w,C.aCF,w,w,w,w,new B.cST(d),!1,w,w,w,w,w,w,w,D.cX,w,w,w))
return A.bE(!0,new A.Q(D.cv,A.x(v,D.u,D.h,D.J),w),w,D.Z,!0)},
$S:29}
B.cSR.prototype={
$0(){return A.ap(this.a,!1).ap("report")},
$S:0}
B.cSS.prototype={
$0(){return A.ap(this.a,!1).ap("block")},
$S:0}
B.cST.prototype={
$0(){return A.ap(this.a,!1).bz()},
$S:0}
B.cFW.prototype={
$1(d){var x,w,v=null,u=A.a([new A.Q(C.asT,A.i("Porque queres denunciar esta "+B.cZG(this.a)+"?",v,v,v,v,E.aab,v,v),v),C.bKS],y.u)
for(x=0;x<6;++x){w=C.bu8[x]
u.push(A.jm(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cFV(d,w),!1,v,v,v,v,v,v,v,A.i(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bE(!0,new A.Q(D.cv,A.x(u,D.E,D.h,D.J),v),v,D.Z,!0)},
$S:29}
B.cFV.prototype={
$0(){return A.ap(this.a,!1).ap(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Vi,A.fi)
w(A.bx,[B.cSU,B.cFW])
w(A.bS,[B.cSR,B.cSS,B.cST,B.cFV])})()
var y={e:A.C("cH"),u:A.C("r<e>"),w:A.C("c"),q:A.C("df"),b:A.C("@"),v:A.C("~")};(function constants(){var x=a.makeConstList
C.MX=new A.a_(0,0,0,2)
C.asT=new A.a_(20,8,20,4)
C.P2=new A.b2(G.vn,null,D.fY,null,null,null)
C.aCF=new A.b2(D.hc,null,null,null,null,null)
C.aD2=new A.b2(D.nY,null,D.y,null,null,null)
C.bRP=new A.W("offensive","Ofensivo ou \xf3dio")
C.bQZ=new A.W("harassment","Ass\xe9dio ou amea\xe7as")
C.bQt=new A.W("sexual","Conte\xfado sexual")
C.bRI=new A.W("violence","Viol\xeancia")
C.bRl=new A.W("spam","Spam ou burla")
C.bQW=new A.W("other","Outro motivo")
C.bu8=x([C.bRP,C.bQZ,C.bQt,C.bRI,C.bRl,C.bQW],A.C("r<+(c,c)>"))
C.ash=new A.a_(20,0,20,6)
C.cdO=new A.F("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.l4,null,null,null,null,null,null,null)
C.bKS=new A.Q(C.ash,C.cdO,null)
C.a6D=new B.Vi(0,"galleryPhoto")
C.GW=new B.Vi(1,"galleryComment")
C.GX=new B.Vi(2,"groupMessage")
C.rr=new B.Vi(3,"message")
C.c5l=new A.O(!0,D.fY,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.c84=new A.F("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["NKrQ45Xs8uSU8Rr1e6wlrDda3n0="]=a.current})($__dart_deferred_initializers__);