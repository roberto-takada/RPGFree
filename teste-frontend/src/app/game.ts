import { Injectable, signal, computed, inject } from '@angular/core';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { Role, Ui } from './ui';

export interface Person { id: string; nick: string; role: Role | 'mestre'; c: number }
export interface Seg { t: 'text' | 'link'; v: string; ref?: string }
export interface Entity { id: string; tipo: string; nome: string; curto: string; conteudo: Seg[]; mestre: string; tags: string[] }
export interface Msg { id: number; canal: 'jogadores' | 'espectadores'; autor: string; c: number; texto: string; roll?: { formula: string; total: number; secret: boolean } }
export interface Token { id: string; nome: string; x: number; y: number; c: number; hidden: boolean }

@Injectable({ providedIn: 'root' })
export class Game {
  private live = inject(LiveAnnouncer);
  private ui = inject(Ui);
  people: Person[] = [
    { id: 'marina', nick: 'Marina', role: 'mestre', c: 1 }, { id: 'caio', nick: 'Caio', role: 'jogador', c: 2 },
    { id: 'duda', nick: 'Duda', role: 'jogador', c: 3 }, { id: 'helena', nick: 'Helena', role: 'jogador', c: 4 },
    { id: 'lucia', nick: 'Dona Lúcia', role: 'espectador', c: 5 },
  ];
  players = this.people.filter((p) => p.role === 'jogador');
  me = computed(() => this.ui.role() === 'mestre' ? this.people[0] : this.ui.role() === 'jogador' ? this.people[1] : this.people[4]);

  entities: Entity[] = [
    { id: 'valdoria', tipo: 'local', nome: 'Reino de Valdoria', curto: 'valdoria', tags: ['reino', 'costa'],
      conteudo: [
        { t: 'text', v: 'Valdoria é um reino costeiro governado por ' }, { t: 'link', v: 'Lady Seren', ref: 'personagem:seren' },
        { t: 'text', v: '. Ao norte ergue-se ' }, { t: 'link', v: 'a fortaleza antiga', ref: 'local:fortaleza' },
        { t: 'text', v: ', onde dizem que dorme ' }, { t: 'link', v: 'um dragão adormecido', ref: 'criatura:brasa-negra' },
        { t: 'text', v: '. Os guardas do porto exibem a ' }, { t: 'link', v: 'Espada Aurora', ref: 'item:aurora' }, { t: 'text', v: ' nos dias de festa.' }],
      mestre: 'Seren é a verdadeira herdeira do culto da Brasa-Negra. Revele só quando o grupo encontrar o diário na fortaleza.' },
    { id: 'seren', tipo: 'personagem', nome: 'Lady Seren', curto: 'seren', tags: ['nobreza'],
      conteudo: [{ t: 'text', v: 'Regente de Valdoria, de fala mansa e olhar atento. Mantém a ' }, { t: 'link', v: 'Espada Aurora', ref: 'item:aurora' }, { t: 'text', v: ' no salão do trono.' }],
      mestre: 'Fala com a Brasa-Negra toda noite. Tem 45 PV e resistência a fogo.' },
    { id: 'brasa-negra', tipo: 'criatura', nome: 'Brasa-Negra', curto: 'brasa-negra', tags: ['dragão'],
      conteudo: [{ t: 'text', v: 'Dragão ancestral que habita ' }, { t: 'link', v: 'a Fortaleza de Cinzas', ref: 'local:fortaleza' }, { t: 'text', v: '.' }],
      mestre: 'CR 13. Acorda se a Espada Aurora for desembainhada na fortaleza.' },
    { id: 'aurora', tipo: 'item', nome: 'Espada Aurora', curto: 'aurora', tags: ['arma', 'relíquia'],
      conteudo: [{ t: 'text', v: 'Lâmina que brilha ao amanhecer. Pertence à coroa de ' }, { t: 'link', v: 'Valdoria', ref: 'local:valdoria' }, { t: 'text', v: '.' }],
      mestre: 'A lâmina é a chave do selo da fortaleza.' },
    { id: 'fortaleza', tipo: 'local', nome: 'Fortaleza de Cinzas', curto: 'fortaleza', tags: ['ruína'],
      conteudo: [{ t: 'text', v: 'Ruínas calcinadas ao norte de ' }, { t: 'link', v: 'Valdoria', ref: 'local:valdoria' }, { t: 'text', v: '.' }],
      mestre: 'Guarda o diário de Seren e o covil do dragão.' },
  ];
  /** perm[entidade][jogador] */
  perm = signal<Record<string, Record<string, { ver: boolean; alt: boolean }>>>({
    valdoria: { caio: { ver: true, alt: false }, duda: { ver: true, alt: false }, helena: { ver: true, alt: false } },
    seren: { caio: { ver: true, alt: true }, duda: { ver: true, alt: false }, helena: { ver: false, alt: false } },
    aurora: { caio: { ver: true, alt: false }, duda: { ver: false, alt: false }, helena: { ver: false, alt: false } },
    'brasa-negra': { caio: { ver: false, alt: false }, duda: { ver: false, alt: false }, helena: { ver: false, alt: false } },
    fortaleza: { caio: { ver: false, alt: false }, duda: { ver: false, alt: false }, helena: { ver: false, alt: false } },
  });
  setPerm(e: string, p: string, k: 'ver' | 'alt', v: boolean) {
    this.perm.update((m) => { const c = structuredClone(m); const x = c[e][p]; x[k] = v; if (k === 'ver' && !v) x.alt = false; if (k === 'alt' && v) x.ver = true; return c; });
  }
  canSee(entityId: string, playerId: string) { return !!this.perm()[entityId]?.[playerId]?.ver; }
  viewer = computed(() => (this.ui.role() === 'jogador' ? 'caio' : this.ui.role() === 'espectador' ? 'lucia' : 'marina'));
  entity(id: string) { return this.entities.find((e) => e.id === id); }
  entityByRef(ref: string) { return this.entities.find((e) => e.tipo + ':' + e.curto === ref); }

