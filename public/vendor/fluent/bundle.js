/* @ds-bundle: {"format":4,"namespace":"Fluent","components":[{"name":"Button"},{"name":"CompoundButton"},{"name":"ToggleButton"},{"name":"AnchorButton"},{"name":"MenuButton"},{"name":"Link"},{"name":"TextInput"},{"name":"Textarea"},{"name":"Checkbox"},{"name":"RadioGroup"},{"name":"Switch"},{"name":"Slider"},{"name":"Dropdown"},{"name":"Field"},{"name":"Label"},{"name":"MessageBar"},{"name":"Badge"},{"name":"CounterBadge"},{"name":"ProgressBar"},{"name":"Spinner"},{"name":"RatingDisplay"},{"name":"Tooltip"},{"name":"Avatar"},{"name":"Image"},{"name":"TabList"},{"name":"Menu"},{"name":"Accordion"},{"name":"Tree"},{"name":"Divider"},{"name":"Text"},{"name":"Dialog"},{"name":"Drawer"}]} */
/* @fluentui/web-components 3.2.1 (MIT, Microsoft) — all elements defined with the "fluent-" prefix; window.Fluent exposes the element classes, option enums and setTheme. */
var Fluent=(()=>{var gl=Object.defineProperty;var ag=Object.getOwnPropertyDescriptor;var sg=Object.getOwnPropertyNames;var lg=Object.prototype.hasOwnProperty;var cg=(o,e)=>{for(var t in e)gl(o,t,{get:e[t],enumerable:!0})},dg=(o,e,t,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of sg(e))!lg.call(o,i)&&i!==t&&gl(o,i,{get:()=>e[i],enumerable:!(r=ag(e,i))||r.enumerable});return o};var ug=o=>dg(gl({},"__esModule",{value:!0}),o);var Dk={};cg(Dk,{Accordion:()=>ao,AccordionDefinition:()=>rn,AccordionExpandMode:()=>nr,AccordionItem:()=>Co,AccordionItemDefinition:()=>en,AccordionItemMarkerPosition:()=>vl,AccordionItemSize:()=>bl,AccordionItemStyles:()=>Ji,AccordionItemTemplate:()=>Qi,AccordionStyles:()=>tn,AccordionTemplate:()=>on,AnchorButton:()=>Ao,AnchorButtonAppearance:()=>Ud,AnchorButtonDefinition:()=>sn,AnchorButtonShape:()=>Kd,AnchorButtonSize:()=>Yd,AnchorButtonTemplate:()=>an,AnchorTarget:()=>nn,Avatar:()=>Rt,AvatarActive:()=>Qd,AvatarAppearance:()=>tu,AvatarColor:()=>Vr,AvatarDefinition:()=>dn,AvatarNamedColor:()=>_r,AvatarShape:()=>eu,AvatarSize:()=>ou,AvatarStyles:()=>ln,AvatarTemplate:()=>cn,Badge:()=>zo,BadgeAppearance:()=>ru,BadgeColor:()=>iu,BadgeDefinition:()=>hn,BadgeShape:()=>nu,BadgeSize:()=>au,BadgeStyles:()=>un,BadgeTemplate:()=>pn,BaseAccordionItem:()=>Bt,BaseAnchor:()=>ze,BaseAvatar:()=>ut,BaseButton:()=>Ne,BaseCheckbox:()=>Ae,BaseCounterBadge:()=>pt,BaseDivider:()=>lo,BaseDropdown:()=>ie,BaseField:()=>Ct,BaseMenuList:()=>Lo,BaseProgressBar:()=>Ft,BaseRadioGroup:()=>je,BaseRatingDisplay:()=>bt,BaseSpinner:()=>$r,BaseTablist:()=>vt,BaseTextArea:()=>he,BaseTextInput:()=>K,BaseTree:()=>Vt,Button:()=>ot,ButtonAppearance:()=>wt,ButtonDefinition:()=>fn,ButtonFormTarget:()=>qd,ButtonShape:()=>Nt,ButtonSize:()=>Tt,ButtonStyles:()=>lt,ButtonTemplate:()=>gn,ButtonType:()=>Fo,Checkbox:()=>Eo,CheckboxDefinition:()=>xn,CheckboxShape:()=>lu,CheckboxSize:()=>cu,CheckboxStyles:()=>bn,CheckboxTemplate:()=>vn,CompoundButton:()=>sr,CompoundButtonAppearance:()=>hu,CompoundButtonDefinition:()=>Sn,CompoundButtonShape:()=>mu,CompoundButtonSize:()=>gu,CompoundButtonStyles:()=>yn,CompoundButtonTemplate:()=>kn,CounterBadge:()=>ht,CounterBadgeAppearance:()=>fu,CounterBadgeColor:()=>bu,CounterBadgeDefinition:()=>Nn,CounterBadgeShape:()=>vu,CounterBadgeSize:()=>xu,CounterBadgeStyles:()=>Bn,CounterBadgeTagName:()=>$n,CounterBadgeTemplate:()=>wn,Dialog:()=>De,DialogBody:()=>cr,DialogBodyDefinition:()=>In,DialogBodyStyles:()=>Fn,DialogBodyTemplate:()=>An,DialogDefinition:()=>Cn,DialogStyles:()=>Tn,DialogTemplate:()=>Pn,DialogType:()=>Pt,Direction:()=>gt,Divider:()=>dr,DividerAlignContent:()=>yu,DividerAppearance:()=>ku,DividerDefinition:()=>En,DividerOrientation:()=>jr,DividerRole:()=>so,DividerStyles:()=>zn,DividerTemplate:()=>Dn,Drawer:()=>Oe,DrawerBody:()=>qr,DrawerBodyDefinition:()=>_n,DrawerBodyStyles:()=>On,DrawerBodyTemplate:()=>Rn,DrawerDefinition:()=>Ln,DrawerPosition:()=>om,DrawerSize:()=>rm,DrawerStyles:()=>Hn,DrawerTemplate:()=>Mn,DrawerType:()=>Ho,Dropdown:()=>pr,DropdownAppearance:()=>$u,DropdownDefinition:()=>Xn,DropdownOption:()=>ke,DropdownOptionDefinition:()=>Ba,DropdownOptionStyles:()=>Sa,DropdownOptionTemplate:()=>$a,DropdownSize:()=>Bu,DropdownStyles:()=>Vn,DropdownTemplate:()=>Gn,DropdownType:()=>ur,Field:()=>hr,FieldDefinition:()=>Kn,FieldLabelPosition:()=>Nu,FieldStyles:()=>qn,FieldTemplate:()=>Un,FluentDesignSystem:()=>c,Image:()=>mr,ImageDefinition:()=>Jn,ImageFit:()=>Tu,ImageShape:()=>Pu,ImageStyles:()=>Yn,ImageTemplate:()=>Zn,Label:()=>Mo,LabelDefinition:()=>ta,LabelSize:()=>Cu,LabelStyles:()=>Qn,LabelTemplate:()=>ea,LabelWeight:()=>Fu,Link:()=>gr,LinkAppearance:()=>Au,LinkDefinition:()=>ia,LinkStyles:()=>oa,LinkTarget:()=>Iu,LinkTemplate:()=>ra,Listbox:()=>ft,ListboxDefinition:()=>sa,ListboxStyles:()=>na,ListboxTemplate:()=>aa,Menu:()=>rt,MenuButton:()=>fr,MenuButtonAppearance:()=>zu,MenuButtonDefinition:()=>ca,MenuButtonShape:()=>Du,MenuButtonSize:()=>Eu,MenuButtonStyles:()=>lt,MenuButtonTemplate:()=>la,MenuDefinition:()=>va,MenuItem:()=>Re,MenuItemDefinition:()=>pa,MenuItemRole:()=>pe,MenuItemStyles:()=>da,MenuItemTemplate:()=>ua,MenuList:()=>br,MenuListDefinition:()=>ga,MenuListStyles:()=>ha,MenuListTemplate:()=>ma,MenuStyles:()=>fa,MenuTemplate:()=>ba,MessageBar:()=>vr,MessageBarDefinition:()=>ka,MessageBarIntent:()=>Lu,MessageBarLayout:()=>Hu,MessageBarShape:()=>Mu,MessageBarStyles:()=>xa,MessageBarTemplate:()=>ya,Orientation:()=>ye,ProgressBar:()=>xr,ProgressBarDefinition:()=>Ta,ProgressBarShape:()=>Ru,ProgressBarStyles:()=>wa,ProgressBarTemplate:()=>Na,ProgressBarThickness:()=>Ou,ProgressBarValidationState:()=>_u,Radio:()=>kr,RadioDefinition:()=>za,RadioGroup:()=>yr,RadioGroupDefinition:()=>Fa,RadioGroupOrientation:()=>Zr,RadioGroupStyles:()=>Pa,RadioGroupTemplate:()=>Ca,RadioStyles:()=>Aa,RadioTemplate:()=>Ia,RatingDisplay:()=>Sr,RatingDisplayColor:()=>Vu,RatingDisplayDefinition:()=>Ma,RatingDisplaySize:()=>Wu,RatingDisplayStyles:()=>Ha,RatingDisplayTemplate:()=>Ea,Slider:()=>ce,SliderDefinition:()=>Va,SliderMode:()=>Oa,SliderOrientation:()=>La,SliderSize:()=>ju,SliderStyles:()=>Ra,SliderTemplate:()=>_a,Spinner:()=>Br,SpinnerAppearance:()=>Xu,SpinnerDefinition:()=>Ga,SpinnerSize:()=>qu,SpinnerStyles:()=>Wa,SpinnerTemplate:()=>ja,StartEnd:()=>xe,Switch:()=>wr,SwitchDefinition:()=>Ua,SwitchLabelPosition:()=>Uu,SwitchStyles:()=>Xa,SwitchTemplate:()=>qa,Tab:()=>po,TabDefinition:()=>Za,TabStyles:()=>Ka,TabTemplate:()=>Ya,Tablist:()=>Nr,TablistAppearance:()=>Ku,TablistDefinition:()=>es,TablistOrientation:()=>Ro,TablistSize:()=>Yu,TablistStyles:()=>Ja,TablistTemplate:()=>Qa,Text:()=>Tr,TextAlign:()=>ap,TextArea:()=>_o,TextAreaAppearance:()=>ts,TextAreaAppearancesForDisplayShadow:()=>Ju,TextAreaAutocomplete:()=>Qu,TextAreaDefinition:()=>is,TextAreaResize:()=>ep,TextAreaSize:()=>Zu,TextAreaStyles:()=>os,TextAreaTemplate:()=>rs,TextDefinition:()=>us,TextFont:()=>ip,TextInput:()=>Vo,TextInputAppearance:()=>op,TextInputControlSize:()=>tp,TextInputDefinition:()=>ls,TextInputStyles:()=>as,TextInputTemplate:()=>ss,TextInputType:()=>ns,TextSize:()=>rp,TextStyles:()=>cs,TextTemplate:()=>ds,TextWeight:()=>np,ToggleButton:()=>ho,ToggleButtonAppearance:()=>sp,ToggleButtonDefinition:()=>ms,ToggleButtonShape:()=>lp,ToggleButtonSize:()=>cp,ToggleButtonStyles:()=>ps,ToggleButtonTemplate:()=>hs,Tooltip:()=>At,TooltipDefinition:()=>bs,TooltipPositioningOption:()=>dp,TooltipStyles:()=>gs,TooltipTemplate:()=>fs,Tree:()=>mo,TreeDefinition:()=>ys,TreeItem:()=>fo,TreeItemDefinition:()=>$s,TreeItemStyles:()=>ks,TreeItemTemplate:()=>Ss,TreeStyles:()=>vs,TreeTemplate:()=>xs,ValidationFlags:()=>He,borderRadius2XLarge:()=>ey,borderRadius3XLarge:()=>ty,borderRadius4XLarge:()=>oy,borderRadius5XLarge:()=>ry,borderRadius6XLarge:()=>iy,borderRadiusCircular:()=>ee,borderRadiusLarge:()=>Mi,borderRadiusMedium:()=>S,borderRadiusNone:()=>Jt,borderRadiusSmall:()=>fe,borderRadiusXLarge:()=>Li,colorBackgroundOverlay:()=>Hr,colorBrandBackground:()=>yi,colorBrandBackground2:()=>$i,colorBrandBackground2Hover:()=>wb,colorBrandBackground2Pressed:()=>Nb,colorBrandBackground3Static:()=>Tb,colorBrandBackground4Static:()=>Pb,colorBrandBackgroundHover:()=>ki,colorBrandBackgroundInverted:()=>Cb,colorBrandBackgroundInvertedHover:()=>Fb,colorBrandBackgroundInvertedPressed:()=>Ab,colorBrandBackgroundInvertedSelected:()=>Ib,colorBrandBackgroundPressed:()=>Si,colorBrandBackgroundSelected:()=>hc,colorBrandBackgroundStatic:()=>Us,colorBrandForeground1:()=>So,colorBrandForeground2:()=>ac,colorBrandForeground2Hover:()=>Ef,colorBrandForeground2Pressed:()=>Hf,colorBrandForegroundInverted:()=>Mf,colorBrandForegroundInvertedHover:()=>Lf,colorBrandForegroundInvertedPressed:()=>Of,colorBrandForegroundLink:()=>Yl,colorBrandForegroundLinkHover:()=>Zl,colorBrandForegroundLinkPressed:()=>Jl,colorBrandForegroundLinkSelected:()=>wf,colorBrandForegroundOnLight:()=>Rf,colorBrandForegroundOnLightHover:()=>_f,colorBrandForegroundOnLightPressed:()=>Vf,colorBrandForegroundOnLightSelected:()=>Wf,colorBrandShadowAmbient:()=>sv,colorBrandShadowKey:()=>lv,colorBrandStroke1:()=>Bi,colorBrandStroke2:()=>wi,colorBrandStroke2Contrast:()=>Zb,colorBrandStroke2Hover:()=>Kb,colorBrandStroke2Pressed:()=>Yb,colorCompoundBrandBackground:()=>Ye,colorCompoundBrandBackgroundHover:()=>ct,colorCompoundBrandBackgroundPressed:()=>dt,colorCompoundBrandForeground1:()=>Tf,colorCompoundBrandForeground1Hover:()=>oc,colorCompoundBrandForeground1Pressed:()=>rc,colorCompoundBrandStroke:()=>$e,colorCompoundBrandStrokeHover:()=>fc,colorCompoundBrandStrokePressed:()=>Ni,colorNeutralBackground1:()=>w,colorNeutralBackground1Hover:()=>qt,colorNeutralBackground1Pressed:()=>Ko,colorNeutralBackground1Selected:()=>gi,colorNeutralBackground2:()=>jf,colorNeutralBackground2Hover:()=>Gf,colorNeutralBackground2Pressed:()=>Xf,colorNeutralBackground2Selected:()=>qf,colorNeutralBackground3:()=>Ht,colorNeutralBackground3Hover:()=>Uf,colorNeutralBackground3Pressed:()=>Kf,colorNeutralBackground3Selected:()=>Yf,colorNeutralBackground4:()=>lc,colorNeutralBackground4Hover:()=>Zf,colorNeutralBackground4Pressed:()=>Jf,colorNeutralBackground4Selected:()=>Qf,colorNeutralBackground5:()=>cc,colorNeutralBackground5Hover:()=>eb,colorNeutralBackground5Pressed:()=>tb,colorNeutralBackground5Selected:()=>ob,colorNeutralBackground6:()=>Ut,colorNeutralBackground7:()=>rb,colorNeutralBackground7Hover:()=>ib,colorNeutralBackground7Pressed:()=>nb,colorNeutralBackground7Selected:()=>ab,colorNeutralBackground8:()=>sb,colorNeutralBackgroundAlpha:()=>pb,colorNeutralBackgroundAlpha2:()=>hb,colorNeutralBackgroundDisabled:()=>Ie,colorNeutralBackgroundDisabled2:()=>vb,colorNeutralBackgroundInverted:()=>fi,colorNeutralBackgroundInvertedDisabled:()=>xb,colorNeutralBackgroundInvertedHover:()=>lb,colorNeutralBackgroundInvertedPressed:()=>cb,colorNeutralBackgroundInvertedSelected:()=>db,colorNeutralBackgroundStatic:()=>ub,colorNeutralCardBackground:()=>zb,colorNeutralCardBackgroundDisabled:()=>Mb,colorNeutralCardBackgroundHover:()=>Db,colorNeutralCardBackgroundPressed:()=>Eb,colorNeutralCardBackgroundSelected:()=>Hb,colorNeutralForeground1:()=>C,colorNeutralForeground1Hover:()=>hi,colorNeutralForeground1Pressed:()=>Gl,colorNeutralForeground1Selected:()=>bf,colorNeutralForeground1Static:()=>sc,colorNeutralForeground2:()=>ge,colorNeutralForeground2BrandHover:()=>yo,colorNeutralForeground2BrandPressed:()=>ko,colorNeutralForeground2BrandSelected:()=>Xl,colorNeutralForeground2Hover:()=>nt,colorNeutralForeground2Link:()=>Ql,colorNeutralForeground2LinkHover:()=>ec,colorNeutralForeground2LinkPressed:()=>tc,colorNeutralForeground2LinkSelected:()=>Nf,colorNeutralForeground2Pressed:()=>at,colorNeutralForeground2Selected:()=>qo,colorNeutralForeground3:()=>j,colorNeutralForeground3BrandHover:()=>vf,colorNeutralForeground3BrandPressed:()=>xf,colorNeutralForeground3BrandSelected:()=>yf,colorNeutralForeground3Hover:()=>ql,colorNeutralForeground3Pressed:()=>Ul,colorNeutralForeground3Selected:()=>Kl,colorNeutralForeground4:()=>Uo,colorNeutralForeground5:()=>kf,colorNeutralForeground5Hover:()=>Sf,colorNeutralForeground5Pressed:()=>$f,colorNeutralForeground5Selected:()=>Bf,colorNeutralForegroundDisabled:()=>z,colorNeutralForegroundInverted:()=>We,colorNeutralForegroundInverted2:()=>Cf,colorNeutralForegroundInvertedDisabled:()=>Df,colorNeutralForegroundInvertedHover:()=>ic,colorNeutralForegroundInvertedLink:()=>Ff,colorNeutralForegroundInvertedLinkHover:()=>Af,colorNeutralForegroundInvertedLinkPressed:()=>If,colorNeutralForegroundInvertedLinkSelected:()=>zf,colorNeutralForegroundInvertedPressed:()=>nc,colorNeutralForegroundInvertedSelected:()=>Pf,colorNeutralForegroundOnBrand:()=>Ke,colorNeutralForegroundStaticInverted:()=>mi,colorNeutralShadowAmbient:()=>bc,colorNeutralShadowAmbientDarker:()=>nv,colorNeutralShadowAmbientLighter:()=>rv,colorNeutralShadowKey:()=>vc,colorNeutralShadowKeyDarker:()=>av,colorNeutralShadowKeyLighter:()=>iv,colorNeutralStencil1:()=>yb,colorNeutralStencil1Alpha:()=>Sb,colorNeutralStencil2:()=>kb,colorNeutralStencil2Alpha:()=>$b,colorNeutralStroke1:()=>ve,colorNeutralStroke1Hover:()=>Qe,colorNeutralStroke1Pressed:()=>St,colorNeutralStroke1Selected:()=>Ob,colorNeutralStroke2:()=>Yt,colorNeutralStroke3:()=>mc,colorNeutralStroke4:()=>Rb,colorNeutralStroke4Hover:()=>_b,colorNeutralStroke4Pressed:()=>Vb,colorNeutralStroke4Selected:()=>Wb,colorNeutralStrokeAccessible:()=>be,colorNeutralStrokeAccessibleHover:()=>Ze,colorNeutralStrokeAccessiblePressed:()=>Je,colorNeutralStrokeAccessibleSelected:()=>Lb,colorNeutralStrokeAlpha:()=>tv,colorNeutralStrokeAlpha2:()=>ov,colorNeutralStrokeDisabled:()=>de,colorNeutralStrokeDisabled2:()=>Jb,colorNeutralStrokeInvertedDisabled:()=>Qb,colorNeutralStrokeOnBrand:()=>Gb,colorNeutralStrokeOnBrand2:()=>gc,colorNeutralStrokeOnBrand2Hover:()=>Xb,colorNeutralStrokeOnBrand2Pressed:()=>qb,colorNeutralStrokeOnBrand2Selected:()=>Ub,colorNeutralStrokeSubtle:()=>jb,colorPaletteAnchorBackground2:()=>Ic,colorPaletteAnchorBorderActive:()=>Uv,colorPaletteAnchorForeground2:()=>zc,colorPaletteBeigeBackground2:()=>Dc,colorPaletteBeigeBorderActive:()=>Kv,colorPaletteBeigeForeground2:()=>Ec,colorPaletteBerryBackground1:()=>Bv,colorPaletteBerryBackground2:()=>wv,colorPaletteBerryBackground3:()=>Nv,colorPaletteBerryBorder1:()=>Pv,colorPaletteBerryBorder2:()=>Cv,colorPaletteBerryBorderActive:()=>Tv,colorPaletteBerryForeground1:()=>Fv,colorPaletteBerryForeground2:()=>Av,colorPaletteBerryForeground3:()=>Iv,colorPaletteBlueBackground2:()=>Hc,colorPaletteBlueBorderActive:()=>Yv,colorPaletteBlueForeground2:()=>Mc,colorPaletteBrassBackground2:()=>Lc,colorPaletteBrassBorderActive:()=>Zv,colorPaletteBrassForeground2:()=>Oc,colorPaletteBrownBackground2:()=>Rc,colorPaletteBrownBorderActive:()=>Jv,colorPaletteBrownForeground2:()=>_c,colorPaletteCornflowerBackground2:()=>Vc,colorPaletteCornflowerBorderActive:()=>Qv,colorPaletteCornflowerForeground2:()=>Wc,colorPaletteCranberryBackground2:()=>jc,colorPaletteCranberryBorderActive:()=>ex,colorPaletteCranberryForeground2:()=>Gc,colorPaletteDarkGreenBackground2:()=>Xc,colorPaletteDarkGreenBorderActive:()=>tx,colorPaletteDarkGreenForeground2:()=>qc,colorPaletteDarkOrangeBackground1:()=>Ii,colorPaletteDarkOrangeBackground2:()=>mv,colorPaletteDarkOrangeBackground3:()=>zi,colorPaletteDarkOrangeBorder1:()=>Di,colorPaletteDarkOrangeBorder2:()=>fv,colorPaletteDarkOrangeBorderActive:()=>gv,colorPaletteDarkOrangeForeground1:()=>Nc,colorPaletteDarkOrangeForeground2:()=>bv,colorPaletteDarkOrangeForeground3:()=>Ys,colorPaletteDarkRedBackground2:()=>Uc,colorPaletteDarkRedBorderActive:()=>ox,colorPaletteDarkRedForeground2:()=>Kc,colorPaletteForestBackground2:()=>Yc,colorPaletteForestBorderActive:()=>rx,colorPaletteForestForeground2:()=>Zc,colorPaletteGoldBackground2:()=>Jc,colorPaletteGoldBorderActive:()=>ix,colorPaletteGoldForeground2:()=>Qc,colorPaletteGrapeBackground2:()=>ed,colorPaletteGrapeBorderActive:()=>nx,colorPaletteGrapeForeground2:()=>td,colorPaletteGreenBackground1:()=>Fi,colorPaletteGreenBackground2:()=>uv,colorPaletteGreenBackground3:()=>Ai,colorPaletteGreenBorder1:()=>kc,colorPaletteGreenBorder2:()=>Sc,colorPaletteGreenBorderActive:()=>pv,colorPaletteGreenForeground1:()=>$c,colorPaletteGreenForeground2:()=>Bc,colorPaletteGreenForeground3:()=>wc,colorPaletteGreenForegroundInverted:()=>hv,colorPaletteLavenderBackground2:()=>od,colorPaletteLavenderBorderActive:()=>ax,colorPaletteLavenderForeground2:()=>rd,colorPaletteLightGreenBackground1:()=>Ov,colorPaletteLightGreenBackground2:()=>Rv,colorPaletteLightGreenBackground3:()=>_v,colorPaletteLightGreenBorder1:()=>Wv,colorPaletteLightGreenBorder2:()=>jv,colorPaletteLightGreenBorderActive:()=>Vv,colorPaletteLightGreenForeground1:()=>Gv,colorPaletteLightGreenForeground2:()=>Xv,colorPaletteLightGreenForeground3:()=>qv,colorPaletteLightTealBackground2:()=>id,colorPaletteLightTealBorderActive:()=>sx,colorPaletteLightTealForeground2:()=>nd,colorPaletteLilacBackground2:()=>ad,colorPaletteLilacBorderActive:()=>lx,colorPaletteLilacForeground2:()=>sd,colorPaletteMagentaBackground2:()=>ld,colorPaletteMagentaBorderActive:()=>cx,colorPaletteMagentaForeground2:()=>cd,colorPaletteMarigoldBackground1:()=>zv,colorPaletteMarigoldBackground2:()=>Hi,colorPaletteMarigoldBackground3:()=>Dv,colorPaletteMarigoldBorder1:()=>Ev,colorPaletteMarigoldBorder2:()=>Hv,colorPaletteMarigoldBorderActive:()=>Fc,colorPaletteMarigoldForeground1:()=>Mv,colorPaletteMarigoldForeground2:()=>Ac,colorPaletteMarigoldForeground3:()=>Lv,colorPaletteMinkBackground2:()=>dd,colorPaletteMinkBorderActive:()=>dx,colorPaletteMinkForeground2:()=>ud,colorPaletteNavyBackground2:()=>pd,colorPaletteNavyBorderActive:()=>ux,colorPaletteNavyForeground2:()=>hd,colorPalettePeachBackground2:()=>md,colorPalettePeachBorderActive:()=>px,colorPalettePeachForeground2:()=>gd,colorPalettePinkBackground2:()=>fd,colorPalettePinkBorderActive:()=>hx,colorPalettePinkForeground2:()=>bd,colorPalettePlatinumBackground2:()=>vd,colorPalettePlatinumBorderActive:()=>mx,colorPalettePlatinumForeground2:()=>xd,colorPalettePlumBackground2:()=>yd,colorPalettePlumBorderActive:()=>gx,colorPalettePlumForeground2:()=>kd,colorPalettePumpkinBackground2:()=>Sd,colorPalettePumpkinBorderActive:()=>fx,colorPalettePumpkinForeground2:()=>$d,colorPalettePurpleBackground2:()=>Bd,colorPalettePurpleBorderActive:()=>bx,colorPalettePurpleForeground2:()=>wd,colorPaletteRedBackground1:()=>Ti,colorPaletteRedBackground2:()=>xc,colorPaletteRedBackground3:()=>Pi,colorPaletteRedBorder1:()=>Ci,colorPaletteRedBorder2:()=>Mr,colorPaletteRedBorderActive:()=>cv,colorPaletteRedForeground1:()=>Zo,colorPaletteRedForeground2:()=>yc,colorPaletteRedForeground3:()=>Ks,colorPaletteRedForegroundInverted:()=>dv,colorPaletteRoyalBlueBackground2:()=>Nd,colorPaletteRoyalBlueBorderActive:()=>vx,colorPaletteRoyalBlueForeground2:()=>Td,colorPaletteSeafoamBackground2:()=>Pd,colorPaletteSeafoamBorderActive:()=>xx,colorPaletteSeafoamForeground2:()=>Cd,colorPaletteSteelBackground2:()=>Fd,colorPaletteSteelBorderActive:()=>yx,colorPaletteSteelForeground2:()=>Ad,colorPaletteTealBackground2:()=>Id,colorPaletteTealBorderActive:()=>kx,colorPaletteTealForeground2:()=>zd,colorPaletteYellowBackground1:()=>Tc,colorPaletteYellowBackground2:()=>vv,colorPaletteYellowBackground3:()=>Pc,colorPaletteYellowBorder1:()=>Cc,colorPaletteYellowBorder2:()=>yv,colorPaletteYellowBorderActive:()=>xv,colorPaletteYellowForeground1:()=>kv,colorPaletteYellowForeground2:()=>Ei,colorPaletteYellowForeground3:()=>Sv,colorPaletteYellowForegroundInverted:()=>$v,colorScrollbarOverlay:()=>Bb,colorStatusDangerBackground1:()=>Vx,colorStatusDangerBackground2:()=>Wx,colorStatusDangerBackground3:()=>jx,colorStatusDangerBackground3Hover:()=>Gx,colorStatusDangerBackground3Pressed:()=>Xx,colorStatusDangerBorder1:()=>Jx,colorStatusDangerBorder2:()=>Qx,colorStatusDangerBorderActive:()=>Zx,colorStatusDangerForeground1:()=>qx,colorStatusDangerForeground2:()=>Ux,colorStatusDangerForeground3:()=>Kx,colorStatusDangerForegroundInverted:()=>Yx,colorStatusSuccessBackground1:()=>Sx,colorStatusSuccessBackground2:()=>$x,colorStatusSuccessBackground3:()=>Bx,colorStatusSuccessBorder1:()=>Fx,colorStatusSuccessBorder2:()=>Ax,colorStatusSuccessBorderActive:()=>Cx,colorStatusSuccessForeground1:()=>wx,colorStatusSuccessForeground2:()=>Nx,colorStatusSuccessForeground3:()=>Tx,colorStatusSuccessForegroundInverted:()=>Px,colorStatusWarningBackground1:()=>Ix,colorStatusWarningBackground2:()=>zx,colorStatusWarningBackground3:()=>Dx,colorStatusWarningBorder1:()=>Rx,colorStatusWarningBorder2:()=>_x,colorStatusWarningBorderActive:()=>Ox,colorStatusWarningForeground1:()=>Ex,colorStatusWarningForeground2:()=>Hx,colorStatusWarningForeground3:()=>Mx,colorStatusWarningForegroundInverted:()=>Lx,colorStrokeFocus1:()=>Zt,colorStrokeFocus2:()=>G,colorSubtleBackground:()=>bi,colorSubtleBackgroundHover:()=>Kt,colorSubtleBackgroundInverted:()=>mb,colorSubtleBackgroundInvertedHover:()=>gb,colorSubtleBackgroundInvertedPressed:()=>fb,colorSubtleBackgroundInvertedSelected:()=>bb,colorSubtleBackgroundLightAlphaHover:()=>dc,colorSubtleBackgroundLightAlphaPressed:()=>uc,colorSubtleBackgroundLightAlphaSelected:()=>pc,colorSubtleBackgroundPressed:()=>Mt,colorSubtleBackgroundSelected:()=>vi,colorTransparentBackground:()=>ne,colorTransparentBackgroundHover:()=>$o,colorTransparentBackgroundPressed:()=>Bo,colorTransparentBackgroundSelected:()=>xi,colorTransparentStroke:()=>_,colorTransparentStrokeDisabled:()=>ev,colorTransparentStrokeInteractive:()=>Yo,curveAccelerateMax:()=>jd,curveAccelerateMid:()=>et,curveAccelerateMin:()=>Gd,curveDecelerateMax:()=>Yi,curveDecelerateMid:()=>tt,curveDecelerateMin:()=>Xd,curveEasyEase:()=>io,curveEasyEaseMax:()=>Zi,curveLinear:()=>ir,display:()=>x,dropdownButtonTemplate:()=>jn,dropdownInputTemplate:()=>Wn,durationFast:()=>my,durationFaster:()=>Po,durationGentle:()=>Or,durationNormal:()=>ro,durationSlow:()=>Wd,durationSlower:()=>Zs,durationUltraFast:()=>rr,durationUltraSlow:()=>Rr,endSlotTemplate:()=>Pe,fontFamilyBase:()=>k,fontFamilyMonospace:()=>Dd,fontFamilyNumeric:()=>Ed,fontSizeBase100:()=>Lt,fontSizeBase200:()=>H,fontSizeBase300:()=>A,fontSizeBase400:()=>J,fontSizeBase500:()=>st,fontSizeBase600:()=>Qt,fontSizeHero1000:()=>Vi,fontSizeHero700:()=>Oi,fontSizeHero800:()=>Ri,fontSizeHero900:()=>_i,fontWeightBold:()=>Jo,fontWeightMedium:()=>Hd,fontWeightRegular:()=>D,fontWeightSemibold:()=>V,getDirection:()=>Kr,isDialog:()=>lr,isDropdown:()=>Su,isDropdownOption:()=>mt,isListbox:()=>Ur,isTab:()=>Oo,lineHeightBase100:()=>wo,lineHeightBase200:()=>L,lineHeightBase300:()=>E,lineHeightBase400:()=>te,lineHeightBase500:()=>eo,lineHeightBase600:()=>Wi,lineHeightHero1000:()=>qi,lineHeightHero700:()=>ji,lineHeightHero800:()=>Gi,lineHeightHero900:()=>Xi,listboxTemplate:()=>sl,roleForMenuItem:()=>ll,setTheme:()=>mp,shadow16:()=>er,shadow16Brand:()=>ly,shadow2:()=>Qo,shadow28:()=>Ld,shadow28Brand:()=>cy,shadow2Brand:()=>ny,shadow4:()=>to,shadow4Brand:()=>ay,shadow64:()=>Ui,shadow64Brand:()=>dy,shadow8:()=>Md,shadow8Brand:()=>sy,spacingHorizontalL:()=>Od,spacingHorizontalM:()=>q,spacingHorizontalMNudge:()=>we,spacingHorizontalNone:()=>uy,spacingHorizontalS:()=>Be,spacingHorizontalSNudge:()=>ae,spacingHorizontalXL:()=>Rd,spacingHorizontalXS:()=>X,spacingHorizontalXXL:()=>No,spacingHorizontalXXS:()=>W,spacingHorizontalXXXL:()=>py,spacingVerticalL:()=>or,spacingVerticalM:()=>_d,spacingVerticalMNudge:()=>tr,spacingVerticalNone:()=>Ki,spacingVerticalS:()=>se,spacingVerticalSNudge:()=>oo,spacingVerticalXL:()=>hy,spacingVerticalXS:()=>$t,spacingVerticalXXL:()=>Ot,spacingVerticalXXS:()=>To,spacingVerticalXXXL:()=>Vd,startSlotTemplate:()=>ue,strokeWidthThick:()=>oe,strokeWidthThicker:()=>Me,strokeWidthThickest:()=>Lr,strokeWidthThin:()=>N,typographyBody1StrongStyles:()=>am,typographyBody1StrongerStyles:()=>sm,typographyBody1Styles:()=>Gr,typographyBody2Styles:()=>nl,typographyCaption1StrongStyles:()=>lm,typographyCaption1StrongerStyles:()=>cm,typographyCaption1Styles:()=>Xr,typographyCaption2StrongStyles:()=>um,typographyCaption2Styles:()=>dm,typographyDisplayStyles:()=>vm,typographyLargeTitleStyles:()=>bm,typographySubtitle1Styles:()=>al,typographySubtitle2StrongerStyles:()=>hm,typographySubtitle2Styles:()=>pm,typographyTitle1Styles:()=>mm,typographyTitle2Styles:()=>gm,typographyTitle3Styles:()=>fm,zIndexBackground:()=>gy,zIndexContent:()=>fy,zIndexDebug:()=>Sy,zIndexFloating:()=>yy,zIndexMessages:()=>xy,zIndexOverlay:()=>by,zIndexPopup:()=>vy,zIndexPriority:()=>ky});var c=Object.freeze({prefix:"fluent",shadowRootMode:"open",registry:globalThis.customElements});function Ts(o){return e=>e?.nodeType!==Node.ELEMENT_NODE?!1:e.tagName.toLowerCase().endsWith(o)}function fl(...o){return o.every(e=>e instanceof HTMLElement)}var bl={small:"small",medium:"medium",large:"large",extraLarge:"extra-large"},vl={start:"start",end:"end"};function Ps(o,e="-accordion-item"){return Ts(e)(o)}var bp=`${c.prefix}-accordion-item`;var bo=class{constructor(e,t,r=!1){this.evaluate=e,this.policy=t,this.isVolatile=r}};var me;(function(o){o[o.needsArrayObservation=1101]="needsArrayObservation",o[o.onlySetDOMPolicyOnce=1201]="onlySetDOMPolicyOnce",o[o.bindingInnerHTMLRequiresTrustedTypes=1202]="bindingInnerHTMLRequiresTrustedTypes",o[o.twoWayBindingRequiresObservables=1203]="twoWayBindingRequiresObservables",o[o.hostBindingWithoutHost=1204]="hostBindingWithoutHost",o[o.unsupportedBindingBehavior=1205]="unsupportedBindingBehavior",o[o.directCallToHTMLTagNotAllowed=1206]="directCallToHTMLTagNotAllowed",o[o.onlySetTemplatePolicyOnce=1207]="onlySetTemplatePolicyOnce",o[o.cannotSetTemplatePolicyAfterCompilation=1208]="cannotSetTemplatePolicyAfterCompilation",o[o.blockedByDOMPolicy=1209]="blockedByDOMPolicy",o[o.invalidHydrationAttributeMarker=1210]="invalidHydrationAttributeMarker",o[o.duplicateRenderInstruction=1211]="duplicateRenderInstruction",o[o.missingElementDefinition=1401]="missingElementDefinition",o[o.noRegistrationForContext=1501]="noRegistrationForContext",o[o.noFactoryForResolver=1502]="noFactoryForResolver",o[o.invalidResolverStrategy=1503]="invalidResolverStrategy",o[o.cannotAutoregisterDependency=1504]="cannotAutoregisterDependency",o[o.cannotResolveKey=1505]="cannotResolveKey",o[o.cannotConstructNativeFunction=1506]="cannotConstructNativeFunction",o[o.cannotJITRegisterNonConstructor=1507]="cannotJITRegisterNonConstructor",o[o.cannotJITRegisterIntrinsic=1508]="cannotJITRegisterIntrinsic",o[o.cannotJITRegisterInterface=1509]="cannotJITRegisterInterface",o[o.invalidResolver=1510]="invalidResolver",o[o.invalidKey=1511]="invalidKey",o[o.noDefaultResolver=1512]="noDefaultResolver",o[o.cyclicDependency=1513]="cyclicDependency",o[o.connectUpdateRequiresController=1514]="connectUpdateRequiresController"})(me||(me={}));var It=o=>typeof o=="function",_e=o=>typeof o=="string",vp=()=>{};var pg=Object.create(null),Se={warn(o,e){},error(o,e){return new Error(`Error ${o}`)},addMessages(o){Object.assign(pg,o)}};var xp=Object.freeze([]);function Pr(){let o=new Map;return Object.freeze({register(e){return o.has(e.type)?!1:(o.set(e.type,e),!0)},getByType(e){return o.get(e)},getForInstance(e){if(e!=null)return o.get(e.constructor)}})}function Cs(){let o=new WeakMap;return function(e){let t=o.get(e);if(t===void 0){let r=Reflect.getPrototypeOf(e);for(;t===void 0&&r!==null;)t=o.get(r),r=Reflect.getPrototypeOf(r);t=t===void 0?[]:t.slice(0),o.set(e,t)}return t}}function Xe(o){o.prototype.toJSON=vp}var Fs=class extends bo{createObserver(){return this}bind(e){return this.evaluate(e.source,e.context)}};Xe(Fs);function As(o,e){return new Fs(o,e)}var Cr=class{constructor(e,t){this.sub1=void 0,this.sub2=void 0,this.spillover=void 0,this.subject=e,this.sub1=t}has(e){return this.spillover===void 0?this.sub1===e||this.sub2===e:this.spillover.indexOf(e)!==-1}subscribe(e){let t=this.spillover;if(t===void 0){if(this.has(e))return;if(this.sub1===void 0){this.sub1=e;return}if(this.sub2===void 0){this.sub2=e;return}this.spillover=[this.sub1,this.sub2,e],this.sub1=void 0,this.sub2=void 0}else t.indexOf(e)===-1&&t.push(e)}unsubscribe(e){let t=this.spillover;if(t===void 0)this.sub1===e?this.sub1=void 0:this.sub2===e&&(this.sub2=void 0);else{let r=t.indexOf(e);r!==-1&&t.splice(r,1)}}notify(e){let t=this.spillover,r=this.subject;if(t===void 0){let i=this.sub1,n=this.sub2;i!==void 0&&i.handleChange(r,e),n!==void 0&&n.handleChange(r,e)}else for(let i=0,n=t.length;i<n;++i)t[i].handleChange(r,e)}},Fr=class{constructor(e){this.subscribers={},this.subjectSubscribers=null,this.subject=e}notify(e){var t,r;(t=this.subscribers[e])===null||t===void 0||t.notify(e),(r=this.subjectSubscribers)===null||r===void 0||r.notify(e)}subscribe(e,t){var r,i;let n;t?n=(r=this.subscribers[t])!==null&&r!==void 0?r:this.subscribers[t]=new Cr(this.subject):n=(i=this.subjectSubscribers)!==null&&i!==void 0?i:this.subjectSubscribers=new Cr(this.subject),n.subscribe(e)}unsubscribe(e,t){var r,i;t?(r=this.subscribers[t])===null||r===void 0||r.unsubscribe(e):(i=this.subjectSubscribers)===null||i===void 0||i.unsubscribe(e)}};var zt=[],xl=[],hg=globalThis.requestAnimationFrame,kl=!0;function mg(){if(xl.length)throw xl.shift()}function gg(o){try{o.call()}catch(e){if(kl)xl.push(e),setTimeout(mg,0);else throw zt.length=0,e}}function yl(){let e=0;for(;e<zt.length;)if(gg(zt[e]),e++,e>1024){for(let t=0,r=zt.length-e;t<r;t++)zt[t]=zt[t+e];zt.length-=e,e=0}zt.length=0}function yp(o){zt.push(o),zt.length<2&&(kl?hg(yl):yl())}var P=Object.freeze({enqueue:yp,next:()=>new Promise(yp),process:yl,setMode:o=>kl=o});var vo=Object.freeze({unknown:void 0,coupled:1}),y=(()=>{let o=P.enqueue,e=/(:|&&|\|\||if|\?\.)/,t=new WeakMap,r,i=g=>{throw Se.error(me.needsArrayObservation)};function n(g){var u;let B=(u=g.$fastController)!==null&&u!==void 0?u:t.get(g);return B===void 0&&(Array.isArray(g)?B=i(g):t.set(g,B=new Fr(g))),B}let s=Cs();class d{constructor(u){this.name=u,this.field=`_${u}`,this.callback=`${u}Changed`}getValue(u){return r!==void 0&&r.watch(u,this.name),u[this.field]}setValue(u,B){let M=this.field,O=u[M];if(O!==B){u[M]=B;let Z=u[this.callback];It(Z)&&Z.call(u,O,B),n(u).notify(this.name)}}}class h extends Cr{constructor(u,B,M=!1){super(u,B),this.expression=u,this.isVolatileBinding=M,this.needsRefresh=!0,this.needsQueue=!0,this.isAsync=!0,this.first=this,this.last=null,this.propertySource=void 0,this.propertyName=void 0,this.notifier=void 0,this.next=void 0}setMode(u){this.isAsync=this.needsQueue=u}bind(u){let B=this.observe(u.source,u.context);return!u.isBound&&this.requiresUnbind(u)&&u.onUnbind(this),B}requiresUnbind(u){return u.sourceLifetime!==vo.coupled||this.first!==this.last||this.first.propertySource!==u.source}unbind(u){this.dispose()}observe(u,B){this.needsRefresh&&this.last!==null&&this.dispose();let M=r;r=this.needsRefresh?this:void 0,this.needsRefresh=this.isVolatileBinding;let O;try{O=this.expression(u,B)}finally{r=M}return O}disconnect(){this.dispose()}dispose(){if(this.last!==null){let u=this.first;for(;u!==void 0;)u.notifier.unsubscribe(this,u.propertyName),u=u.next;this.last=null,this.needsRefresh=this.needsQueue=this.isAsync}}watch(u,B){let M=this.last,O=n(u),Z=M===null?this.first:{};if(Z.propertySource=u,Z.propertyName=B,Z.notifier=O,O.subscribe(this,B),M!==null){if(!this.needsRefresh){let Ge;r=void 0,Ge=M.propertySource[M.propertyName],r=this,u===Ge&&(this.needsRefresh=!0)}M.next=Z}this.last=Z}handleChange(){this.needsQueue?(this.needsQueue=!1,o(this)):this.isAsync||this.call()}call(){this.last!==null&&(this.needsQueue=this.isAsync,this.notify(this))}*records(){let u=this.first;for(;u!==void 0;)yield u,u=u.next}}return Xe(h),Object.freeze({setArrayObserverFactory(g){i=g},getNotifier:n,track(g,u){r&&r.watch(g,u)},trackVolatile(){r&&(r.needsRefresh=!0)},notify(g,u){n(g).notify(u)},defineProperty(g,u){_e(u)&&(u=new d(u)),s(g).push(u),Reflect.defineProperty(g,u.name,{enumerable:!0,get(){return u.getValue(this)},set(B){u.setValue(this,B)}})},getAccessors:s,binding(g,u,B=this.isVolatileBinding(g)){return new h(g,u,B)},isVolatileBinding(g){return e.test(g.toString())}})})();function f(o,e){y.defineProperty(o,e)}var kp=(()=>{let o=null;return{get(){return o},set(e){o=e}}})(),jt=Object.freeze({default:{index:0,length:0,get event(){return jt.getEvent()},eventDetail(){return this.event.detail},eventTarget(){return this.event.target}},getEvent(){return kp.get()},setEvent(o){kp.set(o)}});var Sl=class extends bo{createObserver(e){return y.binding(this.evaluate,e,this.isVolatile)}};function Is(o,e,t=y.isVolatileBinding(o)){return new Sl(o,e,t)}var Y=Object.freeze({none:0,attribute:1,booleanAttribute:2,property:3,content:4,tokenList:5,event:6});var fg=/^[\u0000-\u0020\u007F]+|[\u0000-\u0020\u007F]+$/g,bg=/[\u0000-\u0020\u007F]+/g,vg=/^(?:javascript|vbscript|data):/;function $l(o){return o.replace(fg,"")}function xg(o){try{return decodeURIComponent(o)}catch{return o}}function yg(o){let e=$l(o);for(let t=0;t<3;++t){let r=xg(e);if(r===e)break;e=$l(r)}return e=e.replace(bg,"").toLowerCase(),vg.test(e)}function kg(o){let e=$l(o);return yg(e)?"":e}function Gt(o,e,t,r){return(i,n,s,...d)=>{s!=null&&(s=kg(`${s}`)),r(i,n,s,...d)}}function b(o,e,t,r){throw Se.error(me.blockedByDOMPolicy,{aspectName:t,tagName:o??"text"})}var Sg={"a.href":Gt,"area.href":Gt,"embed.src":b,"form.action":Gt,"frame.src":Gt,"iframe.src":Gt,"iframe.srcdoc":b,"link.href":b,"object.data":b,"script.src":b,"script.text":b},$g={"button.formaction":Gt,"input.formaction":Gt,"object.codebase":b},Bg={"button.formAction":Gt,"input.formAction":Gt,"object.codeBase":b,"script.innerText":b,"script.textContent":b,"style.innerText":b,"style.textContent":b};function wg(o,e,t){var r;let i=e===Y.attribute?$g:e===Y.property?Bg:void 0;if(i){let n=`${o}.${t}`;return(r=i[n])!==null&&r!==void 0?r:Sg[n]}}var Ng={onabort:b,onauxclick:b,onbeforeinput:b,onbeforematch:b,onblur:b,oncancel:b,oncanplay:b,oncanplaythrough:b,onchange:b,onclick:b,onclose:b,oncontextlost:b,oncontextmenu:b,oncontextrestored:b,oncopy:b,oncuechange:b,oncut:b,ondblclick:b,ondrag:b,ondragend:b,ondragenter:b,ondragleave:b,ondragover:b,ondragstart:b,ondrop:b,ondurationchange:b,onemptied:b,onended:b,onerror:b,onfocus:b,onformdata:b,oninput:b,oninvalid:b,onkeydown:b,onkeypress:b,onkeyup:b,onload:b,onloadeddata:b,onloadedmetadata:b,onloadstart:b,onmousedown:b,onmouseenter:b,onmouseleave:b,onmousemove:b,onmouseout:b,onmouseover:b,onmouseup:b,onpaste:b,onpause:b,onplay:b,onplaying:b,onprogress:b,onratechange:b,onreset:b,onresize:b,onscroll:b,onsecuritypolicyviolation:b,onseeked:b,onseeking:b,onselect:b,onslotchange:b,onstalled:b,onsubmit:b,onsuspend:b,ontimeupdate:b,ontoggle:b,onvolumechange:b,onwaiting:b,onwebkitanimationend:b,onwebkitanimationiteration:b,onwebkitanimationstart:b,onwebkittransitionend:b,onwheel:b};function Tg(o,e){if(o===Y.property&&e==="innerHTML")return b;if(o===Y.attribute||o===Y.property||o===Y.event)return Ng[e]}function Sp(o,e,t,r){var i;let n=(i=wg((o??"").toLowerCase(),e,t))!==null&&i!==void 0?i:Tg(e,t);return n?n(o,e,t,r):r}var $p=o=>o,Pg=globalThis.trustedTypes?globalThis.trustedTypes.createPolicy("fast-html",{createHTML:$p}):{createHTML:$p},Bp=Object.freeze({createHTML(o){return Pg.createHTML(o)},protect:Sp}),Bl=Bp,Xt=Object.freeze({get policy(){return Bl},setPolicy(o){if(Bl!==Bp)throw Se.error(me.onlySetDOMPolicyOnce);Bl=o},setAttribute(o,e,t){t==null?o.removeAttribute(e):o.setAttribute(e,t)},setBooleanAttribute(o,e,t){t?o.setAttribute(e,""):o.removeAttribute(e)}});var wl="boolean",wp="reflect",Ar=Object.freeze({locate:Cs()}),Tp={toView(o){return o?"":null},fromView(o){return!!o}};function Np(o){if(o==null)return null;let e=o*1;return isNaN(e)?null:e}var Q={toView(o){let e=Np(o);return e&&e.toString()},fromView:Np},ti=class o{constructor(e,t,r=t.toLowerCase(),i=wp,n){this.guards=new Set,this.Owner=e,this.name=t,this.attribute=r,this.mode=i,this.converter=n,this.fieldName=`_${t}`,this.callbackName=`${t}Changed`,this.hasCallback=this.callbackName in e.prototype,i===wl&&n===void 0&&(this.converter=Tp)}setValue(e,t){let r=e[this.fieldName],i=this.converter;i!==void 0&&(t=i.fromView(t)),r!==t&&(e[this.fieldName]=t,this.tryReflectToAttribute(e),this.hasCallback&&e[this.callbackName](r,t),e.$fastController.notify(this.name))}getValue(e){return y.track(e,this.name),e[this.fieldName]}onAttributeChangedCallback(e,t){this.guards.has(e)||(this.guards.add(e),this.mode===wl?this.setValue(e,t!==null):this.setValue(e,t),this.guards.delete(e))}tryReflectToAttribute(e){let t=this.mode,r=this.guards;r.has(e)||t==="fromView"||P.enqueue(()=>{r.add(e);let i=e[this.fieldName];switch(t){case wp:{let n=this.converter;Xt.setAttribute(e,this.attribute,n!==void 0?n.toView(i):i);break}case wl:Xt.setBooleanAttribute(e,this.attribute,i);break}r.delete(e)})}static collect(e,...t){let r=[];t.push(Ar.locate(e));for(let i=0,n=t.length;i<n;++i){let s=t[i];if(s!==void 0)for(let d=0,h=s.length;d<h;++d){let g=s[d];_e(g)?r.push(new o(e,g)):r.push(new o(e,g.property,g.attribute,g.mode,g.converter))}}return r}};function l(o,e){let t;function r(i,n){arguments.length>1&&(t.property=n),Ar.locate(i.constructor).push(t)}if(arguments.length>1){t={},r(o,e);return}return t=o===void 0?{}:o,r}var Nl;function Pp(o){return o.reduce((e,t)=>(t instanceof qe?e.push(...Pp(t.styles)):e.push(t),e),[])}var qe=class o{get strategy(){return this._strategy===null&&(Nl||o.setDefaultStrategy(o.supportsAdoptedStyleSheets?Cg():Ag()),this.withStrategy(Nl)),this._strategy}constructor(e){this.styles=e,this.targets=new WeakSet,this._strategy=null}addStylesTo(e){this.strategy.addStylesTo(e),this.targets.add(e)}removeStylesFrom(e){this.strategy.removeStylesFrom(e),this.targets.delete(e)}isAttachedTo(e){return this.targets.has(e)}withStrategy(e){return this._strategy=new e(Pp(this.styles)),this}static setDefaultStrategy(e){Nl=e}static normalize(e){return e===void 0?void 0:Array.isArray(e)?new o(e):e instanceof o?e:new o([e])}};qe.supportsAdoptedStyleSheets=Array.isArray(document.adoptedStyleSheets)&&"replace"in CSSStyleSheet.prototype;function Cg(){let o=new Map;return class{constructor(t){this.sheets=t.map(r=>{if(r instanceof CSSStyleSheet)return r;let i=o.get(r);return i===void 0&&(i=new CSSStyleSheet,i.replaceSync(r),o.set(r,i)),i})}addStylesTo(t){let r=t;r.adoptedStyleSheets=[...r.adoptedStyleSheets,...this.sheets]}removeStylesFrom(t){let r=t;r.adoptedStyleSheets=r.adoptedStyleSheets.filter(i=>this.sheets.indexOf(i)===-1)}}}var Fg=0;function Ag(){return class{constructor(e){this.styles=e,this.styleClass=`fast-${++Fg}`}addStylesTo(e){let t=e===document?document.body:e;for(let r=0;r<this.styles.length;r++){let i=document.createElement("style");i.innerHTML=this.styles[r],i.className=this.styleClass,t.append(i)}}removeStylesFrom(e){let t=e===document?document.body:e,r=t.querySelectorAll(`.${this.styleClass}`);for(let i=0,n=r.length;i<n;++i)t.removeChild(r[i])}}}var Tl={define(o,e,t,r,i){r.define(o,e,t)}};var Ig={},Cp=new WeakMap,Pl=Pr(),zs=new WeakMap,Fp=new WeakMap,Ir=Object.freeze({register(o){if(!Pl.register(o))return!1;let e=Ip(o.registry);return Object.prototype.hasOwnProperty.call(e,o.name)||y.defineProperty(e,o.name),e[o.name]=o.type,!0},getByType:Pl.getByType,getForInstance:Pl.getForInstance,whenRegistered:zg});function Ip(o=customElements){if(o===customElements)return Ig;let e=Cp.get(o);return e||(e={},Cp.set(o,e)),e}function Ap(o){return o===void 0?void 0:Ir.getByType(o)}function zg(o,e=customElements){let t=Ip(e);Object.prototype.hasOwnProperty.call(t,o)||y.defineProperty(t,o);let r=Ap(t[o]);return r!==void 0?Promise.resolve(r):new Promise(i=>{let n=y.getNotifier(t),s={handleChange:()=>{let d=Ap(t[o]);d!==void 0&&(n.unsubscribe(s,o),i(d))}};n.subscribe(s,o)})}function zp(o,e){if(Fp.has(e))return!1;let t=zs.get(o),r=t===void 0;t===void 0&&(t=new Set,zs.set(o,t));let i=new WeakRef(e);return t.add(i),Fp.set(e,i),r}function Dp(o,e){let t=zs.get(o);if(t!==void 0){zs.delete(o);for(let r of t){let i=r.deref();i!==void 0&&e(i)}}}var Ep={mode:"open"},Hp={},Mp=new Set,Es=new WeakMap,Ds=new WeakMap,Wo=new WeakMap,Lp=new WeakMap,Dg=new WeakMap;function Eg(o){return It(o)}function Hg(o){return typeof o?.then=="function"}function Op(o,e){if(Ds.delete(o),o.template===void 0&&e!==void 0&&(o.template=e),o.template!==void 0)return Wo.delete(o),Es.delete(o),o.template}function Cl(o,e=o.registry,t){if(!t?.length)return;let r=o,i=Lp.get(r);if(!i?.has(e)){i===void 0&&(i=new WeakSet,Lp.set(r,i)),i.add(e);for(let n of t)n(o)}}function Hs(o){var e;return(e=Dg.get(o))!==null&&e!==void 0?e:null}function Fl(o){if(o.template!==void 0)return Wo.delete(o),o.template;let e=Ds.get(o);if(e)return e;let t=Es.get(o);if(!t)return;Wo.delete(o);let r;try{r=t(o)}catch(i){throw Wo.set(o,i),i}if(Hg(r)){let i=Promise.resolve(r).then(n=>Op(o,n)).catch(n=>{throw Ds.delete(o),Wo.set(o,n),n});return Ds.set(o,i),i}return Op(o,r)}function Mg(o,e){let t=o;if(e===void 0){Wo.delete(t);return}Wo.set(t,e)}var xt=class o{get isDefined(){return this.platformDefined}constructor(e,t=e.definition){var r;this.platformDefined=!1,_e(t)&&(t={name:t}),this.type=e,this.name=t.name,this.registry=(r=t.registry)!==null&&r!==void 0?r:customElements,Eg(t.template)?Es.set(this,t.template):this.template=t.template;let i=e.prototype,n=ti.collect(e,t.attributes),s=new Array(n.length),d={},h={};for(let g=0,u=n.length;g<u;++g){let B=n[g];s[g]=B.attribute,d[B.name]=B,h[B.attribute]=B,y.defineProperty(i,B)}Reflect.defineProperty(e,"observedAttributes",{value:s,enumerable:!0}),this.attributes=n,this.propertyLookup=d,this.attributeLookup=h,this.shadowOptions=t.shadowOptions===void 0?Ep:t.shadowOptions===null?void 0:Object.assign(Object.assign({},Ep),t.shadowOptions),this.elementOptions=t.elementOptions===void 0?Hp:Object.assign(Object.assign({},Hp),t.elementOptions),this.styles=qe.normalize(t.styles),this.schema=t.schema,Ir.register(this)}define(e=this.registry,t){let r=this.type;if(!e.get(this.name)){if(Cl(this,e,t),this.template===void 0&&Es.has(this))return Promise.resolve().then(()=>Fl(this)).then(n=>{if(n!==void 0&&!e.get(this.name)){let s=this.platformDefined;this.platformDefined=!0,Tl.define(this.name,r,this.elementOptions,e,s)}}).catch(n=>{Mg(this,n),y.notify(this,"template")}),this;let i=this.platformDefined;this.platformDefined=!0,Tl.define(this.name,r,this.elementOptions,e,i)}return this}static compose(e,t){let r=Mp.has(e)||Ir.getByType(e)?new o(class extends e{},t):new o(e,t);return Promise.resolve(r)}static registerBaseType(e){Mp.add(e)}};xt.getByType=Ir.getByType;xt.getForInstance=Ir.getForInstance;y.defineProperty(xt.prototype,"template");var Lg={bubbles:!0,composed:!0,cancelable:!0},Al="isConnected",Vp=new WeakMap,Il=Symbol("fast-late-attribute-observer");function Ms(o){var e,t;return(t=(e=o.shadowRoot)!==null&&e!==void 0?e:Vp.get(o))!==null&&t!==void 0?t:null}var Rp,Ue;(function(o){o[o.connecting=0]="connecting",o[o.connected=1]="connected",o[o.disconnecting=2]="disconnecting",o[o.disconnected=3]="disconnected"})(Ue||(Ue={}));var xo=class o{get isConnected(){return y.track(this,Al),this.stage===Ue.connected}get context(){var e,t;return(t=(e=this.view)===null||e===void 0?void 0:e.context)!==null&&t!==void 0?t:jt.default}get isBound(){var e,t;return(t=(e=this.view)===null||e===void 0?void 0:e.isBound)!==null&&t!==void 0?t:!1}get sourceLifetime(){var e;return(e=this.view)===null||e===void 0?void 0:e.sourceLifetime}get template(){var e;if(this._template===null){let t=this.definition;this.source.resolveTemplate?this._template=this.source.resolveTemplate():t.template&&(this._template=(e=t.template)!==null&&e!==void 0?e:null)}return this._template}set template(e){this._template!==e&&(this._template=e,this.needsInitialization||this.renderTemplate(e))}get shadowOptions(){return this._shadowRootOptions}set shadowOptions(e){if(this._shadowRootOptions===void 0&&e!==void 0){this._shadowRootOptions=e;let t=this.source.shadowRoot;t?this.hasExistingShadowRoot=!0:(t=this.source.attachShadow(e),e.mode==="closed"&&Vp.set(this.source,t))}}get mainStyles(){var e;if(this._mainStyles===null){let t=this.definition;this.source.resolveStyles?this._mainStyles=this.source.resolveStyles():t.styles&&(this._mainStyles=(e=t.styles)!==null&&e!==void 0?e:null)}return this._mainStyles}set mainStyles(e){this._mainStyles!==e&&(this._mainStyles!==null&&this.removeStyles(this._mainStyles),this._mainStyles=e,this.needsInitialization||this.addStyles(e))}constructor(e,t){this.boundObservables=null,this.needsInitialization=!0,this.hasExistingShadowRoot=!1,this.isPrerendered=new Promise(n=>{this._resolvePrerendered=n}),this.isHydrated=new Promise(n=>{this._resolveHydrated=n}),this._template=null,this.stage=Ue.disconnected,this.guardBehaviorConnection=!1,this.behaviors=null,this.behaviorsConnected=!1,this._mainStyles=null,this.$fastController=this,this.view=null,this._notifier=new Fr(e),this.source=e,this.definition=t,this.shadowOptions=t.shadowOptions;let r=Reflect.getPrototypeOf(e),i=r===null?[]:y.getAccessors(r);if(i.length>0){let n=this.boundObservables=Object.create(null);for(let s=0,d=i.length;s<d;++s){let h=i[s].name,g=e[h];g!==void 0&&(delete e[h],n[h]=g)}Object.keys(n).length===0&&(this.boundObservables=null)}this.captureBoundObservables()}get subject(){return this._notifier.subject}notify(e){this._notifier.notify(e)}subscribe(e,t){this._notifier.subscribe(e,t)}unsubscribe(e,t){this._notifier.unsubscribe(e,t)}onUnbind(e){var t;(t=this.view)===null||t===void 0||t.onUnbind(e)}addBehavior(e){var t,r;let i=(t=this.behaviors)!==null&&t!==void 0?t:this.behaviors=new Map,n=(r=i.get(e))!==null&&r!==void 0?r:0;n===0?(i.set(e,1),e.addedCallback&&e.addedCallback(this),e.connectedCallback&&!this.guardBehaviorConnection&&(this.stage===Ue.connected||this.stage===Ue.connecting)&&e.connectedCallback(this)):i.set(e,n+1)}removeBehavior(e,t=!1){let r=this.behaviors;if(r===null)return;let i=r.get(e);i!==void 0&&(i===1||t?(r.delete(e),e.disconnectedCallback&&this.stage!==Ue.disconnected&&e.disconnectedCallback(this),e.removedCallback&&e.removedCallback(this)):r.set(e,i-1))}addStyles(e){var t;if(!e)return;let r=this.source;e instanceof HTMLElement?((t=Ms(r))!==null&&t!==void 0?t:this.source).append(e):e.isAttachedTo(r)||e.addStylesTo(r)}removeStyles(e){var t;if(!e)return;let r=this.source;e instanceof HTMLElement?((t=Ms(r))!==null&&t!==void 0?t:r).removeChild(e):e.isAttachedTo(r)&&e.removeStylesFrom(r)}connect(){this.stage===Ue.disconnected&&(this.stage=Ue.connecting,this.captureBoundObservables(),this.syncLateAttributes(),this.observeLateAttributes(),this.bindObservables(),this.connectBehaviors(),this.needsInitialization?(this.renderTemplate(this.template),this.addStyles(this.mainStyles),this.needsInitialization=!1):this.view!==null&&this.view.bind(this.source),this.stage=Ue.connected,y.notify(this,Al))}bindObservables(){if(this.boundObservables!==null){let e=this.source,t=this.boundObservables,r=Object.keys(t);for(let i=0,n=r.length;i<n;++i){let s=r[i];e[s]=t[s]}this.boundObservables=null}}captureBoundObservables(){let e=this.source,t=Object.getOwnPropertyNames(e),r=n=>{let s=Reflect.getPrototypeOf(e);for(;s!==null;){let d=Reflect.getOwnPropertyDescriptor(s,n);if(d?.get||d?.set)return!0;s=Reflect.getPrototypeOf(s)}return!1},i=this.boundObservables;for(let n=0,s=t.length;n<s;++n){let h=t[n];if(!r(h))continue;let g=e[h];if(g===void 0){delete e[h];continue}delete e[h],(i??(i=this.boundObservables=Object.create(null)))[h]=g}}syncLateAttributes(){let e=Hs(this.definition);if(e!==null)for(let t of Object.keys(e))this.source.hasAttribute(t)&&this.onAttributeChangedCallback(t,null,this.source.getAttribute(t))}observeLateAttributes(){let e=Hs(this.definition);if(e===null)return;let t=this.source;t[Il]===void 0&&(t[Il]=new MutationObserver(r=>{let i=t.$fastController,n=Hs(i.definition);if(n!==null)for(let s=0,d=r.length;s<d;++s){let h=r[s].attributeName;h===null||n[h]===void 0||i.onAttributeChangedCallback(h,null,t.getAttribute(h))}}),t[Il].observe(t,{attributes:!0,attributeFilter:Object.keys(e)}))}connectBehaviors(){if(this.behaviorsConnected===!1){let e=this.behaviors;if(e!==null){this.guardBehaviorConnection=!0;for(let t of e.keys())t.connectedCallback&&t.connectedCallback(this);this.guardBehaviorConnection=!1}this.behaviorsConnected=!0}}disconnectBehaviors(){if(this.behaviorsConnected===!0){let e=this.behaviors;if(e!==null)for(let t of e.keys())t.disconnectedCallback&&t.disconnectedCallback(this);this.behaviorsConnected=!1}}disconnect(){this.stage===Ue.connected&&(this.stage=Ue.disconnecting,y.notify(this,Al),this.view!==null&&this.view.unbind(),this.disconnectBehaviors(),this.stage=Ue.disconnected)}onAttributeChangedCallback(e,t,r){let i=this.definition.attributeLookup[e];i!==void 0&&i.onAttributeChangedCallback(this.source,r)}emit(e,t,r){return this.stage===Ue.connected?this.source.dispatchEvent(new CustomEvent(e,Object.assign(Object.assign({detail:t},Lg),r))):!1}renderTemplate(e){var t;let r=this.source,i=(t=Ms(r))!==null&&t!==void 0?t:r;if(this.view!==null)this.view.dispose(),this.view=null;else if((!this.needsInitialization||this.hasExistingShadowRoot)&&(!this.hasExistingShadowRoot||!this.needsInitialization))for(let n=i.firstChild;n!==null;n=i.firstChild)i.removeChild(n);if(e){let n=this.hasExistingShadowRoot&&this.needsInitialization,s=!1;n&&o.hydrationHook&&(s=o.hydrationHook(this,e,r,i)),s||this.renderClientSide(e,r,i),this._resolvePrerendered(n),this._resolveHydrated(s)}else this.needsInitialization&&(this._resolvePrerendered(!1),this._resolveHydrated(!1))}renderClientSide(e,t,r){if(this.hasExistingShadowRoot){for(let i=r.firstChild;i!==null;i=r.firstChild)r.removeChild(i);this.hasExistingShadowRoot=!1}this.view=e.render(t,r,t),this.view.sourceLifetime=vo.coupled}static forCustomElement(e,t=!1){let r=e.$fastController;if(r!==void 0&&!t)return r;let i=xt.getForInstance(e);if(i===void 0)throw Se.error(me.missingElementDefinition);if(i.template===void 0&&zp(i,e)){let n=y.getNotifier(i),s={handleChange:()=>{n.unsubscribe(s,"template"),Dp(i,d=>{let h=d;o.forCustomElement(h,!0),h.isConnected&&h.$fastController.connect()})}};n.subscribe(s,"template")}return e.$fastController=new Rp(e,i)}static setStrategy(e){Rp=e}static installHydrationHook(e){o.hydrationHook=e}};xo.hydrationHook=null;Xe(xo);xo.setStrategy(xo);function Ls(o){var e;return"adoptedStyleSheets"in o?o:(e=Ms(o))!==null&&e!==void 0?e:o.getRootNode()}var Os=class o{constructor(e){let t=o.styleSheetCache;this.sheets=e.map(r=>{if(r instanceof CSSStyleSheet)return r;let i=t.get(r);return i===void 0&&(i=new CSSStyleSheet,i.replaceSync(r),t.set(r,i)),i})}addStylesTo(e){Wp(Ls(e),this.sheets)}removeStylesFrom(e){jp(Ls(e),this.sheets)}};Os.styleSheetCache=new Map;var Og=0,Rg=()=>`fast-${++Og}`;function _p(o){return o===document?document.body:o}var zl=class{constructor(e){this.styles=e,this.styleClass=Rg()}addStylesTo(e){e=_p(Ls(e));let t=this.styles,r=this.styleClass;for(let i=0;i<t.length;i++){let n=document.createElement("style");n.innerHTML=t[i],n.className=r,e.append(n)}}removeStylesFrom(e){e=_p(Ls(e));let t=e.querySelectorAll(`.${this.styleClass}`);for(let r=0,i=t.length;r<i;++r)e.removeChild(t[r])}},Wp=(o,e)=>{o.adoptedStyleSheets=[...o.adoptedStyleSheets,...e]},jp=(o,e)=>{o.adoptedStyleSheets=o.adoptedStyleSheets.filter(t=>e.indexOf(t)===-1)};if(qe.supportsAdoptedStyleSheets){try{document.adoptedStyleSheets.push(),document.adoptedStyleSheets.splice(),Wp=(o,e)=>{o.adoptedStyleSheets.push(...e)},jp=(o,e)=>{for(let t of e){let r=o.adoptedStyleSheets.indexOf(t);r!==-1&&o.adoptedStyleSheets.splice(r,1)}}}catch{}qe.setDefaultStrategy(Os)}else qe.setDefaultStrategy(zl);function Gp(o){let e=class extends o{constructor(){super(),xo.forCustomElement(this)}$emit(t,r,i){return this.$fastController.emit(t,r,i)}connectedCallback(){this.$fastController.connect()}disconnectedCallback(){this.$fastController.disconnect()}attributeChangedCallback(t,r,i){this.$fastController.onAttributeChangedCallback(t,r,i)}};return xt.registerBaseType(e),e}function _g(o){return typeof o?.then=="function"}function Vg(o,e,t){return Array.isArray(e)&&(t=e,e=void 0),(It(o)?xt.compose(o,e):xt.compose(this,o)).then(i=>{Cl(i,i.registry,t);let n=Fl(i);return _g(n)?n.then(()=>i.define().type):i.define().type})}function Wg(o){return Gp(o)}var v=Object.assign(Gp(HTMLElement),{from:Wg,define:Vg});function Te(o,e,t){return Object.assign({},t,{get(){return y.trackVolatile(),t.get.apply(this)}})}var Dl=Pr(),El=Object.freeze({getForInstance:Dl.getForInstance,getByType:Dl.getByType,define(o){return Dl.register({type:o}),o}});function Xp(o,e){let t=[],r="";for(let i=0,n=o.length-1;i<n;++i){r+=o[i];let s=e[i];El.getForInstance(s)!==void 0&&(s=s.createCSS()),s instanceof qe||s instanceof CSSStyleSheet?(r.trim()!==""&&(t.push(r),r=""),t.push(s)):r+=s}return r+=o[o.length-1],r.trim()!==""&&t.push(r),t}var p=(o,...e)=>new qe(Xp(o,e)),Rs=class{constructor(e){this.value=e.length===0?"":e.length===1?e[0]:new qe(e)}createCSS(){return this.value}};El.define(Rs);p.partial=(o,...e)=>new Rs(Xp(o,e));var Hl=`fast-${Math.random().toString(36).substring(2,8)}`,_s=`${Hl}{`,oi=`}${Hl}`,jg=oi.length,Gg=0,ri=()=>`${Hl}-${++Gg}`,Vs=Object.freeze({interpolation:o=>`${_s}${o}${oi}`,attribute:o=>`${ri()}="${_s}${o}${oi}"`,comment:o=>`\x3C!--${_s}${o}${oi}-->`}),ii=Object.freeze({parse(o,e){let t=o.split(_s);if(t.length===1)return null;let r=[];for(let i=0,n=t.length;i<n;++i){let s=t[i],d=s.indexOf(oi),h;if(d===-1)h=s;else{let g=s.substring(0,d);r.push(e[g]),h=s.substring(d+jg)}h!==""&&r.push(h)}return r}});var Ml=Pr(),Ve=Object.freeze({getForInstance:Ml.getForInstance,getByType:Ml.getByType,define(o,e){return e=e||{},e.type=o,Ml.register(e),o},assignAspect(o,e){if(!e){o.aspectType=Y.content;return}switch(o.sourceAspect=e,e[0]){case":":o.targetAspect=e.substring(1),o.aspectType=o.targetAspect==="classList"?Y.tokenList:Y.property;break;case"?":o.targetAspect=e.substring(1),o.aspectType=Y.booleanAttribute;break;case"@":o.targetAspect=e.substring(1),o.aspectType=Y.event;break;default:o.targetAspect=e,o.aspectType=Y.attribute;break}}});var jo=class{constructor(e){this.options=e}createHTML(e){return Vs.attribute(e(this))}createBehavior(){return this}};Xe(jo);var Xg=o=>o.nodeType===1,Dt=o=>o?e=>e.nodeType===1&&e.matches(o):Xg,ni=class extends jo{get id(){return this._id}set id(e){this._id=e,this._controllerProperty=`${e}-c`}bind(e){let t=e.targets[this.targetNodeId];t[this._controllerProperty]=e,this.updateTarget(e.source,this.computeNodes(t)),this.observe(t),e.onUnbind(this)}unbind(e){let t=e.targets[this.targetNodeId];this.updateTarget(e.source,xp),this.disconnect(t),t[this._controllerProperty]=null}getSource(e){return e[this._controllerProperty].source}updateTarget(e,t){e[this.options.property]=t}computeNodes(e){let t=this.getNodes(e);return"filter"in this.options&&(t=t.filter(this.options.filter)),t}};var qg=Symbol(),Kp=new WeakMap;function Ug(o){let e=Object.freeze(Object.assign(Object.assign({},o),{[qg]:!0}));return Kp.set(e,e),e}function qp(o){return o.nodeType===Node.COMMENT_NODE}function Up(o){let e=o.getAttribute("data-fe");if(e===null)return null;let t=e.trim();if(!/^\d+$/.test(t))throw Se.error(me.invalidHydrationAttributeMarker,{value:e});let r=parseInt(t,10);if(r<1)throw Se.error(me.invalidHydrationAttributeMarker,{value:e});return r}var zr=Ug({attributeMarkerName:"data-fe",contentBindingStartMarker(){return"fe:b"},contentBindingEndMarker(){return"fe:/b"},repeatStartMarker(){return"fe:r"},repeatEndMarker(){return"fe:/r"},elementBoundaryStartMarker(){return"fe:e"},elementBoundaryEndMarker(){return"fe:/e"},parseAttributeBindingCount:Up,resolveAttributeBindings(o,e,t){let r=Up(o);return r!==null?{factoryIndices:Array.from({length:r},(n,s)=>e+s),nextFactoryPointer:e+r,cleanup:()=>o.removeAttribute("data-fe")}:null},resolveContentBinding(o,e,t){return o==="fe:b"?{factoryIndices:[e],nextFactoryPointer:e+1}:null},isContentBindingStartMarker(o){return o==="fe:b"},isContentBindingEndMarker(o){return o==="fe:/b"},isRepeatViewStartMarker(o){return o==="fe:r"},isRepeatViewEndMarker(o){return o==="fe:/r"},isElementBoundaryStartMarker(o){return qp(o)&&o.data==="fe:e"},isElementBoundaryEndMarker(o){return qp(o)&&o.data==="fe:/e"}}),Kg=Kp.get(zr);function Yp(){return Kg}var ai=Symbol.for("fe-hydration");function Ws(o){return o[ai]===ai}var Zp="unknown",Jp="content following `\x3C!--fe:b-->` content binding marker",Qp="matching `\x3C!--fe:/b-->` content binding close marker",eh="matching `\x3C!--fe:/e-->` element boundary close marker";function th(o,e){let t=e?`: ${e}`:"";return`Hydration mismatch in <${o}>${t}. Install hydrationDebugger() from "@microsoft/fast-element/hydration.js" and pass it as enableHydration({ debugger: hydrationDebugger() }) for an "Expected / Received" report including the SSR HTML snippet.`}function Ll(o){return`no more attribute bindings (template defines ${o})`}function oh(o){return`no more content bindings (template defines ${o})`}function rh(o,e){let t=(o??Zp).toLowerCase();return th(t,e)}var Yg={formatBindingMismatch(o,e,t,r){return{message:rh(r,void 0)}},formatStructuralError(o,e,t){return{message:rh(e,t)}}},Zg=Yg;function js(){return Zg}function Gs(o){var e;return o?(e=o.getRootNode().host)===null||e===void 0?void 0:e.nodeName:void 0}var Ol,Rl,f0=(Ol=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(customElements),"define"))===null||Ol===void 0?void 0:Ol.value,b0=(Rl=Object.getOwnPropertyDescriptor(Array.prototype,Symbol.iterator))===null||Rl===void 0?void 0:Rl.value,Jg=new WeakMap;function ih(o){return Jg.get(Object.getPrototypeOf(o))===!0}function Xs(o){return o.nodeType===8}function Qg(o){return o.nodeType===3}function ah(o){return Xs(o)||Qg(o)?o.data.length:o.childNodes.length}var sh=133;function _l(o,e){let t=document.createRange();return t.setStart(o,0),t.setEnd(e,ah(e)),t}function nh(o,e,t=o){let r=_l(o,e),i=r.startContainer===o?document.createTreeWalker(r.commonAncestorContainer,sh):null,n=e.contains(t),s=!1;i!==null&&(i.currentNode=t);function d(h){if(i===null||!s&&h&&i.currentNode.contains(e))return null;let g=i.currentNode,u=h?i.nextSibling():i.nextNode();return s||!n||e.contains(u)?(u===e&&(n=!0),u):(i.currentNode=g,null)}return[d,()=>{if(i!==null&&!s&&(r.startContainer!==o||r.endContainer!==e||r.endOffset!==ah(e)||i.currentNode!==o&&i.currentNode!==e&&!r.intersectsNode(i.currentNode))){let h=i.currentNode;i=document.createTreeWalker(i.root,i.whatToShow,{acceptNode:g=>r.comparePoint(g,0)===0?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}),i.currentNode=h,s=!0}}]}function lh(o,e){let t=o.parentNode;if(t===null||t!==e.parentNode||o!==e&&!(o.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)){let[s,d]=nh(o,e);return[s,d,()=>{}]}let r=o,i=null;function n(s=!1){if(i!==null)return i[0](s);if(s&&r===e)return null;let d=r;do if(s){if(d===e)return null;d=d.nextSibling}else{let h=d;for(d=d.firstChild;d===null;){if(h===e)return null;if(d=h.nextSibling,h=h.parentNode,h===t||h===null)break}}while(d!==null&&!(sh&1<<d.nodeType-1));return d!==null&&(r=d),d}return[n,()=>i?.[1](),()=>{i??(i=nh(o,e,r))}]}var si=class extends Error{constructor(e,t,r,i,n){super(e),this.factories=t,this.node=r,this.expected=i,this.received=n}},ch=Element.prototype.removeAttribute,dh=Element.prototype.getAttribute,ef=Element.prototype.hasAttribute;function ph(o,e,t){let r=o;for(;r!==null;){let i=Object.getOwnPropertyDescriptor(r,e);if(i!==void 0)return i.value===t;r=Object.getPrototypeOf(r)}return!1}function uh(o,e){return e?ef.call(o,"is")||!ph(o,"removeAttribute",ch):o.localName.includes("-")||o.hasAttribute("is")||"attributeChangedCallback"in o||o.removeAttribute!==ch}function Dr(o,e,t){let r=js().formatStructuralError(o,Gs(o),t);throw new si(r.message,e,o,r.expected,r.received)}function hh(o,e,t){var r;let[i,n,s]=lh(o,e),d={},h={},g=Yp(),u=g===zr;g!==zr&&s();let B=rf(t),M=B,O=o;for(;O!==null;){switch(O.nodeType){case Node.ELEMENT_NODE:{let Z=O,Ge=u&&Z.localName.includes("-"),Ns=Ge&&ih(Z);if((Ge?!ph(Z,"getAttribute",dh):Z.getAttribute!==dh)&&s(),u){let Qr=zr.parseAttributeBindingCount(Z);if(Qr!==null){Qr>4294967295&&zr.resolveAttributeBindings(Z,M,B);for(let ei=0;ei<Qr;ei++){let fp=t[M++];fp||Dr(O,t,Ll(t.length)),li(fp,O,d)}uh(Z,Ns)&&s(),Z.removeAttribute("data-fe"),n()}break}let Wt=g.resolveAttributeBindings(Z,M,B);if(Wt!==null){M=Wt.nextFactoryPointer;for(let Qr of Wt.factoryIndices){let ei=t[Qr];ei||Dr(O,t,Ll(t.length)),li(ei,O,d)}uh(Z,!1)&&s(),(r=Wt.cleanup)===null||r===void 0||r.call(Wt),n()}break}case 8:{let Z=O.data;if(u?Z==="fe:e":g.isElementBoundaryStartMarker(O))O.data="",of(i,t,O,g,u);else{let Ge;if(u){if(Z!=="fe:b")break;Ge=M++}else{let Wt=g.resolveContentBinding(Z,M,B);if(Wt===null)break;M=Wt.nextFactoryPointer,Ge=Wt.factoryIndices[0]}let Ns=t[Ge];Ns||Dr(O,t,oh(t.length)),tf(O,i,Ns,t,d,h,g,u)}break}}O=i()}return{targets:d,boundaries:h}}function tf(o,e,t,r,i,n,s,d){let h=e(!0);o.data="",h===null&&Dr(o,r,Jp);let g=h,u=0;for(;h!==null;){if(Xs(h)){if(d?h.data==="fe:b":s.isContentBindingStartMarker(h.data))u++;else if(d?h.data==="fe:/b":s.isContentBindingEndMarker(h.data)){if(u===0)break;u--}}h=e(!0)}h===null&&Dr(o,r,Qp),h.data="",h!==g&&h.previousSibling!==null&&(n[t.targetNodeId]={first:g,last:h.previousSibling}),li(t,h,i)}function of(o,e,t,r,i){let n=0,s=o(!0);for(;s!==null;){if(Xs(s)){if(i?s.data==="fe:e":r.isElementBoundaryStartMarker(s))s.data="",n++;else if((i?s.data==="fe:/e":r.isElementBoundaryEndMarker(s))&&(s.data="",n--===0))return}s=o(!0)}Dr(t,e,eh)}function rf(o){let e=0;for(;e<o.length&&o[e].targetNodeId==="h";)e++;return e}function li(o,e,t){let r=o.targetNodeId;if(r===void 0)throw new Error("Factory could not be target to the node");t[r]=e}function Er(o,e){let t=o.parentNode,r=o,i;for(;r!==e;){if(i=r.nextSibling,!i)throw new Error(`Unmatched first/last child inside "${e.getRootNode().host.nodeName}".`);t.removeChild(r),r=i}t.removeChild(e)}var ci=class{constructor(){this.index=0,this.length=0}get event(){return jt.getEvent()}get isEven(){return this.index%2===0}get isOdd(){return this.index%2!==0}get isFirst(){return this.index===0}get isInMiddle(){return!this.isFirst&&!this.isLast}get isLast(){return this.index===this.length-1}eventDetail(){return this.event.detail}eventTarget(){return this.event.target}},Go=class extends ci{constructor(e,t,r){super(),this.fragment=e,this.factories=t,this.targets=r,this.behaviors=null,this.unbindables=[],this.source=null,this.isBound=!1,this.sourceLifetime=vo.unknown,this._skipAttrUpdates=!1,this.isPrerendered=Promise.resolve(!1),this.isHydrated=Promise.resolve(!1),this.context=this,this.firstChild=e.firstChild,this.lastChild=e.lastChild}appendTo(e){e.appendChild(this.fragment)}insertBefore(e){if(this.fragment.hasChildNodes())e.parentNode.insertBefore(this.fragment,e);else{let t=this.lastChild;if(e.previousSibling===t)return;let r=e.parentNode,i=this.firstChild,n;for(;i!==t;)n=i.nextSibling,r.insertBefore(i,e),i=n;r.insertBefore(t,e)}}remove(){let e=this.fragment,t=this.lastChild,r=this.firstChild,i;for(;r!==t;)i=r.nextSibling,e.appendChild(r),r=i;e.appendChild(t)}dispose(){Er(this.firstChild,this.lastChild),this.unbind()}onUnbind(e){this.unbindables.push(e)}bind(e,t=this){if(this.source===e&&this.context===t)return;let r=this.behaviors;if(r===null){this.source=e,this.context=t,this.behaviors=r=new Array(this.factories.length);let i=this.factories;for(let n=0,s=i.length;n<s;++n){let d=i[n].createBehavior();d.bind(this),r[n]=d}}else{this.source!==null&&this.evaluateUnbindables(),this.isBound=!1,this.source=e,this.context=t;for(let i=0,n=r.length;i<n;++i)r[i].bind(this)}this.isBound=!0}unbind(){!this.isBound||this.source===null||(this.evaluateUnbindables(),this.source=null,this.context=this,this.isBound=!1)}evaluateUnbindables(){let e=this.unbindables;for(let t=0,r=e.length;t<r;++t)e[t].unbind(this);e.length=0}static disposeContiguousBatch(e){if(e.length!==0){Er(e[0].firstChild,e[e.length-1].lastChild);for(let t=0,r=e.length;t<r;++t)e[t].unbind()}}};Xe(Go);y.defineProperty(Go.prototype,"index");y.defineProperty(Go.prototype,"length");var mh,Xo={unhydrated:"unhydrated",hydrating:"hydrating",hydrated:"hydrated"},Vl=class extends Error{constructor(e,t,r,i,n,s){super(e),this.factory=t,this.fragment=r,this.templateString=i,this.expected=n,this.received=s}},Wl=class extends ci{get hydrationStage(){return this._hydrationStage}get targets(){return this._targets}get bindingViewBoundaries(){return this._bindingViewBoundaries}constructor(e,t,r,i){super(),this.firstChild=e,this.lastChild=t,this.sourceTemplate=r,this.hostBindingTarget=i,this[mh]=ai,this.context=this,this.source=null,this.isBound=!1,this.sourceLifetime=vo.unknown,this.unbindables=[],this.fragment=null,this.behaviors=null,this._hydrationStage=Xo.unhydrated,this._bindingViewBoundaries={},this._targets={},this.factories=r.compile().factories}insertBefore(e){if(this.fragment!==null)if(this.fragment.hasChildNodes())e.parentNode.insertBefore(this.fragment,e);else{let t=this.lastChild;if(e.previousSibling===t)return;let r=e.parentNode,i=this.firstChild,n;for(;i!==t;)n=i.nextSibling,r.insertBefore(i,e),i=n;r.insertBefore(t,e)}}appendTo(e){this.fragment!==null&&e.appendChild(this.fragment)}remove(){let e=this.fragment||(this.fragment=document.createDocumentFragment()),t=this.lastChild,r=this.firstChild,i;for(;r!==t;){if(i=r.nextSibling,!i)throw new Error(`Unmatched first/last child inside "${t.getRootNode().host.nodeName}".`);e.appendChild(r),r=i}e.appendChild(t)}bind(e,t=this){if(this.source===e&&this.context===t)return;this.hydrationStage!==Xo.hydrated&&(this._hydrationStage=Xo.hydrating);let r=this.behaviors;if(r===null){this.source=e,this.context=t;try{let{targets:n,boundaries:s}=hh(this.firstChild,this.lastChild,this.factories);this._targets=n,this._bindingViewBoundaries=s}catch(n){if(n instanceof si){let s=this.sourceTemplate.html;typeof s!="string"&&(s=s.innerHTML),n.templateString=s}throw n}this.behaviors=r=new Array(this.factories.length);let i=this.factories;for(let n=0,s=i.length;n<s;++n){let d=i[n];if(d.targetNodeId==="h"&&this.hostBindingTarget&&li(d,this.hostBindingTarget,this._targets),d.targetNodeId in this.targets){let h=d.createBehavior();h.bind(this),r[n]=h}else{let h=this.sourceTemplate.html;typeof h!="string"&&(h=h.innerHTML);let g=_l(this.firstChild,this.lastChild).cloneContents(),u=js().formatBindingMismatch(d,this.firstChild,this.lastChild,Gs(this.firstChild));throw new Vl(u.message,d,g,h,u.expected,u.received)}}}else{this.source!==null&&this.evaluateUnbindables(),this.isBound=!1,this.source=e,this.context=t;for(let i=0,n=r.length;i<n;++i)r[i].bind(this)}this.isBound=!0,this._hydrationStage=Xo.hydrated}unbind(){!this.isBound||this.source===null||(this.evaluateUnbindables(),this.source=null,this.context=this,this.isBound=!1)}dispose(){Er(this.firstChild,this.lastChild),this.unbind()}onUnbind(e){this.unbindables.push(e)}evaluateUnbindables(){let e=this.unbindables;for(let t=0,r=e.length;t<r;++t)e[t].unbind(this);e.length=0}};mh=ai;Xe(Wl);function nf(o){return o.create!==void 0}function gh(o,e){if(o.nodeType!==8){o.textContent=e;return}let t=o.$fastText;t!==void 0&&(t.textContent=e),e===""?t?.remove():(t===void 0&&(o.$fastText=t=document.createTextNode(e)),t.parentNode!==o.parentNode&&o.parentNode.insertBefore(t,o))}function af(o,e,t,r){if(t==null&&(t=""),nf(t)){gh(o,"");let i=o.$fastView;if(i===void 0)if(Ws(r)&&Ws(t)&&r.bindingViewBoundaries[this.targetNodeId]!==void 0&&r.hydrationStage!==Xo.hydrated){let n=r.bindingViewBoundaries[this.targetNodeId];i=t.hydrate(n.first,n.last)}else i=t.create();else o.$fastTemplate!==t&&(i.isComposed&&(i.remove(),i.unbind()),i=t.create());i.isComposed?i.needsBindOnly&&(i.needsBindOnly=!1,i.bind(r.source,r.context)):(i.isComposed=!0,i.bind(r.source,r.context),i.insertBefore(o),o.$fastView=i,o.$fastTemplate=t)}else{let i=o.$fastView;if(i!==void 0&&i.isComposed&&(i.isComposed=!1,i.remove(),i.needsBindOnly?i.needsBindOnly=!1:i.unbind()),i===void 0&&Ws(r)&&r.hydrationStage!==Xo.hydrated){let n=r.bindingViewBoundaries[this.targetNodeId];n!==void 0&&(o.nodeType===8&&n.first===n.last&&n.first.nodeType===3?o.$fastText=n.first:Er(n.first,n.last),delete r.bindingViewBoundaries[this.targetNodeId])}gh(o,t)}}function sf(o,e,t){var r;let i=`${this.id}-t`,n=(r=o[i])!==null&&r!==void 0?r:o[i]={v:0,cv:Object.create(null)},s=n.cv,d=n.v,h=o[e];if(t!=null&&t.length){let g=t.split(/\s+/);for(let u=0,B=g.length;u<B;++u){let M=g[u];M!==""&&(s[M]=d,h.add(M))}}if(n.v=d+1,d!==0){d-=1;for(let g in s)s[g]===d&&h.remove(g)}}var lf={[Y.attribute]:Xt.setAttribute,[Y.booleanAttribute]:Xt.setBooleanAttribute,[Y.property]:(o,e,t)=>o[e]=t,[Y.content]:af,[Y.tokenList]:sf,[Y.event]:()=>{}},yt=class{constructor(e){this.updateTarget=null,this.aspectType=Y.content,this.dataBinding=e}createHTML(e){return Vs.interpolation(e(this))}createBehavior(){var e;if(this.updateTarget===null){let t=lf[this.aspectType],r=(e=this.dataBinding.policy)!==null&&e!==void 0?e:this.policy;if(!t)throw Se.error(me.unsupportedBindingBehavior);this.data=`${this.id}-d`,this.updateTarget=r.protect(this.targetTagName,this.aspectType,this.targetAspect,t)}return this}bind(e){var t;let r=e.targets[this.targetNodeId];switch(this.aspectType){case Y.event:r[this.data]=e,r.addEventListener(this.targetAspect,this,this.dataBinding.options);break;case Y.content:e.onUnbind(this);default:{let i=(t=r[this.data])!==null&&t!==void 0?t:r[this.data]=this.dataBinding.createObserver(this,this);i.target=r,i.controller=e;let n=i.bind(e);if(e._skipAttrUpdates&&(this.aspectType===Y.attribute||this.aspectType===Y.booleanAttribute))break;this.updateTarget(r,this.targetAspect,n,e);break}}}unbind(e){let r=e.targets[this.targetNodeId].$fastView;r!==void 0&&r.isComposed&&(r.unbind(),r.needsBindOnly=!0)}handleEvent(e){let t=e.currentTarget[this.data];if(t.isBound){jt.setEvent(e);let r=this.dataBinding.evaluate(t.source,t.context);jt.setEvent(null),r!==!0&&e.preventDefault()}}handleChange(e,t){let r=t.controller;if(!r.isBound)return;let i=t.target;this.updateTarget(i,this.targetAspect,t.bind(r),r)}};Ve.define(yt,{aspected:!0});var xh=(o,e)=>`${o}.${e}`,fh={},Et={index:0,node:null};function bh(o){o.startsWith("fast-")||Se.warn(me.hostBindingWithoutHost,{name:o})}var cf=new Proxy(document.createElement("div"),{get(o,e){bh(e);let t=Reflect.get(o,e);return It(t)?t.bind(o):t},set(o,e,t){return bh(e),Reflect.set(o,e,t)}}),jl=class{constructor(e,t,r){this.fragment=e,this.directives=t,this.policy=r,this.proto=null,this.nodeIds=new Set,this.descriptors={},this.factories=[]}addFactory(e,t,r,i,n){var s,d;this.nodeIds.has(r)||(this.nodeIds.add(r),this.addTargetDescriptor(t,r,i)),e.id=(s=e.id)!==null&&s!==void 0?s:ri(),e.targetNodeId=r,e.targetTagName=n,e.policy=(d=e.policy)!==null&&d!==void 0?d:this.policy,this.factories.push(e)}freeze(){return this.proto=Object.create(null,this.descriptors),this}addTargetDescriptor(e,t,r){let i=this.descriptors;if(t==="r"||t==="h"||i[t])return;if(!i[e]){let s=e.lastIndexOf("."),d=e.substring(0,s),h=parseInt(e.substring(s+1),10);this.addTargetDescriptor(d,e,h)}let n=fh[t];if(!n){let s=`_${t}`;fh[t]=n={get(){var d;return(d=this[s])!==null&&d!==void 0?d:this[s]=this[e].childNodes[r]}}}i[t]=n}createView(e){let t=this.fragment.cloneNode(!0),r=Object.create(this.proto);r.r=t,r.h=e??cf;for(let i of this.nodeIds)Reflect.get(r,i);return new Go(t,this.factories,r)}};function yh(o,e,t,r,i,n=!1){let s=t.attributes,d=o.directives;for(let h=0,g=s.length;h<g;++h){let u=s[h],B=u.value,M=ii.parse(B,d),O=null;M===null?n&&(O=new yt(As(()=>B,o.policy)),Ve.assignAspect(O,u.name)):O=qs.aggregate(M,o.policy),O!==null&&(t.removeAttributeNode(u),h--,g--,o.addFactory(O,e,r,i,t.tagName))}}function df(o,e,t,r,i){let n=ii.parse(e.textContent,o.directives);if(n===null)return Et.node=e.nextSibling,Et.index=i+1,Et;let s,d=s=e;for(let h=0,g=n.length;h<g;++h){let u=n[h];if(h!==0&&(i++,r=xh(t,i),s=d.parentNode.insertBefore(document.createTextNode(""),d.nextSibling)),_e(u))s.textContent=u;else{if(Ve.assignAspect(u),u instanceof yt){let B=document.createComment("");s.parentNode.replaceChild(B,s),s=B}else s.textContent=" ";o.addFactory(u,t,r,i,null)}d=s}return Et.index=i+1,Et.node=d.nextSibling,Et}function kh(o,e,t){let r=0,i=e.firstChild;for(;i;){let n=uf(o,t,i,r);i=n.node,r=n.index}}function uf(o,e,t,r){let i=xh(e,r);switch(t.nodeType){case 1:yh(o,e,t,i,r),kh(o,t,i);break;case 3:return df(o,t,e,i,r);case 8:{let n=ii.parse(t.data,o.directives);n!==null&&o.addFactory(qs.aggregate(n),e,i,r,null);break}}return Et.index=r+1,Et.node=t.nextSibling,Et}function pf(o,e){if(!o||o.nodeType!==8&&o.nodeType!==3)return!1;let t=ii.parse(o.data,e);return t!==null&&(o.nodeType===8||!_e(t[0]))}var vh="TEMPLATE",qs={compile(o,e,t=Xt.policy){let r;if(_e(o)){r=document.createElement(vh),r.innerHTML=t.createHTML(o);let s=r.content.firstElementChild;s!==null&&s.tagName===vh&&(r=s)}else r=o;!r.content.firstChild&&!r.content.lastChild&&r.content.appendChild(document.createComment(""));let i=document.adoptNode(r.content),n=new jl(i,e,t);return yh(n,"",r,"h",0,!0),(pf(i.firstChild,e)||i.childNodes.length===1&&Object.keys(e).length>0)&&i.insertBefore(document.createComment(""),i.firstChild),kh(n,i,"r"),Et.node=null,n.freeze()},setDefaultStrategy(o){this.compile=o},aggregate(o,e=Xt.policy){if(o.length===1)return o[0];let t,r=!1,i,n=o.length,s=o.map(g=>_e(g)?()=>g:(t=g.sourceAspect||t,r=r||g.dataBinding.isVolatile,i=i||g.dataBinding.policy,g.dataBinding.evaluate)),d=(g,u)=>{let B="";for(let M=0;M<n;++M)B+=s[M](g,u);return B},h=new yt(Is(d,i??e,r));return Ve.assignAspect(h,t),h}};var di=class extends jo{bind(e){e.source[this.options]=e.targets[this.targetNodeId]}};Ve.define(di);var F=o=>new di(o);var hf=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/,mf=Object.create(null),kt=class{constructor(e,t=mf){this.html=e,this.factories=t}createHTML(e){let t=this.factories;for(let r in t)e(t[r]);return this.html}};kt.empty=new kt("");Ve.define(kt);function gf(o,e,t,r=Ve.getForInstance(o)){if(r.aspected){let i=hf.exec(e);i!==null&&Ve.assignAspect(o,i[2])}return o.createHTML(t)}var ui=class o{constructor(e,t={},r){this.policy=r,this.result=null,this.html=e,this.factories=t}compile(){return this.result===null&&(this.result=qs.compile(this.html,this.factories,this.policy)),this.result}inline(){return new kt(_e(this.html)?this.html:this.html.innerHTML,this.factories)}withPolicy(e){if(this.result)throw Se.error(me.cannotSetTemplatePolicyAfterCompilation);if(this.policy)throw Se.error(me.onlySetTemplatePolicyOnce);return this.policy=e,this}render(e,t,r){let i=this.create(r);return i.bind(e),i.appendTo(t),i}create(e){return this.compile().createView(e)}static create(e,t,r){let i="",n=Object.create(null),s=d=>{var h;let g=(h=d.id)!==null&&h!==void 0?h:d.id=ri();return n[g]=d,g};for(let d=0,h=e.length-1;d<h;++d){let g=e[d],u=t[d],B;if(i+=g,It(u))u=new yt(Is(u));else if(u instanceof bo)u=new yt(u);else if(!(B=Ve.getForInstance(u))){let M=u;u=new yt(As(()=>M))}i+=gf(u,g,s,B)}return new o(i+e[e.length-1],n,r)}};Xe(ui);var m=(o,...e)=>{if(Array.isArray(o)&&Array.isArray(o.raw))return ui.create(o,e);throw Se.error(me.directCallToHTMLTagNotAllowed)};m.partial=o=>new kt(o);var Sh="slotchange",pi=class extends ni{observe(e){e.addEventListener(Sh,this)}disconnect(e){e.removeEventListener(Sh,this)}getNodes(e){return e.assignedNodes(this.options)}handleEvent(e){let t=e.currentTarget;this.updateTarget(this.getSource(t),this.computeNodes(t))}};Ve.define(pi);function R(o){return _e(o)&&(o={property:o}),new pi(o)}var ff=":host([hidden]){display:none}";function x(o){return`${ff}:host{display:${o}}`}var C="var(--colorNeutralForeground1)",hi="var(--colorNeutralForeground1Hover)",Gl="var(--colorNeutralForeground1Pressed)",bf="var(--colorNeutralForeground1Selected)",ge="var(--colorNeutralForeground2)",nt="var(--colorNeutralForeground2Hover)",at="var(--colorNeutralForeground2Pressed)",qo="var(--colorNeutralForeground2Selected)",yo="var(--colorNeutralForeground2BrandHover)",ko="var(--colorNeutralForeground2BrandPressed)",Xl="var(--colorNeutralForeground2BrandSelected)",j="var(--colorNeutralForeground3)",ql="var(--colorNeutralForeground3Hover)",Ul="var(--colorNeutralForeground3Pressed)",Kl="var(--colorNeutralForeground3Selected)",vf="var(--colorNeutralForeground3BrandHover)",xf="var(--colorNeutralForeground3BrandPressed)",yf="var(--colorNeutralForeground3BrandSelected)",Uo="var(--colorNeutralForeground4)",kf="var(--colorNeutralForeground5)",Sf="var(--colorNeutralForeground5Hover)",$f="var(--colorNeutralForeground5Pressed)",Bf="var(--colorNeutralForeground5Selected)",z="var(--colorNeutralForegroundDisabled)",Yl="var(--colorBrandForegroundLink)",Zl="var(--colorBrandForegroundLinkHover)",Jl="var(--colorBrandForegroundLinkPressed)",wf="var(--colorBrandForegroundLinkSelected)",Ql="var(--colorNeutralForeground2Link)",ec="var(--colorNeutralForeground2LinkHover)",tc="var(--colorNeutralForeground2LinkPressed)",Nf="var(--colorNeutralForeground2LinkSelected)",Tf="var(--colorCompoundBrandForeground1)",oc="var(--colorCompoundBrandForeground1Hover)",rc="var(--colorCompoundBrandForeground1Pressed)",Ke="var(--colorNeutralForegroundOnBrand)",We="var(--colorNeutralForegroundInverted)",ic="var(--colorNeutralForegroundInvertedHover)",nc="var(--colorNeutralForegroundInvertedPressed)",Pf="var(--colorNeutralForegroundInvertedSelected)",Cf="var(--colorNeutralForegroundInverted2)",mi="var(--colorNeutralForegroundStaticInverted)",Ff="var(--colorNeutralForegroundInvertedLink)",Af="var(--colorNeutralForegroundInvertedLinkHover)",If="var(--colorNeutralForegroundInvertedLinkPressed)",zf="var(--colorNeutralForegroundInvertedLinkSelected)",Df="var(--colorNeutralForegroundInvertedDisabled)",So="var(--colorBrandForeground1)",ac="var(--colorBrandForeground2)",Ef="var(--colorBrandForeground2Hover)",Hf="var(--colorBrandForeground2Pressed)",sc="var(--colorNeutralForeground1Static)",Mf="var(--colorBrandForegroundInverted)",Lf="var(--colorBrandForegroundInvertedHover)",Of="var(--colorBrandForegroundInvertedPressed)",Rf="var(--colorBrandForegroundOnLight)",_f="var(--colorBrandForegroundOnLightHover)",Vf="var(--colorBrandForegroundOnLightPressed)",Wf="var(--colorBrandForegroundOnLightSelected)",w="var(--colorNeutralBackground1)",qt="var(--colorNeutralBackground1Hover)",Ko="var(--colorNeutralBackground1Pressed)",gi="var(--colorNeutralBackground1Selected)",jf="var(--colorNeutralBackground2)",Gf="var(--colorNeutralBackground2Hover)",Xf="var(--colorNeutralBackground2Pressed)",qf="var(--colorNeutralBackground2Selected)",Ht="var(--colorNeutralBackground3)",Uf="var(--colorNeutralBackground3Hover)",Kf="var(--colorNeutralBackground3Pressed)",Yf="var(--colorNeutralBackground3Selected)",lc="var(--colorNeutralBackground4)",Zf="var(--colorNeutralBackground4Hover)",Jf="var(--colorNeutralBackground4Pressed)",Qf="var(--colorNeutralBackground4Selected)",cc="var(--colorNeutralBackground5)",eb="var(--colorNeutralBackground5Hover)",tb="var(--colorNeutralBackground5Pressed)",ob="var(--colorNeutralBackground5Selected)",Ut="var(--colorNeutralBackground6)",rb="var(--colorNeutralBackground7)",ib="var(--colorNeutralBackground7Hover)",nb="var(--colorNeutralBackground7Pressed)",ab="var(--colorNeutralBackground7Selected)",sb="var(--colorNeutralBackground8)",fi="var(--colorNeutralBackgroundInverted)",lb="var(--colorNeutralBackgroundInvertedHover)",cb="var(--colorNeutralBackgroundInvertedPressed)",db="var(--colorNeutralBackgroundInvertedSelected)",ub="var(--colorNeutralBackgroundStatic)",pb="var(--colorNeutralBackgroundAlpha)",hb="var(--colorNeutralBackgroundAlpha2)",bi="var(--colorSubtleBackground)",Kt="var(--colorSubtleBackgroundHover)",Mt="var(--colorSubtleBackgroundPressed)",vi="var(--colorSubtleBackgroundSelected)",dc="var(--colorSubtleBackgroundLightAlphaHover)",uc="var(--colorSubtleBackgroundLightAlphaPressed)",pc="var(--colorSubtleBackgroundLightAlphaSelected)",mb="var(--colorSubtleBackgroundInverted)",gb="var(--colorSubtleBackgroundInvertedHover)",fb="var(--colorSubtleBackgroundInvertedPressed)",bb="var(--colorSubtleBackgroundInvertedSelected)",ne="var(--colorTransparentBackground)",$o="var(--colorTransparentBackgroundHover)",Bo="var(--colorTransparentBackgroundPressed)",xi="var(--colorTransparentBackgroundSelected)",Ie="var(--colorNeutralBackgroundDisabled)",vb="var(--colorNeutralBackgroundDisabled2)",xb="var(--colorNeutralBackgroundInvertedDisabled)",yb="var(--colorNeutralStencil1)",kb="var(--colorNeutralStencil2)",Sb="var(--colorNeutralStencil1Alpha)",$b="var(--colorNeutralStencil2Alpha)",Hr="var(--colorBackgroundOverlay)",Bb="var(--colorScrollbarOverlay)",yi="var(--colorBrandBackground)",ki="var(--colorBrandBackgroundHover)",Si="var(--colorBrandBackgroundPressed)",hc="var(--colorBrandBackgroundSelected)",Ye="var(--colorCompoundBrandBackground)",ct="var(--colorCompoundBrandBackgroundHover)",dt="var(--colorCompoundBrandBackgroundPressed)",Us="var(--colorBrandBackgroundStatic)",$i="var(--colorBrandBackground2)",wb="var(--colorBrandBackground2Hover)",Nb="var(--colorBrandBackground2Pressed)",Tb="var(--colorBrandBackground3Static)",Pb="var(--colorBrandBackground4Static)",Cb="var(--colorBrandBackgroundInverted)",Fb="var(--colorBrandBackgroundInvertedHover)",Ab="var(--colorBrandBackgroundInvertedPressed)",Ib="var(--colorBrandBackgroundInvertedSelected)",zb="var(--colorNeutralCardBackground)",Db="var(--colorNeutralCardBackgroundHover)",Eb="var(--colorNeutralCardBackgroundPressed)",Hb="var(--colorNeutralCardBackgroundSelected)",Mb="var(--colorNeutralCardBackgroundDisabled)",be="var(--colorNeutralStrokeAccessible)",Ze="var(--colorNeutralStrokeAccessibleHover)",Je="var(--colorNeutralStrokeAccessiblePressed)",Lb="var(--colorNeutralStrokeAccessibleSelected)",ve="var(--colorNeutralStroke1)",Qe="var(--colorNeutralStroke1Hover)",St="var(--colorNeutralStroke1Pressed)",Ob="var(--colorNeutralStroke1Selected)",Yt="var(--colorNeutralStroke2)",mc="var(--colorNeutralStroke3)",Rb="var(--colorNeutralStroke4)",_b="var(--colorNeutralStroke4Hover)",Vb="var(--colorNeutralStroke4Pressed)",Wb="var(--colorNeutralStroke4Selected)",jb="var(--colorNeutralStrokeSubtle)",Gb="var(--colorNeutralStrokeOnBrand)",gc="var(--colorNeutralStrokeOnBrand2)",Xb="var(--colorNeutralStrokeOnBrand2Hover)",qb="var(--colorNeutralStrokeOnBrand2Pressed)",Ub="var(--colorNeutralStrokeOnBrand2Selected)",Bi="var(--colorBrandStroke1)",wi="var(--colorBrandStroke2)",Kb="var(--colorBrandStroke2Hover)",Yb="var(--colorBrandStroke2Pressed)",Zb="var(--colorBrandStroke2Contrast)",$e="var(--colorCompoundBrandStroke)",fc="var(--colorCompoundBrandStrokeHover)",Ni="var(--colorCompoundBrandStrokePressed)",de="var(--colorNeutralStrokeDisabled)",Jb="var(--colorNeutralStrokeDisabled2)",Qb="var(--colorNeutralStrokeInvertedDisabled)",_="var(--colorTransparentStroke)",Yo="var(--colorTransparentStrokeInteractive)",ev="var(--colorTransparentStrokeDisabled)",tv="var(--colorNeutralStrokeAlpha)",ov="var(--colorNeutralStrokeAlpha2)",Zt="var(--colorStrokeFocus1)",G="var(--colorStrokeFocus2)",bc="var(--colorNeutralShadowAmbient)",vc="var(--colorNeutralShadowKey)",rv="var(--colorNeutralShadowAmbientLighter)",iv="var(--colorNeutralShadowKeyLighter)",nv="var(--colorNeutralShadowAmbientDarker)",av="var(--colorNeutralShadowKeyDarker)",sv="var(--colorBrandShadowAmbient)",lv="var(--colorBrandShadowKey)",Ti="var(--colorPaletteRedBackground1)",xc="var(--colorPaletteRedBackground2)",Pi="var(--colorPaletteRedBackground3)",cv="var(--colorPaletteRedBorderActive)",Ci="var(--colorPaletteRedBorder1)",Mr="var(--colorPaletteRedBorder2)",Zo="var(--colorPaletteRedForeground1)",yc="var(--colorPaletteRedForeground2)",Ks="var(--colorPaletteRedForeground3)",dv="var(--colorPaletteRedForegroundInverted)",Fi="var(--colorPaletteGreenBackground1)",uv="var(--colorPaletteGreenBackground2)",Ai="var(--colorPaletteGreenBackground3)",pv="var(--colorPaletteGreenBorderActive)",kc="var(--colorPaletteGreenBorder1)",Sc="var(--colorPaletteGreenBorder2)",$c="var(--colorPaletteGreenForeground1)",Bc="var(--colorPaletteGreenForeground2)",wc="var(--colorPaletteGreenForeground3)",hv="var(--colorPaletteGreenForegroundInverted)",Ii="var(--colorPaletteDarkOrangeBackground1)",mv="var(--colorPaletteDarkOrangeBackground2)",zi="var(--colorPaletteDarkOrangeBackground3)",gv="var(--colorPaletteDarkOrangeBorderActive)",Di="var(--colorPaletteDarkOrangeBorder1)",fv="var(--colorPaletteDarkOrangeBorder2)",Nc="var(--colorPaletteDarkOrangeForeground1)",bv="var(--colorPaletteDarkOrangeForeground2)",Ys="var(--colorPaletteDarkOrangeForeground3)",Tc="var(--colorPaletteYellowBackground1)",vv="var(--colorPaletteYellowBackground2)",Pc="var(--colorPaletteYellowBackground3)",xv="var(--colorPaletteYellowBorderActive)",Cc="var(--colorPaletteYellowBorder1)",yv="var(--colorPaletteYellowBorder2)",kv="var(--colorPaletteYellowForeground1)",Ei="var(--colorPaletteYellowForeground2)",Sv="var(--colorPaletteYellowForeground3)",$v="var(--colorPaletteYellowForegroundInverted)",Bv="var(--colorPaletteBerryBackground1)",wv="var(--colorPaletteBerryBackground2)",Nv="var(--colorPaletteBerryBackground3)",Tv="var(--colorPaletteBerryBorderActive)",Pv="var(--colorPaletteBerryBorder1)",Cv="var(--colorPaletteBerryBorder2)",Fv="var(--colorPaletteBerryForeground1)",Av="var(--colorPaletteBerryForeground2)",Iv="var(--colorPaletteBerryForeground3)",zv="var(--colorPaletteMarigoldBackground1)",Hi="var(--colorPaletteMarigoldBackground2)",Dv="var(--colorPaletteMarigoldBackground3)",Fc="var(--colorPaletteMarigoldBorderActive)",Ev="var(--colorPaletteMarigoldBorder1)",Hv="var(--colorPaletteMarigoldBorder2)",Mv="var(--colorPaletteMarigoldForeground1)",Ac="var(--colorPaletteMarigoldForeground2)",Lv="var(--colorPaletteMarigoldForeground3)",Ov="var(--colorPaletteLightGreenBackground1)",Rv="var(--colorPaletteLightGreenBackground2)",_v="var(--colorPaletteLightGreenBackground3)",Vv="var(--colorPaletteLightGreenBorderActive)",Wv="var(--colorPaletteLightGreenBorder1)",jv="var(--colorPaletteLightGreenBorder2)",Gv="var(--colorPaletteLightGreenForeground1)",Xv="var(--colorPaletteLightGreenForeground2)",qv="var(--colorPaletteLightGreenForeground3)",Ic="var(--colorPaletteAnchorBackground2)",Uv="var(--colorPaletteAnchorBorderActive)",zc="var(--colorPaletteAnchorForeground2)",Dc="var(--colorPaletteBeigeBackground2)",Kv="var(--colorPaletteBeigeBorderActive)",Ec="var(--colorPaletteBeigeForeground2)",Hc="var(--colorPaletteBlueBackground2)",Yv="var(--colorPaletteBlueBorderActive)",Mc="var(--colorPaletteBlueForeground2)",Lc="var(--colorPaletteBrassBackground2)",Zv="var(--colorPaletteBrassBorderActive)",Oc="var(--colorPaletteBrassForeground2)",Rc="var(--colorPaletteBrownBackground2)",Jv="var(--colorPaletteBrownBorderActive)",_c="var(--colorPaletteBrownForeground2)",Vc="var(--colorPaletteCornflowerBackground2)",Qv="var(--colorPaletteCornflowerBorderActive)",Wc="var(--colorPaletteCornflowerForeground2)",jc="var(--colorPaletteCranberryBackground2)",ex="var(--colorPaletteCranberryBorderActive)",Gc="var(--colorPaletteCranberryForeground2)",Xc="var(--colorPaletteDarkGreenBackground2)",tx="var(--colorPaletteDarkGreenBorderActive)",qc="var(--colorPaletteDarkGreenForeground2)",Uc="var(--colorPaletteDarkRedBackground2)",ox="var(--colorPaletteDarkRedBorderActive)",Kc="var(--colorPaletteDarkRedForeground2)",Yc="var(--colorPaletteForestBackground2)",rx="var(--colorPaletteForestBorderActive)",Zc="var(--colorPaletteForestForeground2)",Jc="var(--colorPaletteGoldBackground2)",ix="var(--colorPaletteGoldBorderActive)",Qc="var(--colorPaletteGoldForeground2)",ed="var(--colorPaletteGrapeBackground2)",nx="var(--colorPaletteGrapeBorderActive)",td="var(--colorPaletteGrapeForeground2)",od="var(--colorPaletteLavenderBackground2)",ax="var(--colorPaletteLavenderBorderActive)",rd="var(--colorPaletteLavenderForeground2)",id="var(--colorPaletteLightTealBackground2)",sx="var(--colorPaletteLightTealBorderActive)",nd="var(--colorPaletteLightTealForeground2)",ad="var(--colorPaletteLilacBackground2)",lx="var(--colorPaletteLilacBorderActive)",sd="var(--colorPaletteLilacForeground2)",ld="var(--colorPaletteMagentaBackground2)",cx="var(--colorPaletteMagentaBorderActive)",cd="var(--colorPaletteMagentaForeground2)",dd="var(--colorPaletteMinkBackground2)",dx="var(--colorPaletteMinkBorderActive)",ud="var(--colorPaletteMinkForeground2)",pd="var(--colorPaletteNavyBackground2)",ux="var(--colorPaletteNavyBorderActive)",hd="var(--colorPaletteNavyForeground2)",md="var(--colorPalettePeachBackground2)",px="var(--colorPalettePeachBorderActive)",gd="var(--colorPalettePeachForeground2)",fd="var(--colorPalettePinkBackground2)",hx="var(--colorPalettePinkBorderActive)",bd="var(--colorPalettePinkForeground2)",vd="var(--colorPalettePlatinumBackground2)",mx="var(--colorPalettePlatinumBorderActive)",xd="var(--colorPalettePlatinumForeground2)",yd="var(--colorPalettePlumBackground2)",gx="var(--colorPalettePlumBorderActive)",kd="var(--colorPalettePlumForeground2)",Sd="var(--colorPalettePumpkinBackground2)",fx="var(--colorPalettePumpkinBorderActive)",$d="var(--colorPalettePumpkinForeground2)",Bd="var(--colorPalettePurpleBackground2)",bx="var(--colorPalettePurpleBorderActive)",wd="var(--colorPalettePurpleForeground2)",Nd="var(--colorPaletteRoyalBlueBackground2)",vx="var(--colorPaletteRoyalBlueBorderActive)",Td="var(--colorPaletteRoyalBlueForeground2)",Pd="var(--colorPaletteSeafoamBackground2)",xx="var(--colorPaletteSeafoamBorderActive)",Cd="var(--colorPaletteSeafoamForeground2)",Fd="var(--colorPaletteSteelBackground2)",yx="var(--colorPaletteSteelBorderActive)",Ad="var(--colorPaletteSteelForeground2)",Id="var(--colorPaletteTealBackground2)",kx="var(--colorPaletteTealBorderActive)",zd="var(--colorPaletteTealForeground2)",Sx="var(--colorStatusSuccessBackground1)",$x="var(--colorStatusSuccessBackground2)",Bx="var(--colorStatusSuccessBackground3)",wx="var(--colorStatusSuccessForeground1)",Nx="var(--colorStatusSuccessForeground2)",Tx="var(--colorStatusSuccessForeground3)",Px="var(--colorStatusSuccessForegroundInverted)",Cx="var(--colorStatusSuccessBorderActive)",Fx="var(--colorStatusSuccessBorder1)",Ax="var(--colorStatusSuccessBorder2)",Ix="var(--colorStatusWarningBackground1)",zx="var(--colorStatusWarningBackground2)",Dx="var(--colorStatusWarningBackground3)",Ex="var(--colorStatusWarningForeground1)",Hx="var(--colorStatusWarningForeground2)",Mx="var(--colorStatusWarningForeground3)",Lx="var(--colorStatusWarningForegroundInverted)",Ox="var(--colorStatusWarningBorderActive)",Rx="var(--colorStatusWarningBorder1)",_x="var(--colorStatusWarningBorder2)",Vx="var(--colorStatusDangerBackground1)",Wx="var(--colorStatusDangerBackground2)",jx="var(--colorStatusDangerBackground3)",Gx="var(--colorStatusDangerBackground3Hover)",Xx="var(--colorStatusDangerBackground3Pressed)",qx="var(--colorStatusDangerForeground1)",Ux="var(--colorStatusDangerForeground2)",Kx="var(--colorStatusDangerForeground3)",Yx="var(--colorStatusDangerForegroundInverted)",Zx="var(--colorStatusDangerBorderActive)",Jx="var(--colorStatusDangerBorder1)",Qx="var(--colorStatusDangerBorder2)",Jt="var(--borderRadiusNone)",fe="var(--borderRadiusSmall)",S="var(--borderRadiusMedium)",Mi="var(--borderRadiusLarge)",Li="var(--borderRadiusXLarge)",ey="var(--borderRadius2XLarge)",ty="var(--borderRadius3XLarge)",oy="var(--borderRadius4XLarge)",ry="var(--borderRadius5XLarge)",iy="var(--borderRadius6XLarge)",ee="var(--borderRadiusCircular)",k="var(--fontFamilyBase)",Dd="var(--fontFamilyMonospace)",Ed="var(--fontFamilyNumeric)",Lt="var(--fontSizeBase100)",H="var(--fontSizeBase200)",A="var(--fontSizeBase300)",J="var(--fontSizeBase400)",st="var(--fontSizeBase500)",Qt="var(--fontSizeBase600)",Oi="var(--fontSizeHero700)",Ri="var(--fontSizeHero800)",_i="var(--fontSizeHero900)",Vi="var(--fontSizeHero1000)",D="var(--fontWeightRegular)",Hd="var(--fontWeightMedium)",V="var(--fontWeightSemibold)",Jo="var(--fontWeightBold)",wo="var(--lineHeightBase100)",L="var(--lineHeightBase200)",E="var(--lineHeightBase300)",te="var(--lineHeightBase400)",eo="var(--lineHeightBase500)",Wi="var(--lineHeightBase600)",ji="var(--lineHeightHero700)",Gi="var(--lineHeightHero800)",Xi="var(--lineHeightHero900)",qi="var(--lineHeightHero1000)",Qo="var(--shadow2)",to="var(--shadow4)",Md="var(--shadow8)",er="var(--shadow16)",Ld="var(--shadow28)",Ui="var(--shadow64)",ny="var(--shadow2Brand)",ay="var(--shadow4Brand)",sy="var(--shadow8Brand)",ly="var(--shadow16Brand)",cy="var(--shadow28Brand)",dy="var(--shadow64Brand)",N="var(--strokeWidthThin)",oe="var(--strokeWidthThick)",Me="var(--strokeWidthThicker)",Lr="var(--strokeWidthThickest)",uy="var(--spacingHorizontalNone)",W="var(--spacingHorizontalXXS)",X="var(--spacingHorizontalXS)",ae="var(--spacingHorizontalSNudge)",Be="var(--spacingHorizontalS)",we="var(--spacingHorizontalMNudge)",q="var(--spacingHorizontalM)",Od="var(--spacingHorizontalL)",Rd="var(--spacingHorizontalXL)",No="var(--spacingHorizontalXXL)",py="var(--spacingHorizontalXXXL)",Ki="var(--spacingVerticalNone)",To="var(--spacingVerticalXXS)",$t="var(--spacingVerticalXS)",oo="var(--spacingVerticalSNudge)",se="var(--spacingVerticalS)",tr="var(--spacingVerticalMNudge)",_d="var(--spacingVerticalM)",or="var(--spacingVerticalL)",hy="var(--spacingVerticalXL)",Ot="var(--spacingVerticalXXL)",Vd="var(--spacingVerticalXXXL)",rr="var(--durationUltraFast)",Po="var(--durationFaster)",my="var(--durationFast)",ro="var(--durationNormal)",Or="var(--durationGentle)",Wd="var(--durationSlow)",Zs="var(--durationSlower)",Rr="var(--durationUltraSlow)",jd="var(--curveAccelerateMax)",et="var(--curveAccelerateMid)",Gd="var(--curveAccelerateMin)",Yi="var(--curveDecelerateMax)",tt="var(--curveDecelerateMid)",Xd="var(--curveDecelerateMin)",Zi="var(--curveEasyEaseMax)",io="var(--curveEasyEase)",ir="var(--curveLinear)",gy="var(--zIndexBackground)",fy="var(--zIndexContent)",by="var(--zIndexOverlay)",vy="var(--zIndexPopup)",xy="var(--zIndexMessages)",yy="var(--zIndexFloating)",ky="var(--zIndexPriority)",Sy="var(--zIndexDebug)";var Ji=p`
  ${x("block")}

  :host {
    max-width: fit-content;
    contain: content;
    color: ${C};
  }

  .heading {
    height: 44px;
    display: grid;
    position: relative;
    padding-inline: ${q} ${we};
    border-radius: ${S};
    font-family: ${k};
    font-size: ${A};
    font-weight: ${D};
    line-height: ${E};
    grid-template-columns: auto auto 1fr auto;
  }

  .button {
    appearance: none;
    background: ${ne};
    border: none;
    box-sizing: border-box;
    color: inherit;
    cursor: pointer;
    font: inherit;
    grid-column: auto / span 2;
    grid-row: 1;
    height: 44px;
    outline: none;
    padding: 0;
    text-align: start;
  }

  .button::before {
    content: '';
    position: absolute;
    inset: 0px;
    cursor: pointer;
    border-radius: ${fe};
  }

  :where(.default-marker-collapsed, .default-marker-expanded),
  ::slotted(:is([slot='marker-collapsed'], [slot='marker-expanded'])) {
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    position: relative;
    height: 100%;
    padding-inline-end: ${Be};
    grid-column: 1 / span 1;
    grid-row: 1;
  }

  .content {
    margin: 0 ${q};
  }

  ::slotted([slot='start']) {
    display: flex;
    justify-content: center;
    align-items: center;
    padding-right: ${Be};
    grid-column: 2 / span 1;
    grid-row: 1;
  }

  button:focus-visible::after {
    content: '';
    position: absolute;
    inset: 0px;
    cursor: pointer;
    border-radius: ${fe};
    outline: none;
    border: 2px solid ${Zt};
    box-shadow: inset 0 0 0 1px ${G};
  }

  /* --- Disabled attr styles --- */

  :host([disabled]) .button {
    color: ${z};
  }

  :host([disabled]) svg {
    filter: invert(89%) sepia(0%) saturate(569%) hue-rotate(155deg) brightness(88%) contrast(87%);
  }

  /* --- Expanded attr styles --- */

  :host([expanded]) .content {
    display: block;
  }

  :host([expanded]) .default-marker-collapsed,
  :host([expanded]) ::slotted([slot='marker-collapsed']),
  :host(:not([expanded])) :is(.default-marker-expanded, .content),
  :host(:not([expanded])) ::slotted([slot='marker-expanded']) {
    display: none;
  }

  :host([expanded]) ::slotted([slot='marker-expanded']),
  :host(:not([expanded])) ::slotted([slot='marker-collapsed']) {
    display: flex;
  }

  /* --- Appearance attr styles --- */

  .heading {
    font-size: ${A};
    line-height: ${E};
  }

  :host([size='small']) .heading {
    font-size: ${H};
    line-height: ${L};
  }

  :host([size='large']) .heading {
    font-size: ${J};
    line-height: ${te};
  }

  :host([size='extra-large']) .heading {
    font-size: ${st};
    line-height: ${eo};
  }

  /* --- marker-position attr styles --- */

  :host([marker-position='end']) ::slotted([slot='start']) {
    grid-column: 1 / span 1;
    color: currentColor;
  }

  :host([marker-position='end']) :is(.default-marker-collapsed, .default-marker-expanded) {
    grid-column: 3;
    padding-inline-start: ${Be};
    padding-inline-end: 0;
  }

  :host([marker-position='end']) .button {
    grid-column: 2;
  }

  /* --- Block attr styles --- */

  :host([block]) {
    max-width: 100%;
  }

  :host([marker-position='end']) .heading {
    grid-template-columns: auto 1fr auto;
    padding-inline: ${q};
  }

  :host([marker-position='end']:has([slot='start'])) .heading {
    padding-inline: ${we} ${q};
  }
`;function re(o){return o?typeof o=="string"?new kt(o):"inline"in o?o.inline():o:kt.empty}var xe=class{};function Pe(o){return m` <slot name="end" ${F("end")}>${re(o.end)}</slot> `.inline()}function ue(o){return m` <slot name="start" ${F("start")}>${re(o.start)}</slot> `.inline()}var $y=m.partial(`<svg
  width="20"
  height="20"
  viewBox="0 0 20 20"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
  class="default-marker-collapsed"
  aria-hidden="true"
>
  <path
    d="M7.73271 4.20694C8.03263 3.92125 8.50737 3.93279 8.79306 4.23271L13.7944 9.48318C14.0703 9.77285 14.0703 10.2281 13.7944 10.5178L8.79306 15.7682C8.50737 16.0681 8.03263 16.0797 7.73271 15.794C7.43279 15.5083 7.42125 15.0336 7.70694 14.7336L12.2155 10.0005L7.70694 5.26729C7.42125 4.96737 7.43279 4.49264 7.73271 4.20694Z"
    fill="currentColor"
  />
</svg>`),By=m.partial(`<svg
  width="20"
  height="20"
  viewBox="0 0 20 20"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
  class="default-marker-expanded"
  aria-hidden="true"
>
  <path
    d="M15.794 7.73271C16.0797 8.03263 16.0681 8.50737 15.7682 8.79306L10.5178 13.7944C10.2281 14.0703 9.77285 14.0703 9.48318 13.7944L4.23271 8.79306C3.93279 8.50737 3.92125 8.03263 4.20694 7.73271C4.49264 7.43279 4.96737 7.42125 5.26729 7.70694L10.0005 12.2155L14.7336 7.70694C15.0336 7.42125 15.5083 7.43279 15.794 7.73271Z"
    fill="currentColor"
  />
</svg>`);function wy(o={}){return m`
    <div class="heading" part="heading" role="heading" aria-level="${e=>e.headinglevel}">
      <button
        class="button"
        part="button"
        id="control"
        aria-controls="panel"
        aria-expanded="${e=>e.expanded}"
        ?disabled="${e=>e.disabled}"
        ${F("expandbutton")}
      >
        <slot name="heading"></slot>
      </button>
      ${ue(o)}
      <slot name="marker-expanded"> ${re(o.expandedIcon)} </slot>
      <slot name="marker-collapsed"> ${re(o.collapsedIcon)} </slot>
    </div>
    <div class="content" part="content" id="panel" role="region" aria-labelledby="control">
      <slot></slot>
    </div>
  `}var Qi=wy({collapsedIcon:$y,expandedIcon:By});var en={name:bp,registry:c.registry,styles:Ji,template:Qi};function Le(o,...e){let t=Ar.locate(o);e.forEach(r=>{Object.getOwnPropertyNames(r.prototype).forEach(n=>{n!=="constructor"&&Object.defineProperty(o.prototype,n,Object.getOwnPropertyDescriptor(r.prototype,n))}),Ar.locate(r).forEach(n=>t.push(n))})}function a(o,e,t,r){var i=arguments.length,n=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(o,e,t,r);else for(var d=o.length-1;d>=0;d--)(s=o[d])&&(n=(i<3?s(n):i>3?s(e,t,n):s(e,t))||n);return i>3&&n&&Object.defineProperty(e,t,n),n}var Bt=class extends v{constructor(){super(...arguments),this.elementInternals=this.attachInternals(),this.headinglevel=2,this.expanded=!1,this.disabled=!1}};a([l({attribute:"heading-level",mode:"fromView",converter:Q})],Bt.prototype,"headinglevel",void 0);a([l({mode:"boolean"})],Bt.prototype,"expanded",void 0);a([l({mode:"boolean"})],Bt.prototype,"disabled",void 0);a([f],Bt.prototype,"expandbutton",void 0);var Co=class extends Bt{};Le(Co,xe);Co.define(en);var nr={single:"single",multi:"multi"},$h=`${c.prefix}-accordion`;var tn=p`
  ${x("flex")}

  :host {
    flex-direction: column;
    width: 100%;
    contain: content;
  }
`;function Ny(){return m`
    <template>
      <slot ${R({property:"slottedAccordionItems",filter:Dt()})}></slot>
    </template>
  `}var on=Ny();var rn={name:$h,registry:c.registry,styles:tn,template:on};function Bh(o,e){if("requestIdleCallback"in globalThis)return globalThis.requestIdleCallback(o,e);let t=Date.now();return setTimeout(()=>{o({didTimeout:e?.timeout?Date.now()-t>=e.timeout:!1,timeRemaining:()=>0})},e?.timeout??1)}function no(o,e,t){let r=t?.shallow??!1,i=t?.timeout??50,n=t?.idleCallback??!1,s=`${r?":scope > ":""}:not(:defined)`,d=h=>{if(o.querySelector(s)===null||h&&h.timeRemaining()<=0){n?Bh(e,{timeout:i}):e();return}Bh(d,{timeout:i})};d()}var ao=class extends v{constructor(){super(...arguments),this._isAdjusting=!1,this.activeItemIndex=0,this.setItems=()=>{no(this,()=>{if(!this.slottedAccordionItems?.length)return;let e=Array.from(this.children);if(this.removeItemListeners(e),e.forEach(t=>y.getNotifier(t).subscribe(this,"disabled")),this.accordionItems=e.filter(t=>!t.hasAttribute("disabled")),this.accordionItems.forEach((t,r)=>{t.addEventListener("click",this.expandedChangedHandler),y.getNotifier(t).subscribe(this,"expanded")}),this.isSingleExpandMode()){let t=this.findExpandedItem();this.setSingleExpandMode(t)}})},this.removeItemListeners=e=>{e.forEach((t,r)=>{y.getNotifier(t).unsubscribe(this,"disabled"),y.getNotifier(t).unsubscribe(this,"expanded"),t.removeEventListener("click",this.expandedChangedHandler)})},this.expandedChangedHandler=e=>{let t=e.target;Ps(t)&&(this.isSingleExpandMode()?this.setSingleExpandMode(t):(t.expanded=!t.expanded,this.activeItemIndex=this.accordionItems.indexOf(t)),this.$emit("change"))}}expandmodeChanged(e,t){if(!this.$fastController.isConnected)return;let r=this.findExpandedItem();if(r){if(t===nr.single){this.setSingleExpandMode(r);return}r?.expandbutton?.removeAttribute("aria-disabled")}}slottedAccordionItemsChanged(e,t){this.setItems()}handleChange(e,t){t==="disabled"?this.setItems():t==="expanded"&&e.expanded&&this.isSingleExpandMode()&&!this._isAdjusting&&(this._isAdjusting=!0,this.setSingleExpandMode(e),this._isAdjusting=!1)}findExpandedItem(){return!this.accordionItems||this.accordionItems?.length===0?null:this.accordionItems.find(e=>Ps(e)&&e.expanded)??this.accordionItems[0]}isSingleExpandMode(){return this.expandmode===nr.single}setSingleExpandMode(e){if(this.accordionItems.length===0)return;let t=Array.from(this.accordionItems);this.activeItemIndex=t.indexOf(e),t.forEach((r,i)=>{Ps(r)&&(this.activeItemIndex===i?(r.expanded=!0,r.expandbutton?.setAttribute("aria-disabled","true")):(r.expanded=!1,r.hasAttribute("disabled")||r.expandbutton?.removeAttribute("aria-disabled")))})}connectedCallback(){super.connectedCallback(),this.expandmode=this.expandmode||nr.multi,this.setItems()}};a([l({attribute:"expand-mode"})],ao.prototype,"expandmode",void 0);a([f],ao.prototype,"slottedAccordionItems",void 0);ao.define(rn);var wt={primary:"primary",outline:"outline",subtle:"subtle",transparent:"transparent"},Nt={circular:"circular",rounded:"rounded",square:"square"},Tt={small:"small",medium:"medium",large:"large"},Fo={submit:"submit",reset:"reset",button:"button"},qd={blank:"_blank",self:"_self",parent:"_parent",top:"_top"},wh=`${c.prefix}-button`;var Ud=wt,Kd=Nt,Yd=Tt,nn={_self:"_self",_blank:"_blank",_parent:"_parent",_top:"_top"},Zd={download:"download",href:"href",hreflang:"hreflang",ping:"ping",referrerpolicy:"referrerpolicy",rel:"rel",target:"target",type:"type"},Nh=`${c.prefix}-anchor-button`;var Jd=p`
  ${x("inline-flex")}

  :host {
    --icon-spacing: ${ae};
    position: relative;
    contain: layout style;
    vertical-align: middle;
    align-items: center;
    box-sizing: border-box;
    justify-content: center;
    text-align: center;
    text-decoration-line: none;
    margin: 0;
    min-height: 32px;
    outline-style: none;
    background-color: ${w};
    color: ${C};
    border: ${N} solid ${ve};
    padding: 0 ${q};
    min-width: 96px;
    border-radius: ${S};
    font-size: ${A};
    font-family: ${k};
    font-weight: ${V};
    line-height: ${E};
    transition-duration: ${Po};
    transition-property: background, border, color;
    transition-timing-function: ${io};
    cursor: pointer;
    user-select: none;
  }

  .content {
    display: inherit;
  }

  :host(:hover) {
    background-color: ${qt};
    color: ${hi};
    border-color: ${Qe};
  }

  :host(:hover:active) {
    background-color: ${Ko};
    border-color: ${St};
    color: ${Gl};
    outline-style: none;
  }

  :host(:focus-visible) {
    border-color: ${_};
    outline: ${oe} solid ${_};
    box-shadow: ${to}, 0 0 0 2px ${G};
  }

  @media screen and (prefers-reduced-motion: reduce) {
    :host {
      transition-duration: 0.01ms;
    }
  }

  ::slotted(svg) {
    font-size: 20px;
    height: 20px;
    width: 20px;
    fill: currentColor;
  }

  ::slotted([slot='start']) {
    margin-inline-end: var(--icon-spacing);
  }

  ::slotted([slot='end']),
  [slot='end'] {
    flex-shrink: 0;
    margin-inline-start: var(--icon-spacing);
  }

  :host([icon-only]) {
    min-width: 32px;
    max-width: 32px;
  }

  :host([size='small']) {
    --icon-spacing: ${X};
    min-height: 24px;
    min-width: 64px;
    padding: 0 ${Be};
    border-radius: ${fe};
    font-size: ${H};
    line-height: ${L};
    font-weight: ${D};
  }

  :host([size='small'][icon-only]) {
    min-width: 24px;
    max-width: 24px;
  }

  :host([size='large']) {
    min-height: 40px;
    border-radius: ${Mi};
    padding: 0 ${Od};
    font-size: ${J};
    line-height: ${te};
  }

  :host([size='large'][icon-only]) {
    min-width: 40px;
    max-width: 40px;
  }

  :host([size='large']) ::slotted(svg) {
    font-size: 24px;
    height: 24px;
    width: 24px;
  }

  :host(:is([shape='circular'], [shape='circular']:focus-visible)) {
    border-radius: ${ee};
  }

  :host(:is([shape='square'], [shape='square']:focus-visible)) {
    border-radius: ${Jt};
  }

  :host([appearance='primary']) {
    background-color: ${yi};
    color: ${Ke};
    border-color: transparent;
  }

  :host([appearance='primary']:hover) {
    background-color: ${ki};
  }

  :host([appearance='primary']:is(:hover, :hover:active):not(:focus-visible)) {
    border-color: transparent;
  }

  :host([appearance='primary']:is(:hover, :hover:active)) {
    color: ${Ke};
  }

  :host([appearance='primary']:hover:active) {
    background-color: ${Si};
  }

  :host([appearance='primary']:focus-visible) {
    border-color: ${Ke};
    box-shadow: ${Qo}, 0 0 0 2px ${G};
  }

  :host([appearance='outline']) {
    background-color: ${ne};
  }

  :host([appearance='outline']:hover) {
    background-color: ${$o};
  }

  :host([appearance='outline']:hover:active) {
    background-color: ${Bo};
  }

  :host([appearance='subtle']) {
    background-color: ${bi};
    color: ${ge};
    border-color: transparent;
  }

  :host([appearance='subtle']:hover) {
    background-color: ${Kt};
    color: ${nt};
    border-color: transparent;
  }

  :host([appearance='subtle']:hover:active) {
    background-color: ${Mt};
    color: ${at};
    border-color: transparent;
  }

  :host([appearance='subtle']:hover) ::slotted(svg) {
    fill: ${yo};
  }

  :host([appearance='subtle']:hover:active) ::slotted(svg) {
    fill: ${ko};
  }

  :host([appearance='transparent']) {
    background-color: ${ne};
    color: ${ge};
  }

  :host([appearance='transparent']:hover) {
    background-color: ${$o};
    color: ${yo};
  }

  :host([appearance='transparent']:hover:active) {
    background-color: ${Bo};
    color: ${ko};
  }

  :host(:is([appearance='transparent'], [appearance='transparent']:is(:hover, :active))) {
    border-color: transparent;
  }
`,lt=p`
  ${Jd}

  :host(:is(:disabled, [disabled], [disabled-focusable], [appearance]:disabled, [appearance][disabled], [appearance][disabled-focusable])),
  :host(:is(:disabled, [disabled], [disabled-focusable], [appearance]:disabled, [appearance][disabled], [appearance][disabled-focusable]):hover),
  :host(:is(:disabled, [disabled], [disabled-focusable], [appearance]:disabled, [appearance][disabled], [appearance][disabled-focusable]):hover:active) {
    background-color: ${Ie};
    border-color: ${de};
    color: ${z};
    cursor: not-allowed;
  }

  :host([appearance='primary']:is(:disabled, [disabled], [disabled-focusable])),
  :host([appearance='primary']:is(:disabled, [disabled], [disabled-focusable]):is(:hover, :hover:active)) {
    border-color: transparent;
  }

  :host([appearance='outline']:is(:disabled, [disabled], [disabled-focusable])),
  :host([appearance='outline']:is(:disabled, [disabled], [disabled-focusable]):is(:hover, :hover:active)) {
    background-color: ${ne};
  }

  :host([appearance='subtle']:is(:disabled, [disabled], [disabled-focusable])),
  :host([appearance='subtle']:is(:disabled, [disabled], [disabled-focusable]):is(:hover, :hover:active)) {
    background-color: ${ne};
    border-color: transparent;
  }

  :host([appearance='transparent']:is(:disabled, [disabled], [disabled-focusable])),
  :host([appearance='transparent']:is(:disabled, [disabled], [disabled-focusable]):is(:hover, :hover:active)) {
    border-color: transparent;
    background-color: ${ne};
  }

  @media (forced-colors: active) {
    :host {
      background-color: ButtonFace;
      color: ButtonText;
    }

    :host(:is(:hover, :focus-visible)) {
      border-color: Highlight !important;
    }

    :host([appearance='primary']:not(:is(:hover, :focus-visible))) {
      background-color: Highlight;
      color: HighlightText;
      forced-color-adjust: none;
    }

    :host(
        :is(
            :disabled,
            [disabled],
            [disabled-focusable],
            [appearance]:disabled,
            [appearance][disabled],
            [appearance][disabled-focusable]
          )
      ) {
      background-color: ButtonFace;
      color: GrayText;
      border-color: ButtonText;
    }
  }
`;var Th=p`
  ${Jd}

  ::slotted(a) {
    position: absolute;
    inset: 0;
  }

  @media (forced-colors: active) {
    :host {
      border-color: LinkText;
      color: LinkText;
    }
  }
`;function Ty(o={}){return m`
    <template
      tabindex="0"
      @click="${(e,t)=>e.clickHandler(t.event)}"
      @keydown="${(e,t)=>e.keydownHandler(t.event)}"
    >
      ${ue(o)}
      <span class="content" part="content">
        <slot></slot>
      </span>
      ${Pe(o)}
    </template>
  `}var an=Ty();var sn={name:Nh,registry:c.registry,styles:Th,template:an};var ze=class extends v{constructor(){super(),this.isMac=navigator.userAgent.includes("Mac"),this.elementInternals=this.attachInternals(),this.internalProxyAnchor=this.createProxyElement(),this.elementInternals.role="link"}connectedCallback(){super.connectedCallback(),this.tabIndex=Number(this.getAttribute("tabindex")??0)<0?-1:0,y.getNotifier(this).subscribe(this),Object.keys(this.$fastController.definition.attributeLookup).forEach(e=>{this.handleChange(this,e)}),this.append(this.internalProxyAnchor)}disconnectedCallback(){super.disconnectedCallback(),y.getNotifier(this).unsubscribe(this)}handleChange(e,t){if(t in Zd){let r=this.$fastController.definition.attributeLookup[t]?.attribute;r&&this.handleProxyAttributeChange(r,this[t])}}clickHandler(e){if(e.composedPath()[0]===this.internalProxyAnchor)return e.stopImmediatePropagation(),!0;if(this.href){let t=e.ctrlKey||e.metaKey;this.handleNavigation(t)}return!0}keydownHandler(e){if(this.href&&e.key==="Enter"){let t=this.isMac&&e.metaKey||e.ctrlKey;this.handleNavigation(t);return}return!0}handleNavigation(e){e?window.open(this.href,"_blank"):this.internalProxyAnchor.click()}handleProxyAttributeChange(e,t){t?this.internalProxyAnchor.setAttribute(e,t):this.internalProxyAnchor.removeAttribute(e)}createProxyElement(){let e=this.internalProxyAnchor??document.createElement("a");return e.inert=!0,e}};a([l],ze.prototype,"download",void 0);a([l],ze.prototype,"href",void 0);a([l],ze.prototype,"hreflang",void 0);a([l],ze.prototype,"ping",void 0);a([l],ze.prototype,"referrerpolicy",void 0);a([l],ze.prototype,"rel",void 0);a([l],ze.prototype,"target",void 0);a([l],ze.prototype,"type",void 0);var Ao=class extends ze{};Le(Ao,xe);Ao.define(sn);var Qd={active:"active",inactive:"inactive"},eu={circular:"circular",square:"square"},tu={ring:"ring",shadow:"shadow",ringShadow:"ring-shadow"},_r={darkRed:"dark-red",cranberry:"cranberry",red:"red",pumpkin:"pumpkin",peach:"peach",marigold:"marigold",gold:"gold",brass:"brass",brown:"brown",forest:"forest",seafoam:"seafoam",darkGreen:"dark-green",lightTeal:"light-teal",teal:"teal",steel:"steel",blue:"blue",royalBlue:"royal-blue",cornflower:"cornflower",navy:"navy",lavender:"lavender",purple:"purple",grape:"grape",lilac:"lilac",pink:"pink",magenta:"magenta",plum:"plum",beige:"beige",mink:"mink",platinum:"platinum",anchor:"anchor"},Vr={neutral:"neutral",brand:"brand",colorful:"colorful",..._r},ou={_16:16,_20:20,_24:24,_28:28,_32:32,_36:36,_40:40,_48:48,_56:56,_64:64,_72:72,_96:96,_120:120,_128:128},Ph=`${c.prefix}-avatar`;var Io={fastOutSlowInMax:Yi,fastOutSlowInMid:tt,fastOutSlowInMin:Xd,slowOutFastInMax:jd,slowOutFastInMid:et,slowOutFastInMin:Gd,fastEase:Zi,normalEase:io,nullEasing:ir},ln=p`
  ${x("inline-grid")} :host {
    position: relative;
    place-items: center;
    place-content: center;
    grid-template: 1fr / 1fr;
    flex-shrink: 0;
    width: 32px;
    height: 32px;
    font-family: ${k};
    font-weight: ${V};
    font-size: ${A};
    border-radius: ${ee};
    color: ${j};
    background-color: ${Ut};
    contain: layout style;
  }

  .monogram,
  .default-icon {
    grid-area: 1 / 1 / -1 / -1;
  }

  .monogram:empty {
    display: none;
  }

  .default-slot:is(.has-slotted, :has-slotted) ~ .default-icon,
  .default-slot:is(.has-slotted, :has-slotted) ~ .monogram,
  :host(:is([name]):not([name=''])) .default-icon,
  :host(:is([initials]):not([initials=''])) .default-icon {
    display: none;
  }

  .default-icon,
  ::slotted(svg) {
    width: 20px;
    height: 20px;
    font-size: 20px;
  }

  ::slotted(img) {
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    border-radius: ${ee};
  }

  ::slotted([slot='badge']) {
    position: absolute;
    bottom: 0;
    right: 0;
    box-shadow: 0 0 0 ${N} ${w};
  }

  :host([size='64']) ::slotted([slot='badge']),
  :host([size='72']) ::slotted([slot='badge']),
  :host([size='96']) ::slotted([slot='badge']),
  :host([size='120']) ::slotted([slot='badge']),
  :host([size='128']) ::slotted([slot='badge']) {
    box-shadow: 0 0 0 ${oe} ${w};
  }

  :host([size='16']),
  :host([size='20']),
  :host([size='24']) {
    font-size: ${Lt};
    font-weight: ${D};
  }

  :host([size='16']) {
    width: 16px;
    height: 16px;
  }

  :host([size='20']) {
    width: 20px;
    height: 20px;
  }

  :host([size='24']) {
    width: 24px;
    height: 24px;
  }

  :host([size='16']) .default-icon,
  :host([size='16']) ::slotted(svg) {
    width: 12px;
    height: 12px;
    font-size: 12px;
  }

  :host([size='20']) .default-icon,
  :host([size='24']) .default-icon,
  :host([size='20']) ::slotted(svg),
  :host([size='24']) ::slotted(svg) {
    width: 16px;
    height: 16px;
    font-size: 16px;
  }

  :host([size='28']) {
    width: 28px;
    height: 28px;
    font-size: ${H};
  }

  :host([size='36']) {
    width: 36px;
    height: 36px;
  }

  :host([size='40']) {
    width: 40px;
    height: 40px;
  }

  :host([size='48']),
  :host([size='56']) {
    font-size: ${J};
  }

  :host([size='48']) {
    width: 48px;
    height: 48px;
  }

  :host([size='48']) .default-icon,
  :host([size='48']) ::slotted(svg) {
    width: 24px;
    height: 24px;
    font-size: 24px;
  }

  :host([size='56']) {
    width: 56px;
    height: 56px;
  }

  :host([size='56']) .default-icon,
  :host([size='56']) ::slotted(svg) {
    width: 28px;
    height: 28px;
    font-size: 28px;
  }

  :host([size='64']),
  :host([size='72']),
  :host([size='96']) {
    font-size: ${st};
  }

  :host([size='64']) .default-icon,
  :host([size='72']) .default-icon,
  :host([size='64']) ::slotted(svg),
  :host([size='72']) ::slotted(svg) {
    width: 32px;
    height: 32px;
    font-size: 32px;
  }

  :host([size='64']) {
    width: 64px;
    height: 64px;
  }

  :host([size='72']) {
    width: 72px;
    height: 72px;
  }

  :host([size='96']) {
    width: 96px;
    height: 96px;
  }

  :host([size='96']) .default-icon,
  :host([size='120']) .default-icon,
  :host([size='128']) .default-icon,
  :host([size='96']) ::slotted(svg),
  :host([size='120']) ::slotted(svg),
  :host([size='128']) ::slotted(svg) {
    width: 48px;
    height: 48px;
    font-size: 48px;
  }

  :host([size='120']),
  :host([size='128']) {
    font-size: ${Qt};
  }

  :host([size='120']) {
    width: 120px;
    height: 120px;
  }

  :host([size='128']) {
    width: 128px;
    height: 128px;
  }

  :host([shape='square']) {
    border-radius: ${S};
  }

  :host([shape='square'][size='20']),
  :host([shape='square'][size='24']) {
    border-radius: ${fe};
  }

  :host([shape='square'][size='56']),
  :host([shape='square'][size='64']),
  :host([shape='square'][size='72']) {
    border-radius: ${Mi};
  }
  :host([shape='square'][size='96']),
  :host([shape='square'][size='120']),
  :host([shape='square'][size='128']) {
    border-radius: ${Li};
  }

  :host([data-color='brand']) {
    color: ${mi};
    background-color: ${Us};
  }

  :host([data-color='dark-red']) {
    color: ${Kc};
    background-color: ${Uc};
  }

  :host([data-color='cranberry']) {
    color: ${Gc};
    background-color: ${jc};
  }

  :host([data-color='red']) {
    color: ${yc};
    background-color: ${xc};
  }

  :host([data-color='pumpkin']) {
    color: ${$d};
    background-color: ${Sd};
  }

  :host([data-color='peach']) {
    color: ${gd};
    background-color: ${md};
  }

  :host([data-color='marigold']) {
    color: ${Ac};
    background-color: ${Hi};
  }

  :host([data-color='gold']) {
    color: ${Qc};
    background-color: ${Jc};
  }

  :host([data-color='brass']) {
    color: ${Oc};
    background-color: ${Lc};
  }

  :host([data-color='brown']) {
    color: ${_c};
    background-color: ${Rc};
  }

  :host([data-color='forest']) {
    color: ${Zc};
    background-color: ${Yc};
  }

  :host([data-color='seafoam']) {
    color: ${Cd};
    background-color: ${Pd};
  }

  :host([data-color='dark-green']) {
    color: ${qc};
    background-color: ${Xc};
  }

  :host([data-color='light-teal']) {
    color: ${nd};
    background-color: ${id};
  }

  :host([data-color='teal']) {
    color: ${zd};
    background-color: ${Id};
  }

  :host([data-color='steel']) {
    color: ${Ad};
    background-color: ${Fd};
  }

  :host([data-color='blue']) {
    color: ${Mc};
    background-color: ${Hc};
  }

  :host([data-color='royal-blue']) {
    color: ${Td};
    background-color: ${Nd};
  }

  :host([data-color='cornflower']) {
    color: ${Wc};
    background-color: ${Vc};
  }

  :host([data-color='navy']) {
    color: ${hd};
    background-color: ${pd};
  }

  :host([data-color='lavender']) {
    color: ${rd};
    background-color: ${od};
  }

  :host([data-color='purple']) {
    color: ${wd};
    background-color: ${Bd};
  }

  :host([data-color='grape']) {
    color: ${td};
    background-color: ${ed};
  }

  :host([data-color='lilac']) {
    color: ${sd};
    background-color: ${ad};
  }

  :host([data-color='pink']) {
    color: ${bd};
    background-color: ${fd};
  }

  :host([data-color='magenta']) {
    color: ${cd};
    background-color: ${ld};
  }

  :host([data-color='plum']) {
    color: ${kd};
    background-color: ${yd};
  }

  :host([data-color='beige']) {
    color: ${Ec};
    background-color: ${Dc};
  }

  :host([data-color='mink']) {
    color: ${ud};
    background-color: ${dd};
  }

  :host([data-color='platinum']) {
    color: ${xd};
    background-color: ${vd};
  }

  :host([data-color='anchor']) {
    color: ${zc};
    background-color: ${Ic};
  }

  :host([active]) {
    /* Work-around for text pixel snapping at the end of the animation */
    transform: perspective(1px);
    transition-property: transform, opacity;
    transition-duration: ${Rr}, ${Po};
    transition-delay: ${Io.fastEase}, ${Io.nullEasing};
  }

  :host([active])::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    bottom: 0;
    right: 0;
    border-radius: inherit;
    transition-property: margin, opacity;
    transition-duration: ${Rr}, ${Zs};
    transition-delay: ${Io.fastEase}, ${Io.nullEasing};
  }
  :host([active])::before {
    box-shadow: ${Md};
    border-style: solid;
    border-color: ${Us};
  }

  :host([active][appearance='shadow'])::before {
    border-style: none;
    border-color: none;
  }

  :host([active]:not([appearance='shadow']))::before {
    margin: calc(-2 * ${oe});
    border-width: ${oe};
  }

  :host([size='56'][active]:not([appearance='shadow']))::before,
  :host([size='64'][active]:not([appearance='shadow']))::before {
    margin: calc(-2 * ${Me});
    border-width: ${Me};
  }

  :host([size='72'][active]:not([appearance='shadow']))::before,
  :host([size='96'][active]:not([appearance='shadow']))::before,
  :host([size='120'][active]:not([appearance='shadow']))::before,
  :host([size='128'][active]:not([appearance='shadow']))::before {
    margin: calc(-2 * ${Lr});
    border-width: ${Lr};
  }

  :host([size='20'][active][appearance])::before,
  :host([size='24'][active][appearance])::before,
  :host([size='28'][active][appearance])::before {
    box-shadow: ${to};
  }

  :host([size='56'][active][appearance])::before,
  :host([size='64'][active][appearance])::before {
    box-shadow: ${er};
  }

  :host([size='72'][active][appearance])::before,
  :host([size='96'][active][appearance])::before,
  :host([size='120'][active][appearance])::before,
  :host([size='128'][active][appearance])::before {
    box-shadow: ${Ld};
  }

  :host([active][appearance='ring'])::before {
    box-shadow: none;
  }

  :host([active='inactive']) {
    opacity: 0.8;
    transform: scale(0.875);
    transition-property: transform, opacity;
    transition-duration: ${Rr}, ${Po};
    transition-delay: ${Io.fastOutSlowInMin}, ${Io.nullEasing};
  }

  :host([active='inactive'])::before {
    margin: 0;
    opacity: 0;
    transition-property: margin, opacity;
    transition-duration: ${Rr}, ${Zs};
    transition-delay: ${Io.fastOutSlowInMin}, ${Io.nullEasing};
  }

  @media screen and (prefers-reduced-motion: reduce) {
    :host([active]) {
      transition-duration: 0.01ms;
    }

    :host([active])::before {
      transition-duration: 0.01ms;
      transition-delay: 0.01ms;
    }
  }
`;var Py=m`<svg
  width="1em"
  height="1em"
  viewBox="0 0 20 20"
  class="default-icon"
  fill="currentcolor"
  aria-hidden="true"
>
  <path
    d="M10 2a4 4 0 100 8 4 4 0 000-8zM7 6a3 3 0 116 0 3 3 0 01-6 0zm-2 5a2 2 0 00-2 2c0 1.7.83 2.97 2.13 3.8A9.14 9.14 0 0010 18c1.85 0 3.58-.39 4.87-1.2A4.35 4.35 0 0017 13a2 2 0 00-2-2H5zm-1 2a1 1 0 011-1h10a1 1 0 011 1c0 1.3-.62 2.28-1.67 2.95A8.16 8.16 0 0110 17a8.16 8.16 0 01-4.33-1.05A3.36 3.36 0 014 13z"
  ></path>
</svg>`;function Cy(){return m`
    <slot class="default-slot" ${R("slottedDefaults")} ${F("defaultSlot")}></slot>
    <span class="monogram" ${F("monogram")}>${o=>o.initials}</span>
    ${Py}
    <slot name="badge"></slot>
  `}var cn=Cy();var dn={name:Ph,registry:c.registry,styles:ln,template:cn};var Fy=/[\(\[\{][^\)\]\}]*[\)\]\}]/g,Ay=/[\0-\u001F\!-/:-@\[-`\{-\u00BF\u0250-\u036F\uD800-\uFFFF]/g,Iy=/^(?:\d[\d\s]*\d|\d[\d\s]*(?:ext|x)\s*\d+)$/i,zy=/\s+/g,Dy=/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\u1100-\u11FF\u3130-\u318F\uA960-\uA97F\uAC00-\uD7AF\uD7B0-\uD7FF\u3040-\u309F\u30A0-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]|[\uD840-\uD869][\uDC00-\uDED6]/;function Ey(o,e,t){let r="",i=o.split(" ");return i.length!==0&&(r+=i[0].charAt(0).toUpperCase()),t||(i.length===2?r+=i[1].charAt(0).toUpperCase():i.length===3&&(r+=i[2].charAt(0).toUpperCase())),e&&r.length>1?r.charAt(1)+r.charAt(0):r}function Hy(o){return o=o.replace(Fy,""),o=o.replace(Ay,""),o=o.replace(zy," "),o=o.trim(),o}function Js(o,e,t){return!o||(o=Hy(o),Dy.test(o)||!t?.allowPhoneInitials&&Iy.test(o))?"":Ey(o,e,t?.firstInitialOnly)}var ut=class extends v{defaultSlotChanged(){if(!CSS.supports("selector(:has-slotted)")){let e=this.defaultSlot.assignedElements();this.defaultSlot.classList.toggle("has-slotted",e.length>0)}P.enqueue(()=>{this.cleanupSlottedContent()})}monogramChanged(){this.updateMonogram()}slottedDefaultsChanged(){this.defaultSlot&&this.cleanupSlottedContent()}nameChanged(){this.updateMonogram()}initialsChanged(){this.updateMonogram()}constructor(){super(),this.slottedDefaults=[],this.elementInternals=this.attachInternals(),this.elementInternals.role="img"}generateInitials(){return this.initials||Js(this.name,window.getComputedStyle(this).direction==="rtl")}updateMonogram(){this.monogram&&(this.monogram.textContent=this.generateInitials()??"")}cleanupSlottedContent(){this.normalize(),CSS.supports("selector(:has-slotted)")||this.defaultSlot.classList.toggle("has-slotted",!!this.slottedDefaults.length),this.innerText.trim()||this.slottedDefaults.forEach(e=>{e.nodeType===Node.TEXT_NODE&&e.remove()})}};a([f],ut.prototype,"defaultSlot",void 0);a([f],ut.prototype,"monogram",void 0);a([f],ut.prototype,"slottedDefaults",void 0);a([l],ut.prototype,"name",void 0);a([l],ut.prototype,"initials",void 0);var Rt=class o extends ut{handleChange(e,t){switch(t){case"color":case"colorId":this.generateColor();break;default:break}}generateInitials(){if(!this.name&&!this.initials)return;let e=this.size??32;return this.initials||Js(this.name,window.getComputedStyle(this).direction==="rtl",{firstInitialOnly:e<=16})}generateColor(){let e=this.color===Vr.colorful,t=this.currentColor;this.currentColor=e&&this.colorId?this.colorId:e?o.colors[My(this.name??"")%o.colors.length]:this.color??Vr.neutral,this.setAttribute("data-color",this.currentColor)}static{this.colors=Object.values(_r)}connectedCallback(){super.connectedCallback(),y.getNotifier(this).subscribe(this),this.generateColor()}disconnectedCallback(){super.disconnectedCallback(),y.getNotifier(this).unsubscribe(this)}};a([l({converter:Q})],Rt.prototype,"size",void 0);a([l],Rt.prototype,"color",void 0);a([l({attribute:"color-id"})],Rt.prototype,"colorId",void 0);var My=o=>{let e=0;for(let t=o.length-1;t>=0;t--){let r=o.charCodeAt(t),i=t%8;e^=(r<<i)+(r>>8-i)}return e};Rt.define(dn);var ru={filled:"filled",ghost:"ghost",outline:"outline",tint:"tint"},iu={brand:"brand",danger:"danger",important:"important",informative:"informative",severe:"severe",subtle:"subtle",success:"success",warning:"warning"},nu={circular:"circular",rounded:"rounded",square:"square"},au={tiny:"tiny",extraSmall:"extra-small",small:"small",medium:"medium",large:"large",extraLarge:"extra-large"},su=`${c.prefix}-badge`;var Qs=p.partial`
  ${x("inline-flex")} :host {
    position: relative;
    box-sizing: border-box;
    align-items: center;
    justify-content: center;
    font-family: ${k};
    font-weight: ${V};
    font-size: ${H};
    line-height: ${L};
    min-width: 20px;
    height: 20px;
    padding-inline: calc(${X} + ${W});
    border-radius: ${ee};
    border-color: ${_};
    background-color: ${yi};
    color: ${Ke};
    contain: content;
  }

  ::slotted(svg) {
    font-size: 12px;
  }

  :host(:not([appearance='ghost']))::after {
    position: absolute;
    content: '';
    top: 0;
    left: 0;
    bottom: 0;
    right: 0;
    border-style: solid;
    border-width: ${N};
    border-color: inherit;
    border-radius: inherit;
  }
`,el=p.partial`
  :host([size='tiny']) {
    width: 6px;
    height: 6px;
    font-size: 4px;
    line-height: 4px;
    padding-inline: 0;
    min-width: unset;
  }
  :host([size='tiny']) ::slotted(svg) {
    font-size: 6px;
  }
  :host([size='extra-small']) {
    width: 10px;
    height: 10px;
    font-size: 6px;
    line-height: 6px;
    padding-inline: 0;
    min-width: unset;
  }
  :host([size='extra-small']) ::slotted(svg) {
    font-size: 10px;
  }
  :host([size='small']) {
    min-width: 16px;
    height: 16px;
    font-size: ${Lt};
    line-height: ${wo};
    padding-inline: calc(${W} + ${W});
  }
  :host([size='small']) ::slotted(svg) {
    font-size: 12px;
  }
  :host([size='large']) {
    min-width: 24px;
    height: 24px;
    font-size: ${H};
    line-height: ${L};
    padding-inline: calc(${X} + ${W});
  }
  :host([size='large']) ::slotted(svg) {
    font-size: 16px;
  }
  :host([size='extra-large']) {
    min-width: 32px;
    height: 32px;
    font-size: ${H};
    line-height: ${L};
    padding-inline: calc(${ae} + ${W});
  }
  :host([size='extra-large']) ::slotted(svg) {
    font-size: 20px;
  }
`,tl=p.partial`
  :host([color='danger']) {
    background-color: ${Pi};
    color: ${Ke};
  }

  :host([color='important']) {
    background-color: ${C};
    color: ${w};
  }

  :host([color='informative']) {
    background-color: ${cc};
    color: ${j};
  }

  :host([color='severe']) {
    background-color: ${zi};
    color: ${Ke};
  }

  :host([color='subtle']) {
    background-color: ${w};
    color: ${C};
  }

  :host([color='success']) {
    background-color: ${Ai};
    color: ${Ke};
  }

  :host([color='warning']) {
    background-color: ${Pc};
    color: ${sc};
  }
`,ol=p.partial`
  :host([appearance='ghost']) {
    color: ${So};
    background-color: initial;
  }

  :host([appearance='ghost'][color='danger']) {
    color: ${Ks};
  }

  :host([appearance='ghost'][color='important']) {
    color: ${C};
  }

  :host([appearance='ghost'][color='informative']) {
    color: ${j};
  }

  :host([appearance='ghost'][color='severe']) {
    color: ${Ys};
  }

  :host([appearance='ghost'][color='subtle']) {
    color: ${We};
  }

  :host([appearance='ghost'][color='success']) {
    color: ${wc};
  }

  :host([appearance='ghost'][color='warning']) {
    color: ${Ei};
  }
`,Ch=p.partial`
  :host([appearance='outline']) {
    border-color: currentColor;
    color: ${So};
    background-color: initial;
  }

  :host([appearance='outline'][color='danger']) {
    color: ${Ks};
  }

  :host([appearance='outline'][color='important']) {
    color: ${j};
    border-color: ${be};
  }

  :host([appearance='outline'][color='informative']) {
    color: ${j};
    border-color: ${Yt};
  }

  :host([appearance='outline'][color='severe']) {
    color: ${Ys};
  }

  :host([appearance='outline'][color='subtle']) {
    color: ${mi};
  }

  :host([appearance='outline'][color='success']) {
    color: ${Bc};
  }

  :host([appearance='outline'][color='warning']) {
    color: ${Ei};
  }
`,Fh=p.partial`
  :host([appearance='tint']) {
    background-color: ${$i};
    color: ${ac};
    border-color: ${wi};
  }

  :host([appearance='tint'][color='danger']) {
    background-color: ${Ti};
    color: ${Zo};
    border-color: ${Ci};
  }

  :host([appearance='tint'][color='important']) {
    background-color: ${j};
    color: ${w};
    border-color: ${_};
  }

  :host([appearance='tint'][color='informative']) {
    background-color: ${lc};
    color: ${j};
    border-color: ${Yt};
  }

  :host([appearance='tint'][color='severe']) {
    background-color: ${Ii};
    color: ${Nc};
    border-color: ${Di};
  }

  :host([appearance='tint'][color='subtle']) {
    background-color: ${w};
    color: ${j};
    border-color: ${Yt};
  }

  :host([appearance='tint'][color='success']) {
    background-color: ${Fi};
    color: ${$c};
    border-color: ${Sc};
  }

  :host([appearance='tint'][color='warning']) {
    background-color: ${Tc};
    color: ${Ei};
    border-color: ${Cc};
  }
`;var un=p`
  :host([shape='square']) {
    border-radius: ${Jt};
  }

  :host([shape='rounded']) {
    border-radius: ${S};
  }

  :host([shape='rounded']:is([size='tiny'], [size='extra-small'], [size='small'])) {
    border-radius: ${fe};
  }

  ${Fh}
  ${Ch}
  ${ol}
  ${tl}
  ${el}
  ${Qs}

  @media (forced-colors: active) {
    :host,
    :host([appearance='outline']),
    :host([appearance='tint']) {
      border-color: CanvasText;
    }
  }
`;function Ly(o={}){return m`
    ${ue(o)}
    <slot>${re(o.defaultContent)}</slot>
    ${Pe(o)}
  `}var pn=Ly();var hn={name:su,registry:c.registry,styles:un,template:pn};var zo=class extends v{};Le(zo,xe);zo.define(hn);function mn(o={}){return m`
    <template
      @click="${(e,t)=>e.clickHandler(t.event)}"
      @keypress="${(e,t)=>e.keypressHandler(t.event)}"
    >
      ${ue(o)}
      <span class="content" part="content">
        <slot ${R("defaultSlottedContent")}></slot>
      </span>
      ${Pe(o)}
    </template>
  `}var gn=mn();var fn={name:wh,registry:c.registry,styles:lt,template:gn};function Ce(o){let e=o.ownerDocument;o?.isConnected&&o?.hasAttribute("autofocus")&&o?.checkVisibility?.({contentVisibilityAuto:!0,visibilityProperty:!0})&&[null,o,e.body,e.documentElement].includes(e.activeElement)&&P.enqueue(()=>{o.focus()})}var Ne=class extends v{disabledChanged(){this.setTabIndex()}disabledFocusableChanged(e,t){this.elementInternals&&(this.elementInternals.ariaDisabled=`${!!t}`)}get form(){return this.elementInternals.form}static{this.formAssociated=!0}get labels(){return Object.freeze(Array.from(this.elementInternals.labels))}typeChanged(e,t){t!==Fo.submit&&(this.formSubmissionFallbackControl?.remove(),this.shadowRoot?.querySelector('slot[name="internal"]')?.remove())}clickHandler(e){if(e&&this.disabledFocusable){e.stopImmediatePropagation();return}return this.press(),!0}connectedCallback(){super.connectedCallback(),this.elementInternals.ariaDisabled=`${!!this.disabledFocusable}`,this.setTabIndex(),Ce(this)}constructor(){super(),this.disabledFocusable=!1,this.elementInternals=this.attachInternals(),this.elementInternals.role="button"}createAndInsertFormSubmissionFallbackControl(){let e=this.formSubmissionFallbackControlSlot??document.createElement("slot");e.setAttribute("name","internal"),this.shadowRoot?.appendChild(e),this.formSubmissionFallbackControlSlot=e;let t=this.formSubmissionFallbackControl??document.createElement("button");t.style.display="none",t.setAttribute("type","submit"),t.setAttribute("slot","internal"),this.formNoValidate&&t.toggleAttribute("formnovalidate",!0),this.elementInternals.form?.id&&t.setAttribute("form",this.elementInternals.form.id),this.name&&t.setAttribute("name",this.name),this.value&&t.setAttribute("value",this.value),this.formAction&&t.setAttribute("formaction",this.formAction??""),this.formEnctype&&t.setAttribute("formenctype",this.formEnctype??""),this.formMethod&&t.setAttribute("formmethod",this.formMethod??""),this.formTarget&&t.setAttribute("formtarget",this.formTarget??""),this.append(t),this.formSubmissionFallbackControl=t}formDisabledCallback(e){this.disabled=e}keypressHandler(e){if(e&&this.disabledFocusable){e.stopImmediatePropagation();return}if(e.key==="Enter"||e.key===" "){this.click();return}return!0}press(){switch(this.type){case Fo.reset:{this.resetForm();break}case Fo.submit:{this.submitForm();break}}}resetForm(){this.elementInternals.form?.reset()}setTabIndex(){if(this.disabled){this.removeAttribute("tabindex");return}this.tabIndex=Number(this.getAttribute("tabindex")??0)<0?-1:0}submitForm(){if(!(!this.elementInternals.form||this.disabled||this.type!==Fo.submit)){if(!this.name&&!this.formAction&&!this.formEnctype&&!this.formAttribute&&!this.formMethod&&!this.formNoValidate&&!this.formTarget){this.elementInternals.form.requestSubmit();return}try{this.elementInternals.setFormValue(this.value??""),this.elementInternals.form.requestSubmit(this)}catch{this.createAndInsertFormSubmissionFallbackControl(),this.elementInternals.setFormValue(null),this.elementInternals.form.requestSubmit(this.formSubmissionFallbackControl)}}}};a([f],Ne.prototype,"defaultSlottedContent",void 0);a([l({mode:"boolean"})],Ne.prototype,"disabled",void 0);a([l({attribute:"disabled-focusable",mode:"boolean"})],Ne.prototype,"disabledFocusable",void 0);a([l({attribute:"formaction"})],Ne.prototype,"formAction",void 0);a([l({attribute:"form"})],Ne.prototype,"formAttribute",void 0);a([l({attribute:"formenctype"})],Ne.prototype,"formEnctype",void 0);a([l({attribute:"formmethod"})],Ne.prototype,"formMethod",void 0);a([l({attribute:"formnovalidate",mode:"boolean"})],Ne.prototype,"formNoValidate",void 0);a([l({attribute:"formtarget"})],Ne.prototype,"formTarget",void 0);a([l],Ne.prototype,"name",void 0);a([l],Ne.prototype,"type",void 0);a([l],Ne.prototype,"value",void 0);var ot=class extends Ne{};Le(ot,xe);ot.define(fn);var lu={circular:"circular",square:"square"},cu={medium:"medium",large:"large"},Ah=`${c.prefix}-checkbox`;var Wr=CSS.supports("anchor-name: --a"),Ih="anchor"in HTMLElement.prototype,du=CSS.supports("selector(:state(g))");var zh=new Map;function U(o){return zh.get(o)??zh.set(o,du?`:state(${o})`:`[state--${o}]`).get(o)}function T(o,e,t){if(!(!e||!o)){if(!du){o.shadowRoot.host.toggleAttribute(`state--${e}`,t);return}if(t??!o.states.has(e)){o.states.add(e);return}o.states.delete(e)}}var uu=new WeakMap;function Oy(o,e){if(!o||!e)return!1;if(uu.has(o))return uu.get(o).has(e);let t=new Set(Object.values(o));return uu.set(o,t),t.has(e)}function rl(o,e="",t="",r,i=""){T(o,`${i}${e}`,!1),(!r||Oy(r,t))&&T(o,`${i}${t}`,!0)}var zN=U("active"),Dh=U("bad-input"),I=U("checked"),Eh=U("custom-error"),Hh=U("description"),Fe=U("disabled"),$=":is([disabled], :disabled)",DN=U("error"),Mh=U("flip-block"),Lh=U("focus-visible"),EN=U("has-message"),Do=U("indeterminate"),ar=U("multiple"),Oh=U("open"),Rh=U("pattern-mismatch"),_h=U("placeholder-shown"),le=U("pressed"),Vh=U("range-overflow"),Wh=U("range-underflow"),jh=U("required"),il=U("selected"),Gh=U("step-mismatch"),pu=U("submenu"),Xh=U("too-long"),qh=U("too-short"),Uh=U("type-mismatch"),Kh=U("user-invalid"),Yh=U("valid"),Zh=U("value-missing");var bn=p`
  ${x("inline-flex")}

  :host {
    --size: 16px;
    background-color: ${w};
    border-radius: ${fe};
    border: ${N} solid ${be};
    box-sizing: border-box;
    cursor: pointer;
    position: relative;
    width: var(--size);
  }

  :host,
  .indeterminate-indicator,
  .checked-indicator {
    aspect-ratio: 1;
  }

  :host(:hover) {
    border-color: ${Ze};
  }

  :host(:active) {
    border-color: ${Je};
  }

  :host(${I}:hover) {
    background-color: ${ct};
    border-color: ${fc};
  }

  :host(${I}:active) {
    background-color: ${dt};
    border-color: ${Ni};
  }

  :host(:focus-visible) {
    outline: none;
  }

  :host(:not([slot='input']))::after {
    content: '';
    position: absolute;
    inset: -8px;
    box-sizing: border-box;
    outline: none;
    border: ${oe} solid ${_};
    border-radius: ${S};
  }

  :host(:not([slot='input']):focus-visible)::after {
    border-color: ${G};
  }

  .indeterminate-indicator,
  .checked-indicator {
    color: ${We};
    inset: 0;
    margin: auto;
    position: absolute;
  }

  ::slotted([slot='checked-indicator']),
  .checked-indicator {
    fill: currentColor;
    display: inline-flex;
    flex: 1 0 auto;
    width: 12px;
  }

  :host(:not(${I})) *:is(::slotted([slot='checked-indicator']), .checked-indicator) {
    display: none;
  }

  :host(${I}),
  :host(${Do}) {
    border-color: ${$e};
  }

  :host(${I}),
  :host(${Do}) .indeterminate-indicator {
    background-color: ${Ye};
  }

  :host(${Do}) .indeterminate-indicator {
    border-radius: ${fe};
    position: absolute;
    width: calc(var(--size) / 2);
    inset: 0;
  }

  :host([size='large']) {
    --size: 20px;
  }

  :host([size='large']) ::slotted([slot='checked-indicator']),
  :host([size='large']) .checked-indicator {
    width: 16px;
  }

  :host([shape='circular']),
  :host([shape='circular']) .indeterminate-indicator {
    border-radius: ${ee};
  }

  :host(${$}),
  :host(${$}${I}) {
    background-color: ${Ie};
    border-color: ${de};
  }

  :host(${$}) {
    cursor: unset;
  }

  :host(${$}${Do}) .indeterminate-indicator {
    background-color: ${de};
  }

  :host(${$}${I}) .checked-indicator {
    color: ${de};
  }

  @media (forced-colors: active) {
    :host {
      border-color: FieldText;
    }

    :host(:not([slot='input']:focus-visible))::after {
      border-color: Canvas;
    }

    :host(:not(${$}):hover),
    :host(${I}:not(${$}):hover),
    :host(:not([slot='input']):focus-visible)::after {
      border-color: Highlight;
    }

    .indeterminate-indicator,
    .checked-indicator {
      color: HighlightText;
    }

    :host(${I}),
    :host(${Do}) .indeterminate-indicator {
      background-color: FieldText;
    }

    :host(${I}:not(${$}):hover),
    :host(${Do}:not(${$}):hover) .indeterminate-indicator {
      background-color: Highlight;
    }

    :host(${$}) {
      border-color: GrayText;
    }

    :host(${$}${Do}) .indeterminate-indicator {
      background-color: GrayText;
    }

    :host(${$}),
    :host(${$}${I}) .checked-indicator {
      color: GrayText;
    }
  }
`;var Ry=m.partial(`
    <svg
        fill="currentColor"
        aria-hidden="true"
        class="checked-indicator"
        width="1em"
        height="1em"
        viewBox="0 0 12 12"
        xmlns="http://www.w3.org/2000/svg">
            <path d="M9.76 3.2c.3.29.32.76.04 1.06l-4.25 4.5a.75.75 0 0 1-1.08.02L2.22 6.53a.75.75 0 0 1 1.06-1.06l1.7 1.7L8.7 3.24a.75.75 0 0 1 1.06-.04Z" fill="currentColor"></path>
    </svg>
`),_y=m.partial(`
    <span class="indeterminate-indicator"></span>
`);function Vy(o={}){return m`
    <template
      @click="${(e,t)=>e.clickHandler(t.event)}"
      @input="${(e,t)=>e.inputHandler(t.event)}"
      @keydown="${(e,t)=>e.keydownHandler(t.event)}"
      @keyup="${(e,t)=>e.keyupHandler(t.event)}"
    >
      <slot name="checked-indicator">${re(o.checkedIndicator)}</slot>
      <slot name="indeterminate-indicator">${re(o.indeterminateIndicator)}</slot>
    </template>
  `}var vn=Vy({checkedIndicator:Ry,indeterminateIndicator:_y});var xn={name:Ah,registry:c.registry,styles:bn,template:vn};var Ae=class extends v{constructor(){super(...arguments),this.initialValue="on",this._keydownPressed=!1,this.dirtyChecked=!1,this.elementInternals=this.attachInternals(),this._validationFallbackMessage="",this._value=this.initialValue}get checked(){return y.track(this,"checked"),!!this._checked}set checked(e){this._checked=e,this.setFormValue(e?this.value:null),this.setValidity(),this.setAriaChecked(),T(this.elementInternals,"checked",e),y.notify(this,"checked")}disabledChanged(e,t){this.disabled?this.removeAttribute("tabindex"):this.tabIndex=Number(this.getAttribute("tabindex")??0)<0?-1:0,this.elementInternals.ariaDisabled=this.disabled?"true":"false",T(this.elementInternals,"disabled",this.disabled)}disabledAttributeChanged(e,t){this.disabled=!!t}initialCheckedChanged(e,t){this.dirtyChecked||(this.checked=!!t)}initialValueChanged(e,t){this._value=t}requiredChanged(e,t){this.elementInternals&&(this.setValidity(),this.elementInternals.ariaRequired=this.required?"true":"false")}get form(){return this.elementInternals.form}static{this.formAssociated=!0}get labels(){return Object.freeze(Array.from(this.elementInternals.labels))}get validationMessage(){if(this.elementInternals?.validationMessage)return this.elementInternals.validationMessage;if(!this._validationFallbackMessage){let e=document.createElement("input");e.type="checkbox",e.required=!0,e.checked=!1,this._validationFallbackMessage=e.validationMessage}return this._validationFallbackMessage}get validity(){return this.elementInternals.validity}get value(){return y.track(this,"value"),this._value}set value(e){this._value=e,this.elementInternals&&(this.setFormValue(e),this.setValidity()),y.notify(this,"value")}get willValidate(){return this.elementInternals.willValidate}checkValidity(){return this.elementInternals.checkValidity()}clickHandler(e){if(this.disabled)return;this.dirtyChecked=!0;let t=this.checked;return this.toggleChecked(),t!==this.checked&&(this.$emit("change"),this.$emit("input")),!0}connectedCallback(){super.connectedCallback(),this.disabled=!!this.disabledAttribute,this.setAriaChecked(),this.setValidity(),Ce(this)}inputHandler(e){return this.setFormValue(this.value),this.setValidity(),!0}keydownHandler(e){if(e.key!==" ")return!0;this._keydownPressed=!0}keyupHandler(e){if(!this._keydownPressed||e.key!==" ")return!0;this._keydownPressed=!1,this.click()}formResetCallback(){this.checked=this.initialChecked??!1,this.dirtyChecked=!1,this.setValidity()}reportValidity(){return this.elementInternals.reportValidity()}setAriaChecked(e=this.checked){this.elementInternals&&(this.elementInternals.ariaChecked=e?"true":"false")}setFormValue(e,t){this.elementInternals?.setFormValue(e,e??t)}setCustomValidity(e){this.elementInternals.setValidity({customError:!0},e),this.setValidity()}setValidity(e,t,r){if(this.elementInternals){if(this.disabled||!this.required){this.elementInternals.setValidity({});return}this.elementInternals.setValidity({valueMissing:!!this.required&&!this.checked,...e},t??this.validationMessage,r)}}toggleChecked(e=!this.checked){this.checked=e}};a([f],Ae.prototype,"disabled",void 0);a([l({attribute:"disabled",mode:"boolean"})],Ae.prototype,"disabledAttribute",void 0);a([l({attribute:"form"})],Ae.prototype,"formAttribute",void 0);a([l({attribute:"checked",mode:"boolean"})],Ae.prototype,"initialChecked",void 0);a([l({attribute:"value",mode:"fromView"})],Ae.prototype,"initialValue",void 0);a([l],Ae.prototype,"name",void 0);a([l({mode:"boolean"})],Ae.prototype,"required",void 0);var Eo=class extends Ae{indeterminateChanged(e,t){this.setAriaChecked(),T(this.elementInternals,"indeterminate",t)}constructor(){super(),this.elementInternals.role="checkbox"}setAriaChecked(e=this.checked){if(this.indeterminate){this.elementInternals.ariaChecked="mixed";return}super.setAriaChecked(e)}toggleChecked(e=!this.checked){this.indeterminate=!1,super.toggleChecked(e)}};a([f],Eo.prototype,"indeterminate",void 0);Eo.define(xn);var hu=wt,mu=Nt,gu=Tt,Jh=`${c.prefix}-compound-button`;var yn=p`
  ${lt}

  :host,
  :host(:is([size])) {
    gap: 12px;
    height: auto;
    padding-top: 14px;
    padding-inline: 12px;
    padding-bottom: 16px;
    font-size: ${A};
    line-height: ${E};
  }

  .content {
    display: flex;
    flex-direction: column;
    text-align: start;
  }

  ::slotted([slot='description']) {
    color: ${ge};
    line-height: 100%;
    font-size: ${H};
    font-weight: ${D};
  }

  ::slotted(svg),
  :host([size='large']) ::slotted(svg) {
    font-size: 40px;
    height: 40px;
    width: 40px;
  }

  :host(:hover) ::slotted([slot='description']) {
    color: ${nt};
  }

  :host(:active) ::slotted([slot='description']) {
    color: ${at};
  }

  :host(:is([appearance='primary'], [appearance='primary']:is(:hover, :active))) ::slotted([slot='description']) {
    color: ${Ke};
  }

  :host(:is([appearance='transparent'], [appearance='subtle'], [appearance='subtle']:is(:hover, :active)))
    ::slotted([slot='description']) {
    color: ${ge};
  }

  :host([appearance='transparent']:hover) ::slotted([slot='description']) {
    color: ${yo};
  }

  :host([appearance='transparent']:active) ::slotted([slot='description']) {
    color: ${ko};
  }

  :host(
      :is(
          :disabled,
          :disabled[appearance],
          [disabled],
          [disabled][appearance],
          [disabled-focusable],
          [disabled-focusable][appearance]
        )
    )
    ::slotted([slot='description']) {
    color: ${z};
  }

  :host([size='small']) {
    padding: 8px;
    padding-bottom: 10px;
  }

  :host([icon-only]) {
    min-width: 52px;
    max-width: 52px;
    padding: ${ae};
  }

  :host([icon-only][size='small']) {
    min-width: 48px;
    max-width: 48px;
    padding: ${X};
  }

  :host([icon-only][size='large']) {
    min-width: 56px;
    max-width: 56px;
    padding: ${Be};
  }

  :host([size='large']) {
    padding-top: 18px;
    padding-inline: 16px;
    padding-bottom: 20px;
    font-size: ${J};
    line-height: ${te};
  }
  :host([size='large']) ::slotted([slot='description']) {
    font-size: ${A};
  }

  @media (forced-colors: active) {
    :host([appearance='primary']:not(:hover, :focus-visible, :disabled, [disabled], [disabled-focusable]))
      ::slotted([slot='description']) {
      color: HighlightText;
    }
  }
`;function Wy(o={}){return m`
    <template
      @click="${(e,t)=>e.clickHandler(t.event)}"
      @keypress="${(e,t)=>e.keypressHandler(t.event)}"
    >
      ${ue(o)}
      <span class="content" part="content">
        <slot ${R("defaultSlottedContent")}></slot>
        <slot name="description"></slot>
      </span>
      ${Pe(o)}
    </template>
  `}var kn=Wy();var Sn={name:Jh,registry:c.registry,styles:yn,template:kn};var sr=class extends ot{};sr.define(Sn);var fu={filled:"filled",ghost:"ghost"},bu={brand:"brand",danger:"danger",important:"important",informative:"informative",severe:"severe",subtle:"subtle",success:"success",warning:"warning"},vu={circular:"circular",rounded:"rounded"},xu={tiny:"tiny",extraSmall:"extra-small",small:"small",medium:"medium",large:"large",extraLarge:"extra-large"},$n=`${c.prefix}-counter-badge`;var Bn=p`
  :host([shape='rounded']) {
    border-radius: ${S};
  }

  :host([shape='rounded']:is([size='tiny'], [size='extra-small'], [size='small'])) {
    border-radius: ${fe};
  }

  ${el}
  ${tl}
  ${ol}
  ${Qs}

  :host(:is([dot], [dot][appearance][size])) {
    min-width: auto;
    width: 6px;
    height: 6px;
    padding: 0;
  }
`;function jy(o={}){return m`
    ${ue(o)}
    <span>${e=>e.displayValue}</span>
    ${Pe(o)}
  `}var wn=jy();var Nn={name:$n,registry:c.registry,styles:Bn,template:wn};var pt=class extends v{constructor(){super(...arguments),this.elementInternals=this.attachInternals(),this.count=0,this.overflowCount=99,this.showZero=!1,this.dot=!1}get displayValue(){let e=this.count??0;return!this.showZero&&e===0||this.dot?"":this.overflowCount>0&&e>this.overflowCount?`${this.overflowCount}+`:`${e}`}};a([l({converter:Q})],pt.prototype,"count",void 0);a([l({attribute:"overflow-count",converter:Q})],pt.prototype,"overflowCount",void 0);a([l({attribute:"show-zero",mode:"boolean"})],pt.prototype,"showZero",void 0);a([l({mode:"boolean"})],pt.prototype,"dot",void 0);a([Te],pt.prototype,"displayValue",null);var ht=class extends pt{};a([l],ht.prototype,"appearance",void 0);a([l],ht.prototype,"color",void 0);a([l],ht.prototype,"shape",void 0);a([l],ht.prototype,"size",void 0);Le(ht,xe);ht.define(Nn);var Pt={modal:"modal",nonModal:"non-modal",alert:"alert"};function lr(o,e="-dialog"){return o?.nodeType!==Node.ELEMENT_NODE?!1:o.tagName.toLowerCase().endsWith(e)}var Qh=`${c.prefix}-dialog`;var Tn=p`
  @layer base {
    :host {
      --dialog-backdrop: ${Hr};
      --dialog-starting-scale: 0.85;
    }

    ::backdrop {
      background: var(--dialog-backdrop, rgba(0, 0, 0, 0.4));
    }

    dialog {
      background: ${w};
      border-radius: ${Li};
      border: none;
      box-shadow: ${Ui};
      color: ${C};
      max-height: 100vh;
      padding: 0;
      width: 100%;
      max-width: 600px;
    }

    :host([type='non-modal']) dialog {
      inset: 0;
      z-index: 2;
      overflow: auto;
    }

    @supports (max-height: 1dvh) {
      dialog {
        max-height: 100dvh;
      }
    }
  }

  @layer animations {
    /* Disable animations for reduced motion */
    @media (prefers-reduced-motion: no-preference) {
      dialog,
      ::backdrop {
        transition: display allow-discrete, opacity, overlay allow-discrete, scale;
        transition-duration: ${Or};
        transition-timing-function: ${tt};
        /* Set opacity to 0 when closed */
        opacity: 0;
      }
      ::backdrop {
        transition-timing-function: ${ir};
      }

      /* Set opacity to 1 when open */
      [open],
      [open]::backdrop {
        opacity: 1;
      }

      /* Exit styles for dialog */
      dialog:not([open]) {
        /* Make small when leaving */
        scale: var(--dialog-starting-scale);
        /* Faster leaving the stage then entering */
        transition-timing-function: ${et};
      }
    }

    @starting-style {
      [open],
      [open]::backdrop {
        opacity: 0;
      }

      dialog {
        scale: var(--dialog-starting-scale);
      }
    }
  }

  @media (forced-colors: active) {
    @layer base {
      dialog {
        border: ${N} solid ${_};
      }
    }
  }
`;var Pn=m`
  <dialog
    class="dialog"
    part="dialog"
    aria-modal="${o=>o.dialogModal}"
    aria-describedby="${o=>o.dialogDescribedby}"
    aria-labelledby="${o=>o.dialogLabelledby}"
    aria-label="${o=>o.dialogLabel}"
    role="${o=>o.dialogRole}"
    @click="${(o,e)=>o.clickHandler(e.event)}"
    @cancel="${o=>o.hide()}"
    ${F("dialog")}
  >
    <div tabindex="-1"></div>
    <slot></slot>
  </dialog>
`;var Cn={name:Qh,registry:c.registry,styles:Tn,template:Pn};var De=class extends v{constructor(){super(...arguments),this.emitToggle=()=>{this.$emit("toggle",{oldState:this.dialog.open?"closed":"open",newState:this.dialog.open?"open":"closed"})}}get dialogDescribedby(){if(this.dialog)return this.ariaDescribedby}get dialogLabel(){if(this.dialog)return this.ariaLabel}get dialogLabelledby(){if(this.dialog)return this.ariaLabelledby}get dialogModal(){if(this.dialog&&this.type!==Pt.nonModal)return!0}get dialogRole(){if(this.dialog&&this.type===Pt.alert)return"alertdialog"}connectedCallback(){super.connectedCallback(),P.enqueue(()=>{this.type=this.type??Pt.modal})}emitBeforeToggle(){this.$emit("beforetoggle",{oldState:this.dialog.open?"open":"closed",newState:this.dialog.open?"closed":"open"})}show(){P.enqueue(()=>{this.emitBeforeToggle(),this.type===Pt.alert||this.type===Pt.modal?this.dialog.showModal():this.type===Pt.nonModal&&this.dialog.show(),this.querySelector("[autofocus]")?.focus?.(),this.emitToggle()})}hide(){this.emitBeforeToggle(),this.dialog.close(),this.emitToggle()}clickHandler(e){return this.dialog.open&&this.type!==Pt.alert&&e.target===this.dialog&&this.hide(),!0}};a([f],De.prototype,"dialog",void 0);a([l({attribute:"aria-describedby"})],De.prototype,"ariaDescribedby",void 0);a([l({attribute:"aria-labelledby"})],De.prototype,"ariaLabelledby",void 0);a([l({attribute:"aria-label"})],De.prototype,"ariaLabel",void 0);a([l],De.prototype,"type",void 0);a([Te],De.prototype,"dialogDescribedby",null);a([Te],De.prototype,"dialogLabel",null);a([Te],De.prototype,"dialogLabelledby",null);a([Te],De.prototype,"dialogModal",null);a([Te],De.prototype,"dialogRole",null);De.define(Cn);var em=`${c.prefix}-dialog-body`;var Fn=p`
  ${x("grid")}

  :host {
    background: ${w};
    box-sizing: border-box;
    gap: ${se};
    padding: ${Ot} ${No};
    container: dialog-body / inline-size;
  }

  .title {
    box-sizing: border-box;
    align-items: flex-start;
    background: ${w};
    color: ${C};
    column-gap: 8px;
    display: flex;
    font-family: ${k};
    font-size: ${st};
    font-weight: ${V};
    inset-block-start: 0;
    justify-content: space-between;
    line-height: ${eo};
    margin-block-end: calc(${se} * -1);
    margin-block-start: calc(${Ot} * -1);
    padding-block-end: ${se};
    padding-block-start: ${Ot};
  }

  .content {
    box-sizing: border-box;
    color: ${C};
    font-family: ${k};
    font-size: ${A};
    font-weight: ${D};
    line-height: ${E};
    min-height: 32px;
  }

  .actions {
    box-sizing: border-box;
    background: ${w};
    display: flex;
    flex-direction: column;
    gap: ${se};
    inset-block-end: 0;
    margin-block-end: calc(${Ot} * -1);
    padding-block-end: ${Ot};
    padding-block-start: ${or};
  }

  ::slotted([slot='title-action']) {
    margin-inline-start: auto;
  }

  ::slotted([slot='title']) {
    font: inherit;
    padding: 0;
    margin: 0;
  }

  /* align  title content to the end when there is no title*/
  :not(:has(:is([slot='title'], [slot='title-action']))) .title {
    justify-content: end;
  }

  @container (min-width: 480px) {
    .actions {
      align-items: center;
      flex-direction: row;
      justify-content: flex-end;
      margin-block-start: calc(${se} * -1);
      padding-block-start: ${se};
    }
  }

  /* For a11y, set sticky position for title and actions when the viewport is tall enough */
  @media (min-height: 480px) {
    .title {
      position: sticky;
      z-index: 1;
    }
    .actions {
      position: sticky;
      z-index: 2;
    }
  }
`;var An=m`
  <template>
    <div class="title" part="title">
      <slot name="title"></slot>
      <slot name="title-action"></slot>
      <slot name="close" @click="${(o,e)=>o.clickHandler(e.event)}"></slot>
    </div>
    <div class="content" part="content"><slot></slot></div>
    <div class="actions" part="actions"><slot name="action"></slot></div>
  </template>
`;var In={name:em,registry:c.registry,styles:Fn,template:An};var cr=class extends v{clickHandler(e){if(!e.defaultPrevented){let t=this.parentElement;lr(t)&&t.hide()}return!0}};cr.define(In);var ye={horizontal:"horizontal",vertical:"vertical"};var so={separator:"separator",presentation:"presentation"},jr=ye,yu={center:"center",start:"start",end:"end"},ku={strong:"strong",brand:"brand",subtle:"subtle"},tm=`${c.prefix}-divider`;var zn=p`
  ${x("flex")}

  :host {
    --_vertical-min-height: 10px;

    contain: content;
  }

  :host::after,
  :host::before {
    align-self: center;
    background: ${Yt};
    box-sizing: border-box;
    content: '';
    display: flex;
    flex-grow: 1;
    height: ${N};
  }

  :host([inset]) {
    padding: 0 12px;
  }

  :host ::slotted(*) {
    color: ${ge};
    font-family: ${k};
    font-size: ${H};
    font-weight: ${D};
    margin: 0;
    padding: 0 12px;
  }

  :host([align-content='start'])::before,
  :host([align-content='end'])::after {
    flex-basis: 12px;
    flex-grow: 0;
    flex-shrink: 0;
  }

  :host([orientation='vertical']) {
    align-items: center;
    flex-direction: column;
    height: 100%;
  }

  :host([orientation='vertical'][inset])::before {
    margin-top: 12px;
  }

  :host([orientation='vertical'][inset])::after {
    margin-bottom: 12px;
  }

  :host([orientation='vertical'])::before,
  :host([orientation='vertical'])::after {
    width: ${N};
    min-height: var(--_vertical-min-height);
    height: 100%;
  }

  /**
   * Use @supports to avoid the scoped styles from applying in Safari. Because
   * Safari supports @scope but ':scope:has(*)' would select a host with no
   * children.
   */
  @supports not selector(:host(:has(*))) {
    @scope {
      :scope:has(*) {
        --_vertical-min-height: 20px;
      }
    }
  }

  :host(:has(*)) {
    --_vertical-min-height: 20px;
  }

  :host([orientation='vertical']) ::slotted(*) {
    display: flex;
    flex-direction: column;
    padding: 12px 0;
    line-height: 20px;
  }

  :host([orientation='vertical'][align-content='start'])::before {
    min-height: 8px;
  }
  :host([orientation='vertical'][align-content='end'])::after {
    min-height: 8px;
  }

  :host([appearance='strong'])::before,
  :host([appearance='strong'])::after {
    background: ${ve};
  }
  :host([appearance='strong']) ::slotted(*) {
    color: ${C};
  }
  :host([appearance='brand'])::before,
  :host([appearance='brand'])::after {
    background: ${Bi};
  }
  :host([appearance='brand']) ::slotted(*) {
    color: ${So};
  }
  :host([appearance='subtle'])::before,
  :host([appearance='subtle'])::after {
    background: ${mc};
  }
  :host([appearance='subtle']) ::slotted(*) {
    color: ${j};
  }

  @media (forced-colors: active) {
    :host([appearance='strong'])::before,
    :host([appearance='strong'])::after,
    :host([appearance='brand'])::before,
    :host([appearance='brand'])::after,
    :host([appearance='subtle'])::before,
    :host([appearance='subtle'])::after,
    :host::after,
    :host::before {
      background: WindowText;
      color: WindowText;
    }
  }
`;function Gy(){return m`<slot></slot>`}var Dn=Gy();var En={name:tm,registry:c.registry,styles:zn,template:Dn};var lo=class extends v{constructor(){super(...arguments),this.elementInternals=this.attachInternals()}connectedCallback(){super.connectedCallback(),this.elementInternals.role=this.role??so.separator,this.role!==so.presentation&&(this.elementInternals.ariaOrientation=this.orientation??jr.horizontal)}roleChanged(e,t){this.$fastController.isConnected&&(this.elementInternals.role=`${t??so.separator}`),t===so.presentation&&(this.elementInternals.ariaOrientation=null)}orientationChanged(e,t){this.elementInternals.ariaOrientation=this.role!==so.presentation?t??null:null,rl(this.elementInternals,e,t,jr)}};a([l],lo.prototype,"role",void 0);a([l],lo.prototype,"orientation",void 0);var dr=class extends lo{};dr.define(En);var om={start:"start",end:"end"},rm={small:"small",medium:"medium",large:"large",full:"full"},Ho={nonModal:"non-modal",modal:"modal",inline:"inline"},im=`${c.prefix}-drawer`;var Hn=p`
  ${x("block")}

  :host {
    --dialog-backdrop: ${Hr};
  }

  :host([type='non-modal']) dialog[open]::backdrop {
    display: none;
  }

  :host([type='non-modal']) dialog {
    position: fixed;
    top: 0;
    bottom: 0;
  }

  :host([type='inline']) {
    height: 100%;
    width: fit-content;
  }

  :host([type='inline']) dialog[open] {
    box-shadow: none;
    position: relative;
  }

  :host([size='small']) dialog {
    width: 320px;
    max-width: 320px;
  }

  :host([size='large']) dialog {
    width: 940px;
    max-width: 940px;
  }

  :host([size='full']) dialog {
    width: 100%;
    max-width: 100%;
  }

  :host([position='end']) dialog {
    margin-inline-start: auto;
    margin-inline-end: 0;
  }

  dialog {
    background: ${w};
    border-radius: 0;
    border: ${N} solid ${_};
    border-inline-end-color: ${_};
    border-inline-start-color: var(--drawer-separator, ${_});
    box-shadow: ${Ui};
    box-sizing: border-box;
    color: ${C};
    font-family: ${k};
    font-size: ${A};
    font-weight: ${D};
    height: 100%;
    line-height: ${E};
    margin-inline-end: auto;
    margin-inline-start: 0;
    max-height: 100vh;
    max-width: calc(100vw - ${No});
    outline: none;
    padding: 0;
    bottom: 0;
    top: 0;
    width: var(--drawer-width, 592px);
    z-index: var(--drawer-elevation, 1000);
  }

  dialog::backdrop {
    background: var(--dialog-backdrop);
  }

  @layer animations {
    /* Disable animations for reduced motion */
    @media (prefers-reduced-motion: no-preference) {
      dialog {
        transition: display allow-discrete, opacity, overlay allow-discrete, transform;
        transition-duration: ${Or};
        transition-timing-function: ${tt};
      }

      /* Exit styles for dialog */
      :host dialog:not([open]) {
        transform: translateX(-100%);
        transition-timing-function: ${et};
      }
      :host([position='end']) dialog:not([open]) {
        transform: translateX(100%);
        transition-timing-function: ${et};
      }

      dialog[open] {
        transform: translateX(0);
      }

      dialog::backdrop {
        transition: display allow-discrete, opacity, overlay allow-discrete, scale;
        transition-duration: ${Or};
        transition-timing-function: ${tt};
        background: var(--dialog-backdrop, ${Hr});
        opacity: 0;
      }

      dialog[open]::backdrop {
        opacity: 1;
      }

      dialog::backdrop {
        transition-timing-function: ${ir};
      }
    }

    @starting-style {
      dialog[open] {
        transform: translateX(-100%);
      }
      :host([position='end']) dialog[open] {
        transform: translateX(100%);
      }
      dialog[open]::backdrop {
        opacity: 0;
      }
    }
  }
`;function Xy(){return m`
    <dialog
      class="dialog"
      part="dialog"
      aria-describedby="${o=>o.dialogDescribedby}"
      aria-labelledby="${o=>o.dialogLabelledby}"
      aria-label="${o=>o.dialogLabel}"
      aria-modal="${o=>o.dialogModal}"
      role="${o=>o.dialogRole}"
      @click="${(o,e)=>o.clickHandler(e.event)}"
      @cancel="${o=>o.cancelHandler()}"
      ${F("dialog")}
    >
      <slot></slot>
    </dialog>
  `}var Mn=Xy();var Ln={name:im,registry:c.registry,styles:Hn,template:Mn};var Oe=class extends v{constructor(){super(...arguments),this.emitToggle=()=>{this.$emit("toggle",{oldState:this.dialog.open?"closed":"open",newState:this.dialog.open?"open":"closed"})},this.emitBeforeToggle=()=>{this.$emit("beforetoggle",{oldState:this.dialog.open?"open":"closed",newState:this.dialog.open?"closed":"open"})}}get dialogDescribedby(){if(this.dialog)return this.ariaDescribedby}get dialogLabel(){if(this.dialog)return this.ariaLabel}get dialogLabelledby(){if(this.dialog)return this.ariaLabelledby}get dialogModal(){if(this.dialog&&this.type===Ho.modal)return!0}get dialogRole(){return this.dialog&&this.type===Ho.modal?"dialog":this.role}connectedCallback(){super.connectedCallback(),P.enqueue(()=>{this.type=this.type??Ho.modal})}show(){P.enqueue(()=>{this.emitBeforeToggle(),this.type===Ho.inline||this.type===Ho.nonModal?this.dialog.show():this.dialog.showModal(),this.querySelector("[autofocus]")?.focus?.(),this.emitToggle()})}hide(){this.emitBeforeToggle(),this.dialog.close(),this.emitToggle()}clickHandler(e){return this.dialog.open&&e.target===this.dialog&&this.hide(),!0}cancelHandler(){this.hide()}};a([l],Oe.prototype,"type",void 0);a([l({attribute:"aria-labelledby"})],Oe.prototype,"ariaLabelledby",void 0);a([l({attribute:"aria-describedby"})],Oe.prototype,"ariaDescribedby",void 0);a([f],Oe.prototype,"role",void 0);a([f],Oe.prototype,"dialog",void 0);a([Te],Oe.prototype,"dialogDescribedby",null);a([Te],Oe.prototype,"dialogLabel",null);a([Te],Oe.prototype,"dialogLabelledby",null);a([Te],Oe.prototype,"dialogModal",null);a([Te],Oe.prototype,"dialogRole",null);Oe.define(Ln);var nm=`${c.prefix}-drawer-body`;var Gr=p.partial`
  font-family: ${k};
  font-size: ${A};
  line-height: ${E};
  font-weight: ${D};
`,am=p.partial`
  font-family: ${k};
  font-size: ${A};
  line-height: ${E};
  font-weight: ${V};
`,sm=p.partial`
  font-family: ${k};
  font-size: ${A};
  line-height: ${E};
  font-weight: ${Jo};
`,nl=p.partial`
  font-family: ${k};
  font-size: ${J};
  line-height: ${te};
  font-weight: ${D};
`,Xr=p.partial`
  font-family: ${k};
  font-size: ${H};
  line-height: ${L};
  font-weight: ${D};
`,lm=p.partial`
  font-family: ${k};
  font-size: ${H};
  line-height: ${L};
  font-weight: ${V};
`,cm=p.partial`
  font-family: ${k};
  font-size: ${H};
  line-height: ${L};
  font-weight: ${Jo};
`,dm=p.partial`
  font-family: ${k};
  font-size: ${Lt};
  line-height: ${wo};
  font-weight: ${D};
`,um=p.partial`
  font-family: ${k};
  font-size: ${Lt};
  line-height: ${wo};
  font-weight: ${V};
`,al=p.partial`
  font-family: ${k};
  font-size: ${st};
  line-height: ${eo};
  font-weight: ${V};
`,pm=p.partial`
  font-family: ${k};
  font-size: ${J};
  line-height: ${te};
  font-weight: ${V};
`,hm=p.partial`
  font-family: ${k};
  font-size: ${J};
  line-height: ${te};
  font-weight: ${Jo};
`,mm=p.partial`
  font-family: ${k};
  font-size: ${Ri};
  line-height: ${Gi};
  font-weight: ${V};
`,gm=p.partial`
  font-family: ${k};
  font-size: ${Oi};
  line-height: ${ji};
  font-weight: ${V};
`,fm=p.partial`
  font-family: ${k};
  font-size: ${Qt};
  line-height: ${Wi};
  font-weight: ${V};
`,bm=p.partial`
  font-family: ${k};
  font-size: ${_i};
  line-height: ${Xi};
  font-weight: ${V};
`,vm=p.partial`
  font-family: ${k};
  font-size: ${Vi};
  line-height: ${qi};
  font-weight: ${V};
`;var On=p`
  ${x("grid")}
  :host {
    box-sizing: border-box;
    grid-template-rows: min-content auto min-content;
    position: relative;
    height: 100%;
    padding: ${Rd};
    max-height: 100svh;
  }
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    ${al}
  }

  .footer {
    display: flex;
    justify-content: flex-start;
    gap: ${q};
  }

  ::slotted([slot='title']) {
    font: inherit;
    padding: 0;
    margin: 0;
  }
`;function qy(){return m`
    <div class="header" part="header">
      <slot name="title"></slot>
      <slot name="close" @click="${(o,e)=>o.clickHandler(e.event)}"></slot>
    </div>
    <div class="content" part="content">
      <slot></slot>
    </div>
    <div class="footer" part="footer">
      <slot name="footer"></slot>
    </div>
  `}var Rn=qy();var _n={name:nm,registry:c.registry,styles:On,template:Rn};var qr=class extends v{clickHandler(e){if(!e.defaultPrevented){let t=this.parentElement;lr(t,"-drawer")&&t.hide()}return!0}};qr.define(_n);function Su(o,e="-dropdown"){return o?.nodeType!==Node.ELEMENT_NODE?!1:o.tagName.toLowerCase().endsWith(e)}var $u={filledDarker:"filled-darker",filledLighter:"filled-lighter",outline:"outline",transparent:"transparent"},Bu={small:"small",medium:"medium",large:"large"},ur={combobox:"combobox",dropdown:"dropdown",select:"select"},xm=`${c.prefix}-dropdown`;var Vn=p`
  ${x("inline-flex")}

  :host {
    --_indicator-size: 20px;
    --_placeholder-color: ${Uo};
    --_initial-display: attr(initial-display raw-string, attr(placeholder raw-string, none));

    box-sizing: border-box;
    color: ${C};
    cursor: pointer;
  }

  :host(${_h}) {
    color: var(--_placeholder-color);
  }

  .control {
    --control-border-color: ${ve};
    appearance: none;
    background-color: ${w};
    border-radius: ${S};
    border: ${N} solid ${_};
    box-shadow: inset 0 0 0 ${N} var(--control-border-color);
    box-sizing: border-box;
    color: inherit;
    column-gap: ${W};
    display: inline-grid;
    grid-template-columns: 1fr var(--_indicator-size);
    justify-content: space-between;
    min-width: 160px;
    overflow: hidden;
    padding: ${oo} ${we};
    white-space: normal;
    position: relative;
    text-align: start;
    width: 100%;
    z-index: 1;
    ${Gr}
  }

  :host([size='small']) .control {
    column-gap: ${W};
    padding: ${$t} ${ae};
    ${Xr}
  }

  :host([size='large']) .control {
    column-gap: ${Be};
    padding: ${se} ${q};
    ${nl}
  }

  /* webkit, firefox */
  :host(:not(:has([slot='control']))) slot[name='control']::before {
    content: var(--_initial-display);
  }
  /* chromium */
  @scope {
    :scope:not(:has([slot='control'])) slot[name='control']::before {
      content: var(--_initial-display);
    }
  }

  :host(:is(:not([value]), [value=''])) slot[name='control']::before {
    color: var(--_placeholder-color);
  }

  ::slotted(:is(input, button)) {
    all: unset;
  }

  slot[name='control']::before,
  ::slotted(:is(input, button)) {
    grid-area: 1 / 1;
  }

  ::slotted(button) {
    cursor: pointer;
  }

  ::slotted(input) {
    cursor: text;
    min-width: 0;
    width: 100%;
  }

  ::slotted(input)::placeholder {
    color: var(--_placeholder-color);
  }

  :where(slot[name='indicator'] > *, ::slotted([slot='indicator'])) {
    all: unset;
    align-items: center;
    appearance: none;
    aspect-ratio: 1;
    color: ${j};
    display: inline-flex;
    grid-area: 1 / 2;
    justify-content: center;
    width: var(--_indicator-size);
  }

  :host([size='small']) :where(slot[name='indicator'] > *, ::slotted([slot='indicator'])) {
    --_indicator-size: 16px;
  }

  :host([size='large']) :where(slot[name='indicator'] > *, ::slotted([slot='indicator'])) {
    --_indicator-size: 24px;
  }

  .control::after,
  .control::before {
    content: '' / '';
    inset: auto 0 0;
    pointer-events: none;
    position: absolute;
  }

  .control::before {
    background-color: ${be};
    height: ${N};
  }

  .control::after {
    background-color: ${$e};
    height: ${oe};
    scale: 0 1;
    transition: scale ${rr} ${tt};
  }

  /**
  * focus-ring style uses lingering :focus-within selector due to platform limitations
  * TODO: Convert selector to \`:host(:has(:focus-visible)) .control\` when browser support increases
  * ISSUE: https://issues.chromium.org/issues/40062355
  */
  :host(:where(:focus-within)) .control {
    border-radius: ${S};
    box-shadow: inset 0 0 0 1px ${Zt};
    outline: ${oe} solid ${G};
  }

  :host(:where(${Oh}, :focus-within)) .control::after {
    scale: 1 1;
    transition-duration: ${ro};
    transition-timing-function: ${et};
  }

  :host([appearance='transparent']) .control {
    --control-border-color: ${Yo};
    background-color: ${ne};
    border-radius: ${Jt};
  }

  .control:hover {
    --control-border-color: ${Qe};
  }

  .control:hover::before {
    background-color: ${Ze};
  }

  .control:hover::after {
    background-color: ${ct};
  }

  .control:active {
    --control-border-color: ${St};
  }

  .control:active::before {
    background-color: ${Je};
  }

  .control:active::after {
    background-color: ${dt};
  }

  :host([appearance='transparent']) .control:is(:hover, :active) {
    --control-border-color: ${Yo};
  }

  :host([appearance='transparent']) .control:hover::after {
    background-color: ${$e};
  }

  :host([appearance='filled-darker']) .control {
    background-color: ${Ht};
  }

  :host(:where([appearance='filled-lighter'], [appearance='filled-darker'])) .control {
    --control-border-color: ${_};
  }

  :host(:where([appearance='filled-lighter'], [appearance='filled-darker'])) .control:is(:hover, :active) {
    --control-border-color: ${_};
  }

  :host(:where([appearance='filled-lighter'], [appearance='filled-darker'])) .control::before {
    background-color: initial;
  }

  :host(:where([appearance='filled-lighter'], [appearance='filled-darker'])) .control:is(:hover, :active)::after {
    background-color: ${$e};
  }

  :host(${$}),
  :host(${$}) ::slotted(:where(button, input)) {
    cursor: not-allowed;
  }

  :host(${$}) .control::before,
  :host(${$}) .control::after {
    content: none;
  }

  :host(${$}) .control:is(*, :active, :hover),
  :host(${$}) :where(slot[name='indicator'] > *, ::slotted([slot='indicator'])) {
    --control-border-color: ${de};
    background-color: ${Ie};
    color: ${z};
  }

  ::slotted(:not([slot]):not([popover])),
  ::slotted([popover]:not(:popover-open)) {
    display: none;
  }

  @supports not (anchor-name: --anchor) {
    :host {
      --listbox-max-height: 50vh;
      --margin-offset: calc(${E} + (${oo} * 2) + ${N});
    }

    :host([size='small']) {
      --margin-offset: calc(${L} + (${$t} * 2) + ${N});
    }

    :host([size='large']) {
      --margin-offset: calc(${te} + (${se} * 2) + ${N});
    }
  }

  @media (forced-colors: active) {
    :host(${$}) .control {
      border-color: GrayText;
    }
    :host(${$}) :where(slot[name='indicator'] > *, ::slotted([slot='indicator'])) {
      color: GrayText;
    }
  }
`;var Uy=m`
  <svg class="chevron-down-20-regular" aria-hidden="true" slot="indicator" viewBox="0 0 20 20" ${F("indicator")}>
    <path
      d="M15.85 7.65a.5.5 0 0 1 0 .7l-5.46 5.49a.55.55 0 0 1-.78 0L4.15 8.35a.5.5 0 1 1 .7-.7L10 12.8l5.15-5.16a.5.5 0 0 1 .7 0"
      fill="currentColor"
    />
  </svg>
`,Wn=m`
  <input
    @input="${(o,e)=>o.inputHandler(e.event)}"
    @change="${(o,e)=>o.changeHandler(e.event)}"
    aria-activedescendant="${o=>o.activeDescendant}"
    aria-controls="${o=>o.listbox?.id??null}"
    aria-labelledby="${o=>o.ariaLabelledBy}"
    aria-expanded="${o=>o.open}"
    aria-haspopup="listbox"
    size="1"
    placeholder="${o=>o.placeholder}"
    role="combobox"
    ?disabled="${o=>o.disabled}"
    value="${o=>o.initialValue}"
    slot="control"
    ${F("control")}
  />
`,jn=m`
  <button
    aria-activedescendant="${o=>o.activeDescendant}"
    aria-controls="${o=>o.listbox?.id??null}"
    aria-expanded="${o=>o.open}"
    aria-haspopup="listbox"
    role="combobox"
    ?disabled="${o=>o.disabled}"
    type="button"
    slot="control"
    ${F("control")}
  >
    ${o=>o.displayValue}
  </button>
`;function ym(o={}){return m`
    <template
      @click="${(e,t)=>e.clickHandler(t.event)}"
      @focusout="${(e,t)=>e.focusoutHandler(t.event)}"
      @keydown="${(e,t)=>e.keydownHandler(t.event)}"
      @mousedown="${(e,t)=>e.mousedownHandler(t.event)}"
    >
      <div class="control">
        <slot name="control" ${F("controlSlot")}></slot>
        <slot name="indicator" ${F("indicatorSlot")}>${re(o.indicator)}</slot>
      </div>
      <slot @slotchange="${(e,t)=>e.slotchangeHandler(t.event)}"></slot>
    </template>
  `}var Gn=ym({indicator:Uy});var Xn={name:xm,registry:c.registry,styles:Vn,template:Gn};function Ur(o,e="-listbox"){return o?.nodeType!==Node.ELEMENT_NODE?!1:o.tagName.toLowerCase().endsWith(e)}var km=`${c.prefix}-listbox`;function mt(o,e="-option"){return o?.nodeType!==Node.ELEMENT_NODE?!1:o.tagName.toLowerCase().endsWith(e)}var Sm=`${c.prefix}-option`;var gt={ltr:"ltr",rtl:"rtl"},Kr=o=>o.closest("[dir]")?.dir==="rtl"?gt.rtl:gt.ltr;function wu(o){return o.closest("[lang]")?.lang??"en"}var Ky=0;function Ee(o="id-"){let e=`${o}${Ky++}`;return document.getElementById(e)?Ee(o):e}var ie=class o extends v{static{this.elementIdentity="dropdown"}get activeDescendant(){if(this.open)return this.enabledOptions[this.activeIndex]?.id}activeIndexChanged(e,t){if(typeof t=="number"){let r=this.matches(":has(:focus-visible)")?t:-1;this.enabledOptions.forEach((i,n)=>{i.toggleAttribute("active",n===r)}),this.open&&this.enabledOptions[r]?.scrollIntoView({block:"nearest"})}}controlChanged(e,t){t&&(t.id=t.id||Ee("input-"))}disabledChanged(e,t){this.listbox&&P.enqueue(()=>{this.options.forEach(r=>{r.disabled=r.disabledAttribute||this.disabled})})}get displayValue(){if(!this.$fastController.isConnected||!this.control||this.isCombobox&&this.multiple)return T(this.elementInternals,"placeholder-shown",!1),"";this.listFormatter=this.listFormatter??new Intl.ListFormat(wu(this),{type:"conjunction",style:"narrow"});let e=this.listFormatter.format(this.selectedOptions.map(t=>t.text));return T(this.elementInternals,"placeholder-shown",!e),this.isCombobox?e:e||this.placeholder}listboxChanged(e,t){if(e&&y.getNotifier(this).unsubscribe(e),t){t.dropdown=this,t.popover="manual",t.tabIndex=-1;let r=y.getNotifier(this);if(r.subscribe(t),r.notify("multiple"),P.enqueue(()=>{this.options.forEach(i=>{i.disabled=i.disabledAttribute||this.disabled,i.name=this.name}),this.enabledOptions.filter(i=>i.defaultSelected).forEach((i,n)=>{i.selected=this.multiple||n===0}),this.setValidity()}),Wr){let i=this.style.getPropertyValue("anchor-name")||Ee("--dropdown-anchor-");this.style.setProperty("anchor-name",i),this.listbox.style.setProperty("position-anchor",i)}}}multipleChanged(e,t){this.elementInternals.ariaMultiSelectable=t?"true":"false",T(this.elementInternals,"multiple",t),this.value=null}nameChanged(e,t){this.listbox&&P.enqueue(()=>{this.options.forEach(r=>{r.name=t})})}openChanged(e,t){T(this.elementInternals,"open",t),this.elementInternals.ariaExpanded=t?"true":"false",this.activeIndex=this.selectedIndex??-1,Wr||this.anchorPositionFallback(t)}typeChanged(e,t){this.$fastController.isConnected&&this.insertControl()}get enabledOptions(){return this.listbox?.enabledOptions??Array.from(this.querySelectorAll("*")).filter(e=>mt(e)&&!e.disabled)}static{this.formAssociated=!0}get freeformOption(){return this.enabledOptions.find(e=>e.freeform)}get isCombobox(){return this.type===ur.combobox}get labels(){return Object.freeze(Array.from(this.elementInternals.labels))}get options(){return this.listbox?.options??Array.from(this.querySelectorAll("*")).filter(e=>mt(e))}get selectedIndex(){return this.enabledOptions.findIndex(e=>e.selected)??-1}get selectedOptions(){return this.listbox?.selectedOptions??[]}get validationMessage(){if(this.elementInternals.validationMessage)return this.elementInternals.validationMessage;if(!this._validationFallbackMessage){let e=document.createElement("input");e.type="radio",e.name="validation-message-fallback",e.required=!0,e.checked=!1,this._validationFallbackMessage=e.validationMessage}return!this.disabled&&this.required&&this.listbox.selectedOptions.length===0?this._validationFallbackMessage:""}get validity(){return this.elementInternals.validity}get value(){return y.notify(this,"value"),this.enabledOptions.find(e=>e.selected)?.value??null}set value(e){this.multiple||(this.selectOption(this.enabledOptions.findIndex(t=>t.value===e)),y.track(this,"value"))}get willValidate(){return this.elementInternals.willValidate}changeHandler(e){if(this===e.target)return!0;let t=this.isCombobox?this.enabledOptions.findIndex(r=>r.text===this.control.value):this.enabledOptions.indexOf(e.target);return this.selectOption(t,!0),!0}checkValidity(){return this.elementInternals.checkValidity()}clickHandler(e){if(this.disabled)return;let t=e.target;if(this.focus(),(t===this.control||e.composedPath().includes(this.indicator))&&!this.isCombobox)return this.listbox.togglePopover(),!0;if(!this.open)return this.listbox.showPopover(),!0;if(mt(t)){if(t.disabled)return;this.selectOption(this.enabledOptions.indexOf(t),!0),this.multiple||(this.isCombobox&&(this.control.value=t.text,this.updateFreeformOption()),this.listbox.hidePopover())}return!0}constructor(){super(),this.activeIndex=0,this.id=Ee("dropdown-"),this.required=!1,this.type=ur.dropdown,this.repositionListbox=()=>{this.frameId&&cancelAnimationFrame(this.frameId),this.frameId=requestAnimationFrame(()=>{let e=this.getBoundingClientRect(),t=window.innerWidth-e.right,r=e.left;this.listbox.style.minWidth=`${e.width}px`,this.listbox.style.top=`${e.top}px`,r+e.width>window.innerWidth||Kr(this)==="rtl"&&t-e.width>0?(this.listbox.style.right=`${t}px`,this.listbox.style.left="unset"):(this.listbox.style.left=`${r}px`,this.listbox.style.right="unset")})},this.elementInternals=this.attachInternals(),this._insertingControl=!1,this.searchTimeoutMs=500,this.searchString="",this.elementInternals.role="presentation"}filterOptions(e,t=this.enabledOptions){return this.listCollator||(this.listCollator=new Intl.Collator(wu(this),{usage:"search",sensitivity:"base"})),t.filter(r=>this.listCollator.compare(r.text.substring(0,Math.min(r.text.length,e.length)),e)===0)}focus(e){this.disabled||this.control.focus(e)}focusoutHandler(e){let t=e.relatedTarget;return this.open&&!this.contains(t)&&this.listbox.togglePopover(),!0}formResetCallback(){this.enabledOptions.forEach((e,t)=>{if(this.multiple){e.selected=!!e.defaultSelected;return}if(!e.defaultSelected){e.selected=!1;return}this.selectOption(t)}),this.setValidity()}getEnabledIndexInBounds(e,t=this.enabledOptions.length||0){return t===0?-1:(e+t)%t}inputHandler(e){this.open||this.listbox.showPopover(),this.updateFreeformOption();let t=this.control.value,r=this.enabledOptions.indexOf(this.filterOptions(t)[0]??null);return this.activeIndex=r,!0}insertControl(){if(!this._insertingControl){if(this._insertingControl=!0,this.controlSlot?.assignedNodes().forEach(e=>this.removeChild(e)),this.type===ur.combobox){Wn.render(this,this);return}jn.render(this,this),this._insertingControl=!1}}handleSearchCharacter(e){let t=this.searchString===e.repeat(this.searchString.length);this.searchString+=e;let r=this.searchString.length>1?this.filterOptions(this.searchString):[],i=!1;if(!r.length&&t&&(r=this.filterOptions(e),i=!0),r.length){let n=this.enabledOptions[this.activeIndex],s=r.indexOf(n),d=i?r[this.getEnabledIndexInBounds(s+1,r.length)]:s>=0?n:r[0];this.activeIndex=this.enabledOptions.indexOf(d)}clearTimeout(this.searchTimeout),this.searchTimeout=setTimeout(()=>{this.searchString="",this.searchTimeout=void 0},this.searchTimeoutMs)}keydownHandler(e){let t=0;switch(e.key){case"ArrowUp":{e.preventDefault(),t=-1;break}case"ArrowDown":{e.preventDefault(),t=1;break}case" ":case"Enter":case"Tab":{if(e.key===" "){if(this.isCombobox)break;e.preventDefault()}if(this.open){if(this.selectOption(this.activeIndex,!0),this.multiple)break;return this.listbox.hidePopover(),e.key==="Tab"}this.listbox.showPopover();break}case"Escape":{this.activeIndex=this.multiple?0:this.selectedIndex,this.listbox.hidePopover();break}}if(!t)return!this.isCombobox&&e.key.length===1&&e.key!==" "&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&(this.open||this.listbox.showPopover(),this.handleSearchCharacter(e.key)),!0;if(!this.open){this.listbox.showPopover();return}let r=this.activeIndex;r+=t;let i=this.getEnabledIndexInBounds(r);return i===0&&this.freeformOption?.hidden&&(i=this.getEnabledIndexInBounds(r+t)),this.activeIndex=i,!0}mousedownHandler(e){if(!(this.disabled||e.target===this.control&&!this.isCombobox))return!mt(e.target)}reportValidity(){return this.elementInternals.reportValidity()}selectOption(e=this.selectedIndex,t=!1){this.listbox.selectOption(e),this.control&&(this.control.value=this.displayValue),this.setValidity(),this.updateFreeformOption(),t&&this.$emit("change")}setValidity(e,t,r){if(!this.elementInternals)return;if(this.disabled||!this.required){this.elementInternals.setValidity({});return}let i=this.required&&this.listbox.selectedOptions.length===0;this.elementInternals.setValidity({valueMissing:i,...e},t??this.validationMessage,r??this.control)}slotchangeHandler(e){let t=e.target;no(this,()=>{let r=t.assignedElements().find(i=>Ur(i));r&&(this.listbox=r)})}updateFreeformOption(e=this.control.value){if(this.freeformOption){if(e===""||this.filterOptions(e,this.enabledOptions.filter(t=>!t.freeform)).length){this.freeformOption.value="",this.freeformOption.selected=!1,this.freeformOption.hidden=!0;return}this.freeformOption.value=e,this.freeformOption.hidden=!1}}connectedCallback(){super.connectedCallback(),P.enqueue(()=>{this.insertControl()}),Ce(this)}disconnectedCallback(){o.AnchorPositionFallbackObserver?.disconnect(),this.debounceController?.abort(),this.searchTimeout&&(clearTimeout(this.searchTimeout),this.searchTimeout=void 0,this.searchString=""),super.disconnectedCallback()}anchorPositionFallback(e){if(o.AnchorPositionFallbackObserver||(o.AnchorPositionFallbackObserver=new IntersectionObserver(t=>{t.forEach(({boundingClientRect:r,isIntersecting:i,target:n})=>{if(Ur(n)){if(r.bottom>window.innerHeight){T(n.elementInternals,"flip-block",!0);return}r.top<0&&T(n.elementInternals,"flip-block",!1)}})},{threshold:1})),e){this.debounceController=new AbortController,o.AnchorPositionFallbackObserver.observe(this.listbox),window.addEventListener("scroll",this.repositionListbox,{passive:!0,capture:!0,signal:this.debounceController.signal}),window.addEventListener("resize",this.repositionListbox,{passive:!0,signal:this.debounceController.signal}),this.repositionListbox();return}o.AnchorPositionFallbackObserver.unobserve(this.listbox),this.debounceController?.abort(),this.frameId&&(cancelAnimationFrame(this.frameId),this.frameId=void 0)}};a([Te],ie.prototype,"activeDescendant",null);a([f],ie.prototype,"activeIndex",void 0);a([l({attribute:"aria-labelledby",mode:"fromView"})],ie.prototype,"ariaLabelledBy",void 0);a([f],ie.prototype,"control",void 0);a([l({mode:"boolean"})],ie.prototype,"disabled",void 0);a([Te],ie.prototype,"displayValue",null);a([l({attribute:"id"})],ie.prototype,"id",void 0);a([f],ie.prototype,"indicator",void 0);a([f],ie.prototype,"indicatorSlot",void 0);a([l({attribute:"value",mode:"fromView"})],ie.prototype,"initialValue",void 0);a([f],ie.prototype,"listbox",void 0);a([l({mode:"boolean"})],ie.prototype,"multiple",void 0);a([l],ie.prototype,"name",void 0);a([f],ie.prototype,"open",void 0);a([l],ie.prototype,"placeholder",void 0);a([l({mode:"boolean"})],ie.prototype,"required",void 0);a([l],ie.prototype,"type",void 0);var pr=class extends ie{};pr.define(Xn);var Nu={above:"above",after:"after",before:"before"},He={badInput:"bad-input",customError:"custom-error",patternMismatch:"pattern-mismatch",rangeOverflow:"range-overflow",rangeUnderflow:"range-underflow",stepMismatch:"step-mismatch",tooLong:"too-long",tooShort:"too-short",typeMismatch:"type-mismatch",valueMissing:"value-missing",valid:"valid"},$m=`${c.prefix}-field`;var qn=p`
  ${x("inline-grid")}

  :host {
    color: ${C};
    align-items: center;
    gap: 0 ${q};
    justify-items: start;
    grid-template-areas: 'label' 'input' 'message';
    row-gap: ${To};
  }

  :has([slot='message']) {
    color: ${C};
    row-gap: ${se};
  }

  :not(::slotted([slot='label'])) {
    gap: 0;
  }

  :host([label-position='before']) {
    grid-template-areas: 'label input' 'label message';
  }

  :host([label-position='after']) {
    gap: 0;
    grid-template-areas: 'input label' 'message message';
    grid-template-columns: auto 1fr;
  }

  :host([label-position='after']) ::slotted([slot='input']) {
    margin-inline-end: ${q};
  }

  :host([label-position='below']) {
    grid-template-areas: 'input' 'label' 'message';
    justify-items: center;
  }

  :host([label-position='below']) ::slotted([slot='label']) {
    margin-block-start: ${_d};
  }

  :host(${jh}) ::slotted([slot='label'])::after {
    content: '*' / '';
    color: ${Zo};
    margin-inline-start: ${X};
  }

  ::slotted([slot='input']) {
    grid-area: input;
  }

  ::slotted([slot='message']) {
    color: ${j};
    font-family: ${k};
    font-size: ${H};
    font-weight: ${D};
    grid-area: message;
    line-height: ${L};
    margin-block-start: ${To};
  }

  :host(${Lh}:focus-within) {
    border-radius: ${S};
    outline: ${oe} solid ${G};
  }

  ::slotted(label),
  ::slotted([slot='label']) {
    cursor: inherit;
    display: inline-flex;
    font-family: ${k};
    font-size: ${A};
    font-weight: ${D};
    grid-area: label;
    line-height: ${E};
    justify-self: stretch;
    user-select: none;
  }

  :host([size='small']) ::slotted(label) {
    font-size: ${H};
    line-height: ${L};
  }

  :host([size='large']) ::slotted(label) {
    font-size: ${J};
    line-height: ${te};
  }

  :host([size='large']) ::slotted(label),
  :host([weight='semibold']) ::slotted(label) {
    font-weight: ${V};
  }

  :host(${Fe}) {
    cursor: default;
  }

  ::slotted([flag]) {
    display: none;
  }

  :host(${Dh}) ::slotted([flag='${He.badInput}']),
  :host(${Eh}) ::slotted([flag='${He.customError}']),
  :host(${Rh}) ::slotted([flag='${He.patternMismatch}']),
  :host(${Vh}) ::slotted([flag='${He.rangeOverflow}']),
  :host(${Wh}) ::slotted([flag='${He.rangeUnderflow}']),
  :host(${Gh}) ::slotted([flag='${He.stepMismatch}']),
  :host(${Xh}) ::slotted([flag='${He.tooLong}']),
  :host(${qh}) ::slotted([flag='${He.tooShort}']),
  :host(${Uh}) ::slotted([flag='${He.typeMismatch}']),
  :host(${Zh}) ::slotted([flag='${He.valueMissing}']),
  :host(${Yh}) ::slotted([flag='${He.valid}']) {
    display: block;
  }
`;var Un=m`
  <template
    @click="${(o,e)=>o.clickHandler(e.event)}"
    @change="${(o,e)=>o.changeHandler(e.event)}"
    @focusin="${(o,e)=>o.focusinHandler(e.event)}"
    @focusout="${(o,e)=>o.focusoutHandler(e.event)}"
  >
    <slot name="label" part="label" ${R("labelSlot")}></slot>
    <slot name="input" part="input" ${R("slottedInputs")}></slot>
    <slot name="message" part="message" ${R({property:"messageSlot",filter:Dt("[flag]")})}></slot>
  </template>
`;var Kn={name:$m,registry:c.registry,shadowOptions:{delegatesFocus:!0},styles:qn,template:Un};var Ct=class extends v{get slottedInputObserver(){return this._slottedInputObserver??=new MutationObserver(()=>{this.setStates()}),this._slottedInputObserver}labelSlotChanged(e,t){t&&this.input&&(this.setLabelProperties(),this.setStates())}messageSlotChanged(e,t){T(this.elementInternals,"has-message",!!t.length)}slottedInputsChanged(e,t){let r=t?.filter(i=>i.nodeType===Node.ELEMENT_NODE)??[];r?.length&&(this.input=r?.[0])}inputChanged(e,t){t&&(this.setStates(),this.setLabelProperties(),this.slottedInputObserver.observe(t,{attributes:!0,attributeFilter:["disabled","required","readonly"],subtree:!0}))}changeHandler(e){return this.setStates(),this.setValidationStates(),!0}clickHandler(e){return this===e.target&&this.input.click(),!0}constructor(){super(),this.labelSlot=[],this.elementInternals=this.attachInternals(),this.elementInternals.role="presentation"}connectedCallback(){super.connectedCallback(),this.addEventListener("invalid",this.invalidHandler,{capture:!0})}disconnectedCallback(){this.slottedInputObserver.disconnect(),this.removeEventListener("invalid",this.invalidHandler,{capture:!0}),super.disconnectedCallback()}focusinHandler(e){return this.matches(":focus-within:has(> :focus-visible)")&&T(this.elementInternals,"focus-visible",!0),!0}focusoutHandler(e){return T(this.elementInternals,"focus-visible",!1),!0}invalidHandler(e){this.messageSlot.length&&e.preventDefault(),this.setValidationStates()}async setLabelProperties(){let e=await this.getLabelableInput();e&&(e.id||=Ee("input"),this.labelSlot?.forEach(t=>{t instanceof HTMLLabelElement&&(t.htmlFor||=e.id,t.id||=`${e.id}--label`,e.setAttribute("aria-labelledby",t.id))}))}getLabelableInput(){return new Promise(e=>{if(!this.input)return e(null);if(this.input.constructor.elementIdentity!=="dropdown")return e(this.input);if(this.input.control)return e(this.input.control);new MutationObserver((t,r)=>{this.input.control&&(e(this.input.control),r.disconnect())}).observe(this.input,{childList:!0})})}setStates(){this.elementInternals&&this.input&&(T(this.elementInternals,"disabled",!!this.input.disabled),T(this.elementInternals,"readonly",!!this.input.readOnly),T(this.elementInternals,"required",!!this.input.required),T(this.elementInternals,"checked",!!this.input.checked))}setValidationStates(){if(this.input?.validity)for(let[e,t]of Object.entries(He))T(this.elementInternals,t,this.input.validity[e])}};a([f],Ct.prototype,"labelSlot",void 0);a([f],Ct.prototype,"messageSlot",void 0);a([f],Ct.prototype,"slottedInputs",void 0);a([f],Ct.prototype,"input",void 0);var hr=class extends Ct{};hr.define(Kn);var Tu={none:"none",center:"center",contain:"contain",cover:"cover"},Pu={circular:"circular",rounded:"rounded",square:"square"},Bm=`${c.prefix}-image`;var Yn=p`
  :host {
    contain: content;
  }

  :host ::slotted(img) {
    box-sizing: border-box;
    min-height: 8px;
    min-width: 8px;
    display: inline-block;
  }
  :host([block]) ::slotted(img) {
    width: 100%;
    height: auto;
  }
  :host([bordered]) ::slotted(img) {
    border: ${N} solid ${Yt};
  }
  :host([fit='none']) ::slotted(img) {
    object-fit: none;
    object-position: top left;
    height: 100%;
    width: 100%;
  }
  :host([fit='center']) ::slotted(img) {
    object-fit: none;
    object-position: center;
    height: 100%;
    width: 100%;
  }
  :host([fit='contain']) ::slotted(img) {
    object-fit: contain;
    object-position: center;
    height: 100%;
    width: 100%;
  }
  :host([fit='cover']) ::slotted(img) {
    object-fit: cover;
    object-position: center;
    height: 100%;
    width: 100%;
  }
  :host([shadow]) ::slotted(img) {
    box-shadow: ${to};
  }
  :host([shape='circular']) ::slotted(img) {
    border-radius: ${ee};
  }
  :host([shape='rounded']) ::slotted(img) {
    border-radius: ${S};
  }
`;var Zn=m`<slot></slot>`;var Jn={name:Bm,registry:c.registry,styles:Yn,template:Zn};var mr=class extends v{};mr.define(Jn);var Cu={small:"small",medium:"medium",large:"large"},Fu={regular:"regular",semibold:"semibold"},wm=`${c.prefix}-label`;var Qn=p`
  ${x("inline-flex")}

  :host {
    color: ${C};
    cursor: pointer;
    font-family: ${k};
    font-size: ${A};
    font-weight: ${D};
    line-height: ${E};
    user-select: none;
  }

  .asterisk {
    color: ${Zo};
    margin-inline-start: ${X};
  }

  :host([size='small']) {
    font-size: ${H};
    line-height: ${L};
  }

  :host([size='large']) {
    font-size: ${J};
    line-height: ${te};
  }

  :host(:is([size='large'], [weight='semibold'])) {
    font-weight: ${V};
  }

  :host([disabled]),
  :host([disabled]) .asterisk {
    color: ${z};
  }
`;function Yy(){return m`
    <slot></slot>
    <span part="asterisk" class="asterisk" aria-hidden="true" ?hidden="${o=>!o.required}">*</span>
  `}var ea=Yy();var ta={name:wm,registry:c.registry,styles:Qn,template:ea};var Mo=class extends v{constructor(){super(...arguments),this.required=!1}};a([l({mode:"boolean"})],Mo.prototype,"required",void 0);Mo.define(ta);var Au={subtle:"subtle"},Iu=nn;var Nm=`${c.prefix}-link`;var oa=p`
  ${x("inline")}

  :host {
    position: relative;
    box-sizing: border-box;
    background-color: transparent;
    color: ${Yl};
    cursor: pointer;
    font-family: ${k};
    font-size: ${A};
    font-weight: ${D};
    overflow: inherit;
    text-align: start;
    text-decoration: none;
    text-decoration-thickness: ${N};
    text-overflow: inherit;
    user-select: text;
  }

  :host(:hover) {
    outline: none;
    text-decoration-line: underline;
  }

  @media (hover: hover) {
    :host(:hover) {
      color: ${Zl};
    }

    :host(:active) {
      color: ${Jl};
    }

    :host([appearance='subtle']:hover) {
      color: ${ec};
    }

    :host([appearance='subtle']:active) {
      color: ${tc};
    }
  }

  :host([appearance='subtle']) {
    color: ${Ql};
  }

  :host-context(:is(h1, h2, h3, h4, h5, h6, p, fluent-text)),
  :host([inline]) {
    font: inherit;
    text-decoration: underline;
  }

  :host(:focus-visible),
  :host-context(:is(h1, h2, h3, h4, h5, h6, p, fluent-text)):focus-visible,
  :host([inline]:focus-visible) {
    outline-style: none;
    text-decoration-line: underline;
    text-decoration-style: double;
    text-decoration-color: ${G};
  }

  :host(:not([href])) {
    color: inherit;
    text-decoration: none;
  }

  ::slotted(a) {
    position: absolute;
    inset: 0;
  }

  @media (forced-colors: active) {
    :host {
      color: LinkText;
    }
  }
`;function Zy(){return m`
    <template
      tabindex="0"
      @click="${(o,e)=>o.clickHandler(e.event)}"
      @keydown="${(o,e)=>o.keydownHandler(e.event)}"
    >
      <slot></slot>
    </template>
  `}var ra=Zy();var ia={name:Nm,registry:c.registry,styles:oa,template:ra};var gr=class extends ze{};gr.define(ia);var na=p`
  ${x("inline-flex")}

  :host {
    background-color: ${w};
    border-radius: ${S};
    border: ${N} solid ${_};
    box-shadow: ${er};
    box-sizing: border-box;
    flex-direction: column;
    margin: 0;
    min-inline-size: 160px;
    padding: ${X};
    row-gap: ${W};
    width: auto;
  }

  :host([popover]) {
    inset: unset;
    overflow: auto;
  }

  @supports (anchor-name: --anchor) {
    :host([popover]) {
      position: fixed;
      max-block-size: var(--listbox-max-height, calc(50vh - anchor-size(self-block)));
      min-inline-size: anchor-size(inline);
      inset-block-start: anchor(outside);
      inset-inline-start: anchor(inside);
      position-try-fallbacks: flip-block, flip-inline, flip-inline flip-block;
    }
  }

  @supports not (anchor-name: --anchor) {
    :host([popover]) {
      margin-block-start: var(--margin-offset, 0);
      max-block-size: var(--listbox-max-height, 50vh);
      position: absolute;
    }

    :host([popover]${Mh}) {
      margin-block-start: revert;
      translate: 0 -100%;
    }
  }
`;function sl(){return m`
    <template
      @beforetoggle="${(o,e)=>o.beforetoggleHandler(e.event)}"
      @click="${(o,e)=>o.clickHandler(e.event)}"
    >
      <slot ${F("defaultSlot")} @slotchange="${(o,e)=>o.slotchangeHandler(e.event)}"></slot>
    </template>
  `}var aa=sl();var sa={name:km,registry:c.registry,styles:na,template:aa};var ft=class extends v{defaultSlotChanged(){this.slotchangeHandler()}multipleChanged(e,t){this.elementInternals.ariaMultiSelectable=t?"true":"false",T(this.elementInternals,"multiple",t),P.enqueue(()=>{this.options.forEach(r=>{r.multiple=!!t})})}optionsChanged(e,t){t?.forEach((r,i)=>{r.elementInternals.ariaPosInSet=`${i+1}`,r.elementInternals.ariaSetSize=`${t.length}`})}beforetoggleHandler(e){if(!this.dropdown)return!0;if(this.dropdown.disabled){this.dropdown.open=!1;return}return this.dropdown.open=e.newState==="open",!0}get enabledOptions(){return this.options?.filter(e=>!e.disabled)??Array.from(this.querySelectorAll("*")).filter(e=>mt(e)&&!e.disabled)??[]}get selectedOptions(){return this.options?.filter(e=>e.selected)??[]}clickHandler(e){if(this.dropdown)return!0;let t=e.target;return mt(t)&&this.selectOption(this.enabledOptions.indexOf(t)),!0}constructor(){super(),this.elementInternals=this.attachInternals(),this.elementInternals.role="listbox"}connectedCallback(){super.connectedCallback(),no(this,()=>{this.id=this.id||Ee("listbox-")},{shallow:!0})}handleChange(e,t){if(t==="multiple"){this.multiple=e.multiple;return}}selectOption(e=this.selectedIndex){let t=this.selectedIndex;if(!this.multiple)this.enabledOptions.forEach((r,i)=>{let n=i===e;r.selected=n,n&&(t=i)});else{let r=this.enabledOptions[e];r&&(r.selected=!r.selected),t=e}this.selectedIndex=t}slotchangeHandler(e){no(this,()=>{if(this.defaultSlot){let t=this.defaultSlot.assignedElements().filter(r=>mt(r));this.options=t}})}};a([f],ft.prototype,"defaultSlot",void 0);a([f],ft.prototype,"multiple",void 0);a([f],ft.prototype,"options",void 0);a([f],ft.prototype,"selectedIndex",void 0);a([f],ft.prototype,"dropdown",void 0);ft.define(sa);var zu=wt,Du=Nt,Eu=Tt,Tm=`${c.prefix}-menu-button`;var Pm=lt;var la=mn({end:m.partial(`
    <svg slot="end" fill="currentColor" aria-hidden="true" width="1em" height="1em" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
      <path d="M15.85 7.65c.2.2.2.5 0 .7l-5.46 5.49a.55.55 0 0 1-.78 0L4.15 8.35a.5.5 0 1 1 .7-.7L10 12.8l5.15-5.16c.2-.2.5-.2.7 0Z" fill="currentColor"></path>
    </svg>
  `)});var ca={name:Tm,registry:c.registry,styles:Pm,template:la};var fr=class extends ot{};fr.define(ca);var pe={menuitem:"menuitem",menuitemcheckbox:"menuitemcheckbox",menuitemradio:"menuitemradio"},ll={[pe.menuitem]:"menuitem",[pe.menuitemcheckbox]:"menuitemcheckbox",[pe.menuitemradio]:"menuitemradio"};function Cm(o,e="-menu-item"){return o?.nodeType!==Node.ELEMENT_NODE?!1:o.tagName.toLowerCase().endsWith(e)}var Fm=`${c.prefix}-menu-item`;var da=p`
  ${x("flex")}

  :host {
    align-items: center;
    background: ${w};
    border-radius: ${S};
    box-sizing: border-box;
    color: ${ge};
    cursor: pointer;
    font: ${D} ${A} / ${E} ${k};
    gap: 4px;
    min-block-size: 32px;
    overflow: visible;
    padding-inline: 10px;
  }

  @supports (grid-template-columns: subgrid) {
    :host {
      display: grid;
      gap: 0;
      grid-template-columns: subgrid;
      padding-inline: unset;
    }
  }

  :host(:hover) {
    background: ${qt};
    color: ${nt};
  }

  :host(:active) {
    background-color: ${gi};
    color: ${at};
  }

  :host(:active) ::slotted([slot='start']) {
    color: ${rc};
  }

  :host(${Fe}) {
    background-color: ${Ie};
    color: ${z};
  }

  :host(${Fe}) ::slotted([slot='start']),
  :host(${Fe}) ::slotted([slot='end']) {
    color: ${z};
  }

  :host(:focus-visible) {
    border-radius: ${S};
    outline: 2px solid ${G};
  }

  :host(:not([role='menuitemcheckbox']):not([role='menuitemradio'])) .indicator,
  :host(:not([role='menuitemcheckbox']):not([role='menuitemradio'])) ::slotted([slot='indicator']),
  :host(:not(${pu})) .submenu-glyph,
  :host(:not(${pu})) ::slotted([slot='submenu-glyph']) {
    display: none;
  }

  :host(:not(${I})) .indicator,
  :host(:not(${I})) ::slotted([slot='indicator']) {
    visibility: hidden;
  }

  .indicator,
  ::slotted([slot='indicator']),
  ::slotted([slot='start']),
  ::slotted([slot='end']),
  .submenu-glyph,
  ::slotted([slot='submenu-glyph']) {
    margin-inline: ${W};
  }

  ::slotted([slot='end']) {
    color: ${j};
    font: ${D} ${H} / ${L} ${k};
    white-space: nowrap;
  }

  .indicator,
  ::slotted([slot='indicator']) {
    grid-column: 2 / span 1;
    width: 20px;
  }

  ::slotted([slot='start']) {
    display: inline-flex;
    grid-column: 3 / span 1;
  }

  .content {
    flex-grow: 1;
    grid-column: 4 / span 1;
    padding: 0 2px;
    white-space: nowrap;
  }

  ::slotted([slot='end']) {
    grid-column: 5 / span 1;
    justify-self: end;
  }

  .submenu-glyph,
  ::slotted([slot='submenu-glyph']) {
    grid-column: 6 / span 1;
    justify-self: end;
  }

  @layer popover {
    :host {
      anchor-name: --menu-trigger;
      position: relative;
    }

    @position-try --inline-inside {
      inset-inline-start: unset;
      inset-inline-end: anchor(inside);
    }

    ::slotted([popover]) {
      margin: 0;
      max-block-size: var(--menu-max-height, auto);
      position: fixed;
      position-anchor: --menu-trigger;
      inset: unset;
      inset-block-start: anchor(inside);
      inset-inline-start: anchor(outside);
      position-try-fallbacks: --inline-inside, flip-block, flip-block --inline-inside;
      z-index: 1;
    }

    ::slotted([popover]:not(:popover-open)) {
      display: none;
    }

    /* Fallback for no anchor-positioning */
    @supports not (anchor-name: --menu-trigger) {
      ::slotted([popover]) {
        align-self: start;
      }
    }
  }

  @media (forced-colors: active) {
    :host(${Fe}),
    :host(${Fe}) ::slotted([slot='start']),
    :host(${Fe}) ::slotted([slot='end']) {
      color: GrayText;
    }
  }
`;var Jy=m.partial('<svg class="indicator" fill="currentColor" aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path d="M14.05 3.49c.28.3.27.77-.04 1.06l-7.93 7.47A.85.85 0 014.9 12L2.22 9.28a.75.75 0 111.06-1.06l2.24 2.27 7.47-7.04a.75.75 0 011.06.04z" fill="currentColor"></path></svg>'),Qy=m.partial('<svg class="submenu-glyph" fill="currentColor" aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path d="M5.74 3.2a.75.75 0 00-.04 1.06L9.23 8 5.7 11.74a.75.75 0 101.1 1.02l4-4.25a.75.75 0 000-1.02l-4-4.25a.75.75 0 00-1.06-.04z" fill="currentColor"></path></svg>');function ek(o={}){return m`
    <template
      tabindex="0"
      @keydown="${(e,t)=>e.handleMenuItemKeyDown(t.event)}"
      @click="${(e,t)=>e.handleMenuItemClick(t.event)}"
      @mouseover="${(e,t)=>e.handleMouseOver(t.event)}"
      @mouseout="${(e,t)=>e.handleMouseOut(t.event)}"
      @toggle="${(e,t)=>e.handleToggle(t.event)}"
    >
      <slot name="indicator"> ${re(o.indicator)} </slot>
      ${ue(o)}
      <div part="content" class="content">
        <slot></slot>
      </div>
      ${Pe(o)}
      <slot name="submenu-glyph"> ${re(o.submenuGlyph)} </slot>
      <slot name="submenu" ${R({property:"slottedSubmenu"})}></slot>
    </template>
  `}var ua=ek({indicator:Jy,submenuGlyph:Qy});var pa={name:Fm,registry:c.registry,styles:da,template:ua};var Re=class extends v{constructor(){super(...arguments),this.elementInternals=this.attachInternals(),this.role=pe.menuitem,this.checked=!1,this.handleMenuItemKeyDown=e=>{if(e.defaultPrevented)return!1;switch(e.key){case"Enter":case" ":return this.invoke(),!1;case"ArrowRight":return this.disabled||(this.submenu?.togglePopover(!0),this.submenu?.focus()),!1;case"ArrowLeft":return this.parentElement?.hasAttribute("popover")&&(this.parentElement.togglePopover(!1),this.parentElement.parentElement?.focus()),!1}return!0},this.handleMenuItemClick=e=>(e.defaultPrevented||this.disabled||this.invoke(),!1),this.handleMouseOver=e=>(this.disabled||this.submenu?.togglePopover(!0),!1),this.handleMouseOut=e=>(this.contains(document.activeElement)||this.submenu?.togglePopover(!1),!1),this.handleToggle=e=>{e instanceof ToggleEvent&&(e.newState==="open"&&(this.elementInternals.ariaExpanded="true",this.setSubmenuPosition()),e.newState==="closed"&&(this.elementInternals.ariaExpanded="false"),this.submenu?.setAttribute("focusgroup",e.newState==="open"?"menu":"none"))},this.handleSubmenuFocusOut=e=>{e.relatedTarget&&this.submenu?.contains(e.relatedTarget)||this.submenu?.togglePopover(!1)},this.invoke=()=>{if(!this.disabled)switch(this.role){case pe.menuitemcheckbox:this.checked=!this.checked;break;case pe.menuitem:if(this.submenu){this.submenu.togglePopover(!0),this.submenu.focus();break}this.$emit("change");break;case pe.menuitemradio:this.checked||(this.checked=!0);break}},this.setSubmenuPosition=()=>{if(!CSS.supports("anchor-name","--anchor")&&this.submenu){let e=this.getBoundingClientRect(),t=this.submenu.getBoundingClientRect(),r=getComputedStyle(this).direction==="ltr"?"right":"left";if(e.width+t.width>window.innerWidth*.75){this.submenu.style.translate="0 -100%";return}if(e[r]+t.width>window.innerWidth){this.submenu.style.translate="-100% 0";return}this.submenu.style.translate=`${e.width-8}px 0`}}}disabledChanged(e,t){this.elementInternals.ariaDisabled=t?`${t}`:null,T(this.elementInternals,"disabled",t)}roleChanged(e,t){this.elementInternals.role=t??pe.menuitem}checkedChanged(e,t){let r=this.role!==pe.menuitem;this.elementInternals.ariaChecked=r?`${!!t}`:null,T(this.elementInternals,"checked",r?t:!1),this.$fastController.isConnected&&this.$emit("change",t,{bubbles:!0})}slottedSubmenuChanged(e,t){this.submenu?.removeEventListener("toggle",this.handleToggle),this.submenu?.removeEventListener("focusout",this.handleSubmenuFocusOut),t.length?(this.submenu=t[0],this.submenu.toggleAttribute("popover",!0),this.submenu.setAttribute("focusgroup","none"),this.submenu.addEventListener("toggle",this.handleToggle),this.submenu.addEventListener("focusout",this.handleSubmenuFocusOut),this.elementInternals.ariaHasPopup="menu",T(this.elementInternals,"submenu",!0)):(this.elementInternals.ariaHasPopup=null,T(this.elementInternals,"submenu",!1))}connectedCallback(){super.connectedCallback(),this.elementInternals.role=this.role??pe.menuitem,this.elementInternals.ariaChecked=this.role!==pe.menuitem?`${!!this.checked}`:null,Ce(this)}};a([l({mode:"boolean"})],Re.prototype,"disabled",void 0);a([l],Re.prototype,"role",void 0);a([l({mode:"boolean"})],Re.prototype,"checked",void 0);a([l({mode:"boolean"})],Re.prototype,"hidden",void 0);a([f],Re.prototype,"slottedSubmenu",void 0);a([f],Re.prototype,"submenu",void 0);Le(Re,xe);Re.define(pa);var Am=`${c.prefix}-menu-list`;var ha=p`
  ${x("grid")}

  :host {
    contain: layout style;
    block-size: auto;
    max-inline-size: 300px;
    min-inline-size: 160px;
    inline-size: auto;
    background-color: ${w};
    border: 1px solid ${_};
    border-radius: ${S};
    box-shadow: ${er};
    grid-template-columns: 10px max-content max-content minmax(0, 1fr) max-content max-content 10px;
    gap: 2px 0;
    padding: 4px;
  }

  ::slotted(*) {
    grid-column: 1 / -1;
  }
`;function tk(){return m`
    <template focusgroup="menu">
      <slot ${R("items")}></slot>
    </template>
  `}var ma=tk();var ga={name:Am,registry:c.registry,styles:ha,template:ma};var Yr={INFERRED_ROLE:"data-fg-ir",ITEM:"data-fg-item",AUTHOR_TABINDEX:"data-fg-ati",SEGMENT:"data-fg-seg",SEGMENT_START:"data-fg-segs"},co={TOOLBAR:"toolbar",TABLIST:"tablist",RADIOGROUP:"radiogroup",LISTBOX:"listbox",MENU:"menu",MENUBAR:"menubar",NONE:"none"},B2=[co.TOOLBAR,co.TABLIST,co.RADIOGROUP,co.LISTBOX,co.MENU,co.MENUBAR,co.NONE];function cl(o,e){return o.contains(e)}function Im(){return"focusgroup"in(globalThis?.HTMLElement?.prototype??{})||"focusGroup"in(globalThis?.HTMLElement?.prototype??{})}function zm(o,e,t){let r="forward",i="backward",n="block",s="inline";if(ok(o.composedPath()[0]))return o.key==="Tab"?o.shiftKey?i:r:null;if(o.shiftKey||o.ctrlKey||o.metaKey)return null;let{writingMode:d,direction:h}=window.getComputedStyle(e),g=!d.startsWith("horizontal-"),u=h==="rtl",B=g?n:s,M=g?s:n,O=g?d.endsWith("-rl")!==u:u,Z=g&&u,Ge={ArrowUp:{axis:M,dir:Z?r:i},ArrowDown:{axis:M,dir:Z?i:r},ArrowLeft:{axis:B,dir:O?r:i},ArrowRight:{axis:B,dir:O?i:r},Home:{dir:"start"},End:{dir:"end"}}[o.key];return!Ge||t&&Ge.axis&&Ge.axis!==t?null:Ge.dir}function ok(o){return o?.nodeType===Node.ELEMENT_NODE&&(["INPUT","TEXTAREA","SELECT"].includes(o.nodeName)&&!["checkbox","radio"].includes(o.getAttribute("type"))||o.isContentEditable||["AUDIO","VIDEO"].includes(o.nodeName)&&o.hasAttribute("controls")||["IFRAME","OBJECT"].includes(o.nodeName))}globalThis.__FOCUSGROUP_POLYFILL__??={o:new Set,b:!1};var Dm=globalThis.__FOCUSGROUP_POLYFILL__;var rk=Dm.o;function dl(){for(let o of rk)o.takeRecords()}var uo=class{#t;#e;#i=null;#p=void 0;#c=!1;#s=!0;#r;#o=null;#n=!1;#l=null;#h=new AbortController;#d;#u;constructor(o,e,t={}){if(Im()||!o)return;this.#t=o,this.#e=e,this.#d=t.decorateOwner,this.#u=t.decorateItem,this.#m(t.definition),this.#d?.(this.#t,this.#i),this.#g();let r={signal:this.#h.signal};this.#t.addEventListener("keydown",this.#x.bind(this),r),this.#t.addEventListener("focusin",this.#y.bind(this),r),this.#t.addEventListener("focusout",this.#k.bind(this),r)}disconnect(){this.#a(),this.#h.abort(),this.#e?.disconnect?.(),this.#t=null}update(o={}){if(this.#t){if(o.definition!==void 0&&(this.#m(o.definition),this.#d?.(this.#t,this.#i)),o.authorTabindexChanges)for(let e of o.authorTabindexChanges)e.setAttribute(Yr.AUTHOR_TABINDEX,e.getAttribute("tabindex")??"none");this.#f(),this.#g()}}#m(o){this.#i=o?.behavior??null,this.#c=o?.wrap??!1,this.#p=o?.axis,this.#s=o?.memory??!0,this.#s||(this.#o=null)}#g(){if(!this.#i||this.#i===co.NONE){this.#f();return}this.#e.decorate?.();for(let{element:e,segmentBoundary:t}of this.#e.items())this.#u?.(e,this.#i),e.setAttribute(Yr.AUTHOR_TABINDEX,e.getAttribute("tabindex")??"none"),e.tabIndex=t?0:-1;(!this.#o?.isConnected||!(this.#e.isItem?.(this.#o)??this.#e.contains(this.#o)))&&(this.#o=null);let o=this.#o??this.#e.start??this.#e.first?.()??null;o&&(o.tabIndex=0,this.#r=o,this.#a(),this.#b(o)),this.#e.flush?.()}#f(){this.#a();let o=!1;for(let{element:e}of this.#e.items()){o=!0,this.#u?.(e,null);let t=e.getAttribute(Yr.AUTHOR_TABINDEX);t&&(t==="none"?e.removeAttribute("tabindex"):e.setAttribute("tabindex",t),e.removeAttribute(Yr.AUTHOR_TABINDEX))}this.#e.undecorate?.(),o&&this.#e.flush?.()}#x(o){let e=o.composedPath()[0];if(o.defaultPrevented||e===this.#t||!this.#e.contains(e))return;let t;switch(zm(o,e,this.#p)){case"start":t=this.#e.first();break;case"end":t=this.#e.last();break;case"forward":t=this.#e.next(e),!t&&this.#c&&(t=this.#e.first());break;case"backward":t=this.#e.previous(e),!t&&this.#c&&(t=this.#e.last());break}t&&t!==e&&(this.#v(e,t,!0),this.#o=t,o.preventDefault())}#y(o){let e=o.composedPath()[0];if(e===this.#t&&this.#n&&(!o.relatedTarget||!cl(this.#t,o.relatedTarget))){let r=this.#o||this.#r;this.#a(),r&&r.focus(),o.stopPropagation();return}if(!this.#e.contains(e))return;this.#n&&this.#a();let t=this.#o;if(this.#o=e,t!==e&&e.tabIndex<0){let r=t??this.#r;r&&this.#v(r,e)}}#k(o){if(!o.relatedTarget||!cl(this.#t,o.relatedTarget)){let r=this.#s?this.#o||this.#r:this.#r;r&&this.#b(r)}if(o.relatedTarget&&cl(this.#t,o.relatedTarget)||this.#s||!this.#r)return;let e=this.#o;this.#o=null;let t=this.#e.start??this.#e.first?.()??null;if(e!==this.#r||t!==this.#r){for(let{element:r,segmentBoundary:i}of this.#e.items())r.tabIndex=i?0:-1;t&&(t.tabIndex=0,this.#r=t),this.#e.flush?.()}}#b(o){let e=(o.assignedSlot??o).getRootNode(),t=e instanceof ShadowRoot&&e.host.hasAttribute(Yr.AUTHOR_TABINDEX);this.#n||!t||(this.#l=this.#t.getAttribute("tabindex"),this.#t.tabIndex=0,this.#n=!0,dl())}#a(){this.#n&&(this.#l!==null?this.#t.setAttribute("tabindex",this.#l):this.#t.removeAttribute("tabindex"),this.#n=!1,this.#l=null,this.#e.flush?.(),dl())}#v(o,e,t=!1){e.tabIndex=0,t&&e.focus(),o.tabIndex=this.#e.sameSegment?.(o,e)??!0?-1:0,this.#a(),dl()}};var _t=class{constructor(e,t){this.getItems=e,this.getStart=t}get start(){return this.getStart?.()??null}first(){return this.getItems()[0]??null}last(){let e=this.getItems();return e[e.length-1]??null}next(e){let t=this.getItems(),r=t.indexOf(e);return r===-1?null:t[r+1]??null}previous(e){let t=this.getItems(),r=t.indexOf(e);return r<=0?null:t[r-1]??null}*items(){for(let e of this.getItems())yield{element:e}}contains(e){return this.getItems().includes(e)}};var Lo=class o extends v{itemsChanged(e,t){this.$fastController.isConnected&&this.menuChildren!==void 0&&this.setItems()}static{this.focusableElementRoles=pe}constructor(){super(),this.elementInternals=this.attachInternals(),this.isNestedMenu=()=>this.parentElement!==null&&fl(this.parentElement)&&this.parentElement.getAttribute("role")==="menuitem",this.changedMenuItemHandler=e=>{if(this.menuChildren===void 0)return;let t=e.target,r=this.menuChildren.indexOf(t);if(r!==-1&&t.role==="menuitemradio"&&t.checked===!0){for(let n=r-1;n>=0;--n){let s=this.menuChildren[n],d=s.role;if(d===pe.menuitemradio&&(s.checked=!1),d==="separator")break}let i=this.menuChildren.length-1;for(let n=r+1;n<=i;++n){let s=this.menuChildren[n],d=s.role;if(d===pe.menuitemradio&&(s.checked=!1),d==="separator")break}}},this.elementInternals.role="menu"}connectedCallback(){super.connectedCallback(),!this.slot&&this.isNestedMenu()&&(this.slot="submenu"),P.enqueue(()=>{this.setItems()}),this.addEventListener("change",this.changedMenuItemHandler)}disconnectedCallback(){super.disconnectedCallback(),Array.from(this.children).forEach(e=>{y.getNotifier(e).unsubscribe(this,"hidden")}),this.menuChildren=void 0,this.removeEventListener("change",this.changedMenuItemHandler)}focus(){P.enqueue(()=>{this.menuItems?.find(e=>!e.disabled)?.focus()})}setItems(){let e=Array.from(this.children);e.forEach(t=>{y.getNotifier(t).subscribe(this,"hidden")}),this.menuChildren=e.filter(t=>!t.hasAttribute("hidden")),this.menuItems=this.menuChildren?.filter(this.isMenuItemElement)}handleChange(e,t){t==="hidden"&&this.setItems()}isMenuItemElement(e){return Cm(e)||fl(e)&&!!e.role&&e.role in o.focusableElementRoles}};a([f],Lo.prototype,"items",void 0);var br=class extends Lo{disconnectedCallback(){this.fg?.disconnect(),super.disconnectedCallback()}setItems(){super.setItems(),this.fgItems??=new _t(()=>this.menuItems?.filter(e=>!e.hidden)??[]),this.fg?this.fg.update():this.fg=new uo(this,this.fgItems,{definition:{behavior:"menu",axis:"block",wrap:!0}})}};br.define(ga);var Em=`${c.prefix}-menu`;var fa=p`
  ${x("inline-block")}

  ::slotted([slot='trigger']) {
    anchor-name: --menu-trigger;
  }

  ::slotted([popover]) {
    margin: 0;
    max-height: var(--menu-max-height, auto);
    position-anchor: --menu-trigger;
    inset: unset;
    inset-block-start: anchor(outside);
    inset-inline-start: anchor(self-start);
    position-try-fallbacks: flip-block, flip-inline, flip-block flip-inline;
    position: fixed;
    z-index: 1;
  }

  :host([split]) ::slotted([popover]) {
    inset-inline-start: unset;
    inset-inline-end: anchor(self-end);
  }

  ::slotted([popover]:not(:popover-open)) {
    display: none;
  }

  :host([split]) {
    display: inline-flex;
  }

  :host([split]) ::slotted([slot='primary-action']) {
    border-inline-end: ${N} solid ${ve};
    border-start-end-radius: 0;
    border-end-end-radius: 0;
  }

  /* Keeps focus visible visuals above trigger slot*/
  :host([split]) ::slotted([slot='primary-action']:focus-visible) {
    z-index: 1;
  }

  :host([split]) ::slotted([slot='primary-action'][appearance='primary']) {
    border-inline-end: ${N} solid white;
  }

  :host([split]) ::slotted([slot='trigger']) {
    border-inline-start: 0;
    border-start-start-radius: 0;
    border-end-start-radius: 0;
  }
`;function ik(){return m`
    <template @keydown="${(o,e)=>o.menuKeydownHandler(e.event)}">
      <slot name="primary-action" ${F("primaryAction")}></slot>
      <slot name="trigger" ${R({property:"slottedTriggers",filter:Dt()})}></slot>
      <slot ${R({property:"slottedMenuList",filter:Dt()})}></slot>
    </template>
  `}var ba=ik();var va={name:Em,registry:c.registry,styles:fa,template:ba};var rt=class extends v{constructor(){super(...arguments),this._open=!1,this.toggleMenu=()=>{this._menuList?.togglePopover(!this._open)},this.closeMenu=e=>{e?.target instanceof Re&&(e.target.getAttribute("role")===pe.menuitemcheckbox||e.target.getAttribute("role")===pe.menuitemradio)||(this._menuList?.togglePopover(!1),this.closeOnScroll&&document.removeEventListener("scroll",this.closeMenu))},this.openMenu=e=>{this._menuList?.togglePopover(!0),e&&this.openOnContext&&e.preventDefault(),this.closeOnScroll&&document.addEventListener("scroll",this.closeMenu)},this.toggleHandler=e=>{if(e.type==="toggle"&&e.newState){let t=e.newState==="open";this._trigger?.setAttribute("aria-expanded",`${t}`),this._menuList?.setAttribute("focusgroup",t?"menu":"none"),this._open=t,this._open&&this.focusMenuList()}},this.triggerKeydownHandler=e=>{if(e.defaultPrevented)return;switch(e.key){case" ":case"Enter":e.preventDefault(),this.toggleMenu();break;default:return!0}},this.documentClickHandler=e=>{e.composedPath().some(t=>t===this._trigger||t===this._menuList)||this.closeMenu()}}slottedMenuListChanged(e,t){this._menuListAbortController?.abort(),t?.length&&(this._menuList=t[0],this._menuList.popover=this.openOnContext?"manual":"",this.addMenuListListeners())}slottedTriggersChanged(e,t){if(this._triggerAbortController?.abort(),t?.length){let r=t[0];this._trigger=r,this._trigger?.isConnected&&(this._trigger.setAttribute("aria-haspopup","true"),this._trigger.setAttribute("aria-expanded",`${this._open}`),this.addTriggerListeners())}}connectedCallback(){super.connectedCallback(),this.setComponent()}disconnectedCallback(){super.disconnectedCallback(),this._triggerAbortController?.abort(),this._menuListAbortController?.abort()}setComponent(){}focusMenuList(){P.enqueue(()=>{this._menuList.focus()})}focusTrigger(){P.enqueue(()=>{this._trigger.focus()})}openOnHoverChanged(e,t){this._trigger&&(this._triggerAbortController?.abort(),this.addTriggerListeners())}persistOnItemClickChanged(e,t){this._menuList&&(this._menuListAbortController?.abort(),this.addMenuListListeners())}openOnContextChanged(e,t){t?this._menuList?.setAttribute("popover","manual"):this._menuList?.setAttribute("popover",""),this._trigger&&(this._triggerAbortController?.abort(),this.addTriggerListeners())}closeOnScrollChanged(e,t){t?document.addEventListener("scroll",this.closeMenu):document.removeEventListener("scroll",this.closeMenu)}addTriggerListeners(){this._triggerAbortController=new AbortController;let{signal:e}=this._triggerAbortController;this._trigger?.addEventListener("keydown",this.triggerKeydownHandler,{signal:e}),this.openOnHover?this._trigger?.addEventListener("mouseover",this.openMenu,{signal:e}):this.openOnContext?(this._trigger?.addEventListener("contextmenu",this.openMenu,{signal:e}),document.addEventListener("click",this.documentClickHandler,{signal:e})):this._trigger?.addEventListener("click",this.toggleMenu,{signal:e})}addMenuListListeners(){this._menuListAbortController=new AbortController;let{signal:e}=this._menuListAbortController;this._menuList?.addEventListener("toggle",this.toggleHandler,{signal:e}),this.persistOnItemClick||this._menuList?.addEventListener("change",this.closeMenu,{signal:e})}menuKeydownHandler(e){if(e.defaultPrevented)return;switch(e.key){case"Escape":e.preventDefault(),this._open&&(this.closeMenu(),this.focusTrigger());break;case"Tab":if(this._open&&this.closeMenu(),e.shiftKey&&e.composedPath()[0]!==this._trigger&&e.composedPath()[0].assignedSlot!==this.primaryAction)this.focusTrigger();else if(e.shiftKey)return!0;default:return!0}}};a([l({attribute:"open-on-hover",mode:"boolean"})],rt.prototype,"openOnHover",void 0);a([l({attribute:"open-on-context",mode:"boolean"})],rt.prototype,"openOnContext",void 0);a([l({attribute:"close-on-scroll",mode:"boolean"})],rt.prototype,"closeOnScroll",void 0);a([l({attribute:"persist-on-item-click",mode:"boolean"})],rt.prototype,"persistOnItemClick",void 0);a([f],rt.prototype,"slottedMenuList",void 0);a([f],rt.prototype,"slottedTriggers",void 0);a([f],rt.prototype,"primaryAction",void 0);rt.define(va);var Hu={multiline:"multiline",singleline:"singleline"},Mu={rounded:"rounded",square:"square"},Lu={success:"success",warning:"warning",error:"error",info:"info"},Hm=`${c.prefix}-message-bar`;var xa=p`
  :host {
    display: grid;
    box-sizing: border-box;
    font-family: ${k};
    font-size: ${H};
    line-height: ${L};
    width: 100%;
    background: ${Ht};
    color: ${j};
    border: 1px solid ${ve};
    padding-inline: ${q};
    border-radius: ${S};
    min-height: 36px;
    align-items: center;
    grid-template: 'icon body actions dismiss' / auto 1fr auto auto;
    contain: layout style paint;
  }

  :host([shape='square']) {
    border-radius: 0;
  }

  :host([intent='success']) {
    background-color: ${Fi};
    border-color: ${kc};
  }

  :host([intent='warning']) {
    background-color: ${Ii};
    border-color: ${Di};
  }

  :host([intent='error']) {
    background-color: ${Ti};
    border-color: ${Ci};
  }

  :host([layout='multiline']) {
    grid-template-areas:
      'icon body dismiss'
      'actions actions actions';
    grid-template-columns: auto 1fr auto;
    grid-template-rows: auto auto 1fr;
    padding-block: ${tr};
    padding-inline: ${q};
  }

  .content {
    grid-area: body;
    padding-block: ${tr};
    padding-inline: 0;
  }

  :host([layout='multiline']) .content {
    padding: 0;
  }

  ::slotted([slot='icon']) {
    display: flex;
    grid-area: icon;
    flex-direction: column;
    align-items: center;
    color: ${j};
    margin-inline-end: ${Be};
  }

  :host([layout='multiline']) ::slotted([slot='icon']) {
    align-items: start;
    height: 100%;
  }

  ::slotted([slot='dismiss']) {
    grid-area: dismiss;
  }

  .actions {
    grid-area: actions;
    display: flex;
    justify-self: end;
    margin-inline-end: ${Be};
    gap: ${Be};
  }

  :host([layout='multiline']) .actions {
    margin-block-start: ${tr};
    margin-inline-end: 0;
  }

  :host([layout='multiline']) ::slotted([slot='dismiss']) {
    align-items: start;
    height: 100%;
  }

  ::slotted(*) {
    font-size: inherit;
  }
`;function nk(){return m`
    <slot name="icon"></slot>
    <div class="content">
      <slot></slot>
    </div>
    <div class="actions">
      <slot name="actions"></slot>
    </div>
    <slot name="dismiss"></slot>
  `}var ya=nk();var ka={name:Hm,registry:c.registry,styles:xa,template:ya};var vr=class extends v{constructor(){super(),this.elementInternals=this.attachInternals(),this.dismissMessageBar=()=>{this.$emit("dismiss",{})},this.elementInternals.role="status"}};vr.define(ka);var Sa=p`
  ${x("inline-grid")}

  :host {
    -webkit-tap-highlight-color: transparent;
    ${Gr}
    align-items: center;
    background-color: ${w};
    border-radius: ${S};
    box-sizing: border-box;
    color: ${ge};
    column-gap: ${X};
    cursor: pointer;
    grid-template-areas: 'indicator start content';
    grid-template-columns: auto auto 1fr;
    min-height: 32px;
    padding: ${ae};
    text-align: start;
  }

  .content {
    grid-area: content;
    line-height: 1;
  }

  ::slotted([slot='start']) {
    grid-area: start;
  }

  :host(:hover) {
    background-color: ${qt};
    color: ${nt};
  }

  :host(:active) {
    background-color: ${Ko};
    color: ${at};
  }

  :host(${$}) {
    background-color: ${w};
    color: ${z};
    cursor: default;
  }

  .checkmark-16-filled {
    fill: currentColor;
    width: 16px;
  }

  slot[name='checked-indicator'] > *,
  ::slotted([slot='checked-indicator']) {
    aspect-ratio: 1;
    flex: 0 0 auto;
    grid-area: indicator;
    visibility: hidden;
  }

  :host(${il}) :is(slot[name='checked-indicator'] > *, ::slotted([slot='checked-indicator'])) {
    visibility: visible;
  }

  :host(${ar}) .checkmark-16-filled,
  :host(:not(${ar})) .checkmark-12-regular {
    display: none;
  }

  :host(${ar}) .checkmark-12-regular {
    background-color: ${w};
    border-radius: ${fe};
    border: ${N} solid ${be};
    box-sizing: border-box;
    cursor: pointer;
    fill: transparent;
    position: relative;
    visibility: visible;
    width: 16px;
  }

  :host(${ar}${il}) .checkmark-12-regular {
    background-color: ${Ye};
    border-color: ${$e};
    fill: ${We};
  }

  :host(${$}${ar}) .checkmark-12-regular {
    border-color: ${de};
  }

  :host(${$}${ar}${il}) .checkmark-12-regular {
    background-color: ${Ie};
  }

  :host([active]) {
    border: ${oe} solid ${G};
  }

  @supports (selector(:host(:has(*)))) {
    :host(:has([slot='start']:not([size='16']))) {
      column-gap: ${ae};
    }
  }

  :host(${Hh}) {
    column-gap: ${ae};
    grid-template-areas:
      'indicator start content'
      'indicator start description';
  }

  ::slotted([slot='description']) {
    color: ${j};
    grid-area: description;
    ${Xr}
  }

  @media (forced-colors: active) {
    :host(${$}) {
      color: GrayText;
    }
  }
`;var ak=m.partial(`
  <svg aria-hidden="true" class="checkmark-16-filled" viewBox="0 0 16 16">
    <path
      d="M14.046 3.486a.75.75 0 0 1-.032 1.06l-7.93 7.474a.85.85 0 0 1-1.188-.022l-2.68-2.72a.75.75 0 1 1 1.068-1.053l2.234 2.267l7.468-7.038a.75.75 0 0 1 1.06.032"
    />
  </svg>
  <svg aria-hidden="true" class="checkmark-12-regular" viewBox="0 0 12 12">
    <path
      d="M9.854 3.146a.5.5 0 0 1 0 .708l-4.5 4.5a.5.5 0 0 1-.708 0l-2-2a.5.5 0 1 1 .708-.708L5 7.293l4.146-4.147a.5.5 0 0 1 .708 0"
    />
  </svg>
`);function sk(o={}){return m`
    <slot name="checked-indicator">${re(o.checkedIndicator)}</slot>
    ${ue(o)}
    <div class="content" part="content">
      <slot ${R({property:"freeformOutputs",filter:Dt("output")})}></slot>
    </div>
    <div class="description" part="description">
      <slot name="description" ${R("descriptionSlot")}></slot>
    </div>
  `}var $a=sk({checkedIndicator:ak});var Ba={name:Sm,registry:c.registry,styles:Sa,template:$a};var ke=class extends v{currentSelectedChanged(e,t){this.selected=!!t}defaultSelectedChanged(e,t){this.selected=!!t}descriptionSlotChanged(e,t){T(this.elementInternals,"description",!!t?.length)}disabledChanged(e,t){this.elementInternals.ariaDisabled=this.disabled?"true":"false",T(this.elementInternals,"disabled",this.disabled),this.setFormValue(!this.disabled&&this.selected?this.value:null)}disabledAttributeChanged(e,t){this.disabled=!!t}initialValueChanged(e,t){this._value=t}multipleChanged(e,t){T(this.elementInternals,"multiple",t),this.selected=!1}get form(){return this.elementInternals.form}static{this.formAssociated=!0}get labels(){return Object.freeze(Array.from(this.elementInternals.labels))}get selected(){return y.track(this,"selected"),!!this.currentSelected}set selected(e){this.currentSelected=e,P.enqueue(()=>{this.elementInternals&&(this.setFormValue(e?this.value:null),this.elementInternals.ariaSelected=e?"true":"false",T(this.elementInternals,"selected",e))}),y.notify(this,"selected")}get text(){return this.freeform?this.value.replace(/\s+/g," ").trim():(this.textAttribute??this.textContent)?.replace(/\s+/g," ").trim()??""}get value(){return y.track(this,"value"),this._value??this.text}set value(e){this._value=e,this.$fastController.isConnected&&(this.setFormValue(this.selected?e:null),this.freeformOutputs?.forEach(t=>{t.value=e}),y.notify(this,"value"))}connectedCallback(){super.connectedCallback(),this.freeform&&(this.value="",this.hidden=!0,this.selected=!1)}constructor(){super(),this.id=Ee("option-"),this.initialValue="",this.multiple=!1,this.elementInternals=this.attachInternals(),this._value=this.initialValue,this.elementInternals.role="option"}setFormValue(e,t){if(this.disabled){this.elementInternals.setFormValue(null);return}this.elementInternals.setFormValue(e,e??t)}toggleSelected(e=!this.selected){this.selected=e}};a([l({attribute:"current-selected",mode:"boolean"})],ke.prototype,"currentSelected",void 0);a([l({attribute:"selected",mode:"boolean"})],ke.prototype,"defaultSelected",void 0);a([f],ke.prototype,"descriptionSlot",void 0);a([f],ke.prototype,"disabled",void 0);a([l({attribute:"disabled",mode:"boolean"})],ke.prototype,"disabledAttribute",void 0);a([l({attribute:"form"})],ke.prototype,"formAttribute",void 0);a([l({mode:"boolean"})],ke.prototype,"freeform",void 0);a([l({attribute:"id"})],ke.prototype,"id",void 0);a([l({attribute:"value",mode:"fromView"})],ke.prototype,"initialValue",void 0);a([f],ke.prototype,"multiple",void 0);a([l],ke.prototype,"name",void 0);a([f],ke.prototype,"start",void 0);a([l({attribute:"text",mode:"fromView"})],ke.prototype,"textAttribute",void 0);ke.define(Ba);var Ou={medium:"medium",large:"large"},Ru={rounded:"rounded",square:"square"},_u={success:"success",warning:"warning",error:"error"},Mm=`${c.prefix}-progress-bar`;var wa=p`
  ${x("block")}

  :host {
    width: 100%;
    height: 2px;
    overflow-x: hidden;
    background-color: ${Ut};
    border-radius: ${S};
    contain: content;

    @supports (width: attr(value type(<number>))) {
      --max: attr(max type(<number>), 100);
      --min: attr(min type(<number>), 0);
      --value: attr(value type(<number>), 0);
      --indicator-width: clamp(0%, calc((var(--value) - var(--min)) / (var(--max) - var(--min)) * 100%), 100%);
    }
  }

  :host([thickness='large']) {
    height: 4px;
  }

  :host([shape='square']) {
    border-radius: ${Jt};
  }

  .indicator {
    background-color: ${Ye};
    border-radius: inherit;
    height: 100%;
  }

  :host([value]) .indicator {
    transition: all 0.2s ease-in-out;

    @supports (width: attr(value type(<number>))) {
      width: var(--indicator-width);
    }
  }

  :host(:not([value])) .indicator {
    position: relative;
    width: 33%;
    background-image: linear-gradient(
      to right,
      ${Ut} 0%,
      ${ne} 50%,
      ${Ut} 100%
    );
    animation-name: indeterminate;
    animation-duration: 3s;
    animation-timing-function: linear;
    animation-iteration-count: infinite;
  }

  :host([validation-state='error']) .indicator {
    background-color: ${Pi};
  }

  :host([validation-state='warning']) .indicator {
    background-color: ${zi};
  }

  :host([validation-state='success']) .indicator {
    background-color: ${Ai};
  }

  @layer animations {
    /* Disable animations for reduced motion */
    @media (prefers-reduced-motion: no-preference) {
      :host([value]) {
        transition: none;
      }
      :host(:not([value])) .indicator {
        animation-duration: 0.01ms;
        animation-iteration-count: 1;
      }
    }
  }

  @keyframes indeterminate {
    0% {
      inset-inline-start: -33%;
    }
    100% {
      inset-inline-start: 100%;
    }
  }

  @media (forced-colors: active) {
    :host {
      background-color: CanvasText;
    }
    .indicator,
    :host(:is([validation-state='success'], [validation-state='warning'], [validation-state='error'])) .indicator {
      background-color: Highlight;
    }
  }
`;function lk(){return m` <div class="indicator" part="indicator" ${F("indicator")}></div> `}var Na=lk();var Ta={name:Mm,registry:c.registry,styles:wa,template:Na};var Ft=class extends v{indicatorChanged(){this.setIndicatorWidth()}valueChanged(e,t){this.elementInternals&&(this.elementInternals.ariaValueNow=typeof t=="number"?`${t}`:null),this.setIndicatorWidth()}minChanged(e,t){this.elementInternals&&(this.elementInternals.ariaValueMin=typeof t=="number"?`${t}`:null),this.setIndicatorWidth()}maxChanged(e,t){this.elementInternals&&(this.elementInternals.ariaValueMax=typeof t=="number"?`${t}`:null),this.setIndicatorWidth()}constructor(){super(),this.elementInternals=this.attachInternals(),this.elementInternals.role="progressbar"}setIndicatorWidth(){CSS.supports("width: attr(value type(<number>))")||P.enqueue(()=>{if(typeof this.value!="number"){this.indicator?.style.removeProperty("width");return}let e=this.min??0,t=this.max??100,r=this.value??0,i=t-e,n=i===0?0:Math.fround((r-e)/i*100);this.indicator?.style.setProperty("width",`${n}%`)})}};a([f],Ft.prototype,"indicator",void 0);a([l({converter:Q})],Ft.prototype,"value",void 0);a([l({converter:Q})],Ft.prototype,"min",void 0);a([l({converter:Q})],Ft.prototype,"max",void 0);var xr=class extends Ft{};xr.define(Ta);var Zr=ye,Lm=`${c.prefix}-radio-group`;var Pa=p`
  ${x("flex")}

  :host {
    -webkit-tap-highlight-color: transparent;
    cursor: pointer;
    gap: ${or};
  }

  :host([orientation='vertical']) {
    flex-direction: column;
    justify-content: flex-start;
  }

  :host([orientation='horizontal']) {
    flex-direction: row;
  }

  ::slotted(*) {
    color: ${j};
  }

  ::slotted(:hover) {
    color: ${ge};
  }

  ::slotted(:active) {
    color: ${C};
  }

  ::slotted(${Fe}) {
    color: ${z};
  }

  ::slotted(${I}) {
    color: ${C};
  }

  :host([slot='input']) {
    margin: ${se} ${Be};
  }
`;function ck(){return m`
    <template
      focusgroup="radiogroup wrap"
      @disabled="${(o,e)=>o.disabledRadioHandler(e.event)}"
      @change="${(o,e)=>o.changeHandler(e.event)}"
      @click="${(o,e)=>o.clickHandler(e.event)}"
      @focusin="${(o,e)=>o.focusinHandler(e.event)}"
      @keydown="${(o,e)=>o.keydownHandler(e.event)}"
    >
      <slot ${R("slottedRadios")}></slot>
    </template>
  `}var Ca=ck();var Fa={name:Lm,registry:c.registry,styles:Pa,template:Ca};function Om(o,e="-radio"){return Ts(e)(o)}var Rm=`${c.prefix}-radio`;var je=class extends v{checkedIndexChanged(e,t){this.enabledRadios&&this.checkRadio(t)}disabledChanged(e,t){this.radios&&(this.checkedIndex=-1,this.radios?.forEach(r=>{r.disabled=!!r.disabledAttribute||!!this.disabled}))}initialValueChanged(e,t){this.value=t??""}nameChanged(e,t){this.isConnected&&t&&this.radios?.forEach(r=>{r.name=this.name})}orientationChanged(e,t){this.elementInternals.ariaOrientation=this.orientation??Zr.horizontal}radiosChanged(e,t){let r=t?.length;if(!r)return;!this.name&&t.every(s=>s.name===t[0].name)&&(this.name=t[0].name);let i=this.enabledRadios.findLastIndex(s=>s.initialChecked);t.forEach((s,d)=>{s.ariaPosInSet=`${d+1}`,s.ariaSetSize=`${r}`,this.initialValue&&!this.dirtyState?s.checked=s.value===this.initialValue:s.checked=d===i,s.name=this.name??s.name,s.disabled=!!this.disabled||!!s.disabledAttribute,s.toggleAttribute("focusgroupstart",s.checked&&!s.disabled)}),!this.dirtyState&&this.initialValue&&(this.value=this.initialValue),(!this.value||this.value&&typeof this.checkedIndex!="number"&&i>=0)&&(this.checkedIndex=i);let n=t.map(s=>s.id).join(" ").trim();n&&this.setAttribute("aria-owns",n)}requiredChanged(e,t){this.elementInternals.ariaRequired=t?"true":null,this.setValidity()}slottedRadiosChanged(e,t){P.enqueue(()=>{this.radios=[...this.querySelectorAll("*")].filter(r=>Om(r))})}get enabledRadios(){return this.disabled?[]:this.radios?.filter(e=>!e.disabled)??[]}static{this.formAssociated=!0}get validationMessage(){if(this.elementInternals.validationMessage)return this.elementInternals.validationMessage;if(this.enabledRadios?.[0]?.validationMessage)return this.enabledRadios[0].validationMessage;if(!this._validationFallbackMessage){let e=document.createElement("input");e.type="radio",e.required=!0,e.checked=!1,this._validationFallbackMessage=e.validationMessage}return this._validationFallbackMessage}get validity(){return this.elementInternals.validity}get value(){return y.notify(this,"value"),this.enabledRadios.find(e=>e.checked)?.value??null}set value(e){let t=this.enabledRadios.findIndex(r=>r.value===e);this.checkedIndex=t,this.$fastController.isConnected&&(this.setFormValue(e),this.setValidity()),y.track(this,"value")}changeHandler(e){if(this===e.target)return!0;this.dirtyState=!0;let t=this.enabledRadios.indexOf(e.target);return this.checkRadio(t),this.radios?.filter(r=>r.disabled)?.forEach(r=>{r.checked=!1}),!0}checkRadio(e=this.checkedIndex,t=!1){let r=this.checkedIndex;this.enabledRadios.forEach((i,n)=>{let s=n===e;i.checked=s,s&&(r=n,t&&i.$emit("change"))}),this.checkedIndex=r,this.setFormValue(this.value),this.setValidity()}checkValidity(){return this.elementInternals.checkValidity()}clickHandler(e){return this===e.target&&this.enabledRadios[Math.max(0,this.checkedIndex)]?.focus(),!0}constructor(){super(),this.isNavigating=!1,this.dirtyState=!1,this.elementInternals=this.attachInternals(),this.elementInternals.role="radiogroup",this.elementInternals.ariaOrientation=this.orientation??Zr.horizontal}focus(){this.enabledRadios[Math.max(0,this.checkedIndex)]?.focus()}formResetCallback(){this.dirtyState=!1,this.checkedIndex=-1,this.setFormValue(this.value),this.setValidity()}focusinHandler(e){if(!this.disabled&&(this.isNavigating||this.value)){this.radios?.forEach(r=>{r.disabled&&r.checked&&(r.checked=!1)});let t=this.enabledRadios.indexOf(e.target);t>-1&&this.checkRadio(t,!0),this.isNavigating=!1}return!0}keydownHandler(e){switch(e.key){case"ArrowUp":case"ArrowDown":case"ArrowLeft":case"ArrowRight":case"Home":case"End":this.isNavigating=!0;break;case" ":this.checkRadio();break}return!0}disabledRadioHandler(e){e.detail===!0&&e.target.checked&&(this.checkedIndex=-1)}reportValidity(){return this.elementInternals.reportValidity()}setFormValue(e,t){this.elementInternals.setFormValue(e,e??t)}setValidity(e,t,r){if(this.$fastController.isConnected){if(!(this.required&&!this.value&&!this.disabled)){this.enabledRadios?.forEach(d=>{d.elementInternals.setValidity({})});return}let n={valueMissing:!0,...e},s=t??this.validationMessage;this.enabledRadios?.forEach((d,h)=>{h===0?d.elementInternals.setValidity(n,s,d):d.elementInternals.setValidity({})})}}};a([f],je.prototype,"checkedIndex",void 0);a([l({attribute:"disabled",mode:"boolean"})],je.prototype,"disabled",void 0);a([l({attribute:"value",mode:"fromView"})],je.prototype,"initialValue",void 0);a([l],je.prototype,"name",void 0);a([l],je.prototype,"orientation",void 0);a([f],je.prototype,"radios",void 0);a([l({mode:"boolean"})],je.prototype,"required",void 0);a([f],je.prototype,"slottedRadios",void 0);var yr=class extends je{disconnectedCallback(){this.fg?.disconnect(),super.disconnectedCallback()}radiosChanged(e,t){super.radiosChanged(e,t),this.fgItems??=new _t(()=>this.enabledRadios?.filter(r=>!r.hidden)??[],()=>this.enabledRadios?.find(r=>r.checked)??null),this.fg?this.fg.update():this.fg=new uo(this,this.fgItems,{definition:{behavior:"radiogroup",axis:void 0,wrap:!0}})}};yr.define(Fa);var Aa=p`
  ${x("inline-flex")}

  :host {
    --size: 16px;
    aspect-ratio: 1;
    background-color: ${w};
    border: ${N} solid ${be};
    border-radius: ${ee};
    box-sizing: border-box;
    position: relative;
    width: var(--size);
  }

  :host([size='large']) {
    --size: 20px;
  }

  .checked-indicator {
    aspect-ratio: 1;
    border-radius: ${ee};
    color: ${We};
    inset: 0;
    margin: auto;
    position: absolute;
    width: calc(var(--size) * 0.625);
  }

  :host(:not([slot='input']))::after {
    content: '' / '';
    position: absolute;
    display: block;
    inset: -8px;
    box-sizing: border-box;
    outline: none;
    border: ${oe} solid ${_};
    border-radius: ${S};
  }

  :host(:not([slot='input']):focus-visible)::after {
    border-color: ${G};
  }

  :host(:hover) {
    border-color: ${Ze};
  }

  :host(${I}) {
    border-color: ${$e};
  }

  :host(${I}) .checked-indicator {
    background-color: ${Ye};
  }

  :host(${I}:hover) .checked-indicator {
    background-color: ${ct};
  }

  :host(:active) {
    border-color: ${Je};
  }

  :host(${I}:active) .checked-indicator {
    background-color: ${dt};
  }

  :host(:focus-visible) {
    outline: none;
  }

  :host(${Fe}) {
    background-color: ${Ie};
    border-color: ${de};
  }

  :host(${I}${Fe}) .checked-indicator {
    background-color: ${de};
  }

  @media (forced-colors: active) {
    :host {
      border-color: FieldText;
    }

    :host(:not([slot='input']:focus-visible))::after {
      border-color: Canvas;
    }

    :host(:not(${Fe}):hover),
    :host(:not([slot='input']):focus-visible)::after {
      border-color: Highlight;
    }

    .checked-indicator {
      color: HighlightText;
    }

    :host(${I}) .checked-indicator {
      background-color: FieldText;
    }

    :host(${I}:not(${Fe}):hover) .checked-indicator {
      background-color: Highlight;
    }

    :host(${Fe}) {
      border-color: GrayText;
      color: GrayText;
    }

    :host(${Fe}${I}) .checked-indicator {
      background-color: GrayText;
    }
  }
`;var dk=m.partial(`
    <span part="checked-indicator" class="checked-indicator" role="presentation"></span>
`);function uk(o={}){return m`
    <template
      @click="${(e,t)=>e.clickHandler(t.event)}"
      @keydown="${(e,t)=>e.keydownHandler(t.event)}"
      @keyup="${(e,t)=>e.keyupHandler(t.event)}"
    >
      <slot name="checked-indicator">${re(o.checkedIndicator)}</slot>
    </template>
  `}var Ia=uk({checkedIndicator:dk});var za={name:Rm,registry:c.registry,styles:Aa,template:Ia};var kr=class extends Ae{constructor(){super(),this.elementInternals.role="radio"}disabledChanged(e,t){super.disabledChanged(e,t),this.$emit("disabled",t,{bubbles:!0})}requiredChanged(){}setFormValue(){}setValidity(){this.elementInternals.setValidity({})}toggleChecked(e=!0){super.toggleChecked(e)}};kr.define(za);var Vu={neutral:"neutral",brand:"brand",marigold:"marigold"},Wu={small:"small",medium:"medium",large:"large"},_m=`${c.prefix}-rating-display`;var pk=CSS.supports("width: attr(value type(<number>))"),Jr={max:"--_attr-max",value:"--_attr-value",maskImageFilled:"--_mask-image-filled",maskImageOutlined:"--_mask-image-outlined"};function Da(o){return o?["data:image/svg+xml",encodeURIComponent(o.replace(/\n/g,"").replace(/\s+/g," "))].join(","):""}var bt=class extends v{iconSlotChanged(){this.handleSlotChange()}maxChanged(){this.setCustomPropertyValue("max")}valueChanged(){this.setCustomPropertyValue("value")}constructor(){super(),this.elementInternals=this.attachInternals(),this.defaultCustomIconViewBox="0 0 20 20",this.elementInternals.role="img",this.numberFormatter=new Intl.NumberFormat}connectedCallback(){super.connectedCallback(),this.setCustomPropertyValue("value"),this.setCustomPropertyValue("max")}get formattedCount(){return this.count?this.numberFormatter.format(this.count):""}handleSlotChange(){let e=this.iconSlot.assignedElements()?.find(t=>t.nodeName.toLowerCase()==="svg");this.renderSlottedIcon(e??null)}renderSlottedIcon(e){if(!e){this.display.style.removeProperty(Jr.maskImageFilled),this.display.style.removeProperty(Jr.maskImageOutlined);return}let t=e.innerHTML,r=e.getAttribute("viewBox")??this.iconViewBox??this.defaultCustomIconViewBox,i=`
            <svg
                viewBox="${r}"
                xmlns="http://www.w3.org/2000/svg"
            >${t}</svg>`,n=`
            <svg
                viewBox="${r}"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                stroke="black"
                stroke-width="2"
            >${t}</svg>`;this.display.style.setProperty(Jr.maskImageFilled,`url(${Da(i)})`),this.display.style.setProperty(Jr.maskImageOutlined,`url(${Da(n)})`)}setCustomPropertyValue(e){requestAnimationFrame(()=>{if(!this.display||pk)return;let t=this[e];typeof t!="number"||Number.isNaN(t)?this.display.style.removeProperty(Jr[e]):this.display.style.setProperty(Jr[e],`${t}`)})}};a([f],bt.prototype,"iconSlot",void 0);a([l({converter:Q})],bt.prototype,"count",void 0);a([l({attribute:"icon-view-box"})],bt.prototype,"iconViewBox",void 0);a([l({converter:Q})],bt.prototype,"max",void 0);a([l({converter:Q})],bt.prototype,"value",void 0);var Vm='<path d="M5.28347 1.54605C5.57692 0.951448 6.42479 0.951449 6.71825 1.54605L7.82997 3.79866L10.3159 4.15988C10.9721 4.25523 11.2341 5.0616 10.7592 5.52443L8.96043 7.27785L9.38507 9.7537C9.49716 10.4072 8.81122 10.9056 8.22431 10.597L6.00086 9.4281L3.7774 10.597C3.19049 10.9056 2.50455 10.4072 2.61664 9.7537L3.04128 7.27784L1.24246 5.52443C0.767651 5.0616 1.02966 4.25523 1.68584 4.15988L4.17174 3.79865L5.28347 1.54605Z" />',Wm=`
<svg viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">${Vm}</svg>
`,jm=`
<svg viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg"
    fill="none" stroke="black" stroke-width="2"
>${Vm}</svg>
`;function hk(){return m`
    <div ${F("display")} class="display" aria-hidden="true"></div>
    <slot name="icon" ${F("iconSlot")} @slotchange="${o=>o.handleSlotChange()}"></slot>
    <slot name="value"><span class="value-label" aria-hidden="true">${o=>o.value}</span></slot>
    <slot name="count"><span class="count-label" aria-hidden="true">${o=>o.formattedCount}</span></slot>
  `}var Ea=hk();var Ha=p`
  ${x("inline-flex")}

  :host {
    --_icon-size: 16px;
    --_icon-gradient-degree: 90deg;
    --_icon-color-value: ${Fc};
    --_icon-color-empty: ${Hi};
    --_default-value: 0;
    --_default-max: 5;
    --_mask-image-filled: url(${Da(Wm)});
    --_mask-image-outlined: url(${Da(jm)});
    --_mask-position-x: left;

    align-items: center;
    color: ${C};
    font-family: ${k};
    font-size: ${H};
    line-height: ${L};
    contain: layout style;
    user-select: none;
  }

  :host(:dir(rtl)) {
    --_icon-gradient-degree: -90deg;
    --_mask-position-x: right;
  }

  :host([size='small']) {
    --_icon-size: 12px;
  }

  :host([size='large']) {
    --_icon-size: 20px;
    font-size: ${A};
    line-height: ${E};
  }

  ::slotted([slot='icon']) {
    display: none;
  }

  :host([color='neutral']) {
    --_icon-color-value: ${C};
    --_icon-color-empty: ${Ut};
  }

  :host([color='brand']) {
    --_icon-color-value: ${So};
    --_icon-color-empty: ${$i};
  }

  @supports (width: attr(value type(<number>))) {
    :host {
      --_attr-value: attr(value type(<number>));
      --_attr-max: attr(max type(<number>));
    }
  }

  :host([compact]) .display {
    --_max: 1;
  }

  .display {
    --_value: max(0, round(var(--_attr-value, var(--_default-value)) * 2) / 2);
    --_max: max(1, var(--_attr-max, var(--_default-max)));
    --_mask-inline-size: calc(var(--_icon-size) + ${W});
    --_icon-gradient-stop-visual-adjustment: 0px;
    --_icon-gradient-stop: calc(
      var(--_mask-inline-size) * var(--_value) - var(--_icon-gradient-stop-visual-adjustment)
    );

    background-image: linear-gradient(
      var(--_icon-gradient-degree),
      var(--_icon-color-value) var(--_icon-gradient-stop),
      var(--_icon-color-empty) calc(var(--_icon-gradient-stop) + 0.5px)
    );
    block-size: var(--_icon-size);
    display: grid;
    inline-size: calc(var(--_max) * var(--_mask-inline-size) - ${W} / 2);
    mask-image: var(--_mask-image-filled);
    mask-repeat: repeat no-repeat;
    mask-size: var(--_mask-inline-size) var(--_icon-size);
    mask-position: var(--_mask-position-x) center;
  }

  .value-label,
  ::slotted([slot='value']) {
    display: block;
    margin-inline-start: ${X};
    font-weight: ${V};
  }

  :host([size='small']) .value-label,
  :host([size='small']) ::slotted([slot='value']) {
    margin-inline-start: ${W};
  }

  :host([size='large']) .value-label,
  :host([size='large']) ::slotted([slot='value']) {
    margin-inline-start: ${ae};
  }

  :host(:not([count])) .count-label {
    display: none;
  }

  .count-label::before,
  ::slotted([slot='count'])::before {
    content: '·';
    margin-inline: ${X};
  }

  :host([size='small']) .count-label::before,
  :host([size='small']) ::slotted([slot='count'])::before {
    margin-inline: ${W};
  }

  :host([size='large']) .count-label::before,
  :host([size='large']) ::slotted([slot='count'])::before {
    margin-inline: ${ae};
  }

  @media (forced-colors: active) {
    .display {
      --_icon-color-value: CanvasText;
      --_icon-color-empty: Canvas;
      --_icon-gradient-stop-visual-adjustment: 0.5px;

      forced-color-adjust: none;
    }

    .display::before {
      background-color: var(--_icon-color-value);
      content: '';
      grid-area: 1 / 1 / -1 / -1;
      mask: inherit;
      mask-image: var(--_mask-image-outlined);
    }
  }
`;var Ma={name:_m,registry:c.registry,styles:Ha,template:Ea};var Sr=class extends bt{};Sr.define(Ma);var ju={small:"small",medium:"medium"},La=ye,Oa={singleValue:"single-value"},Gm=`${c.prefix}-slider`;var Ra=p`
  ${x("inline-grid")}

  :host {
    --thumb-size: 20px;
    --track-margin-inline: calc(var(--thumb-size) / 2);
    --track-size: 4px;
    --track-overhang: calc(var(--track-size) / -2);
    --rail-color: ${Ye};
    --track-color: ${be};
    --slider-direction: 90deg;
    --border-radius: ${S};
    --step-marker-inset: var(--track-overhang) -1px;

    position: relative;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    outline: none;
    user-select: none;
    touch-action: none;
    min-width: 120px;
    min-height: 32px;
    grid-template-rows: 1fr var(--thumb-size) 1fr;
    grid-template-columns: var(--track-margin-inline) 1fr var(--track-margin-inline);
  }

  :host(:hover) {
    --rail-color: ${ct};
  }

  :host(:active) {
    --rail-color: ${dt};
  }

  :host(${$}) {
    --rail-color: ${z};
    --track-color: ${Ie};
  }

  :host(:not(${$})) {
    cursor: pointer;
  }

  :host(:dir(rtl)) {
    --slider-direction: -90deg;
  }

  :host([size='small']) {
    --thumb-size: 16px;
    --track-overhang: -1px;
    --track-size: 2px;
    --border-radius: ${fe};
  }

  :host([orientation='vertical']) {
    --slider-direction: 0deg;
    --step-marker-inset: -1px var(--track-overhang);
    min-height: 120px;
    grid-template-rows: var(--track-margin-inline) 1fr var(--track-margin-inline);
    grid-template-columns: 1fr var(--thumb-size) 1fr;
    width: unset;
    min-width: 32px;
    justify-items: center;
  }

  :host(:not([slot='input']):focus-visible) {
    box-shadow: 0 0 0 2pt ${G};
    outline: 1px solid ${Zt};
  }

  :host:after,
  .track {
    height: var(--track-size);
    width: 100%;
  }

  :host:after {
    background-image: linear-gradient(
      var(--slider-direction),
      var(--rail-color) 0%,
      var(--rail-color) 50%,
      var(--track-color) 50.1%,
      var(--track-color) 100%
    );
    border-radius: var(--border-radius);
    content: '';
    grid-row: 1 / -1;
    grid-column: 1 / -1;
  }

  .track {
    position: relative;
    background-color: var(--track-color);
    grid-row: 2 / 2;
    grid-column: 2 / 2;
    forced-color-adjust: none;
    overflow: hidden;
  }

  :host([orientation='vertical'])::after,
  :host([orientation='vertical']) .track {
    height: 100%;
    width: var(--track-size);
  }

  .track::before {
    content: '';
    position: absolute;
    height: 100%;
    border-radius: inherit;
    inset-inline-start: 0;
    width: var(--slider-progress);
  }

  :host(:dir(rtl)) .track::before {
    width: calc(100% - var(--slider-progress));
  }

  :host([orientation='vertical']) .track::before {
    width: 100%;
    bottom: 0;
    height: var(--slider-progress);
  }

  :host([step]) .track::after {
    content: '';
    position: absolute;
    border-radius: inherit;
    inset: var(--step-marker-inset);
    background-image: repeating-linear-gradient(
      var(--slider-direction),
      #0000 0%,
      #0000 calc(var(--step-rate) - 1px),
      ${w} calc(var(--step-rate) - 1px),
      ${w} var(--step-rate)
    );
  }

  .thumb-container {
    position: absolute;
    grid-row: 2 / 2;
    grid-column: 2 / 2;
    transform: translateX(-50%);
    left: var(--slider-thumb);
  }

  :host([orientation='vertical']) .thumb-container {
    transform: translateY(50%);
    left: unset;
    bottom: var(--slider-thumb);
  }

  :host(:not(:active)) :is(.thumb-container, .track::before) {
    transition: all 0.2s ease;
  }

  .thumb {
    width: var(--thumb-size);
    height: var(--thumb-size);
    border-radius: ${ee};
    box-shadow: 0 0 0 calc(var(--thumb-size) * 0.2) ${w} inset;
    border: calc(var(--thumb-size) * 0.05) solid ${ve};
    box-sizing: border-box;
  }

  .thumb,
  .track::before {
    background-color: var(--rail-color);
  }

  @media (forced-colors: active) {
    .track:hover,
    .track:active,
    .track {
      background: WindowText;
    }
    .thumb:hover,
    .thumb:active,
    .thumb {
      background: ButtonText;
    }

    :host(:hover) .track::before,
    :host(:active) .track::before,
    .track::before {
      background: Highlight;
    }
  }
`;function mk(o={}){return m`
    <template
      @pointerdown="${(e,t)=>e.handlePointerDown(t.event)}"
      @keydown="${(e,t)=>e.handleKeydown(t.event)}"
    >
      <div ${F("track")} part="track-container" class="track" style="${e=>e.position}"></div>
      <div
        ${F("thumb")}
        part="thumb-container"
        class="thumb-container"
        style="${e=>e.position}"
        @pointerdown="${(e,t)=>e.handleThumbPointerDown(t.event)}"
      >
        <slot name="thumb">${re(o.thumb)}</slot>
      </div>
    </template>
  `}var _a=mk({thumb:'<div class="thumb"></div>'});var Va={name:Gm,registry:c.registry,styles:Ra,template:_a};function ul(o,e,t){return Math.min(Math.max(t,o),e)}var pl={fromView(o){let e=parseFloat(o);return Number.isNaN(e)?"":e.toString()},toView(o){let e=parseFloat(o);return Number.isNaN(e)?void 0:e.toString()}};function Gu(o,e,t,r){let i=ul(0,1,(o-e)/(t-e));return r===gt.rtl&&(i=1-i),i}var ce=class extends v{static{this.formAssociated=!0}get labels(){return Object.freeze(Array.from(this.elementInternals.labels))}handleChange(e,t){switch(t){case"min":case"max":this.setSliderPosition();case"step":this.handleStepStyles();break}}handleStepStyles(){if(this.step){let e=100/Math.floor((this.maxAsNumber-this.minAsNumber)/this.stepAsNumber);this.stepStyles!==void 0&&this.$fastController.removeStyles(this.stepStyles),this.stepStyles=p`
        :host {
          --step-rate: ${e}%;
        }
      `,this.$fastController.addStyles(this.stepStyles)}else this.stepStyles!==void 0&&this.$fastController.removeStyles(this.stepStyles)}initialValueChanged(e,t){this.$fastController.isConnected?this.value=t:this._value=t}get validity(){return this.elementInternals.validity}get validationMessage(){return this.elementInternals.validationMessage}get willValidate(){return this.elementInternals.willValidate}checkValidity(){return this.elementInternals.checkValidity()}reportValidity(){return this.elementInternals.reportValidity()}setCustomValidity(e){this.setValidity({customError:!!e},e)}setValidity(e,t,r){if(this.$fastController.isConnected){if(this.isDisabled){this.elementInternals.setValidity({});return}this.elementInternals.setValidity({customError:!!t,...e},t??this.validationMessage,r)}}get value(){return y.track(this,"value"),this._value?.toString()??""}set value(e){if(!this.$fastController.isConnected){this._value=e.toString();return}let t=parseFloat(e),r=ul(this.minAsNumber,this.maxAsNumber,this.convertToConstrainedValue(t)).toString();if(r!==e){this.value=r;return}this._value=e.toString(),this.elementInternals.ariaValueNow=this._value,this.elementInternals.ariaValueText=this.valueTextFormatter(this._value),this.setSliderPosition(),this.$emit("change"),this.setFormValue(e),y.notify(this,"value")}formResetCallback(){this.value=this.initialValue??this.midpoint}formDisabledCallback(e){this.setDisabledSideEffect(e)}setFormValue(e,t){this.elementInternals.setFormValue(e,e??t)}directionChanged(){this.setSliderPosition()}get valueAsNumber(){return parseFloat(this.value)}set valueAsNumber(e){this.value=e.toString()}valueTextFormatterChanged(){typeof this.valueTextFormatter=="function"?this.elementInternals.ariaValueText=this.valueTextFormatter(this._value):this.elementInternals.ariaValueText=""}disabledChanged(){this.setDisabledSideEffect(this.disabled)}get isDisabled(){return this.disabled||this.elementInternals?.ariaDisabled==="true"||this.isConnected&&this.matches(":disabled")}minChanged(){this.elementInternals.ariaValueMin=`${this.minAsNumber}`,this.$fastController.isConnected&&this.minAsNumber>this.valueAsNumber&&(this.value=this.min)}get minAsNumber(){if(this.min!==void 0){let e=parseFloat(this.min);if(!Number.isNaN(e))return e}return 0}maxChanged(){this.elementInternals.ariaValueMax=`${this.maxAsNumber}`,this.$fastController.isConnected&&this.maxAsNumber<this.valueAsNumber&&(this.value=this.max)}get maxAsNumber(){if(this.max!==void 0){let e=parseFloat(this.max);if(!Number.isNaN(e))return e}return 100}stepChanged(){this.updateStepMultiplier(),this.$fastController.isConnected&&(this.value=this._value)}get stepAsNumber(){if(this.step!==void 0){let e=parseFloat(this.step);if(!Number.isNaN(e)&&e>0)return e}return 1}orientationChanged(e,t){this.elementInternals.ariaOrientation=t??ye.horizontal,this.$fastController.isConnected&&this.setSliderPosition()}constructor(){super(),this.elementInternals=this.attachInternals(),this.direction=gt.ltr,this.isDragging=!1,this.trackWidth=0,this.trackMinWidth=0,this.trackHeight=0,this.trackLeft=0,this.trackMinHeight=0,this.valueTextFormatter=()=>"",this.disabled=!1,this.min="",this.max="",this.step="",this.mode=Oa.singleValue,this.setupTrackConstraints=()=>{let e=this.track.getBoundingClientRect();this.trackWidth=this.track.clientWidth,this.trackMinWidth=this.track.clientLeft,this.trackHeight=e.top,this.trackMinHeight=e.bottom,this.trackLeft=this.getBoundingClientRect().left,this.trackWidth===0&&(this.trackWidth=1)},this.handleThumbPointerDown=e=>{if(this.isDisabled)return!0;let t=e!==null?window.addEventListener:window.removeEventListener;return t("pointerup",this.handleWindowPointerUp),t("pointermove",this.handlePointerMove,{passive:!0}),t("touchmove",this.handlePointerMove,{passive:!0}),t("touchend",this.handleWindowPointerUp),this.isDragging=e!==null,!0},this.handlePointerMove=e=>{if(this.isDisabled||e.defaultPrevented)return;let t=window.TouchEvent&&e instanceof TouchEvent?e.touches[0]:e,r=this.thumb.getBoundingClientRect().width,i=this.orientation===ye.vertical?t.pageY-document.documentElement.scrollTop:t.pageX-document.documentElement.scrollLeft-this.trackLeft-r/2;this.value=`${this.calculateNewValue(i)}`},this.handleWindowPointerUp=()=>{this.stopDragging()},this.stopDragging=()=>{this.isDragging=!1,this.handlePointerDown(null),this.handleThumbPointerDown(null)},this.handlePointerDown=e=>{if(e===null||!this.isDisabled){let t=e!==null?window.addEventListener:window.removeEventListener,r=e!==null?document.addEventListener:document.removeEventListener;t("pointerup",this.handleWindowPointerUp),r("mouseleave",this.handleWindowPointerUp),t("pointermove",this.handlePointerMove);let i=this.thumb.getBoundingClientRect().width;if(e){this.setupTrackConstraints();let n=this.orientation===ye.vertical?e.pageY-document.documentElement.scrollTop:e.pageX-document.documentElement.scrollLeft-this.trackLeft-i/2;this.value=`${this.calculateNewValue(n)}`}}return!0},this.elementInternals.role="slider",this.elementInternals.ariaOrientation=this.orientation??La.horizontal}connectedCallback(){super.connectedCallback(),requestAnimationFrame(()=>{if(!this.$fastController.isConnected)return;this.direction=Kr(this),this.setDisabledSideEffect(this.disabled),this.updateStepMultiplier(),this.setupTrackConstraints(),this.setupDefaultValue(),this.setSliderPosition(),this.handleStepStyles();let e=y.getNotifier(this);e.subscribe(this,"max"),e.subscribe(this,"min"),e.subscribe(this,"step")}),Ce(this)}disconnectedCallback(){super.disconnectedCallback();let e=y.getNotifier(this);e.unsubscribe(this,"max"),e.unsubscribe(this,"min"),e.unsubscribe(this,"step")}increment(){let e=this.direction!==gt.rtl?Number(this.value)+this.stepAsNumber:Number(this.value)-this.stepAsNumber,t=this.convertToConstrainedValue(e),r=t<this.maxAsNumber?`${t}`:`${this.maxAsNumber}`;this.value=r}decrement(){let e=this.direction!==gt.rtl?Number(this.value)-Number(this.stepAsNumber):Number(this.value)+Number(this.stepAsNumber),t=this.convertToConstrainedValue(e),r=t>this.minAsNumber?`${t}`:`${this.minAsNumber}`;this.value=r}handleKeydown(e){if(this.isDisabled)return!0;switch(e.key){case"Home":e.preventDefault(),this.value=this.direction!==gt.rtl&&this.orientation!==ye.vertical?`${this.minAsNumber}`:`${this.maxAsNumber}`;break;case"End":e.preventDefault(),this.value=this.direction!==gt.rtl&&this.orientation!==ye.vertical?`${this.maxAsNumber}`:`${this.minAsNumber}`;break;case"ArrowRight":case"ArrowUp":e.shiftKey||(e.preventDefault(),this.increment());break;case"ArrowLeft":case"ArrowDown":e.shiftKey||(e.preventDefault(),this.decrement());break}return!0}setSliderPosition(){let t=Gu(parseFloat(this.value),this.minAsNumber,this.maxAsNumber,this.orientation===ye.vertical?void 0:this.direction)*100;this.position=`--slider-thumb: ${t}%; --slider-progress: ${t}%`}updateStepMultiplier(){let e=this.stepAsNumber+"",t=this.stepAsNumber%1?e.length-e.indexOf(".")-1:0;this.stepMultiplier=Math.pow(10,t)}get midpoint(){return`${this.convertToConstrainedValue((this.maxAsNumber+this.minAsNumber)/2)}`}setupDefaultValue(){this._value||(this.value=this.initialValue??this.midpoint),!Number.isNaN(this.valueAsNumber)&&(this.valueAsNumber<this.minAsNumber||this.valueAsNumber>this.maxAsNumber)&&(this.value=this.midpoint),this.elementInternals.ariaValueNow=this.value}calculateNewValue(e){this.setupTrackConstraints();let t=Gu(e,this.orientation===ye.vertical?this.trackMinHeight:this.trackMinWidth,this.orientation===ye.vertical?this.trackHeight:this.trackWidth,this.orientation===ye.vertical?void 0:this.direction),r=(this.maxAsNumber-this.minAsNumber)*t+this.minAsNumber;return this.convertToConstrainedValue(r)}convertToConstrainedValue(e){isNaN(e)&&(e=this.minAsNumber);let t=e-this.minAsNumber,r=Math.round(t/this.stepAsNumber),i=t-r*(this.stepMultiplier*this.stepAsNumber)/this.stepMultiplier;return t=i>=Number(this.stepAsNumber)/2?t-i+Number(this.stepAsNumber):t-i,t+this.minAsNumber}setDisabledSideEffect(e=this.isDisabled){P.enqueue(()=>{this.elementInternals.ariaDisabled=e.toString(),this.tabIndex=e?-1:0})}};a([l({attribute:"value",mode:"fromView"})],ce.prototype,"initialValue",void 0);a([f],ce.prototype,"direction",void 0);a([f],ce.prototype,"isDragging",void 0);a([f],ce.prototype,"position",void 0);a([f],ce.prototype,"trackWidth",void 0);a([f],ce.prototype,"trackMinWidth",void 0);a([f],ce.prototype,"trackHeight",void 0);a([f],ce.prototype,"trackLeft",void 0);a([f],ce.prototype,"trackMinHeight",void 0);a([f],ce.prototype,"valueTextFormatter",void 0);a([l({mode:"boolean"})],ce.prototype,"disabled",void 0);a([l({converter:pl})],ce.prototype,"min",void 0);a([l({converter:pl})],ce.prototype,"max",void 0);a([l({converter:pl})],ce.prototype,"step",void 0);a([l],ce.prototype,"orientation",void 0);a([l],ce.prototype,"mode",void 0);ce.define(Va);var Xu={primary:"primary",inverted:"inverted"},qu={tiny:"tiny",extraSmall:"extra-small",small:"small",medium:"medium",large:"large",extraLarge:"extra-large",huge:"huge"},Xm=`${c.prefix}-spinner`;var Wa=p`
  ${x("inline-flex")}

  :host {
    --duration: 1.5s;
    --indicatorSize: ${Me};
    --size: 32px;
    height: var(--size);
    width: var(--size);
    contain: strict;
    content-visibility: auto;
  }

  :host([size='tiny']) {
    --indicatorSize: ${oe};
    --size: 20px;
  }
  :host([size='extra-small']) {
    --indicatorSize: ${oe};
    --size: 24px;
  }
  :host([size='small']) {
    --indicatorSize: ${oe};
    --size: 28px;
  }
  :host([size='large']) {
    --indicatorSize: ${Me};
    --size: 36px;
  }
  :host([size='extra-large']) {
    --indicatorSize: ${Me};
    --size: 40px;
  }
  :host([size='huge']) {
    --indicatorSize: ${Lr};
    --size: 44px;
  }

  .progress,
  .background,
  .spinner,
  .start,
  .end,
  .indicator {
    position: absolute;
    inset: 0;
  }

  .progress,
  .spinner,
  .indicator {
    animation: none var(--duration) infinite ${io};
  }

  .progress {
    animation-timing-function: linear;
    animation-name: spin-linear;
  }

  .background {
    border: var(--indicatorSize) solid ${wi};
    border-radius: 50%;
  }

  :host([appearance='inverted']) .background {
    border-color: rgba(255, 255, 255, 0.2);
  }

  .spinner {
    animation-name: spin-swing;
  }

  .start {
    overflow: hidden;
    right: 50%;
  }

  .end {
    overflow: hidden;
    left: 50%;
  }

  .indicator {
    color: ${Bi};
    box-sizing: border-box;
    border-radius: 50%;
    border: var(--indicatorSize) solid transparent;
    border-block-start-color: currentcolor;
    border-right-color: currentcolor;
  }

  :host([appearance='inverted']) .indicator {
    color: ${gc};
  }

  .start .indicator {
    rotate: 135deg; /* Starts 9 o'clock */
    inset: 0 -100% 0 0;
    animation-name: spin-start;
  }

  .end .indicator {
    rotate: 135deg; /* Ends at 3 o'clock */
    inset: 0 0 0 -100%;
    animation-name: spin-end;
  }

  @keyframes spin-linear {
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes spin-swing {
    0% {
      transform: rotate(-135deg);
    }
    50% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(225deg);
    }
  }

  @keyframes spin-start {
    0%,
    100% {
      transform: rotate(0deg);
    }
    50% {
      transform: rotate(-80deg);
    }
  }

  @keyframes spin-end {
    0%,
    100% {
      transform: rotate(0deg);
    }
    50% {
      transform: rotate(70deg);
    }
  }

  @media (forced-colors: active) {
    .background {
      display: none;
    }
    .indicator {
      border-color: Canvas;
      border-block-start-color: Highlight;
      border-right-color: Highlight;
    }
  }
`;var ja=m`
  <slot name="indicator">
    <div class="background"></div>
    <div class="progress">
      <div class="spinner">
        <div class="start">
          <div class="indicator"></div>
        </div>
        <div class="end">
          <div class="indicator"></div>
        </div>
      </div>
    </div>
  </slot>
`;var Ga={name:Xm,registry:c.registry,styles:Wa,template:ja};var $r=class extends v{constructor(){super(),this.elementInternals=this.attachInternals(),this.elementInternals.role="progressbar"}};var Br=class extends $r{};Br.define(Ga);var Uu={above:"above",after:"after",before:"before"},qm=`${c.prefix}-switch`;var Xa=p`
  ${x("inline-flex")}

  :host {
    box-sizing: border-box;
    align-items: center;
    flex-direction: row;
    outline: none;
    user-select: none;
    contain: content;
    padding: 0 ${W};
    width: 40px;
    height: 20px;
    background-color: ${ne};
    border: 1px solid ${be};
    border-radius: ${ee};
  }

  :host(:enabled) {
    cursor: pointer;
  }

  :host(:hover) {
    background: none;
    border-color: ${Ze};
  }
  :host(:active) {
    border-color: ${Je};
  }
  :host(${$}),
  :host([readonly]) {
    border: 1px solid ${de};
    background-color: none;
    pointer: default;
  }
  :host(${I}) {
    background: ${Ye};
    border-color: ${Ye};
  }
  :host(${I}:hover) {
    background: ${ct};
    border-color: ${ct};
  }
  :host(${I}:active) {
    background: ${dt};
    border-color: ${dt};
  }
  :host(${I}${$}) {
    background: ${Ie};
    border-color: ${de};
  }
  .checked-indicator {
    height: 14px;
    width: 14px;
    border-radius: 50%;
    margin-inline-start: 0;
    background-color: ${j};
    transition-duration: ${ro};
    transition-timing-function: ${io};
    transition-property: margin-inline-start;
  }
  :host(${I}) .checked-indicator {
    background-color: ${We};
    margin-inline-start: calc(100% - 14px);
  }
  :host(${I}:hover) .checked-indicator {
    background: ${ic};
  }
  :host(${I}:active) .checked-indicator {
    background: ${nc};
  }
  :host(:hover) .checked-indicator {
    background-color: ${ql};
  }
  :host(:active) .checked-indicator {
    background-color: ${Ul};
  }
  :host(${$}) .checked-indicator,
  :host([readonly]) .checked-indicator {
    background: ${z};
  }
  :host(${I}${$}) .checked-indicator {
    background: ${z};
  }

  :host(:focus-visible) {
    outline: none;
  }

  :host(:not([slot='input']):focus-visible) {
    border-color: ${_};
    outline: ${oe} solid ${_};
    outline-offset: 1px;
    box-shadow: ${to}, 0 0 0 2px ${G};
  }

  @media (forced-colors: active) {
    :host {
      border-color: InactiveBorder;
    }
    :host(${I}),
    :host(${I}:active),
    :host(${I}:hover) {
      background: Highlight;
      border-color: Highlight;
    }
    .checked-indicator,
    :host(:hover) .checked-indicator,
    :host(:active) .checked-indicator {
      background-color: CanvasText;
    }
    :host(${I}) .checked-indicator,
    :host(${I}:hover) .checked-indicator,
    :host(${I}:active) .checked-indicator {
      background-color: HighlightText;
    }
    :host(${$}) .checked-indicator,
    :host(${I}${$}) .checked-indicator {
      background-color: GrayText;
    }
  }
`;function gk(o={}){return m`
    <template
      @click="${(e,t)=>e.clickHandler(t.event)}"
      @input="${(e,t)=>e.inputHandler(t.event)}"
      @keydown="${(e,t)=>e.keydownHandler(t.event)}"
      @keyup="${(e,t)=>e.keyupHandler(t.event)}"
    >
      <slot name="switch">${re(o.switch)}</slot>
    </template>
  `}var qa=gk({switch:'<span class="checked-indicator" part="checked-indicator"></span>'});var Ua={name:qm,registry:c.registry,styles:Xa,template:qa};var wr=class extends Ae{constructor(){super(),this.elementInternals.role="switch"}};wr.define(Ua);function Oo(o,e="-tab"){return o?.nodeType!==Node.ELEMENT_NODE?!1:o.tagName.toLowerCase().endsWith(e)}var Um=`${c.prefix}-tab`;var Ka=p`
  ${x("inline-flex")}

  :host {
    position: relative;
    flex-direction: row;
    align-items: center;
    cursor: pointer;
    box-sizing: border-box;
    justify-content: center;
    line-height: ${E};
    font-family: ${k};
    font-size: ${A};
    color: ${ge};
    fill: currentcolor;
    grid-row: 1;
    padding: ${q} ${we};
    border-radius: ${S};
    gap: 4px;
  }

  :host .tab-content {
    display: inline-flex;
    flex-direction: column;
    padding: 0 2px;
    grid-column: 3;
  }

  :host([aria-selected='true']) {
    color: ${C};
    font-weight: ${V};
  }

  /* adds hidden textContent to prevent shifting ui on bold / unbolding of text */
  :host .tab-content::after {
    content: var(--textContent);
    visibility: hidden;
    height: 0;
    line-height: ${E};
    font-weight: ${V};
  }

  :host([aria-selected='true'])::after {
    background-color: ${$e};
    border-radius: ${ee};
    content: '';
    inset: 0;
    position: absolute;
    z-index: 2;
  }

  :host([aria-selected='false']:hover)::after {
    background-color: ${Qe};
    border-radius: ${ee};
    content: '';
    inset: 0;
    position: absolute;
    z-index: 1;
  }

  /*
   * TODO: Remove '(text-size-adjust: auto)' after this bug is fixed:
   * https://bugs.webkit.org/show_bug.cgi?id=298646
   * Also remove the same trick from tablist.styles.ts.
   * Using '@supports (text-size-adjust: auto)' here to exclude Safari 26 from
   * using CSS Anchor Positioning here because it crashes.
   */
  @supports (anchor-name: --a) and (text-size-adjust: auto) {
    :host([aria-selected='true'])::after {
      background-color: transparent;
    }

    :host([aria-selected='true']:hover)::after {
      background-color: ${Qe};
    }
  }

  :host([aria-selected='true'][disabled])::after {
    background-color: ${z};
  }

  ::slotted([slot='start']) {
    grid-column: 2;
  }

  ::slotted([slot='end']) {
    grid-column: -1;
  }

  ::slotted([slot='start']),
  ::slotted([slot='end']) {
    display: flex;
  }
  :host([disabled]) {
    cursor: not-allowed;
    fill: ${z};
    color: ${z};
    pointer-events: none;
  }

  :host([disabled]:hover)::after {
    background-color: unset;
  }

  :host(:focus) {
    outline: none;
  }

  :host(:focus-visible) {
    border-radius: ${fe};
    box-shadow: 0 0 0 3px ${G};
    outline: 1px solid ${Zt};
  }

  @media (forced-colors: active) {
    :host([aria-selected='true'])::after {
      background-color: Highlight;
    }
  }
`;function fk(o={}){return m`
    <template slot="tab" role="tab">
      ${ue(o)}
      <span class="tab-content"><slot></slot></span>
      ${Pe(o)}
    </template>
  `}var Ya=fk({});var Za={name:Um,registry:c.registry,styles:Ka,template:Ya};var po=class extends v{disabledChanged(e,t){this.setDisabledSideEffect(t)}constructor(){super(),this.elementInternals=this.attachInternals(),this.elementInternals.role="tab"}connectedCallback(){super.connectedCallback(),this.slot||="tab",this.setDisabledSideEffect(this.disabled),this.styles&&this.$fastController.removeStyles(this.styles),this.styles=p`
      :host {
        --textContent: '${this.textContent}';
      }
    `,this.$fastController.addStyles(this.styles),Ce(this)}setDisabledSideEffect(e){e?this.setAttribute("aria-disabled","true"):this.removeAttribute("aria-disabled"),this.tabIndex=e&&this.getAttribute("aria-selected")!=="true"?-1:0}};a([l({mode:"boolean"})],po.prototype,"disabled",void 0);Le(po,xe);po.define(Za);var Ku={subtle:"subtle",transparent:"transparent"},Yu={small:"small",medium:"medium",large:"large"},Ro=ye,Km=`${c.prefix}-tablist`;var Ja=p`
  ${x("flex")}

  :host {
    --tabPaddingInline: ${we};
    --tabPaddingBlock: ${q};
    --tabIndicatorInsetInline: var(--tabPaddingInline);
    --tabIndicatorInsetBlock: 0;
    box-sizing: border-box;
    color: ${ge};
    flex-direction: row;
    position: relative;
  }

  :host([size='small']) {
    --tabPaddingBlock: ${oo};
    --tabPaddingInline: ${ae};
  }

  :host([size='large']) {
    --tabPaddingBlock: ${or};
    --tabPaddingInline: ${we};
  }

  :host([orientation='vertical']) {
    --tabPaddingBlock: ${se};
    --tabIndicatorInsetBlock: ${se};
    --_col-start-width: 0px;
    display: grid;
    grid-template-columns: ${we} var(--_col-start-width) 1fr auto ${we};
  }

  :host(:has([slot='start'])) {
    --_col-start-width: 24px;
  }

  @scope {
    :scope:has([slot='start']) {
      --_col-start-width: 24px;
    }
  }

  :host([orientation='vertical'][size='small']) {
    --tabPaddingBlock: ${To};
    --tabIndicatorInsetBlock: ${oo};
  }

  :host([orientation='vertical'][size='large']) {
    --tabPaddingBlock: ${se};
    --tabIndicatorInsetBlock: ${tr};
  }

  ::slotted([slot='tab']) {
    padding-inline: var(--tabPaddingInline);
    padding-block: var(--tabPaddingBlock);
  }

  :host([orientation='vertical']) ::slotted([role='tab']) {
    justify-content: flex-start;
    display: grid;
    gap: 0;
    grid-column: 1 / -1;
    grid-template-columns: subgrid;
    grid-row: unset;
    padding-inline: 0;
  }

  :host ::slotted([slot='tab'])::after {
    height: ${Me};
    margin-block-start: auto;
  }

  :host([orientation='vertical']) ::slotted([slot='tab'])::after {
    width: ${Me};
    height: unset;
    margin-block-start: unset;
  }

  /* ::before adds a secondary indicator placeholder that appears right after click on the active tab */
  :host ::slotted([slot='tab'])::before {
    height: ${Me};
    border-radius: ${ee};
    content: '';
    inset-inline: var(--tabIndicatorInsetInline);
    inset-block: var(--tabIndicatorInsetBlock);
    position: absolute;
    margin-top: auto;
  }

  :host ::slotted([slot='tab'])::before {
    inset-inline: var(--tabIndicatorInsetInline);
    inset-block: var(--tabIndicatorInsetBlock);
  }

  :host ::slotted([slot='tab'][aria-selected='true'])::before {
    background-color: ${z};
  }

  :host ::slotted([slot='tab'][aria-selected='false']:hover)::after {
    height: ${Me};
    margin-block-start: auto;
    transform-origin: left;
  }

  :host([orientation='vertical']) ::slotted([slot='tab'])::before,
  :host([orientation='vertical']) ::slotted([slot='tab'][aria-selected='false']:hover)::after {
    height: unset;
    width: ${Me};
    margin-inline-end: auto;
    transform-origin: top;
  }

  :host([size='small']) ::slotted([slot='tab']) {
    font-size: ${A};
    line-height: ${E};
  }

  :host([size='large']) ::slotted([slot='tab']) {
    font-size: ${J};
    line-height: ${te};
  }

  /* horizontal spacing for indicator */
  :host ::slotted([slot='tab'])::after,
  :host ::slotted([slot='tab'])::before,
  :host ::slotted([slot='tab']:hover)::after {
    inset-inline: var(--tabIndicatorInsetInline);
  }

  :host([orientation='vertical']) ::slotted([slot='tab'])::after,
  :host([orientation='vertical']) ::slotted([slot='tab'])::before,
  :host([orientation='vertical']) ::slotted([slot='tab']:hover)::after {
    inset-inline: 0;
    inset-block: var(--tabIndicatorInsetBlock);
  }

  /* disabled styles */
  :host([disabled]) {
    cursor: not-allowed;
    color: ${z};
  }

  :host([disabled]) ::slotted([slot='tab']) {
    pointer-events: none;
    cursor: not-allowed;
    color: ${z};
  }

  :host([disabled]) ::slotted([slot='tab']:after) {
    background-color: ${z};
  }

  :host([disabled]) ::slotted([slot='tab'][aria-selected='true'])::after {
    background-color: ${z};
  }

  :host([disabled]) ::slotted([slot='tab']:hover):before {
    content: unset;
  }

  :host([appearance='subtle']) ::slotted([slot='tab']:hover) {
    background-color: ${Kt};
    color: ${hi};
    fill: ${oc};
  }

  :host([appearance='subtle']) ::slotted([slot='tab']:active) {
    background-color: ${Mt};
    fill: ${Mt};
    color: ${C};
  }

  /*
   * TODO: Remove '(text-size-adjust: auto)' after this bug is fixed:
   * https://bugs.webkit.org/show_bug.cgi?id=298646
   * Also remove the same trick from tab.styles.ts.
   * Using '@supports (text-size-adjust: auto)' here to exclude Safari 26.0 from
   * using CSS Anchor Positioning here because it crashes.
   */
  @supports (anchor-name: --a) and (text-size-adjust: auto) {
    ::slotted([slot='tab'][aria-selected='true']) {
      anchor-name: --tab;
    }

    :host::after {
      background-color: ${$e};
      content: '';
      inline-size: 100%;
      inset-block: auto anchor(end);
      inset-inline: anchor(center) auto;
      position: fixed;
      position-anchor: --tab;
      transform: translateX(-50%);
      transition-property: inset-inline, width;
      transition-duration: ${Wd};
      transition-timing-function: ${Yi};
      z-index: 3;

      /* These styles should be in sync with tab.styles.ts’s :host::after */
      border-radius: ${ee};
      width: calc(anchor-size() - var(--tabIndicatorInsetInline) * 2);
      height: ${Me};
    }

    :host(:dir(rtl))::after {
      transform: translateX(50%);
    }

    :host([orientation='vertical'])::after {
      inset-block: anchor(center) auto;
      inset-inline: anchor(start) auto;
      transform: translateY(-50%);
      transition-property: inset-block, height;

      /* These styles should be in sync with #vertical-tab-highlight above */
      width: ${Me};
      height: calc(anchor-size() - var(--tabIndicatorInsetBlock) * 2);
    }

    :host([disabled])::after {
      background-color: ${z};
    }
  }
`;var Qa=m`
  <template
    role="tablist"
    focusgroup="tablist inline block"
    @click="${(o,e)=>o.handleClick(e.event)}"
    @focusin="${(o,e)=>o.handleFocusIn(e.event)}"
  >
    <slot name="tab" ${R("slottedTabs")}></slot>
  </template>
`;var es={name:Km,registry:c.registry,styles:Ja,template:Qa};var vt=class extends v{disabledChanged(e,t){this.elementInternals&&T(this.elementInternals,"disabled",t),this.setTabs({forceDisabled:!0})}orientationChanged(e,t){this.elementInternals&&(this.elementInternals.ariaOrientation=t??Ro.horizontal,rl(this.elementInternals,e,t,Ro)),this.setTabs()}activeidChanged(e,t){this.tabs?.length>0&&this.changeTab(e,t)}slottedTabsChanged(e,t){this.tabs=t?.filter(r=>Oo(r))??[]}tabsChanged(e,t){this.tabs?.length>0&&this.setTabs({connectToPanel:!0})}setTabs({connectToPanel:e=!1,forceDisabled:t=!1}={}){if(!this.tabs)return;let r=this.getRootNode(),i="";for(let n of this.tabs){if(n.slot!=="tab")continue;n.id||=Ee("tab-"),t?n.disabled=this.disabled:n.disabled=n.disabled||this.disabled,!i&&!n.disabled&&(i=n.id);let s=this.activeid===n.id;if(n.toggleAttribute("focusgroupstart",s),n.setAttribute("aria-selected",s.toString()),e){let d=n.getAttribute("aria-controls")??"",h=r.getElementById(d);d&&h&&(h.role??="tabpanel",h.hidden=this.activeid!==n.id,this.tabPanelMap.set(n,h))}}this.disabled||(this.activeid?this.changeTab(void 0,this.activeid):i&&(this.activeid=i))}handleFocusIn(e){let t=e.target;!Oo(t)||t.disabled||(this.activeid=t.id)}handleClick(e){if(e.isTrusted)return;let t=e.target;!Oo(t)||t.disabled||(this.activeid=t.id)}changeTab(e,t){let r=this.getRootNode(),i=e?r.getElementById(e):null,n=r.getElementById(t);if(!Oo(n)||n.disabled||!this.contains(n))return;if(i){i.setAttribute("aria-selected","false");let d=this.tabPanelMap.get(i);d&&(d.hidden=!0)}n.setAttribute("aria-selected","true");let s=this.tabPanelMap.get(n);s&&(s.hidden=!1),this.activetab=n,this.change()}constructor(){super(),this.elementInternals=this.attachInternals(),this.disabled=!1,this.orientation=Ro.horizontal,this.tabs=[],this.tabPanelMap=new WeakMap,this.change=()=>{this.$emit("change",this.activetab)},this.elementInternals.role="tablist",this.elementInternals.ariaOrientation=this.orientation??Ro.horizontal}connectedCallback(){super.connectedCallback(),no(this,()=>{this.setTabs()},{shallow:!0})}};a([l({mode:"boolean"})],vt.prototype,"disabled",void 0);a([l],vt.prototype,"orientation",void 0);a([l],vt.prototype,"activeid",void 0);a([f],vt.prototype,"slottedTabs",void 0);a([f],vt.prototype,"tabs",void 0);var Nr=class extends vt{disconnectedCallback(){this.fg?.disconnect(),super.disconnectedCallback()}tabsChanged(e,t){super.tabsChanged(e,t),this.fgItems??=new _t(()=>this.tabs?.filter(r=>(r.getAttribute("aria-selected")==="true"||!r.disabled)&&!r.hidden)??[],()=>this.activetab??null),this.fg?this.fg.update():this.fg=new uo(this,this.fgItems,{definition:{behavior:"tablist",axis:void 0,memory:!1,wrap:!0}})}};Nr.define(es);var Zu={small:"small",medium:"medium",large:"large"},ts={outline:"outline",filledLighter:"filled-lighter",filledDarker:"filled-darker"},Ju=[ts.filledLighter,ts.filledDarker],Qu={on:"on",off:"off"},ep={none:"none",both:"both",horizontal:"horizontal",vertical:"vertical"},Ym=`${c.prefix}-textarea`;var os=p`
  ${x("inline-block")}

  :host {
    /* typography */
    --font-size: ${A};
    --line-height: ${E};

    /* layout */
    --padding-inline: ${we};
    --padding-block: ${oo};
    --min-block-size: 52px;
    --block-size: var(--min-block-size);
    --inline-size: 18rem;
    --border-width: ${N};
    --control-padding-inline: ${W};

    /* colors */
    --color: ${C};
    --background-color: ${w};
    --border-color: ${ve};
    --border-block-end-color: ${be};
    --placeholder-color: ${Uo};
    --focus-indicator-color: ${$e};

    /* elevations */
    --box-shadow: none;

    /* others */
    --contain-size: size;
    --resize: none;

    color: var(--color);
    font-family: ${k};
    font-size: var(--font-size);
    font-weight: ${D};
    line-height: var(--line-height);
    position: relative;
  }

  :host(:hover) {
    --border-color: ${Qe};
    --border-block-end-color: ${Ze};
  }

  :host(:active) {
    --border-color: ${St};
    --border-block-end-color: ${Je};
  }

  :host(:focus-within) {
    outline: none;
  }

  :host([block]:not([hidden])) {
    display: block;
  }

  :host([size='small']) {
    --font-size: ${H};
    --line-height: ${L};
    --min-block-size: 40px;
    --padding-block: ${$t};
    --padding-inline: ${ae};
    --control-padding-inline: ${W};
  }

  :host([size='large']) {
    --font-size: ${J};
    --line-height: ${te};
    --min-block-size: 64px;
    --padding-block: ${se};
    --padding-inline: ${q};
    --control-padding-inline: ${ae};
  }

  :host([resize='both']:not(${$})) {
    --resize: both;
  }

  :host([resize='horizontal']:not(${$})) {
    --resize: horizontal;
  }

  :host([resize='vertical']:not(${$})) {
    --resize: vertical;
  }

  :host([auto-resize]) {
    --block-size: auto;
    --contain-size: inline-size;
  }

  :host([appearance='filled-darker']) {
    --background-color: ${Ht};
    --border-color: var(--background-color);
    --border-block-end-color: var(--border-color);
  }

  :host([appearance='filled-lighter']) {
    --border-color: var(--background-color);
    --border-block-end-color: var(--border-color);
  }

  :host([appearance='filled-darker'][display-shadow]),
  :host([appearance='filled-lighter'][display-shadow]) {
    --box-shadow: ${Qo};
  }

  :host(${Kh}) {
    --border-color: ${Mr};
    --border-block-end-color: ${Mr};
  }

  :host(${$}) {
    --color: ${z};
    --background-color: ${ne};
    --border-color: ${de};
    --border-block-end-color: var(--border-color);
    --box-shadow: none;
    --placeholder-color: ${z};

    cursor: no-drop;
    user-select: none;
  }

  .root {
    background-color: var(--background-color);
    border: var(--border-width) solid var(--border-color);
    border-block-end-color: var(--border-block-end-color);
    border-radius: ${S};
    box-sizing: border-box;
    box-shadow: var(--box-shadow);
    contain: paint layout style var(--contain-size);
    display: grid;
    grid-template: 1fr / 1fr;
    inline-size: var(--inline-size);
    min-block-size: var(--min-block-size);
    block-size: var(--block-size);
    overflow: hidden;
    padding: var(--padding-block) var(--padding-inline);
    position: relative;
    resize: var(--resize);
  }

  :host([block]) .root {
    inline-size: auto;
  }

  .root::after {
    border-bottom: 2px solid var(--focus-indicator-color);
    border-radius: 0 0 ${S} ${S};
    box-sizing: border-box;
    clip-path: inset(calc(100% - 2px) 1px 0px);
    content: '';
    height: max(2px, ${S});
    inset: auto -1px 0;
    position: absolute;
    transform: scaleX(0);
    transition-delay: ${et};
    transition-duration: ${rr};
    transition-property: transform;
  }

  :host(:focus-within) .root::after {
    transform: scaleX(1);
    transition-property: transform;
    transition-duration: ${ro};
    transition-delay: ${tt};
  }

  :host([readonly]) .root::after,
  :host(${$}) .root::after {
    content: none;
  }

  label {
    color: var(--color);
    display: flex;
    inline-size: fit-content;
    padding-block-end: ${$t};
    padding-inline-end: ${X};
  }

  :host(:empty) label,
  label[hidden] {
    display: none;
  }

  .auto-sizer,
  .control {
    box-sizing: border-box;
    font: inherit;
    grid-column: 1 / -1;
    grid-row: 1 / -1;
    letter-space: inherit;
    padding: 0 var(--control-padding-inline);
  }

  .auto-sizer {
    display: none;
    padding-block-end: 2px; /* avoid scroll bar in Firefox */
    pointer-events: none;
    visibility: hidden;
    white-space: pre-wrap;
  }

  :host([auto-resize]) .auto-sizer {
    display: block;
  }

  .control {
    appearance: none;
    background-color: transparent;
    border: 0;
    color: inherit;
    field-sizing: content;
    max-block-size: 100%;
    outline: 0;
    overflow: auto;
    resize: none;
    text-align: inherit;
  }

  .control:disabled {
    cursor: inherit;
  }

  .control::placeholder {
    color: var(--placeholder-color);
  }

  ::selection {
    color: ${We};
    background-color: ${fi};
  }

  @media (forced-colors: active) {
    :host {
      --border-color: FieldText;
      --border-block-end-color: FieldText;
      --focus-indicator-color: Highlight;
      --placeholder-color: FieldText;
    }

    :host(:hover),
    :host(:active),
    :host(:focus-within) {
      --border-color: Highlight;
      --border-block-end-color: Highlight;
    }

    :host(${$}) {
      --color: GrayText;
      --border-color: GrayText;
      --border-block-end-color: GrayText;
      --placeholder-color: GrayText;
    }
  }
`;function bk(){return m`
    <template>
      <label ${F("labelEl")} for="control" part="label">
        <slot name="label" ${R("labelSlottedNodes")}></slot>
      </label>
      <div class="root" part="root" ${F("rootEl")}>
        <textarea
          ${F("controlEl")}
          id="control"
          class="control"
          part="control"
          ?required="${o=>o.required}"
          ?disabled="${o=>o.disabled}"
          ?readonly="${o=>o.readOnly}"
          ?spellcheck="${o=>o.spellcheck}"
          autocomplete="${o=>o.autocomplete}"
          maxlength="${o=>o.maxLength}"
          minlength="${o=>o.minLength}"
          placeholder="${o=>o.placeholder}"
          @change="${o=>o.handleControlChange()}"
          @select="${o=>o.handleControlSelect()}"
          @input="${o=>o.handleControlInput()}"
        ></textarea>
      </div>
      <div hidden>
        <slot ${R("defaultSlottedNodes")}></slot>
      </div>
    </template>
  `}var rs=bk();var is={name:Ym,registry:c.registry,shadowOptions:{delegatesFocus:!0},styles:os,template:rs};var Zm=o=>o.nodeType!==Node.TEXT_NODE||!!o.nodeValue?.trim().length;var he=class extends v{static{this.formAssociated=!0}controlElChanged(){this.controlElAttrObserver=new MutationObserver(()=>{this.setValidity()}),this.controlElAttrObserver.observe(this.controlEl,{attributes:!0,attributeFilter:["disabled","required","readonly","maxlength","minlength"]}),this.controlEl.addEventListener("input",()=>this.userInteracted=!0,{once:!0})}defaultSlottedNodesChanged(){P.enqueue(()=>{let e=this.getContent();this.defaultValue=e,this.value=e})}labelSlottedNodesChanged(){this.filteredLabelSlottedNodes=this.labelSlottedNodes.filter(Zm),this.labelEl&&(this.labelEl.hidden=!this.filteredLabelSlottedNodes.length),this.filteredLabelSlottedNodes.forEach(e=>{e.toggleAttribute("disabled",this.disabled),e.required=this.required})}autoResizeChanged(){this.maybeCreateAutoSizerEl(),T(this.elementInternals,"auto-resize",this.autoResize)}disabledChanged(){this.setDisabledSideEffect(this.disabled)}get form(){return this.elementInternals.form}get labels(){return this.elementInternals.labels}readOnlyChanged(){this.elementInternals&&(this.elementInternals.ariaReadOnly=`${!!this.readOnly}`,this.setValidity())}requiredChanged(){this.elementInternals.ariaRequired=`${!!this.required}`,this.filteredLabelSlottedNodes?.length&&this.filteredLabelSlottedNodes.forEach(e=>e.required=this.required)}get textLength(){return this.controlEl.textLength}get type(){return"textarea"}get validity(){return this.elementInternals.validity}get validationMessage(){return this.elementInternals.validationMessage||this.controlEl.validationMessage}get willValidate(){return this.elementInternals.willValidate}get defaultValue(){return this.controlEl?.defaultValue??this.preConnectControlEl.defaultValue}set defaultValue(e){let t=this.controlEl??this.preConnectControlEl;t.defaultValue=e,this.controlEl&&!this.userInteracted&&(this.controlEl.value=e)}get value(){return this.controlEl?.value??this.preConnectControlEl.value}set value(e){let t=this.controlEl??this.preConnectControlEl;t.value=e,this.setFormValue(e),this.setValidity()}constructor(){super(),this.elementInternals=this.attachInternals(),this.filteredLabelSlottedNodes=[],this.labelSlottedNodes=[],this.userInteracted=!1,this.preConnectControlEl=document.createElement("textarea"),this.autoResize=!1,this.disabled=!1,this.readOnly=!1,this.required=!1,this.spellcheck=!1}connectedCallback(){super.connectedCallback(),requestAnimationFrame(()=>{if(!this.$fastController.isConnected)return;let e=this.preConnectControlEl,t=this.getContent();this.defaultValue=t||e?.defaultValue||"",this.value=e?.value||this.defaultValue,this.setFormValue(this.value),this.setValidity(),this.preConnectControlEl=null,this.maybeCreateAutoSizerEl(),Ce(this)})}disconnectedCallback(){super.disconnectedCallback(),this.autoSizerObserver?.disconnect(),this.controlElAttrObserver?.disconnect()}formResetCallback(){this.value=this.defaultValue}formDisabledCallback(e){this.setDisabledSideEffect(e),this.setValidity()}setFormValue(e,t){this.elementInternals.setFormValue(e,e??t)}checkValidity(){return this.elementInternals.checkValidity()}reportValidity(){return this.elementInternals.reportValidity()}setCustomValidity(e){this.elementInternals?.setValidity({customError:!!e},e?e.toString():void 0),this.reportValidity()}setValidity(e,t,r){this.elementInternals&&(this.disabled||this.readOnly?this.elementInternals.setValidity({}):this.elementInternals.setValidity(e??this.controlEl?.validity,t??this.controlEl?.validationMessage,r??this.controlEl),this.userInteracted&&this.toggleUserValidityState())}select(){this.controlEl.select()}getContent(){return this.defaultSlottedNodes?.map(e=>{switch(e.nodeType){case Node.ELEMENT_NODE:return e.outerHTML;case Node.TEXT_NODE:return e.textContent.trim();default:return""}}).join("")||""}setDisabledSideEffect(e){this.elementInternals.ariaDisabled=`${e}`,this.controlEl&&(this.controlEl.disabled=e),this.filteredLabelSlottedNodes?.length&&this.filteredLabelSlottedNodes.forEach(t=>t.toggleAttribute("disabled",this.disabled))}toggleUserValidityState(){T(this.elementInternals,"user-invalid",!this.validity.valid),T(this.elementInternals,"user-valid",this.validity.valid)}maybeCreateAutoSizerEl(){if(!CSS.supports("field-sizing: content")){if(!this.autoResize){this.autoSizerEl?.remove(),this.autoSizerObserver?.disconnect();return}this.autoSizerEl||(this.autoSizerEl=document.createElement("div"),this.autoSizerEl.classList.add("auto-sizer"),this.autoSizerEl.ariaHidden="true"),this.rootEl?.prepend(this.autoSizerEl),this.autoSizerObserver||(this.autoSizerObserver=new ResizeObserver((e,t)=>{let r=window.getComputedStyle(this).writingMode.startsWith("horizontal")?"height":"width";this.style.getPropertyValue(r)!==""&&(this.autoSizerEl?.remove(),t.disconnect())})),this.autoSizerObserver.observe(this)}}handleControlInput(){this.autoResize&&this.autoSizerEl&&(this.autoSizerEl.textContent=this.value+" "),this.setFormValue(this.value),this.setValidity()}handleControlChange(){this.toggleUserValidityState(),this.$emit("change")}handleControlSelect(){this.$emit("select")}};a([f],he.prototype,"controlEl",void 0);a([f],he.prototype,"defaultSlottedNodes",void 0);a([f],he.prototype,"labelSlottedNodes",void 0);a([l],he.prototype,"autocomplete",void 0);a([l({attribute:"auto-resize",mode:"boolean"})],he.prototype,"autoResize",void 0);a([l({attribute:"dirname"})],he.prototype,"dirName",void 0);a([l({mode:"boolean"})],he.prototype,"disabled",void 0);a([l({attribute:"form"})],he.prototype,"initialForm",void 0);a([l({attribute:"maxlength",converter:Q})],he.prototype,"maxLength",void 0);a([l({attribute:"minlength",converter:Q})],he.prototype,"minLength",void 0);a([l],he.prototype,"name",void 0);a([l],he.prototype,"placeholder",void 0);a([l({attribute:"readonly",mode:"boolean"})],he.prototype,"readOnly",void 0);a([l({mode:"boolean"})],he.prototype,"required",void 0);a([l({mode:"boolean"})],he.prototype,"spellcheck",void 0);var _o=class extends he{labelSlottedNodesChanged(){super.labelSlottedNodesChanged(),this.labelSlottedNodes.forEach(e=>{this.size?e.setAttribute("size",this.size):e.removeAttribute("size")})}handleChange(e,t){switch(t){case"size":this.labelSlottedNodes.forEach(r=>{this.size?r.setAttribute("size",this.size):r.removeAttribute("size")});break}}connectedCallback(){super.connectedCallback(),y.getNotifier(this).subscribe(this,"size")}disconnectedCallback(){super.disconnectedCallback(),y.getNotifier(this).unsubscribe(this,"size")}};a([l],_o.prototype,"size",void 0);_o.define(is);var tp={small:"small",medium:"medium",large:"large"},op={outline:"outline",underline:"underline",filledLighter:"filled-lighter",filledDarker:"filled-darker"},ns={email:"email",password:"password",tel:"tel",text:"text",url:"url"},Jm=["date","datetime-local","email","month","number","password","search","tel","text","time","url","week"],Qm=`${c.prefix}-text-input`;var as=p`
  ${x("block")}

  :host {
    font-family: ${k};
    font-size: ${A};
    font-weight: ${D};
    line-height: ${E};
    max-width: 400px;
  }
  .label {
    display: flex;
    color: ${C};
    padding-bottom: ${$t};
    flex-shrink: 0;
    padding-inline-end: ${X};
  }

  .label[hidden],
  :host(:empty) .label {
    display: none;
  }

  .root {
    align-items: center;
    background-color: ${w};
    border: ${N} solid ${ve};
    border-bottom-color: ${be};
    border-radius: ${S};
    box-sizing: border-box;
    height: 32px;
    display: inline-flex;
    flex-direction: row;
    gap: ${W};
    padding: 0 ${we};
    position: relative;
    width: 100%;
  }

  :has(.control:user-invalid) {
    border-color: ${Mr};
  }

  .root::after {
    box-sizing: border-box;
    content: '';
    position: absolute;
    left: -1px;
    bottom: 0px;
    right: -1px;
    height: max(2px, ${S});
    border-radius: 0 0 ${S} ${S};
    border-bottom: 2px solid ${$e};
    clip-path: inset(calc(100% - 2px) 1px 0px);
    transform: scaleX(0);
    transition-property: transform;
    transition-duration: ${rr};
    transition-delay: ${et};
  }
  .control {
    width: 100%;
    height: 100%;
    box-sizing: border-box;
    color: ${C};
    border-radius: ${S};
    background: ${ne};
    font-family: ${k};
    font-weight: ${D};
    font-size: ${A};
    border: none;
    vertical-align: center;
  }
  .control:focus-visible {
    outline: 0;
    border: 0;
  }
  .control::placeholder {
    color: ${Uo};
  }
  :host ::slotted([slot='start']),
  :host ::slotted([slot='end']) {
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${j};
    font-size: ${st};
  }
  :host ::slotted([slot='start']) {
    padding-right: ${W};
  }
  :host ::slotted([slot='end']) {
    padding-left: ${W};
    gap: ${X};
  }
  :host(:hover) .root {
    border-color: ${Qe};
    border-bottom-color: ${Ze};
  }
  :host(:active) .root {
    border-color: ${St};
  }
  :host(:focus-within) .root {
    outline: transparent solid 2px;
    border-bottom: 0;
  }
  :host(:focus-within) .root::after {
    transform: scaleX(1);
    transition-property: transform;
    transition-duration: ${ro};
    transition-delay: ${tt};
  }
  :host(:focus-within:active) .root:after {
    border-bottom-color: ${Ni};
  }
  :host([appearance='outline']:focus-within) .root {
    border: ${N} solid ${ve};
  }
  :host(:focus-within) .control {
    color: ${C};
  }
  :host(${$}) .root {
    background: ${ne};
    border: ${N} solid ${de};
  }
  :host(${$}) .control::placeholder,
  :host(${$}) ::slotted([slot='start']),
  :host(${$}) ::slotted([slot='end']) {
    color: ${z};
  }
  ::selection {
    color: ${We};
    background-color: ${fi};
  }
  :host([control-size='small']) .control {
    font-size: ${H};
    font-weight: ${D};
    line-height: ${L};
  }
  :host([control-size='small']) .root {
    height: 24px;
    gap: ${W};
    padding: 0 ${ae};
  }
  :host([control-size='small']) ::slotted([slot='start']),
  :host([control-size='small']) ::slotted([slot='end']) {
    font-size: ${J};
  }
  :host([control-size='large']) .control {
    font-size: ${J};
    font-weight: ${D};
    line-height: ${te};
  }
  :host([control-size='large']) .root {
    height: 40px;
    gap: ${Be};
    padding: 0 ${q};
  }
  :host([control-size='large']) ::slotted([slot='start']),
  :host([control-size='large']) ::slotted([slot='end']) {
    font-size: ${Qt};
  }
  :host([appearance='underline']) .root {
    background: ${ne};
    border: 0;
    border-radius: 0;
    border-bottom: ${N} solid ${be};
  }
  :host([appearance='underline']:hover) .root {
    border-bottom-color: ${Ze};
  }
  :host([appearance='underline']:active) .root {
    border-bottom-color: ${Je};
  }
  :host([appearance='underline']:focus-within) .root {
    border: 0;
    border-bottom-color: ${Je};
  }
  :host([appearance='underline']${$}) .root {
    border-bottom-color: ${de};
  }
  :host([appearance='filled-lighter']) .root,
  :host([appearance='filled-darker']) .root {
    border: ${N} solid ${_};
    box-shadow: ${Qo};
  }
  :host([appearance='filled-lighter']) .root {
    background: ${w};
  }
  :host([appearance='filled-darker']) .root {
    background: ${Ht};
  }
  :host([appearance='filled-lighter']:hover) .root,
  :host([appearance='filled-darker']:hover) .root {
    border-color: ${Yo};
  }
  :host([appearance='filled-lighter']:active) .root,
  :host([appearance='filled-darker']:active) .root {
    border-color: ${Yo};
    background: ${Ht};
  }
`;function vk(o={}){return m`
    <template @keydown="${(e,t)=>e.keydownHandler(t.event)}">
      <label part="label" for="control" class="label" ${F("controlLabel")}>
        <slot ${R("defaultSlottedNodes")}></slot>
      </label>
      <div class="root" part="root">
        ${ue(o)}
        <input
          class="control"
          part="control"
          id="control"
          @change="${(e,t)=>e.changeHandler(t.event)}"
          @input="${(e,t)=>e.inputHandler(t.event)}"
          autocomplete="${e=>e.autocomplete}"
          ?disabled="${e=>e.disabled}"
          list="${e=>e.list}"
          maxlength="${e=>e.maxlength}"
          minlength="${e=>e.minlength}"
          ?multiple="${e=>e.multiple}"
          name="${e=>e.name}"
          pattern="${e=>e.pattern}"
          placeholder="${e=>e.placeholder}"
          ?readonly="${e=>e.readOnly}"
          ?required="${e=>e.required}"
          size="${e=>e.size}"
          spellcheck="${e=>e.spellcheck}"
          type="${e=>e.type}"
          value="${e=>e.value}"
          ${F("control")}
        />
        ${Pe(o)}
      </div>
    </template>
  `}var ss=vk();var ls={name:Qm,registry:c.registry,shadowOptions:{delegatesFocus:!0},styles:as,template:ss};var K=class extends v{constructor(){super(...arguments),this.type=ns.text,this.dirtyValue=!1,this.committedValue="",this.isUserInput=!1,this.elementInternals=this.attachInternals()}currentValueChanged(e,t){this.value=t}defaultSlottedNodesChanged(e,t){P.enqueue(()=>{this.controlLabel&&(this.controlLabel.hidden=!t?.some(r=>r.nodeType===Node.ELEMENT_NODE||r.nodeType===Node.TEXT_NODE&&!!r.textContent?.trim()))})}initialValueChanged(){this.dirtyValue||(this.value=this.initialValue)}readOnlyChanged(){this.$fastController.isConnected&&(this.elementInternals.ariaReadOnly=`${!!this.readOnly}`)}requiredChanged(e,t){this.$fastController.isConnected&&(this.elementInternals.ariaRequired=`${!!t}`)}controlChanged(e,t){P.enqueue(()=>{this.$fastController.isConnected&&this.setValidity()})}static{this.formAssociated=!0}get validity(){return this.elementInternals.validity}get validationMessage(){return this.elementInternals.validationMessage||this.control.validationMessage}get value(){return y.track(this,"value"),this.currentValue}set value(e){this.currentValue=e,this.isUserInput||(this.committedValue=e??""),this.elementInternals&&this.control&&(this.control.value=e??"",this.setFormValue(e),this.setValidity(),y.notify(this,"value"))}get willValidate(){return this.elementInternals.willValidate}get form(){return this.elementInternals.form}changeHandler(e){return this.control.value!==this.committedValue&&this.emitChange(e),!0}emitChange(e){this.committedValue=this.control.value,this.setValidity(),this.$emit("change",e,{bubbles:!0,composed:!0})}checkValidity(){return this.elementInternals.checkValidity()}clickHandler(e){return e.target===this&&this.control?.click(),!0}connectedCallback(){super.connectedCallback(),this.setFormValue(this.value),this.setValidity(),Ce(this)}formResetCallback(){this.value=this.initialValue,this.dirtyValue=!1}implicitSubmit(){if(!this.elementInternals.form)return;if(this.elementInternals.form.elements.length===1){this.elementInternals.form.requestSubmit();return}let e=[...this.elementInternals.form.elements],t=e.find(i=>i.getAttribute("type")==="submit");if(t){t.click();return}e.filter(i=>Jm.includes(i.getAttribute("type")??"")).length>1||this.elementInternals.form.requestSubmit()}inputHandler(e){this.dirtyValue=!0,this.isUserInput=!0;try{this.value=this.control.value}finally{this.isUserInput=!1}return!0}keydownHandler(e){return e.key!=="Enter"||e.isComposing||e.keyCode===229||e.composedPath()[0]!==this.control||(this.control.value!==this.committedValue&&this.emitChange(),this.implicitSubmit()),!0}select(){this.control.select(),this.$emit("select")}setCustomValidity(e){this.elementInternals.setValidity({customError:!0},e),this.reportValidity()}reportValidity(){return this.elementInternals.reportValidity()}setFormValue(e,t){this.elementInternals?.setFormValue(e,e??t)}setValidity(e,t,r){if(this.elementInternals&&this.control){if(this.disabled){this.elementInternals.setValidity({});return}this.elementInternals.setValidity(e??this.control.validity,t??this.validationMessage,r??this.control)}}};a([l],K.prototype,"autocomplete",void 0);a([l({attribute:"current-value"})],K.prototype,"currentValue",void 0);a([f],K.prototype,"defaultSlottedNodes",void 0);a([l],K.prototype,"dirname",void 0);a([l({mode:"boolean"})],K.prototype,"disabled",void 0);a([l({attribute:"form"})],K.prototype,"formAttribute",void 0);a([l({attribute:"value",mode:"fromView"})],K.prototype,"initialValue",void 0);a([l],K.prototype,"list",void 0);a([l({converter:Q})],K.prototype,"maxlength",void 0);a([l({converter:Q})],K.prototype,"minlength",void 0);a([l({mode:"boolean"})],K.prototype,"multiple",void 0);a([l],K.prototype,"name",void 0);a([l],K.prototype,"pattern",void 0);a([l],K.prototype,"placeholder",void 0);a([l({attribute:"readonly",mode:"boolean"})],K.prototype,"readOnly",void 0);a([l({mode:"boolean"})],K.prototype,"required",void 0);a([l({converter:Q})],K.prototype,"size",void 0);a([l({converter:{fromView:o=>typeof o=="string"?["true",""].includes(o.trim().toLowerCase()):null,toView:o=>o.toString()}})],K.prototype,"spellcheck",void 0);a([l],K.prototype,"type",void 0);a([f],K.prototype,"control",void 0);a([f],K.prototype,"controlLabel",void 0);var Vo=class extends K{};Le(Vo,xe);Vo.define(ls);var rp={_100:"100",_200:"200",_300:"300",_400:"400",_500:"500",_600:"600",_700:"700",_800:"800",_900:"900",_1000:"1000"},ip={base:"base",numeric:"numeric",monospace:"monospace"},np={medium:"medium",regular:"regular",semibold:"semibold",bold:"bold"},ap={start:"start",end:"end",center:"center",justify:"justify"},eg=`${c.prefix}-text`;var cs=p`
  ${x("inline")}

  :host {
    font-family: ${k};
    font-size: ${A};
    line-height: ${E};
    font-weight: ${D};
    text-align: start;
  }

  :host([nowrap]),
  :host([nowrap]) ::slotted(*) {
    white-space: nowrap;
    overflow: hidden;
  }
  :host([truncate]),
  :host([truncate]) ::slotted(*) {
    text-overflow: ellipsis;
  }
  :host([block]) {
    display: block;
  }
  :host([italic]) {
    font-style: italic;
  }
  :host([underline]) {
    text-decoration-line: underline;
  }
  :host([strikethrough]) {
    text-decoration-line: line-through;
  }
  :host([underline][strikethrough]) {
    text-decoration-line: line-through underline;
  }
  :host([size='100']) {
    font-size: ${Lt};
    line-height: ${wo};
  }
  :host([size='200']) {
    font-size: ${H};
    line-height: ${L};
  }
  :host([size='400']) {
    font-size: ${J};
    line-height: ${te};
  }
  :host([size='500']) {
    font-size: ${st};
    line-height: ${eo};
  }
  :host([size='600']) {
    font-size: ${Qt};
    line-height: ${Wi};
  }
  :host([size='700']) {
    font-size: ${Oi};
    line-height: ${ji};
  }
  :host([size='800']) {
    font-size: ${Ri};
    line-height: ${Gi};
  }
  :host([size='900']) {
    font-size: ${_i};
    line-height: ${Xi};
  }
  :host([size='1000']) {
    font-size: ${Vi};
    line-height: ${qi};
  }
  :host([font='monospace']) {
    font-family: ${Dd};
  }
  :host([font='numeric']) {
    font-family: ${Ed};
  }
  :host([weight='medium']) {
    font-weight: ${Hd};
  }
  :host([weight='semibold']) {
    font-weight: ${V};
  }
  :host([weight='bold']) {
    font-weight: ${Jo};
  }
  :host([align='center']) {
    text-align: center;
  }
  :host([align='end']) {
    text-align: end;
  }
  :host([align='justify']) {
    text-align: justify;
  }

  ::slotted(*) {
    font: inherit;
    line-height: inherit;
    text-decoration-line: inherit;
    text-align: inherit;
    text-decoration-line: inherit;
    margin: 0;
  }
`;var ds=m`<slot></slot>`;var us={name:eg,registry:c.registry,styles:cs,template:ds};var Tr=class extends v{constructor(){super(...arguments),this.elementInternals=this.attachInternals()}};Tr.define(us);var sp=wt,lp=Nt,cp=Tt,tg=`${c.prefix}-toggle-button`;var ps=p`
  ${lt}

  :host(${le}) {
    border-color: ${ve};
    background-color: ${gi};
    color: ${C};
    border-width: ${N};
  }

  :host(${le}:hover) {
    border-color: ${Qe};
    background-color: ${qt};
  }

  :host(${le}:active) {
    border-color: ${St};
    background-color: ${Ko};
  }

  :host(${le}[appearance='primary']:not(:focus-visible)) {
    border-color: transparent;
  }

  :host(${le}[appearance='primary']) {
    background-color: ${hc};
    color: ${Ke};
  }

  :host(${le}[appearance='primary']:hover) {
    background-color: ${ki};
  }

  :host(${le}[appearance='primary']:active) {
    background-color: ${Si};
  }

  :host(${le}[appearance='subtle']) {
    border-color: transparent;
    background-color: ${vi};
    color: ${qo};
  }

  :host(${le}[appearance='subtle']:hover) {
    background-color: ${Kt};
    color: ${nt};
  }

  :host(${le}[appearance='subtle']:active) {
    background-color: ${Mt};
    color: ${at};
  }

  :host(${le}[appearance='outline']),
  :host(${le}[appearance='transparent']) {
    background-color: ${xi};
  }

  :host(${le}[appearance='outline']:hover),
  :host(${le}[appearance='transparent']:hover) {
    background-color: ${$o};
  }

  :host(${le}[appearance='outline']:active),
  :host(${le}[appearance='transparent']:active) {
    background-color: ${Bo};
  }

  :host(${le}[appearance='transparent']) {
    border-color: transparent;
    color: ${Xl};
  }

  :host(${le}[appearance='transparent']:hover) {
    color: ${yo};
  }

  :host(${le}[appearance='transparent']:active) {
    color: ${ko};
  }

  @media (forced-colors: active) {
    :host(${le}),
    :host(
        ${le}:is([appearance='primary'], [appearance='subtle'], [appearance='outline'], [appearance='transparent'])
      ) {
      background: SelectedItem;
    }

    :host(${le}[appearance='primary']) {
      color: SelectedItemText;
    }
  }
`;var hs=mn();var ms={name:tg,registry:c.registry,styles:ps,template:hs};var ho=class extends ot{pressedChanged(){this.setPressedState()}mixedChanged(){this.setPressedState()}press(){this.pressed=!this.pressed}connectedCallback(){super.connectedCallback(),this.setPressedState()}setPressedState(){this.elementInternals&&(this.elementInternals.ariaPressed=`${this.mixed?"mixed":!!this.pressed}`,T(this.elementInternals,"pressed",!!this.pressed||!!this.mixed))}};a([l({mode:"boolean"})],ho.prototype,"pressed",void 0);a([l({mode:"boolean"})],ho.prototype,"mixed",void 0);ho.define(ms);var dp={"above-start":"above-start",above:"above","above-end":"above-end","below-start":"below-start",below:"below","below-end":"below-end","before-top":"before-top",before:"before","before-bottom":"before-bottom","after-top":"after-top",after:"after","after-bottom":"after-bottom"},og=`${c.prefix}-tooltip`;var gs=p`
  ${x("inline-flex")}

  :host(:not(:popover-open)) {
    display: none;
  }

  :host {
    --position-area: block-start;
    --position-try-options: flip-block;
    --block-offset: ${$t};
    --inline-offset: ${X};
    background: ${w};
    border-radius: ${S};
    border: 1px solid ${_};
    box-sizing: border-box;
    color: ${C};
    display: inline-flex;
    filter: drop-shadow(0 0 2px ${bc}) drop-shadow(0 4px 8px ${vc});
    font-family: ${k};
    font-size: ${H};
    inset: unset;
    line-height: ${L};
    margin: unset; /* Remove browser default for [popover] */
    max-width: 240px;
    overflow: visible;
    padding: 4px ${we} 6px;
    position: absolute;
    position-area: var(--position-area);
    position-try-fallbacks: var(--position-try-options);
    width: auto;
    z-index: 1;
  }

  @supports (inset-area: block-start) {
    :host {
      inset-area: var(--position-area);
      position-try-fallbacks: var(--position-try-options);
    }
  }

  :host(:is([positioning^='above'], [positioning^='below'], :not([positioning]))) {
    margin-block: var(--block-offset);
  }

  :host(:is([positioning^='before'], [positioning^='after'])) {
    margin-inline: var(--inline-offset);
    --position-try-options: flip-inline;
  }

  :host([positioning='above-start']) {
    --position-area: block-start span-inline-end;
  }
  :host([positioning='above']) {
    --position-area: block-start;
  }
  :host([positioning='above-end']) {
    --position-area: block-start span-inline-start;
  }
  :host([positioning='below-start']) {
    --position-area: block-end span-inline-end;
  }
  :host([positioning='below']) {
    --position-area: block-end;
  }
  :host([positioning='below-end']) {
    --position-area: block-end span-inline-start;
  }
  :host([positioning='before-top']) {
    --position-area: inline-start span-block-end;
  }
  :host([positioning='before']) {
    --position-area: inline-start;
  }
  :host([positioning='before-bottom']) {
    --position-area: inline-start span-block-start;
  }
  :host([positioning='after-top']) {
    --position-area: inline-end span-block-end;
  }
  :host([positioning='after']) {
    --position-area: inline-end;
  }
  :host([positioning='after-bottom']) {
    --position-area: inline-end span-block-start;
  }
`;var fs=m`
  <template popover aria-hidden="true">
    <slot></slot>
  </template>
`;var bs={name:og,registry:c.registry,styles:gs,template:fs};var At=class extends v{positioningChanged(){this.setFallbackStyles()}get anchorElement(){let e=this.getRootNode();return(e instanceof ShadowRoot?e:document).getElementById(this.anchor??"")}constructor(){super(),this.elementInternals=this.attachInternals(),this.id=Ee("tooltip-"),this.defaultDelay=250,this.anchor="",this.anchorPositioningStyleElement=null,this.mouseenterAnchorHandler=()=>this.showTooltip(this.delay),this.mouseleaveAnchorHandler=()=>this.hideTooltip(this.delay),this.focusAnchorHandler=()=>this.showTooltip(0),this.blurAnchorHandler=()=>this.hideTooltip(0),this.anchorPositioningReady=!1,this.elementInternals.role="tooltip"}connectedCallback(){if(super.connectedCallback(),this.popover??="auto",!this.anchorElement)return;let e=this.anchorElement.style.anchorName||`--${this.anchor}`,t=this.anchorElement.getAttribute("aria-describedby");if(this.anchorElement.setAttribute("aria-describedby",t?`${t} ${this.id}`:this.id),this.anchorElement.addEventListener("focus",this.focusAnchorHandler),this.anchorElement.addEventListener("blur",this.blurAnchorHandler),this.anchorElement.addEventListener("mouseenter",this.mouseenterAnchorHandler),this.anchorElement.addEventListener("mouseleave",this.mouseleaveAnchorHandler),Wr){Ih||(this.anchorElement.style.anchorName=e,this.style.positionAnchor=e);return}P.enqueue(()=>this.setFallbackStyles())}disconnectedCallback(){if(this.anchorElement?.removeEventListener("focus",this.focusAnchorHandler),this.anchorElement?.removeEventListener("blur",this.blurAnchorHandler),this.anchorElement?.removeEventListener("mouseenter",this.mouseenterAnchorHandler),this.anchorElement?.removeEventListener("mouseleave",this.mouseleaveAnchorHandler),this.anchorElement){let t=(this.anchorElement.getAttribute("aria-describedby")??"").trim().split(/\s+/).filter(r=>r!==this.id);t.length?this.anchorElement.setAttribute("aria-describedby",t.join(" ")):this.anchorElement.removeAttribute("aria-describedby")}super.disconnectedCallback()}showTooltip(e=this.defaultDelay){if(!this.anchorPositioningReady){this.setFallbackStyles().then(()=>{this.showTooltip(e)});return}setTimeout(()=>{this.setAttribute("aria-hidden","false"),this.showPopover()},e)}hideTooltip(e=this.defaultDelay){setTimeout(()=>{if(this.matches(":hover")||this.anchorElement?.matches(":hover")){this.hideTooltip(e);return}this.setAttribute("aria-hidden","true"),this.hidePopover()},e)}async setFallbackStyles(){if(Wr){this.anchorPositioningReady=!0;return}if(!this.anchorElement)return;let e=this.anchorElement.style.anchorName||`--${this.anchor}`;this.anchorPositioningStyleElement||(this.anchorPositioningStyleElement=document.createElement("style"),document.head.append(this.anchorPositioningStyleElement));let[t,r]=this.positioning?.split("-")??[];r||((t==="above"||t==="below")&&(r="centerX"),(t==="before"||t==="after")&&(r="centerY"));let i={above:"bottom: anchor(top);",below:"top: anchor(bottom);",before:"right: anchor(left);",after:"left: anchor(right);"},n=i[t]??i.above,s={start:"left: anchor(left);",end:"right: anchor(right);",top:"top: anchor(top);",bottom:"bottom: anchor(bottom);",centerX:"left: anchor(center); translate: -50% 0;",centerY:"top: anchor(center); translate: 0 -50%;"},d=s[r]??s.centerX;this.anchorPositioningStyleElement.textContent=`
      #${this.anchor} {
        anchor-name: ${e};
      }
      #${this.id} {
        inset: unset;
        position-anchor: ${e};
        position: fixed;
        ${n}
        ${d}
      }
    `,window.CSS_ANCHOR_POLYFILL&&(await window.CSS_ANCHOR_POLYFILL({elements:[this.anchorPositioningStyleElement]}),this.anchorPositioningReady=!0)}};a([l],At.prototype,"id",void 0);a([l({converter:Q})],At.prototype,"delay",void 0);a([l],At.prototype,"positioning",void 0);a([l],At.prototype,"anchor",void 0);At.define(bs);var rg=`${c.prefix}-tree`;var vs=p`
  ${x("block")}

  :host {
    outline: none;
  }
`;var xs=m`
  <template
    focusgroup="menu inline block nowrap nomemory"
    @click="${(o,e)=>o.clickHandler(e.event)}"
    @keydown="${(o,e)=>o.keydownHandler(e.event)}"
    @change="${(o,e)=>o.changeHandler(e.event)}"
    @toggle="${o=>o.itemToggleHandler()}"
  >
    <slot ${F("defaultSlot")} @slotchange="${o=>o.handleDefaultSlotChange()}"></slot>
  </template>
`;var ys={name:rg,registry:c.registry,styles:vs,template:xs};var hl={subtle:"subtle",subtleAlpha:"subtle-alpha",transparent:"transparent"},ml={small:"small",medium:"medium"};function it(o,e="-tree-item"){return o?.nodeType!==Node.ELEMENT_NODE?!1:o.tagName.toLowerCase().endsWith(e)}var ig=`${c.prefix}-tree-item`;var Vt=class extends v{defaultSlotChanged(){this.handleDefaultSlotChange()}constructor(){super(),this.currentSelected=null,this.elementInternals=this.attachInternals(),this.elementInternals.role="tree"}childTreeItemsChanged(){this.updateCurrentSelected()}updateCurrentSelected(){let e=this.querySelector("[selected]");this.currentSelected=e}keydownHandler(e){if(e.defaultPrevented)return;let t=e.target;if(!it(t)||this.childTreeItems.length<1)return!0;switch(e.key){case"ArrowLeft":{t?.childTreeItems?.length&&t.expanded?t.expanded=!1:it(t.parentElement)&&t.parentElement.focus();return}case"ArrowRight":{if(t?.childTreeItems?.length)if(!t.expanded)t.expanded=!0;else return!0;return}case"Enter":{this.clickHandler(e);return}case" ":{t.selected=!0;return}}return!0}clickHandler(e){if(e.defaultPrevented)return;if(!it(e.target))return!0;let t=e.target;t.toggleExpansion(),t.selected=!0}changeHandler(e){if(e.defaultPrevented)return;if(!it(e.target))return!0;let t=e.target;t.selected?(this.currentSelected&&this.currentSelected!==t&&it(this.currentSelected)&&(this.currentSelected.selected=!1),this.currentSelected=t):!t.selected&&this.currentSelected===t&&(this.currentSelected=null)}handleDefaultSlotChange(){this.childTreeItems=this.defaultSlot.assignedElements().filter(e=>it(e))}get descendantTreeItems(){let e=[],t=r=>{if(r)for(let i of r)e.push(i),t(i.childTreeItems)};return t(this.childTreeItems),e}};a([f],Vt.prototype,"currentSelected",void 0);a([f],Vt.prototype,"defaultSlot",void 0);a([f],Vt.prototype,"childTreeItems",void 0);var mo=class extends Vt{constructor(){super(...arguments),this.size=ml.small,this.appearance=hl.subtle}sizeChanged(){this.updateSizeAndAppearance()}appearanceChanged(){this.updateSizeAndAppearance()}childTreeItemsChanged(){super.childTreeItemsChanged(),this.updateSizeAndAppearance(),this.fgItems??=new _t(()=>this.descendantTreeItems.filter(e=>!e.isHidden),()=>this.currentSelected??null),this.fg?this.fg.update():this.fg=new uo(this,this.fgItems,{definition:{behavior:"menu",axis:void 0,memory:!1}})}disconnectedCallback(){this.fg?.disconnect(),super.disconnectedCallback()}updateSizeAndAppearance(){this.childTreeItems?.length&&this.childTreeItems.forEach(e=>{e.size=this.size,e.appearance=this.appearance})}itemToggleHandler(){this.fg?.update()}};a([l],mo.prototype,"size",void 0);a([l],mo.prototype,"appearance",void 0);mo.define(ys);var ks=p`
  ${x("block")}

  :host {
    --_subitem-padding-inline-start: ${No};

    outline: none;
    font-size: ${A};
    line-height: ${E};
  }

  :host([size='small']) {
    --_subitem-padding-inline-start: ${q};
  }

  :host(:focus-visible) .positioning-region {
    box-shadow: ${Ki} ${Ki} ${Ki} ${To}
      ${G} inset;
  }

  /**
   * Default variants:
   * Size - medium
   * Appearance - subtle
   */
  .positioning-region {
    display: flex;
    align-items: center;
    justify-content: space-between;
    cursor: pointer;
    height: ${Vd};
    padding-inline-end: ${se};
    border-radius: ${S};
    background-color: ${bi};
    color: ${ge};
    gap: ${X};
  }

  @media (prefers-contrast: more) {
    :host(:focus-visible) .positioning-region {
      outline: 1px solid ${G};
    }
  }

  .content {
    display: flex;
    align-items: center;
    gap: ${X};
  }

  .chevron {
    display: flex;
    align-items: center;
    flex-shrink: 0;
    justify-content: center;
    width: ${No};
    height: ${Ot};
    transition: transform ${Po} ${Zi};
    transform: rotate(0deg);
  }

  .chevron:dir(rtl) {
    transform: rotate(180deg);
  }

  .chevron svg {
    inline-size: 12px;
    block-size: 12px;
  }

  .aside {
    display: flex;
    align-items: center;
  }

  .positioning-region:hover {
    background-color: ${Kt};
    color: ${nt};
  }

  .positioning-region:active {
    background-color: ${Mt};
    color: ${at};
  }

  ::slotted([slot='start']),
  ::slotted([slot='end']),
  ::slotted(:not([slot])) {
    display: flex;
    align-items: center;
    min-width: 0;
  }

  ::slotted([slot='start']) {
    flex-shrink: 0;
  }

  ::slotted(:not([slot])) {
    padding-inline: ${W};
  }

  .items {
    display: none;
    padding-inline-start: var(--_subitem-padding-inline-start);
  }

  :host([expanded]) .items {
    display: block;
  }

  :host([empty]) .chevron,
  :host([empty]) .items {
    visibility: hidden;
  }

  :host([selected]) .positioning-region {
    background-color: ${vi};
    color: ${qo};
  }

  :host([selected]) .content,
  :host([selected]) .chevron {
    color: ${Kl};
  }

  :host([size='small']) .positioning-region {
    height: ${Ot};
    padding-inline-start: ${q};
  }

  :host([appearance='subtle-alpha']) .positioning-region:hover {
    background-color: ${dc};
  }

  :host([appearance='subtle-alpha']) .positioning-region:active {
    background-color: ${uc};
  }

  :host([appearance='subtle-alpha'][selected]) .positioning-region {
    background-color: ${pc};
    color: ${qo};
  }

  :host([appearance='transparent']) .positioning-region {
    background-color: ${ne};
  }

  :host([appearance='transparent']) .positioning-region:hover {
    background-color: ${$o};
  }

  :host([appearance='transparent']) .positioning-region:active {
    background-color: ${Bo};
  }

  :host([appearance='transparent'][selected]) .positioning-region {
    background-color: ${xi};
    color: ${qo};
  }

  :host([expanded]) .chevron {
    transform: rotate(90deg);
  }
`;var xk=m`
  <svg viewBox="0 0 12 12" fill="currentColor">
    <path
      d="M4.65 2.15a.5.5 0 000 .7L7.79 6 4.65 9.15a.5.5 0 10.7.7l3.5-3.5a.5.5 0 000-.7l-3.5-3.5a.5.5 0 00-.7 0z"
    ></path>
  </svg>
`,Ss=m`
  <template tabindex="0" ?focusgroupstart="${o=>o.selected}">
    <div class="positioning-region" part="positioning-region">
      <div class="content" part="content">
        <span class="chevron" part="chevron" aria-hidden="true">
          <slot name="chevron">${xk}</slot>
        </span>
        <slot name="start"></slot>
        <slot></slot>
        <slot name="end"></slot>
      </div>
      <div class="aside" part="aside">
        <slot name="aside"></slot>
      </div>
    </div>
    <div role="group" class="items" part="items">
      <slot name="item" ${F("itemSlot")} @slotchange="${o=>o.handleItemSlotChange()}"></slot>
    </div>
  </template>
`;var $s={name:ig,registry:c.registry,styles:ks,template:Ss};var go=class extends v{itemSlotChanged(){this.handleItemSlotChange()}constructor(){super(),this.elementInternals=this.attachInternals(),this.expanded=!1,this.empty=!1,this.childTreeItems=[],this.elementInternals.role="treeitem"}connectedCallback(){super.connectedCallback(),this.tabIndex=Number(this.getAttribute("tabindex")||"0"),it(this.parentElement)&&(this.slot||="item"),Ce(this)}expandedChanged(e,t){this.$emit("toggle",{oldState:e?"open":"closed",newState:t?"open":"closed"}),T(this.elementInternals,"expanded",t),this.childTreeItems?.length&&(this.elementInternals.ariaExpanded=t?"true":"false",requestAnimationFrame(()=>{let r=document.createTreeWalker(this,NodeFilter.SHOW_ELEMENT,i=>it(i)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP);for(;r.nextNode();){let i=r.currentNode;t?i.removeAttribute("focusgroup"):(i.selected&&(i.selected=!1),i.setAttribute("focusgroup","none"))}}))}selectedChanged(e,t){this.$emit("change"),this.elementInternals&&(T(this.elementInternals,"selected",t),this.elementInternals.ariaSelected=t?"true":"false")}childTreeItemsChanged(){this.empty=this.childTreeItems?.length===0,this.updateChildTreeItems()}updateChildTreeItems(){this.childTreeItems?.length&&(this.expanded||(this.expanded=Array.from(this.querySelectorAll("[selected]")).some(e=>it(e))))}toggleExpansion(){this.childTreeItems?.length&&(this.expanded=!this.expanded)}get isNestedItem(){return it(this.parentElement)}get isHidden(){let e=this.parentElement;for(;it(e);){if(!e.expanded)return!0;e=e.parentElement}return!1}handleItemSlotChange(){this.childTreeItems=this.itemSlot.assignedElements().filter(e=>it(e))}};a([f],go.prototype,"itemSlot",void 0);a([l({mode:"boolean"})],go.prototype,"expanded",void 0);a([l({mode:"boolean"})],go.prototype,"selected",void 0);a([l({mode:"boolean"})],go.prototype,"empty",void 0);a([f],go.prototype,"childTreeItems",void 0);var fo=class extends go{constructor(){super(...arguments),this.size=ml.small,this.appearance=hl.subtle}sizeChanged(){this.updateSizeAndAppearance()}appearanceChanged(){this.updateSizeAndAppearance()}childTreeItemsChanged(){super.childTreeItemsChanged(),this.updateSizeAndAppearance()}updateSizeAndAppearance(){this.childTreeItems?.length&&this.childTreeItems.forEach(e=>{e.size=this.size,e.appearance=this.appearance})}};a([l],fo.prototype,"size",void 0);a([l],fo.prototype,"appearance",void 0);fo.define($s);var yk="adoptedStyleSheets"in document,kk="CSSScopeRule"in window,up=new Map,pp=new Map,ws=new Map,hp=new Map,Bs=new CSSStyleSheet;function mp(o,e=document){if(!(!e||!Nk(e))){if(!yk||e instanceof HTMLElement&&!e.shadowRoot&&!kk){let t=e===document?document.documentElement:e;Ak(o,t);return}[document,document.documentElement,document.body].includes(e)?Tk(o):Pk(o,e)}}var Sk=/^[a-zA-Z_-][a-zA-Z0-9_-]*$/;function $k(o){return Sk.test(o)?o:""}var Bk=/(;|{|}|\/\*|\*\/|@import|url\s*\(|expression\s*\(|javascript:)/i;function wk(o){return Bk.test(o)?"":o}function gp(o){return up.has(o)||up.set(o,Object.keys(o).reduce((e,t)=>{let r=$k(t),i=wk(o[t].toString());return r&&i?`${e}--${r}:${i};`:e},"")),up.get(o)}function Nk(o){return[document,document.documentElement].includes(o)||o instanceof HTMLElement&&!!o.closest("body")}function Tk(o){if(o===null){document.adoptedStyleSheets.includes(Bs)&&Bs.replaceSync("");return}Bs.replaceSync(`
    html {
      ${gp(o)}
    }
  `),document.adoptedStyleSheets.includes(Bs)||document.adoptedStyleSheets.push(Bs)}function Pk(o,e){if(o===null){e.shadowRoot&&ws.has(e)?ws.get(e).replaceSync(""):(delete e.dataset.fluentTheme,ng(e));return}e.shadowRoot?Ck(e).replaceSync(`
      :host {
        ${gp(o)}
      }
    `):(e.dataset.fluentTheme=Fk(o),ng(e))}function Ck(o){if(!ws.has(o)){let e=new CSSStyleSheet;ws.set(o,e),o.shadowRoot?.adoptedStyleSheets.push(e)}return ws.get(o)}function Fk(o){if(!pp.has(o)){let e=Ee("fluent-theme-"),t=new CSSStyleSheet;pp.set(o,e),t.replaceSync(`
      @scope ([data-fluent-theme="${e}"]) {
        :scope {
          ${gp(o)}
        }
      }
    `),document.adoptedStyleSheets.push(t)}return pp.get(o)}function Ak(o,e){let t;if(o===null){if(!hp.has(e))return;t=hp.get(e)}else hp.set(e,o),t=o;for(let[r,i]of Object.entries(t))o===null?e.style.removeProperty(`--${r}`):e.style.setProperty(`--${r}`,i.toString())}var{userAgent:Ik}=navigator,zk=/\bAppleWebKit\/[\d+\.]+\b/.test(Ik);function ng(o){if(!zk)return;let e="visibility",t="hidden",r=o.style.getPropertyValue(e);o.style.setProperty(e,t),P.process(),o.style.setProperty(e,r)}return ug(Dk);})();
