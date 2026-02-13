import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-country',
  templateUrl: './country.component.html'
})
export class CountryComponent implements OnInit {

  countries: any[] = [];
  cities: any[] = [];
  selectedCountryId!: number;

  private baseUrl = 'http://localhost:8082/country';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<any[]>(`${this.baseUrl}/countries`)
      .subscribe(data => this.countries = data);
  }

  onCountryChange() {
    if (!this.selectedCountryId) {
      this.cities = [];
      return;
    }

    this.http.get<any[]>(
      `${this.baseUrl}/countries/${this.selectedCountryId}/cities`
    ).subscribe(data => this.cities = data);
  }
}
