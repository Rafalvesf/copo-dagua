((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dHP(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d0i(d){var x
A:{if(C.a6Y===d){x="fotografia"
break A}if(C.Hc===d){x="coment\xe1rio"
break A}if(C.Hd===d||C.rB===d){x="mensagem"
break A}x=null}return x},
wB(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wB=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a_(0,$.bc(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bP(null,new B.cUr(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wB)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aVv(d,i,j),$async$wB)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aVd(d,e,g,u),$async$wB)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wB,w)},
aVv(d,e,f){return B.dJO(d,e,f)},
dJO(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aVv=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bP(null,new B.cHr(e),!1,d,!0,!1,null,o),$async$aVv)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.O().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aE("report_content",A.S(["p_kind",B.dHP(e),"p_target",f,"p_reason",n],o,q),q),$async$aVv)
case 8:s="Obrigado. A equipa vai rever esta "+B.d0i(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.O(y.q).f.a3(A.c8(null,null,null,null,null,D.x,null,A.h(s,null,null,null,null,null,null,null),null,D.U,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aVv,w)},
VB:function VB(d,e){this.a=d
this.b=e},
cUr:function cUr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cUo:function cUo(d){this.a=d},
cUp:function cUp(d){this.a=d},
cUq:function cUq(d){this.a=d},
cHr:function cHr(d){this.a=d},
cHq:function cHq(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[156],B)
C=c[237]
E=c[275]
F=c[164]
G=c[414]
B.VB.prototype={
I(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cUr.prototype={
$1(d){var x=this,w=null,v=A.a([A.jr(!1,w,w,w,!0,w,w,w,!0,w,C.Pk,w,w,w,w,new B.cUo(d),!1,w,w,w,w,w,w,w,A.h("Denunciar "+B.d0i(x.a),w,w,w,w,C.c6F,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jr(!1,w,w,w,!0,w,w,w,!0,w,C.aE3,w,w,w,w,new B.cUp(d),!1,w,w,w,w,w,C.c9q,w,A.h("Bloquear "+x.d,w,w,w,w,D.fX,w,w),w,w,w))
v.push(A.jr(!1,w,w,w,!0,w,w,w,!0,w,C.aDG,w,w,w,w,new B.cUq(d),!1,w,w,w,w,w,w,w,D.d0,w,w,w))
return A.bG(!0,new A.Q(D.cs,A.x(v,D.u,D.h,D.J),w),w,D.Z,!0)},
$S:32}
B.cUo.prototype={
$0(){return A.ap(this.a,!1).ap("report")},
$S:0}
B.cUp.prototype={
$0(){return A.ap(this.a,!1).ap("block")},
$S:0}
B.cUq.prototype={
$0(){return A.ap(this.a,!1).bz()},
$S:0}
B.cHr.prototype={
$1(d){var x,w,v=null,u=A.a([new A.Q(C.atS,A.h("Porque queres denunciar esta "+B.d0i(this.a)+"?",v,v,v,v,E.aaA,v,v),v),C.bMb],y.u)
for(x=0;x<6;++x){w=C.bvl[x]
u.push(A.jr(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cHq(d,w),!1,v,v,v,v,v,v,v,A.h(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bG(!0,new A.Q(D.cs,A.x(u,D.E,D.h,D.J),v),v,D.Z,!0)},
$S:32}
B.cHq.prototype={
$0(){return A.ap(this.a,!1).ap(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.VB,A.fm)
w(A.bw,[B.cUr,B.cHr])
w(A.bQ,[B.cUo,B.cUp,B.cUq,B.cHq])})()
var y={e:A.B("cH"),u:A.B("r<e>"),w:A.B("c"),q:A.B("dj"),b:A.B("@"),v:A.B("~")};(function constants(){var x=a.makeConstList
C.Ng=new A.a1(0,0,0,2)
C.atS=new A.a1(20,8,20,4)
C.Pk=new A.b0(G.vv,null,D.h3,null,null,null)
C.aDG=new A.b0(D.hh,null,null,null,null,null)
C.aE3=new A.b0(D.o3,null,D.y,null,null,null)
C.bT8=new A.W("offensive","Ofensivo ou \xf3dio")
C.bSi=new A.W("harassment","Ass\xe9dio ou amea\xe7as")
C.bRN=new A.W("sexual","Conte\xfado sexual")
C.bT1=new A.W("violence","Viol\xeancia")
C.bSF=new A.W("spam","Spam ou burla")
C.bSf=new A.W("other","Outro motivo")
C.bvl=x([C.bT8,C.bSi,C.bRN,C.bT1,C.bSF,C.bSf],A.B("r<+(c,c)>"))
C.atg=new A.a1(20,0,20,6)
C.cfc=new A.E("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.l7,null,null,null,null,null,null,null)
C.bMb=new A.Q(C.atg,C.cfc,null)
C.a6Y=new B.VB(0,"galleryPhoto")
C.Hc=new B.VB(1,"galleryComment")
C.Hd=new B.VB(2,"groupMessage")
C.rB=new B.VB(3,"message")
C.c6F=new A.P(!0,D.h3,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.c9q=new A.E("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["IRIIZ6RaMuwJQOStRKNgyKI+hvo="]=a.current})($__dart_deferred_initializers__);