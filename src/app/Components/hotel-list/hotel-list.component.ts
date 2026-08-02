import { Component, OnInit, ViewChild, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { HotelService } from '../../service/hotel.service';
import { Hotel } from '../../models/hotel';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog.component';
import { HotelFormComponent } from '../hotel-form/hotel-form.component';
import { PagedResult } from '../../models/paged-result';

@Component({
  selector: 'app-hotel-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    MatTableModule,
    MatButtonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatPaginatorModule,
    MatSortModule,
  ],
  templateUrl: './hotel-list.component.html',
  styleUrls: ['./hotel-list.component.css'],
})
export class HotelListComponent implements OnInit {

  hotels = signal<Hotel[]>([]);
  dataSource!: MatTableDataSource<Hotel>;

  displayedColumns: string[] = [
    'hotelCode',
    'hotelName',
    'city',
    'address',
    'starRating',
    'roomType',
    'pricePerNight',
    'totalRooms',
    'availableRooms',
    'contactNumber',
    'isActive',
    'actions'
  ];

  isLoading = false;

  filterForm!: FormGroup;

  pageSize = 10;
  pageIndex = 0;
  totalRecords = 0;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private service: HotelService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.initFilterForm();
    this.loadHotels();
  }

  initFilterForm() {

    this.filterForm = this.fb.group({

      hotelName: [''],
      city: [''],
      starRating: ['']

    });

    this.filterForm.valueChanges
      .pipe(debounceTime(400), distinctUntilChanged())
      .subscribe(() => {

        this.pageIndex = 0;
        this.loadHotels();

      });

  }

  clearFilters() {

    this.filterForm.reset({

      hotelName: '',
      city: '',
      starRating: ''

    });

    this.pageIndex = 0;
    this.loadHotels();

  }

  onPageChange(event: any) {

    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadHotels();

  }

  async loadHotels() {

    this.isLoading = true;

    try {

      const filter = this.filterForm.value || {};

      const res: PagedResult<Hotel> = await firstValueFrom(

        this.service.getPagedItems(

          filter.hotelName,
          filter.city,
          filter.starRating,
          this.pageIndex + 1,
          this.pageSize

        )

      );

      this.hotels.set(res?.data ?? []);
      this.totalRecords = res.totalRecords;

      this.dataSource = new MatTableDataSource(res?.data ?? []);

      setTimeout(() => {
        this.dataSource.sort = this.sort;
      });

    }
    catch {

      this.snackBar.open('Hotel Loading Error', 'Close', {
        duration: 3000
      });

    }
    finally {

      this.isLoading = false;

    }

  }

  async delete(id: number, name: string) {

    const dialogRef = this.dialog.open(ConfirmDialogComponent, {

      width: '350px',
      data: { name }

    });

    const result = await firstValueFrom(dialogRef.afterClosed());

    if (!result) return;

    try {

      await firstValueFrom(this.service.delete(id));

      this.snackBar.open('Hotel deleted successfully', 'Close', {
        duration: 3000
      });

      await this.loadHotels();

      this.clearFilters();

    }
    catch {

      this.snackBar.open('Hotel delete error', 'Close', {
        duration: 3000
      });

    }

  }

  openAddDialog() {

    const dialogRef = this.dialog.open(HotelFormComponent, {

      width: '900px',
      maxHeight: '90vh',
      panelClass: 'custom-dialog',
      autoFocus: false,
      data: null

    });

    dialogRef.afterClosed().subscribe(result => {

      if (result) {

        this.snackBar.open('Hotel created successfully', 'Close', {
          duration: 3000
        });

        this.loadHotels();

      }

    });

  }

  openEditDialog(item: any) {

    const dialogRef = this.dialog.open(HotelFormComponent, {

      width: '900px',
      maxHeight: '90vh',
      panelClass: 'custom-dialog',
      autoFocus: false,
      data: item

    });

    dialogRef.afterClosed().subscribe(result => {

      if (result === true) {

        this.snackBar.open('Hotel updated successfully', 'Close', {
          duration: 3000
        });

        this.loadHotels();

      }

    });

  }

}