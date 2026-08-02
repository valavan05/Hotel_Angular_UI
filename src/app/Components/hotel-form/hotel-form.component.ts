import { Component, OnInit, Inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router, RouterModule } from "@angular/router";
import { HotelService } from "../../service/hotel.service";
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from "@angular/material/button";
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogContent } from "@angular/material/dialog";
import { Hotel } from "../../models/hotel";

@Component({
    selector: 'app-hotel-form',
    standalone:true,
    imports:[CommonModule,ReactiveFormsModule,RouterModule,MatFormFieldModule,MatInputModule,MatButtonModule,
        MatRadioModule,MatSelectModule,MatIconModule,MatDialogContent
    ],
    templateUrl:'./hotel-form.component.html',
    styleUrls:['./hotel-form.component.css']
})
export class HotelFormComponent implements OnInit
{
    form!: FormGroup;
    isEdit = false;
    id! : number;
    isSubmitted = false;

    roomTypes: string[] = [
        'Single',
        'Double',
        'Suite',
        'Deluxe'
    ];
    constructor(
        private fb: FormBuilder,
        private service:HotelService,
        private route: ActivatedRoute,
        private router: Router,
        private snackBar: MatSnackBar,
        public dialogRef: MatDialogRef<HotelFormComponent>,
        @Inject(MAT_DIALOG_DATA) public data: any
    ) {}

    get f() {
        return this.form.controls;
    }
    ngOnInit(): void {
        this.form=this.fb.group({
           hotelCode:['', [Validators.required, Validators.maxLength(20)]],
           hotelName:['',[Validators.required, Validators.maxLength(100)]],
           city: ['', [Validators.required, Validators.maxLength(50)]],
           address: ['', [Validators.maxLength(250)]],
           starRating: [1, [Validators.required, Validators.min(1), Validators.max(5)]],
           roomType: ['', [Validators.required]],
           pricePerNight: [0, [Validators.required, Validators.min(0)]],
           totalRooms: [0, [Validators.required, Validators.min(1)]],
           availableRooms: [0, [Validators.required, Validators.min(0)]],
           contactNumber: ['', [Validators.maxLength(20)]],
           isActive: [true]
        });
        if (this.data) 
        {
            console.log("Dialog Data", this.data);
            this.isEdit = true;
            this.id = this.data.hotelId;
            console.log("Hotel Id:", this.id);
            this.form.patchValue({
                hotelCode: this.data.hotelCode,
                hotelName: this.data.hotelName,
                city: this.data.city,
                address: this.data.address,
                starRating: this.data.starRating,
                roomType: this.data.roomType,
                pricePerNight: this.data.pricePerNight,
                totalRooms: this.data.totalRooms,
                availableRooms: this.data.availableRooms,
                contactNumber: this.data.contactNumber,
                isActive: this.data.isActive
            });
            console.log(this.form.value);
        }
    }
    submit() {
        this.isSubmitted = true;
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }
        const formValue = this.form.value;
        const payload: Hotel = {
            ...formValue,
            pricePerNight: Number(formValue.pricePerNight),
            isActive: formValue.isActive === true
        };
        if(this.isEdit) {
            this.service.Update(this.id, payload).subscribe({
                next:() =>{
                    this.dialogRef.close(true);
                },
                error: () => {
                    this.snackBar.open('Error Updating Hotel', 'Close', {
                        duration: 3000
                    });
                }
            });
        }
        else {
            this.service.Create(payload).subscribe({
                next: () => {
                    this.dialogRef.close(true);
                },
                error: () => {
                    this.snackBar.open('Error Creating Hotel', 'Close', {
                        duration: 3000
                    });
                }
            });
        }
    }
    allowOnlyNumbers(event: KeyboardEvent) {
        const charCode = event.key;
        if(!/^[0-9.]$/.test(charCode)) {
            event.preventDefault();
        }
    }
}