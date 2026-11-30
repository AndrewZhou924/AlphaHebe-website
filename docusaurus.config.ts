import type * as Preset from '@docusaurus/preset-classic';
import type {Config} from '@docusaurus/types';
const config: Config = {
 title:'AlphaHebe', tagline:'Agent harness and model optimization from task feedback.',
 url:process.env.SITE_URL || 'http://localhost:3000', baseUrl:'/', favicon:'img/brand/green-h-logo-transparent.png',
 onBrokenLinks:'throw', presets:[['classic',{docs:false,blog:false}]],
 themeConfig:{colorMode:{defaultMode:'light',disableSwitch:true},navbar:{title:'AlphaHebe',items:[]},prism:{additionalLanguages:['bash','python']}} satisfies Preset.ThemeConfig,
};
export default config;
