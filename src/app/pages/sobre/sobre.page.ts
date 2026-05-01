import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, NavController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { arrowBackOutline, constructOutline } from 'ionicons/icons';

@Component({
  selector: 'app-sobre',
  templateUrl: './sobre.page.html',
  styleUrls: ['./sobre.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class SobrePage {

  constructor(private navCtrl: NavController) {
    addIcons({ arrowBackOutline, constructOutline });
  }

  voltar() {
    this.navCtrl.navigateBack('/dashboard');
  }
}
