import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, AlertController, NavController } from '@ionic/angular';
import { ChamadoService } from '../../core/services/chamado.service';
import { Prioridade, Status, Chamado } from '../../core/models/chamado.model';
import { addIcons } from 'ionicons';
import { saveOutline, arrowBackOutline } from 'ionicons/icons';

@Component({
  selector: 'app-cadastro-chamado',
  templateUrl: './cadastro-chamado.page.html',
  styleUrls: ['./cadastro-chamado.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class CadastroChamadoPage implements OnInit {
  // Modelo vinculado ao formulário via ngModel
  chamado: Partial<Chamado> = {
    solicitante: '',
    setor: '',
    titulo: '',
    descricao: '',
    prioridade: Prioridade.BAIXA,
    dataAbertura: new Date().toISOString(),
    tecnicoResponsavel: '',
    status: Status.ABERTO,
    observacao: ''
  };

  prioridades = Object.values(Prioridade);
  statusList = Object.values(Status);

  constructor(
    private chamadoService: ChamadoService,
    private alertCtrl: AlertController,
    private navCtrl: NavController
  ) {
    addIcons({ saveOutline, arrowBackOutline });
  }

  ngOnInit() {
  }

  async salvar() {
    // Validação simples (verificando se os campos obrigatórios estão preenchidos)
    if (
      !this.chamado.solicitante?.trim() ||
      !this.chamado.setor?.trim() ||
      !this.chamado.titulo?.trim() ||
      !this.chamado.descricao?.trim() ||
      !this.chamado.prioridade ||
      !this.chamado.dataAbertura ||
      !this.chamado.tecnicoResponsavel?.trim() ||
      !this.chamado.status
    ) {
      const alert = await this.alertCtrl.create({
        header: 'Atenção',
        message: 'Preencha todos os campos obrigatórios.',
        buttons: ['OK']
      });
      await alert.present();
      return;
    }

    // Como o id é gerado no service, precisamos garantir que o objeto passado seja Omit<Chamado, 'id'>
    this.chamadoService.addChamado(this.chamado as Omit<Chamado, 'id'>);

    const alert = await this.alertCtrl.create({
      header: 'Sucesso',
      message: 'Chamado cadastrado com sucesso!',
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
