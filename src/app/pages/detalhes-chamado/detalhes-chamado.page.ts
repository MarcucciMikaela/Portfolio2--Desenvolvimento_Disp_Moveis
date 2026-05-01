import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, NavController } from '@ionic/angular';
import { ActivatedRoute, Router } from '@angular/router';
import { ChamadoService } from '../../core/services/chamado.service';
import { Chamado } from '../../core/models/chamado.model';
import { addIcons } from 'ionicons';
import { arrowBackOutline, createOutline } from 'ionicons/icons';

@Component({
  selector: 'app-detalhes-chamado',
  templateUrl: './detalhes-chamado.page.html',
  styleUrls: ['./detalhes-chamado.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class DetalhesChamadoPage implements OnInit {
  chamado?: Chamado;

  constructor(
    private route: ActivatedRoute,
    private chamadoService: ChamadoService,
    private navCtrl: NavController,
    private router: Router
  ) {
    addIcons({ arrowBackOutline, createOutline });
  }

  ngOnInit() {
    this.carregarChamado();
  }

  ionViewWillEnter() {
    this.carregarChamado();
  }

  private carregarChamado() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.chamado = this.chamadoService.getChamadoById(id);
    }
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

  alterarStatus() {
    if (this.chamado) {
      this.router.navigate(['/atualizar-status', this.chamado.id]);
    }
  }

  voltar() {
    this.navCtrl.navigateBack('/listagem-chamados');
  }
}
