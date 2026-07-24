import { Component, OnInit } from '@angular/core';
import { DataService, Associate } from '../../services/data.service';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent implements OnInit {
  associates: Associate[] = [];
  showOnlyActive: boolean = false;
  newAssociateName: string = '';

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.associates = this.dataService.getAssociates();
  }

  toggleActiveFilter(): void {
    this.showOnlyActive = !this.showOnlyActive;
  }

  addAssociate(): void {
    if (this.newAssociateName.trim()) {
      this.associates.push({
        id: this.associates.length + 1,
        name: this.newAssociateName,
        role: 'Full Stack Trainee',
        active: true
      });
      this.newAssociateName = '';
    }
  }
}
