import { Injectable, signal } from "@angular/core";
import { HttpClient,HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Hotel } from "../models/hotel";
import { PagedResult } from "../models/paged-result";

@Injectable({ providedIn:'root'})
export class HotelService
{
    private apiUrl = "http://localhost:5043/api/Hotel";
    hotels = signal<Hotel[]>([]);
    constructor(private http: HttpClient) {}

    getPagedItems
    (
        hotelName : string,
        city : string,
        starRating : number,
        PageNumber : number,
        PageSize : number
    ): Observable<PagedResult<Hotel>>
    {
        let params = new HttpParams()
        .set('hotelName', hotelName || '')
        .set('city', city || '')
        .set('starRating', starRating || '')
        .set('PageNumber', PageNumber)
        .set('PageSize', PageSize)
        return this.http.get<PagedResult<Hotel>>
        (`${this.apiUrl}/GetAllPaged`, { params});
    }
    GetAll(): Observable<Hotel[]>
    {
        return this.http.get<Hotel[]>(`${this.apiUrl}/Getall`);
    }
    GetById(HotelId : Hotel) : Observable<Hotel>
    {
        return this.http.get<Hotel>(`${this.apiUrl}/GetById/${HotelId}`);
    }
    Create(request: Hotel): Observable<number>
    {
        return this.http.post<number>(`${this.apiUrl}/Create`, request);
    }
    Update(HotelId : number, request:Hotel):Observable<boolean>
    {
        return this.http.put<boolean>(`${this.apiUrl}/Update/${HotelId}`,request);
    }
    delete(HotelId:number): Observable<boolean>
    {
        return this.http.delete<boolean>(`${this.apiUrl}/Delete/${HotelId}`);
    }
}