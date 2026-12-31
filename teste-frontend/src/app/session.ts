import { Injectable, computed, effect, inject, signal, untracked } from '@angular/core';
import { Router } from '@angular/router';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { Ui } from './ui';
import { Game } from './game';
import { tr } from './i18n';

export type SyncState = 'synced' | 'saving' | 'local' | 'offline' | 'error' | 'review';
const DRAFT = 'rpgfree.draft.';
const read = <T>(k: string, d: T): T => { try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as T) : d; } catch { return d; } };

/** Estado único de sincronização (RN-05, RN-74, RNF-11). Nunca diz "sincronizado" com algo só neste aparelho. */
@Injectable({ providedIn: 'root' })
export class Sync {
  private ui = inject(Ui); private game = inject(Game); private live = inject(LiveAnnouncer);
  /** Alterações que ainda não chegaram ao "servidor", por chave usuario|campo|entidade. */
  drafts = signal<Record<string, string>>(read(DRAFT + 'items', {}));
  /** Texto que o "servidor" confirmou (só na memória). */
  private committed = new Map<string, string>();
  private reviewUsers = signal<string[]>(read(DRAFT + 'review', []));
  private rejection = signal<{ user: string; text: string } | null>(null);
  /** Só o que é de quem está conectado: o rascunho de um usuário nunca aparece para outro (RN-30). */
  private mine = computed(() => Object.entries(this.drafts()).filter(([k]) => k.startsWith(this.game.viewer() + '|')));
  values = computed(() => this.mine().map(([, v]) => v));
  firstDoc = computed(() => this.mine()[0]?.[0].split('|')[2]);
  review = computed(() => this.pending() && this.reviewUsers().includes(this.game.viewer()));
  rejected = computed(() => (this.rejection()?.user === this.game.viewer() ? this.rejection()!.text : ''));
  private saving = signal(false);
  /** Início da queda, guardado para a janela valer mesmo se a página recarregar. */
  private since: number | null = read<number | null>(DRAFT + 'since', null);
  private skewMs = 0;
  private timer?: ReturnType<typeof setTimeout>;

  pending = computed(() => this.mine().length > 0);
  state = computed<SyncState>(() => {
    if (this.review()) return 'review';
    if (this.ui.offline()) return this.pending() ? 'local' : 'offline';
    if (this.saving()) return 'saving';
    if (!this.pending()) return 'synced';
    return this.ui.saveFail() ? 'error' : 'local';
  });

