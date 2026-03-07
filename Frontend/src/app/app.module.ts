import { APP_INITIALIZER, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LayoutsModule } from './layouts/layouts.module';
import { AuthInterceptorService } from './core/interceptor/auth-interceptor.service';
import { AuthInitService } from './core/services/auth-init.service';
import { API_CONFIG, ApiConfig } from './shared/service/apiConfig';
import { ToastrModule } from 'ngx-toastr';
import { ApiResponseInterceptor } from './core/interceptor/api-response.interceptor';

export function initAuth(authInitService: AuthInitService) {
  return () => authInitService.init();
}

const apiConfig: ApiConfig = {
  apiUrl: 'http://localhost:8080/api'
};



@NgModule({
  declarations: [
    AppComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    //LayoutsModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    BrowserAnimationsModule,
    ToastrModule.forRoot({
      positionClass: 'toast-top-right',
      timeOut: 3000,
      closeButton: true,
      progressBar: true,
      preventDuplicates: true
    })
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: ApiResponseInterceptor,
      multi: true
    },
    {
      provide: API_CONFIG,
      useValue: apiConfig
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptorService,
      multi: true
    },
    {
      provide: APP_INITIALIZER,
      useFactory: initAuth,
      deps: [AuthInitService],
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
