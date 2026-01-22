import { Component } from '@angular/core';
import { DestinationListComponent } from './destination-list/destination-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DestinationListComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {}
