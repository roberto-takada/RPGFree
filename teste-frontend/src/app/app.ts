import { Component, ElementRef, effect, inject, viewChild, signal, computed, AfterViewInit, OnDestroy } from '@angular/core';

import { Ui } from './ui';
import { DevBar } from './devbar';
import { Shell } from './shell';

const FIXED = { phone: [390, 844], tablet: [1194, 834], desktop: [1920, 1080] } as const;

@Component({
  selector: 'app-root',
  imports: [DevBar, Shell],
  template: `
    <div class="flex h-screen flex-col bg-surface2 text-ink">
      <app-devbar />
      <div #stage class="min-h-0 flex-1 overflow-auto" [class]="ui.device() === 'auto' ? '' : 'p-4'">
        <div class="mx-auto overflow-hidden bg-page" [class]="ui.device() === 'auto' ? 'h-full' : 'rounded-card border-2 border-ctl shadow-2xl'"
          [style.width.px]="fixedW()" [style.height.px]="fixedH()" [style.zoom]="scale()">
          <app-shell />
        </div>
      </div>
    </div>`,
})
export class App implements AfterViewInit, OnDestroy {
  ui = inject(Ui);
  stage = viewChild.required<ElementRef<HTMLElement>>('stage');
  private stageW = signal(1200);
  private ro?: ResizeObserver;
  fixedW = computed(() => (this.ui.device() === 'auto' ? null : FIXED[this.ui.device() as 'phone'][0]));
  fixedH = computed(() => (this.ui.device() === 'auto' ? null : FIXED[this.ui.device() as 'phone'][1]));
  scale = computed(() => { const w = this.fixedW(); return w ? Math.min(1, (this.stageW() - 40) / w) : 1; });
  constructor() {
    effect(() => { const w = this.fixedW(); this.ui.frameW.set(w ?? this.stageW()); });
  }
  ngAfterViewInit() {
    this.ro = new ResizeObserver((e) => this.stageW.set(Math.round(e[0].contentRect.width)));
    this.ro.observe(this.stage().nativeElement);
  }
  ngOnDestroy() { this.ro?.disconnect(); }
}
