(function(){if(!window.__abyssBoot){window.__abyssBoot=!0;var s=document.createElement("style");s.id="abyss-appletv-css",s.textContent=`@font-face{font-family:Material Icons Round;font-style:normal;font-weight:400;src:url(https://cdn.jsdelivr.net/npm/material-icons@1.13.12/iconfont/material-icons-round.woff2) format("woff2")}.material-icons-round,.material-symbols-rounded,[class*=material-icons]{font-family:Material Icons Round!important;font-weight:400;font-style:normal;line-height:1;letter-spacing:normal;text-transform:none;display:inline-block;white-space:nowrap;word-wrap:normal;direction:ltr;-webkit-font-feature-settings:"liga";font-feature-settings:"liga";-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}:root{--abyss-accent: 245, 245, 247;--abyss-accent-channel: 245 245 247;--abyss-radius: 12px;--abyss-glass-tint: 42, 42, 42;--abyss-ease: cubic-bezier(.16, 1, .3, 1);--abyss-ease-snappy: cubic-bezier(.4, 0, .2, 1);--abyss-backdrop-blur: 23px;--abyss-glass-blur: 15px}html[data-theme=dark]{--jf-palette-primary-main: rgb(var(--abyss-accent));--jf-palette-primary-mainChannel: var(--abyss-accent-channel);--jf-palette-primary-contrastText: #121212;--jf-palette-secondary-main: rgb(var(--abyss-accent));--jf-palette-secondary-mainChannel: var(--abyss-accent-channel);--jf-palette-secondary-contrastText: #121212;--jf-palette-AppBar-defaultBg: rgba(var(--abyss-glass-tint), .92);--jf-palette-AppBar-transparentBg: rgba(var(--abyss-glass-tint), .72);--jf-card-borderRadius: var(--abyss-radius);--jf-palette-error-main: #f92672;--jf-palette-error-light: rgb(249, 38, 114);--jf-palette-error-dark: rgb(172, 26, 78)}#reactRoot{scrollbar-gutter:stable}body{font-family:Google Sans,sans-serif;font-optical-sizing:auto;font-style:normal;font-variation-settings:"GRAD" 0;overscroll-behavior:none}.material-icons{font-family:Material Icons Round!important;font-weight:400;font-style:normal;line-height:1;letter-spacing:normal;text-transform:none;display:inline-block;white-space:nowrap;word-wrap:normal;direction:ltr;font-feature-settings:"liga";-webkit-font-feature-settings:"liga";-webkit-font-smoothing:antialiased}:root{scrollbar-color:rgba(var(--abyss-accent),.8) #0000!important}::-webkit-scrollbar-track-piece{background-color:#0000}::-webkit-scrollbar-corner{background-color:#0000}::-webkit-scrollbar-thumb{background:rgba(var(--abyss-accent),.8)!important;border-radius:var(--abyss-radius)}fieldset{border:1px solid rgba(40,40,40,.8);border-radius:.4em}progress{border-radius:var(--abyss-radius);background:#00000080!important;border:1px solid rgba(var(--abyss-accent),.22)}progress::-webkit-progress-bar{border-radius:var(--abyss-radius);background:#00000080!important;border:0px solid rgba(var(--abyss-accent),.22)}progress::-moz-progress-bar{border-radius:var(--abyss-radius);background-color:rgba(var(--abyss-accent),.75)}progress::-webkit-progress-value{border-radius:var(--abyss-radius);background-color:rgba(var(--abyss-accent),.75)}.taskProgressOuter,.taskProgressInner{border-radius:var(--abyss-radius)!important}.taskProgressOuter{background:#00000080!important;border:1px solid rgba(var(--abyss-accent),.22)}.taskProgressInner,#videoOsdPage .sliderMarker.watched{background:rgba(var(--abyss-accent),1)!important}#videoOsdPage .sliderMarker.unwatched,.mdl-slider-background-flex{background:#4d4d4d!important}#divRunningTasks span,#scheduledTasksPage span{color:rgba(var(--abyss-accent),.75)!important}::selection{background:rgba(var(--abyss-accent),.25);color:rgb(var(--abyss-accent))}::-moz-selection{background:rgba(var(--abyss-accent),.25);color:rgb(var(--abyss-accent))}:focus-visible{outline-color:rgba(var(--abyss-accent),.6)!important}input:focus,textarea:focus,select:focus,.emby-input:focus,.emby-textarea:focus,.emby-select:focus,.emby-select-withcolor:focus,.checkboxOutline:focus{border-color:rgba(var(--abyss-accent),.4)!important}input[type=checkbox]:checked,input[type=radio]:checked{accent-color:rgb(var(--abyss-accent))}:root{accent-color:rgb(var(--abyss-accent))}.headerTabs.sectionTabs{text-size-adjust:110%;font-size:110%;padding-top:8px;margin-top:-2em;width:fit-content;max-width:95vw;align-self:center!important;border-radius:50px}.pageTitle{margin-top:auto;margin-bottom:auto;font-size:x-large;opacity:.8;font-weight:500;border-radius:12px}.pageTitle:not(:empty){padding:0 12px}.pageTitle.pageTitleWithLogo.pageTitleWithDefaultLogo,#tvRecommendedPage .pageTitle,#moviesPage .pageTitle,#musicRecommendedPage .pageTitle,#itemDetailPage .pageTitle{display:none!important}#videoOsdPage .pageTitle{display:flex!important}.settingsContainer .MuiTypography-h2,.sectionTitle{font-weight:600}.settingsContainer .MuiTypography-h2,.homeScreenSettingsContainer .sectionTitle,#quickConnectPreferencesPage .sectionTitle,.settingsContainer .sectionTitle{font-size:xx-large}.settingsContainer .MuiTypography-h2{margin-block-start:.83em}.settingsContainer .MuiInputBase-root.MuiFilledInput-underline:after,.settingsContainer .MuiInputBase-root.MuiFilledInput-underline:before{border-bottom:none!important}#favoritesTab .sectionTitle,.homeSectionsContainer .sectionTitle{margin-left:.4em!important;margin-top:.2em!important;margin-bottom:.2em!important}.sectionTitleTextButton>.material-icons{margin:0}.sectionTitleTextButton:not(.padded-left){padding:4px 12px 6px 6px!important;margin-left:-6px!important;border-radius:var(--abyss-radius)}.sectionTitleTextButton>.sectionTitle{margin-right:16px}.inputLabel,.selectLabel,.checkboxLabel{font-weight:500}.cardText{padding:.06em .5em 0 .06em;font-weight:200;font-size:medium;opacity:.8}.cardText-first{margin-top:4px!important;font-weight:600;font-size:larger!important;opacity:1!important}.cardTextCentered,.cardTextCentered>.textActionButton{text-align:left!important}.itemName{margin:.5em 0!important}.starIcon{color:rgba(var(--abyss-accent),.8)}.dialog{font-weight:500}.formDialogHeaderTitle{font-weight:700!important;margin-left:0!important}#dialogToc{overflow:clip;display:flex;flex-direction:column}#dialogToc .toc{overflow-y:scroll}#dialogToc .toc li{margin-bottom:12px}.headerTop{padding:2em 0!important}.skinHeader{background-color:transparent;display:flex!important;justify-items:center!important;align-self:center!important;justify-content:center!important}.skinHeader.semiTransparent{background-color:transparent}.skinHeader-withBackground:before{content:"";position:fixed;top:0;left:0;right:0;height:8em;pointer-events:none;background:none;z-index:1}.headerLeft,.headerRight{padding:0 31px;align-items:center}.headerUserButtonRound{border-radius:50px!important}.alphaPicker-fixed-right{align-self:center}.alphaPicker-fixed-right .MuiPaper-root{background:rgba(var(--abyss-glass-tint),.2);-webkit-backdrop-filter:blur(var(--abyss-glass-blur));backdrop-filter:blur(var(--abyss-glass-blur));padding:2px!important;border-radius:50px!important}.alphaPicker-fixed-right .MuiPaper-root .MuiButtonBase-root{border-radius:50px!important;font-family:monospace;padding:0 7.5px;margin:1px 0}.MuiTouchRipple-root{color:rgb(var(--abyss-accent))}header.MuiAppBar-root>.MuiToolbar-root{position:relative}header.MuiAppBar-root>.MuiToolbar-root>.MuiStack-root:first-of-type{position:absolute;left:45%;transform:translate(-45%)}html[data-theme=dark] header.MuiAppBar-root>.MuiToolbar-root:nth-of-type(2) .MuiButtonBase-root{-webkit-backdrop-filter:blur(var(--abyss-glass-blur));backdrop-filter:blur(var(--abyss-glass-blur))}header.MuiAppBar-root>.MuiToolbar-root>.MuiBox-root:last-child{order:initial;margin-right:initial}header.MuiAppBar-root>.MuiToolbar-root>.MuiStack-root:last-child{overflow:scroll;scrollbar-width:none}header.MuiAppBar-root>.MuiToolbar-root>.MuiStack-root:last-child .MuiButtonGroup-root:nth-last-child(2) .MuiButtonBase-root{border-radius:12px!important;padding:.56rem!important}header.MuiAppBar-root>.MuiToolbar-root:nth-child(2)>.MuiBox-root>.MuiChip-root{font-family:Google Sans,sans-serif!important;font-size:medium;font-weight:500;padding:.75rem 0;height:auto;background-color:transparent!important;color:rgba(var(--abyss-accent),.78);border-radius:var(--abyss-radius)!important;margin:0;transition:background-color .25s var(--abyss-ease),color .25s var(--abyss-ease),transform .25s var(--abyss-ease);-webkit-backdrop-filter:blur(var(--abyss-glass-blur));backdrop-filter:blur(var(--abyss-glass-blur))}header.MuiAppBar-root>.MuiToolbar-root:has(>.MuiStack-root:first-of-type)>.MuiBox-root:last-child{order:-1;margin-right:auto}body:has(#videoOsdPage:not(.hide)) header.MuiAppBar-root>.MuiToolbar-root>.MuiBox-root:last-child{order:initial;margin-right:initial}html[data-theme=dark] .MuiBox-root .tabContent.pageTabContent.is-active.abyss-spotlight-active .featurediframe.focusable{margin-top:52px}html[data-theme=dark] header.MuiAppBar-root{color:rgb(var(--abyss-accent));background-color:transparent!important;background:transparent!important;background-image:none!important;box-shadow:none!important;--Paper-shadow: none;--Paper-overlay: none}html[data-theme=dark] header.MuiAppBar-root{background:transparent!important;overflow:visible}html[data-theme=dark] .MuiButton-icon img[src*=icon-transparent]{max-height:.85em!important;max-width:.85em!important;opacity:.85;filter:brightness(0) invert(1)}html[data-theme=dark] header.MuiAppBar-root:has(>.MuiToolbar-root+.MuiToolbar-root):after{content:"";position:fixed;top:0;left:0;right:0;height:10rem;z-index:-1;pointer-events:none;background:linear-gradient(to bottom,#0000008c,#00000047 55%,#0000);-webkit-backdrop-filter:blur(var(--abyss-glass-blur));backdrop-filter:blur(var(--abyss-glass-blur));-webkit-mask-image:linear-gradient(to bottom,black 0%,black 55%,transparent 100%);mask-image:linear-gradient(to bottom,black 0%,black 55%,transparent 100%)}html[data-theme=dark] header.MuiAppBar-root.MuiAppBar-positionFixed{border:none;--Paper-shadow: none !important}html[data-theme=dark] header.MuiAppBar-root .MuiStack-root:first-of-type{border-radius:50px;padding:4px;overflow:auto;scrollbar-width:none;box-shadow:0 4px 30px #0000001a;border:1px solid rgba(87,87,87,0);-webkit-backdrop-filter:blur(var(--abyss-glass-blur))!important;backdrop-filter:blur(var(--abyss-glass-blur))!important;background-color:transparent;transition:all .45s var(--abyss-ease)}html[data-theme=dark] header.MuiAppBar-root.MuiPaper-elevation1 .MuiStack-root:first-of-type{border:1px solid rgba(87,87,87,.18);background-color:rgba(var(--abyss-glass-tint),.69)!important;transition:all .45s var(--abyss-ease)}html[data-theme=dark] header.MuiAppBar-root .MuiToolbar-root:first-of-type .MuiButtonBase-root{border-radius:50px}html[data-theme=dark] header.MuiAppBar-root .MuiButtonBase-root.MuiIconButton-root{border-radius:var(--abyss-radius)!important;background:transparent!important;-webkit-backdrop-filter:blur(var(--abyss-glass-blur))!important;backdrop-filter:blur(var(--abyss-glass-blur))!important}html[data-theme=dark] header.MuiAppBar-root .MuiButtonBase-root.MuiIconButton-root:has(.MuiAvatar-root){border-radius:50px!important;padding:0!important;margin-left:.48rem}html[data-theme=dark] header.MuiAppBar-root>.MuiToolbar-root:not(:has(>.MuiStack-root:first-of-type))>.MuiButtonBase-root:first-child{margin:0 8px!important}html[data-theme=dark] header.MuiAppBar-root .MuiBox-root{gap:.48rem}html[data-theme=dark] .MuiToolbar-root{min-height:64px}html[data-theme=dark] .MuiTypography-root{font-family:Google Sans,sans-serif!important}html[data-theme=dark] .MuiToolbar-root .MuiButton-root,html[data-theme=dark] .MuiToolbar-root .MuiIconButton-root{color:rgba(var(--abyss-accent),.78);border-radius:var(--abyss-radius);transition:background-color .25s var(--abyss-ease),color .25s var(--abyss-ease),transform .25s var(--abyss-ease)}html[data-theme=dark] .MuiToolbar-root .MuiButton-root{min-width:auto;padding:.56rem 1rem;font-family:inherit;font-weight:600;line-height:1.25;text-transform:none}html[data-theme=dark] .MuiToolbar-root .MuiIconButton-root{padding:.6rem}html[data-theme=dark] .MuiToolbar-root .MuiButtonGroup-root{border-radius:50px;gap:.1rem;box-shadow:none}.MuiToolbar-root .MuiButtonGroup-root .MuiButtonBase-root{border:none}.MuiButtonGroup-root .MuiButtonGroup-firstButton{border-top-left-radius:50px!important;border-bottom-left-radius:50px!important}.MuiButtonGroup-root .MuiButtonGroup-lastButton{border-top-right-radius:50px!important;border-bottom-right-radius:50px!important}html[data-theme=dark] .MuiToolbar-root .MuiButton-root:hover,html[data-theme=dark] .MuiToolbar-root .MuiIconButton-root:hover{color:rgb(var(--abyss-accent));background-color:rgba(var(--abyss-accent),.12)}html[data-theme=dark] .MuiToolbar-root .MuiButton-root.MuiButton-colorPrimary{color:#121212;background-color:rgb(var(--abyss-accent))}html[data-theme=dark] .MuiToolbar-root .MuiButton-root.MuiButton-colorPrimary:hover{color:#121212;background-color:rgba(var(--abyss-accent),.88)}html[data-theme=dark] .MuiDrawer-paper,html[data-theme=dark] .MuiMenu-paper,html[data-theme=dark] .MuiDialog-paper{color:rgb(var(--abyss-accent));background-color:rgba(var(--abyss-glass-tint),.72);background-image:none;border:1px solid rgba(var(--abyss-accent),.16);box-shadow:0 8px 36px #00000052;-webkit-backdrop-filter:blur(var(--abyss-glass-blur));backdrop-filter:blur(var(--abyss-glass-blur))}html[data-theme=dark] .MuiDrawer-paper{background-color:rgba(var(--abyss-glass-tint),.69);border-radius:32px!important;box-shadow:0 4px 30px #0000001a;border:solid 1px rgba(245,245,247,.2)!important;left:24px;top:24px;bottom:24px;padding:24px 0;max-height:stretch;min-width:fit-content;width:42vw}html[data-theme=dark] .MuiDrawer-paper .MuiDivider-root{display:none}html[data-theme=dark] .MuiDrawer-paper .MuiListItemIcon-root{background:#cccccf69;border-radius:50px;padding:10px;min-width:auto;margin-right:.75em}html[data-theme=dark] .MuiDrawer-paper .MuiListItemIcon-root img[src*=icon-transparent]{max-height:24px!important;max-width:24px!important;opacity:.85;filter:brightness(0) invert(1)}html[data-theme=dark] .MuiDrawer-paper .MuiListItemButton-root:hover .MuiListItemIcon-root img[src*=icon-transparent],html[data-theme=dark] .MuiDrawer-paper .MuiListItemButton-root.Mui-selected .MuiListItemIcon-root img[src*=icon-transparent]{filter:brightness(0) invert(0)}html[data-theme=dark] .MuiDrawer-paper .MuiListItemText-root .MuiTypography-root{font-weight:500;font-size:large}html[data-theme=dark] .MuiListItemButton-root:hover .MuiListItemText-root .MuiTypography-root,html[data-theme=dark] .MuiListItemButton-root.Mui-selected .MuiListItemText-root .MuiTypography-root{font-weight:700;color:#121212}html[data-theme=dark] .MuiDrawer-paper .MuiListSubheader-root{margin:.9em 0 .2em;letter-spacing:.02em;opacity:.5;font-weight:600;font-size:medium}html[data-theme=dark] .MuiMenu-paper{border-radius:24px;padding:0 8px}html[data-theme=dark] .MuiMenu-paper .MuiButtonBase-root{border-radius:16px;padding:12px 16px}html[data-theme=dark] .MuiDialog-paper{border-radius:var(--abyss-radius)}html[data-theme=dark] .MuiListItemButton-root{margin:2px 8px;padding:.5em .9em!important;margin-bottom:2px!important;border-radius:12px!important;transition:background-color .25s var(--abyss-ease),color .25s var(--abyss-ease)}html[data-theme=dark] .MuiListItemButton-root:hover,html[data-theme=dark] .MuiMenu-paper .MuiButtonBase-root:hover{background:rgb(var(--abyss-accent))!important;color:#121212}html[data-theme=dark] .MuiListItemButton-root:hover .MuiSvgIcon-root,html[data-theme=dark] .MuiListItemButton-root.Mui-selected .MuiSvgIcon-root,html[data-theme=dark] .MuiMenu-paper .MuiButtonBase-root:hover .MuiSvgIcon-root{color:#121212!important}html[data-theme=dark] .MuiListItemButton-root.Mui-selected,html[data-theme=dark] .MuiListItemButton-root.Mui-selected:hover{color:#121212;background-color:rgb(var(--abyss-accent))}html[data-theme=dark] .MuiFilledInput-root,html[data-theme=dark] .MuiOutlinedInput-root{border-radius:var(--abyss-radius);background-color:#ffffff14}html.abyss-spotlight-visible[data-theme=dark] .MuiAppBar-root.MuiAppBar-colorTransparent:has(+div[aria-hidden=true]){background-color:transparent!important;background-image:none!important;border-bottom-color:transparent;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}html.abyss-spotlight-visible[data-theme=dark] .MuiAppBar-root+div[aria-hidden=true]{height:0!important}.backdropImage{-webkit-filter:blur(var(--abyss-backdrop-blur)) saturate(120%) contrast(120%) brightness(25%);filter:blur(var(--abyss-backdrop-blur)) saturate(120%) contrast(120%) brightness(25%)}.hideMainDrawer .backdropImage{-webkit-filter:none;filter:none}.backdropContainer{width:100vw;height:100vh;overflow:visible}.backgroundContainer.withBackdrop{background-color:#0000}.editPageSidebar,.mainDrawer{background-color:rgba(var(--abyss-glass-tint),.69);margin:24px 0;border-radius:32px;box-shadow:0 4px 30px #0000001a;border:solid 1px rgba(245,245,247,.2)!important}.mainDrawer.drawer-open{margin:24px}.sidebarHeader{margin:.9em 0 .2em;letter-spacing:.02em;opacity:.5;font-weight:600}[dir=ltr] .sidebarHeader{padding-left:.8em}.emby-tabs{border-radius:50px}.emby-tabs-slider{border-radius:50px;padding:5px 2.5px;overflow:auto;scrollbar-width:none;background-color:rgba(var(--abyss-glass-tint),.9);box-shadow:0 4px 30px #0000001a;border:1px solid rgba(87,87,87,.18)}.emby-tabs-slider::-webkit-scrollbar{display:none}.navMenuOptionText{margin-top:0;font-weight:500;font-size:large}.navMenuOptionIcon,.listItemIcon{background:#cccccf69;border-radius:50px;padding:10px}[dir=ltr] .navMenuOptionIcon{margin-right:.75em}[dir=ltr] .listItemIcon{background:#cccccf69!important;border-radius:50px!important;padding:10px!important}[dir=ltr] .navMenuOption{padding:.5em .9em!important;margin-bottom:2px!important;border-radius:12px!important}.scrollContainer{padding:36px 12px 0}.appfooter{background:#000000e6;margin:24px;border-radius:24px}.layout-tv .itemBackdrop,.layout-desktop .itemBackdrop{height:20vh!important;display:inherit}.layout-tv .detailRibbon,.layout-desktop .detailRibbon{background:#0003!important;margin-top:0;padding-top:.5em;padding-bottom:.5em}.itemBackdrop:after{background:#00000080!important}#itemDetailPage .detailLogo{position:static;margin-left:32.5%;display:block;filter:drop-shadow(0 0 10px rgba(2,2,2,.75));-webkit-filter:drop-shadow(0 0 10px rgba(2,2,2,.75));flex-shrink:0;background-position:0 50%;margin-bottom:2vh}.infoBanner{background:#101010}.blurhash-canvas{-webkit-filter:blur(var(--abyss-backdrop-blur)) saturate(120%) contrast(120%) brightness(25%);filter:opacity(60%) saturate(60%)}.defaultCardBackground1{background-color:#0a0a0a}.defaultCardBackground2{background-color:#141414}.defaultCardBackground3{background-color:#212121}.defaultCardBackground4{background-color:#333}.defaultCardBackground5{background-color:#666}.homeSectionsContainer .verticalSection:has([data-type=CollectionFolder]) .cardText{display:none!important}.homeSectionsContainer{padding:0 7px!important}#indexPage:has(.featurediframe) #favoritesTab{margin-top:7.5rem!important}.selectContainer:has(#selectTheme),.selectDashboardThemeContainer{cursor:not-allowed!important}.selectContainer:has(#selectTheme option[value=dark]:checked),.selectContainer:has(#selectDashboardTheme option[value=dark]:checked){cursor:not-allowed!important}.selectContainer:has(#selectTheme option[value=dark]:checked) #selectTheme,.selectContainer:has(#selectDashboardTheme option[value=dark]:checked) #selectDashboardTheme{pointer-events:none!important;opacity:.4!important}.selectContainer:has(#selectTheme option[value=dark]:checked) #selectTheme+.selectArrow,.selectContainer:has(#selectDashboardTheme option[value=dark]:checked) #selectDashboardTheme+.selectArrow{opacity:.4!important}html[data-theme=dark] #displayPreferencesPage .MuiFormControl-root:has(input[name=theme]),html[data-theme=dark] #displayPreferencesPage .MuiFormControl-root:has(input[name=dashboardTheme]){cursor:not-allowed!important}html[data-theme=dark] #displayPreferencesPage .MuiFormControl-root:has(input[name=theme]) .MuiInputLabel-root,html[data-theme=dark] #displayPreferencesPage .MuiFormControl-root:has(input[name=theme]) .MuiInputBase-root,html[data-theme=dark] #displayPreferencesPage .MuiFormControl-root:has(input[name=dashboardTheme]) .MuiInputLabel-root,html[data-theme=dark] #displayPreferencesPage .MuiFormControl-root:has(input[name=dashboardTheme]) .MuiInputBase-root{opacity:.4!important}html[data-theme=dark] #displayPreferencesPage .MuiFormControl-root:has(input[name=theme]) .MuiInputBase-root,html[data-theme=dark] #displayPreferencesPage .MuiFormControl-root:has(input[name=dashboardTheme]) .MuiInputBase-root{pointer-events:none!important}.raised,.fab,a[data-role=button]{background:#282828cc!important;transition:background .37s var(--abyss-ease),color .37s var(--abyss-ease),border-color .37s var(--abyss-ease),box-shadow .37s var(--abyss-ease)!important}.raised:hover,.fab:hover,a[data-role=button]:hover{background:rgba(var(--abyss-accent),.5)!important}.raised:hover,.fab:hover,.navMenuOption:hover,.listItem:hover,.actionSheetMenuItem:hover{background:rgb(var(--abyss-accent))!important;color:#121212;font-weight:700}.listItem-content:hover{color:#121212}.actionSheetMenuItem{border-radius:var(--abyss-radius)!important}.actionSheetContent{padding:.7em .6em!important}.cardContent.cardImageContainer{box-shadow:0 0 3px #c8c8c859 inset}.paper-icon-button-light:hover,.paper-icon-button-light:hover:not(:disabled){background-color:#0006!important}.paper-icon-button-light{border-radius:var(--abyss-radius)}.emby-tab-button{padding:.5em 1.5em;margin:0 2.5px;border-radius:50px;border:3px solid transparent}.emby-tab-button-active{background:rgb(var(--abyss-accent))!important;color:#121212!important;border-radius:50px}.emby-tab-button-active:hover{color:#121212!important}.button-flat:hover{background:#0006;color:rgb(var(--abyss-accent))!important}.detailButton{border-radius:var(--abyss-radius);max-width:15vw!important}.button-submit{position:sticky;bottom:24px;margin-top:48px!important;box-shadow:0 0 24px 2px rgba(var(--abyss-accent),.2);z-index:2;color:#f5f5f7}html[data-theme=dark] #displayPreferencesPage form button[type=submit].MuiButton-root{position:sticky;bottom:48px;width:97%;align-self:center;margin-top:48px!important;box-shadow:0 0 24px 2px rgba(var(--abyss-accent),.2);z-index:2;min-height:3.25rem;border-radius:var(--abyss-radius);color:rgb(var(--abyss-accent))!important;font-weight:500;font-family:Google Sans,sans-serif;border:solid 1px rgba(245,245,247,.2)!important}html[data-theme=dark] #displayPreferencesPage form button[type=submit].MuiButton-root:hover{font-weight:700;color:#121212!important;background-color:rgba(var(--abyss-accent),.88)!important}.paper-icon-button-light:hover,.raised.homeLibraryButton:hover,.button-flat:hover,.playstatebutton-icon-played,.ratingbutton-icon-withrating,.paper-icon-button-light:hover:not(:disabled),.emby-tab-button:hover,.selectLabelFocused,.inputLabelFocused,.textareaLabelFocused,.buttonActive,.button-link{color:rgb(var(--abyss-accent))}#itemDetailPage .button-link{text-align:left}.ratingbutton-icon-withrating{color:#f92672!important}div[data-role=controlgroup] a.ui-btn-active{background:#00000080!important;color:#fff!important}div[data-role=controlgroup] a[data-role=button]{display:table-cell!important;margin:0!important}.homeLibraryButton{min-width:12em;margin:.4em;width:auto!important}.raised.homeLibraryButton{background:#0000004d!important;transition:background .37s var(--abyss-ease),border-color .37s var(--abyss-ease),box-shadow .37s var(--abyss-ease);border:solid 1px rgba(var(--abyss-accent),0)!important}.raised.homeLibraryButton:hover{background:#00000080!important}.playerStats-stats,.upNextContainer,.dialog,.toast{border-radius:24px!important}.iconOsd{right:24px;top:8.5%;border-radius:18px!important}.iconOsdIcon{margin:.5em .63em 0}.iconOsdProgressOuter{margin:1.5em .25em .35em}.formDialogHeader{border-top-left-radius:var(--abyss-radius);border-top-right-radius:var(--abyss-radius)}.formDialogFooter{border-bottom-left-radius:var(--abyss-radius);border-bottom-right-radius:var(--abyss-radius)}.formDialogFooter-clear,.formDialogHeader-clear,.innerCardFooterClear{background-color:transparent!important}.formDialogContent{margin-bottom:6.2em}.dialogContentInner{padding:.5em 1em 1em}.visualCardBox,.cardImageContainer{box-shadow:none}.cardBox-bottompadded{margin-bottom:.6em!important}.cardOverlayContainer{border-radius:var(--abyss-radius)!important;border:solid 1px rgba(var(--abyss-accent),0)!important;transition:border-color .15s var(--abyss-ease)!important}.button-submit,.cardOverlayContainer:hover,.dialog,.toast,.upNextContainer,.playerStats-stats,.raised.homeLibraryButton:hover{border:solid 1px rgba(245,245,247,.2)!important}.cardPadder{background-color:#0000!important;box-shadow:none!important;border-radius:var(--abyss-radius)!important}.card.show-animation:focus>.cardBox{-webkit-transform:scale(1.1);transform:scale(1.1);transition:transform .37s var(--abyss-ease)!important}.indicator{border:.5px solid rgba(0,0,0,.1)}.cardIndicators,.listItemIndicators{right:.225em;top:.225em;padding:2px}.mediaSourceIndicator{left:.5em;top:.5em;background:#0006;box-shadow:none;border-radius:var(--abyss-radius)}.innerCardFooter{margin:.5em;background:#0006;box-shadow:none}.countIndicator{background:rgba(var(--abyss-accent),.8);box-shadow:none;border-radius:10px!important;padding:4px;font-weight:bolder}.playedIndicator{background:rgb(var(--abyss-accent));box-shadow:none;border-radius:10px!important;padding:4px;font-weight:bolder}.cardOverlayButton-br button[title=Watched] .MuiSvgIcon-root[data-testid=CheckIcon]{border-radius:8px;background:rgb(var(--abyss-accent));color:#000}.cardOverlayButton-br.cardIndicators{bottom:0;position:absolute}.missingIndicator,.unairedIndicator{background:#ae3030eb;padding:.3em .6em;color:#fff}.transcodingProgress>div,.itemProgressBarForeground{background-color:rgba(var(--abyss-accent),.3)}.playbackProgress>div{background-color:rgba(var(--abyss-accent),.75)}.backgroundProgress>div{background:#0000;background-color:#0000}.itemProgressBar{background:#00000040}.mdl-slider-background-lower{background-color:rgb(var(--abyss-accent))}.mdl-slider::-moz-range-thumb{border-radius:50%;background:rgb(var(--abyss-accent))}.mdl-slider::-ms-thumb{border-radius:50%;background:rgb(var(--abyss-accent))}.mdl-slider::-webkit-slider-thumb{border-radius:50%;background:rgb(var(--abyss-accent))}.sliderMarker{width:3px;border-radius:2px}.mdl-switch__input:checked+.mdl-switch__label+.mdl-switch__trackContainer>.mdl-switch__track{background:rgba(var(--abyss-accent),.5)}.mdl-switch__input:checked+.mdl-switch__label+.mdl-switch__trackContainer>.mdl-switch__thumb{background:rgb(var(--abyss-accent))}.mdl-spinner__layer-1{border-color:rgb(var(--abyss-accent))}.mdl-spinner__layer-2{border-color:gray}.mdl-spinner__layer-3{border-color:#282828}.mdl-spinner__layer-4{border-color:#000}.progressring-spiner{border-color:rgb(var(--abyss-accent))!important;border-width:.35em}.progressring{margin:.4em}.progressring-bg{display:none}.listItem{padding-left:1em;margin-bottom:2px!important}.listItem bdi:first-of-type{font-weight:500;font-variation-settings:"wght" 500;transition:color .3s ease}.listItem bdi p{font-weight:400!important;font-variation-settings:"wght" 400!important}.listItem:hover bdi:first-of-type{font-weight:600;font-variation-settings:"wght" 600}.listItem:hover bdi p,.listItem:hover bdi p:before{font-weight:400!important;font-variation-settings:"wght" 400!important}.listItem-border{border-color:rgba(var(--abyss-accent),0)!important}.listItemIcon{background:#0000!important;border-radius:var(--abyss-radius)!important}.listItem-indexnumberleft{margin:1em}.listItemImageButton{margin:auto;font-size:1.6em!important;border-radius:var(--abyss-radius)!important}.listItemImageButton-icon{padding:0}.listItemImageButton:hover{color:rgb(var(--abyss-accent))}.secondary.listItem-overview.listItemBodyText{height:unset!important;margin:0}.listItem:hover,.listItem:hover .secondary,.listItem:hover .listItem-secondaryText,.listItem:hover p,.listItem:hover span,.listItem:hover div,.listItem:hover .runtime,.listItem:hover .starIcon:before,.listItem:hover .starRatingContainer,.listItem:hover .listItem-overview{color:#121212b7!important}.listItem:hover,.listItem:hover .listItemBodyText,.listItem:hover .material-icons,.listItem:hover .listItemImageButton{color:#121212!important}.listItem:hover .countIndicator,.listItem:hover .playedIndicator{background:#00000026;color:#121212!important}.listItem:hover .itemProgressBarForeground{background-color:#12121299!important}.listItem:hover .itemProgressBar{background:#12121233!important}.listItem:hover .ratingbutton-icon-withrating{color:#f92672!important}.listItem:hover .listItemImageButton-icon{color:#ffffffe6!important}#homeScreenPreferencesPage,#languagePreferencesPage{& form{display:flex;flex-direction:column;justify-content:center}.button-submit{width:97%;align-self:center!important}}#quickConnectPreferencesPage .inputContainer{text-align:center}.emby-input,.emby-textarea{padding:.4em .55em}.emby-textarea{font-family:monospace;font-size:10pt}.emby-select{padding:.35em 1.9em .35em .35em}.selectArrow{margin-top:1.05em}.itemSelectionPanel,.checkboxOutline,.emby-input,.emby-textarea,.emby-select-withcolor,.checkboxOutline:focus,.emby-input:focus,.emby-textarea:focus,.emby-select-withcolor:focus{border:1px solid rgba(40,40,40,.8)}.checkboxOutline{border-color:rgba(var(--abyss-accent),.3)!important;transition:background .2s var(--abyss-ease),border-color .2s var(--abyss-ease)}input[type=checkbox]:checked~.checkboxOutline,input[type=checkbox]:checked+.checkboxOutline{background:rgb(var(--abyss-accent))!important;border-color:rgb(var(--abyss-accent))!important}.checkboxIcon{color:#121212!important}input[type=checkbox]:focus~.checkboxOutline,input[type=checkbox]:focus+.checkboxOutline{outline:2px solid rgba(var(--abyss-accent),.4)!important;outline-offset:2px}#txtQuickConnectCode{font-size:xxx-large;font-weight:900;letter-spacing:12px;text-align:center;margin-top:12px}.sessionCardFooter{border:none}#user_usage_report_table,.detailTable{background:#00000080}.detailTableBodyRow-shaded{background:#0000!important}.syncPlayIconCircle{color:rgb(var(--abyss-accent))!important;text-shadow:none!important}.subtitleappearance-preview{background:linear-gradient(140deg,rgb(var(--abyss-accent)),#111)!important}.subtitleappearance-preview #sliderVertical{margin:24px!important}.subtitle{padding-left:0!important}#userProfilePage .readOnlyContent,.readOnlyContent .verticalSection,#languagePreferencesPage .settingsContainer .verticalSection,.subtitleAppearanceSection,.homeScreenSettingsContainer .perLibrarySettings,.homeScreenSettingsContainer .verticalSection-extrabottompadding,.settingsContainer .MuiStack-root .MuiStack-root{padding:16px;background-color:rgba(var(--abyss-glass-tint),.69);border-radius:32px;box-shadow:0 4px 30px #0000001a;border:solid 1px rgba(245,245,247,.2)!important}.settingsContainer .MuiStack-root .MuiStack-root .MuiStack-root{border-radius:12px!important;padding:0!important;background-color:transparent!important;box-shadow:none!important;border:none!important;margin:8px!important}.homeScreenSettingsContainer .verticalSection-extrabottompadding .verticalSection{padding:0!important;border-radius:0;background:none!important;box-shadow:none;border:none!important}.homeScreenSettingsContainer .perLibrarySettings{margin-bottom:36px!important}.homeScreenSettingsContainer .paperList{padding:12px;background-color:rgba(var(--abyss-glass-tint),.69);border-radius:24px!important;box-shadow:0 4px 30px #0000001a;margin:0!important}.readOnlyContent .adminSection{border-radius:32px 32px 6px 6px!important;margin-bottom:12px!important}.readOnlyContent .userSection{border-radius:6px 6px 32px 32px!important}.readOnlyContent .userSection .sectionTitle{padding-top:0!important}#userProfilePage .readOnlyContent{padding:0!important}#userProfilePage .readOnlyContent div{align-items:baseline!important;margin-right:12px!important}#image,#uploadImage{border-radius:24px!important;margin:12px!important}#quickConnectPreferencesPage{justify-items:center}.itemSelectionPanel{padding:12px!important}.selectionCommandsPanel{padding:1.5em 24px!important}.selectionCommandsPanel *{color:rgb(var(--abyss-accent))}[dir=ltr] .playerStats-stats{padding:1em 3em 2em 2em}.playerStats-stat{align-items:baseline}.playerStats-stat-header{font-size:medium!important}.playerStats-stat-label{opacity:.5;padding-bottom:2px}.playerStats-stat-value{font-family:monospace;font-size:medium}.playerStats-closeButton{margin:10px}[dir=ltr] .upNextContainer{margin:0 2em 10.4em 0}#castCollapsible,#scenesCollapsible,#similarCollapsible,.moreFromSeasonSection{overflow:hidden}.playstatebutton-icon-played:before{background-color:rgba(var(--abyss-accent),.8);border-radius:8px;color:#000}.listItem-content:hover .playstatebutton-icon-played:before{background-color:#000;color:rgba(var(--abyss-accent),.8)}.listItem-content:hover .playedIndicator{background:rgba(var(--abyss-accent));color:#121212!important}.missingIndicator,.unairedIndicator,.detailTable,.primaryImageWrapper>img,.toast,.paperList,.cardContent,.sessionNowPlayingInnerContent,.subtitleappearance-preview,.listItemImage,.listItemImageButton,.listItemButton,.listItem,.cardImage,.fab,.raised,.multiSelectCheckboxOutline,.itemSelectionPanel,.cardContent-button,.cardContent-shadow,.itemDetailImage,.cardImageContainer,.listItemIcon,.blurhash-canvas,.countIndicator,.playedIndicator,.listItem-border,.visualCardBox,.chapterThumbTextContainer,.chapterThumbContainer,.chapterThumb,.emby-input,.emby-textarea,.nowPlayingPageImage,.upNextDialog-poster-img,.cardOverlayButtonIcon,.innerCardFooter{border-radius:var(--abyss-radius)!important}div[data-role=controlgroup] a[data-role=button]:first-child{border-bottom-left-radius:var(--abyss-radius);border-top-left-radius:var(--abyss-radius)}div[data-role=controlgroup] a[data-role=button]:last-child{border-bottom-right-radius:var(--abyss-radius);border-top-right-radius:var(--abyss-radius)}#dashboardPage .cardContent,#dashboardPage .sessionNowPlayingInnerContent,#divVirtualFolders .cardImageContainer,#divVirtualFolders .cardContent,#userProfilesPage .cardImage,#userProfilesPage .cardContent{border-radius:var(--abyss-radius) var(--abyss-radius) 0 0!important}[dir=ltr] .emby-select,#inputTextColor,.checkboxOutline,.dialog-fullscreen{border-radius:8px!important}.upNextContainer,.playerStats,.playerStats-stats,.detailImageContainer .cardImageContainer,.detailImageContainer .card{border-radius:24px!important}.nowPlayingPageImage{border:none}.osdPoster img{border-radius:var(--abyss-radius);border:none}.startTimeText,.endTimeText{width:3.4em;display:block;text-align:center}.osdTitle{margin-left:.5em}.skinHeader.osdHeader{height:5em}.osdTextContainer{margin:.2em 0 0!important;padding-left:.5em!important;padding-right:.5em!important}.nowPlayingBarCurrentTime{width:6em}.upNextDialog-countdownText{color:rgb(var(--abyss-accent))}.iconOsdProgressInner{background:rgb(var(--abyss-accent))}.chapterThumb{height:14vh;min-width:14vh;box-shadow:0 0 1.9vh #000}.chapterThumbText{font-size:1em}.chapterThumbTextContainer{right:auto;bottom:4px;padding:.25em .7em}.chapterThumbContainer{box-shadow:0 0 1.9vh #000}.sliderBubble{background:#0000;-webkit-transform:translate3d(-50%,-108%,0);transform:translate3d(-50%,-108%,0)}.nowPlayingBarTop{margin-top:24px}.videoOsdBottom .osdControls,.nowPlayingBar{border-radius:24px;box-shadow:0 4px 30px #0000001a;padding:12px}.nowPlayingBar .nowPlayingImage{width:2.91em;border-radius:8px}.nowPlayingBarPositionContainer{top:-1.5em;padding:0 8px}.nowPlayingBarInfoContainer{margin-left:8px}body:has(#videoOsdPage) .skinHeader .MuiTypography-root.MuiTypography-body1{font-size:large;font-weight:500;-webkit-backdrop-filter:blur(var(--abyss-glass-blur));backdrop-filter:blur(var(--abyss-glass-blur));padding:4px 12px;border-radius:12px}.videoOsdBottom{padding:0!important;margin:24px!important;border-radius:24px;background:none!important}.osdTimeText{margin-left:0!important;opacity:.5}.trackSelections .selectContainer .detailTrackSelect{padding:.5em 1.9em .5em .5em}.trackSelections .selectContainer .selectArrowContainer .selectArrow{margin-top:.2em}.trackSelections .selectContainer{align-items:center}.mdl-slider-background-flex,.mdl-slider-background-flex-inner,.mdl-slider-background-upper,.mdl-slider-background-lower{border-radius:2px}.dashboardSection h3{margin:.5em 0 .5em .5em}.dashboardSection .sectionTitleTextButton>.material-icons.material-icons{margin-top:.5em;margin-bottom:.5em;margin-right:.2em}#dashboardPage .playbackProgress>div{background-color:rgba(var(--abyss-accent),.75)!important}#dashboardPage .transcodingProgress>div{background-color:rgba(var(--abyss-accent),.35)!important}.navMenuOption-selected{background:rgb(var(--abyss-accent))!important;color:#121212!important}.mainDetailButtons{font-size:120%}.hide+.detailPageWrapperContainer .itemName{display:block!important}.sectionTitleTextButton:hover{color:transparent}#indexPage .innerCardFooterClear,.libraryPage .innerCardFooterClear,#itemDetailPage .innerCardFooterClear{background-color:transparent!important;box-shadow:none}#indexPage .itemProgressBarForeground,.libraryPage .itemProgressBarForeground,#itemDetailPage .itemProgressBarForeground,#indexPage .itemProgressBar,.libraryPage .itemProgressBar,#itemDetailPage .itemProgressBar{border-radius:var(--abyss-radius)}#indexPage .itemProgressBarForeground,.libraryPage .itemProgressBarForeground,#itemDetailPage .itemProgressBarForeground{background-color:rgba(var(--abyss-accent),.95)!important}#indexPage .itemProgressBar,.libraryPage .itemProgressBar,#itemDetailPage .itemProgressBar{height:7px;background:#0006;margin:.5em .8em}#itemDetailPage .detailButton{padding:8px!important;margin-right:8px!important}#itemDetailPage .btnPlay{background:#fffffff2;color:#111;max-width:none!important}#itemDetailPage .btnPlay:hover{background:#fff;color:#111!important;transform:scale(1.03);box-shadow:0 0 20px #ffffff40}#itemDetailPage .btnPlay .detailButton-content{flex-direction:row!important}#itemDetailPage .btnReplay{background:#ffffff1f;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.2)!important;color:#ffffffe6}#itemDetailPage .btnReplay:hover{background:#fff;color:#000000e6!important;transform:scale(1.05)}#itemDetailPage:has(.btnReplay.hide) .btnPlayTrailer{background:#ffffff1f;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.2)!important;color:#ffffffe6}#itemDetailPage:has(.btnReplay.hide) .btnPlayTrailer:hover{background:#fff;color:#000000e6!important;transform:scale(1.05)}#loginPage{background-size:cover!important}#loginPage .readOnlyContent,#loginPage form{max-width:22em}#loginPage h1{display:none}#loginPage .padded-left.padded-right.padded-bottom-page{margin-top:8em}#loginPage .raised.cancel.block.btnForgotPassword.emby-button{margin-top:.8em;background:rgba(var(--abyss-accent),0)!important}#loginPage .raised.cancel.block.btnForgotPassword.emby-button:hover{color:rgb(var(--abyss-accent))!important}.manualLoginForm{border-radius:24px;box-shadow:0 4px 30px #0000001a;border:solid 1px rgba(245,245,247,.2)!important;padding:24px 12px 7px;margin-bottom:24px}.layout-desktop #castContent .card.overflowPortraitCard,.layout-desktop #guestCastContent .card.overflowPortraitCard{width:10vw!important;font-size:90%!important}.layout-desktop #castContent .cardScalable,.layout-desktop #guestCastContent .cardScalable{width:calc(10vw - .6em)!important;height:calc(14vw - .6em)!important}.layout-tablet #castContent .card.overflowPortraitCard,.layout-tablet #guestCastContent .card.overflowPortraitCard{width:17vw!important;font-size:90%!important}.layout-tablet #castContent .cardScalable,.layout-tablet #guestCastContent .cardScalable{width:calc(17vw - .6em)!important;height:calc(12vw - .6em)!important}.layout-mobile #castContent .card.overflowPortraitCard,.layout-mobile #guestCastContent .card.overflowPortraitCard{width:35vw!important;font-size:90%!important}.layout-mobile #castContent .cardScalable,.layout-mobile #guestCastContent .cardScalable{width:calc(35vw - .6em)!important;height:calc(35vw - .6em)!important}.layout-mobile .innerCardFooterClear{padding-right:24px!important}.layout-mobile .noItemsMessage.centerMessage{font-size:28px}.layout-mobile .centerMessage{width:90%!important}@media(orientation:landscape)and (max-height:500px){.layout-mobile #castContent .card.overflowPortraitCard,.layout-mobile #guestCastContent .card.overflowPortraitCard{width:31.2vw!important;font-size:90%!important}.layout-mobile #castContent .cardScalable,.layout-mobile #guestCastContent .cardScalable{width:calc(31.2vw - .6em)!important;height:calc(31.2vw - .6em)!important}.layout-mobile .innerCardFooterClear{padding-right:24px!important}}.layout-mobile .detailPagePrimaryContainer{background:transparent}.layout-mobile .adminDrawerLogo{border-bottom:none}.layout-mobile #itemDetailPage .parentName,.layout-mobile #itemDetailPage .parentNameLast,.layout-mobile #itemDetailPage .itemName.subtitle{text-align:left;justify-content:left}.layout-mobile #itemDetailPage .mainDetailButtons,.layout-mobile #itemDetailPage .itemMiscInfo{justify-content:left}.layout-mobile .itemBackdrop{position:relative;background-size:cover;background-position:center 20%;background-repeat:no-repeat;margin-top:0;z-index:0;-webkit-mask-image:linear-gradient(to bottom,black 40%,transparent 100%),linear-gradient(to right,transparent 0%,black 25%,black 70%,transparent 100%),linear-gradient(to bottom,transparent 0%,black 8%);-webkit-mask-composite:source-in;mask-image:linear-gradient(to bottom,black 40%,transparent 100%),linear-gradient(to right,transparent 0%,black 25%,black 70%,transparent 100%),linear-gradient(to bottom,transparent 0%,black 8%);mask-composite:intersect}.layout-mobile .detailLogo{margin-top:-15vh;margin-bottom:4vh!important;margin-left:40vw!important;width:50vw!important}.layout-mobile .sectionTitleTextButton>.material-icons{padding-top:.2em}.layout-mobile .listItemImageButton{background:#0000}.layout-mobile .sectionTitle{padding-top:0}.layout-mobile #itemDetailPage .itemName.infoText.parentNameLast{display:block}.layout-mobile :not(.sectionTitleContainer-cards)>.sectionTitle-cards{padding-top:0}.card:focus .cardBox.visualCardBox,.card:focus .cardBox:not(.visualCardBox) .cardScalable{border-radius:24px!important;border:.3em solid rgb(var(--abyss-accent))!important;transition:all .5s!important}.layout-tv .pageTitle,.layout-tv .cardText{font-size:revert}.layout-tv .emby-tab-button{padding:.3em 1.2em;margin:4px}.layout-tv .sliderMarker{height:24px!important}.layout-tv .chapterThumbContainer{transform:scale(1.5)!important;top:-72px!important}.emby-button.show-focus:focus,.headerButton.show-focus:focus,.actionSheetMenuItem.show-focus:focus{background:rgb(var(--abyss-accent))!important;color:#121212!important}.headerButton.show-focus:focus,.raised.button-submit.emby-button.show-focus:focus{transform:scale(1.02)!important;transition:transform .3s!important;margin-top:.4em!important;margin-bottom:.4em!important}.headerUserButton.show-focus:focus{transform:none!important}#itemDetailPage .emby-button.show-focus:focus{transform:scale(1.1)!important;padding:0 .4em;margin:.4em;border-radius:10px;background:rgb(var(--abyss-accent))!important;color:#121212!important}.emby-tab-button.show-focus{background:transparent;transform:none!important;color:#999}.emby-button.emby-tab-button.show-focus:focus{background:transparent!important;transform:none!important;border-color:rgb(var(--abyss-accent));color:rgb(var(--abyss-accent))!important}.emby-tab-button.show-focus:focus .emby-button-foreground{transform:scale(1.1)!important;font-weight:500;transition:.3s}.emby-tab-button.show-focus:focus.emby-tab-button-active{background:rgb(var(--abyss-accent))!important;color:#121212!important;border-color:transparent!important;border-radius:50px}.emby-select-withcolor{background:#ffffff1f;border:1px solid rgba(255,255,255,.2)!important;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}.libraryPage .paper-icon-button-light.show-focus:focus,#videoOsdPage .paper-icon-button-light.show-focus:focus{background:rgb(var(--abyss-accent))!important;color:#121212!important;padding:4px!important}.layout-desktop #itemDetailPage .btnPlay,.layout-tv #itemDetailPage .btnPlay{margin-right:12px!important;padding:.4em 1.4em .4em 1em!important}.layout-desktop #itemDetailPage .btnPlay .detailButton-content:after,.layout-tv #itemDetailPage .btnPlay .detailButton-content:after{content:"Play";margin-left:.45em;font-weight:700;font-size:.9em}.layout-desktop #itemDetailPage:has(.btnReplay:not(.hide)) .btnPlay .detailButton-content:after,.layout-tv #itemDetailPage:has(.btnReplay:not(.hide)) .btnPlay .detailButton-content:after{content:"Resume"}.layout-tv .detailImageContainer .card,.layout-desktop .detailImageContainer .card{position:fixed!important;top:15%!important}.layout-tv .detailPageSecondaryContainer.padded-left,.layout-desktop .detailPageSecondaryContainer.padded-left{padding-left:max(env(safe-area-inset-left),32.45vw)}.withSectionTabs .headerTop{width:100%!important;align-self:center!important}@media(max-width:100em){.withSectionTabs .headerTop{padding-bottom:0}}@media all and (min-width:75em){.cardOverlayFab-primary{background-color:#0000}.cardOverlayButtonIcon{background-color:#0000!important}.cardOverlayContainer{background-color:#000000b3}.headerTabs.sectionTabs{margin-top:-4.9em!important}}@media all and (max-width:75em){.cardOverlayFab-primary{background-color:#0000}.cardOverlayButtonIcon{background-color:#0000!important}.cardOverlayContainer{background-color:#000000b3}.cardOverlayButton{padding:.25em}}@media screen and (min-width:768px){.layout-mobile .detailRibbon{padding-left:calc(35vw + 1.5rem)!important}.layout-mobile #itemDetailPage .itemName.originalTitle{text-align:left}}@media all and (max-width:26em){.homeLibraryButton{min-width:45%;width:auto!important}.pageTitle{font-size:medium!important;font-weight:500;padding:0 6px!important}.sectionTitle{font-size:1.2em;font-weight:500}.headerLeft,.headerRight{padding:0 12px}.detailImageContainer .cardImageContainer,.detailImageContainer .card{border-radius:12px!important}.emby-tab-button{padding:.4em 1.2em}.paper-icon-button-light>.material-icons{font-size:1.4em!important}.paper-icon-button-light{padding:8px}.btnPause{position:fixed!important;left:42vw;transform:translateY(-45vh);font-size:2em}.MuiDrawer-paper{width:60vw}}@media screen and (max-height:26em)and (orientation:landscape){.pageTitle{font-size:large!important}.btnPause{position:fixed!important;left:42vw;transform:translateY(-45vh);font-size:2em;backdrop-filter:blur(15px)!important;background-color:rgba(var(--abyss-glass-tint),.69)!important;border-radius:20px!important}body:has(#indexPage.homePage:not(.hide)) .headerTabs.sectionTabs{margin-top:-4.9em!important}}@media all and (min-width:100em){.button-flat{margin:.2em!important;padding:.85em!important}.listItemImage.listItemImage-large.itemAction.lazy{height:160px!important}.listItem-content{height:unset!important}}@media all and (max-width:100em){.mainDetailButtons{font-size:155%}.listItemImage.listItemImage-large.itemAction.lazy{height:160px!important}.listItem-content{height:unset!important}.secondary.listItem-overview.listItemBodyText{height:unset!important;margin:0}#indexPage .itemProgressBar,.libraryPage .itemProgressBar,#itemDetailPage .itemProgressBar{margin-right:.8em}}@media(min-aspect-ratio:1.98/1){.detailImageContainer .card{width:21vw!important}.detailRibbon,.detailPagePrimaryContent,.layout-tv .detailPageSecondaryContainer.padded-left,.layout-desktop .detailPageSecondaryContainer.padded-left,.detailPageContent{padding-left:28.45vw!important}}@media(min-aspect-ratio:2.7/1){.detailImageContainer .card{width:16vw!important}.detailRibbon,.detailPagePrimaryContent,.layout-tv .detailPageSecondaryContainer.padded-left,.layout-desktop .detailPageSecondaryContainer.padded-left,.detailPageContent{padding-left:23.45vw!important}}@supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))){html[data-theme=dark] .MuiDialog-paper,.manualLoginForm,.dialog,.iconOsd,.mainDrawer,.toast,.emby-tabs-slider,.videoOsdBottom .osdControls,.readOnlyContent .verticalSection,.button-submit,.upNextContainer,.selectionCommandsPanel,.playerStats-stats,.appfooter,html[data-theme=dark] #displayPreferencesPage form button[type=submit].MuiButton-root{-webkit-backdrop-filter:blur(var(--abyss-glass-blur))!important;backdrop-filter:blur(var(--abyss-glass-blur))!important;background-color:rgba(var(--abyss-glass-tint),.69)!important}.raised.cancel.block.btnForgotPassword.emby-button,.btnQuick,.pageTitle,.videoOsdBottom,.headerButton{-webkit-backdrop-filter:blur(var(--abyss-glass-blur))!important;backdrop-filter:blur(var(--abyss-glass-blur))!important}.paper-icon-button-light:hover,#itemDetailPage .itemProgressBar,#dashboardPage .backgroundProgress>div{backdrop-filter:blur(4px)}.indicator{backdrop-filter:blur(2px)}@media all and (max-width:75em){.cardOverlayButtonIcon{background-color:#00000059!important;backdrop-filter:blur(4px)}}#indexPage .itemProgressBar,.libraryPage .itemProgressBar,#itemDetailPage .itemProgressBar{backdrop-filter:blur(4px);background:#00000059!important}body:has(.nowPlayingBar:not(.hide)) .backgroundContainer.withBackdrop{-webkit-backdrop-filter:blur(var(--abyss-glass-blur));backdrop-filter:blur(var(--abyss-glass-blur))}}.itemsContainer>.card>.cardBox{margin-left:.6em!important;margin-right:.8em}.listItemImage.listItemImage-large.itemAction.lazy{transition:filter .15s var(--abyss-ease);margin-top:3px;margin-bottom:3px}.searchSuggestionsList .emby-button{color:rgba(var(--abyss-accent),.6);font-weight:100;font-size:18px;letter-spacing:1px;text-align:left}#searchTextInput{font-weight:700;font-size:24px;padding:12px 18px;letter-spacing:1.1px}.searchFieldsInner .inputLabel{display:none}.searchfields-icon{align-self:center!important}.verticalSection.searchSuggestions .sectionTitle{display:none}.verticalSection.searchSuggestions{text-align:left!important;padding:12px 0 0!important;display:flex;flex-direction:column;align-items:center;max-height:calc(100vh - 190px);overflow:hidden}.searchSuggestionsList{width:fit-content;min-width:min(908px,calc(100vw - 70px));padding-left:50px;box-sizing:border-box;overflow-y:auto;max-height:100%;scrollbar-width:thin;scrollbar-color:rgba(var(--abyss-accent),.5) transparent}.searchSuggestionsList::-webkit-scrollbar{width:4px}.searchSuggestionsList::-webkit-scrollbar-thumb{background:rgba(var(--abyss-accent),.5);border-radius:var(--abyss-radius)}.searchSuggestionsList::-webkit-scrollbar-track{background:transparent}.noItemsMessage.centerMessage{font-weight:100!important;font-size:36px;letter-spacing:1.2px;opacity:.8}.centerMessage{padding:2em 0!important}@media all and (max-width:50em){.searchSuggestionsList{min-width:calc(100vw - 80px);padding-left:44px}}html[data-theme=dark] .MuiDrawer-root *,.playstatebutton-icon-played:before,.cardOverlayContainer,.cardOverlayButtonIcon,.cardOverlayButton,.paper-icon-button-light,.emby-tab-button,.emby-tab-button-active,.button-flat,.navMenuOption,.listItem,.actionSheetMenuItem{transition:background .37s var(--abyss-ease),color .37s var(--abyss-ease),border-color .37s var(--abyss-ease),opacity .37s var(--abyss-ease),transform .37s var(--abyss-ease)!important}.mainDrawer{transition:transform .18s var(--abyss-ease-snappy)!important}@keyframes abyss-heart-pop{0%{transform:scale(1)}40%{transform:scale(1.3)}70%{transform:scale(.95)}to{transform:scale(1)}}@keyframes abyss-heart-glow{0%{filter:drop-shadow(0 0 0px rgba(249,38,114,0))}40%{filter:drop-shadow(0 0 10px rgba(249,38,114,.9))}to{filter:drop-shadow(0 0 0px rgba(249,38,114,0))}}.ratingbutton-withrating .material-icons.favorite{animation:abyss-heart-pop .5s cubic-bezier(.34,1.56,.64,1) normal none,abyss-heart-glow .6s cubic-bezier(.25,.46,.45,.94) normal none}@keyframes abyss-section-fade-up{0%{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}.settingsContainer .MuiStack-root .MuiStack-root,.verticalSection:nth-child(1){animation:abyss-section-fade-up .7s var(--abyss-ease) both .05s}.verticalSection:nth-child(2){animation:abyss-section-fade-up .7s var(--abyss-ease) both .1s}.verticalSection:nth-child(3){animation:abyss-section-fade-up .7s var(--abyss-ease) both .15s}.verticalSection:nth-child(4){animation:abyss-section-fade-up .7s var(--abyss-ease) both .2s}.verticalSection:nth-child(5){animation:abyss-section-fade-up .7s var(--abyss-ease) both .25s}.verticalSection:nth-child(6){animation:abyss-section-fade-up .7s var(--abyss-ease) both .3s}.verticalSection:nth-child(7){animation:abyss-section-fade-up .7s var(--abyss-ease) both .35s}.verticalSection:nth-child(8){animation:abyss-section-fade-up .7s var(--abyss-ease) both .4s}.verticalSection:nth-child(n+9){animation:abyss-section-fade-up .7s var(--abyss-ease) both .45s}@media(prefers-reduced-motion:reduce){*,*:before,*:after{scroll-behavior:auto!important;animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}:root{--abyss-radius: 10px;--atv-ease: cubic-bezier(.22, 1, .36, 1);--atv-lift: 1.08;--atv-shadow: 0 18px 36px rgba(0, 0, 0, .55), 0 6px 12px rgba(0, 0, 0, .35)}body,html[data-theme=dark] .MuiTypography-root{font-family:-apple-system,BlinkMacSystemFont,Google Sans,PingFang SC,Microsoft YaHei,Noto Sans CJK SC,sans-serif!important}.card .cardScalable{transition:transform .28s var(--atv-ease),box-shadow .28s var(--atv-ease);border-radius:var(--abyss-radius)}.card.show-animation:focus>.cardBox{transform:none}html .card:focus .cardBox.visualCardBox,html .card:focus .cardBox:not(.visualCardBox) .cardScalable{border:0!important;border-radius:var(--abyss-radius)!important}html .card:focus .cardScalable,html .card:focus-within .cardScalable{transform:scale(var(--atv-lift));box-shadow:var(--atv-shadow);z-index:2}@media(hover:hover)and (pointer:fine){html .card:hover .cardScalable{transform:scale(var(--atv-lift));box-shadow:var(--atv-shadow);z-index:2}html .cardOverlayContainer{background:linear-gradient(to top,rgba(0,0,0,.45),transparent 55%)!important;border-color:transparent!important}}.card:focus,.card:hover{z-index:2}.card .cardText{transition:transform .28s var(--atv-ease)}.card:focus .cardText,.card:hover .cardText{transform:translateY(.5em)}.emby-scroller{padding-top:.9em!important;padding-bottom:1.2em!important}body:has(#itemDetailPage:not(.hide)) .backdropContainer .backdropImage{-webkit-filter:none!important;filter:none!important;background-position:center 20%!important}body:has(#itemDetailPage:not(.hide)) .backdropContainer:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(to right,rgba(0,0,0,.75),rgba(0,0,0,.25) 45%,transparent 70%),linear-gradient(to top,rgba(16,16,16,.9),transparent 55%)}body:has(#itemDetailPage:not(.hide)) .backgroundContainer.withBackdrop{background:transparent!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}.layout-desktop #itemDetailPage .itemBackdrop,.layout-tv #itemDetailPage .itemBackdrop{display:block!important;height:58vh!important}.layout-desktop #itemDetailPage .itemBackdrop:after,.layout-tv #itemDetailPage .itemBackdrop:after{content:none!important}.layout-desktop #itemDetailPage .detailImageContainer,.layout-tv #itemDetailPage .detailImageContainer{display:none}.layout-desktop #itemDetailPage .detailLogo,.layout-tv #itemDetailPage .detailLogo{margin-left:4vw;margin-top:-22vh;position:relative;z-index:2}.layout-desktop #itemDetailPage .detailPageWrapperContainer,.layout-tv #itemDetailPage .detailPageWrapperContainer{min-height:34em;background:linear-gradient(to bottom,transparent,rgba(16,16,16,.8) 18em,#101010 34em)!important}.layout-desktop #itemDetailPage .detailRibbon,.layout-desktop #itemDetailPage .detailPageSecondaryContainer,.layout-tv #itemDetailPage .detailRibbon,.layout-tv #itemDetailPage .detailPageSecondaryContainer{background:transparent!important}.layout-desktop #itemDetailPage .detailRibbon,.layout-desktop #itemDetailPage .detailPageContent,.layout-tv #itemDetailPage .detailRibbon,.layout-tv #itemDetailPage .detailPageContent{padding-left:4vw!important}.layout-desktop #itemDetailPage .detailPagePrimaryContent,.layout-tv #itemDetailPage .detailPagePrimaryContent{padding-left:0!important}.layout-desktop #itemDetailPage .nameContainer .itemName{font-size:2.8em}#itemDetailPage .overview{max-width:46em}.layout-desktop .featurediframe{height:100vh!important;max-height:none!important}#homeTab .verticalSection{display:none!important}#indexPage:has(#homeTab.is-active){overflow:hidden!important}#homeTab.pageTabContent{padding-bottom:0!important}.card .countIndicator,.card .playedIndicator{background:#1414148c!important;color:#fff!important;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-radius:999px!important;font-size:.78em;font-weight:600}.card .cardText,.card .cardText>.textActionButton{text-align:center!important}.card .cardText-first{font-size:.98em!important;font-weight:500}:root:lang(zh) #itemDetailPage .btnPlay .detailButton-content:after{content:"\\64ad\\653e"!important}:root:lang(zh) #itemDetailPage:has(.btnReplay:not(.hide)) .btnPlay .detailButton-content:after{content:"\\7ee7\\7eed\\64ad\\653e"!important}@media(prefers-reduced-motion:reduce){html .card .cardScalable,html .card .cardText{transform:none!important}}@keyframes atv-view-in{0%{opacity:0;transform:scale(.985)}to{opacity:1;transform:none}}.mainAnimatedPage:not(.hide){animation:atv-view-in .42s var(--atv-ease) backwards}.verticalSection,.verticalSection:nth-child(n),.settingsContainer .MuiStack-root .MuiStack-root{animation:none!important}html .videoOsdBottom{margin:0!important;padding:6em 4vw 3vh!important;border-radius:0;background:linear-gradient(to top,rgba(0,0,0,.88),rgba(0,0,0,.5) 55%,transparent)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}html .videoOsdBottom .osdControls{padding:0;border:0!important;border-radius:0;box-shadow:none;background:transparent!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}.videoOsdBottom .osdTitle{margin:0 0 .3em;font-size:1.7em;font-weight:600;letter-spacing:-.01em}.videoOsdBottom .osdMediaInfo,.videoOsdBottom .osdSecondaryMediaInfo{opacity:.7}.videoOsdBottom .mdl-slider-container{height:1.6em}.videoOsdBottom .mdl-slider-background-flex,.videoOsdBottom .mdl-slider-background-flex-inner,.videoOsdBottom .mdl-slider-background-lower,.videoOsdBottom .mdl-slider-background-upper{border-radius:999px}.videoOsdBottom .mdl-slider-background-flex{height:6px;top:50%;transform:translateY(-50%);transition:height .25s var(--atv-ease)}.videoOsdBottom .mdl-slider-container:hover .mdl-slider-background-flex,.videoOsdBottom .mdl-slider-container:focus-within .mdl-slider-background-flex{height:10px}.videoOsdBottom .mdl-slider::-webkit-slider-thumb{transform:scale(0);transition:transform .2s var(--atv-ease)}.videoOsdBottom .mdl-slider-container:hover .mdl-slider::-webkit-slider-thumb,.videoOsdBottom .mdl-slider:focus::-webkit-slider-thumb{transform:scale(1)}.videoOsdBottom .sliderMarker{display:none}.osdControls .buttons .btnPause .material-icons{font-size:2.8rem}.osdControls .buttons .paper-icon-button-light{border-radius:999px}html .skinHeader.osdHeader{height:7em;background:linear-gradient(to bottom,rgba(0,0,0,.7),transparent)!important}#loginPage{background:radial-gradient(ellipse 80% 60% at 50% 0%,#2b303b,#121214 65%)!important}html #loginPage .manualLoginForm{padding:0;border:0!important;border-radius:0;box-shadow:none;background:transparent!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}#loginPage .manualLoginForm .sectionTitle,#loginPage .visualLoginForm h1{display:block!important;font-size:2.4em;font-weight:600;letter-spacing:-.02em;margin-bottom:.8em;text-align:center}#loginPage .manualLoginForm .inputLabel{opacity:.6;font-size:.85em;padding-left:.4em}#loginPage .emby-input{height:3.4rem;padding:0 1.1em;font-size:1.05em;border:1px solid transparent!important;border-radius:16px!important;background:#ffffff17;transition:background .25s var(--atv-ease),border-color .25s var(--atv-ease)}#loginPage .emby-input:focus{background:#ffffff26;border-color:#ffffff80!important}html #loginPage .button-submit{height:3.4rem;border:0!important;border-radius:999px;box-shadow:none;background:#f5f5f7!important;color:#111!important;font-weight:600;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}html #loginPage .button-submit:hover{transform:scale(1.03)}html #loginPage .raised.cancel{border:0!important;background:transparent!important;opacity:.7}.dashboardDocument .MuiDrawer-paper{top:12px;bottom:12px;left:12px;width:216px;height:auto;padding:16px 0;border:1px solid rgba(245,245,247,.2);border-radius:32px;background:#2a2a2ab0;box-shadow:0 4px 30px #0000001a;-webkit-backdrop-filter:blur(15px);backdrop-filter:blur(15px);scrollbar-width:none}.dashboardDocument .MuiDrawer-paper::-webkit-scrollbar{display:none}.dashboardDocument .MuiDrawer-paper .MuiTypography-root{white-space:nowrap}.dashboardDocument .MuiListItemButton-root{margin:2px 8px;padding:.4em .7em;border-radius:12px;transition:background-color .3s var(--atv-ease),color .3s var(--atv-ease)}.dashboardDocument .MuiListItemIcon-root{min-width:auto;margin-right:.7em;padding:8px;border-radius:50px;background:#cccccf69}.dashboardDocument .MuiListItemText-primary{font-size:1rem;font-weight:500}.dashboardDocument .MuiListItemButton-root:hover,.dashboardDocument .MuiListItemButton-root.Mui-selected,.dashboardDocument .MuiListItemButton-root.Mui-selected:hover{background-color:#f5f5f7;color:#121212}.dashboardDocument .MuiListItemButton-root:hover .MuiListItemText-primary,.dashboardDocument .MuiListItemButton-root.Mui-selected .MuiListItemText-primary{font-weight:700;color:#121212}.dashboardDocument .MuiListItemButton-root:hover .MuiSvgIcon-root,.dashboardDocument .MuiListItemButton-root.Mui-selected .MuiSvgIcon-root{color:#121212}.dashboardDocument .MuiListSubheader-root{background:transparent;font-size:.78em;letter-spacing:.04em;opacity:.55}.dashboardDocument .paperList,.dashboardDocument .detailTable,.dashboardDocument .MuiPaper-root:not(.MuiDrawer-paper):not(.MuiAppBar-root){border-radius:24px!important;border:1px solid rgba(255,255,255,.06);background-color:#ffffff0d;box-shadow:none}.dashboardDocument .raised,.dashboardDocument .button-flat,.dashboardDocument .MuiButton-root{border-radius:999px!important}.dashboardDocument .sectionTitle,.dashboardDocument .sectionTitleContainer h2{font-weight:600;letter-spacing:-.01em}html body.dashboardDocument .backgroundContainer{background:radial-gradient(ellipse 65% 55% at 88% 0%,rgba(96,120,180,.42),transparent 62%),radial-gradient(ellipse 55% 50% at 8% 100%,rgba(130,76,120,.3),transparent 62%),#101010!important}.dashboardDocument .skinBody,.dashboardDocument .mainAnimatedPage,.dashboardDocument .page,.dashboardDocument .content-primary{background:transparent!important}.dashboardDocument .content-primary form,.dashboardDocument .content-primary .readOnlyContent{max-width:none!important;width:auto;margin:0 0 2.5em;padding:1.6em 2.2em 2em;border:1px solid rgba(245,245,247,.2);border-radius:32px;background:#2a2a2ab0;box-shadow:0 4px 30px #0000001a;-webkit-backdrop-filter:blur(15px);backdrop-filter:blur(15px)}.headerTabs .emby-tabs-slider{background-color:#26262a6b!important;-webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);border:1px solid rgba(245,245,247,.16)}.homeSectionsContainer .sectionTitle{font-size:1.55em;font-weight:700;letter-spacing:-.015em}.homeSectionsContainer .verticalSection{margin-bottom:1.6em}.emby-scrollbuttons{gap:.5em}.emby-scrollbuttons .emby-scrollbuttons-button{width:2.5rem;height:2.5rem;padding:0;border-radius:50%;background:#ffffff1a;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);transition:background-color .25s var(--atv-ease),transform .25s var(--atv-ease)}.emby-scrollbuttons .emby-scrollbuttons-button:hover:not(:disabled){background:#ffffff38;transform:scale(1.08)}
`,(document.head||document.documentElement).appendChild(s),window.__ABYSS_HTML=`<!DOCTYPE html>
<html lang="en">

<head>
	<meta charset="UTF-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<title>Abyss Spotlight</title>
	<style>*{margin:0;padding:0;box-sizing:border-box}:root{--ease: cubic-bezier(.16, 1, .3, 1)}body{font-family:Google Sans,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;background:transparent;overflow:hidden;width:100vw;height:100vh;color:#fff;-webkit-font-smoothing:antialiased;touch-action:pan-y}#backdrop{position:absolute;inset:0;z-index:1;opacity:0;transition:opacity 1.2s var(--ease);-webkit-mask-image:linear-gradient(to bottom,black 55%,transparent 100%);mask-image:linear-gradient(to bottom,black 55%,transparent 100%)}#backdrop img{width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;transform:scale(1)}#backdrop.loaded{opacity:1}#backdrop:after{content:"";position:absolute;inset:0;background:linear-gradient(to right,rgba(0,0,0,.65) 0%,rgba(0,0,0,.25) 40%,transparent 65%),linear-gradient(to bottom,rgba(0,0,0,.3) 0%,transparent 15%)}#content{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;justify-content:flex-end;padding:25vh 4.3vw 6.5vh;opacity:0;transform:translateY(0);transition:opacity .7s var(--ease),transform .5s var(--ease)}#content.visible{opacity:1}#logo{max-width:55vw;max-height:120px;object-fit:contain;object-position:left bottom;margin-bottom:36px;filter:drop-shadow(0 2px 12px rgba(0,0,0,.7));animation:logoSlide .7s var(--ease) both;animation-delay:.3s}@keyframes logoSlide{0%{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}#title{font-size:clamp(2.4rem,5vw,4.4rem);font-weight:700;letter-spacing:-.035em;line-height:1;margin-bottom:16px;text-shadow:0 2px 16px rgba(0,0,0,.8);display:none;animation:logoSlide 1s var(--ease) both;animation-delay:.3s}#episode-label{font-size:x-large;font-weight:700;color:#ffffffe6;margin-bottom:12px;letter-spacing:.02em;animation:fadeUp .8s var(--ease) both;animation-delay:.4s}#meta{display:flex;align-items:center;margin-bottom:12px;animation:fadeUp .8s var(--ease) both;animation-delay:.5s;flex-wrap:wrap}@keyframes fadeUp{0%{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}.meta-pill{display:inline-flex;align-items:center;margin-right:6px;background:#282828bf;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.15);border-radius:8px;padding:4px 12px;font-size:.78rem;font-weight:600;color:#ffffffd9;white-space:nowrap}@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))){.meta-pill{background:#1e1e1eeb}}.meta-pill svg{flex-shrink:0;opacity:.8}#progress-wrap{width:min(380px,40vw);height:3px;background:#fff3;border-radius:2px;margin-bottom:14px;margin-top:8px;overflow:hidden;animation:fadeUp .8s var(--ease) both;animation-delay:.1s}#progress-bar{height:100%;background:#ffffffd9;border-radius:2px;transition:width .6s var(--ease)}#plot{font-size:1.05rem;font-weight:500;color:#ffffffb8;line-height:1.5;max-width:min(640px,48vw);margin-bottom:26px;text-shadow:0 1px 10px rgba(0,0,0,.6);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;animation:fadeUp .8s var(--ease) both;animation-delay:.65s}#buttons{display:flex;position:relative;z-index:4;animation:fadeUp .8s var(--ease) both;animation-delay:.75s}.btn{display:inline-flex;align-items:center;gap:7px;font-family:Google Sans,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;font-size:.85rem;font-weight:600;padding:12px 30px;border-radius:50px;border:none;cursor:pointer;text-decoration:none;transition:background-color .5s var(--ease),color .5s var(--ease),transform .5s var(--ease),box-shadow .5s var(--ease);white-space:nowrap}.btn-play{font-size:large;border-radius:14px!important;background:#fffffff2;color:#111;margin-right:12px}.btn-play:hover{background:#fff;transform:scale(1.03);box-shadow:0 0 20px #ffffff40}.btn-info{background:#ffffff1f;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.2)!important;color:#ffffffe6;padding:12px;border-radius:50%!important}@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))){.btn-info{background:#323232d9}}.btn-info:hover{background:#fff;color:#000000e6;transform:scale(1.05)}.btn svg{width:24px;height:24px;fill:currentColor;flex-shrink:0}#carousel-dots{position:absolute;bottom:7px;left:50%;transform:translate(-50%);z-index:10;display:flex;align-items:center;justify-content:center;padding:8px 5px;border-radius:50px;background:#2a2a2a6b;box-shadow:0 4px 30px #0000001a;border:.5px solid rgba(87,87,87,.1);backdrop-filter:blur(15px);-webkit-backdrop-filter:blur(15px)}@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))){#carousel-dots{background:#1e1e1ebf}}.dot{border:none;background:#ffffffe6;border-radius:50%;cursor:pointer;padding:0;margin:0 5px;appearance:none;-webkit-appearance:none;-webkit-tap-highlight-color:transparent;transition:width .35s var(--ease),height .35s var(--ease),opacity .35s var(--ease),transform .35s var(--ease),box-shadow .35s var(--ease);flex-shrink:0}.dot-active{width:20px;height:7px;border-radius:4px;opacity:1}.dot-near{width:7px;height:7px;opacity:.65}.dot-far{width:6px;height:6px;margin:0 5.5px;opacity:.35}.dot-hidden{width:5px;height:5px;margin:0 6px;opacity:.15}.dot:focus-visible{outline:2px solid rgba(255,255,255,.8);outline-offset:1px}#update-toast{position:absolute;bottom:20px;right:20px;z-index:20;display:none;opacity:0;transform:translateY(8px);transition:opacity .4s var(--ease),transform .4s var(--ease);pointer-events:none}#update-toast.visible{opacity:1;transform:translateY(0);pointer-events:auto}#update-toast-inner{display:flex;flex-direction:column;gap:10px;background:#121212d1;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:12px;max-width:300px}#update-toast-top{display:flex;align-items:flex-start;gap:8px}#update-icon{flex-shrink:0;color:#ffffff8c;margin-top:1px}#update-text{font-size:.75rem;font-weight:500;color:#ffffffbf;line-height:1.4;flex:1}#update-toast-actions{display:flex;align-items:center;gap:16px}#update-link{font-size:.75rem;font-weight:600;color:#ffffffe6;text-decoration:none;white-space:nowrap;flex-shrink:0;border-bottom:1px solid rgba(255,255,255,.3);transition:color .2s ease,border-color .2s ease}#update-link:hover{color:#fff;border-color:#ffffffb3}#update-mute{font-family:inherit;font-size:.75rem;font-weight:600;color:#ffffff8c;background:transparent;border:none;appearance:none;-webkit-appearance:none;-webkit-tap-highlight-color:transparent;cursor:pointer;white-space:nowrap;flex-shrink:0;padding:0;text-decoration:underline;text-underline-offset:2px;transition:color .2s ease}#update-mute:hover{color:#ffffffd9}#update-dismiss{flex-shrink:0;width:22px;height:22px;background:#ffffff12;border:none;border-radius:6px;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#ffffff73;transition:background .2s ease,color .2s ease}#update-dismiss:hover{background:#ffffff24;color:#ffffffd9}#empty{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:.85rem;color:#ffffff4d;z-index:3}#clickzone{position:absolute;top:0;right:0;width:55%;height:100%;z-index:3;cursor:pointer;border:0;padding:0;margin:0;background:transparent;appearance:none;-webkit-appearance:none;-webkit-tap-highlight-color:transparent}#clickzone:focus-visible{outline:2px solid rgba(255,255,255,.8);outline-offset:-4px}.tv-mode #content{padding:20vh 5.5vw 8vh}.tv-mode #logo{max-width:60vw;max-height:170px;margin-bottom:44px}.tv-mode #title{font-size:clamp(2.6rem,5vw,4.6rem)}.tv-mode #episode-label{font-size:1.7rem;margin-bottom:16px}.tv-mode .meta-pill{font-size:1.05rem;padding:6px 16px;border-radius:10px}.tv-mode #progress-wrap{width:min(480px,40vw);height:4px}.tv-mode #plot{font-size:1.3rem;max-width:min(700px,55vw);margin-bottom:30px}.tv-mode .btn{font-size:1.1rem;padding:14px 30px}.tv-mode .btn-play{font-size:1.3rem;margin-right:18px}.tv-mode .btn-info{padding:14px}.tv-mode .btn svg{width:30px;height:30px}.tv-mode #carousel-dots{bottom:14px;padding:12px 8px}.tv-mode .dot-active{width:28px;height:9px}.tv-mode .dot-near{width:9px;height:9px}.tv-mode .dot-far{width:8px;height:8px}.btn.tv-focused,.dot.tv-focused{outline:none;box-shadow:0 0 0 4px #fff,0 0 18px 4px #ffffff8c;transform:scale(1.08)}.btn-play.tv-focused,.btn-info.tv-focused{background:#fff!important;color:#111!important}@media(max-width:600px)and (orientation:portrait){#episode-label{font-size:large;font-weight:700}#carousel-dots{bottom:0}#update-toast{bottom:12px;right:12px;max-width:calc(100vw - 24px)}#plot{max-width:90vw;margin-bottom:12px}#logo{max-width:100vw;max-height:150px;margin-bottom:2px}}@media(max-width:1024px)and (orientation:landscape)and (max-height:500px){#episode-label{font-size:large;font-weight:700}#carousel-dots{bottom:0}#update-toast{bottom:8px;right:12px}#plot{max-width:90vw;margin-bottom:12px}#logo{max-width:35vw;max-height:120px;margin-bottom:2px}}@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}#backdrop img{transform:none!important}}
</style>
</head>

<body>
	<div id="backdrop"><img id="backdrop-img" alt="" /></div>
	<div id="content">
		<img id="logo" alt="" />
		<div id="title"></div>
		<div id="episode-label"></div>
		<div id="meta"></div>
		<div id="progress-wrap" style="display:none">
			<div id="progress-bar"></div>
		</div>
		<div id="plot"></div>
		<div id="buttons"></div>
	</div>
	<div id="carousel-dots"></div>
	<button id="clickzone" type="button" aria-label="View item details"></button>
	<div id="empty" style="display:none">Nothing to show</div>

	<!-- Update notification -->
	<div id="update-toast" style="display:none" role="status" aria-live="polite">
		<div id="update-toast-inner">
			<div id="update-toast-top">
				<svg id="update-icon" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960"
					width="24px" fill="currentColor">
					<path
						d="M480-323.39 314.31-489.08l32.61-32.23 110.39 110V-780h45.38v368.69l110.39-110 32.61 32.23L480-323.39ZM237.69-180q-23.53 0-40.61-17.08T180-237.69V-363h45.39v125.31q0 4.61 3.84 8.46 3.85 3.84 8.46 3.84h484.62q4.61 0 8.46-3.84 3.84-3.85 3.84-8.46V-363H780v125.31q0 23.53-17.08 40.61T722.31-180H237.69Z" />
				</svg>
				<span id="update-text"></span>
				<button id="update-dismiss" aria-label="Dismiss notification">
					<svg xmlns="http://www.w3.org/2000/svg" height="14px" viewBox="0 -960 960 960" width="14px"
						fill="currentColor">
						<path
							d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z" />
					</svg>
				</button>
			</div>
			<div id="update-toast-actions">
				<a id="update-link" href="#" target="_blank" rel="noopener noreferrer">View release</a>
				<button id="update-mute" type="button">Don't show again</button>
			</div>
		</div>
	</div>

	<script>
		// Updated automatically by the installer on each install/update.
		const ABYSS_SPOTLIGHT_VERSION = '1.2.3';

		(() => {
			const $ = id => document.getElementById(id);
			const AUTO_INTERVAL = 5000;
			const REFRESH_INTERVAL = 60000;
			const FIELDS = 'Overview,RunTimeTicks,UserData,OfficialRating,CommunityRating,SeriesName,SeriesId,ParentIndexNumber,IndexNumber,PlaybackPositionTicks';
			const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
			const imageCache = new Map();
			let items = [];
			let currentIndex = 0;
			let autoTimer = null;
			let preloadTimer = null;
			let renderController = null;
			let preloadController = null;
			let refreshController = null;
			let refreshPromise = null;
			let zoomAnimation = null;
			let renderSequence = 0;
			let lastRefresh = 0;
			let paused = true;
			let disposed = false;

			const SVG_PLAY = \`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M320-273v-414q0-17 12-28.5t28-11.5q5 0 10.5 1.5T381-721l326 207q9 6 13.5 15t4.5 19q0 10-4.5 19T707-446L381-239q-5 3-10.5 4.5T360-233q-16 0-28-11.5T320-273Z"/></svg>\`;
			const SVG_INFO = \`<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M423.5-703.5Q400-727 400-760t23.5-56.5Q447-840 480-840t56.5 23.5Q560-793 560-760t-23.5 56.5Q513-680 480-680t-56.5-23.5Zm14 566Q420-155 420-180v-360q0-25 17.5-42.5T480-600q25 0 42.5 17.5T540-540v360q0 25-17.5 42.5T480-120q-25 0-42.5-17.5Z"/></svg>\`;
			const SVG_RATING = \`<svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#e3e3e3"><path d="M168-144q-29 0-50.5-21.5T96-216v-528q0-29.7 21.5-50.85Q139-816 168-816h624q29 0 50.5 21.15T864-744v528q0 29-21.5 50.5T792-144H168Zm337.5-154.35Q516-308.7 516-324v-168q0-15.3-10.29-25.65Q495.42-528 480.21-528t-25.71 10.35Q444-507.3 444-492v168q0 15.3 10.29 25.65Q464.58-288 479.79-288t25.71-10.35ZM480-600q14 0 25-11t11-25.5q0-14.5-11-25T479.5-672q-14.5 0-25 10.35T444-636q0 14 10.35 25T480-600ZM168-228h72v-72h-72v72Zm552 0h72v-72h-72v72ZM168-372h72v-72h-72v72Zm552 0h72v-72h-72v72ZM168-516h72v-72h-72v72Zm552 0h72v-72h-72v72ZM168-660h72v-72h-72v72Zm552 0h72v-72h-72v72Z"/></svg>\`;
			const SVG_CLOCK = \`<svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#e3e3e3"><path d="M516-510v-174q0-15.3-10.29-25.65Q495.42-720 480.21-720t-25.71 10.35Q444-699.3 444-684v189q0 8 3 14.5t8 11.5l133.85 133.85Q600-324 614.5-324.5 629-325 640-336t11-25.5q0-14.5-11.34-25.75L516-510ZM480-96q-79.38 0-149.19-30T208.5-208.5Q156-261 126-330.96t-30-149.5Q96-560 126-630q30-70 82.5-122t122.46-82q69.96-30 149.5-30t149.55 30.24q70 30.24 121.79 82.08 51.78 51.84 81.99 121.92Q864-559.68 864-480q0 79.38-30 149.19T752-208.5Q700-156 629.87-126T480-96Z"/></svg>\`;
			const SVG_STAR = \`<svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#e3e3e3"><path d="m480-285-164 98q-11 6-21.5 5t-18.5-7q-8-6-12-16.5t-1-21.5l43-183-145-123q-9-8-11-18.5t1-20.5q3-10 11-16.5t20-7.5l190-17 75-174q5-11 14-16.5t19-5.5q10 0 19 5.5t14 16.5l75 175 190 16q12 1 20 8t11 17q3 10 .5 20T798-533L654-410l43 183q3 11-1 21.5T684-189q-8 6-18.5 7t-21.5-5l-164-98Z"/></svg>\`;

			function isTvLayout() {
				try {
					return window.top.document.body.classList.contains('layout-tv');
				} catch {
					return false;
				}
			}

			function isChinese() {
				let lang = '';
				try { lang = window.top.document.documentElement.lang; } catch { /* cross-origin parent */ }
				return /^zh/i.test(lang || navigator.language);
			}

			const tvMode = isTvLayout();
			if (tvMode) document.body.classList.add('tv-mode');

			let tvActive = false;
			let tvFocusables = [];
			let tvFocusIndex = 0;

			function collectTvFocusables() {
				tvFocusables = Array.prototype.slice.call(
					document.querySelectorAll('#buttons .btn, #carousel-dots .dot')
				);
			}

			function setTvFocus(index) {
				if (!tvFocusables.length) return;
				tvFocusIndex = (index + tvFocusables.length) % tvFocusables.length;
				tvFocusables.forEach(el => el.classList.remove('tv-focused'));
				const el = tvFocusables[tvFocusIndex];
				el.classList.add('tv-focused');
				try { el.focus({ preventScroll: true }); } catch { el.focus(); }
			}

			function refreshTvFocus() {
				if (!tvMode || !tvActive) return;
				collectTvFocusables();
				setTvFocus(tvFocusIndex);
			}

			function leaveWidget(direction) {
				tvFocusables.forEach(el => el.classList.remove('tv-focused'));
				tvActive = false;
				startAuto();
				try {
					window.parent.postMessage({ type: 'abyss-spotlight', action: 'leave', direction }, window.location.origin);
				} catch { /* cross-origin parent, nothing abyss can do :) */ }
			}

			function enterTvFocus() {
				if (!tvMode || disposed || paused || tvActive) return;
				tvActive = true;
				stopAuto();
				collectTvFocusables();
				setTvFocus(0);
			}

			window.addEventListener('focus', enterTvFocus);
			document.addEventListener('focusin', enterTvFocus);

			const BACK_KEYCODES = new Set([461, 10009]); // webOS Back, Tizen Back

			document.addEventListener('keydown', event => {
				if (!tvMode || paused || disposed) return;
				switch (event.key) {
					case 'ArrowRight':
						event.preventDefault();
						setTvFocus(tvFocusIndex + 1);
						break;
					case 'ArrowLeft':
						event.preventDefault();
						setTvFocus(tvFocusIndex - 1);
						break;
					case 'Enter':
					case ' ':
						event.preventDefault();
						tvFocusables[tvFocusIndex]?.click();
						break;
					case 'ArrowDown':
						event.preventDefault();
						leaveWidget('down');
						break;
					case 'ArrowUp':
						event.preventDefault();
						leaveWidget('up');
						break;
					case 'Backspace':
					case 'Escape':
					case 'GoBack':
						event.preventDefault();
						leaveWidget('down');
						break;
					default:
						if (BACK_KEYCODES.has(event.keyCode)) {
							event.preventDefault();
							leaveWidget('down');
						}
				}
			});

			function normalizeAddress(value) {
				if (!value) return '';
				try {
					const url = new URL(value, window.location.origin);
					return \`\${url.origin}\${url.pathname.replace(/\\/+$/, '')}\`;
				} catch { return ''; }
			}

			function getBaseUrl() {
				try {
					const loc = window.top.location;
					const match = loc.pathname.match(/^(.*?)\\/web\\b/);
					return normalizeAddress(\`\${loc.protocol}//\${loc.host}\${match ? match[1] : ''}\`);
				} catch {
					try {
						const credentials = JSON.parse(localStorage.getItem('jellyfin_credentials'));
						const server = credentials?.Servers?.find(entry => entry.AccessToken && entry.UserId);
						return normalizeAddress(server?.ManualAddress || server?.LocalAddress || server?.RemoteAddress);
					} catch { return ''; }
				}
			}

			function getAuth(baseUrl) {
				try {
					const credentials = JSON.parse(localStorage.getItem('jellyfin_credentials'));
					const servers = credentials?.Servers || [];
					const matchesBase = server => [server.ManualAddress, server.LocalAddress, server.RemoteAddress]
						.some(address => normalizeAddress(address) === baseUrl);
					const server = servers.find(entry => entry.AccessToken && entry.UserId && matchesBase(entry))
						|| servers.find(entry => entry.AccessToken && entry.UserId);
					return { token: server?.AccessToken, userId: server?.UserId };
				} catch { return {}; }
			}

			function authHeaders(token) {
				return { 'Authorization': \`MediaBrowser Client="Jellyfin Web", Device="Abyss Spotlight", DeviceId="abyss-spotlight", Version="1.0", Token="\${token}"\` };
			}

			function formatRuntime(ticks) {
				if (!ticks) return null;
				const mins = Math.floor(ticks / 600000000);
				if (mins < 60) return \`\${mins}m\`;
				const hours = Math.floor(mins / 60);
				const remainder = mins % 60;
				return remainder > 0 ? \`\${hours}h \${remainder}m\` : \`\${hours}h\`;
			}

			function metaPillWithIcon(iconSvg, text) {
				const pill = document.createElement('span');
				const label = document.createElement('span');
				pill.className = 'meta-pill';
				pill.innerHTML = iconSvg;
				label.textContent = String(text);
				pill.appendChild(label);
				return pill;
			}

			function navigateTo(route) {
				try { window.top.location.hash = route; }
				catch { window.location.hash = route; }
			}

			function imageDimensions(type) {
				const dpr = Math.min(window.devicePixelRatio || 1, 2);
				if (type === 'Logo') {
					return { width: Math.min(960, Math.ceil(window.innerWidth * 0.55 * dpr)), height: Math.min(360, Math.ceil(120 * dpr)) };
				}
				return { width: Math.min(2560, Math.ceil(window.innerWidth * dpr)), height: Math.min(1440, Math.ceil(window.innerHeight * dpr)) };
			}

			function imageUrl(itemId, type, index = null) {
				const { width, height } = imageDimensions(type);
				const suffix = index == null ? '' : \`/\${index}\`;
				return \`\${base}/Items/\${itemId}/Images/\${type}\${suffix}?quality=88&maxWidth=\${width}&maxHeight=\${height}\`;
			}

			async function fetchImage(url, signal) {
				if (imageCache.has(url)) return imageCache.get(url);
				try {
					const response = await fetch(url, { headers, signal });
					if (!response.ok) return null;
					const objectUrl = URL.createObjectURL(await response.blob());
					imageCache.set(url, objectUrl);
					return objectUrl;
				} catch (error) {
					if (error.name === 'AbortError') throw error;
					return null;
				}
			}

			function clearImageCache() {
				for (const objectUrl of imageCache.values()) URL.revokeObjectURL(objectUrl);
				imageCache.clear();
			}

			function wait(ms, signal) {
				if (ms === 0) return Promise.resolve();
				return new Promise((resolve, reject) => {
					const timer = setTimeout(resolve, ms);
					signal.addEventListener('abort', () => {
						clearTimeout(timer);
						reject(new DOMException('Aborted', 'AbortError'));
					}, { once: true });
				});
			}

			function startZoom(image) {
				zoomAnimation?.cancel();
				zoomAnimation = null;
				image.style.transform = 'scale(1) translate(0, 0)';
				if (paused || reducedMotion.matches) return;
				const angle = Math.random() * Math.PI * 2;
				const panX = Math.cos(angle) * 1.5;
				const panY = Math.sin(angle) * 1.5;
				zoomAnimation = image.animate([
					{ transform: 'scale(1) translate(0, 0)' },
					{ transform: \`scale(1.08) translate(\${panX}%, \${panY}%)\` }
				], { duration: 9000, easing: 'linear', fill: 'forwards' });
			}

			function semverGt(a, b) {
				const current = a.split('.').map(Number);
				const installed = b.split('.').map(Number);
				for (let i = 0; i < 3; i++) {
					if ((current[i] || 0) > (installed[i] || 0)) return true;
					if ((current[i] || 0) < (installed[i] || 0)) return false;
				}
				return false;
			}

			async function isAdminUser(base, token, userId) {
				try {
					const response = await fetch(\`\${base}/Users/\${userId}\`, { headers: authHeaders(token) });
					if (!response.ok) return false;
					const data = await response.json();
					return !!data?.Policy?.IsAdministrator;
				} catch {
					// If we can't confirm admin status, err on the side of not nagging non-admins.
					return false;
				}
			}

			async function checkForUpdate(base, token, userId) {
				const sessionDismissKey = 'abyss-update-dismissed';
				const checkKey = 'abyss-update-checked-at';
				if (sessionStorage.getItem(sessionDismissKey)) return;
				if (Date.now() - Number(sessionStorage.getItem(checkKey) || 0) < 21600000) return;
				try {
					if (base && token && userId) {
						const admin = await isAdminUser(base, token, userId);
						if (!admin) return;
					}
					const response = await fetch('https://api.github.com/repos/AumGupta/abyss-jellyfin/releases/latest');
					sessionStorage.setItem(checkKey, String(Date.now()));
					if (!response.ok) return;
					const data = await response.json();
					const latest = (data.tag_name || '').replace(/^v/, '');
					if (!latest || !semverGt(latest, ABYSS_SPOTLIGHT_VERSION)) return;
					const muteKey = \`abyss-update-muted-v\${latest}\`;
					if (localStorage.getItem(muteKey)) return;
					$('update-text').textContent = \`Abyss v\${latest} available, download and re-run the installer to update.\`;
					$('update-link').href = data.html_url || \`https://github.com/AumGupta/abyss-jellyfin/releases/tag/v\${latest}\`;
					$('update-toast').style.display = 'flex';
					requestAnimationFrame(() => $('update-toast').classList.add('visible'));
					const hideToast = () => {
						$('update-toast').classList.remove('visible');
						setTimeout(() => { $('update-toast').style.display = 'none'; }, 400);
					};
					$('update-dismiss').addEventListener('click', () => {
						hideToast();
						sessionStorage.setItem(sessionDismissKey, '1');
					}, { once: true });
					$('update-mute').addEventListener('click', () => {
						hideToast();
						localStorage.setItem(muteKey, '1');
					}, { once: true });
				} catch { /* Updates are optional when GitHub is unavailable. */ }
			}

			const base = getBaseUrl();
			const { token, userId } = getAuth(base);
			if (!base || !token || !userId) { $('empty').style.display = 'flex'; return; }
			const headers = authHeaders(token);

			async function fetchJson(url, signal) {
				const response = await fetch(url, { headers, signal });
				return response.ok ? response.json() : {};
			}

			async function fetchItems(signal) {
				const MIN_ITEMS = 5;
				const MAX_ITEMS = 7;

				const [resumeResult, nextUpResult] = await Promise.allSettled([
					fetchJson(\`\${base}/Users/\${userId}/Items/Resume?Limit=3&Recursive=true&IncludeItemTypes=Movie,Episode&Fields=\${FIELDS}\`, signal),
					fetchJson(\`\${base}/Shows/NextUp?Limit=5&UserId=\${userId}&Fields=\${FIELDS}\`, signal)
				]);
				if (signal.aborted) throw new DOMException('Aborted', 'AbortError');
				const resumeItems = resumeResult.status === 'fulfilled' ? resumeResult.value.Items || [] : [];
				const nextUpItems = nextUpResult.status === 'fulfilled' ? nextUpResult.value.Items || [] : [];
				const combined = [
					...resumeItems.map(item => ({ ...item, _source: 'resume' })),
					...nextUpItems.map(item => ({ ...item, _source: 'nextup' }))
				];
				const picked = new Map(combined.map(item => [item.Id, item]));

				// Tier 2: top up with recently added movies if below the target minimum.
				if (picked.size < MIN_ITEMS) {
					try {
						const recentMovies = await fetchJson(\`\${base}/Users/\${userId}/Items?Limit=\${MAX_ITEMS}&Recursive=true&SortBy=DateCreated&SortOrder=Descending&IncludeItemTypes=Movie&Fields=\${FIELDS}\`, signal);
						for (const item of recentMovies.Items || []) {
							if (picked.size >= MAX_ITEMS) break;
							if (!picked.has(item.Id)) picked.set(item.Id, { ...item, _source: 'recent-movie' });
						}
					} catch (error) {
						if (error.name === 'AbortError') throw error;
					}
				}

				// Tier 3: still below the minimum -> top up with recently added shows.
				if (picked.size < MIN_ITEMS) {
					try {
						const recentShows = await fetchJson(\`\${base}/Users/\${userId}/Items?Limit=\${MAX_ITEMS}&Recursive=true&SortBy=DateCreated&SortOrder=Descending&IncludeItemTypes=Series&Fields=\${FIELDS}\`, signal);
						for (const item of recentShows.Items || []) {
							if (picked.size >= MAX_ITEMS) break;
							if (!picked.has(item.Id)) picked.set(item.Id, { ...item, _source: 'recent-show' });
						}
					} catch (error) {
						if (error.name === 'AbortError') throw error;
					}
				}

				return [...picked.values()].slice(0, MAX_ITEMS);
			}

			function stopAuto() {
				if (autoTimer) clearTimeout(autoTimer);
				autoTimer = null;
			}

			function startAuto() {
				stopAuto();
				if (paused || disposed || items.length <= 1 || reducedMotion.matches) return;
				if (tvMode && tvActive) return; // don't yank focus while the user is navigating the widget
				autoTimer = setTimeout(async () => {
					currentIndex = (currentIndex + 1) % items.length;
					await renderItem(currentIndex);
					startAuto();
				}, AUTO_INTERVAL);
			}

			function updateDots() {
				const dots = [...$('carousel-dots').querySelectorAll('.dot')];
				dots.forEach((dot, index) => {
					const distance = Math.abs(index - currentIndex);
					dot.className = 'dot ' + (distance === 0 ? 'dot-active' : distance === 1 ? 'dot-near' : distance === 2 ? 'dot-far' : 'dot-hidden');
					dot.setAttribute('aria-current', distance === 0 ? 'true' : 'false');
				});
			}

			async function selectItem(index) {
				if (paused || disposed || items.length < 2) return;
				stopAuto();
				currentIndex = (index + items.length) % items.length;
				await renderItem(currentIndex);
				startAuto();
			}

			function buildDots() {
				try {
					const container = $('carousel-dots');
					while (container.firstChild) container.removeChild(container.firstChild);
					container.style.display = items.length > 1 ? 'flex' : 'none';
					items.forEach((_, index) => {
						const dot = document.createElement('button');
						dot.type = 'button';
						dot.className = 'dot';
						dot.setAttribute('aria-label', \`Show item \${index + 1}\`);
						dot.addEventListener('click', event => {
							event.stopPropagation();
							selectItem(index);
						});
						container.appendChild(dot);
					});
					updateDots();
					refreshTvFocus();
				} catch (error) {
					console.error('[Abyss Spotlight] buildDots failed:', error);
				}
			}

			function itemImageUrls(item) {
				const isEpisode = item.Type === 'Episode';
				const artworkId = isEpisode ? item.SeriesId || item.Id : item.Id;
				return {
					primary: isEpisode ? imageUrl(item.Id, 'Primary') : null,
					backdrop: imageUrl(artworkId, 'Backdrop', 0),
					logo: imageUrl(artworkId, 'Logo')
				};
			}

			async function fetchArtwork(item, signal) {
				const urls = itemImageUrls(item);
				const logoPromise = fetchImage(urls.logo, signal);
				const preferBackdrop = localStorage.getItem('abyss-prefer-backdrop') === 'true';
				let backdrop;
				let primaryBackdrop;
				if (preferBackdrop) {
					backdrop = await fetchImage(urls.backdrop, signal);
					primaryBackdrop = false;
					if (!backdrop && urls.primary) {
						backdrop = await fetchImage(urls.primary, signal);
						primaryBackdrop = true;
					}
				} else {
					backdrop = urls.primary ? await fetchImage(urls.primary, signal) : null;
					primaryBackdrop = Boolean(backdrop);
					if (!backdrop) {
						backdrop = await fetchImage(urls.backdrop, signal);
						primaryBackdrop = false;
					}
				}
				return { backdrop, logo: await logoPromise, primaryBackdrop };
			}

			function queuePreload() {
				if (preloadTimer) clearTimeout(preloadTimer);
				preloadController?.abort();
				if (paused || items.length <= 1) return;
				preloadController = new AbortController();
				const next = items[(currentIndex + 1) % items.length];
				preloadTimer = setTimeout(() => {
					fetchArtwork(next, preloadController.signal).catch(() => { });
				}, 250);
			}

			function setButtonContent(button, icon, label = '') {
				button.innerHTML = icon;
				if (label) {
					const text = document.createElement('span');
					text.textContent = label;
					button.appendChild(text);
				}
			}

			function triggerPlayback(item, route) {
				try {
					const parentDoc = window.top.document;
					const actionButton = parentDoc.querySelector(
						\`[data-id="\${item.Id}"][data-action="resume"],\` +
						\`[data-id="\${item.Id}"] [data-action="resume"],\` +
						\`[data-id="\${item.Id}"][data-action="play"],\` +
						\`[data-id="\${item.Id}"] [data-action="play"]\`
					);
					if (actionButton) { actionButton.click(); return; }
					const card = parentDoc.querySelector(\`[data-id="\${item.Id}"]\`);
					if (card) { card.click(); return; }
				} catch (error) {
					console.warn('[Abyss Spotlight] Could not trigger playback:', error);
				}
				navigateTo(route);
			}

			function updateContent(item, artwork) {
				const isEpisode = item.Type === 'Episode';
				const detailId = isEpisode ? item.SeriesId || item.Id : item.Id;
				const detailRoute = \`/details?id=\${detailId}\`;
				const playRoute = \`/video?id=\${item.Id}\`;
				const title = isEpisode ? item.SeriesName || item.Name : item.Name;
				const backdropImage = $('backdrop-img');
				const logo = $('logo');
				const titleElement = $('title');

				if (artwork.backdrop) {
					backdropImage.src = artwork.backdrop;
					backdropImage.style.objectPosition = artwork.primaryBackdrop ? 'center center' : 'center 20%';
					$('backdrop').classList.add('loaded');
					startZoom(backdropImage);
				} else {
					zoomAnimation?.cancel();
					zoomAnimation = null;
					backdropImage.removeAttribute('src');
					backdropImage.style.transform = '';
					$('backdrop').classList.add('loaded');
				}

				try {
					const syncUrl = artwork.backdrop
						? (artwork.primaryBackdrop ? itemImageUrls(item).primary : itemImageUrls(item).backdrop)
						: null;
					if (syncUrl) {
						window.parent.postMessage({ type: 'abyss-spotlight', action: 'backdrop-sync', url: syncUrl }, window.location.origin);
					}
				} catch { /* parent sync is optional */ }
				let episodePrefix = '';

				try {
					if (artwork.logo) {
						logo.src = artwork.logo;
						logo.style.display = 'block';
						titleElement.style.display = 'none';
					} else {
						logo.removeAttribute('src');
						logo.style.display = 'none';
						titleElement.style.display = 'block';
						titleElement.textContent = title;
					}
				} catch (error) {
					console.error('[Abyss Spotlight] logo/title section failed:', error);
				}

				try {
					if (isEpisode) {
						const parts = [];
						if (item.ParentIndexNumber != null && item.IndexNumber != null) {
							episodePrefix = \`S\${item.ParentIndexNumber} E\${item.IndexNumber}\`;
							parts.push(episodePrefix);
						}
						if (item.Name) parts.push(item.Name);
						$('episode-label').textContent = parts.join('  \\u2013  ');
						$('episode-label').style.display = 'block';
					} else {
						$('episode-label').textContent = '';
						$('episode-label').style.display = 'none';
					}
				} catch (error) {
					console.error('[Abyss Spotlight] episode label section failed:', error);
				}

				try {
					const isResume = item._source === 'resume';
					const [resumeText, continueText, playText] = isChinese() ? ['\u7EE7\u7EED\u64AD\u653E', '\u7EE7\u7EED\u64AD\u653E', '\u64AD\u653E'] : ['Resume', 'Continue', 'Play'];
					const playLabel = isEpisode ? \`\${isResume ? continueText : playText} \${episodePrefix}\`.trim() : (isResume ? resumeText : playText);
					const playButton = document.createElement('button');
					playButton.type = 'button';
					playButton.className = 'btn btn-play';
					setButtonContent(playButton, SVG_PLAY, playLabel);
					playButton.addEventListener('click', () => triggerPlayback(item, playRoute));

					const infoButton = document.createElement('a');
					infoButton.className = 'btn btn-info';
					infoButton.href = \`#\${detailRoute}\`;
					infoButton.setAttribute('aria-label', \`View details for \${title}\`);
					setButtonContent(infoButton, SVG_INFO);
					infoButton.addEventListener('click', event => { event.preventDefault(); navigateTo(detailRoute); });
					const buttonsContainer = $('buttons');
					while (buttonsContainer.firstChild) buttonsContainer.removeChild(buttonsContainer.firstChild);
					buttonsContainer.appendChild(playButton);
					buttonsContainer.appendChild(infoButton);
				} catch (error) {
					console.error('[Abyss Spotlight] buttons section failed:', error);
				}

				try {
					const meta = $('meta');
					while (meta.firstChild) meta.removeChild(meta.firstChild);
					if (item.OfficialRating) meta.appendChild(metaPillWithIcon(SVG_RATING, item.OfficialRating));
					const runtime = formatRuntime(item.RunTimeTicks);
					if (runtime) meta.appendChild(metaPillWithIcon(SVG_CLOCK, runtime));
					const rating = Number(item.CommunityRating);
					if (Number.isFinite(rating) && rating > 0) meta.appendChild(metaPillWithIcon(SVG_STAR, rating.toFixed(1)));
				} catch (error) {
					console.error('[Abyss Spotlight] meta pills section failed:', error);
				}

				try {
					const isResume = item._source === 'resume';
					const userData = item.UserData || {};
					const played = Number(userData.PlayedPercentage);
					$('progress-wrap').style.display = played > 0 && isResume ? 'block' : 'none';
					$('progress-bar').style.width = \`\${Math.min(Math.max(played || 0, 0), 100)}%\`;
				} catch (error) {
					console.error('[Abyss Spotlight] progress bar section failed:', error);
				}

				try {
					$('plot').textContent = item.Overview || '';
				} catch (error) {
					console.error('[Abyss Spotlight] plot section failed:', error);
				}

				try {
					$('clickzone').setAttribute('aria-label', \`View details for \${title}\`);
					$('clickzone').onclick = () => navigateTo(detailRoute);
				} catch (error) {
					console.error('[Abyss Spotlight] clickzone section failed:', error);
				}
			}

			async function renderItem(index) {
				const item = items[index];
				if (!item || paused || disposed) return false;
				renderController?.abort();
				renderController = new AbortController();
				const { signal } = renderController;
				const sequence = ++renderSequence;
				updateDots();
				try {
					const artwork = await fetchArtwork(item, signal);
					if (signal.aborted || sequence !== renderSequence) return false;
					$('content').classList.remove('visible');
					$('backdrop').classList.remove('loaded');
					await wait(reducedMotion.matches ? 0 : 260, signal);
					if (signal.aborted || sequence !== renderSequence) return false;
					try {
						updateContent(item, artwork);
					} catch (error) {
						console.error('[Abyss Spotlight] updateContent error:', error);
					}
					$('content').classList.add('visible');
					refreshTvFocus();
					queuePreload();
					return true;
				} catch (error) {
					if (error.name !== 'AbortError') console.error('[Abyss Spotlight] render error:', error);
					return false;
				}
			}

			async function refreshItems() {
				if (refreshPromise) return refreshPromise;
				refreshController?.abort();
				refreshController = new AbortController();
				refreshPromise = (async () => {
					const currentId = items[currentIndex]?.Id;
					const nextItems = await fetchItems(refreshController.signal);
					if (paused || disposed) return;
					items = nextItems;
					lastRefresh = Date.now();
					currentIndex = Math.max(0, items.findIndex(item => item.Id === currentId));
					$('empty').style.display = items.length ? 'none' : 'flex';
					buildDots();
					if (items.length) await renderItem(currentIndex);
				})();
				try { await refreshPromise; }
				catch (error) { if (error.name !== 'AbortError') console.error('[Abyss Spotlight] refresh error:', error); }
				finally { refreshPromise = null; }
			}

			function pause() {
				if (paused || disposed) return;
				paused = true;
				stopAuto();
				if (preloadTimer) clearTimeout(preloadTimer);
				preloadTimer = null;
				renderController?.abort();
				preloadController?.abort();
				refreshController?.abort();
				zoomAnimation?.cancel();
				zoomAnimation = null;
				if (tvMode && tvActive) leaveWidget('down');
			}

			async function resume() {
				if (disposed) return;
				const wasPaused = paused;
				paused = false;
				if (!items.length || Date.now() - lastRefresh > REFRESH_INTERVAL) await refreshItems();
				else if (wasPaused) await renderItem(currentIndex);
				startAuto();
			}

			function dispose() {
				if (disposed) return;
				disposed = true;
				paused = true;
				stopAuto();
				if (preloadTimer) clearTimeout(preloadTimer);
				renderController?.abort();
				preloadController?.abort();
				refreshController?.abort();
				zoomAnimation?.cancel();
				clearImageCache();
			}

			let touchStartX = 0;
			let touchStartY = 0;
			let touchTargetIsInteractive = false;
			document.addEventListener('touchstart', event => {
				const touch = event.changedTouches[0];
				touchStartX = touch.screenX;
				touchStartY = touch.screenY;
				touchTargetIsInteractive = Boolean(event.target.closest('button, a, input, select, textarea'));
			}, { passive: true });
			document.addEventListener('touchend', event => {
				if (touchTargetIsInteractive || paused || items.length < 2) return;
				const touch = event.changedTouches[0];
				const deltaX = touch.screenX - touchStartX;
				const deltaY = touch.screenY - touchStartY;
				if (Math.abs(deltaX) < 50 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
				selectItem(currentIndex + (deltaX < 0 ? 1 : -1));
			}, { passive: true });

			window.addEventListener('message', event => {
				if (event.source !== window.parent || event.origin !== window.location.origin || event.data?.type !== 'abyss-spotlight') return;
				const { action } = event.data;
				if (action === 'pause') pause();
				if (action === 'resume') resume();
				if (action === 'tv-focus') enterTvFocus();
			});
			document.addEventListener('visibilitychange', () => { document.hidden ? pause() : resume(); });
			window.addEventListener('pagehide', dispose, { once: true });
			reducedMotion.addEventListener?.('change', () => {
				if (reducedMotion.matches) {
					zoomAnimation?.cancel();
					zoomAnimation = null;
					stopAuto();
				} else if (!paused) {
					startZoom($('backdrop-img'));
					startAuto();
				}
			});

			checkForUpdate(base, token, userId);
			if (!document.hidden) resume();
		})();
	<\/script>
</body>

</html>`}})(),(function(){var s="abyss-spotlight-frame-style",b="featurediframe",y="ui/spotlight.html",h=window.__ABYSS_BASE||null;try{var L=document.currentScript;if(L&&L.src){var w=new URL(L.src,location.href);w.origin!==location.origin?h=h||new URL(".",w).href:y=new URL("spotlight.html",w).href}}catch{}window.__ABYSS_HTML?y=URL.createObjectURL(new Blob([window.__ABYSS_HTML],{type:"text/html"})):h&&(y=null,Promise.all([fetch(h+"spotlight.html").then(function(t){return t.text()}),fetch(h+"spotlight.css").then(function(t){return t.text()})]).then(function(t){var e=t[0].replace(/<link[^>]*href="spotlight\.css"[^>]*>/,function(){return"<style>"+t[1]+"</style>"});y=URL.createObjectURL(new Blob([e],{type:"text/html"})),r(R)}).catch(function(t){console.warn("[abyss] could not load spotlight from "+h,t)}));var x=null,D=function(){},I=null,f=null,k=null,l=null,g=null,C=null,i=null,d=null;function r(t){try{t()}catch(e){try{console.warn("[abyss-spotlight]",e)}catch{}}}var c=".backdropContainer .backdropImage",p="data-abyss-spotlight-backdrop";function M(t){if(!t){B();return}r(function(){for(var e=document.querySelectorAll(c),a=0;a<e.length;a++)e[a].setAttribute(p,"true"),e[a].style.backgroundImage='url("'+t+'")'})}function B(){r(function(){for(var t=document.querySelectorAll(c+"["+p+"]"),e=0;e<t.length;e++)t[e].style.backgroundImage="",t[e].removeAttribute(p)})}function v(){r(D),D=function(){},x=null,I=null,f=null,k=null,l=null,O=null,z=!1,document.documentElement.classList.remove("abyss-spotlight-visible"),B()}function F(){if(!document.getElementById(s)){var t=document.createElement("style");t.id=s,t.textContent="#indexPage.abyss-spotlight-active { padding: 0 !important; }#homeTab.abyss-spotlight-active { padding: 0 !important; margin: 0 !important; }."+b+" { width:100%;display:block;border:0;margin:0;padding:0;height:70vh;min-height:420px;max-height:680px; }."+b+":focus { outline: none; }@media (min-width:1400px) { ."+b+" { height:72vh;max-height:760px; } }@media (min-width:1920px) { ."+b+" { height:68vh;max-height:860px; } }@media (max-width:1024px) and (orientation:portrait) and (hover:none) and (pointer:coarse) { ."+b+" { height:90vh;min-height:320px;max-height:720px; } }@media (max-width:1024px) and (orientation:landscape) and (hover:none) and (pointer:coarse) { ."+b+" { height:100vh;min-height:280px;max-height:420px; } }@media (max-width:600px) and (orientation:portrait) and (hover:none) and (pointer:coarse) { ."+b+" { height:90vh;min-height:260px;max-height:720px; } }@media (max-width:900px) and (orientation:landscape) and (max-height:500px) and (hover:none) and (pointer:coarse) { ."+b+" { height:100vh;min-height:200px; } }",document.head.appendChild(t)}}function E(){if(!g){var t=document.querySelector(".backdropContainer");if(!(!t||!t.parentNode)){g=document.createElement("div"),g.id="abyss-spotlight-backdrop",C=document.createElement("div"),i=document.createElement("div"),C.className="abyss-spotlight-backdrop-layer",i.className="abyss-spotlight-backdrop-layer",g.appendChild(C),g.appendChild(i),t.parentNode.insertBefore(g,t.nextSibling);var e=document.createElement("style");e.id="abyss-spotlight-backdrop-style",e.textContent="#abyss-spotlight-backdrop{position:fixed;inset:0;pointer-events:none;opacity:0;transition:opacity .6s ease;}html.abyss-spotlight-visible #abyss-spotlight-backdrop{opacity:1;}.abyss-spotlight-backdrop-layer{position:absolute;inset:0;background-size:cover;background-position:center;opacity:0;transition:opacity .9s ease;filter:blur(var(--abyss-backdrop-blur,23px)) saturate(120%) contrast(120%) brightness(25%);}.abyss-spotlight-backdrop-layer.is-active{opacity:1;}",document.head.appendChild(e)}}}function T(t){!t||!g||r(function(){var e=d===C?i:C,a=d,o=new Image;o.onload=function(){r(function(){e.style.backgroundImage='url("'+t+'")',requestAnimationFrame(function(){e.classList.add("is-active"),a&&a!==e&&setTimeout(function(){a.classList.remove("is-active")},50)}),d=e})},o.src=t})}function _(t,e){if(!(!t||!t.contentWindow)){var a="*";try{window.location&&window.location.origin&&window.location.origin!=="null"&&(a=window.location.origin)}catch{}r(function(){t.contentWindow.postMessage({type:"abyss-spotlight",action:e},a)})}}var z=!1;function N(t){var e=t&&t.tagName;return e==="INPUT"||e==="TEXTAREA"||t&&t.isContentEditable}function $(t,e,a){var o=t.left+t.width/2,n=e==="up"?t.top:t.bottom,m=a.filter(function(S){if(!S.isConnected)return!1;var u=S.getBoundingClientRect();return u.width===0||u.height===0?!1:e==="down"?u.top>=t.bottom-4:u.bottom<=t.top+4});return m.length?(m.sort(function(S,u){var A=S.getBoundingClientRect(),P=u.getBoundingClientRect(),W=Math.hypot(A.left+A.width/2-o,A.top-n),Z=Math.hypot(P.left+P.width/2-o,P.top-n);return W-Z}),m[0]):null}function j(t){z=!0,r(function(){t.focus()}),_(t,"tv-focus")}document.addEventListener("keydown",function(t){if(!z&&!(!l||!l.isConnected)&&!(t.key!=="ArrowDown"&&t.key!=="ArrowUp")){var e=document.activeElement;if(!(!e||e===document.body||N(e))){var a=t.key==="ArrowDown"?"down":"up",o=Array.prototype.slice.call(document.querySelectorAll(".focusable")).concat([l]),n=$(e.getBoundingClientRect(),a,o);n===l&&(t.preventDefault(),t.stopPropagation(),j(l))}}},!0);function Y(t,e){try{var a=t.getBoundingClientRect(),o=Array.prototype.slice.call(document.querySelectorAll(".focusable")).filter(function(m){return m!==t}),n=$(a,e,o);return n?(n.focus(),!0):!1}catch{return!1}}window.addEventListener("message",function(t){if(!(!l||t.source!==l.contentWindow)&&!(!t.data||t.data.type!=="abyss-spotlight")){if(t.data.action==="leave"){z=!1,r(function(){Y(l,t.data.direction||"down")});return}if(t.data.action==="backdrop-sync"){document.documentElement.classList.contains("abyss-spotlight-visible")&&T(t.data.url);return}}});function G(t,e){if(!t||!t.isConnected||!e||!e.isConnected||document.hidden||t.classList.contains("hide")||t.hidden)return!1;var a=window.getComputedStyle(e);return a.display==="none"||a.visibility==="hidden"?!1:e.offsetParent!==null||e.getClientRects().length>0}function H(t,e,a,o){r(D);var n="",m=function(){r(function(){if(!o||!o.isConnected){v();return}var u=!!(a&&a.classList&&a.classList.contains("is-active")),A=G(t,e)&&!u,P=A?"resume":"pause";document.documentElement.classList.toggle("abyss-spotlight-visible",A),o.style.display=A?"block":"none",P!==n&&(_(o,P),n=P,P==="pause"&&B())})};typeof MutationObserver=="function"&&r(function(){x=new MutationObserver(m),x.observe(t,{attributes:!0,attributeFilter:["class","hidden"]}),x.observe(e,{attributes:!0,attributeFilter:["class","style"]}),a&&x.observe(a,{attributes:!0,attributeFilter:["class"]});for(var u=t.parentElement;u&&(x.observe(u,{attributes:!0,attributeFilter:["class","hidden","style"]}),u!==document.body);)u=u.parentElement});var S=function(){n="",m()};return o.addEventListener("load",S),document.addEventListener("visibilitychange",m),D=function(){x&&r(function(){x.disconnect()}),o.removeEventListener("load",S),document.removeEventListener("visibilitychange",m)},m(),m}var O=null;function q(t){for(var e=document.querySelectorAll('[id="'+t+'"]'),a=0;a<e.length;a++){var o=e[a];if(o.isConnected&&!o.classList.contains("hide")&&!o.hidden)return o}return e.length?e[e.length-1]:null}function R(){var t=!1;return r(function(){var e=q("indexPage");if(!e){v();return}var a=e.querySelector("#homeTab");if(!a){v();return}var o=e.querySelector("#favoritesTab");F(),E();var n=a.querySelector?a.querySelector("."+b):null;if(!(!n&&!y)){if(!n){n=document.createElement("iframe"),n.className=b+" focusable",n.setAttribute("tabindex","0"),n.src=y,n.title="Abyss Spotlight",n.addEventListener("blur",function(){z=!1});var m=a.querySelector?a.querySelector(".sections"):null;a.insertBefore(n,m||a.firstChild)}r(function(){e.classList&&e.classList.add("abyss-spotlight-active"),a.classList&&a.classList.add("abyss-spotlight-active")}),(e!==I||a!==f||o!==k||n!==l)&&(I=e,f=a,k=o,l=n,O=H(e,a,o,n)),t=!0}}),t}function U(){var t=!1,e=function(){var a=I&&I.isConnected&&I===q("indexPage")&&f&&f.isConnected&&l&&l.isConnected&&(!k||k.isConnected);if(!a&&!t){t=!0;var o=function(){t=!1,R()};typeof requestAnimationFrame=="function"?requestAnimationFrame(o):setTimeout(o,16)}};typeof MutationObserver=="function"&&document.body&&r(function(){var a=new MutationObserver(function(){e()});a.observe(document.body,{childList:!0,subtree:!0})}),setInterval(function(){e(),O&&r(O)},2e3),R()}function V(){r(function(){document.readyState==="loading"?document.addEventListener("DOMContentLoaded",U,{once:!0}):U()})}V()})(),(function(){"use strict";var s="abyss-home-dock",b="abyss-home-dock-style",y="abyss-dock-on",h=null,L=null,w=!1,x=["html."+y+" .headerTabs.sectionTabs{visibility:hidden;pointer-events:none}","#"+s+"{position:fixed;top:28px;left:50%;transform:translateX(-50%);z-index:1100;display:none;","max-width:min(70vw,900px);padding:5px;gap:2px;border-radius:50px;overflow-x:auto;scrollbar-width:none;","background:rgba(38,38,42,.42);-webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);","border:1px solid rgba(245,245,247,.16);box-shadow:0 4px 30px rgba(0,0,0,.1)}","#"+s+"::-webkit-scrollbar{display:none}","html."+y+" #"+s+"{display:flex}","#"+s+" button{flex:none;border:0;border-radius:50px;padding:.62em 1.35em;font:inherit;font-weight:500;","color:rgba(255,255,255,.62);background:transparent;cursor:pointer;white-space:nowrap;","transition:background-color .3s cubic-bezier(.22,1,.36,1),color .3s cubic-bezier(.22,1,.36,1)}","#"+s+" button:hover{color:#fff;background:rgba(255,255,255,.12)}","#"+s+" button.active{color:#111;font-weight:600;background:#f5f5f7}","html.layout-mobile #"+s+"{top:calc(env(safe-area-inset-top,0px) + 62px);max-width:calc(100vw - 24px)}","html.layout-mobile #"+s+" button{padding:.5em 1.05em;font-size:.92em}"].join("");function D(i){var d=encodeURIComponent(i.Id);switch(i.CollectionType){case"movies":return"#/movies.html?topParentId="+d+"&collectionType=movies";case"tvshows":return"#/tv.html?topParentId="+d+"&collectionType=tvshows";case"music":return"#/music.html?topParentId="+d+"&collectionType=music";case"livetv":return"#/livetv.html";default:return"#/list.html?parentId="+d}}function I(){return/^#\/?home(\.html)?(\?|$)/.test(location.hash)}function f(){return document.querySelectorAll(".headerTabs.sectionTabs .emby-tab-button")}function k(){var i=document.getElementById(s);if(i){for(var d=f(),r=-1,c=0;c<d.length;c++)d[c].classList.contains("emby-tab-button-active")&&(r=c);for(var p=i.querySelectorAll("button[data-tab]"),M=0;M<p.length;M++)p[M].classList.toggle("active",Number(p[M].getAttribute("data-tab"))===r)}}function l(i){var d=document.getElementById(s);d&&d.remove();var r=f();if(!r.length)return;var c=document.createElement("div");c.id=s;function p(v,F,E){var T=document.createElement("button");T.type="button",T.textContent=v,E!==void 0&&T.setAttribute("data-tab",String(E)),T.addEventListener("click",F),c.appendChild(T)}function M(v){return function(){f()[v]&&f()[v].click()}}p(r[0].textContent.trim(),M(0),0);for(var B=0;B<i.length;B++)(function(v){p(v.Name,function(){location.hash=D(v)})})(i[B]);r[1]&&p(r[1].textContent.trim(),M(1),1),document.body.appendChild(c),k()}function g(){var i=document.documentElement;if(!i.classList.contains("layout-tv")){var d=I()&&f().length>0;if(i.classList.toggle(y,d),!!d){var r=window.ApiClient,c=r&&r.getCurrentUserId&&r.getCurrentUserId();if(c){if(h&&L===c){document.getElementById(s)||l(h),k();return}w||(w=!0,r.getUserViews({},c).then(function(p){h=p&&p.Items||[],L=c,w=!1,l(h)},function(){w=!1}))}}}}function C(){if(!document.getElementById(b)){var i=document.createElement("style");i.id=b,i.textContent=x,document.head.appendChild(i)}window.addEventListener("hashchange",function(){setTimeout(g,50)}),document.addEventListener("viewshow",function(){setTimeout(g,50)},!0),new MutationObserver(function(){k()}).observe(document.body,{subtree:!0,attributes:!0,attributeFilter:["class"]}),setInterval(g,1500),g()}try{document.readyState==="loading"?document.addEventListener("DOMContentLoaded",C):C()}catch(i){try{console.warn("[abyss-dock]",i)}catch{}}})();
