import {HttpClient} from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MusicService {

  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient){}

  getSongs(){
    return this.http.get<any[]>(`${this.apiUrl}/songs`);
  }
}
