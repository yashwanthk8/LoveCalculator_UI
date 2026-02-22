import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LoveService } from './love.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.component.html'
})
export class AppComponent {

  firstName = '';
  secondName = '';
  percentage: number | null = null;
  message = '';

  constructor(private loveService: LoveService) {}

  submit() {
    // Fake percentage for now (since external API call not implemented)
    this.percentage = Math.floor(Math.random() * 101);

    const payload = {
      first_name: this.firstName,
      second_name: this.secondName,
      percentage: this.percentage
    };

    this.loveService.saveLoveResult(payload).subscribe({
      next: () => {
        this.message = `Compatibility: ${this.percentage}% ❤️`;
      },
      error: () => {
        this.message = 'Something went wrong.';
      }
    });
  }
}
