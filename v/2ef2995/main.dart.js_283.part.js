((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dG8(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
cZP(d){var x
A:{if(C.a6R===d){x="fotografia"
break A}if(C.H2===d){x="coment\xe1rio"
break A}if(C.H3===d||C.rn===d){x="mensagem"
break A}x=null}return x},
wz(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wz=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a0(0,$.bb(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.C(h).length===0?"esta pessoa":D.f.C(h)
x=3
return A.d(A.bV(null,new B.cT4(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wz)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aV5(d,i,j),$async$wz)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.al8(d,e,g,u),$async$wz)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wz,w)},
aV5(d,e,f){return B.dI6(d,e,f)},
dI6(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aV5=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bV(null,new B.cGb(e),!1,d,!0,!1,null,o),$async$aV5)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aH("report_content",A.R(["p_kind",B.dG8(e),"p_target",f,"p_reason",n],o,q),q),$async$aV5)
case 8:s="Obrigado. A equipa vai rever esta "+B.cZP(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.O(y.q).f.a4(A.c7(null,null,null,null,null,D.x,null,A.h(s,null,null,null,null,null,null,null),null,D.T,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aV5,w)},
Vo:function Vo(d,e){this.a=d
this.b=e},
cT4:function cT4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cT1:function cT1(d){this.a=d},
cT2:function cT2(d){this.a=d},
cT3:function cT3(d){this.a=d},
cGb:function cGb(d){this.a=d},
cGa:function cGa(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[156],B)
C=c[239]
E=c[275]
F=c[164]
G=c[412]
B.Vo.prototype={
I(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cT4.prototype={
$1(d){var x=this,w=null,v=A.a([A.jp(!1,w,w,w,!0,w,w,w,!0,w,C.Pg,w,w,w,w,new B.cT1(d),!1,w,w,w,w,w,w,w,A.h("Denunciar "+B.cZP(x.a),w,w,w,w,C.c5S,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jp(!1,w,w,w,!0,w,w,w,!0,w,C.aDt,w,w,w,w,new B.cT2(d),!1,w,w,w,w,w,C.c8H,w,A.h("Bloquear "+x.d,w,w,w,w,D.hS,w,w),w,w,w))
v.push(A.jp(!1,w,w,w,!0,w,w,w,!0,w,C.aDf,w,w,w,w,new B.cT3(d),!1,w,w,w,w,w,w,w,D.d3,w,w,w))
return A.bF(!0,new A.S(D.co,A.w(v,D.u,D.h,D.I),w),w,D.Y,!0)},
$S:32}
B.cT1.prototype={
$0(){return A.aq(this.a,!1).av("report")},
$S:0}
B.cT2.prototype={
$0(){return A.aq(this.a,!1).av("block")},
$S:0}
B.cT3.prototype={
$0(){return A.aq(this.a,!1).by()},
$S:0}
B.cGb.prototype={
$1(d){var x,w,v=null,u=A.a([new A.S(C.atq,A.h("Porque queres denunciar esta "+B.cZP(this.a)+"?",v,v,v,v,E.aas,v,v),v),C.bLf],y.u)
for(x=0;x<6;++x){w=C.buF[x]
u.push(A.jp(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cGa(d,w),!1,v,v,v,v,v,v,v,A.h(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bF(!0,new A.S(D.co,A.w(u,D.E,D.h,D.I),v),v,D.Y,!0)},
$S:32}
B.cGa.prototype={
$0(){return A.aq(this.a,!1).av(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Vo,A.fj)
w(A.bv,[B.cT4,B.cGb])
w(A.bN,[B.cT1,B.cT2,B.cT3,B.cGa])})()
var y={e:A.A("cH"),u:A.A("r<e>"),w:A.A("c"),q:A.A("dk"),b:A.A("@"),v:A.A("~")};(function constants(){var x=a.makeConstList
C.MZ=new A.a3(0,0,0,2)
C.atq=new A.a3(20,8,20,4)
C.Pg=new A.ba(G.E2,null,D.fW,null,null,null)
C.aDf=new A.ba(D.ie,null,null,null,null,null)
C.aDt=new A.ba(D.nT,null,D.z,null,null,null)
C.bSk=new A.W("offensive","Ofensivo ou \xf3dio")
C.bRp=new A.W("harassment","Ass\xe9dio ou amea\xe7as")
C.bQS=new A.W("sexual","Conte\xfado sexual")
C.bSc=new A.W("violence","Viol\xeancia")
C.bRP=new A.W("spam","Spam ou burla")
C.bRo=new A.W("other","Outro motivo")
C.buF=x([C.bSk,C.bRp,C.bQS,C.bSc,C.bRP,C.bRo],A.A("r<+(c,c)>"))
C.asS=new A.a3(20,0,20,6)
C.cen=new A.E("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.kf,null,null,null,null,null,null,null)
C.bLf=new A.S(C.asS,C.cen,null)
C.a6R=new B.Vo(0,"galleryPhoto")
C.H2=new B.Vo(1,"galleryComment")
C.H3=new B.Vo(2,"groupMessage")
C.rn=new B.Vo(3,"message")
C.c5S=new A.P(!0,D.fW,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.c8H=new A.E("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["/ClRGFZj7AIjDU+GUjhjN6kLnPE="]=a.current})($__dart_deferred_initializers__);