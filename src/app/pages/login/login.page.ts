import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, AlertController } from '@ionic/angular';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { constructOutline } from 'ionicons/icons';

/**
 * Página de Login.
 * Formulário com validação simples utilizando ngModel.
 * Se ambos os campos estiverem preenchidos, o usuário acessa o sistema.
 */
@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class LoginPage {
  // Campos vinculados ao formulário via ngModel
  usuario: string = '';
  senha: string = '';

  constructor(
    private router: Router,
    private alertCtrl: AlertController
  ) {
    addIcons({ constructOutline });
  }

  /** Valida se ambos os campos estão preenchidos antes de navegar ao dashboard. */
  async onLogin() {
    if (this.usuario.trim() && this.senha.trim()) {
      this.router.navigate(['/dashboard']);
    } else {
      const alert = await this.alertCtrl.create({
        header: 'Erro de Login',
        message: 'Preencha os campos de usuário e senha para acessar o sistema.',
        buttons: ['OK']
      });
      await alert.present();
    }
  }
}
