import { Injectable } from '@angular/core';
import { Destination } from '../models/destination';
import { TravelPackage } from '../models/travel-package';

@Injectable({
  providedIn: 'root'
})
export class TravelService {

 destinations: Destination[] = [
  {
    id: 1,
    name: 'Goa',
    country: 'India',
    description: 'Beach destination',
    image: 'https://picsum.photos/200/120?random=1'
  },
  {
    id: 2,
    name: 'Paris',
    country: 'France',
    description: 'Romantic city',
    image: 'https://picsum.photos/200/120?random=2'
  },
  {
    id: 3,
    name: 'Dubai',
    country: 'UAE',
    description: 'Luxury shopping and skyscrapers',
    image: 'https://picsum.photos/200/120?random=3'
  },
  {
    id: 4,
    name: 'Manali',
    country: 'India',
    description: 'Snow mountains and adventure sports',
    image: 'https://picsum.photos/200/120?random=4'
  }
];

  packages: TravelPackage[] = [
    { id: 1, title: 'Goa Holiday', price: 15000, destinationId: 1 },
    { id: 2, title: 'Paris Tour', price: 90000, destinationId: 2 }
  ];

  getDestinations() {
    return this.destinations;
  }

  getPackages() {
    return this.packages;
  }
}
