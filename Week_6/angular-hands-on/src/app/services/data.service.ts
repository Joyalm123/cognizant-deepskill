import { Injectable } from '@angular/core';

export interface Associate {
  id: number;
  name: string;
  role: string;
  active: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private associates: Associate[] = [
    { id: 1, name: 'Alice Smith', role: 'Java FSE Developer', active: true },
    { id: 2, name: 'Bob Johnson', role: 'React Frontend Developer', active: true },
    { id: 3, name: 'Charlie Brown', role: 'DevOps Specialist', active: false }
  ];

  getAssociates(): Associate[] {
    return this.associates;
  }
}
