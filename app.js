/* ==========================================================================
   NexAI Lab — 项目集市 (实战项目 × 文件夹式系统专栏)
   Connects cleanly with 奈势 AI Shell via postMessage
   ========================================================================== */

const PROJECT_CATEGORIES = [
  "全部",
  "AI开发",
  "AI内容创作",
  "AI产品运营",
  "AI办公",
  "AI金融",
  "AI电商",
  "AI通识"
];

const COLUMN_LEVELS = ["全部", "入门", "进阶"];

/* Real Cropped Cover Images (from uploaded screenshots) */
const COVER_IMAGES = {
  codex: "./assets/covers/cover-codex.png",
  storefront: "./assets/covers/cover-storefront.png",
  visualAd: "./assets/covers/cover-visual-ad.png",
  localize: "./assets/covers/cover-localize.png",
  listingAgent: "./assets/covers/cover-listing-agent.png",
  keywords: "./assets/covers/cover-keywords.png",
  bankAgent: "./assets/covers/cover-bank-agent.png",
  dreamProduct: "./assets/covers/cover-dream.png",
  ragDev: "./assets/covers/cover-claude-data.png",
  contentFlow: "./assets/covers/cover-morning-brief.png",
  officeSuite: "./assets/covers/cover-weekly-report.png",
  quantAgent: "./assets/covers/cover-feishu-cli.png",
  colProductPath: "./assets/covers/cover-dream.png",
  colAgentDev: "./assets/covers/cover-codex.png",
  colStarterPath: "./assets/covers/cover-weekly-report.png",
  colEcomGrowth: "./assets/covers/cover-storefront.png",
  colFinSecurity: "./assets/covers/cover-bank-agent.png",
  colOfficePath: "./assets/covers/cover-morning-brief.png"
};

function renderCoverVisual(artKey, altText) {
  const src = COVER_IMAGES[artKey];
  if (src) {
    return `<img class="cover-img" src="${src}" alt="${altText}" loading="lazy" />`;
  }
  return ART_SCENES[artKey] ? ART_SCENES[artKey]() : "";
}

