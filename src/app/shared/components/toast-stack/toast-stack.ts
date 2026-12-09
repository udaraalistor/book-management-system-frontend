import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-toast-stack',
  templateUrl: './toast-stack.html',
  styleUrl: './toast-stack.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToastStack {
  protected readonly toastService = inject(ToastService);
}