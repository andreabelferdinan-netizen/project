import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Song {
  id: number;
  title: string;
  artist: string;
  filename: string;
}

@Injectable({
  providedIn: 'root',
})
export class SongAPI {

  private apiUrl = 'http://localhost:3000/api/songs/';

  constructor(private http: HttpClient) {}

  getSongs(): Observable<Song[]> {
    return this.http.get<Song[]>(this.apiUrl);
  }
}