const ART_SCENES = {
  codex: () => `
    <svg class="art-scene" viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="200" fill="#F4F3FB"/>
      <circle cx="160" cy="60" r="68" fill="#E6E1FF" fill-opacity="0.55"/>
      <path d="M160 80V104M160 104H96V122M160 104V122M160 104H224V122" stroke="#B7ADF8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="134" y="34" width="52" height="46" rx="14" fill="#FFFFFF" stroke="#DCD6FE" stroke-width="1.5"/>
      <rect x="144" y="44" width="32" height="26" rx="8" fill="#6443DE"/>
      <circle cx="155" cy="57" r="3" fill="#FFFFFF"/>
      <circle cx="165" cy="57" r="3" fill="#C7BEFF"/>
      <path d="M153 63c2 2 12 2 14 0" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/>
      <rect x="70" y="122" width="52" height="42" rx="12" fill="#FFFFFF" stroke="#E2E5F0" stroke-width="1.4"/>
      <rect x="82" y="135" width="28" height="4.5" rx="2.25" fill="#6443DE" fill-opacity="0.75"/>
      <rect x="82" y="145" width="18" height="4" rx="2" fill="#D5D9EA"/>
      <rect x="134" y="122" width="52" height="42" rx="12" fill="#FFFFFF" stroke="#E2E5F0" stroke-width="1.4"/>
      <circle cx="160" cy="143" r="10" fill="#EEF2FF"/>
      <path d="M156 143l3 3 5-6" stroke="#6443DE" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="198" y="122" width="52" height="42" rx="12" fill="#FFFFFF" stroke="#E2E5F0" stroke-width="1.4"/>
      <rect x="210" y="133" width="12" height="12" rx="4" fill="#E4F7EE"/>
      <rect x="226" y="136" width="14" height="4" rx="2" fill="#C9D0E2"/>
      <rect x="210" y="149" width="28" height="3.5" rx="1.75" fill="#E3E6F2"/>
    </svg>
  `,
  storefront: () => `
    <svg class="art-scene" viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="200" fill="#FFF7F2"/>
      <circle cx="235" cy="52" r="72" fill="#FFE3D1" fill-opacity="0.6"/>
      <rect x="52" y="34" width="174" height="132" rx="16" fill="#FFFFFF" stroke="#F5DFD2" stroke-width="1.5"/>
      <circle cx="68" cy="48" r="3" fill="#F4A27E"/>
      <circle cx="78" cy="48" r="3" fill="#FAD2BD"/>
      <circle cx="88" cy="48" r="3" fill="#F0E6E0"/>
      <rect x="66" y="62" width="146" height="46" rx="10" fill="#FFF3EB"/>
      <rect x="78" y="75" width="54" height="6" rx="3" fill="#EB7B42"/>
      <rect x="78" y="87" width="84" height="4.5" rx="2.25" fill="#E5C0AC"/>
      <rect x="66" y="116" width="44" height="38" rx="8" fill="#FAF6F3"/>
      <rect x="117" y="116" width="44" height="38" rx="8" fill="#FAF6F3"/>
      <rect x="168" y="116" width="44" height="38" rx="8" fill="#FAF6F3"/>
      <rect x="206" y="78" width="64" height="64" rx="16" fill="#FFFFFF" stroke="#F4D3BE" stroke-width="1.5"/>
      <rect x="219" y="91" width="16" height="16" rx="5" fill="#F07B3F"/>
      <rect x="241" y="91" width="16" height="16" rx="5" fill="#F9B894"/>
      <rect x="219" y="113" width="16" height="16" rx="5" fill="#FCD9C5"/>
      <rect x="241" y="113" width="16" height="16" rx="5" fill="#F07B3F" fill-opacity="0.35"/>
    </svg>
  `,
  visualAd: () => `
    <svg class="art-scene" viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="200" fill="#F1F8FD"/>
      <circle cx="96" cy="150" r="76" fill="#D8EEFC" fill-opacity="0.65"/>
      <rect x="66" y="46" width="114" height="122" rx="15" transform="rotate(-5 66 46)" fill="#E3F2FD" stroke="#CBE5FA" stroke-width="1.4"/>
      <rect x="118" y="34" width="132" height="132" rx="16" fill="#FFFFFF" stroke="#D3E7F7" stroke-width="1.5"/>
      <rect x="132" y="48" width="104" height="68" rx="11" fill="#EBF6FF"/>
      <circle cx="174" cy="82" r="21" fill="#3BA1E8" fill-opacity="0.22"/>
      <rect x="166" y="64" width="28" height="38" rx="8" fill="#2F98E6"/>
      <circle cx="206" cy="70" r="7" fill="#7AC6FA"/>
      <rect x="132" y="126" width="66" height="6" rx="3" fill="#2A3447" fill-opacity="0.72"/>
      <rect x="132" y="139" width="46" height="4.5" rx="2.25" fill="#B5C7D9"/>
      <circle cx="236" cy="140" r="14" fill="#2F98E6"/>
      <path d="M236 134l1.5 4.2 4.2 1.5-4.2 1.5-1.5 4.2-1.5-4.2-4.2-1.5 4.2-1.5 1.5-4.2z" fill="#FFFFFF"/>
    </svg>
  `,
  localize: () => `
    <svg class="art-scene" viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="200" fill="#FAF8F1"/>
      <circle cx="160" cy="100" r="66" fill="#F6ECCB" fill-opacity="0.55"/>
      <path d="M100 72L160 100L222 72M100 132L160 100L222 132" stroke="#E0CFA0" stroke-width="1.6" stroke-dasharray="3 4"/>
      <rect x="134" y="74" width="52" height="52" rx="15" fill="#FFFFFF" stroke="#EAD9A6" stroke-width="1.5"/>
      <rect x="145" y="85" width="30" height="30" rx="9" fill="#E3B341"/>
      <path d="M154 100h12M160 94v12" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
      <rect x="54" y="54" width="54" height="30" rx="10" fill="#FFFFFF" stroke="#ECE4CC" stroke-width="1.4"/>
      <rect x="66" y="66" width="30" height="5.5" rx="2.75" fill="#3C3930" fill-opacity="0.6"/>
      <rect x="212" y="54" width="54" height="30" rx="10" fill="#FFFFFF" stroke="#ECE4CC" stroke-width="1.4"/>
      <rect x="224" y="66" width="30" height="5.5" rx="2.75" fill="#D19D28"/>
      <rect x="54" y="118" width="54" height="30" rx="10" fill="#FFFFFF" stroke="#ECE4CC" stroke-width="1.4"/>
      <rect x="66" y="130" width="26" height="5.5" rx="2.75" fill="#9E957F"/>
      <rect x="212" y="118" width="54" height="30" rx="10" fill="#FFFFFF" stroke="#ECE4CC" stroke-width="1.4"/>
      <rect x="224" y="130" width="28" height="5.5" rx="2.75" fill="#3C3930" fill-opacity="0.55"/>
    </svg>
  `,
  listingAgent: () => `
    <svg class="art-scene" viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="200" fill="#F1FAF5"/>
      <circle cx="222" cy="144" r="74" fill="#D5F3E2" fill-opacity="0.6"/>
      <rect x="64" y="34" width="142" height="132" rx="16" fill="#FFFFFF" stroke="#D4ECDF" stroke-width="1.5"/>
      <rect x="82" y="54" width="54" height="7" rx="3.5" fill="#27A56B"/>
      <rect x="82" y="72" width="104" height="5" rx="2.5" fill="#D8E8DF"/>
      <rect x="82" y="84" width="88" height="5" rx="2.5" fill="#E6F0EA"/>
      <rect x="82" y="104" width="104" height="44" rx="10" fill="#F3FBF6"/>
      <path d="M96 126l7 7 15-16" stroke="#27A56B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="128" y="120" width="44" height="4.5" rx="2.25" fill="#93CBB0"/>
      <rect x="128" y="130" width="32" height="4" rx="2" fill="#CBE6D8"/>
      <rect x="184" y="58" width="76" height="46" rx="14" fill="#27A56B"/>
      <circle cx="204" cy="81" r="9" fill="#FFFFFF" fill-opacity="0.24"/>
      <rect x="218" y="75" width="28" height="4.5" rx="2.25" fill="#FFFFFF"/>
      <rect x="218" y="84" width="20" height="3.5" rx="1.75" fill="#FFFFFF" fill-opacity="0.7"/>
    </svg>
  `,
  keywords: () => `
    <svg class="art-scene" viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="200" fill="#F8F5F2"/>
      <circle cx="94" cy="56" r="70" fill="#EFE4D8" fill-opacity="0.65"/>
      <rect x="54" y="42" width="212" height="38" rx="19" fill="#FFFFFF" stroke="#E8DDD1" stroke-width="1.5"/>
      <circle cx="76" cy="61" r="6.5" stroke="#9B6B43" stroke-width="1.8"/>
      <path d="M81 66l4 4" stroke="#9B6B43" stroke-width="1.8" stroke-linecap="round"/>
      <rect x="94" y="58" width="96" height="6" rx="3" fill="#D5C5B4"/>
      <rect x="54" y="94" width="212" height="72" rx="16" fill="#FFFFFF" stroke="#EBE2D8" stroke-width="1.5"/>
      <rect x="76" y="132" width="22" height="18" rx="6" fill="#EFE4D8"/>
      <rect x="108" y="120" width="22" height="30" rx="6" fill="#E3CEBA"/>
      <rect x="140" y="110" width="22" height="40" rx="6" fill="#C99B72"/>
      <rect x="172" y="104" width="22" height="46" rx="6" fill="#9B6B43"/>
      <rect x="204" y="116" width="40" height="12" rx="6" fill="#F6EFE8"/>
      <rect x="204" y="134" width="28" height="10" rx="5" fill="#F6EFE8"/>
    </svg>
  `,
  bankAgent: () => `
    <svg class="art-scene" viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="200" fill="#F9F2FA"/>
      <circle cx="220" cy="64" r="72" fill="#F2D8F7" fill-opacity="0.65"/>
      <rect x="86" y="114" width="148" height="44" rx="14" fill="#FFFFFF" stroke="#ECD7F1" stroke-width="1.5"/>
      <rect x="96" y="80" width="128" height="44" rx="14" fill="#FAF0FC" stroke="#E5C1EE" stroke-width="1.5"/>
      <rect x="106" y="44" width="108" height="48" rx="14" fill="#FFFFFF" stroke="#DDAEE8" stroke-width="1.5"/>
      <rect x="143" y="54" width="34" height="28" rx="9" fill="#B556D1"/>
      <path d="M155 68v-3a5 5 0 0 1 10 0v3" stroke="#FFFFFF" stroke-width="1.7" stroke-linecap="round"/>
      <rect x="153" y="68" width="14" height="9" rx="3" fill="#FFFFFF"/>
      <circle cx="114" cy="136" r="4" fill="#B556D1"/>
      <rect x="124" y="133.5" width="32" height="5" rx="2.5" fill="#DEC4E6"/>
      <circle cx="172" cy="136" r="4" fill="#36B37E"/>
      <rect x="182" y="133.5" width="30" height="5" rx="2.5" fill="#DEC4E6"/>
    </svg>
  `,
  dreamProduct: () => `
    <svg class="art-scene" viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="200" fill="#F3F2FC"/>
      <circle cx="160" cy="100" r="74" fill="#E3DEFF" fill-opacity="0.6"/>
      <rect x="52" y="44" width="134" height="46" rx="16" fill="#FFFFFF" stroke="#E0DAFC" stroke-width="1.5"/>
      <circle cx="74" cy="67" r="10" fill="#EFEBFF"/>
      <path d="M77 62a6 6 0 1 0 3 9.5 5 5 0 0 1-3-9.5z" fill="#6443DE"/>
      <rect x="92" y="60" width="74" height="5" rx="2.5" fill="#C9C1F6"/>
      <rect x="92" y="70" width="52" height="4.5" rx="2.25" fill="#E4E0FA"/>
      <rect x="128" y="108" width="140" height="50" rx="16" fill="#6443DE"/>
      <rect x="148" y="124" width="84" height="5.5" rx="2.75" fill="#FFFFFF" fill-opacity="0.92"/>
      <rect x="148" y="136" width="60" height="4.5" rx="2.25" fill="#FFFFFF" fill-opacity="0.58"/>
      <circle cx="246" cy="133" r="8" fill="#FFFFFF" fill-opacity="0.22"/>
    </svg>
  `,
  ragDev: () => `
    <svg class="art-scene" viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="200" fill="#F2F6FC"/>
      <circle cx="230" cy="54" r="68" fill="#DCE8FD" fill-opacity="0.65"/>
      <rect x="48" y="42" width="76" height="32" rx="10" fill="#FFFFFF" stroke="#D8E3F6" stroke-width="1.4"/>
      <rect x="60" y="55" width="46" height="5" rx="2.5" fill="#5D8BF4"/>
      <rect x="48" y="84" width="76" height="32" rx="10" fill="#FFFFFF" stroke="#D8E3F6" stroke-width="1.4"/>
      <rect x="60" y="97" width="38" height="5" rx="2.5" fill="#9DBAF8"/>
      <rect x="48" y="126" width="76" height="32" rx="10" fill="#FFFFFF" stroke="#D8E3F6" stroke-width="1.4"/>
      <rect x="60" y="139" width="50" height="5" rx="2.5" fill="#C7D8FA"/>
      <path d="M124 58h24v42h24M124 100h48M124 142h24v-42" stroke="#AEC7FA" stroke-width="1.8" stroke-linecap="round"/>
      <rect x="172" y="54" width="100" height="92" rx="16" fill="#FFFFFF" stroke="#D3E0FA" stroke-width="1.5"/>
      <rect x="186" y="70" width="32" height="10" rx="5" fill="#E8F0FE"/>
      <rect x="186" y="90" width="70" height="5" rx="2.5" fill="#3B6EF0" fill-opacity="0.78"/>
      <rect x="186" y="103" width="54" height="5" rx="2.5" fill="#CBD7F2"/>
      <rect x="186" y="116" width="64" height="5" rx="2.5" fill="#E2E9F9"/>
    </svg>
  `,
  contentFlow: () => `
    <svg class="art-scene" viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="200" fill="#FFF4F6"/>
      <circle cx="96" cy="140" r="74" fill="#FFDCE3" fill-opacity="0.6"/>
      <rect x="74" y="32" width="102" height="136" rx="18" fill="#FFFFFF" stroke="#F8D4DC" stroke-width="1.5"/>
      <rect x="86" y="46" width="78" height="62" rx="11" fill="#FFE8ED"/>
      <circle cx="125" cy="77" r="15" fill="#F06282" fill-opacity="0.25"/>
      <circle cx="125" cy="77" r="7" fill="#EC5A78"/>
      <rect x="86" y="118" width="66" height="5.5" rx="2.75" fill="#2A2633" fill-opacity="0.7"/>
      <rect x="86" y="130" width="48" height="4.5" rx="2.25" fill="#E3C5CC"/>
      <rect x="160" y="64" width="90" height="54" rx="15" fill="#FFFFFF" stroke="#F8D4DC" stroke-width="1.5"/>
      <rect x="174" y="79" width="24" height="24" rx="8" fill="#EC5A78"/>
      <path d="M182 91l3 3 5-6" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="206" y="83" width="30" height="5" rx="2.5" fill="#E5B6C1"/>
      <rect x="206" y="93" width="22" height="4" rx="2" fill="#F3DCE2"/>
    </svg>
  `,
  officeSuite: () => `
    <svg class="art-scene" viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="200" fill="#F3F7F6"/>
      <circle cx="222" cy="144" r="74" fill="#D9ECE7" fill-opacity="0.65"/>
      <rect x="62" y="38" width="196" height="124" rx="16" fill="#FFFFFF" stroke="#D7E6E2" stroke-width="1.5"/>
      <rect x="82" y="58" width="78" height="7" rx="3.5" fill="#2E8A78"/>
      <rect x="82" y="78" width="156" height="1" fill="#EBF2F0"/>
      <circle cx="88" cy="98" r="5" fill="#D5EFE9"/>
      <rect x="102" y="95.5" width="112" height="5" rx="2.5" fill="#BACFC9"/>
      <circle cx="88" cy="118" r="5" fill="#2E8A78"/>
      <rect x="102" y="115.5" width="92" height="5" rx="2.5" fill="#5D7D76" fill-opacity="0.7"/>
      <circle cx="88" cy="138" r="5" fill="#D5EFE9"/>
      <rect x="102" y="135.5" width="124" height="5" rx="2.5" fill="#D0E0DC"/>
    </svg>
  `,
  quantAgent: () => `
    <svg class="art-scene" viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="200" fill="#F4F3FA"/>
      <circle cx="160" cy="154" r="78" fill="#DFD9FA" fill-opacity="0.6"/>
      <rect x="56" y="38" width="208" height="124" rx="16" fill="#FFFFFF" stroke="#DFDBF4" stroke-width="1.5"/>
      <path d="M78 130C102 126 116 92 142 98C166 104 184 68 210 74C224 77 234 62 244 58" stroke="#6443DE" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="142" cy="98" r="5" fill="#FFFFFF" stroke="#6443DE" stroke-width="2"/>
      <circle cx="210" cy="74" r="5" fill="#FFFFFF" stroke="#6443DE" stroke-width="2"/>
      <rect x="78" y="54" width="46" height="14" rx="7" fill="#F0EAFF"/>
      <rect x="130" y="54" width="38" height="14" rx="7" fill="#F3F4F8"/>
    </svg>
  `,

  /* Bespoke Editorial Path Artwork for Folder Columns */
  colProductPath: () => `
    <svg class="art-scene" viewBox="0 0 360 198" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="360" height="198" fill="#F4F1FC"/>
      <circle cx="272" cy="52" r="84" fill="#E4DDFF" fill-opacity="0.58"/>
      <circle cx="88" cy="170" r="68" fill="#DCE9FF" fill-opacity="0.5"/>
      <path d="M62 122C116 122 126 74 180 74C234 74 244 122 298 122" stroke="#C4B9FA" stroke-width="2.2" stroke-dasharray="4 4"/>
      <rect x="44" y="92" width="76" height="58" rx="14" fill="#FFFFFF" stroke="#E0DAFA" stroke-width="1.4"/>
      <rect x="57" y="108" width="24" height="6" rx="3" fill="#6443DE"/>
      <rect x="57" y="121" width="46" height="4.5" rx="2.25" fill="#D9D4F2"/>
      <rect x="57" y="131" width="34" height="4" rx="2" fill="#EAE7F9"/>
      <rect x="140" y="42" width="84" height="64" rx="16" fill="#FFFFFF" stroke="#D2C8FB" stroke-width="1.5"/>
      <circle cx="162" cy="66" r="10" fill="#6443DE"/>
      <path d="M158 66l3 3 5-5.5" stroke="#FFFFFF" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="178" y="61" width="32" height="5.5" rx="2.75" fill="#2A2B3D" fill-opacity="0.72"/>
      <rect x="178" y="71" width="22" height="4" rx="2" fill="#C7C2E4"/>
      <rect x="154" y="88" width="56" height="5" rx="2.5" fill="#EAE6FC"/>
      <rect x="242" y="92" width="76" height="58" rx="14" fill="#FFFFFF" stroke="#E0DAFA" stroke-width="1.4"/>
      <rect x="255" y="108" width="36" height="6" rx="3" fill="#2FA874"/>
      <rect x="255" y="121" width="48" height="4.5" rx="2.25" fill="#D5E8DF"/>
      <rect x="255" y="131" width="30" height="4" rx="2" fill="#E6F2EC"/>
    </svg>
  `,
  colAgentDev: () => `
    <svg class="art-scene" viewBox="0 0 360 198" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="360" height="198" fill="#F0F6FD"/>
      <circle cx="96" cy="52" r="80" fill="#D8E9FC" fill-opacity="0.6"/>
      <rect x="58" y="38" width="244" height="124" rx="18" fill="#FFFFFF" stroke="#D4E3F6" stroke-width="1.5"/>
      <circle cx="78" cy="54" r="3" fill="#9BBDF2"/>
      <circle cx="88" cy="54" r="3" fill="#C4DAF8"/>
      <circle cx="98" cy="54" r="3" fill="#DCE9FC"/>
      <path d="M122 104h42M202 104h38" stroke="#99BDF5" stroke-width="2" stroke-linecap="round"/>
      <rect x="76" y="80" width="48" height="48" rx="13" fill="#EFF5FF" stroke="#CFE0FA" stroke-width="1.4"/>
      <rect x="90" y="94" width="20" height="20" rx="6" fill="#3A78E8"/>
      <rect x="160" y="74" width="46" height="60" rx="14" fill="#6443DE"/>
      <circle cx="183" cy="96" r="8" fill="#FFFFFF" fill-opacity="0.25"/>
      <rect x="171" y="112" width="24" height="4.5" rx="2.25" fill="#FFFFFF"/>
      <rect x="238" y="80" width="48" height="48" rx="13" fill="#EDF9F3" stroke="#CBEAD9" stroke-width="1.4"/>
      <path d="M255 104l5 5 10-11" stroke="#28A46B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,
  colStarterPath: () => `
    <svg class="art-scene" viewBox="0 0 360 198" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="360" height="198" fill="#F2F9F6"/>
      <circle cx="272" cy="152" r="80" fill="#D5F1E4" fill-opacity="0.6"/>
      <path d="M98 104H264" stroke="#B7E2CE" stroke-width="2" stroke-linecap="round"/>
      <rect x="52" y="72" width="54" height="64" rx="14" fill="#FFFFFF" stroke="#D4ECDF" stroke-width="1.5"/>
      <rect x="65" y="88" width="28" height="20" rx="6" fill="#E8F6EE"/>
      <rect x="65" y="116" width="24" height="4.5" rx="2.25" fill="#A9D2BE"/>
      <rect x="120" y="72" width="54" height="64" rx="14" fill="#FFFFFF" stroke="#D4ECDF" stroke-width="1.5"/>
      <rect x="133" y="88" width="28" height="20" rx="6" fill="#D9F3E6"/>
      <rect x="133" y="116" width="28" height="4.5" rx="2.25" fill="#7AC29E"/>
      <rect x="188" y="72" width="54" height="64" rx="14" fill="#FFFFFF" stroke="#D4ECDF" stroke-width="1.5"/>
      <rect x="201" y="88" width="28" height="20" rx="6" fill="#C4ECD8"/>
      <rect x="201" y="116" width="26" height="4.5" rx="2.25" fill="#46AD7C"/>
      <rect x="256" y="68" width="54" height="72" rx="14" fill="#27A56B"/>
      <circle cx="283" cy="96" r="12" fill="#FFFFFF" fill-opacity="0.22"/>
      <path d="M278 96l3.5 3.5 7-7.5" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="270" y="118" width="26" height="4.5" rx="2.25" fill="#FFFFFF" fill-opacity="0.9"/>
    </svg>
  `,
  colEcomGrowth: () => `
    <svg class="art-scene" viewBox="0 0 360 198" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="360" height="198" fill="#FFF7F1"/>
      <circle cx="102" cy="154" r="78" fill="#FFE2CE" fill-opacity="0.6"/>
      <rect x="58" y="40" width="150" height="120" rx="16" fill="#FFFFFF" stroke="#F4DFD0" stroke-width="1.5"/>
      <rect x="76" y="60" width="60" height="7" rx="3.5" fill="#E8773B"/>
      <rect x="76" y="80" width="114" height="60" rx="11" fill="#FFF4EC"/>
      <path d="M90 128L114 110L136 118L164 92L176 98" stroke="#E8773B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="196" y="60" width="106" height="90" rx="16" fill="#FFFFFF" stroke="#F4D7C3" stroke-width="1.5"/>
      <rect x="212" y="78" width="32" height="32" rx="10" fill="#FCE3D2"/>
      <rect x="252" y="84" width="34" height="5.5" rx="2.75" fill="#E8773B"/>
      <rect x="252" y="96" width="24" height="4.5" rx="2.25" fill="#E5C8B5"/>
      <rect x="212" y="124" width="74" height="10" rx="5" fill="#FAF0E8"/>
    </svg>
  `,
  colFinSecurity: () => `
    <svg class="art-scene" viewBox="0 0 360 198" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="360" height="198" fill="#FAF2FB"/>
      <circle cx="268" cy="52" r="80" fill="#F0D4F7" fill-opacity="0.6"/>
      <rect x="76" y="44" width="208" height="112" rx="18" fill="#FFFFFF" stroke="#EAD4F0" stroke-width="1.5"/>
      <rect x="98" y="66" width="52" height="68" rx="13" fill="#FBF2FD" stroke="#E4C1EE" stroke-width="1.4"/>
      <rect x="111" y="88" width="26" height="24" rx="7" fill="#AF52CC"/>
      <path d="M120 100v-3a4 4 0 0 1 8 0v3" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/>
      <rect x="168" y="70" width="92" height="16" rx="8" fill="#F4E8F8"/>
      <rect x="168" y="96" width="76" height="12" rx="6" fill="#EFEBF5"/>
      <rect x="168" y="118" width="84" height="14" rx="7" fill="#E9F7F0"/>
    </svg>
  `,
  colOfficePath: () => `
    <svg class="art-scene" viewBox="0 0 360 198" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="360" height="198" fill="#F7F6F0"/>
      <circle cx="94" cy="52" r="74" fill="#EFE9D3" fill-opacity="0.6"/>
      <rect x="64" y="38" width="232" height="124" rx="18" fill="#FFFFFF" stroke="#E9E2CD" stroke-width="1.5"/>
      <rect x="86" y="60" width="84" height="8" rx="4" fill="#C9962B"/>
      <rect x="86" y="82" width="188" height="24" rx="8" fill="#FAF8F0"/>
      <circle cx="100" cy="94" r="4.5" fill="#2FA874"/>
      <rect x="114" y="91.5" width="104" height="5" rx="2.5" fill="#B8B098"/>
      <rect x="86" y="116" width="188" height="24" rx="8" fill="#FAF8F0"/>
      <circle cx="100" cy="128" r="4.5" fill="#C9962B"/>
      <rect x="114" y="125.5" width="132" height="5" rx="2.5" fill="#CFC8B3"/>
    </svg>
  `
};

const PROJECTS = [
  {
    id: 1,
    title: "Codex入门篇：同一个脑子，不同身体？",
    mentor: "AI Agent资深工程师",
    mentorInitial: "工",
    mentorBg: "#F0EAFF",
    mentorColor: "#6443DE",
    category: "AI通识",
    difficulty: "初级",
    enrolled: 196,
    isNew: true,
    inProgress: false,
    duration: "约 35 分钟",
    art: "codex",
    outcome: "亲手拆解大模型内核与不同 AI 终端壳（CLI / IDE / Agent 平台）的协作边界，完成一份可复用的 AI 工具选型架构图与实操记录。",
    steps: [
      { title: "理解「模型大脑」与「执行身体」的分层机制", time: "10 分钟" },
      { title: "在真实任务中对比 3 种执行载体的能力差异", time: "15 分钟" },
      { title: "沉淀你的个人 AI 工作流配置清单", time: "10 分钟" }
    ]
  },
  {
    id: 2,
    title: "快速搭建：用秒哒自建电商平台",
    mentor: "前字节产品经理",
    mentorInitial: "字",
    mentorBg: "#FFF1E8",
    mentorColor: "#D96627",
    category: "AI电商",
    difficulty: "初级",
    enrolled: 248,
    isNew: false,
    inProgress: false,
    duration: "约 50 分钟",
    art: "storefront",
    outcome: "零代码从 0 到 1 上线一座支持商品展示、筛选与下单流转的完整独立电商站，获得可直接附在简历中的线上访问链接。",
    steps: [
      { title: "梳理独立站核心页面结构与商品数据模型", time: "15 分钟" },
      { title: "用自然语言提示词生成前端界面与购物车逻辑", time: "25 分钟" },
      { title: "完成域名发布与移动端适配验证", time: "10 分钟" }
    ]
  },
  {
    id: 3,
    title: "图片替你卖货：产出一套高点击的电商宣传图",
    mentor: "北美跨境电商一线操盘手",
    mentorInitial: "跨",
    mentorBg: "#EBF5FF",
    mentorColor: "#257CC7",
    category: "AI电商",
    difficulty: "初级",
    enrolled: 312,
    isNew: false,
    inProgress: false,
    duration: "约 40 分钟",
    art: "visualAd",
    outcome: "产出一套包含主图、卖点场景图与对比图的完整高转化电商视觉套件，并掌握批量控图与风格一致性方法。",
    steps: [
      { title: "拆解高点击跨境商品主图的视觉焦点结构", time: "10 分钟" },
      { title: "构建产品一致性提示词与光影控制工作流", time: "20 分钟" },
      { title: "输出可直接上架的 5 张系列宣传图", time: "10 分钟" }
    ]
  },
  {
    id: 4,
    title: "跨境必备：没有翻译腔的电商文案",
    mentor: "北美跨境电商一线操盘手",
    mentorInitial: "跨",
    mentorBg: "#FCF5E1",
    mentorColor: "#B38014",
    category: "AI电商",
    difficulty: "初级",
    enrolled: 264,
    isNew: false,
    inProgress: false,
    duration: "约 30 分钟",
    art: "localize",
    outcome: "建立多语种本土化文案改写工作流，产出地道美式/德语/日语商品详情页与社媒种草文案，彻底告别机翻感。",
    steps: [
      { title: "诊断中文直译在海外转化中的 4 类典型痛点", time: "8 分钟" },
      { title: "配置目标市场人群画像与语境约束模板", time: "12 分钟" },
      { title: "一键生成并校对多国本土化商品文案", time: "10 分钟" }
    ]
  },
  {
    id: 5,
    title: "一看就想点：搭一个上架文案 Agent",
    mentor: "北美跨境电商一线操盘手",
    mentorInitial: "跨",
    mentorBg: "#E8F8F0",
    mentorColor: "#1E8755",
    category: "AI电商",
    difficulty: "初级",
    enrolled: 241,
    isNew: false,
    inProgress: false,
    duration: "约 45 分钟",
    art: "listingAgent",
    outcome: "搭建可自动读取产品卖点、竞品评价并一键输出 Amazon / Shopify 规范 Listing 的专属文案智能体。",
    steps: [
      { title: "定义 Listing 标题、五点描述与 SEO 埋词规则", time: "15 分钟" },
      { title: "编排多步骤 Agent 工作流与输出结构化格式", time: "20 分钟" },
      { title: "用真实 SKU 测试并迭代文案点击率评分", time: "10 分钟" }
    ]
  },
  {
    id: 6,
    title: "买家搜得到：挖出一套高转化的关键词方案",
    mentor: "北美跨境电商一线操盘手",
    mentorInitial: "跨",
    mentorBg: "#F5ECE4",
    mentorColor: "#8A5B36",
    category: "AI电商",
    difficulty: "初级",
    enrolled: 198,
    isNew: false,
    inProgress: false,
    duration: "约 40 分钟",
    art: "keywords",
    outcome: "利用 AI 批量清洗搜索词报告、聚类长尾意图并生成一份带投放优先级的跨境关键词增长策略表。",
    steps: [
      { title: "导入真实类目搜索数据并完成噪声清洗", time: "12 分钟" },
      { title: "用 AI 按购买意图对关键词做分层聚类", time: "18 分钟" },
      { title: "输出高转化词库与广告组分配建议", time: "10 分钟" }
    ]
  },
  {
    id: 7,
    title: "银行智能体：给 AI 柜员上三道锁",
    mentor: "金融科技模型算法专家",
    mentorInitial: "金",
    mentorBg: "#F7EAF9",
    mentorColor: "#9D42B8",
    category: "AI金融",
    difficulty: "中级",
    enrolled: 224,
    isNew: false,
    inProgress: true,
    duration: "约 65 分钟",
    art: "bankAgent",
    outcome: "设计并验证一套具备输入脱敏、业务规则校验与合规兜底三道防线的金融级智能客服 Agent 原型。",
    steps: [
      { title: "第 1 步：编写金融合规风控提示词（进行中）", time: "20 分钟" },
      { title: "第 2 步：构建敏感信息拦截与权限隔离节点", time: "25 分钟" },
      { title: "第 3 步：设计对抗测试集并输出安全评估报告", time: "20 分钟" }
    ]
  },
  {
    id: 8,
    title: "与大模型倾诉：做一个会解梦的 AI 产品",
    mentor: "AI初创团队Agent负责人 · 黑客松获奖者",
    mentorInitial: "梦",
    mentorBg: "#F0EAFF",
    mentorColor: "#6443DE",
    category: "AI产品运营",
    difficulty: "初级",
    enrolled: 335,
    isNew: false,
    inProgress: false,
    duration: "约 55 分钟",
    art: "dreamProduct",
    outcome: "从产品定位、情感交互设计到记忆机制落地，完整交付一个带梦境视觉卡片生成功能的情绪陪伴类 AI 应用。",
    steps: [
      { title: "拆解情绪陪伴型 AI 产品的留存与共情关键点", time: "15 分钟" },
      { title: "设计多轮温和追问策略与结构化梦境解析卡", time: "25 分钟" },
      { title: "封装可分享的 H5 互动体验页面", time: "15 分钟" }
    ]
  },
  {
    id: 9,
    title: "零到一搭建企业级 RAG 知识库问答助手",
    mentor: "资深大模型应用架构师",
    mentorInitial: "架",
    mentorBg: "#EBF2FF",
    mentorColor: "#3362D6",
    category: "AI开发",
    difficulty: "中级",
    enrolled: 418,
    isNew: true,
    inProgress: false,
    duration: "约 75 分钟",
    art: "ragDev",
    outcome: "完成文档切片、向量检索、重排序与溯源引用全链路搭建，交付可直接嵌入企业内部系统的问答助手。",
    steps: [
      { title: "对比不同文档切片策略对召回率的影响", time: "20 分钟" },
      { title: "集成混合检索与 Rerank 降低模型幻觉", time: "35 分钟" },
      { title: "输出带精准原文引用的问答评测报告", time: "20 分钟" }
    ]
  },
  {
    id: 10,
    title: "全自动小红书图文与爆款选题工作流",
    mentor: "百万粉 AI 内容主理人",
    mentorInitial: "创",
    mentorBg: "#FFEBF0",
    mentorColor: "#D64565",
    category: "AI内容创作",
    difficulty: "初级",
    enrolled: 529,
    isNew: false,
    inProgress: false,
    duration: "约 40 分钟",
    art: "contentFlow",
    outcome: "打造从对标热点抓取、爆款标题改写到封面配图生成的一站式内容生产线，30 分钟产出 7 天内容日历。",
    steps: [
      { title: "提炼垂类爆款笔记的钩子公式与排版节奏", time: "12 分钟" },
      { title: "串联选题生成与图文排版自动化流程", time: "18 分钟" },
      { title: "输出一套完整的周更图文内容包", time: "10 分钟" }
    ]
  },
  {
    id: 11,
    title: "周报与会议纪要自动沉淀：AI 办公提效套件",
    mentor: "前大厂效率工具产品专家",
    mentorInitial: "效",
    mentorBg: "#E8F5F2",
    mentorColor: "#257D6B",
    category: "AI办公",
    difficulty: "初级",
    enrolled: 287,
    isNew: false,
    inProgress: false,
    duration: "约 35 分钟",
    art: "officeSuite",
    outcome: "搭建录音转纪要、待办自动拆解与高质量结构化周报生成套件，每周节省 3 小时以上重复整理时间。",
    steps: [
      { title: "设计高信噪比的会议决策与待办提取模板", time: "10 分钟" },
      { title: "配置项目进展自动聚合为老板易读的周报", time: "15 分钟" },
      { title: "接入常用飞书/Notion 知识库完成闭环", time: "10 分钟" }
    ]
  },
  {
    id: 12,
    title: "多 Agent 协同投研分析系统架构实战",
    mentor: "量化金融 AI 系统负责人",
    mentorInitial: "研",
    mentorBg: "#F0EAFF",
    mentorColor: "#5C4AE0",
    category: "AI金融",
    difficulty: "高级",
    enrolled: 146,
    isNew: true,
    inProgress: false,
    duration: "约 90 分钟",
    art: "quantAgent",
    outcome: "编排财报解析、舆情监测与风险交叉验证三角色 Agent 协作网络，自动输出结构化行业深度研报。",
    steps: [
      { title: "设计多 Agent 角色分工与共享状态通信协议", time: "30 分钟" },
      { title: "引入财务指标核验工具防止数据捏造", time: "35 分钟" },
      { title: "生成可复核来源的完整投研分析报告", time: "25 分钟" }
    ]
  }
];

/* 6 Folder-Style Columns with Harmonized Soft Folder Tints */
const COLUMNS = [
  {
    id: 101,
    title: "AI 产品设计思维与案例复盘",
    mentorName: "许南枝",
    mentorBio: "AI 产品负责人 · 连续创业者",
    mentorInitial: "许",
    mentorBg: "#F0EAFF",
    mentorColor: "#6443DE",
    folderTint: "#ECE7FC",
    folderEdge: "rgba(100, 67, 222, 0.14)",
    folderDot: "#6443DE",
    folderSheetLine: "#D9CFFA",
    projectCount: 9,
    hours: "11.7 小时",
    learners: 1276,
    level: "进阶",
    access: "收费",
    price: "49.90",
    originalPrice: "149.00",
    isHot: true,
    art: "colProductPath",
    summary: "从 0 到 1 拆解 9 个真实 AI 原生产品的核心交互范式、冷启动指标与留存复盘，带你建立完整的 AI 产品经理作品集。",
    includedProjects: [
      { title: "AI 产品场景甄别：什么需求值得用大模型重做", time: "55 分钟" },
      { title: "与大模型倾诉：做一个会解梦的 AI 产品", time: "55 分钟" },
      { title: "对话式交互 vs 画布式交互：AI 工具原型对比实战", time: "70 分钟" },
      { title: "AI 产品评测集搭建与上线后效果归因复盘", time: "85 分钟" }
    ]
  },
  {
    id: 102,
    title: "AI Agent 从零开发实战",
    mentorName: "江野",
    mentorBio: "Agent 开发工程师 · 开源作者",
    mentorInitial: "江",
    mentorBg: "#EBF2FF",
    mentorColor: "#3362D6",
    folderTint: "#E5EFFD",
    folderEdge: "rgba(51, 98, 214, 0.14)",
    folderDot: "#3362D6",
    folderSheetLine: "#C8DCF9",
    projectCount: 3,
    hours: "13.3 小时",
    learners: 171,
    level: "进阶",
    access: "收费",
    price: "49.90",
    originalPrice: "149.00",
    isHot: true,
    art: "colAgentDev",
    summary: "面向工程落地的硬核智能体开发路径：覆盖 Function Calling、长期记忆管理、多工具编排与生产级可观测性。",
    includedProjects: [
      { title: "零到一搭建企业级 RAG 知识库问答助手", time: "4.2 小时" },
      { title: "具备规划与工具调用能力的自主任务 Agent", time: "4.5 小时" },
      { title: "多 Agent 协同工作流与异常恢复架构", time: "4.6 小时" }
    ]
  },
  {
    id: 103,
    title: "打工人 AI 入门实战路径",
    mentorName: "李腾飞老师",
    mentorBio: "AI 产品负责人 · 连续创业者",
    mentorInitial: "李",
    mentorBg: "#E8F8F0",
    mentorColor: "#1E8755",
    folderTint: "#E3F4EC",
    folderEdge: "rgba(30, 135, 85, 0.14)",
    folderDot: "#27A56B",
    folderSheetLine: "#C1E7D5",
    projectCount: 8,
    hours: "10.0 小时",
    learners: 2453,
    level: "入门",
    access: "免费",
    isHot: true,
    art: "colStarterPath",
    summary: "零代码背景也能轻松上手的职场 AI 全套入门路径，8 个高频真实任务循序渐进，帮你把 AI 变成日常工作副驾驶。",
    includedProjects: [
      { title: "Codex入门篇：同一个脑子，不同身体？", time: "35 分钟" },
      { title: "周报与会议纪要自动沉淀：AI 办公提效套件", time: "35 分钟" },
      { title: "结构化提示词工程：让模型一次输出可用稿件", time: "50 分钟" },
      { title: "个人知识库搭建与跨文档调研提效实战", time: "65 分钟" }
    ]
  },
  {
    id: 104,
    title: "跨境电商 AI 增长全链路专栏",
    mentorName: "陈墨",
    mentorBio: "北美跨境电商一线操盘手",
    mentorInitial: "陈",
    mentorBg: "#FFF1E8",
    mentorColor: "#D96627",
    folderTint: "#FBECE2",
    folderEdge: "rgba(217, 102, 39, 0.14)",
    folderDot: "#E8773B",
    folderSheetLine: "#F3D3BF",
    projectCount: 6,
    hours: "6.4 小时",
    learners: 892,
    level: "入门",
    access: "收费",
    price: "39.90",
    originalPrice: "119.00",
    isHot: false,
    art: "colEcomGrowth",
    summary: "串联选品关键词挖掘、高点击视觉主图、本土化 Listing 文案到独立站搭建，打造一人可运转的跨境电商 AI 增长流水线。",
    includedProjects: [
      { title: "买家搜得到：挖出一套高转化的关键词方案", time: "40 分钟" },
      { title: "图片替你卖货：产出一套高点击的电商宣传图", time: "40 分钟" },
      { title: "跨境必备：没有翻译腔的电商文案", time: "30 分钟" },
      { title: "一看就想点：搭一个上架文案 Agent", time: "45 分钟" }
    ]
  },
  {
    id: 105,
    title: "金融合规与企业级智能体安全路径",
    mentorName: "沈砚",
    mentorBio: "金融科技模型算法专家",
    mentorInitial: "沈",
    mentorBg: "#F7EAF9",
    mentorColor: "#9D42B8",
    folderTint: "#F3E5F7",
    folderEdge: "rgba(157, 66, 184, 0.14)",
    folderDot: "#AF52CC",
    folderSheetLine: "#E4C5EE",
    projectCount: 4,
    hours: "8.3 小时",
    learners: 283,
    level: "进阶",
    access: "收费",
    price: "69.90",
    originalPrice: "199.00",
    isHot: false,
    art: "colFinSecurity",
    summary: "聚焦高监管行业落地痛点，完整覆盖护栏设计、敏感数据脱敏、合规审核链路与多 Agent 投研核验体系。",
    includedProjects: [
      { title: "银行智能体：给 AI 柜员上三道锁", time: "65 分钟" },
      { title: "金融问答防幻觉：引用溯源与规则兜底实战", time: "90 分钟" },
      { title: "多 Agent 协同投研分析系统架构实战", time: "90 分钟" }
    ]
  },
  {
    id: 106,
    title: "自媒体与 AI 办公效率自动化入门",
    mentorName: "林致远",
    mentorBio: "前大厂效率工具产品专家",
    mentorInitial: "林",
    mentorBg: "#FCF5E1",
    mentorColor: "#B38014",
    folderTint: "#F6F0DC",
    folderEdge: "rgba(179, 128, 20, 0.14)",
    folderDot: "#C9962B",
    folderSheetLine: "#E8DCBA",
    projectCount: 4,
    hours: "3.5 小时",
    learners: 618,
    level: "入门",
    access: "免费",
    isHot: false,
    art: "colOfficePath",
    summary: "专为内容创作者与职场效率控整理的轻量免费路径，4 个小项目快速掌握图文工作流与信息自动归档。",
    includedProjects: [
      { title: "全自动小红书图文与爆款选题工作流", time: "40 分钟" },
      { title: "周报与会议纪要自动沉淀：AI 办公提效套件", time: "35 分钟" },
      { title: "多平台素材一键改写与排期发布自动化", time: "55 分钟" }
    ]
  }
];

const DIFFICULTY_DOT = {
  "初级": "is-beginner",
  "中级": "is-intermediate",
  "高级": "is-advanced",
  "入门": "is-beginner",
  "进阶": "is-advanced"
};

const initialTabParam = new URLSearchParams(window.location.search).get("tab");

const state = {
  marketTab: initialTabParam === "columns" ? "columns" : "projects",
  headerMode: "split",
  query: "",
  projectCategory: "全部",
  projectDifficulty: "全部",
  quickShort: false,
  quickInProgress: false,
  plannedIds: new Set([7]),
  purchasedColumnIds: new Set([101]),
  plannedColumnIds: new Set([101]),
  planPositions: { "project:7": "now", "column:101": "next" },
  planModal: { open: false, kind: "project", id: null, selectedPos: "end" },
  projectSort: "featured",
  columnLevel: "全部",
  columnAccess: "全部",
  columnSort: "featured",
  page: 1,
  activeDrawerItem: null
};

const PAGE_SIZE = {
  projects: 8,
  columns: 6
};

/* DOM Refs */
const pageHeader = document.getElementById("pageHeader");
const pageTitle = document.getElementById("pageTitle");
const pageSubtitle = document.getElementById("pageSubtitle");
const categoryList = document.getElementById("categoryList");
const projectsGrid = document.getElementById("projectsGrid");
const emptyState = document.getElementById("emptyState");
const emptyTitle = document.getElementById("emptyTitle");
const emptyDesc = document.getElementById("emptyDesc");
const resultsCount = document.getElementById("resultsCount");
const quickFilterPills = document.getElementById("quickFilterPills");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");
const emptyResetBtn = document.getElementById("emptyResetBtn");
const paginationBar = document.getElementById("paginationBar");
const marketCanvas = document.getElementById("top");

const secondaryDropdown = document.getElementById("secondaryDropdown");
const secondaryTrigger = document.getElementById("secondaryTrigger");
const secondaryPrefix = document.getElementById("secondaryPrefix");
const secondaryValue = document.getElementById("secondaryValue");
const secondaryMenu = document.getElementById("secondaryMenu");

const sortDropdown = document.getElementById("sortDropdown");
const sortTrigger = document.getElementById("sortTrigger");
const sortValue = document.getElementById("sortValue");
const sortMenu = document.getElementById("sortMenu");

const inlineSearchInput = document.getElementById("inlineSearchInput");
const inlineSearchClear = document.getElementById("inlineSearchClear");
const heroSearchInput = document.getElementById("heroSearchInput");
const heroSearchClear = document.getElementById("heroSearchClear");

const resumeBtn = document.getElementById("resumeBtn");
const toastEl = document.getElementById("toast");

let toastTimer = null;

function notifyParent(payload) {
  if (window.parent && window.parent !== window) {
    window.parent.postMessage(payload, "*");
  }
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("is-show");
  }, 2600);
}

/* Update Contextual Header & Filter Bar per Active Market Tab */
function syncTabChrome() {
  const isProjects = state.marketTab === "projects";

  document.querySelectorAll(".market-tab").forEach((tab) => {
    const active = tab.dataset.marketTab === state.marketTab;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });

  if (isProjects) {
    pageTitle.innerHTML = "用真实项目，<br />把 AI 学成作品";
    pageSubtitle.textContent = "跟随项目引导与 AI 伙伴，在真实业务场景中动手实操，沉淀可展示、可复核、可写进简历的个人成果。";
    inlineSearchInput.placeholder = "搜索项目…";
    heroSearchInput.placeholder = "搜实战项目，例如：电商 Agent、跨境文案、银行智能体…";
    secondaryPrefix.textContent = "难度";
    secondaryValue.textContent = state.projectDifficulty;
    secondaryTrigger.classList.toggle("is-filtered", state.projectDifficulty !== "全部");

    secondaryMenu.innerHTML = [
      { val: "全部", label: "全部难度", dot: "is-all" },
      { val: "初级", label: "初级 · 零基础可上手", dot: "is-beginner" },
      { val: "中级", label: "中级 · 进阶工作流", dot: "is-intermediate" },
      { val: "高级", label: "高级 · 系统架构实战", dot: "is-advanced" }
    ].map((opt) => `
      <button type="button" class="dropdown-option ${state.projectDifficulty === opt.val ? "is-selected" : ""}" data-secondary="${opt.val}">
        <span class="diff-dot ${opt.dot}"></span>
        <span>${opt.label}</span>
      </button>
    `).join("");

    const sortOptions = [
      { val: "featured", label: "精选推荐" },
      { val: "newest", label: "最近上新" },
      { val: "popular", label: "最多报名" }
    ];
    sortValue.textContent = sortOptions.find((s) => s.val === state.projectSort)?.label || "精选推荐";
    sortMenu.innerHTML = sortOptions.map((opt) => `
      <button type="button" class="dropdown-option ${state.projectSort === opt.val ? "is-selected" : ""}" data-sort="${opt.val}">
        ${opt.label}
      </button>
    `).join("");
  } else {
    pageTitle.innerHTML = "跟着一线导师，<br />系统拿下成套实战项目";
    pageSubtitle.textContent = "每位大厂导师的完整实战路径，打包整理成高性价比实战专栏，一套走通从入门到可交付作品集。";
    inlineSearchInput.placeholder = "搜索实战专栏或导师…";
    heroSearchInput.placeholder = "搜实战专栏或导师，例如：许南枝、Agent、打工人入门…";
    secondaryPrefix.textContent = "权益";
    secondaryValue.textContent = state.columnAccess;
    secondaryTrigger.classList.toggle("is-filtered", state.columnAccess !== "全部");

    secondaryMenu.innerHTML = [
      { val: "全部", label: "全部权益", dot: "is-all" },
      { val: "免费", label: "免费实战专栏", dot: "is-beginner" },
      { val: "收费", label: "付费实战专栏", dot: "is-advanced" }
    ].map((opt) => `
      <button type="button" class="dropdown-option ${state.columnAccess === opt.val ? "is-selected" : ""}" data-secondary="${opt.val}">
        <span class="diff-dot ${opt.dot}"></span>
        <span>${opt.label}</span>
      </button>
    `).join("");

    const sortOptions = [
      { val: "featured", label: "精选推荐" },
      { val: "popular", label: "最多在学" },
      { val: "most_projects", label: "项目最多" }
    ];
    sortValue.textContent = sortOptions.find((s) => s.val === state.columnSort)?.label || "精选推荐";
    sortMenu.innerHTML = sortOptions.map((opt) => `
      <button type="button" class="dropdown-option ${state.columnSort === opt.val ? "is-selected" : ""}" data-sort="${opt.val}">
        ${opt.label}
      </button>
    `).join("");
  }

  /* Toggle Project Double-Bezel Resume Card vs Column Physical Folder Resume Card */
  const rc = document.getElementById("resumeCard");
  const rfc = document.getElementById("resumeFolderCard");
  if (rc) rc.hidden = !isProjects;
  if (rfc) rfc.hidden = isProjects;

  renderCategoryPills();
  notifyParent({ type: "market:tabChanged", tab: state.marketTab });
}

function renderCategoryPills() {
  const items = state.marketTab === "projects" ? PROJECT_CATEGORIES : COLUMN_LEVELS;
  const current = state.marketTab === "projects" ? state.projectCategory : state.columnLevel;

  categoryList.innerHTML = items.map((item) => {
    const active = current === item ? "is-active" : "";
    return `
      <button
        type="button"
        role="tab"
        aria-selected="${current === item}"
        class="category-tab ${active}"
        data-category="${item}"
      >${item}</button>
    `;
  }).join("");
}

function parseDurationMins(str) {
  const m = String(str || "").match(/(\d+)/);
  return m ? Number(m[1]) : 60;
}

function renderQuickFilters() {}

function getFilteredProjects() {
  const q = state.query.trim().toLowerCase();
  let list = PROJECTS.filter((p) => {
    const matchCat = state.projectCategory === "全部" || p.category === state.projectCategory;
    const matchDiff = state.projectDifficulty === "全部" || p.difficulty === state.projectDifficulty;
    const matchShort = !state.quickShort || parseDurationMins(p.duration) <= 60;
    const matchProg = !state.quickInProgress || Boolean(p.inProgress);
    const matchQ =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.mentor.toLowerCase().includes(q) ||
      (p.outcome && p.outcome.toLowerCase().includes(q));
    return matchCat && matchDiff && matchShort && matchProg && matchQ;
  });

  if (state.projectSort === "newest") {
    list = [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.id - a.id);
  } else if (state.projectSort === "popular") {
    list = [...list].sort((a, b) => b.enrolled - a.enrolled);
  }
  return list;
}

function getFilteredColumns() {
  const q = state.query.trim().toLowerCase();
  let list = COLUMNS.filter((c) => {
    const matchLevel = state.columnLevel === "全部" || c.level === state.columnLevel;
    const matchAccess = state.columnAccess === "全部" || c.access === state.columnAccess;
    const matchQ =
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.mentorName.toLowerCase().includes(q) ||
      c.mentorBio.toLowerCase().includes(q);
    return matchLevel && matchAccess && matchQ;
  });

  if (state.columnSort === "popular") {
    list = [...list].sort((a, b) => b.learners - a.learners);
  } else if (state.columnSort === "most_projects") {
    list = [...list].sort((a, b) => b.projectCount - a.projectCount);
  }
  return list;
}

function renderPagination(totalItems, pageSize, unitLabel) {
  if (!paginationBar) return;
  if (totalItems === 0) {
    paginationBar.hidden = true;
    paginationBar.innerHTML = "";
    return;
  }

  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  if (state.page > totalPages) state.page = totalPages;
  if (state.page < 1) state.page = 1;

  const pageButtons = Array.from({ length: totalPages }, (_, idx) => {
    const p = idx + 1;
    return `<button type="button" class="page-btn ${p === state.page ? "is-active" : ""}" data-page="${p}" aria-current="${p === state.page ? "page" : "false"}">${p}</button>`;
  }).join("");

  paginationBar.hidden = false;
  paginationBar.innerHTML = `
    <button type="button" class="page-btn" data-page="${state.page - 1}" ${state.page <= 1 ? "disabled" : ""} aria-label="上一页">
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3.5 5.5 8 10 12.5"/></svg>
      <span>上一页</span>
    </button>
    ${pageButtons}
    <button type="button" class="page-btn" data-page="${state.page + 1}" ${state.page >= totalPages ? "disabled" : ""} aria-label="下一页">
      <span>下一页</span>
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5 10.5 8 6 12.5"/></svg>
    </button>
    <span class="page-meta-text">第 ${state.page} / ${totalPages} 页 · 共 ${totalItems} ${unitLabel}</span>
  `;
}

function renderGrid() {
  const isProjects = state.marketTab === "projects";
  projectsGrid.classList.toggle("is-columns-view", !isProjects);

  if (isProjects) {
    renderQuickFilters();
    const list = getFilteredProjects();
    const hasFilters =
      state.projectCategory !== "全部" ||
      state.projectDifficulty !== "全部" ||
      state.quickShort ||
      state.quickInProgress ||
      state.query.trim() !== "";

    resultsCount.textContent = hasFilters
      ? `筛选出 ${list.length} 个实战项目`
      : `共 ${list.length} 个实战项目`;
    resetFiltersBtn.hidden = !hasFilters;

    if (list.length === 0) {
      projectsGrid.innerHTML = "";
      renderPagination(0, PAGE_SIZE.projects, "个项目");
      emptyTitle.textContent = "没有找到匹配的实战项目";
      emptyDesc.textContent = "可以尝试放宽快捷筛选条件，或者切换其他岗位分类看看。";
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    const perPage = PAGE_SIZE.projects;
    const totalPages = Math.max(1, Math.ceil(list.length / perPage));
    if (state.page > totalPages) state.page = totalPages;
    const startIdx = (state.page - 1) * perPage;
    const pageList = list.slice(startIdx, startIdx + perPage);

    projectsGrid.innerHTML = pageList.map((p) => {
      const badgeHtml = p.inProgress
        ? `<span class="cover-tag is-progress"><span class="cover-tag-dot"></span>学习中 · 第1步</span>`
        : p.isNew
          ? `<span class="cover-tag"><span class="cover-tag-dot"></span>最近上新</span>`
          : "";
      const isPlanned = state.plannedIds.has(p.id);

      return `
        <article class="project-card" data-type="project" data-id="${p.id}" tabindex="0" role="button" aria-label="进入项目：${p.title}">
          <div class="project-card-inner">
            <div class="card-visual">
              ${renderCoverVisual(p.art, p.title)}
              ${badgeHtml}
              <button type="button" class="quick-plan-btn ${isPlanned ? "is-planned" : ""}" data-quick-plan="${p.id}" aria-label="${isPlanned ? "已加入专属课表" : "一键加入专属课表"}">
                ${isPlanned ? "✓ 已加课表" : "+ 加课表"}
              </button>
            </div>

            <div class="card-body">
              <h2 class="card-title">${p.title}</h2>
              <div class="card-mentor">
                <span class="mentor-text">${p.mentor}</span>
              </div>
              <p class="card-outcome" title="${p.outcome}">${p.outcome}</p>

              <div class="card-footer">
                <div class="card-meta-left">
                  <span class="card-category">${p.category}</span>
                  <span class="meta-sep">·</span>
                  <span class="card-difficulty">
                    <span class="diff-dot ${DIFFICULTY_DOT[p.difficulty]}"></span>
                    <span>${p.difficulty}</span>
                  </span>
                  <span class="meta-sep">·</span>
                  <span class="card-duration">${p.duration}</span>
                </div>
                <span class="card-enrolled">${p.enrolled}人</span>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join("");
    renderPagination(list.length, PAGE_SIZE.projects, "个项目");
  } else {
    renderQuickFilters();
    const list = getFilteredColumns();
    const hasFilters =
      state.columnLevel !== "全部" ||
      state.columnAccess !== "全部" ||
      state.query.trim() !== "";

    resultsCount.textContent = hasFilters
      ? `筛选出 ${list.length} 套实战专栏`
      : `共 ${list.length} 套导师实战专栏`;
    resetFiltersBtn.hidden = !hasFilters;

    if (list.length === 0) {
      projectsGrid.innerHTML = "";
      renderPagination(0, PAGE_SIZE.columns, "套专栏");
      emptyTitle.textContent = "没有找到匹配的系统专栏";
      emptyDesc.textContent = "可以试试切换「全部」阶段，或清空关键词重新查找。";
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    const perPage = PAGE_SIZE.columns;
    const totalPages = Math.max(1, Math.ceil(list.length / perPage));
    if (state.page > totalPages) state.page = totalPages;
    const startIdx = (state.page - 1) * perPage;
    const pageList = list.slice(startIdx, startIdx + perPage);

    projectsGrid.innerHTML = pageList.map((c) => {
      const isColPlanned = state.plannedColumnIds.has(c.id);
      return `
      <article
        class="folder-card"
        data-type="column"
        data-id="${c.id}"
        tabindex="0"
        role="button"
        aria-label="进入实战专栏：${c.title}"
      >
        <!-- True Physical Soft Folder Architecture (Zero Piercing Lines) -->
        <div class="folder-back" aria-hidden="true"></div>
        <div class="folder-sheet" aria-hidden="true"></div>

        <div class="folder-ear-wrap" aria-hidden="true">
          <div class="folder-ear">
            <span class="folder-ear-dot"></span>
            <span>实战专栏 · ${c.projectCount} 个项目</span>
          </div>
          <svg class="folder-fillet" viewBox="0 0 14 14" fill="none">
            <path d="M0 0C0 8 6 14 14 14H0V0Z" fill="#FFFFFF" />
            <path class="fillet-stroke" d="M0.5 0C0.5 7.5 6.5 13.5 14 13.5" stroke="rgba(37, 35, 53, 0.12)" stroke-width="1" />
          </svg>
        </div>

        <div class="folder-front">
          <div class="card-visual">
            ${renderCoverVisual(c.art, c.title)}
            <span class="cover-access-pill ${c.access === "免费" ? "is-free" : "is-vip"}">${c.access}</span>
            <button type="button" class="quick-plan-btn ${isColPlanned ? "is-planned" : ""}" data-quick-col-plan="${c.id}" aria-label="${isColPlanned ? "整套已加入专属课表" : "整套加入专属课表"}">
              ${isColPlanned ? "✓ 已加课表" : "+ 整套加课表"}
            </button>
          </div>

          <div class="card-body">
            <h2 class="card-title">${c.title}</h2>

            <div class="column-mentor-row">
              <div class="column-mentor-info">
                <span class="column-mentor-name">${c.mentorName}</span>
                <span class="column-mentor-bio">${c.mentorBio}</span>
              </div>
            </div>

            <div class="column-stats-row">
              <span class="column-stat">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M2.5 5.2L8 2.5l5.5 2.7L8 8 2.5 5.2z" />
                  <path d="M2.5 8.2L8 11l5.5-2.8M2.5 11.2L8 14l5.5-2.8" />
                </svg>
                ${c.projectCount} 个项目
              </span>
              <span class="column-stat">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
                  <circle cx="8" cy="8" r="5.5" />
                  <path d="M8 5v3.2l2 1.2" />
                </svg>
                ${c.hours}
              </span>
              <span class="column-stat">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
                  <circle cx="6.2" cy="5.8" r="2.1" />
                  <path d="M2.8 12.8c0-1.9 1.5-3.2 3.4-3.2s3.4 1.3 3.4 3.2" />
                  <circle cx="11.2" cy="6.6" r="1.5" />
                  <path d="M11.2 9.8c1.3 0 2.3.8 2.3 2.4" />
                </svg>
                ${c.learners.toLocaleString()} 人在学
              </span>
            </div>

            <div class="card-footer">
              <div class="card-meta-left">
                <span class="card-difficulty">
                  <span class="diff-dot ${DIFFICULTY_DOT[c.level]}"></span>
                  <span>${c.level}</span>
                </span>
                ${c.isHot ? `<span class="hot-micro-tag">热门</span>` : ""}
              </div>
              <span class="column-link-cta">
                <span>进入专栏</span>
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M3.5 8h9M9 4.5L12.5 8 9 11.5" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </article>
    `;
    }).join("");
    renderPagination(list.length, PAGE_SIZE.columns, "套专栏");
  }

  const cards = projectsGrid.querySelectorAll(".project-card, .folder-card");
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add("is-visible");
    }, Math.min(index * 42, 280));
  });
}

