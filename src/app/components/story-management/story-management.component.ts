import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar.component';

@Component({
  selector: 'app-story-management',
  standalone: true,
  imports: [SidebarComponent],
  templateUrl: './story-management.component.html',
  styleUrl: './story-management.component.css',
})
export class StoryManagementComponent {
  constructor(private router: Router, private route: ActivatedRoute) {}

  navigateToAddStory() {
    this.router.navigate(['/storyManage/add']);
  }

  navigateToEditStory() {
    this.router.navigate(['/storyManage/edit']);
  }
}
