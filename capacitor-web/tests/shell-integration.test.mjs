import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const project = fileURLToPath(new URL('..', import.meta.url));
const result = await build({
  absWorkingDir: project,
  stdin: { loader: 'tsx', resolveDir: project, contents: `
    import { renderToStaticMarkup } from 'react-dom/server';
    import { HeaderActions } from './src/app/HeaderActions';
    import { appTexts } from './src/app/texts';
    import { ProcedureGuide } from './src/procedure/ProcedureGuide';
    export {schedulerCopy,taskCopy} from './src/scheduler/copy';
    const noop = () => {};
    const profile = <button aria-label="profile-test">Profile</button>;
    export const header = language => renderToStaticMarkup(<HeaderActions texts={appTexts(language)} languageName={language}
      overviewOpen={false} onOverview={noop} onLanguage={noop} onHelp={noop} showOperator={true}
      operatorOpen={false} onOperator={noop} onCloseOperator={noop} operatorPanel={null} accessory={profile} />);
    export const guide = (language,first=false) => {
      const previous=globalThis.localStorage;
      globalThis.localStorage={getItem:key=>key.includes('.intro.')||key.includes('.tour.')?(first?null:'1'):null,setItem:()=>{}};
      try{return renderToStaticMarkup(<ProcedureGuide language={language} onBack={noop} headerAccessory={profile} />);}
      finally{globalThis.localStorage=previous;}
    };
  ` },
  bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic', write: false,
  external: ['react', 'react-dom/server', 'react/jsx-runtime'], loader: { '.css': 'empty' },
  define: { 'import.meta.env.BASE_URL': '"/"' },
});
const mod = { exports: {} };
new Function('require', 'module', 'exports', result.outputFiles[0].text)(require, mod, mod.exports);

test('issue 23 header keeps overview and grouped settings alongside the PR 27 profile action', () => {
  for (const language of ['ko', 'en', 'fr', 'ru', 'ar', 'fa']) {
    const html = mod.exports.header(language);
    assert.match(html, /class="overview-trigger"/);
    assert.match(html, /class="settings-menu"/);
    assert.match(html, /aria-label="profile-test"/);
    assert.equal((html.match(/settings-action /g) ?? []).length, 3);
  }
});

test('the native scheduler lands on appointments, retains profile and help, and separates preparation', () => {
  for (const language of ['ko', 'en', 'fr', 'ru', 'ar', 'fa']) {
    const html = mod.exports.guide(language);
    assert.match(html, /id="sw-tab-agenda"[^>]*aria-selected="true"/);
    assert.match(html, /id="sw-tab-preparation"[^>]*aria-selected="false"/);
    assert.doesNotMatch(html, /<iframe/);
    assert.match(html, /class="dari-screen-actions"/);
    assert.match(html, /aria-label="profile-test"/);
    assert.match(html, /sw-help/);
    assert.ok(html.includes(`dir="${['ar', 'fa'].includes(language) ? 'rtl' : 'ltr'}"`));
  }
});

test('first-visit introduction has an explicit start action in all six languages',()=>{
 for(const language of ['ko','en','fr','ru','ar','fa']){
  const html=mod.exports.guide(language,true);
  assert.match(html,/sw-intro-title/);assert.match(html,/sw-intro-start/);
  assert.doesNotMatch(html,/sw-event-summary/);
 }
});

test('scheduler labels and task instructions are complete for all six supported languages',()=>{
 const keys=Object.keys(mod.exports.schedulerCopy('ko')).sort();
 for(const language of ['ko','en','fr','ru','ar','fa']){
  const copy=mod.exports.schedulerCopy(language);assert.deepEqual(Object.keys(copy).sort(),keys);
  for(const value of Object.values(copy)){assert.ok(value.trim());if(language!=='ko')assert.doesNotMatch(value,/[가-힣]/);}
  for(const task of ['basic','story','remaining','identity','photo','evidence','coi','office','print','sign','pack','receipt','notice','submitted','language','record']){
   const [title,body]=mod.exports.taskCopy(language,task);assert.ok(title&&body,language+'/'+task);if(language!=='ko')assert.doesNotMatch(title+body,/[가-힣]/);
  }
 }
});
