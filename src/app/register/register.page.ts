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
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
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
export class RegisterPage {
  email = '';
  password = '';
  confirmPassword = '';
  firstName = '';
  lastName = '';
  sex = '';
  phone = '';
  address = '';

  constructor(private router: Router, private http: HttpClient) {
    addIcons({
      'mail-outline': mailOutline,
      'key-outline': keyOutline,
    });
  }

  onRegister() {
    if (
      !this.email ||
      !this.password ||
      !this.confirmPassword ||
      !this.firstName ||
      !this.lastName ||
      !this.sex ||
      !this.phone ||
      !this.address
    ) {
      alert('Todos los campos son requeridos');
      return;
    }

    if (this.password !== this.confirmPassword) {
      alert('Las contraseñas no coinciden');
      return;
    }

    this.http
      .post<{ status: boolean; message: string }>(
        `${environment.apiUrl}/auth/register`,
        {
          email: this.email,
          password: this.password,
          firstName: this.firstName,
          lastName: this.lastName,
          sex: this.sex,
          phone: this.phone,
          address: this.address,
        },
      )
      .subscribe({
        next: (res) => {
          console.log('Registro OK', res);
          alert('Cuenta creada, ahora inicia sesión');
          this.router.navigateByUrl('/login');
        },
        error: (err) => {
          console.error('Error registro', err);
          alert(
            err.status === 409
              ? 'El usuario ya existe'
              : 'Error al registrar usuario',
          );
        },
      });
  }

  goToLogin() {
    this.router.navigateByUrl('/login');
  }
}

