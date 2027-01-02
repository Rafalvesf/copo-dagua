((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dGX(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d_q(d){var x
A:{if(C.a6K===d){x="fotografia"
break A}if(C.GW===d){x="coment\xe1rio"
break A}if(C.GX===d||C.ru===d){x="mensagem"
break A}x=null}return x},
ww(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$ww=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a_(0,$.bc(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bO(null,new B.cTF(i,f,g,u),!1,d,!0,!1,null,y.w),$async$ww)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aV5(d,i,j),$async$ww)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aUN(d,e,g,u),$async$ww)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$ww,w)},
aV5(d,e,f){return B.dIV(d,e,f)},
dIV(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aV5=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bO(null,new B.cGE(e),!1,d,!0,!1,null,o),$async$aV5)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.P().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aE("report_content",A.R(["p_kind",B.dGX(e),"p_target",f,"p_reason",n],o,q),q),$async$aV5)
case 8:s="Obrigado. A equipa vai rever esta "+B.d_q(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.O(y.q).f.a3(A.c6(null,null,null,null,null,D.x,null,A.i(s,null,null,null,null,null,null,null),null,D.T,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aV5,w)},
Vo:function Vo(d,e){this.a=d
this.b=e},
cTF:function cTF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cTC:function cTC(d){this.a=d},
cTD:function cTD(d){this.a=d},
cTE:function cTE(d){this.a=d},
cGE:function cGE(d){this.a=d},
cGD:function cGD(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[155],B)
C=c[230]
E=c[266]
F=c[162]
G=c[406]
B.Vo.prototype={
I(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cTF.prototype={
$1(d){var x=this,w=null,v=A.a([A.jo(!1,w,w,w,!0,w,w,w,!0,w,C.P8,w,w,w,w,new B.cTC(d),!1,w,w,w,w,w,w,w,A.i("Denunciar "+B.d_q(x.a),w,w,w,w,C.c5M,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jo(!1,w,w,w,!0,w,w,w,!0,w,C.aDk,w,w,w,w,new B.cTD(d),!1,w,w,w,w,w,C.c8z,w,A.i("Bloquear "+x.d,w,w,w,w,D.fU,w,w),w,w,w))
v.push(A.jo(!1,w,w,w,!0,w,w,w,!0,w,C.aCX,w,w,w,w,new B.cTE(d),!1,w,w,w,w,w,w,w,D.cY,w,w,w))
return A.bF(!0,new A.Q(D.cr,A.w(v,D.u,D.h,D.I),w),w,D.Y,!0)},
$S:29}
B.cTC.prototype={
$0(){return A.ao(this.a,!1).ap("report")},
$S:0}
B.cTD.prototype={
$0(){return A.ao(this.a,!1).ap("block")},
$S:0}
B.cTE.prototype={
$0(){return A.ao(this.a,!1).bu()},
$S:0}
B.cGE.prototype={
$1(d){var x,w,v=null,u=A.a([new A.Q(C.ate,A.i("Porque queres denunciar esta "+B.d_q(this.a)+"?",v,v,v,v,E.aaj,v,v),v),C.bLc],y.u)
for(x=0;x<6;++x){w=C.bup[x]
u.push(A.jo(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cGD(d,w),!1,v,v,v,v,v,v,v,A.i(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bF(!0,new A.Q(D.cr,A.w(u,D.E,D.h,D.I),v),v,D.Y,!0)},
$S:29}
B.cGD.prototype={
$0(){return A.ao(this.a,!1).ap(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Vo,A.fi)
w(A.bx,[B.cTF,B.cGE])
w(A.bS,[B.cTC,B.cTD,B.cTE,B.cGD])})()
var y={e:A.C("cH"),u:A.C("r<e>"),w:A.C("c"),q:A.C("dh"),b:A.C("@"),v:A.C("~")};(function constants(){var x=a.makeConstList
C.N0=new A.Z(0,0,0,2)
C.ate=new A.Z(20,8,20,4)
C.P8=new A.b2(G.vp,null,D.h_,null,null,null)
C.aCX=new A.b2(D.hd,null,null,null,null,null)
C.aDk=new A.b2(D.nY,null,D.y,null,null,null)
C.bSd=new A.V("offensive","Ofensivo ou \xf3dio")
C.bRn=new A.V("harassment","Ass\xe9dio ou amea\xe7as")
C.bQP=new A.V("sexual","Conte\xfado sexual")
C.bS6=new A.V("violence","Viol\xeancia")
C.bRK=new A.V("spam","Spam ou burla")
C.bRk=new A.V("other","Outro motivo")
C.bup=x([C.bSd,C.bRn,C.bQP,C.bS6,C.bRK,C.bRk],A.C("r<+(c,c)>"))
C.asD=new A.Z(20,0,20,6)
C.cej=new A.F("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.l8,null,null,null,null,null,null,null)
C.bLc=new A.Q(C.asD,C.cej,null)
C.a6K=new B.Vo(0,"galleryPhoto")
C.GW=new B.Vo(1,"galleryComment")
C.GX=new B.Vo(2,"groupMessage")
C.ru=new B.Vo(3,"message")
C.c5M=new A.O(!0,D.h_,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.c8z=new A.F("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["3jsFmOEGi0YYbNcILYZemlJiuiA="]=a.current})($__dart_deferred_initializers__);