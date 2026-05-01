import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, AlertController, NavController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { ChamadoService } from '../../core/services/chamado.service';
import { Chamado, Status } from '../../core/models/chamado.model';
import { addIcons } from 'ionicons';
import { arrowBackOutline, saveOutline } from 'ionicons/icons';

@Component({
  selector: 'app-atualizar-status',
  templateUrl: './atualizar-status.page.html',
  styleUrls: ['./atualizar-status.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class AtualizarStatusPage implements OnInit {
  chamado?: Chamado;
  statusList = Object.values(Status);

  // Campos vinculados via ngModel
  novoStatus: Status = Status.ABERTO;
  observacao: string = '';

  constructor(
    private route: ActivatedRoute,
    private chamadoService: ChamadoService,
    private alertCtrl: AlertController,
    private navCtrl: NavController
  ) {
    addIcons({ arrowBackOutline, saveOutline });
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.chamado = this.chamadoService.getChamadoById(id);
      if (this.chamado) {
        this.novoStatus = this.chamado.status;
        this.observacao = this.chamado.observacao || '';
      }
    }
  }

  async salvar() {
    if (!this.chamado || !this.novoStatus) return;

    this.chamadoService.updateChamado(this.chamado.id, {
      status: this.novoStatus,
      observacao: this.observacao
    });

    const alert = await this.alertCtrl.create({
      header: 'Sucesso',
      message: 'Status atualizado com sucesso!',
      buttons: [{
        text: 'OK',
        handler: () => this.navCtrl.navigateBack(`/detalhes-chamado/${this.chamado!.id}`)
      }]
    });
    await alert.present();
  }

  voltar() {
    this.navCtrl.navigateBack(`/detalhes-chamado/${this.chamado?.id}`);
  }
}
