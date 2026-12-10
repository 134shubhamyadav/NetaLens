/**
 * Official Election Commission of India / Wikipedia Party Logos & Election Symbols
 * Cached locally under /public/images/parties/ for instantaneous, zero-broken-image rendering.
 */
export const PARTY_LOGO_BY_SLUG: Record<string, string> = {
  bjp: '/images/parties/bjp.png',
  inc: '/images/parties/inc.png',
  aap: '/images/parties/aap.png',
  cpim: '/images/parties/cpim.png',
  bsp: '/images/parties/bsp.png',
  npp: '/images/parties/npp.png',
  tmc: '/images/parties/tmc.png',
  aitc: '/images/parties/tmc.png',
  dmk: '/images/parties/dmk.png',
  aiadmk: '/images/parties/aiadmk.png',
  sp: '/images/parties/sp.png',
  tdp: '/images/parties/tdp.png',
  jsp: '/images/parties/jsp.png',
  ysrcp: '/images/parties/ysrcp.jpg',
  brs: '/images/parties/brs.png',
  aimim: '/images/parties/aimim.png',
  jdu: '/images/parties/jdu.png',
  rjd: '/images/parties/rjd.png',
  ljprv: '/images/parties/ljprv.jpg',
  'ss-ubt': '/images/parties/ss-ubt.png',
  shs: '/images/parties/shs.png',
  ncp: '/images/parties/ncp.png',
  'ncp-sp': '/images/parties/ncp-sp.png',
  bjd: '/images/parties/bjd.png',
  jmm: '/images/parties/jmm.png',
  jds: '/images/parties/jds.png',
  sad: '/images/parties/sad.png',
  jknc: '/images/parties/jknc.png',
  jkpdp: '/images/parties/jkpdp.png',
  zpm: '/images/parties/zpm.jpg',
  ndpp: '/images/parties/ndpp.png',
  skm: '/images/parties/skm.png',
  ainrc: '/images/parties/ainrc.png',
  aspa: '/images/parties/aspa.webp',
  vpp: '/images/parties/vpp.jpg',
  tvk: '/images/parties/tvk.png',
  rpia: '/images/parties/rpia.png'
};

const ABBR_TO_SLUG: Record<string, string> = {
  BJP: 'bjp',
  INC: 'inc',
  AAP: 'aap',
  CPIM: 'cpim',
  CPM: 'cpim',
  BSP: 'bsp',
  NPP: 'npp',
  NPEP: 'npp',
  TMC: 'tmc',
  AITC: 'tmc',
  DMK: 'dmk',
  AIADMK: 'aiadmk',
  ADMK: 'aiadmk',
  SP: 'sp',
  TDP: 'tdp',
  JSP: 'jsp',
  YSRCP: 'ysrcp',
  BRS: 'brs',
  TRS: 'brs',
  AIMIM: 'aimim',
  JDU: 'jdu',
  RJD: 'rjd',
  LJPRV: 'ljprv',
  SSUBT: 'ss-ubt',
  SHSUBT: 'ss-ubt',
  SHS: 'shs',
  SS: 'shs',
  NCP: 'ncp',
  NCPSP: 'ncp-sp',
  BJD: 'bjd',
  JMM: 'jmm',
  JDS: 'jds',
  SAD: 'sad',
  JKNC: 'jknc',
  NC: 'jknc',
  JKPDP: 'jkpdp',
  PDP: 'jkpdp',
  ZPM: 'zpm',
  NDPP: 'ndpp',
  SKM: 'skm',
  AINRC: 'ainrc',
  ASPKR: 'aspa',
  ASPA: 'aspa',
  VPP: 'vpp',
  TVK: 'tvk',
  RPIA: 'rpia'
};

export function getPartyLogoUrl(partyAbbreviation?: string, partySlug?: string): string | null {
  if (partySlug) {
    const bySlug = PARTY_LOGO_BY_SLUG[partySlug.toLowerCase()];
    if (bySlug) return bySlug;
  }
  if (!partyAbbreviation) return null;
  const norm = partyAbbreviation.toUpperCase().replace(/[^A-Z0-9]/g, '');
  const mappedSlug = ABBR_TO_SLUG[norm];
  if (mappedSlug && PARTY_LOGO_BY_SLUG[mappedSlug]) {
    return PARTY_LOGO_BY_SLUG[mappedSlug];
  }
  return null;
}
