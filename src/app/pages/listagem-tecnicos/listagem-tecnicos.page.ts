import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, AlertController, NavController } from '@ionic/angular';
import { TecnicoService } from '../../core/services/tecnico.service';
import { Tecnico, Situacao } from '../../core/models/tecnico.model';
import { addIcons } from 'ionicons';
import { arrowBackOutline, trashOutline, syncOutline } from 'ionicons/icons';

@Component({
  selector: 'app-listagem-tecnicos',
  templateUrl: './listagem-tecnicos.page.html',
  styleUrls: ['./listagem-tecnicos.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class ListagemTecnicosPage {
  tecnicos: Tecnico[] = [];

  constructor(
    private tecnicoService: TecnicoService,
    private alertCtrl: AlertController,
    private navCtrl: NavController
  ) {
    addIcons({ arrowBackOutline, trashOutline, syncOutline });
  }

  ionViewWillEnter() {
    this.carregar();
  }

  carregar() {
    this.tecnicos = this.tecnicoService.getTecnicos();
  }

  corSituacao(situacao: string): string {
    return situacao === 'Ativo' ? 'success' : 'medium';
  }

  async confirmarExclusao(tecnico: Tecnico) {
    const alert = await this.alertCtrl.create({
      header: 'Excluir Técnico',
      message: `Deseja realmente excluir o técnico <strong>${tecnico.nome}</strong>?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Excluir',
          cssClass: 'alert-button-danger',
          handler: () => {
            this.tecnicoService.deleteTecnico(tecnico.id);
            this.carregar();
          }
        }
      ]
    });
    await alert.present();
  }

  async alterarStatus(tecnico: Tecnico) {
    const novoStatus = tecnico.situacao === Situacao.ATIVO ? Situacao.INATIVO : Situacao.ATIVO;
    const acao = tecnico.situacao === Situacao.ATIVO ? 'inativar' : 'ativar';

    const alert = await this.alertCtrl.create({
      header: 'Alterar Status',
      message: `Deseja ${acao} o técnico <strong>${tecnico.nome}</strong>?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Confirmar',
          handler: () => {
            this.tecnicoService.updateTecnico(tecnico.id, { situacao: novoStatus });
            this.carregar();
          }
        }
      ]
    });
    await alert.present();
  }

  voltar() {
    this.navCtrl.navigateBack('/dashboard');
  }
}
