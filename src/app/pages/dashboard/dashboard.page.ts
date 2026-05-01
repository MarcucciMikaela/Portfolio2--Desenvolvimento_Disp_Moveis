import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, AlertController } from '@ionic/angular';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import {
  addCircleOutline,
  listOutline,
  personAddOutline,
  peopleOutline,
  statsChartOutline,
  informationCircleOutline,
  logOutOutline,
  constructOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class DashboardPage {

  menuItems = [
    { titulo: 'Cadastro de Chamado',  icone: 'add-circle-outline',          cor: 'primary',   rota: '/cadastro-chamado' },
    { titulo: 'Listagem de Chamados', icone: 'list-outline',                cor: 'tertiary',  rota: '/listagem-chamados' },
    { titulo: 'Cadastro de Técnico',  icone: 'person-add-outline',          cor: 'secondary', rota: '/cadastro-tecnico' },
    { titulo: 'Listar Técnicos',      icone: 'people-outline',              cor: 'dark',      rota: '/listagem-tecnicos' },
    { titulo: 'Resumo',               icone: 'stats-chart-outline',         cor: 'success',   rota: '/resumo' },
    { titulo: 'Sobre',                icone: 'information-circle-outline',  cor: 'warning',   rota: '/sobre' },
    { titulo: 'Sair',                 icone: 'log-out-outline',             cor: 'danger',    rota: '/login' }
  ];

  constructor(
    private router: Router,
    private alertCtrl: AlertController
  ) {
    addIcons({
      addCircleOutline, listOutline, personAddOutline, peopleOutline,
      statsChartOutline, informationCircleOutline, logOutOutline, constructOutline
    });
  }

  async navegar(item: any) {
    if (item.rota === '/login') {
      const alert = await this.alertCtrl.create({
        header: 'Sair',
        message: 'Deseja realmente sair do sistema?',
        buttons: [
          { text: 'Cancelar', role: 'cancel' },
          {
            text: 'Sair',
            handler: () => this.router.navigate(['/login'])
          }
        ]
      });
      await alert.present();
    } else {
      this.router.navigate([item.rota]);
    }
  }
}
