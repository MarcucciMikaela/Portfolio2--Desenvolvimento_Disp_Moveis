import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, AlertController, NavController } from '@ionic/angular';
import { TecnicoService } from '../../core/services/tecnico.service';
import { Especialidade, Situacao, Tecnico } from '../../core/models/tecnico.model';
import { addIcons } from 'ionicons';
import { arrowBackOutline, saveOutline } from 'ionicons/icons';

@Component({
  selector: 'app-cadastro-tecnico',
  templateUrl: './cadastro-tecnico.page.html',
  styleUrls: ['./cadastro-tecnico.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class CadastroTecnicoPage implements OnInit {
  // Modelo vinculado ao formulário via ngModel
  tecnico: Partial<Tecnico> = {
    nome: '',
    especialidade: Especialidade.HARDWARE,
    telefone: '',
    email: '',
    situacao: Situacao.ATIVO
  };

  especialidades = Object.values(Especialidade);
  situacoes = Object.values(Situacao);

  constructor(
    private tecnicoService: TecnicoService,
    private alertCtrl: AlertController,
    private navCtrl: NavController
  ) {
    addIcons({ arrowBackOutline, saveOutline });
  }

  ngOnInit() {
  }

  async salvar() {
    // Expressão regular simples para validar formato de e-mail
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Validação de campos obrigatórios e e-mail
    if (
      !this.tecnico.nome?.trim() ||
      !this.tecnico.especialidade ||
      !this.tecnico.telefone?.trim() ||
      !this.tecnico.email?.trim() ||
      !emailRegex.test(this.tecnico.email) ||
      !this.tecnico.situacao
    ) {
      const alert = await this.alertCtrl.create({
        header: 'Atenção',
        message: 'Preencha todos os campos obrigatórios corretamente (incluindo um e-mail válido).',
        buttons: ['OK']
      });
      await alert.present();
      return;
    }

    this.tecnicoService.addTecnico(this.tecnico as Omit<Tecnico, 'id'>);

    const alert = await this.alertCtrl.create({
      header: 'Sucesso',
      message: 'Técnico cadastrado com sucesso!',
      buttons: [{
        text: 'OK',
        handler: () => this.navCtrl.navigateBack('/dashboard')
      }]
    });
    await alert.present();
  }

  voltar() {
    this.navCtrl.navigateBack('/dashboard');
  }
}
