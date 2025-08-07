import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar.component';

@Component({
  selector: 'app-add-story',
  standalone: true,
  imports: [SidebarComponent],
  templateUrl: './add-story.component.html',
  styleUrl: './add-story.component.css',
})
export class AddStoryComponent {
  constructor(private router: Router, private route: ActivatedRoute) {}

  goBack() {
    this.router.navigate(['/storyManage']);
  }
}