  /** Projeção para o Jogador: nunca leva o Texto do mestre nem a referência de vínculos não liberados (RN-14, RN-30). No produto, quem filtra é o servidor. */
  playerView(id: string, playerId: string) {
    const e = this.entity(id);
    if (!e || !this.canSee(id, playerId)) return undefined;
    const conteudo: Seg[] = e.conteudo.map((s) => { const t = s.ref ? this.entityByRef(s.ref) : undefined; return s.t === 'link' && t && this.canSee(t.id, playerId) ? { ...s } : { t: 'text', v: s.v }; });
    return { id: e.id, tipo: e.tipo, nome: e.nome, curto: e.curto, conteudo, canEdit: !!this.perm()[id]?.[playerId]?.alt };
  }
  chat = signal<Msg[]>([
    { id: 1, canal: 'jogadores', autor: 'Marina', c: 1, texto: 'A noite cai sobre o porto de Valdoria. O que vocês fazem?' },
    { id: 2, canal: 'jogadores', autor: 'Caio', c: 2, texto: 'Vou até a taverna ouvir os rumores.' },
    { id: 3, canal: 'jogadores', autor: 'Duda', c: 3, texto: 'Eu sigo o Caio, de longe.' },
    { id: 4, canal: 'espectadores', autor: 'Dona Lúcia', c: 5, texto: 'Que cena bonita! Boa sessão a todos.' },
  ]);
  private seq = 10;
  send(canal: 'jogadores' | 'espectadores', texto: string) {
    const me = this.me(); if (!texto.trim()) return;
    this.chat.update((l) => [...l, { id: ++this.seq, canal, autor: me.nick, c: me.c, texto }]);
  }
  roll(formula: string, secret = false) {
    const m = /^(\d*)d(\d+)([+-]\d+)?$/.exec(formula.replace(/\s/g, ''));
    const me = this.me(); if (!m) return;
    const n = +(m[1] || 1), faces = +m[2], mod = +(m[3] || 0);
    let total = mod; for (let i = 0; i < n; i++) total += 1 + Math.floor(Math.random() * faces);
    this.chat.update((l) => [...l, { id: ++this.seq, canal: 'jogadores', autor: me.nick, c: me.c, texto: '', roll: { formula, total, secret } }]);
    this.live.announce(`${me.nick} rolou ${formula}: ${total}${secret ? ' (secreta)' : ''}`);
    return total;
  }
  tokens = signal<Token[]>([
    { id: 't1', nome: 'Seren', x: 4, y: 3, c: 1, hidden: false }, { id: 't2', nome: 'Caio', x: 7, y: 6, c: 2, hidden: false },
    { id: 't3', nome: 'Duda', x: 8, y: 7, c: 3, hidden: false }, { id: 't4', nome: 'Helena', x: 6, y: 8, c: 4, hidden: false },
    { id: 't5', nome: 'Brasa-Negra', x: 14, y: 2, c: 6, hidden: true }, { id: 't6', nome: 'Guarda', x: 11, y: 5, c: 1, hidden: false },
  ]);
  moveToken(id: string, x: number, y: number) { this.tokens.update((l) => l.map((t) => (t.id === id ? { ...t, x, y } : t))); }
  toggleHidden(id: string) { this.tokens.update((l) => l.map((t) => (t.id === id ? { ...t, hidden: !t.hidden } : t))); }
}
