import { Component } from '@angular/core';
import {
  IonContent,
  IonInput,
  IonItem,
  IonIcon,
  IonButton,
} from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { mailOutline } from 'ionicons/icons';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [IonContent, IonInput, IonItem, IonIcon, IonButton, FormsModule],
  template: `
    <ion-content [fullscreen]="true" class="login-page">
      <div class="login-wrapper">
        <div class="logo-container">
        <img src="../../assets/Logo mapfe.png" alt="mapfre icon" class="logo-text" width="300">
        </div>

        <div class="headline">
          <p class="headline-top">RECUPERA</p>
          <p class="headline-main">TU CONTRASEÑA</p>
          <p class="headline-sub">
            Ingresa el correo asociado a tu cuenta para enviarte instrucciones.
          </p>
        </div>

        <div class="form-container">
          <ion-item lines="none" class="input-item">
            <ion-icon name="mail-outline" slot="start"></ion-icon>
            <ion-input
              type="email"
              placeholder="Correo electrónico"
              [(ngModel)]="email"
            ></ion-input>
          </ion-item>

          <ion-button expand="block" class="login-button" (click)="onRecover()">
            ENVIAR ENLACE
          </ion-button>

          <div class="register-container">
            <button type="button" class="link-button" (click)="goToLogin()">
              volver al inicio de sesión
            </button>
          </div>
        </div>
      </div>
    </ion-content>
  `,
  styles: [
    `
      .login-page {
        --background: linear-gradient(180deg, #ffffff 0%, #f8f8f8 100%);
      }

      .login-wrapper {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-start;
        height: 100%;
        padding: 40px 24px 24px;
        box-sizing: border-box;
      }

      .logo-container {
        margin-top: 12px;
        margin-bottom: 32px;
      }

      .logo-text {
        font-size: 32px;
        font-weight: 800;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #e60023;
      }

      .headline {
        text-align: center;
        margin-bottom: 32px;
      }

      .headline-top {
        font-size: 16px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        margin: 0;
      }

      .headline-main {
        font-size: 22px;
        font-weight: 800;
        color: #e60023;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        margin: 0;
      }

      .headline-sub {
        margin-top: 8px;
        font-size: 13px;
        color: #666666;
      }

      .form-container {
        width: 100%;
        max-width: 360px;
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      .input-item {
        --background: #f2f2f2;
        --border-radius: 999px;
        --padding-start: 16px;
        --inner-padding-end: 16px;
        --min-height: 48px;
        margin-inline: 0;
      }

      .input-item ion-icon {
        color: #e60023;
        font-size: 20px;
      }

      .input-item ion-input {
        font-size: 14px;
      }

      .register-container {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 4px;
        font-size: 13px;
      }

      .link-button {
        background: none;
        border: none;
        padding: 0;
        margin: 0;
        color: #e60023;
        font-size: 13px;
        text-decoration: underline;
      }

      .login-button {
        --background: #e60023;
        --border-radius: 999px;
        --box-shadow: 0 8px 16px rgba(230, 0, 35, 0.35);
        margin-top: 8px;
        height: 48px;
        font-weight: 700;
        letter-spacing: 0.08em;
      }
    `,
  ],
})
export class ForgotPasswordPage {
  email = '';

  constructor(private router: Router) {
    addIcons({
      'mail-outline': mailOutline
    });
  }

  onRecover() {
    console.log('Recuperar contraseña para', this.email);
  }

  goToLogin() {
    this.router.navigateByUrl('/login');
  }
}

