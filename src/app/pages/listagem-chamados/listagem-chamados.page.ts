import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, NavController } from '@ionic/angular';
import { Router } from '@angular/router';
import { ChamadoService } from '../../core/services/chamado.service';
import { Chamado } from '../../core/models/chamado.model';
import { addIcons } from 'ionicons';
import { arrowBackOutline } from 'ionicons/icons';

@Component({
  selector: 'app-listagem-chamados',
  templateUrl: './listagem-chamados.page.html',
  styleUrls: ['./listagem-chamados.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class ListagemChamadosPage {
  chamados: Chamado[] = [];

  constructor(
    private chamadoService: ChamadoService,
    private navCtrl: NavController,
    private router: Router
  ) {
    addIcons({ arrowBackOutline });
  }

  ionViewWillEnter() {
    this.chamados = this.chamadoService.getChamados();
  }

  corPrioridade(prioridade: string): string {
    switch (prioridade) {
      case 'Urgente': return 'danger';
      case 'Alta':    return 'warning';
      case 'Média':   return 'primary';
      default:        return 'medium';
    }
  }

  corStatus(status: string): string {
    switch (status) {
      case 'Aberto':          return 'danger';
      case 'Em atendimento':  return 'warning';
      case 'Concluído':       return 'success';
      case 'Cancelado':       return 'medium';
      default:                return 'primary';
    }
  }

  verDetalhes(id: string) {
    this.router.navigate(['/detalhes-chamado', id]);
  }

  voltar() {
    this.navCtrl.navigateBack('/dashboard');
  }
}
