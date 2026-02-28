import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { StaffSer } from '../../services/staff-ser';

@Component({
  selector: 'app-staff',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './staff.html',
  styleUrl: './staff.css',
})
export class Staff {

  characters: any[] = [];

  constructor(private staffService: StaffSer) {}

  ngOnInit(): void {
    this.staffService.getCharacters().subscribe(data => {
      console.log(data);
      this.characters = data;
    });
  }
}
