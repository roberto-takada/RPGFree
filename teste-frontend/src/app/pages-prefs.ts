import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Ui, Accent } from './ui';
import { Banner, Icon, PageHeader, MasterField } from './shared';
import { TPipe } from './i18n';
import TOK from './tokens.json';
import { contrast } from './color';

const PRESETS: { n: string; d: string; l: string }[] = [
  { n: 'Âmbar (padrão do 01)', d: '#E8A93A', l: '#8A4F00' }, { n: 'Bronze', d: '#D8B25A', l: '#7A5C00' },
  { n: 'Jade arcano', d: '#3FCFA6', l: '#0B7A5C' }, { n: 'Carmesim', d: '#F27685', l: '#A3243B' }, { n: 'Ciano rúnico', d: '#45C8DC', l: '#0A6E82' },
];

@Component({
  selector: 'page-aparencia', imports: [PageHeader, Banner, Icon, TPipe, MasterField],
  template: `
    <app-page-header [title]="'prefs.title' | t" kicker="Conta · pós-MVP (RN-126)" sub="Escolha estilo, tema, navegação e cor. O sistema garante legibilidade e papéis distinguíveis.">
      <button class="btn" (click)="reset()">{{ 'btn.restore' | t }}</button></app-page-header>
    <div class="grid gap-4" [class]="ui.lay() === 'desktop' ? 'grid-cols-[1fr_420px]' : ''">
      <div class="grid gap-4">
        <fieldset class="card p-5"><legend class="px-1 text-lg font-semibold">{{ 'prefs.concept' | t }}</legend>
          <div class="mt-2 grid gap-3" [class]="ui.lay() === 'phone' ? '' : 'grid-cols-3'">
            @for (c of concepts; track c[0]) { <label class="card cursor-pointer p-4" [class.!border-accent]="ui.concept() === c[0]"><input type="radio" name="c" class="mr-2 h-5 w-5 align-middle" [checked]="ui.concept() === c[0]" (change)="ui.concept.set($any(c[0]))" />
              <b>{{ c[1] }}</b><p class="mt-1 text-sm text-mute">{{ c[2] }}</p></label> }</div></fieldset>
        <fieldset class="card p-5"><legend class="px-1 text-lg font-semibold">{{ 'prefs.theme' | t }}</legend>
          <div class="mt-2 flex flex-wrap gap-3">@for (t of themes; track t[0]) { <label class="flex min-h-[44px] items-center gap-2"><input type="radio" name="t" class="h-5 w-5" [checked]="ui.themePref() === t[0]" (change)="ui.themePref.set($any(t[0]))" />{{ t[1] | t }}</label> }</div>
          <p class="mt-2 text-xs text-mute">“Do navegador” segue o claro/escuro do seu navegador.</p></fieldset>
        <fieldset class="card p-5"><legend class="px-1 text-lg font-semibold">{{ 'prefs.nav' | t }}</legend>
          <div class="mt-2 flex flex-wrap gap-3">@for (n of navs; track n[0]) { <label class="flex min-h-[44px] items-center gap-2"><input type="radio" name="n" class="h-5 w-5" [checked]="ui.navPref() === n[0]" (change)="ui.navPref.set($any(n[0]))" />{{ n[1] | t }}</label> }</div></fieldset>
        <section class="card p-5"><h2 class="text-lg font-semibold">{{ 'prefs.colors' | t }}</h2>
          <div class="mt-3 flex flex-wrap gap-2">@for (p of presets; track p.n) { <button class="btn" (click)="pick(p.d, p.n, p.l)" [attr.aria-pressed]="ui.accent()?.name === p.n"><span class="h-4 w-4 rounded-chip border border-ctl" [style.background]="ui.theme() === 'dark' ? p.d : p.l"></span>{{ p.n }}</button> }</div>
          <div class="mt-4 flex flex-wrap items-center gap-3"><label class="flex items-center gap-2 font-semibold">Cor própria <input type="color" class="h-11 w-14 cursor-pointer rounded-ctl border border-ctl bg-field" [value]="custom()" (input)="custom.set($any($event.target).value.toUpperCase())" /></label>
            <span class="font-mono text-sm">{{ custom() }}</span></div>
          <table class="mt-4 w-full text-sm"><caption class="sr-only-x">Contraste da cor escolhida</caption><thead><tr class="label-caps text-left"><th>Tema</th><th>Original</th><th>Aplicado</th><th>Resultado</th></tr></thead>
            <tbody>@for (r of report(); track r.t) { <tr class="border-t border-line"><td class="py-2">{{ r.t }}</td><td class="font-mono">{{ r.raw.toFixed(2) }}:1</td><td class="font-mono">{{ r.fix.toFixed(2) }}:1</td>
              <td><span class="inline-flex items-center gap-1 font-semibold" [class]="r.raw >= 4.5 ? 'text-ok' : 'text-warn'"><app-icon [name]="r.raw >= 4.5 ? 'check' : 'warn'" [size]="16" />{{ r.raw >= 4.5 ? 'Passa' : 'Ajustada' }}</span></td></tr> }</tbody></table>
          @if (derived().adjusted) { <div class="mt-3"><app-banner kind="warn">A cor tinha contraste abaixo de 4,5:1 em algum tema. O sistema usou o tom mais próximo que passa (<span class="font-mono">{{ derived().dark }}</span> no escuro, <span class="font-mono">{{ derived().light }}</span> no claro).</app-banner></div> }
          @if (conflicts().length) { <div class="mt-3"><app-banner kind="warn">Esta cor é parecida com o papel de <b>{{ conflicts().join(', ') }}</b>. Papéis reservados precisam continuar distintos.
            <label class="mt-2 flex items-center gap-2"><input type="checkbox" class="h-5 w-5" [checked]="ack()" (change)="ack.set($any($event.target).checked)" />Entendo e quero usar mesmo assim</label></app-banner></div> }
          <div class="mt-4 flex gap-2"><button class="btn btn-primary" [disabled]="conflicts().length > 0 && !ack()" (click)="apply()">Aplicar cor</button>@if (applied()) { <span class="self-center text-sm text-ok" role="status">Aplicada.</span> }</div>
        </section>
      </div>
      <aside class="grid h-fit gap-3"><section class="card p-5" aria-label="Pré-visualização"><p class="label-caps mb-2">Pré-visualização</p>
        <h3 class="text-xl font-semibold">Reino de Valdoria</h3><p class="mt-1 text-mute">Vínculo: <span class="vinculo">personagem:seren</span></p>
        <div class="mt-3 flex flex-wrap gap-2"><button class="btn btn-primary">Principal</button><button class="btn">Secundário</button><span class="chip">Chip</span></div>
        <input class="input mt-3" placeholder="Campo de texto" />
        <div class="mt-3"><app-master-field>Segredo do Mestre.</app-master-field></div></section>
        <app-banner kind="info">Antes de entrar na conta, valem o padrão da instância e o tema do navegador. Preferências valem em qualquer dispositivo.</app-banner></aside>
    </div>`,
})
export class Aparencia {
  ui = inject(Ui); presets = PRESETS;
  concepts = [['01', 'Conceito 01 · Grimório moderno', 'Tinta e pergaminho, âmbar, títulos serifados, cantos arredondados, barra lateral.'], ['02', 'Conceito 02 · Mesa digital', 'Azul-noite e jade, geométrico, cantos retos, barra superior.'], ['03', 'Conceito 03 · Atlas (teste)', 'Terra e mar, linhas finas, títulos geométricos, marcadores cartográficos, barra lateral.']];
  themes = [['system', 'theme.system'], ['light', 'theme.light'], ['dark', 'theme.dark']]; navs = [['auto', 'Padrão do estilo'], ['side', 'nav.side'], ['top', 'nav.top']];
  custom = signal('#E8A93A'); ack = signal(false); applied = signal(false);
  derived = computed<Accent>(() => this.ui.deriveAccent(this.custom(), 'Cor própria'));
  conflicts = computed(() => this.ui.reservedConflicts(this.ui.theme() === 'dark' ? this.derived().dark : this.derived().light));
  report = computed(() => {
    const T = TOK as Record<string, Record<string, string>>; const c = this.ui.concept(); const d = this.derived();
    return [['Escuro', d.dark, c + '-dark'], ['Claro', d.light, c + '-light']].map(([t, fix, k]) => ({ t, raw: Math.min(contrast(this.custom(), T[k]['bg']), contrast(this.custom(), T[k]['sf'])), fix: Math.min(contrast(fix, T[k]['bg']), contrast(fix, T[k]['sf'])) }));
  });
  pick(d: string, n: string, l: string) { this.ui.accent.set({ dark: d, light: l, name: n, adjusted: false }); }
  apply() { this.ui.accent.set(this.derived()); this.applied.set(true); setTimeout(() => this.applied.set(false), 2500); }
  reset() { this.ui.accent.set(null); this.ui.concept.set('01'); this.ui.themePref.set('system'); this.ui.navPref.set('auto'); }
}
