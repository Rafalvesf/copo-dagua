((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dGx(d){var x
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
A:{if(C.a6F===d){x="fotografia"
break A}if(C.GW===d){x="coment\xe1rio"
break A}if(C.GX===d||C.rr===d){x="mensagem"
break A}x=null}return x},
wv(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wv=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a_(0,$.bc(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bO(null,new B.cTh(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wv)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aUZ(d,i,j),$async$wv)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aUG(d,e,g,u),$async$wv)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wv,w)},
aUZ(d,e,f){return B.dIv(d,e,f)},
dIv(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aUZ=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bO(null,new B.cGj(e),!1,d,!0,!1,null,o),$async$aUZ)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.P().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aE("report_content",A.S(["p_kind",B.dGx(e),"p_target",f,"p_reason",n],o,q),q),$async$aUZ)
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
case 7:if(d.e!=null)d.O(y.q).f.a4(A.c6(null,null,null,null,null,D.x,null,A.i(s,null,null,null,null,null,null,null),null,D.T,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aUZ,w)},
Vj:function Vj(d,e){this.a=d
this.b=e},
cTh:function cTh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cTe:function cTe(d){this.a=d},
cTf:function cTf(d){this.a=d},
cTg:function cTg(d){this.a=d},
cGj:function cGj(d){this.a=d},
cGi:function cGi(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[155],B)
C=c[230]
E=c[267]
F=c[162]
G=c[408]
B.Vj.prototype={
I(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cTh.prototype={
$1(d){var x=this,w=null,v=A.a([A.jo(!1,w,w,w,!0,w,w,w,!0,w,C.P3,w,w,w,w,new B.cTe(d),!1,w,w,w,w,w,w,w,A.i("Denunciar "+B.d_2(x.a),w,w,w,w,C.c5G,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jo(!1,w,w,w,!0,w,w,w,!0,w,C.aDj,w,w,w,w,new B.cTf(d),!1,w,w,w,w,w,C.c8r,w,A.i("Bloquear "+x.d,w,w,w,w,D.fS,w,w),w,w,w))
v.push(A.jo(!1,w,w,w,!0,w,w,w,!0,w,C.aCV,w,w,w,w,new B.cTg(d),!1,w,w,w,w,w,w,w,D.cX,w,w,w))
return A.bE(!0,new A.Q(D.cq,A.x(v,D.u,D.h,D.J),w),w,D.Y,!0)},
$S:29}
B.cTe.prototype={
$0(){return A.ao(this.a,!1).ap("report")},
$S:0}
B.cTf.prototype={
$0(){return A.ao(this.a,!1).ap("block")},
$S:0}
B.cTg.prototype={
$0(){return A.ao(this.a,!1).by()},
$S:0}
B.cGj.prototype={
$1(d){var x,w,v=null,u=A.a([new A.Q(C.atb,A.i("Porque queres denunciar esta "+B.d_2(this.a)+"?",v,v,v,v,E.aae,v,v),v),C.bL8],y.u)
for(x=0;x<6;++x){w=C.bun[x]
u.push(A.jo(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cGi(d,w),!1,v,v,v,v,v,v,v,A.i(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bE(!0,new A.Q(D.cq,A.x(u,D.E,D.h,D.J),v),v,D.Y,!0)},
$S:29}
B.cGi.prototype={
$0(){return A.ao(this.a,!1).ap(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Vj,A.fi)
w(A.bx,[B.cTh,B.cGj])
w(A.bS,[B.cTe,B.cTf,B.cTg,B.cGi])})()
var y={e:A.B("cG"),u:A.B("r<e>"),w:A.B("c"),q:A.B("df"),b:A.B("@"),v:A.B("~")};(function constants(){var x=a.makeConstList
C.MW=new A.Z(0,0,0,2)
C.atb=new A.Z(20,8,20,4)
C.P3=new A.b2(G.vp,null,D.fY,null,null,null)
C.aCV=new A.b2(D.hc,null,null,null,null,null)
C.aDj=new A.b2(D.nY,null,D.y,null,null,null)
C.bS9=new A.V("offensive","Ofensivo ou \xf3dio")
C.bRj=new A.V("harassment","Ass\xe9dio ou amea\xe7as")
C.bQL=new A.V("sexual","Conte\xfado sexual")
C.bS2=new A.V("violence","Viol\xeancia")
C.bRG=new A.V("spam","Spam ou burla")
C.bRg=new A.V("other","Outro motivo")
C.bun=x([C.bS9,C.bRj,C.bQL,C.bS2,C.bRG,C.bRg],A.B("r<+(c,c)>"))
C.asA=new A.Z(20,0,20,6)
C.ceb=new A.F("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.l5,null,null,null,null,null,null,null)
C.bL8=new A.Q(C.asA,C.ceb,null)
C.a6F=new B.Vj(0,"galleryPhoto")
C.GW=new B.Vj(1,"galleryComment")
C.GX=new B.Vj(2,"groupMessage")
C.rr=new B.Vj(3,"message")
C.c5G=new A.O(!0,D.fY,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.c8r=new A.F("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["clt+cEjA+vEPbLtvRUcZP6axfRk="]=a.current})($__dart_deferred_initializers__);