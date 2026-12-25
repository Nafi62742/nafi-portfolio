import { Component, computed, inject, input } from '@angular/core';

import { FlyAwayItem } from '@models/fly-away.models';
import { FlyAwayService } from '@services/fly-away.service';
import { TranslateService } from '@services/translate.service';
import { daysUntil } from '@utils/date.util';

/** Colour of the days left: red, yellow, green, or grey when no deadline is ahead. */
type Urgency = 'urgent' | 'soon' | 'later' | 'none';

/** The time left until an entry's deadline, in a colour that fits. */
@Component({
    selector: 'app-fly-away-due',
    template: `<span [class]="'fly-due fly-' + urgency()">{{ countdown() }}</span>`,
    styleUrl: './fly-away-due.scss'
})
export class FlyAwayDueComponent {
  private readonly t = inject(TranslateService);
  private readonly flyAway = inject(FlyAwayService);

  /** The entry to describe. */
  public readonly item = input.required<FlyAwayItem>();

  /** Red within a week, yellow within 30 days, green after that, else grey. */
  public readonly urgency = computed<Urgency>(() => {
    const days: number | null = this.days();
    if (days === null || days < 0 || this.flyAway.isSent(this.item())) {
      return 'none';
    }
    if (days <= 7) {
      return 'urgent';
    }
    return days <= 30 ? 'soon' : 'later';
  });

  /** Text such as "12 days left". */
  public readonly countdown = computed<string>(() => {
    const days: number | null = this.days();
    if (days === null) {
      return this.t.t('fly_away.no_deadline');
    }
    if (days < 0) {
      return this.t.t('fly_away.passed');
    }
    if (days === 0) {
      return this.t.t('fly_away.today');
    }
    return days === 1 ? this.t.t('fly_away.day_left') : this.t.t('fly_away.days_left').replace('{n}', String(days));
  });

  /** Days left, negative when the deadline has passed, or null without one. */
  private readonly days = computed<number | null>(() => {
    const deadline: string | null = this.item().deadline;
    return deadline ? daysUntil(deadline) : null;
  });
}