function syncSearch(val) {
  state.query = val;
  state.page = 1;
  if (inlineSearchInput.value !== val) inlineSearchInput.value = val;
  if (heroSearchInput.value !== val) heroSearchInput.value = val;
  inlineSearchClear.hidden = !val;
  heroSearchClear.hidden = !val;
  renderGrid();
}

function resetCurrentFilters() {
  state.query = "";
  state.page = 1;
  inlineSearchInput.value = "";
  heroSearchInput.value = "";
  inlineSearchClear.hidden = true;
  heroSearchClear.hidden = true;

  if (state.marketTab === "projects") {
    state.projectCategory = "全部";
    state.projectDifficulty = "全部";
    state.quickShort = false;
    state.quickInProgress = false;
  } else {
    state.columnLevel = "全部";
    state.columnAccess = "全部";
  }
  syncTabChrome();
  renderGrid();
}

function closeAllDropdowns() {
  [secondaryDropdown, sortDropdown].forEach((dd) => {
    dd.classList.remove("is-open");
    dd.querySelector(".control-pill").setAttribute("aria-expanded", "false");
  });
}

function setupDropdown(dropdownEl, triggerEl, menuEl, onSelect) {
  triggerEl.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = dropdownEl.classList.contains("is-open");
    closeAllDropdowns();
    if (!isOpen) {
      dropdownEl.classList.add("is-open");
      triggerEl.setAttribute("aria-expanded", "true");
    }
  });

  menuEl.addEventListener("click", (e) => {
    const opt = e.target.closest(".dropdown-option");
    if (!opt) return;
    onSelect(opt);
    closeAllDropdowns();
  });
}

