import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TravelService } from '../services/travel.service';

@Component({
  selector: 'app-destination-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './destination-list.component.html',
  styleUrls: ['./destination-list.component.css']
})
export class DestinationListComponent implements OnInit {
  destinations: any[] = [];

  constructor(private travelService: TravelService) {}

  ngOnInit() {
    this.destinations = this.travelService.getDestinations();
  }
}
