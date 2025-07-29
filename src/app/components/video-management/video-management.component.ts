import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  ActivatedRoute,
  Router,
  RouterLinkActive,
  RouterModule,
} from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar.component';

@Component({
  selector: 'app-video-management',
  standalone: true,
  imports: [
    RouterModule,
    RouterLinkActive,
    CommonModule,
    FormsModule,
    SidebarComponent,
  ],
  templateUrl: './video-management.component.html',
  styleUrl: './video-management.component.css',
})
export class VideoManagementComponent {
  constructor(private router: Router, private route: ActivatedRoute) {}

  navigateToAddVideo() {
    this.router.navigate(['/videoManage/add']);
  }
  navigateToEditVideo() {
    this.router.navigate(['/videoManage/edit']);
  }
}