/* Events */
document.querySelectorAll(".preview-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const mode = btn.dataset.headerMode;
    state.headerMode = mode;
    document.querySelectorAll(".preview-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
    pageHeader.classList.toggle("is-centered", mode === "centered");
    pageHeader.classList.toggle("is-split", mode === "split");
  });
});

document.querySelectorAll(".market-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.marketTab;
    if (state.marketTab === target) return;
    state.marketTab = target;
    state.page = 1;
    closeAllDropdowns();
    syncTabChrome();
    renderGrid();
  });
});

categoryList.addEventListener("click", (e) => {
  const tab = e.target.closest(".category-tab");
  if (!tab) return;
  state.page = 1;
  if (state.marketTab === "projects") {
    state.projectCategory = tab.dataset.category;
  } else {
    state.columnLevel = tab.dataset.category;
  }
  renderCategoryPills();
  renderGrid();
});

setupDropdown(secondaryDropdown, secondaryTrigger, secondaryMenu, (opt) => {
  const val = opt.dataset.secondary;
  state.page = 1;
  if (state.marketTab === "projects") {
    state.projectDifficulty = val;
  } else {
    state.columnAccess = val;
  }
  syncTabChrome();
  renderGrid();
});

setupDropdown(sortDropdown, sortTrigger, sortMenu, (opt) => {
  const val = opt.dataset.sort;
  state.page = 1;
  if (state.marketTab === "projects") {
    state.projectSort = val;
  } else {
    state.columnSort = val;
  }
  syncTabChrome();
  renderGrid();
});

