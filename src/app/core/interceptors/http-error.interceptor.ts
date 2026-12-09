import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';

import { ToastService } from '../services/toast.service';

/** Shows one friendly toast for any failed HTTP call, then re-throws. */
export const httpErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const toast = inject(ToastService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      const message =
        error.status === 0
          ? 'Cannot reach the server. Is the backend running?'
          : (error.error?.message ?? `Request failed (${error.status})`);
      toast.error(message);
      return throwError(() => error);
    }),
  );
};