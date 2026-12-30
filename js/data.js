/* =====================================================================
   Shared Portfolio Data & Single Icon Registry
   (One shared SVG bank used across Home, Experience, Projects, Skills & Education)
   ===================================================================== */

const SITE_CONTACT = {
  email: "san1282004@gmail.com",
  location: "Namakkal, Tamil Nadu, India",
  instagram: "https://www.instagram.com/santhosh_senthilkumar_/",
  instagramHandle: "santhosh_senthilkumar_",
  linkedin: "https://www.linkedin.com/in/ss-santhosh",
  github: "https://github.com/santhosh1282004",
  formEndpoint: "https://formspree.io/f/xaejvpla"
};

const SKILL_ICONS = {
  python: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M31.8 6C20.2 6 21 11 21 11v5.2h11.1v1.7H16.6S8 16.9 8 28.6s7.5 11.3 7.5 11.3h4.5v-5.4s-.2-7.5 7.4-7.5h12.7s7.1.1 7.1-6.9V13s1.1-7-15.4-7Zm-6.8 4.2a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2Z" fill="#3776AB"/><path d="M32.2 58c11.6 0 10.8-5 10.8-5v-5.2H31.9v-1.7h15.5S56 47.1 56 35.4s-7.5-11.3-7.5-11.3H44v5.4s.2 7.5-7.4 7.5H23.9s-7.1-.1-7.1 6.9V51s-1.1 7 15.4 7Zm6.8-4.2a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0-4.2Z" fill="#FFD43B"/></svg>`,
  java: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M29 9c5 4-4 8 1 13 3 3-1 6-1 6s7-3 5-9c-2-5-5-6-5-10Z" fill="#E76F00"/><path d="M38 12c3 3-2 6 1 10 2 2-1 5-1 5s5-2 4-7c-1-4-4-5-4-8Z" fill="#EA2D2E"/><path d="M18 33h24v9c0 6.2-5 11-12 11s-12-4.8-12-11v-9Z" fill="#5382A1"/><path d="M42 35h4a4.5 4.5 0 1 1 0 9h-4" fill="none" stroke="#5382A1" stroke-width="3.6" stroke-linecap="round"/><path d="M15 52c5 3 25 3 30 0" fill="none" stroke="#E76F00" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  js: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="48" height="48" rx="10" fill="#F7DF1E"/><text x="48" y="48" text-anchor="end" font-family="DM Sans, sans-serif" font-weight="800" font-size="24" fill="#111318">JS</text></svg>`,
  sql: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><ellipse cx="32" cy="17" rx="18" ry="8" fill="#336791"/><path d="M14 17v13c0 4.4 8 8 18 8s18-3.6 18-8V17" fill="#4A86B8"/><path d="M14 30v14c0 4.4 8 8 18 8s18-3.6 18-8V30" fill="#336791"/><ellipse cx="32" cy="17" rx="14" ry="5" fill="#7FB5E6" opacity="0.75"/></svg>`,
  pytorch: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M44.3 20.4l-4.5 4.5a12.5 12.5 0 1 1-17.7 0l9.9-9.9 1.6-1.6V6L17.6 22a19 19 0 1 0 26.8 0l-.1-1.6Z" fill="#EE4C2C"/><circle cx="40.5" cy="14.5" r="3.4" fill="#EE4C2C"/></svg>`,
  tensorflow: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><polygon points="32,6 10,19 10,29 24,21 24,53 32,58 32,16" fill="#FF6F00"/><polygon points="32,6 54,19 54,29 40,21 40,29 48,34 48,43 40,38 40,53 32,58 32,16" fill="#FFA800"/><polygon points="32,26 40,21 40,29 32,34" fill="#FF8F00"/></svg>`,
  sklearn: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><ellipse cx="26" cy="36" rx="18" ry="12" transform="rotate(-18 26 36)" fill="#F7931E"/><circle cx="43" cy="23" r="11" fill="#3499CD"/><text x="25" y="40" text-anchor="middle" font-family="DM Sans, sans-serif" font-weight="800" font-size="11.5" fill="#fff">sk</text><text x="43" y="27" text-anchor="middle" font-family="DM Sans, sans-serif" font-weight="700" font-size="9" fill="#fff">ml</text></svg>`,
  ml: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="48" height="48" rx="14" fill="#FFF7ED"/><polyline points="16,44 26,34 34,39 48,20" fill="none" stroke="#EA580C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="44" r="4" fill="#2563EB"/><circle cx="26" cy="34" r="4" fill="#F97316"/><circle cx="34" cy="39" r="4" fill="#2563EB"/><circle cx="48" cy="20" r="4.5" fill="#EA580C"/></svg>`,
  dl: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="48" height="48" rx="14" fill="#EEF2FF"/><line x1="18" y1="20" x2="32" y2="16" stroke="#818CF8" stroke-width="2.4"/><line x1="18" y1="20" x2="32" y2="32" stroke="#818CF8" stroke-width="2.4"/><line x1="18" y1="44" x2="32" y2="32" stroke="#818CF8" stroke-width="2.4"/><line x1="18" y1="44" x2="32" y2="48" stroke="#818CF8" stroke-width="2.4"/><line x1="32" y1="16" x2="46" y2="32" stroke="#4F46E5" stroke-width="2.4"/><line x1="32" y1="32" x2="46" y2="32" stroke="#4F46E5" stroke-width="2.4"/><line x1="32" y1="48" x2="46" y2="32" stroke="#4F46E5" stroke-width="2.4"/><circle cx="18" cy="20" r="4.5" fill="#6366F1"/><circle cx="18" cy="44" r="4.5" fill="#6366F1"/><circle cx="32" cy="16" r="4.5" fill="#06B6D4"/><circle cx="32" cy="32" r="4.5" fill="#4F46E5"/><circle cx="32" cy="48" r="4.5" fill="#06B6D4"/><circle cx="46" cy="32" r="5" fill="#EC4899"/></svg>`,
  genai: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="24" fill="none" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="5 4"/><line x1="32" y1="32" x2="32" y2="9" stroke="#06B6D4" stroke-width="2.6" stroke-linecap="round"/><line x1="32" y1="32" x2="52" y2="44" stroke="#F97316" stroke-width="2.6" stroke-linecap="round"/><line x1="32" y1="32" x2="12" y2="44" stroke="#10B981" stroke-width="2.6" stroke-linecap="round"/><circle cx="32" cy="32" r="14" fill="#6366F1"/><path d="M32 23.2l2.1 6.2 6.2 2.1-6.2 2.1-2.1 6.2-2.1-6.2-6.2-2.1 6.2-2.1 2.1-6.2Z" fill="#fff"/><circle cx="32" cy="9" r="5" fill="#06B6D4" stroke="#fff" stroke-width="1.8"/><circle cx="52" cy="44" r="5" fill="#F97316" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="44" r="5" fill="#10B981" stroke="#fff" stroke-width="1.8"/></svg>`,
  llms: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="48" height="48" rx="14" fill="#F5F3FF"/><rect x="15" y="18" width="34" height="28" rx="8" fill="#7C3AED"/><text x="32" y="36" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="800" font-size="11.5" fill="#fff">LLM</text></svg>`,
  rag: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="14" width="18" height="26" rx="4" fill="#0EA5E9"/><line x1="14" y1="22" x2="24" y2="22" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><line x1="14" y1="29" x2="22" y2="29" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M29 27h9" stroke="#6366F1" stroke-width="3.4" stroke-linecap="round"/><circle cx="46" cy="27" r="10" fill="#8B5CF6"/><path d="M46 21l1.5 4.3 4.3 1.5-4.3 1.5L46 33l-1.5-4.7-4.3-1.5 4.3-1.5Z" fill="#fff"/><rect x="18" y="45" width="28" height="9" rx="4.5" fill="#10B981"/></svg>`,
  nlp: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M12 16a6 6 0 0 1 6-6h28a6 6 0 0 1 6 6v22a6 6 0 0 1-6 6H26l-10 9v-9h-2a2 2 0 0 1-2-2V16Z" fill="#0EA5E9"/><line x1="20" y1="22" x2="44" y2="22" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/><line x1="20" y1="31" x2="36" y2="31" stroke="#FEF08A" stroke-width="3.6" stroke-linecap="round"/></svg>`,
  langchain: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="7" y="19" width="26" height="16" rx="8" transform="rotate(-24 20 27)" fill="none" stroke="#1C3C3C" stroke-width="5.2"/><rect x="31" y="28" width="26" height="16" rx="8" transform="rotate(-24 44 36)" fill="none" stroke="#10B981" stroke-width="5.2"/><circle cx="17" cy="28" r="3" fill="#10B981"/><circle cx="47" cy="35" r="3" fill="#1C3C3C"/></svg>`,
  langgraph: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M18 46L32 16l14 30H18Z" fill="none" stroke="#4F46E5" stroke-width="4" stroke-linejoin="round"/><circle cx="32" cy="16" r="6.5" fill="#06B6D4"/><circle cx="18" cy="46" r="6.5" fill="#4F46E5"/><circle cx="46" cy="46" r="6.5" fill="#7C3AED"/></svg>`,
  yolo: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M10 21V12a2 2 0 0 1 2-2h9M43 10h9a2 2 0 0 1 2 2v9M54 43v9a2 2 0 0 1-2 2h-9M21 54h-9a2 2 0 0 1-2-2v-9" fill="none" stroke="#1D4ED8" stroke-width="4.5" stroke-linecap="round"/><rect x="19" y="19" width="26" height="26" rx="5" fill="#FACC15"/><circle cx="32" cy="32" r="5" fill="#1D4ED8"/></svg>`,
  ocr: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="12" y="10" width="40" height="44" rx="7" fill="#EFF6FF" stroke="#2563EB" stroke-width="3"/><text x="32" y="34" text-anchor="middle" font-family="DM Sans, sans-serif" font-weight="800" font-size="16" fill="#1E3A8A">Aa</text><line x1="8" y1="39" x2="56" y2="39" stroke="#F97316" stroke-width="4" stroke-linecap="round"/></svg>`,
  flask: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="#111318" d="M10.773 2.878c-.013 1.434.322 4.624.445 5.734l-8.558 3.83c-.56-.959-.98-2.304-1.237-3.38l-.06.027c-.205.09-.406.053-.494-.088l-.011-.018l-.82-1.506c-.058-.105-.05-.252.024-.392a.78.78 0 0 1 .358-.331l9.824-4.207c.146-.064.299-.063.4.004c.106.062.127.128.13.327Z"/><path fill="#3776AB" d="M11.453 9.878c.523 1.97.675 2.412.832 2.818l-7.263 3.7a19.4 19.4 0 0 1-1.81-2.83z"/><path fill="#111318" d="M23.885 18.664h.003c.283.402-.047.657-.153.698l-.947.37c.037.125.035.319-.217.414l-.736.287c-.229.09-.398-.059-.42-.2l-.025-.125c-4.427 1.784-7.94 1.685-10.696.647c-1.981-.745-3.576-1.983-4.846-3.379l6.948-3.54c.721 1.431 1.586 2.454 2.509 3.178c2.086 1.638 4.415 1.712 5.793 1.563l-.047-.233c-.015-.077.007-.135.086-.165l.734-.288a.3.3 0 0 1 .342.086l.748-.288a.31.31 0 0 1 .341.086z"/></svg>`,
  restapi: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M16 24h26l-6-6" fill="none" stroke="#0EA5E9" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M48 40H22l6 6" fill="none" stroke="#10B981" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="8" y="8" width="48" height="48" rx="12" fill="none" stroke="#CBD5E1" stroke-width="2.5"/><text x="32" y="35.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="800" font-size="11" fill="#1E293B">{API}</text></svg>`,
  sqlite: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><ellipse cx="32" cy="18" rx="16" ry="7" fill="#003B57"/><path d="M16 18v12c0 4 7 7 16 7s16-3 16-7V18" fill="#0F80CC"/><path d="M16 30v14c0 4 7 7 16 7s16-3 16-7V30" fill="#003B57"/><ellipse cx="32" cy="18" rx="12" ry="4.2" fill="#8CCCF5"/></svg>`,
  mongodb: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M32 6C24 18 17 26 17 37c0 9 7 15 14 17l1 5 1-5c7-2 14-8 14-17 0-11-7-19-15-31Z" fill="#47A248"/><path d="M32 6v48c7-2 14-8 14-17 0-11-6-19-14-31Z" fill="#00684A" opacity="0.48"/><line x1="32" y1="22" x2="32" y2="57" stroke="#A6E3B0" stroke-width="2" stroke-linecap="round"/></svg>`,
  aws: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><text x="32" y="33" text-anchor="middle" font-family="DM Sans, sans-serif" font-weight="800" font-size="21" letter-spacing="-0.5" fill="#232F3E">aws</text><path d="M12 41c11 8.5 29 8.5 40 0" fill="none" stroke="#FF9900" stroke-width="4.2" stroke-linecap="round"/><path d="M46 39l6.5 1.8-2 6" fill="none" stroke="#FF9900" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  awsec2: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="44" height="44" rx="10" fill="#ED7100"/><rect x="20" y="20" width="24" height="24" rx="4" fill="#fff"/><text x="32" y="36" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="800" font-size="10.5" fill="#ED7100">EC2</text></svg>`,
  awsrds: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="44" height="44" rx="10" fill="#3B48CC"/><ellipse cx="32" cy="23" rx="12" ry="4.5" fill="#fff"/><path d="M20 23v18c0 2.5 5.4 4.5 12 4.5s12-2 12-4.5V23" fill="none" stroke="#fff" stroke-width="2.6"/><text x="32" y="37" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="800" font-size="9" fill="#fff">RDS</text></svg>`,
  awss3: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M16 18h32l-4 32a5 5 0 0 1-5 4H25a5 5 0 0 1-5-4l-4-32Z" fill="#569A31"/><ellipse cx="32" cy="18" rx="16" ry="5.5" fill="#81C752"/><text x="32" y="39" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="800" font-size="12" fill="#fff">S3</text></svg>`,
  git: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="13" y="13" width="38" height="38" rx="7" transform="rotate(45 32 32)" fill="#F05032"/><path d="M24 22l16 16M32 30v14" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="24" cy="22" r="4" fill="#fff"/><circle cx="32" cy="30" r="4" fill="#fff"/><circle cx="40" cy="38" r="4" fill="#fff"/><circle cx="32" cy="44" r="4" fill="#fff"/></svg>`,
  github: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="25" fill="#181A20"/><path fill="#fff" d="M32 13a19 19 0 0 0-6 37c1 .2 1.3-.4 1.3-.9v-3.4c-5.2 1.1-6.3-2.2-6.3-2.2-.9-2.2-2.1-2.8-2.1-2.8-1.7-1.2.1-1.2.1-1.2 1.9.1 2.9 1.9 2.9 1.9 1.7 2.9 4.5 2.1 5.6 1.6.2-1.3.7-2.1 1.2-2.6-4.2-.5-8.6-2.1-8.6-9.3 0-2.1.7-3.8 1.9-5.1-.2-.5-.8-2.4.2-5 0 0 1.6-.5 5.2 2a18.2 18.2 0 0 1 9.5 0c3.6-2.5 5.2-2 5.2-2 1 2.6.4 4.5.2 5 1.2 1.3 1.9 3 1.9 5.1 0 7.2-4.4 8.8-8.6 9.3.7.6 1.3 1.8 1.3 3.6v5.3c0 .5.3 1.1 1.3.9A19 19 0 0 0 32 13Z"/></svg>`,
  bitbucket: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M9 12a2 2 0 0 1 2-2h42a2 2 0 0 1 2 2.4l-6.8 39.2A2.5 2.5 0 0 1 45.7 54H18.3a2.5 2.5 0 0 1-2.5-2.1L9 12.4V12Z" fill="#2684FF"/><path d="M51 30H37l-2.3 12h-5.4L26.8 26H11.5l4.3 25.9A2.5 2.5 0 0 0 18.3 54h27.4a2.5 2.5 0 0 0 2.5-2.1L51 30Z" fill="#0052CC"/><polygon points="26,24 38,24 36,38 28,38" fill="#fff"/></svg>`,
  linux: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><ellipse cx="32" cy="35" rx="16" ry="21" fill="#181A20"/><ellipse cx="32" cy="40" rx="11" ry="14" fill="#fff"/><circle cx="27" cy="21" r="2.2" fill="#fff"/><circle cx="37" cy="21" r="2.2" fill="#fff"/><polygon points="32,29 26,24 38,24" fill="#FCC624"/><ellipse cx="22" cy="54" rx="7" ry="4" fill="#FCC624"/><ellipse cx="42" cy="54" rx="7" ry="4" fill="#FCC624"/></svg>`,
  docker: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="13" y="25" width="7" height="7" rx="1" fill="#2496ED"/><rect x="21" y="25" width="7" height="7" rx="1" fill="#1D84D6"/><rect x="29" y="25" width="7" height="7" rx="1" fill="#2496ED"/><rect x="21" y="17" width="7" height="7" rx="1" fill="#38BDF8"/><rect x="29" y="17" width="7" height="7" rx="1" fill="#2496ED"/><rect x="37" y="25" width="7" height="7" rx="1" fill="#38BDF8"/><path d="M8 35h40c1 0 3.5-3.5 5.5-2.5 1.5.8 1.2 3.8 0 5.5 2-.1 3.5.7 3.5.7s-1 2.7-4.6 3.1C48 51 39 54 27 54 14 54 7 47 8 35Z" fill="#2496ED"/><circle cx="19" cy="43" r="1.6" fill="#fff"/></svg>`,
  dsa: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><line x1="32" y1="18" x2="18" y2="38" stroke="#0EA5E9" stroke-width="3.6"/><line x1="32" y1="18" x2="46" y2="38" stroke="#0EA5E9" stroke-width="3.6"/><circle cx="32" cy="18" r="8" fill="#0284C7"/><circle cx="18" cy="42" r="8" fill="#38BDF8"/><circle cx="46" cy="42" r="8" fill="#0EA5E9"/></svg>`,
  algo: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="12" width="16" height="16" rx="4" fill="#2563EB"/><rect x="38" y="12" width="16" height="16" rx="4" fill="#10B981"/><rect x="24" y="38" width="16" height="16" rx="4" fill="#F59E0B"/><path d="M26 20h12M46 28v10H39" fill="none" stroke="#64748B" stroke-width="3" stroke-linecap="round"/></svg>`,
  oop: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="12" y="12" width="22" height="22" rx="6" fill="#6366F1"/><rect x="24" y="24" width="22" height="22" rx="6" fill="#0EA5E9" opacity="0.9"/><rect x="34" y="34" width="18" height="18" rx="5" fill="#10B981"/></svg>`,
  problem: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="26" r="15" fill="#FACC15"/><path d="M25 39h14l-2 9H27l-2-9Z" fill="#64748B"/><line x1="27" y1="52" x2="37" y2="52" stroke="#334155" stroke-width="4" stroke-linecap="round"/><path d="M32 18v8M28 24l4 4 4-4" fill="none" stroke="#B45309" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  analytics: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="12" y="34" width="10" height="18" rx="3" fill="#38BDF8"/><rect x="27" y="22" width="10" height="30" rx="3" fill="#6366F1"/><rect x="42" y="12" width="10" height="40" rx="3" fill="#10B981"/></svg>`,
  comm: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M10 18a6 6 0 0 1 6-6h22a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6H22l-8 7v-7h-4Z" fill="#10B981"/><path d="M26 30h22a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6h-2v6l-8-6H26a6 6 0 0 1-6-6V36a6 6 0 0 1 6-6Z" fill="#0EA5E9" opacity="0.92"/></svg>`,
  team: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="22" cy="24" r="7" fill="#3B82F6"/><circle cx="42" cy="24" r="7" fill="#F97316"/><circle cx="32" cy="21" r="8" fill="#10B981"/><path d="M10 49c0-7 5-12 12-12s12 5 12 12M30 49c0-7 5-12 12-12s12 5 12 12" fill="#CBD5E1"/><path d="M20 51c0-8 5-13 12-13s12 5 12 13" fill="#10B981"/></svg>`,
  // Extra project & work-history icons
  streamlit: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M8 22l24 14L56 22l-8 26H16L8 22Z" fill="#FF4B4B"/><path d="M32 36L56 22l-6 18-18-4Z" fill="#FF8A8A"/><path d="M20 48l12-12 12 12H20Z" fill="#B91C1C"/></svg>`,
  faiss: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="48" height="48" rx="12" fill="#EFF6FF"/><circle cx="22" cy="22" r="5" fill="#0668E1"/><circle cx="44" cy="20" r="4.5" fill="#0EA5E9"/><circle cx="34" cy="36" r="6" fill="#2563EB"/><circle cx="20" cy="46" r="4" fill="#6366F1"/><circle cx="46" cy="44" r="4.5" fill="#10B981"/><line x1="22" y1="22" x2="34" y2="36" stroke="#93C5FD" stroke-width="2.4"/><line x1="44" y1="20" x2="34" y2="36" stroke="#93C5FD" stroke-width="2.4"/><line x1="20" y1="46" x2="34" y2="36" stroke="#93C5FD" stroke-width="2.4"/><line x1="46" y1="44" x2="34" y2="36" stroke="#93C5FD" stroke-width="2.4"/></svg>`,
  pymupdf: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M16 10h22l12 12v32a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4Z" fill="#DC2626"/><path d="M38 10v12h12Z" fill="#FCA5A5"/><text x="31" y="43" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="800" font-size="13" fill="#fff">PDF</text></svg>`,
  react: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="5" fill="#0EA5E9"/><ellipse cx="32" cy="32" rx="22" ry="8.5" fill="none" stroke="#0EA5E9" stroke-width="3.2"/><ellipse cx="32" cy="32" rx="22" ry="8.5" transform="rotate(60 32 32)" fill="none" stroke="#0EA5E9" stroke-width="3.2"/><ellipse cx="32" cy="32" rx="22" ry="8.5" transform="rotate(120 32 32)" fill="none" stroke="#0EA5E9" stroke-width="3.2"/></svg>`,
  typescript: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="48" height="48" rx="10" fill="#3178C6"/><text x="48" y="48" text-anchor="end" font-family="DM Sans, sans-serif" font-weight="800" font-size="22" fill="#fff">TS</text></svg>`
};

