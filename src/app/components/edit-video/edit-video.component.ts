import { Component } from '@angular/core';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-edit-video',
  standalone: true,
  imports: [SidebarComponent],
  templateUrl: './edit-video.component.html',
  styleUrl: './edit-video.component.css',
})
export class EditVideoComponent {
  constructor(private router: Router, private route: ActivatedRoute) {}

  goBack() {
    this.router.navigate(['/videoManage']);
  }
}