  constructor() {
    effect(() => { localStorage.setItem(DRAFT + 'items', JSON.stringify(this.drafts())); localStorage.setItem(DRAFT + 'review', JSON.stringify(this.reviewUsers())); });
    let first = true;
    effect(() => {
      const off = this.ui.offline();
      untracked(() => {
        if (off) { this.setSince(this.since ?? Date.now()); this.skewMs = 0; clearTimeout(this.timer); this.saving.set(false); this.say('sync.announce.offline'); }
        else if (this.since !== null) {
          const long = Date.now() - this.since + this.skewMs > this.ui.windowMin() * 60000;
          this.setSince(null);
          if (this.pending() && long) { this.reviewUsers.update((u) => [...new Set([...u, this.game.viewer()])]); this.say('sync.announce.review'); }
          // Ao reabrir a página, o rascunho curto é oferecido para recuperar (UC-12), não enviado sozinho.
          else if (!first && this.pending()) this.flush('sync.announce.synced');
          else if (!first) this.say('sync.announce.back');
        }
        first = false;
      });
    });
    effect(() => { if (this.state() === 'error') untracked(() => this.say('sync.error')); });
    // Como um cliente real, tenta de novo sozinho quando o servidor volta a aceitar a gravação.
    let failing = false;
    effect(() => {
      const fail = this.ui.saveFail();
      untracked(() => { if (failing && !fail && this.pending() && !this.ui.offline() && !this.review()) this.flush('sync.announce.synced'); failing = fail; });
    });
  }
  private setSince(v: number | null) { this.since = v; localStorage.setItem(DRAFT + 'since', JSON.stringify(v)); }
  private say(k: string) { void this.live.announce(tr(k, this.ui.lang())); }
  private key(field: string, id: string) { return `${this.game.viewer()}|${field}|${id}`; }
  /** Só para teste: faz a queda atual parecer mais longa que a janela. */
  skip() { this.skewMs += 11 * 60000; }
  edit(field: string, id: string, value: string) {
    this.rejection.set(null);
    this.drafts.update((d) => ({ ...d, [this.key(field, id)]: value }));
    // Grava na hora: esperar o próximo ciclo perderia as últimas teclas se a aba fechasse (RN-05).
    localStorage.setItem(DRAFT + 'items', JSON.stringify(this.drafts()));
    if (this.ui.offline() || this.review()) return;
    this.flush();
  }
  flush(announce?: string) {
    clearTimeout(this.timer);
    this.saving.set(true);
    this.timer = setTimeout(() => {
      this.saving.set(false);
      if (this.ui.offline() || this.ui.saveFail()) return;
      const sent = this.mine();
      for (const [k, v] of sent) {
        const [user, field, id] = k.split('|');
        // O "servidor" revalida a permissão ao receber (RN-76).
        if (user !== 'marina' && !this.game.perm()[id]?.[user]?.alt) { this.rejection.set({ user, text: v }); this.say('sync.rejected'); continue; }
        this.committed.set(`${field}|${id}`, v);
      }
      this.remove(sent.map(([k]) => k));
      if (announce && !this.rejected()) this.say(announce);
    }, 900);
  }
  private remove(keys: string[]) { this.drafts.update((d) => Object.fromEntries(Object.entries(d).filter(([k]) => !keys.includes(k)))); }
  private reviewed() { const me = this.game.viewer(); this.reviewUsers.update((u) => u.filter((x) => x !== me)); }
  keep() { this.reviewed(); this.flush('sync.announce.synced'); }
  discard() { this.reviewed(); this.remove(this.mine().map(([k]) => k)); }
  discardOne(field: string, id: string) { this.remove([this.key(field, id)]); }
  dismissRejected() { this.rejection.set(null); }
  /** Rascunho local do usuário atual, se houver; senão o texto confirmado. */
  draft(field: string, id: string): string | undefined { return this.drafts()[this.key(field, id)]; }
  saved(field: string, id: string): string | undefined { return this.committed.get(`${field}|${id}`); }
  clearLocal() { this.drafts.set({}); this.reviewUsers.set([]); this.rejection.set(null); }
}

const WARN_MS = 120000;
/** Sessão de login: expiração do Administrador por inatividade, com aviso (RN-81, WCAG 2.2.1). */
@Injectable({ providedIn: 'root' })
export class Session {
  private ui = inject(Ui); private sync = inject(Sync); private router = inject(Router);
  remaining = signal<number | null>(null);
  expired = signal(false);
  private last = Date.now();
  constructor() {
    for (const ev of ['pointerdown', 'keydown']) addEventListener(ev, () => { if (this.remaining() === null) this.last = Date.now(); }, true);
    setInterval(() => this.tick(), 1000);
  }
  private tick() {
    if (!this.ui.loggedIn() || !this.ui.isAdmin()) { this.remaining.set(null); return; }
    const left = this.ui.adminTimeout() * 60000 - (Date.now() - this.last);
    if (left <= 0) { this.expired.set(true); this.logout(); return; }
    this.remaining.set(left <= WARN_MS ? Math.ceil(left / 1000) : null);
  }
  extend() { this.last = Date.now(); this.remaining.set(null); }
  simulate() { this.ui.isAdmin.set(true); this.ui.loggedIn.set(true); this.last = Date.now() - (this.ui.adminTimeout() * 60000 - WARN_MS); this.tick(); }
  start() { this.expired.set(false); this.last = Date.now(); this.ui.loggedIn.set(true); }
  logout() {
    const back = this.router.url;
    this.remaining.set(null);
    this.ui.loggedIn.set(false);
    if (this.ui.shared()) this.sync.clearLocal();
    void this.router.navigate(['/entrar'], this.expired() ? { queryParams: { volta: back } } : {});
  }
}
