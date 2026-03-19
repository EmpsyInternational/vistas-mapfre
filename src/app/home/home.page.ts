import { Component } from '@angular/core';
import {
  IonContent,
  IonInput,
  IonItem,
  IonIcon,
  IonButton,
} from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { mailOutline, keyOutline } from 'ionicons/icons';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonInput,
    IonItem,
    IonIcon,
    IonButton,
    FormsModule,
    HttpClientModule,
  ],
})
export class HomePage {
  email = '';
  password = '';
  showPassword = false;

  constructor(private router: Router, private http: HttpClient) {
    addIcons({
      'mail-outline': mailOutline,
      'key-outline': keyOutline,
    });
  }

  onLogin() {
    if (!this.email || !this.password) {
      console.log('Email y contraseña son requeridos');
      return;
    }

    this.http
      .post<{ status: boolean; token?: string; message: string }>(
        `${environment.apiUrl}/auth/login`,
        {
          email: this.email,
          password: this.password,
        },
      )
      .subscribe({
        next: (res) => {
          console.log('Login OK', res);
          if (res.token) {
            localStorage.setItem('mapfre_token', res.token);
          }
          // Aquí podrías navegar al dashboard cuando exista
        },
        error: (err) => {
          console.error('Error login', err);
          alert('Credenciales inválidas o error de servidor');
        },
      });
  }

  goToRegister() {
    this.router.navigateByUrl('/register');
  }

  goToForgotPassword() {
    this.router.navigateByUrl('/forgot-password');
  }
}
