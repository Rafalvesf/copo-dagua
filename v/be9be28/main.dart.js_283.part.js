((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dGc(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
cZV(d){var x
A:{if(C.a6R===d){x="fotografia"
break A}if(C.H2===d){x="coment\xe1rio"
break A}if(C.H3===d||C.ro===d){x="mensagem"
break A}x=null}return x},
wz(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wz=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a0(0,$.bb(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.C(h).length===0?"esta pessoa":D.f.C(h)
x=3
return A.d(A.bQ(null,new B.cT9(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wz)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aV6(d,i,j),$async$wz)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.al8(d,e,g,u),$async$wz)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wz,w)},
aV6(d,e,f){return B.dIa(d,e,f)},
dIa(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aV6=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bQ(null,new B.cGg(e),!1,d,!0,!1,null,o),$async$aV6)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aH("report_content",A.R(["p_kind",B.dGc(e),"p_target",f,"p_reason",n],o,q),q),$async$aV6)
case 8:s="Obrigado. A equipa vai rever esta "+B.cZV(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.O(y.q).f.a4(A.c7(null,null,null,null,null,D.x,null,A.h(s,null,null,null,null,null,null,null),null,D.U,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aV6,w)},
Vo:function Vo(d,e){this.a=d
this.b=e},
cT9:function cT9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cT6:function cT6(d){this.a=d},
cT7:function cT7(d){this.a=d},
cT8:function cT8(d){this.a=d},
cGg:function cGg(d){this.a=d},
cGf:function cGf(d,e){this.a=d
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
B.cT9.prototype={
$1(d){var x=this,w=null,v=A.a([A.jq(!1,w,w,w,!0,w,w,w,!0,w,C.Pg,w,w,w,w,new B.cT6(d),!1,w,w,w,w,w,w,w,A.h("Denunciar "+B.cZV(x.a),w,w,w,w,C.c5Y,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jq(!1,w,w,w,!0,w,w,w,!0,w,C.aDu,w,w,w,w,new B.cT7(d),!1,w,w,w,w,w,C.c8N,w,A.h("Bloquear "+x.d,w,w,w,w,D.hS,w,w),w,w,w))
v.push(A.jq(!1,w,w,w,!0,w,w,w,!0,w,C.aDg,w,w,w,w,new B.cT8(d),!1,w,w,w,w,w,w,w,D.d3,w,w,w))
return A.bF(!0,new A.S(D.co,A.w(v,D.u,D.h,D.I),w),w,D.Y,!0)},
$S:32}
B.cT6.prototype={
$0(){return A.ap(this.a,!1).au("report")},
$S:0}
B.cT7.prototype={
$0(){return A.ap(this.a,!1).au("block")},
$S:0}
B.cT8.prototype={
$0(){return A.ap(this.a,!1).by()},
$S:0}
B.cGg.prototype={
$1(d){var x,w,v=null,u=A.a([new A.S(C.atr,A.h("Porque queres denunciar esta "+B.cZV(this.a)+"?",v,v,v,v,E.aas,v,v),v),C.bLh],y.u)
for(x=0;x<6;++x){w=C.buH[x]
u.push(A.jq(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cGf(d,w),!1,v,v,v,v,v,v,v,A.h(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bF(!0,new A.S(D.co,A.w(u,D.E,D.h,D.I),v),v,D.Y,!0)},
$S:32}
B.cGf.prototype={
$0(){return A.ap(this.a,!1).au(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Vo,A.fj)
w(A.bv,[B.cT9,B.cGg])
w(A.bN,[B.cT6,B.cT7,B.cT8,B.cGf])})()
var y={e:A.A("cH"),u:A.A("r<e>"),w:A.A("c"),q:A.A("dk"),b:A.A("@"),v:A.A("~")};(function constants(){var x=a.makeConstList
C.MZ=new A.a3(0,0,0,2)
C.atr=new A.a3(20,8,20,4)
C.Pg=new A.ba(G.E3,null,D.fW,null,null,null)
C.aDg=new A.ba(D.id,null,null,null,null,null)
C.aDu=new A.ba(D.nT,null,D.z,null,null,null)
C.bSm=new A.W("offensive","Ofensivo ou \xf3dio")
C.bRr=new A.W("harassment","Ass\xe9dio ou amea\xe7as")
C.bQU=new A.W("sexual","Conte\xfado sexual")
C.bSe=new A.W("violence","Viol\xeancia")
C.bRR=new A.W("spam","Spam ou burla")
C.bRq=new A.W("other","Outro motivo")
C.buH=x([C.bSm,C.bRr,C.bQU,C.bSe,C.bRR,C.bRq],A.A("r<+(c,c)>"))
C.asT=new A.a3(20,0,20,6)
C.ces=new A.E("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.kf,null,null,null,null,null,null,null)
C.bLh=new A.S(C.asT,C.ces,null)
C.a6R=new B.Vo(0,"galleryPhoto")
C.H2=new B.Vo(1,"galleryComment")
C.H3=new B.Vo(2,"groupMessage")
C.ro=new B.Vo(3,"message")
C.c5Y=new A.O(!0,D.fW,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.c8N=new A.E("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["DGlUSKoImqaQ2hVh1dQcfVPmWOk="]=a.current})($__dart_deferred_initializers__);