const TECH_CATALOG = [
  { id: "python", name: "Python", icon: "python", brandColor: "#3776AB", note: "Primary language · AI/ML & Backend", anchor: [0.22, 0.13] },
  { id: "java", name: "Java", icon: "java", brandColor: "#E76F00", note: "Object-Oriented Programming", anchor: [0.23, 0.34] },
  { id: "javascript", name: "JavaScript", shortLabel: "JS", icon: "js", brandColor: "#E5B800", note: "Core scripting language", anchor: [0.31, 0.12] },
  { id: "pytorch", name: "PyTorch", icon: "pytorch", brandColor: "#EE4C2C", note: "Deep learning framework", anchor: [0.41, 0.16] },
  { id: "tensorflow", name: "TensorFlow", shortLabel: "TensorFlow", icon: "tensorflow", brandColor: "#FF6F00", note: "Neural networks & ML models", anchor: [0.54, 0.11] },
  { id: "scikit", name: "Scikit-learn", shortLabel: "Sklearn", icon: "sklearn", brandColor: "#F7931E", note: "Classical ML pipelines", anchor: [0.68, 0.16] },
  { id: "ai-agents", name: "AI Agents", shortLabel: "AI Agent", icon: "genai", brandColor: "#6366F1", note: "Autonomous tool-using AI agents", anchor: [0.47, 0.22] },
  { id: "langchain", name: "LangChain", icon: "langchain", brandColor: "#10B981", note: "RAG pipelines & LLM chains", anchor: [0.24, 0.72] },
  { id: "langgraph", name: "LangGraph", icon: "langgraph", brandColor: "#4F46E5", note: "Agentic workflows & state graphs", anchor: [0.9, 0.25] },
  { id: "yolo", name: "YOLO", icon: "yolo", brandColor: "#1D4ED8", note: "Object & license-plate detection", anchor: [0.79, 0.25] },
  { id: "flask", name: "Flask", icon: "flask", brandColor: "#181A20", note: "Python web framework", anchor: [0.16, 0.28] },
  { id: "restapi", name: "REST API", icon: "restapi", brandColor: "#0EA5E9", note: "RESTful services & JSON APIs", anchor: [0.23, 0.56] },
  { id: "postgresql", name: "PostgreSQL (SQL)", shortLabel: "SQL", icon: "sql", brandColor: "#336791", note: "PostgreSQL · Primary SQL database", anchor: [0.91, 0.42] },
  { id: "mongodb", name: "MongoDB", icon: "mongodb", brandColor: "#47A248", note: "NoSQL document database", anchor: [0.85, 0.59] },
  { id: "aws", name: "AWS", icon: "aws", brandColor: "#FF9900", note: "AWS EC2, RDS & S3 integration", anchor: [0.92, 0.76] },
  { id: "docker", name: "Docker", icon: "docker", brandColor: "#2496ED", note: "Containerized deployment", anchor: [0.77, 0.79] },
  { id: "git", name: "Git", icon: "git", brandColor: "#F05032", note: "Distributed version control", anchor: [0.07, 0.78] },
  { id: "github", name: "GitHub", icon: "github", brandColor: "#24292F", note: "Source hosting & open-source repos", anchor: [0.16, 0.8] },
  { id: "bitbucket", name: "Bitbucket", icon: "bitbucket", brandColor: "#0052CC", note: "Git repos & team workflows", anchor: [0.39, 0.82] },
  { id: "linux", name: "Linux", icon: "linux", brandColor: "#FCC624", note: "Shell & deployment environment", anchor: [0.63, 0.83] }
];

