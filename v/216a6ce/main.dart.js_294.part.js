((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dGr(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d_2(d){var x
A:{if(C.a6U===d){x="fotografia"
break A}if(C.H2===d){x="coment\xe1rio"
break A}if(C.H3===d||C.rt===d){x="mensagem"
break A}x=null}return x},
wA(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wA=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a1(0,$.bc(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bP(null,new B.cTf(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wA)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aV7(d,i,j),$async$wA)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.al7(d,e,g,u),$async$wA)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wA,w)},
aV7(d,e,f){return B.dIp(d,e,f)},
dIp(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aV7=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bP(null,new B.cGo(e),!1,d,!0,!1,null,o),$async$aV7)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.P().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aE("report_content",A.R(["p_kind",B.dGr(e),"p_target",f,"p_reason",n],o,q),q),$async$aV7)
case 8:s="Obrigado. A equipa vai rever esta "+B.d_2(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.O(y.q).f.a4(A.c8(null,null,null,null,null,D.y,null,A.h(s,null,null,null,null,null,null,null),null,D.U,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aV7,w)},
Vq:function Vq(d,e){this.a=d
this.b=e},
cTf:function cTf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cTc:function cTc(d){this.a=d},
cTd:function cTd(d){this.a=d},
cTe:function cTe(d){this.a=d},
cGo:function cGo(d){this.a=d},
cGn:function cGn(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[155],B)
C=c[237]
E=c[275]
F=c[162]
G=c[414]
B.Vq.prototype={
I(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cTf.prototype={
$1(d){var x=this,w=null,v=A.a([A.jp(!1,w,w,w,!0,w,w,w,!0,w,C.Pj,w,w,w,w,new B.cTc(d),!1,w,w,w,w,w,w,w,A.h("Denunciar "+B.d_2(x.a),w,w,w,w,C.c5p,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jp(!1,w,w,w,!0,w,w,w,!0,w,C.aDp,w,w,w,w,new B.cTd(d),!1,w,w,w,w,w,C.c8c,w,A.h("Bloquear "+x.d,w,w,w,w,D.hW,w,w),w,w,w))
v.push(A.jp(!1,w,w,w,!0,w,w,w,!0,w,C.aD7,w,w,w,w,new B.cTe(d),!1,w,w,w,w,w,w,w,D.d1,w,w,w))
return A.bF(!0,new A.S(D.ck,A.x(v,D.u,D.h,D.I),w),w,D.Y,!0)},
$S:33}
B.cTc.prototype={
$0(){return A.an(this.a,!1).ao("report")},
$S:0}
B.cTd.prototype={
$0(){return A.an(this.a,!1).ao("block")},
$S:0}
B.cTe.prototype={
$0(){return A.an(this.a,!1).by()},
$S:0}
B.cGo.prototype={
$1(d){var x,w,v=null,u=A.a([new A.S(C.atr,A.h("Porque queres denunciar esta "+B.d_2(this.a)+"?",v,v,v,v,E.aas,v,v),v),C.bL2],y.u)
for(x=0;x<6;++x){w=C.buw[x]
u.push(A.jp(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cGn(d,w),!1,v,v,v,v,v,v,v,A.h(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bF(!0,new A.S(D.ck,A.x(u,D.E,D.h,D.I),v),v,D.Y,!0)},
$S:33}
B.cGn.prototype={
$0(){return A.an(this.a,!1).ao(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Vq,A.fk)
w(A.bt,[B.cTf,B.cGo])
w(A.bU,[B.cTc,B.cTd,B.cTe,B.cGn])})()
var y={e:A.B("cH"),u:A.B("r<e>"),w:A.B("c"),q:A.B("dk"),b:A.B("@"),v:A.B("~")};(function constants(){var x=a.makeConstList
C.N6=new A.a3(0,0,0,2)
C.atr=new A.a3(20,8,20,4)
C.Pj=new A.b7(G.vo,null,D.fX,null,null,null)
C.aD7=new A.b7(D.hb,null,null,null,null,null)
C.aDp=new A.b7(D.nW,null,D.x,null,null,null)
C.bRY=new A.W("offensive","Ofensivo ou \xf3dio")
C.bR8=new A.W("harassment","Ass\xe9dio ou amea\xe7as")
C.bQG=new A.W("sexual","Conte\xfado sexual")
C.bRR=new A.W("violence","Viol\xeancia")
C.bRv=new A.W("spam","Spam ou burla")
C.bR7=new A.W("other","Outro motivo")
C.buw=x([C.bRY,C.bR8,C.bQG,C.bRR,C.bRv,C.bR7],A.B("r<+(c,c)>"))
C.asT=new A.a3(20,0,20,6)
C.cdT=new A.F("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.ke,null,null,null,null,null,null,null)
C.bL2=new A.S(C.asT,C.cdT,null)
C.a6U=new B.Vq(0,"galleryPhoto")
C.H2=new B.Vq(1,"galleryComment")
C.H3=new B.Vq(2,"groupMessage")
C.rt=new B.Vq(3,"message")
C.c5p=new A.O(!0,D.fX,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.c8c=new A.F("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["VGml3iRvEG/PtivI/mAMIKuPhh0="]=a.current})($__dart_deferred_initializers__);