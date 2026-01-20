import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-location-master',
  templateUrl: './location-master.component.html',
  styleUrl: './location-master.component.scss'
})
export class LocationMasterComponent {
  locationForm: FormGroup;
  states = ['State 1', 'State 2', 'State 3']; // Replace with actual states
  cities = ['City 1', 'City 2', 'City 3'];   // Replace with actual cities

  constructor(private fb: FormBuilder) {
    this.locationForm = this.fb.group({
      state: ['', Validators.required],
      branchCode: ['', Validators.required],
      branchDescription: ['', Validators.required],
      address1: [''],
      address2: [''],
      city: [''],
      state2: [''],
      country: [{ value: 'India', disabled: true }],
      pin: [''],
      telephone: [''],
      mobile: [''],
      email: [''],
      website: [''],
      landmark: [''],
      operationLocation: [false],
      active: [false]
    });
  }

  onSubmit() {
    if (this.locationForm.invalid) {
      this.locationForm.markAllAsTouched();
      return;
    }
    // Handle form submission
    console.log(this.locationForm.getRawValue());
  }
}