if (paginationBar) {
  paginationBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".page-btn");
    if (!btn || btn.disabled) return;
    const targetPage = Number(btn.dataset.page);
    if (!Number.isFinite(targetPage) || targetPage === state.page) return;
    state.page = targetPage;
    renderGrid();
    const tabsAnchor = document.querySelector(".market-tabs-bar");
    if (marketCanvas && tabsAnchor) {
      marketCanvas.scrollTo({ top: Math.max(0, tabsAnchor.offsetTop - 16), behavior: "smooth" });
    }
  });
}

document.addEventListener("click", () => {
  closeAllDropdowns();
  notifyParent({ type: "market:interact" });
});

inlineSearchInput.addEventListener("input", (e) => syncSearch(e.target.value));
heroSearchInput.addEventListener("input", (e) => syncSearch(e.target.value));
inlineSearchClear.addEventListener("click", () => syncSearch(""));
heroSearchClear.addEventListener("click", () => syncSearch(""));
resetFiltersBtn.addEventListener("click", resetCurrentFilters);
emptyResetBtn.addEventListener("click", resetCurrentFilters);

function openProjectDirect(projectId) {
  const p = PROJECTS.find((item) => item.id === Number(projectId)) || PROJECTS.find((item) => item.id === 7);
  if (!p) return;
  const mode = p.inProgress ? "learning" : "unenrolled";
  if (window.parent && window.parent !== window) {
    notifyParent({
      type: "market:openProject",
      id: p.id,
      mode,
      project: {
        id: p.id,
        title: p.title,
        category: p.category,
        difficulty: p.difficulty,
        duration: p.duration,
        outcome: p.outcome,
        mentor: p.mentor,
        cover: COVER_IMAGES[p.art] || "",
        steps: p.steps || [],
        isPlanned: state.plannedIds.has(p.id)
      }
    });
  } else {
    window.location.href = "./project-bank.html?mode=" + mode;
  }
}

