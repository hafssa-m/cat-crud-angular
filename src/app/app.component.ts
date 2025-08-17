import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  // 🐱 List of cats
  cats: string[] = ["Luna", "Bella", "Mimi"];

  // Two-way binding value
  newCat: string = "";

  // Track which cat is being edited
  editingIndex: number | null = null;

  // Add a new cat
  addCat() {
    if (this.newCat.trim()) {
      this.cats.push(this.newCat);
      this.newCat = "";
    }
  }

  // Delete cat
  deleteCat(index: number) {
    this.cats.splice(index, 1);
  }

  // Start editing a cat
  editCat(index: number) {
    this.newCat = this.cats[index];
    this.editingIndex = index;
  }

  // Update edited cat
  updateCat() {
    if (this.editingIndex !== null && this.newCat.trim()) {
      this.cats[this.editingIndex] = this.newCat;
      this.newCat = "";
      this.editingIndex = null;
    }
  }
}
