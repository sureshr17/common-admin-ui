import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  constructor() {}

  getMenuItems() {
    return [
      {
        name: 'System Admin',
        subMenus: [
          { name: 'Location Master', link: '/dashboard/location-master' },
        ]
      },
       {
        name: 'Collection',
        subMenus: [
          { name: 'Location Master', link: '/dashboard/location-master' },
        ]
      },
    ];
  }
}