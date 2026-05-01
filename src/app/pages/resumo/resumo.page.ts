import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, NavController } from '@ionic/angular';
import { ChamadoService } from '../../core/services/chamado.service';
import { Chamado, Status, Prioridade } from '../../core/models/chamado.model';
import { addIcons } from 'ionicons';
import { arrowBackOutline } from 'ionicons/icons';

@Component({
  selector: 'app-resumo',
  templateUrl: './resumo.page.html',
  styleUrls: ['./resumo.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class ResumoPage {
  totalChamados = 0;

  porStatus: { label: string; valor: number; cor: string }[] = [];
  porPrioridade: { label: string; valor: number; cor: string }[] = [];

  constructor(
    private chamadoService: ChamadoService,
    private navCtrl: NavController
  ) {
    addIcons({ arrowBackOutline });
  }

  ionViewWillEnter() {
    this.calcular();
  }

  private calcular() {
    const chamados = this.chamadoService.getChamados();
    this.totalChamados = chamados.length;

    this.porStatus = [
      { label: 'Aberto',          valor: this.contar(chamados, 'status', Status.ABERTO),          cor: 'danger' },
      { label: 'Em atendimento',  valor: this.contar(chamados, 'status', Status.EM_ATENDIMENTO),  cor: 'warning' },
      { label: 'Concluído',       valor: this.contar(chamados, 'status', Status.CONCLUIDO),       cor: 'success' },
      { label: 'Cancelado',       valor: this.contar(chamados, 'status', Status.CANCELADO),       cor: 'medium' }
    ];

    this.porPrioridade = [
      { label: 'Urgente', valor: this.contar(chamados, 'prioridade', Prioridade.URGENTE), cor: 'danger' },
      { label: 'Alta',    valor: this.contar(chamados, 'prioridade', Prioridade.ALTA),    cor: 'warning' },
      { label: 'Média',   valor: this.contar(chamados, 'prioridade', Prioridade.MEDIA),   cor: 'primary' },
      { label: 'Baixa',   valor: this.contar(chamados, 'prioridade', Prioridade.BAIXA),   cor: 'medium' }
    ];
  }

  private contar(chamados: Chamado[], campo: keyof Chamado, valor: string): number {
    return chamados.filter(c => c[campo] === valor).length;
  }

  voltar() {
    this.navCtrl.navigateBack('/dashboard');
  }
}
