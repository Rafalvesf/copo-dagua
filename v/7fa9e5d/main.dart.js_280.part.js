((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dG3(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
cZJ(d){var x
A:{if(C.a6Q===d){x="fotografia"
break A}if(C.H4===d){x="coment\xe1rio"
break A}if(C.H5===d||C.rs===d){x="mensagem"
break A}x=null}return x},
wx(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wx=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a0(0,$.bc(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.C(h).length===0?"esta pessoa":D.f.C(h)
x=3
return A.d(A.bQ(null,new B.cSZ(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wx)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aV1(d,i,j),$async$wx)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.al1(d,e,g,u),$async$wx)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wx,w)},
aV1(d,e,f){return B.dI1(d,e,f)},
dI1(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aV1=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bQ(null,new B.cG8(e),!1,d,!0,!1,null,o),$async$aV1)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.P().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aF("report_content",A.R(["p_kind",B.dG3(e),"p_target",f,"p_reason",n],o,q),q),$async$aV1)
case 8:s="Obrigado. A equipa vai rever esta "+B.cZJ(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.O(y.q).f.a4(A.c7(null,null,null,null,null,D.y,null,A.h(s,null,null,null,null,null,null,null),null,D.U,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aV1,w)},
Vo:function Vo(d,e){this.a=d
this.b=e},
cSZ:function cSZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cSW:function cSW(d){this.a=d},
cSX:function cSX(d){this.a=d},
cSY:function cSY(d){this.a=d},
cG8:function cG8(d){this.a=d},
cG7:function cG7(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[156],B)
C=c[238]
E=c[275]
F=c[164]
G=c[413]
B.Vo.prototype={
I(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cSZ.prototype={
$1(d){var x=this,w=null,v=A.a([A.jo(!1,w,w,w,!0,w,w,w,!0,w,C.Pf,w,w,w,w,new B.cSW(d),!1,w,w,w,w,w,w,w,A.h("Denunciar "+B.cZJ(x.a),w,w,w,w,C.c5l,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jo(!1,w,w,w,!0,w,w,w,!0,w,C.aDl,w,w,w,w,new B.cSX(d),!1,w,w,w,w,w,C.c89,w,A.h("Bloquear "+x.d,w,w,w,w,D.hV,w,w),w,w,w))
v.push(A.jo(!1,w,w,w,!0,w,w,w,!0,w,C.aD5,w,w,w,w,new B.cSY(d),!1,w,w,w,w,w,w,w,D.d3,w,w,w))
return A.bF(!0,new A.S(D.cn,A.x(v,D.u,D.h,D.I),w),w,D.Y,!0)},
$S:33}
B.cSW.prototype={
$0(){return A.ao(this.a,!1).ao("report")},
$S:0}
B.cSX.prototype={
$0(){return A.ao(this.a,!1).ao("block")},
$S:0}
B.cSY.prototype={
$0(){return A.ao(this.a,!1).by()},
$S:0}
B.cG8.prototype={
$1(d){var x,w,v=null,u=A.a([new A.S(C.atr,A.h("Porque queres denunciar esta "+B.cZJ(this.a)+"?",v,v,v,v,E.aar,v,v),v),C.bL_],y.u)
for(x=0;x<6;++x){w=C.bus[x]
u.push(A.jo(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cG7(d,w),!1,v,v,v,v,v,v,v,A.h(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bF(!0,new A.S(D.cn,A.x(u,D.E,D.h,D.I),v),v,D.Y,!0)},
$S:33}
B.cG7.prototype={
$0(){return A.ao(this.a,!1).ao(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Vo,A.fj)
w(A.bz,[B.cSZ,B.cG8])
w(A.bM,[B.cSW,B.cSX,B.cSY,B.cG7])})()
var y={e:A.B("cH"),u:A.B("r<e>"),w:A.B("c"),q:A.B("dj"),b:A.B("@"),v:A.B("~")};(function constants(){var x=a.makeConstList
C.N3=new A.a3(0,0,0,2)
C.atr=new A.a3(20,8,20,4)
C.Pf=new A.b8(G.vm,null,D.fW,null,null,null)
C.aD5=new A.b8(D.h9,null,null,null,null,null)
C.aDl=new A.b8(D.nT,null,D.x,null,null,null)
C.bRT=new A.Z("offensive","Ofensivo ou \xf3dio")
C.bR3=new A.Z("harassment","Ass\xe9dio ou amea\xe7as")
C.bQB=new A.Z("sexual","Conte\xfado sexual")
C.bRM=new A.Z("violence","Viol\xeancia")
C.bRq=new A.Z("spam","Spam ou burla")
C.bR2=new A.Z("other","Outro motivo")
C.bus=x([C.bRT,C.bR3,C.bQB,C.bRM,C.bRq,C.bR2],A.B("r<+(c,c)>"))
C.asT=new A.a3(20,0,20,6)
C.cdP=new A.E("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.kh,null,null,null,null,null,null,null)
C.bL_=new A.S(C.asT,C.cdP,null)
C.a6Q=new B.Vo(0,"galleryPhoto")
C.H4=new B.Vo(1,"galleryComment")
C.H5=new B.Vo(2,"groupMessage")
C.rs=new B.Vo(3,"message")
C.c5l=new A.O(!0,D.fW,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.c89=new A.E("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["kZCMHcqq/ZLRYVcJqozBjDr+AAY="]=a.current})($__dart_deferred_initializers__);