const SKILL_GROUPS = [
  {
    id: "languages", num: "01", label: "Languages", short: "Languages",
    items: [
      { name: "Python", short: "Python", icon: "python" },
      { name: "Java", short: "Java", icon: "java" },
      { name: "JavaScript", short: "JS", icon: "js" },
      { name: "SQL", short: "SQL", icon: "sql" }
    ]
  },
  {
    id: "aiml", num: "02", label: "AI & Machine Learning", short: "AI & ML",
    items: [
      { name: "Machine Learning", short: "ML", icon: "ml" },
      { name: "Deep Learning", short: "Deep Learning", icon: "dl" },
      { name: "Scikit-learn", short: "Sklearn", icon: "sklearn" },
      { name: "PyTorch", short: "PyTorch", icon: "pytorch" },
      { name: "TensorFlow", short: "TensorFlow", icon: "tensorflow" }
    ]
  },
  {
    id: "genai", num: "03", label: "Gen AI & Vision", short: "Gen AI",
    items: [
      { name: "LLMs", short: "LLMs", icon: "llms" },
      { name: "RAG", short: "RAG", icon: "rag" },
      { name: "NLP", short: "NLP", icon: "nlp" },
      { name: "LangChain", short: "LangChain", icon: "langchain" },
      { name: "LangGraph", short: "LangGraph", icon: "langgraph" },
      { name: "AI Agents", short: "AI Agents", icon: "genai" },
      { name: "YOLO", short: "YOLO", icon: "yolo" },
      { name: "OCR", short: "OCR", icon: "ocr" }
    ]
  },
  {
    id: "backend", num: "04", label: "Backend & APIs", short: "Backend",
    items: [
      { name: "Flask", short: "Flask", icon: "flask" },
      { name: "REST APIs", short: "REST APIs", icon: "restapi" }
    ]
  },
  {
    id: "dbaws", num: "05", label: "Databases & AWS", short: "DB & AWS",
    items: [
      { name: "PostgreSQL", short: "PostgreSQL", icon: "sql" },
      { name: "SQLite", short: "SQLite", icon: "sqlite" },
      { name: "MongoDB", short: "MongoDB", icon: "mongodb" },
      { name: "AWS EC2", short: "AWS EC2", icon: "awsec2" },
      { name: "AWS RDS", short: "AWS RDS", icon: "awsrds" },
      { name: "AWS S3", short: "AWS S3", icon: "awss3" }
    ]
  },
  {
    id: "devops", num: "06", label: "DevOps & Tools", short: "DevOps",
    items: [
      { name: "Git", short: "Git", icon: "git" },
      { name: "GitHub", short: "GitHub", icon: "github" },
      { name: "Bitbucket", short: "Bitbucket", icon: "bitbucket" },
      { name: "Linux", short: "Linux", icon: "linux" },
      { name: "Docker", short: "Docker", icon: "docker" }
    ]
  },
  {
    id: "cs", num: "07", label: "CS Concepts", short: "CS Core",
    items: [
      { name: "Data Structures", short: "DSA", icon: "dsa" },
      { name: "Algorithms", short: "Algorithms", icon: "algo" },
      { name: "Object-Oriented Programming", short: "OOP", icon: "oop" }
    ]
  },
  {
    id: "soft", num: "08", label: "Soft Skills", short: "Soft Skills",
    items: [
      { name: "Problem Solving", short: "Problem Solving", icon: "problem" },
      { name: "Analytical Thinking", short: "Analytical", icon: "analytics" },
      { name: "Communication", short: "Comms", icon: "comm" },
      { name: "Team Collaboration", short: "Teamwork", icon: "team" }
    ]
  }
];

