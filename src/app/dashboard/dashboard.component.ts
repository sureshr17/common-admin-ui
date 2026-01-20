import { Component, inject } from '@angular/core';
import { DashboardService } from './service/dashboard.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
    dashboardService = inject(DashboardService);
    menuItems = [];
    expandedIndex: number=0;
    activeMenuIndex: number | null = null;
    activeSubMenuIndex: number | null = null;

    constructor(private route: Router) { }

    ngOnInit(): void {
        this.menuItems = this.dashboardService.getMenuItems();
        this.route.navigate(['dashboard/location-master']);
    }

    toggleMenu(index: number) {
        this.expandedIndex = this.expandedIndex === index ? null : index;
        this.activeMenuIndex = index;
        this.activeSubMenuIndex = null;
    }

    selectSubMenu(menuIdx: number, subIdx: number, link: string) {
        this.activeMenuIndex = menuIdx;
        this.activeSubMenuIndex = subIdx;
        this.route.navigate([link]);
    }
}