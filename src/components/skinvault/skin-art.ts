import type { Skin } from "@/lib/marketplace";

// Illustrated artwork for each item, drawn from its two colours.
export function generateSkinSVG(skin: Skin): string {
            const id = `${skin.id}`;
            const gMain = `gm-${id}`;
            const gMetal = `gmt-${id}`;
            const gGlow = `gg-${id}`;
            const gDark = `gd-${id}`;
            const fGlow = `fg-${id}`;

            let shape = '';

            if (skin.icon === 'rifle') {
                // Detailed tactical rifle with receiver, barrel, magazine, grip, stock, rails & glow accents
                shape = `
                    <!-- Ambient glow -->
                    <ellipse cx="90" cy="54" rx="68" ry="18" fill="url(#${gGlow})" opacity="0.35"/>
                    <!-- Rifle body silhouette / dark frame -->
                    <path d="M12 50h14l8-8h18l4-4h52l6 4h18l10-3h26v7h-24l-4 5h-18l-4 7h-20l-4 14h-12l2-14H66l-5 19H46l5-19H34l-4 9H16l4-13H12z" fill="url(#${gDark})" stroke="rgba(255,255,255,0.22)" stroke-width="1"/>
                    <!-- Painted skin upper receiver & handguard -->
                    <path d="M36 42h64l8 5h22v7h-28l-6 5H42l-6-5z" fill="url(#${gMain})" stroke="rgba(255,255,255,0.45)" stroke-width="0.9"/>
                    <!-- Metallic barrel & muzzle -->
                    <rect x="130" y="45" width="38" height="4.5" rx="1.5" fill="url(#${gMetal})"/>
                    <rect x="164" y="43.5" width="6" height="7.5" rx="1" fill="url(#${gMain})"/>
                    <!-- Picatinny rail -->
                    <rect x="48" y="39" width="44" height="3" rx="1" fill="#334155"/>
                    <path d="M52 39v3M58 39v3M64 39v3M70 39v3M76 39v3M82 39v3M88 39v3" stroke="#0f172a" stroke-width="1.2"/>
                    <!-- Holographic optic -->
                    <path d="M62 39v-6h16l3 6H62z" fill="#1e293b" stroke="rgba(255,255,255,0.3)" stroke-width="0.8"/>
                    <rect x="65" y="34" width="10" height="4" rx="1" fill="url(#${gMain})" opacity="0.85"/>
                    <!-- Curved magazine -->
                    <path d="M84 58h11l-4 20c-3 1-6 1-9-1l2-19z" fill="url(#${gMain})" stroke="rgba(255,255,255,0.35)" stroke-width="0.8"/>
                    <!-- Specular highlight streak -->
                    <path d="M40 44h56l5 3H44z" fill="rgba(255,255,255,0.28)"/>
                    <!-- Energy vents -->
                    <path d="M106 49h3l-2 4h-3zM113 49h3l-2 4h-3zM120 49h3l-2 4h-3z" fill="#fff" opacity="0.8"/>
                    <!-- Stock cutout -->
                    <path d="M18 53l10-3v8l-10 3z" fill="#0f172a" opacity="0.8"/>`;
            } else if (skin.icon === 'sniper') {
                // Detailed bolt-action sniper rifle with large scope & bipod
                shape = `
                    <ellipse cx="92" cy="54" rx="74" ry="15" fill="url(#${gGlow})" opacity="0.32"/>
                    <!-- Long barrel -->
                    <rect x="116" y="47" width="54" height="4" rx="1" fill="url(#${gMetal})"/>
                    <rect x="166" y="45" width="7" height="8" rx="1.5" fill="url(#${gMain})"/>
                    <!-- Chassis -->
                    <path d="M8 52h18l10-7h78l4 4v9h-22l-4 6H74l-4 14H58l3-14H40l-8 14H18l5-14H8z" fill="url(#${gDark})" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
                    <!-- Painted skin body -->
                    <path d="M30 46h82l2 6v5H32l-4-5z" fill="url(#${gMain})" stroke="rgba(255,255,255,0.45)" stroke-width="0.9"/>
                    <!-- High-power scope -->
                    <rect x="64" y="34" width="38" height="8" rx="2" fill="url(#${gMetal})" stroke="rgba(255,255,255,0.3)" stroke-width="0.8"/>
                    <rect x="58" y="32" width="10" height="12" rx="1.5" fill="#1e293b"/>
                    <rect x="98" y="31" width="14" height="14" rx="2" fill="#1e293b"/>
                    <ellipse cx="112" cy="38" rx="2" ry="6" fill="url(#${gMain})" opacity="0.9"/>
                    <!-- Scope mounts -->
                    <rect x="70" y="42" width="4" height="4" fill="#334155"/>
                    <rect x="92" y="42" width="4" height="4" fill="#334155"/>
                    <!-- Bipod legs -->
                    <path d="M126 51l6 18M124 51l-4 18" stroke="#64748b" stroke-width="2" stroke-linecap="round"/>
                    <!-- Highlight -->
                    <path d="M34 48h74l2 2H34z" fill="rgba(255,255,255,0.3)"/>`;
            } else if (skin.icon === 'pistol') {
                // Detailed tactical sidearm with slide serrations, suppressor & glowing sight
                shape = `
                    <ellipse cx="90" cy="54" rx="50" ry="18" fill="url(#${gGlow})" opacity="0.3"/>
                    <!-- Suppressor -->
                    <rect x="118" y="38" width="34" height="9" rx="2" fill="url(#${gMetal})" stroke="rgba(255,255,255,0.25)" stroke-width="0.8"/>
                    <!-- Frame & grip -->
                    <path d="M44 47h74v9H92l-6 28H64l7-28H44z" fill="url(#${gDark})" stroke="rgba(255,255,255,0.25)" stroke-width="1"/>
                    <!-- Slide -->
                    <path d="M42 35h74l4 4v9H42z" fill="url(#${gMain})" stroke="rgba(255,255,255,0.5)" stroke-width="1"/>
                    <!-- Slide serrations -->
                    <path d="M48 37v9M52 37v9M56 37v9M102 37v9M106 37v9" stroke="rgba(15,23,42,0.45)" stroke-width="1.5"/>
                    <!-- Trigger guard & trigger -->
                    <path d="M84 56h12l-2 10H82" fill="none" stroke="#475569" stroke-width="2"/>
                    <path d="M88 56c0 4 1 6 3 7" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
                    <!-- Sight glow -->
                    <rect x="44" y="32" width="4" height="3" rx="0.5" fill="#fff"/>
                    <rect x="110" y="32" width="4" height="3" rx="0.5" fill="#fff"/>
                    <!-- Grip texture -->
                    <path d="M68 62l12 2M66 68l12 2M65 74l12 2" stroke="rgba(255,255,255,0.18)" stroke-width="1.5"/>
                    <path d="M46 37h68v2.5H46z" fill="rgba(255,255,255,0.35)"/>`;
            } else if (skin.icon === 'blade') {
                // Detailed karambit / curved tactical blade with finger ring & bevel
                shape = `
                    <ellipse cx="90" cy="54" rx="52" ry="22" fill="url(#${gGlow})" opacity="0.38"/>
                    <!-- Blade main bevel -->
                    <path d="M74 44c16-16 42-22 66-20-10 14-26 30-46 38-8-4-14-10-20-18z" fill="url(#${gMain})" stroke="rgba(255,255,255,0.65)" stroke-width="1.2"/>
                    <!-- Metallic sharp edge -->
                    <path d="M86 58c18-7 34-20 50-32-12 4-28 14-46 26z" fill="rgba(255,255,255,0.45)"/>
                    <!-- Handle -->
                    <path d="M44 68l26-24 14 14-26 24c-4 4-10 4-14 0s-4-10 0-14z" fill="url(#${gDark})" stroke="rgba(255,255,255,0.3)" stroke-width="1"/>
                    <!-- Handle grip grooves -->
                    <path d="M54 62l8 8M62 54l8 8" stroke="rgba(255,255,255,0.22)" stroke-width="1.8" stroke-linecap="round"/>
                    <!-- Finger ring -->
                    <circle cx="42" cy="76" r="10" fill="none" stroke="url(#${gMetal})" stroke-width="4.5"/>
                    <circle cx="42" cy="76" r="10" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1"/>`;
            } else if (skin.icon === 'crown') {
                // Detailed jeweled Dominus / Royal Crown with metallic rim & glowing gems
                shape = `
                    <ellipse cx="90" cy="56" rx="50" ry="26" fill="url(#${gGlow})" opacity="0.4"/>
                    <!-- Back velvet interior -->
                    <path d="M46 72l8-34 20 14 16-24 16 24 20-14 8 34z" fill="#1e1b4b" opacity="0.7"/>
                    <!-- Main gold crown frame -->
                    <path d="M38 74l8-40 24 20 20-32 20 32 24-20 8 40H38z" fill="url(#${gMain})" stroke="rgba(255,255,255,0.65)" stroke-width="1.2"/>
                    <!-- Highlight facets -->
                    <path d="M90 22l-20 32h20zM46 34l12 40h10z" fill="rgba(255,255,255,0.22)"/>
                    <!-- Crown base band -->
                    <rect x="38" y="70" width="104" height="14" rx="5" fill="url(#${gMain})" stroke="rgba(255,255,255,0.55)" stroke-width="1.2"/>
                    <rect x="42" y="72" width="96" height="3" rx="1.5" fill="rgba(255,255,255,0.4)"/>
                    <!-- Embedded jewels -->
                    <circle cx="90" cy="77" r="4.5" fill="#f43f5e" stroke="#fff" stroke-width="1"/>
                    <circle cx="62" cy="77" r="3.5" fill="#38bdf8" stroke="#fff" stroke-width="0.9"/>
                    <circle cx="118" cy="77" r="3.5" fill="#38bdf8" stroke="#fff" stroke-width="0.9"/>
                    <!-- Peak orbs -->
                    <circle cx="90" cy="20" r="4.5" fill="#fef08a" stroke="#fff" stroke-width="1"/>
                    <circle cx="46" cy="32" r="3.5" fill="#fef08a"/>
                    <circle cx="134" cy="32" r="3.5" fill="#fef08a"/>`;
            } else if (skin.icon === 'helm') {
                // Detailed winged Valkyrie / Spartan helmet with glowing visor
                shape = `
                    <ellipse cx="90" cy="54" rx="50" ry="28" fill="url(#${gGlow})" opacity="0.36"/>
                    <!-- Side wings -->
                    <path d="M56 54L24 22l12 22-8 4 28 16zM124 54l32-32-12 22 8 4-28 16z" fill="url(#${gMetal})" stroke="rgba(255,255,255,0.5)" stroke-width="1"/>
                    <!-- Main dome -->
                    <path d="M54 64c0-24 15-40 36-40s36 16 36 40v14l-14 8H68l-14-8V64z" fill="url(#${gMain})" stroke="rgba(255,255,255,0.55)" stroke-width="1.2"/>
                    <!-- Center crest ridge -->
                    <path d="M84 20h12v34H84z" fill="rgba(255,255,255,0.28)"/>
                    <!-- Glowing visor -->
                    <path d="M62 56h56l-6 12H68l-6-12z" fill="#0f172a" stroke="rgba(255,255,255,0.35)" stroke-width="1"/>
                    <path d="M68 60h18l-2 4H70zM94 60h18l-2 4H96z" fill="#38bdf8" filter="url(#${fGlow})"/>
                    <!-- Specular highlight -->
                    <path d="M64 38c6-8 14-12 22-12" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="2" stroke-linecap="round"/>`;
            } else if (skin.icon === 'skull') {
                // Detailed tactical skull mask / Ghost operator mask
                shape = `
                    <ellipse cx="90" cy="54" rx="46" ry="28" fill="url(#${gGlow})" opacity="0.35"/>
                    <!-- Cranium -->
                    <path d="M90 16c-22 0-36 16-36 36 0 11 5 21 12 27v11h48V79c7-6 12-16 12-27 0-20-14-36-36-36z" fill="url(#${gMain})" stroke="rgba(255,255,255,0.45)" stroke-width="1.2"/>
                    <!-- Cheekbone shading -->
                    <path d="M62 60l14 6-4 14h-6zM118 60l-14 6 4 14h6z" fill="rgba(15,23,42,0.45)"/>
                    <!-- Eye sockets with tactical glow -->
                    <ellipse cx="75" cy="50" rx="9" ry="7" transform="rotate(10 75 50)" fill="#0f172a"/>
                    <ellipse cx="105" cy="50" rx="9" ry="7" transform="rotate(-10 105 50)" fill="#0f172a"/>
                    <circle cx="75" cy="50" r="2.5" fill="${skin.c2}" filter="url(#${fGlow})"/>
                    <circle cx="105" cy="50" r="2.5" fill="${skin.c2}" filter="url(#${fGlow})"/>
                    <!-- Nasal cavity -->
                    <path d="M85 66l5-9 5 9h-10z" fill="#0f172a"/>
                    <!-- Teeth / jaw grill -->
                    <path d="M76 78v12M83 78v12M90 78v12M97 78v12M104 78v12" stroke="#0f172a" stroke-width="2"/>
                    <path d="M70 28c6-5 13-7 20-7" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="2" stroke-linecap="round"/>`;
            } else if (skin.icon === 'jersey') {
                // Detailed realistic football/soccer kit with collar, stripes, crest & shading
                shape = `
                    <ellipse cx="90" cy="56" rx="48" ry="26" fill="url(#${gGlow})" opacity="0.32"/>
                    <!-- Sleeves -->
                    <path d="M58 22L36 40l14 14 12-10V22zM122 22l22 18-14 14-12-10V22z" fill="url(#${gDark})" stroke="rgba(255,255,255,0.3)" stroke-width="1"/>
                    <!-- Torso -->
                    <path d="M58 22h64v68H58V22z" fill="url(#${gMain})" stroke="rgba(255,255,255,0.5)" stroke-width="1.2"/>
                    <!-- Vertical kit stripe -->
                    <rect x="78" y="22" width="24" height="68" fill="rgba(255,255,255,0.12)"/>
                    <!-- V-neck collar -->
                    <path d="M74 22l16 14 16-14h-32z" fill="#0f172a" stroke="rgba(255,255,255,0.5)" stroke-width="1"/>
                    <!-- Club crest & badge -->
                    <path d="M104 38l8 3v6c0 4-3 7-8 9-5-2-8-5-8-9v-6l8-3z" fill="#facc15" stroke="#fff" stroke-width="0.8"/>
                    <!-- Number 10 -->
                    <text x="90" y="74" text-anchor="middle" fill="#fff" font-size="24" font-weight="900" font-family="Inter, sans-serif" opacity="0.92">10</text>
                    <!-- Sleeve trim -->
                    <path d="M36 40l14 14M144 40l-14 14" stroke="rgba(255,255,255,0.65)" stroke-width="2.5"/>`;
            } else if (skin.icon === 'stadium') {
                // Detailed stadium bowl with floodlights, pitch lines & glow
                shape = `
                    <ellipse cx="90" cy="60" rx="68" ry="26" fill="url(#${gGlow})" opacity="0.35"/>
                    <!-- Outer stadium shell -->
                    <ellipse cx="90" cy="60" rx="66" ry="26" fill="url(#${gDark})" stroke="url(#${gMain})" stroke-width="2.5"/>
                    <!-- Seating tier -->
                    <ellipse cx="90" cy="56" rx="54" ry="20" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="4" stroke-dasharray="4 2"/>
                    <!-- Pitch -->
                    <ellipse cx="90" cy="56" rx="42" ry="14" fill="#059669" stroke="rgba(255,255,255,0.75)" stroke-width="1.2"/>
                    <line x1="90" y1="42" x2="90" y2="70" stroke="rgba(255,255,255,0.75)" stroke-width="1.2"/>
                    <circle cx="90" cy="56" r="5" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="1.2"/>
                    <!-- Floodlight towers -->
                    <path d="M38 40V22M142 40V22" stroke="#94a3b8" stroke-width="2"/>
                    <rect x="31" y="18" width="14" height="6" rx="1.5" fill="#fef08a" filter="url(#${fGlow})"/>
                    <rect x="135" y="18" width="14" height="6" rx="1.5" fill="#fef08a" filter="url(#${fGlow})"/>`;
            } else if (skin.icon === 'boot') {
                // Detailed football cleat with laces, speed stripes & metallic studs
                shape = `
                    <ellipse cx="90" cy="64" rx="58" ry="18" fill="url(#${gGlow})" opacity="0.35"/>
                    <!-- Boot upper -->
                    <path d="M30 40h28l18 22 52 6c10 1 16 6 16 14v4H30V40z" fill="url(#${gMain})" stroke="rgba(255,255,255,0.55)" stroke-width="1.2"/>
                    <!-- Collar sock -->
                    <path d="M30 40c8-4 20-4 28 0v8H30z" fill="#0f172a"/>
                    <!-- Speed stripes -->
                    <path d="M62 60l28 18M76 62l28 16" stroke="rgba(255,255,255,0.55)" stroke-width="2.5" stroke-linecap="round"/>
                    <!-- Laces -->
                    <path d="M60 46l8-3M65 52l8-3M70 58l8-3" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>
                    <!-- Soleplate -->
                    <rect x="30" y="82" width="114" height="5" rx="2" fill="url(#${gMetal})"/>
                    <!-- Studs -->
                    <rect x="36" y="87" width="6" height="6" rx="1" fill="#e2e8f0"/>
                    <rect x="52" y="87" width="6" height="6" rx="1" fill="#e2e8f0"/>
                    <rect x="98" y="87" width="6" height="6" rx="1" fill="#e2e8f0"/>
                    <rect x="118" y="87" width="6" height="6" rx="1" fill="#e2e8f0"/>
                    <rect x="132" y="87" width="6" height="6" rx="1" fill="#e2e8f0"/>`;
            } else if (skin.icon === 'shield') {
                // Detailed knight shield with beveled steel rim & emblem
                shape = `
                    <ellipse cx="90" cy="54" rx="44" ry="30" fill="url(#${gGlow})" opacity="0.35"/>
                    <!-- Outer metallic rim -->
                    <path d="M90 14l44 17v28c0 24-18 39-44 45-26-6-44-21-44-45V31l44-17z" fill="url(#${gMetal})" stroke="rgba(255,255,255,0.65)" stroke-width="1.2"/>
                    <!-- Inner painted face -->
                    <path d="M90 20l37 14v24c0 20-15 33-37 38-22-5-37-18-37-38V34l37-14z" fill="url(#${gMain})"/>
                    <!-- Shading split -->
                    <path d="M90 20l37 14v24c0 20-15 33-37 38V20z" fill="rgba(15,23,42,0.28)"/>
                    <!-- Center emblem -->
                    <path d="M90 32l12 22-12 22-12-22 12-22z" fill="#fff" opacity="0.88"/>
                    <circle cx="90" cy="54" r="4" fill="${skin.c1}"/>`;
            } else if (skin.icon === 'car') {
                // Detailed aerodynamic battle car with tinted canopy, spoiler & glowing rims
                shape = `
                    <ellipse cx="90" cy="70" rx="66" ry="14" fill="url(#${gGlow})" opacity="0.4"/>
                    <!-- Rear spoiler -->
                    <path d="M22 44h16l4 10H28z" fill="url(#${gDark})" stroke="rgba(255,255,255,0.35)" stroke-width="1"/>
                    <!-- Chassis body -->
                    <path d="M20 68l10-16 26-14h48l24 14 26 7v15H20v-6z" fill="url(#${gMain})" stroke="rgba(255,255,255,0.65)" stroke-width="1.2"/>
                    <!-- Tinted windshield/canopy -->
                    <path d="M58 41h42l18 11H50l8-11z" fill="#0f172a" stroke="rgba(255,255,255,0.4)" stroke-width="0.9"/>
                    <path d="M62 43h14l-6 7H55z" fill="rgba(255,255,255,0.25)"/>
                    <!-- Headlight & boost exhaust -->
                    <path d="M146 60l8 2v4h-8z" fill="#38bdf8" filter="url(#${fGlow})"/>
                    <rect x="14" y="64" width="8" height="5" rx="2" fill="#f97316" filter="url(#${fGlow})"/>
                    <!-- Wheels with detailed rims -->
                    <circle cx="52" cy="74" r="13" fill="#0f172a" stroke="#64748b" stroke-width="2.5"/>
                    <circle cx="52" cy="74" r="7" fill="none" stroke="${skin.c2}" stroke-width="2"/>
                    <circle cx="52" cy="74" r="2.5" fill="#fff"/>
                    <circle cx="128" cy="74" r="13" fill="#0f172a" stroke="#64748b" stroke-width="2.5"/>
                    <circle cx="128" cy="74" r="7" fill="none" stroke="${skin.c2}" stroke-width="2"/>
                    <circle cx="128" cy="74" r="2.5" fill="#fff"/>`;
            } else {
                // Detailed tactical armor chestplate / outfit
                shape = `
                    <ellipse cx="90" cy="56" rx="46" ry="28" fill="url(#${gGlow})" opacity="0.35"/>
                    <path d="M90 16l34 14 12 32-18 10v24H62V72L44 62l12-32 34-14z" fill="url(#${gMain})" stroke="rgba(255,255,255,0.55)" stroke-width="1.2"/>
                    <path d="M90 16l34 14 12 32-18 10v24H90V16z" fill="rgba(15,23,42,0.22)"/>
                    <!-- Chest core reactor -->
                    <path d="M90 36l14 8v16l-14 8-14-8V44l14-8z" fill="#0f172a" stroke="rgba(255,255,255,0.45)" stroke-width="1"/>
                    <circle cx="90" cy="52" r="5" fill="${skin.c2}" filter="url(#${fGlow})"/>
                    <!-- Armor seams -->
                    <path d="M62 72h56M68 38l10 6M112 38l-10 6" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/>`;
            }

            return `
                <svg viewBox="0 0 180 105" class="w-full h-full drop-shadow-2xl group-hover:scale-105 transition-transform duration-300">
                    <defs>
                        <linearGradient id="${gMain}" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stop-color="${skin.c1}"/>
                            <stop offset="100%" stop-color="${skin.c2}"/>
                        </linearGradient>
                        <linearGradient id="${gMetal}" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stop-color="#e2e8f0"/>
                            <stop offset="45%" stop-color="#64748b"/>
                            <stop offset="100%" stop-color="#1e293b"/>
                        </linearGradient>
                        <linearGradient id="${gDark}" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stop-color="#334155"/>
                            <stop offset="100%" stop-color="#0f172a"/>
                        </linearGradient>
                        <radialGradient id="${gGlow}" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stop-color="${skin.c1}" stop-opacity="0.9"/>
                            <stop offset="100%" stop-color="${skin.c1}" stop-opacity="0"/>
                        </radialGradient>
                        <filter id="${fGlow}" x="-50%" y="-50%" width="200%" height="200%">
                            <feGaussianBlur stdDeviation="2" result="blur"/>
                            <feMerge>
                                <feMergeNode in="blur"/>
                                <feMergeNode in="SourceGraphic"/>
                            </feMerge>
                        </filter>
                    </defs>
                    ${shape}
                </svg>`;
        }
