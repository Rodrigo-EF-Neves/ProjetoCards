import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  orangeCardObj = {
    planType: 'Simples',
    planPrice: 100,
    cardStyle: 'orange' as const
  }

  purpleCardObj = {
    planType: 'Completo',
    planPrice: 200,
    cardStyle: 'purple' as const
  }

  onCardButtonClicked() {
    console.log("onCardButtonClicked")
  }
}
