import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.css'],
  standalone: false
})
export class SearchBarComponent {
  searchForm: FormGroup;
  filterType: 'title' | 'year' = 'title'; // Default filter

  @Output() titleSearch = new EventEmitter<string>();
  @Output() yearSearch = new EventEmitter<number>();

  constructor() {
    this.searchForm = new FormGroup({
      query: new FormControl('')
    });
  }

  setFilterType(type: 'title' | 'year') {
    this.filterType = type;
    this.searchForm.get('query')?.setValue(''); // Clear input on switch
  }

  onSearch() {
    const value = this.searchForm.get('query')?.value;
    if (!value) return;

    if (this.filterType === 'title') {
      this.titleSearch.emit(value);
    } else {
      this.yearSearch.emit(Number(value));
    }
  }

  onReset() {
    this.searchForm.reset();
    this.setFilterType('title');
    this.titleSearch.emit(''); // Reset parent
  }
}

