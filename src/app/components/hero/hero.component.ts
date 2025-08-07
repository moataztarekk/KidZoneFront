import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
interface ContentItem {
  id: number;
  title: string;
  description: string;
  category: string;
  categoryName: string;
  age: string;
  duration: string;
}
@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [FormsModule,CommonModule,RouterModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent {
  searchQuery: string = '';
  currentFilter: string = 'all';
  showResults: boolean = false;

  contentData: ContentItem[] = [

  ];

  filteredData: ContentItem[] = [...this.contentData];


  updateSearchQuery(event: Event): void {
    this.searchQuery = (event.target as HTMLInputElement).value;
  }

  performSearch(): void {
    if (this.searchQuery.trim() === '') {
      this.filteredData = [...this.contentData];
      return;
    }

    const query = this.searchQuery.toLowerCase();
    this.filteredData = this.contentData.filter(item =>
      item.title.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.categoryName.toLowerCase().includes(query)
    );
  }

  filterContent(category: string): void {
    this.currentFilter = category;
    this.filteredData = category === 'all'
      ? [...this.contentData]
      : this.contentData.filter(item => item.category === category);
  }

  onSearchKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.performSearch();
    }
  }

  openContent(contentId: number): void {
    console.log('Opening content with ID:', contentId);

  }
}