if (quickFilterPills) {
  quickFilterPills.addEventListener("click", (e) => {
    const pill = e.target.closest("[data-qf]");
    if (!pill) return;
    const key = pill.dataset.qf;
    if (key === "beginner") {
      state.projectDifficulty = state.projectDifficulty === "初级" ? "全部" : "初级";
      syncTabChrome();
    } else if (key === "short") {
      state.quickShort = !state.quickShort;
    } else if (key === "inprogress") {
      state.quickInProgress = !state.quickInProgress;
    }
    state.page = 1;
    renderGrid();
  });
}

/* ==================== Lightweight 3-Option Schedule Placement Modal ==================== */
const planModalBackdrop = document.getElementById("planModalBackdrop");
const planModalKicker = document.getElementById("planModalKicker");
const planModalTitle = document.getElementById("planModalTitle");
const planModalSub = document.getElementById("planModalSub");
const planPosList = document.getElementById("planPosList");
const planBundleNote = document.getElementById("planBundleNote");
const planRemoveBtn = document.getElementById("planRemoveBtn");
const planConfirmBtn = document.getElementById("planConfirmBtn");

function openPlanModal(kind, id) {
  const isCol = kind === "column";
  const item = isCol
    ? COLUMNS.find((x) => x.id === Number(id))
    : PROJECTS.find((x) => x.id === Number(id));
  if (!item) return;

  const key = `${kind}:${item.id}`;
  const alreadyPlanned = isCol ? state.plannedColumnIds.has(item.id) : state.plannedIds.has(item.id);
  const defaultPos = state.planPositions[key] || (isCol ? "next" : "end");

  state.planModal = { open: true, kind, id: item.id, selectedPos: defaultPos };

  planModalKicker.textContent = isCol ? "整套实战专栏排入课表" : "加入专属课表";
  planModalTitle.textContent = item.title;

  if (isCol) {
    const skipped = item.projectCount >= 8 ? 1 : 0;
    const rem = item.projectCount - skipped;
    planModalSub.textContent = `整套共 ${item.projectCount} 个项目（${item.hours}），按导师推荐顺序整组排入`;
    planBundleNote.hidden = false;
    planBundleNote.textContent = skipped
      ? `✓ 自动去重：检测到专栏内有 ${skipped} 个你已学完的项目，将自动跳过并按序排入剩余 ${rem} 个项目，不打乱历史进度。`
      : `✓ 整组有序排入：保持专栏内 ${item.projectCount} 个项目的先后依赖顺序，已完成记录不受影响。`;
  } else {
    planModalSub.textContent = `单个实战项目 · ${item.duration} · ${item.category} · ${item.difficulty}`;
    planBundleNote.hidden = true;
  }

  planRemoveBtn.hidden = !alreadyPlanned;
  planConfirmBtn.textContent = alreadyPlanned ? "更新排期位置" : "确认加入课表";
  renderPlanPosOptions();
  planModalBackdrop.hidden = false;
}