const DEFAULT_SKILL_RINGS = [
  {
    radius: 104, speed: 0.24,
    items: [
      { name: "Python", short: "Python", icon: "python", groups: ["languages"] },
      { name: "Java", short: "Java", icon: "java", groups: ["languages"] },
      { name: "JavaScript", short: "JS", icon: "js", groups: ["languages"] },
      { name: "SQL", short: "SQL", icon: "sql", groups: ["languages", "dbaws"] }
    ]
  },
  {
    radius: 166, speed: 0.17,
    items: [
      { name: "PyTorch", short: "PyTorch", icon: "pytorch", groups: ["aiml"] },
      { name: "TensorFlow", short: "TensorFlow", icon: "tensorflow", groups: ["aiml"] },
      { name: "GenAI", short: "GenAI", icon: "genai", groups: ["genai"] },
      { name: "LangChain", short: "LangChain", icon: "langchain", groups: ["genai"] }
    ]
  },
  {
    radius: 228, speed: 0.12,
    items: [
      { name: "AWS", short: "AWS", icon: "aws", groups: ["dbaws"] },
      { name: "Git", short: "Git", icon: "git", groups: ["devops"] },
      { name: "Docker", short: "Docker", icon: "docker", groups: ["devops"] },
      { name: "Linux", short: "Linux", icon: "linux", groups: ["devops"] },
      { name: "Bitbucket", short: "Bitbucket", icon: "bitbucket", groups: ["devops"] }
    ]
  }
];