function renderPlanPosOptions() {
  const { kind, selectedPos } = state.planModal;
  const isBundle = kind === "column";
  const recKey = isBundle ? "next" : "end";
  const options = [
    {
      id: "now",
      title: "立刻开始（插到最前）",
      desc: "今天（12月3日）就开始学，当前未学计划自动顺延"
    },
    {
      id: "next",
      title: "紧接当前项目学",
      desc: "先把《盯盘太累》学完，12月4日起紧接着学它"
    },
    {
      id: "end",
      title: "排到课表末尾",
      desc: "不打乱现有排期，12月10日起接在当前路线最后"
    }
  ];
  planPosList.innerHTML = options.map((opt) => `
    <button type="button" class="plan-pos-opt ${selectedPos === opt.id ? "is-selected" : ""}" data-plan-pos="${opt.id}" role="radio" aria-checked="${selectedPos === opt.id}">
      <span class="plan-radio-dot" aria-hidden="true"></span>
      <span class="plan-pos-copy">
        <b>${opt.title}${opt.id === recKey ? '<span class="plan-rec-tag">推荐</span>' : ""}</b>
        <span>${opt.desc}</span>
      </span>
    </button>
  `).join("");
}

function closePlanModal() {
  state.planModal.open = false;
  if (planModalBackdrop) planModalBackdrop.hidden = true;
}

function openColumnDirect(colId, opts = {}) {
  const c = COLUMNS.find((x) => x.id === Number(colId));
  const isUnlocked = c && (c.access === "免费" || state.purchasedColumnIds.has(c.id));
  const mode = opts.openCheckout ? "preview" : isUnlocked ? "enrolled" : "preview";
  const colData = c ? {
    id: c.id,
    title: c.title,
    mentorName: c.mentorName,
    mentorBio: c.mentorBio,
    projectCount: c.projectCount,
    hours: c.hours,
    learners: c.learners,
    level: c.level,
    price: c.price || "49.90",
    originalPrice: c.originalPrice || "149.00",
    summary: c.summary
  } : null;
  if (window.parent && window.parent !== window) {
    notifyParent({ type: "market:openColumn", id: Number(colId), mode, openCheckout: Boolean(opts.openCheckout), column: colData });
  } else {
    window.location.href = "./column-detail.html?mode=preview&from=columns";
  }
}

if (planModalBackdrop) {
  planModalBackdrop.addEventListener("click", (e) => {
    e.stopPropagation();
    if (e.target === planModalBackdrop || e.target.id === "planModalClose" || e.target.id === "planCancelBtn") {
      closePlanModal();
      return;
    }
    const optBtn = e.target.closest("[data-plan-pos]");
    if (optBtn) {
      state.planModal.selectedPos = optBtn.dataset.planPos;
      renderPlanPosOptions();
      return;
    }
    if (e.target.id === "planGoScheduleBtn") {
      closePlanModal();
      notifyParent({ type: "market:navigate", page: "plan" });
      return;
    }
    if (e.target.id === "planRemoveBtn") {
      const { kind, id } = state.planModal;
      if (kind === "column") state.plannedColumnIds.delete(id);
      else state.plannedIds.delete(id);
      delete state.planPositions[`${kind}:${id}`];
      closePlanModal();
      renderGrid();
      showToast("已从专属课表移出");
      return;
    }
    if (e.target.id === "planConfirmBtn") {
      const { kind, id, selectedPos } = state.planModal;
      const posLabel = selectedPos === "now" ? "今天（12月3日）插队开始" : selectedPos === "next" ? "紧接当前项目（12月4日起）" : "课表末尾（12月10日起）";
      if (kind === "column") state.plannedColumnIds.add(id);
      else state.plannedIds.add(id);
      state.planPositions[`${kind}:${id}`] = selectedPos;
      closePlanModal();
      renderGrid();
      showToast(`已排入专属课表：${posLabel}`);
    }
  });
}

projectsGrid.addEventListener("click", (e) => {
  const quickPlan = e.target.closest("[data-quick-plan]");
  if (quickPlan) {
    e.stopPropagation();
    openPlanModal("project", Number(quickPlan.dataset.quickPlan));
    return;
  }

  const quickColPlan = e.target.closest("[data-quick-col-plan]");
  if (quickColPlan) {
    e.stopPropagation();
    const colId = Number(quickColPlan.dataset.quickColPlan);
    const col = COLUMNS.find((x) => x.id === colId);
    if (col && col.access === "收费" && !state.purchasedColumnIds.has(col.id)) {
      openColumnDirect(colId, { openCheckout: true });
      return;
    }
    openPlanModal("column", colId);
    return;
  }

  const card = e.target.closest(".project-card, .folder-card");
  if (!card) return;
  if (card.dataset.type === "project") {
    openProjectDirect(Number(card.dataset.id));
    return;
  }
  openColumnDirect(Number(card.dataset.id));
});

projectsGrid.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    const card = e.target.closest(".project-card, .folder-card");
    if (!card) return;
    e.preventDefault();
    if (card.dataset.type === "project") {
      openProjectDirect(Number(card.dataset.id));
      return;
    }
    openColumnDirect(Number(card.dataset.id));
  }
});

function openResumeBankProject() {
  if (state.marketTab === "columns") {
    if (window.parent && window.parent !== window) {
      notifyParent({ type: "market:openColumn", id: 101, mode: "enrolled" });
    } else {
      window.location.href = "./column-detail.html?mode=enrolled&from=columns";
    }
    return;
  }
  if (window.parent && window.parent !== window) {
    notifyParent({ type: "market:openProject", id: "bank", mode: "learning" });
  } else {
    window.location.href = "./project-bank.html?mode=learning";
  }
}

resumeBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  openResumeBankProject();
});

const resumeCard = document.getElementById("resumeCard");
if (resumeCard) {
  resumeCard.addEventListener("click", openResumeBankProject);
  resumeCard.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openResumeBankProject();
    }
  });
}

function openResumeColumn() {
  if (window.parent && window.parent !== window) {
    notifyParent({ type: "market:openColumn", id: 101, mode: "enrolled" });
  } else {
    window.location.href = "./column-detail.html?mode=enrolled&from=columns";
  }
}

const resumeFolderCard = document.getElementById("resumeFolderCard");
const resumeFolderBtn = document.getElementById("resumeFolderBtn");
if (resumeFolderBtn) {
  resumeFolderBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openResumeColumn();
  });
}
if (resumeFolderCard) {
  resumeFolderCard.addEventListener("click", openResumeColumn);
  resumeFolderCard.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openResumeColumn();
    }
  });
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closePlanModal();
    closeAllDropdowns();
  }
});

/* ==========================================================================
   Right-Side AI Q&A Rail (Expanded by Default) + Collapsible Draggable Mascot
   ========================================================================== */
(function initMarketAICompanion() {
  const layout = document.getElementById("marketLayout");
  const aiRail = document.getElementById("aiRail");
  const collapseBtn = document.getElementById("aiCollapseBtn");
  const mascot = document.getElementById("mascotFloat");
  const goStepBtn = document.getElementById("aiGoStepBtn");
  const openDetailBtn = document.getElementById("aiOpenDetailBtn");
  const historyBtn = document.getElementById("aiHistoryBtn");
  const newChatBtn = document.getElementById("aiNewChatBtn");
  const chatForm = document.getElementById("aiChatForm");
  const chatInput = document.getElementById("aiChatInput");
  const chatBody = document.getElementById("aiChatBody");
  const msgList = document.getElementById("aiMsgList");

  if (!layout || !aiRail || !mascot) return;

  const STORAGE_POS_KEY = "nai-market-mascot-pos-v1";
  let isOpen = window.innerWidth > 920;

  function clampMascotTo(x, y) {
    const w = mascot.offsetWidth || 96;
    const h = mascot.offsetHeight || 102;
    const pad = 8;
    const maxX = Math.max(pad, window.innerWidth - w - pad);
    const maxY = Math.max(pad, window.innerHeight - h - pad);
    mascot.style.left = `${Math.max(pad, Math.min(x, maxX))}px`;
    mascot.style.top = `${Math.max(pad, Math.min(y, maxY))}px`;
    mascot.style.right = "auto";
    mascot.style.bottom = "auto";
  }

  function restoreMascotPosition() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_POS_KEY) || "null");
      if (saved && Number.isFinite(saved.x) && Number.isFinite(saved.y)) {
        clampMascotTo(saved.x, saved.y);
        return;
      }
    } catch (e) {}
    mascot.style.left = "";
    mascot.style.top = "";
    mascot.style.right = "";
    mascot.style.bottom = "";
  }

  function saveMascotPosition() {
    const rect = mascot.getBoundingClientRect();
    try {
      localStorage.setItem(STORAGE_POS_KEY, JSON.stringify({ x: Math.round(rect.left), y: Math.round(rect.top) }));
    } catch (e) {}
  }

  function setPanelOpen(open) {
    isOpen = open;
    layout.classList.toggle("is-ai-open", open);
    mascot.hidden = open;
    if (!open) {
      requestAnimationFrame(() => restoreMascotPosition());
    }
  }

  setPanelOpen(isOpen);

  collapseBtn.addEventListener("click", () => {
    setPanelOpen(false);
    showToast("小奈已收起为吉祥物，按住可自由拖动，点击即可重新展开");
  });

  /* Free Dragging + Click-to-Expand on Mascot (Matches Homepage Feel) */
  let dragState = null;

  mascot.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    const rect = mascot.getBoundingClientRect();
    dragState = {
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      dx: e.clientX - rect.left,
      dy: e.clientY - rect.top,
      moved: false
    };
    mascot.setPointerCapture(e.pointerId);
    e.preventDefault();
  });

  mascot.addEventListener("pointermove", (e) => {
    if (!dragState || e.pointerId !== dragState.id) return;
    const dist = Math.hypot(e.clientX - dragState.startX, e.clientY - dragState.startY);
    if (!dragState.moved && dist >= 6) {
      dragState.moved = true;
      mascot.classList.add("is-dragging");
    }
    if (dragState.moved) {
      clampMascotTo(e.clientX - dragState.dx, e.clientY - dragState.dy);
    }
  });

  function finishMascotPointer(e, cancelled) {
    if (!dragState || e.pointerId !== dragState.id) return;
    const wasDrag = dragState.moved;
    dragState = null;
    mascot.classList.remove("is-dragging");
    if (wasDrag) {
      saveMascotPosition();
    } else if (!cancelled) {
      setPanelOpen(true);
    }
  }

  mascot.addEventListener("pointerup", (e) => finishMascotPointer(e, false));
  mascot.addEventListener("pointercancel", (e) => finishMascotPointer(e, true));

  mascot.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setPanelOpen(true);
      return;
    }
    const delta = e.shiftKey ? 2 : 12;
    const steps = { ArrowLeft: [-delta, 0], ArrowRight: [delta, 0], ArrowUp: [0, -delta], ArrowDown: [0, delta] };
    const step = steps[e.key];
    if (!step) return;
    const rect = mascot.getBoundingClientRect();
    clampMascotTo(rect.left + step[0], rect.top + step[1]);
    saveMascotPosition();
    e.preventDefault();
  });

  window.addEventListener("resize", () => {
    if (!mascot.hidden && mascot.style.left) {
      const rect = mascot.getBoundingClientRect();
      clampMascotTo(rect.left, rect.top);
    }
  });

  /* Next-Step Card Actions */
  goStepBtn.addEventListener("click", openResumeBankProject);
  openDetailBtn.addEventListener("click", () => openDrawer("project", 7));

  historyBtn.addEventListener("click", () => {
    showToast("已为你保留最近 3 条选课与实操咨询记录");
  });

  function nowTimeLabel() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[ch]));
  }

  function buildReply(promptText) {
    const q = promptText.toLowerCase();
    if (q.includes("专栏") || q.includes("系统") || q.includes("路径")) {
      return {
        text: "如果你想按系统路径循序渐进，优先推荐这两套高口碑专栏，免费和收费我都挑出来了：",
        recs: [
          { type: "column", id: 103, label: "打工人 AI 入门实战路径（免费 · 8 项目）" },
          { type: "column", id: 101, label: "AI 产品设计思维与案例复盘（9 项目）" }
        ]
      };
    }
    if (q.includes("电商") || q.includes("跨境") || q.includes("文案") || q.includes("商品")) {
      return {
        text: "电商与跨境方向目前最适合上手的两个实操项目和一个完整专栏：",
        recs: [
          { type: "project", id: 1, label: "一看就想点：搭一个上架文案 Agent" },
          { type: "project", id: 5, label: "图片替你卖货：电商宣传图实战" },
          { type: "column", id: 104, label: "跨境电商 AI 增长全链路专栏" }
        ]
      };
    }
    if (q.includes("金融") || q.includes("银行") || q.includes("股票") || q.includes("安全")) {
      return {
        text: "金融合规与智能体方向，建议先完成你当前在学的银行智能体项目：",
        recs: [
          { type: "project", id: 7, label: "银行智能体：给 AI 柜员上三道锁" },
          { type: "column", id: 105, label: "金融合规与企业级智能体安全路径" }
        ]
      };
    }
    return {
      text: "零基础入门建议从 35 分钟能做出可展示作品的轻量实战开始，推荐直接点开下面任意一个：",
      recs: [
        { type: "project", id: 4, label: "Codex入门篇：同一个脑子，不同身体？" },
        { type: "project", id: 8, label: "周报与会议纪要自动沉淀套件" },
        { type: "column", id: 103, label: "打工人 AI 入门实战路径（免费专栏）" }
      ]
    };
  }

  function sendUserPrompt(text) {
    const clean = text.trim();
    if (!clean) return;

    const userMsg = document.createElement("div");
    userMsg.className = "ai-msg is-user";
    userMsg.innerHTML = `<div class="ai-bubble">${escapeHtml(clean)}</div>`;
    msgList.appendChild(userMsg);

    const reply = buildReply(clean);
    const botMsg = document.createElement("div");
    botMsg.className = "ai-msg is-bot";
    botMsg.innerHTML = `
      <span class="ai-msg-avatar"><img src="./assets/mascot-xiaonai.png" alt="小奈" /></span>
      <div class="ai-msg-content">
        <div class="ai-msg-meta"><strong>小奈</strong><span>${nowTimeLabel()}</span></div>
        <div class="ai-bubble">
          <div>${reply.text}</div>
          <div class="ai-rec-list">
            ${reply.recs.map((r) => `
              <button type="button" class="ai-rec-link" data-rec-type="${r.type}" data-rec-id="${r.id}">
                <span>${r.label}</span>
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 3.5 10 8l-4.5 4.5"/></svg>
              </button>
            `).join("")}
          </div>
        </div>
      </div>
    `;
    msgList.appendChild(botMsg);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = chatInput.value;
    chatInput.value = "";
    sendUserPrompt(val);
  });

  msgList.addEventListener("click", (e) => {
    const chip = e.target.closest(".ai-chip");
    if (chip) {
      sendUserPrompt(chip.dataset.prompt || chip.textContent);
      return;
    }
    const rec = e.target.closest(".ai-rec-link");
    if (rec) {
      if (rec.dataset.recType === "project") {
        openProjectDirect(Number(rec.dataset.recId));
      } else {
        openColumnDirect(Number(rec.dataset.recId));
      }
    }
  });

  newChatBtn.addEventListener("click", () => {
    msgList.innerHTML = `
      <div class="ai-msg is-bot">
        <span class="ai-msg-avatar"><img src="./assets/mascot-xiaonai.png" alt="小奈" /></span>
        <div class="ai-msg-content">
          <div class="ai-msg-meta"><strong>小奈</strong><span>${nowTimeLabel()}</span></div>
          <div class="ai-bubble">已开启新对话～告诉我你想学的方向、岗位或当前基础，我来帮你挑最合适的项目。</div>
          <div class="ai-quick-chips">
            <button type="button" class="ai-chip" data-prompt="零基础想入门 AI 推荐什么项目？">零基础入门</button>
            <button type="button" class="ai-chip" data-prompt="想学跨境电商 AI 怎么选？">跨境电商</button>
            <button type="button" class="ai-chip" data-prompt="有哪些值得看的系统专栏？">推荐专栏</button>
          </div>
        </div>
      </div>
    `;
    chatBody.scrollTop = 0;
    showToast("已新建与小奈的对话");
  });
})();

/* Listen for Tab Control Messages from Outer 奈势 AI Shell */
window.addEventListener("message", (event) => {
  const data = event.data;
  if (!data || typeof data !== "object") return;
  if (data.type === "market:selectTab" && (data.tab === "projects" || data.tab === "columns")) {
    if (state.marketTab !== data.tab) {
      state.marketTab = data.tab;
      closeAllDropdowns();
      syncTabChrome();
      renderGrid();
    }
  }
  if (data.type === "market:columnPurchased" && data.id) {
    state.purchasedColumnIds.add(Number(data.id));
    if (data.planned) state.plannedColumnIds.add(Number(data.id));
    renderGrid();
  }
  if (data.type === "market:projectPlanChanged" && data.id) {
    const pid = Number(data.id);
    if (data.planned) {
      state.plannedIds.add(pid);
      if (data.pos) state.planPositions[`project:${pid}`] = data.pos;
    } else {
      state.plannedIds.delete(pid);
      delete state.planPositions[`project:${pid}`];
    }
    renderGrid();
  }
});

/* Initial Render */
document.getElementById("projectsTabCount").textContent = PROJECTS.length;
document.getElementById("columnsTabCount").textContent = COLUMNS.length;
syncTabChrome();
renderGrid();
notifyParent({ type: "market:ready" });
